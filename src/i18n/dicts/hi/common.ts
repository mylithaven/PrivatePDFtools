import type { TranslationKey } from '../../en';

export const hiCommon: Partial<Record<TranslationKey, string>> = {
  // Brand
  'brand.name': 'Private Toolkit',

  // Navigation bar
  'nav.ariaLabel': 'मुख्य मेन्यू',
  'nav.mobileAriaLabel': 'मोबाइल मेन्यू',
  'nav.home': 'होम',
  'nav.pdf': 'PDF टूल्स',
  'nav.convert': 'कन्वर्ट',
  'nav.image': 'फ़ोटो टूल्स',
  'nav.qr': 'QR टूल्स',
  'nav.private': 'प्राइवेसी टूल्स',
  'nav.more': 'और टूल्स',
  'nav.privacy': 'प्राइवेसी',
  'nav.about': 'हमारे बारे में',
  'nav.search': 'टूल खोजें',
  'nav.openMenu': 'मेन्यू खोलें',
  'nav.closeMenu': 'मेन्यू बंद करें',
  'nav.language': 'भाषा',
  'nav.skipToContent': 'मुख्य सामग्री पर जाएँ',

  // Brand splash screen
  'splash.tagline': 'आपकी फ़ाइलें। आपका डिवाइस। आपकी प्राइवेसी।',

  // Footer
  'footer.ariaLabel': 'फुटर',
  'footer.pdf': 'PDF टूल्स',
  'footer.convert': 'कन्वर्ट',
  'footer.image': 'फ़ोटो टूल्स',
  'footer.qr': 'QR टूल्स',
  'footer.more': 'और टूल्स',
  'footer.developer': 'डेवलपर टूल्स',
  'footer.guides': 'गाइड्स',
  'footer.privacy': 'प्राइवेसी',
  'footer.about': 'हमारे बारे में',

  // DownloadButton
  'downloadButton.label': 'डाउनलोड करें',
  'downloadButton.fileNameLabel': 'File name',

  // Target size & batch controls (English fallback pending review: docs/translations/batch-wave1.md)
  'targetSize.modeLabel': 'Size mode',
  'targetSize.modeQuality': 'Quality preset',
  'targetSize.modeTarget': 'Target file size',
  'targetSize.targetLabel': 'Max size per file',
  'targetSize.unitAriaLabel': 'Target file size unit',
  'targetSize.hint': 'Automatically lowers quality to try to stay under this size.',
  'targetSize.invalid': 'Enter a positive target size.',
  'batch.downloadModeLabel': 'Download option',
  'batch.downloadModeZip': 'ZIP archive',
  'batch.downloadModeSeparate': 'Separate files',
  'batch.downloadAllSeparately': 'Download all separately',
  'batch.downloadZip': 'Download ZIP',
  'batch.statOriginal': 'Original',
  'batch.statResult': 'Result',
  'batch.statChange': 'Change',
  'batch.statFiles': 'Files',
  'batch.largerWarningSingle':
    'The output file is larger than the original. Try lowering quality, or keep your original file.',
  'batch.largerWarningBatch':
    'Some output files ended up larger than their originals. You can download the originals individually below.',
  'batch.targetUnmetSingle':
    'Could not shrink all the way down to the requested size. Smallest result is ready below.',
  'batch.targetUnmetBatch':
    '{count} files could not reach the requested size even at minimum quality. Smallest results are ready below.',

  // Hub highlight strips (English fallback pending review: docs/translations/hub-strips.md)
  'hubStrip.qr':
    'Static codes, no tracking links · Test UPI with ₹1 first · Works offline after you open each tool once',
  'hubStrip.private':
    'Your files never leave your device · AES-256 encryption in your browser · Passwords are never saved',

  // ToolLayout
  'toolLayout.defaultPrivacyNote':
    'सारा काम आपके ब्राउज़र में होता है। आपकी फ़ाइल इस डिवाइस से बाहर नहीं जाती।',
  'toolLayout.reset': 'रीसेट करें',
  'toolLayout.back': 'पीछे जाएँ',

  // FileDropzone
  'dropzone.chooseFiles': 'फ़ाइल चुनें',
  'dropzone.unsupportedPrefix': 'यह फ़ाइल टाइप सपोर्ट नहीं होता: ',
  'dropzone.unsupportedMoreBefore': ' और ',
  'dropzone.unsupportedMoreAfter': ' अन्य',
  'dropzone.unsupportedSuffix': '.',
  'dropzone.hintMultiple': 'फ़ाइलें चुनने के लिए टैप करें या यहाँ खींचकर छोड़ें',
  'dropzone.hintSingle': 'फ़ाइल चुनने के लिए टैप करें या यहाँ खींचकर छोड़ें',
  'dropzone.continueAnyway': 'फिर भी आगे बढ़ें',
  'dropzone.cancel': 'रद्द करें',
  'dropzone.removePrefix': 'हटाएँ: ',

  // PdfPasswordPrompt
  'passwordPrompt.defaultNote':
    'पासवर्ड सिर्फ़ फ़ाइल खोलने के लिए मेमोरी में इस्तेमाल होता है। यह कहीं सेव या रिकॉर्ड नहीं होता।',
  'passwordPrompt.labelWithFilePrefix': 'इस फ़ाइल के लिए पासवर्ड चाहिए: ',
  'passwordPrompt.labelDefault': 'इस PDF पर पासवर्ड लगा है',
  'passwordPrompt.placeholder': 'PDF का पासवर्ड डालें',
  'passwordPrompt.hidePassword': 'पासवर्ड छिपाएँ',
  'passwordPrompt.showPassword': 'पासवर्ड दिखाएँ',
  'passwordPrompt.unlocking': 'अनलॉक हो रहा है…',
  'passwordPrompt.unlock': 'अनलॉक करें',

  // PWAInstallButton
  'pwa.install': 'इंस्टॉल करें',
  'pwa.iosTitle': 'होम स्क्रीन पर जोड़ें',
  'pwa.close': 'बंद करें',
  'pwa.iosStep1Before': 'Safari में',
  'pwa.iosStep1Bold': 'Share',
  'pwa.iosStep1After': 'बटन पर टैप करें।',
  'pwa.iosStep2Before': 'नीचे स्क्रॉल करें और',
  'pwa.iosStep2Bold': 'Add to Home Screen',
  'pwa.iosStep2After': ' पर टैप करें।',

  // OfflineIndicator
  'offline.status': 'ऑफ़लाइन — इंटरनेट कनेक्शन नहीं है',

  // NotFoundPage
  'notFound.code': '404',
  'notFound.title': 'पेज नहीं मिला',
  'notFound.bodyBeforeCode': 'इस पते पर कोई टूल या पेज नहीं है:',
  'notFound.bodyAfterCode': '',
  'notFound.backHome': 'होम पेज पर जाएँ',

  // RelatedTools
  'relatedTools.heading': 'संबंधित टूल्स',

  // ProcessingStatus
  'processing.processing': 'प्रोसेस हो रहा है…',
  'processing.done': 'पूरा हुआ',
  'processing.error': 'कुछ गड़बड़ हो गई',

  // RouteFallback
  'routeFallback.loading': 'टूल लोड हो रहा है…',

  // ErrorBoundary
  'errorBoundary.title': 'इस टूल को लोड करने में समस्या आई',
  'errorBoundary.body':
    'संभव है कि सेव की गई पुरानी फ़ाइल के कारण समस्या आई हो। ऐप डेटा साफ़ करके दोबारा कोशिश करने के लिए रीलोड करें।',
  'errorBoundary.reloading': 'रीलोड हो रहा है…',
  'errorBoundary.reload': 'रीलोड करें',

  // OcrOfflineCard
  'ocrOffline.lang.eng': 'English',
  'ocrOffline.lang.hin': 'हिन्दी',
  'ocrOffline.lang.mar': 'मराठी',
  'ocrOffline.preparing': 'OCR फ़ाइलें तैयार हो रही हैं…',
  'ocrOffline.readyBadge': 'ऑफ़लाइन तैयार',
  'ocrOffline.caching': 'सेव हो रहा है…',
  'ocrOffline.makeOffline': 'OCR को ऑफ़लाइन उपलब्ध करें',
  'ocrOffline.cachingFile': '{filename} सेव हो रहा है ({index}/{total})…',
  'ocrOffline.cachedFile': '{filename} सेव हुआ ({index}/{total})',
  'ocrOffline.readyDesc':
    'OCR वर्कर, WASM कोर और {lang} भाषा डेटा ({size}) इस डिवाइस में सेव हैं। पहली बार इस्तेमाल के लिए इंटरनेट से जुड़ें। आपकी फ़ाइलें अपलोड नहीं होतीं।',
  'ocrOffline.notReadyDesc':
    'पहली बार इस टूल के इस्तेमाल के लिए इंटरनेट से जुड़ें। आपकी फ़ाइलें अपलोड नहीं होतीं। बिना इंटरनेट इस्तेमाल के लिए लोकल {lang} OCR फ़ाइलें ({size}) ब्राउज़र में सेव करें।',

  // Search
  'search.barPlaceholder':
    'सरल शब्दों में टूल खोजें (जैसे "PDF घुमाएँ", "फ़ोटो छोटा", "JPG से PDF")…',
  'search.barAriaLabel': 'टूल खोजें',
  'search.clear': 'खोज साफ़ करें',
  'search.dialogAriaLabel': 'साइट खोजें',
  'search.dialogInputLabel': 'सभी टूल्स, गाइड्स और पेज खोजें',
  'search.dialogPlaceholder':
    'टूल्स, गाइड्स या काम खोजें (जैसे 50 KB, घुमाएँ, प्राइवेसी)…',
  'search.close': 'खोज बंद करें',
  'search.tryLabel': 'आज़माएँ:',
  'search.noMatch': '“{query}” से मिलता कोई सटीक परिणाम नहीं मिला',
  'search.popularFallbackHint': 'इसके बजाय आप ये 6 लोकप्रिय टूल्स खोल सकते हैं:',

  // Friendly errors
  'error.invalidFile':
    'यह फ़ाइल पढ़ी नहीं जा सकी। कृपया कोई सही फ़ाइल चुनें और दोबारा कोशिश करें।',
  'error.corruptedPdf':
    'यह PDF खराब लग रही है या पढ़ी नहीं जा सकती। फ़ाइल की कोई दूसरी कॉपी आज़माएँ।',
  'error.encryptedPdf':
    'इस PDF पर पासवर्ड लगा है। इसे अनलॉक करने के लिए पासवर्ड डालें।',
  'error.wrongPassword': 'पासवर्ड गलत है। कृपया दोबारा कोशिश करें।',
  'error.fileTooLarge':
    'यह फ़ाइल ब्राउज़र में सुरक्षित रूप से प्रोसेस करने के लिए बहुत बड़ी है। कोई छोटी फ़ाइल आज़माएँ।',
  'error.unsupportedFormat': 'यह फ़ाइल फ़ॉर्मेट इस टूल में सपोर्ट नहीं होता।',
  'error.unknown':
    'आपकी फ़ाइल प्रोसेस करते समय कुछ गड़बड़ हो गई। कृपया दोबारा कोशिश करें।',
};
