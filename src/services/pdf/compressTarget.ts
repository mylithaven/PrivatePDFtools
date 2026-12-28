import { getBaseName } from '../../lib/fileNames';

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
 * Parses a numeric KB/MB target input string into positive integer bytes, or undefined if invalid.
 */
export function parseTargetSizeBytes(rawValue: string, unit: 'kb' | 'mb'): number | undefined {
  const parsed = Number(rawValue.trim());
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return undefined;
  }
  const multiplier = unit === 'mb' ? 1024 * 1024 : 1024;
  return Math.max(1024, Math.round(parsed * multiplier));
}

/**
 * Ensures compressed PDF output filenames are unique (preserving "-compressed.pdf" naming).
 */
export function dedupeCompressedPdfNames(inputNames: readonly string[]): string[] {
  const used = new Map<string, number>();

  return inputNames.map((rawName, idx) => {
    const base = getBaseName(rawName, {
      extension: '.pdf',
      fallback: `document-${idx + 1}`,
    });
    const candidate = `${base}-compressed.pdf`;
    const key = candidate.toLowerCase();
    const seen = used.get(key) ?? 0;

    if (seen === 0) {
      used.set(key, 1);
      return candidate;
    }

    let suffix = seen + 1;
    let unique = `${base}-compressed-${suffix}.pdf`;
    while (used.has(unique.toLowerCase())) {
      suffix += 1;
      unique = `${base}-compressed-${suffix}.pdf`;
    }
    used.set(key, suffix);
    used.set(unique.toLowerCase(), 1);
    return unique;
  });
}
