# Wave 4 Step 2 (`/image/ocr`, `/image/hindi-ocr`, `/image/marathi-ocr`) — Hindi & Marathi Drafts (For Review)

Draft translation table per `TR-2`, `TR-3`, `TR-4`, `TR-5`, and `TR-7`.

> **Pending review (`TR-2`):** New keys currently use English fallback strings inside `src/i18n/dicts/{hi,mr}/ocrAndBg.ts`, and updated EN descriptions / metadata have not overwritten existing `hi/` or `mr/` strings yet. Load these drafts after review.

---

## UI Keys (`src/i18n/dicts/{en,hi,mr}/ocrAndBg.ts`)

| key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `imageOcr.eng.description` | Extract English text from one or more images locally using a single reused Tesseract.js worker. Save one .txt per image (ZIP or separate) or one combined .txt. | एक ही Tesseract.js वर्कर के साथ सीधे ब्राउज़र में एक या ज़्यादा फ़ोटो से English text निकालें। हर फ़ोटो की अलग .txt (ZIP या अलग-अलग) या एक combined .txt सेव करें। | एकाच Tesseract.js वर्करने थेट ब्राउझरमध्ये एक किंवा अनेक फोटोमधून English text काढा. प्रत्येक फोटोची वेगळी .txt (ZIP किंवा स्वतंत्र) किंवा एक एकत्रित .txt सेव्ह करा. |
| `imageOcr.hin.description` | Extract Hindi (Devanagari) text from one or more photos and screenshots locally using a single reused Tesseract.js worker. Save one .txt per image or one combined .txt. | एक ही Tesseract.js वर्कर के साथ एक या ज़्यादा फ़ोटो और स्क्रीनशॉट से हिंदी (देवनागरी) text निकालें। हर फ़ोटो की अलग .txt या एक combined .txt सेव करें। | एकाच Tesseract.js वर्करने एक किंवा अनेक फोटो आणि स्क्रीनशॉटमधून हिंदी (देवनागरी) text काढा. प्रत्येक फोटोची वेगळी .txt किंवा एक एकत्रित .txt सेव्ह करा. |
| `imageOcr.mar.description` | Extract Marathi (Devanagari) text from one or more photos and screenshots locally using a single reused Tesseract.js worker. Save one .txt per image or one combined .txt. | एक ही Tesseract.js वर्कर के साथ एक या ज़्यादा फ़ोटो और स्क्रीनशॉट से मराठी (देवनागरी) text निकालें। हर फ़ोटो की अलग .txt या एक combined .txt सेव करें। | एकाच Tesseract.js वर्करने एक किंवा अनेक फोटो आणि स्क्रीनशॉटमधून मराठी (देवनागरी) text काढा. प्रत्येक फोटोची वेगळी .txt किंवा एक एकत्रित .txt सेव्ह करा. |
| `imageOcr.accuracyWarning` | OCR accuracy varies with image sharpness, contrast, font, and lighting. Review extracted text carefully before using it. | फ़ोटो की स्पष्टता, कंट्रास्ट, फ़ॉन्ट और रोशनी के हिसाब से OCR की सटीकता बदल सकती है। उपयोग करने से पहले निकाला गया text ध्यान से जाँच लें। | फोटोची स्पष्टता, कॉन्ट्रास्ट, फॉन्ट आणि प्रकाशाप्रमाणे OCR ची अचूकता बदलू शकते. वापरण्यापूर्वी काढलेला text काळजीपूर्वक तपासा. |
| `imageOcr.dropzone.choose` | Choose images | फ़ोटो चुनें | फोटो निवडा |
| `imageOcr.dropzone.addMore` | Add more images | और फ़ोटो जोड़ें | आणखी फोटो जोडा |
| `imageOcr.removeAria` | Remove {name} | हटाएँ: {name} | काढा: {name} |
| `imageOcr.workerHint` | Runs in one reused Web Worker using local WASM core (~3.8 MB) and {lang} trained data ({size}) from this host with no CDN calls. Terminated when finished or cancelled. | यह बिना किसी CDN कॉल के इसी साइट से लोकल WASM कोर (~3.8 MB) और {lang} डेटा ({size}) के साथ एक ही Web Worker में चलता है। पूरा होने या रद्द करने पर यह बंद हो जाता है। | हे कोणत्याही CDN कॉलशिवाय याच साइटवरून लोकल WASM कोर (~3.8 MB) आणि {lang} डेटा ({size}) वापरून एकाच Web Worker मध्ये चालते. काम पूर्ण झाल्यावर किंवा रद्द केल्यावर ते बंद केले जाते. |
| `imageOcr.outputModeLabel` | Output format | आउटपुट फ़ॉर्मैट | आउटपुट प्रकार |
| `imageOcr.outputModePerFile` | One .txt per image | हर फ़ोटो के लिए अलग .txt | प्रत्येक फोटोसाठी वेगळी .txt |
| `imageOcr.outputModeCombined` | One combined .txt | सभी का एक combined .txt | सर्वांची एक एकत्रित .txt |
| `imageOcr.outputModeCombinedHint` | Combines extracted text in queue order with a heading for each image. | हर फ़ोटो के हेडिंग के साथ, क्रम के अनुसार सभी का text एक फ़ाइल में जोड़ता है। | प्रत्येक फोटोच्या हेडिंगसह, क्रमानुसार सर्व text एका फाइलमध्ये जोडते. |
| `imageOcr.fileHeadingLine` | === {name} === | === {name} === | === {name} === |
| `imageOcr.outputFilenameLabel` | Output filename | आउटपुट फ़ाइल का नाम | आउटपुट फाइलचे नाव |
| `imageOcr.outputFilenamePlaceholder` | ocr-text | ocr-text | ocr-text |
| `imageOcr.statusPending` | Ready | तैयार | तयार |
| `imageOcr.statusProcessing` | Reading… | पढ़ा जा रहा है… | वाचत आहे… |
| `imageOcr.statusProcessingPct` | Reading ({pct}%)… | पढ़ा जा रहा है ({pct}%)… | वाचत आहे ({pct}%)… |
| `imageOcr.statusDone` | Done | हो गया | पूर्ण |
| `imageOcr.statusNoTextBadge` | No text | text नहीं | text नाही |
| `imageOcr.statusFailed` | Failed | विफल | अयशस्वी |
| `imageOcr.statusImageStep` | Image {done} of {total} — {step} | फ़ोटो {done} / {total} — {step} | फोटो {done} / {total} — {step} |
| `imageOcr.actionRunMany` | Extract text ({count} images) | text निकालें ({count} फ़ोटो) | text काढा ({count} फोटो) |
| `imageOcr.statusSingleReady` | Text extracted and ready to copy or download | text निकल गया, कॉपी या डाउनलोड के लिए तैयार | text काढले गेले, कॉपी किंवा डाउनलोडसाठी तयार |
| `imageOcr.statusCombinedReady` | Combined text from {count} images into one .txt | {count} फ़ोटो का text एक .txt में जुड़ गया | {count} फोटोमधील text एका .txt मध्ये जोडले |
| `imageOcr.statusBatchReady` | Extracted {count} images — ready as ZIP or separate downloads | {count} फ़ोटो से text निकल गया — ZIP या अलग-अलग डाउनलोड के लिए तैयार | {count} फोटोमधून text काढले — ZIP किंवा स्वतंत्र डाउनलोडसाठी तयार |
| `imageOcr.statusPartialReady` | Extracted {succeeded} of {total} images | {total} में से {succeeded} फ़ोटो से text निकला | {total} पैकी {succeeded} फोटोमधून text काढले |
| `imageOcr.errorAllFailed` | Could not extract text from any of the selected images. | चुनी गई किसी भी फ़ोटो से text नहीं निकाला जा सका। | निवडलेल्या कोणत्याही फोटोमधून text काढता आले नाही. |
| `imageOcr.errorNoTextAll` | No readable {lang} text was detected in any of the selected images. | चुनी गई किसी भी फ़ोटो में पढ़ने लायक {lang} text नहीं मिला। | निवडलेल्या कोणत्याही फोटोमध्ये वाचता येणारे {lang} text आढळले नाही. |
| `imageOcr.itemNoTextError` | No readable text detected. | पढ़ने लायक text नहीं मिला। | वाचता येण्याजोगे text आढळले नाही. |
| `imageOcr.noTextBatchOne` | 1 image had no readable {lang} text and was excluded from downloads. | 1 फ़ोटो में पढ़ने लायक {lang} text नहीं मिला, इसलिए उसे डाउनलोड से हटाया गया। | 1 फोटोमध्ये वाचता येण्याजोगे {lang} text आढळले नाही, म्हणून तो डाउनलोडमधून वगळला. |
| `imageOcr.noTextBatchMany` | {count} images had no readable {lang} text and were excluded from downloads. | {count} फ़ोटो में पढ़ने लायक {lang} text नहीं मिला, इसलिए उन्हें डाउनलोड से हटाया गया। | {count} फोटोमध्ये वाचता येण्याजोगे {lang} text आढळले नाही, म्हणून ते डाउनलोडमधून वगळले. |
| `imageOcr.batchFilesLabel` | text files | text फ़ाइलें | text फाइल्स |
| `imageOcr.combinedSummaryLabel` | Combined from {count} images | {count} फ़ोटो से जोड़ा गया | {count} फोटोमधून एकत्रित |
| `imageOcr.avgConfidence` | {confidence}% avg confidence | {confidence}% औसत सटीकता | {confidence}% सरासरी अचूकता |

---

## Route Metadata & SEO Drafts (`src/routeMeta/image/convert.ts`)

| route | field | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- | --- |
| `/image/ocr` | `description` | Copy English text out of one or more screenshots, photos, or document pictures. | एक या ज़्यादा स्क्रीनशॉट या फ़ोटो से English text निकालें। | एक किंवा अनेक स्क्रीनशॉट किंवा फोटोमधून English text काढा. |
| `/image/ocr` | `seoDescription` | Extract English text from one or more screenshots and photos locally with Tesseract.js. Save one .txt per image (ZIP/separate) or one combined .txt. | एक या ज़्यादा फ़ोटो से English text निकालें। अलग .txt (ZIP या अलग-अलग) या एक combined .txt सेव करें — बिना upload के। | एक किंवा अनेक फोटोमधून English text काढा. वेगळ्या .txt (ZIP किंवा स्वतंत्र) किंवा एक एकत्रित .txt सेव्ह करा — अपलोडशिवाय. |
| `/image/ocr` | `staticDescription` | Copy English text out of one or more images, photos, and screenshots locally in your browser using a single reused OCR worker. Save one .txt per image (as a ZIP or separate downloads) or one combined .txt with zero server or CDN calls. Accuracy varies with image quality. | एक ही लोकल OCR वर्कर से एक या ज़्यादा फ़ोटो से English text निकालें। हर फ़ोटो की अलग .txt (ZIP या अलग-अलग) या एक combined .txt सेव करें — बिना सर्वर या CDN के। सटीकता फ़ोटो की स्पष्टता पर निर्भर करती है। | एकाच लोकल OCR वर्करने एक किंवा अनेक फोटोमधून English text काढा. वेगळ्या .txt (ZIP किंवा स्वतंत्र) किंवा एक एकत्रित .txt सेव्ह करा — सर्व्हर किंवा CDN शिवाय. अचूकता फोटोच्या स्पष्टतेवर अवलंबून असते. |
| `/image/hindi-ocr` | `description` | Extract Hindi (हिन्दी) text from one or more photos, scans, or screenshots. | एक या ज़्यादा फ़ोटो, स्कैन या स्क्रीनशॉट से हिंदी (हिन्दी) text निकालें। | एक किंवा अनेक फोटो, स्कॅन किंवा स्क्रीनशॉटमधून हिंदी (हिन्दी) text काढा. |
| `/image/hindi-ocr` | `seoDescription` | Extract Hindi (Devanagari) text from one or more photos and screenshots locally with Tesseract.js. Save separate .txt/ZIP or one combined .txt. | एक या ज़्यादा फ़ोटो से हिंदी (देवनागरी) text निकालें। अलग .txt/ZIP या एक combined .txt सेव करें — बिना upload के। | एक किंवा अनेक फोटोमधून हिंदी (देवनागरी) text काढा. वेगळ्या .txt/ZIP किंवा एक एकत्रित .txt सेव्ह करा — अपलोडशिवाय. |
| `/image/hindi-ocr` | `staticDescription` | Extract Hindi (हिन्दी / Devanagari) text from one or more photos, scanned pages, and screenshots right inside your browser using a single reused OCR worker. Save one .txt per image (ZIP or separate) or one combined .txt with zero server or CDN calls. Accuracy varies with image quality. | एक ही लोकल OCR वर्कर से एक या ज़्यादा फ़ोटो व स्क्रीनशॉट से हिंदी (देवनागरी) text निकालें। हर फ़ोटो की अलग .txt (ZIP या अलग-अलग) या एक combined .txt सेव करें — बिना सर्वर या CDN के। | एकाच लोकल OCR वर्करने एक किंवा अनेक फोटो व स्क्रीनशॉटमधून हिंदी (देवनागरी) text काढा. वेगळ्या .txt (ZIP किंवा स्वतंत्र) किंवा एक एकत्रित .txt सेव्ह करा — सर्व्हर किंवा CDN शिवाय. |
| `/image/marathi-ocr` | `description` | Extract Marathi (मराठी) text from one or more photos, scans, or screenshots. | एक या ज़्यादा फ़ोटो, स्कैन या स्क्रीनशॉट से मराठी (मराठी) text निकालें। | एक किंवा अनेक फोटो, स्कॅन किंवा स्क्रीनशॉटमधून मराठी (देवनागरी) text काढा. |
| `/image/marathi-ocr` | `seoDescription` | Extract Marathi (Devanagari) text from one or more photos and screenshots locally with Tesseract.js. Save separate .txt/ZIP or one combined .txt. | एक या ज़्यादा फ़ोटो से मराठी (देवनागरी) text निकालें। अलग .txt/ZIP या एक combined .txt सेव करें — बिना upload के। | एक किंवा अनेक फोटोमधून मराठी (देवनागरी) text काढा. वेगळ्या .txt/ZIP किंवा एक एकत्रित .txt सेव्ह करा — अपलोडशिवाय. |
| `/image/marathi-ocr` | `staticDescription` | Extract Marathi (मराठी / Devanagari) text from one or more photos, scanned pages, and screenshots right inside your browser using a single reused OCR worker. Save one .txt per image (ZIP or separate) or one combined .txt with zero server or CDN calls. Accuracy varies with image quality. | एक ही लोकल OCR वर्कर से एक या ज़्यादा फ़ोटो व स्क्रीनशॉट से मराठी (देवनागरी) text निकालें। हर फ़ोटो की अलग .txt (ZIP या अलग-अलग) या एक combined .txt सेव करें — बिना सर्वर या CDN के। | एकाच लोकल OCR वर्करने एक किंवा अनेक फोटो व स्क्रीनशॉटमधून मराठी (देवनागरी) text काढा. वेगळ्या .txt (ZIP किंवा स्वतंत्र) किंवा एक एकत्रित .txt सेव्ह करा — सर्व्हर किंवा CDN शिवाय. |
