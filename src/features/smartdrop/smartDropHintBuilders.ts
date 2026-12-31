import type { DetectedFileEntry, FileKind, FileLikeInput } from '../../lib/fileKinds';

export type SmartDropHintKind =
  | 'locked-file'
  | 'locked-pdf'
  | 'scanned-pdf'
  | 'gps-photo'
  | 'heic-image'
  | 'extension-mismatch'
  | 'multipage-pdf'
  | 'large-pdf'
  | 'large-image'
  | 'large-other'
  | 'duplicate-files';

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
}

export interface SmartDropHintState<T extends FileLikeInput = File> {
  lockedFiles: T[];
  lockedPdfs: T[];
  scannedPdfs: T[];
  gpsImages: T[];
  heicImages: T[];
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

  if (state.scannedPdfs.length > 0) {
    hints.push({
      id: 'scanned-pdf',
      count: state.scannedPdfs.length,
      targetPath: '/pdf/ocr',
      matchedFiles: state.scannedPdfs,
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
