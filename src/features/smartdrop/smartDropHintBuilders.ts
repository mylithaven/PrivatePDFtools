import type { DetectedFileEntry, FileKind, FileLikeInput } from '../../lib/fileKinds';
import {
  IMAGE_OCR_LANGUAGE_PATHS,
  PDF_OCR_LANGUAGE_PATHS,
  detectOcrLanguageFromFilenames,
  type OcrHintLanguage,
  type OcrLanguagePaths,
} from './smartDropStructuredHints';

export type SmartDropHintKind =
  | 'locked-file'
  | 'locked-pdf'
  | 'encrypted-zip'
  | 'scanned-pdf'
  | 'gps-photo'
  | 'heic-image'
  | 'invalid-json'
  | 'eml-auth'
  | 'csv-table'
  | 'tall-screenshot'
  | 'small-square-icon'
  | 'large-dimensions'
  | 'qr-image'
  | 'image-ocr'
  | 'extension-mismatch'
  | 'multipage-pdf'
  | 'large-pdf'
  | 'large-image'
  | 'large-other'
  | 'duplicate-files'
  | 'cue-id-redact'
  | 'cue-id-card-merge'
  | 'cue-id-blur'
  | 'cue-passport-sheet'
  | 'cue-form-image-50kb'
  | 'cue-doc-pdf-200kb'
  | 'cue-doc-image-200kb';

export interface HintQuickActionTarget {
  kind: 'image' | 'pdf';
  actionId: 'compress-target' | 'strip-location' | 'pdf-compress';
  presetTargetKb?: number;
}

const HINT_INLINE_QUICK_ACTIONS: Readonly<Partial<Record<SmartDropHintKind, HintQuickActionTarget>>> = {
  'large-pdf': { kind: 'pdf', actionId: 'pdf-compress' },
  'large-image': { kind: 'image', actionId: 'compress-target' },
  'gps-photo': { kind: 'image', actionId: 'strip-location' },
  'cue-form-image-50kb': { kind: 'image', actionId: 'compress-target', presetTargetKb: 50 },
  'cue-doc-pdf-200kb': { kind: 'pdf', actionId: 'pdf-compress', presetTargetKb: 200 },
  'cue-doc-image-200kb': { kind: 'image', actionId: 'compress-target', presetTargetKb: 200 },
};

/**
 * Maps SmartDrop hints that have a matching inline quick action (`large-pdf`,
 * `large-image`, `gps-photo`, or `50 KB / 200 KB` workflow cues) so `/smartdrop`
 * opens them in-place instead of leaving the page.
 */
export function getQuickActionTargetForHint(
  hintId: SmartDropHintKind
): HintQuickActionTarget | null {
  return HINT_INLINE_QUICK_ACTIONS[hintId] ?? null;
}

export interface SmartDropHint<T extends FileLikeInput = File> {
  id: SmartDropHintKind;
  count: number;
  targetPath: string | null;
  matchedFiles: T[];
  duplicateIndices?: number[];
  /** Detected real file kinds when id === 'extension-mismatch'. */
  detectedKinds?: FileKind[];
  /** Total page count across matching PDFs when id === 'multipage-pdf'. */
  totalPages?: number;
  /** Detected OCR language cue from local filenames when id === 'scanned-pdf' or 'image-ocr'. */
  suggestedOcrLang?: OcrHintLanguage | null;
  /** Route paths per OCR language (English / हिन्दी / मराठी). */
  ocrLanguagePaths?: OcrLanguagePaths;
  /** First JSON parse error location when id === 'invalid-json'. */
  jsonErrorLine?: number | null;
  jsonErrorColumn?: number | null;
  /** Total CSV rows / column count when id === 'csv-table'. */
  csvRows?: number;
  csvCols?: number;
  /** Formatted Authentication-Results summary (e.g. "SPF pass · DKIM pass · DMARC pass"). */
  emlAuthSummary?: string;
}

export interface SmartDropHintState<T extends FileLikeInput = File> {
  lockedFiles: T[];
  lockedPdfs: T[];
  encryptedZips: T[];
  scannedPdfs: T[];
  gpsImages: T[];
  heicImages: T[];
  invalidJsonFiles: T[];
  firstJsonErrorLine: number | null;
  firstJsonErrorColumn: number | null;
  emlAuthFiles: T[];
  firstEmlAuthSummary: string | null;
  csvFiles: T[];
  csvTotalRows: number;
  csvFirstCols: number;
  tallScreenshots: T[];
  smallSquareIcons: T[];
  largeDimensionImages: T[];
  qrImages: T[];
  ocrImages: T[];
  mismatchedFiles: T[];
  mismatchedKinds: FileKind[];
  multiPagePdfs: T[];
  multiPageTotalPages: number;
  largePdfs: T[];
  largeImages: T[];
  largeOthers: T[];
  duplicateIndices: number[];
  inspectedEntries: ReadonlyArray<DetectedFileEntry<T>>;
}

export function buildSmartDropHintsList<T extends FileLikeInput>(
  state: SmartDropHintState<T>
): SmartDropHint<T>[] {
  const hints: SmartDropHint<T>[] = [];

  if (state.lockedFiles.length > 0) {
    hints.push({
      id: 'locked-file',
      count: state.lockedFiles.length,
      targetPath: '/private/lock-file',
      matchedFiles: state.lockedFiles,
    });
  }

  if (state.lockedPdfs.length > 0) {
    hints.push({
      id: 'locked-pdf',
      count: state.lockedPdfs.length,
      targetPath: '/pdf/unlock',
      matchedFiles: state.lockedPdfs,
    });
  }

  if (state.encryptedZips.length > 0) {
    hints.push({
      id: 'encrypted-zip',
      count: state.encryptedZips.length,
      targetPath: null,
      matchedFiles: state.encryptedZips,
    });
  }

  if (state.scannedPdfs.length > 0) {
    const suggestedOcrLang = detectOcrLanguageFromFilenames(state.scannedPdfs);
    hints.push({
      id: 'scanned-pdf',
      count: state.scannedPdfs.length,
      targetPath: PDF_OCR_LANGUAGE_PATHS[suggestedOcrLang ?? 'en'],
      matchedFiles: state.scannedPdfs,
      suggestedOcrLang,
      ocrLanguagePaths: PDF_OCR_LANGUAGE_PATHS,
    });
  }

  if (state.gpsImages.length > 0) {
    hints.push({
      id: 'gps-photo',
      count: state.gpsImages.length,
      targetPath: '/image/metadata',
      matchedFiles: state.gpsImages,
    });
  }

  if (state.heicImages.length > 0) {
    hints.push({
      id: 'heic-image',
      count: state.heicImages.length,
      targetPath: '/image/heic-converter',
      matchedFiles: state.heicImages,
    });
  }

  if (state.invalidJsonFiles.length > 0) {
    hints.push({
      id: 'invalid-json',
      count: state.invalidJsonFiles.length,
      targetPath: '/developer/json-formatter',
      matchedFiles: state.invalidJsonFiles,
      jsonErrorLine: state.invalidJsonFiles.length === 1 ? state.firstJsonErrorLine : null,
      jsonErrorColumn: state.invalidJsonFiles.length === 1 ? state.firstJsonErrorColumn : null,
    });
  }

  if (state.emlAuthFiles.length > 0 && state.firstEmlAuthSummary) {
    hints.push({
      id: 'eml-auth',
      count: state.emlAuthFiles.length,
      targetPath: '/private/email-header',
      matchedFiles: state.emlAuthFiles,
      emlAuthSummary: state.firstEmlAuthSummary,
    });
  }

  if (state.csvFiles.length > 0 && state.csvTotalRows > 0) {
    hints.push({
      id: 'csv-table',
      count: state.csvFiles.length,
      targetPath: '/developer/csv-json',
      matchedFiles: state.csvFiles,
      csvRows: state.csvTotalRows,
      csvCols: state.csvFirstCols,
    });
  }

  if (state.tallScreenshots.length > 0) {
    hints.push({
      id: 'tall-screenshot',
      count: state.tallScreenshots.length,
      targetPath: '/image/screenshot-splitter',
      matchedFiles: state.tallScreenshots,
    });
  }

  if (state.smallSquareIcons.length > 0) {
    hints.push({
      id: 'small-square-icon',
      count: state.smallSquareIcons.length,
      targetPath: '/image/favicon',
      matchedFiles: state.smallSquareIcons,
    });
  }

  if (state.largeDimensionImages.length > 0) {
    hints.push({
      id: 'large-dimensions',
      count: state.largeDimensionImages.length,
      targetPath: '/image/resize',
      matchedFiles: state.largeDimensionImages,
    });
  }

  if (state.qrImages.length > 0) {
    hints.push({
      id: 'qr-image',
      count: state.qrImages.length,
      targetPath: '/qr/qr-reader',
      matchedFiles: state.qrImages,
    });
  }

  if (state.ocrImages.length > 0) {
    const suggestedOcrLang = detectOcrLanguageFromFilenames(state.ocrImages);
    hints.push({
      id: 'image-ocr',
      count: state.ocrImages.length,
      targetPath: IMAGE_OCR_LANGUAGE_PATHS[suggestedOcrLang ?? 'en'],
      matchedFiles: state.ocrImages,
      suggestedOcrLang,
      ocrLanguagePaths: IMAGE_OCR_LANGUAGE_PATHS,
    });
  }

  if (state.mismatchedFiles.length > 0) {
    hints.push({
      id: 'extension-mismatch',
      count: state.mismatchedFiles.length,
      targetPath: null,
      matchedFiles: state.mismatchedFiles,
      detectedKinds: state.mismatchedKinds,
    });
  }

  if (state.multiPagePdfs.length > 0 && state.multiPageTotalPages >= 2) {
    hints.push({
      id: 'multipage-pdf',
      count: state.multiPagePdfs.length,
      targetPath: '/pdf/watermark',
      matchedFiles: state.multiPagePdfs,
      totalPages: state.multiPageTotalPages,
    });
  }

  if (state.largePdfs.length > 0) {
    hints.push({
      id: 'large-pdf',
      count: state.largePdfs.length,
      targetPath: '/pdf/compress',
      matchedFiles: state.largePdfs,
    });
  }

  if (state.largeImages.length > 0) {
    hints.push({
      id: 'large-image',
      count: state.largeImages.length,
      targetPath: '/image/compress',
      matchedFiles: state.largeImages,
    });
  }

  if (
    state.largeOthers.length > 0 &&
    state.largePdfs.length === 0 &&
    state.largeImages.length === 0
  ) {
    hints.push({
      id: 'large-other',
      count: state.largeOthers.length,
      targetPath: null,
      matchedFiles: state.largeOthers,
    });
  }

  if (state.duplicateIndices.length > 0) {
    hints.push({
      id: 'duplicate-files',
      count: state.duplicateIndices.length,
      targetPath: null,
      matchedFiles: state.duplicateIndices.map((idx) => state.inspectedEntries[idx].file),
      duplicateIndices: state.duplicateIndices,
    });
  }

  return hints;
}
