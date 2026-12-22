import { ToolkitError, normalizeError } from '../../lib/errors';
import { getBaseName } from '../../lib/fileNames';
import {
  loadPdfJs,
  loadPdfLib,
  mapPdfJsError,
  uint8ToPdfBlob,
  type PdfOutputFile,
} from './loaders';

export interface CompressPdfOptions {
  dpi: number;
  quality: number;
  password?: string;
  signal?: AbortSignal;
}

export interface CompressPdfResult extends PdfOutputFile {
  originalSize: number;
  compressedSize: number;
  isLarger: boolean;
}

export async function compressPdf(
  file: File,
  options: CompressPdfOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<CompressPdfResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  let pdfjs: typeof import('pdfjs-dist') | null = null;
  let loadingTask: ReturnType<typeof import('pdfjs-dist').getDocument> | null = null;

  try {
    onProgress?.(4, 'Loading PDF engines…');
    const [loadedPdfJs, { PDFDocument }] = await Promise.all([loadPdfJs(), loadPdfLib()]);
    pdfjs = loadedPdfJs;

    const buffer = await file.arrayBuffer();
    const data = new Uint8Array(buffer);

    loadingTask = pdfjs.getDocument(
      options.password ? { data, password: options.password } : { data }
    );
    const sourceDoc = await loadingTask.promise;
    const totalPages = sourceDoc.numPages;

    const outDoc = await PDFDocument.create();
    const scale = Math.max(0.5, Math.min(4, options.dpi / 72));
    const quality = Math.max(0.1, Math.min(1, options.quality));

    // Render, encode to JPEG, embed, and release each page sequentially to keep memory low.
    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
      if (options.signal?.aborted) {
        throw new ToolkitError('UNKNOWN', 'Compression cancelled.');
      }

      const pct = 8 + Math.round(((pageNumber - 1) / totalPages) * 80);
      onProgress?.(pct, `Compressing page ${pageNumber} of ${totalPages}…`);

      const page = await sourceDoc.getPage(pageNumber);
      const baseViewport = page.getViewport({ scale: 1 });
      const renderViewport = page.getViewport({ scale });

      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(renderViewport.width));
      canvas.height = Math.max(1, Math.round(renderViewport.height));

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        page.cleanup();
        throw new ToolkitError(
          'FILE_TOO_LARGE',
          'Not enough browser memory to render this page at the selected DPI.'
        );
      }

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      await page.render({ canvas, viewport: renderViewport }).promise;
      page.cleanup();

      const jpegBlob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) =>
            b
              ? resolve(b)
              : reject(
                  new ToolkitError(
                    'FILE_TOO_LARGE',
                    'Could not encode rendered page as JPEG. Try a lower DPI.'
                  )
                ),
          'image/jpeg',
          quality
        );
      });

      canvas.width = 0;
      canvas.height = 0;

      const jpegBytes = new Uint8Array(await jpegBlob.arrayBuffer());
      const embedded = await outDoc.embedJpg(jpegBytes);
      const outPage = outDoc.addPage([baseViewport.width, baseViewport.height]);
      outPage.drawImage(embedded, {
        x: 0,
        y: 0,
        width: baseViewport.width,
        height: baseViewport.height,
      });
    }

    await sourceDoc.cleanup();

    onProgress?.(92, 'Saving compressed PDF…');
    const saved = await outDoc.save();
    const blob = uint8ToPdfBlob(saved);
    const baseName = getBaseName(file.name, { extension: '.pdf', fallback: 'document' });
    const originalSize = file.size;
    const compressedSize = blob.size;
    const isLarger = compressedSize >= originalSize;

    onProgress?.(
      100,
      isLarger
        ? 'Finished (output is larger than original)'
        : `Compressed ${totalPages} page${totalPages === 1 ? '' : 's'}`
    );

    return {
      name: `${baseName}-compressed.pdf`,
      blob,
      pageCount: totalPages,
      originalSize,
      compressedSize,
      isLarger,
    };
  } catch (err) {
    if (pdfjs) {
      throw mapPdfJsError(err, pdfjs, Boolean(options.password));
    }
    throw normalizeError(err);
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
