import type { ToolGuideContent } from '../../pdf/pdfToolContent/types';

type GroupLoader = () => Promise<Record<string, ToolGuideContent>>;

const loadOptimizeAndEdit: GroupLoader = () =>
  import('./optimizeAndEdit').then((m) => m.OPTIMIZE_EDIT_IMAGE_TOOL_CONTENT);
const loadCreateAndPrivacy: GroupLoader = () =>
  import('./createAndPrivacy').then((m) => m.CREATE_PRIVACY_IMAGE_TOOL_CONTENT);
const loadOcr: GroupLoader = () =>
  import('./ocr').then((m) => m.OCR_IMAGE_TOOL_CONTENT);

const GROUP_LOADERS_BY_PATH: Record<string, GroupLoader> = {
  // Optimize & edit
  '/image/compress': loadOptimizeAndEdit,
  '/image/resize': loadOptimizeAndEdit,
  '/image/convert': loadOptimizeAndEdit,
  '/image/heic-converter': loadOptimizeAndEdit,
  '/image/editor': loadOptimizeAndEdit,
  // Create & privacy
  '/image/watermark': loadCreateAndPrivacy,
  '/image/favicon': loadCreateAndPrivacy,
  '/image/id-card-merger': loadCreateAndPrivacy,
  '/image/passport-photo-sheet': loadCreateAndPrivacy,
  '/image/screenshot-splitter': loadCreateAndPrivacy,
  '/image/remove-background': loadCreateAndPrivacy,
  '/image/metadata': loadCreateAndPrivacy,
  '/image/blur': loadCreateAndPrivacy,
  // OCR
  '/image/ocr': loadOcr,
  '/image/hindi-ocr': loadOcr,
  '/image/marathi-ocr': loadOcr,
};

const groupCache = new Map<GroupLoader, Promise<Record<string, ToolGuideContent>>>();

export function hasLazyImageToolContent(path: string): boolean {
  return path in GROUP_LOADERS_BY_PATH;
}

export async function loadImageToolContent(path: string): Promise<ToolGuideContent | undefined> {
  const loader = GROUP_LOADERS_BY_PATH[path];
  if (!loader) {
    return undefined;
  }
  let promise = groupCache.get(loader);
  if (!promise) {
    promise = loader();
    groupCache.set(loader, promise);
  }
  const group = await promise;
  return group[path];
}
