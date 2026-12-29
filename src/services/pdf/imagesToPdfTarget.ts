import { ToolkitError } from '../../lib/errors';

export type ImageToPdfPageSize = 'fit' | 'a4' | 'letter';

export interface ImagePdfScaleTier {
  maxEdgePx: number | null;
  quality: number;
}

export const IMAGE_PDF_SCALE_TIERS: readonly ImagePdfScaleTier[] = [
  { maxEdgePx: null, quality: 0.88 },
  { maxEdgePx: 2200, quality: 0.72 },
  { maxEdgePx: 1800, quality: 0.56 },
  { maxEdgePx: 1400, quality: 0.42 },
  { maxEdgePx: 1100, quality: 0.3 },
  { maxEdgePx: 850, quality: 0.2 },
  { maxEdgePx: 640, quality: 0.12 },
];

export function sanitizePdfFilename(raw?: string): string {
  const cleaned = raw?.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '') ?? '';
  if (!cleaned) return 'images.pdf';
  return cleaned.toLowerCase().endsWith('.pdf') ? cleaned : `${cleaned}.pdf`;
}

export function buildImagePdfTierPlan(
  targetBytes: number,
  imageCount: number
): ImagePdfScaleTier[] {
  const safeImages = Math.max(1, imageCount);
  const budgetPerImage = Math.max(0, targetBytes) / safeImages;

  let startIndex = 0;
  if (budgetPerImage < 35 * 1024) {
    startIndex = 4;
  } else if (budgetPerImage < 65 * 1024) {
    startIndex = 3;
  } else if (budgetPerImage < 120 * 1024) {
    startIndex = 2;
  } else if (budgetPerImage < 240 * 1024) {
    startIndex = 1;
  }

  return IMAGE_PDF_SCALE_TIERS.slice(startIndex);
}

export function scaleDimensionsToMaxEdge(
  width: number,
  height: number,
  maxEdgePx: number | null
): { width: number; height: number } {
  const safeW = Math.max(1, Math.round(width));
  const safeH = Math.max(1, Math.round(height));
  if (!maxEdgePx || maxEdgePx <= 0) {
    return { width: safeW, height: safeH };
  }
  const longest = Math.max(safeW, safeH);
  if (longest <= maxEdgePx) {
    return { width: safeW, height: safeH };
  }
  const ratio = maxEdgePx / longest;
  return {
    width: Math.max(1, Math.round(safeW * ratio)),
    height: Math.max(1, Math.round(safeH * ratio)),
  };
}

export function selectSmallestImagePdfCandidate<T extends { blob: { size: number } }>(
  candidates: readonly T[]
): T {
  if (candidates.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'Could not create a PDF from these images.');
  }
  let best = candidates[0];
  for (let i = 1; i < candidates.length; i += 1) {
    if (candidates[i].blob.size < best.blob.size) {
      best = candidates[i];
    }
  }
  return best;
}
