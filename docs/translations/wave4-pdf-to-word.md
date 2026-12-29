# Wave 4 Step 1 (`/convert/pdf-to-word`) — Hindi & Marathi Drafts (For Review)

Draft translation table per `TR-2`, `TR-3`, `TR-4`, `TR-5`, and `TR-7`.

> **Pending review (`TR-2`):** New keys currently use English fallback strings inside `src/i18n/dicts/{hi,mr}/convert.ts`, and updated `description` / `dropzone` copy in `en/convert.ts` and `routeMeta/convert.ts` has not overwritten existing `hi/` or `mr/` strings yet. Load these drafts after review.

---

## UI Keys (`src/i18n/dicts/{en,hi,mr}/convert.ts`)

| key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `pdfToWord.description` | Extract selectable text from one or more PDFs and save them as .docx Word files directly in your browser. | एक या ज़्यादा PDF से चुना जाने वाला text निकालें और सीधे अपने ब्राउज़र में .docx Word फ़ाइलों के रूप में सेव करें। | एक किंवा अनेक PDF मधील निवडता येणारे text काढा आणि थेट तुमच्या ब्राउझरमध्ये .docx Word फाइल्स म्हणून सेव्ह करा. |
| `pdfToWord.dropzone.choose` | Select PDF files | PDF फ़ाइलें चुनें | PDF फाइल्स निवडा |
| `pdfToWord.dropzone.addMore` | Add more PDF files | और PDF फ़ाइलें जोड़ें | आणखी PDF फाइल्स जोडा |
| `pdfToWord.dropzone.hint` | Tap to browse or drag and drop one or more PDFs (no uploads) | एक या ज़्यादा PDF चुनने के लिए टैप करें या खींचकर छोड़ें (कोई अपलोड नहीं) | एक किंवा अनेक PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा (अपलोड नाही) |
| `pdfToWord.previewAlt` | First page preview of {name} | {name} के पहले पेज का प्रीव्यू | {name} च्या पहिल्या पानाचा प्रिव्ह्यू |
| `pdfToWord.removeAria` | Remove {name} | हटाएँ: {name} | काढा: {name} |
| `pdfToWord.statusPending` | Ready | तैयार | तयार |
| `pdfToWord.statusConvertingItem` | Converting ({done}/{total})… | कन्वर्ट हो रहा है ({done}/{total})… | कन्व्हर्ट होत आहे ({done}/{total})… |
| `pdfToWord.statusDone` | Done | हो गया | पूर्ण |
| `pdfToWord.statusFailed` | Failed | विफल | अयशस्वी |
| `pdfToWord.statusLocked` | Password needed | पासवर्ड चाहिए | पासवर्ड आवश्यक |
| `pdfToWord.actionConvert` | Convert to Word | Word में बदलें | Word मध्ये बदला |
| `pdfToWord.actionConvertMany` | Convert {count} files | {count} फ़ाइलें कन्वर्ट करें | {count} फाइल्स कन्व्हर्ट करा |
| `pdfToWord.actionConverting` | Converting to Word… | Word फ़ाइल बन रही है… | Word फाइल तयार होत आहे… |
| `pdfToWord.statusSingleReady` | .docx created and ready to download | .docx बन गई और डाउनलोड के लिए तैयार है | .docx तयार झाली आणि डाउनलोडसाठी तयार आहे |
| `pdfToWord.statusBatchReady` | Converted {count} PDFs to Word — ready as ZIP or separate downloads | {count} PDF Word में बदल गईं — ZIP या अलग-अलग डाउनलोड के लिए तैयार | {count} PDF Word मध्ये बदलल्या — ZIP किंवा स्वतंत्र डाउनलोडसाठी तयार |
| `pdfToWord.statusPartialReady` | Converted {succeeded} of {total} PDFs to Word | {total} में से {succeeded} PDF Word में बदल गईं | {total} पैकी {succeeded} PDF Word मध्ये बदलल्या |
| `pdfToWord.errorAllFailed` | Could not convert any of the selected PDFs to Word. | चुनी गई कोई भी PDF Word में नहीं बदल सकी। | निवडलेल्यांपैकी कोणतीही PDF Word मध्ये बदलता आली नाही. |
| `pdfToWord.errorNoTextAll` | No selectable text was found in any of the selected PDFs. | चुनी गई किसी भी PDF में चुना जाने वाला text नहीं मिला। | निवडलेल्या कोणत्याही PDF मध्ये निवडता येणारे text सापडले नाही. |
| `pdfToWord.itemNoTextError` | No selectable text found (scanned PDF). | चुना जाने वाला text नहीं मिला (स्कैन PDF)। | निवडता येणारे text सापडले नाही (स्कॅन PDF). |
| `pdfToWord.noTextBatchOneBefore` | 1 PDF had no selectable text (scanned PDFs have no text layer)—try | 1 PDF में चुना जाने वाला text नहीं मिला (स्कैन PDF में text लेयर नहीं होती) — इसके बजाय | 1 PDF मध्ये निवडता येणारे text सापडले नाही (स्कॅन PDF मध्ये text लेयर नसते) — त्याऐवजी |
| `pdfToWord.noTextBatchManyBefore` | {count} PDFs had no selectable text (scanned PDFs have no text layer)—try | {count} PDF में चुना जाने वाला text नहीं मिला (स्कैन PDF में text लेयर नहीं होती) — इसके बजाय | {count} PDF मध्ये निवडता येणारे text सापडले नाही (स्कॅन PDF मध्ये text लेयर नसते) — त्याऐवजी |
| `pdfToWord.batchFilesLabel` | Word files | Word फ़ाइलें | Word फाइल्स |

---

## Route Metadata & SEO Drafts (`src/routeMeta/convert.ts` & `src/i18n/{hiSeo,mrSeo}/pdfAndConvert.ts`)

| field | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `routeMeta.staticDescription` | Extract selectable text from one or more PDFs directly in your browser and download them as .docx Word files (individually or as a ZIP). Text only; layout and images are not preserved. Scanned PDFs have no text layer. | एक या ज़्यादा PDF से text निकालकर अलग-अलग .docx Word फ़ाइलें या ZIP डाउनलोड करें। ध्यान दें: केवल text निकलता है, डिज़ाइन और फ़ोटो सेव नहीं होते। स्कैन PDF में text लेयर नहीं होती। | एक किंवा अनेक PDF मधून text काढून स्वतंत्र .docx Word फाइल्स किंवा ZIP डाउनलोड करा. लक्षात ठेवा: फक्त text निघते, डिझाइन आणि फोटो सेव्ह होत नाहीत. स्कॅन PDF मध्ये text लेयर नसते. |
| `seo.description` | Extract selectable text from one or more PDFs and save as .docx Word documents locally in your browser using pdf.js and docx. Text only; no uploads. | एक या ज़्यादा PDF का text निकालकर .docx में सेव करें। केवल text निकलता है, layout और फ़ोटो नहीं। बिना upload के browser में काम। | एक किंवा अनेक PDF मधील text काढून .docx मध्ये सेव्ह करा. फक्त text निघतं, डिझाइन आणि फोटो नाही. अपलोडशिवाय browser मध्ये काम. |
