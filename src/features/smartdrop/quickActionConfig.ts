import type { TranslationKey } from '../../i18n';
import type { FileKind } from '../../lib/fileKinds';
import type { QuickActionId } from './quickActionNaming';
import { doesQueryMatchTerms } from './toolPickerUtils';

export const QUICK_ACTION_FULL_TOOL_PATHS: Record<QuickActionId, string> = {
  'compress-target': '/image/compress',
  convert: '/image/convert',
  resize: '/image/resize',
  'strip-location': '/image/metadata',
  'combine-pdf': '/pdf/images-to-pdf',
  'pdf-merge': '/pdf/merge',
  'pdf-compress': '/pdf/compress',
  'pdf-split': '/pdf/split',
  'pdf-to-images': '/pdf/to-images',
  'create-zip': '/utilities/zip',
};

export interface QuickActionDefinition {
  id: QuickActionId;
  kind: 'image' | 'pdf' | 'all';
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
  {
    id: 'pdf-to-images',
    kind: 'pdf',
    titleKey: 'quickActions.action.pdfToImages.title',
    descriptionKey: 'quickActions.action.pdfToImages.desc',
    keywords: ['pdf to images', 'pdf to jpg', 'pdf to png', 'pdf to webp', 'pages', 'render', 'picture'],
  },
];

export const CREATE_ZIP_QUICK_ACTION: QuickActionDefinition = {
  id: 'create-zip',
  kind: 'all',
  titleKey: 'quickActions.action.createZip.title',
  descriptionKey: 'quickActions.action.createZip.desc',
  keywords: ['zip', 'archive', 'bundle', 'pack', 'compress files', 'download all'],
};

function filterQuickActionsByQuery(
  list: readonly QuickActionDefinition[],
  query: string,
  t: (key: TranslationKey) => string
): QuickActionDefinition[] {
  if (list.length === 0) return [];
  if (!query.trim()) return [...list];

  return list.filter((item) =>
    doesQueryMatchTerms(query, [
      t(item.titleKey),
      t(item.descriptionKey),
      ...item.keywords,
    ])
  );
}

export function getQuickActionsForKind(
  kind: FileKind,
  query: string,
  t: (key: TranslationKey) => string
): QuickActionDefinition[] {
  const list: QuickActionDefinition[] =
    kind === 'image'
      ? [...IMAGE_QUICK_ACTIONS, CREATE_ZIP_QUICK_ACTION]
      : kind === 'pdf'
        ? [...PDF_QUICK_ACTIONS, CREATE_ZIP_QUICK_ACTION]
        : kind === 'zip'
          ? []
          : [CREATE_ZIP_QUICK_ACTION];

  return filterQuickActionsByQuery(list, query, t);
}

export function getQuickActionsForKinds(
  kinds: readonly FileKind[],
  query: string,
  t: (key: TranslationKey) => string
): QuickActionDefinition[] {
  const kindSet = new Set(kinds);
  const list: QuickActionDefinition[] = [];
  if (kindSet.has('image')) list.push(...IMAGE_QUICK_ACTIONS);
  if (kindSet.has('pdf')) list.push(...PDF_QUICK_ACTIONS);
  if (kinds.some((k) => k !== 'zip')) list.push(CREATE_ZIP_QUICK_ACTION);
  return filterQuickActionsByQuery(list, query, t);
}

const ALL_QUICK_ACTIONS: readonly QuickActionDefinition[] = [
  ...IMAGE_QUICK_ACTIONS,
  ...PDF_QUICK_ACTIONS,
  CREATE_ZIP_QUICK_ACTION,
];

export function findQuickActionById(actionId: QuickActionId): QuickActionDefinition | null {
  return ALL_QUICK_ACTIONS.find((item) => item.id === actionId) ?? null;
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
  pdfToImagesFormat: QuickActionImageFormat;
  pdfToImagesDpi: 72 | 150 | 200;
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
  pdfToImagesFormat: 'image/jpeg',
  pdfToImagesDpi: 150,
};
