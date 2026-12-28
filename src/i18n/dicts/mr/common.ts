import type { TranslationKey } from '../../en';

export const mrCommon: Partial<Record<TranslationKey, string>> = {
  // Brand
  'brand.name': 'Private Toolkit',

  // Navigation bar
  'nav.ariaLabel': 'मुख्य मेनू',
  'nav.mobileAriaLabel': 'मोबाइल मेनू',
  'nav.home': 'होम',
  'nav.pdf': 'PDF टूल्स',
  'nav.convert': 'कन्व्हर्ट',
  'nav.image': 'फोटो टूल्स',
  'nav.qr': 'QR टूल्स',
  'nav.private': 'प्रायव्हसी टूल्स',
  'nav.more': 'आणखी टूल्स',
  'nav.privacy': 'प्रायव्हसी',
  'nav.about': 'आमच्याबद्दल',
  'nav.search': 'टूल शोधा',
  'nav.openMenu': 'मेनू उघडा',
  'nav.closeMenu': 'मेनू बंद करा',
  'nav.language': 'भाषा',
  'nav.skipToContent': 'मुख्य मजकुरावर जा',

  // Brand splash screen
  'splash.tagline': 'तुमच्या फाइल्स. तुमचा डिवाइस. तुमची प्रायव्हसी.',

  // Footer
  'footer.ariaLabel': 'फुटर',
  'footer.pdf': 'PDF टूल्स',
  'footer.convert': 'कन्व्हर्ट',
  'footer.image': 'फोटो टूल्स',
  'footer.qr': 'QR टूल्स',
  'footer.more': 'आणखी टूल्स',
  'footer.developer': 'डेव्हलपर टूल्स',
  'footer.guides': 'गाइड्स',
  'footer.privacy': 'प्रायव्हसी',
  'footer.about': 'आमच्याबद्दल',

  // DownloadButton
  'downloadButton.label': 'डाउनलोड करा',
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
    'सगळं काम तुमच्या ब्राउझरमध्ये होतं. तुमची फाइल या डिवाइसच्या बाहेर जात नाही.',
  'toolLayout.reset': 'रीसेट करा',
  'toolLayout.back': 'मागे जा',

  // FileDropzone
  'dropzone.chooseFiles': 'फाइल निवडा',
  'dropzone.unsupportedPrefix': 'हा फाइल प्रकार सपोर्ट होत नाही: ',
  'dropzone.unsupportedMoreBefore': ' आणि ',
  'dropzone.unsupportedMoreAfter': ' इतर',
  'dropzone.unsupportedSuffix': '.',
  'dropzone.hintMultiple': 'फाइल्स निवडण्यासाठी टॅप करा किंवा इथे ड्रॅग करून सोडा',
  'dropzone.hintSingle': 'फाइल निवडण्यासाठी टॅप करा किंवा इथे ड्रॅग करून सोडा',
  'dropzone.continueAnyway': 'तरीही पुढे जा',
  'dropzone.cancel': 'रद्द करा',
  'dropzone.removePrefix': 'काढा: ',

  // PdfPasswordPrompt
  'passwordPrompt.defaultNote':
    'पासवर्ड फक्त फाइल उघडण्यासाठी मेमरीमध्ये वापरला जातो. तो कुठेही सेव्ह किंवा रेकॉर्ड होत नाही.',
  'passwordPrompt.labelWithFilePrefix': 'या फाइलसाठी पासवर्ड हवा आहे: ',
  'passwordPrompt.labelDefault': 'या PDF ला पासवर्ड आहे',
  'passwordPrompt.placeholder': 'PDF चा पासवर्ड टाका',
  'passwordPrompt.hidePassword': 'पासवर्ड लपवा',
  'passwordPrompt.showPassword': 'पासवर्ड दाखवा',
  'passwordPrompt.unlocking': 'अनलॉक होत आहे…',
  'passwordPrompt.unlock': 'अनलॉक करा',

  // PWAInstallButton
  'pwa.install': 'इन्स्टॉल करा',
  'pwa.iosTitle': 'होम स्क्रीनवर जोडा',
  'pwa.close': 'बंद करा',
  'pwa.iosStep1Before': 'Safari मध्ये',
  'pwa.iosStep1Bold': 'Share',
  'pwa.iosStep1After': 'बटणावर टॅप करा.',
  'pwa.iosStep2Before': 'खाली स्क्रोल करा आणि',
  'pwa.iosStep2Bold': 'Add to Home Screen',
  'pwa.iosStep2After': ' वर टॅप करा.',

  // OfflineIndicator
  'offline.status': 'ऑफलाइन — इंटरनेट कनेक्शन नाही',

  // NotFoundPage
  'notFound.code': '404',
  'notFound.title': 'पेज सापडलं नाही',
  'notFound.bodyBeforeCode': 'या पत्त्यावर कोणतंही टूल किंवा पेज नाही:',
  'notFound.bodyAfterCode': '',
  'notFound.backHome': 'होम पेजवर जा',

  // RelatedTools
  'relatedTools.heading': 'संबंधित टूल्स',

  // ProcessingStatus
  'processing.processing': 'प्रोसेस होत आहे…',
  'processing.done': 'पूर्ण झाले',
  'processing.error': 'काहीतरी चूक झाली',

  // RouteFallback
  'routeFallback.loading': 'टूल लोड होत आहे…',

  // ErrorBoundary
  'errorBoundary.title': 'हे टूल लोड करताना अडचण आली',
  'errorBoundary.body':
    'जुन्या सेव्ह केलेल्या फाइलमुळे अडचण आली असावी. ॲप डेटा साफ करून पुन्हा प्रयत्न करण्यासाठी रीलोड करा.',
  'errorBoundary.reloading': 'रीलोड होत आहे…',
  'errorBoundary.reload': 'रीलोड करा',

  // OcrOfflineCard
  'ocrOffline.lang.eng': 'English',
  'ocrOffline.lang.hin': 'हिंदी',
  'ocrOffline.lang.mar': 'मराठी',
  'ocrOffline.preparing': 'OCR फाइल्स तयार होत आहेत…',
  'ocrOffline.readyBadge': 'ऑफलाइन तयार',
  'ocrOffline.caching': 'सेव्ह होत आहे…',
  'ocrOffline.makeOffline': 'OCR ऑफलाइन उपलब्ध करा',
  'ocrOffline.cachingFile': '{filename} सेव्ह होत आहे ({index}/{total})…',
  'ocrOffline.cachedFile': '{filename} सेव्ह झाले ({index}/{total})',
  'ocrOffline.readyDesc':
    'OCR वर्कर, WASM कोर आणि {lang} भाषा डेटा ({size}) या डिवाइसवर सेव्ह आहेत. हे टूल पहिल्यांदा वापरताना इंटरनेटशी जोडा. तुमच्या फाइल्स अपलोड केल्या जात नाहीत.',
  'ocrOffline.notReadyDesc':
    'हे टूल पहिल्यांदा वापरताना इंटरनेटशी जोडा. तुमच्या फाइल्स अपलोड केल्या जात नाहीत. इंटरनेटशिवाय वापरण्यासाठी लोकल {lang} OCR फाइल्स ({size}) ब्राउझरमध्ये सेव्ह करा.',

  // Search
  'search.barPlaceholder':
    'सोप्या शब्दांत टूल शोधा (उदा. "PDF फिरवा", "फोटो लहान", "JPG ते PDF")…',
  'search.barAriaLabel': 'टूल शोधा',
  'search.clear': 'शोध साफ करा',
  'search.dialogAriaLabel': 'साइट शोधा',
  'search.dialogInputLabel': 'सर्व टूल्स, गाइड्स आणि पेजेस शोधा',
  'search.dialogPlaceholder':
    'टूल्स, गाइड्स किंवा काम शोधा (उदा. 50 KB, फिरवा, प्रायव्हसी)…',
  'search.close': 'शोध बंद करा',
  'search.tryLabel': 'हे शोधा:',
  'search.noMatch': '“{query}” शी जुळणारा अचूक परिणाम सापडला नाही',
  'search.popularFallbackHint': 'त्याऐवजी तुम्ही ही 6 लोकप्रिय टूल्स उघडू शकता:',

  // Friendly errors
  'error.invalidFile':
    'ही फाइल वाचता आली नाही. कृपया योग्य फाइल निवडा आणि पुन्हा प्रयत्न करा.',
  'error.corruptedPdf':
    'ही PDF खराब झालेली किंवा वाचता न येणारी वाटते. फाइलची दुसरी प्रत वापरून पहा.',
  'error.encryptedPdf':
    'या PDF ला पासवर्ड आहे. ती अनलॉक करण्यासाठी पासवर्ड टाका.',
  'error.wrongPassword': 'पासवर्ड चुकीचा आहे. कृपया पुन्हा प्रयत्न करा.',
  'error.fileTooLarge':
    'ही फाइल ब्राउझरमध्ये सुरक्षितपणे प्रोसेस करण्यासाठी खूप मोठी आहे. लहान फाइल वापरून पहा.',
  'error.unsupportedFormat': 'हा फाइल फॉरमॅट या टूलमध्ये सपोर्ट होत नाही.',
  'error.unknown':
    'तुमची फाइल प्रोसेस करताना काहीतरी चूक झाली. कृपया पुन्हा प्रयत्न करा.',
};
