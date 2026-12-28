/// <reference lib="webworker" />
import { getBaseName } from '../lib/fileNames';

export type PdfQuickWorkerRequest =
  | {
      type: 'merge';
      files: File[];
    }
  | {
      type: 'split';
      files: File[];
    }
  | {
      type: 'images-to-pdf';
      files: File[];
      pageSize: 'fit' | 'a4' | 'letter';
      marginPt: number;
    };

export interface PdfQuickWorkerOutput {
  stem: string;
  ext: 'pdf';
  sourceName: string;
  blob: Blob;
  originalSize: number;
  pageNumber?: number;
  totalPages?: number;
}

export type PdfQuickWorkerResponse =
  | { type: 'progress'; progress: number; currentFile: number; totalFiles: number; detail: string }
  | { type: 'done'; outputs: PdfQuickWorkerOutput[] }
  | { type: 'error'; message: string };

const STANDARD_PAGE_SIZES: Record<'a4' | 'letter', [number, number]> = {
  a4: [595.28, 841.89],
  letter: [612, 792],
};

function uint8ToPdfBlob(bytes: Uint8Array): Blob {
  const buffer = bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength
  ) as ArrayBuffer;
  return new Blob([buffer], { type: 'application/pdf' });
}

async function imageFileToEmbedBytesInWorker(
  file: File
): Promise<{ bytes: Uint8Array; kind: 'jpg' | 'png' }> {
  const mime = file.type.toLowerCase();
  if (mime === 'image/jpeg' || mime === 'image/jpg') {
    return { bytes: new Uint8Array(await file.arrayBuffer()), kind: 'jpg' };
  }
  if (mime === 'image/png') {
    return { bytes: new Uint8Array(await file.arrayBuffer()), kind: 'png' };
  }

  if (typeof OffscreenCanvas === 'undefined' || typeof createImageBitmap === 'undefined') {
    throw new Error('OffscreenCanvas image decoding is unavailable in this worker.');
  }

  const bitmap = await createImageBitmap(file);
  const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
  try {
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error(`Could not decode "${file.name}".`);
    }
    ctx.drawImage(bitmap, 0, 0);
    const pngBlob = await canvas.convertToBlob({ type: 'image/png' });
    return { bytes: new Uint8Array(await pngBlob.arrayBuffer()), kind: 'png' };
  } finally {
    bitmap.close();
    canvas.width = 0;
    canvas.height = 0;
  }
}

async function runMerge(files: File[]) {
  if (files.length < 2) {
    throw new Error('Please select at least 2 PDF files to merge.');
  }

  const { PDFDocument } = await import('pdf-lib');
  const mergedPdf = await PDFDocument.create();
  const totalOriginal = files.reduce((sum, f) => sum + f.size, 0);
  let totalPages = 0;

  for (let i = 0; i < files.length; i += 1) {
    const file = files[i];
    if (!file || file.size === 0) {
      throw new Error(`"${file?.name ?? 'File'}" appears to be empty.`);
    }

    self.postMessage({
      type: 'progress',
      progress: Math.round(10 + (i / files.length) * 75),
      currentFile: i + 1,
      totalFiles: files.length,
      detail: file.name,
    } satisfies PdfQuickWorkerResponse);

    const bytes = await file.arrayBuffer();
    const sourcePdf = await PDFDocument.load(bytes);
    const copied = await mergedPdf.copyPages(sourcePdf, sourcePdf.getPageIndices());
    for (const page of copied) {
      mergedPdf.addPage(page);
      totalPages += 1;
    }
  }

  self.postMessage({
    type: 'progress',
    progress: 92,
    currentFile: files.length,
    totalFiles: files.length,
    detail: 'Saving merged PDF…',
  } satisfies PdfQuickWorkerResponse);

  const saved = await mergedPdf.save();
  const firstStem = getBaseName(files[0].name, {
    extension: '.pdf',
    fallback: 'merged',
    sanitize: true,
  });

  self.postMessage({
    type: 'done',
    outputs: [
      {
        stem: firstStem,
        ext: 'pdf',
        sourceName: files[0].name,
        blob: uint8ToPdfBlob(saved),
        originalSize: totalOriginal,
        totalPages,
      },
    ],
  } satisfies PdfQuickWorkerResponse);
}

async function runSplit(files: File[]) {
  if (files.length === 0) {
    throw new Error('Please select at least one PDF file.');
  }

  const { PDFDocument } = await import('pdf-lib');
  const outputs: PdfQuickWorkerOutput[] = [];

  for (let fileIdx = 0; fileIdx < files.length; fileIdx += 1) {
    const file = files[fileIdx];
    if (!file || file.size === 0) {
      throw new Error(`"${file?.name ?? 'File'}" appears to be empty.`);
    }

    const bytes = await file.arrayBuffer();
    const sourcePdf = await PDFDocument.load(bytes);
    const pageCount = sourcePdf.getPageCount();
    const stem = getBaseName(file.name, {
      extension: '.pdf',
      fallback: 'document',
      sanitize: true,
    });
    const approxOrigPerPage = pageCount > 0 ? Math.max(1, Math.round(file.size / pageCount)) : file.size;

    for (let pageIdx = 0; pageIdx < pageCount; pageIdx += 1) {
      const fileSpan = 90 / files.length;
      const pct = Math.round(5 + fileIdx * fileSpan + (pageIdx / Math.max(1, pageCount)) * fileSpan);
      self.postMessage({
        type: 'progress',
        progress: Math.min(96, pct),
        currentFile: fileIdx + 1,
        totalFiles: files.length,
        detail: `${file.name} (${pageIdx + 1}/${pageCount})`,
      } satisfies PdfQuickWorkerResponse);

      const outDoc = await PDFDocument.create();
      const [copied] = await outDoc.copyPages(sourcePdf, [pageIdx]);
      outDoc.addPage(copied);
      const saved = await outDoc.save();

      outputs.push({
        stem,
        ext: 'pdf',
        sourceName: file.name,
        blob: uint8ToPdfBlob(saved),
        originalSize: approxOrigPerPage,
        pageNumber: pageIdx + 1,
        totalPages: pageCount,
      });
    }
  }

  self.postMessage({
    type: 'done',
    outputs,
  } satisfies PdfQuickWorkerResponse);
}

async function runImagesToPdf(
  files: File[],
  pageSize: 'fit' | 'a4' | 'letter',
  marginPt: number
) {
  if (files.length === 0) {
    throw new Error('Please select at least one image.');
  }

  const { PDFDocument } = await import('pdf-lib');
  const pdfDoc = await PDFDocument.create();
  const totalOriginal = files.reduce((sum, f) => sum + f.size, 0);

  for (let i = 0; i < files.length; i += 1) {
    const file = files[i];
    if (!file || file.size === 0) {
      throw new Error(`"${file?.name ?? 'Image'}" appears to be empty.`);
    }

    self.postMessage({
      type: 'progress',
      progress: Math.round(8 + (i / files.length) * 80),
      currentFile: i + 1,
      totalFiles: files.length,
      detail: file.name,
    } satisfies PdfQuickWorkerResponse);

    const { bytes, kind } = await imageFileToEmbedBytesInWorker(file);
    const embedded = kind === 'jpg' ? await pdfDoc.embedJpg(bytes) : await pdfDoc.embedPng(bytes);

    const imgWidth = embedded.width;
    const imgHeight = embedded.height;
    const margin = Math.max(0, marginPt);

    let pageWidth: number;
    let pageHeight: number;
    if (pageSize === 'fit') {
      pageWidth = imgWidth + margin * 2;
      pageHeight = imgHeight + margin * 2;
    } else {
      const [shortSide, longSide] = STANDARD_PAGE_SIZES[pageSize];
      const isLandscape = imgWidth > imgHeight;
      pageWidth = isLandscape ? longSide : shortSide;
      pageHeight = isLandscape ? shortSide : longSide;
    }

    const maxDrawWidth = Math.max(1, pageWidth - margin * 2);
    const maxDrawHeight = Math.max(1, pageHeight - margin * 2);
    const scale = Math.min(maxDrawWidth / imgWidth, maxDrawHeight / imgHeight);
    const drawWidth = imgWidth * scale;
    const drawHeight = imgHeight * scale;

    const page = pdfDoc.addPage([pageWidth, pageHeight]);
    page.drawImage(embedded, {
      x: (pageWidth - drawWidth) / 2,
      y: (pageHeight - drawHeight) / 2,
      width: drawWidth,
      height: drawHeight,
    });
  }

  self.postMessage({
    type: 'progress',
    progress: 94,
    currentFile: files.length,
    totalFiles: files.length,
    detail: 'Saving PDF…',
  } satisfies PdfQuickWorkerResponse);

  const saved = await pdfDoc.save();
  const firstStem = getBaseName(files[0].name, { fallback: 'images', sanitize: true });

  self.postMessage({
    type: 'done',
    outputs: [
      {
        stem: firstStem,
        ext: 'pdf',
        sourceName: files[0].name,
        blob: uint8ToPdfBlob(saved),
        originalSize: totalOriginal,
        totalPages: files.length,
      },
    ],
  } satisfies PdfQuickWorkerResponse);
}

self.addEventListener('message', async (event: MessageEvent<PdfQuickWorkerRequest>) => {
  const req = event.data;
  try {
    if (req.type === 'merge') {
      await runMerge(req.files);
    } else if (req.type === 'split') {
      await runSplit(req.files);
    } else {
      await runImagesToPdf(req.files, req.pageSize, req.marginPt);
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'PDF processing failed.';
    self.postMessage({ type: 'error', message } satisfies PdfQuickWorkerResponse);
  }
});
