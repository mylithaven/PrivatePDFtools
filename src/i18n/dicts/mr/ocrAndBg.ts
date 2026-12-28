import type { TranslationKey } from '../../en';

export const mrOcrAndBg: Partial<Record<TranslationKey, string>> = {
  // Scanned PDF OCR (/pdf/ocr, /pdf/hindi-ocr, /pdf/marathi-ocr)
  'pdfOcr.eng.title': 'स्कॅन PDF मधून Text (OCR)',
  'pdfOcr.eng.description':
    'PDF मधील प्रत्येक पान एक-एक करून रेंडर करा आणि Tesseract.js ने थेट ब्राउझरमध्ये English text ओळखा.',
  'pdfOcr.hin.title': 'हिंदी PDF OCR (हिन्दी)',
  'pdfOcr.hin.description':
    'स्कॅन केलेल्या PDF मधील प्रत्येक पान एक-एक करून रेंडर करा आणि Tesseract.js ने थेट ब्राउझरमध्ये हिंदी (देवनागरी) text ओळखा.',
  'pdfOcr.mar.title': 'मराठी PDF OCR (मराठी)',
  'pdfOcr.mar.description':
    'स्कॅन केलेल्या PDF मधील प्रत्येक पान एक-एक करून रेंडर करा आणि Tesseract.js ने थेट ब्राउझरमध्ये मराठी (देवनागरी) text ओळखा.',
  'pdfOcr.dropzone.choose': 'PDF फाइल निवडा',
  'pdfOcr.dropzone.replace': 'दुसरी PDF फाइल निवडा',
  'pdfOcr.dropzone.hint': 'स्कॅन केलेली PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा',
  'pdfOcr.previewAlt': '{name} च्या पहिल्या पानाचा प्रिव्ह्यू',
  'pdfOcr.pageSingular': 'पान',
  'pdfOcr.pagePlural': 'पाने',
  'pdfOcr.passwordNote': 'OCR साठी ही फाइल फक्त तुमच्या ब्राउझरच्या मेमरीमध्ये उघडली जाते.',
  'pdfOcr.resolutionLabel': 'रेंडर क्वालिटी (DPI)',
  'pdfOcr.dpi.150.hint': 'जलद',
  'pdfOcr.dpi.200.hint': 'संतुलित',
  'pdfOcr.dpi.300.hint': 'स्पष्ट',
  'pdfOcr.workerHint':
    'लोकल OCR वर्करच्या मदतीने पाने एक-एक करून {lang} मध्ये वाचली जातात (अपलोड नाही).',
  'pdfOcr.includeHeadersTitle': 'पान हेडर जोडा',
  'pdfOcr.includeHeadersHint': 'पानांमध्ये “--- Page N ---” जोडते.',
  'pdfOcr.toggleOn': 'चालू',
  'pdfOcr.toggleOff': 'बंद',
  'pdfOcr.statusPreparing': 'स्कॅन PDF तयार होत आहे…',
  'pdfOcr.actionRunning': 'text वाचत आहे…',
  'pdfOcr.actionRun': 'OCR सुरू करा',
  'pdfOcr.cancel': 'रद्द करा',
  'pdfOcr.noTextOnePage':
    '{count} पानात वाचता येण्यासारखे {lang} text आढळले नाही. स्कॅन अस्पष्ट किंवा लहान असल्यास 300 DPI वापरून पहा.',
  'pdfOcr.noTextManyPages':
    '{count} पानांमध्ये वाचता येण्यासारखे {lang} text आढळले नाही. स्कॅन अस्पष्ट किंवा लहान असल्यास 300 DPI वापरून पहा.',
  'pdfOcr.wordSingular': 'शब्द',
  'pdfOcr.wordPlural': 'शब्द',
  'pdfOcr.avgConfidence': '{confidence}% सरासरी अचूकता',
  'pdfOcr.copied': 'कॉपी झाले',
  'pdfOcr.copyText': 'text कॉपी करा',
  'pdfOcr.downloadTxt': '.txt डाउनलोड करा',
  'pdfOcr.textareaAria': 'OCR ने काढलेले PDF text',

  // Image OCR (/image/ocr and shared Hin/Mar variants)
  'imageOcr.eng.title': 'फोटोमधून Text (OCR)',
  'imageOcr.eng.description':
    'Tesseract.js ने थेट ब्राउझरमध्ये फोटोमधून English text काढा. OCR इंजिन आणि भाषा डेटा याच पेजवर लोकल लोड होतो.',
  'imageOcr.hin.title': 'हिंदी फोटो OCR (हिन्दी)',
  'imageOcr.hin.description':
    'Tesseract.js ने थेट ब्राउझरमध्ये फोटो आणि स्क्रीनशॉटमधून हिंदी (देवनागरी) text काढा. OCR इंजिन आणि हिंदी डेटा याच पेजवर लोकल लोड होतो.',
  'imageOcr.mar.title': 'मराठी फोटो OCR (मराठी)',
  'imageOcr.mar.description':
    'Tesseract.js ने थेट ब्राउझरमध्ये फोटो आणि स्क्रीनशॉटमधून मराठी (देवनागरी) text काढा. OCR इंजिन आणि मराठी डेटा याच पेजवर लोकल लोड होतो.',
  'imageOcr.dropzone.choose': 'फोटो निवडा',
  'imageOcr.dropzone.replace': 'दुसरा फोटो निवडा',
  'imageOcr.dropzone.hint': 'स्पष्ट आणि जास्त कॉन्ट्रास्ट असलेले स्कॅन व स्क्रीनशॉट उत्तम अचूकता देतात',
  'imageOcr.languageLine': 'भाषा: {lang} (लोकल बंडल)',
  'imageOcr.workerHint':
    'हे Web Worker मध्ये कोणत्याही CDN कॉलशिवाय याच साइटवरून लोकल वर्कर, WASM कोर (~3.8 MB) आणि {lang} डेटा ({size}) वापरून चालते. पहिल्यांदा सुरू होण्यास काही सेकंद लागतात.',
  'imageOcr.statusStarting': 'OCR वर्कर सुरू होत आहे…',
  'imageOcr.actionRunning': 'text काढत आहे…',
  'imageOcr.actionRun': 'text काढा',
  'imageOcr.cancel': 'रद्द करा',
  'imageOcr.noText':
    'या फोटोमध्ये वाचता येण्यासारखे {lang} text आढळले नाही. अधिक स्पष्ट, जास्त कॉन्ट्रास्टचा फोटो वापरा किंवा text जवळ क्रॉप करा.',
  'imageOcr.wordSingular': 'शब्द',
  'imageOcr.wordPlural': 'शब्द',
  'imageOcr.confidence': '{confidence}% अचूकता',
  'imageOcr.copied': 'कॉपी झाले',
  'imageOcr.copyText': 'text कॉपी करा',
  'imageOcr.downloadTxt': '.txt डाउनलोड करा',
  'imageOcr.textareaAria': 'ओळखलेले OCR text',

  // Remove Background (/image/remove-background)
  'removeBg.title': 'फोटोचा बॅकग्राउंड काढा',
  'removeBg.description':
    'डिवाइसमध्ये सेव्ह केलेल्या लोकल AI मॉडेल (MODNet) ने पोर्ट्रेट फोटोचा बॅकग्राउंड काढा. अपलोड किंवा बाहेरील CDN नाही.',
  'removeBg.portraitScopeTitle': 'माणसांच्या आणि पोर्ट्रेट फोटोसाठी उत्तम.',
  'removeBg.portraitScopeBody':
    'फोन आणि लॅपटॉपवर नीट चालण्यासाठी प्रोसेस करण्याआधी फोटो जास्तीत जास्त {maxPx} px पर्यंत लहान केला जातो.',
  'removeBg.checkingCache': 'लोकल मॉडेल कॅश तपासत आहे…',
  'removeBg.modelReadyTitle': 'लोकल AI मॉडेल तयार आहे ({size})',
  'removeBg.modelReadyDesc':
    'ब्राउझर स्टोरेज ({cacheName}) मध्ये सेव्ह · {mode}. हे टूल पहिल्यांदा वापरताना इंटरनेटशी जोडा. तुमच्या फाइल्स अपलोड केल्या जात नाहीत.',
  'removeBg.modeWebGpu': 'WebGPU तयार (WASM पर्याय)',
  'removeBg.modeWasm': 'WASM मोड',
  'removeBg.removeCache': 'सेव्ह मॉडेल काढा',
  'removeBg.downloadTitle': 'एकदाच लोकल मॉडेल डाउनलोड (~{size})',
  'removeBg.downloadDescBefore':
    'हे टूल पहिल्यांदा वापरताना इंटरनेटशी जोडा. तुमच्या फाइल्स अपलोड केल्या जात नाहीत. हे याच साइटवरून Xenova/modnet (quantized, 6.3 MB) आणि लोकल ONNX Runtime ({runtimeSize}) डाउनलोड करून',
  'removeBg.downloadDescAfter': 'मध्ये सेव्ह करते. कोणतेही थर्ड-पार्टी CDN नाही.',
  'removeBg.runtimeWebGpu': 'WebGPU + WASM, 16.1 MB',
  'removeBg.runtimeWasm': 'WASM, 13.6 MB',
  'removeBg.cacheUnavailable':
    'तुमच्या ब्राउझरमध्ये Cache API उपलब्ध नाही (प्रायव्हेट मोडमध्ये ते बंद असू शकते).',
  'removeBg.startingDownload': 'सुरू होत आहे…',
  'removeBg.downloadingFile': '{file} डाउनलोड होत आहे…',
  'removeBg.downloadCancelled': 'डाउनलोड रद्द केले.',
  'removeBg.downloadErrorFallback':
    'लोकल मॉडेल डाउनलोड करता आले नाही. कृपया इंटरनेट कनेक्शन आणि रिकामी जागा तपासा.',
  'removeBg.actionDownloading': 'डाउनलोड होत आहे…',
  'removeBg.actionDownload': 'मॉडेल डाउनलोड करा ({size})',
  'removeBg.cancel': 'रद्द करा',
  'removeBg.dropzone.label': 'पोर्ट्रेट फोटो निवडा',
  'removeBg.dropzone.hint': 'JPG, PNG, WebP किंवा BMP. तुमच्या डिवाइसच्या Web Worker मध्ये प्रोसेस होते.',
  'removeBg.selectedImage': 'निवडलेला फोटो',
  'removeBg.actionRemoving': 'बॅकग्राउंड काढत आहे…',
  'removeBg.actionRemove': 'बॅकग्राउंड काढा',
  'removeBg.needDownloadHint': 'सुरू करण्यासाठी आधी वर “मॉडेल डाउनलोड करा” वर क्लिक करा.',
  'removeBg.statusPreparing': 'फोटो तयार होत आहे…',
  'removeBg.statusDone': 'लोकल पातळीवर बॅकग्राउंड निघाला ({device})',
  'removeBg.originalTitle': 'मूळ फोटो ({width} × {height} px)',
  'removeBg.originalAlt': 'बॅकग्राउंड काढण्यापूर्वीचा मूळ फोटो',
  'removeBg.outputTitle': 'पारदर्शक PNG ({width} × {height} px)',
  'removeBg.outputAlt': 'चेकरबोर्डवर पारदर्शक बॅकग्राउंडसह पोर्ट्रेट',
  'removeBg.ranWith': '{device} वर चालवले',
  'removeBg.downloadPng': 'PNG डाउनलोड करा',
  // Unreviewed Marathi drafts live in docs/translations/remove-bg.md (TR-2).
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
