# Wave 4 Step 2 (`/pdf/to-text`) — Hindi & Marathi Drafts (For Review)

Draft translation table per `TR-2`, `TR-3`, `TR-4`, `TR-5`, and `TR-7`.

> **Pending review (`TR-2`):** New keys currently use English fallback strings inside `src/i18n/dicts/{hi,mr}/pdfCropAndText.ts`, and updated `description` / `dropzone` copy in `en/pdfCropAndText.ts` and `routeMeta/pdf/convertAndOptimize.ts` has not overwritten existing `hi/` or `mr/` strings yet. Load these drafts after review.

---

## UI Keys (`src/i18n/dicts/{en,hi,mr}/pdfCropAndText.ts`)

| key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `pdfToText.description` | Extract selectable text from one or more PDFs page by page right in your browser, then copy it or save as separate .txt files, a ZIP, or one combined .txt. | एक या ज़्यादा PDF से पेज दर पेज चुना जाने वाला text सीधे अपने ब्राउज़र में निकालें, फिर कॉपी करें या अलग-अलग .txt फ़ाइलें, ZIP या एक combined .txt सेव करें। | एक किंवा अनेक PDF मधून पान-दर-पान निवडता येणारे text थेट तुमच्या ब्राउझरमध्ये काढा, मग कॉपी करा किंवा स्वतंत्र .txt फाइल्स, ZIP किंवा एक एकत्रित .txt सेव्ह करा. |
| `pdfToText.dropzone.choose` | Choose PDF files | PDF फ़ाइलें चुनें | PDF फाइल्स निवडा |
| `pdfToText.dropzone.addMore` | Add more PDF files | और PDF फ़ाइलें जोड़ें | आणखी PDF फाइल्स जोडा |
| `pdfToText.dropzone.hint` | Tap to browse or drag and drop one or more PDFs (no uploads) | एक या ज़्यादा PDF चुनने के लिए टैप करें या खींचकर छोड़ें (कोई अपलोड नहीं) | एक किंवा अनेक PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा (अपलोड नाही) |
| `pdfToText.scannedLink` | Scanned PDF to Text (OCR) | स्कैन PDF से text (OCR) | स्कॅन PDF मधून text (OCR) |
| `pdfToText.previewAlt` | First page preview of {name} | {name} के पहले पेज का प्रीव्यू | {name} च्या पहिल्या पानाचा प्रिव्ह्यू |
| `pdfToText.removeAria` | Remove {name} | हटाएँ: {name} | काढा: {name} |
| `pdfToText.outputModeLabel` | Output format | आउटपुट फ़ॉर्मैट | आउटपुट प्रकार |
| `pdfToText.outputModePerFile` | One .txt per PDF | हर PDF के लिए अलग .txt | प्रत्येक PDF साठी वेगळी .txt |
| `pdfToText.outputModeCombined` | One combined .txt | सभी का एक combined .txt | सर्वांची एक एकत्रित .txt |
| `pdfToText.outputModeCombinedHint` | Combines extracted text in queue order with a heading for each file. | हर फ़ाइल के हेडिंग के साथ, क्रम के अनुसार सभी का text एक फ़ाइल में जोड़ता है। | प्रत्येक फाइलच्या हेडिंगसह, क्रमानुसार सर्व text एका फाइलमध्ये जोडते. |
| `pdfToText.fileHeadingLine` | === {name} === | === {name} === | === {name} === |
| `pdfToText.outputFilenameLabel` | Output filename | आउटपुट फ़ाइल का नाम | आउटपुट फाइलचे नाव |
| `pdfToText.outputFilenamePlaceholder` | extracted-text | extracted-text | extracted-text |
| `pdfToText.statusExtractingItem` | File {done} of {total} | फ़ाइल {done} / {total} | फाइल {done} / {total} |
| `pdfToText.statusExtractingItemPage` | File {done} of {total} — {step} | फ़ाइल {done} / {total} — {step} | फाइल {done} / {total} — {step} |
| `pdfToText.statusPending` | Ready | तैयार | तयार |
| `pdfToText.statusDone` | Done | हो गया | पूर्ण |
| `pdfToText.statusFailed` | Failed | विफल | अयशस्वी |
| `pdfToText.statusLocked` | Password needed | पासवर्ड चाहिए | पासवर्ड आवश्यक |
| `pdfToText.actionExtract` | Extract text | text निकालें | text काढा |
| `pdfToText.actionExtractMany` | Extract text ({count} PDFs) | text निकालें ({count} PDF) | text काढा ({count} PDF) |
| `pdfToText.actionExtracting` | Extracting text… | text निकल रहा है… | text काढत आहे… |
| `pdfToText.statusSingleReady` | Text extracted and ready to copy or download | text निकल गया, कॉपी या डाउनलोड के लिए तैयार | text काढले गेले, कॉपी किंवा डाउनलोडसाठी तयार |
| `pdfToText.statusCombinedReady` | Combined text from {count} PDFs into one .txt | {count} PDF का text एक .txt में जुड़ गया | {count} PDF मधील text एका .txt मध्ये जोडले |
| `pdfToText.statusBatchReady` | Extracted {count} PDFs — ready as ZIP or separate downloads | {count} PDF से text निकल गया — ZIP या अलग-अलग डाउनलोड के लिए तैयार | {count} PDF मधून text काढले — ZIP किंवा स्वतंत्र डाउनलोडसाठी तयार |
| `pdfToText.statusPartialReady` | Extracted {succeeded} of {total} PDFs | {total} में से {succeeded} PDF से text निकला | {total} पैकी {succeeded} PDF मधून text काढले |
| `pdfToText.errorAllFailed` | Could not extract text from any of the selected PDFs. | चुनी गई किसी भी PDF से text नहीं निकाला जा सका। | निवडलेल्या कोणत्याही PDF मधून text काढता आले नाही. |
| `pdfToText.errorNoTextAll` | No selectable text was found in any of the selected PDFs. | चुनी गई किसी भी PDF में चुना जाने वाला text नहीं मिला। | निवडलेल्या कोणत्याही PDF मध्ये निवडता येणारे text सापडले नाही. |
| `pdfToText.itemNoTextError` | No selectable text found (scanned PDF). | चुना जाने वाला text नहीं मिला (स्कैन PDF)। | निवडता येणारे text सापडले नाही (स्कॅन PDF). |
| `pdfToText.noTextBatchOneBefore` | 1 PDF had no selectable text (scanned PDFs have no text layer) — try | 1 PDF में चुना जाने वाला text नहीं मिला (स्कैन PDF में text लेयर नहीं होती) — इसके बजाय | 1 PDF मध्ये निवडता येणारे text सापडले नाही (स्कॅन PDF मध्ये text लेयर नसते) — त्याऐवजी |
| `pdfToText.noTextBatchManyBefore` | {count} PDFs had no selectable text (scanned PDFs have no text layer) — try | {count} PDF में चुना जाने वाला text नहीं मिला (स्कैन PDF में text लेयर नहीं होती) — इसके बजाय | {count} PDF मध्ये निवडता येणारे text सापडले नाही (स्कॅन PDF मध्ये text लेयर नसते) — त्याऐवजी |
| `pdfToText.noTextAfter` | instead. | आज़माएँ। | वापरून पहा. |
| `pdfToText.batchFilesLabel` | text files | text फ़ाइलें | text फाइल्स |
| `pdfToText.combinedSummaryLabel` | Combined from {count} PDFs | {count} PDF से जोड़ा गया | {count} PDF मधून एकत्रित |

---

## Route Metadata & SEO Drafts (`src/routeMeta/pdf/convertAndOptimize.ts` & `src/i18n/{hiSeo,mrSeo}/pdfAndConvert.ts`)

| field | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `routeMeta.description` | Extract selectable text from one or more PDFs into separate .txt files, a ZIP, or one combined .txt. | एक या ज़्यादा PDF से text निकालकर अलग .txt, ZIP या एक combined .txt बनाएँ। | एक किंवा अनेक PDF मधून text काढून वेगळ्या .txt, ZIP किंवा एक एकत्रित .txt बनवा. |
| `routeMeta.staticDescription` | Pull embedded selectable text from one or multiple PDFs page by page to copy or download as separate .txt files, a ZIP archive, or one combined .txt with a heading per file. Runs completely in your browser with no server processing. | एक या ज़्यादा PDF से सेलेक्ट होने वाला text पेज दर पेज निकालें और कॉपी करें या अलग-अलग .txt फ़ाइलें, ZIP या हर फ़ाइल के हेडिंग के साथ एक combined .txt डाउनलोड करें। पूरा काम आपके browser में होता है, बिना सर्वर के। | एक किंवा अनेक PDF मधील निवडता येणारे text पान-दर-पान काढा आणि कॉपी करा किंवा वेगवेगळ्या .txt फाइल्स, ZIP किंवा प्रत्येक फाइलच्या हेडिंगसह एक एकत्रित .txt डाउनलोड करा. सगळं काम तुमच्या browser मध्ये होतं, सर्व्हरशिवाय. |
| `seo.description` | Extract selectable text from one or more PDFs page by page locally. Save one .txt per PDF as ZIP/separate files, or one combined .txt with no uploads. | एक या ज़्यादा PDF से पेज दर पेज text निकालें। अलग .txt (ZIP या अलग-अलग) या एक combined .txt सेव करें — सीधे browser में, बिना upload के। | एक किंवा अनेक PDF मधून पान-दर-पान text काढा. वेगळ्या .txt (ZIP किंवा स्वतंत्र) किंवा एक एकत्रित .txt सेव्ह करा — थेट browser मध्ये, अपलोडशिवाय. |
