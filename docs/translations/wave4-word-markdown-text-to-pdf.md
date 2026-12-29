# Wave 4 Step 1 (`/convert/word-to-pdf`, `/convert/markdown-to-pdf`, `/pdf/text-to-pdf`) — Hindi & Marathi Drafts (For Review)

Draft translation table per `TR-2`, `TR-3`, `TR-4`, and `TR-5`.

> **Pending review (`TR-2`):** New keys currently use English fallback strings inside `src/i18n/dicts/{hi,mr}/convert.ts` and `src/i18n/dicts/{hi,mr}/pdfCropAndText.ts`, and updated `description` / `dropzone` copy in `en/` has not overwritten existing `hi/` or `mr/` strings yet. Load these drafts after review.

---

## Word to PDF (`src/i18n/dicts/{en,hi,mr}/convert.ts`)

| key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `wordToPdf.description` | Convert one or more .docx Word documents into PDFs locally in your browser—supporting headings, paragraphs, lists, tables, and images. | एक या ज़्यादा .docx Word फ़ाइलों को सीधे अपने ब्राउज़र में PDF में बदलें — हेडिंग, पैराग्राफ, लिस्ट, टेबल और फ़ोटो सपोर्ट के साथ। | एक किंवा अनेक .docx Word फाइली थेट तुमच्या ब्राउझरमध्ये PDF मध्ये बदला — हेडिंग, पॅराग्राफ, लिस्ट, टेबल आणि फोटो सपोर्टसह. |
| `wordToPdf.dropzone.choose` | Select .docx files | .docx फ़ाइलें चुनें | .docx फाइल्स निवडा |
| `wordToPdf.dropzone.addMore` | Add more .docx files | और .docx फ़ाइलें जोड़ें | आणखी .docx फाइल्स जोडा |
| `wordToPdf.dropzone.hint` | Tap to browse or drag and drop one or more Word documents (.docx only, no uploads) | एक या ज़्यादा Word डॉक्यूमेंट चुनने के लिए टैप करें या खींचकर छोड़ें (सिर्फ़ .docx, कोई अपलोड नहीं) | एक किंवा अनेक Word डॉक्युमेंट निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा (फक्त .docx, अपलोड नाही) |
| `wordToPdf.removeAria` | Remove {name} | हटाएँ: {name} | काढा: {name} |
| `wordToPdf.statusPending` | Ready | तैयार | तयार |
| `wordToPdf.statusConvertingItem` | Converting ({done}/{total})… | कन्वर्ट हो रहा है ({done}/{total})… | कन्व्हर्ट होत आहे ({done}/{total})… |
| `wordToPdf.statusDone` | Done | हो गया | पूर्ण |
| `wordToPdf.statusFailed` | Failed | विफल | अयशस्वी |
| `wordToPdf.actionConvertMany` | Convert {count} files | {count} फ़ाइलें कन्वर्ट करें | {count} फाइल्स कन्व्हर्ट करा |
| `wordToPdf.statusSingleReady` | PDF created and ready to download | PDF बन गई और डाउनलोड के लिए तैयार है | PDF तयार झाली आणि डाउनलोडसाठी तयार आहे |
| `wordToPdf.statusBatchReady` | Converted {count} Word documents — ready as ZIP or separate downloads | {count} Word डॉक्यूमेंट कन्वर्ट हो गए — ZIP या अलग-अलग डाउनलोड के लिए तैयार | {count} Word डॉक्युमेंट कन्व्हर्ट झाले — ZIP किंवा स्वतंत्र डाउनलोडसाठी तयार |
| `wordToPdf.statusPartialReady` | Converted {succeeded} of {total} Word documents | {total} में से {succeeded} Word डॉक्यूमेंट कन्वर्ट हुए | {total} पैकी {succeeded} Word डॉक्युमेंट कन्व्हर्ट झाले |
| `wordToPdf.errorAllFailed` | Could not convert any of the selected .docx files. | चुनी गई कोई भी .docx फ़ाइल कन्वर्ट नहीं हो सकी। | निवडलेल्यांपैकी कोणतीही .docx फाइल कन्व्हर्ट होऊ शकली नाही. |
| `wordToPdf.batchFilesLabel` | PDFs | PDF | PDF |

---

## Markdown to PDF (`src/i18n/dicts/{en,hi,mr}/convert.ts`)

| key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `markdownToPdf.description` | Paste Markdown or upload one or more .md files, preview live, and export clean PDFs locally with pdf-lib. | Markdown पेस्ट करें या एक या ज़्यादा .md फ़ाइलें चुनें, लाइव प्रीव्यू देखें और सीधे ब्राउज़र में साफ़ PDF बनाएँ। | Markdown पेस्ट करा किंवा एक किंवा अनेक .md फाइल्स निवडा, लाइव्ह प्रिव्ह्यू पहा आणि थेट ब्राउझरमध्ये स्वच्छ PDF बनवा. |
| `markdownToPdf.dropzone.label` | Upload .md files (optional) | .md फ़ाइलें चुनें (वैकल्पिक) | .md फाइल्स निवडा (ऐच्छिक) |
| `markdownToPdf.dropzone.addMore` | Add more .md files | और .md फ़ाइलें जोड़ें | आणखी .md फाइल्स जोडा |
| `markdownToPdf.dropzone.hint` | Tap to browse or drag and drop .md or .txt files, or paste Markdown below. | .md या .txt फ़ाइलें चुनने के लिए टैप करें या खींचकर छोड़ें, या नीचे Markdown पेस्ट करें। | .md किंवा .txt फाइल्स निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा, किंवा खाली Markdown पेस्ट करा. |
| `markdownToPdf.removeAria` | Remove {name} | हटाएँ: {name} | काढा: {name} |
| `markdownToPdf.fileReadError` | Could not read this Markdown file. | यह Markdown फ़ाइल पढ़ी नहीं जा सकी। | ही Markdown फाइल वाचता आली नाही. |
| `markdownToPdf.statusPending` | Ready | तैयार | तयार |
| `markdownToPdf.statusConvertingItem` | Converting ({done}/{total})… | कन्वर्ट हो रहा है ({done}/{total})… | कन्व्हर्ट होत आहे ({done}/{total})… |
| `markdownToPdf.statusDone` | Done | हो गया | पूर्ण |
| `markdownToPdf.statusFailed` | Failed | विफल | अयशस्वी |
| `markdownToPdf.multiFileNote` | Each queued file will become its own PDF using the layout settings below. | लिस्ट की हर फ़ाइल नीचे दी गई लेआउट सेटिंग्स से अपनी अलग PDF बनेगी। | यादीतील प्रत्येक फाइल खालील लेआउट सेटिंग्जनुसार स्वतःची वेगळी PDF बनेल. |
| `markdownToPdf.actionExportMany` | Export {count} PDFs | {count} PDF एक्सपोर्ट करें | {count} PDF एक्सपोर्ट करा |
| `markdownToPdf.statusBatchReady` | Exported {count} Markdown PDFs — ready as ZIP or separate downloads | {count} Markdown PDF तैयार हैं — ZIP या अलग-अलग डाउनलोड के लिए तैयार | {count} Markdown PDF तयार झाल्या — ZIP किंवा स्वतंत्र डाउनलोडसाठी तयार |
| `markdownToPdf.statusPartialReady` | Exported {succeeded} of {total} Markdown files | {total} में से {succeeded} Markdown फ़ाइलें एक्सपोर्ट हुईं | {total} पैकी {succeeded} Markdown फाइल्स एक्सपोर्ट झाल्या |
| `markdownToPdf.errorAllFailed` | Could not convert any of the selected Markdown files. | चुनी गई कोई भी Markdown फ़ाइल कन्वर्ट नहीं हो सकी। | निवडलेल्यांपैकी कोणतीही Markdown फाइल कन्व्हर्ट होऊ शकली नाही. |
| `markdownToPdf.batchFilesLabel` | PDFs | PDF | PDF |

---

## Text to PDF (`src/i18n/dicts/{en,hi,mr}/pdfCropAndText.ts`)

| key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `textToPdf.description` | Paste plain text or upload one or more .txt files to create PDFs with automatic line wrapping and page breaks. | अपने-आप लाइन मोड़ने और पेज ब्रेक के साथ PDF बनाने के लिए सादा text पेस्ट करें या एक या ज़्यादा .txt फ़ाइलें चुनें। | आपोआप ओळ जुळणी आणि पान ब्रेकसह PDF बनवण्यासाठी साधे text पेस्ट करा किंवा एक किंवा अनेक .txt फाइल्स निवडा. |
| `textToPdf.dropzone.choose` | Upload .txt files (optional) | .txt फ़ाइलें चुनें (वैकल्पिक) | .txt फाइल्स निवडा (ऐच्छिक) |
| `textToPdf.dropzone.addMore` | Add more .txt files | और .txt फ़ाइलें जोड़ें | आणखी .txt फाइल्स जोडा |
| `textToPdf.dropzone.hint` | Tap to browse or drag and drop one or more plain text files | एक या ज़्यादा सादी text फ़ाइलें चुनने के लिए टैप करें या खींचकर छोड़ें | एक किंवा अनेक साध्या text फाइल्स निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा |
| `textToPdf.removeAria` | Remove {name} | हटाएँ: {name} | काढा: {name} |
| `textToPdf.errorEmptyFile` | This text file is empty. | यह text फ़ाइल खाली है। | ही text फाइल रिकामी आहे. |
| `textToPdf.statusPending` | Ready | तैयार | तयार |
| `textToPdf.statusConvertingItem` | Converting ({done}/{total})… | कन्वर्ट हो रहा है ({done}/{total})… | कन्व्हर्ट होत आहे ({done}/{total})… |
| `textToPdf.statusDone` | Done | हो गया | पूर्ण |
| `textToPdf.statusFailed` | Failed | विफल | अयशस्वी |
| `textToPdf.multiFileNote` | Each queued .txt file will become its own PDF using the settings below. | लिस्ट की हर .txt फ़ाइल नीचे दी गई सेटिंग्स से अपनी अलग PDF बनेगी। | यादीतील प्रत्येक .txt फाइल खालील सेटिंग्जनुसार स्वतःची वेगळी PDF बनेल. |
| `textToPdf.statusSingleReady` | PDF created and ready to download | PDF बन गई और डाउनलोड के लिए तैयार है | PDF तयार झाली आणि डाउनलोडसाठी तयार आहे |
| `textToPdf.statusBatchReady` | Created {count} PDFs — ready as ZIP or separate downloads | {count} PDF बन गईं — ZIP या अलग-अलग डाउनलोड के लिए तैयार | {count} PDF तयार झाल्या — ZIP किंवा स्वतंत्र डाउनलोडसाठी तयार |
| `textToPdf.statusPartialReady` | Created {succeeded} of {total} PDFs | {total} में से {succeeded} PDF बन गईं | {total} पैकी {succeeded} PDF तयार झाल्या |
| `textToPdf.errorAllFailed` | Could not convert any of the selected text files. | चुनी गई कोई भी text फ़ाइल कन्वर्ट नहीं हो सकी। | निवडलेल्यांपैकी कोणतीही text फाइल कन्व्हर्ट होऊ शकली नाही. |
| `textToPdf.batchFilesLabel` | PDFs | PDF | PDF |
| `textToPdf.actionCreateMany` | Create {count} PDFs | {count} PDF बनाएँ | {count} PDF बनवा |
