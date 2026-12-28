# Smart Drop, Tool Picker & Quick Actions — Hindi & Marathi Draft Tables

Draft reference per `TR-2`, `TR-3`, `TR-4`, and `TR-5` before loading reviewed translations into `src/i18n/dicts/{hi,mr}/`.
Until review completes, `src/i18n/dicts/{hi,mr}/smartDrop.ts` and `src/i18n/dicts/{hi,mr}/quickActions.ts` fall back to English (`TR-9`).

Consistent terminology (`TR-4`, `TR-5`):
- `Device` = `डिवाइस` (`hi` & `mr`)
- `Tool` = `टूल` (`hi` & `mr`)
- `Drag and drop` = `खींचकर छोड़ें` (`hi`), `ड्रॅग करून सोडा` (`mr`)
- Unchanged terms: `PDF`, `JPG`, `PNG`, `WebP`, `HEIC`, `Word`, `Excel`, `PowerPoint`, `ZIP`, `OCR`, `EXIF`, `GPS`, `Base64`, `SHA-256`, `KB`, `MB`, `Ctrl+V`, `A4`, `Letter`, `px`, numbers, and placeholders (`{count}`, `{name}`, `{size}`, `{total}`, `{query}`, `{tool}`, `{current}`, `{before}`, `{after}`, `{percent}`).

---

## 1. Smart Drop Zone (`src/i18n/dicts/en/smartDrop.ts`)

| Key | English | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `smartDrop.ariaLabel` | Drop files or folders to inspect them in your browser | अपने ब्राउज़र में जाँचने के लिए फ़ाइलें या फ़ोल्डर यहाँ छोड़ें | तुमच्या ब्राउझरमध्ये तपासण्यासाठी फाइल्स किंवा फोल्डर येथे सोडा |
| `smartDrop.title` | Drop files or folders here | फ़ाइलें या फ़ोल्डर यहाँ छोड़ें | फाइल्स किंवा फोल्डर येथे सोडा |
| `smartDrop.subtitle` | Drag files or a folder, paste with Ctrl+V, or choose from your device. | फ़ाइलें या फ़ोल्डर खींचकर छोड़ें, Ctrl+V से पेस्ट करें, या डिवाइस से चुनें। | फाइल्स किंवा फोल्डर ड्रॅग करून सोडा, Ctrl+V ने पेस्ट करा किंवा डिवाइसवरून निवडा. |
| `smartDrop.chooseFiles` | Choose files | फ़ाइलें चुनें | फाइल्स निवडा |
| `smartDrop.pasteHint` | Supports folder drop and Ctrl+V paste | फ़ोल्डर ड्रॉप और Ctrl+V पेस्ट दोनों चलते हैं | फोल्डर ड्रॉप आणि Ctrl+V पेस्ट दोन्ही चालतात |
| `smartDrop.stayInTab` | Your files stay in this tab | आपकी फ़ाइलें इसी टैब में रहती हैं | तुमच्या फाइल्स याच टॅबमध्ये राहतात |
| `smartDrop.clear` | Clear | साफ़ करें | साफ करा |
| `smartDrop.detecting` | Checking file types… | फ़ाइलों के प्रकार देखे जा रहे हैं… | फाइल्सचे प्रकार तपासत आहे… |
| `smartDrop.overlay.title` | Drop files anywhere to add them | जोड़ने के लिए फ़ाइलें कहीं भी छोड़ें | जोडण्यासाठी फाइल्स कुठेही सोडा |
| `smartDrop.overlay.hint` | Files stay in browser memory on your device. | फ़ाइलें आपके डिवाइस की ब्राउज़र मेमोरी में ही रहती हैं। | फाइल्स तुमच्या डिवाइसच्या ब्राउझर मेमरीमध्येच राहतात. |
| `smartDrop.removeFilePrefix` | `Remove ` | `हटाएँ ` | `काढा ` |
| `smartDrop.warning.maxFilesOne` | You can add up to 100 files at a time. 1 extra file was skipped. | एक बार में अधिकतम 100 फ़ाइलें ही जुड़ सकती हैं। 1 अतिरिक्त फ़ाइल छोड़ दी गई। | एका वेळी कमाल 100 फाइल्सच जोडता येतात. 1 अतिरिक्त फाइल वगळली. |
| `smartDrop.warning.maxFilesMany` | You can add up to 100 files at a time. {count} extra files were skipped. | एक बार में अधिकतम 100 फ़ाइलें ही जुड़ सकती हैं। {count} अतिरिक्त फ़ाइलें छोड़ दी गईं। | एका वेळी कमाल 100 फाइल्सच जोडता येतात. {count} अतिरिक्त फाइल्स वगळल्या. |
| `smartDrop.warning.largeSingleFile` | "{name}" is {size} (over 50 MB). | "{name}" का साइज़ {size} है (50 MB से ज़्यादा)। | "{name}" चा साइज {size} आहे (50 MB पेक्षा जास्त). |
| `smartDrop.warning.largeMultipleFiles` | {count} files are over 50 MB each. | {count} फ़ाइलों का साइज़ 50 MB से ज़्यादा है। | {count} फाइल्सचा साइज 50 MB पेक्षा जास्त आहे. |
| `smartDrop.warning.largeTotal` | Total size is {size} (over 200 MB). | कुल साइज़ {size} है (200 MB से ज़्यादा)। | एकूण साइज {size} आहे (200 MB पेक्षा जास्त). |
| `smartDrop.warning.largeMemoryNote` | Large files may be slow or run out of browser memory. | बहुत बड़ी फ़ाइलें धीमी चल सकती हैं या ब्राउज़र मेमोरी कम पड़ सकती है। | खूप मोठ्या फाइल्स हळू चालू शकतात किंवा ब्राउझर मेमरी कमी पडू शकते. |
| `smartDrop.error.readFailed` | Could not read some dropped items. Try choosing the files directly. | कुछ छोड़ी गई फ़ाइलें पढ़ी नहीं जा सकीं। सीधे फ़ाइलें चुनकर देखें। | सोडलेल्या काही फाइल्स वाचता आल्या नाहीत. थेट फाइल्स निवडून पहा. |
| `smartDrop.error.emptyDrop` | No readable files were found in that folder or selection. | उस फ़ोल्डर या चुनाव में कोई पढ़ने योग्य फ़ाइल नहीं मिली। | त्या फोल्डर किंवा निवडीमध्ये वाचण्यायोग्य फाइल सापडली नाही. |
| `smartDrop.chooseTool` | Choose a tool | टूल चुनें | टूल निवडा |

---

## 2. File Kinds & Batch Summaries (`src/i18n/dicts/en/smartDrop.ts`)

| Key | English | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `smartDrop.kind.pdf` | PDF | PDF | PDF |
| `smartDrop.kind.image` | Image | फ़ोटो | फोटो |
| `smartDrop.kind.zip` | ZIP | ZIP | ZIP |
| `smartDrop.kind.docx` | Word | Word | Word |
| `smartDrop.kind.xlsx` | Excel | Excel | Excel |
| `smartDrop.kind.pptx` | PowerPoint | PowerPoint | PowerPoint |
| `smartDrop.kind.text` | Text | टेक्स्ट | टेक्स्ट |
| `smartDrop.kind.audio` | Audio | ऑडियो | ऑडिओ |
| `smartDrop.kind.video` | Video | वीडियो | व्हिडिओ |
| `smartDrop.kind.unknown` | Other | अन्य | इतर |
| `smartDrop.summary.pdf.one` | PDF | PDF | PDF |
| `smartDrop.summary.pdf.many` | PDFs | PDF | PDF |
| `smartDrop.summary.image.one` | image | फ़ोटो | फोटो |
| `smartDrop.summary.image.many` | images | फ़ोटो | फोटो |
| `smartDrop.summary.zip.one` | ZIP file | ZIP फ़ाइल | ZIP फाइल |
| `smartDrop.summary.zip.many` | ZIP files | ZIP फ़ाइलें | ZIP फाइल्स |
| `smartDrop.summary.docx.one` | Word doc | Word फ़ाइल | Word फाइल |
| `smartDrop.summary.docx.many` | Word docs | Word फ़ाइलें | Word फाइल्स |
| `smartDrop.summary.xlsx.one` | Excel sheet | Excel शीट | Excel शीट |
| `smartDrop.summary.xlsx.many` | Excel sheets | Excel शीट | Excel शीट्स |
| `smartDrop.summary.pptx.one` | PowerPoint deck | PowerPoint फ़ाइल | PowerPoint फाइल |
| `smartDrop.summary.pptx.many` | PowerPoint decks | PowerPoint फ़ाइलें | PowerPoint फाइल्स |
| `smartDrop.summary.text.one` | text file | टेक्स्ट फ़ाइल | टेक्स्ट फाइल |
| `smartDrop.summary.text.many` | text files | टेक्स्ट फ़ाइलें | टेक्स्ट फाइल्स |
| `smartDrop.summary.audio.one` | audio file | ऑडियो फ़ाइल | ऑडिओ फाइल |
| `smartDrop.summary.audio.many` | audio files | ऑडियो फ़ाइलें | ऑडिओ फाइल्स |
| `smartDrop.summary.video.one` | video file | वीडियो फ़ाइल | व्हिडिओ फाइल |
| `smartDrop.summary.video.many` | video files | वीडियो फ़ाइलें | व्हिडिओ फाइल्स |
| `smartDrop.summary.unknown.one` | other file | अन्य फ़ाइल | इतर फाइल |
| `smartDrop.summary.unknown.many` | other files | अन्य फ़ाइलें | इतर फाइल्स |

---

## 3. Local Hint Chips (`src/i18n/dicts/en/smartDrop.ts`)

| Key | English | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `smartDrop.hints.ariaLabel` | Local suggestions for your files | आपकी फ़ाइलों के लिए स्थानीय सुझाव | तुमच्या फाइल्ससाठी स्थानिक सूचना |
| `smartDrop.hints.checking` | Scanning files locally for suggestions… | सुझावों के लिए फ़ाइलें यहीं जाँची जा रही हैं… | सूचनांसाठी फाइल्स येथेच तपासल्या जात आहेत… |
| `smartDrop.hints.lockedPdf` | Locked PDF ({count}) · Unlock | लॉक की हुई PDF ({count}) · अनलॉक करें | लॉक असलेली PDF ({count}) · अनलॉक करा |
| `smartDrop.hints.scannedPdf` | Scanned PDF with no text ({count}) · OCR | बिना टेक्स्ट वाला स्कैन PDF ({count}) · OCR | मजकूर नसलेला स्कॅन PDF ({count}) · OCR |
| `smartDrop.hints.gpsPhoto` | Photo with location data ({count}) · Remove location | लोकेशन डेटा वाली फ़ोटो ({count}) · लोकेशन हटाएँ | लोकेशन डेटा असलेला फोटो ({count}) · लोकेशन काढा |
| `smartDrop.hints.heicImage` | HEIC image ({count}) · Convert | HEIC फ़ोटो ({count}) · कन्वर्ट करें | HEIC फोटो ({count}) · कन्व्हर्ट करा |
| `smartDrop.hints.largeFile` | Very large file ({count}) · Compress | बहुत बड़ी फ़ाइल ({count}) · साइज़ कम करें | खूप मोठी फाइल ({count}) · साइज कमी करा |
| `smartDrop.hints.largeOther` | Very large file ({count}) · Over 50 MB | बहुत बड़ी फ़ाइल ({count}) · 50 MB से ज़्यादा | खूप मोठी फाइल ({count}) · 50 MB पेक्षा जास्त |
| `smartDrop.hints.duplicateFiles` | Duplicate files ({count}) · Remove extras | एक जैसी फ़ाइलें ({count}) · अतिरिक्त हटाएँ | सारख्याच फाइल्स ({count}) · जादा काढा |

---

## 4. Tool Picker Dialog (`src/i18n/dicts/en/smartDrop.ts`)

| Key | English | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `toolPicker.dialogAriaLabel` | Choose a tool for your files | अपनी फ़ाइलों के लिए टूल चुनें | तुमच्या फाइल्ससाठी टूल निवडा |
| `toolPicker.title` | Choose a tool | टूल चुनें | टूल निवडा |
| `toolPicker.close` | Close tool picker | टूल चुनने वाला बॉक्स बंद करें | टूल निवडण्याचा संवाद बंद करा |
| `toolPicker.backToTools` | Back to tools | टूल्स पर वापस जाएँ | टूल्सकडे परत जा |
| `toolPicker.searchLabel` | Search matching tools | मिलते-जुलते टूल्स खोजें | जुळणारी टूल्स शोधा |
| `toolPicker.searchPlaceholder` | Search tools (e.g. merge, compress, OCR)… | टूल खोजें (जैसे merge, compress, OCR)… | टूल शोधा (उदा. merge, compress, OCR)… |
| `toolPicker.clearSearch` | Clear search | खोज साफ़ करें | शोध साफ करा |
| `toolPicker.noSearchResults` | No matching tools found for "{query}". | "{query}" से मिलता कोई टूल नहीं मिला। | "{query}" साठी जुळणारे टूल सापडले नाही. |
| `toolPicker.usesOneOf` | Uses 1 of {total} files | {total} में से 1 फ़ाइल लेता है | {total} पैकी 1 फाइल वापरते |
| `toolPicker.pickFileTitle` | Pick 1 file for {tool} | {tool} के लिए 1 फ़ाइल चुनें | {tool} साठी 1 फाइल निवडा |
| `toolPicker.pickFileHint` | This tool opens one file at a time. Choose which file to load: | यह टूल एक बार में सिर्फ़ एक फ़ाइल खोलता है। नीचे से फ़ाइल चुनें: | हे टूल एका वेळी फक्त एकच फाइल उघडते. कोणती फाइल उघडायची ते निवडा: |
| `toolPicker.tabsAriaLabel` | Filter tools by detected file kind | फ़ाइल प्रकार के अनुसार टूल्स बदलें | फाइल प्रकारानुसार टूल्स पहा |
| `toolPicker.group.Popular` | Popular | लोकप्रिय | लोकप्रिय |
| `toolPicker.group.Edit` | Edit | एडिट | एडिट |
| `toolPicker.group.Convert` | Convert | कन्वर्ट | कन्व्हर्ट |
| `toolPicker.group.Secure` | Secure | सुरक्षा | सुरक्षा |
| `toolPicker.group.Other` | Other | अन्य | इतर |
| `toolPicker.tab.pdf` | PDF | PDF | PDF |
| `toolPicker.tab.image.one` | Image | फ़ोटो | फोटो |
| `toolPicker.tab.image.many` | Images | फ़ोटो | फोटो |
| `toolPicker.tab.zip` | ZIP | ZIP | ZIP |
| `toolPicker.tab.docx` | Word | Word | Word |
| `toolPicker.tab.xlsx` | Excel | Excel | Excel |
| `toolPicker.tab.pptx` | PowerPoint | PowerPoint | PowerPoint |
| `toolPicker.tab.text` | Text | टेक्स्ट | टेक्स्ट |
| `toolPicker.tab.audio` | Audio | ऑडियो | ऑडिओ |
| `toolPicker.tab.video` | Video | वीडियो | व्हिडिओ |
| `toolPicker.tab.unknown` | Other | अन्य | इतर |
| `toolPicker.unsupported.pptx` | PowerPoint (.pptx) editing and PDF conversion are not available here, because keeping your files in browser memory avoids uploading them to a server. Universal file tools below (lock, ZIP, SHA-256, Base64) still work. | PowerPoint (.pptx) एडिट करना या PDF में बदलना यहाँ उपलब्ध नहीं है, क्योंकि फ़ाइलें सर्वर पर अपलोड नहीं की जातीं। नीचे दिए गए लॉक, ZIP, SHA-256 और Base64 टूल्स फिर भी काम करते हैं। | PowerPoint (.pptx) एडिट करणे किंवा PDF मध्ये बदलणे येथे उपलब्ध नाही, कारण फाइल्स सर्व्हरवर अपलोड केल्या जात नाहीत. खाली दिलेली लॉक, ZIP, SHA-256 आणि Base64 टूल्स वापरता येतात. |
| `toolPicker.unsupported.video` | Video editing and format conversion are not supported here. You can still use the universal file tools below (lock, ZIP, SHA-256, Base64) locally in your browser. | वीडियो एडिट करना या फ़ॉर्मेट बदलना यहाँ सपोर्ट नहीं है। आप नीचे दिए गए लॉक, ZIP, SHA-256 और Base64 टूल्स अपने ब्राउज़र में चला सकते हैं। | व्हिडिओ एडिट करणे किंवा फॉरमॅट बदलणे येथे सपोर्ट नाही. तुम्ही खाली दिलेली लॉक, ZIP, SHA-256 आणि Base64 टूल्स ब्राउझरमध्येच वापरू शकता. |
| `toolPicker.unsupported.audio` | Audio editing and format conversion are not supported here. You can still use the universal file tools below (lock, ZIP, SHA-256, Base64) locally in your browser. | ऑडियो एडिट करना या फ़ॉर्मेट बदलना यहाँ सपोर्ट नहीं है। आप नीचे दिए गए लॉक, ZIP, SHA-256 और Base64 टूल्स अपने ब्राउज़र में चला सकते हैं। | ऑडिओ एडिट करणे किंवा फॉरमॅट बदलणे येथे सपोर्ट नाही. तुम्ही खाली दिलेली लॉक, ZIP, SHA-256 आणि Base64 टूल्स ब्राउझरमध्येच वापरू शकता. |
| `toolPicker.unsupported.xlsx` | Excel (.xlsx) editing and conversion are not available locally in the browser. You can still use the universal file tools below (lock, ZIP, SHA-256, Base64). | Excel (.xlsx) एडिट करना या बदलना यहाँ ब्राउज़र में उपलब्ध नहीं है। आप नीचे दिए गए लॉक, ZIP, SHA-256 और Base64 टूल्स इस्तेमाल कर सकते हैं। | Excel (.xlsx) एडिट करणे किंवा बदलणे येथे ब्राउझरमध्ये उपलब्ध नाही. खाली दिलेली लॉक, ZIP, SHA-256 आणि Base64 टूल्स तुम्ही वापरू शकता. |
| `toolPicker.unsupported.unknown` | No dedicated editor or converter is available for this file type. You can still use the universal file tools below (lock, ZIP, SHA-256, Base64). | इस फ़ाइल फ़ॉर्मेट के लिए कोई अलग एडिटर या कन्वर्टर उपलब्ध नहीं है। आप नीचे दिए गए लॉक, ZIP, SHA-256 और Base64 टूल्स इस्तेमाल कर सकते हैं। | या फाइल फॉरमॅटसाठी वेगळे एडिटर किंवा कन्व्हर्टर उपलब्ध नाही. खाली दिलेली लॉक, ZIP, SHA-256 आणि Base64 टूल्स तुम्ही वापरू शकता. |

---

## 5. Quick Actions & Result Chaining (`src/i18n/dicts/en/quickActions.ts`)

| Key | English | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `quickActions.sectionTitle` | Quick actions — run right here | झटपट काम — यहीं चलाएँ | झटपट कामे — इथेच चालवा |
| `quickActions.sectionHint` | Runs one file at a time in your browser without leaving this page. | इस पेज को छोड़े बिना आपके ब्राउज़र में एक-एक फ़ाइल चलती है। | हे पान न सोडता तुमच्या ब्राउझरमध्ये एकामागून एक फाइल चालते. |
| `quickActions.needsTwoPdfs` | Add at least 2 PDFs | कम से कम 2 PDF जोड़ें | किमान 2 PDF जोडा |
| `quickActions.action.compressTarget.title` | Compress to target size | तय साइज़ तक कंप्रेस करें | ठरलेल्या साइजपर्यंत कॉम्प्रेस करा |
| `quickActions.action.compressTarget.desc` | Aim for 50, 100, 200 KB, or a custom KB size. | 50, 100, 200 KB या कस्टम KB साइज़ चुनें। | 50, 100, 200 KB किंवा कस्टम KB साइज निवडा. |
| `quickActions.action.convert.title` | Convert image format | फ़ोटो फ़ॉर्मेट बदलें | फोटो फॉरमॅट बदला |
| `quickActions.action.convert.desc` | Convert files to JPG, PNG, or WebP. | फ़ाइलों को JPG, PNG या WebP में बदलें। | फाइल्स JPG, PNG किंवा WebP मध्ये बदला. |
| `quickActions.action.resize.title` | Resize images | फ़ोटो रिसाइज़ करें | फोटो रिसाइझ करा |
| `quickActions.action.resize.desc` | Set a width or custom pixels for all images. | सभी फ़ोटो के लिए चौड़ाई या कस्टम पिक्सल सेट करें। | सर्व फोटोंसाठी रुंदी किंवा कस्टम पिक्सेल सेट करा. |
| `quickActions.action.stripLocation.title` | Remove location data | लोकेशन डेटा हटाएँ | लोकेशन डेटा काढा |
| `quickActions.action.stripLocation.desc` | Strip EXIF camera and GPS location details. | EXIF कैमरा और GPS लोकेशन जानकारी हटाएँ। | EXIF कॅमेरा आणि GPS लोकेशन माहिती काढा. |
| `quickActions.action.combinePdf.title` | Combine into one PDF | एक PDF में जोड़ें | एका PDF मध्ये जोडा |
| `quickActions.action.combinePdf.desc` | Turn your images into one multi-page PDF. | अपनी फ़ोटो को एक मल्टी-पेज PDF में बदलें। | तुमचे फोटो एका अनेक-पानांच्या PDF मध्ये बदला. |
| `quickActions.action.pdfMerge.title` | Merge into one PDF | एक PDF में मर्ज करें | एका PDF मध्ये मर्ज करा |
| `quickActions.action.pdfMerge.desc` | Join selected PDFs in order. | चुनी हुई PDF फ़ाइलों को क्रम से जोड़ें। | निवडलेल्या PDF फाइल्स क्रमाने जोडा. |
| `quickActions.action.pdfCompress.title` | Compress PDF | PDF कंप्रेस करें | PDF कॉम्प्रेस करा |
| `quickActions.action.pdfCompress.desc` | Reduce PDF size with presets or a target KB. | प्रीसेट या तय KB साइज़ से PDF का आकार घटाएँ। | प्रीसेट किंवा ठरलेल्या KB ने PDF चा साइज कमी करा. |
| `quickActions.action.pdfSplit.title` | Split into pages | पेजों में अलग करें | पानांमध्ये वेगळी करा |
| `quickActions.action.pdfSplit.desc` | Save each page as its own PDF file. | हर पेज को अलग PDF फ़ाइल के रूप में सेव करें। | प्रत्येक पान स्वतंत्र PDF फाइल म्हणून सेव्ह करा. |
| `quickActions.filesSelectedOne` | 1 file ready | 1 फ़ाइल तैयार | 1 फाइल तयार |
| `quickActions.filesSelectedMany` | {count} files ready | {count} फ़ाइलें तैयार | {count} फाइल्स तयार |
| `quickActions.targetSizeLabel` | Target size per image | हर फ़ोटो का तय साइज़ | प्रत्येक फोटोचा ठरलेला साइज |
| `quickActions.customKbLabel` | Custom size (KB) | कस्टम साइज़ (KB) | कस्टम साइज (KB) |
| `quickActions.outputFormatLabel` | Output format | आउटपुट फ़ॉर्मेट | आउटपुट फॉरमॅट |
| `quickActions.formatKeep` | Keep original | मूल रखें | मूळ ठेवा |
| `quickActions.resizeModeLabel` | Size preset | साइज़ प्रीसेट | साइज प्रीसेट |
| `quickActions.resizePresetCustom` | Custom | कस्टम | कस्टम |
| `quickActions.widthPx` | Width (px) | चौड़ाई (px) | रुंदी (px) |
| `quickActions.heightPx` | Height (px, optional) | ऊँचाई (px, वैकल्पिक) | उंची (px, ऐच्छिक) |
| `quickActions.keepAspectHint` | Leave height empty or 0 to keep aspect ratio. | अनुपात बनाए रखने के लिए ऊँचाई खाली या 0 छोड़ें। | प्रमाण कायम ठेवण्यासाठी उंची रिकामी किंवा 0 ठेवा. |
| `quickActions.stripNote` | Re-encodes pixels cleanly so GPS location, camera model, and hidden metadata are removed. | पिक्सल को साफ़ तरीके से फिर से सेव करता है ताकि GPS लोकेशन, कैमरा मॉडल और छिपा मेटाडेटा हट जाए। | पिक्सेल स्वच्छपणे पुन्हा सेव्ह करते ज्यामुळे GPS लोकेशन, कॅमेरा मॉडेल आणि लपलेला मेटाडेटा काढला जातो. |
| `quickActions.pageSizeLabel` | PDF page size | PDF पेज साइज़ | PDF पान साइज |
| `quickActions.pageSizeFit` | Fit image | फ़ोटो के बराबर | फोटोप्रमाणे |
| `quickActions.pageSizeA4` | A4 | A4 | A4 |
| `quickActions.pageSizeLetter` | Letter | Letter | Letter |
| `quickActions.pdfCompressLabel` | Compression strength | कम्प्रेशन स्तर | कॉम्प्रेशन पातळी |
| `quickActions.pdfCompressBalanced` | Balanced | संतुलित | संतुलित |
| `quickActions.pdfCompressCompact` | Compact | कॉम्पैक्ट | कॉम्पॅक्ट |
| `quickActions.pdfCompressTarget` | Target KB | तय KB | ठरवलेला KB |
| `quickActions.pdfMergeNote` | Merging {count} PDFs in list order into a single file. | सूची के क्रम में {count} PDF फ़ाइलों को एक फ़ाइल में जोड़ा जा रहा है। | यादीच्या क्रमाने {count} PDF फाइल्स एका फाइलमध्ये जोडल्या जात आहेत. |
| `quickActions.pdfSplitNote` | Each page from your selected PDFs will be saved as a separate file. | चुनी हुई PDF फ़ाइलों का हर पेज अलग फ़ाइल के रूप में सेव होगा। | निवडलेल्या PDF फाइल्सचे प्रत्येक पान स्वतंत्र फाइल म्हणून सेव्ह होईल. |
| `quickActions.suffixLabel` | Filename suffix | फ़ाइल नाम सफ़िक्स | फाइलनाव सफिक्स |
| `quickActions.suffixHint` | Added before the extension (leave blank for no suffix). | एक्सटेंशन से पहले जुड़ता है (बिना सफ़िक्स के लिए खाली छोड़ें)। | एक्सटेन्शनच्या आधी जोडले जाते (सफिक्स नको असल्यास रिकामे ठेवा). |
| `quickActions.runButton` | Run quick action | अभी चलाएँ | आत्ता चालवा |
| `quickActions.runningButton` | Processing… | काम चल रहा है… | प्रक्रिया सुरू आहे… |
| `quickActions.cancelButton` | Cancel | रद्द करें | रद्द करा |
| `quickActions.cancellingButton` | Stopping… | रोका जा रहा है… | थांबवत आहे… |
| `quickActions.progressFile` | Processing {current} of {total}… | {total} में से {current} चल रहा है… | {total} पैकी {current} सुरू आहे… |
| `quickActions.cancelledNotice` | Cancelled. Adjust settings or run again whenever you are ready. | रद्द किया गया। आप सेटिंग बदलकर फिर से चला सकते हैं। | रद्द केले. सेटिंग्ज बदलून पुन्हा चालवू शकता. |
| `quickActions.summaryTotal` | Total: {before} → {after} | कुल: {before} → {after} | एकूण: {before} → {after} |
| `quickActions.summarySaved` | ({percent}% smaller) | ({percent}% कम) | ({percent}% लहान) |
| `quickActions.summaryPages` | {count} output files created | {count} आउटपुट फ़ाइलें तैयार हुईं | {count} आउटपुट फाइल्स तयार झाल्या |
| `quickActions.targetNotMetNote` | Smallest possible size reached without extreme quality loss. | क्वालिटी को बहुत ज़्यादा घटाए बिना सबसे छोटा संभव साइज़ बनाया गया। | गुणवत्ता खूप कमी न करता शक्य तितका लहान साइज तयार केला. |
| `quickActions.outputChoiceLabel` | Download option | डाउनलोड विकल्प | डाउनलोड पर्याय |
| `quickActions.outputZip` | Download as ZIP | ZIP के रूप में डाउनलोड करें | ZIP म्हणून डाउनलोड करा |
| `quickActions.outputSeparate` | Separate files | अलग-अलग फ़ाइलें | स्वतंत्र फाइल्स |
| `quickActions.mobileSeparateWarning` | Phone browsers may block or ask permission for many separate downloads. "Download as ZIP" works reliably on phones. | फ़ोन ब्राउज़र कई अलग-अलग डाउनलोड रोक सकते हैं या बार-बार अनुमति माँग सकते हैं। फ़ोन पर "ZIP के रूप में डाउनलोड करें" सही चलता है। | फोन ब्राउझर अनेक स्वतंत्र डाउनलोड थांबवू शकतात किंवा वारंवार परवानगी मागू शकतात. फोनवर "ZIP म्हणून डाउनलोड करा" खात्रीशीर चालते. |
| `quickActions.downloadAll` | Download all | सभी डाउनलोड करें | सर्व डाउनलोड करा |
| `quickActions.downloadOne` | Download {name} | {name} डाउनलोड करें | {name} डाउनलोड करा |
| `quickActions.zipCreating` | Creating ZIP… | ZIP बन रही है… | ZIP तयार करत आहे… |
| `quickActions.runAgain` | Run again | फिर से चलाएँ | पुन्हा चालवा |
| `quickActions.useInAnotherTool` | Use result in another tool | नतीजे को दूसरे टूल में इस्तेमाल करें | परिणाम दुसऱ्या टूलमध्ये वापरा |
| `quickActions.chainedNoticeOne` | Showing tools for your 1 result file. | आपकी 1 तैयार फ़ाइल के लिए टूल्स दिखाए जा रहे हैं। | तुमच्या 1 तयार फाइलसाठी टूल्स दाखवली आहेत. |
| `quickActions.chainedNoticeMany` | Showing tools for your {count} result files. | आपकी {count} तैयार फ़ाइलों के लिए टूल्स दिखाए जा रहे हैं। | तुमच्या {count} तयार फाइल्ससाठी टूल्स दाखवली आहेत. |
| `quickActions.backToDropped` | Back to original files | मूल फ़ाइलों पर वापस जाएँ | मूळ फाइल्सकडे परत जा |
