import { TOOL_ROUTES, type ToolRoute } from '../routes';
import type { TranslationKey } from '../i18n';

export const HOME_FAQS: ReadonlyArray<{
  questionKey: TranslationKey;
  answerKey: TranslationKey;
}> = [
  { questionKey: 'home.faq.q1.question', answerKey: 'home.faq.q1.answer' },
  { questionKey: 'home.faq.q2.question', answerKey: 'home.faq.q2.answer' },
  { questionKey: 'home.faq.q3.question', answerKey: 'home.faq.q3.answer' },
  { questionKey: 'home.faq.q4.question', answerKey: 'home.faq.q4.answer' },
  { questionKey: 'home.faq.q5.question', answerKey: 'home.faq.q5.answer' },
  { questionKey: 'home.faq.q6.question', answerKey: 'home.faq.q6.answer' },
];

export const POPULAR_HERO_TOOLS: ReadonlyArray<{
  path: string;
  labelKey: TranslationKey;
  hintKey: TranslationKey;
}> = [
  { path: '/pdf/merge', labelKey: 'home.quickStart.mergePdf.label', hintKey: 'home.quickStart.mergePdf.hint' },
  { path: '/pdf/compress', labelKey: 'home.quickStart.compressPdf.label', hintKey: 'home.quickStart.compressPdf.hint' },
  { path: '/convert/word-to-pdf', labelKey: 'home.quickStart.wordToPdf.label', hintKey: 'home.quickStart.wordToPdf.hint' },
  { path: '/pdf/sign', labelKey: 'home.quickStart.signPdf.label', hintKey: 'home.quickStart.signPdf.hint' },
  { path: '/image/compress', labelKey: 'home.quickStart.compressImage.label', hintKey: 'home.quickStart.compressImage.hint' },
  { path: '/qr/qr-generator', labelKey: 'home.quickStart.qrGenerator.label', hintKey: 'home.quickStart.qrGenerator.hint' },
];

export const HOME_PDF_PATHS: readonly string[] = [
  '/pdf/merge',
  '/pdf/split',
  '/pdf/compress',
  '/pdf/editor',
  '/pdf/sign',
  '/pdf/redact',
  '/pdf/lock',
  '/pdf/unlock',
];

export const HOME_CONVERT_PATHS: readonly string[] = [
  '/convert/pdf-to-word',
  '/convert/word-to-pdf',
  '/pdf/images-to-pdf',
  '/pdf/ocr',
];

export const HOME_IMAGE_PATHS: readonly string[] = [
  '/image/compress',
  '/image/resize',
  '/image/editor',
  '/image/remove-background',
  '/image/heic-converter',
  '/image/id-card-merger',
  '/image/passport-photo-sheet',
  '/image/blur',
];

export const HOME_QR_PATHS: readonly string[] = [
  '/qr/qr-generator',
  '/qr/qr-reader',
  '/qr/upi-qr',
  '/qr/wifi-qr',
];

export const HOME_PRIVATE_PATHS: readonly string[] = [
  '/private/lock-file',
  '/private/password-generator',
  '/private/clean-url',
  '/private/sha256',
];

export const HOME_UTILITY_PATHS: readonly string[] = [
  '/utilities/zip',
  '/utilities/word-counter',
  '/utilities/age-calculator',
  '/utilities/diff-checker',
];

export function pickHomeTools(paths: readonly string[]): ToolRoute[] {
  const byPath = new Map(TOOL_ROUTES.map((route) => [route.path, route]));
  return paths
    .map((path) => byPath.get(path))
    .filter((route): route is ToolRoute => route !== undefined);
}
