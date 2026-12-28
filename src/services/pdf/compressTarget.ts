import { dedupeOutputFilenames } from '../../lib/batchNames';
import { getBaseName } from '../../lib/fileNames';
export { parseTargetSizeBytes, type TargetUnit } from '../../lib/targetSize';

export const TARGET_DPI_STEPS: readonly number[] = [150, 120, 100, 72];

export const TARGET_QUALITY_TIERS: readonly number[] = [
  0.85,
  0.7,
  0.55,
  0.42,
  0.3,
  0.2,
  0.12,
];

/**
 * Estimates fixed PDF object overhead beyond raw JPEG streams.
 */
export function estimatePdfContainerOverhead(totalPages: number): number {
  return 2048 + Math.max(1, totalPages) * 512;
}

/**
 * Picks DPI candidates (highest first, ending at 72 DPI) appropriate for the per-page byte budget.
 */
export function pickDpiLadderForTarget(targetBytes: number, totalPages: number): number[] {
  const safePages = Math.max(1, totalPages);
  const budgetPerPage = Math.max(0, targetBytes) / safePages;

  if (budgetPerPage >= 110 * 1024) {
    return [150, 120, 100, 72];
  }
  if (budgetPerPage >= 60 * 1024) {
    return [120, 100, 72];
  }
  if (budgetPerPage >= 32 * 1024) {
    return [100, 72];
  }
  return [72];
}

/**
 * Picks the highest-quality tier whose estimated PDF total fits within targetBytes,
 * or falls back to the smallest tier index when none fit.
 */
export function selectBestTierIndex(
  tierByteTotals: readonly number[],
  targetBytes: number,
  totalPages: number
): { index: number; fitsEstimate: boolean } {
  if (tierByteTotals.length === 0) {
    return { index: 0, fitsEstimate: false };
  }

  const overhead = estimatePdfContainerOverhead(totalPages);
  for (let i = 0; i < tierByteTotals.length; i += 1) {
    if (tierByteTotals[i] + overhead <= targetBytes) {
      return { index: i, fitsEstimate: true };
    }
  }

  let smallestIndex = 0;
  for (let i = 1; i < tierByteTotals.length; i += 1) {
    if (tierByteTotals[i] < tierByteTotals[smallestIndex]) {
      smallestIndex = i;
    }
  }
  return { index: smallestIndex, fitsEstimate: false };
}

/**
 * Ensures compressed PDF output filenames are unique (preserving "-compressed.pdf" naming).
 */
export function dedupeCompressedPdfNames(inputNames: readonly string[]): string[] {
  return dedupeOutputFilenames(inputNames, (rawName, idx) => {
    const base = getBaseName(rawName, {
      extension: '.pdf',
      fallback: `document-${idx + 1}`,
    });
    return `${base}-compressed.pdf`;
  });
}
