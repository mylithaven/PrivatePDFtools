export const mrPrivate = {
  'private.backLabel': 'प्रायव्हसी टूल्स',

  // Password Generator
  'passwordGen.title': 'पासवर्ड जनरेटर',
  'passwordGen.description':
    'थेट तुमच्या ब्राउझरमध्ये crypto.getRandomValues वापरून मजबूत रँडम पासवर्ड किंवा वाचण्यास सोपे पासफ्रेज बनवा.',
  'passwordGen.privacyNote':
    'सर्व पासवर्ड ब्राउझरच्या मेमरीमध्येच तयार होतात आणि कधीही सेव्ह, लॉग किंवा कुठेही पाठवले जात नाहीत.',
  'passwordGen.modeAriaLabel': 'पासवर्ड जनरेटर मोड',
  'passwordGen.mode.password': 'रँडम पासवर्ड',
  'passwordGen.mode.passphrase': 'पासफ्रेज (शब्दांचा)',
  'passwordGen.outputAriaLabel': 'तयार केलेला पासवर्ड',
  'passwordGen.new': 'नवीन',
  'passwordGen.copy': 'कॉपी करा',
  'passwordGen.copied': 'कॉपी झाले',
  'passwordGen.strength.veryStrong': 'अत्यंत मजबूत',
  'passwordGen.strength.strong': 'मजबूत',
  'passwordGen.strength.good': 'चांगला',
  'passwordGen.strength.weak': 'कमकुवत — लांबी वाढवा',
  'passwordGen.entropyBits': 'सुमारे {bits} बिट्स एंट्रॉपी (crypto.getRandomValues)',
  'passwordGen.lengthLabel': 'लांबी',
  'passwordGen.lengthValue': '{count} अक्षरे',
  'passwordGen.opt.uppercase': 'मोठी अक्षरे (A–Z)',
  'passwordGen.opt.lowercase': 'लहान अक्षरे (a–z)',
  'passwordGen.opt.numbers': 'अंक (0–9)',
  'passwordGen.opt.symbols': 'चिन्हे (!@#$…)',
  'passwordGen.opt.avoidAmbiguous': 'सारखे दिसणारे टाळा (0 O 1 l I)',
  'passwordGen.wordCountLabel': 'शब्दांची संख्या',
  'passwordGen.wordCountValue': '{count} शब्द',
  'passwordGen.separatorLabel': 'शब्दांमधील चिन्ह',
  'passwordGen.sep.hyphen': 'हायफन (-)',
  'passwordGen.sep.space': 'स्पेस',
  'passwordGen.sep.dot': 'डॉट (.)',
  'passwordGen.sep.underscore': 'अंडरस्कोर (_)',
  'passwordGen.sep.none': 'काही नाही',
  'passwordGen.capitalizeWords': 'प्रत्येक शब्दाचे पहिले अक्षर मोठे ठेवा',
  'passwordGen.appendNumber': 'शेवटी 2-अंकी संख्या जोडा',
  'passwordGen.error.selectCharType': 'किमान एक अक्षर प्रकार निवडा.',
  'passwordGen.error.cryptoUnavailable':
    'या ब्राउझरमध्ये सुरक्षित रँडम जनरेटर (crypto.getRandomValues) उपलब्ध नाही.',
  'passwordGen.error.invalidRange': 'रँडम मर्यादा चुकीची आहे.',
  'passwordGen.error.fallback': 'पासवर्ड तयार करता आला नाही.',

  // SHA-256 Hash Generator & Verifier
  'sha256.title': 'SHA-256 हॅश जनरेटर आणि तपासणी टूल',
  'sha256.description':
    'फाइल निवडा किंवा मजकूर पेस्ट करा आणि Web Crypto (crypto.subtle.digest) वापरून SHA-256 चेकसम काढा, दोन फाइल्सची तुलना करा किंवा अपेक्षित हॅश तपासा.',
  'sha256.modeAriaLabel': 'हॅश इनपुट प्रकार',
  'sha256.mode.file': 'फाइल',
  'sha256.mode.text': 'मजकूर',
  'sha256.mode.compare': 'दोन फाइल तुलना',
  'sha256.largeMemoryNote':
    'खूप मोठ्या फाइल्स एकाच वेळी डिवाइस मेमरीमध्ये लोड होतात आणि फोनवर हळू चालू शकतात किंवा फेल होऊ शकतात.',
  'sha256.dropzone.choose': 'हॅश काढण्यासाठी फाइल निवडा',
  'sha256.dropzone.hint': 'कोणतीही फाइल · crypto.subtle.digest ने लोकल हॅशिंग',
  'sha256.largeFileHeading': 'मोठी फाइल ({size})',
  'sha256.largeFileWarning':
    'ही फाइल 250 MB पेक्षा मोठी आहे. हॅश काढण्यासाठी संपूर्ण फाइल ब्राउझर मेमरीमध्ये लोड होईल — फोनवर अडचण येऊ शकते, संगणकावर प्रयत्न करा.',
  'sha256.continueAnyway': 'तरीही पुढे जा',
  'sha256.removeFile': 'फाइल काढा',
  'sha256.textLabel': 'मजकूर टाइप किंवा पेस्ट करा (UTF-8)',
  'sha256.textBytes': '{count} बाइट्स',
  'sha256.textPlaceholder': 'SHA-256 हॅश काढण्यासाठी मजकूर पेस्ट करा…',
  'sha256.outputLabel': 'SHA-256 हॅश',
  'sha256.uppercase': 'मोठी अक्षरे (Uppercase)',
  'sha256.outputAriaLabel': 'काढलेला SHA-256 हॅश',
  'sha256.computing': 'SHA-256 काढत आहे…',
  'sha256.emptyLargeFile': 'हॅश सुरू करण्यासाठी वरील मोठ्या फाइलच्या चेतावणीला पुष्टी द्या.',
  'sha256.emptyFile': 'SHA-256 हॅश काढण्यासाठी वरील बॉक्समधून फाइल निवडा.',
  'sha256.emptyText': 'SHA-256 हॅश काढण्यासाठी वर मजकूर टाइप किंवा पेस्ट करा.',
  'sha256.copy': 'कॉपी करा',
  'sha256.copied': 'कॉपी झाले',
  'sha256.verifyLabel': 'अपेक्षित हॅशशी जुळवून पहा (ऐच्छिक)',
  'sha256.verifyPlaceholder': '64 अक्षरांचा अपेक्षित SHA-256 हॅश पेस्ट करा…',
  'sha256.match': 'जुळतो (Match)',
  'sha256.noMatch': 'जुळत नाही (Does not match)',
  'sha256.invalidHex': '64 अक्षरांचा हेक्साडेसिमल SHA-256 हॅश अपेक्षित आहे.',
  'sha256.trustNote':
    'अपेक्षित हॅश विश्वसनीय स्रोताकडून आला असेल तरच ही जुळणी अर्थपूर्ण ठरते.',
  'sha256.error.webCryptoUnavailable':
    'या ब्राउझरमध्ये Web Crypto (crypto.subtle.digest) उपलब्ध नाही.',
  'sha256.error.fileMemory':
    'या फाइलचा हॅश काढताना डिवाइसची मेमरी संपली. संगणकावर प्रयत्न करा किंवा लहान फाइल वापरा.',
  'sha256.error.textMemory':
    'या मजकुराचा हॅश काढताना डिवाइसची मेमरी संपली. छोटा मजकूर वापरा किंवा संगणकावर प्रयत्न करा.',
  'sha256.error.fileFailed':
    'या फाइलचा हॅश काढता आला नाही. डिवाइसच्या मेमरीसाठी ती खूप मोठी असू शकते — संगणकावर प्रयत्न करा.',
  'sha256.error.textFailed': 'या मजकुराचा SHA-256 हॅश काढता आला नाही.',
  'sha256.compare.note':
    'दोन्ही फाइल्स Web Crypto वापरून पूर्णपणे तुमच्या ब्राउझर मेमरीमध्ये हॅश होतात. खूप मोठ्या फाइल्स फोनवर हळू पडू शकतात.',
  'sha256.compare.fileA': 'फाइल A',
  'sha256.compare.fileB': 'फाइल B',
  'sha256.compare.chooseSlot': '{label} निवडा',
  'sha256.compare.replaceSlot': '{label} बदला',
  'sha256.compare.dropHint': 'कोणतीही फाइल · लोकल हॅशिंग',
  'sha256.compare.largeWarning': 'मोठी फाइल ({size}). 250 MB पेक्षा जास्त फाइल फोनवर फेल होऊ शकते.',
  'sha256.compare.remove': 'काढा',
  'sha256.compare.sizeBytes': '{size} ({bytes} बाइट्स)',
  'sha256.compare.slotHashAria': '{label} चा SHA-256 हॅश',
  'sha256.compare.copySlotAria': '{label} चा SHA-256 हॅश कॉपी करा',
  'sha256.compare.confirmAbove': 'हॅश काढण्यासाठी वरील चेतावणीला पुष्टी द्या.',
  'sha256.compare.identical': 'सारख्या आहेत (Identical)',
  'sha256.compare.different': 'वेगळ्या आहेत (Different)',
  'sha256.compare.identicalDetail':
    'अचूक बाइट साइज ({bytes} बाइट्स) आणि SHA-256 हॅश दोन्ही जुळतात.',
  'sha256.compare.sizeDifferDetail':
    'फाइल साइज वेगळ्या आहेत ({bytesA} विरुद्ध {bytesB} बाइट्स) आणि SHA-256 हॅशही वेगळे आहेत.',
  'sha256.compare.hashDifferDetail':
    'फाइल साइज सारख्या आहेत ({bytes} बाइट्स), पण SHA-256 हॅश वेगळे आहेत.',

  // Clean URL
  'cleanUrl.title': 'लिंक स्वच्छ करा (Clean URL)',
  'cleanUrl.description':
    'लिंक पेस्ट करा आणि utm_*, fbclid, gclid, msclkid, igshid, mc_cid व mc_eid सारखे ट्रॅकिंग भाग तुमच्या ब्राउझरमध्येच साध्या मजकुराप्रमाणे काढा.',
  'cleanUrl.textOnlyLead': 'सर्व प्रक्रिया फक्त मजकूर म्हणूनच होते.',
  'cleanUrl.textOnlyTail': 'हा टूल लिंक कधीही उघडत नाही, प्रिव्ह्यू दाखवत नाही किंवा लोड करत नाही.',
  'cleanUrl.shortenerNote':
    'लहान केलेल्या लिंक्स (उदा. bit.ly) नेटवर्क विनंतीशिवाय उघडता येत नाहीत, त्यामुळे त्या सपोर्ट केल्या जात नाहीत.',
  'cleanUrl.inputLabel': 'लिंक पेस्ट करा',
  'cleanUrl.inputPlaceholder':
    'https://example.com/article?utm_source=newsletter&utm_medium=email&fbclid=IwAR…&id=42',
  'cleanUrl.shortenerWarnAfterHost':
    'ही शॉर्ट लिंकसारखी दिसते. लहान केलेल्या लिंक्स (उदा. bit.ly) नेटवर्क विनंतीशिवाय उघडता येत नाहीत, त्यामुळे या URL मधील फक्त दिसणारे क्वेरी पॅरामीटर्स काढता येतील.',
  'cleanUrl.cleanedHeading': 'स्वच्छ केलेली लिंक',
  'cleanUrl.noneRemoved': 'कोणताही ट्रॅकिंग पॅरामीटर काढलेला नाही',
  'cleanUrl.removedOne': '{count} पॅरामीटर काढला',
  'cleanUrl.removedMany': '{count} पॅरामीटर्स काढले',
  'cleanUrl.outputAriaLabel': 'स्वच्छ केलेला URL',
  'cleanUrl.copy': 'कॉपी करा',
  'cleanUrl.copied': 'कॉपी झाले',
  'cleanUrl.copyFailed': 'आपोआप कॉपी झाले नाही. कृपया लिंक निवडून हाताने कॉपी करा.',
  'cleanUrl.removedHeading': 'काढलेले ({count})',
  'cleanUrl.allKept': 'सापडलेले सर्व ट्रॅकिंग पॅरामीटर्स सध्या ठेवले आहेत.',
  'cleanUrl.noneFound': 'कोणतेही ज्ञात ट्रॅकिंग पॅरामीटर्स सापडले नाहीत.',
  'cleanUrl.keep': 'ठेवा',
  'cleanUrl.keptHeading': 'ठेवलेले ({count})',
  'cleanUrl.noneRemain': 'स्वच्छ लिंकवर कोणतेही पॅरामीटर्स शिल्लक नाहीत.',
  'cleanUrl.error.invalidUrl':
    'कृपया योग्य वेब लिंक पेस्ट करा (उदा. https://example.com/page?utm_source=news).',
  'cleanUrl.error.missingDomain': 'कृपया डोमेन नाव असलेली योग्य वेब लिंक पेस्ट करा.',
} as const;
