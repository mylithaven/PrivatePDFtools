import type { TranslationKey } from '../../en';

export const hiOcrAndBg: Partial<Record<TranslationKey, string>> = {
  // Scanned PDF OCR (/pdf/ocr, /pdf/hindi-ocr, /pdf/marathi-ocr)
  'pdfOcr.eng.title': 'स्कैन PDF से Text (OCR)',
  'pdfOcr.eng.description':
    'PDF के हर पेज को एक-एक करके रेंडर करें और Tesseract.js से सीधे ब्राउज़र में English text पहचानें।',
  'pdfOcr.hin.title': 'हिंदी PDF OCR (हिन्दी)',
  'pdfOcr.hin.description':
    'स्कैन की हुई PDF के हर पेज को एक-एक करके रेंडर करें और Tesseract.js से सीधे ब्राउज़र में हिंदी (देवनागरी) text पहचानें।',
  'pdfOcr.mar.title': 'मराठी PDF OCR (मराठी)',
  'pdfOcr.mar.description':
    'स्कैन की हुई PDF के हर पेज को एक-एक करके रेंडर करें और Tesseract.js से सीधे ब्राउज़र में मराठी (देवनागरी) text पहचानें।',
  'pdfOcr.dropzone.choose': 'PDF फ़ाइल चुनें',
  'pdfOcr.dropzone.replace': 'दूसरी PDF फ़ाइल चुनें',
  'pdfOcr.dropzone.hint': 'स्कैन की हुई PDF चुनने के लिए टैप करें या खींचकर छोड़ें',
  'pdfOcr.previewAlt': '{name} के पहले पेज का प्रीव्यू',
  'pdfOcr.pageSingular': 'पेज',
  'pdfOcr.pagePlural': 'पेज',
  'pdfOcr.passwordNote': 'OCR के लिए यह फ़ाइल सिर्फ़ आपके ब्राउज़र की मेमोरी में खोली जाती है।',
  'pdfOcr.resolutionLabel': 'रेंडर क्वालिटी (DPI)',
  'pdfOcr.dpi.150.hint': 'तेज़',
  'pdfOcr.dpi.200.hint': 'संतुलित',
  'pdfOcr.dpi.300.hint': 'साफ़',
  'pdfOcr.workerHint':
    'लोकल OCR वर्कर की मदद से पेज एक-एक करके {lang} में पढ़े जाते हैं (कोई अपलोड नहीं)।',
  'pdfOcr.includeHeadersTitle': 'पेज हेडर जोड़ें',
  'pdfOcr.includeHeadersHint': 'पेजों के बीच “--- Page N ---” जोड़ता है।',
  'pdfOcr.toggleOn': 'चालू',
  'pdfOcr.toggleOff': 'बंद',
  'pdfOcr.statusPreparing': 'स्कैन PDF तैयार हो रही है…',
  'pdfOcr.actionRunning': 'text पढ़ा जा रहा है…',
  'pdfOcr.actionRun': 'OCR शुरू करें',
  'pdfOcr.cancel': 'रद्द करें',
  'pdfOcr.noTextOnePage':
    '{count} पेज में पढ़ने लायक {lang} text नहीं मिला। अगर स्कैन धुंधला या छोटा है, तो 300 DPI आज़माएँ।',
  'pdfOcr.noTextManyPages':
    '{count} पेजों में पढ़ने लायक {lang} text नहीं मिला। अगर स्कैन धुंधला या छोटा है, तो 300 DPI आज़माएँ।',
  'pdfOcr.wordSingular': 'शब्द',
  'pdfOcr.wordPlural': 'शब्द',
  'pdfOcr.avgConfidence': '{confidence}% औसत सटीकता',
  'pdfOcr.copied': 'कॉपी हो गया',
  'pdfOcr.copyText': 'text कॉपी करें',
  'pdfOcr.downloadTxt': '.txt डाउनलोड करें',
  'pdfOcr.textareaAria': 'OCR से निकाला गया PDF text',

  // Image OCR (/image/ocr and shared Hin/Mar variants)
  'imageOcr.eng.title': 'फ़ोटो से Text (OCR)',
  'imageOcr.eng.description':
    'Tesseract.js से सीधे ब्राउज़र में फ़ोटो से English text निकालें। OCR इंजन और भाषा डेटा इसी पेज पर लोकल लोड होता है।',
  'imageOcr.hin.title': 'हिंदी फ़ोटो OCR (हिन्दी)',
  'imageOcr.hin.description':
    'Tesseract.js से सीधे ब्राउज़र में फ़ोटो और स्क्रीनशॉट से हिंदी (देवनागरी) text निकालें। OCR इंजन और हिंदी डेटा इसी पेज पर लोकल लोड होता है।',
  'imageOcr.mar.title': 'मराठी फ़ोटो OCR (मराठी)',
  'imageOcr.mar.description':
    'Tesseract.js से सीधे ब्राउज़र में फ़ोटो और स्क्रीनशॉट से मराठी (देवनागरी) text निकालें। OCR इंजन और मराठी डेटा इसी पेज पर लोकल लोड होता है।',
  'imageOcr.dropzone.choose': 'फ़ोटो चुनें',
  'imageOcr.dropzone.replace': 'दूसरी फ़ोटो चुनें',
  'imageOcr.dropzone.hint': 'साफ़ और ज़्यादा कंट्रास्ट वाले स्कैन व स्क्रीनशॉट सबसे सही नतीजे देते हैं',
  'imageOcr.languageLine': 'भाषा: {lang} (लोकल बंडल)',
  'imageOcr.workerHint':
    'यह Web Worker में बिना किसी CDN कॉल के इसी साइट से लोकल वर्कर, WASM कोर (~3.8 MB) और {lang} डेटा ({size}) का उपयोग करता है। पहली बार शुरू होने में कुछ सेकंड लगते हैं।',
  'imageOcr.statusStarting': 'OCR वर्कर शुरू हो रहा है…',
  'imageOcr.actionRunning': 'text निकाला जा रहा है…',
  'imageOcr.actionRun': 'text निकालें',
  'imageOcr.cancel': 'रद्द करें',
  'imageOcr.noText':
    'इस फ़ोटो में पढ़ने लायक {lang} text नहीं मिला। ज़्यादा साफ़ और तेज़ कंट्रास्ट वाली फ़ोटो आज़माएँ या text के पास क्रॉप करें।',
  'imageOcr.wordSingular': 'शब्द',
  'imageOcr.wordPlural': 'शब्द',
  'imageOcr.confidence': '{confidence}% सटीकता',
  'imageOcr.copied': 'कॉपी हो गया',
  'imageOcr.copyText': 'text कॉपी करें',
  'imageOcr.downloadTxt': '.txt डाउनलोड करें',
  'imageOcr.textareaAria': 'पहचाना गया OCR text',

  // Remove Background (/image/remove-background)
  'removeBg.title': 'फ़ोटो का बैकग्राउंड हटाएँ',
  'removeBg.description':
    'डिवाइस में सेव लोकल AI मॉडल (MODNet) की मदद से पोर्ट्रेट फ़ोटो का बैकग्राउंड हटाएँ। कोई अपलोड या बाहरी CDN नहीं।',
  'removeBg.portraitScopeTitle': 'लोगों और पोर्ट्रेट फ़ोटो के लिए सबसे अच्छा।',
  'removeBg.portraitScopeBody':
    'फ़ोन और लैपटॉप पर आसानी से चलने के लिए फ़ोटो को प्रोसेस करने से पहले अधिकतम {maxPx} px तक छोटा किया जाता है।',
  'removeBg.checkingCache': 'लोकल मॉडल कैश जाँचा जा रहा है…',
  'removeBg.modelReadyTitle': 'लोकल AI मॉडल तैयार है ({size})',
  'removeBg.modelReadyDesc':
    'ब्राउज़र स्टोरेज ({cacheName}) में सेव · {mode}। पहली बार इस टूल के इस्तेमाल के लिए इंटरनेट से जुड़ें। आपकी फ़ाइलें अपलोड नहीं होतीं।',
  'removeBg.modeWebGpu': 'WebGPU तैयार (WASM फ़ॉलबैक)',
  'removeBg.modeWasm': 'WASM मोड',
  'removeBg.removeCache': 'सेव मॉडल हटाएँ',
  'removeBg.downloadTitle': 'एक बार का लोकल मॉडल डाउनलोड (~{size})',
  'removeBg.downloadDescBefore':
    'पहली बार इस टूल के इस्तेमाल के लिए इंटरनेट से जुड़ें। आपकी फ़ाइलें अपलोड नहीं होतीं। यह इसी साइट से Xenova/modnet (quantized, 6.3 MB) और लोकल ONNX Runtime ({runtimeSize}) डाउनलोड करके',
  'removeBg.downloadDescAfter': 'में सेव करता है। कोई थर्ड-पार्टी CDN नहीं।',
  'removeBg.runtimeWebGpu': 'WebGPU + WASM, 16.1 MB',
  'removeBg.runtimeWasm': 'WASM, 13.6 MB',
  'removeBg.cacheUnavailable':
    'आपका ब्राउज़र Cache API उपलब्ध नहीं कराता (प्राइवेट मोड में यह बंद हो सकता है)।',
  'removeBg.startingDownload': 'शुरू हो रहा है…',
  'removeBg.downloadingFile': '{file} डाउनलोड हो रहा है…',
  'removeBg.downloadCancelled': 'डाउनलोड रद्द किया गया।',
  'removeBg.downloadErrorFallback':
    'लोकल मॉडल डाउनलोड नहीं हो सका। कृपया इंटरनेट कनेक्शन और खाली स्टोरेज जाँचें।',
  'removeBg.actionDownloading': 'डाउनलोड हो रहा है…',
  'removeBg.actionDownload': 'मॉडल डाउनलोड करें ({size})',
  'removeBg.cancel': 'रद्द करें',
  'removeBg.dropzone.label': 'पोर्ट्रेट फ़ोटो चुनें',
  'removeBg.dropzone.hint': 'JPG, PNG, WebP या BMP। आपके डिवाइस के Web Worker में प्रोसेस होता है।',
  'removeBg.selectedImage': 'चुनी गई फ़ोटो',
  'removeBg.actionRemoving': 'बैकग्राउंड हट रहा है…',
  'removeBg.actionRemove': 'बैकग्राउंड हटाएँ',
  'removeBg.needDownloadHint': 'शुरू करने के लिए पहले ऊपर “मॉडल डाउनलोड करें” पर क्लिक करें।',
  'removeBg.statusPreparing': 'फ़ोटो तैयार हो रही है…',
  'removeBg.statusDone': 'लोकल स्तर पर बैकग्राउंड हटा ({device})',
  'removeBg.originalTitle': 'असली फ़ोटो ({width} × {height} px)',
  'removeBg.originalAlt': 'बैकग्राउंड हटाने से पहले की असली फ़ोटो',
  'removeBg.outputTitle': 'पारदर्शी PNG ({width} × {height} px)',
  'removeBg.outputAlt': 'चेकरबोर्ड पर पारदर्शी बैकग्राउंड वाला पोर्ट्रेट',
  'removeBg.ranWith': '{device} पर चला',
  'removeBg.downloadPng': 'PNG डाउनलोड करें',
  // Unreviewed Hindi drafts live in docs/translations/remove-bg.md (TR-2).
  // Keep English fallback until reviewed (TR-9, TR-10).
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
};
