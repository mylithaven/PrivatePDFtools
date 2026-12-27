# Phase 4 Batch 4B — Guide Translation Review Table

> **Status (`TR-2`):** Loaded into `src/guides/articles/{hi,mr}/`, `src/guides/meta.ts`, `src/guides/guideContent.ts`, `src/guides/loadGuide.ts`, `src/i18n/hiSeo.ts`, and `src/i18n/mrSeo.ts`. **Marathi (`mr`) copy is queued for native Marathi reader review (`TR-2`).**  
> **Scope:** Final 5 workflow guides — brings translated guides to **13 / 13 (100%)**, tools to **67 / 67 (100%)**, and indexable sitemap URLs to **273** (`91` en, `91` hi, `91` mr — **100% parity**).  
> **Dictionary keys:** No new `en`/`hi`/`mr` dictionary keys added (remains `2,401` keys).  
> **Verified facts (`TR-7`):** Exact UI labels (`मॉडल डाउनलोड करें`/`मॉडेल डाउनलोड करा`, `PNG डाउनलोड करें`/`PNG डाउनलोड करा`), `pdf-lib` local merging, Developer Tools `Network` tab & Wi-Fi/Airplane Mode check, EXIF metadata vs visible landmarks, `.docx` supported / `.doc` unsupported & layout limits, MODNet local model (~6.6 MB model + ~14–17 MB runtime, 1024 px max resize, WebGPU/WASM, no Hugging Face/CDN fetch), QR sizes (256/512/768/1024 px), error correction levels (L/M/Q/H), and `BarcodeDetector` browser support match English source.

## SEO Metadata & Guide Card Copy

| Guide / Field | English (`en`) | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `/guides/merge-pdfs-without-uploading` `seoTitle` | How to Merge PDFs Without Uploading \| Private Toolkit | बिना अपलोड किए PDF कैसे जोड़ें \| Private Toolkit | अपलोड न करता PDF कशा जोडाव्यात \| Private Toolkit |
| `/guides/merge-pdfs-without-uploading` `seoDescription` | Combine multiple PDF files directly in your browser without sending them to a server. Clear steps, privacy checks, and practical limits. | बिना किसी server पर upload किए सीधे अपने browser में कई PDF फ़ाइलें जोड़ें। आसान चरण, प्राइवेसी जाँच और व्यावहारिक सीमाएँ। | कोणत्याही server वर upload न करता थेट तुमच्या browser मध्ये अनेक PDF फाइल्स जोडा. सोप्या पायऱ्या, प्रायव्हसी तपासणी व मर्यादा. |
| `/guides/merge-pdfs-without-uploading` `title` | How to merge PDFs without uploading them | बिना upload किए PDF कैसे जोड़ें | Upload न करता PDF कशा जोडाव्यात |
| `/guides/merge-pdfs-without-uploading` `summary` | Combine contracts, receipts, or study notes inside your browser memory so the files never leave your device. | कॉन्ट्रैक्ट, रसीद या स्टडी नोट्स को सीधे browser मेमोरी में जोड़ें ताकि फ़ाइलें कभी आपके डिवाइस से बाहर न जाएँ। | करार, पावत्या किंवा अभ्यासाच्या नोट्स थेट browser मेमरीमध्ये जोडा म्हणजे फाइल्स तुमच्या डिवाइसबाहेर जाणार नाहीत. |
| `/guides/merge-pdfs-without-uploading` `toolLabel` | Open Merge PDF | Merge PDF खोलें | Merge PDF उघडा |
| `/guides/remove-photo-location-gps` `seoTitle` | How to Remove Photo GPS Location Data \| Private Toolkit | फ़ोटो की GPS लोकेशन कैसे हटाएँ \| Private Toolkit | फोटोची GPS लोकेशन कशी काढावी \| Private Toolkit |
| `/guides/remove-photo-location-gps` `seoDescription` | Inspect and strip hidden GPS coordinates and camera EXIF metadata from photos locally in your browser before sharing online. | ऑनलाइन शेयर करने से पहले सीधे browser में फ़ोटो से छुपी GPS लोकेशन और कैमरा EXIF जानकारी देखें और हटाएँ। बिना upload के। | ऑनलाइन शेअर करण्यापूर्वी थेट browser मध्ये फोटोमधील लपलेली GPS लोकेशन व कॅमेरा EXIF माहिती पहा आणि काढा. अपलोडशिवाय. |
| `/guides/remove-photo-location-gps` `title` | How to remove a photo's location (GPS) data | फ़ोटो की लोकेशन (GPS) डेटा कैसे हटाएँ | फोटोमधील लोकेशन (GPS) डेटा कसा काढावा |
| `/guides/remove-photo-location-gps` `summary` | Check for hidden GPS coordinates and camera details inside your photos, then remove them locally before sharing. | फ़ोटो के अंदर छुपी GPS लोकेशन और कैमरा जानकारी जाँचें, फिर शेयर करने से पहले उसे लोकल तरीके से हटा दें। | फोटोमध्ये लपलेले GPS कोऑर्डिनेट्स आणि कॅमेऱ्याची माहिती तपासा, आणि शेअर करण्यापूर्वी ती लोकल पद्धतीने काढा. |
| `/guides/remove-photo-location-gps` `toolLabel` | Open Remove Photo Location & Info | Remove Photo Location & Info खोलें | Remove Photo Location & Info उघडा |
| `/guides/convert-word-to-pdf-offline` `seoTitle` | How to Convert Word to PDF Offline \| Private Toolkit | Word को PDF में ऑफ़लाइन बदलें \| Private Toolkit | Word चे PDF मध्ये ऑफलाइन रूपांतर \| Private Toolkit |
| `/guides/convert-word-to-pdf-offline` `seoDescription` | Turn .docx Word documents into PDFs locally in your browser with no uploads. Know what formatting works well and what can differ. | बिना upload किए सीधे browser में .docx Word फ़ाइलों को PDF बनाएँ। जानें कि कौन-सा लेआउट सही रहता है और कहाँ अंतर आ सकता है। | Upload न करता थेट browser मध्ये .docx Word फाइल्सचे PDF करा. कोणते लेआउट चांगले दिसते आणि कुठे बदल होऊ शकतो ते जाणा. |
| `/guides/convert-word-to-pdf-offline` `title` | How to convert Word to PDF offline | Word को PDF में ऑफ़लाइन कैसे बदलें | Word चे PDF मध्ये ऑफलाइन रूपांतर कसे करावे |
| `/guides/convert-word-to-pdf-offline` `summary` | Convert .docx files into PDFs right inside your browser without sending documents to an online converter, with honest layout notes. | दस्तावेज़ को किसी ऑनलाइन कन्वर्टर पर भेजे बिना browser में ही .docx फ़ाइल को PDF बनाएँ, ईमानदार लेआउट जानकारी के साथ। | कागदपत्र कोणत्याही ऑनलाइन कन्व्हर्टरवर न पाठवता browser मध्येच .docx फाइलचे PDF करा, स्पष्ट लेआउट टिप्ससह. |
| `/guides/convert-word-to-pdf-offline` `toolLabel` | Open Word to PDF | Word to PDF खोलें | Word to PDF उघडा |
| `/guides/remove-background-from-photo` `seoTitle` | How to Remove Photo Background Locally \| Private Toolkit | फ़ोटो का बैकग्राउंड लोकल हटाएँ \| Private Toolkit | फोटोचा background लोकल काढा \| Private Toolkit |
| `/guides/remove-background-from-photo` `seoDescription` | Cut out portrait backgrounds directly in your browser using a locally cached AI model. No uploads, clear size notice, and honest limits. | लोकल कैश्ड AI मॉडल से सीधे browser में पोर्ट्रेट फ़ोटो का बैकग्राउंड हटाएँ। बिना upload, साफ़ साइज़ जानकारी और ईमानदार सीमाएँ। | लोकल कॅश्ड AI मॉडेलने थेट browser मध्ये पोर्ट्रेट फोटोचा background काढा. अपलोड नाही, स्पष्ट साइज माहिती व महत्त्वाच्या मर्यादा. |
| `/guides/remove-background-from-photo` `title` | How to remove a background from a photo | फ़ोटो का बैकग्राउंड कैसे हटाएँ | फोटोचा background कसा काढावा |
| `/guides/remove-background-from-photo` `summary` | Create transparent PNG cutouts from portraits right on your device using a self-hosted model—no cloud uploads required. | क्लाउड upload के बिना, इसी साइट पर रखे गए मॉडल की मदद से अपने डिवाइस पर ही पोर्ट्रेट फ़ोटो से पारदर्शी PNG कटआउट बनाएँ। | क्लाउड upload शिवाय याच साइटवर ठेवलेल्या मॉडेलने तुमच्या डिवाइसवरच पोर्ट्रेट फोटोंचा पारदर्शक PNG कटआउट बनवा. |
| `/guides/remove-background-from-photo` `toolLabel` | Open Remove Background | Remove Background खोलें | Remove Background उघडा |
| `/guides/create-and-scan-qr-codes-privately` `seoTitle` | Create and Scan QR Codes Privately \| Private Toolkit | निजी तौर पर QR कोड बनाएँ व स्कैन करें \| Private Toolkit | खाजगीपणे QR कोड बनवा व स्कॅन करा \| Private Toolkit |
| `/guides/create-and-scan-qr-codes-privately` `seoDescription` | Generate PNG QR codes with no tracking redirects and scan QR images or camera frames directly on your device. | बिना ट्रैकिंग रीडायरेक्ट वाले PNG QR कोड बनाएँ और सीधे अपने डिवाइस पर फ़ोटो या कैमरे से QR कोड स्कैन करें। | ट्रॅकिंग रीडायरेक्टशिवाय PNG QR कोड बनवा आणि थेट तुमच्या डिवाइसवर फोटो किंवा कॅमेऱ्याने QR कोड स्कॅन करा. |
| `/guides/create-and-scan-qr-codes-privately` `title` | How to create and scan QR codes privately in your browser | अपने browser में निजी तौर पर QR कोड कैसे बनाएँ और स्कैन करें | तुमच्या browser मध्ये खाजगीपणे QR कोड कसा बनवावा व स्कॅन करावा |
| `/guides/create-and-scan-qr-codes-privately` `summary` | Make static QR codes with QR Code Generator and decode QR images or live camera feeds with QR Code Reader—all locally with no tracking or expiry. | QR Code Generator से बिना ट्रैकिंग या एक्सपायरी वाले स्टैटिक QR कोड बनाएँ और QR Code Reader से फ़ोटो या लाइव कैमरे से स्कैन करें। | QR Code Generator ने ट्रॅकिंग किंवा एक्सपायरीशिवाय स्टॅटिक QR कोड बनवा आणि QR Code Reader ने फोटो किंवा लाइव कॅमेऱ्याने स्कॅन करा. |
| `/guides/create-and-scan-qr-codes-privately` `toolLabel` | Open QR Code Generator | QR Code Generator खोलें | QR Code Generator उघडा |

## Section Headings Summary

| Guide | Section | English (`en`) | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- | --- |
| `merge-pdfs-without-uploading` | 2 | Steps to merge PDFs locally | लोकल तरीके से PDF जोड़ने के चरण | लोकल पद्धतीने PDF जोडण्याच्या पायऱ्या |
| `merge-pdfs-without-uploading` | 3 | How to verify nothing was uploaded | खुद कैसे जाँचें कि कुछ upload नहीं हुआ | काहीही upload झाले नाही हे स्वतः कसे तपासावे |
| `merge-pdfs-without-uploading` | 4 | Practical limits to keep in mind | ध्यान रखने लायक व्यावहारिक सीमाएँ | लक्षात ठेवण्याच्या व्यावहारिक मर्यादा |
| `remove-photo-location-gps` | 2 | Steps to inspect and clean a photo locally | लोकल तरीके से फ़ोटो जाँचने और साफ़ करने के चरण | लोकल पद्धतीने फोटो तपासण्याच्या आणि स्वच्छ करण्याच्या पायऱ्या |
| `remove-photo-location-gps` | 3 | What stripping metadata removes—and what it does not | मेटाडेटा हटाने से क्या हटता है — और क्या नहीं | मेटाडेटा काढल्यावर काय निघते — आणि काय नाही |
| `remove-photo-location-gps` | 4 | Preventing GPS tags on future photos | आने वाली फ़ोटो में GPS टैग कैसे रोकें | पुढील फोटोंवर GPS टॅग कसे रोखावेत |
| `convert-word-to-pdf-offline` | 2 | Steps to convert a .docx file in your browser | Browser में .docx file बदलने के चरण | Browser मध्ये .docx file रूपांतरित करण्याच्या पायऱ्या |
| `convert-word-to-pdf-offline` | 3 | Honest limitations of browser-only conversion | केवल browser कन्वर्ज़न की ईमानदार सीमाएँ | फक्त browser रूपांतरणाच्या मर्यादा |
| `convert-word-to-pdf-offline` | 4 | When to use another option | दूसरा विकल्प कब चुनें | दुसरा पर्याय कधी वापरावा |
| `remove-background-from-photo` | 2 | What to expect on first use | पहली बार इस्तेमाल पर क्या उम्मीद रखें | पहिल्यांदा वापरताना काय अपेक्षा ठेवावी |
| `remove-background-from-photo` | 3 | Steps to cut out a portrait | पोर्ट्रेट कटआउट निकालने के चरण | पोर्ट्रेट कटआउट काढण्याच्या पायऱ्या |
| `remove-background-from-photo` | 4 | Honest limits | ईमानदार सीमाएँ | महत्त्वाच्या मर्यादा |
| `create-and-scan-qr-codes-privately` | 2 | How to create a QR code | QR कोड कैसे बनाएँ | QR कोड कसा बनवावा |
| `create-and-scan-qr-codes-privately` | 3 | How to scan a QR code | QR कोड कैसे स्कैन करें | QR कोड कसा स्कॅन करावा |
| `create-and-scan-qr-codes-privately` | 4 | Honest limits and browser support | ईमानदार सीमाएँ और browser सपोर्ट | महत्त्वाच्या मर्यादा आणि browser सपोर्ट |

## Search Keywords Added (`src/guides/meta.ts`)

| Guide | Hindi Keywords (`hi.keywords`) | Marathi Keywords (`mr.keywords`) |
| --- | --- | --- |
| `merge-pdfs-without-uploading` | `bina upload kiye pdf merge kaise kare`, `offline pdf kaise jode browser me`, `private pdf merge hindi`, `pdf join without upload` | `upload na karta pdf merge kashi karavi`, `offline pdf jodaychi paddhat`, `private pdf merge marathi`, `pdf ekatra kashi karavi` |
| `remove-photo-location-gps` | `photo se gps location kaise hataye`, `photo exif data remove hindi`, `remove photo metadata browser`, `tasveer ki location kaise hataye` | `photo madhun gps location kashi kadhavi`, `photo exif data remove marathi`, `photo metadata kasa kadhaycha`, `photo location data remove offline` |
| `convert-word-to-pdf-offline` | `word to pdf offline kaise kare`, `docx to pdf bina upload`, `word file pdf kaise banaye hindi`, `local word to pdf browser` | `word to pdf offline marathi`, `docx to pdf upload shivay`, `word file pdf kashi banvaychi`, `local word to pdf converter` |
| `remove-background-from-photo` | `photo ka background kaise hataye`, `background remove bina upload ke`, `offline ai background remover hindi`, `transparent png photo kaise banaye` | `photo cha background kasa kadhava`, `background remove offline marathi`, `ai background remover bina upload`, `transparent png photo marathi` |
| `create-and-scan-qr-codes-privately` | `qr code kaise banaye offline`, `qr code scan kaise kare browser me`, `private qr generator hindi`, `no tracking qr code png` | `qr code kasa banvaycha offline`, `qr code scan kasa karava marathi`, `private qr code generator marathi`, `no tracking qr code png` |

## Source Files Created / Updated
- `src/guides/articles/hi/{merge-pdfs-without-uploading,remove-photo-location-gps,convert-word-to-pdf-offline,remove-background-from-photo,create-and-scan-qr-codes-privately}.ts`
- `src/guides/articles/mr/{merge-pdfs-without-uploading,remove-photo-location-gps,convert-word-to-pdf-offline,remove-background-from-photo,create-and-scan-qr-codes-privately}.ts`
- `src/guides/guideContent.ts`, `src/guides/loadGuide.ts`, `src/guides/meta.ts`
- `src/i18n/hiSeo.ts`, `src/i18n/mrSeo.ts`, `src/i18n/seo.test.ts`
