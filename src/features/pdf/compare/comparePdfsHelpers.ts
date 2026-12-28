export interface CompareDiffLineStyle {
  bg: string;
  markBg: string;
  marker: string;
  markerColor: string;
}

export function getInitialActivePage(pages: ReadonlyArray<{ pageNumber: number; hasChanges: boolean }>): number {
  const firstChanged = pages.find((p) => p.hasChanges);
  return firstChanged?.pageNumber ?? 1;
}

export function getCompareLineMeta(kind: 'add' | 'remove' | 'equal'): CompareDiffLineStyle {
  return {
    bg:
      kind === 'add'
        ? 'var(--color-success-soft)'
        : kind === 'remove'
          ? 'var(--color-error-soft)'
          : 'transparent',
    markBg: kind === 'add' ? 'rgba(21,128,61,0.28)' : 'rgba(185,28,28,0.24)',
    marker: kind === 'add' ? '+' : kind === 'remove' ? '−' : ' ',
    markerColor:
      kind === 'add'
        ? 'var(--color-success)'
        : kind === 'remove'
          ? 'var(--color-error)'
          : 'var(--color-text-muted)',
  };
}
