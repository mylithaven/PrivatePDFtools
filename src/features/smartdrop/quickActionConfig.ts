import type { TranslationKey } from '../../i18n';
import type { FileKind } from '../../lib/fileKinds';
import type { QuickActionId } from './quickActionNaming';

export interface QuickActionDefinition {
  id: QuickActionId;
  kind: 'image' | 'pdf';
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  minFiles?: number;
  keywords: readonly string[];
}

export const IMAGE_QUICK_ACTIONS: readonly QuickActionDefinition[] = [
  {
    id: 'compress-target',
    kind: 'image',
    titleKey: 'quickActions.action.compressTarget.title',
    descriptionKey: 'quickActions.action.compressTarget.desc',
    keywords: ['compress', 'size', 'kb', 'target', 'shrink', 'reduce', 'mb'],
  },
  {
    id: 'convert',
    kind: 'image',
    titleKey: 'quickActions.action.convert.title',
    descriptionKey: 'quickActions.action.convert.desc',
    keywords: ['convert', 'jpg', 'jpeg', 'png', 'webp', 'format'],
  },
  {
    id: 'resize',
    kind: 'image',
    titleKey: 'quickActions.action.resize.title',
    descriptionKey: 'quickActions.action.resize.desc',
    keywords: ['resize', 'dimensions', 'width', 'height', 'scale', 'px'],
  },
  {
    id: 'strip-location',
    kind: 'image',
    titleKey: 'quickActions.action.stripLocation.title',
    descriptionKey: 'quickActions.action.stripLocation.desc',
    keywords: ['exif', 'gps', 'location', 'metadata', 'privacy', 'remove', 'strip'],
  },
  {
    id: 'combine-pdf',
    kind: 'image',
    titleKey: 'quickActions.action.combinePdf.title',
    descriptionKey: 'quickActions.action.combinePdf.desc',
    keywords: ['pdf', 'combine', 'merge', 'album', 'images to pdf'],
  },
];

export const PDF_QUICK_ACTIONS: readonly QuickActionDefinition[] = [
  {
    id: 'pdf-merge',
    kind: 'pdf',
    titleKey: 'quickActions.action.pdfMerge.title',
    descriptionKey: 'quickActions.action.pdfMerge.desc',
    minFiles: 2,
    keywords: ['merge', 'combine', 'join', 'one pdf'],
  },
  {
    id: 'pdf-compress',
    kind: 'pdf',
    titleKey: 'quickActions.action.pdfCompress.title',
    descriptionKey: 'quickActions.action.pdfCompress.desc',
    keywords: ['compress', 'reduce', 'size', 'shrink', 'kb', 'mb'],
  },
  {
    id: 'pdf-split',
    kind: 'pdf',
    titleKey: 'quickActions.action.pdfSplit.title',
    descriptionKey: 'quickActions.action.pdfSplit.desc',
    keywords: ['split', 'pages', 'extract', 'separate'],
  },
];

export function getQuickActionsForKind(
  kind: FileKind,
  query: string,
  t: (key: TranslationKey) => string
): QuickActionDefinition[] {
  const list =
    kind === 'image' ? IMAGE_QUICK_ACTIONS : kind === 'pdf' ? PDF_QUICK_ACTIONS : [];

  if (list.length === 0) return [];

  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  if (tokens.length === 0) {
    return [...list];
  }

  return list.filter((item) => {
    const haystack = [
      t(item.titleKey),
      t(item.descriptionKey),
      ...item.keywords,
    ]
      .join(' ')
      .toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });
}

export type QuickActionImageFormat = 'image/jpeg' | 'image/png' | 'image/webp';
export type QuickActionStripFormat = 'keep' | QuickActionImageFormat;

export interface QuickActionSettings {
  targetKb: number;
  compressFormat: 'image/jpeg' | 'image/webp';
  convertFormat: QuickActionImageFormat;
  resizeWidth: number;
  resizeHeight: number;
  preserveAspect: boolean;
  resizeFormat: QuickActionImageFormat;
  stripFormat: QuickActionStripFormat;
  pdfPageSize: 'fit' | 'a4' | 'letter';
  pdfCompressMode: 'balanced' | 'compact' | 'target';
  pdfTargetKb: number;
}

export const DEFAULT_QUICK_ACTION_SETTINGS: QuickActionSettings = {
  targetKb: 100,
  compressFormat: 'image/jpeg',
  convertFormat: 'image/jpeg',
  resizeWidth: 1280,
  resizeHeight: 0,
  preserveAspect: true,
  resizeFormat: 'image/jpeg',
  stripFormat: 'keep',
  pdfPageSize: 'fit',
  pdfCompressMode: 'balanced',
  pdfTargetKb: 500,
};
