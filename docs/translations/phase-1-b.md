# Phase 1 Batch 1B — Hindi & Marathi Copy Review Table

Draft/applied translations for **Phase 1 Batch 1B** (7 tools: `/convert/pdf-to-word`, `/convert/word-to-pdf`, `/pdf/ocr`, `/pdf/hindi-ocr`, `/pdf/marathi-ocr`, `/image/ocr`, `/image/remove-background`).  
Marathi entries should be confirmed by a native Marathi reader (`TR-2`).

## 1. Document Conversion (`src/i18n/dicts/*/convert.ts`)

| Key | English | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `pdfToWord.title` | PDF to Word | PDF से Word (.docx) | PDF मधून Word (.docx) |
| `pdfToWord.description` | Extract selectable text from a PDF and save it as a .docx Word file directly in your browser. | PDF से चुना जाने वाला text निकालें और सीधे अपने ब्राउज़र में .docx Word फ़ाइल के रूप में सेव करें। | PDF मधील निवडता येणारे text काढा आणि थेट तुमच्या ब्राउझरमध्ये .docx Word फाइल म्हणून सेव्ह करा. |
| `pdfToWord.noticeTextOnly` | Text only; layout and images are not preserved. | केवल text निकलता है; लेआउट और फ़ोटो सुरक्षित नहीं रहते। | फक्त text निघते; डिझाइन आणि फोटो जसेच्या तसे राहत नाहीत. |
| `pdfToWord.noticeScannedBefore` | Scanned PDFs have no text and cannot be converted here. For scanned or photo-based PDFs, use | स्कैन की हुई PDF में text नहीं होता और वे यहाँ कन्वर्ट नहीं होंगी। स्कैन या फ़ोटो वाली PDF के लिए | स्कॅन केलेल्या PDF मध्ये text नसते आणि त्या इथे कन्व्हर्ट होऊ शकत नाहीत. स्कॅन किंवा फोटोच्या PDF साठी |
| `pdfToWord.noticeScannedLink` | Scanned PDF to Text (OCR) | स्कैन PDF से Text (OCR) | स्कॅन PDF मधून Text (OCR) |
| `pdfToWord.noticeScannedAfter` | . | इस्तेमाल करें। | वापरा. |
| `pdfToWord.dropzone.choose` | Choose a PDF file | PDF फ़ाइल चुनें | PDF फाइल निवडा |
| `pdfToWord.dropzone.replace` | Replace PDF file | दूसरी PDF फ़ाइल चुनें | दुसरी PDF फाइल निवडा |
| `pdfToWord.dropzone.hint` | Tap to browse or drag and drop a single PDF (no uploads) | एक PDF चुनने के लिए टैप करें या खींचकर छोड़ें (कोई अपलोड नहीं) | एक PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा (अपलोड नाही) |
| `pdfToWord.pageSingular` | page | पेज | पान |
| `pdfToWord.pagePlural` | pages | पेज | पाने |
| `pdfToWord.passwordNote` | Used only in memory to unlock this file for text extraction. | text निकालने के लिए यह फ़ाइल सिर्फ़ आपके ब्राउज़र की मेमोरी में खोली जाती है। | text काढण्यासाठी ही फाइल फक्त तुमच्या ब्राउझरच्या मेमरीमध्ये उघडली जाते. |
| `pdfToWord.statusPreparing` | Preparing PDF… | PDF तैयार हो रही है… | PDF तयार होत आहे… |
| `pdfToWord.statusUpdating` | Updating .docx… | .docx अपडेट हो रहा है… | .docx अपडेट होत आहे… |
| `pdfToWord.pageBreaksTitle` | Page breaks | पेज ब्रेक | पेज ब्रेक |
| `pdfToWord.pageBreaksHint` | Keep each PDF page on its own Word page. | हर PDF पेज को Word में अलग पेज पर रखें। | PDF मधील प्रत्येक पान Word मध्ये वेगळ्या पानावर ठेवा. |
| `pdfToWord.includePageLabelsTitle` | Include page labels | पेज नंबर लेबल जोड़ें | पान क्रमांक लेबल जोडा |
| `pdfToWord.includePageLabelsHint` | Add “Page N” before each page’s text. | हर पेज के text से पहले “Page N” जोड़ें। | प्रत्येक पानाच्या text आधी “Page N” जोडा. |
| `pdfToWord.toggleOn` | On | चालू | चालू |
| `pdfToWord.toggleOff` | Off | बंद | बंद |
| `pdfToWord.outputFilenameLabel` | Output filename | नई फ़ाइल का नाम | नवीन फाइलचे नाव |
| `pdfToWord.outputFilenamePlaceholder` | document | document | document |
| `pdfToWord.previewPageLabel` | Page {page} | पेज {page} | पान {page} |
| `pdfToWord.noTextBefore` | No selectable text was found in this PDF. Scanned PDFs have no text layer—try | इस PDF में कोई चुना जाने वाला text नहीं मिला। स्कैन की हुई PDF में text लेयर नहीं होती — इसके बजाय | या PDF मध्ये निवडता येणारे text सापडले नाही. स्कॅन केलेल्या PDF मध्ये text लेयर नसते — त्याऐवजी |
| `pdfToWord.noTextAfter` | instead. | आज़माएँ। | वापरून पहा. |
| `pdfToWord.wordSingular` | word | शब्द | शब्द |
| `pdfToWord.wordPlural` | words | शब्द | शब्द |
| `pdfToWord.statsCharsAndMode` | {chars} chars · Text only | {chars} अक्षर · केवल text | {chars} अक्षरे · फक्त text |
| `pdfToWord.downloadDocx` | Download .docx | .docx डाउनलोड करें | .docx डाउनलोड करा |
| `pdfToWord.previewTextareaAria` | Extracted text preview | निकाले गए text का प्रीव्यू | काढलेल्या text चा प्रिव्ह्यू |
| `wordToPdf.title` | Word to PDF | Word से PDF (.docx) | Word मधून PDF (.docx) |
| `wordToPdf.description` | Convert a .docx Word document into a PDF locally in your browser—supporting headings, paragraphs, lists, tables, and images. | अपने ब्राउज़र में .docx Word डॉक्यूमेंट को PDF में बदलें — हेडिंग, पैराग्राफ, लिस्ट, टेबल और फ़ोटो सपोर्ट के साथ। | तुमच्या ब्राउझरमध्ये .docx Word डॉक्युमेंट PDF मध्ये बदला — हेडिंग, पॅराग्राफ, लिस्ट, टेबल आणि फोटो सपोर्टसह. |
| `wordToPdf.noticeBasic` | Basic conversion; complex layouts may differ. | बेसिक कन्वर्ज़न; जटिल लेआउट थोड़ा बदल सकता है। | बेसिक कन्व्हर्जन; गुंतागुंतीची मांडणी थोडी बदलू शकते. |
| `wordToPdf.dropzone.choose` | Select a .docx file | .docx फ़ाइल चुनें | .docx फाइल निवडा |
| `wordToPdf.dropzone.replace` | Replace .docx file | दूसरी .docx फ़ाइल चुनें | दुसरी .docx फाइल निवडा |
| `wordToPdf.dropzone.hint` | Tap to browse or drag and drop a Word document (.docx only, no uploads) | Word डॉक्यूमेंट चुनने के लिए टैप करें या खींचकर छोड़ें (सिर्फ़ .docx, कोई अपलोड नहीं) | Word डॉक्युमेंट निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा (फक्त .docx, अपलोड नाही) |
| `wordToPdf.bodyFontSizeLabel` | Body text size | मुख्य text का साइज़ | मुख्य मजकुराचा साइज |
| `wordToPdf.marginsLabel` | Margins | मार्जिन | मार्जिन |
| `wordToPdf.unitPt` | pt | pt | pt |
| `wordToPdf.pageSizeLabel` | Page size | पेज का साइज़ | पानाचा साइज |
| `wordToPdf.pageSize.a4` | A4 | A4 | A4 |
| `wordToPdf.pageSize.letter` | Letter | Letter | Letter |
| `wordToPdf.outputFilenameLabel` | Output filename | नई फ़ाइल का नाम | नवीन फाइलचे नाव |
| `wordToPdf.outputFilenamePlaceholder` | document | document | document |
| `wordToPdf.fontHint` | Uses standard Helvetica fonts locally in your browser. Non-Latin scripts or emojis may appear as “?”. | आपके ब्राउज़र में मानक Helvetica फ़ॉन्ट इस्तेमाल होते हैं। गैर-लैटिन लिपि या इमोजी “?” के रूप में दिख सकते हैं। | तुमच्या ब्राउझरमध्ये मानक Helvetica फॉन्ट वापरले जातात. नॉन-लॅटिन लिपी किंवा इमोजी “?” असे दिसू शकतात. |
| `wordToPdf.statusPreparing` | Preparing conversion… | कन्वर्ज़न तैयार हो रहा है… | कन्व्हर्जन तयार होत आहे… |
| `wordToPdf.actionConverting` | Converting to PDF… | PDF बन रही है… | PDF बनत आहे… |
| `wordToPdf.actionConvert` | Convert to PDF | PDF बनाएँ | PDF बनवा |
| `wordToPdf.replacedCharsOne` | 1 character was not supported by the built-in Helvetica font and replaced with “?”. | 1 अक्षर बिल्ट-इन Helvetica फ़ॉन्ट में सपोर्ट नहीं था, इसलिए उसकी जगह “?” रखा गया। | 1 अक्षर बिल्ट-इन Helvetica फॉन्टमध्ये सपोर्ट नव्हते, त्यामुळे त्याजागी “?” ठेवले आहे. |
| `wordToPdf.replacedCharsMany` | {count} characters were not supported by the built-in Helvetica font and replaced with “?”. | {count} अक्षर बिल्ट-इन Helvetica फ़ॉन्ट में सपोर्ट नहीं थे, इसलिए उनकी जगह “?” रखा गया। | {count} अक्षरे बिल्ट-इन Helvetica फॉन्टमध्ये सपोर्ट नव्हती, त्यामुळे त्याजागी “?” ठेवले आहे. |
| `wordToPdf.conversionNotesTitle` | Conversion notes | कन्वर्ज़न नोट्स | कन्व्हर्जन नोट्स |
| `wordToPdf.pageSingular` | page | पेज | पान |
| `wordToPdf.pagePlural` | pages | पेज | पाने |
| `wordToPdf.headingSingular` | heading | हेडिंग | हेडिंग |
| `wordToPdf.headingPlural` | headings | हेडिंग | हेडिंग्ज |
| `wordToPdf.paragraphSingular` | paragraph | पैराग्राफ | पॅराग्राफ |
| `wordToPdf.paragraphPlural` | paragraphs | पैराग्राफ | पॅराग्राफ |
| `wordToPdf.listSingular` | list | लिस्ट | लिस्ट |
| `wordToPdf.listPlural` | lists | लिस्ट | लिस्ट |
| `wordToPdf.tableSingular` | table | टेबल | टेबल |
| `wordToPdf.tablePlural` | tables | टेबल | टेबल्स |
| `wordToPdf.imageSingular` | image | फ़ोटो | फोटो |
| `wordToPdf.imagePlural` | images | फ़ोटो | फोटो |
| `wordToPdf.convertedPrefix` | Converted: {parts} | कन्वर्ट हुआ: {parts} | कन्व्हर्ट झाले: {parts} |
| `wordToPdf.downloadPdf` | Download PDF | PDF डाउनलोड करें | PDF डाउनलोड करा |

## 2. Scanned PDF OCR, Image OCR & Remove Background (`src/i18n/dicts/*/ocrAndBg.ts`)

| Key | English | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `pdfOcr.eng.title` | Scanned PDF to Text | स्कैन PDF से Text (OCR) | स्कॅन PDF मधून Text (OCR) |
| `pdfOcr.eng.description` | Render each PDF page one at a time and recognize English text locally with Tesseract.js. | PDF के हर पेज को एक-एक करके रेंडर करें और Tesseract.js से सीधे ब्राउज़र में English text पहचानें। | PDF मधील प्रत्येक पान एक-एक करून रेंडर करा आणि Tesseract.js ने थेट ब्राउझरमध्ये English text ओळखा. |
| `pdfOcr.hin.title` | Hindi PDF OCR (हिन्दी) | हिंदी PDF OCR (हिन्दी) | हिंदी PDF OCR (हिन्दी) |
| `pdfOcr.hin.description` | Render each scanned PDF page one at a time and recognize Hindi (Devanagari) text locally with Tesseract.js. | स्कैन की हुई PDF के हर पेज को एक-एक करके रेंडर करें और Tesseract.js से सीधे ब्राउज़र में हिंदी (देवनागरी) text पहचानें। | स्कॅन केलेल्या PDF मधील प्रत्येक पान एक-एक करून रेंडर करा आणि Tesseract.js ने थेट ब्राउझरमध्ये हिंदी (देवनागरी) text ओळखा. |
| `pdfOcr.mar.title` | Marathi PDF OCR (मराठी) | मराठी PDF OCR (मराठी) | मराठी PDF OCR (मराठी) |
| `pdfOcr.mar.description` | Render each scanned PDF page one at a time and recognize Marathi (Devanagari) text locally with Tesseract.js. | स्कैन की हुई PDF के हर पेज को एक-एक करके रेंडर करें और Tesseract.js से सीधे ब्राउज़र में मराठी (देवनागरी) text पहचानें। | स्कॅन केलेल्या PDF मधील प्रत्येक पान एक-एक करून रेंडर करा आणि Tesseract.js ने थेट ब्राउझरमध्ये मराठी (देवनागरी) text ओळखा. |
| `pdfOcr.dropzone.choose` | Choose a PDF file | PDF फ़ाइल चुनें | PDF फाइल निवडा |
| `pdfOcr.dropzone.replace` | Replace PDF file | दूसरी PDF फ़ाइल चुनें | दुसरी PDF फाइल निवडा |
| `pdfOcr.dropzone.hint` | Tap to browse or drag and drop a scanned PDF | स्कैन की हुई PDF चुनने के लिए टैप करें या खींचकर छोड़ें | स्कॅन केलेली PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा |
| `pdfOcr.previewAlt` | First page preview of {name} | {name} के पहले पेज का प्रीव्यू | {name} च्या पहिल्या पानाचा प्रिव्ह्यू |
| `pdfOcr.pageSingular` | page | पेज | पान |
| `pdfOcr.pagePlural` | pages | पेज | पाने |
| `pdfOcr.passwordNote` | Used only in memory to unlock this file for OCR. | OCR के लिए यह फ़ाइल सिर्फ़ आपके ब्राउज़र की मेमोरी में खोली जाती है। | OCR साठी ही फाइल फक्त तुमच्या ब्राउझरच्या मेमरीमध्ये उघडली जाते. |
| `pdfOcr.resolutionLabel` | Render resolution | रेंडर क्वालिटी (DPI) | रेंडर क्वालिटी (DPI) |
| `pdfOcr.dpi.150.hint` | Faster | तेज़ | जलद |
| `pdfOcr.dpi.200.hint` | Balanced | संतुलित | संतुलित |
| `pdfOcr.dpi.300.hint` | Crisper | साफ़ | स्पष्ट |
| `pdfOcr.workerHint` | Pages are rendered and recognized one at a time in {lang} using the local OCR worker (no uploads). | लोकल OCR वर्कर की मदद से पेज एक-एक करके {lang} में पढ़े जाते हैं (कोई अपलोड नहीं)। | लोकल OCR वर्करच्या मदतीने पाने एक-एक करून {lang} मध्ये वाचली जातात (अपलोड नाही). |
| `pdfOcr.includeHeadersTitle` | Include page headers | पेज हेडर जोड़ें | पान हेडर जोडा |
| `pdfOcr.includeHeadersHint` | Adds “--- Page N ---” between pages. | पेजों के बीच “--- Page N ---” जोड़ता है। | पानांमध्ये “--- Page N ---” जोडते. |
| `pdfOcr.toggleOn` | On | चालू | चालू |
| `pdfOcr.toggleOff` | Off | बंद | बंद |
| `pdfOcr.statusPreparing` | Preparing scanned PDF… | स्कैन PDF तैयार हो रही है… | स्कॅन PDF तयार होत आहे… |
| `pdfOcr.actionRunning` | Recognizing text… | text पढ़ा जा रहा है… | text वाचत आहे… |
| `pdfOcr.actionRun` | Run OCR | OCR शुरू करें | OCR सुरू करा |
| `pdfOcr.cancel` | Cancel | रद्द करें | रद्द करा |
| `pdfOcr.noTextOnePage` | No readable {lang} text was detected across {count} page. Try a higher DPI (300 DPI) if the scan is faint or small. | {count} पेज में पढ़ने लायक {lang} text नहीं मिला। अगर स्कैन धुंधला या छोटा है, तो 300 DPI आज़माएँ। | {count} पानात वाचता येण्यासारखे {lang} text आढळले नाही. स्कॅन अस्पष्ट किंवा लहान असल्यास 300 DPI वापरून पहा. |
| `pdfOcr.noTextManyPages` | No readable {lang} text was detected across {count} pages. Try a higher DPI (300 DPI) if the scan is faint or small. | {count} पेजों में पढ़ने लायक {lang} text नहीं मिला। अगर स्कैन धुंधला या छोटा है, तो 300 DPI आज़माएँ। | {count} पानांमध्ये वाचता येण्यासारखे {lang} text आढळले नाही. स्कॅन अस्पष्ट किंवा लहान असल्यास 300 DPI वापरून पहा. |
| `pdfOcr.wordSingular` | word | शब्द | शब्द |
| `pdfOcr.wordPlural` | words | शब्द | शब्द |
| `pdfOcr.avgConfidence` | {confidence}% avg confidence | {confidence}% औसत सटीकता | {confidence}% सरासरी अचूकता |
| `pdfOcr.copied` | Copied | कॉपी हो गया | कॉपी झाले |
| `pdfOcr.copyText` | Copy text | text कॉपी करें | text कॉपी करा |
| `pdfOcr.downloadTxt` | Download .txt | .txt डाउनलोड करें | .txt डाउनलोड करा |
| `pdfOcr.textareaAria` | OCR extracted PDF text | OCR से निकाला गया PDF text | OCR ने काढलेले PDF text |
| `imageOcr.eng.title` | Image OCR | फ़ोटो से Text (OCR) | फोटोमधून Text (OCR) |
| `imageOcr.eng.description` | Extract text from images locally using Tesseract.js (English). The OCR engine and language data are bundled locally and loaded only on this page. | Tesseract.js से सीधे ब्राउज़र में फ़ोटो से English text निकालें। OCR इंजन और भाषा डेटा इसी पेज पर लोकल लोड होता है। | Tesseract.js ने थेट ब्राउझरमध्ये फोटोमधून English text काढा. OCR इंजिन आणि भाषा डेटा याच पेजवर लोकल लोड होतो. |
| `imageOcr.hin.title` | Hindi Image OCR (हिन्दी) | हिंदी फ़ोटो OCR (हिन्दी) | हिंदी फोटो OCR (हिन्दी) |
| `imageOcr.hin.description` | Extract Hindi (Devanagari) text from photos and screenshots locally using Tesseract.js. The OCR engine and Hindi language data are bundled locally and loaded only on this page. | Tesseract.js से सीधे ब्राउज़र में फ़ोटो और स्क्रीनशॉट से हिंदी (देवनागरी) text निकालें। OCR इंजन और हिंदी डेटा इसी पेज पर लोकल लोड होता है। | Tesseract.js ने थेट ब्राउझरमध्ये फोटो आणि स्क्रीनशॉटमधून हिंदी (देवनागरी) text काढा. OCR इंजिन आणि हिंदी डेटा याच पेजवर लोकल लोड होतो. |
| `imageOcr.mar.title` | Marathi Image OCR (मराठी) | मराठी फ़ोटो OCR (मराठी) | मराठी फोटो OCR (मराठी) |
| `imageOcr.mar.description` | Extract Marathi (Devanagari) text from photos and screenshots locally using Tesseract.js. The OCR engine and Marathi language data are bundled locally and loaded only on this page. | Tesseract.js से सीधे ब्राउज़र में फ़ोटो और स्क्रीनशॉट से मराठी (देवनागरी) text निकालें। OCR इंजन और मराठी डेटा इसी पेज पर लोकल लोड होता है। | Tesseract.js ने थेट ब्राउझरमध्ये फोटो आणि स्क्रीनशॉटमधून मराठी (देवनागरी) text काढा. OCR इंजिन आणि मराठी डेटा याच पेजवर लोकल लोड होतो. |
| `imageOcr.dropzone.choose` | Choose an image | फ़ोटो चुनें | फोटो निवडा |
| `imageOcr.dropzone.replace` | Replace image | दूसरी फ़ोटो चुनें | दुसरा फोटो निवडा |
| `imageOcr.dropzone.hint` | Clear, high-contrast scans and screenshots give the best accuracy | साफ़ और ज़्यादा कंट्रास्ट वाले स्कैन व स्क्रीनशॉट सबसे सही नतीजे देते हैं | स्पष्ट आणि जास्त कॉन्ट्रास्ट असलेले स्कॅन व स्क्रीनशॉट उत्तम अचूकता देतात |
| `imageOcr.languageLine` | Language: {lang} (bundled locally) | भाषा: {lang} (लोकल बंडल) | भाषा: {lang} (लोकल बंडल) |
| `imageOcr.workerHint` | Runs in a Web Worker using local worker, WASM core (~3.8 MB), and {lang} trained data ({size}) served from this host with no CDN calls. The first run takes a few seconds to initialize. | यह Web Worker में बिना किसी CDN कॉल के इसी साइट से लोकल वर्कर, WASM कोर (~3.8 MB) और {lang} डेटा ({size}) का उपयोग करता है। पहली बार शुरू होने में कुछ सेकंड लगते हैं। | हे Web Worker मध्ये कोणत्याही CDN कॉलशिवाय याच साइटवरून लोकल वर्कर, WASM कोर (~3.8 MB) आणि {lang} डेटा ({size}) वापरून चालते. पहिल्यांदा सुरू होण्यास काही सेकंद लागतात. |
| `imageOcr.statusStarting` | Starting OCR worker… | OCR वर्कर शुरू हो रहा है… | OCR वर्कर सुरू होत आहे… |
| `imageOcr.actionRunning` | Extracting text… | text निकाला जा रहा है… | text काढत आहे… |
| `imageOcr.actionRun` | Extract text | text निकालें | text काढा |
| `imageOcr.cancel` | Cancel | रद्द करें | रद्द करा |
| `imageOcr.noText` | No readable {lang} text was detected in this image. Try a sharper, higher-contrast image or crop closer to the text. | इस फ़ोटो में पढ़ने लायक {lang} text नहीं मिला। ज़्यादा साफ़ और तेज़ कंट्रास्ट वाली फ़ोटो आज़माएँ या text के पास क्रॉप करें। | या फोटोमध्ये वाचता येण्यासारखे {lang} text आढळले नाही. अधिक स्पष्ट, जास्त कॉन्ट्रास्टचा फोटो वापरा किंवा text जवळ क्रॉप करा. |
| `imageOcr.wordSingular` | word | शब्द | शब्द |
| `imageOcr.wordPlural` | words | शब्द | शब्द |
| `imageOcr.confidence` | {confidence}% confidence | {confidence}% सटीकता | {confidence}% अचूकता |
| `imageOcr.copied` | Copied | कॉपी हो गया | कॉपी झाले |
| `imageOcr.copyText` | Copy text | text कॉपी करें | text कॉपी करा |
| `imageOcr.downloadTxt` | Download .txt | .txt डाउनलोड करें | .txt डाउनलोड करा |
| `imageOcr.textareaAria` | Recognized OCR text | पहचाना गया OCR text | ओळखलेले OCR text |
| `removeBg.title` | Remove Background | फ़ोटो का बैकग्राउंड हटाएँ | फोटोचा बॅकग्राउंड काढा |
| `removeBg.description` | Cut out the background from portraits locally using a cached on-device AI model (MODNet). No uploads or external CDNs. | डिवाइस में सेव लोकल AI मॉडल (MODNet) की मदद से पोर्ट्रेट फ़ोटो का बैकग्राउंड हटाएँ। कोई अपलोड या बाहरी CDN नहीं। | डिवाइसमध्ये सेव्ह केलेल्या लोकल AI मॉडेल (MODNet) ने पोर्ट्रेट फोटोचा बॅकग्राउंड काढा. अपलोड किंवा बाहेरील CDN नाही. |
| `removeBg.portraitScopeTitle` | Best for people and portraits. | लोगों और पोर्ट्रेट फ़ोटो के लिए सबसे अच्छा। | माणसांच्या आणि पोर्ट्रेट फोटोसाठी उत्तम. |
| `removeBg.portraitScopeBody` | Input images are resized to at most {maxPx} px before processing so the tool runs reliably on phones and laptops. | फ़ोन और लैपटॉप पर आसानी से चलने के लिए फ़ोटो को प्रोसेस करने से पहले अधिकतम {maxPx} px तक छोटा किया जाता है। | फोन आणि लॅपटॉपवर नीट चालण्यासाठी प्रोसेस करण्याआधी फोटो जास्तीत जास्त {maxPx} px पर्यंत लहान केला जातो. |
| `removeBg.checkingCache` | Checking local model cache… | लोकल मॉडल कैश जाँचा जा रहा है… | लोकल मॉडेल कॅश तपासत आहे… |
| `removeBg.modelReadyTitle` | Local AI model ready ({size}) | लोकल AI मॉडल तैयार है ({size}) | लोकल AI मॉडेल तयार आहे ({size}) |
| `removeBg.modelReadyDesc` | Cached in browser storage ({cacheName}) · {mode}. Connect to the internet the first time you use this tool. Your files are not uploaded. | ब्राउज़र स्टोरेज ({cacheName}) में सेव · {mode}। पहली बार इस टूल के इस्तेमाल के लिए इंटरनेट से जुड़ें। आपकी फ़ाइलें अपलोड नहीं होतीं। | ब्राउझर स्टोरेज ({cacheName}) मध्ये सेव्ह · {mode}. हे टूल पहिल्यांदा वापरताना इंटरनेटशी जोडा. तुमच्या फाइल्स अपलोड केल्या जात नाहीत. |
| `removeBg.modeWebGpu` | WebGPU ready (WASM fallback) | WebGPU तैयार (WASM फ़ॉलबैक) | WebGPU तयार (WASM पर्याय) |
| `removeBg.modeWasm` | WASM mode | WASM मोड | WASM मोड |
| `removeBg.removeCache` | Remove cached model | सेव मॉडल हटाएँ | सेव्ह मॉडेल काढा |
| `removeBg.downloadTitle` | One-time local model download (~{size}) | एक बार का लोकल मॉडल डाउनलोड (~{size}) | एकदाच लोकल मॉडेल डाउनलोड (~{size}) |
| `removeBg.downloadDescBefore` | Connect to the internet the first time you use this tool. Your files are not uploaded. Downloads Xenova/modnet (quantized, 6.3 MB) and the local ONNX Runtime ({runtimeSize}) directly from this site and caches them under | पहली बार इस टूल के इस्तेमाल के लिए इंटरनेट से जुड़ें। आपकी फ़ाइलें अपलोड नहीं होतीं। यह इसी साइट से Xenova/modnet (quantized, 6.3 MB) और लोकल ONNX Runtime ({runtimeSize}) डाउनलोड करके | हे टूल पहिल्यांदा वापरताना इंटरनेटशी जोडा. तुमच्या फाइल्स अपलोड केल्या जात नाहीत. हे याच साइटवरून Xenova/modnet (quantized, 6.3 MB) आणि लोकल ONNX Runtime ({runtimeSize}) डाउनलोड करून |
| `removeBg.downloadDescAfter` | . Zero third-party CDNs. | में सेव करता है। कोई थर्ड-पार्टी CDN नहीं। | मध्ये सेव्ह करते. कोणतेही थर्ड-पार्टी CDN नाही. |
| `removeBg.runtimeWebGpu` | WebGPU + WASM, 16.1 MB | WebGPU + WASM, 16.1 MB | WebGPU + WASM, 16.1 MB |
| `removeBg.runtimeWasm` | WASM, 13.6 MB | WASM, 13.6 MB | WASM, 13.6 MB |
| `removeBg.cacheUnavailable` | Your browser does not expose the Cache API (it may be blocked in private mode). | आपका ब्राउज़र Cache API उपलब्ध नहीं कराता (प्राइवेट मोड में यह बंद हो सकता है)। | तुमच्या ब्राउझरमध्ये Cache API उपलब्ध नाही (प्रायव्हेट मोडमध्ये ते बंद असू शकते). |
| `removeBg.startingDownload` | Starting… | शुरू हो रहा है… | सुरू होत आहे… |
| `removeBg.downloadingFile` | Downloading {file}… | {file} डाउनलोड हो रहा है… | {file} डाउनलोड होत आहे… |
| `removeBg.downloadCancelled` | Download cancelled. | डाउनलोड रद्द किया गया। | डाउनलोड रद्द केले. |
| `removeBg.downloadErrorFallback` | Could not download the local model. Please check your connection and available storage. | लोकल मॉडल डाउनलोड नहीं हो सका। कृपया इंटरनेट कनेक्शन और खाली स्टोरेज जाँचें। | लोकल मॉडेल डाउनलोड करता आले नाही. कृपया इंटरनेट कनेक्शन आणि रिकामी जागा तपासा. |
| `removeBg.actionDownloading` | Downloading… | डाउनलोड हो रहा है… | डाउनलोड होत आहे… |
| `removeBg.actionDownload` | Download model ({size}) | मॉडल डाउनलोड करें ({size}) | मॉडेल डाउनलोड करा ({size}) |
| `removeBg.cancel` | Cancel | रद्द करें | रद्द करा |
| `removeBg.dropzone.label` | Choose a portrait photo | पोर्ट्रेट फ़ोटो चुनें | पोर्ट्रेट फोटो निवडा |
| `removeBg.dropzone.hint` | JPG, PNG, WebP, or BMP. Processed in a Web Worker on your device. | JPG, PNG, WebP या BMP। आपके डिवाइस के Web Worker में प्रोसेस होता है। | JPG, PNG, WebP किंवा BMP. तुमच्या डिवाइसच्या Web Worker मध्ये प्रोसेस होते. |
| `removeBg.selectedImage` | Selected image | चुनी गई फ़ोटो | निवडलेला फोटो |
| `removeBg.actionRemoving` | Removing background… | बैकग्राउंड हट रहा है… | बॅकग्राउंड काढत आहे… |
| `removeBg.actionRemove` | Remove background | बैकग्राउंड हटाएँ | बॅकग्राउंड काढा |
| `removeBg.needDownloadHint` | Click “Download model” above first to enable processing. | शुरू करने के लिए पहले ऊपर “मॉडल डाउनलोड करें” पर क्लिक करें। | सुरू करण्यासाठी आधी वर “मॉडेल डाउनलोड करा” वर क्लिक करा. |
| `removeBg.statusPreparing` | Preparing image… | फ़ोटो तैयार हो रही है… | फोटो तयार होत आहे… |
| `removeBg.statusDone` | Background removed locally ({device}) | लोकल स्तर पर बैकग्राउंड हटा ({device}) | लोकल पातळीवर बॅकग्राउंड निघाला ({device}) |
| `removeBg.originalTitle` | Original ({width} × {height} px) | असली फ़ोटो ({width} × {height} px) | मूळ फोटो ({width} × {height} px) |
| `removeBg.originalAlt` | Original photo before background removal | बैकग्राउंड हटाने से पहले की असली फ़ोटो | बॅकग्राउंड काढण्यापूर्वीचा मूळ फोटो |
| `removeBg.outputTitle` | Transparent PNG ({width} × {height} px) | पारदर्शी PNG ({width} × {height} px) | पारदर्शक PNG ({width} × {height} px) |
| `removeBg.outputAlt` | Portrait with transparent background on checkerboard | चेकरबोर्ड पर पारदर्शी बैकग्राउंड वाला पोर्ट्रेट | चेकरबोर्डवर पारदर्शक बॅकग्राउंडसह पोर्ट्रेट |
| `removeBg.ranWith` | Ran with {device} | {device} पर चला | {device} वर चालवले |
| `removeBg.downloadPng` | Download PNG | PNG डाउनलोड करें | PNG डाउनलोड करा |
