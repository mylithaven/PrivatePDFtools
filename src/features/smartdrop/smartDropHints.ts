import type { DetectedFileEntry, FileKind, FileLikeInput } from '../../lib/fileKinds';
import type { ImageDimensions } from '../../lib/imageDimensions';
import { FILE_SIZE_WARNING_BYTES } from '../../lib/limits';
import { MAX_HINT_INSPECTION_FILES, findDuplicateFileIndices } from './smartDropDuplicates';
import {
  buildSmartDropHintsList,
  getQuickActionTargetForHint,
  type HintQuickActionTarget,
  type SmartDropHint,
  type SmartDropHintKind,
} from './smartDropHintBuilders';
import { isQrHintEligibleImage } from './smartDropQrHint';
import {
  SMALL_STRUCTURED_TEXT_MAX_BYTES,
  isImageOcrCandidate,
  type CsvSummaryInfo,
  type EmlAuthInfo,
  type JsonValidationInfo,
} from './smartDropStructuredHints';

export { MAX_HINT_INSPECTION_FILES, findDuplicateFileIndices, getQuickActionTargetForHint };
export type { HintQuickActionTarget, ImageDimensions, SmartDropHint, SmartDropHintKind };

const SCANNED_PDF_TEXT_PAGE_LIMIT = 3;
export const TALL_SCREENSHOT_MIN_RATIO = 2.2;
export const SMALL_SQUARE_MAX_EDGE = 512;
export const SMALL_SQUARE_MIN_EDGE = 16;
export const SMALL_SQUARE_MIN_RATIO = 0.85;
export const LARGE_DIMENSIONS_MIN_EDGE = 4000;

export interface SmartDropHintInspectors<T extends FileLikeInput = File> {
  checkPdfEncrypted?: (file: T) => Promise<{ encrypted: boolean; pageCount?: number }>;
  checkPdfHasText?: (file: T, signal?: AbortSignal) => Promise<{ hasText: boolean; pageCount: number }>;
  checkImageHasGps?: (file: T) => Promise<boolean>;
  checkImageHasQr?: (file: T) => Promise<boolean>;
  checkImageDimensions?: (file: T) => Promise<ImageDimensions | null>;
  checkZipEncrypted?: (file: T) => Promise<boolean>;
  checkJsonValid?: (file: T) => Promise<JsonValidationInfo>;
  checkCsvSummary?: (file: T) => Promise<CsvSummaryInfo | null>;
  checkEmlAuth?: (file: T) => Promise<EmlAuthInfo | null>;
  hashFileBytes?: (file: T) => Promise<string | null>;
}

const GPS_CHECKABLE_IMAGE_SUBTYPES = new Set(['jpg', 'png', 'webp']);

/**
 * Inspects up to the first 20 files lazily using existing services,
 * one file at a time (PERF-2), entirely in browser memory (PRIV-2).
 */
export async function detectSmartDropHints<T extends FileLikeInput = File>(
  entries: ReadonlyArray<DetectedFileEntry<T>>,
  options: {
    signal?: AbortSignal;
    inspectors?: SmartDropHintInspectors<T>;
    onPartialHints?: (hints: SmartDropHint<T>[]) => void;
    onPdfPageCounts?: (pageCounts: Map<T, number>) => void;
    onImageDimensions?: (dimensions: Map<T, ImageDimensions>) => void;
  } = {}
): Promise<SmartDropHint<T>[]> {
  const inspectedEntries = entries.slice(0, MAX_HINT_INSPECTION_FILES);
  if (inspectedEntries.length === 0 || options.signal?.aborted) {
    return [];
  }

  const lockedFiles: T[] = [];
  const lockedPdfs: T[] = [];
  const encryptedZips: T[] = [];
  const scannedPdfs: T[] = [];
  const gpsImages: T[] = [];
  const heicImages: T[] = [];
  const invalidJsonFiles: T[] = [];
  let firstJsonErrorLine: number | null = null;
  let firstJsonErrorColumn: number | null = null;
  const emlAuthFiles: T[] = [];
  let firstEmlAuthSummary: string | null = null;
  const csvFiles: T[] = [];
  let csvTotalRows = 0;
  let csvFirstCols = 0;
  const tallScreenshots: T[] = [];
  const smallSquareIcons: T[] = [];
  const largeDimensionImages: T[] = [];
  const qrImages: T[] = [];
  const ocrImages: T[] = [];
  const imageDimensions = new Map<T, ImageDimensions>();
  const mismatchedFiles: T[] = [];
  const mismatchedKinds: FileKind[] = [];
  const mismatchedKindSet = new Set<FileKind>();
  const pdfPageCounts = new Map<T, number>();
  const multiPagePdfs: T[] = [];
  let multiPageTotalPages = 0;
  const largePdfs: T[] = [];
  const largeImages: T[] = [];
  const largeOthers: T[] = [];
  let duplicateIndices: number[] = [];

  for (const entry of inspectedEntries) {
    const { kind, subtype, extensionMatchesKind } = entry.result;
    if (subtype === 'ptlock') {
      lockedFiles.push(entry.file);
    } else if (!extensionMatchesKind) {
      mismatchedFiles.push(entry.file);
      if (!mismatchedKindSet.has(kind)) {
        mismatchedKindSet.add(kind);
        mismatchedKinds.push(kind);
      }
    }
    if (kind === 'image' && (subtype === 'heic' || subtype === 'heif')) {
      heicImages.push(entry.file);
    }
    if (entry.size > FILE_SIZE_WARNING_BYTES) {
      if (kind === 'pdf') largePdfs.push(entry.file);
      else if (kind === 'image') largeImages.push(entry.file);
      else largeOthers.push(entry.file);
    }
  }

  const buildCurrentHints = () =>
    buildSmartDropHintsList({
      lockedFiles,
      lockedPdfs,
      encryptedZips,
      scannedPdfs,
      gpsImages,
      heicImages,
      invalidJsonFiles,
      firstJsonErrorLine,
      firstJsonErrorColumn,
      emlAuthFiles,
      firstEmlAuthSummary,
      csvFiles,
      csvTotalRows,
      csvFirstCols,
      tallScreenshots,
      smallSquareIcons,
      largeDimensionImages,
      qrImages,
      ocrImages,
      mismatchedFiles,
      mismatchedKinds,
      multiPagePdfs,
      multiPageTotalPages,
      largePdfs,
      largeImages,
      largeOthers,
      duplicateIndices,
      inspectedEntries,
    });

  const emitProgress = () => {
    if (options.signal?.aborted) return;
    options.onPartialHints?.(buildCurrentHints());
  };

  const recordPdfPageCount = (file: T, rawCount: number | undefined) => {
    if (typeof rawCount !== 'number' || !Number.isFinite(rawCount) || rawCount <= 0) {
      return;
    }
    const pageCount = Math.floor(rawCount);
    if (pdfPageCounts.get(file) === pageCount) return;
    const prev = pdfPageCounts.get(file);
    pdfPageCounts.set(file, pageCount);
    if (pageCount >= 2 && (prev === undefined || prev < 2)) {
      multiPagePdfs.push(file);
      multiPageTotalPages += pageCount;
    } else if (prev !== undefined && prev >= 2 && pageCount >= 2) {
      multiPageTotalPages += pageCount - prev;
    }
    options.onPdfPageCounts?.(new Map(pdfPageCounts));
  };

  emitProgress();

  duplicateIndices = await findDuplicateFileIndices(inspectedEntries, {
    signal: options.signal,
    hashFileBytes: options.inspectors?.hashFileBytes,
  });
  if (options.signal?.aborted) return [];
  if (duplicateIndices.length > 0) emitProgress();

  let checkPdfEncrypted = options.inspectors?.checkPdfEncrypted;
  let checkPdfHasText = options.inspectors?.checkPdfHasText;
  let checkImageHasGps = options.inspectors?.checkImageHasGps;
  let checkImageHasQr = options.inspectors?.checkImageHasQr;
  let checkImageDimensions = options.inspectors?.checkImageDimensions;
  let checkZipEncrypted = options.inspectors?.checkZipEncrypted;
  let checkJsonValid = options.inspectors?.checkJsonValid;
  let checkCsvSummary = options.inspectors?.checkCsvSummary;
  let checkEmlAuth = options.inspectors?.checkEmlAuth;

  for (const entry of inspectedEntries) {
    if (options.signal?.aborted) return [];
    const { kind, subtype } = entry.result;

    if (kind === 'pdf' && entry.size > 0) {
      try {
        if (!checkPdfEncrypted) {
          const unlockMod = await import('../../services/unlockPdfService');
          checkPdfEncrypted = unlockMod.checkPdfIsEncrypted as unknown as (
            file: T
          ) => Promise<{ encrypted: boolean; pageCount?: number }>;
        }
        const encInfo = await checkPdfEncrypted(entry.file);
        if (options.signal?.aborted) return [];
        if (encInfo.pageCount !== undefined) recordPdfPageCount(entry.file, encInfo.pageCount);

        if (encInfo.encrypted) {
          lockedPdfs.push(entry.file);
          emitProgress();
          continue;
        }

        if (!checkPdfHasText) {
          const textMod = await import('../../services/pdf/text');
          checkPdfHasText = async (f: T, sig?: AbortSignal) => {
            const res = await textMod.extractTextFromPdf(f as unknown as File, {
              maxPages: SCANNED_PDF_TEXT_PAGE_LIMIT,
              signal: sig,
            });
            return { hasText: res.hasText, pageCount: res.pageCount };
          };
        }
        const textInfo = await checkPdfHasText(entry.file, options.signal);
        if (options.signal?.aborted) return [];
        recordPdfPageCount(entry.file, textInfo.pageCount);

        if (!textInfo.hasText && textInfo.pageCount > 0) {
          scannedPdfs.push(entry.file);
          emitProgress();
        } else if (textInfo.pageCount >= 2) {
          emitProgress();
        }
      } catch {
        // Skip unreadable PDFs cleanly
      }
      continue;
    }

    if (kind === 'zip' && entry.size > 0) {
      try {
        if (!checkZipEncrypted) {
          const zipMod = await import('../../lib/zipTailSniff');
          checkZipEncrypted = (f: T) => zipMod.isZipEncryptedFromFile(f as Blob);
        }
        const encrypted = await checkZipEncrypted(entry.file);
        if (options.signal?.aborted) return [];
        if (encrypted) {
          encryptedZips.push(entry.file);
          emitProgress();
        }
      } catch {
        // Skip unreadable ZIPs cleanly
      }
      continue;
    }

    if (kind === 'image' && entry.size > 0) {
      let dims: ImageDimensions | null = null;
      let imageHinted = false;
      try {
        if (!checkImageDimensions) {
          const dimsMod = await import('../../lib/imageDimensions');
          checkImageDimensions = (f: T) => dimsMod.readImageDimensions(f as Blob);
        }
        dims = await checkImageDimensions(entry.file);
        if (options.signal?.aborted) return [];

        if (dims && dims.width > 0 && dims.height > 0) {
          imageDimensions.set(entry.file, dims);
          options.onImageDimensions?.(new Map(imageDimensions));

          const maxEdge = Math.max(dims.width, dims.height);
          const minEdge = Math.min(dims.width, dims.height);
          if (dims.height / dims.width >= TALL_SCREENSHOT_MIN_RATIO) {
            tallScreenshots.push(entry.file);
            imageHinted = true;
          } else if (
            minEdge >= SMALL_SQUARE_MIN_EDGE &&
            maxEdge <= SMALL_SQUARE_MAX_EDGE &&
            minEdge / maxEdge >= SMALL_SQUARE_MIN_RATIO
          ) {
            smallSquareIcons.push(entry.file);
            imageHinted = true;
          }
          if (maxEdge >= LARGE_DIMENSIONS_MIN_EDGE) {
            largeDimensionImages.push(entry.file);
            imageHinted = true;
          }
        }
      } catch {
        // Skip unreadable image dimensions gracefully
      }

      if (isImageOcrCandidate(entry.file, dims)) {
        ocrImages.push(entry.file);
        imageHinted = true;
      }

      if (typeof subtype === 'string' && GPS_CHECKABLE_IMAGE_SUBTYPES.has(subtype)) {
        try {
          if (!checkImageHasGps) {
            const exifMod = await import('../../services/exifService');
            checkImageHasGps = async (f: T) => {
              const report = await exifMod.readImageMetadata(f as Blob);
              return report.hasGps;
            };
          }
          const hasGps = await checkImageHasGps(entry.file);
          if (options.signal?.aborted) return [];
          if (hasGps) {
            gpsImages.push(entry.file);
            imageHinted = true;
          }
        } catch {
          // Skip unreadable images gracefully
        }
      }

      if (isQrHintEligibleImage(entry.size, subtype, dims)) {
        try {
          if (!checkImageHasQr) {
            const qrMod = await import('./smartDropQrHint');
            checkImageHasQr = qrMod.createQrHintDetector<T>({ signal: options.signal });
          }
          const hasQr = await checkImageHasQr(entry.file);
          if (options.signal?.aborted) return [];
          if (hasQr) {
            qrImages.push(entry.file);
            imageHinted = true;
          }
        } catch {
          // Skip QR pre-check if browser BarcodeDetector or decode is unavailable
        }
      }

      if (imageHinted) emitProgress();
      continue;
    }

    if (kind === 'text' && entry.size > 0 && entry.size <= SMALL_STRUCTURED_TEXT_MAX_BYTES) {
      try {
        if (subtype === 'json') {
          if (!checkJsonValid) {
            const mod = await import('./smartDropStructuredHints');
            checkJsonValid = mod.inspectSmallJsonFile;
          }
          const jsonInfo = await checkJsonValid(entry.file);
          if (options.signal?.aborted) return [];
          if (!jsonInfo.valid) {
            if (invalidJsonFiles.length === 0) {
              firstJsonErrorLine = jsonInfo.line;
              firstJsonErrorColumn = jsonInfo.column;
            }
            invalidJsonFiles.push(entry.file);
            emitProgress();
          }
        } else if (subtype === 'csv' || subtype === 'tsv') {
          if (!checkCsvSummary) {
            const mod = await import('./smartDropStructuredHints');
            checkCsvSummary = mod.inspectSmallCsvFile;
          }
          const csvInfo = await checkCsvSummary(entry.file);
          if (options.signal?.aborted) return [];
          if (csvInfo && csvInfo.rowCount > 0) {
            if (csvFiles.length === 0) csvFirstCols = csvInfo.columnCount;
            csvTotalRows += csvInfo.rowCount;
            csvFiles.push(entry.file);
            emitProgress();
          }
        } else if (subtype === 'eml') {
          if (!checkEmlAuth) {
            const mod = await import('./smartDropStructuredHints');
            checkEmlAuth = mod.inspectSmallEmlAuth;
          }
          const emlInfo = await checkEmlAuth(entry.file);
          if (options.signal?.aborted) return [];
          if (emlInfo && emlInfo.summary) {
            if (emlAuthFiles.length === 0) firstEmlAuthSummary = emlInfo.summary;
            emlAuthFiles.push(entry.file);
            emitProgress();
          }
        }
      } catch {
        // Skip unreadable text files cleanly
      }
    }
  }

  return buildCurrentHints();
}
