import type { Locale } from '../i18n/seo';
import { HUB_TOOL_LABELS } from '../lib/hubToolLabels';
import type { GuideTextSegment } from './types';

export const GUIDE_TOOL_LINKS: ReadonlyArray<{ label: string; path: string }> = [
  { label: 'Remove Photo Location & Info', path: '/image/metadata' },
  { label: 'View or Remove PDF Info', path: '/pdf/metadata' },
  { label: 'Scanned PDF to Text', path: '/pdf/ocr' },
  { label: 'Hindi PDF OCR', path: '/pdf/hindi-ocr' },
  { label: 'Marathi PDF OCR', path: '/pdf/marathi-ocr' },
  { label: 'Image to Text', path: '/image/ocr' },
  { label: 'Hindi Image to Text', path: '/image/hindi-ocr' },
  { label: 'Marathi Image to Text', path: '/image/marathi-ocr' },
  { label: 'Reorder PDF Pages', path: '/pdf/reorder' },
  { label: 'Delete PDF Pages', path: '/pdf/delete-pages' },
  { label: 'Duplicate PDF Pages', path: '/pdf/duplicate-pages' },
  { label: 'Reverse PDF Pages', path: '/pdf/reverse' },
  { label: 'Extract PDF Pages', path: '/pdf/extract' },
  { label: 'Crop & Edit Image', path: '/image/editor' },
  { label: 'Blur & Redact Image', path: '/image/blur' },
  { label: 'Remove Background', path: '/image/remove-background' },
  { label: 'QR Code Generator', path: '/qr/qr-generator' },
  { label: 'QR Code Reader', path: '/qr/qr-reader' },
  { label: 'Favicon Generator', path: '/image/favicon' },
  { label: 'Images to PDF', path: '/pdf/images-to-pdf' },
  { label: 'PDF to Images', path: '/pdf/to-images' },
  { label: 'Markdown to PDF', path: '/convert/markdown-to-pdf' },
  { label: 'Word to PDF', path: '/convert/word-to-pdf' },
  { label: 'PDF to Word', path: '/convert/pdf-to-word' },
  { label: 'Text to PDF', path: '/pdf/text-to-pdf' },
  { label: 'PDF to Text', path: '/pdf/to-text' },
  { label: 'Compress Image', path: '/image/compress' },
  { label: 'Image Compress', path: '/image/compress' },
  { label: 'Resize Image', path: '/image/resize' },
  { label: 'Image Resize', path: '/image/resize' },
  { label: 'Compress PDF', path: '/pdf/compress' },
  { label: 'Merge PDF', path: '/pdf/merge' },
  { label: 'Split PDF', path: '/pdf/split' },
  { label: 'Rotate PDF', path: '/pdf/rotate' },
  { label: 'Crop PDF', path: '/pdf/crop' },
  { label: 'Sign PDF', path: '/pdf/sign' },
  { label: 'Redact PDF', path: '/pdf/redact' },
  { label: 'Unlock PDF', path: '/pdf/unlock' },
  { label: 'Watermark Image', path: '/image/watermark' },
];

const UNIQUE_GUIDE_TOOL_PATHS = Array.from(new Set(GUIDE_TOOL_LINKS.map((item) => item.path)));

const TRAILING_PAREN_PATTERN = /\s*\([^()]+\)\s*$/;
const MIN_STRIPPED_ALIAS_LENGTH = 6;

interface ToolLinkMatcher {
  map: Map<string, string>;
  regex: RegExp;
}

const matcherCache = new Map<Locale, ToolLinkMatcher>();

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildToolLinkMatcher(locale: Locale): ToolLinkMatcher {
  const cached = matcherCache.get(locale);
  if (cached) {
    return cached;
  }

  const map = new Map<string, string>();
  for (const item of GUIDE_TOOL_LINKS) {
    map.set(item.label, item.path);
  }

  if (locale !== 'en') {
    for (const path of UNIQUE_GUIDE_TOOL_PATHS) {
      const title = HUB_TOOL_LABELS[path]?.[locale]?.title;
      if (!title) continue;
      if (!map.has(title)) {
        map.set(title, path);
      }
      // Also match natural prose without trailing parenthetical tags like "(Compress)" or "(.docx)".
      const stripped = title.replace(TRAILING_PAREN_PATTERN, '').trim();
      if (
        stripped !== title &&
        stripped.length >= MIN_STRIPPED_ALIAS_LENGTH &&
        !map.has(stripped)
      ) {
        map.set(stripped, path);
      }
    }
  }

  const sortedLabels = Array.from(map.keys()).sort((a, b) => b.length - a.length);
  const alternation = sortedLabels.map(escapeRegExp).join('|');
  // Avoid lookbehind for older iOS Safari compatibility while matching Unicode/Devanagari boundaries.
  const regex = new RegExp(
    `(^|[^\\p{L}\\p{M}\\p{N}])(${alternation})(?=$|[^\\p{L}\\p{M}\\p{N}])`,
    'gu'
  );

  const matcher: ToolLinkMatcher = { map, regex };
  matcherCache.set(locale, matcher);
  return matcher;
}

export function getLocalizedGuideToolLabel(
  path: string,
  fallbackLabel: string,
  locale: Locale
): string {
  if (locale === 'en') {
    return fallbackLabel;
  }
  return HUB_TOOL_LABELS[path]?.[locale]?.title ?? fallbackLabel;
}

export function splitGuideTextWithToolLinks(
  text: string,
  locale: Locale = 'en'
): GuideTextSegment[] {
  const { map, regex } = buildToolLinkMatcher(locale);
  const segments: GuideTextSegment[] = [];
  let lastIndex = 0;

  regex.lastIndex = 0;
  for (const match of text.matchAll(regex)) {
    const prefix = match[1] ?? '';
    const label = match[2];
    const start = (match.index ?? 0) + prefix.length;
    const href = map.get(label);
    if (!href) continue;

    if (start > lastIndex) {
      segments.push({ text: text.slice(lastIndex, start) });
    }
    segments.push({ text: label, href });
    lastIndex = start + label.length;
  }

  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex) });
  }

  return segments.length > 0 ? segments : [{ text }];
}
