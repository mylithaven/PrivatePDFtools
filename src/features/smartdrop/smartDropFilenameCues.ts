import type { DetectedFileEntry, FileLikeInput } from '../../lib/fileKinds';
import type { SmartDropHint } from './smartDropHintBuilders';

function getFilenameBase<T extends FileLikeInput>(file: T): string {
  const raw = 'name' in file && typeof file.name === 'string' ? file.name : '';
  if (!raw) return '';
  const dot = raw.lastIndexOf('.');
  const stem = dot > 0 ? raw.slice(0, dot) : raw;
  // Split camelCase and separators into space-padded words so word boundaries work on "passportPhoto" or "panCard"
  return stem
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/([A-Za-z])(\d)/g, '$1 $2')
    .replace(/(\d)([A-Za-z])/g, '$1 $2')
    .toLowerCase();
}

const ID_SENSITIVE_RE =
  /(?:^|[^a-z])(?:aadhaar|aadhar|pan|pancard|voter|kyc|passport|driving|licen[cs]e|idcard|id)(?:[^a-z]|$)|आधार|पैन|पॅन|पासपोर्ट/i;

const ID_CARD_IMAGE_RE =
  /(?:^|[^a-z])(?:aadhaar|aadhar|pan|pancard|voter|kyc|driving|licen[cs]e|idcard|id)(?:[^a-z]|$)|आधार|पैन|पॅन/i;

const PASSPORT_IMAGE_RE =
  /(?:^|[^a-z])(?:passport|visa)(?:[^a-z]|$)|पासपोर्ट/i;

const FORM_IMAGE_50KB_RE =
  /(?:^|[^a-z])(?:signature|sign|autograph|exam|form|admit|passport)(?:[^a-z]|$)|हस्ताक्षर|सही|पासपोर्ट/i;

const DOC_200KB_RE =
  /(?:^|[^a-z])(?:mark\s*sheet|marksheet|certificate|resume|cv|aadhaar|aadhar|pan|pancard)(?:[^a-z]|$)|मार्कशीट|गुणपत्रिका|आधार|पैन|पॅन/i;

/**
 * Computes honest, opt-in workflow suggestions from filenames strictly in browser memory.
 * Never transmits or persists filenames, and never exposes filenames in hint copy (PRIV-2, PRIV-7).
 */
export function detectFilenameWorkflowCues<T extends FileLikeInput = File>(
  entries: ReadonlyArray<DetectedFileEntry<T>>
): SmartDropHint<T>[] {
  if (entries.length === 0) return [];

  const idRedactPdfs: T[] = [];
  const doc200KbPdfs: T[] = [];
  const allImages: T[] = [];
  const idCardImages: T[] = [];
  const passportImages: T[] = [];
  const form50KbImages: T[] = [];
  const doc200KbImages: T[] = [];

  for (const entry of entries) {
    const base = getFilenameBase(entry.file);
    const { kind, subtype } = entry.result;

    if (kind === 'image') {
      allImages.push(entry.file);
    }

    if (!base || subtype === 'ptlock') continue;

    if (kind === 'pdf') {
      if (ID_SENSITIVE_RE.test(base)) {
        idRedactPdfs.push(entry.file);
      }
      if (DOC_200KB_RE.test(base)) {
        doc200KbPdfs.push(entry.file);
      }
    } else if (kind === 'image') {
      if (ID_CARD_IMAGE_RE.test(base)) {
        idCardImages.push(entry.file);
      }
      if (PASSPORT_IMAGE_RE.test(base)) {
        passportImages.push(entry.file);
      }
      if (FORM_IMAGE_50KB_RE.test(base)) {
        form50KbImages.push(entry.file);
      }
      if (DOC_200KB_RE.test(base) && !ID_CARD_IMAGE_RE.test(base)) {
        doc200KbImages.push(entry.file);
      }
    }
  }

  const cues: SmartDropHint<T>[] = [];

  if (idCardImages.length > 0) {
    if (allImages.length >= 2) {
      const mergeFiles = idCardImages.length >= 2 ? idCardImages : allImages;
      cues.push({
        id: 'cue-id-card-merge',
        count: mergeFiles.length,
        targetPath: '/image/id-card-merger',
        matchedFiles: mergeFiles,
      });
    } else {
      cues.push({
        id: 'cue-id-blur',
        count: idCardImages.length,
        targetPath: '/image/blur',
        matchedFiles: idCardImages,
      });
    }
  }

  if (passportImages.length > 0) {
    cues.push({
      id: 'cue-passport-sheet',
      count: passportImages.length,
      targetPath: '/image/passport-photo-sheet',
      matchedFiles: passportImages,
    });
  }

  if (idRedactPdfs.length > 0) {
    cues.push({
      id: 'cue-id-redact',
      count: idRedactPdfs.length,
      targetPath: '/pdf/redact',
      matchedFiles: idRedactPdfs,
    });
  }

  if (form50KbImages.length > 0) {
    cues.push({
      id: 'cue-form-image-50kb',
      count: form50KbImages.length,
      targetPath: '/image/compress',
      matchedFiles: form50KbImages,
    });
  }

  if (doc200KbPdfs.length > 0) {
    cues.push({
      id: 'cue-doc-pdf-200kb',
      count: doc200KbPdfs.length,
      targetPath: '/pdf/compress',
      matchedFiles: doc200KbPdfs,
    });
  }

  if (doc200KbImages.length > 0) {
    cues.push({
      id: 'cue-doc-image-200kb',
      count: doc200KbImages.length,
      targetPath: '/image/compress',
      matchedFiles: doc200KbImages,
    });
  }

  return cues;
}
