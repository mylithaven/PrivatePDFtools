# Phase 2 — Batch 2B Translations (`en` / `hi` / `mr`)

Total dictionary keys added: **274** (**1,748** total keys across the app; up from **1,474**).
Indexable localized routes added: **+5 routes** per locale (`hi` and `mr`), bringing the Privacy hub to **5 / 5** and total indexable routes to **60** per locale (**211** `<loc>` URLs total).

Tools covered (all 3 layers: `hiSeo`/`mrSeo` + `src/routeMeta/private.ts` + `src/features/pdf/pdfToolContent/private.ts` + interactive UI, runtime messages, & errors):
- `/private/password-generator` (`PasswordGeneratorTool.tsx`)
- `/private/sha256` (`Sha256Tool.tsx` + `sha256/CompareTwoFilesPanel.tsx`)
- `/private/clean-url` (`CleanUrlTool.tsx`)
- `/private/lock-file` (`LockFileTool.tsx` + `LockFileFields.tsx` + `LockFileSelectedInfo.tsx` + `LockTextPanel.tsx` + `src/services/lockFileService.ts`)
- `/private/email-header` (`EmailHeaderTool.tsx`)

> **Review status:** Applied in code. **Marathi (`mr`) copy is queued for native Marathi reader review per `TR-2`.**

## SEO Metadata (`hiSeo.ts`, `mrSeo.ts`, `src/routeMeta/private.ts`)

| Route | English Title | Hindi Title / Description | Marathi Title / Description |
| --- | --- | --- | --- |
| `/private/password-generator` | Password Generator | **पासवर्ड व पासफ़्रेज़ जनरेटर \| Private Toolkit** — crypto.getRandomValues से सीधे browser मेमोरी में मज़बूत रैंडम पासवर्ड या पासफ़्रेज़ बनाएँ। कोई पासवर्ड सेव, लॉग या कहीं भेजा नहीं जाता। | **पासवर्ड व पासफ्रेज जनरेटर \| Private Toolkit** — crypto.getRandomValues वापरून थेट browser मेमरीमध्ये मजबूत रँडम पासवर्ड किंवा पासफ्रेज बनवा. पासवर्ड कधीही सेव्ह किंवा पाठवला जात नाही. |
| `/private/sha256` | SHA-256 Hash Generator & Verifier | **SHA-256 हैश व दो फ़ाइल तुलना \| Private Toolkit** — सीधे browser में file या text का SHA-256 हैश निकालें, दो फ़ाइलों की तुलना करें (एक जैसी या अलग) या सही हैश से मिलान जाँचें। कोई upload नहीं। | **SHA-256 हॅश व दोन फाइल तुलना \| Private Toolkit** — थेट browser मध्ये file किंवा text चा SHA-256 हॅश काढा, दोन फाइल्स सारख्या आहेत का ते तपासा किंवा अपेक्षित हॅशशी जुळवून पहा. अपलोड नाही. |
| `/private/clean-url` | Clean URL (Remove Tracking) | **लिंक साफ़ करें (Tracking हटाएँ) \| Private Toolkit** — लिंक को बिना खोले utm_*, fbclid, gclid, msclkid व igshid जैसे ट्रैकिंग हिस्से सीधे browser में टेक्स्ट की तरह हटाएँ। शॉर्ट लिंक सपोर्ट नहीं। | **लिंक स्वच्छ करा (Tracking काढा) \| Private Toolkit** — लिंक न उघडता browser मध्येच टेक्स्टप्रमाणे utm_*, fbclid, gclid, msclkid व igshid सारखे ट्रॅकिंग भाग काढा. शॉर्ट लिंक्स सपोर्टेड नाहीत. |
| `/private/lock-file` | Lock & Unlock Files or Text | **फ़ाइल व टेक्स्ट लॉक (AES-256) \| Private Toolkit** — AES-256-GCM और 600,000 PBKDF2-SHA256 राउंड से कोई भी file या टेक्स्ट browser में लॉक व अनलॉक करें। कोई upload या पासवर्ड स्टोरेज नहीं। | **फाइल व मजकूर लॉक (AES-256) \| Private Toolkit** — AES-256-GCM आणि 600,000 PBKDF2-SHA256 फेऱ्यांनी कोणतीही file किंवा मजकूर थेट browser मध्ये लॉक व अनलॉक करा. अपलोड किंवा पासवर्ड सेव्ह नाही. |
| `/private/email-header` | Email Header Analyser | **ईमेल हेडर जाँच टूल (.eml) \| Private Toolkit** — पेस्ट किए ईमेल हेडर या .eml file में Received हॉप्स (क्रम से), From/Reply-To/Return-Path और दर्ज SPF/DKIM/DMARC नतीजे देखें — बिना upload के। | **ईमेल हेडर तपासणी टूल (.eml) \| Private Toolkit** — पेस्ट केलेले ईमेल हेडर किंवा .eml file मधून Received हॉप्स (क्रमाने), From/Reply-To/Return-Path आणि नोंदवलेले SPF/DKIM/DMARC निकाल पहा. अपलोड नाही. |

## `private.ts` — Privacy Shared Label, Password Generator, SHA-256 & Clean URL (113 keys)

| Key | English | Hindi (hi) | Marathi (mr) |
| --- | --- | --- | --- |
| `private.backLabel` | Privacy Tools | प्राइवेसी टूल्स | प्रायव्हसी टूल्स |
| `passwordGen.title` | Password Generator | पासवर्ड जनरेटर | पासवर्ड जनरेटर |
| `passwordGen.description` | Generate strong random passwords or readable passphrases using crypto.getRandomValues right inside your browser. | सीधे अपने ब्राउज़र में crypto.getRandomValues की मदद से मज़बूत रैंडम पासवर्ड या आसान पासफ़्रेज़ बनाएँ। | थेट तुमच्या ब्राउझरमध्ये crypto.getRandomValues वापरून मजबूत रँडम पासवर्ड किंवा वाचण्यास सोपे पासफ्रेज बनवा. |
| `passwordGen.privacyNote` | Passwords are made in browser memory and are never saved, logged, or sent anywhere. | सभी पासवर्ड ब्राउज़र की मेमोरी में ही बनते हैं और कभी सेव, लॉग या कहीं भेजे नहीं जाते। | सर्व पासवर्ड ब्राउझरच्या मेमरीमध्येच तयार होतात आणि कधीही सेव्ह, लॉग किंवा कुठेही पाठवले जात नाहीत. |
| `passwordGen.modeAriaLabel` | Password generator mode | पासवर्ड बनाने का मोड | पासवर्ड जनरेटर मोड |
| `passwordGen.mode.password` | Random password | रैंडम पासवर्ड | रँडम पासवर्ड |
| `passwordGen.mode.passphrase` | Passphrase | पासफ़्रेज़ (शब्दों वाला) | पासफ्रेज (शब्दांचा) |
| `passwordGen.outputAriaLabel` | Generated password | बनाया गया पासवर्ड | तयार केलेला पासवर्ड |
| `passwordGen.new` | New | नया | नवीन |
| `passwordGen.copy` | Copy | कॉपी करें | कॉपी करा |
| `passwordGen.copied` | Copied | कॉपी हो गया | कॉपी झाले |
| `passwordGen.strength.veryStrong` | Very strong | बहुत मज़बूत | अत्यंत मजबूत |
| `passwordGen.strength.strong` | Strong | मज़बूत | मजबूत |
| `passwordGen.strength.good` | Good | ठीक-ठाक | चांगला |
| `passwordGen.strength.weak` | Weak — increase length | कमज़ोर — लंबाई बढ़ाएँ | कमकुवत — लांबी वाढवा |
| `passwordGen.entropyBits` | ~{bits} bits of entropy (crypto.getRandomValues) | लगभग {bits} बिट्स एंट्रॉपी (crypto.getRandomValues) | सुमारे {bits} बिट्स एंट्रॉपी (crypto.getRandomValues) |
| `passwordGen.lengthLabel` | Length | लंबाई | लांबी |
| `passwordGen.lengthValue` | {count} characters | {count} अक्षर | {count} अक्षरे |
| `passwordGen.opt.uppercase` | Uppercase (A–Z) | बड़े अक्षर (A–Z) | मोठी अक्षरे (A–Z) |
| `passwordGen.opt.lowercase` | Lowercase (a–z) | छोटे अक्षर (a–z) | लहान अक्षरे (a–z) |
| `passwordGen.opt.numbers` | Numbers (0–9) | अंक (0–9) | अंक (0–9) |
| `passwordGen.opt.symbols` | Symbols (!@#$…) | चिह्न (!@#$…) | चिन्हे (!@#$…) |
| `passwordGen.opt.avoidAmbiguous` | Avoid ambiguous (0 O 1 l I) | एक जैसे अक्षर हटाएँ (0 O 1 l I) | सारखे दिसणारे टाळा (0 O 1 l I) |
| `passwordGen.wordCountLabel` | Number of words | शब्दों की संख्या | शब्दांची संख्या |
| `passwordGen.wordCountValue` | {count} words | {count} शब्द | {count} शब्द |
| `passwordGen.separatorLabel` | Word separator | शब्दों के बीच का चिह्न | शब्दांमधील चिन्ह |
| `passwordGen.sep.hyphen` | Hyphen (-) | हाइफ़न (-) | हायफन (-) |
| `passwordGen.sep.space` | Space | स्पेस | स्पेस |
| `passwordGen.sep.dot` | Dot (.) | डॉट (.) | डॉट (.) |
| `passwordGen.sep.underscore` | Underscore (_) | अंडरस्कोर (_) | अंडरस्कोर (_) |
| `passwordGen.sep.none` | None | कुछ नहीं | काही नाही |
| `passwordGen.capitalizeWords` | Capitalize words | हर शब्द का पहला अक्षर बड़ा रखें | प्रत्येक शब्दाचे पहिले अक्षर मोठे ठेवा |
| `passwordGen.appendNumber` | Append a 2-digit number | अंत में 2 अंकों की संख्या जोड़ें | शेवटी 2-अंकी संख्या जोडा |
| `passwordGen.error.selectCharType` | Select at least one character type. | कम से कम एक अक्षर प्रकार चुनें। | किमान एक अक्षर प्रकार निवडा. |
| `passwordGen.error.cryptoUnavailable` | Secure browser randomness (crypto.getRandomValues) is unavailable. | इस ब्राउज़र में सुरक्षित रैंडम जनरेटर (crypto.getRandomValues) उपलब्ध नहीं है। | या ब्राउझरमध्ये सुरक्षित रँडम जनरेटर (crypto.getRandomValues) उपलब्ध नाही. |
| `passwordGen.error.invalidRange` | Invalid random range. | रैंडम सीमा सही नहीं है। | रँडम मर्यादा चुकीची आहे. |
| `passwordGen.error.fallback` | Could not generate password. | पासवर्ड नहीं बनाया जा सका। | पासवर्ड तयार करता आला नाही. |
| `sha256.title` | SHA-256 Hash Generator & Verifier | SHA-256 हैश जनरेटर और जाँच टूल | SHA-256 हॅश जनरेटर आणि तपासणी टूल |
| `sha256.description` | Pick a file or paste text to compute its SHA-256 checksum locally with Web Crypto (crypto.subtle.digest), compare two files, or verify against an expected hash. | फ़ाइल चुनें या टेक्स्ट पेस्ट करें और Web Crypto (crypto.subtle.digest) से उसका SHA-256 चेकसम निकालें, दो फ़ाइलों की तुलना करें या सही हैश से जाँचें। | फाइल निवडा किंवा मजकूर पेस्ट करा आणि Web Crypto (crypto.subtle.digest) वापरून SHA-256 चेकसम काढा, दोन फाइल्सची तुलना करा किंवा अपेक्षित हॅश तपासा. |
| `sha256.modeAriaLabel` | Hash input type | हैश इनपुट प्रकार | हॅश इनपुट प्रकार |
| `sha256.mode.file` | File | फ़ाइल | फाइल |
| `sha256.mode.text` | Text | टेक्स्ट | मजकूर |
| `sha256.mode.compare` | Compare two files | दो फ़ाइल तुलना | दोन फाइल तुलना |
| `sha256.largeMemoryNote` | Very large files are loaded into device memory at once and may be slow or fail on phones. | बहुत बड़ी फ़ाइलें एक साथ डिवाइस मेमोरी में लोड होती हैं और फ़ोन पर धीमी पड़ सकती हैं या फेल हो सकती हैं। | खूप मोठ्या फाइल्स एकाच वेळी डिवाइस मेमरीमध्ये लोड होतात आणि फोनवर हळू चालू शकतात किंवा फेल होऊ शकतात. |
| `sha256.dropzone.choose` | Choose a file to hash | हैश निकालने के लिए फ़ाइल चुनें | हॅश काढण्यासाठी फाइल निवडा |
| `sha256.dropzone.hint` | Any file type · Hashed locally with crypto.subtle.digest | कोई भी फ़ाइल प्रकार · crypto.subtle.digest से लोकल हैशिंग | कोणतीही फाइल · crypto.subtle.digest ने लोकल हॅशिंग |
| `sha256.largeFileHeading` | Large file ({size}) | बड़ी फ़ाइल ({size}) | मोठी फाइल ({size}) |
| `sha256.largeFileWarning` | This file is over 250 MB. Hashing it loads the entire file into browser memory — it may fail on phones, try a computer. | यह फ़ाइल 250 MB से बड़ी है। हैश निकालने के लिए पूरी फ़ाइल ब्राउज़र मेमोरी में लोड होगी — फ़ोन पर दिक्कत हो सकती है, कंप्यूटर पर कोशिश करें। | ही फाइल 250 MB पेक्षा मोठी आहे. हॅश काढण्यासाठी संपूर्ण फाइल ब्राउझर मेमरीमध्ये लोड होईल — फोनवर अडचण येऊ शकते, संगणकावर प्रयत्न करा. |
| `sha256.continueAnyway` | Continue anyway | फिर भी जारी रखें | तरीही पुढे जा |
| `sha256.removeFile` | Remove file | फ़ाइल हटाएँ | फाइल काढा |
| `sha256.textLabel` | Paste or type text (UTF-8) | टेक्स्ट टाइप या पेस्ट करें (UTF-8) | मजकूर टाइप किंवा पेस्ट करा (UTF-8) |
| `sha256.textBytes` | {count} bytes | {count} बाइट्स | {count} बाइट्स |
| `sha256.textPlaceholder` | Paste text to calculate its SHA-256 hash… | SHA-256 हैश निकालने के लिए टेक्स्ट यहाँ पेस्ट करें… | SHA-256 हॅश काढण्यासाठी मजकूर पेस्ट करा… |
| `sha256.outputLabel` | SHA-256 hash | SHA-256 हैश | SHA-256 हॅश |
| `sha256.uppercase` | Uppercase | बड़े अक्षर (Uppercase) | मोठी अक्षरे (Uppercase) |
| `sha256.outputAriaLabel` | Computed SHA-256 hash | निकाला गया SHA-256 हैश | काढलेला SHA-256 हॅश |
| `sha256.computing` | Computing SHA-256… | SHA-256 निकाला जा रहा है… | SHA-256 काढत आहे… |
| `sha256.emptyLargeFile` | Confirm the large-file warning above to start hashing. | हैश शुरू करने के लिए ऊपर दी गई बड़ी फ़ाइल चेतावनी की पुष्टि करें। | हॅश सुरू करण्यासाठी वरील मोठ्या फाइलच्या चेतावणीला पुष्टी द्या. |
| `sha256.emptyFile` | Choose a file above to compute its SHA-256 hash. | SHA-256 हैश निकालने के लिए ऊपर से फ़ाइल चुनें। | SHA-256 हॅश काढण्यासाठी वरील बॉक्समधून फाइल निवडा. |
| `sha256.emptyText` | Paste or type text above to compute its SHA-256 hash. | SHA-256 हैश निकालने के लिए ऊपर टेक्स्ट लिखें या पेस्ट करें। | SHA-256 हॅश काढण्यासाठी वर मजकूर टाइप किंवा पेस्ट करा. |
| `sha256.copy` | Copy | कॉपी करें | कॉपी करा |
| `sha256.copied` | Copied | कॉपी हो गया | कॉपी झाले |
| `sha256.verifyLabel` | Verify against expected hash (optional) | अपेक्षित हैश से मिलान जाँचें (वैकल्पिक) | अपेक्षित हॅशशी जुळवून पहा (ऐच्छिक) |
| `sha256.verifyPlaceholder` | Paste expected 64-character SHA-256 hash… | 64 अक्षरों वाला अपेक्षित SHA-256 हैश पेस्ट करें… | 64 अक्षरांचा अपेक्षित SHA-256 हॅश पेस्ट करा… |
| `sha256.match` | Match | मिलान सही है (Match) | जुळतो (Match) |
| `sha256.noMatch` | Does not match | मिलान नहीं हुआ (Does not match) | जुळत नाही (Does not match) |
| `sha256.invalidHex` | Expected a 64-character hexadecimal SHA-256 hash. | 64 अक्षरों का हेक्साडेसिमल SHA-256 हैश होना चाहिए। | 64 अक्षरांचा हेक्साडेसिमल SHA-256 हॅश अपेक्षित आहे. |
| `sha256.trustNote` | A match is meaningful only if the expected hash came from a trusted source. | हैश का मिलान केवल तभी मायने रखता है जब अपेक्षित हैश किसी विश्वसनीय स्रोत से मिला हो। | अपेक्षित हॅश विश्वसनीय स्रोताकडून आला असेल तरच ही जुळणी अर्थपूर्ण ठरते. |
| `sha256.error.webCryptoUnavailable` | Web Crypto (crypto.subtle.digest) is unavailable in this browser. | इस ब्राउज़र में Web Crypto (crypto.subtle.digest) उपलब्ध नहीं है। | या ब्राउझरमध्ये Web Crypto (crypto.subtle.digest) उपलब्ध नाही. |
| `sha256.error.fileMemory` | Your device ran out of memory while hashing this file. Try again on a computer or use a smaller file. | इस फ़ाइल का हैश निकालते समय डिवाइस की मेमोरी भर गई। छोटी फ़ाइल चुनें या कंप्यूटर पर चलाएँ। | या फाइलचा हॅश काढताना डिवाइसची मेमरी संपली. संगणकावर प्रयत्न करा किंवा लहान फाइल वापरा. |
| `sha256.error.textMemory` | Your device ran out of memory while hashing this text. Try shorter text or a computer. | इस टेक्स्ट का हैश निकालते समय डिवाइस की मेमोरी भर गई। छोटा टेक्स्ट लें या कंप्यूटर पर चलाएँ। | या मजकुराचा हॅश काढताना डिवाइसची मेमरी संपली. छोटा मजकूर वापरा किंवा संगणकावर प्रयत्न करा. |
| `sha256.error.fileFailed` | Could not hash this file. It may be too large for your device memory — try a computer. | इस फ़ाइल का हैश नहीं निकल सका। शायद यह डिवाइस मेमोरी के लिए बहुत बड़ी है — कंप्यूटर पर चलाएँ। | या फाइलचा हॅश काढता आला नाही. डिवाइसच्या मेमरीसाठी ती खूप मोठी असू शकते — संगणकावर प्रयत्न करा. |
| `sha256.error.textFailed` | Could not compute the SHA-256 hash for this text. | इस टेक्स्ट का SHA-256 हैश नहीं निकाला जा सका। | या मजकुराचा SHA-256 हॅश काढता आला नाही. |
| `sha256.compare.note` | Both files are hashed entirely in your browser memory using Web Crypto. Very large files may be slow or fail on phones. | दोनों फ़ाइलें Web Crypto से पूरी तरह आपके ब्राउज़र की मेमोरी में हैश होती हैं। बहुत बड़ी फ़ाइलें फ़ोन पर धीमी पड़ सकती हैं। | दोन्ही फाइल्स Web Crypto वापरून पूर्णपणे तुमच्या ब्राउझर मेमरीमध्ये हॅश होतात. खूप मोठ्या फाइल्स फोनवर हळू पडू शकतात. |
| `sha256.compare.fileA` | File A | फ़ाइल A | फाइल A |
| `sha256.compare.fileB` | File B | फ़ाइल B | फाइल B |
| `sha256.compare.chooseSlot` | Choose {label} | {label} चुनें | {label} निवडा |
| `sha256.compare.replaceSlot` | Replace {label} | {label} बदलें | {label} बदला |
| `sha256.compare.dropHint` | Any file type · Hashed locally | कोई भी फ़ाइल · लोकल हैशिंग | कोणतीही फाइल · लोकल हॅशिंग |
| `sha256.compare.largeWarning` | Large file ({size}). Over 250 MB may fail on phones. | बड़ी फ़ाइल ({size})। 250 MB से ऊपर फ़ोन पर फेल हो सकती है। | मोठी फाइल ({size}). 250 MB पेक्षा जास्त फाइल फोनवर फेल होऊ शकते. |
| `sha256.compare.remove` | Remove | हटाएँ | काढा |
| `sha256.compare.sizeBytes` | {size} ({bytes} bytes) | {size} ({bytes} बाइट्स) | {size} ({bytes} बाइट्स) |
| `sha256.compare.slotHashAria` | {label} SHA-256 hash | {label} का SHA-256 हैश | {label} चा SHA-256 हॅश |
| `sha256.compare.copySlotAria` | Copy {label} SHA-256 hash | {label} का SHA-256 हैश कॉपी करें | {label} चा SHA-256 हॅश कॉपी करा |
| `sha256.compare.confirmAbove` | Confirm large-file warning above to hash. | हैश निकालने के लिए ऊपर चेतावनी की पुष्टि करें। | हॅश काढण्यासाठी वरील चेतावणीला पुष्टी द्या. |
| `sha256.compare.identical` | Identical | एक जैसी हैं (Identical) | सारख्या आहेत (Identical) |
| `sha256.compare.different` | Different | अलग हैं (Different) | वेगळ्या आहेत (Different) |
| `sha256.compare.identicalDetail` | Exact byte size ({bytes} bytes) and SHA-256 hash match. | सटीक बाइट साइज़ ({bytes} बाइट्स) और SHA-256 हैश दोनों मेल खाते हैं। | अचूक बाइट साइज ({bytes} बाइट्स) आणि SHA-256 हॅश दोन्ही जुळतात. |
| `sha256.compare.sizeDifferDetail` | File sizes differ ({bytesA} vs {bytesB} bytes) and SHA-256 hashes differ. | फ़ाइल साइज़ अलग हैं ({bytesA} बनाम {bytesB} बाइट्स) और SHA-256 हैश भी अलग हैं। | फाइल साइज वेगळ्या आहेत ({bytesA} विरुद्ध {bytesB} बाइट्स) आणि SHA-256 हॅशही वेगळे आहेत. |
| `sha256.compare.hashDifferDetail` | File sizes match ({bytes} bytes), but SHA-256 hashes differ. | फ़ाइल साइज़ बराबर हैं ({bytes} बाइट्स), लेकिन SHA-256 हैश अलग हैं। | फाइल साइज सारख्या आहेत ({bytes} बाइट्स), पण SHA-256 हॅश वेगळे आहेत. |
| `cleanUrl.title` | Clean URL (Remove Tracking) | लिंक साफ़ करें (Clean URL) | लिंक स्वच्छ करा (Clean URL) |
| `cleanUrl.description` | Paste a link to strip tracking parameters like utm_*, fbclid, gclid, msclkid, igshid, mc_cid, and mc_eid as plain text in your browser. | लिंक पेस्ट करें और utm_*, fbclid, gclid, msclkid, igshid, mc_cid व mc_eid जैसे ट्रैकिंग पैरामीटर सीधे ब्राउज़र में टेक्स्ट की तरह हटाएँ। | लिंक पेस्ट करा आणि utm_*, fbclid, gclid, msclkid, igshid, mc_cid व mc_eid सारखे ट्रॅकिंग भाग तुमच्या ब्राउझरमध्येच साध्या मजकुराप्रमाणे काढा. |
| `cleanUrl.textOnlyLead` | Everything is processed as text only. | सब कुछ केवल टेक्स्ट के रूप में प्रोसेस होता है। | सर्व प्रक्रिया फक्त मजकूर म्हणूनच होते. |
| `cleanUrl.textOnlyTail` | This tool never opens, previews, or fetches the link. | यह टूल लिंक को कभी खोलता, प्रीव्यू करता या लोड नहीं करता। | हा टूल लिंक कधीही उघडत नाही, प्रिव्ह्यू दाखवत नाही किंवा लोड करत नाही. |
| `cleanUrl.shortenerNote` | Shortened links (like bit.ly) cannot be unwrapped without a network request, so they are not supported. | शॉर्ट किए गए लिंक (जैसे bit.ly) बिना नेटवर्क अनुरोध के अनरैप नहीं हो सकते, इसलिए वे सपोर्ट नहीं होते। | लहान केलेल्या लिंक्स (उदा. bit.ly) नेटवर्क विनंतीशिवाय उघडता येत नाहीत, त्यामुळे त्या सपोर्ट केल्या जात नाहीत. |
| `cleanUrl.inputLabel` | Paste a link | लिंक पेस्ट करें | लिंक पेस्ट करा |
| `cleanUrl.inputPlaceholder` | https://example.com/article?utm_source=newsletter&utm_medium=email&fbclid=IwAR…&id=42 | https://example.com/article?utm_source=newsletter&utm_medium=email&fbclid=IwAR…&id=42 | https://example.com/article?utm_source=newsletter&utm_medium=email&fbclid=IwAR…&id=42 |
| `cleanUrl.shortenerWarnAfterHost` | looks like a shortened link. Shortened links (like bit.ly) cannot be unwrapped without a network request, so only visible query parameters on this URL can be removed. | एक शॉर्ट लिंक जैसा दिखता है। शॉर्ट किए गए लिंक (जैसे bit.ly) बिना नेटवर्क अनुरोध के खुल नहीं सकते, इसलिए इस URL में दिख रहे ट्रैकिंग हिस्से ही हटाए जा सकते हैं। | ही शॉर्ट लिंकसारखी दिसते. लहान केलेल्या लिंक्स (उदा. bit.ly) नेटवर्क विनंतीशिवाय उघडता येत नाहीत, त्यामुळे या URL मधील फक्त दिसणारे क्वेरी पॅरामीटर्स काढता येतील. |
| `cleanUrl.cleanedHeading` | Cleaned link | साफ़ किया गया लिंक | स्वच्छ केलेली लिंक |
| `cleanUrl.noneRemoved` | No tracking parameters removed | कोई ट्रैकिंग पैरामीटर नहीं हटाया गया | कोणताही ट्रॅकिंग पॅरामीटर काढलेला नाही |
| `cleanUrl.removedOne` | Removed {count} parameter | {count} पैरामीटर हटाया गया | {count} पॅरामीटर काढला |
| `cleanUrl.removedMany` | Removed {count} parameters | {count} पैरामीटर हटाए गए | {count} पॅरामीटर्स काढले |
| `cleanUrl.outputAriaLabel` | Cleaned URL | साफ़ किया गया URL | स्वच्छ केलेला URL |
| `cleanUrl.copy` | Copy | कॉपी करें | कॉपी करा |
| `cleanUrl.copied` | Copied | कॉपी हो गया | कॉपी झाले |
| `cleanUrl.removedHeading` | Removed ({count}) | हटाए गए ({count}) | काढलेले ({count}) |
| `cleanUrl.allKept` | All detected tracking parameters are currently kept. | मिले हुए सभी ट्रैकिंग पैरामीटर अभी रखे गए हैं। | सापडलेले सर्व ट्रॅकिंग पॅरामीटर्स सध्या ठेवले आहेत. |
| `cleanUrl.noneFound` | No known tracking parameters found. | कोई जाना-पहचाना ट्रैकिंग पैरामीटर नहीं मिला। | कोणतेही ज्ञात ट्रॅकिंग पॅरामीटर्स सापडले नाहीत. |
| `cleanUrl.keep` | Keep | रखें | ठेवा |
| `cleanUrl.keptHeading` | Kept ({count}) | रखे गए ({count}) | ठेवलेले ({count}) |
| `cleanUrl.noneRemain` | No parameters remain on the cleaned link. | साफ़ लिंक में कोई पैरामीटर नहीं बचा है। | स्वच्छ लिंकवर कोणतेही पॅरामीटर्स शिल्लक नाहीत. |
| `cleanUrl.error.invalidUrl` | Please paste a valid web link (for example, https://example.com/page?utm_source=news). | कृपया एक सही वेब लिंक पेस्ट करें (जैसे https://example.com/page?utm_source=news)। | कृपया योग्य वेब लिंक पेस्ट करा (उदा. https://example.com/page?utm_source=news). |
| `cleanUrl.error.missingDomain` | Please paste a valid web link with a domain name. | कृपया डोमेन नाम वाला सही वेब लिंक पेस्ट करें। | कृपया डोमेन नाव असलेली योग्य वेब लिंक पेस्ट करा. |

## `privateLockAndEmail.ts` — Lock File & Text, Service Messages & Email Header Analyzer (161 keys)

| Key | English | Hindi (hi) | Marathi (mr) |
| --- | --- | --- | --- |
| `lockFile.title` | Lock & Unlock Files or Text | फ़ाइल व टेक्स्ट लॉक और अनलॉक करें | फाइल आणि मजकूर लॉक व अनलॉक करा |
| `lockFile.description` | Password-protect any file or encrypt pasted text locally using AES-256-GCM (PBKDF2-SHA256, 600,000 iterations) in your browser. | किसी भी फ़ाइल पर पासवर्ड लगाएँ या पेस्ट किए टेक्स्ट को सीधे ब्राउज़र में AES-256-GCM (PBKDF2-SHA256, 600,000 राउंड) से एन्क्रिप्ट करें। | कोणत्याही फाइलला पासवर्ड लावा किंवा पेस्ट केलेला मजकूर थेट ब्राउझरमध्ये AES-256-GCM (PBKDF2-SHA256, 600,000 फेऱ्या) वापरून एनक्रिप्ट करा. |
| `lockFile.infoBeforeAlgo` | Files and text are encrypted in browser memory using | फ़ाइलें और टेक्स्ट ब्राउज़र की मेमोरी में | फाइल्स आणि मजकूर ब्राउझर मेमरीमध्ये |
| `lockFile.infoBetweenAlgo` | (PBKDF2-SHA256, 600,000 iterations, random salt and IV). Original filenames stay encrypted inside | (PBKDF2-SHA256, 600,000 राउंड, रैंडम सॉल्ट और IV) से एन्क्रिप्ट होते हैं। असली फ़ाइल नाम | (PBKDF2-SHA256, 600,000 फेऱ्या, रँडम सॉल्ट व IV) वापरून एनक्रिप्ट होतात. मूळ फाइलची नावे |
| `lockFile.infoAfterExt` | files; passphrases are never stored or sent. | फ़ाइलों के अंदर सुरक्षित रहते हैं; पासफ़्रेज़ कभी सेव या भेजे नहीं जाते। | फाइल्समध्ये सुरक्षित राहतात; पासफ्रेज कधीही सेव्ह किंवा पाठवले जात नाहीत. |
| `lockFile.infoNoRecovery` | If you forget the passphrase, nothing can recover it. | यदि आप पासफ़्रेज़ भूल जाते हैं, तो कुछ भी इसे वापस नहीं ला सकता। | तुम्ही पासफ्रेज विसरलात, तर काहीही तो परत मिळवू शकत नाही. |
| `lockFile.infoPdfHintBefore` | Need a native PDF password? Use | क्या आपको सामान्य PDF पासवर्ड चाहिए? PDF टूल्स में | साधा PDF पासवर्ड हवा आहे का? PDF टूल्समध्ये |
| `lockFile.infoPdfHintBold` | Lock PDF | Lock PDF | Lock PDF |
| `lockFile.infoPdfHintAfter` | under PDF Tools. | इस्तेमाल करें। | वापरा. |
| `lockFile.targetAriaLabel` | Encryption target | एन्क्रिप्शन का प्रकार | एनक्रिप्शन प्रकार |
| `lockFile.target.file` | File | फ़ाइल | फाइल |
| `lockFile.target.text` | Text | टेक्स्ट | मजकूर |
| `lockFile.actionAriaLabel` | File lock action | फ़ाइल लॉक करने की क्रिया | फाइल लॉक कृती |
| `lockFile.action.lock` | Lock file | फ़ाइल लॉक करें | फाइल लॉक करा |
| `lockFile.action.unlock` | Unlock file | फ़ाइल अनलॉक करें | फाइल अनलॉक करा |
| `lockFile.dropzone.replace` | Replace file | फ़ाइल बदलें | फाइल बदला |
| `lockFile.dropzone.chooseLock` | Choose any file to lock | लॉक करने के लिए कोई फ़ाइल चुनें | लॉक करण्यासाठी कोणतीही फाइल निवडा |
| `lockFile.dropzone.chooseUnlock` | Choose a .locked file to unlock | अनलॉक करने के लिए .locked फ़ाइल चुनें | अनलॉक करण्यासाठी .locked फाइल निवडा |
| `lockFile.dropzone.hintLock` | PDF, Word (.docx), Excel (.xlsx), images, ZIP, text, or any file · No uploads | PDF, Word (.docx), Excel (.xlsx), फ़ोटो, ZIP, टेक्स्ट या कोई भी फ़ाइल · कोई अपलोड नहीं | PDF, Word (.docx), Excel (.xlsx), फोटो, ZIP, मजकूर किंवा कोणतीही फाइल · अपलोड नाही |
| `lockFile.dropzone.hintUnlock` | Drop a .locked file created here to restore the original file | मूल फ़ाइल वापस पाने के लिए यहाँ बनाई गई .locked फ़ाइल चुनें | मूळ फाइल परत मिळवण्यासाठी इथे बनवलेली .locked फाइल टाका |
| `lockFile.lockingBusy` | Locking file… | फ़ाइल लॉक हो रही है… | फाइल लॉक होत आहे… |
| `lockFile.unlockingBusy` | Unlocking file… | फ़ाइल अनलॉक हो रही है… | फाइल अनलॉक होत आहे… |
| `lockFile.preparingEncrypt` | Preparing to encrypt… | एन्क्रिप्ट करने की तैयारी हो रही है… | एनक्रिप्ट करण्याची तयारी होत आहे… |
| `lockFile.preparingDecrypt` | Preparing to decrypt… | डिक्रिप्ट करने की तैयारी हो रही है… | डिक्रिप्ट करण्याची तयारी होत आहे… |
| `lockFile.error.missingLockPassword` | Enter a password to lock this file. | इस फ़ाइल को लॉक करने के लिए पासवर्ड लिखें। | ही फाइल लॉक करण्यासाठी पासवर्ड टाका. |
| `lockFile.error.missingUnlockPassword` | Enter the password to unlock this file. | इस फ़ाइल को अनलॉक करने के लिए पासवर्ड लिखें। | ही फाइल अनलॉक करण्यासाठी पासवर्ड टाका. |
| `lockFile.error.passwordMismatch` | Passwords do not match. Re-type to confirm. | पासवर्ड मेल नहीं खाते। पुष्टि के लिए दोबारा लिखें। | पासवर्ड जुळत नाहीत. खात्री करण्यासाठी पुन्हा टाइप करा. |
| `lockFile.resultLockedNote` | Encrypted with AES-256-GCM. Unlock this .locked file anytime right here. | AES-256-GCM से एन्क्रिप्ट हो गई। इस .locked फ़ाइल को आप कभी भी यहीं अनलॉक कर सकते हैं। | AES-256-GCM ने एनक्रिप्ट झाले. ही .locked फाइल तुम्ही कधीही इथेच अनलॉक करू शकता. |
| `lockFile.resultUnlockedNote` | Decrypted and verified in browser memory. | ब्राउज़र मेमोरी में डिक्रिप्ट और सत्यापित हो गई। | ब्राउझर मेमरीमध्ये डिक्रिप्ट आणि तपासली गेली. |
| `lockFile.downloadLocked` | Download locked file | लॉक की गई फ़ाइल डाउनलोड करें | लॉक केलेली फाइल डाउनलोड करा |
| `lockFile.downloadUnlocked` | Download unlocked file | अनलॉक की गई फ़ाइल डाउनलोड करें | अनलॉक केलेली फाइल डाउनलोड करा |
| `lockFile.detectedLocked` | Encrypted .locked file detected | एन्क्रिप्ट की हुई .locked फ़ाइल मिली | एनक्रिप्ट केलेली .locked फाइल आढळली |
| `lockFile.detectedPlain` | Standard file ready to lock | लॉक करने के लिए सामान्य फ़ाइल तैयार है | लॉक करण्यासाठी सामान्य फाइल तयार आहे |
| `lockFile.largeFileHeading` | Large file ({size}) | बड़ी फ़ाइल ({size}) | मोठी फाइल ({size}) |
| `lockFile.largeFileBody` | This file is over 250 MB. Encrypting or decrypting loads the whole file into browser memory and may fail on phones. | यह फ़ाइल 250 MB से बड़ी है। लॉक या अनलॉक करने में पूरी फ़ाइल ब्राउज़र मेमोरी में लोड होती है और फ़ोन पर फेल हो सकती है। | ही फाइल 250 MB पेक्षा मोठी आहे. एनक्रिप्ट किंवा डिक्रिप्ट करताना संपूर्ण फाइल ब्राउझर मेमरीमध्ये येते आणि फोनवर फेल होऊ शकते. |
| `lockFile.continueAnyway` | Continue anyway | फिर भी जारी रखें | तरीही पुढे जा |
| `lockFile.removeFile` | Remove file | फ़ाइल हटाएँ | फाइल काढा |
| `lockFile.fields.filePassword` | File password | फ़ाइल का पासवर्ड | फाइलचा पासवर्ड |
| `lockFile.fields.unlockPlaceholder` | Enter password used to lock this file | फ़ाइल लॉक करते समय रखा गया पासवर्ड लिखें | ही फाइल लॉक करताना वापरलेला पासवर्ड टाका |
| `lockFile.fields.hidePassword` | Hide password | पासवर्ड छिपाएँ | पासवर्ड लपवा |
| `lockFile.fields.showPassword` | Show password | पासवर्ड दिखाएँ | पासवर्ड दाखवा |
| `lockFile.fields.unlockHint` | Restores the original filename and file type once unlocked. | अनलॉक होने पर मूल फ़ाइल नाम और फ़ॉर्मेट वापस आ जाता है। | अनलॉक झाल्यावर मूळ फाइल नाव आणि प्रकार परत मिळतो. |
| `lockFile.fields.encryptionPassword` | Encryption password | एन्क्रिप्शन पासवर्ड | एनक्रिप्शन पासवर्ड |
| `lockFile.fields.copied` | Copied | कॉपी हो गया | कॉपी झाले |
| `lockFile.fields.copyPassword` | Copy password | पासवर्ड कॉपी करें | पासवर्ड कॉपी करा |
| `lockFile.fields.generateStrong` | Generate strong | मज़बूत पासवर्ड बनाएँ | मजबूत बनवा |
| `lockFile.fields.password` | Password | पासवर्ड | पासवर्ड |
| `lockFile.fields.lockPlaceholder` | Enter password to lock file | फ़ाइल लॉक करने के लिए पासवर्ड लिखें | फाइल लॉक करण्यासाठी पासवर्ड टाका |
| `lockFile.fields.hidePasswords` | Hide passwords | पासवर्ड छिपाएँ | पासवर्ड लपवा |
| `lockFile.fields.showPasswords` | Show passwords | पासवर्ड दिखाएँ | पासवर्ड दाखवा |
| `lockFile.fields.confirmPassword` | Confirm password | पासवर्ड की पुष्टि करें | पासवर्डची पुष्टी करा |
| `lockFile.fields.confirmPlaceholder` | Re-enter password | पासवर्ड दोबारा लिखें | पासवर्ड पुन्हा टाका |
| `lockFile.fields.passwordsMismatch` | Passwords do not match. | पासवर्ड मेल नहीं खाते। | पासवर्ड जुळत नाहीत. |
| `lockFile.fields.outputFilename` | Output filename | आउटपुट फ़ाइल नाम | आउटपुट फाइल नाव |
| `lockFile.fields.outputPlaceholder` | document.docx.locked | document.docx.locked | document.docx.locked |
| `lockFile.fields.saveWarning` | Save your password before locking—lost passwords cannot be recovered. | लॉक करने से पहले पासवर्ड सुरक्षित लिख लें — खोया हुआ पासवर्ड वापस नहीं मिल सकता। | लॉक करण्यापूर्वी पासवर्ड जतन करा — विसरलेला पासवर्ड परत मिळवता येत नाही. |
| `lockFile.text.warningStrong` | If you forget the passphrase, nothing can recover it. | यदि आप पासफ़्रेज़ भूल जाते हैं, तो कुछ भी इसे वापस नहीं ला सकता। | तुम्ही पासफ्रेज विसरलात, तर काहीही तो परत मिळवू शकत नाही. |
| `lockFile.text.warningBeforeAlgo` | Encrypted text uses a random salt and IV per encryption, Web Crypto | एन्क्रिप्टेड टेक्स्ट हर बार रैंडम सॉल्ट व IV, Web Crypto | एनक्रिप्ट केलेला मजकूर प्रत्येक वेळी रँडम सॉल्ट व IV, Web Crypto |
| `lockFile.text.warningAnd` | and | और | आणि |
| `lockFile.text.warningAfterAlgo` | Nothing is saved or sent anywhere. | उपयोग करता है। कुछ भी सेव या बाहर नहीं भेजा जाता। | वापरतो. काहीही सेव्ह किंवा कुठेही पाठवले जात नाही. |
| `lockFile.text.algoIterations` | PBKDF2-SHA256 (600,000 iterations) | PBKDF2-SHA256 (600,000 राउंड) | PBKDF2-SHA256 (600,000 फेऱ्या) |
| `lockFile.text.actionAriaLabel` | Text encryption action | टेक्स्ट एन्क्रिप्शन क्रिया | मजकूर एनक्रिप्शन कृती |
| `lockFile.text.encrypt` | Encrypt text | टेक्स्ट एन्क्रिप्ट करें | मजकूर एनक्रिप्ट करा |
| `lockFile.text.decrypt` | Decrypt text | टेक्स्ट डिक्रिप्ट करें | मजकूर डिक्रिप्ट करा |
| `lockFile.text.inputEncryptLabel` | Text to encrypt | एन्क्रिप्ट करने के लिए टेक्स्ट | एनक्रिप्ट करण्यासाठी मजकूर |
| `lockFile.text.inputDecryptLabel` | Encrypted text to decrypt | डिक्रिप्ट करने के लिए एन्क्रिप्टेड टेक्स्ट | डिक्रिप्ट करण्यासाठी एनक्रिप्ट केलेला मजकूर |
| `lockFile.text.charCount` | {count} chars | {count} अक्षर | {count} अक्षरे |
| `lockFile.text.clear` | Clear | साफ़ करें | साफ करा |
| `lockFile.text.inputEncryptPlaceholder` | Paste or type private notes, recovery codes, or sensitive text… | निजी नोट्स, रिकवरी कोड या गोपनीय टेक्स्ट यहाँ लिखें या पेस्ट करें… | खाजगी नोंदी, रिकव्हरी कोड किंवा संवेदनशील मजकूर इथे पेस्ट किंवा टाइप करा… |
| `lockFile.text.inputDecryptPlaceholder` | Paste encrypted text starting with {prefix} | {prefix} से शुरू होने वाला एन्क्रिप्टेड टेक्स्ट पेस्ट करें | {prefix} ने सुरू होणारा एनक्रिप्ट केलेला मजकूर पेस्ट करा |
| `lockFile.text.detectedEncrypted` | This looks like encrypted text ({prefix}…). | यह एन्क्रिप्ट किया गया टेक्स्ट ({prefix}…) जैसा दिखता है। | हा एनक्रिप्ट केलेला मजकूर ({prefix}…) दिसतो आहे. |
| `lockFile.text.switchToDecrypt` | Switch to Decrypt text | टेक्स्ट डिक्रिप्ट मोड पर जाएँ | मजकूर डिक्रिप्ट मोडवर जा |
| `lockFile.text.passphraseHeading` | Passphrase | पासफ़्रेज़ | पासफ्रेज |
| `lockFile.text.copyPassphrase` | Copy passphrase | पासफ़्रेज़ कॉपी करें | पासफ्रेज कॉपी करा |
| `lockFile.text.enterPassphrase` | Enter passphrase | पासफ़्रेज़ लिखें | पासफ्रेज टाका |
| `lockFile.text.passphraseUsed` | Passphrase used to encrypt | एन्क्रिप्ट करने में लगा पासफ़्रेज़ | एनक्रिप्ट करताना वापरलेला पासफ्रेज |
| `lockFile.text.enterStrongPassphrase` | Enter a strong passphrase | मज़बूत पासफ़्रेज़ लिखें | मजबूत पासफ्रेज टाका |
| `lockFile.text.hidePassphrase` | Hide passphrase | पासफ़्रेज़ छिपाएँ | पासफ्रेज लपवा |
| `lockFile.text.showPassphrase` | Show passphrase | पासफ़्रेज़ दिखाएँ | पासफ्रेज दाखवा |
| `lockFile.text.confirmPassphrase` | Confirm passphrase | पासफ़्रेज़ की पुष्टि करें | पासफ्रेजची पुष्टी करा |
| `lockFile.text.reenterPassphrase` | Re-enter passphrase | पासफ़्रेज़ दोबारा लिखें | पासफ्रेज पुन्हा टाका |
| `lockFile.text.passphrasesMismatch` | Passphrases do not match. | पासफ़्रेज़ मेल नहीं खाते। | पासफ्रेज जुळत नाहीत. |
| `lockFile.text.encrypting` | Encrypting text… | टेक्स्ट एन्क्रिप्ट हो रहा है… | मजकूर एनक्रिप्ट होत आहे… |
| `lockFile.text.decrypting` | Decrypting text… | टेक्स्ट डिक्रिप्ट हो रहा है… | मजकूर डिक्रिप्ट होत आहे… |
| `lockFile.text.derivingEncrypt` | Deriving 256-bit key (PBKDF2 600,000 iterations) & encrypting… | 256-बिट की (PBKDF2 600,000 राउंड) बनाकर एन्क्रिप्ट हो रहा है… | 256-बिट की (PBKDF2 600,000 फेऱ्या) तयार करून एनक्रिप्ट होत आहे… |
| `lockFile.text.derivingDecrypt` | Deriving 256-bit key (PBKDF2 600,000 iterations) & decrypting… | 256-बिट की (PBKDF2 600,000 राउंड) बनाकर डिक्रिप्ट हो रहा है… | 256-बिट की (PBKDF2 600,000 फेऱ्या) तयार करून डिक्रिप्ट होत आहे… |
| `lockFile.text.encryptedSuccess` | Text encrypted locally with AES-256-GCM. Copy the output below and store your passphrase separately. | टेक्स्ट AES-256-GCM से लोकली एन्क्रिप्ट हो गया। नीचे दिया आउटपुट कॉपी करें और पासफ़्रेज़ अलग सुरक्षित रखें। | मजकूर AES-256-GCM ने लोकली एनक्रिप्ट झाला. खालील आउटपुट कॉपी करा आणि पासफ्रेज वेगळा जपून ठेवा. |
| `lockFile.text.decryptedSuccess` | Text decrypted and authenticated in browser memory. | ब्राउज़र मेमोरी में टेक्स्ट डिक्रिप्ट और सत्यापित हो गया। | ब्राउझर मेमरीमध्ये मजकूर डिक्रिप्ट आणि तपासला गेला. |
| `lockFile.text.outputEncryptLabel` | Encrypted output (copyable text) | एन्क्रिप्टेड आउटपुट (कॉपी करने लायक टेक्स्ट) | एनक्रिप्ट केलेला आउटपुट (कॉपी करण्याजोगा मजकूर) |
| `lockFile.text.outputDecryptLabel` | Decrypted text | डिक्रिप्ट किया गया टेक्स्ट | डिक्रिप्ट केलेला मजकूर |
| `lockFile.text.copyOutput` | Copy output | आउटपुट कॉपी करें | आउटपुट कॉपी करा |
| `lockFile.text.keepPrefixBefore` | Keep this entire text starting with | कृपया पूरा टेक्स्ट यहाँ से शुरू करते हुए रखें: | येथून सुरू होणारा हा संपूर्ण मजकूर जपून ठेवा: |
| `lockFile.text.keepPrefixAfter` | If you forget the passphrase, nothing can recover it. | यदि आप पासफ़्रेज़ भूल जाते हैं, तो कुछ भी इसे वापस नहीं ला सकता। | तुम्ही पासफ्रेज विसरलात, तर काहीही तो परत मिळवू शकत नाही. |
| `lockFile.service.webCryptoUnavailable` | Web Crypto (crypto.subtle) is unavailable in this browser context. | इस ब्राउज़र संदर्भ में Web Crypto (crypto.subtle) उपलब्ध नहीं है। | या ब्राउझर संदर्भात Web Crypto (crypto.subtle) उपलब्ध नाही. |
| `lockFile.service.randomUnavailable` | Secure randomness (crypto.getRandomValues) is unavailable. | सुरक्षित रैंडम जनरेटर (crypto.getRandomValues) उपलब्ध नहीं है। | सुरक्षित रँडम जनरेटर (crypto.getRandomValues) उपलब्ध नाही. |
| `lockFile.service.metaTooLarge` | Filename metadata is too large to encrypt. | फ़ाइल नाम की जानकारी एन्क्रिप्ट करने के लिए बहुत बड़ी है। | फाइल नावाची माहिती एनक्रिप्ट करण्यासाठी खूप मोठी आहे. |
| `lockFile.service.notValidLocked` | This file is not a valid Private Toolkit locked (.locked) file. | यह फ़ाइल Private Toolkit की मान्य लॉक की हुई (.locked) फ़ाइल नहीं है। | ही फाइल Private Toolkit ची योग्य लॉक केलेली (.locked) फाइल नाही. |
| `lockFile.service.damagedHeader` | This locked file has an unsupported or damaged encryption header. | इस लॉक की हुई फ़ाइल का एन्क्रिप्शन हेडर खराब है या सपोर्ट नहीं होता। | या लॉक केलेल्या फाइलचा एनक्रिप्शन हेडर खराब आहे किंवा सपोर्टेड नाही. |
| `lockFile.service.unlockMemory` | Your device ran out of memory while unlocking this file. Try again on a computer. | इस फ़ाइल को अनलॉक करते समय डिवाइस की मेमोरी भर गई। कंप्यूटर पर दोबारा कोशिश करें। | ही फाइल अनलॉक करताना डिवाइसची मेमरी संपली. संगणकावर पुन्हा प्रयत्न करा. |
| `lockFile.service.wrongFilePassword` | Incorrect password, or this locked file has been modified or damaged. | पासवर्ड ग़लत है, या यह लॉक की गई फ़ाइल बदल दी गई या खराब हो गई है। | पासवर्ड चुकीचा आहे, किंवा ही लॉक केलेली फाइल बदललेली किंवा खराब आहे. |
| `lockFile.service.damagedPayload` | Unlocked payload is damaged. | अनलॉक किया गया डेटा खराब है। | अनलॉक केलेला डेटा खराब आहे. |
| `lockFile.service.damagedMeta` | Unlocked file header metadata is damaged. | अनलॉक की गई फ़ाइल की हेडर जानकारी खराब है। | अनलॉक केलेल्या फाइलची हेडर माहिती खराब आहे. |
| `lockFile.service.unreadableMeta` | Unlocked file metadata could not be read. | अनलॉक की गई फ़ाइल की जानकारी पढ़ी नहीं जा सकी। | अनलॉक केलेल्या फाइलची माहिती वाचता आली नाही. |
| `lockFile.service.emptyFile` | This file appears to be empty. | यह फ़ाइल खाली लगती है। | ही फाइल रिकामी दिसते. |
| `lockFile.service.readingFile` | Reading file into browser memory… | फ़ाइल को ब्राउज़र मेमोरी में पढ़ा जा रहा है… | फाइल ब्राउझर मेमरीमध्ये वाचत आहे… |
| `lockFile.service.derivingEncryptFile` | Deriving 256-bit key & encrypting… | 256-बिट की बनाई जा रही है व एन्क्रिप्ट हो रहा है… | 256-बिट की तयार करून एनक्रिप्ट करत आहे… |
| `lockFile.service.preparingLockedFile` | Preparing locked file… | लॉक की गई फ़ाइल तैयार हो रही है… | लॉक केलेली फाइल तयार करत आहे… |
| `lockFile.service.lockedDone` | Locked {name} | {name} लॉक हो गई | {name} लॉक झाली |
| `lockFile.service.lockMemory` | Your device ran out of memory while locking this file. Try again on a computer or use a smaller file. | फ़ाइल लॉक करते समय डिवाइस की मेमोरी भर गई। छोटी फ़ाइल चुनें या कंप्यूटर पर चलाएँ। | ही फाइल लॉक करताना डिवाइसची मेमरी संपली. संगणकावर प्रयत्न करा किंवा लहान फाइल वापरा. |
| `lockFile.service.readingLockedFile` | Reading locked file into browser memory… | लॉक की गई फ़ाइल ब्राउज़र मेमोरी में पढ़ी जा रही है… | लॉक केलेली फाइल ब्राउझर मेमरीमध्ये वाचत आहे… |
| `lockFile.service.verifyingDecryptFile` | Verifying password & decrypting… | पासवर्ड जाँचकर डिक्रिप्ट किया जा रहा है… | पासवर्ड तपासून डिक्रिप्ट करत आहे… |
| `lockFile.service.restoringOriginal` | Restoring original file… | मूल फ़ाइल वापस बनाई जा रही है… | मूळ फाइल परत तयार करत आहे… |
| `lockFile.service.unlockedDone` | Unlocked {name} | {name} अनलॉक हो गई | {name} अनलॉक झाली |
| `lockFile.service.invalidBase64Text` | This text is not valid encrypted text (Base64 decoding failed). | यह टेक्स्ट मान्य एन्क्रिप्टेड टेक्स्ट नहीं है (Base64 डिकोडिंग विफल)। | हा मजकूर योग्य एनक्रिप्ट केलेला मजकूर नाही (Base64 डिकोडिंग अयशस्वी). |
| `lockFile.service.enterTextToEncrypt` | Enter or paste text to encrypt. | एन्क्रिप्ट करने के लिए टेक्स्ट लिखें या पेस्ट करें। | एनक्रिप्ट करण्यासाठी मजकूर टाका किंवा पेस्ट करा. |
| `lockFile.service.enterTextPassphraseEncrypt` | Enter a passphrase to encrypt this text. | टेक्स्ट एन्क्रिप्ट करने के लिए पासफ़्रेज़ लिखें। | हा मजकूर एनक्रिप्ट करण्यासाठी पासफ्रेज टाका. |
| `lockFile.service.invalidIterations` | PBKDF2 iterations must be between {min} and {max}. | PBKDF2 राउंड {min} और {max} के बीच होने चाहिए। | PBKDF2 फेऱ्या {min} ते {max} दरम्यान असाव्यात. |
| `lockFile.service.enterTextPassphraseDecrypt` | Enter the passphrase to decrypt this text. | टेक्स्ट डिक्रिप्ट करने के लिए पासफ़्रेज़ लिखें। | हा मजकूर डिक्रिप्ट करण्यासाठी पासफ्रेज टाका. |
| `lockFile.service.missingPrefix` | Paste encrypted text starting with {prefix} | {prefix} से शुरू होने वाला एन्क्रिप्टेड टेक्स्ट पेस्ट करें | {prefix} ने सुरू होणारा एनक्रिप्ट केलेला मजकूर पेस्ट करा |
| `lockFile.service.emptyTextPayload` | Encrypted text payload is empty. | एन्क्रिप्टेड टेक्स्ट डेटा खाली है। | एनक्रिप्ट केलेला मजकूर रिकामा आहे. |
| `lockFile.service.notValidEncryptedText` | This text is not a valid Private Toolkit encrypted message. | यह टेक्स्ट Private Toolkit का मान्य एन्क्रिप्टेड संदेश नहीं है। | हा मजकूर Private Toolkit चा योग्य एनक्रिप्ट केलेला संदेश नाही. |
| `lockFile.service.damagedTextHeader` | This encrypted text has an unsupported or damaged encryption header. | इस एन्क्रिप्टेड टेक्स्ट का हेडर खराब है या सपोर्ट नहीं होता। | या एनक्रिप्ट केलेल्या मजकुराचा हेडर खराब आहे किंवा सपोर्टेड नाही. |
| `lockFile.service.decryptTextMemory` | Your device ran out of memory while decrypting this text. | इस टेक्स्ट को डिक्रिप्ट करते समय डिवाइस की मेमोरी भर गई। | हा मजकूर डिक्रिप्ट करताना डिवाइसची मेमरी संपली. |
| `lockFile.service.wrongTextPassphrase` | Incorrect passphrase, or this encrypted text has been modified or truncated. | पासफ़्रेज़ ग़लत है, या यह एन्क्रिप्टेड टेक्स्ट अधूरा है या बदल गया है। | पासफ्रेज चुकीचा आहे, किंवा हा एनक्रिप्ट केलेला मजकूर बदलला किंवा अपूर्ण आहे. |
| `emailHeader.title` | Email Header Analyzer | ईमेल हेडर जाँच टूल | ईमेल हेडर तपासणी टूल |
| `emailHeader.description` | Paste email headers or open a .eml file locally to inspect Received hops in order, sender fields, and recorded SPF/DKIM/DMARC results. | Received हॉप्स को क्रम से देखने, भेजने वाले फ़ील्ड और दर्ज SPF/DKIM/DMARC नतीजे पढ़ने के लिए ईमेल हेडर पेस्ट करें या .eml फ़ाइल खोलें। | Received हॉप्स क्रमाने पाहण्यासाठी, प्रेषक फील्ड आणि नोंदवलेले SPF/DKIM/DMARC निकाल वाचण्यासाठी ईमेल हेडर पेस्ट करा किंवा .eml फाइल उघडा. |
| `emailHeader.privacyNote` | Parsed strictly inside your browser memory with zero network or DNS calls. Emails are never uploaded or stored. | बिना किसी नेटवर्क या DNS अनुरोध के सीधे आपके ब्राउज़र की मेमोरी में पढ़ा जाता है। ईमेल कभी अपलोड या सेव नहीं होते। | कोणत्याही नेटवर्क किंवा DNS विनंतीशिवाय थेट तुमच्या ब्राउझर मेमरीमध्येच वाचले जाते. ईमेल कधीही अपलोड किंवा सेव्ह होत नाहीत. |
| `emailHeader.disclaimerStrong` | Cannot verify signatures itself. | यह टूल खुद सिग्नेचर सत्यापित नहीं कर सकता। | हा टूल स्वतः स्वाक्षरींची पडताळणी करू शकत नाही. |
| `emailHeader.disclaimerBeforeCode` | This tool only displays SPF, DKIM, and DMARC results as recorded inside the | यह केवल वही SPF, DKIM और DMARC नतीजे दिखाता है जो मेल सर्वरों ने | हा टूल फक्त मेल सर्व्हर्सनी |
| `emailHeader.disclaimerAfterCode` | headers written by mail servers. It performs no DNS or cryptographic verification, and headers added before your trusted mail server can be forged. | हेडर में पहले से लिखे हैं। यह कोई DNS या क्रिप्टोग्राफ़िक जाँच नहीं करता, और आपके भरोसेमंद मेल सर्वर से पहले जोड़े गए हेडर नकली भी हो सकते हैं। | हेडरमध्ये आधीच नोंदवलेले SPF, DKIM आणि DMARC निकाल दाखवतो. तो कोणतीही DNS किंवा क्रिप्टोग्राफिक पडताळणी करत नाही आणि तुमच्या विश्वसनीय मेल सर्व्हरच्या आधीचे हेडर बनावट असू शकतात. |
| `emailHeader.dropzone.choose` | Open a .eml file (optional) | .eml फ़ाइल खोलें (वैकल्पिक) | .eml फाइल उघडा (ऐच्छिक) |
| `emailHeader.dropzone.hint` | Only the header block at the top of the file is read locally. | फ़ाइल के सबसे ऊपर मौजूद केवल हेडर हिस्सा लोकल स्तर पर पढ़ा जाता है। | फाइलच्या सुरुवातीचा फक्त हेडर भाग लोकली वाचला जातो. |
| `emailHeader.error.readEml` | Could not read that .eml file. | यह .eml फ़ाइल पढ़ी नहीं जा सकी। | ती .eml फाइल वाचता आली नाही. |
| `emailHeader.pasteLabel` | Or paste raw email headers | या कच्चे ईमेल हेडर पेस्ट करें | किंवा कच्चे ईमेल हेडर पेस्ट करा |
| `emailHeader.loadSample` | Load sample headers | नमूना हेडर लोड करें | नमुना हेडर लोड करा |
| `emailHeader.clear` | Clear | साफ़ करें | साफ करा |
| `emailHeader.placeholder` | Paste full email headers here (Received:, From:, Authentication-Results: …) | पूरे ईमेल हेडर यहाँ पेस्ट करें (Received:, From:, Authentication-Results: …) | संपूर्ण ईमेल हेडर इथे पेस्ट करा (Received:, From:, Authentication-Results: …) |
| `emailHeader.noHeadersBefore` | No valid RFC 5322 headers found. Paste lines like | कोई मान्य RFC 5322 हेडर नहीं मिला। इस तरह की लाइनें पेस्ट करें: | कोणतेही वैध RFC 5322 हेडर सापडले नाहीत. अशा ओळी पेस्ट करा: |
| `emailHeader.noHeadersMid` | or open a | या कोई | किंवा एखादी |
| `emailHeader.noHeadersAfter` | file. | फ़ाइल खोलें। | फाइल उघडा. |
| `emailHeader.senderHeading` | Sender & routing fields | भेजने वाले और रूटिंग फ़ील्ड | प्रेषक आणि रूटिंग फील्ड |
| `emailHeader.replyToWarningPrefix` | Heads up: | ध्यान दें: | सावधान: |
| `emailHeader.replyToWarningBeforeReplyTo` | The |  |  |
| `emailHeader.replyToWarningBeforeFrom` | domain differs from the | का डोमेन | चे डोमेन |
| `emailHeader.replyToWarningAfterFrom` | domain. Verify before replying. | के डोमेन से अलग है। जवाब देने से पहले ज़रूर जाँच लें। | च्या डोमेनपेक्षा वेगळे आहे. उत्तर देण्यापूर्वी नक्की तपासा. |
| `emailHeader.authHeading` | SPF / DKIM / DMARC (as recorded in Authentication-Results) | SPF / DKIM / DMARC (Authentication-Results में दर्ज) | SPF / DKIM / DMARC (Authentication-Results मध्ये नोंदवल्याप्रमाणे) |
| `emailHeader.authSubheading` | Reported by receiving mail server headers only — not independently verified by this tool. | केवल प्राप्तकर्ता मेल सर्वर के हेडर से दिखाया गया — इस टूल द्वारा स्वतंत्र रूप से सत्यापित नहीं। | फक्त प्राप्तकर्ता मेल सर्व्हरच्या हेडरमधून नोंदवलेले — या टूलकडून स्वतंत्रपणे तपासलेले नाही. |
| `emailHeader.authNotFound` | not found | नहीं मिला | सापडले नाही |
| `emailHeader.authNoEntry` | No recorded {label} entry in Authentication-Results. | Authentication-Results में {label} की कोई दर्ज जानकारी नहीं मिली। | Authentication-Results मध्ये {label} ची नोंद सापडली नाही. |
| `emailHeader.authRecordedBy` | Recorded by | दर्ज करने वाला सर्वर: | नोंदवणारा सर्व्हर: |
| `emailHeader.hopsHeading` | Received hops ({count}, oldest → newest) | Received हॉप्स ({count}, सबसे पुराना → सबसे नया) | Received हॉप्स ({count}, सर्वात जुना → सर्वात नवीन) |
| `emailHeader.hopsSubheading` | Hop 1 is the earliest recorded server; the last hop is closest to the inbox. | हॉप 1 सबसे शुरुआती दर्ज सर्वर है; आख़िरी हॉप आपके इनबॉक्स के सबसे करीब का सर्वर है। | हॉप 1 हा सर्वात आधी नोंदवलेला सर्व्हर आहे; शेवटचा हॉप इनबॉक्सच्या सर्वात जवळ आहे. |
| `emailHeader.noReceivedBefore` | No | कोई | कोणतेही |
| `emailHeader.noReceivedAfter` | headers found. | हेडर नहीं मिला। | हेडर सापडले नाहीत. |
| `emailHeader.hopLabel` | Hop {num} | हॉप {num} | हॉप {num} |
| `emailHeader.clockSkew` | clock skew | घड़ी अंतर | घड्याळ फरक |
| `emailHeader.noFrom` | (no from) | (from नहीं) | (from नाही) |
| `emailHeader.noBy` | (no by) | (by नहीं) | (by नाही) |
| `emailHeader.ipsLabel` | IPs: {ips} | IP पते: {ips} | IP पत्ते: {ips} |
| `emailHeader.rawReceivedSummary` | Raw Received line | मूल Received लाइन | मूळ Received ओळ |
| `emailHeader.allHeadersSummary` | All parsed headers ({count}) | सभी पढ़े गए हेडर ({count}) | सर्व वाचलेले हेडर ({count}) |
