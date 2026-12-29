# Wave 5 Draft Translations — QR Code Reader (Multi-Image Queue)

> **Draft only — NOT loaded into `src/i18n/dicts/hi/` or `src/i18n/dicts/mr/`.**
> Review by a fluent Hindi/Marathi speaker before copying into the active dictionaries.

| Key | English | Hindi (draft) | Marathi (draft) |
| --- | --- | --- | --- |
| `qrReader.dropzone.chooseMultiple` | Upload one or more QR code images | एक या ज़्यादा QR कोड वाली फ़ोटो चुनें | एक किंवा अधिक QR कोड असलेले फोटो निवडा |
| `qrReader.dropzone.hintMultiple` | Tap to browse or drop JPG, PNG, or WebP screenshots — scanned locally one at a time | JPG, PNG या WebP स्क्रीनशॉट चुनें या यहाँ खींचकर छोड़ें — एक-एक करके लोकल स्कैन होगा | JPG, PNG किंवा WebP स्क्रीनशॉट निवडा किंवा ड्रॅग करा — एक-एक करून लोकली स्कॅन होईल |
| `qrReader.untrustedNote` | Decoded QR text comes from untrusted images. Links are never opened automatically—check every URL before opening it. | QR कोड से मिला टेक्स्ट अविश्वसनीय फ़ोटो से आता है। कोई भी लिंक अपने-आप नहीं खुलता — खोलने से पहले हर URL को ध्यान से जाँचें। | QR कोडमधून मिळालेला मजकूर अविश्वसनीय फोटोमधून येतो. कोणतीही लिंक आपोआप उघडली जात नाही — उघडण्यापूर्वी प्रत्येक URL नीट तपासा. |
| `qrReader.batch.scanningProgress` | Scanning image {done} of {total}… | {total} में से {done} फ़ोटो स्कैन हो रही है… | {total} पैकी {done} फोटो स्कॅन होत आहे… |
| `qrReader.batch.summary` | {found} of {total} image(s) contained a QR code | {total} में से {found} फ़ोटो में QR कोड मिला | {total} पैकी {found} फोटोमध्ये QR कोड सापडला |
| `qrReader.batch.cancel` | Cancel | रद्द करें | रद्द करा |
| `qrReader.batch.cancelledNote` | Scanning cancelled. | स्कैनिंग रद्द कर दी गई। | स्कॅनिंग रद्द केले. |
| `qrReader.batch.statusPending` | Waiting… | प्रतीक्षा में… | प्रतीक्षा करत आहे… |
| `qrReader.batch.statusScanning` | Scanning… | स्कैन हो रहा है… | स्कॅन होत आहे… |
| `qrReader.batch.noCodeFound` | No code found | कोई कोड नहीं मिला | कोणताही कोड सापडला नाही |
| `qrReader.batch.copyAll` | Copy all | सभी कॉपी करें | सर्व कॉपी करा |
| `qrReader.batch.copiedAll` | Copied all | सभी कॉपी हो गए | सर्व कॉपी झाले |
| `qrReader.batch.downloadTxt` | Download .txt | .txt डाउनलोड करें | .txt डाउनलोड करा |
| `qrReader.batch.downloadCsv` | Download .csv | .csv डाउनलोड करें | .csv डाउनलोड करा |
| `qrReader.batch.removeAria` | Remove {name} | {name} हटाएँ | {name} काढा |
| `qrReader.batch.copyAria` | Copy decoded text for {name} | {name} का डिकोड किया टेक्स्ट कॉपी करें | {name} मधील डिकोड केलेला मजकूर कॉपी करा |

## Route Metadata Drafts (`/qr/qr-reader`)

- **Hindi (`staticDescription` draft):** सपोर्ट करने वाले browser में BarcodeDetector की मदद से एक या ज़्यादा फ़ोटो को एक-एक करके या डिवाइस कैमरे से QR कोड स्कैन करें। रिज़ल्ट को कॉपी करें या `.txt`/`.csv` में डाउनलोड करें। कोई लिंक अपने-आप नहीं खुलता और आपकी तस्वीर कभी डिवाइस से बाहर नहीं जाती।
- **Marathi (`staticDescription` draft):** सपोर्ट असलेल्या browser मध्ये BarcodeDetector च्या मदतीने एक किंवा अधिक फोटो एक-एक करून किंवा कॅमेऱ्याने QR कोड स्कॅन करा. निकाल कॉपी करा किंवा `.txt`/`.csv` मध्ये डाउनलोड करा. कोणतीही लिंक आपोआप उघडत नाही आणि फोटो कधीही डिवाइसबाहेर जात नाहीत.
