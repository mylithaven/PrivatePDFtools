import {
  LOCAL_BG_MODEL_ID,
  configureOrtWasmPaths,
  getPreferredLocalDevice,
  loadLocalTransformers,
  type LocalOrtDevice,
} from '../services/backgroundRemovalConfig';

interface RunMessage {
  type: 'run';
  id: number;
  pixels: ArrayBuffer;
  width: number;
  height: number;
}

type WorkerOutMessage =
  | { type: 'progress'; id: number; progress: number; message: string }
  | {
      type: 'done';
      id: number;
      width: number;
      height: number;
      pixels: ArrayBuffer;
      deviceUsed: LocalOrtDevice;
    }
  | { type: 'error'; id: number; message: string; isOutOfMemory: boolean };

type TransformersModule = typeof import('@huggingface/transformers');
type LoadedModel = Awaited<ReturnType<TransformersModule['AutoModel']['from_pretrained']>>;
type LoadedProcessor = Awaited<ReturnType<TransformersModule['AutoProcessor']['from_pretrained']>>;

interface OutputTensorLike {
  data?: unknown;
  dims?: unknown;
}

interface LoadedPipeline {
  model: LoadedModel;
  processor: LoadedProcessor;
  RawImage: TransformersModule['RawImage'];
  deviceUsed: LocalOrtDevice;
}

function isOutputTensorLike(value: unknown): value is OutputTensorLike {
  return typeof value === 'object' && value !== null;
}

function isNumericMatteArray(
  value: unknown
): value is Float32Array | Float64Array | Uint8Array | Uint8ClampedArray {
  return (
    value instanceof Float32Array ||
    value instanceof Float64Array ||
    value instanceof Uint8Array ||
    value instanceof Uint8ClampedArray
  );
}

let cachedPipeline: LoadedPipeline | null = null;
let loadingPromise: Promise<LoadedPipeline> | null = null;

function isOutOfMemoryError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err ?? '');
  const lower = msg.toLowerCase();
  return (
    err instanceof RangeError ||
    lower.includes('out of memory') ||
    lower.includes('oom') ||
    lower.includes('bad_alloc') ||
    lower.includes('array buffer allocation') ||
    lower.includes('memory access out of bounds') ||
    lower.includes('cannot enlarge memory')
  );
}

function postOut(msg: WorkerOutMessage, transfer?: Transferable[]): void {
  if (transfer && transfer.length > 0) {
    (self as unknown as { postMessage: (m: unknown, t: Transferable[]) => void }).postMessage(
      msg,
      transfer
    );
  } else {
    (self as unknown as { postMessage: (m: unknown) => void }).postMessage(msg);
  }
}

async function initPipeline(
  jobId: number,
  onProgress: (progress: number, message: string) => void
): Promise<LoadedPipeline> {
  if (cachedPipeline) return cachedPipeline;
  if (loadingPromise) return loadingPromise;

  loadingPromise = (async () => {
    const preferred = getPreferredLocalDevice();
    onProgress(10, 'Loading local AI runtime…');
    const mod = await loadLocalTransformers(preferred);
    const { AutoModel, AutoProcessor, RawImage, env } = mod;

    onProgress(22, 'Preparing image processor…');
    const processor = await AutoProcessor.from_pretrained(LOCAL_BG_MODEL_ID);

    const tryLoad = async (device: LocalOrtDevice): Promise<LoadedPipeline> => {
      configureOrtWasmPaths(env, device);
      onProgress(
        device === 'webgpu' ? 35 : 42,
        device === 'webgpu'
          ? 'Loading MODNet model (WebGPU)…'
          : 'Loading MODNet model (WASM)…'
      );
      const model = await AutoModel.from_pretrained(LOCAL_BG_MODEL_ID, {
        device,
        dtype: 'q8',
      });
      return { model, processor, RawImage, deviceUsed: device };
    };

    try {
      const loaded = await tryLoad(preferred);
      cachedPipeline = loaded;
      return loaded;
    } catch (err) {
      if (preferred === 'webgpu') {
        onProgress(38, 'WebGPU unavailable — switching to WASM fallback…');
        const fallback = await tryLoad('wasm');
        cachedPipeline = fallback;
        return fallback;
      }
      throw err;
    } finally {
      if (!cachedPipeline) {
        loadingPromise = null;
      }
    }
  })();

  try {
    return await loadingPromise;
  } catch (err) {
    loadingPromise = null;
    postOut({
      type: 'error',
      id: jobId,
      isOutOfMemory: isOutOfMemoryError(err),
      message: isOutOfMemoryError(err)
        ? 'Your device ran out of memory while loading the background removal model. Close other tabs or try a smaller image.'
        : err instanceof Error
          ? err.message
          : 'Failed to load the local background removal model.',
    });
    throw err;
  }
}

/**
 * Bilinearly resizes a single-channel float alpha matte `[srcH * srcW]` (values
 * 0..1) into a `Uint8ClampedArray` alpha plane matching `(dstW, dstH)` and writes
 * it directly into the target RGBA pixel buffer.
 */
function applyAlphaMatte(
  rgba: Uint8ClampedArray,
  dstW: number,
  dstH: number,
  matte: Float32Array | Float64Array | Uint8Array | Uint8ClampedArray,
  srcW: number,
  srcH: number
): void {
  const isByteRange = matte instanceof Uint8Array || matte instanceof Uint8ClampedArray;
  const xRatio = srcW > 1 && dstW > 1 ? (srcW - 1) / (dstW - 1) : 0;
  const yRatio = srcH > 1 && dstH > 1 ? (srcH - 1) / (dstH - 1) : 0;

  for (let y = 0; y < dstH; y += 1) {
    const sy = y * yRatio;
    const y0 = Math.floor(sy);
    const y1 = Math.min(srcH - 1, y0 + 1);
    const wy = sy - y0;
    const row0 = y0 * srcW;
    const row1 = y1 * srcW;
    const dstRow = y * dstW;

    for (let x = 0; x < dstW; x += 1) {
      const sx = x * xRatio;
      const x0 = Math.floor(sx);
      const x1 = Math.min(srcW - 1, x0 + 1);
      const wx = sx - x0;

      const v00 = matte[row0 + x0];
      const v10 = matte[row0 + x1];
      const v01 = matte[row1 + x0];
      const v11 = matte[row1 + x1];

      const top = v00 + (v10 - v00) * wx;
      const bottom = v01 + (v11 - v01) * wx;
      const val = top + (bottom - top) * wy;

      const alpha = isByteRange
        ? Math.max(0, Math.min(255, Math.round(val)))
        : Math.max(0, Math.min(255, Math.round(val * 255)));

      const outIdx = (dstRow + x) * 4;
      rgba[outIdx + 3] = alpha;
    }
  }
}

self.onmessage = (event: MessageEvent<RunMessage>) => {
  const data = event.data;
  if (!data || data.type !== 'run') return;

  const { id, pixels, width, height } = data;
  const report = (progress: number, message: string) => {
    postOut({ type: 'progress', id, progress, message });
  };

  void (async () => {
    let pipeline: LoadedPipeline;
    try {
      pipeline = await initPipeline(id, report);
    } catch {
      return;
    }

    let inputTensor: unknown = null;
    let rawOutput: unknown = null;
    try {
      const { model, processor, RawImage, deviceUsed } = pipeline;
      report(58, `Analyzing portrait (${width}×${height}) with ${deviceUsed === 'webgpu' ? 'WebGPU' : 'WASM'}…`);

      const rgba = new Uint8ClampedArray(pixels);
      // Convert RGBA -> RGB for MODNet processor input
      const rgb = new Uint8ClampedArray(width * height * 3);
      for (let i = 0, j = 0; i < rgba.length; i += 4, j += 3) {
        rgb[j] = rgba[i];
        rgb[j + 1] = rgba[i + 1];
        rgb[j + 2] = rgba[i + 2];
      }

      const rawImage = new RawImage(rgb, width, height, 3);
      const inputs = await processor(rawImage);
      inputTensor = inputs.pixel_values;

      report(72, 'Removing background locally…');
      const outputDict = (await model({ input: inputs.pixel_values })) as Record<string, unknown>;
      rawOutput = outputDict.output ?? Object.values(outputDict)[0];

      if (!isOutputTensorLike(rawOutput) || !rawOutput.data || !Array.isArray(rawOutput.dims)) {
        throw new Error('Model returned an unexpected output format.');
      }

      if (!isNumericMatteArray(rawOutput.data)) {
        throw new Error('Model returned an unsupported alpha matte type.');
      }

      report(90, 'Applying transparent mask…');
      const dims = rawOutput.dims.map(Number);
      const srcH = dims[dims.length - 2];
      const srcW = dims[dims.length - 1];

      applyAlphaMatte(rgba, width, height, rawOutput.data, srcW, srcH);

      report(98, 'Finalizing transparent PNG…');
      postOut(
        {
          type: 'done',
          id,
          width,
          height,
          pixels: rgba.buffer,
          deviceUsed,
        },
        [rgba.buffer]
      );
    } catch (err) {
      const oom = isOutOfMemoryError(err);
      postOut({
        type: 'error',
        id,
        isOutOfMemory: oom,
        message: oom
          ? 'Your device ran out of memory while processing this image. Close other tabs and try a smaller photo.'
          : err instanceof Error
            ? `Background removal failed: ${err.message}`
            : 'Background removal failed. Please try another portrait image.',
      });
    } finally {
      disposeTensorIfSupported(inputTensor);
      disposeTensorIfSupported(rawOutput);
      inputTensor = null;
      rawOutput = null;
    }
  })();
};

function disposeTensorIfSupported(value: unknown): void {
  if (
    typeof value === 'object' &&
    value !== null &&
    'dispose' in value &&
    typeof (value as { dispose?: unknown }).dispose === 'function'
  ) {
    try {
      (value as { dispose: () => void }).dispose();
    } catch {
      // Ignore disposal errors on runtime tensors that auto-free
    }
  }
}
