export const hiPrivate = {
  'private.backLabel': 'प्राइवेसी टूल्स',

  // Password Generator
  'passwordGen.title': 'पासवर्ड जनरेटर',
  'passwordGen.description':
    'सीधे अपने ब्राउज़र में crypto.getRandomValues की मदद से मज़बूत रैंडम पासवर्ड या आसान पासफ़्रेज़ बनाएँ।',
  'passwordGen.privacyNote':
    'सभी पासवर्ड ब्राउज़र की मेमोरी में ही बनते हैं और कभी सेव, लॉग या कहीं भेजे नहीं जाते।',
  'passwordGen.modeAriaLabel': 'पासवर्ड बनाने का मोड',
  'passwordGen.mode.password': 'रैंडम पासवर्ड',
  'passwordGen.mode.passphrase': 'पासफ़्रेज़ (शब्दों वाला)',
  'passwordGen.outputAriaLabel': 'बनाया गया पासवर्ड',
  'passwordGen.new': 'नया',
  'passwordGen.copy': 'कॉपी करें',
  'passwordGen.copied': 'कॉपी हो गया',
  'passwordGen.strength.veryStrong': 'बहुत मज़बूत',
  'passwordGen.strength.strong': 'मज़बूत',
  'passwordGen.strength.good': 'ठीक-ठाक',
  'passwordGen.strength.weak': 'कमज़ोर — लंबाई बढ़ाएँ',
  'passwordGen.entropyBits': 'लगभग {bits} बिट्स एंट्रॉपी (crypto.getRandomValues)',
  'passwordGen.lengthLabel': 'लंबाई',
  'passwordGen.lengthValue': '{count} अक्षर',
  'passwordGen.opt.uppercase': 'बड़े अक्षर (A–Z)',
  'passwordGen.opt.lowercase': 'छोटे अक्षर (a–z)',
  'passwordGen.opt.numbers': 'अंक (0–9)',
  'passwordGen.opt.symbols': 'चिह्न (!@#$…)',
  'passwordGen.opt.avoidAmbiguous': 'एक जैसे अक्षर हटाएँ (0 O 1 l I)',
  'passwordGen.wordCountLabel': 'शब्दों की संख्या',
  'passwordGen.wordCountValue': '{count} शब्द',
  'passwordGen.separatorLabel': 'शब्दों के बीच का चिह्न',
  'passwordGen.sep.hyphen': 'हाइफ़न (-)',
  'passwordGen.sep.space': 'स्पेस',
  'passwordGen.sep.dot': 'डॉट (.)',
  'passwordGen.sep.underscore': 'अंडरस्कोर (_)',
  'passwordGen.sep.none': 'कुछ नहीं',
  'passwordGen.capitalizeWords': 'हर शब्द का पहला अक्षर बड़ा रखें',
  'passwordGen.appendNumber': 'अंत में 2 अंकों की संख्या जोड़ें',
  'passwordGen.error.selectCharType': 'कम से कम एक अक्षर प्रकार चुनें।',
  'passwordGen.error.cryptoUnavailable':
    'इस ब्राउज़र में सुरक्षित रैंडम जनरेटर (crypto.getRandomValues) उपलब्ध नहीं है।',
  'passwordGen.error.invalidRange': 'रैंडम सीमा सही नहीं है।',
  'passwordGen.error.fallback': 'पासवर्ड नहीं बनाया जा सका।',

  // SHA-256 Hash Generator & Verifier
  'sha256.title': 'SHA-256 हैश जनरेटर और जाँच टूल',
  'sha256.description':
    'फ़ाइल चुनें या टेक्स्ट पेस्ट करें और Web Crypto (crypto.subtle.digest) से उसका SHA-256 चेकसम निकालें, दो फ़ाइलों की तुलना करें या सही हैश से जाँचें।',
  'sha256.modeAriaLabel': 'हैश इनपुट प्रकार',
  'sha256.mode.file': 'फ़ाइल',
  'sha256.mode.text': 'टेक्स्ट',
  'sha256.mode.compare': 'दो फ़ाइल तुलना',
  'sha256.largeMemoryNote':
    'बहुत बड़ी फ़ाइलें एक साथ डिवाइस मेमोरी में लोड होती हैं और फ़ोन पर धीमी पड़ सकती हैं या फेल हो सकती हैं।',
  'sha256.dropzone.choose': 'हैश निकालने के लिए फ़ाइल चुनें',
  'sha256.dropzone.hint': 'कोई भी फ़ाइल प्रकार · crypto.subtle.digest से लोकल हैशिंग',
  'sha256.largeFileHeading': 'बड़ी फ़ाइल ({size})',
  'sha256.largeFileWarning':
    'यह फ़ाइल 250 MB से बड़ी है। हैश निकालने के लिए पूरी फ़ाइल ब्राउज़र मेमोरी में लोड होगी — फ़ोन पर दिक्कत हो सकती है, कंप्यूटर पर कोशिश करें।',
  'sha256.continueAnyway': 'फिर भी जारी रखें',
  'sha256.removeFile': 'फ़ाइल हटाएँ',
  'sha256.textLabel': 'टेक्स्ट टाइप या पेस्ट करें (UTF-8)',
  'sha256.textBytes': '{count} बाइट्स',
  'sha256.textPlaceholder': 'SHA-256 हैश निकालने के लिए टेक्स्ट यहाँ पेस्ट करें…',
  'sha256.outputLabel': 'SHA-256 हैश',
  'sha256.uppercase': 'बड़े अक्षर (Uppercase)',
  'sha256.outputAriaLabel': 'निकाला गया SHA-256 हैश',
  'sha256.computing': 'SHA-256 निकाला जा रहा है…',
  'sha256.emptyLargeFile': 'हैश शुरू करने के लिए ऊपर दी गई बड़ी फ़ाइल चेतावनी की पुष्टि करें।',
  'sha256.emptyFile': 'SHA-256 हैश निकालने के लिए ऊपर से फ़ाइल चुनें।',
  'sha256.emptyText': 'SHA-256 हैश निकालने के लिए ऊपर टेक्स्ट लिखें या पेस्ट करें।',
  'sha256.copy': 'कॉपी करें',
  'sha256.copied': 'कॉपी हो गया',
  'sha256.verifyLabel': 'अपेक्षित हैश से मिलान जाँचें (वैकल्पिक)',
  'sha256.verifyPlaceholder': '64 अक्षरों वाला अपेक्षित SHA-256 हैश पेस्ट करें…',
  'sha256.match': 'मिलान सही है (Match)',
  'sha256.noMatch': 'मिलान नहीं हुआ (Does not match)',
  'sha256.invalidHex': '64 अक्षरों का हेक्साडेसिमल SHA-256 हैश होना चाहिए।',
  'sha256.trustNote':
    'हैश का मिलान केवल तभी मायने रखता है जब अपेक्षित हैश किसी विश्वसनीय स्रोत से मिला हो।',
  'sha256.error.webCryptoUnavailable':
    'इस ब्राउज़र में Web Crypto (crypto.subtle.digest) उपलब्ध नहीं है।',
  'sha256.error.fileMemory':
    'इस फ़ाइल का हैश निकालते समय डिवाइस की मेमोरी भर गई। छोटी फ़ाइल चुनें या कंप्यूटर पर चलाएँ।',
  'sha256.error.textMemory':
    'इस टेक्स्ट का हैश निकालते समय डिवाइस की मेमोरी भर गई। छोटा टेक्स्ट लें या कंप्यूटर पर चलाएँ।',
  'sha256.error.fileFailed':
    'इस फ़ाइल का हैश नहीं निकल सका। शायद यह डिवाइस मेमोरी के लिए बहुत बड़ी है — कंप्यूटर पर चलाएँ।',
  'sha256.error.textFailed': 'इस टेक्स्ट का SHA-256 हैश नहीं निकाला जा सका।',
  'sha256.compare.note':
    'दोनों फ़ाइलें Web Crypto से पूरी तरह आपके ब्राउज़र की मेमोरी में हैश होती हैं। बहुत बड़ी फ़ाइलें फ़ोन पर धीमी पड़ सकती हैं।',
  'sha256.compare.fileA': 'फ़ाइल A',
  'sha256.compare.fileB': 'फ़ाइल B',
  'sha256.compare.chooseSlot': '{label} चुनें',
  'sha256.compare.replaceSlot': '{label} बदलें',
  'sha256.compare.dropHint': 'कोई भी फ़ाइल · लोकल हैशिंग',
  'sha256.compare.largeWarning': 'बड़ी फ़ाइल ({size})। 250 MB से ऊपर फ़ोन पर फेल हो सकती है।',
  'sha256.compare.remove': 'हटाएँ',
  'sha256.compare.sizeBytes': '{size} ({bytes} बाइट्स)',
  'sha256.compare.slotHashAria': '{label} का SHA-256 हैश',
  'sha256.compare.copySlotAria': '{label} का SHA-256 हैश कॉपी करें',
  'sha256.compare.confirmAbove': 'हैश निकालने के लिए ऊपर चेतावनी की पुष्टि करें।',
  'sha256.compare.identical': 'एक जैसी हैं (Identical)',
  'sha256.compare.different': 'अलग हैं (Different)',
  'sha256.compare.identicalDetail':
    'सटीक बाइट साइज़ ({bytes} बाइट्स) और SHA-256 हैश दोनों मेल खाते हैं।',
  'sha256.compare.sizeDifferDetail':
    'फ़ाइल साइज़ अलग हैं ({bytesA} बनाम {bytesB} बाइट्स) और SHA-256 हैश भी अलग हैं।',
  'sha256.compare.hashDifferDetail':
    'फ़ाइल साइज़ बराबर हैं ({bytes} बाइट्स), लेकिन SHA-256 हैश अलग हैं।',

  // Clean URL
  'cleanUrl.title': 'लिंक साफ़ करें (Clean URL)',
  'cleanUrl.description':
    'लिंक पेस्ट करें और utm_*, fbclid, gclid, msclkid, igshid, mc_cid व mc_eid जैसे ट्रैकिंग पैरामीटर सीधे ब्राउज़र में टेक्स्ट की तरह हटाएँ।',
  'cleanUrl.textOnlyLead': 'सब कुछ केवल टेक्स्ट के रूप में प्रोसेस होता है।',
  'cleanUrl.textOnlyTail': 'यह टूल लिंक को कभी खोलता, प्रीव्यू करता या लोड नहीं करता।',
  'cleanUrl.shortenerNote':
    'शॉर्ट किए गए लिंक (जैसे bit.ly) बिना नेटवर्क अनुरोध के अनरैप नहीं हो सकते, इसलिए वे सपोर्ट नहीं होते।',
  'cleanUrl.inputLabel': 'लिंक पेस्ट करें',
  'cleanUrl.inputPlaceholder':
    'https://example.com/article?utm_source=newsletter&utm_medium=email&fbclid=IwAR…&id=42',
  'cleanUrl.shortenerWarnAfterHost':
    'एक शॉर्ट लिंक जैसा दिखता है। शॉर्ट किए गए लिंक (जैसे bit.ly) बिना नेटवर्क अनुरोध के खुल नहीं सकते, इसलिए इस URL में दिख रहे ट्रैकिंग हिस्से ही हटाए जा सकते हैं।',
  'cleanUrl.cleanedHeading': 'साफ़ किया गया लिंक',
  'cleanUrl.noneRemoved': 'कोई ट्रैकिंग पैरामीटर नहीं हटाया गया',
  'cleanUrl.removedOne': '{count} पैरामीटर हटाया गया',
  'cleanUrl.removedMany': '{count} पैरामीटर हटाए गए',
  'cleanUrl.outputAriaLabel': 'साफ़ किया गया URL',
  'cleanUrl.copy': 'कॉपी करें',
  'cleanUrl.copied': 'कॉपी हो गया',
  'cleanUrl.copyFailed': 'अपने-आप कॉपी नहीं हो सका। कृपया लिंक चुनकर हाथ से कॉपी करें।',
  'cleanUrl.removedHeading': 'हटाए गए ({count})',
  'cleanUrl.allKept': 'मिले हुए सभी ट्रैकिंग पैरामीटर अभी रखे गए हैं।',
  'cleanUrl.noneFound': 'कोई जाना-पहचाना ट्रैकिंग पैरामीटर नहीं मिला।',
  'cleanUrl.keep': 'रखें',
  'cleanUrl.keptHeading': 'रखे गए ({count})',
  'cleanUrl.noneRemain': 'साफ़ लिंक में कोई पैरामीटर नहीं बचा है।',
  'cleanUrl.error.invalidUrl':
    'कृपया एक सही वेब लिंक पेस्ट करें (जैसे https://example.com/page?utm_source=news)।',
  'cleanUrl.error.missingDomain': 'कृपया डोमेन नाम वाला सही वेब लिंक पेस्ट करें।',
} as const;
