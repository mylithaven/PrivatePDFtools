# Phase 2 — Batch 2A Translations (`en` / `hi` / `mr`)

Total dictionary keys added: **352** (**1,474** total keys across the app; up from **1,122**).
Indexable localized routes added: **+10 routes** per locale (`hi` and `mr`).

Tools covered (all 3 layers: `hiSeo`/`mrSeo` + `routeMeta` + `ToolGuideContent` + interactive UI & errors):
- `/pdf/redact` (`RedactPdfTool.tsx` + `redact/*.tsx` + `useRedactPdfState.ts`; `hi`/`mr` draft copy seeded from `docs/redact-pdf-copy-drafts.md`)
- `/pdf/editor` (`PageEditorTool.tsx`)
- `/image/id-card-merger` (`idCardMerger/*.tsx` + optional `slotLabels` in `idCardMergerService.ts`)
- `/image/passport-photo-sheet` (`passportSheet/*.tsx`)
- `/image/watermark` (`ImageWatermarkTool.tsx` + `watermark/*.tsx` + `useImageWatermarkState.ts`)
- `/image/screenshot-splitter` (`screenshotSplitter/*.tsx`)
- `/qr/qr-reader` (`QrReaderTool.tsx`)
- `/qr/wifi-qr` (`WifiQrTool.tsx`)
- `/qr/contact-qr` (`ContactQrTool.tsx`)
- `/qr/barcode-generator` (`BarcodeGeneratorTool.tsx`)

> **Review status:** Applied in code. **Marathi (`mr`) copy is queued for native Marathi reader review per `TR-2`.**

## SEO Metadata (`hiSeo.ts`, `mrSeo.ts`, `src/routeMeta/{pdf,image,qr}.ts`)

| Route | English Title | Hindi Title / Description | Marathi Title / Description |
| --- | --- | --- | --- |
| `/pdf/redact` | Redact PDF | **PDF रिडैक्ट करें – काला बॉक्स \| Private Toolkit** — सीधे browser में PDF पेजों पर काले बॉक्स बनाएँ। सेव करते समय हर पेज image बनता है ताकि छुपा text और shared डेटा न रह जाए। | **PDF रिडॅक्ट करा – काळा बॉक्स \| Private Toolkit** — थेट browser मध्ये PDF पानांवर काळे बॉक्स काढा. सेव्ह करताना प्रत्येक पान image बनते, ज्यामुळे लपलेले text व shared डेटा उरत नाही. |
| `/pdf/editor` | Edit PDF Pages (All-in-One) | **PDF पेज एडिटर – हटाएँ, घुमाएँ \| Private Toolkit** — एक ही जगह PDF के पेज हटाएँ, घुमाएँ, कॉपी करें, उलटें और सही क्रम में लगाएँ। सारा काम आपके browser में होता है, बिना file upload के। | **PDF पान एडिटर – काढा, फिरवा \| Private Toolkit** — एकाच ठिकाणी PDF ची पानं काढा, फिरवा, कॉपी करा, उलटवा आणि योग्य क्रमाने लावा. सगळं काम तुमच्या browser मध्ये होतं, अपलोडशिवाय. |
| `/image/id-card-merger` | ID Card Merger | **ID कार्ड मर्जर (आगे-पीछे A4) \| Private Toolkit** — Aadhaar, लाइसेंस या वोटर ID का आगे-पीछे एक A4 पेज पर सजाएँ (असली 85.6 × 54 mm या फ़िट), कारण-तारीख लिखकर PDF या PNG डाउनलोड करें। | **ID कार्ड मर्जर (दोन्ही बाजू A4) \| Private Toolkit** — Aadhaar, लायसन्स किंवा मतदान कार्डची दोन्ही बाजू एका A4 पानावर लावा (मूळ 85.6 × 54 mm किंवा फिट), कारण-तारीख लिहून PDF किंवा PNG बनवा. |
| `/image/passport-photo-sheet` | Passport Photo Sheet | **पासपोर्ट फ़ोटो शीट मेकर (300 DPI) \| Private Toolkit** — फ़ोटो को 35×45 mm या 2×2 inch में क्रॉप कर 4×6 या A4 शीट पर 300 DPI में 6, 8 या 12 कॉपी सजाएँ और कट लाइन के साथ PDF या PNG सेव करें। | **पासपोर्ट फोटो शीट मेकर (300 DPI) \| Private Toolkit** — फोटो 35×45 mm किंवा 2×2 inch मध्ये क्रॉप करून 4×6 किंवा A4 शीटवर 300 DPI वर 6, 8 किंवा 12 प्रती लावा आणि कट लाइन्ससह PDF किंवा PNG सेव्ह करा. |
| `/image/watermark` | Watermark Image | **फ़ोटो पर वॉटरमार्क (Text व लोगो) \| Private Toolkit** — एक या कई फ़ोटो पर text या लोगो वॉटरमार्क लगाएँ, जगह, साइज़, पारदर्शिता व घुमाव बदलें और एक फ़ाइल या ZIP डाउनलोड करें — बिना upload के। | **फोटोवर वॉटरमार्क (Text व लोगो) \| Private Toolkit** — एक किंवा अनेक फोटोवर text किंवा लोगो वॉटरमार्क लावा, जागा, आकार, पारदर्शकता व कोन बदला आणि एक फाइल किंवा ZIP डाउनलोड करा — अपलोडशिवाय. |
| `/image/screenshot-splitter` | Screenshot Splitter | **स्क्रीनशॉट स्प्लिटर (ZIP/PDF) \| Private Toolkit** — लंबे स्क्रीनशॉट या चौड़ी फ़ोटो को बराबर हिस्सों या पिक्सल ऊँचाई में काटें और सीधे browser से PNG/JPG का ZIP या मल्टी-पेज A4 PDF सेव करें। | **स्क्रीनशॉट स्प्लिटर (ZIP/PDF) \| Private Toolkit** — लांब स्क्रीनशॉट किंवा रुंद फोटोचे समान भाग किंवा पिक्सेल उंचीनुसार तुकडे करा आणि browser मधूनच PNG/JPG चा ZIP किंवा A4 PDF डाउनलोड करा. |
| `/qr/qr-reader` | QR Code Reader | **QR कोड रीडर व स्कैनर – फ़्री \| Private Toolkit** — अपलोड की गई फ़ोटो या डिवाइस कैमरे से QR कोड सीधे browser में स्कैन करें (BarcodeDetector API से)। आपकी तस्वीर या वीडियो कहीं upload नहीं होता। | **QR कोड रीडर आणि स्कॅनर – मोफत \| Private Toolkit** — निवडलेल्या फोटोतून किंवा डिवाइस कॅमेऱ्याने QR कोड थेट browser मध्ये स्कॅन करा (BarcodeDetector API ने). तुमचे फोटो किंवा व्हिडिओ अपलोड होत नाहीत. |
| `/qr/wifi-qr` | Wi-Fi QR Code Generator | **Wi-Fi QR कोड बनाएँ – फ़्री \| Private Toolkit** — अपने Wi-Fi नाम, सुरक्षा प्रकार और पासवर्ड से डाउनलोड करने लायक PNG Wi-Fi QR कोड बनाएँ। पासवर्ड डिवाइस से बाहर नहीं जाता। | **Wi-Fi QR कोड बनवा – मोफत \| Private Toolkit** — तुमच्या Wi-Fi चे नाव, सुरक्षा प्रकार आणि पासवर्डवरून PNG Wi-Fi QR कोड बनवा. तुमचा पासवर्ड कधीही डिवाइसच्या बाहेर जात नाही. |
| `/qr/contact-qr` | Contact QR Code Generator (vCard) | **कॉन्टैक्ट (vCard) QR कोड बनाएँ \| Private Toolkit** — नाम, फ़ोन, ईमेल और पते के साथ मानक vCard 3.0 कॉन्टैक्ट QR कोड (PNG) सीधे browser में बनाएँ। कोई upload या tracking नहीं। | **कॉन्टॅक्ट (vCard) QR कोड बनवा \| Private Toolkit** — नाव, फोन, ईमेल आणि पत्त्यासह प्रमाणित vCard 3.0 कॉन्टॅक्ट QR कोड (PNG) थेट browser मध्ये बनवा. अपलोड किंवा ट्रॅकिंग नाही. |
| `/qr/barcode-generator` | Barcode Generator (Code 128 & EAN-13) | **बारकोड जनरेटर (EAN/Code 128) \| Private Toolkit** — चेक-डिजिट जाँच के साथ Code 128 और EAN-13 बारकोड बनाएँ व PNG/SVG डाउनलोड करें। इससे पंजीकृत GS1 प्रोडक्ट नंबर नहीं मिलता। | **बारकोड जनरेटर (EAN/Code 128) \| Private Toolkit** — चेक-डिजिट तपासणीसह Code 128 आणि EAN-13 बारकोड बनवा व PNG/SVG डाउनलोड करा. यातून नोंदणीकृत GS1 उत्पादन क्रमांक मिळत नाही. |

## `pdfRedactAndEditor.ts` — Redact PDF & PDF Page Editor (66 keys)

| Key | English | Hindi (hi) | Marathi (mr) |
| --- | --- | --- | --- |
| `redactPdf.title` | Redact PDF | PDF छिपाएँ (Redact PDF) | PDF माहिती लपवा (Redact PDF) |
| `redactPdf.description` | Draw solid black boxes over sensitive details. Every page is flattened to an image on export so hidden text and shared resources cannot remain. | संवेदनशील जानकारी पर ठोस काले बॉक्स बनाएँ। सेव करते समय हर पेज image बनता है ताकि छुपा text और shared डेटा न रह जाए। | खाजगी माहितीवर गडद काळे बॉक्स काढा. सेव्ह करताना प्रत्येक पान image बनते, ज्यामुळे लपलेले text व shared डेटा उरत नाही. |
| `redactPdf.warningStrong` | Every page becomes an image (text is no longer selectable). | हर पेज image बन जाता है (text सेलेक्ट नहीं रहेगा)। | प्रत्येक पान image बनते (text निवडता येणार नाही). |
| `redactPdf.warningBody` | On export, each page is rendered fresh locally—with black boxes burned into the pixels—so hidden text, shared resources, links, comments, and form fields cannot carry over into the saved PDF. Always keep your original file. | सेव करते समय हर पेज लोकल स्तर पर नए सिरे से बनता है और काले बॉक्स उसी image में जुड़ जाते हैं, ताकि छुपा text, shared डेटा, लिंक, कमेंट और फॉर्म फ़ील्ड नई PDF में न आ पाएँ। अपनी original file हमेशा संभालकर रखें। | सेव्ह करताना प्रत्येक पान लोकली नव्याने तयार होते आणि काळे बॉक्स त्याच image मध्ये मिसळले जातात, त्यामुळे लपलेले text, shared डेटा, लिंक, कमेंट आणि फॉर्म फील्ड नवीन PDF मध्ये येत नाहीत. तुमची मूळ file नेहमी जपून ठेवा. |
| `redactPdf.dropzone.choose` | Choose a PDF file | एक PDF file चुनें | एक PDF file निवडा |
| `redactPdf.dropzone.replace` | Replace PDF file | PDF file बदलें | PDF file बदला |
| `redactPdf.dropzone.hint` | Tap to browse or drag and drop a PDF (processed locally, one page at a time) | ब्राउज़ करने के लिए टैप करें या PDF यहाँ खींचकर छोड़ें (लोकल तरीके से एक-एक पेज प्रोसेस होता है) | ब्राउझ करण्यासाठी टॅप करा किंवा PDF ड्रॅग करून सोडा (लोकली एका वेळी एक पान प्रोसेस होते) |
| `redactPdf.pageCountOne` | {count} page | {count} पेज | {count} पान |
| `redactPdf.pageCountMany` | {count} pages | {count} पेज | {count} पाने |
| `redactPdf.passwordNote` | Used only in memory to open and redact this PDF. | इस PDF को खोलने और छिपाने के लिए केवल मेमोरी में इस्तेमाल होता है। | ही PDF उघडण्यासाठी आणि माहिती लपवण्यासाठी फक्त मेमरीमध्ये वापरले जाते. |
| `redactPdf.outputFilenameLabel` | Output filename | नई फ़ाइल का नाम | नवीन फाइलचे नाव |
| `redactPdf.outputFilenamePlaceholder` | redacted-document | redacted-document | redacted-document |
| `redactPdf.exportIdle` | Export redacted PDF | छिपी हुई PDF सेव करें | लपवलेली PDF सेव्ह करा |
| `redactPdf.exportBusy` | Redacting PDF… | PDF तैयार हो रही है… | PDF तयार होत आहे… |
| `redactPdf.preparingStatus` | Preparing redaction… | रिडैक्शन तैयार हो रहा है… | रिडॅक्शन तयार होत आहे… |
| `redactPdf.summaryPagesWithBoxes` | {count} page with boxes | बॉक्स वाला {count} पेज | बॉक्स असलेले {count} पान |
| `redactPdf.summaryPagesWithBoxesPlural` | {count} pages with boxes | बॉक्स वाले {count} पेज | बॉक्स असलेली {count} पाने |
| `redactPdf.summaryTotalFlattened` | {count} total page flattened to images | कुल {count} पेज image बना | एकूण {count} पान image बनले |
| `redactPdf.summaryTotalFlattenedPlural` | {count} total pages flattened to images | कुल {count} पेज image बने | एकूण {count} पाने image बनली |
| `redactPdf.summaryRemovedExtras` | (links, comments & form fields removed) | (लिंक, कमेंट और फॉर्म फ़ील्ड हटाए गए) | (लिंक, कमेंट आणि फॉर्म फील्ड काढली) |
| `redactPdf.download` | Download redacted PDF | छिपी हुई PDF डाउनलोड करें | लपवलेली PDF डाउनलोड करा |
| `redactPdf.dpiLabel` | Redacted page resolution | सेव किए पेज का रिज़ॉल्यूशन | सेव्ह केलेल्या पानांचे रिझोल्यूशन |
| `redactPdf.dpiAriaLabel` | Redacted page DPI | रिडैक्ट किए गए पेज का DPI | रिडॅक्ट केलेल्या पानाचा DPI |
| `redactPdf.dpiOption` | {dpi} DPI | {dpi} DPI | {dpi} DPI |
| `redactPdf.undoBox` | Undo box | बॉक्स वापस लें | बॉक्स मागे घ्या |
| `redactPdf.removeSelected` | Remove selected | चुना बॉक्स हटाएँ | निवडलेला बॉक्स काढा |
| `redactPdf.clearPage` | Clear page | पेज साफ़ करें | पान साफ करा |
| `redactPdf.prevPageAria` | Previous page | पिछला पेज | मागील पान |
| `redactPdf.nextPageAria` | Next page | अगला पेज | पुढील पान |
| `redactPdf.pageIndicator` | Page {current} / {total} | पेज {current} / {total} | पान {current} / {total} |
| `redactPdf.canvasHint` | Drag on the page to draw a solid black redaction box. Drag an existing box to move it. | ठोस काला बॉक्स बनाने के लिए पेज पर खींचें। जगह बदलने के लिए बने हुए बॉक्स को खींचें। | गडद काळा बॉक्स काढण्यासाठी पानावर ओढा. जागा बदलण्यासाठी काढलेला बॉक्स ओढून हलवा. |
| `redactPdf.renderingPage` | Rendering page… | पेज लोड हो रहा है… | पान लोड होत आहे… |
| `redactPdf.stageAria` | Draw redaction boxes on page {page} | पेज {page} पर काले बॉक्स बनाएँ | पान {page} वर काळे बॉक्स काढा |
| `redactPdf.pagePreviewAlt` | PDF page {page} preview | PDF पेज {page} प्रीव्यू | PDF पान {page} प्रिव्ह्यू |
| `redactPdf.boxAria` | Redaction box | काला बॉक्स | काळा बॉक्स |
| `redactPdf.listHeading` | Pages to redact (will become images): | जिन पेजों पर बॉक्स हैं (image बनेंगे): | बॉक्स असलेली पाने (image बनतील): |
| `redactPdf.listPageLabel` | Page {page} | पेज {page} | पान {page} |
| `pageEditor.title` | Edit PDF Pages (All-in-One) | PDF पेज एडिट करें (All-in-One) | PDF पाने एडिट करा (All-in-One) |
| `pageEditor.description` | Rotate, delete, copy, reorder, or reverse PDF pages together in one place. | एक ही जगह पर PDF पेजों को घुमाएँ, हटाएँ, कॉपी करें, क्रम बदलें या उल्टा करें। | एकाच ठिकाणी PDF पाने फिरवा, काढा, कॉपी करा, क्रम बदला किंवा उलटा करा. |
| `pageEditor.dropzone.choose` | Choose a PDF file | एक PDF file चुनें | एक PDF file निवडा |
| `pageEditor.dropzone.replace` | Replace PDF file | PDF file बदलें | PDF file बदला |
| `pageEditor.dropzone.hint` | Tap to browse or drag and drop a single PDF | ब्राउज़ करने के लिए टैप करें या एक PDF यहाँ खींचकर छोड़ें | ब्राउझ करण्यासाठी टॅप करा किंवा एक PDF ड्रॅग करून सोडा |
| `pageEditor.renderingThumbnails` | Rendering page thumbnails… | पेज प्रीव्यू लोड हो रहे हैं… | पानांचे प्रिव्ह्यू लोड होत आहेत… |
| `pageEditor.renderingProgress` | Rendering page {done} of {total}… | पेज {done} / {total} लोड हो रहा है… | पान {done} / {total} लोड होत आहे… |
| `pageEditor.preparingPages` | Preparing pages… | पेज तैयार हो रहे हैं… | पाने तयार होत आहेत… |
| `pageEditor.passwordNote` | Used only in memory to unlock this file. Unlocked PDF pages are rebuilt from rendered images when saving. | यह पासवर्ड केवल मेमोरी में फ़ाइल खोलने के लिए उपयोग होता है। अनलॉक किए गए PDF पेज सेव करते समय नई इमेज से बनते हैं। | हा पासवर्ड फक्त मेमरीमध्ये फाइल उघडण्यासाठी वापरला जातो. अनलॉक केलेल्या PDF ची पाने सेव्ह करताना नवीन इमेजमधून तयार होतात. |
| `pageEditor.pageCountOne` | {count} page | {count} पेज | {count} पान |
| `pageEditor.pageCountMany` | {count} pages | {count} पेज | {count} पाने |
| `pageEditor.rotateAllLeft` | Rotate all left | सभी बाएँ घुमाएँ | सर्व डावीकडे फिरवा |
| `pageEditor.rotateAllRight` | Rotate all right | सभी दाएँ घुमाएँ | सर्व उजवीकडे फिरवा |
| `pageEditor.reverse` | Reverse | क्रम उलटें | क्रम उलटा करा |
| `pageEditor.restore` | Restore | मूल रूप वापस लाएँ | मूळ क्रम आणा |
| `pageEditor.allDeleted` | All pages were deleted. | सभी पेज हटा दिए गए थे। | सर्व पाने काढली गेली होती. |
| `pageEditor.restoreOriginal` | Restore original pages | मूल पेज वापस लाएँ | मूळ पाने परत आणा |
| `pageEditor.pageAlt` | Page {page} (original page {orig}) | पेज {page} (मूल पेज {orig}) | पान {page} (मूळ पान {orig}) |
| `pageEditor.origSuffix` | orig {orig} | मूल {orig} | मूळ {orig} |
| `pageEditor.moveEarlierAria` | Move page {page} earlier | पेज {page} पहले लाएँ | पान {page} आधी आणा |
| `pageEditor.moveLaterAria` | Move page {page} later | पेज {page} बाद में भेजें | पान {page} पुढे न्या |
| `pageEditor.rotateClockwiseAria` | Rotate page {page} clockwise | पेज {page} दाएँ घुमाएँ | पान {page} उजवीकडे फिरवा |
| `pageEditor.duplicateAria` | Duplicate page {page} | पेज {page} की कॉपी बनाएँ | पान {page} ची प्रत बनवा |
| `pageEditor.deleteAria` | Delete page {page} | पेज {page} हटाएँ | पान {page} काढा |
| `pageEditor.outputFilenameLabel` | Output filename | नई फ़ाइल का नाम | नवीन फाइलचे नाव |
| `pageEditor.outputFilenamePlaceholder` | edited | edited | edited |
| `pageEditor.saveIdle` | Save PDF | PDF सेव करें | PDF सेव्ह करा |
| `pageEditor.saveBusy` | Saving… | सेव हो रहा है… | सेव्ह होत आहे… |
| `pageEditor.download` | Download PDF | PDF डाउनलोड करें | PDF डाउनलोड करा |

## `imageCardsAndSheets.ts` — ID Card Merger & Passport Photo Sheet (97 keys)

| Key | English | Hindi (hi) | Marathi (mr) |
| --- | --- | --- | --- |
| `idCardMerger.title` | ID Card Front & Back Merger | ID कार्ड आगे और पीछे जोड़ें | ID कार्ड पुढचा आणि मागचा भाग जोडा |
| `idCardMerger.description` | Place the front and back photos of an Aadhaar, driving licence, or voter ID on one A4 page—stacked or side by side—with optional purpose text. | Aadhaar, ड्राइविंग लाइसेंस या वोटर ID के आगे और पीछे की फ़ोटो एक ही A4 पेज पर ऊपर-नीचे या अगल-बगल लगाएँ — उद्देश्य वाली लाइन के साथ। | Aadhaar, ड्रायव्हिंग लायसन्स किंवा वोटर ID चे पुढचे आणि मागचे फोटो एकाच A4 पानावर एकाखाली एक किंवा शेजारी लावा — हव्या असल्यास वापराच्या ओळीसह. |
| `idCardMerger.frontHeading` | 1. Front side | 1. आगे का हिस्सा (Front) | 1. पुढचा भाग (Front) |
| `idCardMerger.backHeading` | 2. Back side | 2. पीछे का हिस्सा (Back) | 2. मागचा भाग (Back) |
| `idCardMerger.frontChoose` | Choose front photo | आगे की फ़ोटो चुनें | पुढचा फोटो निवडा |
| `idCardMerger.frontReplace` | Replace front photo | आगे की फ़ोटो बदलें | पुढचा फोटो बदला |
| `idCardMerger.backChoose` | Choose back photo | पीछे की फ़ोटो चुनें | मागचा फोटो निवडा |
| `idCardMerger.backReplace` | Replace back photo | पीछे की फ़ोटो बदलें | मागचा फोटो बदला |
| `idCardMerger.fileHint` | JPG, PNG, WebP, or BMP | JPG, PNG, WebP या BMP | JPG, PNG, WebP किंवा BMP |
| `idCardMerger.loadingFront` | Loading front photo… | आगे की फ़ोटो लोड हो रही है… | पुढचा फोटो लोड होत आहे… |
| `idCardMerger.loadingBack` | Loading back photo… | पीछे की फ़ोटो लोड हो रही है… | मागचा फोटो लोड होत आहे… |
| `idCardMerger.slotFrontPlaceholder` | Front side | आगे का हिस्सा | पुढचा भाग |
| `idCardMerger.slotBackPlaceholder` | Back side | पीछे का हिस्सा | मागचा भाग |
| `idCardMerger.arrangementLabel` | Arrangement | जगह का क्रम | मांडणीचा प्रकार |
| `idCardMerger.layout.stacked` | Stacked | ऊपर-नीचे | एकाखाली एक |
| `idCardMerger.layout.stackedSub` | Portrait A4 | खड़ा A4 पेज | उभे A4 पान |
| `idCardMerger.layout.sideBySide` | Side by side | अगल-बगल | शेजारी-शेजारी |
| `idCardMerger.layout.sideBySideSub` | Landscape A4 | आड़ा A4 पेज | आडवे A4 पान |
| `idCardMerger.cardSizeLabel` | Card size | कार्ड का साइज़ | कार्डचा आकार |
| `idCardMerger.sizing.actual` | Actual size | असली साइज़ | मूळ आकार |
| `idCardMerger.sizing.fit` | Fit to page | पेज में फ़िट करें | पानात बसवा |
| `idCardMerger.sizing.fitSub` | Fill A4 area | A4 जगह भरें | A4 जागा भरा |
| `idCardMerger.marginsLabel` | Page margins | पेज के किनारे (Margin) | पानाचे मार्जिन |
| `idCardMerger.gapLabel` | Space between cards | कार्ड के बीच दूरी | कार्डमधील अंतर |
| `idCardMerger.purposeLabel` | Optional text across cards | कार्ड के ऊपर लिखने का संदेश (ज़रूरी नहीं) | कार्डवर लिहिण्याचा मजकूर (हवे असल्यास) |
| `idCardMerger.purposePlaceholder` | For [purpose] only - [date] | केवल [उद्देश्य] के लिए - [तारीख] | फक्त [कारणासाठी] - [तारीख] |
| `idCardMerger.quickFillLabel` | Quick fill: | जल्दी भरें: | झटपट भरा: |
| `idCardMerger.purposePreset.kyc` | KYC verification | KYC वेरिफिकेशन | KYC पडताळणी |
| `idCardMerger.purposePreset.bank` | bank account | बैंक खाता | बँक खाते |
| `idCardMerger.purposePreset.sim` | SIM card | SIM कार्ड | SIM कार्ड |
| `idCardMerger.purposePreset.job` | job application | नौकरी आवेदन | नोकरीचा अर्ज |
| `idCardMerger.purposeTemplate` | For {purpose} only - {date} | केवल {purpose} के लिए - {date} | फक्त {purpose} साठी - {date} |
| `idCardMerger.bordersCheckbox` | Thin card border | कार्ड पर पतली बॉर्डर रखें | कार्डला पातळ बॉर्डर ठेवा |
| `idCardMerger.swapSides` | Swap front & back | आगे और पीछे बदलें | पुढचा व मागचा बदला |
| `idCardMerger.formatLabel` | Format: | फ़ॉर्मेट: | फॉरमॅट: |
| `idCardMerger.previewHeading` | Live A4 Preview | लाइव A4 प्रीव्यू | लाइव्ह A4 प्रिव्ह्यू |
| `idCardMerger.previewMeta` | {w} × {h} mm ({orientation}) · 300 DPI export | {w} × {h} mm ({orientation}) · 300 DPI एक्सपोर्ट | {w} × {h} mm ({orientation}) · 300 DPI एक्सपोर्ट |
| `idCardMerger.orientation.portrait` | portrait | खड़ा | उभे |
| `idCardMerger.orientation.landscape` | landscape | आड़ा | आडवे |
| `idCardMerger.previewAria` | Preview of front and back ID cards arranged on an A4 sheet | A4 शीट पर आगे और पीछे के ID कार्ड का प्रीव्यू | A4 शीटवर पुढचा आणि मागचा ID कार्डचा प्रिव्ह्यू |
| `idCardMerger.warning.marginsReduced` | Margins were reduced slightly so both cards remain at actual 85.6 × 54 mm size. | दोनों कार्ड को असली 85.6 × 54 mm साइज़ में रखने के लिए किनारे की दूरी थोड़ी कम की गई है। | दोन्ही कार्ड मूळ 85.6 × 54 mm आकारात ठेवण्यासाठी कडांचे मार्जिन थोडे कमी केले आहे. |
| `idCardMerger.warning.sideGapReduced` | Gap was reduced to fit both actual-size cards side by side. | असली साइज़ के दोनों कार्ड अगल-बगल फ़िट करने के लिए बीच की दूरी कम की गई है। | मूळ आकाराची दोन्ही कार्ड शेजारी-शेजारी बसवण्यासाठी मधले अंतर कमी केले आहे. |
| `idCardMerger.warning.verticalGapReduced` | Gap was reduced to fit both actual-size cards vertically. | असली साइज़ के दोनों कार्ड ऊपर-नीचे फ़िट करने के लिए बीच की दूरी कम की गई है। | मूळ आकाराची दोन्ही कार्ड एकाखाली एक बसवण्यासाठी मधले अंतर कमी केले आहे. |
| `idCardMerger.actionBusy` | Generating… | तैयार हो रहा है… | तयार होत आहे… |
| `idCardMerger.actionIdle` | Download A4 {format} | A4 {format} डाउनलोड करें | A4 {format} डाउनलोड करा |
| `idCardMerger.needBothHint` | Add both front and back photos to enable download. | डाउनलोड चालू करने के लिए आगे और पीछे दोनों फ़ोटो जोड़ें। | डाउनलोड सुरू करण्यासाठी पुढचा आणि मागचा दोन्ही फोटो जोडा. |
| `idCardMerger.preparingStatus` | Preparing A4 sheet… | A4 शीट तैयार हो रही है… | A4 शीट तयार होत आहे… |
| `idCardMerger.donePdf` | A4 PDF generated. Download it below. | A4 PDF तैयार है। नीचे से डाउनलोड करें। | A4 PDF तयार झाली. खाली डाउनलोड करा. |
| `idCardMerger.donePng` | A4 PNG (300 DPI) generated. Download it below. | A4 PNG (300 DPI) तैयार है। नीचे से डाउनलोड करें। | A4 PNG (300 DPI) तयार झाली. खाली डाउनलोड करा. |
| `idCardMerger.downloadAgain` | Download again | दोबारा डाउनलोड करें | पुन्हा डाउनलोड करा |
| `passportSheet.title` | Passport Photo Sheet | पासपोर्ट फ़ोटो शीट बनाएँ | पासपोर्ट फोटो शीट तयार करा |
| `passportSheet.description` | Crop one portrait to 35×45 mm, 2×2 inch, or a custom size and tile 6, 8, or 12 copies on a 300 DPI 4×6 inch or A4 sheet. | एक फ़ोटो को 35×45 mm, 2×2 इंच या मनचाहे साइज़ में क्रॉप करके 300 DPI वाली 4×6 इंच या A4 शीट पर 6, 8 या 12 कॉपी सजाएँ। | एक फोटो 35×45 mm, 2×2 इंच किंवा कस्टम आकारात क्रॉप करून 300 DPI च्या 4×6 इंच किंवा A4 शीटवर 6, 8 किंवा 12 प्रती लावा. |
| `passportSheet.printNoteStrong` | Check the size your form requires. | अपने फ़ॉर्म के लिए ज़रूरी फ़ोटो साइज़ जाँच लें। | तुमच्या फॉर्मला कोणता आकार हवा ते तपासा. |
| `passportSheet.printNoteBeforeStrong` | Print at | प्रिंट करते समय | प्रिंट करताना |
| `passportSheet.printNotePrintScaleStrong` | Actual size / 100% | Actual size / 100% | Actual size / 100% |
| `passportSheet.printNoteAfterStrong` | (do not scale to fit) so the photos match exact millimetre dimensions. | चुनें (पेज के हिसाब से छोटा-बड़ा न करें) ताकि फ़ोटो ठीक मिलीमीटर नाप की आएँ। | निवडा (पानात बसवण्यासाठी लहान-मोठे करू नका) म्हणजे फोटो अचूक मिलीमीटर मापात येतील. |
| `passportSheet.dropzone.choose` | Choose a photo | एक फ़ोटो चुनें | एक फोटो निवडा |
| `passportSheet.dropzone.replace` | Replace photo | दूसरी फ़ोटो चुनें | दुसरा फोटो निवडा |
| `passportSheet.dropzone.hint` | Supports JPG, PNG, WebP, and BMP. Processed locally at 300 DPI. | JPG, PNG, WebP और BMP सपोर्ट है। 300 DPI पर लोकल प्रोसेस होता है। | JPG, PNG, WebP आणि BMP सपोर्ट आहे. 300 DPI वर लोकली प्रोसेस होते. |
| `passportSheet.loadingImage` | Loading photo… | फ़ोटो लोड हो रही है… | फोटो लोड होत आहे… |
| `passportSheet.crop.heading` | 1. Frame & position your photo | 1. फ़ोटो फ़्रेम और सेट करें | 1. फोटो फ्रेममध्ये बसवा |
| `passportSheet.crop.reset` | Reset frame | फ़्रेम रीसेट करें | फ्रेम रीसेट करा |
| `passportSheet.crop.canvasAria` | Drag to reposition your photo inside the passport frame | पासपोर्ट फ़्रेम के अंदर फ़ोटो खींचकर सही जगह सेट करें | पासपोर्ट फ्रेममध्ये फोटो ओढून योग्य जागी बसवा |
| `passportSheet.crop.hint` | Drag to center face inside the dashed guide ({w} × {h} mm) | डॉटेड घेरे के अंदर चेहरा बीच में लाने के लिए खींचें ({w} × {h} mm) | तुटक वर्तुळात चेहरा मध्यभागी आणण्यासाठी ओढा ({w} × {h} mm) |
| `passportSheet.crop.zoom` | Zoom | ज़ूम | झूम |
| `passportSheet.size.heading` | 2. Photo size | 2. फ़ोटो का साइज़ | 2. फोटो आकार |
| `passportSheet.preset.35x45mmLabel` | 35 × 45 mm | 35 × 45 mm | 35 × 45 mm |
| `passportSheet.preset.35x45mmHint` | India / EU / UK | भारत / EU / UK | भारत / EU / UK |
| `passportSheet.preset.2x2inLabel` | 2 × 2 inch | 2 × 2 इंच | 2 × 2 इंच |
| `passportSheet.preset.2x2inHint` | US / Visa / OCI (50.8 mm) | US / वीज़ा / OCI (50.8 mm) | US / व्हिसा / OCI (50.8 mm) |
| `passportSheet.preset.35x35mmLabel` | 35 × 35 mm | 35 × 35 mm | 35 × 35 mm |
| `passportSheet.preset.35x35mmHint` | Square ID / Forms | चौकोर ID / फ़ॉर्म | चौरस ID / फॉर्म |
| `passportSheet.preset.25x35mmLabel` | 25 × 35 mm | 25 × 35 mm | 25 × 35 mm |
| `passportSheet.preset.25x35mmHint` | Stamp size | स्टाम्प साइज़ | स्टॅम्प आकार |
| `passportSheet.preset.customLabel` | Custom | कस्टम (Custom) | कस्टम (Custom) |
| `passportSheet.preset.customHint` | Any size in mm | mm में कोई भी नाप | mm मध्ये कोणतेही माप |
| `passportSheet.customWidth` | Width (mm) | चौड़ाई (mm) | रुंदी (mm) |
| `passportSheet.customHeight` | Height (mm) | ऊँचाई (mm) | उंची (mm) |
| `passportSheet.sheetSizeHeading` | Sheet size | शीट का साइज़ | शीट आकार |
| `passportSheet.sheet.4x6inLabel` | 4 × 6 inch | 4 × 6 इंच | 4 × 6 इंच |
| `passportSheet.sheet.4x6inHint` | Standard photo print | आम फ़ोटो प्रिंट | स्टँडर्ड फोटो प्रिंट |
| `passportSheet.sheet.a4Label` | A4 | A4 | A4 |
| `passportSheet.sheet.a4Hint` | Office / home printer | ऑफ़िस / घर का प्रिंटर | ऑफिस / घरचा प्रिंटर |
| `passportSheet.copiesHeading` | Copies on sheet | शीट पर कॉपी संख्या | शीटवरील प्रती |
| `passportSheet.cutGuides` | Show cut guides | काटने की लाइनें दिखाएँ | कापण्याच्या रेषा दाखवा |
| `passportSheet.formatLabel` | Format: | फ़ॉर्मेट: | फॉरमॅट: |
| `passportSheet.previewHeading` | 3. Live sheet preview ({count} copies) | 3. लाइव शीट प्रीव्यू ({count} कॉपी) | 3. लाइव्ह शीट प्रिव्ह्यू ({count} प्रती) |
| `passportSheet.previewCanvasAria` | Preview of passport photo sheet layout | पासपोर्ट फ़ोटो शीट लेआउट का प्रीव्यू | पासपोर्ट फोटो शीट मांडणीचा प्रिव्ह्यू |
| `passportSheet.warningTooLarge` | The selected photo size ({w} × {h} mm) is larger than a {sheet} sheet. | चुना गया फ़ोटो साइज़ ({w} × {h} mm) {sheet} शीट से बड़ा है। | निवडलेला फोटो आकार ({w} × {h} mm) {sheet} शीटपेक्षा मोठा आहे. |
| `passportSheet.warningOverflow` | At true {w} × {h} mm size, a {sheet} sheet fits up to {max} copies (requested {requested}). Switch to A4 or fewer copies to print all {requested}. | असली {w} × {h} mm साइज़ में {sheet} शीट पर अधिकतम {max} कॉपी ही आती हैं (आपने {requested} चुनी हैं)। सभी {requested} कॉपी प्रिंट करने के लिए A4 या कम कॉपी चुनें। | खऱ्या {w} × {h} mm आकारात {sheet} शीटवर जास्तीत जास्त {max} प्रती बसतात (मागितलेल्या {requested}). सर्व {requested} प्रती प्रिंट करण्यासाठी A4 किंवा कमी प्रती निवडा. |
| `passportSheet.actionBusy` | Generating… | तैयार हो रहा है… | तयार होत आहे… |
| `passportSheet.actionIdle` | Download {format} (300 DPI) | {format} डाउनलोड करें (300 DPI) | {format} डाउनलोड करा (300 DPI) |
| `passportSheet.preparingStatus` | Preparing 300 DPI sheet… | 300 DPI शीट तैयार हो रही है… | 300 DPI शीट तयार होत आहे… |
| `passportSheet.donePdf` | 300 DPI print-ready PDF generated. Download it below. | 300 DPI प्रिंट के लिए PDF तैयार है। नीचे से डाउनलोड करें। | 300 DPI प्रिंटसाठी PDF तयार झाली. खाली डाउनलोड करा. |
| `passportSheet.donePng` | 300 DPI PNG sheet generated. Download it below. | 300 DPI PNG शीट तैयार है। नीचे से डाउनलोड करें। | 300 DPI PNG शीट तयार झाली. खाली डाउनलोड करा. |
| `passportSheet.resultSummary` | {count} copies · {w} × {h} px (300 DPI) | {count} कॉपी · {w} × {h} px (300 DPI) | {count} प्रती · {w} × {h} px (300 DPI) |
| `passportSheet.downloadAgain` | Download again | दोबारा डाउनलोड करें | पुन्हा डाउनलोड करा |

## `imageWatermarkAndSplit.ts` — Image Watermark & Screenshot Splitter (102 keys)

| Key | English | Hindi (hi) | Marathi (mr) |
| --- | --- | --- | --- |
| `imageWatermark.title` | Watermark Image | फ़ोटो पर वॉटरमार्क लगाएँ | फोटोवर वॉटरमार्क लावा |
| `imageWatermark.description` | Add a text or logo watermark with custom position, size, opacity, and rotation. Batch process multiple images and download as a ZIP. | मनचाही जगह, साइज़, पारदर्शिता और घुमाव के साथ text या लोगो वॉटरमार्क जोड़ें। कई फ़ोटो एक साथ प्रोसेस करके ZIP में डाउनलोड करें। | हवी ती जागा, आकार, पारदर्शकता आणि फिरवणे सेट करून text किंवा लोगो वॉटरमार्क जोडा. अनेक फोटो एकत्र प्रोसेस करून ZIP मध्ये डाउनलोड करा. |
| `imageWatermark.dropzone.label` | Choose images to watermark | वॉटरमार्क लगाने के लिए फ़ोटो चुनें | वॉटरमार्क लावण्यासाठी फोटो निवडा |
| `imageWatermark.dropzone.hint` | Select one or multiple JPG, PNG, WebP, or BMP files. Batch exports bundle into a ZIP. | एक या कई JPG, PNG, WebP या BMP फ़ोटो चुनें। एक से ज़्यादा होने पर ZIP फ़ाइल बनती है। | एक किंवा अनेक JPG, PNG, WebP किंवा BMP फाइल्स निवडा. बॅच फाइल्स ZIP मध्ये मिळतात. |
| `imageWatermark.previewLoading` | Loading preview… | प्रीव्यू लोड हो रहा है… | प्रिव्ह्यू लोड होत आहे… |
| `imageWatermark.mode.text` | Text watermark | टेक्स्ट वॉटरमार्क | मजकूर वॉटरमार्क |
| `imageWatermark.mode.logo` | Logo image | लोगो इमेज | लोगो इमेज |
| `imageWatermark.textLabel` | Watermark text | वॉटरमार्क का text | वॉटरमार्क मजकूर |
| `imageWatermark.textPlaceholder` | © Your Name | © आपका नाम | © तुमचे नाव |
| `imageWatermark.colorLabel` | Color | रंग | रंग |
| `imageWatermark.colorAriaLabel` | Watermark text color | वॉटरमार्क text का रंग | वॉटरमार्क मजकुराचा रंग |
| `imageWatermark.swatchAriaLabel` | Use color {swatch} | रंग {swatch} चुनें | रंग {swatch} वापरा |
| `imageWatermark.logoChoose` | Choose a logo image | लोगो इमेज चुनें | लोगो इमेज निवडा |
| `imageWatermark.logoReplace` | Replace logo image | लोगो इमेज बदलें | लोगो इमेज बदला |
| `imageWatermark.logoHint` | Transparent PNG or WebP works best. | पारदर्शी PNG या WebP लोगो सबसे अच्छा दिखता है। | पारदर्शक PNG किंवा WebP सर्वात चांगला चालतो. |
| `imageWatermark.logoAlt` | Watermark logo preview | वॉटरमार्क लोगो प्रीव्यू | वॉटरमार्क लोगो प्रिव्ह्यू |
| `imageWatermark.positionLabel` | Position | जगह (Position) | जागा (Position) |
| `imageWatermark.pos.topLeft` | Top left | ऊपर बाएँ | वर डावीकडे |
| `imageWatermark.pos.topCenter` | Top center | ऊपर बीच में | वर मध्यभागी |
| `imageWatermark.pos.topRight` | Top right | ऊपर दाएँ | वर उजवीकडे |
| `imageWatermark.pos.centerLeft` | Middle left | बीच में बाएँ | मधे डावीकडे |
| `imageWatermark.pos.center` | Center | बिल्कुल बीच में | मध्यभागी |
| `imageWatermark.pos.centerRight` | Middle right | बीच में दाएँ | मधे उजवीकडे |
| `imageWatermark.pos.bottomLeft` | Bottom left | नीचे बाएँ | खाली डावीकडे |
| `imageWatermark.pos.bottomCenter` | Bottom center | नीचे बीच में | खाली मध्यभागी |
| `imageWatermark.pos.bottomRight` | Bottom right | नीचे दाएँ | खाली उजवीकडे |
| `imageWatermark.tileButton` | Repeat / tile across image | पूरी फ़ोटो पर दोहराएँ (Tile) | संपूर्ण फोटोवर पुनरावृत्ती करा (Tile) |
| `imageWatermark.sizeLabel` | Size: | साइज़: | आकार: |
| `imageWatermark.opacityLabel` | Opacity: | पारदर्शिता: | पारदर्शकता: |
| `imageWatermark.rotationLabel` | Rotation: | घुमाव: | फिरवणे: |
| `imageWatermark.marginLabel` | Edge margin: | किनारे की दूरी: | कडेचे अंतर: |
| `imageWatermark.previewHeader` | Preview: {name} ({w} × {h} px) | प्रीव्यू: {name} ({w} × {h} px) | प्रिव्ह्यू: {name} ({w} × {h} px) |
| `imageWatermark.prevPreviewAria` | Previous preview image | पिछली प्रीव्यू फ़ोटो | मागील प्रिव्ह्यू फोटो |
| `imageWatermark.nextPreviewAria` | Next preview image | अगली प्रीव्यू फ़ोटो | पुढील प्रिव्ह्यू फोटो |
| `imageWatermark.previewCanvasAria` | Live watermark preview | लाइव वॉटरमार्क प्रीव्यू | लाइव्ह वॉटरमार्क प्रिव्ह्यू |
| `imageWatermark.outputFormatLabel` | Output format | आउटपुट फ़ॉर्मेट | आउटपुट फॉरमॅट |
| `imageWatermark.format.original` | Keep original | असली फ़ॉर्मेट रखें | मूळ फॉरमॅट ठेवा |
| `imageWatermark.format.png` | PNG | PNG | PNG |
| `imageWatermark.format.jpg` | JPG | JPG | JPG |
| `imageWatermark.format.webp` | WebP | WebP | WebP |
| `imageWatermark.qualityLabel` | Quality: | Quality: | Quality: |
| `imageWatermark.actionBusy` | Watermarking… | वॉटरमार्क लग रहा है… | वॉटरमार्क लावत आहे… |
| `imageWatermark.actionSingle` | Apply watermark | वॉटरमार्क लगाएँ | वॉटरमार्क लावा |
| `imageWatermark.actionMultiple` | Apply watermark to {count} images | {count} फ़ोटो पर वॉटरमार्क लगाएँ | {count} फोटोंवर वॉटरमार्क लावा |
| `imageWatermark.needLogoHint` | Upload a logo image to continue. | आगे बढ़ने के लिए एक लोगो इमेज चुनें। | पुढे जाण्यासाठी एक लोगो इमेज निवडा. |
| `imageWatermark.preparingBatch` | Preparing watermark batch… | फ़ोटो बैच तैयार हो रहा है… | फोटो बॅच तयार होत आहे… |
| `imageWatermark.doneSingle` | Ready: {name} | तैयार: {name} | तयार: {name} |
| `imageWatermark.doneMultiple` | Watermarked {count} images — ready as ZIP or individual files | {count} फ़ोटो पर वॉटरमार्क लग गया — ZIP या अलग-अलग डाउनलोड के लिए तैयार | {count} फोटोंवर वॉटरमार्क लागला — ZIP किंवा स्वतंत्र फाइल्स डाउनलोडसाठी तयार |
| `imageWatermark.zipCountSummary` | {count} watermarked images | {count} वॉटरमार्क की हुई फ़ोटो | {count} वॉटरमार्क केलेले फोटो |
| `imageWatermark.downloadZip` | Download ZIP | ZIP डाउनलोड करें | ZIP डाउनलोड करा |
| `imageWatermark.downloadSingle` | Download | डाउनलोड करें | डाउनलोड करा |
| `screenshotSplitter.title` | Screenshot Splitter | स्क्रीनशॉट स्प्लिटर | स्क्रीनशॉट स्प्लिटर |
| `screenshotSplitter.description` | Split a tall screenshot or wide image into equal tiles by number of parts or pixel height/width. Download as a ZIP of images or a multi-page A4 PDF. | लंबे स्क्रीनशॉट या चौड़ी इमेज को बराबर हिस्सों या पिक्सल ऊँचाई/चौड़ाई में बाँटें। फ़ोटो की ZIP या मल्टी-पेज A4 PDF में डाउनलोड करें। | उंच स्क्रीनशॉट किंवा रुंद इमेज समान भागांत किंवा पिक्सेल उंची/रुंदीनुसार कापा. इमेजेसची ZIP किंवा मल्टी-पेज A4 PDF म्हणून डाउनलोड करा. |
| `screenshotSplitter.privacyBeforeStrong` | Slicing, ZIP packaging, and A4 PDF assembly run strictly inside your browser using | टुकड़े करना, ZIP पैकेजिंग और A4 PDF बनाना पूरी तरह आपके ब्राउज़र के अंदर | इमेज कापणे, ZIP बनवणे आणि A4 PDF तयार करणे पूर्णपणे तुमच्या ब्राउझरमध्ये |
| `screenshotSplitter.privacyAnd` | and | और | आणि |
| `screenshotSplitter.privacyAfterStrong` | No screenshots leave your device. | से होता है। कोई स्क्रीनशॉट डिवाइस से बाहर नहीं जाता। | वापरून होते. कोणताही स्क्रीनशॉट डिवाइसबाहेर जात नाही. |
| `screenshotSplitter.dropzone.choose` | Choose a tall screenshot or wide image | कोई लंबा स्क्रीनशॉट या चौड़ी इमेज चुनें | उंच स्क्रीनशॉट किंवा रुंद इमेज निवडा |
| `screenshotSplitter.dropzone.replace` | Replace screenshot or image | स्क्रीनशॉट या इमेज बदलें | स्क्रीनशॉट किंवा इमेज बदला |
| `screenshotSplitter.dropzone.hint` | PNG, JPG, or WebP · Sliced locally with Canvas and pdf-lib | PNG, JPG या WebP · Canvas और pdf-lib से लोकल कटिंग | PNG, JPG किंवा WebP · Canvas आणि pdf-lib ने लोकली कापले जाते |
| `screenshotSplitter.directionLabel` | Split direction | काटने की दिशा | कापण्याची दिशा |
| `screenshotSplitter.directionAria` | Split direction | काटने की दिशा | कापण्याची दिशा |
| `screenshotSplitter.dir.vertical` | Vertical | लंबवत (Vertical) | उभे (Vertical) |
| `screenshotSplitter.dir.horizontal` | Horizontal | आड़ा (Horizontal) | आडवे (Horizontal) |
| `screenshotSplitter.methodLabel` | Split by | बाँटने का तरीका | विभागणी प्रकार |
| `screenshotSplitter.methodAria` | Split method | बाँटने का तरीका | विभागणी प्रकार |
| `screenshotSplitter.method.parts` | Equal parts | बराबर हिस्से | समान भाग |
| `screenshotSplitter.method.tileSize` | Tile {axis} | टुकड़े की {axis} | भागाची {axis} |
| `screenshotSplitter.axisHeight` | height | ऊँचाई | उंची |
| `screenshotSplitter.axisWidth` | width | चौड़ाई | रुंदी |
| `screenshotSplitter.partsCountLabel` | Number of parts | हिस्सों की संख्या | भागांची संख्या |
| `screenshotSplitter.partsSliderAria` | Number of parts slider | हिस्सों की संख्या स्लाइडर | भागांची संख्या स्लायडर |
| `screenshotSplitter.tileSizeLabel` | Tile {axis} (pixels) | टुकड़े की {axis} (पिक्सल) | भागाची {axis} (पिक्सेल) |
| `screenshotSplitter.tileSizeSliderAria` | Tile {axis} slider | टुकड़े की {axis} स्लाइडर | भागाची {axis} स्लायडर |
| `screenshotSplitter.remainderHint` | Last tile holds any remaining pixels if the image {axis} does not divide evenly. | अगर इमेज की {axis} बराबर नहीं बँटती है, तो बचा हुआ हिस्सा आखिरी टुकड़े में रहता है। | इमेजची {axis} समान भागली न गेल्यास उरलेले पिक्सेल शेवटच्या भागात राहतात. |
| `screenshotSplitter.downloadAsLabel` | Download as | किस रूप में डाउनलोड करें | डाउनलोड फॉरमॅट |
| `screenshotSplitter.outputFormatAria` | Output format | आउटपुट फ़ॉर्मेट | आउटपुट फॉरमॅट |
| `screenshotSplitter.output.zip` | ZIP images | ZIP इमेज | ZIP इमेजेस |
| `screenshotSplitter.output.pdf` | A4 PDF | A4 PDF | A4 PDF |
| `screenshotSplitter.tileQualityLabel` | Tile image quality | टुकड़ों की फ़ोटो फ़ॉर्मेट | भागांचा इमेज फॉरमॅट |
| `screenshotSplitter.tileFormatAria` | Tile image format | टुकड़ों का फ़ॉर्मेट | भागांचा इमेज फॉरमॅट |
| `screenshotSplitter.tileFormat.png` | PNG (crisp) | PNG (ज़्यादा साफ़) | PNG (सुस्पष्ट) |
| `screenshotSplitter.tileFormat.jpg` | JPG (smaller) | JPG (छोटी फ़ाइल) | JPG (लहान फाइल) |
| `screenshotSplitter.pdfOrientationLabel` | A4 page orientation | A4 पेज की दिशा | A4 पानाची दिशा |
| `screenshotSplitter.orientation.auto` | Auto (match tile shape) | ऑटो (टुकड़े के अनुसार) | ऑटो (भागाच्या आकारानुसार) |
| `screenshotSplitter.orientation.portrait` | Portrait (210 × 297 mm) | खड़ा (210 × 297 mm) | उभे (210 × 297 mm) |
| `screenshotSplitter.orientation.landscape` | Landscape (297 × 210 mm) | आड़ा (297 × 210 mm) | आडवे (297 × 210 mm) |
| `screenshotSplitter.pdfMarginLabel` | Page margin | पेज का किनारा (Margin) | पानाचे मार्जिन |
| `screenshotSplitter.actionBusy` | Splitting… | टुकड़े हो रहे हैं… | कापत आहे… |
| `screenshotSplitter.actionZip` | Split into {count} images (ZIP) | {count} इमेज में बाँटें (ZIP) | {count} इमेजेसमध्ये कापा (ZIP) |
| `screenshotSplitter.actionPdf` | Split into {count}-page A4 PDF | {count}-पेज वाली A4 PDF बनाएँ | {count}-पानांची A4 PDF बनवा |
| `screenshotSplitter.preparingZip` | Preparing tile images… | टुकड़ों की इमेज तैयार हो रही हैं… | भागांच्या इमेजेस तयार होत आहेत… |
| `screenshotSplitter.preparingPdf` | Preparing multi-page A4 PDF… | मल्टी-पेज A4 PDF तैयार हो रही है… | मल्टी-पेज A4 PDF तयार होत आहे… |
| `screenshotSplitter.exportedSummary` | {count} tiles exported locally in your browser. | {count} हिस्से आपके ब्राउज़र में लोकल तैयार हो गए। | {count} भाग तुमच्या ब्राउझरमध्ये लोकली तयार झाले. |
| `screenshotSplitter.downloadZip` | Download ZIP of images | इमेज की ZIP डाउनलोड करें | इमेजेसची ZIP डाउनलोड करा |
| `screenshotSplitter.downloadPdf` | Download A4 PDF | A4 PDF डाउनलोड करें | A4 PDF डाउनलोड करा |
| `screenshotSplitter.previewHeadingOne` | Split preview ({count} tile) | स्प्लिट प्रीव्यू ({count} हिस्सा) | स्प्लिट प्रिव्ह्यू ({count} भाग) |
| `screenshotSplitter.previewHeadingMany` | Split preview ({count} tiles) | स्प्लिट प्रीव्यू ({count} हिस्से) | स्प्लिट प्रिव्ह्यू ({count} भाग) |
| `screenshotSplitter.previewSameSize` | {w} × {h} px each | हर हिस्सा {w} × {h} px | प्रत्येक {w} × {h} px |
| `screenshotSplitter.previewDiffSize` | First: {fw} × {fh} px · Last: {lw} × {lh} px | पहला: {fw} × {fh} px · आखिरी: {lw} × {lh} px | पहिला: {fw} × {fh} px · शेवटचा: {lw} × {lh} px |
| `screenshotSplitter.previewImgAlt` | Screenshot split preview | स्क्रीनशॉट स्प्लिट प्रीव्यू | स्क्रीनशॉट स्प्लिट प्रिव्ह्यू |
| `screenshotSplitter.warningMaxParts` | Limited to {max} tiles for browser memory safety. | ब्राउज़र मेमोरी की सुरक्षा के लिए अधिकतम {max} हिस्सों तक सीमित। | ब्राउझर मेमरी सुरक्षिततेसाठी कमाल {max} भागांपुरते मर्यादित. |
| `screenshotSplitter.warningAdjusted` | Tile {axis} adjusted to {size} px to stay within {max} tiles. | {max} हिस्सों के अंदर रखने के लिए टुकड़े की {axis} {size} px पर सेट की गई। | {max} भागांत बसण्यासाठी भागाची {axis} {size} px वर समायोजित केली. |

## `qr.ts` (Batch 2A additions) — QR Reader, Wi-Fi QR, Contact QR & Barcode Generator (87 keys)

| Key | English | Hindi (hi) | Marathi (mr) |
| --- | --- | --- | --- |
| `qrReader.title` | QR Code Reader | QR कोड रीडर | QR कोड रीडर |
| `qrReader.description` | Scan and decode QR codes from an uploaded image or your camera using your browser’s built-in BarcodeDetector—no uploads. | अपलोड की गई फ़ोटो या कैमरे से QR कोड सीधे अपने ब्राउज़र के BarcodeDetector से स्कैन करें — बिना अपलोड के। | अपलोड केलेल्या फोटोमधून किंवा कॅमेऱ्यातून थेट तुमच्या ब्राउझरमधील BarcodeDetector ने QR कोड स्कॅन करा — अपलोडशिवाय. |
| `qrReader.unsupportedBeforeCode` | This browser does not support the built-in | यह ब्राउज़र लोकल QR स्कैनिंग के लिए बिल्ट-इन | हा ब्राउझर लोकल QR स्कॅनिंगसाठी बिल्ट-इन |
| `qrReader.unsupportedAfterCode` | API for local QR scanning. Try Chrome, Edge, or a supported mobile browser. To create QR codes instead, open | API को सपोर्ट नहीं करता। Chrome, Edge या सपोर्टेड मोबाइल ब्राउज़र आज़माएँ। नया QR कोड बनाने के लिए खोलें | API ला सपोर्ट करत नाही. Chrome, Edge किंवा सपोर्टेड मोबाइल ब्राउझर वापरून पहा. नवीन QR कोड बनवण्यासाठी उघडा |
| `qrReader.infoNote` | Scans QR codes locally using your browser’s built-in BarcodeDetector. Camera frames and uploaded images never leave your device. Need to make one? Open | आपके ब्राउज़र में बने BarcodeDetector से लोकल तरीके से QR कोड स्कैन होता है। कैमरा फ़्रेम और फ़ोटो कभी डिवाइस से बाहर नहीं जाते। नया कोड बनाना है? खोलें | तुमच्या ब्राउझरमधील BarcodeDetector वापरून लोकली QR कोड स्कॅन होतो. कॅमेरा फ्रेम्स आणि फोटो कधीही डिवाइसबाहेर जात नाहीत. नवीन कोड बनवायचा आहे? उघडा |
| `qrReader.generatorLink` | QR Code Generator | QR कोड बनाएँ | QR कोड तयार करा |
| `qrReader.dropzone.choose` | Upload an image with a QR code | QR कोड वाली फ़ोटो चुनें | QR कोड असलेला फोटो निवडा |
| `qrReader.dropzone.replace` | Scan another image | दूसरी फ़ोटो स्कैन करें | दुसरा फोटो स्कॅन करा |
| `qrReader.dropzone.hint` | Tap to browse or drop a JPG, PNG, or WebP screenshot | JPG, PNG या WebP स्क्रीनशॉट चुनें या यहाँ खींचकर छोड़ें | JPG, PNG किंवा WebP स्क्रीनशॉट निवडा किंवा ड्रॅग करून सोडा |
| `qrReader.camera.scan` | Scan with camera | कैमरे से स्कैन करें | कॅमेऱ्याने स्कॅन करा |
| `qrReader.camera.stop` | Stop camera | कैमरा बंद करें | कॅमेरा बंद करा |
| `qrReader.camera.starting` | Starting camera… | कैमरा शुरू हो रहा है… | कॅमेरा सुरू होत आहे… |
| `qrReader.camera.point` | Point your camera at a QR code… | कैमरे को QR कोड के सामने रखें… | कॅमेरा QR कोडसमोर धरा… |
| `qrReader.camera.detected` | QR code detected. | QR कोड पढ़ लिया गया। | QR कोड ओळखला. |
| `qrReader.image.scanning` | Scanning image… | फ़ोटो स्कैन हो रही है… | फोटो स्कॅन होत आहे… |
| `qrReader.error.unsupported` | Your browser does not support built-in QR code detection (BarcodeDetector). | आपका ब्राउज़र बिल्ट-इन QR कोड स्कैनिंग (BarcodeDetector) को सपोर्ट नहीं करता। | तुमचा ब्राउझर बिल्ट-इन QR कोड ओळखणे (BarcodeDetector) सपोर्ट करत नाही. |
| `qrReader.error.noQrFound` | No QR code was found in this image. Try a clearer, well-lit image. | इस फ़ोटो में कोई QR कोड नहीं मिला। ज़्यादा साफ़ और अच्छी रोशनी वाली फ़ोटो आज़माएँ। | या फोटोमध्ये कोणताही QR कोड सापडला नाही. अधिक स्पष्ट आणि चांगल्या प्रकाशातील फोटो वापरून पहा. |
| `qrReader.error.imageScanFailed` | Could not scan this image. Please try a JPG, PNG, or WebP photo. | यह फ़ोटो स्कैन नहीं हो सकी। कृपया JPG, PNG या WebP फ़ोटो आज़माएँ। | हा फोटो स्कॅन करता आला नाही. कृपया JPG, PNG किंवा WebP फोटो वापरून पहा. |
| `qrReader.error.cameraUnavailable` | Camera access is not available in this browser or context. | इस ब्राउज़र या स्थिति में कैमरा उपलब्ध नहीं है। | या ब्राउझरमध्ये किंवा परिस्थितीत कॅमेरा वापरता येत नाही. |
| `qrReader.error.cameraDenied` | Could not access the camera. Allow camera permission or upload an image instead. | कैमरा चालू नहीं हो सका। कैमरा अनुमति दें या फ़ोटो अपलोड करके स्कैन करें। | कॅमेरा सुरू करता आला नाही. कॅमेरा परवानगी द्या किंवा त्याऐवजी फोटो अपलोड करा. |
| `qrReader.resultsHeading` | Decoded QR content | QR कोड में मिला डेटा | QR कोडमधील माहिती |
| `qrReader.copy` | Copy | कॉपी करें | कॉपी करा |
| `qrReader.copied` | Copied | कॉपी हो गया | कॉपी झाले |
| `qrReader.openLink` | Open link | लिंक खोलें | लिंक उघडा |
| `wifiQr.title` | Wi-Fi QR Code Generator | Wi-Fi QR कोड बनाएँ | Wi-Fi QR कोड तयार करा |
| `wifiQr.description` | Create a scannable Wi-Fi QR code so guests can join your network without typing the password. Generated locally in your browser. | स्कैन करने लायक Wi-Fi QR कोड बनाएँ ताकि मेहमान पासवर्ड टाइप किए बिना आपके नेटवर्क से जुड़ सकें। पूरा काम आपके ब्राउज़र में होता है। | स्कॅन करता येणारा Wi-Fi QR कोड बनवा जेणेकरून पाहुणे पासवर्ड टाइप न करता तुमच्या नेटवर्कशी जोडू शकतील. सर्व काम तुमच्या ब्राउझरमध्ये होते. |
| `wifiQr.emptyMessage` | Enter your Wi-Fi network name and password to preview the QR code. | QR कोड देखने के लिए अपने Wi-Fi नेटवर्क का नाम और पासवर्ड लिखें। | QR कोड पाहण्यासाठी तुमच्या Wi-Fi नेटवर्कचे नाव आणि पासवर्ड टाका. |
| `wifiQr.previewNote` | Anyone who scans this QR code can read the Wi-Fi password. Share it only with trusted guests. | जो भी इस QR कोड को स्कैन करेगा वह Wi-Fi पासवर्ड देख सकता है। इसे केवल भरोसेमंद लोगों के साथ शेयर करें। | हा QR कोड स्कॅन करणारा कोणीही Wi-Fi पासवर्ड वाचू शकतो. फक्त विश्वासू पाहुण्यांनाच शेअर करा. |
| `wifiQr.ssidLabel` | Network name (SSID) | नेटवर्क का नाम (SSID) | नेटवर्कचे नाव (SSID) |
| `wifiQr.ssidPlaceholder` | Home-WiFi | Home-WiFi | Home-WiFi |
| `wifiQr.securityLabel` | Security type | सिक्योरिटी प्रकार | सिक्योरिटी प्रकार |
| `wifiQr.securityAriaLabel` | Wi-Fi security type | Wi-Fi सिक्योरिटी प्रकार | Wi-Fi सिक्योरिटी प्रकार |
| `wifiQr.security.wpa` | WPA/WPA2/WPA3 | WPA/WPA2/WPA3 | WPA/WPA2/WPA3 |
| `wifiQr.security.wep` | WEP | WEP | WEP |
| `wifiQr.security.none` | None | कोई पासवर्ड नहीं (None) | पासवर्ड नाही (None) |
| `wifiQr.passwordLabel` | Password | पासवर्ड | पासवर्ड |
| `wifiQr.passwordPlaceholder` | Enter Wi-Fi password | Wi-Fi पासवर्ड लिखें | Wi-Fi पासवर्ड टाका |
| `wifiQr.showPassword` | Show password | पासवर्ड दिखाएँ | पासवर्ड दाखवा |
| `wifiQr.hidePassword` | Hide password | पासवर्ड छिपाएँ | पासवर्ड लपवा |
| `wifiQr.hiddenNetwork` | Hidden network (SSID not broadcast) | छिपा नेटवर्क (SSID प्रसारित नहीं होता) | लपवलेले नेटवर्क (SSID दिसत नाही) |
| `wifiQr.privacyNote` | Your Wi-Fi password stays in browser memory and is never uploaded to any server. | आपका Wi-Fi पासवर्ड केवल ब्राउज़र की मेमोरी में रहता है और किसी सर्वर पर अपलोड नहीं होता। | तुमचा Wi-Fi पासवर्ड ब्राउझरच्या मेमरीमध्येच राहतो आणि कोणत्याही सर्व्हरवर अपलोड होत नाही. |
| `wifiQr.error.missingPassword` | Enter the Wi-Fi password, or choose None for an open network. | Wi-Fi पासवर्ड लिखें, या बिना पासवर्ड वाले नेटवर्क के लिए None चुनें। | Wi-Fi पासवर्ड टाका किंवा ओपन नेटवर्कसाठी None निवडा. |
| `contactQr.title` | Contact QR Code Generator (vCard) | कॉन्टैक्ट QR कोड बनाएँ (vCard) | कॉन्टॅक्ट QR कोड तयार करा (vCard) |
| `contactQr.description` | Create a scannable vCard contact QR code with name, phone, email, and address—generated locally in your browser with no uploads. | नाम, फ़ोन, ईमेल और पते के साथ स्कैन करने लायक vCard कॉन्टैक्ट QR कोड सीधे अपने ब्राउज़र में बनाएँ — बिना अपलोड के। | नाव, फोन, ईमेल आणि पत्त्यासह स्कॅन करता येणारा vCard कॉन्टॅक्ट QR कोड थेट तुमच्या ब्राउझरमध्ये बनवा — अपलोडशिवाय. |
| `contactQr.emptyMessage` | Enter a full name and contact details to preview your vCard QR code. | vCard QR कोड देखने के लिए पूरा नाम और संपर्क जानकारी भरें। | vCard QR कोड पाहण्यासाठी पूर्ण नाव आणि संपर्क तपशील टाका. |
| `contactQr.previewNote` | Uses standard vCard 3.0 format supported by Android and iPhone camera apps. | यह मानक vCard 3.0 फ़ॉर्मेट उपयोग करता है जिसे Android और iPhone कैमरा ऐप सीधे पढ़ते हैं। | Android आणि iPhone कॅमेरा अॅप्स सपोर्ट करत असलेला प्रमाणित vCard 3.0 फॉरमॅट वापरतो. |
| `contactQr.nameLabel` | Full name | पूरा नाम | पूर्ण नाव |
| `contactQr.namePlaceholder` | Aarav Sharma | आरव शर्मा | आरव शर्मा |
| `contactQr.phoneLabel` | Phone (optional) | फ़ोन नंबर (ज़रूरी नहीं) | फोन (हवे असल्यास) |
| `contactQr.phonePlaceholder` | +91 98765 43210 | +91 98765 43210 | +91 98765 43210 |
| `contactQr.emailLabel` | Email (optional) | ईमेल (ज़रूरी नहीं) | ईमेल (हवे असल्यास) |
| `contactQr.emailPlaceholder` | name@example.com | name@example.com | name@example.com |
| `contactQr.addressLabel` | Address (optional) | पता (ज़रूरी नहीं) | पत्ता (हवे असल्यास) |
| `contactQr.addressPlaceholder` | Street, city, state, PIN code | गली, शहर, राज्य, पिन कोड | रस्ता, शहर, राज्य, पिन कोड |
| `contactQr.privacyNote` | Your contact details are encoded only in your browser and never sent anywhere. | आपकी संपर्क जानकारी केवल आपके ब्राउज़र में कोड होती है और कहीं भेजी नहीं जाती। | तुमचा संपर्क तपशील फक्त तुमच्या ब्राउझरमध्ये एन्कोड होतो आणि कुठेही पाठवला जात नाही. |
| `contactQr.error.missingName` | Enter a full name for the contact card. | कृपया कॉन्टैक्ट कार्ड के लिए पूरा नाम लिखें। | कृपया कॉन्टॅक्ट कार्डसाठी पूर्ण नाव टाका. |
| `barcode.title` | Barcode Generator | बारकोड बनाएँ | बारकोड तयार करा |
| `barcode.description` | Create Code 128 and EAN-13 barcodes locally in your browser with EAN-13 check-digit validation, and download as PNG or SVG. | EAN-13 चेक-डिजिट जाँच के साथ सीधे अपने ब्राउज़र में Code 128 और EAN-13 बारकोड बनाएँ और PNG या SVG में डाउनलोड करें। | EAN-13 चेक-अंक तपासणीसह थेट तुमच्या ब्राउझरमध्ये Code 128 आणि EAN-13 बारकोड बनवा आणि PNG किंवा SVG मध्ये डाउनलोड करा. |
| `barcode.gs1Note` | A barcode printed here does not give you a registered retail product number (GS1), and scanning depends on print quality. | यहाँ प्रिंट किया गया बारकोड आपको रजिस्टर्ड रिटेल प्रोडक्ट नंबर (GS1) नहीं देता, और स्कैनिंग प्रिंट की सफ़ाई पर निर्भर करती है। | इथे प्रिंट केलेला बारकोड तुम्हाला नोंदणीकृत रिटेल प्रॉडक्ट नंबर (GS1) देत नाही, आणि स्कॅनिंग प्रिंटच्या स्पष्टतेवर अवलंबून असते. |
| `barcode.formatAriaLabel` | Barcode format | बारकोड फ़ॉर्मेट | बारकोड फॉरमॅट |
| `barcode.format.code128` | Code 128 | Code 128 | Code 128 |
| `barcode.format.ean13` | EAN-13 | EAN-13 | EAN-13 |
| `barcode.label.code128` | Text or code (ASCII) | टेक्स्ट या कोड (ASCII) | मजकूर किंवा कोड (ASCII) |
| `barcode.label.ean13` | EAN-13 number (13 digits) | EAN-13 नंबर (13 अंक) | EAN-13 नंबर (13 अंक) |
| `barcode.placeholder.code128` | e.g. ITEM-12345 | जैसे ITEM-12345 | उदा. ITEM-12345 |
| `barcode.placeholder.ean13` | e.g. 8901234567890 | जैसे 8901234567890 | उदा. 8901234567890 |
| `barcode.error.asciiOnly` | Code 128 supports standard ASCII characters (letters, numbers, and basic symbols) only. | Code 128 केवल मानक ASCII अक्षर (अंग्रेज़ी अक्षर, अंक और सामान्य चिह्न) स्वीकार करता है। | Code 128 फक्त प्रमाणित ASCII अक्षरे (अक्षरे, अंक आणि मूलभूत चिन्हे) स्वीकारतो. |
| `barcode.error.digitsOnly` | EAN-13 accepts digits (0–9) only. | EAN-13 में केवल अंक (0–9) लिखें। | EAN-13 मध्ये फक्त अंक (0–9) टाका. |
| `barcode.error.ean12Digits` | Enter all 13 digits (check digit for these 12 digits is {expected}). | पूरे 13 अंक लिखें (इन 12 अंकों का चेक अंक {expected} है)। | सर्व 13 अंक टाका (या 12 अंकांचा चेक अंक {expected} आहे). |
| `barcode.error.eanWrongLength` | EAN-13 requires exactly 13 digits (currently {count}). | EAN-13 के लिए ठीक 13 अंक चाहिए (अभी {count} हैं)। | EAN-13 साठी अचूक 13 अंक आवश्यक आहेत (सध्या {count} आहेत). |
| `barcode.error.eanInvalidCheck` | Invalid EAN-13 check digit. Expected {expected}, got {actual}. | गलत EAN-13 चेक अंक। सही अंक {expected} होना चाहिए, अभी {actual} है। | चुकीचा EAN-13 चेक अंक. अपेक्षित {expected}, मिळाला {actual}. |
| `barcode.status.validCheckDigit` | Valid EAN-13 check digit ({expected}). | सही EAN-13 चेक अंक ({expected})। | योग्य EAN-13 चेक अंक ({expected}). |
| `barcode.useSuggested` | Use {value} | {value} इस्तेमाल करें | {value} वापरा |
| `barcode.renderError` | Could not render barcode for this value. Check the format and characters. | इस कोड के लिए बारकोड नहीं बन सका। फ़ॉर्मेट और अक्षर जाँचें। | या किमतीसाठी बारकोड तयार करता आला नाही. फॉरमॅट आणि अक्षरे तपासा. |
| `barcode.previewAria` | {format} barcode for {value} | {value} के लिए {format} बारकोड | {value} साठी {format} बारकोड |
| `barcode.previewFallbackAria` | Barcode preview | बारकोड प्रीव्यू | बारकोड प्रिव्ह्यू |
| `barcode.loading` | Loading barcode renderer… | बारकोड रेंडरर लोड हो रहा है… | बारकोड रेंडरर लोड होत आहे… |
| `barcode.emptyEan13` | Enter a valid 13-digit EAN-13 number to preview. | प्रीव्यू देखने के लिए सही 13-अंकी EAN-13 नंबर लिखें। | प्रिव्ह्यू पाहण्यासाठी योग्य 13-अंकी EAN-13 नंबर टाका. |
| `barcode.emptyCode128` | Enter text or numbers above to preview. | प्रीव्यू देखने के लिए ऊपर टेक्स्ट या नंबर लिखें। | प्रिव्ह्यू पाहण्यासाठी वर मजकूर किंवा अंक टाका. |
| `barcode.downloadPng` | Download PNG | PNG डाउनलोड करें | PNG डाउनलोड करा |
| `barcode.downloadSvg` | Download SVG | SVG डाउनलोड करें | SVG डाउनलोड करा |
| `barcode.barWidth` | Bar width | बार की चौड़ाई | बारची रुंदी |
| `barcode.barHeight` | Bar height | बार की ऊँचाई | बारची उंची |
| `barcode.quietMargin` | Quiet margin | खाली किनारा (Margin) | मोकळी कडा (Margin) |
| `barcode.showValue` | Show number below bars | बार के नीचे नंबर दिखाएँ | बारखाली नंबर दाखवा |
| `barcode.barsColor` | Bars | बार का रंग | बारचा रंग |
| `barcode.backgroundColor` | Background | बैकग्राउंड | बॅकग्राउंड |
