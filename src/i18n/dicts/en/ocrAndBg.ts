export const enOcrAndBg = {
  // Scanned PDF OCR (/pdf/ocr, /pdf/hindi-ocr, /pdf/marathi-ocr)
  'pdfOcr.eng.title': 'Scanned PDF to Text',
  'pdfOcr.eng.description':
    'Render each PDF page one at a time and recognize English text locally with Tesseract.js.',
  'pdfOcr.hin.title': 'Hindi PDF OCR (हिन्दी)',
  'pdfOcr.hin.description':
    'Render each scanned PDF page one at a time and recognize Hindi (Devanagari) text locally with Tesseract.js.',
  'pdfOcr.mar.title': 'Marathi PDF OCR (मराठी)',
  'pdfOcr.mar.description':
    'Render each scanned PDF page one at a time and recognize Marathi (Devanagari) text locally with Tesseract.js.',
  'pdfOcr.dropzone.choose': 'Choose a PDF file',
  'pdfOcr.dropzone.replace': 'Replace PDF file',
  'pdfOcr.dropzone.hint': 'Tap to browse or drag and drop a scanned PDF',
  'pdfOcr.previewAlt': 'First page preview of {name}',
  'pdfOcr.pageSingular': 'page',
  'pdfOcr.pagePlural': 'pages',
  'pdfOcr.passwordNote': 'Used only in memory to unlock this file for OCR.',
  'pdfOcr.resolutionLabel': 'Render resolution',
  'pdfOcr.dpi.150.hint': 'Faster',
  'pdfOcr.dpi.200.hint': 'Balanced',
  'pdfOcr.dpi.300.hint': 'Crisper',
  'pdfOcr.workerHint':
    'Pages are rendered and recognized one at a time in {lang} using the local OCR worker (no uploads).',
  'pdfOcr.includeHeadersTitle': 'Include page headers',
  'pdfOcr.includeHeadersHint': 'Adds “--- Page N ---” between pages.',
  'pdfOcr.toggleOn': 'On',
  'pdfOcr.toggleOff': 'Off',
  'pdfOcr.statusPreparing': 'Preparing scanned PDF…',
  'pdfOcr.actionRunning': 'Recognizing text…',
  'pdfOcr.actionRun': 'Run OCR',
  'pdfOcr.cancel': 'Cancel',
  'pdfOcr.noTextOnePage':
    'No readable {lang} text was detected across {count} page. Try a higher DPI (300 DPI) if the scan is faint or small.',
  'pdfOcr.noTextManyPages':
    'No readable {lang} text was detected across {count} pages. Try a higher DPI (300 DPI) if the scan is faint or small.',
  'pdfOcr.wordSingular': 'word',
  'pdfOcr.wordPlural': 'words',
  'pdfOcr.avgConfidence': '{confidence}% avg confidence',
  'pdfOcr.copied': 'Copied',
  'pdfOcr.copyText': 'Copy text',
  'pdfOcr.downloadTxt': 'Download .txt',
  'pdfOcr.textareaAria': 'OCR extracted PDF text',

  // Image OCR (/image/ocr and shared Hin/Mar variants)
  'imageOcr.eng.title': 'Image OCR',
  'imageOcr.eng.description':
    'Extract text from images locally using Tesseract.js (English). The OCR engine and language data are bundled locally and loaded only on this page.',
  'imageOcr.hin.title': 'Hindi Image OCR (हिन्दी)',
  'imageOcr.hin.description':
    'Extract Hindi (Devanagari) text from photos and screenshots locally using Tesseract.js. The OCR engine and Hindi language data are bundled locally and loaded only on this page.',
  'imageOcr.mar.title': 'Marathi Image OCR (मराठी)',
  'imageOcr.mar.description':
    'Extract Marathi (Devanagari) text from photos and screenshots locally using Tesseract.js. The OCR engine and Marathi language data are bundled locally and loaded only on this page.',
  'imageOcr.dropzone.choose': 'Choose an image',
  'imageOcr.dropzone.replace': 'Replace image',
  'imageOcr.dropzone.hint':
    'Clear, high-contrast scans and screenshots give the best accuracy',
  'imageOcr.languageLine': 'Language: {lang} (bundled locally)',
  'imageOcr.workerHint':
    'Runs in a Web Worker using local worker, WASM core (~3.8 MB), and {lang} trained data ({size}) served from this host with no CDN calls. The first run takes a few seconds to initialize.',
  'imageOcr.statusStarting': 'Starting OCR worker…',
  'imageOcr.actionRunning': 'Extracting text…',
  'imageOcr.actionRun': 'Extract text',
  'imageOcr.cancel': 'Cancel',
  'imageOcr.noText':
    'No readable {lang} text was detected in this image. Try a sharper, higher-contrast image or crop closer to the text.',
  'imageOcr.wordSingular': 'word',
  'imageOcr.wordPlural': 'words',
  'imageOcr.confidence': '{confidence}% confidence',
  'imageOcr.copied': 'Copied',
  'imageOcr.copyText': 'Copy text',
  'imageOcr.downloadTxt': 'Download .txt',
  'imageOcr.textareaAria': 'Recognized OCR text',

  // Remove Background (/image/remove-background)
  'removeBg.title': 'Remove Background',
  'removeBg.description':
    'Cut out the background from portraits locally using a cached on-device AI model (MODNet). No uploads or external CDNs.',
  'removeBg.portraitScopeTitle': 'Best for people and portraits.',
  'removeBg.portraitScopeBody':
    'Input images are resized to at most {maxPx} px before processing so the tool runs reliably on phones and laptops.',
  'removeBg.checkingCache': 'Checking local model cache…',
  'removeBg.modelReadyTitle': 'Local AI model ready ({size})',
  'removeBg.modelReadyDesc':
    'Cached in browser storage ({cacheName}) · {mode}. Connect to the internet the first time you use this tool. Your files are not uploaded.',
  'removeBg.modeWebGpu': 'WebGPU ready (WASM fallback)',
  'removeBg.modeWasm': 'WASM mode',
  'removeBg.removeCache': 'Remove cached model',
  'removeBg.downloadTitle': 'One-time local model download (~{size})',
  'removeBg.downloadDescBefore':
    'Connect to the internet the first time you use this tool. Your files are not uploaded. Downloads Xenova/modnet (quantized, 6.3 MB) and the local ONNX Runtime ({runtimeSize}) directly from this site and caches them under',
  'removeBg.downloadDescAfter': '. Zero third-party CDNs.',
  'removeBg.runtimeWebGpu': 'WebGPU + WASM, 16.1 MB',
  'removeBg.runtimeWasm': 'WASM, 13.6 MB',
  'removeBg.cacheUnavailable':
    'Your browser does not expose the Cache API (it may be blocked in private mode).',
  'removeBg.startingDownload': 'Starting…',
  'removeBg.downloadingFile': 'Downloading {file}…',
  'removeBg.downloadCancelled': 'Download cancelled.',
  'removeBg.downloadErrorFallback':
    'Could not download the local model. Please check your connection and available storage.',
  'removeBg.actionDownloading': 'Downloading…',
  'removeBg.actionDownload': 'Download model ({size})',
  'removeBg.cancel': 'Cancel',
  'removeBg.dropzone.label': 'Choose a portrait photo',
  'removeBg.dropzone.hint':
    'JPG, PNG, WebP, or BMP. Processed in a Web Worker on your device.',
  'removeBg.selectedImage': 'Selected image',
  'removeBg.actionRemoving': 'Removing background…',
  'removeBg.actionRemove': 'Remove background',
  'removeBg.needDownloadHint': 'Click “Download model” above first to enable processing.',
  'removeBg.statusPreparing': 'Preparing image…',
  'removeBg.statusDone': 'Background removed locally ({device})',
  'removeBg.originalTitle': 'Original ({width} × {height} px)',
  'removeBg.originalAlt': 'Original photo before background removal',
  'removeBg.outputTitle': 'Transparent PNG ({width} × {height} px)',
  'removeBg.outputAlt': 'Portrait with transparent background on checkerboard',
  'removeBg.ranWith': 'Ran with {device}',
  'removeBg.downloadPng': 'Download PNG',
  // ImageRemoveBgTool.tsx & src/features/image/removeBg/* (unreviewed hi/mr drafts in docs/translations/remove-bg.md)
  'removeBg.screenTitle': 'Remove Portrait Background',
  'removeBg.screenDescription':
    'Extract subjects from portraits locally in your browser with AI. No uploads.',
  'removeBg.actionRemoveLabel': 'Remove Background',
  'removeBg.downloadModelFirst': 'Download model above first',
  'removeBg.modelCardTitle': 'Local AI Background Removal ({device})',
  'removeBg.modelCardReadyDesc':
    'AI model is cached locally in browser storage and ready offline.',
  'removeBg.modelCardDownloadDesc':
    'Model download required (~{size} once). Files never leave your device.',
  'removeBg.checkingShort': 'Checking…',
  'removeBg.modelReadyBadge': 'Model Ready',
  'removeBg.resetCache': 'Reset Cache',
  'removeBg.downloadModelBtn': 'Download Model (~{size})',
  'removeBg.cacheUnavailableShort': 'Cache API not available in private browsing',
  'removeBg.originalPhotoHeading': 'Original Photo',
  'removeBg.originalImgAlt': 'Original',
  'removeBg.transparentResultHeading': 'Transparent Result (PNG)',
  'removeBg.outputImgAlt': 'Background Removed',
  'removeBg.resultPlaceholder': 'Processing result will appear here…',
  'removeBg.downloadTransparentPng': 'Download Transparent PNG',
  'removeBg.statusLoadingModel': 'Loading background removal model…',
  'removeBg.statusRemovedSuccess': 'Background removed successfully.',
} as const;
