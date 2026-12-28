import type { TranslationKey } from '../../../i18n';

export const BG_SWATCHES: Array<{ id: string; labelKey: TranslationKey }> = [
  { id: 'transparent', labelKey: 'favicon.bg.transparent' },
  { id: '#ffffff', labelKey: 'favicon.bg.white' },
  { id: '#0f172a', labelKey: 'favicon.bg.darkSlate' },
  { id: '#000000', labelKey: 'favicon.bg.black' },
];

export const FAVICON_SPEC_LABEL_KEYS: Record<number, TranslationKey> = {
  16: 'favicon.spec.16',
  32: 'favicon.spec.32',
  180: 'favicon.spec.180',
  192: 'favicon.spec.192',
  512: 'favicon.spec.512',
};

export const CHECKER_BG_STYLE = {
  backgroundImage:
    'linear-gradient(45deg, rgba(148,163,184,0.22) 25%, transparent 25%), linear-gradient(-45deg, rgba(148,163,184,0.22) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(148,163,184,0.22) 75%), linear-gradient(-45deg, transparent 75%, rgba(148,163,184,0.22) 75%)',
  backgroundSize: '12px 12px',
  backgroundPosition: '0 0, 0 6px, 6px -6px, -6px 0',
};

export function getFaviconPreviewDisplaySize(size: number): number {
  if (size >= 180) {
    return size === 512 ? 96 : size === 192 ? 72 : 64;
  }
  return size === 32 ? 32 : 16;
}
