import { GUIDE_ENTRIES, type GuideEntry } from '../guides/guideContent';
import {
  STATIC_PAGE_SEO,
  TOOL_ROUTE_META,
  getToolSection,
  type StaticPageSeoMeta,
  type ToolRouteMeta,
} from '../routeMeta';

export type SiteSearchKind = 'tool' | 'guide' | 'page';

export interface SiteSearchResult {
  kind: SiteSearchKind;
  path: string;
  title: string;
  description: string;
  badge: string;
  category?: ToolRouteMeta['category'];
  group?: string;
  keywords: string[];
  searchBody: string;
}

const FILLER_WORDS = new Set([
  'a',
  'an',
  'and',
  'can',
  'do',
  'file',
  'files',
  'for',
  'how',
  'i',
  'in',
  'is',
  'it',
  'make',
  'me',
  'my',
  'need',
  'of',
  'on',
  'or',
  'please',
  'the',
  'this',
  'tool',
  'tools',
  'want',
  'with',
  'your',
]);

// Map common everyday words to related search terms so non-technical phrasing finds the right item.
const EVERYDAY_SYNONYMS: Record<string, string[]> = {
  shrink: ['compress', 'smaller', 'size', 'reduce'],
  smaller: ['compress', 'shrink', 'resize', 'reduce'],
  reduce: ['compress', 'smaller', 'shrink'],
  big: ['compress', 'smaller'],
  large: ['compress', 'smaller'],
  email: ['compress', 'smaller', 'contact', 'about'],
  contact: ['about', 'email', 'pvtpdftools'],
  support: ['about', 'contact', 'guides', 'help'],
  help: ['guides', 'about', 'privacy'],
  turn: ['rotate', '90', '180'],
  sideways: ['rotate'],
  upside: ['rotate'],
  remove: ['delete', 'strip', 'clear', 'unlock', 'remove background'],
  erase: ['delete', 'redact'],
  cut: ['delete', 'crop', 'split', 'cutout'],
  drop: ['delete'],
  join: ['merge', 'combine'],
  combine: ['merge', 'join'],
  together: ['merge'],
  rearrange: ['reorder', 'move', 'sort'],
  arrange: ['reorder', 'merge'],
  sort: ['reorder'],
  swap: ['reorder'],
  backwards: ['reverse', 'flip'],
  flip: ['reverse', 'rotate', 'crop'],
  repeat: ['duplicate', 'copy'],
  clone: ['duplicate'],
  copy: ['duplicate', 'extract', 'text'],
  empty: ['blank'],
  blank: ['page-tools', 'empty'],
  a4: ['resize', 'page-tools', 'text-to-pdf'],
  letter: ['resize', 'page-tools', 'text-to-pdf'],
  picture: ['image', 'photo', 'jpg', 'png'],
  pictures: ['image', 'photo', 'jpg', 'png'],
  photo: ['image', 'jpg', 'png', 'exif', 'gps'],
  photos: ['image', 'jpg', 'png'],
  screenshot: ['image', 'ocr', 'text'],
  location: ['gps', 'exif', 'metadata'],
  gps: ['location', 'exif', 'metadata'],
  author: ['metadata', 'info'],
  hidden: ['metadata', 'exif', 'gps', 'redact'],
  stamp: ['watermark'],
  draft: ['watermark'],
  confidential: ['watermark', 'redact'],
  number: ['watermark', 'page numbers'],
  numbers: ['watermark', 'page numbers'],
  scan: ['ocr', 'scanned', 'qr'],
  scanned: ['ocr', 'scan'],
  read: ['ocr', 'text', 'qr'],
  hindi: ['hindi ocr', 'devanagari', 'हिन्दी', 'हिंदी', 'hin'],
  marathi: ['marathi ocr', 'devanagari', 'मराठी', 'mar'],
  devanagari: ['hindi', 'marathi', 'ocr'],
  हिन्दी: ['hindi', 'ocr'],
  हिंदी: ['hindi', 'ocr'],
  मराठी: ['marathi', 'ocr'],
  // Word / DOCX & conversions
  word: ['docx', 'word to pdf', 'pdf to word'],
  docx: ['word', 'word to pdf', 'pdf to word'],
  doc: ['docx', 'word'],
  convert: ['word to pdf', 'pdf to word', 'markdown to pdf', 'images to pdf', 'pdf to images', 'convert image format'],
  converter: ['convert', 'word to pdf', 'pdf to word', 'convert image format'],
  // Signature / Sign
  signature: ['sign', 'e-sign', 'initials', 'exam', 'resize'],
  sign: ['signature', 'e-sign', 'initials'],
  esign: ['sign', 'signature'],
  initials: ['sign', 'signature'],
  autograph: ['sign', 'signature'],
  // Redact / Blackout / Blur
  redact: ['black out', 'blackout', 'censor', 'mask', 'sensitive', 'hide'],
  blackout: ['redact', 'black out', 'censor', 'mask', 'blur'],
  censor: ['redact', 'black out', 'blur', 'pixelate'],
  mask: ['redact', 'black out', 'blur'],
  pixelate: ['blur', 'mosaic', 'redact'],
  mosaic: ['pixelate', 'blur'],
  sensitive: ['redact', 'black out', 'blur'],
  // Background removal
  transparent: ['remove background', 'cutout', 'background', 'png'],
  cutout: ['remove background', 'transparent', 'background'],
  background: ['remove background', 'transparent', 'cutout'],
  bg: ['remove background', 'transparent', 'cutout'],
  portrait: ['remove background', 'cutout', 'background'],
  // QR / Barcode
  qr: ['qr tools', 'qrcode', 'barcode', 'scanner', 'qr code'],
  qrcode: ['qr', 'barcode', 'scanner'],
  barcode: ['qr', 'qrcode', 'scanner'],
  url: ['qr', 'link'],
  link: ['qr', 'url'],
  // Unlock / Password
  unlock: ['password', 'decrypt', 'unprotect', 'remove password'],
  decrypt: ['unlock', 'password', 'unprotect'],
  password: ['unlock', 'decrypt', 'unprotect', 'limits', 'privacy'],
  unprotect: ['unlock', 'password', 'decrypt'],
  locked: ['unlock', 'password'],
  // Crop
  crop: ['trim', 'margins', 'borders', 'cut'],
  trim: ['crop', 'margins', 'borders'],
  margin: ['crop', 'trim', 'margins'],
  margins: ['crop', 'trim', 'borders'],
  border: ['crop', 'trim', 'borders'],
  borders: ['crop', 'trim'],
  // Favicon
  favicon: ['icon', 'app icon', 'pwa icon', 'site icon', 'apple touch icon'],
  favicons: ['favicon', 'icon', 'app icon'],
  icon: ['favicon', 'app icon', 'pwa icon'],
  icons: ['favicon', 'app icon', 'pwa icon'],
  pwa: ['favicon', 'app icon', 'pwa icon', 'offline'],
  // Markdown
  markdown: ['md', 'readme', 'markdown to pdf'],
  md: ['markdown', 'readme', 'markdown to pdf'],
  readme: ['markdown', 'md'],
  // Everyday form, document, and sitewide info terms
  form: ['exam', '50 kb', '200 kb', 'resize', 'compress', 'signature'],
  forms: ['exam', '50 kb', '200 kb', 'resize', 'compress', 'signature'],
  exam: ['form', 'signature', '50 kb', '200 kb', 'passport', 'resize'],
  passport: ['photo', '50 kb', 'resize', 'compress', 'remove background'],
  job: ['application', 'resume', 'cv', 'merge', '200 kb'],
  application: ['job', 'resume', 'merge', '200 kb'],
  resume: ['cv', 'merge', 'word to pdf', 'job'],
  cv: ['resume', 'merge', 'word to pdf', 'job'],
  marksheet: ['200 kb', 'compress', 'merge', 'images to pdf'],
  marksheets: ['200 kb', 'compress', 'merge', 'images to pdf'],
  certificate: ['200 kb', 'compress', 'merge'],
  certificates: ['200 kb', 'compress', 'merge'],
  aadhaar: ['privacy', 'redact', 'blur', '200 kb', 'unlock'],
  pan: ['privacy', 'redact', 'blur', '200 kb'],
  bank: ['privacy', 'redact', 'unlock', '200 kb'],
  privacy: ['safe', 'no upload', 'limits', 'offline', 'gps', 'exif', 'redact'],
  safe: ['privacy', 'no upload', 'offline', 'limits'],
  security: ['privacy', 'safe', 'no upload', 'limits'],
  limits: ['privacy', 'about', 'not supported', 'memory', 'password'],
  limit: ['limits', '50 kb', '200 kb', 'compress'],
  offline: ['privacy', 'no upload', 'pwa', 'about'],
  upload: ['no upload', 'privacy', 'safe'],
  guide: ['guides', 'how to', 'tutorial'],
  guides: ['guide', 'how to', 'tutorial'],
  tutorial: ['guides', 'guide'],
};

const EXTRA_TOOL_KEYWORDS: Record<string, string[]> = {
  '/image/compress': ['50kb', '50 kb', '100kb', '100 kb', 'passport photo', 'exam form', 'online form', 'target size'],
  '/pdf/compress': ['200kb', '200 kb', 'marksheet', 'certificate', 'aadhaar', 'pan', 'job portal', 'govt form'],
  '/pdf/merge': ['resume', 'cv', 'job application', 'certificates', 'marksheets'],
  '/image/resize': ['signature', 'exam form', 'passport size', 'pixels', '20kb', '20 kb'],
  '/image/editor': ['signature', 'crop signature', 'crop photo'],
  '/image/blur': ['aadhaar', 'pan', 'id card', 'hide number', 'mask face'],
  '/pdf/redact': ['aadhaar', 'pan', 'bank statement', 'hide account number'],
  '/pdf/unlock': ['aadhaar', 'bank statement', 'e-aadhaar'],
  '/qr/qr-generator': ['qr', 'qr code', 'upi', 'wifi', 'vcard', 'url'],
  '/qr/upi-qr': ['upi', 'upi qr', 'payment qr', 'gpay', 'phonepe', 'paytm', 'bhim', 'india', 'rupee', 'inr'],
  '/qr/wifi-qr': ['wifi', 'wi-fi', 'wifi qr', 'ssid', 'password', 'guest wifi', 'wpa', 'wep'],
  '/qr/contact-qr': ['contact', 'contact qr', 'vcard', 'business card', 'phone', 'email', 'address'],
  '/qr/qr-reader': ['qr', 'scan qr', 'camera'],
  '/qr/barcode-generator': ['barcode', 'barcode generator', 'code 128', 'code128', 'ean 13', 'ean-13', 'ean13', 'check digit', 'svg barcode', 'png barcode', 'gs1', 'inventory label'],
  '/utilities/zip': ['zip', 'unzip', 'extract zip', 'create zip', 'archive', 'compress files', 'bundle'],
  '/utilities/word-counter': ['word count', 'character count', 'char counter', 'case converter', 'uppercase', 'lowercase', 'title case', 'clean spaces', 'extra spaces', 'form limit'],
  '/utilities/base64': ['base64', 'encode', 'decode', 'url safe', 'data uri', 'utf-8', 'hindi', 'marathi', 'image to base64', 'file to base64', 'base64 to image'],
  '/utilities/age-calculator': ['age', 'age calculator', 'dob', 'date of birth', 'age as on', 'exam age', 'job age', 'eligibility', 'cutoff date', 'leap year'],
  '/utilities/json-formatter': ['json', 'json formatter', 'json validator', 'prettify', 'beautify json', 'minify json', 'sort keys', 'json lint', 'parse json'],
  '/utilities/diff-checker': ['diff', 'diff checker', 'compare text', 'text diff', 'compare files', 'word diff', 'line diff', 'ignore case', 'ignore whitespace'],
  '/private/password-generator': ['password', 'passphrase', 'password generator', 'random password', 'strong password', 'symbols', 'crypto', 'secure password'],
  '/private/sha256': ['sha256', 'sha-256', 'hash', 'checksum', 'digest', 'verify hash', 'file integrity', 'crypto subtle', 'match'],
  '/private/clean-url': ['clean url', 'remove tracking', 'utm', 'utm_source', 'fbclid', 'gclid', 'msclkid', 'igshid', 'mc_cid', 'mc_eid', 'strip link', 'url cleaner', 'tracking parameters'],
  '/pdf/hindi-ocr': ['hindi', 'हिन्दी', 'हिंदी', 'devanagari', 'scanned pdf', 'ocr', 'extract hindi text'],
  '/pdf/marathi-ocr': ['marathi', 'मराठी', 'devanagari', 'scanned pdf', 'ocr', 'extract marathi text'],
  '/image/hindi-ocr': ['hindi', 'हिन्दी', 'हिंदी', 'devanagari', 'screenshot', 'photo', 'ocr', 'extract hindi text'],
  '/image/marathi-ocr': ['marathi', 'मराठी', 'devanagari', 'screenshot', 'photo', 'ocr', 'extract marathi text'],
};

const GUIDE_KEYWORDS: Record<string, string[]> = {
  'merge-pdfs-without-uploading': ['merge', 'combine', 'join', 'without uploading', 'network tab', 'offline', 'airplane mode', 'contracts'],
  'compress-pdf-privately': ['compress', 'shrink', 'smaller pdf', 'email', 'portal', '5 mb', '10 mb', 'dpi'],
  'remove-photo-location-gps': ['gps', 'location', 'exif', 'metadata', 'photo privacy', 'camera', 'strip'],
  'convert-word-to-pdf-offline': ['word to pdf', 'docx', 'offline', 'resume', 'letter', 'convert'],
  'remove-background-from-photo': ['remove background', 'cutout', 'transparent png', 'portrait', 'modnet', 'ai model', 'webgpu'],
  'is-it-safe-to-use-online-pdf-tools': ['safe', 'privacy', 'security', 'network tab', 'offline', 'aadhaar', 'bank', 'check site'],
  'reduce-photo-size-to-50kb': ['50kb', '50 kb', 'reduce photo', 'passport photo', 'exam form', 'college form', 'bank form', 'job form', 'target file size'],
  'reduce-pdf-under-200kb': ['200kb', '200 kb', 'reduce pdf', 'marksheet', 'aadhaar', 'certificate', 'govt portal', 'dpi', 'under 200 kb'],
  'join-pdfs-for-job-application': ['job application', 'resume', 'cv', 'cover letter', 'marksheets', 'certificates', 'hr', 'merge pdf'],
  'resize-signature-image-exam-forms': ['signature', 'resize signature', 'exam form', 'recruitment', 'pixels', 'crop', '20kb', '20 kb', '50kb', '50 kb', '10kb'],
  'hindi-ocr-pdf-and-images': ['hindi', 'हिन्दी', 'हिंदी', 'hindi ocr', 'devanagari', 'scanned pdf', 'image to text', 'ocr', 'extract hindi text', 'hindi guide'],
  'marathi-ocr-pdf-and-images': ['marathi', 'मराठी', 'marathi ocr', 'devanagari', 'scanned pdf', 'image to text', 'ocr', 'extract marathi text', 'jodakshar', 'marathi guide'],
  'create-and-scan-qr-codes-privately': ['qr', 'qr code', 'qr tools', 'qr generator', 'qr reader', 'scan qr', 'barcode', 'camera', 'upi', 'wifi', 'static qr', 'no tracking'],
};

const STATIC_PAGE_KEYWORDS: Record<StaticPageSeoMeta['path'], string[]> = {
  '/': ['home', 'start', 'private toolkit', 'all tools', 'overview', 'no upload', 'free'],
  '/pdf': ['pdf', 'pdf tools', 'all pdf tools', 'organize', 'edit', 'secure', 'optimize', 'hindi ocr', 'marathi ocr'],
  '/convert': ['convert', 'convert files', 'word to pdf', 'pdf to word', 'markdown to pdf', 'images to pdf', 'pdf to images', 'pdf to text', 'ocr', 'hindi ocr', 'marathi ocr', 'docx'],
  '/image': ['image', 'image tools', 'photo', 'photos', 'picture', 'pictures', 'compress', 'resize', 'crop', 'exif', 'gps', 'blur', 'favicon', 'watermark', 'hindi ocr', 'marathi ocr'],
  '/qr': ['qr tools', 'qr', 'qr code', 'qr generator', 'qr reader', 'scanner', 'upi', 'wifi', 'vcard', 'contact', 'barcode', 'code 128', 'ean-13'],
  '/utilities': ['more tools', 'utilities', 'zip', 'unzip', 'archive', 'extract', 'word counter', 'character counter', 'case converter', 'base64', 'encode', 'decode', 'age calculator', 'dob', 'json formatter', 'json validator', 'diff checker', 'compare text'],
  '/private': ['privacy tools', 'private', 'password generator', 'passphrase', 'random password', 'secure', 'sha256', 'hash', 'checksum', 'clean url', 'tracking', 'utm'],
  '/guides': ['guides', 'guide', 'how to', 'walkthrough', 'tutorials', 'help', 'tips', '50kb', '200kb', 'exam', 'form', 'privacy', 'hindi ocr', 'marathi ocr', 'qr code', 'qr tools'],
  '/privacy': ['privacy', 'limits', 'safe', 'security', 'policy', 'no upload', 'offline', 'cookies', 'analytics', 'browser memory', 'password limit', 'network tab', 'not stored'],
  '/about': ['about', 'contact', 'email', 'pvtpdftools', 'pvtpdftools@gmail.com', 'how it works', 'not supported', 'why', 'aadhaar', 'pan', 'marksheets', 'resumes', 'powerpoint', 'excel', 'limits'],
};

export const POPULAR_SEARCH_EXAMPLES = [
  'Rotate PDF',
  '50 KB photo',
  'Word to PDF',
  'Sign PDF',
  'Remove background',
  'QR code',
] as const;

export const POPULAR_TOOL_PATHS = [
  '/pdf/merge',
  '/pdf/compress',
  '/convert/word-to-pdf',
  '/pdf/sign',
  '/image/compress',
  '/qr/qr-generator',
] as const;

export function getPopularTools(
  category?: 'pdf' | 'image' | 'qr',
  limit = 6
): ToolRouteMeta[] {
  const pool = category
    ? TOOL_ROUTE_META.filter((tool) => tool.category === category)
    : TOOL_ROUTE_META;

  const picked: ToolRouteMeta[] = [];
  for (const path of POPULAR_TOOL_PATHS) {
    const match = pool.find((t) => t.path === path);
    if (match) picked.push(match);
    if (picked.length >= limit) return picked;
  }

  for (const tool of pool) {
    if (!picked.some((p) => p.path === tool.path)) {
      picked.push(tool);
      if (picked.length >= limit) break;
    }
  }

  return picked;
}

function getToolBadge(tool: ToolRouteMeta): string {
  if (tool.path.startsWith('/convert/')) return 'Convert';
  switch (tool.category) {
    case 'pdf':
      return 'PDF';
    case 'image':
      return 'Image';
    case 'qr':
      return 'QR Tools';
    case 'utilities':
      return 'More Tools';
    case 'private':
      return 'Privacy Tools';
  }
}

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/[^\p{L}\p{M}\p{N}.+]+/gu, ' ').trim();
}

function withUnitSpacingVariants(value: string): string {
  const normalized = normalizeText(value);
  return normalized.replace(/\b(\d+)\s*(kb|mb|px|dpi)\b/g, '$1$2 $1 $2');
}

function splitWords(value: string): string[] {
  return value.split(/[\s./+-]+/).filter(Boolean);
}

function getTokens(query: string): string[] {
  const words = normalizeText(query).split(/\s+/).filter(Boolean);
  const meaningful = words.filter((w, index) => {
    if (FILLER_WORDS.has(w)) return false;
    if (w === 'to' && index > 0 && words[index - 1] === 'how') return false;
    return true;
  });
  return meaningful.length > 0 ? meaningful : words;
}

function getMaxEditDistance(token: string): number {
  if (token.length >= 7) return 2;
  if (token.length >= 5) return 1;
  return 0;
}

/**
 * Bounded Damerau-Levenshtein distance with early exit.
 * Treats adjacent character swaps (e.g. "sgin" / "backgorund") as distance 1.
 */
function editDistanceWithin(a: string, b: string, maxDist: number): number {
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > maxDist) return maxDist + 1;
  if (a === b) return 0;

  const dp: number[][] = Array.from({ length: la + 1 }, () => new Array<number>(lb + 1).fill(0));
  for (let i = 0; i <= la; i += 1) dp[i][0] = i;
  for (let j = 0; j <= lb; j += 1) dp[0][j] = j;

  for (let i = 1; i <= la; i += 1) {
    let rowMin = maxDist + 1;
    for (let j = 1; j <= lb; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (
        i > 1 &&
        j > 1 &&
        a[i - 1] === b[j - 2] &&
        a[i - 2] === b[j - 1]
      ) {
        val = Math.min(val, dp[i - 2][j - 2] + 1);
      }
      dp[i][j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return maxDist + 1;
  }

  return dp[la][lb];
}

function getFuzzyBestDistance(token: string, words: string[], maxDist: number): number | null {
  if (maxDist <= 0) return null;
  let best: number | null = null;
  for (const w of words) {
    if (w.length < 4) continue;
    const dist = editDistanceWithin(token, w, maxDist);
    if (dist <= maxDist && (best === null || dist < best)) {
      best = dist;
      if (dist === 1) break;
    }
  }
  return best;
}

const SYNONYM_KEYS = Object.keys(EVERYDAY_SYNONYMS);

function expandTokenWithSynonyms(token: string): string[] {
  const expanded = new Set<string>([token]);
  const unitMatch = /^(\d+)(kb|mb|px|dpi)$/.exec(token);
  if (unitMatch) {
    expanded.add(`${unitMatch[1]} ${unitMatch[2]}`);
    expanded.add(unitMatch[1]);
    expanded.add(unitMatch[2]);
  }

  const direct = EVERYDAY_SYNONYMS[token];
  if (direct) {
    for (const term of direct) expanded.add(term);
  } else {
    const maxDist = getMaxEditDistance(token);
    if (maxDist > 0) {
      for (const key of SYNONYM_KEYS) {
        if (key.length >= 5 && editDistanceWithin(token, key, maxDist) <= maxDist) {
          expanded.add(key);
          for (const term of EVERYDAY_SYNONYMS[key]) expanded.add(term);
        }
      }
    }
  }
  return Array.from(expanded);
}

function buildToolSearchItem(tool: ToolRouteMeta): SiteSearchResult {
  const section = getToolSection(tool);
  const badge = getToolBadge(tool);
  const extra = EXTRA_TOOL_KEYWORDS[tool.path] ?? [];
  const keywords = Array.from(
    new Set([
      ...tool.keywords,
      section.label,
      tool.group,
      badge,
      ...(tool.path.startsWith('/convert/') ? ['convert'] : []),
      ...extra,
    ])
  );

  return {
    kind: 'tool',
    path: tool.path,
    title: tool.title,
    description: tool.description,
    badge,
    category: tool.category,
    group: tool.group,
    keywords,
    searchBody: withUnitSpacingVariants(
      `${tool.staticDescription} ${tool.seoDescription} ${section.label} ${tool.group}`
    ),
  };
}

function buildGuideSearchItem(guide: GuideEntry): SiteSearchResult {
  const sectionText = guide.sections
    .map((section) => [section.heading ?? '', ...section.paragraphs, ...(section.bullets ?? [])].join(' '))
    .join(' ');
  const extra = GUIDE_KEYWORDS[guide.slug] ?? [];
  const keywords = Array.from(
    new Set([
      'guide',
      'guides',
      'how to',
      guide.toolLabel,
      guide.slug.replace(/-/g, ' '),
      ...extra,
    ])
  );

  return {
    kind: 'guide',
    path: guide.path,
    title: guide.title,
    description: guide.summary,
    badge: 'Guide',
    keywords,
    searchBody: withUnitSpacingVariants(`${guide.seoDescription} ${sectionText}`),
  };
}

function buildStaticPageSearchItem(page: StaticPageSeoMeta): SiteSearchResult {
  const keywords = STATIC_PAGE_KEYWORDS[page.path] ?? [];
  return {
    kind: 'page',
    path: page.path,
    title: page.heading,
    description: page.staticDescription,
    badge: 'Page',
    keywords,
    searchBody: withUnitSpacingVariants(`${page.seoTitle} ${page.seoDescription} ${page.staticDescription}`),
  };
}

const ALL_TOOL_ITEMS: SiteSearchResult[] = TOOL_ROUTE_META.map(buildToolSearchItem);
const ALL_PAGE_ITEMS: SiteSearchResult[] = STATIC_PAGE_SEO.map(buildStaticPageSearchItem);
const ALL_GUIDE_ITEMS: SiteSearchResult[] = GUIDE_ENTRIES.map(buildGuideSearchItem);

export const ALL_SITE_SEARCH_ITEMS: SiteSearchResult[] = [
  ...ALL_TOOL_ITEMS,
  ...ALL_PAGE_ITEMS,
  ...ALL_GUIDE_ITEMS,
];

function scoreSiteItem(item: SiteSearchResult, normalizedQuery: string, tokens: string[]): number {
  const title = withUnitSpacingVariants(item.title);
  const desc = withUnitSpacingVariants(item.description);
  const badge = normalizeText(item.badge);
  const group = normalizeText(item.group ?? '');
  const category = normalizeText(item.category ?? '');
  const keywords = item.keywords.map(withUnitSpacingVariants);
  const body = item.searchBody;
  const fullBlob = `${title} ${desc} ${group} ${badge} ${category} ${keywords.join(' ')} ${body}`;

  const titleWords = splitWords(title);
  const descWords = splitWords(desc);
  const keywordWords = keywords.flatMap(splitWords);

  const matchesTerm = (text: string, words: string[], term: string): boolean => {
    if (term.includes(' ')) return text.includes(term);
    return words.includes(term);
  };

  let score = 0;

  // Direct phrase match
  if (title === normalizedQuery) {
    score += 120;
  } else if (title.startsWith(normalizedQuery)) {
    score += 90;
  } else if (title.includes(normalizedQuery)) {
    score += 70;
  } else if (keywords.some((k) => k === normalizedQuery || k.includes(normalizedQuery))) {
    score += 60;
  } else if (desc.includes(normalizedQuery)) {
    score += 45;
  } else if (body.includes(normalizedQuery)) {
    score += 24;
  }

  let matchedTokenCount = 0;

  for (const token of tokens) {
    const related = expandTokenWithSynonyms(token);
    let tokenMatched = false;

    if (title.includes(token)) {
      score += 28;
      tokenMatched = true;
    } else if (related.some((term) => matchesTerm(title, titleWords, term))) {
      score += 18;
      tokenMatched = true;
    }

    if (keywords.some((k) => k === token || k.includes(token))) {
      score += 22;
      tokenMatched = true;
    } else if (related.some((term) => keywords.some((k) => matchesTerm(k, splitWords(k), term)))) {
      score += 14;
      tokenMatched = true;
    }

    if (desc.includes(token)) {
      score += 14;
      tokenMatched = true;
    } else if (related.some((term) => matchesTerm(desc, descWords, term))) {
      score += 9;
      tokenMatched = true;
    }

    if (badge === token || category === token || group === token) {
      score += 12;
      tokenMatched = true;
    } else if (related.some((term) => badge === term || category === term || group === term)) {
      score += 8;
      tokenMatched = true;
    }

    if (!tokenMatched && body.includes(token)) {
      score += 8;
      tokenMatched = true;
    } else if (!tokenMatched && fullBlob.includes(token)) {
      score += 5;
      tokenMatched = true;
    }

    // Typo tolerance fallback for 5+ letter tokens against title & keyword words
    if (!tokenMatched) {
      const maxDist = getMaxEditDistance(token);
      if (maxDist > 0) {
        const titleDist = getFuzzyBestDistance(token, titleWords, maxDist);
        const keywordDist = getFuzzyBestDistance(token, keywordWords, maxDist);
        if (titleDist !== null) {
          score += titleDist === 1 ? 12 : 8;
          tokenMatched = true;
        } else if (keywordDist !== null) {
          score += keywordDist === 1 ? 9 : 6;
          tokenMatched = true;
        }
      }
    }

    if (tokenMatched) {
      matchedTokenCount += 1;
    }
  }

  if (matchedTokenCount < tokens.length) {
    return 0;
  }

  if (item.kind === 'tool') {
    score += 3;
  }

  return score;
}

export function searchSite(query: string): SiteSearchResult[] {
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) {
    return ALL_SITE_SEARCH_ITEMS;
  }

  const tokens = getTokens(normalizedQuery);
  if (tokens.length === 0) {
    return ALL_SITE_SEARCH_ITEMS;
  }

  return ALL_SITE_SEARCH_ITEMS
    .map((item, index) => ({
      item,
      index,
      score: scoreSiteItem(item, normalizedQuery, tokens),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => (b.score !== a.score ? b.score - a.score : a.index - b.index))
    .map((entry) => entry.item);
}

export function searchTools(query: string, category?: 'pdf' | 'image' | 'qr'): ToolRouteMeta[] {
  const pool = category
    ? TOOL_ROUTE_META.filter((tool) => tool.category === category)
    : TOOL_ROUTE_META;

  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) {
    return pool;
  }

  const tokens = getTokens(normalizedQuery);
  if (tokens.length === 0) {
    return pool;
  }

  const allowedPaths = new Set(pool.map((t) => t.path));
  const toolMap = new Map(pool.map((t) => [t.path, t]));

  return ALL_TOOL_ITEMS
    .filter((item) => allowedPaths.has(item.path))
    .map((item, index) => ({
      tool: toolMap.get(item.path)!,
      index,
      score: scoreSiteItem(item, normalizedQuery, tokens),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => (b.score !== a.score ? b.score - a.score : a.index - b.index))
    .map((entry) => entry.tool);
}
