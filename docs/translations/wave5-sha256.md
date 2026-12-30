# Wave 5 — SHA-256 Multi-File Checksum Mode (Hindi & Marathi drafts)

Status: **Draft — NOT loaded into `src/i18n/dicts/hi/` or `src/i18n/dicts/mr/`.** Review before copying into the active dictionaries.

| Key | Hindi (hi) | Marathi (mr) |
| --- | --- | --- |
| `sha256.mode.multi` | कई फ़ाइलें | अनेक फाइल्स |
| `sha256.multi.memoryNote` | आपका ब्राउज़र हर फ़ाइल को पूरी तरह डिवाइस की मेमोरी में लोड करता है (स्ट्रीम नहीं करता), एक बार में एक फ़ाइल हैश करता है, और बहुत बड़ी फ़ाइलों पर फ़ोन में धीमा या फेल हो सकता है। | तुमचा ब्राउझर प्रत्येक फाइल पूर्णपणे डिव्हाइसच्या मेमरीमध्ये लोड करतो (स्ट्रीम करत नाही), एकावेळी एकच फाइल हॅश करतो, आणि खूप मोठ्या फाइल्ससाठी फोनवर हळू किंवा फेल होऊ शकतो. |
| `sha256.multi.dropzoneChoose` | हैश निकालने के लिए एक या अधिक फ़ाइलें चुनें | हॅश काढण्यासाठी एक किंवा अधिक फाइल्स निवडा |
| `sha256.multi.dropzoneHint` | कोई भी फ़ाइल प्रकार · crypto.subtle.digest से एक-एक करके लोकल हैशिंग | कोणतीही फाइल · crypto.subtle.digest ने एकावेळी एक लोकल हॅशिंग |
| `sha256.multi.hashingProgress` | फ़ाइल {done} / {total} हैश की जा रही है… | फाइल {done} / {total} हॅश करत आहे… |
| `sha256.multi.cancel` | रद्द करें | रद्द करा |
| `sha256.multi.cancelledNote` | हैशिंग रद्द की गई। बाकी फ़ाइलें अभी कतार में हैं। | हॅशिंग रद्द केले. उरलेल्या फाइल्स अजून रांगेत आहेत. |
| `sha256.multi.hashRemaining` | बाकी फ़ाइलें हैश करें | उरलेल्या फाइल्स हॅश करा |
| `sha256.multi.hashedCount` | {done} / {total} हैश हुईं | {done} / {total} हॅश झाल्या |
| `sha256.multi.copyList` | सूची कॉपी करें | यादी कॉपी करा |
| `sha256.multi.copiedList` | कॉपी हो गया | कॉपी झाले |
| `sha256.multi.downloadList` | checksums.sha256 डाउनलोड करें | checksums.sha256 डाउनलोड करा |
| `sha256.multi.colName` | फ़ाइल | फाइल |
| `sha256.multi.colSize` | आकार | आकार |
| `sha256.multi.colHash` | SHA-256 | SHA-256 |
| `sha256.multi.colVerify` | जाँच | तपासणी |
| `sha256.multi.colActions` | क्रियाएँ | कृती |
| `sha256.multi.statusPending` | प्रतीक्षा में… | प्रतीक्षेत… |
| `sha256.multi.statusHashing` | हैश हो रहा है… | हॅश होत आहे… |
| `sha256.multi.largeWarning` | 250 MB से बड़ी — पूरी फ़ाइल मेमोरी में लोड होती है और फ़ोन पर फेल हो सकती है। | 250 MB पेक्षा मोठी — संपूर्ण फाइल मेमरीमध्ये लोड होते आणि फोनवर फेल होऊ शकते. |
| `sha256.multi.copyRowAria` | {name} का SHA-256 हैश कॉपी करें | {name} चा SHA-256 हॅश कॉपी करा |
| `sha256.multi.removeRowAria` | {name} हटाएँ | {name} काढा |
| `sha256.multi.match` | मिलान (Match) | जुळते (Match) |
| `sha256.multi.different` | अलग (Different) | वेगळे (Different) |
| `sha256.multi.notInList` | सूची में नहीं | यादीत नाही |
| `sha256.multi.verifyLabel` | पेस्ट की गई चेकसम सूची से जाँचें (वैकल्पिक) | पेस्ट केलेल्या चेकसम यादीशी तपासा (ऐच्छिक) |
| `sha256.multi.verifyPlaceholder` | checksums.sha256 की पंक्तियाँ पेस्ट करें, जैसे:\ne3b0c442…  report.pdf | checksums.sha256 मधील ओळी पेस्ट करा, उदा.:\ne3b0c442…  report.pdf |
| `sha256.multi.verifyParsed` | {count} सही चेकसम पंक्ति(याँ) मिलीं। | {count} वैध चेकसम ओळ(ओळी) सापडल्या. |
| `sha256.multi.verifyInvalidLines` | {count} पंक्ति(याँ) छोड़ दी गईं (64-अक्षर हेक्स और फ़ाइल नाम अपेक्षित)। | {count} ओळ(ओळी) वगळल्या (64-अक्षरी हेक्स आणि फाइल नाव अपेक्षित). |
| `sha256.multi.verifySummary` | {match} मिलान · {different} अलग · {missing} सूची में नहीं | {match} जुळतात · {different} वेगळे · {missing} यादीत नाही |
| `sha256.multi.emptyHint` | SHA-256 तालिका और checksums.sha256 सूची बनाने के लिए ऊपर फ़ाइलें जोड़ें। | SHA-256 तक्ता आणि checksums.sha256 यादी तयार करण्यासाठी वर फाइल्स जोडा. |
| `sha256.multi.downloadReady` | प्रारूप: प्रति पंक्ति "hash  filename" (sha256sum अनुकूल)। | फॉरमॅट: प्रत्येक ओळीला "hash  filename" (sha256sum सुसंगत). |
