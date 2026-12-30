export function calculateSavedPercent(originalSize: number, newSize: number): number {
  if (originalSize <= 0) return 0;
  return Math.round(((originalSize - newSize) / originalSize) * 100);
}

export function hasAnyUnmetTarget(items: ReadonlyArray<{ targetMet?: boolean }>): boolean {
  return items.some((item) => item.targetMet === false);
}
