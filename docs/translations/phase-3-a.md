# Phase 3 Batch 3A — Hindi & Marathi Translation Review

> **Review status (`TR-2`):** Hindi (`hi`) and Marathi (`mr`) UI keys, SEO metadata, route headings/descriptions, and guide copy for all 11 remaining PDF tools are drafted and wired. **Marathi (`mr`) copy is queued for native Marathi reader review before final sign-off.**

- **Routes (11):** `/pdf/extract`, `/pdf/reorder`, `/pdf/duplicate-pages`, `/pdf/reverse`, `/pdf/page-tools`, `/pdf/crop`, `/pdf/to-text`, `/pdf/text-to-pdf`, `/pdf/metadata`, `/pdf/compare`, `/pdf/bookmarks`
- **Added keys:** 351 (`pdfPagesMore`: 129, `pdfCropAndText`: 136, `pdfCompareAndBookmarks`: 86)
- **Total dictionary keys:** 2,181 across `en`, `hi`, and `mr`

## 1. SEO Metadata (`hiSeo.ts` / `mrSeo.ts`)

| Route | Field | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `/pdf/extract` | title | PDF से पेज निकालें (Extract) \| Private Toolkit | PDF मधून पानं काढा (Extract) \| Private Toolkit |
| `/pdf/extract` | description | प्रीव्यू देखकर अपनी पसंद के PDF पेज चुनें और एक नई PDF या अलग ZIP file में सेव करें। सारा काम सीधे browser में, बिना upload के। | प्रिव्ह्यू पाहून हवी ती PDF पानं निवडा आणि नवीन PDF किंवा वेगळ्या ZIP file मध्ये सेव्ह करा. सगळं काम थेट browser मध्ये, अपलोडशिवाय. |
| `/pdf/reorder` | title | PDF पेज का क्रम बदलें \| Private Toolkit | PDF पानांचा क्रम बदला \| Private Toolkit |
| `/pdf/reorder` | description | PDF पेजों को खींचकर या तीर बटन से मनचाहे क्रम में लगाएँ और नई file सेव करें। पूरा काम बिना file upload के सीधे browser में। | PDF ची पानं ड्रॅग करून किंवा बाण बटणाने हव्या त्या क्रमाने लावा आणि नवीन file सेव्ह करा. सगळं काम थेट browser मध्ये, अपलोडशिवाय. |
| `/pdf/duplicate-pages` | title | PDF पेज कॉपी (Duplicate) करें \| Private Toolkit | PDF पानं कॉपी (Duplicate) करा \| Private Toolkit |
| `/pdf/duplicate-pages` | description | अपनी PDF के किसी भी पेज की एक या ज़्यादा कॉपी जोड़ें और नई PDF सेव करें। पूरा काम सीधे आपके browser में, बिना upload के। | तुमच्या PDF मधील कोणत्याही पानाची एक किंवा जास्त कॉपी जोडा आणि नवीन PDF सेव्ह करा. सगळं काम थेट browser मध्ये, अपलोडशिवाय. |
| `/pdf/reverse` | title | PDF पेज उल्टा (Reverse) करें \| Private Toolkit | PDF पानं उलटी (Reverse) करा \| Private Toolkit |
| `/pdf/reverse` | description | PDF के सभी पेजों का क्रम उल्टा करें ताकि आखिरी पेज पहले नंबर पर आ जाए। बिना file upload के सीधे browser में फ़्री सेव करें। | PDF मधील सर्व पानांचा क्रम उलटा करा जेणेकरून शेवटचे पान पहिले होईल. अपलोडशिवाय थेट browser मध्ये मोफत सेव्ह करा. |
| `/pdf/page-tools` | title | PDF में खाली पेज व साइज़ बदलें \| Private Toolkit | PDF मध्ये रिकामी पानं व साइज बदला \| Private Toolkit |
| `/pdf/page-tools` | description | PDF में कहीं भी खाली पेज जोड़ें या सभी पेजों को A4 अथवा Letter साइज़ में बदलें। सारा काम सीधे browser में, बिना upload के। | PDF मध्ये कुठेही रिकामी पानं जोडा किंवा सर्व पानं A4 अथवा Letter साइजमध्ये बदला. सगळं काम थेट browser मध्ये, अपलोडशिवाय. |
| `/pdf/crop` | title | PDF क्रॉप करें – मार्जिन काटें \| Private Toolkit | PDF क्रॉप करा – मार्जिन कापा \| Private Toolkit |
| `/pdf/crop` | description | लाइव प्रीव्यू देखकर PDF के सफ़ेद किनारे और मार्जिन क्रॉप करें। सभी पेज या चुने पेज पर लागू करें, सीधे browser में बिना upload के। | लाइव्ह प्रिव्ह्यू पाहून PDF च्या पांढऱ्या कडा आणि मार्जिन क्रॉप करा. सर्व किंवा निवडलेल्या पानांवर लागू करा, अपलोडशिवाय. |
| `/pdf/to-text` | title | PDF से text निकालें (.txt) \| Private Toolkit | PDF मधून text काढा (.txt) \| Private Toolkit |
| `/pdf/to-text` | description | PDF का सेलेक्ट होने वाला text निकालें, तुरंत कॉपी करें या .txt file डाउनलोड करें। सारा काम सीधे browser में, बिना upload के। | PDF मधून निवडता येणारे text काढा, लगेच कॉपी करा किंवा .txt file डाउनलोड करा. सगळं काम थेट browser मध्ये, अपलोडशिवाय. |
| `/pdf/text-to-pdf` | title | Text से PDF बनाएँ (.txt) \| Private Toolkit | Text मधून PDF बनवा (.txt) \| Private Toolkit |
| `/pdf/text-to-pdf` | description | लिखा हुआ text या .txt file से साफ़ A4 या Letter PDF बनाएँ। फ़ॉन्ट साइज़ व मार्जिन बदलें, सीधे browser में बिना upload के। | टाइप केलेले text किंवा .txt file मधून स्वच्छ A4 किंवा Letter PDF बनवा. फॉन्ट साइज व मार्जिन बदला, थेट browser मध्ये अपलोडशिवाय. |
| `/pdf/metadata` | title | PDF जानकारी देखें व हटाएँ \| Private Toolkit | PDF माहिती पहा आणि काढा \| Private Toolkit |
| `/pdf/metadata` | description | PDF में छुपी Author, Title, Subject और तारीख जैसी जानकारी देखें और चुने हुए फ़ील्ड साफ़ करें। सीधे browser में, बिना upload के। | PDF मधील लपलेली Author, Title, Subject आणि तारीख अशी माहिती पहा व निवडलेले फील्ड काढा. थेट browser मध्ये, अपलोडशिवाय. |
| `/pdf/compare` | title | दो PDF की तुलना करें (Compare) \| Private Toolkit | दोन PDF ची तुलना करा (Compare) \| Private Toolkit |
| `/pdf/compare` | description | दो PDF file की पेज दर पेज तुलना करें, जोड़े व हटाए text देखें और साथ-साथ प्रीव्यू जांचें। सीधे browser में, बिना upload के। | दोन PDF file ची पान-दर-पान तुलना करा, जोडलेला व काढलेला text पहा आणि एकत्र प्रिव्ह्यू तपासा. थेट browser मध्ये, अपलोडशिवाय. |
| `/pdf/bookmarks` | title | PDF बुकमार्क (Outline) बदलें \| Private Toolkit | PDF बुकमार्क (Outline) बदला \| Private Toolkit |
| `/pdf/bookmarks` | description | PDF बुकमार्क देखें, हिन्दी या मराठी सहित शीर्षक, पेज नंबर व क्रम बदलें और नई कॉपी सेव करें। सीधे browser में, बिना upload के। | PDF बुकमार्क पहा, मराठी किंवा हिंदीसह शीर्षक, पान नंबर व क्रम बदला आणि नवीन कॉपी सेव्ह करा. थेट browser मध्ये, अपलोडशिवाय. |

## 2. Dictionary — `pdfPagesMore.ts` (129 keys)

| Key | English (`en`) | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `extractPages.title` | Extract Pages | PDF से पेज निकालें (Extract Pages) | PDF मधून पानं काढा (Extract Pages) |
| `extractPages.description` | Tap page thumbnails to pick the pages you want to save as a new PDF or ZIP. | पेज प्रीव्यू पर क्लिक करके वे पेज चुनें जिन्हें आप नई PDF या ZIP में सेव करना चाहते हैं। | पानांच्या प्रिव्ह्यूवर टॅप करून तुम्हाला नवीन PDF किंवा ZIP मध्ये सेव्ह करायची पानं निवडा. |
| `extractPages.dropzone.choose` | Choose a PDF file | एक PDF file चुनें | एक PDF file निवडा |
| `extractPages.dropzone.replace` | Replace PDF file | PDF file बदलें | PDF file बदला |
| `extractPages.dropzone.hint` | Tap to browse or drag and drop a single PDF | PDF चुनने के लिए टैप करें या खींचकर छोड़ें | PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा |
| `extractPages.statusRendering` | Rendering page thumbnails… | पेज प्रीव्यू तैयार हो रहे हैं… | पानांचे प्रिव्ह्यू तयार होत आहेत… |
| `extractPages.statusRenderingPage` | Rendering page {done} of {total}… | पेज {done} / {total} बन रहा है… | पान {done} / {total} तयार होत आहे… |
| `extractPages.statusPreparing` | Preparing pages… | पेज तैयार हो रहे हैं… | पानं तयार होत आहेत… |
| `extractPages.statusExtractedZip` | Extracted {count} PDFs into a ZIP archive | {count} PDF को ZIP में निकाला गया | {count} PDF एका ZIP मध्ये काढल्या |
| `extractPages.statusExtractedOne` | Extracted {count} page | {count} पेज निकाला गया | {count} पान काढले |
| `extractPages.statusExtractedMany` | Extracted {count} pages | {count} पेज निकाले गए | {count} पानं काढली |
| `extractPages.passwordNote` | Used only in memory to unlock this file. Unlocked PDF pages are rebuilt from rendered images when saving. | यह पासवर्ड केवल मेमोरी में file खोलने के लिए इस्तेमाल होता है। सेव करते समय अनलॉक PDF पेज image से दोबारा बनते हैं। | हा पासवर्ड फक्त मेमरीमध्ये file उघडण्यासाठी वापरला जातो. सेव्ह करताना अनलॉक PDF पानं image मधून पुन्हा बनवली जातात. |
| `extractPages.selectedCount` | {selected} of {total} selected | {total} में से {selected} चुने गए | {total} पैकी {selected} निवडली |
| `extractPages.selectAll` | Select all | सभी चुनें | सर्व निवडा |
| `extractPages.clear` | Clear | हटाएँ | साफ करा |
| `extractPages.pageAria` | Page {page} | पेज {page} | पान {page} |
| `extractPages.pageAriaSelected` | Page {page}, selected | पेज {page}, चुना हुआ | पान {page}, निवडलेले |
| `extractPages.pageLabel` | Page {page} | पेज {page} | पान {page} |
| `extractPages.outputFormatLabel` | Output format | आउटपुट फ़ॉर्मेट | आउटपुट फॉरमॅट |
| `extractPages.modeSingle` | Single PDF | एक PDF | एकच PDF |
| `extractPages.modeZip` | Separate (ZIP) | अलग-अलग (ZIP) | वेगवेगळ्या (ZIP) |
| `extractPages.actionExtracting` | Extracting… | पेज निकल रहे हैं… | पानं काढत आहे… |
| `extractPages.actionSelectFirst` | Select pages to extract | निकालने के लिए पेज चुनें | काढण्यासाठी पानं निवडा |
| `extractPages.actionExtractOne` | Extract {count} page | {count} पेज निकालें | {count} पान काढा |
| `extractPages.actionExtractMany` | Extract {count} pages | {count} पेज निकालें | {count} पानं काढा |
| `extractPages.downloadZip` | Download ZIP | ZIP डाउनलोड करें | ZIP डाउनलोड करा |
| `extractPages.downloadPdf` | Download PDF | PDF डाउनलोड करें | PDF डाउनलोड करा |
| `extractPages.serviceExtractingOne` | Extracting {count} page… | {count} पेज निकाला जा रहा है… | {count} पान काढले जात आहे… |
| `extractPages.serviceExtractingMany` | Extracting {count} pages… | {count} पेज निकाले जा रहे हैं… | {count} पानं काढली जात आहेत… |
| `extractPages.serviceSaving` | Saving PDF… | PDF सेव हो रही है… | PDF सेव्ह होत आहे… |
| `reorderPdf.title` | Reorder PDF Pages | PDF पेजों का क्रम बदलें | PDF पानांचा क्रम बदला |
| `reorderPdf.description` | Drag pages into new spots or use the arrow buttons to arrange your PDF pages in order. | पेजों को खींचकर नई जगह रखें या तीर बटन से अपनी PDF के पेज सही क्रम में लगाएँ। | पानं ड्रॅग करून नवीन जागी ठेवा किंवा बाण बटणांनी तुमची PDF पानं योग्य क्रमाने लावा. |
| `reorderPdf.dropzone.choose` | Choose a PDF file | एक PDF file चुनें | एक PDF file निवडा |
| `reorderPdf.dropzone.replace` | Replace PDF file | PDF file बदलें | PDF file बदला |
| `reorderPdf.dropzone.hint` | Tap to browse or drag and drop a single PDF | PDF चुनने के लिए टैप करें या खींचकर छोड़ें | PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा |
| `reorderPdf.passwordNote` | Used only in memory to unlock this file. Unlocked PDF pages are rebuilt from rendered images when saving. | यह पासवर्ड केवल मेमोरी में file खोलने के लिए इस्तेमाल होता है। सेव करते समय अनलॉक PDF पेज image से दोबारा बनते हैं। | हा पासवर्ड फक्त मेमरीमध्ये file उघडण्यासाठी वापरला जातो. सेव्ह करताना अनलॉक PDF पानं image मधून पुन्हा बनवली जातात. |
| `reorderPdf.pageSingular` | page | पेज | पान |
| `reorderPdf.pagePlural` | pages | पेज | पानं |
| `reorderPdf.dragHint` | Drag or use arrows to move | खींचकर या तीर बटन से हटाएँ | ड्रॅग करून किंवा बाणाने हलवा |
| `reorderPdf.reverseOrder` | Reverse order | क्रम उल्टा करें | क्रम उलटा करा |
| `reorderPdf.resetOrder` | Reset order | क्रम रीसेट करें | क्रम Reset करा |
| `reorderPdf.imgAlt` | Page {current} (originally page {original}) | पेज {current} (मूल पेज {original}) | पान {current} (मूळ पान {original}) |
| `reorderPdf.wasPage` |  · was {original} |  · पहले {original} |  · आधी {original} |
| `reorderPdf.moveEarlierAria` | Move page {page} earlier | पेज {page} पहले ले जाएँ | पान {page} आधी न्या |
| `reorderPdf.moveLaterAria` | Move page {page} later | पेज {page} बाद में ले जाएँ | पान {page} नंतर न्या |
| `reorderPdf.earlier` | Earlier | पहले | आधी |
| `reorderPdf.later` | Later | बाद में | नंतर |
| `reorderPdf.outputFilenameLabel` | Output filename | आउटपुट file का नाम | आउटपुट file चे नाव |
| `reorderPdf.actionSaving` | Saving… | सेव हो रहा है… | सेव्ह होत आहे… |
| `reorderPdf.actionSave` | Save reordered PDF | नए क्रम में PDF सेव करें | नवीन क्रमाने PDF सेव्ह करा |
| `reorderPdf.downloadPdf` | Download PDF | PDF डाउनलोड करें | PDF डाउनलोड करा |
| `duplicatePdf.title` | Duplicate PDF Pages | PDF पेज कॉपी करें (Duplicate) | PDF पानं कॉपी करा (Duplicate) |
| `duplicatePdf.description` | Click Copy on any page to insert extra copies right inside your PDF. | किसी भी पेज पर कॉपी दबाकर अपनी PDF के अंदर ही अतिरिक्त कॉपी जोड़ें। | कोणत्याही पानावर कॉपी क्लिक करून तुमच्या PDF मध्येच जास्तीच्या कॉपी जोडा. |
| `duplicatePdf.dropzone.choose` | Choose a PDF file | एक PDF file चुनें | एक PDF file निवडा |
| `duplicatePdf.dropzone.replace` | Replace PDF file | PDF file बदलें | PDF file बदला |
| `duplicatePdf.dropzone.hint` | Tap to browse or drag and drop a single PDF | PDF चुनने के लिए टैप करें या खींचकर छोड़ें | PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा |
| `duplicatePdf.passwordNote` | Used only in memory to unlock this file. Unlocked PDF pages are rebuilt from rendered images when saving. | यह पासवर्ड केवल मेमोरी में file खोलने के लिए इस्तेमाल होता है। सेव करते समय अनलॉक PDF पेज image से दोबारा बनते हैं। | हा पासवर्ड फक्त मेमरीमध्ये file उघडण्यासाठी वापरला जातो. सेव्ह करताना अनलॉक PDF पानं image मधून पुन्हा बनवली जातात. |
| `duplicatePdf.pageSingular` | page | पेज | पान |
| `duplicatePdf.pagePlural` | pages | पेज | पानं |
| `duplicatePdf.totalSuffix` | total | कुल | एकूण |
| `duplicatePdf.addedSuffix` |  · +{count} added |  · +{count} जोड़े गए |  · +{count} जोडली |
| `duplicatePdf.reset` | Reset | रीसेट | रीसेट |
| `duplicatePdf.imgAlt` | Page {current} (from original page {original}) | पेज {current} (मूल पेज {original} की कॉपी) | पान {current} (मूळ पान {original} ची कॉपी) |
| `duplicatePdf.copyOf` |  · copy of {original} |  · {original} की कॉपी |  · {original} ची कॉपी |
| `duplicatePdf.copyAria` | Make a copy of page {page} | पेज {page} की कॉपी बनाएँ | पान {page} ची कॉपी बनवा |
| `duplicatePdf.copy` | + Copy | + कॉपी | + कॉपी |
| `duplicatePdf.removeAria` | Remove page {page} | पेज {page} हटाएँ | पान {page} काढा |
| `duplicatePdf.remove` | Remove | हटाएँ | काढा |
| `duplicatePdf.outputFilenameLabel` | Output filename | आउटपुट file का नाम | आउटपुट file चे नाव |
| `duplicatePdf.actionSaving` | Saving… | सेव हो रहा है… | सेव्ह होत आहे… |
| `duplicatePdf.actionSaveOne` | Save PDF ({count} page) | PDF सेव करें ({count} पेज) | PDF सेव्ह करा ({count} पान) |
| `duplicatePdf.actionSaveMany` | Save PDF ({count} pages) | PDF सेव करें ({count} पेज) | PDF सेव्ह करा ({count} पानं) |
| `duplicatePdf.downloadPdf` | Download PDF | PDF डाउनलोड करें | PDF डाउनलोड करा |
| `reversePdf.title` | Reverse PDF Pages | PDF पेज उल्टा (Reverse) करें | PDF पानं उलटी (Reverse) करा |
| `reversePdf.description` | Flip a PDF backwards so the last page comes first. | PDF को उल्टा करें ताकि आखिरी पेज पहले नंबर पर आए। | PDF उलटी करा जेणेकरून शेवटचे पान पहिल्यांदा येईल. |
| `reversePdf.dropzone.choose` | Choose a PDF file | एक PDF file चुनें | एक PDF file निवडा |
| `reversePdf.dropzone.replace` | Replace PDF file | PDF file बदलें | PDF file बदला |
| `reversePdf.dropzone.hint` | Tap to browse or drag and drop a single PDF | PDF चुनने के लिए टैप करें या खींचकर छोड़ें | PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा |
| `reversePdf.passwordNote` | Used only in memory to unlock this file. Unlocked PDF pages are rebuilt from rendered images when saving. | यह पासवर्ड केवल मेमोरी में file खोलने के लिए इस्तेमाल होता है। सेव करते समय अनलॉक PDF पेज image से दोबारा बनते हैं। | हा पासवर्ड फक्त मेमरीमध्ये file उघडण्यासाठी वापरला जातो. सेव्ह करताना अनलॉक PDF पानं image मधून पुन्हा बनवली जातात. |
| `reversePdf.pageSingular` | page | पेज | पान |
| `reversePdf.pagePlural` | pages | पेज | पानं |
| `reversePdf.orderReversed` | Order: {total} → 1 (reversed) | क्रम: {total} → 1 (उल्टा) | क्रम: {total} → 1 (उलटा) |
| `reversePdf.orderOriginal` | Order: 1 → {total} (original) | क्रम: 1 → {total} (असली) | क्रम: 1 → {total} (मूळ) |
| `reversePdf.switchToOriginal` | Switch to original order | असली क्रम पर जाएँ | मूळ क्रमावर जा |
| `reversePdf.flipToReversed` | Flip to reversed order | उल्टे क्रम में बदलें | उलट्या क्रमावर बदला |
| `reversePdf.imgAlt` | New page {current} (was page {original}) | नया पेज {current} (पहले पेज {original}) | नवीन पान {current} (आधीचे पान {original}) |
| `reversePdf.newPageLabel` | New page {page} | नया पेज {page} | नवीन पान {page} |
| `reversePdf.wasPage` |  · was {original} |  · पहले {original} |  · आधी {original} |
| `reversePdf.outputFilenameLabel` | Output filename | आउटपुट file का नाम | आउटपुट file चे नाव |
| `reversePdf.actionSaving` | Saving… | सेव हो रहा है… | सेव्ह होत आहे… |
| `reversePdf.actionReverseSave` | Reverse & save PDF | उल्टा करके PDF सेव करें | उलटवून PDF सेव्ह करा |
| `reversePdf.actionSave` | Save PDF | PDF सेव करें | PDF सेव्ह करा |
| `reversePdf.downloadPdf` | Download PDF | PDF डाउनलोड करें | PDF डाउनलोड करा |
| `pageTools.title` | Add Blank Pages & Resize | खाली पेज जोड़ें और PDF साइज़ बदलें | रिकामी पानं जोडा आणि PDF साइज बदला |
| `pageTools.description` | Add empty pages at any spot or resize PDF pages to standard A4 or Letter size. | कहीं भी खाली पेज जोड़ें या PDF पेजों को मानक A4 या Letter साइज़ में बदलें। | कुठेही रिकामी पानं जोडा किंवा PDF पानं मानक A4 किंवा Letter साइजमध्ये बदला. |
| `pageTools.dropzone.choose` | Choose a PDF file | एक PDF file चुनें | एक PDF file निवडा |
| `pageTools.dropzone.replace` | Replace PDF file | PDF file बदलें | PDF file बदला |
| `pageTools.dropzone.hint` | Tap to browse or drag and drop a single PDF | PDF चुनने के लिए टैप करें या खींचकर छोड़ें | PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा |
| `pageTools.previewAlt` | First page preview of {name} | {name} का पहला पेज प्रीव्यू | {name} चा पहिल्या पानाचा प्रिव्ह्यू |
| `pageTools.pageSingular` | page | पेज | पान |
| `pageTools.pagePlural` | pages | पेज | पानं |
| `pageTools.passwordNote` | Used only in memory to unlock this file. Unlocked PDF pages are rebuilt from rendered images when saving. | यह पासवर्ड केवल मेमोरी में file खोलने के लिए इस्तेमाल होता है। सेव करते समय अनलॉक PDF पेज image से दोबारा बनते हैं। | हा पासवर्ड फक्त मेमरीमध्ये file उघडण्यासाठी वापरला जातो. सेव्ह करताना अनलॉक PDF पानं image मधून पुन्हा बनवली जातात. |
| `pageTools.insertTitle` | Insert blank pages | खाली पेज जोड़ें | रिकामी पानं जोडा |
| `pageTools.toggleOn` | On | चालू | चालू |
| `pageTools.toggleOff` | Off | बंद | बंद |
| `pageTools.positionLabel` | Position | जगह | जागा |
| `pageTools.positionAria` | Blank page position | खाली पेज की जगह | रिकाम्या पानाची जागा |
| `pageTools.pos.start` | At start | शुरू में | सुरुवातीला |
| `pageTools.pos.before` | Before page | पेज से पहले | पानाआधी |
| `pageTools.pos.after` | After page | पेज के बाद | पानानंतर |
| `pageTools.pos.end` | At end | आखिर में | शेवटी |
| `pageTools.beforePageLabel` | Before page number (1–{total}) | किस पेज से पहले (1–{total}) | कोणत्या पानाआधी (1–{total}) |
| `pageTools.afterPageLabel` | After page number (1–{total}) | किस पेज के बाद (1–{total}) | कोणत्या पानानंतर (1–{total}) |
| `pageTools.blankCountLabel` | Number of blank pages (1–100) | खाली पेजों की संख्या (1–100) | रिकाम्या पानांची संख्या (1–100) |
| `pageTools.blankSizeLabel` | Blank page size | खाली पेज का साइज़ | रिकाम्या पानाचा साइज |
| `pageTools.blankSizeAria` | Blank page size | खाली पेज का साइज़ | रिकाम्या पानाचा साइज |
| `pageTools.size.match` | Match document | दस्तावेज़ जैसा | डॉक्युमेंटप्रमाणे |
| `pageTools.resizeTitle` | Resize pages to A4 / Letter | पेज को A4 / Letter में बदलें | पानं A4 / Letter मध्ये बदला |
| `pageTools.preserveOrientationTitle` | Preserve landscape orientation | चौड़ी (landscape) दिशा बनाए रखें | रुंद (landscape) दिशा कायम ठेवा |
| `pageTools.preserveOrientationDesc` | Keeps wide pages in landscape {target}. | चौड़े पेजों को landscape {target} में ही रखता है। | रुंद पानं landscape {target} मध्येच ठेवते. |
| `pageTools.resizeHint` | Scales and centers existing page content proportionally to fit without cropping. | मौजूदा पेज सामग्री को बिना काटे अनुपात में छोटा-बड़ा करके बीच में फिट करता है। | विद्यमान पानातील मजकूर न कापता प्रमाणबद्ध रीतीने मध्यभागी बसवते. |
| `pageTools.statusPreparing` | Preparing PDF… | PDF तैयार हो रही है… | PDF तयार होत आहे… |
| `pageTools.statusProcessingPage` | Processing page {done} of {total}… | पेज {done} / {total} प्रोसेस हो रहा है… | पान {done} / {total} प्रोसेस होत आहे… |
| `pageTools.statusSaving` | Saving PDF… | PDF सेव हो रही है… | PDF सेव्ह होत आहे… |
| `pageTools.statusSavedOne` | Saved PDF with {count} page | {count} पेज वाली PDF सेव हुई | {count} पानाची PDF सेव्ह झाली |
| `pageTools.statusSavedMany` | Saved PDF with {count} pages | {count} पेजों वाली PDF सेव हुई | {count} पानांची PDF सेव्ह झाली |
| `pageTools.actionBuilding` | Building PDF… | PDF बन रही है… | PDF तयार होत आहे… |
| `pageTools.actionApply` | Apply & build PDF | लागू करें और PDF बनाएँ | लागू करा आणि PDF बनवा |
| `pageTools.downloadPdf` | Download PDF | PDF डाउनलोड करें | PDF डाउनलोड करा |

## 3. Dictionary — `pdfCropAndText.ts` (136 keys)

| Key | English (`en`) | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `cropPdf.title` | Crop PDF | PDF क्रॉप करें (मार्जिन काटें) | PDF क्रॉप करा (मार्जिन कापा) |
| `cropPdf.description` | Drag a crop box over a page thumbnail to trim margins on all pages or a chosen page range, with live before/after previews. | लाइव पहले/बाद प्रीव्यू के साथ पेज पर क्रॉप बॉक्स खींचकर सभी पेजों या चुने हुए पेजों के मार्जिन काटें। | लाइव्ह आधी/नंतरच्या प्रिव्ह्यूसह पानावर क्रॉप बॉक्स ड्रॅग करून सर्व किंवा निवडक पानांचे मार्जिन कापा. |
| `cropPdf.infoBeforeCode` | Uses PDF  | साफ़ text और vector quality बनाए रखने के लिए सीधे आपके browser में PDF  | स्वच्छ text आणि vector गुणवत्ता ठेवण्यासाठी थेट तुमच्या browser मध्ये PDF  |
| `cropPdf.infoAfterCode` |  directly in your browser to preserve crisp text and vector quality. Cropping hides content outside the box visually—it does not permanently redact hidden objects. |  इस्तेमाल होता है। क्रॉपिंग बॉक्स के बाहर का हिस्सा सिर्फ़ देखने से छुपाता है — यह निजी जानकारी को स्थायी रूप से नहीं मिटाता। |  वापरले जाते. क्रॉपिंग बॉक्सबाहेरील भाग फक्त दिसायचा बंद होतो — तो खाजगी माहिती कायमची पुसत नाही. |
| `cropPdf.dropzone.choose` | Choose a PDF file | एक PDF file चुनें | एक PDF file निवडा |
| `cropPdf.dropzone.replace` | Replace PDF file | PDF file बदलें | PDF file बदला |
| `cropPdf.dropzone.hint` | Tap to browse or drag and drop a PDF (no uploads) | PDF चुनने के लिए टैप करें या खींचकर छोड़ें (कोई upload नहीं) | PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा (अपलोड नाही) |
| `cropPdf.pageSingular` | page | पेज | पान |
| `cropPdf.pagePlural` | pages | पेज | पानं |
| `cropPdf.passwordNote` | Used only in memory to open and crop this PDF. | इस PDF को खोलने और क्रॉप करने के लिए केवल मेमोरी में इस्तेमाल होता है। | ही PDF उघडण्यासाठी आणि क्रॉप करण्यासाठी फक्त मेमरीमध्ये वापरला जातो. |
| `cropPdf.preset.full` | Full page | पूरा पेज | पूर्ण पान |
| `cropPdf.preset.trim5` | 5% trim | 5% काटें | 5% कापा |
| `cropPdf.preset.trim10` | 10% trim | 10% काटें | 10% कापा |
| `cropPdf.preset.trim15` | 15% trim | 15% काटें | 15% कापा |
| `cropPdf.resetBoxAria` | Reset crop box | क्रॉप बॉक्स रीसेट करें | क्रॉप बॉक्स Reset करा |
| `cropPdf.resetBox` | Reset box | बॉक्स रीसेट करें | बॉक्स Reset करा |
| `cropPdf.prevPageAria` | Previous page | पिछला पेज | मागचे पान |
| `cropPdf.nextPageAria` | Next page | अगला पेज | पुढचे पान |
| `cropPdf.pageIndicator` | Page {current} / {total} | पेज {current} / {total} | पान {current} / {total} |
| `cropPdf.beforeHeading` | Drag crop box (Before · page {page}) | क्रॉप बॉक्स खींचें (पहले · पेज {page}) | क्रॉप बॉक्स ड्रॅग करा (आधी · पान {page}) |
| `cropPdf.renderingPage` | Rendering page… | पेज लोड हो रहा है… | पान लोड होत आहे… |
| `cropPdf.originalImgAlt` | Original PDF page {page} | मूल PDF पेज {page} | मूळ PDF पान {page} |
| `cropPdf.cropAreaAria` | PDF crop area | PDF क्रॉप एरिया | PDF क्रॉप क्षेत्र |
| `cropPdf.resizeCornerAria` | Resize {corner} corner | {corner} कोने का साइज़ बदलें | {corner} कोपऱ्याचा आकार बदला |
| `cropPdf.resizeEdgeAria` | Resize {edge} edge | {edge} किनारे का साइज़ बदलें | {edge} कडेचा आकार बदला |
| `cropPdf.trimReadout` | Trim: L {left}% · T {top}% · R {right}% · B {bottom}% | कट: बाएँ {left}% · ऊपर {top}% · दाएँ {right}% · नीचे {bottom}% | काप: डावीकडे {left}% · वर {top}% · उजवीकडे {right}% · खाली {bottom}% |
| `cropPdf.afterHeading` | After crop preview | क्रॉप के बाद का प्रीव्यू | क्रॉपनंतरचा प्रिव्ह्यू |
| `cropPdf.afterCanvasAria` | Cropped PDF page {page} preview | क्रॉप किया PDF पेज {page} प्रीव्यू | क्रॉप केलेल्या PDF पान {page} चा प्रिव्ह्यू |
| `cropPdf.beforeSize` | Before: {w} × {h} pt | पहले: {w} × {h} pt | आधी: {w} × {h} pt |
| `cropPdf.afterSize` | After: {w} × {h} pt | बाद में: {w} × {h} pt | नंतर: {w} × {h} pt |
| `cropPdf.applyToLabel` | Apply crop to | क्रॉप लागू करें | क्रॉप लागू करा |
| `cropPdf.applyToAria` | Pages to crop | क्रॉप करने वाले पेज | क्रॉप करण्याची पानं |
| `cropPdf.modeAll` | All pages | सभी पेज | सर्व पानं |
| `cropPdf.modeAllWithCount` | All pages ({count}) | सभी पेज ({count}) | सर्व पानं ({count}) |
| `cropPdf.modeRange` | Page range | पेज रेंज | पान रेंज |
| `cropPdf.rangePlaceholder` | e.g. 1-3, 5 (max {total}) | जैसे 1-3, 5 (अधिकतम {total}) | उदा. 1-3, 5 (कमाल {total}) |
| `cropPdf.rangeAria` | Page range to crop | क्रॉप करने के लिए पेज रेंज | क्रॉप करण्यासाठी पान रेंज |
| `cropPdf.outputFilenameLabel` | Output filename | आउटपुट file का नाम | आउटपुट file चे नाव |
| `cropPdf.outputFilenamePlaceholder` | cropped-document | cropped-document | cropped-document |
| `cropPdf.statusPreparing` | Preparing PDF… | PDF तैयार हो रही है… | PDF तयार होत आहे… |
| `cropPdf.statusCroppingPage` | Cropping page {done} of {total}… | पेज {done} / {total} क्रॉप हो रहा है… | पान {done} / {total} क्रॉप होत आहे… |
| `cropPdf.statusSaving` | Saving cropped PDF… | क्रॉप की गई PDF सेव हो रही है… | क्रॉप केलेली PDF सेव्ह होत आहे… |
| `cropPdf.statusCroppedOne` | Cropped {count} page | {count} पेज क्रॉप किया गया | {count} पान क्रॉप केले |
| `cropPdf.statusCroppedMany` | Cropped {count} pages | {count} पेज क्रॉप किए गए | {count} पानं क्रॉप केली |
| `cropPdf.actionCropping` | Cropping PDF… | PDF क्रॉप हो रही है… | PDF क्रॉप होत आहे… |
| `cropPdf.actionCrop` | Crop PDF | PDF क्रॉप करें | PDF क्रॉप करा |
| `cropPdf.croppedCountOne` | {count} page cropped | {count} पेज क्रॉप हुआ | {count} पान क्रॉप झाले |
| `cropPdf.croppedCountMany` | {count} pages cropped | {count} पेज क्रॉप हुए | {count} पानं क्रॉप झाली |
| `cropPdf.downloadPdf` | Download cropped PDF | क्रॉप की गई PDF डाउनलोड करें | क्रॉप केलेली PDF डाउनलोड करा |
| `pdfToText.title` | PDF to Text | PDF से text निकालें (.txt) | PDF मधून text काढा (.txt) |
| `pdfToText.description` | Extract selectable text from a PDF right in your browser, then copy it or download as a .txt file. | सीधे अपने browser में PDF से सेलेक्ट होने वाला text निकालें, कॉपी करें या .txt file के रूप में डाउनलोड करें। | थेट तुमच्या browser मध्ये PDF मधून निवडता येणारे text काढा, कॉपी करा किंवा .txt file म्हणून डाउनलोड करा. |
| `pdfToText.scannedWarning` | Scanned PDFs and image-only pages have no text layer and cannot be extracted without OCR. | स्कैन की गई PDF और केवल फ़ोटो वाले पेजों में text लेयर नहीं होती, इन्हें बिना OCR के नहीं निकाला जा सकता। | स्कॅन PDF आणि फक्त फोटो असलेल्या पानांमध्ये text लेयर नसतो, तो OCR शिवाय काढता येत नाही. |
| `pdfToText.dropzone.choose` | Choose a PDF file | एक PDF file चुनें | एक PDF file निवडा |
| `pdfToText.dropzone.replace` | Replace PDF file | PDF file बदलें | PDF file बदला |
| `pdfToText.dropzone.hint` | Tap to browse or drag and drop a single PDF | PDF चुनने के लिए टैप करें या खींचकर छोड़ें | PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा |
| `pdfToText.pageSingular` | page | पेज | पान |
| `pdfToText.pagePlural` | pages | पेज | पानं |
| `pdfToText.passwordNote` | Used only in memory to unlock this file for text extraction. | text निकालने के लिए यह पासवर्ड केवल मेमोरी में इस्तेमाल होता है। | text काढण्यासाठी हा पासवर्ड फक्त मेमरीमध्ये वापरला जातो. |
| `pdfToText.includeHeadersTitle` | Include page headers | पेज हेडर जोड़ें | पान हेडर जोडा |
| `pdfToText.includeHeadersDesc` | Adds “--- Page N ---” between pages. | पेजों के बीच “--- Page N ---” जोड़ता है। | पानांमध्ये “--- Page N ---” ओळ जोडते. |
| `pdfToText.pageHeaderLine` | --- Page {page} --- | --- पेज {page} --- | --- पान {page} --- |
| `pdfToText.toggleOn` | On | चालू | चालू |
| `pdfToText.toggleOff` | Off | बंद | बंद |
| `pdfToText.statusPreparing` | Preparing PDF… | PDF तैयार हो रही है… | PDF तयार होत आहे… |
| `pdfToText.statusExtractingPage` | Extracting page {done} of {total}… | पेज {done} / {total} से text निकल रहा है… | पान {done} / {total} मधून text काढत आहे… |
| `pdfToText.statusExtractedOne` | Extracted text from {count} page | {count} पेज से text निकाला गया | {count} पानावरून text काढले |
| `pdfToText.statusExtractedMany` | Extracted text from {count} pages | {count} पेजों से text निकाला गया | {count} पानांवरून text काढले |
| `pdfToText.noTextWarning` | No selectable text was found in this PDF. It appears to be a scanned document or contain only images. | इस PDF में कोई सेलेक्ट होने वाला text नहीं मिला। यह स्कैन दस्तावेज़ या केवल फ़ोटो वाली file लगती है। | या PDF मध्ये निवडता येण्याजोगे text सापडले नाही. हे स्कॅन डॉक्युमेंट किंवा फक्त फोटो असलेली file दिसते. |
| `pdfToText.wordSingular` | word | शब्द | शब्द |
| `pdfToText.wordPlural` | words | शब्द | शब्द |
| `pdfToText.charsLabel` | chars | अक्षर | अक्षरे |
| `pdfToText.copied` | Copied | कॉपी हो गया | कॉपी झाले |
| `pdfToText.copyText` | Copy text | text कॉपी करें | text कॉपी करा |
| `pdfToText.downloadTxt` | Download .txt | .txt डाउनलोड करें | .txt डाउनलोड करा |
| `pdfToText.textareaAria` | Extracted PDF text | निकाला गया PDF text | काढलेले PDF text |
| `textToPdf.title` | Text to PDF | Text से PDF बनाएँ (.txt) | Text मधून PDF बनवा (.txt) |
| `textToPdf.description` | Paste plain text or upload a .txt file to create a PDF with automatic line wrapping and page breaks. | अपने-आप लाइन मोड़ने और पेज ब्रेक के साथ PDF बनाने के लिए सादा text पेस्ट करें या .txt file चुनें। | आपोआप ओळ जुळणी आणि पान ब्रेकसह PDF बनवण्यासाठी साधे text पेस्ट करा किंवा .txt file निवडा. |
| `textToPdf.dropzone.choose` | Upload a .txt file (optional) | .txt file चुनें (वैकल्पिक) | .txt file निवडा (ऐच्छिक) |
| `textToPdf.dropzone.replace` | Replace .txt file | .txt file बदलें | .txt file बदला |
| `textToPdf.dropzone.hint` | Tap to browse or drag and drop a plain text file | सादी text file चुनने के लिए टैप करें या खींचकर छोड़ें | साधी text file निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा |
| `textToPdf.fileReadError` | Could not read this text file. | यह text file पढ़ी नहीं जा सकी। | ही text file वाचता आली नाही. |
| `textToPdf.contentLabel` | Text content | text सामग्री | text मजकूर |
| `textToPdf.wordSingular` | word | शब्द | शब्द |
| `textToPdf.wordPlural` | words | शब्द | शब्द |
| `textToPdf.charsLabel` | chars | अक्षर | अक्षरे |
| `textToPdf.placeholder` | Paste or type your text here… | अपना text यहाँ लिखें या पेस्ट करें… | तुमचे text इथे टाइप किंवा पेस्ट करा… |
| `textToPdf.fontNote` | Uses the standard Helvetica PDF font. Non-Latin scripts or emojis may appear as “?”. | इसमें मानक Helvetica PDF फ़ॉन्ट इस्तेमाल होता है। देवनागरी या इमोजी “?” के रूप में दिख सकते हैं। | यात मानक Helvetica PDF फॉन्ट वापरला जातो. देवनागरी किंवा इमोजी “?” म्हणून दिसू शकतात. |
| `textToPdf.fontSizeLabel` | Font size | फ़ॉन्ट साइज़ | फॉन्ट साइज |
| `textToPdf.marginsLabel` | Margins | मार्जिन | मार्जिन |
| `textToPdf.pageSizeLabel` | Page size | पेज साइज़ | पान साइज |
| `textToPdf.pageSizeAria` | Page size | पेज साइज़ | पान साइज |
| `textToPdf.outputFilenameLabel` | Output filename | आउटपुट file का नाम | आउटपुट file चे नाव |
| `textToPdf.outputFilenamePlaceholder` | document | document | document |
| `textToPdf.statusPreparing` | Preparing document… | दस्तावेज़ तैयार हो रहा है… | डॉक्युमेंट तयार होत आहे… |
| `textToPdf.statusLayingOut` | Laying out text… | text सेट किया जा रहा है… | text मांडला जात आहे… |
| `textToPdf.statusWritingPage` | Writing page {page}… | पेज {page} लिखा जा रहा है… | पान {page} लिहिले जात आहे… |
| `textToPdf.statusSaving` | Saving PDF… | PDF सेव हो रही है… | PDF सेव्ह होत आहे… |
| `textToPdf.statusCreatedOne` | Created PDF with {count} page | {count} पेज की PDF बनी | {count} पानाची PDF तयार झाली |
| `textToPdf.statusCreatedMany` | Created PDF with {count} pages | {count} पेजों की PDF बनी | {count} पानांची PDF तयार झाली |
| `textToPdf.actionCreating` | Creating PDF… | PDF बन रही है… | PDF तयार होत आहे… |
| `textToPdf.actionCreate` | Create PDF | PDF बनाएँ | PDF बनवा |
| `textToPdf.replacedOne` | {count} character was not supported by the built-in Helvetica font and replaced with “?”. | {count} अक्षर Helvetica फ़ॉन्ट में सपोर्ट नहीं था, इसलिए उसे “?” से बदला गया। | {count} अक्षर Helvetica फॉन्टमध्ये सपोर्ट नव्हते, म्हणून त्याऐवजी “?” ठेवले आहे. |
| `textToPdf.replacedMany` | {count} characters were not supported by the built-in Helvetica font and replaced with “?”. | {count} अक्षर Helvetica फ़ॉन्ट में सपोर्ट नहीं थे, इसलिए उन्हें “?” से बदला गया। | {count} अक्षरे Helvetica फॉन्टमध्ये सपोर्ट नव्हती, म्हणून त्याऐवजी “?” ठेवले आहे. |
| `textToPdf.pageSingular` | page | पेज | पान |
| `textToPdf.pagePlural` | pages | पेज | पानं |
| `textToPdf.downloadPdf` | Download PDF | PDF डाउनलोड करें | PDF डाउनलोड करा |
| `pdfMetadata.title` | PDF Metadata | PDF की जानकारी (Metadata) | PDF ची माहिती (Metadata) |
| `pdfMetadata.description` | Inspect document info fields in a PDF, clear the ones you select, and download a cleaned copy. | PDF की दस्तावेज़ जानकारी देखें, चुने हुए फ़ील्ड साफ़ करें और साफ़ कॉपी डाउनलोड करें। | PDF मधील डॉक्युमेंट माहिती पहा, निवडलेले फील्ड साफ करा आणि स्वच्छ कॉपी डाउनलोड करा. |
| `pdfMetadata.dropzone.choose` | Choose a PDF file | एक PDF file चुनें | एक PDF file निवडा |
| `pdfMetadata.dropzone.replace` | Replace PDF file | PDF file बदलें | PDF file बदला |
| `pdfMetadata.dropzone.hint` | Tap to browse or drag and drop a single PDF | PDF चुनने के लिए टैप करें या खींचकर छोड़ें | PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा |
| `pdfMetadata.statusReading` | Reading PDF metadata… | PDF जानकारी पढ़ी जा रही है… | PDF माहिती वाचत आहे… |
| `pdfMetadata.statusPreparing` | Preparing PDF… | PDF तैयार हो रही है… | PDF तयार होत आहे… |
| `pdfMetadata.statusClearing` | Clearing selected metadata… | चुनी गई जानकारी साफ़ हो रही है… | निवडलेली माहिती साफ होत आहे… |
| `pdfMetadata.statusSaving` | Saving PDF… | PDF सेव हो रही है… | PDF सेव्ह होत आहे… |
| `pdfMetadata.statusClearedOne` | Cleared {count} field | {count} फ़ील्ड साफ़ किया गया | {count} फील्ड साफ केले |
| `pdfMetadata.statusClearedMany` | Cleared {count} fields | {count} फ़ील्ड साफ़ किए गए | {count} फील्ड साफ केले |
| `pdfMetadata.passwordNote` | Used only in memory to unlock this file. Unlocked PDF pages are rebuilt from rendered images when saving. | यह पासवर्ड केवल मेमोरी में file खोलने के लिए इस्तेमाल होता है। सेव करते समय अनलॉक PDF पेज image से दोबारा बनते हैं। | हा पासवर्ड फक्त मेमरीमध्ये file उघडण्यासाठी वापरला जातो. सेव्ह करताना अनलॉक PDF पानं image मधून पुन्हा बनवली जातात. |
| `pdfMetadata.pageSingular` | page | पेज | पान |
| `pdfMetadata.pagePlural` | pages | पेज | पानं |
| `pdfMetadata.selectAll` | Select all | सभी चुनें | सर्व निवडा |
| `pdfMetadata.none` | None | कोई नहीं | काही नाही |
| `pdfMetadata.field.title` | Title | शीर्षक (Title) | शीर्षक (Title) |
| `pdfMetadata.field.author` | Author | लेखक (Author) | लेखक (Author) |
| `pdfMetadata.field.subject` | Subject | विषय (Subject) | विषय (Subject) |
| `pdfMetadata.field.creator` | Creator | निर्माता (Creator) | निर्माता (Creator) |
| `pdfMetadata.field.producer` | Producer | प्रोड्यूसर (Producer) | प्रोड्यूसर (Producer) |
| `pdfMetadata.field.creationDate` | Created date | बनाने की तारीख | तयार केल्याची तारीख |
| `pdfMetadata.field.modificationDate` | Modified date | बदलाव की तारीख | बदलल्याची तारीख |
| `pdfMetadata.notSet` | Not set | सेट नहीं है | सेट नाही |
| `pdfMetadata.warning` | Clearing fields removes standard document info entries, but some metadata can remain in the PDF file structure (such as embedded XMP streams, incremental updates, or page content). | फ़ील्ड साफ़ करने से सामान्य document info हट जाते हैं, लेकिन कुछ मेटाडेटा PDF की संरचना में रह सकता है (जैसे एम्बेडेड XMP स्ट्रीम या पेज सामग्री)। | फील्ड साफ केल्यावर सामान्य document info निघून जातात, पण काही मेटाडेटा PDF संरचनेत राहू शकतो (जसे एम्बेडेड XMP स्ट्रीम किंवा पानांमधील मजकूर). |
| `pdfMetadata.actionClearing` | Clearing… | साफ़ हो रहा है… | साफ होत आहे… |
| `pdfMetadata.actionSelectFirst` | Select fields to clear | साफ़ करने के लिए फ़ील्ड चुनें | साफ करण्यासाठी फील्ड निवडा |
| `pdfMetadata.actionClearOne` | Clear {count} field | {count} फ़ील्ड साफ़ करें | {count} फील्ड साफ करा |
| `pdfMetadata.actionClearMany` | Clear {count} fields | {count} फ़ील्ड साफ़ करें | {count} फील्ड साफ करा |
| `pdfMetadata.downloadPdf` | Download PDF | PDF डाउनलोड करें | PDF डाउनलोड करा |

## 4. Dictionary — `pdfCompareAndBookmarks.ts` (86 keys)

| Key | English (`en`) | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `comparePdfs.title` | Compare PDFs | दो PDF की तुलना करें (Compare PDFs) | दोन PDF ची तुलना करा (Compare PDFs) |
| `comparePdfs.description` | Compare two PDFs page by page in your browser with line-by-line text differences and side-by-side page previews. | लाइन-दर-लाइन text फ़र्क और साथ-साथ पेज प्रीव्यू के साथ अपने browser में दो PDF की पेज दर पेज तुलना करें। | ओळ-दर-ओळ text फरक आणि एकत्र पान प्रिव्ह्यूसह तुमच्या browser मध्ये दोन PDF ची पान-दर-पान तुलना करा. |
| `comparePdfs.privacyNote` | Both PDFs are parsed and rendered strictly in your browser memory using pdf.js and the local diff helper. Nothing is uploaded anywhere. | दोनों PDF pdf.js और लोकल diff helper से सीधे आपके browser की मेमोरी में पढ़ी और दिखाई जाती हैं। कुछ भी कहीं upload नहीं होता। | दोन्ही PDF pdf.js आणि लोकल diff helper ने थेट तुमच्या browser मेमरीमध्ये वाचल्या व दाखवल्या जातात. काहीही कुठेही अपलोड होत नाही. |
| `comparePdfs.pdfALabel` | PDF A (Original) | PDF A (मूल) | PDF A (मूळ) |
| `comparePdfs.pdfBLabel` | PDF B (Updated) | PDF B (अपडेट की गई) | PDF B (अपडेट केलेली) |
| `comparePdfs.chooseOriginal` | Choose original PDF | मूल PDF चुनें | मूळ PDF निवडा |
| `comparePdfs.hintOriginal` | First PDF to compare | तुलना के लिए पहली PDF | तुलनेसाठी पहिली PDF |
| `comparePdfs.chooseUpdated` | Choose updated PDF | अपडेट की गई PDF चुनें | अपडेट केलेली PDF निवडा |
| `comparePdfs.hintUpdated` | Second PDF to compare | तुलना के लिए दूसरी PDF | तुलनेसाठी दुसरी PDF |
| `comparePdfs.scannedInfo` | Text comparison requires selectable text. Scanned PDFs without a text layer cannot be compared by text—use OCR first or compare the side-by-side page previews visually. | text तुलना के लिए सेलेक्ट होने वाला text ज़रूरी है। बिना text लेयर वाली स्कैन PDF की तुलना text से नहीं हो सकती — पहले OCR इस्तेमाल करें या साथ-साथ प्रीव्यू देखकर तुलना करें। | text तुलनेसाठी निवडता येणारे text गरजेचे आहे. text लेयर नसलेल्या स्कॅन PDF ची तुलना text नुसार होऊ शकत नाही — आधी OCR वापरा किंवा एकत्र प्रिव्ह्यू पाहून तुलना करा. |
| `comparePdfs.ignoreCase` | Ignore case | छोटे-बड़े अक्षर नजरअंदाज़ करें | लहान-मोठी अक्षरे दुर्लक्ष करा |
| `comparePdfs.ignoreWhitespace` | Ignore extra whitespace | अतिरिक्त स्पेस नजरअंदाज़ करें | जास्तीचे स्पेस दुर्लक्ष करा |
| `comparePdfs.changedOnly` | Show changed pages only | केवल बदले हुए पेज दिखाएँ | फक्त बदललेली पानं दाखवा |
| `comparePdfs.statusPreparing` | Preparing PDF comparison… | PDF तुलना तैयार हो रही है… | PDF तुलना तयार होत आहे… |
| `comparePdfs.statusComparing` | Comparing text page by page… | पेज दर पेज text की तुलना हो रही है… | पान-दर-पान text ची तुलना होत आहे… |
| `comparePdfs.statusComparedOne` | Compared {total} page — {changed} changed | {total} पेज की तुलना हुई — {changed} बदला | {total} पानाची तुलना झाली — {changed} बदलले |
| `comparePdfs.statusComparedMany` | Compared {total} pages — {changed} changed | {total} पेजों की तुलना हुई — {changed} बदले | {total} पानांची तुलना झाली — {changed} बदलली |
| `comparePdfs.serviceComparedOne` | Compared {total} page | {total} पेज की तुलना हुई | {total} पानाची तुलना झाली |
| `comparePdfs.serviceComparedMany` | Compared {total} pages | {total} पेजों की तुलना हुई | {total} पानांची तुलना झाली |
| `comparePdfs.actionComparing` | Comparing PDFs… | PDF की तुलना हो रही है… | PDF ची तुलना होत आहे… |
| `comparePdfs.actionCompare` | Compare PDFs | PDF तुलना करें | PDF तुलना करा |
| `comparePdfs.largeWarning` | This comparison has {count} pages (over {limit} pages). Pages are processed one at a time, but very long PDFs may still feel slow on phones. | इस तुलना में {count} पेज हैं ({limit} से अधिक)। पेज एक-एक करके प्रोसेस होते हैं, लेकिन बहुत लंबी PDF फ़ोन पर धीमी चल सकती हैं। | या तुलनेत {count} पानं आहेत ({limit} पेक्षा जास्त). पानं एक-एक करून प्रोसेस होतात, पण खूप मोठ्या PDF फोनवर हळू चालू शकतात. |
| `comparePdfs.noTextBothWarning` | Neither PDF has an extractable text layer (likely scanned). Scanned PDFs without a text layer cannot be compared by text—use OCR first or inspect the side-by-side previews below. | दोनों में से किसी भी PDF में text लेयर नहीं है (शायद स्कैन की गई हैं)। बिना text लेयर वाली स्कैन PDF की तुलना text से नहीं हो सकती — पहले OCR करें या नीचे साथ-साथ प्रीव्यू देखें। | दोन्हीपैकी कोणत्याही PDF मध्ये text लेयर नाही (बहुधा स्कॅन केलेल्या आहेत). text लेयर नसलेल्या स्कॅन PDF ची तुलना text नुसार होऊ शकत नाही — आधी OCR करा किंवा खाली एकत्र प्रिव्ह्यू पहा. |
| `comparePdfs.noTextOneWarning` | One of the PDFs has no extractable text layer (likely scanned). Run OCR first for text comparison, or compare the page previews visually. | एक PDF में text लेयर नहीं है (शायद स्कैन की गई है)। text तुलना के लिए पहले OCR करें या पेज प्रीव्यू देखकर तुलना करें। | एका PDF मध्ये text लेयर नाही (बहुधा स्कॅन केलेली आहे). text तुलनेसाठी आधी OCR करा किंवा पानांचे प्रिव्ह्यू पाहून तुलना करा. |
| `comparePdfs.summaryChanged` | {changed} / {total} pages changed | {changed} / {total} पेज बदले | {changed} / {total} पानं बदलली |
| `comparePdfs.summaryAdded` | +{count} added | +{count} जोड़े गए | +{count} जोडले |
| `comparePdfs.summaryRemoved` | −{count} removed | −{count} हटाए गए | −{count} काढले |
| `comparePdfs.prevPageAria` | Previous page | पिछला पेज | मागचे पान |
| `comparePdfs.nextPageAria` | Next page | अगला पेज | पुढचे पान |
| `comparePdfs.selectPageAria` | Select page to inspect | देखने के लिए पेज चुनें | पाहण्यासाठी पान निवडा |
| `comparePdfs.pageOptionChanged` | Page {page} (changed) | पेज {page} (बदला) | पान {page} (बदलले) |
| `comparePdfs.pageOptionSame` | Page {page} (same) | पेज {page} (समान) | पान {page} (सारखे) |
| `comparePdfs.paneALabel` | PDF A · Page {page} | PDF A · पेज {page} | PDF A · पान {page} |
| `comparePdfs.paneBLabel` | PDF B · Page {page} | PDF B · पेज {page} | PDF B · पान {page} |
| `comparePdfs.missingPage` | No page {page} in this PDF | इस PDF में पेज {page} नहीं है | या PDF मध्ये पान {page} नाही |
| `comparePdfs.renderingPage` | Rendering page… | पेज लोड हो रहा है… | पान लोड होत आहे… |
| `comparePdfs.previewUnavailable` | Preview unavailable | प्रीव्यू उपलब्ध नहीं है | प्रिव्ह्यू उपलब्ध नाही |
| `comparePdfs.diffHeading` | Text diff — Page {page} | text अंतर — पेज {page} | text फरक — पान {page} |
| `comparePdfs.noDiff` | No text differences found on page {page}. | पेज {page} पर text में कोई अंतर नहीं मिला। | पान {page} वर text मध्ये कोणताही फरक आढळला नाही. |
| `pdfBookmarks.title` | PDF Bookmarks (Outline) | PDF बुकमार्क (Outline) | PDF बुकमार्क (Outline) |
| `pdfBookmarks.description` | View existing PDF bookmarks, edit the list with Unicode titles (including Hindi and Marathi), and save a copy with a fresh bookmark tree. | मौजूदा PDF बुकमार्क देखें, हिन्दी व मराठी सहित Unicode शीर्षकों को एडिट करें और नए बुकमार्क ट्री के साथ कॉपी सेव करें। | सध्याचे PDF बुकमार्क पहा, मराठी व हिंदीसह Unicode शीर्षके संपादित करा आणि नवीन बुकमार्क ट्रीसह कॉपी सेव्ह करा. |
| `pdfBookmarks.privacyNote` | Bookmarks are read with pdf.js and written with pdf-lib low-level Outlines objects strictly in your browser memory. Nothing is uploaded or stored. | बुकमार्क pdf.js से पढ़े जाते हैं और pdf-lib Outlines ऑब्जेक्ट से सीधे आपके browser की मेमोरी में लिखे जाते हैं। कुछ भी upload या सेव नहीं होता। | बुकमार्क pdf.js ने वाचले जातात आणि pdf-lib Outlines ऑब्जेक्ट्सने थेट तुमच्या browser मेमरीमध्ये लिहिले जातात. काहीही अपलोड किंवा सेव्ह होत नाही. |
| `pdfBookmarks.honestLimitsLead` | Honest limits:  | ईमानदार सीमाएँ:  | स्पष्ट मर्यादा:  |
| `pdfBookmarks.honestLimitsBody` | Saving replaces the entire bookmark tree (non-page actions like external links in old bookmarks are dropped) and breaks existing digital signatures. Password-protected PDFs must be unlocked first (if unlocked in memory here, pages are rebuilt as images; use Unlock PDF first to keep text selectable). | सेव करने से पूरा बुकमार्क ट्री बदल जाता है (पुराने बुकमार्क के बाहरी लिंक जैसे गैर-पेज एक्शन हट जाते हैं) और मौजूदा डिजिटल साइन टूट जाते हैं। पासवर्ड वाली PDF को पहले अनलॉक करें (यहाँ मेमोरी में अनलॉक करने पर पेज image से दोबारा बनते हैं; text सेलेक्ट रखने के लिए पहले Unlock PDF इस्तेमाल करें)। | सेव्ह केल्यावर संपूर्ण बुकमार्क ट्री बदलला जातो (जुन्या बुकमार्कमधील बाह्य लिंकसारख्या गैर-पान क्रिया काढल्या जातात) आणि डिजिटल स्वाक्षऱ्या अवैध होतात. पासवर्ड असलेल्या PDF आधी अनलॉक करा (इथे मेमरीमध्ये अनलॉक केल्यास पानं image म्हणून पुन्हा तयार होतात; text निवडता येण्यासाठी आधी Unlock PDF वापरा). |
| `pdfBookmarks.dropzone.choose` | Choose a PDF file | एक PDF file चुनें | एक PDF file निवडा |
| `pdfBookmarks.dropzone.hint` | Tap to browse or drag and drop one PDF | PDF चुनने के लिए टैप करें या खींचकर छोड़ें | PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा |
| `pdfBookmarks.pageSingular` | page | पेज | पान |
| `pdfBookmarks.pagePlural` | pages | पेज | पानं |
| `pdfBookmarks.passwordNote` | Enter the password to read bookmarks in memory. To keep selectable text when saving, unlock the PDF first with Unlock PDF. | मेमोरी में बुकमार्क पढ़ने के लिए पासवर्ड डालें। सेव करते समय text सेलेक्ट रखने के लिए पहले Unlock PDF से अनलॉक करें। | मेमरीमध्ये बुकमार्क वाचण्यासाठी पासवर्ड टाका. सेव्ह करताना text निवडता येण्यासाठी आधी Unlock PDF ने अनलॉक करा. |
| `pdfBookmarks.statusReading` | Reading PDF bookmarks… | PDF बुकमार्क पढ़े जा रहे हैं… | PDF बुकमार्क वाचत आहे… |
| `pdfBookmarks.statusReadNone` | Opened {pages}-page PDF — no existing bookmarks found. | {pages} पेज की PDF खुली — कोई मौजूदा बुकमार्क नहीं मिला। | {pages} पानांची PDF उघडली — कोणतेही विद्यमान बुकमार्क आढळले नाहीत. |
| `pdfBookmarks.statusReadOne` | Found {count} existing bookmark across {pages} pages. | {pages} पेजों में {count} मौजूदा बुकमार्क मिला। | {pages} पानांमध्ये {count} विद्यमान बुकमार्क आढळला. |
| `pdfBookmarks.statusReadMany` | Found {count} existing bookmarks across {pages} pages. | {pages} पेजों में {count} मौजूदा बुकमार्क मिले। | {pages} पानांमध्ये {count} विद्यमान बुकमार्क आढळले. |
| `pdfBookmarks.statusPreparing` | Preparing PDF… | PDF तैयार हो रही है… | PDF तयार होत आहे… |
| `pdfBookmarks.statusWritingTree` | Writing bookmark tree… | बुकमार्क ट्री लिखा जा रहा है… | बुकमार्क ट्री लिहिले जात आहे… |
| `pdfBookmarks.statusSavingCopy` | Saving PDF copy… | PDF कॉपी सेव हो रही है… | PDF कॉपी सेव्ह होत आहे… |
| `pdfBookmarks.statusSavedCleared` | Saved a new PDF with all bookmarks removed. | सभी बुकमार्क हटाकर नई PDF सेव की गई। | सर्व बुकमार्क काढून नवीन PDF सेव्ह केली. |
| `pdfBookmarks.statusSavedOne` | Saved a new PDF with {count} bookmark. | {count} बुकमार्क के साथ नई PDF सेव की गई। | {count} बुकमार्कसह नवीन PDF सेव्ह केली. |
| `pdfBookmarks.statusSavedMany` | Saved a new PDF with {count} bookmarks. | {count} बुकमार्क के साथ नई PDF सेव की गई। | {count} बुकमार्कसह नवीन PDF सेव्ह केली. |
| `pdfBookmarks.serviceSavedCleared` | Saved PDF with bookmarks cleared | बुकमार्क हटाकर PDF सेव हुई | बुकमार्क काढून PDF सेव्ह झाली |
| `pdfBookmarks.serviceSavedOne` | Saved {count} bookmark | {count} बुकमार्क सेव हुआ | {count} बुकमार्क सेव्ह झाला |
| `pdfBookmarks.serviceSavedMany` | Saved {count} bookmarks | {count} बुकमार्क सेव हुए | {count} बुकमार्क सेव्ह झाले |
| `pdfBookmarks.existingHeading` | Existing bookmarks ({count}) | मौजूदा बुकमार्क ({count}) | सध्याचे बुकमार्क ({count}) |
| `pdfBookmarks.importExisting` | Import existing as starting point | मौजूदा बुकमार्क से शुरुआत करें | सध्याचे बुकमार्क सुरुवात म्हणून घ्या |
| `pdfBookmarks.noExisting` | This PDF has no existing bookmarks (outline). | इस PDF में कोई मौजूदा बुकमार्क (outline) नहीं है। | या PDF मध्ये कोणतेही विद्यमान बुकमार्क (outline) नाहीत. |
| `pdfBookmarks.pageShort` | p. {page} · L{level} | पे. {page} · L{level} | पा. {page} · L{level} |
| `pdfBookmarks.newTreeHeading` | New bookmark tree ({count}) | नया बुकमार्क ट्री ({count}) | नवीन बुकमार्क ट्री ({count}) |
| `pdfBookmarks.newTreeHint` | Edit titles (Hindi, Marathi, English supported), target pages (1–{total}), and indent level. Blank titles are skipped. | शीर्षक (हिन्दी, मराठी, English सपोर्ट), लक्ष्य पेज (1–{total}) और इंडेंट लेवल बदलें। खाली शीर्षक छोड़ दिए जाते हैं। | शीर्षके (मराठी, हिंदी, English सपोर्ट), लक्ष्य पानं (1–{total}) आणि इंडेंट पातळी बदला. रिकामी शीर्षके वगळली जातात. |
| `pdfBookmarks.addBookmark` | Add bookmark | बुकमार्क जोड़ें | बुकमार्क जोडा |
| `pdfBookmarks.emptyEditable` | No bookmarks queued. Click “Add bookmark” to build one, or save now to remove existing bookmarks. | कोई बुकमार्क नहीं जोड़ा गया। नया बनाने के लिए “बुकमार्क जोड़ें” दबाएँ, या मौजूदा बुकमार्क हटाने के लिए अभी सेव करें। | कोणतेही बुकमार्क जोडलेले नाहीत. तयार करण्यासाठी “बुकमार्क जोडा” दाबा, किंवा सध्याचे बुकमार्क काढण्यासाठी आत्ता सेव्ह करा. |
| `pdfBookmarks.titleAria` | Bookmark {index} title | बुकमार्क {index} शीर्षक | बुकमार्क {index} शीर्षक |
| `pdfBookmarks.titlePlaceholder` | Bookmark title (e.g. Chapter 1 or अध्याय १) | बुकमार्क शीर्षक (जैसे Chapter 1 या अध्याय १) | बुकमार्क शीर्षक (उदा. Chapter 1 किंवा अध्याय १) |
| `pdfBookmarks.pageLabel` | Page | पेज | पान |
| `pdfBookmarks.pageAria` | Bookmark {index} page number | बुकमार्क {index} पेज नंबर | बुकमार्क {index} पान नंबर |
| `pdfBookmarks.outdentAria` | Decrease indent | इंडेंट कम करें | इंडेंट कमी करा |
| `pdfBookmarks.outdentTitle` | Outdent | बाहर करें | बाहेर करा |
| `pdfBookmarks.indentAria` | Increase indent | इंडेंट बढ़ाएँ | इंडेंट वाढवा |
| `pdfBookmarks.indentTitle` | Indent | अंदर करें | आत करा |
| `pdfBookmarks.moveUpAria` | Move up | ऊपर ले जाएँ | वर न्या |
| `pdfBookmarks.moveDownAria` | Move down | नीचे ले जाएँ | खाली न्या |
| `pdfBookmarks.removeAria` | Remove bookmark | बुकमार्क हटाएँ | बुकमार्क काढा |
| `pdfBookmarks.actionSaving` | Saving PDF… | PDF सेव हो रही है… | PDF सेव्ह होत आहे… |
| `pdfBookmarks.actionSaveRemove` | Save PDF (Remove Bookmarks) | PDF सेव करें (बुकमार्क हटाएँ) | PDF सेव्ह करा (बुकमार्क काढा) |
| `pdfBookmarks.actionSaveOne` | Save PDF with {count} Bookmark | {count} बुकमार्क के साथ PDF सेव करें | {count} बुकमार्कसह PDF सेव्ह करा |
| `pdfBookmarks.actionSaveMany` | Save PDF with {count} Bookmarks | {count} बुकमार्क के साथ PDF सेव करें | {count} बुकमार्कसह PDF सेव्ह करा |
| `pdfBookmarks.downloadPdf` | Download PDF | PDF डाउनलोड करें | PDF डाउनलोड करा |
