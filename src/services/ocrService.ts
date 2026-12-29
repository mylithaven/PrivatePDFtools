export {
  getOcrOfflineAssets,
  OCR_CACHE_NAME,
  OCR_LANGUAGES,
  OCR_OFFLINE_ASSETS,
  type OcrCacheProgressMeta,
  type OcrLanguage,
  type OcrLanguageConfig,
  type OcrResult,
  type RunOcrOptions,
  type ScannedPdfOcrOptions,
  type ScannedPdfOcrPage,
  type ScannedPdfOcrResult,
} from './ocr/ocrConfig';
export { areOcrAssetsCached, cacheOcrAssetsOffline } from './ocr/ocrCache';
export { runImageOcr, runScannedPdfOcr } from './ocr/ocrWorker';
export {
  createLocalOcrSession,
  type CreateLocalOcrSessionOptions,
  type OcrWorkerSession,
} from './ocr/ocrSession';
export {
  runScannedPdfWithSession,
  type RunScannedPdfWithSessionOptions,
  type ScannedPdfPageProgress,
} from './ocr/scannedPdfSession';
