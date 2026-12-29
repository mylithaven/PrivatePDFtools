import type { TranslationKey } from '../../en';

export const hiQr: Partial<Record<TranslationKey, string>> = {
  // Shared QR canvas panel
  'qrPanel.unknownError': 'कुछ गड़बड़ हो गई',
  'qrPanel.tooLongError':
    'चुने गए एरर करेक्शन लेवल पर यह डेटा QR कोड के लिए बहुत लंबा है। जानकारी छोटी करें या L (7%) चुनें।',
  'qrPanel.errorPrefix': 'QR कोड नहीं बन सका',
  'qrPanel.detailLabel': 'विवरण',
  'qrPanel.pngSizeLabel': 'PNG साइज़',
  'qrPanel.sizeAriaLabel': 'QR कोड का साइज़',
  'qrPanel.ecLabel': 'एरर करेक्शन',
  'qrPanel.ecAriaLabel': 'एरर करेक्शन लेवल',
  'qrPanel.ecTitlePrefix': 'एरर करेक्शन',
  'qrPanel.quietMarginLabel': 'खाली किनारा (Margin)',
  'qrPanel.foregroundLabel': 'QR का रंग',
  'qrPanel.foregroundAriaLabel': 'QR के डॉट्स का रंग',
  'qrPanel.backgroundLabel': 'बैकग्राउंड का रंग',
  'qrPanel.backgroundAriaLabel': 'QR के पीछे का रंग',
  'qrPanel.outputFilenameLabel': 'नई फ़ाइल का नाम',
  'qrPanel.encodedPreviewSummary': 'QR में सेव किया गया डेटा देखें',
  'qrPanel.canvasAriaLabel': 'तैयार QR कोड का प्रीव्यू',
  'qrPanel.downloadPng': 'PNG डाउनलोड करें',

  // QR Code Generator
  'qrGenerator.title': 'QR कोड बनाएँ',
  'qrGenerator.description':
    'किसी भी टेक्स्ट या लिंक से सीधे अपने ब्राउज़र में PNG QR कोड बनाएँ — बिना अपलोड और बिना ट्रैकिंग के।',
  'qrGenerator.emptyMessage': 'QR कोड देखने के लिए कोई टेक्स्ट या लिंक लिखें।',
  'qrGenerator.inputLabel': 'टेक्स्ट या लिंक (URL)',
  'qrGenerator.inputPlaceholder': 'https://example.com या कोई भी टेक्स्ट…',
  'qrGenerator.hintBeforeCode': 'यह आपके ब्राउज़र में',
  'qrGenerator.hintAfterCode': 'लाइब्रेरी से बनता है। अन्य विकल्प:',
  'qrGenerator.presetUpi': 'UPI QR',
  'qrGenerator.presetWifi': 'Wi-Fi QR',
  'qrGenerator.presetContact': 'कॉन्टैक्ट QR',
  'qrGenerator.presetOr': 'या',
  'qrGenerator.presetReader': 'QR कोड रीडर',

  // UPI QR Code Generator
  'upiQr.title': 'UPI QR कोड बनाएँ',
  'upiQr.description':
    'अपनी UPI ID, नाम और राशि (ज़रूरी नहीं) के साथ सीधे अपने ब्राउज़र में स्कैन करने लायक UPI QR कोड बनाएँ — बिना अपलोड के।',
  'upiQr.warningTitle':
    'प्रिंट या शेयर करने से पहले UPI ID ध्यान से जाँच लें। हम कोई पेमेंट प्रोसेस नहीं करते।',
  'upiQr.warningBody': 'प्रिंट करने से पहले ₹1 भेजकर जाँच लें।',
  'upiQr.emptyMessage': 'UPI QR कोड देखने के लिए UPI ID और पाने वाले का नाम भरें।',
  'upiQr.previewNote':
    'प्रिंट या शेयर करने से पहले अपने UPI ऐप से एक बार स्कैन करके नाम की जाँच कर लें।',
  'upiQr.upiIdLabel': 'UPI ID',
  'upiQr.upiIdPlaceholder': 'yourname@okaxis',
  'upiQr.nameLabel': 'पाने वाले का नाम',
  'upiQr.namePlaceholder': 'आपका नाम या दुकान का नाम',
  'upiQr.amountLabel': 'राशि रुपये में (ज़रूरी नहीं)',
  'upiQr.amountPlaceholder': 'जैसे 250 या 99.50',
  'upiQr.noteLabel': 'नोट (ज़रूरी नहीं)',
  'upiQr.notePlaceholder': 'बिल या ऑर्डर नोट',
  'upiQr.error.missingUpiId': 'कृपया UPI ID लिखें (जैसे name@bank)।',
  'upiQr.error.invalidUpiId': 'कृपया सही UPI ID लिखें, जैसे name@okaxis या shop@ybl।',
  'upiQr.error.missingName': 'कृपया पाने वाले का नाम लिखें।',
  'upiQr.error.invalidAmount':
    'सही राशि लिखें (शून्य से बड़ी, अधिकतम 2 दशमलव अंक), या इसे खाली छोड़ दें।',

  // QR Code Reader
  'qrReader.title': 'QR कोड रीडर',
  'qrReader.description':
    'अपलोड की गई फ़ोटो या कैमरे से QR कोड सीधे अपने ब्राउज़र के BarcodeDetector से स्कैन करें — बिना अपलोड के।',
  'qrReader.unsupportedBeforeCode': 'यह ब्राउज़र लोकल QR स्कैनिंग के लिए बिल्ट-इन',
  'qrReader.unsupportedAfterCode':
    'API को सपोर्ट नहीं करता। Chrome, Edge या सपोर्टेड मोबाइल ब्राउज़र आज़माएँ। नया QR कोड बनाने के लिए खोलें',
  'qrReader.infoNote':
    'आपके ब्राउज़र में बने BarcodeDetector से लोकल तरीके से QR कोड स्कैन होता है। कैमरा फ़्रेम और फ़ोटो कभी डिवाइस से बाहर नहीं जाते। नया कोड बनाना है? खोलें',
  'qrReader.generatorLink': 'QR कोड बनाएँ',
  'qrReader.dropzone.choose': 'QR कोड वाली फ़ोटो चुनें',
  'qrReader.dropzone.replace': 'दूसरी फ़ोटो स्कैन करें',
  'qrReader.dropzone.hint': 'JPG, PNG या WebP स्क्रीनशॉट चुनें या यहाँ खींचकर छोड़ें',
  'qrReader.camera.scan': 'कैमरे से स्कैन करें',
  'qrReader.camera.stop': 'कैमरा बंद करें',
  'qrReader.camera.starting': 'कैमरा शुरू हो रहा है…',
  'qrReader.camera.point': 'कैमरे को QR कोड के सामने रखें…',
  'qrReader.camera.detected': 'QR कोड पढ़ लिया गया।',
  'qrReader.image.scanning': 'फ़ोटो स्कैन हो रही है…',
  'qrReader.error.unsupported':
    'आपका ब्राउज़र बिल्ट-इन QR कोड स्कैनिंग (BarcodeDetector) को सपोर्ट नहीं करता।',
  'qrReader.error.noQrFound':
    'इस फ़ोटो में कोई QR कोड नहीं मिला। ज़्यादा साफ़ और अच्छी रोशनी वाली फ़ोटो आज़माएँ।',
  'qrReader.error.imageScanFailed':
    'यह फ़ोटो स्कैन नहीं हो सकी। कृपया JPG, PNG या WebP फ़ोटो आज़माएँ।',
  'qrReader.error.cameraUnavailable':
    'इस ब्राउज़र या स्थिति में कैमरा उपलब्ध नहीं है।',
  'qrReader.error.cameraDenied':
    'कैमरा चालू नहीं हो सका। कैमरा अनुमति दें या फ़ोटो अपलोड करके स्कैन करें।',
  'qrReader.resultsHeading': 'QR कोड में मिला डेटा',
  'qrReader.copy': 'कॉपी करें',
  'qrReader.copied': 'कॉपी हो गया',
  'qrReader.openLink': 'लिंक खोलें',
  'qrReader.dropzone.chooseMultiple': 'Upload one or more QR code images',
  'qrReader.dropzone.hintMultiple':
    'Tap to browse or drop JPG, PNG, or WebP screenshots — scanned locally one at a time',
  'qrReader.untrustedNote':
    'Decoded QR text comes from untrusted images. Links are never opened automatically—check every URL before opening it.',
  'qrReader.batch.scanningProgress': 'Scanning image {done} of {total}…',
  'qrReader.batch.summary': '{found} of {total} image(s) contained a QR code',
  'qrReader.batch.cancel': 'Cancel',
  'qrReader.batch.cancelledNote': 'Scanning cancelled.',
  'qrReader.batch.statusPending': 'Waiting…',
  'qrReader.batch.statusScanning': 'Scanning…',
  'qrReader.batch.noCodeFound': 'No code found',
  'qrReader.batch.copyAll': 'Copy all',
  'qrReader.batch.copiedAll': 'Copied all',
  'qrReader.batch.downloadTxt': 'Download .txt',
  'qrReader.batch.downloadCsv': 'Download .csv',
  'qrReader.batch.removeAria': 'Remove {name}',
  'qrReader.batch.copyAria': 'Copy decoded text for {name}',

  // Wi-Fi QR Code Generator
  'wifiQr.title': 'Wi-Fi QR कोड बनाएँ',
  'wifiQr.description':
    'स्कैन करने लायक Wi-Fi QR कोड बनाएँ ताकि मेहमान पासवर्ड टाइप किए बिना आपके नेटवर्क से जुड़ सकें। पूरा काम आपके ब्राउज़र में होता है।',
  'wifiQr.emptyMessage': 'QR कोड देखने के लिए अपने Wi-Fi नेटवर्क का नाम और पासवर्ड लिखें।',
  'wifiQr.previewNote':
    'जो भी इस QR कोड को स्कैन करेगा वह Wi-Fi पासवर्ड देख सकता है। इसे केवल भरोसेमंद लोगों के साथ शेयर करें।',
  'wifiQr.ssidLabel': 'नेटवर्क का नाम (SSID)',
  'wifiQr.ssidPlaceholder': 'Home-WiFi',
  'wifiQr.securityLabel': 'सिक्योरिटी प्रकार',
  'wifiQr.securityAriaLabel': 'Wi-Fi सिक्योरिटी प्रकार',
  'wifiQr.security.wpa': 'WPA/WPA2/WPA3',
  'wifiQr.security.wep': 'WEP',
  'wifiQr.security.none': 'कोई पासवर्ड नहीं (None)',
  'wifiQr.passwordLabel': 'पासवर्ड',
  'wifiQr.passwordPlaceholder': 'Wi-Fi पासवर्ड लिखें',
  'wifiQr.showPassword': 'पासवर्ड दिखाएँ',
  'wifiQr.hidePassword': 'पासवर्ड छिपाएँ',
  'wifiQr.hiddenNetwork': 'छिपा नेटवर्क (SSID प्रसारित नहीं होता)',
  'wifiQr.privacyNote':
    'आपका Wi-Fi पासवर्ड केवल ब्राउज़र की मेमोरी में रहता है और किसी सर्वर पर अपलोड नहीं होता।',
  'wifiQr.error.missingPassword':
    'Wi-Fi पासवर्ड लिखें, या बिना पासवर्ड वाले नेटवर्क के लिए None चुनें।',

  // Contact QR Code Generator
  'contactQr.title': 'कॉन्टैक्ट QR कोड बनाएँ (vCard)',
  'contactQr.description':
    'नाम, फ़ोन, ईमेल और पते के साथ स्कैन करने लायक vCard कॉन्टैक्ट QR कोड सीधे अपने ब्राउज़र में बनाएँ — बिना अपलोड के।',
  'contactQr.emptyMessage':
    'vCard QR कोड देखने के लिए पूरा नाम और संपर्क जानकारी भरें।',
  'contactQr.previewNote':
    'यह मानक vCard 3.0 फ़ॉर्मेट उपयोग करता है जिसे Android और iPhone कैमरा ऐप सीधे पढ़ते हैं।',
  'contactQr.nameLabel': 'पूरा नाम',
  'contactQr.namePlaceholder': 'आरव शर्मा',
  'contactQr.phoneLabel': 'फ़ोन नंबर (ज़रूरी नहीं)',
  'contactQr.phonePlaceholder': '+91 98765 43210',
  'contactQr.emailLabel': 'ईमेल (ज़रूरी नहीं)',
  'contactQr.emailPlaceholder': 'name@example.com',
  'contactQr.addressLabel': 'पता (ज़रूरी नहीं)',
  'contactQr.addressPlaceholder': 'गली, शहर, राज्य, पिन कोड',
  'contactQr.privacyNote':
    'आपकी संपर्क जानकारी केवल आपके ब्राउज़र में कोड होती है और कहीं भेजी नहीं जाती।',
  'contactQr.error.missingName': 'कृपया कॉन्टैक्ट कार्ड के लिए पूरा नाम लिखें।',

  // Barcode Generator
  'barcode.title': 'बारकोड बनाएँ',
  'barcode.description':
    'EAN-13 चेक-डिजिट जाँच के साथ सीधे अपने ब्राउज़र में Code 128 और EAN-13 बारकोड बनाएँ और PNG या SVG में डाउनलोड करें।',
  'barcode.gs1Note':
    'यहाँ प्रिंट किया गया बारकोड आपको रजिस्टर्ड रिटेल प्रोडक्ट नंबर (GS1) नहीं देता, और स्कैनिंग प्रिंट की सफ़ाई पर निर्भर करती है।',
  'barcode.formatAriaLabel': 'बारकोड फ़ॉर्मेट',
  'barcode.format.code128': 'Code 128',
  'barcode.format.ean13': 'EAN-13',
  'barcode.label.code128': 'टेक्स्ट या कोड (ASCII)',
  'barcode.label.ean13': 'EAN-13 नंबर (13 अंक)',
  'barcode.placeholder.code128': 'जैसे ITEM-12345',
  'barcode.placeholder.ean13': 'जैसे 8901234567890',
  'barcode.error.asciiOnly':
    'Code 128 केवल मानक ASCII अक्षर (अंग्रेज़ी अक्षर, अंक और सामान्य चिह्न) स्वीकार करता है।',
  'barcode.error.digitsOnly': 'EAN-13 में केवल अंक (0–9) लिखें।',
  'barcode.error.ean12Digits':
    'पूरे 13 अंक लिखें (इन 12 अंकों का चेक अंक {expected} है)।',
  'barcode.error.eanWrongLength':
    'EAN-13 के लिए ठीक 13 अंक चाहिए (अभी {count} हैं)।',
  'barcode.error.eanInvalidCheck':
    'गलत EAN-13 चेक अंक। सही अंक {expected} होना चाहिए, अभी {actual} है।',
  'barcode.status.validCheckDigit': 'सही EAN-13 चेक अंक ({expected})।',
  'barcode.useSuggested': '{value} इस्तेमाल करें',
  'barcode.renderError':
    'इस कोड के लिए बारकोड नहीं बन सका। फ़ॉर्मेट और अक्षर जाँचें।',
  'barcode.previewAria': '{value} के लिए {format} बारकोड',
  'barcode.previewFallbackAria': 'बारकोड प्रीव्यू',
  'barcode.loading': 'बारकोड रेंडरर लोड हो रहा है…',
  'barcode.emptyEan13': 'प्रीव्यू देखने के लिए सही 13-अंकी EAN-13 नंबर लिखें।',
  'barcode.emptyCode128': 'प्रीव्यू देखने के लिए ऊपर टेक्स्ट या नंबर लिखें।',
  'barcode.downloadPng': 'PNG डाउनलोड करें',
  'barcode.downloadSvg': 'SVG डाउनलोड करें',
  'barcode.barWidth': 'बार की चौड़ाई',
  'barcode.barHeight': 'बार की ऊँचाई',
  'barcode.quietMargin': 'खाली किनारा (Margin)',
  'barcode.showValue': 'बार के नीचे नंबर दिखाएँ',
  'barcode.barsColor': 'बार का रंग',
  'barcode.backgroundColor': 'बैकग्राउंड',

  // Bulk QR & Barcode generation (English fallback; HI drafts in docs/translations/wave6-qr-barcode-bulk.md)
  'qrBulk.modeAriaLabel': 'Generation mode',
  'qrBulk.modeSingle': 'Single',
  'qrBulk.modeBulk': 'Bulk (up to 200)',
  'qrBulk.qrInputLabel': 'One text or link per line (max {max})',
  'qrBulk.qrInputPlaceholder': 'https://example.com\nProduct SKU-001\nhttps://example.org/menu',
  'qrBulk.barcodeInputLabel': 'One code per line (max {max})',
  'qrBulk.barcodePlaceholderCode128': 'ITEM-001\nITEM-002\nBOX-A12',
  'qrBulk.barcodePlaceholderEan13': '8901234567890\n5901234123457',
  'qrBulk.lineCount': '{count} of {max} lines',
  'qrBulk.limitExceeded':
    'Maximum {max} non-empty lines per batch (found {count}). Split your list into smaller batches.',
  'qrBulk.lineErrorPrefix': 'Line {line}:',
  'qrBulk.fixAllHint': 'Fix the {count} invalid line(s) above before generating.',
  'qrBulk.generateQr': 'Generate {count} QR PNGs',
  'qrBulk.generateBarcode': 'Generate {count} barcode PNGs',
  'qrBulk.generatingProgress': 'Generating {done} of {total}…',
  'qrBulk.cancel': 'Cancel',
  'qrBulk.cancelledNote': 'Generation cancelled.',
  'qrBulk.readySummary': 'Generated {count} PNGs. Download as ZIP or separate files.',
  'qrBulk.partialSummary': 'Generated {done} PNGs ({failed} line(s) failed).',
  'qrBulk.downloadZip': 'Download ZIP',
  'qrBulk.upiSingleNote':
    'UPI payment QR codes are excluded from bulk mode—use the UPI QR tool one at a time.',
  'qrBulk.barcodeErrorsHeading': 'Validation errors ({count})',
};
