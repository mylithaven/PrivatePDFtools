import type { PDFDocument as PdfLibDocument } from 'pdf-lib';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import { ToolkitError } from '../../lib/errors';
import {
  TARGET_QUALITY_TIERS,
  estimatePdfContainerOverhead,
  pickDpiLadderForTarget,
  selectBestTierIndex,
} from './compressTarget';
import { uint8ToPdfBlob } from './loaders';

const MULTI_TIER_PAGE_LIMIT = 30;

interface EncodedPageTiers {
  width: number;
  height: number;
  tiers: Uint8Array[];
}

export function checkCompressionAborted(signal?: AbortSignal): void {
  if (signal?.aborted) {
    throw new ToolkitError('UNKNOWN', 'Compression cancelled.');
  }
}

async function encodeCanvasToJpegBytes(
  canvas: HTMLCanvasElement,
  quality: number
): Promise<Uint8Array> {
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
  return new Uint8Array(await jpegBlob.arrayBuffer());
}

async function renderPageCanvas(
  sourceDoc: PDFDocumentProxy,
  pageNumber: number,
  scale: number
): Promise<{ canvas: HTMLCanvasElement; width: number; height: number }> {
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

  return {
    canvas,
    width: baseViewport.width,
    height: baseViewport.height,
  };
}

async function buildPdfFromJpegPages(
  PDFDocument: typeof PdfLibDocument,
  pages: ReadonlyArray<{ width: number; height: number; jpegBytes: Uint8Array }>
): Promise<Blob> {
  const outDoc = await PDFDocument.create();
  for (const page of pages) {
    const embedded = await outDoc.embedJpg(page.jpegBytes);
    const outPage = outDoc.addPage([page.width, page.height]);
    outPage.drawImage(embedded, {
      x: 0,
      y: 0,
      width: page.width,
      height: page.height,
    });
  }
  const saved = await outDoc.save();
  return uint8ToPdfBlob(saved);
}

export async function runSinglePass(
  PDFDocument: typeof PdfLibDocument,
  sourceDoc: PDFDocumentProxy,
  totalPages: number,
  dpi: number,
  quality: number,
  signal?: AbortSignal,
  onPageProgress?: (pageNumber: number) => void
): Promise<Blob> {
  const outDoc = await PDFDocument.create();
  const scale = Math.max(0.5, Math.min(4, dpi / 72));
  const clampedQuality = Math.max(0.1, Math.min(1, quality));

  for (let pageNumber = 1; pageNumber <= totalPages; pageNumber += 1) {
    checkCompressionAborted(signal);
    onPageProgress?.(pageNumber);

    const rendered = await renderPageCanvas(sourceDoc, pageNumber, scale);
    let jpegBytes: Uint8Array;
    try {
      jpegBytes = await encodeCanvasToJpegBytes(rendered.canvas, clampedQuality);
    } finally {
      rendered.canvas.width = 0;
      rendered.canvas.height = 0;
    }

    const embedded = await outDoc.embedJpg(jpegBytes);
    const outPage = outDoc.addPage([rendered.width, rendered.height]);
    outPage.drawImage(embedded, {
      x: 0,
      y: 0,
      width: rendered.width,
      height: rendered.height,
    });
  }

  const saved = await outDoc.save();
  return uint8ToPdfBlob(saved);
}

export async function compressWithTargetSize(
  PDFDocument: typeof PdfLibDocument,
  sourceDoc: PDFDocumentProxy,
  totalPages: number,
  targetBytes: number,
  signal?: AbortSignal,
  onProgress?: (progress: number, message: string) => void
): Promise<{ blob: Blob; usedDpi: number; usedQuality: number; targetMet: boolean }> {
  const dpiLadder = pickDpiLadderForTarget(targetBytes, totalPages);
  let smallest: { blob: Blob; usedDpi: number; usedQuality: number } | null = null;

  if (totalPages <= MULTI_TIER_PAGE_LIMIT) {
    for (let dpiIndex = 0; dpiIndex < dpiLadder.length; dpiIndex += 1) {
      const dpi = dpiLadder[dpiIndex];
      const scale = Math.max(0.5, Math.min(4, dpi / 72));
      const encodedPages: EncodedPageTiers[] = [];
      const tierTotals = new Array<number>(TARGET_QUALITY_TIERS.length).fill(0);

      for (let pageNumber = 1; pageNumber <= totalPages; pageNumber += 1) {
        checkCompressionAborted(signal);
        const pct = Math.min(
          86,
          8 + Math.round(((dpiIndex * totalPages + pageNumber - 1) / (dpiLadder.length * totalPages)) * 78)
        );
        onProgress?.(pct, `Optimizing at ${dpi} DPI (page ${pageNumber} of ${totalPages})…`);

        const rendered = await renderPageCanvas(sourceDoc, pageNumber, scale);
        const pageTiers: Uint8Array[] = [];
        try {
          for (let ti = 0; ti < TARGET_QUALITY_TIERS.length; ti += 1) {
            const bytes = await encodeCanvasToJpegBytes(rendered.canvas, TARGET_QUALITY_TIERS[ti]);
            pageTiers.push(bytes);
            tierTotals[ti] += bytes.byteLength;
          }
        } finally {
          rendered.canvas.width = 0;
          rendered.canvas.height = 0;
        }

        encodedPages.push({
          width: rendered.width,
          height: rendered.height,
          tiers: pageTiers,
        });
      }

      const { index: startIndex, fitsEstimate } = selectBestTierIndex(
        tierTotals,
        targetBytes,
        totalPages
      );
      const isLastDpi = dpiIndex === dpiLadder.length - 1;

      if (!fitsEstimate && !isLastDpi) {
        const minEstimated =
          tierTotals[startIndex] + estimatePdfContainerOverhead(totalPages);
        if (smallest && minEstimated >= smallest.blob.size) {
          continue;
        }
      }

      for (let ti = startIndex; ti < TARGET_QUALITY_TIERS.length; ti += 1) {
        checkCompressionAborted(signal);
        onProgress?.(88, `Checking ${dpi} DPI at ${Math.round(TARGET_QUALITY_TIERS[ti] * 100)}% quality…`);
        const candidateBlob = await buildPdfFromJpegPages(
          PDFDocument,
          encodedPages.map((p) => ({
            width: p.width,
            height: p.height,
            jpegBytes: p.tiers[ti],
          }))
        );

        const candidate = {
          blob: candidateBlob,
          usedDpi: dpi,
          usedQuality: TARGET_QUALITY_TIERS[ti],
        };
        if (!smallest || candidate.blob.size < smallest.blob.size) {
          smallest = candidate;
        }
        if (candidateBlob.size <= targetBytes) {
          return { ...candidate, targetMet: true };
        }
        if (!fitsEstimate) {
          break;
        }
      }
    }
  } else {
    for (let dpiIndex = 0; dpiIndex < dpiLadder.length; dpiIndex += 1) {
      const dpi = dpiLadder[dpiIndex];
      const basePct = 10 + dpiIndex * 18;
      let low = 0.12;
      let high = 0.78;
      let bestForDpi: { blob: Blob; usedDpi: number; usedQuality: number } | null = null;

      onProgress?.(basePct, `Testing ${dpi} DPI for target size…`);
      const floorBlob = await runSinglePass(PDFDocument, sourceDoc, totalPages, dpi, low, signal);
      if (!smallest || floorBlob.size < smallest.blob.size) {
        smallest = { blob: floorBlob, usedDpi: dpi, usedQuality: low };
      }

      if (floorBlob.size > targetBytes) {
        continue;
      }

      bestForDpi = { blob: floorBlob, usedDpi: dpi, usedQuality: low };
      for (let iter = 0; iter < 3; iter += 1) {
        const mid = Number(((low + high) / 2).toFixed(2));
        onProgress?.(
          Math.min(88, basePct + (iter + 1) * 5),
          `Refining ${dpi} DPI quality (${Math.round(mid * 100)}%)…`
        );
        const blob = await runSinglePass(PDFDocument, sourceDoc, totalPages, dpi, mid, signal);
        if (!smallest || blob.size < smallest.blob.size) {
          smallest = { blob, usedDpi: dpi, usedQuality: mid };
        }
        if (blob.size <= targetBytes) {
          bestForDpi = { blob, usedDpi: dpi, usedQuality: mid };
          low = mid;
        } else {
          high = mid;
        }
      }

      if (bestForDpi) {
        return { ...bestForDpi, targetMet: true };
      }
    }
  }

  if (!smallest) {
    throw new ToolkitError('INVALID_FILE', 'Could not generate a compressed PDF.');
  }
  return { ...smallest, targetMet: smallest.blob.size <= targetBytes };
}
