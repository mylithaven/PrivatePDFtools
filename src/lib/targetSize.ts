export type TargetUnit = 'kb' | 'mb';
export type TargetSizeMode = 'quality' | 'target';

/**
 * Parses a numeric KB/MB target input string into positive integer bytes, or undefined if invalid.
 */
export function parseTargetSizeBytes(rawValue: string, unit: TargetUnit): number | undefined {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return undefined;
  }

  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return undefined;
  }

  const multiplier = unit === 'mb' ? 1024 * 1024 : 1024;
  return Math.max(1024, Math.round(parsed * multiplier));
}

/**
 * Formats a byte count cleanly into a binary KB or MB target label (consistent with parseTargetSizeBytes).
 */
export function formatTargetLabel(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return '0 KB';
  }

  const mb = 1024 * 1024;
  if (bytes >= mb) {
    const value = Number((bytes / mb).toFixed(2));
    return `${value} MB`;
  }

  const kb = Math.max(1, Math.round(bytes / 1024));
  return `${kb} KB`;
}
