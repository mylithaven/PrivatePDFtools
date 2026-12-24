import { ToolkitError, normalizeError } from '../../lib/errors';

let pdfLibPromise: Promise<typeof import('pdf-lib')> | null = null;
let pdfJsPromise: Promise<typeof import('pdfjs-dist')> | null = null;

export const STANDARD_PAGE_SIZES: Record<'a4' | 'letter', [number, number]> = {
  a4: [595.28, 841.89],
  letter: [612, 792],
};

export interface PdfOutputFile {
  name: string;
  blob: Blob;
  pageCount: number;
}

export function uint8ToPdfBlob(bytes: Uint8Array): Blob {
  const arrayBuffer = bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength
  ) as ArrayBuffer;
  return new Blob([arrayBuffer], { type: 'application/pdf' });
}

export function loadPdfLib(): Promise<typeof import('pdf-lib')> {
  if (!pdfLibPromise) {
    pdfLibPromise = import('pdf-lib');
  }
  return pdfLibPromise;
}

export async function loadPdfJs(): Promise<typeof import('pdfjs-dist')> {
  if (!pdfJsPromise) {
    pdfJsPromise = (async () => {
      const [pdfjs, workerModule] = await Promise.all([
        import('pdfjs-dist'),
        import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
      ]);
      pdfjs.GlobalWorkerOptions.workerSrc = workerModule.default;
      return pdfjs;
    })();
  }
  return pdfJsPromise;
}

export const PDFJS_WASM_URL = '/pdfjs-wasm/';

export function openPdfJsDocument(
  pdfjs: typeof import('pdfjs-dist'),
  data: Uint8Array,
  password?: string
): ReturnType<typeof import('pdfjs-dist').getDocument> {
  return pdfjs.getDocument(
    password
      ? { data, password, wasmUrl: PDFJS_WASM_URL }
      : { data, wasmUrl: PDFJS_WASM_URL }
  );
}

export function setPdfJsLoaderForTests(
  loader: (() => Promise<typeof import('pdfjs-dist')>) | null
): void {
  pdfJsPromise = loader ? loader() : null;
}

export function mapPdfJsError(
  err: unknown,
  pdfjs: typeof import('pdfjs-dist'),
  hadPassword: boolean
): ToolkitError {
  if (err && typeof err === 'object' && 'name' in err && (err as { name: unknown }).name === 'PasswordException') {
    const code = 'code' in err ? Number((err as { code: unknown }).code) : NaN;
    if (hadPassword || code === pdfjs.PasswordResponses.INCORRECT_PASSWORD) {
      return new ToolkitError('WRONG_PASSWORD', 'Incorrect password. Please try again.', err);
    }
    return new ToolkitError(
      'ENCRYPTED_PDF',
      'This PDF is password-protected. Enter the password to unlock it.',
      err
    );
  }
  return normalizeError(err);
}

/**
 * Loads a PDF into pdf-lib. For unencrypted PDFs, loads directly (vector-preserving).
 * For password-protected PDFs (which pdf-lib v1 cannot decrypt natively), unlocks
 * via pdf.js in memory and rebuilds an unencrypted pdf-lib document page by page.
 */
export async function loadPdfLibDocument(
  file: File,
  password?: string,
  onProgress?: (progress: number, message: string) => void
): Promise<import('pdf-lib').PDFDocument> {
  const { PDFDocument } = await loadPdfLib();
  const bytes = await file.arrayBuffer();

  try {
    return await PDFDocument.load(bytes);
  } catch (loadErr) {
    const normalized = normalizeError(loadErr);
    if (normalized.code !== 'ENCRYPTED_PDF') {
      throw normalized;
    }
  }

  if (!password) {
    throw new ToolkitError(
      'ENCRYPTED_PDF',
      'This PDF is password-protected. Enter the password to unlock it.'
    );
  }

  const pdfjs = await loadPdfJs();
  let loadingTask: ReturnType<typeof pdfjs.getDocument> | null = null;

  try {
    loadingTask = openPdfJsDocument(pdfjs, new Uint8Array(bytes.slice(0)), password);
    const pdfDoc = await loadingTask.promise;
    const totalPages = pdfDoc.numPages;
    const unlockedDoc = await PDFDocument.create();

    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
      onProgress?.(
        Math.round((pageNumber / totalPages) * 40),
        `Unlocking page ${pageNumber} of ${totalPages}…`
      );

      const page = await pdfDoc.getPage(pageNumber);
      const baseViewport = page.getViewport({ scale: 1 });
      const scale = 2;
      const renderViewport = page.getViewport({ scale });

      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(renderViewport.width));
      canvas.height = Math.max(1, Math.round(renderViewport.height));

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        page.cleanup();
        throw new ToolkitError('FILE_TOO_LARGE', 'Not enough browser memory to unlock this PDF.');
      }

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      await page.render({ canvas, viewport: renderViewport }).promise;
      page.cleanup();

      const jpgBlob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) =>
            b
              ? resolve(b)
              : reject(new ToolkitError('FILE_TOO_LARGE', 'Could not decode unlocked PDF page.')),
          'image/jpeg',
          0.92
        );
      });

      canvas.width = 0;
      canvas.height = 0;

      const jpgBytes = new Uint8Array(await jpgBlob.arrayBuffer());
      const embedded = await unlockedDoc.embedJpg(jpgBytes);
      const outPage = unlockedDoc.addPage([baseViewport.width, baseViewport.height]);
      outPage.drawImage(embedded, {
        x: 0,
        y: 0,
        width: baseViewport.width,
        height: baseViewport.height,
      });
    }

    await pdfDoc.cleanup();
    return unlockedDoc;
  } catch (err) {
    throw mapPdfJsError(err, pdfjs, true);
  } finally {
    if (loadingTask) {
      try {
        await loadingTask.destroy();
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}
