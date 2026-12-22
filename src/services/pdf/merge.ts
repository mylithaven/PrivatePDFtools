import { ToolkitError, normalizeError } from '../../lib/errors';
import { loadPdfLib, loadPdfLibDocument } from './loaders';

export interface MergePdfResult {
  blob: Blob;
  pageCount: number;
}

export async function mergePdfFiles(
  files: File[],
  onProgress?: (progress: number, message: string) => void,
  passwords?: Array<string | undefined>
): Promise<MergePdfResult> {
  if (files.length < 2) {
    throw new ToolkitError('INVALID_FILE', 'Please select at least 2 PDF files to merge.');
  }

  try {
    onProgress?.(5, 'Loading PDF engine…');
    const { PDFDocument } = await loadPdfLib();
    const mergedPdf = await PDFDocument.create();

    let totalPages = 0;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file || file.size === 0) {
        throw new ToolkitError('INVALID_FILE', `"${file?.name ?? 'File'}" appears to be empty.`);
      }

      const stepProgress = 10 + Math.round((i / files.length) * 75);
      onProgress?.(stepProgress, `Reading ${i + 1} of ${files.length}…`);

      const sourcePdf = await loadPdfLibDocument(file, passwords?.[i], onProgress);
      const copiedPages = await mergedPdf.copyPages(sourcePdf, sourcePdf.getPageIndices());

      for (const page of copiedPages) {
        mergedPdf.addPage(page);
        totalPages += 1;
      }
    }

    onProgress?.(92, 'Saving merged PDF…');
    const mergedBytes = await mergedPdf.save();
    const arrayBuffer = mergedBytes.buffer.slice(
      mergedBytes.byteOffset,
      mergedBytes.byteOffset + mergedBytes.byteLength
    ) as ArrayBuffer;
    const blob = new Blob([arrayBuffer], { type: 'application/pdf' });

    onProgress?.(100, `Merged ${totalPages} page${totalPages === 1 ? '' : 's'}`);
    return { blob, pageCount: totalPages };
  } catch (err) {
    throw normalizeError(err);
  }
}
