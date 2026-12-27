import type { ToolGuideContent } from './types';

type GroupLoader = () => Promise<Record<string, ToolGuideContent>>;

const loadOrganize: GroupLoader = () =>
  import('./organize').then((m) => m.ORGANIZE_PDF_TOOL_CONTENT);
const loadEditAndSecure: GroupLoader = () =>
  import('./editAndSecure').then((m) => m.EDIT_SECURE_PDF_TOOL_CONTENT);
const loadOptimizeAndOcr: GroupLoader = () =>
  import('./optimizeAndOcr').then((m) => m.OPTIMIZE_OCR_PDF_TOOL_CONTENT);
const loadConvert: GroupLoader = () =>
  import('./convert').then((m) => m.CONVERT_TOOL_CONTENT);
const loadQr: GroupLoader = () =>
  import('./qr').then((m) => m.QR_TOOL_CONTENT);
const loadUtilitiesAndPrivate: GroupLoader = () =>
  import('./utilitiesAndPrivate').then((m) => m.UTILITIES_PRIVATE_TOOL_CONTENT);
const loadZipEditor: GroupLoader = () =>
  import('./zipEditor').then((m) => m.ZIP_EDITOR_TOOL_CONTENT);
const loadPrivate: GroupLoader = () =>
  import('./private').then((m) => m.PRIVATE_TOOL_CONTENT);

const GROUP_LOADERS_BY_PATH: Record<string, GroupLoader> = {
  // Organize & page editing
  '/pdf/merge': loadOrganize,
  '/pdf/split': loadOrganize,
  '/pdf/extract': loadOrganize,
  '/pdf/rotate': loadOrganize,
  '/pdf/delete-pages': loadOrganize,
  '/pdf/reorder': loadOrganize,
  '/pdf/duplicate-pages': loadOrganize,
  '/pdf/reverse': loadOrganize,
  '/pdf/editor': loadOrganize,
  '/pdf/page-tools': loadOrganize,
  '/pdf/crop': loadOrganize,
  '/pdf/compare': loadOrganize,
  '/pdf/bookmarks': loadOrganize,
  // Edit, sign & secure
  '/pdf/metadata': loadEditAndSecure,
  '/pdf/watermark': loadEditAndSecure,
  '/pdf/sign': loadEditAndSecure,
  '/pdf/redact': loadEditAndSecure,
  '/pdf/lock': loadEditAndSecure,
  '/pdf/unlock': loadEditAndSecure,
  // Optimize, text & OCR
  '/pdf/compress': loadOptimizeAndOcr,
  '/pdf/to-text': loadOptimizeAndOcr,
  '/pdf/text-to-pdf': loadOptimizeAndOcr,
  '/pdf/images-to-pdf': loadOptimizeAndOcr,
  '/pdf/to-images': loadOptimizeAndOcr,
  '/pdf/ocr': loadOptimizeAndOcr,
  '/pdf/hindi-ocr': loadOptimizeAndOcr,
  '/pdf/marathi-ocr': loadOptimizeAndOcr,
  // Convert
  '/convert/word-to-pdf': loadConvert,
  '/convert/markdown-to-pdf': loadConvert,
  '/convert/pdf-to-word': loadConvert,
  // QR & barcode
  '/qr/qr-generator': loadQr,
  '/qr/qr-reader': loadQr,
  '/qr/upi-qr': loadQr,
  '/qr/wifi-qr': loadQr,
  '/qr/contact-qr': loadQr,
  '/qr/barcode-generator': loadQr,
  // Utilities & private tools
  '/utilities/zip': loadUtilitiesAndPrivate,
  '/utilities/zip-editor': loadZipEditor,
  '/utilities/word-counter': loadUtilitiesAndPrivate,
  '/utilities/age-calculator': loadUtilitiesAndPrivate,
  '/utilities/diff-checker': loadUtilitiesAndPrivate,
  '/developer/base64': loadUtilitiesAndPrivate,
  '/developer/json-formatter': loadUtilitiesAndPrivate,
  '/developer/csv-json': loadUtilitiesAndPrivate,
  '/developer/jwt-decoder': loadUtilitiesAndPrivate,
  '/developer/uuid-ulid': loadUtilitiesAndPrivate,
  '/developer/timestamp-converter': loadUtilitiesAndPrivate,
  '/private/password-generator': loadPrivate,
  '/private/sha256': loadPrivate,
  '/private/clean-url': loadPrivate,
  '/private/lock-file': loadPrivate,
  '/private/email-header': loadPrivate,
};

const groupCache = new Map<GroupLoader, Promise<Record<string, ToolGuideContent>>>();

export function hasLazyPdfToolContent(path: string): boolean {
  return path in GROUP_LOADERS_BY_PATH;
}

export async function loadPdfToolContent(path: string): Promise<ToolGuideContent | undefined> {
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
