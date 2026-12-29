# Wave 4 — PDF OCR (multi-PDF queue)

Pending Hindi (`hi`) and Marathi (`mr`) translation drafts for `/pdf/ocr`, `/pdf/hindi-ocr`, and `/pdf/marathi-ocr`.
Do NOT load into `src/i18n/dicts/{hi,mr}/ocrAndBg.ts` until reviewed.

## Updated existing keys

| Key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `pdfOcr.eng.description` | Extract English text from one or more scanned PDFs page by page locally using one reused Tesseract.js worker. | एक या अधिक स्कैन PDF से एक ही Tesseract.js वर्कर की मदद से पेज-दर-पेज English text स्थानीय रूप से निकालें। | एकापेक्षा जास्त स्कॅन PDF मधून एकाच Tesseract.js वर्करच्या मदतीने पान-दर-पान English text स्थानिक पातळीवर काढा. |
| `pdfOcr.hin.description` | Extract Hindi (Devanagari) text from one or more scanned PDFs page by page locally using one reused Tesseract.js worker. | एक या अधिक स्कैन PDF से एक ही Tesseract.js वर्कर की मदद से पेज-दर-पेज हिंदी (देवनागरी) text स्थानीय रूप से निकालें। | एकापेक्षा जास्त स्कॅन PDF मधून एकाच Tesseract.js वर्करच्या मदतीने पान-दर-पान हिंदी (देवनागरी) text स्थानिक पातळीवर काढा. |
| `pdfOcr.mar.description` | Extract Marathi (Devanagari) text from one or more scanned PDFs page by page locally using one reused Tesseract.js worker. | एक या अधिक स्कैन PDF से एक ही Tesseract.js वर्कर की मदद से पेज-दर-पेज मराठी (देवनागरी) text स्थानीय रूप से निकालें। | एकापेक्षा जास्त स्कॅन PDF मधून एकाच Tesseract.js वर्करच्या मदतीने पान-दर-पान मराठी (देवनागरी) text स्थानिक पातळीवर काढा. |
| `pdfOcr.dropzone.choose` | Choose scanned PDFs | स्कैन PDF चुनें | स्कॅन PDF निवडा |
| `pdfOcr.dropzone.hint` | Tap to browse or drag and drop one or more scanned PDFs | एक या अधिक स्कैन PDF चुनने के लिए टैप करें या यहाँ खींचकर छोड़ें | एक किंवा जास्त स्कॅन PDF निवडण्यासाठी टॅप करा किंवा इथे ड्रॅग करून सोडा |
| `pdfOcr.workerHint` | Pages are rendered and recognized one at a time in {lang} using one reused local OCR worker (no uploads). Terminated when finished or cancelled. | एक ही लोकल OCR वर्कर की मदद से पेज एक-एक करके {lang} में पढ़े जाते हैं (कोई अपलोड नहीं)। काम पूरा होने या रद्द करने पर वर्कर बंद कर दिया जाता है। | एकाच लोकल OCR वर्करच्या मदतीने पाने एक-एक करून {lang} मध्ये वाचली जातात (अपलोड नाही). काम पूर्ण झाल्यावर किंवा रद्द केल्यावर वर्कर बंद केला जातो. |

## New keys

| Key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `pdfOcr.accuracyWarning` | OCR accuracy varies with scan sharpness, contrast, font, and lighting. Review extracted text carefully. | स्कैन की स्पष्टता, कंट्रास्ट, फ़ॉन्ट और रोशनी के अनुसार OCR सटीकता बदल सकती है। निकाला गया text ध्यान से जाँचें। | स्कॅनची स्पष्टता, कॉन्ट्रास्ट, फॉन्ट आणि प्रकाशाप्रमाणे OCR अचूकता बदलू शकते. काढलेले text काळजीपूर्वक तपासा. |
| `pdfOcr.dropzone.addMore` | Add more PDFs | और PDF जोड़ें | आणखी PDF जोडा |
| `pdfOcr.removeAria` | Remove {name} | {name} हटाएँ | {name} काढा |
| `pdfOcr.largePdfWarning` | {count} pages — OCR on PDFs over 30 pages can be slow and use a lot of memory on phones. | {count} पेज — 30 से ज़्यादा पेज वाली PDF पर OCR फ़ोन में धीमा चल सकता है और ज़्यादा मेमोरी ले सकता है। | {count} पाने — 30 पेक्षा जास्त पाने असलेल्या PDF वर OCR फोनवर हळू चालू शकतो आणि जास्त मेमरी वापरू शकतो. |
| `pdfOcr.largePdfBatchWarning` | One or more PDFs exceed 30 pages. OCR can be slow on phones — consider 150 DPI or running fewer files at a time. | एक या अधिक PDF में 30 से ज़्यादा पेज हैं। फ़ोन पर OCR धीमा हो सकता है — 150 DPI चुनें या एक बार में कम फ़ाइलें चलाएँ। | एक किंवा जास्त PDF मध्ये 30 पेक्षा जास्त पाने आहेत. फोनवर OCR हळू होऊ शकतो — 150 DPI निवडा किंवा एका वेळी कमी फाइल्स चालवा. |
| `pdfOcr.outputModeLabel` | Output format | आउटपुट फ़ॉर्मेट | आउटपुट प्रकार |
| `pdfOcr.outputModePerFile` | One .txt per PDF | हर PDF के लिए अलग .txt | प्रत्येक PDF साठी वेगळी .txt |
| `pdfOcr.outputModeCombined` | One combined .txt | सभी को जोड़कर एक .txt | सर्व एकत्र करून एक .txt |
| `pdfOcr.outputModeCombinedHint` | Combines extracted text in queue order with a heading for each PDF. | हर PDF के हेडिंग के साथ क्रम में निकाला गया सारा text एक फ़ाइल में जोड़ता है। | प्रत्येक PDF च्या हेडिंगसह क्रमाने काढलेले सर्व text एका फाइलमध्ये एकत्र करतो. |
| `pdfOcr.fileHeadingLine` | === {name} === | === {name} === | === {name} === |
| `pdfOcr.outputFilenameLabel` | Output filename | आउटपुट फ़ाइल का नाम | आउटपुट फाइलचे नाव |
| `pdfOcr.outputFilenamePlaceholder` | ocr-pdf-text | ocr-pdf-text | ocr-pdf-text |
| `pdfOcr.statusStarting` | Starting local OCR worker… | लोकल OCR वर्कर शुरू हो रहा है… | लोकल OCR वर्कर सुरू होत आहे… |
| `pdfOcr.statusPending` | Ready | तैयार | तयार |
| `pdfOcr.statusLocked` | Password needed | पासवर्ड चाहिए | पासवर्ड आवश्यक |
| `pdfOcr.statusProcessing` | Processing… | प्रोसेस हो रहा है… | प्रोसेस होत आहे… |
| `pdfOcr.statusRenderingPage` | Rendering page {page} of {total}… | पेज {page} / {total} रेंडर हो रहा है… | पान {page} / {total} रेंडर होत आहे… |
| `pdfOcr.statusRecognizingPage` | OCR page {page} of {total} ({pct}%)… | OCR पेज {page} / {total} ({pct}%)… | OCR पान {page} / {total} ({pct}%)… |
| `pdfOcr.statusFileStep` | PDF {done} of {total} — {step} | PDF {done} / {total} — {step} | PDF {done} / {total} — {step} |
| `pdfOcr.statusDone` | Done | पूरा हुआ | पूर्ण झाले |
| `pdfOcr.statusNoTextBadge` | No text | कोई text नहीं | text नाही |
| `pdfOcr.statusFailed` | Failed | विफल | अयशस्वी |
| `pdfOcr.actionRunMany` | Run OCR ({count} PDFs) | OCR शुरू करें ({count} PDF) | OCR सुरू करा ({count} PDF) |
| `pdfOcr.statusSingleReady` | Text extracted and ready to copy or download | text निकल गया है, कॉपी या डाउनलोड के लिए तैयार | text निघाले आहे, कॉपी किंवा डाउनलोडसाठी तयार |
| `pdfOcr.statusCombinedReady` | Combined text from {count} PDFs into one .txt | {count} PDF का text एक .txt फ़ाइल में जोड़ दिया गया | {count} PDF चे text एका .txt फाइलमध्ये एकत्र केले |
| `pdfOcr.statusBatchReady` | Extracted {count} PDFs — ready as ZIP or separate downloads | {count} PDF का text निकल गया — ZIP या अलग डाउनलोड के लिए तैयार | {count} PDF चे text निघाले — ZIP किंवा वेगळे डाउनलोडसाठी तयार |
| `pdfOcr.statusPartialReady` | Extracted {succeeded} of {total} PDFs | {total} में से {succeeded} PDF का text निकला | {total} पैकी {succeeded} PDF चे text निघाले |
| `pdfOcr.errorAllFailed` | Could not extract text from any of the selected PDFs. | चुनी गई किसी भी PDF से text नहीं निकल सका। | निवडलेल्या कोणत्याही PDF मधून text काढता आले नाही. |
| `pdfOcr.errorNoTextAll` | No readable {lang} text was detected in any of the selected PDFs. | चुनी गई किसी भी PDF में पढ़ने लायक {lang} text नहीं मिला। | निवडलेल्या कोणत्याही PDF मध्ये वाचता येण्यासारखे {lang} text आढळले नाही. |
| `pdfOcr.itemNoTextError` | No readable text detected. | पढ़ने लायक text नहीं मिला। | वाचता येण्यासारखे text आढळले नाही. |
| `pdfOcr.noTextBatchOne` | 1 PDF had no readable {lang} text and was excluded from downloads. | 1 PDF में पढ़ने लायक {lang} text नहीं मिला, इसलिए इसे डाउनलोड से बाहर रखा गया। | 1 PDF मध्ये वाचता येण्यासारखे {lang} text आढळले नाही, म्हणून ती डाउनलोडमधून वगळली आहे. |
| `pdfOcr.noTextBatchMany` | {count} PDFs had no readable {lang} text and were excluded from downloads. | {count} PDF में पढ़ने लायक {lang} text नहीं मिला, इसलिए इन्हें डाउनलोड से बाहर रखा गया। | {count} PDF मध्ये वाचता येण्यासारखे {lang} text आढळले नाही, म्हणून त्या डाउनलोडमधून वगळल्या आहेत. |
| `pdfOcr.batchFilesLabel` | text files | text फ़ाइलें | text फाइल्स |
| `pdfOcr.combinedSummaryLabel` | Combined from {count} PDFs | {count} PDF से जोड़ा गया | {count} PDF मधून एकत्र केले |
