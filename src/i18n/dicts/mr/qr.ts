import type { TranslationKey } from '../../en';

export const mrQr: Partial<Record<TranslationKey, string>> = {
  // Shared QR canvas panel
  'qrPanel.unknownError': 'काहीतरी चूक झाली',
  'qrPanel.tooLongError':
    'निवडलेल्या एरर करेक्शन पातळीवर हा डेटा QR कोडसाठी खूप मोठा आहे. माहिती कमी करा किंवा L (7%) निवडा.',
  'qrPanel.errorPrefix': 'QR कोड तयार करता आला नाही',
  'qrPanel.detailLabel': 'तपशील',
  'qrPanel.pngSizeLabel': 'PNG आकार',
  'qrPanel.sizeAriaLabel': 'QR कोडचा आकार',
  'qrPanel.ecLabel': 'एरर करेक्शन',
  'qrPanel.ecAriaLabel': 'एरर करेक्शन पातळी',
  'qrPanel.ecTitlePrefix': 'एरर करेक्शन',
  'qrPanel.quietMarginLabel': 'मोकळी कडा (Margin)',
  'qrPanel.foregroundLabel': 'QR चा रंग',
  'qrPanel.foregroundAriaLabel': 'QR च्या ठिपक्यांचा रंग',
  'qrPanel.backgroundLabel': 'बॅकग्राउंडचा रंग',
  'qrPanel.backgroundAriaLabel': 'QR च्या मागचा रंग',
  'qrPanel.outputFilenameLabel': 'नवीन फाइलचे नाव',
  'qrPanel.encodedPreviewSummary': 'QR मधील डेटा पहा',
  'qrPanel.canvasAriaLabel': 'तयार QR कोडचा प्रिव्ह्यू',
  'qrPanel.downloadPng': 'PNG डाउनलोड करा',

  // QR Code Generator
  'qrGenerator.title': 'QR कोड तयार करा',
  'qrGenerator.description':
    'कोणत्याही मजकुरापासून किंवा लिंकपासून थेट तुमच्या ब्राउझरमध्ये PNG QR कोड बनवा — अपलोड आणि ट्रॅकिंगशिवाय.',
  'qrGenerator.emptyMessage': 'QR कोड पाहण्यासाठी मजकूर किंवा लिंक लिहा.',
  'qrGenerator.inputLabel': 'मजकूर किंवा लिंक (URL)',
  'qrGenerator.inputPlaceholder': 'https://example.com किंवा कोणताही मजकूर…',
  'qrGenerator.hintBeforeCode': 'हे तुमच्या ब्राउझरमध्ये',
  'qrGenerator.hintAfterCode': 'लायब्ररी वापरून तयार होते. इतर पर्याय:',
  'qrGenerator.presetUpi': 'UPI QR',
  'qrGenerator.presetWifi': 'Wi-Fi QR',
  'qrGenerator.presetContact': 'कॉन्टॅक्ट QR',
  'qrGenerator.presetOr': 'किंवा',
  'qrGenerator.presetReader': 'QR कोड रीडर',

  // UPI QR Code Generator
  'upiQr.title': 'UPI QR कोड तयार करा',
  'upiQr.description':
    'तुमच्या UPI ID, नाव आणि रकमेसह (हवे असल्यास) थेट तुमच्या ब्राउझरमध्ये स्कॅन करता येणारा UPI QR कोड बनवा — अपलोडशिवाय.',
  'upiQr.warningTitle':
    'प्रिंट किंवा शेअर करण्यापूर्वी UPI ID नीट तपासा. आम्ही कोणतेही पेमेंट करत नाही.',
  'upiQr.warningBody': 'प्रिंट करण्यापूर्वी ₹1 पाठवून तपासून पहा.',
  'upiQr.emptyMessage': 'UPI QR कोड पाहण्यासाठी UPI ID आणि पैसे घेणाऱ्याचे नाव टाका.',
  'upiQr.previewNote':
    'प्रिंट किंवा शेअर करण्यापूर्वी तुमच्या UPI अॅपने एकदा स्कॅन करून नाव तपासून घ्या.',
  'upiQr.upiIdLabel': 'UPI ID',
  'upiQr.upiIdPlaceholder': 'yourname@okaxis',
  'upiQr.nameLabel': 'पैसे घेणाऱ्याचे नाव',
  'upiQr.namePlaceholder': 'तुमचे नाव किंवा दुकानाचे नाव',
  'upiQr.amountLabel': 'रक्कम रुपयांत (हवे असल्यास)',
  'upiQr.amountPlaceholder': 'उदा. 250 किंवा 99.50',
  'upiQr.noteLabel': 'टीप (हवे असल्यास)',
  'upiQr.notePlaceholder': 'बिल किंवा ऑर्डर टीप',
  'upiQr.error.missingUpiId': 'कृपया UPI ID टाका (उदा. name@bank).',
  'upiQr.error.invalidUpiId': 'कृपया योग्य UPI ID टाका, उदा. name@okaxis किंवा shop@ybl.',
  'upiQr.error.missingName': 'कृपया पैसे घेणाऱ्याचे नाव टाका.',
  'upiQr.error.invalidAmount':
    'कृपया योग्य रक्कम टाका (शून्यापेक्षा जास्त, जास्तीत जास्त 2 दशांश अंक), किंवा रिकामे ठेवा.',

  // QR Code Reader
  'qrReader.title': 'QR कोड रीडर',
  'qrReader.description':
    'अपलोड केलेल्या फोटोमधून किंवा कॅमेऱ्यातून थेट तुमच्या ब्राउझरमधील BarcodeDetector ने QR कोड स्कॅन करा — अपलोडशिवाय.',
  'qrReader.unsupportedBeforeCode': 'हा ब्राउझर लोकल QR स्कॅनिंगसाठी बिल्ट-इन',
  'qrReader.unsupportedAfterCode':
    'API ला सपोर्ट करत नाही. Chrome, Edge किंवा सपोर्टेड मोबाइल ब्राउझर वापरून पहा. नवीन QR कोड बनवण्यासाठी उघडा',
  'qrReader.infoNote':
    'तुमच्या ब्राउझरमधील BarcodeDetector वापरून लोकली QR कोड स्कॅन होतो. कॅमेरा फ्रेम्स आणि फोटो कधीही डिवाइसबाहेर जात नाहीत. नवीन कोड बनवायचा आहे? उघडा',
  'qrReader.generatorLink': 'QR कोड तयार करा',
  'qrReader.dropzone.choose': 'QR कोड असलेला फोटो निवडा',
  'qrReader.dropzone.replace': 'दुसरा फोटो स्कॅन करा',
  'qrReader.dropzone.hint': 'JPG, PNG किंवा WebP स्क्रीनशॉट निवडा किंवा ड्रॅग करून सोडा',
  'qrReader.camera.scan': 'कॅमेऱ्याने स्कॅन करा',
  'qrReader.camera.stop': 'कॅमेरा बंद करा',
  'qrReader.camera.starting': 'कॅमेरा सुरू होत आहे…',
  'qrReader.camera.point': 'कॅमेरा QR कोडसमोर धरा…',
  'qrReader.camera.detected': 'QR कोड ओळखला.',
  'qrReader.image.scanning': 'फोटो स्कॅन होत आहे…',
  'qrReader.error.unsupported':
    'तुमचा ब्राउझर बिल्ट-इन QR कोड ओळखणे (BarcodeDetector) सपोर्ट करत नाही.',
  'qrReader.error.noQrFound':
    'या फोटोमध्ये कोणताही QR कोड सापडला नाही. अधिक स्पष्ट आणि चांगल्या प्रकाशातील फोटो वापरून पहा.',
  'qrReader.error.imageScanFailed':
    'हा फोटो स्कॅन करता आला नाही. कृपया JPG, PNG किंवा WebP फोटो वापरून पहा.',
  'qrReader.error.cameraUnavailable':
    'या ब्राउझरमध्ये किंवा परिस्थितीत कॅमेरा वापरता येत नाही.',
  'qrReader.error.cameraDenied':
    'कॅमेरा सुरू करता आला नाही. कॅमेरा परवानगी द्या किंवा त्याऐवजी फोटो अपलोड करा.',
  'qrReader.resultsHeading': 'QR कोडमधील माहिती',
  'qrReader.copy': 'कॉपी करा',
  'qrReader.copied': 'कॉपी झाले',
  'qrReader.openLink': 'लिंक उघडा',
  'qrReader.dropzone.chooseMultiple': 'एक किंवा अधिक QR कोड असलेले फोटो निवडा',
  'qrReader.dropzone.hintMultiple':
    'JPG, PNG किंवा WebP स्क्रीनशॉट निवडा किंवा ड्रॅग करा — एक-एक करून लोकली स्कॅन होईल',
  'qrReader.untrustedNote':
    'QR कोडमधून मिळालेला मजकूर अविश्वसनीय फोटोमधून येतो. कोणतीही लिंक आपोआप उघडली जात नाही — उघडण्यापूर्वी प्रत्येक URL नीट तपासा.',
  'qrReader.batch.scanningProgress': '{total} पैकी {done} फोटो स्कॅन होत आहे…',
  'qrReader.batch.summary': '{total} पैकी {found} फोटोमध्ये QR कोड सापडला',
  'qrReader.batch.cancel': 'रद्द करा',
  'qrReader.batch.cancelledNote': 'स्कॅनिंग रद्द केले.',
  'qrReader.batch.statusPending': 'प्रतीक्षा करत आहे…',
  'qrReader.batch.statusScanning': 'स्कॅन होत आहे…',
  'qrReader.batch.noCodeFound': 'कोणताही कोड सापडला नाही',
  'qrReader.batch.copyAll': 'सर्व कॉपी करा',
  'qrReader.batch.copiedAll': 'सर्व कॉपी झाले',
  'qrReader.batch.downloadTxt': '.txt डाउनलोड करा',
  'qrReader.batch.downloadCsv': '.csv डाउनलोड करा',
  'qrReader.batch.removeAria': '{name} काढा',
  'qrReader.batch.copyAria': '{name} मधील डिकोड केलेला मजकूर कॉपी करा',

  // Wi-Fi QR Code Generator
  'wifiQr.title': 'Wi-Fi QR कोड तयार करा',
  'wifiQr.description':
    'स्कॅन करता येणारा Wi-Fi QR कोड बनवा जेणेकरून पाहुणे पासवर्ड टाइप न करता तुमच्या नेटवर्कशी जोडू शकतील. सर्व काम तुमच्या ब्राउझरमध्ये होते.',
  'wifiQr.emptyMessage': 'QR कोड पाहण्यासाठी तुमच्या Wi-Fi नेटवर्कचे नाव आणि पासवर्ड टाका.',
  'wifiQr.previewNote':
    'हा QR कोड स्कॅन करणारा कोणीही Wi-Fi पासवर्ड वाचू शकतो. फक्त विश्वासू पाहुण्यांनाच शेअर करा.',
  'wifiQr.ssidLabel': 'नेटवर्कचे नाव (SSID)',
  'wifiQr.ssidPlaceholder': 'Home-WiFi',
  'wifiQr.securityLabel': 'सिक्योरिटी प्रकार',
  'wifiQr.securityAriaLabel': 'Wi-Fi सिक्योरिटी प्रकार',
  'wifiQr.security.wpa': 'WPA/WPA2/WPA3',
  'wifiQr.security.wep': 'WEP',
  'wifiQr.security.none': 'पासवर्ड नाही (None)',
  'wifiQr.passwordLabel': 'पासवर्ड',
  'wifiQr.passwordPlaceholder': 'Wi-Fi पासवर्ड टाका',
  'wifiQr.showPassword': 'पासवर्ड दाखवा',
  'wifiQr.hidePassword': 'पासवर्ड लपवा',
  'wifiQr.hiddenNetwork': 'लपवलेले नेटवर्क (SSID दिसत नाही)',
  'wifiQr.privacyNote':
    'तुमचा Wi-Fi पासवर्ड ब्राउझरच्या मेमरीमध्येच राहतो आणि कोणत्याही सर्व्हरवर अपलोड होत नाही.',
  'wifiQr.error.missingPassword':
    'Wi-Fi पासवर्ड टाका किंवा ओपन नेटवर्कसाठी None निवडा.',

  // Contact QR Code Generator
  'contactQr.title': 'कॉन्टॅक्ट QR कोड तयार करा (vCard)',
  'contactQr.description':
    'नाव, फोन, ईमेल आणि पत्त्यासह स्कॅन करता येणारा vCard कॉन्टॅक्ट QR कोड थेट तुमच्या ब्राउझरमध्ये बनवा — अपलोडशिवाय.',
  'contactQr.emptyMessage':
    'vCard QR कोड पाहण्यासाठी पूर्ण नाव आणि संपर्क तपशील टाका.',
  'contactQr.previewNote':
    'Android आणि iPhone कॅमेरा अॅप्स सपोर्ट करत असलेला प्रमाणित vCard 3.0 फॉरमॅट वापरतो.',
  'contactQr.nameLabel': 'पूर्ण नाव',
  'contactQr.namePlaceholder': 'आरव शर्मा',
  'contactQr.phoneLabel': 'फोन (हवे असल्यास)',
  'contactQr.phonePlaceholder': '+91 98765 43210',
  'contactQr.emailLabel': 'ईमेल (हवे असल्यास)',
  'contactQr.emailPlaceholder': 'name@example.com',
  'contactQr.addressLabel': 'पत्ता (हवे असल्यास)',
  'contactQr.addressPlaceholder': 'रस्ता, शहर, राज्य, पिन कोड',
  'contactQr.privacyNote':
    'तुमचा संपर्क तपशील फक्त तुमच्या ब्राउझरमध्ये एन्कोड होतो आणि कुठेही पाठवला जात नाही.',
  'contactQr.error.missingName': 'कृपया कॉन्टॅक्ट कार्डसाठी पूर्ण नाव टाका.',

  // Barcode Generator
  'barcode.title': 'बारकोड तयार करा',
  'barcode.description':
    'EAN-13 चेक-अंक तपासणीसह थेट तुमच्या ब्राउझरमध्ये Code 128 आणि EAN-13 बारकोड बनवा आणि PNG किंवा SVG मध्ये डाउनलोड करा.',
  'barcode.gs1Note':
    'इथे प्रिंट केलेला बारकोड तुम्हाला नोंदणीकृत रिटेल प्रॉडक्ट नंबर (GS1) देत नाही, आणि स्कॅनिंग प्रिंटच्या स्पष्टतेवर अवलंबून असते.',
  'barcode.formatAriaLabel': 'बारकोड फॉरमॅट',
  'barcode.format.code128': 'Code 128',
  'barcode.format.ean13': 'EAN-13',
  'barcode.label.code128': 'मजकूर किंवा कोड (ASCII)',
  'barcode.label.ean13': 'EAN-13 नंबर (13 अंक)',
  'barcode.placeholder.code128': 'उदा. ITEM-12345',
  'barcode.placeholder.ean13': 'उदा. 8901234567890',
  'barcode.error.asciiOnly':
    'Code 128 फक्त प्रमाणित ASCII अक्षरे (अक्षरे, अंक आणि मूलभूत चिन्हे) स्वीकारतो.',
  'barcode.error.digitsOnly': 'EAN-13 मध्ये फक्त अंक (0–9) टाका.',
  'barcode.error.ean12Digits':
    'सर्व 13 अंक टाका (या 12 अंकांचा चेक अंक {expected} आहे).',
  'barcode.error.eanWrongLength':
    'EAN-13 साठी अचूक 13 अंक आवश्यक आहेत (सध्या {count} आहेत).',
  'barcode.error.eanInvalidCheck':
    'चुकीचा EAN-13 चेक अंक. अपेक्षित {expected}, मिळाला {actual}.',
  'barcode.status.validCheckDigit': 'योग्य EAN-13 चेक अंक ({expected}).',
  'barcode.useSuggested': '{value} वापरा',
  'barcode.renderError':
    'या किमतीसाठी बारकोड तयार करता आला नाही. फॉरमॅट आणि अक्षरे तपासा.',
  'barcode.previewAria': '{value} साठी {format} बारकोड',
  'barcode.previewFallbackAria': 'बारकोड प्रिव्ह्यू',
  'barcode.loading': 'बारकोड रेंडरर लोड होत आहे…',
  'barcode.emptyEan13': 'प्रिव्ह्यू पाहण्यासाठी योग्य 13-अंकी EAN-13 नंबर टाका.',
  'barcode.emptyCode128': 'प्रिव्ह्यू पाहण्यासाठी वर मजकूर किंवा अंक टाका.',
  'barcode.downloadPng': 'PNG डाउनलोड करा',
  'barcode.downloadSvg': 'SVG डाउनलोड करा',
  'barcode.barWidth': 'बारची रुंदी',
  'barcode.barHeight': 'बारची उंची',
  'barcode.quietMargin': 'मोकळी कडा (Margin)',
  'barcode.showValue': 'बारखाली नंबर दाखवा',
  'barcode.barsColor': 'बारचा रंग',
  'barcode.backgroundColor': 'बॅकग्राउंड',

  // Bulk QR & Barcode generation
  'qrBulk.modeAriaLabel': 'तयार करण्याची पद्धत',
  'qrBulk.modeSingle': 'एकच',
  'qrBulk.modeBulk': 'एकत्र अनेक (कमाल 200)',
  'qrBulk.qrInputLabel': 'प्रत्येक ओळीत एक मजकूर किंवा लिंक लिहा (कमाल {max})',
  'qrBulk.qrInputPlaceholder': 'https://example.com\nProduct SKU-001\nhttps://example.org/menu',
  'qrBulk.barcodeInputLabel': 'प्रत्येक ओळीत एक कोड लिहा (कमाल {max})',
  'qrBulk.barcodePlaceholderCode128': 'ITEM-001\nITEM-002\nBOX-A12',
  'qrBulk.barcodePlaceholderEan13': '8901234567890\n5901234123457',
  'qrBulk.lineCount': '{max} पैकी {count} ओळी',
  'qrBulk.limitExceeded':
    'एका वेळी कमाल {max} ओळी तयार होऊ शकतात (सध्या {count} आहेत). यादीचे छोटे भाग करा.',
  'qrBulk.lineErrorPrefix': 'ओळ {line}:',
  'qrBulk.fixAllHint': 'तयार करण्यापूर्वी वरील {count} चुकीच्या ओळी दुरुस्त करा.',
  'qrBulk.generateQr': '{count} QR PNG तयार करा',
  'qrBulk.generateBarcode': '{count} बारकोड PNG तयार करा',
  'qrBulk.generatingProgress': '{total} पैकी {done} तयार होत आहेत…',
  'qrBulk.cancel': 'रद्द करा',
  'qrBulk.cancelledNote': 'तयार करणे रद्द केले.',
  'qrBulk.readySummary': '{count} PNG तयार आहेत. ZIP किंवा वेगवेगळ्या फाइल्स डाउनलोड करा.',
  'qrBulk.partialSummary': '{done} PNG तयार झाले ({failed} ओळी अयशस्वी झाल्या).',
  'qrBulk.downloadZip': 'ZIP डाउनलोड करा',
  'qrBulk.upiSingleNote':
    'UPI पेमेंट QR कोड बल्क मोडमध्ये समाविष्ट नाहीत—UPI QR टूलमध्ये एक-एक करून तयार करा.',
  'qrBulk.barcodeErrorsHeading': 'तपासणीत आढळलेल्या त्रुटी ({count})',
};
