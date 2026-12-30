import type { enDevDiffAndBase64 } from '../en/devDiffAndBase64';

export const mrDevDiffAndBase64: Record<keyof typeof enDevDiffAndBase64, string> = {
  // Text Diff Checker
  'diffChecker.title': 'Text तुलना टूल (Diff Checker)',
  'diffChecker.description':
    'जोडलेल्या व काढलेल्या ओळी आणि शब्द-स्तरीय बदल पाहण्यासाठी दोन text ची शेजारी-शेजारी तुलना करा. ignore-case आणि ignore-whitespace पर्याय उपलब्ध.',
  'diffChecker.originalLabel': 'मूळ text',
  'diffChecker.originalPlaceholder': 'मूळ आवृत्ती इथे पेस्ट करा…',
  'diffChecker.modifiedLabel': 'बदललेले text',
  'diffChecker.modifiedPlaceholder': 'बदललेली आवृत्ती इथे पेस्ट करा…',
  'diffChecker.ignoreCase': 'Case दुर्लक्षित करा',
  'diffChecker.ignoreWhitespace': 'Whitespace दुर्लक्षित करा',
  'diffChecker.swap': 'अदलाबदल करा',
  'diffChecker.largeFallbackNotice':
    'इनपुट खूप मोठे असल्याने browser सुरळीत ठेवण्यासाठी वेगवान ओळ-दर-ओळ तुलना वापरली आहे.',
  'diffChecker.differencesHeading': 'फरक',
  'diffChecker.noDifferences': 'कोणताही फरक आढळला नाही',
  'diffChecker.addedCount': '+{count} जोडले',
  'diffChecker.removedCount': '−{count} काढले',
  'diffChecker.unchangedCount': '{count} सारखे',

  // Base64 Encoder & Decoder
  'base64.title': 'Base64 एनकोडर आणि डिकोडर',
  'base64.description':
    'UTF-8 text (मराठी व हिंदीसह) एनकोड किंवा डिकोड करा आणि file किंवा फोटो Base64 मध्ये बदला, URL-safe सपोर्टसह.',
  'base64.notEncryptionBold': 'Base64 हे एन्क्रिप्शन नाही.',
  'base64.notEncryptionBody':
    'कोणीही ते लगेच डिकोड करू शकते — पासवर्ड किंवा गुप्त माहिती लपवण्यासाठी याचा वापर करू नका.',
  'base64.modeAriaLabel': 'Base64 मोड',
  'base64.mode.text': 'Text (UTF-8)',
  'base64.mode.file': 'File / फोटो',

  'base64.text.directionAriaLabel': 'Text रूपांतरण दिशा',
  'base64.text.encode': 'एनकोड',
  'base64.text.decode': 'डिकोड',
  'base64.text.urlSafe': 'URL-safe (- _ विना =)',
  'base64.text.inputLabelEncode': 'साधे text (UTF-8)',
  'base64.text.inputLabelDecode': 'Base64 स्ट्रिंग',
  'base64.text.countBytes': '{count} bytes',
  'base64.text.countChars': '{count} अक्षरं',
  'base64.text.placeholderEncode': 'English, मराठी, हिंदी किंवा कोणतेही UTF-8 text टाइप किंवा पेस्ट करा…',
  'base64.text.placeholderDecode': 'डिकोड करण्यासाठी मानक किंवा URL-safe Base64 पेस्ट करा…',
  'base64.text.swap': 'अदलाबदल करा',
  'base64.text.copyOutput': 'आउटपुट कॉपी करा',
  'base64.text.copied': 'कॉपी झाले',
  'base64.text.outputLabelEncode': 'Base64 आउटपुट',
  'base64.text.outputLabelDecode': 'डिकोड झालेले text (UTF-8)',
  'base64.text.outputPlaceholder': 'आउटपुट इथे दिसेल…',
  'base64.text.errorDecodeFallback': 'Base64 ला वैध UTF-8 text मध्ये डिकोड करता आले नाही.',
  'base64.text.errorEncodeFallback': 'text ला Base64 मध्ये एनकोड करता आले नाही.',

  'base64.file.directionAriaLabel': 'File रूपांतरण दिशा',
  'base64.file.toBase64': 'File ते Base64',
  'base64.file.toFile': 'Base64 ते File',
  'base64.file.sizeWarning':
    'Base64 आउटपुट मूळ file पेक्षा सुमारे 33% मोठे असते. मोठ्या file फोनवर संथ चालू शकतात.',
  'base64.file.dropzoneLabel': 'कोणतीही file किंवा फोटो निवडा',
  'base64.file.dropzoneHint': 'थेट तुमच्या browser मेमरीमध्ये Base64 मध्ये बदलले जाईल',
  'base64.file.includeDataUri': 'data: URI प्रिफिक्स समाविष्ट करा',
  'base64.file.urlSafe': 'URL-safe (- _ विना =)',
  'base64.file.previewAlt': 'निवडलेल्या फोटोचा प्रिव्ह्यू',
  'base64.file.outputLabel': 'Base64 आउटपुट',
  'base64.file.encoding': 'एनकोड होत आहे…',
  'base64.file.copy': 'कॉपी करा',
  'base64.file.copied': 'कॉपी झाले',
  'base64.file.downloadTxt': '.txt डाउनलोड करा',
  'base64.file.errorTooLarge':
    'ही file एनकोड करता आली नाही. ती तुमच्या डिवाइस मेमरीसाठी खूप मोठी असू शकते.',
  'base64.file.pasteLabel': 'Base64 किंवा data: URI पेस्ट करा',
  'base64.file.pastePlaceholder':
    'साधे/URL-safe Base64 किंवा data:image/png;base64,… URI पेस्ट करा',
  'base64.file.filenameLabel': 'File नाव (ऐच्छिक)',
  'base64.file.mimeLabel': 'MIME प्रकार (ऐच्छिक)',
  'base64.file.decodedPreviewAlt': 'डिकोड झालेल्या फोटोचा प्रिव्ह्यू',
  'base64.file.downloadFile': 'File डाउनलोड करा',
  'base64.file.errorInvalid': 'अवैध Base64 डेटा.',

  'base64.error.invalidChars': 'इनपुटमध्ये वैध Base64 नसलेली अक्षरं आहेत.',
  'base64.error.invalidLength': 'Base64 ची लांबी अवैध आहे.',
  'base64.batch.dropzoneLabel': 'एक किंवा अधिक फाइल्स किंवा फोटो निवडा',
  'base64.batch.dropzoneHint':
    'ब्राउझर मेमरीमध्ये एकावेळी एक एन्कोड होते; ZIP किंवा वेगवेगळ्या `.b64.txt` फाइल्समध्ये डाउनलोड करा',
  'base64.batch.encodingProgress': 'फाइल {done} / {total} एन्कोड करत आहे…',
  'base64.batch.cancel': 'रद्द करा',
  'base64.batch.cancelledNote': 'एन्कोडिंग रद्द केले.',
  'base64.batch.statusPending': 'प्रतीक्षेत…',
  'base64.batch.statusEncoding': 'एन्कोड होत आहे…',
  'base64.batch.statusDone': 'तयार · {count} अक्षरे',
  'base64.batch.summary': '{done} / {total} एन्कोड झाल्या',
  'base64.batch.copyAria': '{name} चे Base64 कॉपी करा',
  'base64.batch.removeAria': '{name} काढा',
};
