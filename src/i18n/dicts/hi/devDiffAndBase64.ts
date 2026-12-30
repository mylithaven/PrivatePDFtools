import type { enDevDiffAndBase64 } from '../en/devDiffAndBase64';

export const hiDevDiffAndBase64: Record<keyof typeof enDevDiffAndBase64, string> = {
  // Text Diff Checker
  'diffChecker.title': 'Text तुलना टूल (Diff Checker)',
  'diffChecker.description':
    'जोड़ी व हटाई गई लाइनें और शब्द स्तर के बदलाव देखने के लिए दो text की साथ-साथ तुलना करें। ignore-case और ignore-whitespace विकल्प शामिल हैं।',
  'diffChecker.originalLabel': 'मूल text',
  'diffChecker.originalPlaceholder': 'मूल वर्ज़न यहाँ पेस्ट करें…',
  'diffChecker.modifiedLabel': 'बदला हुआ text',
  'diffChecker.modifiedPlaceholder': 'बदला हुआ वर्ज़न यहाँ पेस्ट करें…',
  'diffChecker.ignoreCase': 'Case अनदेखा करें',
  'diffChecker.ignoreWhitespace': 'Whitespace अनदेखा करें',
  'diffChecker.swap': 'अदल-बदल करें',
  'diffChecker.largeFallbackNotice':
    'इनपुट बहुत बड़ा है, इसलिए browser को तेज़ रखने के लिए सीधी लाइन-दर-लाइन तुलना की गई।',
  'diffChecker.differencesHeading': 'अंतर',
  'diffChecker.noDifferences': 'कोई अंतर नहीं मिला',
  'diffChecker.addedCount': '+{count} जोड़े गए',
  'diffChecker.removedCount': '−{count} हटाए गए',
  'diffChecker.unchangedCount': '{count} समान',

  // Base64 Encoder & Decoder
  'base64.title': 'Base64 एनकोडर और डिकोडर',
  'base64.description':
    'UTF-8 text (हिन्दी और मराठी सहित) को एनकोड या डिकोड करें तथा फ़ाइल या फ़ोटो को Base64 में बदलें, URL-safe सपोर्ट के साथ।',
  'base64.notEncryptionBold': 'Base64 एन्क्रिप्शन नहीं है।',
  'base64.notEncryptionBody':
    'कोई भी इसे तुरंत डिकोड कर सकता है — पासवर्ड या निजी जानकारी छिपाने के लिए इसका उपयोग न करें।',
  'base64.modeAriaLabel': 'Base64 मोड',
  'base64.mode.text': 'Text (UTF-8)',
  'base64.mode.file': 'फ़ाइल / फ़ोटो',

  'base64.text.directionAriaLabel': 'Text रूपांतरण दिशा',
  'base64.text.encode': 'एनकोड',
  'base64.text.decode': 'डिकोड',
  'base64.text.urlSafe': 'URL-safe (- _ बिना =)',
  'base64.text.inputLabelEncode': 'सादा text (UTF-8)',
  'base64.text.inputLabelDecode': 'Base64 स्ट्रिंग',
  'base64.text.countBytes': '{count} bytes',
  'base64.text.countChars': '{count} अक्षर',
  'base64.text.placeholderEncode': 'English, हिन्दी, मराठी या कोई भी UTF-8 text टाइप या पेस्ट करें…',
  'base64.text.placeholderDecode': 'डिकोड करने के लिए मानक या URL-safe Base64 पेस्ट करें…',
  'base64.text.swap': 'अदल-बदल करें',
  'base64.text.copyOutput': 'आउटपुट कॉपी करें',
  'base64.text.copied': 'कॉपी हो गया',
  'base64.text.outputLabelEncode': 'Base64 आउटपुट',
  'base64.text.outputLabelDecode': 'डिकोड किया गया text (UTF-8)',
  'base64.text.outputPlaceholder': 'आउटपुट यहाँ दिखेगा…',
  'base64.text.errorDecodeFallback': 'Base64 को सही UTF-8 text में डिकोड नहीं किया जा सका।',
  'base64.text.errorEncodeFallback': 'text को Base64 में एनकोड नहीं किया जा सका।',

  'base64.file.directionAriaLabel': 'File रूपांतरण दिशा',
  'base64.file.toBase64': 'File से Base64',
  'base64.file.toFile': 'Base64 से File',
  'base64.file.sizeWarning':
    'Base64 आउटपुट मूल file से लगभग 33% बड़ा होता है। बड़ी file फ़ोन पर धीमी चल सकती हैं।',
  'base64.file.dropzoneLabel': 'कोई भी file या फ़ोटो चुनें',
  'base64.file.dropzoneHint': 'सीधे आपके browser मेमोरी में Base64 में बदला जाएगा',
  'base64.file.includeDataUri': 'data: URI प्रिफ़िक्स शामिल करें',
  'base64.file.urlSafe': 'URL-safe (- _ बिना =)',
  'base64.file.previewAlt': 'चुनी गई फ़ोटो का प्रीव्यू',
  'base64.file.outputLabel': 'Base64 आउटपुट',
  'base64.file.encoding': 'एनकोड हो रहा है…',
  'base64.file.copy': 'कॉपी करें',
  'base64.file.copied': 'कॉपी हो गया',
  'base64.file.downloadTxt': '.txt डाउनलोड करें',
  'base64.file.errorTooLarge':
    'इस file को एनकोड नहीं किया जा सका। यह आपके डिवाइस की मेमोरी के लिए बहुत बड़ी हो सकती है।',
  'base64.file.pasteLabel': 'Base64 या data: URI पेस्ट करें',
  'base64.file.pastePlaceholder':
    'सामान्य/URL-safe Base64 या data:image/png;base64,… URI पेस्ट करें',
  'base64.file.filenameLabel': 'फ़ाइल नाम (वैकल्पिक)',
  'base64.file.mimeLabel': 'MIME प्रकार (वैकल्पिक)',
  'base64.file.decodedPreviewAlt': 'डिकोड की गई फ़ोटो का प्रीव्यू',
  'base64.file.downloadFile': 'File डाउनलोड करें',
  'base64.file.errorInvalid': 'अमान्य Base64 डेटा।',

  'base64.error.invalidChars': 'इनपुट में ऐसे अक्षर हैं जो मान्य Base64 नहीं हैं।',
  'base64.error.invalidLength': 'Base64 की लंबाई मान्य नहीं है।',
  'base64.batch.dropzoneLabel': 'एक या अधिक फ़ाइलें या फ़ोटो चुनें',
  'base64.batch.dropzoneHint':
    'ब्राउज़र मेमोरी में एक-एक करके एनकोड होती हैं; ZIP या अलग `.b64.txt` फ़ाइलों में डाउनलोड करें',
  'base64.batch.encodingProgress': 'फ़ाइल {done} / {total} एनकोड हो रही है…',
  'base64.batch.cancel': 'रद्द करें',
  'base64.batch.cancelledNote': 'एनकोडिंग रद्द की गई।',
  'base64.batch.statusPending': 'प्रतीक्षा में…',
  'base64.batch.statusEncoding': 'एनकोड हो रहा है…',
  'base64.batch.statusDone': 'तैयार · {count} अक्षर',
  'base64.batch.summary': '{done} / {total} एनकोड हुईं',
  'base64.batch.copyAria': '{name} का Base64 कॉपी करें',
  'base64.batch.removeAria': '{name} हटाएँ',
};
