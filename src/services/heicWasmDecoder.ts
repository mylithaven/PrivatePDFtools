export const HEIC_WASM_URL = '/heif/libheif.wasm';

interface LibheifImageHandle {
  get_width(): number;
  get_height(): number;
  is_primary?(): boolean;
  display(imageData: ImageData, callback: (displayData: ImageData | null) => void): void;
  free(): void;
}

interface LibheifDecoderLike {
  decoder?: unknown;
  decode(buffer: Uint8Array | ArrayBuffer): LibheifImageHandle[];
}

interface LibheifModuleLike {
  HeifDecoder: new () => LibheifDecoderLike;
  heif_context_free?: (ctx: unknown) => void;
  ready?: Promise<unknown>;
}

let libheifPromise: Promise<LibheifModuleLike> | null = null;

function throwIfAborted(signal?: AbortSignal): void {
  if (!signal?.aborted) return;
  const err = new Error('Operation cancelled.');
  err.name = 'AbortError';
  throw err;
}

async function loadLibheif(): Promise<LibheifModuleLike> {
  if (!libheifPromise) {
    libheifPromise = (async () => {
      const [mod, wasmRes] = await Promise.all([
        import('libheif-js/libheif-wasm/libheif.js'),
        fetch(HEIC_WASM_URL),
      ]);
      if (!wasmRes.ok) {
        throw new Error(`Could not load local HEIC decoder (${wasmRes.status}).`);
      }
      const wasmBinary = new Uint8Array(await wasmRes.arrayBuffer());
      const rawDefault = (mod as { default?: unknown }).default;
      const factory = (typeof rawDefault === 'function' ? rawDefault : mod) as (opts?: {
        wasmBinary?: Uint8Array;
        locateFile?: (path: string) => string;
      }) => LibheifModuleLike | Promise<LibheifModuleLike>;

      const instance = await factory({
        wasmBinary,
        locateFile: (filePath: string) =>
          filePath.endsWith('.wasm') ? HEIC_WASM_URL : filePath,
      });
      if (instance.ready) {
        await instance.ready;
      }
      return instance;
    })().catch((err: unknown) => {
      libheifPromise = null;
      throw err;
    });
  }
  return libheifPromise;
}

export async function decodeHeicWithWasmToCanvas<T>(
  file: File,
  options: { signal?: AbortSignal; onStatus?: (message: string) => void },
  encodeCanvas: (canvas: HTMLCanvasElement, width: number, height: number) => Promise<T>
): Promise<T & { width: number; height: number }> {
  throwIfAborted(options.signal);
  options.onStatus?.('Loading local HEIC decoder (1.4 MB WASM, one-time)…');
  const libheif = await loadLibheif();
  throwIfAborted(options.signal);
  const bytes = new Uint8Array(await file.arrayBuffer());
  throwIfAborted(options.signal);

  const decoder = new libheif.HeifDecoder();
  const images = decoder.decode(bytes);

  if (!images || images.length === 0) {
    if (decoder.decoder && libheif.heif_context_free) {
      libheif.heif_context_free(decoder.decoder);
    }
    throw new Error('Could not find a readable image inside this HEIC/HEIF file.');
  }

  const tempCanvas = document.createElement('canvas');
  try {
    const primary = images.find((img) => img.is_primary?.()) ?? images[0];
    const width = primary.get_width();
    const height = primary.get_height();
    if (!width || !height) {
      throw new Error('This HEIC file reported invalid dimensions.');
    }

    tempCanvas.width = width;
    tempCanvas.height = height;
    const tempCtx = tempCanvas.getContext('2d');
    if (!tempCtx) {
      throw new Error('Could not create a canvas context in this browser.');
    }
    const imageData = tempCtx.createImageData(width, height);

    await new Promise<void>((resolve, reject) => {
      primary.display(imageData, (displayData) => {
        if (!displayData) {
          reject(new Error('HEIC decoding failed for this file.'));
          return;
        }
        resolve();
      });
    });

    throwIfAborted(options.signal);
    tempCtx.putImageData(imageData, 0, 0);
    const encoded = await encodeCanvas(tempCanvas, width, height);
    return { ...encoded, width, height };
  } finally {
    tempCanvas.width = 0;
    tempCanvas.height = 0;
    for (const img of images) {
      try {
        img.free();
      } catch {
        // Ignore cleanup failures
      }
    }
    if (decoder.decoder && libheif.heif_context_free) {
      try {
        libheif.heif_context_free(decoder.decoder);
      } catch {
        // Ignore context cleanup failures
      }
    }
  }
}
