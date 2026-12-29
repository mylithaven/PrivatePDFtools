export type HashInputMode = 'file' | 'multi' | 'text' | 'compare';

export const HEX_64_REGEX = /^[0-9a-f]{64}$/;

export interface Sha256ComparisonState {
  expectedNormalized: string;
  hasComparison: boolean;
  isMatch: boolean;
  isValidHex64: boolean;
}

export function getSha256ComparisonState(
  hash: string,
  expectedHash: string
): Sha256ComparisonState {
  const expectedNormalized = expectedHash.trim().toLowerCase();
  const hasComparison = Boolean(hash && expectedNormalized);
  const isMatch = hasComparison && hash.toLowerCase() === expectedNormalized;
  const isValidHex64 = !expectedNormalized || HEX_64_REGEX.test(expectedNormalized);

  return { expectedNormalized, hasComparison, isMatch, isValidHex64 };
}

export function getUtf8ByteCount(text: string): number {
  if (!text) return 0;
  return new TextEncoder().encode(text).length;
}
