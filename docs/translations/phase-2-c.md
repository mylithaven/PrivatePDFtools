# Phase 2 Batch 2C — Translation Review Table

- **Status:** Loaded and verified in `en`, `hi`, and `mr` (Marathi `mr` copy is queued for native Marathi reader review per `TR-2`).
- **Routes covered (4 tools, all 3 layers):**
  - `/convert/markdown-to-pdf`
  - `/image/hindi-ocr` *(reuses existing `imageOcr.*` keys from `ocrAndBg.ts`)*
  - `/image/marathi-ocr` *(reuses existing `imageOcr.*` keys from `ocrAndBg.ts`)*
  - `/image/favicon`
- **Keys added:** 82 new keys (**1830** total keys across `en`/`hi`/`mr`).
- **Sitemap counts after build:** `219` total (`91` en, `64` hi, `64` mr).

## 1. SEO Metadata (`hiSeo.ts` / `mrSeo.ts`)

| Route | Locale | Title | Title Len | Description | Desc Len |
| --- | --- | --- | --- | --- | --- |
| `/convert/markdown-to-pdf` | hi | Markdown से PDF (.md) – फ़्री \| Private Toolkit | 47 | Markdown पेस्ट करें या .md file चुनें, लाइव प्रीव्यू देखें और बिना upload के सीधे browser में PDF डाउनलोड करें। लिंक व कोड ब्लॉक सपोर्ट। | 136 |
| `/convert/markdown-to-pdf` | mr | Markdown मधून PDF (.md) \| Private Toolkit | 41 | Markdown पेस्ट करा किंवा .md file निवडा, लाइव्ह प्रिव्ह्यू पहा आणि अपलोडशिवाय थेट browser मध्ये PDF डाउनलोड करा. लिंक व कोड सपोर्ट. | 131 |
| `/image/hindi-ocr` | hi | हिंदी फ़ोटो से text निकालें (OCR) \| Private Toolkit | 51 | फ़ोटो, स्क्रीनशॉट या स्कैन से हिंदी (देवनागरी) text निकालें, कॉपी करें या .txt file डाउनलोड करें। बिना upload के सीधे आपके browser में। | 135 |
| `/image/hindi-ocr` | mr | हिंदी फोटो OCR – text काढा \| Private Toolkit | 44 | फोटो, स्क्रीनशॉट किंवा स्कॅनमधून हिंदी (देवनागरी) text वाचा, कॉपी करा किंवा .txt file सेव्ह करा. अपलोडशिवाय थेट browser मध्ये. | 126 |
| `/image/marathi-ocr` | hi | मराठी फ़ोटो से text निकालें (OCR) \| Private Toolkit | 51 | फ़ोटो, स्क्रीनशॉट या स्कैन से मराठी (देवनागरी) text निकालें, कॉपी करें या .txt file डाउनलोड करें। बिना upload के सीधे आपके browser में। | 135 |
| `/image/marathi-ocr` | mr | मराठी फोटो OCR – text काढा \| Private Toolkit | 44 | फोटो, स्क्रीनशॉट किंवा स्कॅनमधून मराठी (देवनागरी) text वाचा, कॉपी करा किंवा .txt file सेव्ह करा. अपलोडशिवाय थेट browser मध्ये. | 126 |
| `/image/favicon` | hi | फ़ेविकॉन जनरेटर (PNG व ZIP) \| Private Toolkit | 45 | एक लोगो या फ़ोटो से 16, 32, 180, 192 और 512 px के PNG फ़ेविकॉन बनाएँ, ZIP डाउनलोड करें और तैयार HTML कोड कॉपी करें — बिना upload के। | 132 |
| `/image/favicon` | mr | फेव्हिकॉन जनरेटर (PNG व ZIP) \| Private Toolkit | 46 | एका लोगो किंवा फोटोतून 16, 32, 180, 192 आणि 512 px चे PNG फेव्हिकॉन बनवा, ZIP डाउनलोड करा आणि HTML कोड कॉपी करा — अपलोडशिवाय. | 125 |

## 2. Dictionary Keys (`markdownToPdf.*` & `favicon.*`)

| Key | English | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `markdownToPdf.title` | Markdown to PDF | Markdown से PDF (.md) | Markdown मधून PDF (.md) |
| `markdownToPdf.description` | Paste Markdown or upload a .md file, preview it live, and export a clean PDF locally with pdf-lib. | Markdown पेस्ट करें या .md file चुनें, लाइव प्रीव्यू देखें और pdf-lib से सीधे अपने browser में PDF डाउनलोड करें। | Markdown पेस्ट करा किंवा .md file निवडा, लाइव्ह प्रिव्ह्यू पहा आणि pdf-lib ने थेट तुमच्या browser मध्ये स्वच्छ PDF डाउनलोड करा. |
| `markdownToPdf.noticeTitle` | Basic layout. | बेसिक लेआउट। | बेसिक लेआउट. |
| `markdownToPdf.noticeBody` | Supports headings, bold/italic, lists, code blocks, blockquotes, horizontal rules, and clickable links. Complex elements like tables or raw HTML are not rendered. | हेडिंग, बोल्ड/इटैलिक, लिस्ट, कोड ब्लॉक, कोट (blockquote), सीधी लाइन और क्लिक होने वाले लिंक सपोर्ट होते हैं। टेबल या कच्चे HTML जैसे जटिल हिस्से नहीं बनते। | हेडिंग, बोल्ड/इटॅलिक, लिस्ट, कोड ब्लॉक, कोट (blockquote), आडवी रेषा आणि क्लिक होणाऱ्या लिंकना सपोर्ट आहे. टेबल किंवा कच्चे HTML सारखे गुंतागुंतीचे भाग दिसत नाहीत. |
| `markdownToPdf.dropzone.label` | Upload a .md file (optional) | .md file चुनें (वैकल्पिक) | .md file निवडा (ऐच्छिक) |
| `markdownToPdf.dropzone.hint` | Or paste/type your Markdown directly in the editor below. | या नीचे दिए गए एडिटर में सीधे अपना Markdown पेस्ट या टाइप करें। | किंवा खाली दिलेल्या एडिटरमध्ये थेट तुमचे Markdown पेस्ट किंवा टाइप करा. |
| `markdownToPdf.tabWrite` | Write | लिखें | लिहा |
| `markdownToPdf.tabPreview` | Preview | प्रीव्यू | प्रिव्ह्यू |
| `markdownToPdf.editorTitle` | Markdown editor & live preview | Markdown एडिटर और लाइव प्रीव्यू | Markdown एडिटर आणि लाइव्ह प्रिव्ह्यू |
| `markdownToPdf.loadSample` | Load sample | सैंपल लोड करें | सॅम्पल लोड करा |
| `markdownToPdf.inputLabel` | Markdown input | Markdown इनपुट | Markdown इनपुट |
| `markdownToPdf.inputPlaceholder` | # Heading<br/><br/>Write **bold**, *italic*, [links](https://example.com), lists, or `code`... | # हेडिंग<br/><br/>यहाँ **बोल्ड**, *इटैलिक*, [लिंक](https://example.com), लिस्ट या `कोड` लिखें... | # हेडिंग<br/><br/>येथे **बोल्ड**, *इटॅलिक*, [लिंक](https://example.com), लिस्ट किंवा `कोड` लिहा... |
| `markdownToPdf.previewAria` | Live Markdown preview | लाइव Markdown प्रीव्यू | लाइव्ह Markdown प्रिव्ह्यू |
| `markdownToPdf.previewEmpty` | Nothing to preview yet. Paste Markdown or upload a .md file. | अभी प्रीव्यू के लिए कुछ नहीं है। Markdown पेस्ट करें या .md file चुनें। | अजून प्रिव्ह्यूसाठी काही नाही. Markdown पेस्ट करा किंवा .md file निवडा. |
| `markdownToPdf.pageSizeLabel` | Page size | पेज का साइज़ | पानाचा साइज |
| `markdownToPdf.pageSize.a4` | A4 | A4 | A4 |
| `markdownToPdf.pageSize.letter` | US Letter | US Letter | US Letter |
| `markdownToPdf.marginsLabel` | Margins | मार्जिन | मार्जिन |
| `markdownToPdf.margin.narrow` | Narrow | कम (Narrow) | कमी (Narrow) |
| `markdownToPdf.margin.normal` | Normal | सामान्य (Normal) | सामान्य (Normal) |
| `markdownToPdf.margin.wide` | Wide | चौड़ा (Wide) | रुंद (Wide) |
| `markdownToPdf.fontSizeLabel` | Body font size | मुख्य text का साइज़ | मुख्य text साइज |
| `markdownToPdf.unitPt` | pt | pt | pt |
| `markdownToPdf.outputFilenameLabel` | Output filename | नई file का नाम | नवीन file चे नाव |
| `markdownToPdf.outputFilenamePlaceholder` | markdown-document | markdown-document | markdown-document |
| `markdownToPdf.pageNumbersLabel` | Add page numbers at the bottom | नीचे पेज नंबर जोड़ें | तळाशी पान क्रमांक जोडा |
| `markdownToPdf.actionExporting` | Exporting… | PDF बन रही है… | PDF तयार होत आहे… |
| `markdownToPdf.actionExport` | Export PDF | PDF एक्सपोर्ट करें | PDF एक्सपोर्ट करा |
| `markdownToPdf.emptyHint` | Paste Markdown or upload a .md file to export. | PDF बनाने के लिए Markdown पेस्ट करें या .md file चुनें। | PDF बनवण्यासाठी Markdown पेस्ट करा किंवा .md file निवडा. |
| `markdownToPdf.statusBuilding` | Building PDF with pdf-lib… | pdf-lib से PDF बन रही है… | pdf-lib ने PDF तयार होत आहे… |
| `markdownToPdf.statusCreatedOne` | Created {name} ({count} page) | {name} तैयार है ({count} पेज) | {name} तयार झाले ({count} पान) |
| `markdownToPdf.statusCreatedMany` | Created {name} ({count} pages) | {name} तैयार है ({count} पेज) | {name} तयार झाले ({count} पाने) |
| `markdownToPdf.pageSingular` | page | पेज | पान |
| `markdownToPdf.pagePlural` | pages | पेज | पाने |
| `markdownToPdf.downloadPdf` | Download PDF | PDF डाउनलोड करें | PDF डाउनलोड करा |
| `markdownToPdf.replacedCharsOne` | 1 unsupported character (such as emoji or non-Latin scripts) was replaced with “?” because standard PDF fonts support Latin text only. | 1 असपोर्टेड अक्षर (जैसे इमोजी या गैर-लैटिन लिपि) को “?” से बदला गया क्योंकि मानक PDF फ़ॉन्ट केवल लैटिन text सपोर्ट करते हैं। | 1 सपोर्ट नसलेले अक्षर (जसे इमोजी किंवा नॉन-लॅटिन लिपी) “?” ने बदलले कारण मानक PDF फॉन्ट फक्त लॅटिन text सपोर्ट करतात. |
| `markdownToPdf.replacedCharsMany` | {count} unsupported characters (such as emoji or non-Latin scripts) were replaced with “?” because standard PDF fonts support Latin text only. | {count} असपोर्टेड अक्षर (जैसे इमोजी या गैर-लैटिन लिपि) को “?” से बदला गया क्योंकि मानक PDF फ़ॉन्ट केवल लैटिन text सपोर्ट करते हैं। | {count} सपोर्ट नसलेली अक्षरे (जसे इमोजी किंवा नॉन-लॅटिन लिपी) “?” ने बदलली कारण मानक PDF फॉन्ट फक्त लॅटिन text सपोर्ट करतात. |
| `markdownToPdf.errorEmpty` | Please enter or upload some Markdown content first. | कृपया पहले कोई Markdown लिखें या file चुनें। | कृपया आधी काही Markdown लिहा किंवा file निवडा. |
| `markdownToPdf.errorNoContent` | No readable Markdown content was found. | पढ़ने लायक कोई Markdown text नहीं मिला। | वाचता येण्यासारखे कोणतेही Markdown text सापडले नाही. |
| `favicon.title` | Favicon Generator | फ़ेविकॉन जनरेटर (Favicon Generator) | फेव्हिकॉन जनरेटर (Favicon Generator) |
| `favicon.description` | Turn one logo or image into 16, 32, 180, 192, and 512 px PNG favicons packaged in a ZIP—plus a ready-to-copy HTML snippet. | एक लोगो या फ़ोटो से 16, 32, 180, 192 और 512 px के PNG फ़ेविकॉन बनाकर ZIP में डाउनलोड करें — साथ में कॉपी करने के लिए HTML कोड। | एका लोगो किंवा फोटोतून 16, 32, 180, 192 आणि 512 px चे PNG फेव्हिकॉन बनवून ZIP मध्ये डाउनलोड करा — सोबत कॉपी करण्यासारखा HTML कोड. |
| `favicon.dropzone.label` | Choose a square logo or image | चौकोर लोगो या फ़ोटो चुनें | चौरस लोगो किंवा फोटो निवडा |
| `favicon.dropzone.hint` | PNG or SVG at 512×512 or larger gives the sharpest results. | सबसे साफ़ नतीजे के लिए 512×512 या उससे बड़ी PNG या SVG फ़ाइल चुनें। | सर्वात स्पष्ट परिणामासाठी 512×512 किंवा त्यापेक्षा मोठी PNG किंवा SVG file निवडा. |
| `favicon.loadingImage` | Loading image… | फ़ोटो लोड हो रही है… | फोटो लोड होत आहे… |
| `favicon.fitModeLabel` | Fit mode | फ़िट मोड | फिट मोड |
| `favicon.fit.contain` | Contain (fit inside) | अंदर फ़िट (Contain) | आत बसवा (Contain) |
| `favicon.fit.cover` | Cover (fill square) | पूरा भरें (Cover) | पूर्ण भरा (Cover) |
| `favicon.backgroundLabel` | Background | बैकग्राउंड | बॅकग्राउंड |
| `favicon.bg.transparent` | Transparent | पारदर्शी | पारदर्शक |
| `favicon.bg.white` | White | सफ़ेद | पांढरा |
| `favicon.bg.darkSlate` | Dark slate | गहरा स्लेट | गडद स्लेट |
| `favicon.bg.black` | Black | काला | काळा |
| `favicon.bg.customAria` | Custom background color | अपना बैकग्राउंड रंग चुनें | वेगळा बॅकग्राउंड रंग निवडा |
| `favicon.paddingLabel` | Padding | पैडिंग | पॅडिंग |
| `favicon.radiusLabel` | Rounded corners | गोल कोने | गोल कोपरे |
| `favicon.previewTitle` | Preview (all 5 generated PNGs) | प्रीव्यू (सभी 5 PNG आइकॉन) | प्रिव्ह्यू (सर्व 5 PNG आयकॉन) |
| `favicon.previewSource` | Source: {width} × {height} px | मूल साइज़: {width} × {height} px | मूळ आकार: {width} × {height} px |
| `favicon.previewCanvasAria` | Favicon preview {size} by {size} pixels | {size} × {size} पिक्सल फ़ेविकॉन प्रीव्यू | {size} × {size} पिक्सेल फेव्हिकॉन प्रिव्ह्यू |
| `favicon.tabPreviewLabel` | Browser tab preview | browser टैब प्रीव्यू | browser टॅब प्रिव्ह्यू |
| `favicon.tabSampleTitle` | Your Site Title | आपकी साइट का नाम | तुमच्या साइटचे नाव |
| `favicon.htmlSnippetTitle` | HTML snippet for your <head> | आपके <head> के लिए HTML कोड | तुमच्या <head> साठी HTML कोड |
| `favicon.copied` | Copied | कॉपी हो गया | कॉपी झाले |
| `favicon.copyHtml` | Copy HTML | HTML कॉपी करें | HTML कॉपी करा |
| `favicon.actionGenerating` | Generating… | बन रहा है… | तयार होत आहे… |
| `favicon.actionGenerate` | Generate favicon ZIP | फ़ेविकॉन ZIP बनाएँ | फेव्हिकॉन ZIP बनवा |
| `favicon.statusGenerating` | Generating PNG favicons… | PNG फ़ेविकॉन बनाए जा रहे हैं… | PNG फेव्हिकॉन तयार होत आहेत… |
| `favicon.statusRendering` | Rendering {filename}… | {filename} तैयार हो रहा है… | {filename} तयार होत आहे… |
| `favicon.statusCreatingZip` | Creating ZIP archive… | ZIP file बन रही है… | ZIP file तयार होत आहे… |
| `favicon.statusReady` | Favicon pack ready to download | फ़ेविकॉन पैक डाउनलोड के लिए तैयार है | फेव्हिकॉन पॅक डाउनलोडसाठी तयार आहे |
| `favicon.statusDone` | Generated 5 PNG favicons and bundled favicons.zip | 5 PNG फ़ेविकॉन बन गए और favicons.zip में पैक हुए | 5 PNG फेव्हिकॉन तयार झाले आणि favicons.zip मध्ये पॅक झाले |
| `favicon.zipSubtitle` | 5 PNG icons (16, 32, 180, 192, 512 px) | 5 PNG आइकॉन (16, 32, 180, 192, 512 px) | 5 PNG आयकॉन (16, 32, 180, 192, 512 px) |
| `favicon.downloadZip` | Download ZIP | ZIP डाउनलोड करें | ZIP डाउनलोड करा |
| `favicon.downloadIcon` | Download | डाउनलोड | डाउनलोड |
| `favicon.spec.16` | Browser tab (16×16) | browser टैब (16×16) | browser टॅब (16×16) |
| `favicon.spec.32` | Browser tab HiDPI (32×32) | browser टैब HiDPI (32×32) | browser टॅब HiDPI (32×32) |
| `favicon.spec.180` | Apple touch icon (180×180) | Apple टच आइकॉन (180×180) | Apple टच आयकॉन (180×180) |
| `favicon.spec.192` | Android / PWA (192×192) | Android / PWA (192×192) | Android / PWA (192×192) |
| `favicon.spec.512` | App splash / PWA (512×512) | ऐप स्प्लैश / PWA (512×512) | ॲप स्प्लॅश / PWA (512×512) |
| `favicon.errorInvalidDimensions` | Image dimensions are invalid. | फ़ोटो का साइज़ सही नहीं है। | फोटोचे आकारमान योग्य नाही. |
| `favicon.errorCanvasInit` | Could not initialize canvas rendering context. | कैनवस शुरू नहीं हो सका। | कॅनव्हास सुरू करता आला नाही. |
| `favicon.errorCanvasFinalize` | Could not finalize icon canvas. | आइकॉन कैनवस तैयार नहीं हो सका। | आयकॉन कॅनव्हास पूर्ण करता आला नाही. |
| `favicon.errorEncode` | Could not encode {filename}. | {filename} बनाया नहीं जा सका। | {filename} तयार करता आले नाही. |
