export const LOCAL_BG_MODEL_ID = 'Xenova/modnet';
export const LOCAL_BG_MODEL_PATH = '/models/';
export const LOCAL_ORT_WASM_PATH = '/ort/';
export const MODEL_CACHE_NAME = 'toolkit-models-v1';

export type LocalOrtDevice = 'webgpu' | 'wasm';

interface OrtWasmConfig {
  wasmPaths?: string | { mjs?: string; wasm?: string };
  proxy?: boolean;
  numThreads?: number;
}

interface ModelAssetEntry {
  url: string;
  bytes: number;
}

const MODEL_CORE_ASSETS: readonly ModelAssetEntry[] = [
  { url: '/models/Xenova/modnet/config.json', bytes: 83 },
  { url: '/models/Xenova/modnet/preprocessor_config.json', bytes: 365 },
  { url: '/models/Xenova/modnet/onnx/model_quantized.onnx', bytes: 6632188 },
];

const ORT_WASM_ASSETS: readonly ModelAssetEntry[] = [
  { url: '/ort/ort-wasm-simd-threaded.mjs', bytes: 24381 },
  { url: '/ort/ort-wasm-simd-threaded.wasm', bytes: 14264838 },
];

const ORT_JSPI_ASSETS: readonly ModelAssetEntry[] = [
  { url: '/ort/ort-wasm-simd-threaded.jspi.mjs', bytes: 50918 },
  { url: '/ort/ort-wasm-simd-threaded.jspi.wasm', bytes: 16811691 },
];

type TransformersModule = typeof import('@huggingface/transformers');

let transformersPromise: Promise<TransformersModule> | null = null;

export function supportsWebGpu(): boolean {
  return typeof navigator !== 'undefined' && 'gpu' in navigator;
}

export function supportsWasmJspi(): boolean {
  return (
    typeof WebAssembly !== 'undefined' &&
    typeof (WebAssembly as unknown as { Suspending?: unknown }).Suspending === 'function'
  );
}

export function getPreferredLocalDevice(): LocalOrtDevice {
  return supportsWebGpu() && supportsWasmJspi() ? 'webgpu' : 'wasm';
}

export function getRequiredModelAssets(
  device: LocalOrtDevice = getPreferredLocalDevice()
): readonly ModelAssetEntry[] {
  const runtime = device === 'webgpu' ? ORT_JSPI_ASSETS : ORT_WASM_ASSETS;
  return [...MODEL_CORE_ASSETS, ...runtime];
}

export function getEstimatedModelBytes(
  device: LocalOrtDevice = getPreferredLocalDevice()
): number {
  return getRequiredModelAssets(device).reduce((sum, item) => sum + item.bytes, 0);
}

export function isCacheApiAvailable(): boolean {
  return typeof caches !== 'undefined';
}

export async function isModelCached(
  device: LocalOrtDevice = getPreferredLocalDevice()
): Promise<boolean> {
  if (!isCacheApiAvailable()) return false;
  try {
    const cache = await caches.open(MODEL_CACHE_NAME);
    const assets = getRequiredModelAssets(device);
    for (const asset of assets) {
      const hit = await cache.match(asset.url);
      if (!hit) return false;
    }
    return true;
  } catch {
    return false;
  }
}

export interface ModelDownloadProgress {
  loadedBytes: number;
  totalBytes: number;
  percent: number;
  currentFile: string;
}

export async function downloadModelToCache(
  onProgress?: (progress: ModelDownloadProgress) => void,
  signal?: AbortSignal,
  device: LocalOrtDevice = getPreferredLocalDevice()
): Promise<void> {
  if (!isCacheApiAvailable()) {
    throw new Error('Browser Cache API is unavailable in this browser context.');
  }

  const assets = getRequiredModelAssets(device);
  const totalBytes = assets.reduce((sum, a) => sum + a.bytes, 0);
  const cache = await caches.open(MODEL_CACHE_NAME);
  let loadedCompleted = 0;

  for (const asset of assets) {
    if (signal?.aborted) {
      throw new DOMException('Model download cancelled.', 'AbortError');
    }

    const filename = asset.url.split('/').pop() ?? asset.url;
    const existing = await cache.match(asset.url);
    if (existing) {
      loadedCompleted += asset.bytes;
      onProgress?.({
        loadedBytes: loadedCompleted,
        totalBytes,
        percent: Math.min(100, Math.round((loadedCompleted / totalBytes) * 100)),
        currentFile: filename,
      });
      continue;
    }

    const response = await fetch(asset.url, { signal, cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`Failed to download ${filename} (HTTP ${response.status}).`);
    }

    const contentType = response.headers.get('content-type') ?? undefined;
    if (!response.body) {
      const buffer = await response.arrayBuffer();
      await cache.put(
        asset.url,
        new Response(buffer, {
          status: 200,
          headers: contentType ? { 'Content-Type': contentType } : undefined,
        })
      );
      loadedCompleted += buffer.byteLength || asset.bytes;
      onProgress?.({
        loadedBytes: Math.min(totalBytes, loadedCompleted),
        totalBytes,
        percent: Math.min(100, Math.round((loadedCompleted / totalBytes) * 100)),
        currentFile: filename,
      });
      continue;
    }

    const reader = response.body.getReader();
    const chunks: Uint8Array[] = [];
    let fileLoaded = 0;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        chunks.push(value);
        fileLoaded += value.byteLength;
        const totalSoFar = loadedCompleted + fileLoaded;
        onProgress?.({
          loadedBytes: Math.min(totalBytes, totalSoFar),
          totalBytes,
          percent: Math.min(99, Math.round((totalSoFar / totalBytes) * 100)),
          currentFile: filename,
        });
      }
    }

    const merged = new Uint8Array(fileLoaded);
    let offset = 0;
    for (const chunk of chunks) {
      merged.set(chunk, offset);
      offset += chunk.byteLength;
    }

    await cache.put(
      asset.url,
      new Response(merged.buffer, {
        status: 200,
        headers: contentType ? { 'Content-Type': contentType } : undefined,
      })
    );
    loadedCompleted += fileLoaded;
  }

  onProgress?.({
    loadedBytes: totalBytes,
    totalBytes,
    percent: 100,
    currentFile: 'Complete',
  });
}

export async function deleteModelCache(): Promise<void> {
  if (!isCacheApiAvailable()) return;
  try {
    await caches.delete(MODEL_CACHE_NAME);
  } catch {
    // Ignore storage deletion errors
  }
}

export function configureOrtWasmPaths(
  env: TransformersModule['env'],
  device: LocalOrtDevice
): void {
  const base =
    device === 'webgpu'
      ? `${LOCAL_ORT_WASM_PATH}ort-wasm-simd-threaded.jspi`
      : `${LOCAL_ORT_WASM_PATH}ort-wasm-simd-threaded`;

  const onnxBackend = env.backends.onnx as { wasm?: OrtWasmConfig } | undefined;
  if (onnxBackend?.wasm) {
    onnxBackend.wasm.wasmPaths = {
      mjs: `${base}.mjs`,
      wasm: `${base}.wasm`,
    };
    onnxBackend.wasm.proxy = false;
  }
}

/**
 * Dynamically imports `@huggingface/transformers` and forces strictly local
 * model and ONNX Runtime WASM loading. Remote requests to Hugging Face or
 * third-party CDNs are completely disabled.
 */
export function loadLocalTransformers(
  device: LocalOrtDevice = getPreferredLocalDevice()
): Promise<TransformersModule> {
  if (!transformersPromise) {
    transformersPromise = import('@huggingface/transformers').then((mod) => {
      const { env } = mod;

      env.allowRemoteModels = false;
      env.allowLocalModels = true;
      env.localModelPath = LOCAL_BG_MODEL_PATH;
      env.remoteHost = '';
      // Avoid duplicating the model into transformers-cache; we manage
      // caching explicitly under "toolkit-models-v1".
      env.useBrowserCache = false;

      configureOrtWasmPaths(env, device);

      return mod;
    });
  }
  return transformersPromise;
}
