# Phase 3 Batch 3B — Hindi & Marathi Translation Review Table

**Scope:** Final 6 utilities & developer tools (`/utilities/diff-checker`, `/developer/base64`, `/developer/csv-json`, `/developer/jwt-decoder`, `/developer/uuid-ulid`, `/developer/timestamp-converter`), completing **67 / 67 (100%)** tools across all 3 layers (SEO + routeMeta + ToolGuideContent + interactive UI).
**Counts:** +220 keys (`devDiffAndBase64.ts`: 64, `devCsvJwtIdTime.ts`: 156) -> **2,401 total keys** across `en`, `hi`, and `mr`.
**Sitemap target:** 253 total URLs (`91` en, `81` hi, `81` mr).
**Review note (`TR-2`):** Marathi (`mr`) copy below is queued for **native Marathi reader review**. Manual layout verification at `320 px`–`1280 px` is required per `TR-8`.

## 1. SEO Metadata (`hiSeo` / `mrSeo`)

| Route | Locale | Title (`<= 60`) | Len | Description (`<= 155`) | Len |
| --- | --- | --- | ---: | --- | ---: |
| `/utilities/diff-checker` | `hi` | Text तुलना टूल (Diff Checker) \| Private Toolkit | 47 | दो text की तुलना करें, जोड़े और हटाए गए शब्द व लाइन देखें, और ignore-case व whitespace विकल्प चुनें। सीधे browser में, बिना upload के। | 134 |
| `/utilities/diff-checker` | `mr` | Text तुलना टूल (Diff Checker) \| Private Toolkit | 47 | दोन text ची तुलना करा, जोडलेल्या व काढलेल्या ओळी व बदललेले शब्द पहा आणि case व whitespace पर्याय वापरा. थेट browser मध्ये. | 122 |
| `/developer/base64` | `hi` | Base64 एनकोड और डिकोड \| Private Toolkit | 39 | UTF-8 text (हिन्दी व मराठी सहित) और फ़ाइल/फ़ोटो को Base64 में बदलें (URL-safe सहित)। ध्यान दें: Base64 एन्क्रिप्शन नहीं है। | 123 |
| `/developer/base64` | `mr` | Base64 एनकोड आणि डिकोड \| Private Toolkit | 40 | UTF-8 text (मराठी व हिंदीसह) आणि file/फोटो Base64 मध्ये बदला (URL-safe सह). लक्षात ठेवा: Base64 हे एन्क्रिप्शन नाही. | 116 |
| `/developer/csv-json` | `hi` | CSV ↔ JSON कन्वर्टर टूल \| Private Toolkit | 41 | CSV को JSON और JSON को CSV में सीधे browser में बदलें। ऑटो डिलिमिटर, नेस्टेड फ़्लैटनिंग, टेबल प्रीव्यू और डाउनलोड। बिना upload के। | 130 |
| `/developer/csv-json` | `mr` | CSV ↔ JSON कन्व्हर्टर टूल \| Private Toolkit | 43 | CSV मधून JSON आणि JSON मधून CSV थेट browser मध्ये बदला. ऑटो डिलिमिटर, नेस्टेड फ्लॅटनिंग, टेबल प्रिव्ह्यू आणि डाउनलोड. अपलोडशिवाय. | 129 |
| `/developer/jwt-decoder` | `hi` | JWT डिकोडर (IST और UTC) \| Private Toolkit | 41 | JWT हेडर और पेलोड सीधे browser में डिकोड करें और exp, iat, nbf समय IST व UTC में देखें। यह सिग्नेचर जाँचता नहीं है; टोकन गोपनीय हैं। | 132 |
| `/developer/jwt-decoder` | `mr` | JWT डिकोडर (IST आणि UTC) \| Private Toolkit | 42 | JWT हेडर आणि पेलोड थेट browser मध्ये डिकोड करा आणि exp, iat, nbf वेळा IST व UTC मध्ये पहा. सिग्नेचर तपासलं जात नाही; टोकन गुप्त असतात. | 134 |
| `/developer/uuid-ulid` | `hi` | UUID v4 व ULID जनरेटर \| Private Toolkit | 39 | crypto.getRandomValues से सीधे browser में एक साथ 1 से 500 RFC 4122 UUID v4 या क्रमबद्ध ULID बनाएँ। बिना नेटवर्क कॉल के। | 120 |
| `/developer/uuid-ulid` | `mr` | UUID v4 व ULID जनरेटर \| Private Toolkit | 39 | crypto.getRandomValues ने थेट browser मध्ये एकत्र 1 ते 500 RFC 4122 UUID v4 किंवा क्रमानुसार ULID बनवा. नेटवर्क कॉलशिवाय. | 121 |
| `/developer/timestamp-converter` | `hi` | Unix टाइमस्टैम्प कन्वर्टर \| Private Toolkit | 43 | Unix टाइमस्टैम्प (सेकंड या मिलीसेकंड) को IST, UTC व डिवाइस समय में बदलें और वापस टाइमस्टैम्प पाएँ। बिना नेटवर्क कॉल के। | 119 |
| `/developer/timestamp-converter` | `mr` | Unix टाइमस्टॅम्प कन्व्हर्टर \| Private Toolkit | 45 | Unix टाइमस्टॅम्प (सेकंद किंवा मिलीसेकंद) IST, UTC व डिवाइस वेळेत बदला आणि पुन्हा टाइमस्टॅम्प काढा. नेटवर्क कॉलशिवाय. | 116 |

## 2. Dictionary Keys (`en` | `hi` | `mr`)

| Key | English | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `diffChecker.title` | Text Diff Checker | Text तुलना टूल (Diff Checker) | Text तुलना टूल (Diff Checker) |
| `diffChecker.description` | Compare two texts side by side to spot added and removed lines with word-level highlights, plus ignore-case and ignore-whitespace toggles. | जोड़ी व हटाई गई लाइनें और शब्द स्तर के बदलाव देखने के लिए दो text की साथ-साथ तुलना करें। ignore-case और ignore-whitespace विकल्प शामिल हैं। | जोडलेल्या व काढलेल्या ओळी आणि शब्द-स्तरीय बदल पाहण्यासाठी दोन text ची शेजारी-शेजारी तुलना करा. ignore-case आणि ignore-whitespace पर्याय उपलब्ध. |
| `diffChecker.originalLabel` | Original text | मूल text | मूळ text |
| `diffChecker.originalPlaceholder` | Paste the original version here… | मूल वर्ज़न यहाँ पेस्ट करें… | मूळ आवृत्ती इथे पेस्ट करा… |
| `diffChecker.modifiedLabel` | Modified text | बदला हुआ text | बदललेले text |
| `diffChecker.modifiedPlaceholder` | Paste the modified version here… | बदला हुआ वर्ज़न यहाँ पेस्ट करें… | बदललेली आवृत्ती इथे पेस्ट करा… |
| `diffChecker.ignoreCase` | Ignore case | Case अनदेखा करें | Case दुर्लक्षित करा |
| `diffChecker.ignoreWhitespace` | Ignore whitespace | Whitespace अनदेखा करें | Whitespace दुर्लक्षित करा |
| `diffChecker.swap` | Swap | अदल-बदल करें | अदलाबदल करा |
| `diffChecker.largeFallbackNotice` | Input is very large, so a fast line-by-line comparison was used to keep your browser responsive. | इनपुट बहुत बड़ा है, इसलिए browser को तेज़ रखने के लिए सीधी लाइन-दर-लाइन तुलना की गई। | इनपुट खूप मोठे असल्याने browser सुरळीत ठेवण्यासाठी वेगवान ओळ-दर-ओळ तुलना वापरली आहे. |
| `diffChecker.differencesHeading` | Differences | अंतर | फरक |
| `diffChecker.noDifferences` | No differences found | कोई अंतर नहीं मिला | कोणताही फरक आढळला नाही |
| `diffChecker.addedCount` | +{count} added | +{count} जोड़े गए | +{count} जोडले |
| `diffChecker.removedCount` | −{count} removed | −{count} हटाए गए | −{count} काढले |
| `diffChecker.unchangedCount` | {count} unchanged | {count} समान | {count} सारखे |
| `base64.title` | Base64 Encoder & Decoder | Base64 एनकोडर और डिकोडर | Base64 एनकोडर आणि डिकोडर |
| `base64.description` | Encode or decode UTF-8 text (including Hindi and Marathi) and convert files or images to Base64 and back, with URL-safe support. | UTF-8 text (हिन्दी और मराठी सहित) को एनकोड या डिकोड करें तथा फ़ाइल या फ़ोटो को Base64 में बदलें, URL-safe सपोर्ट के साथ। | UTF-8 text (मराठी व हिंदीसह) एनकोड किंवा डिकोड करा आणि file किंवा फोटो Base64 मध्ये बदला, URL-safe सपोर्टसह. |
| `base64.notEncryptionBold` | Base64 is not encryption. | Base64 एन्क्रिप्शन नहीं है। | Base64 हे एन्क्रिप्शन नाही. |
| `base64.notEncryptionBody` | Anyone can decode it instantly—do not use it to hide passwords or private secrets. | कोई भी इसे तुरंत डिकोड कर सकता है — पासवर्ड या निजी जानकारी छिपाने के लिए इसका उपयोग न करें। | कोणीही ते लगेच डिकोड करू शकते — पासवर्ड किंवा गुप्त माहिती लपवण्यासाठी याचा वापर करू नका. |
| `base64.modeAriaLabel` | Base64 mode | Base64 मोड | Base64 मोड |
| `base64.mode.text` | Text (UTF-8) | Text (UTF-8) | Text (UTF-8) |
| `base64.mode.file` | File / Image | फ़ाइल / फ़ोटो | File / फोटो |
| `base64.text.directionAriaLabel` | Text conversion direction | Text रूपांतरण दिशा | Text रूपांतरण दिशा |
| `base64.text.encode` | Encode | एनकोड | एनकोड |
| `base64.text.decode` | Decode | डिकोड | डिकोड |
| `base64.text.urlSafe` | URL-safe (- _ without =) | URL-safe (- _ बिना =) | URL-safe (- _ विना =) |
| `base64.text.inputLabelEncode` | Plain text (UTF-8) | सादा text (UTF-8) | साधे text (UTF-8) |
| `base64.text.inputLabelDecode` | Base64 string | Base64 स्ट्रिंग | Base64 स्ट्रिंग |
| `base64.text.countBytes` | {count} bytes | {count} bytes | {count} bytes |
| `base64.text.countChars` | {count} chars | {count} अक्षर | {count} अक्षरं |
| `base64.text.placeholderEncode` | Type or paste English, हिन्दी, मराठी, or any UTF-8 text… | English, हिन्दी, मराठी या कोई भी UTF-8 text टाइप या पेस्ट करें… | English, मराठी, हिंदी किंवा कोणतेही UTF-8 text टाइप किंवा पेस्ट करा… |
| `base64.text.placeholderDecode` | Paste standard or URL-safe Base64 to decode… | डिकोड करने के लिए मानक या URL-safe Base64 पेस्ट करें… | डिकोड करण्यासाठी मानक किंवा URL-safe Base64 पेस्ट करा… |
| `base64.text.swap` | Swap | अदल-बदल करें | अदलाबदल करा |
| `base64.text.copyOutput` | Copy output | आउटपुट कॉपी करें | आउटपुट कॉपी करा |
| `base64.text.copied` | Copied | कॉपी हो गया | कॉपी झाले |
| `base64.text.outputLabelEncode` | Base64 output | Base64 आउटपुट | Base64 आउटपुट |
| `base64.text.outputLabelDecode` | Decoded text (UTF-8) | डिकोड किया गया text (UTF-8) | डिकोड झालेले text (UTF-8) |
| `base64.text.outputPlaceholder` | Output will appear here… | आउटपुट यहाँ दिखेगा… | आउटपुट इथे दिसेल… |
| `base64.text.errorDecodeFallback` | Could not decode Base64 as valid UTF-8 text. | Base64 को सही UTF-8 text में डिकोड नहीं किया जा सका। | Base64 ला वैध UTF-8 text मध्ये डिकोड करता आले नाही. |
| `base64.text.errorEncodeFallback` | Could not encode text to Base64. | text को Base64 में एनकोड नहीं किया जा सका। | text ला Base64 मध्ये एनकोड करता आले नाही. |
| `base64.file.directionAriaLabel` | File conversion direction | File रूपांतरण दिशा | File रूपांतरण दिशा |
| `base64.file.toBase64` | File to Base64 | File से Base64 | File ते Base64 |
| `base64.file.toFile` | Base64 to File | Base64 से File | Base64 ते File |
| `base64.file.sizeWarning` | Base64 output is about 33% larger than the original file. Large files may be slow on phones. | Base64 आउटपुट मूल file से लगभग 33% बड़ा होता है। बड़ी file फ़ोन पर धीमी चल सकती हैं। | Base64 आउटपुट मूळ file पेक्षा सुमारे 33% मोठे असते. मोठ्या file फोनवर संथ चालू शकतात. |
| `base64.file.dropzoneLabel` | Choose any file or image | कोई भी file या फ़ोटो चुनें | कोणतीही file किंवा फोटो निवडा |
| `base64.file.dropzoneHint` | Converted to Base64 locally in browser memory | सीधे आपके browser मेमोरी में Base64 में बदला जाएगा | थेट तुमच्या browser मेमरीमध्ये Base64 मध्ये बदलले जाईल |
| `base64.file.includeDataUri` | Include data: URI prefix | data: URI प्रिफ़िक्स शामिल करें | data: URI प्रिफिक्स समाविष्ट करा |
| `base64.file.urlSafe` | URL-safe (- _ without =) | URL-safe (- _ बिना =) | URL-safe (- _ विना =) |
| `base64.file.previewAlt` | Selected image preview | चुनी गई फ़ोटो का प्रीव्यू | निवडलेल्या फोटोचा प्रिव्ह्यू |
| `base64.file.outputLabel` | Base64 output | Base64 आउटपुट | Base64 आउटपुट |
| `base64.file.encoding` | Encoding… | एनकोड हो रहा है… | एनकोड होत आहे… |
| `base64.file.copy` | Copy | कॉपी करें | कॉपी करा |
| `base64.file.copied` | Copied | कॉपी हो गया | कॉपी झाले |
| `base64.file.downloadTxt` | Download .txt | .txt डाउनलोड करें | .txt डाउनलोड करा |
| `base64.file.errorTooLarge` | Could not encode this file. It may be too large for your device memory. | इस file को एनकोड नहीं किया जा सका। यह आपके डिवाइस की मेमोरी के लिए बहुत बड़ी हो सकती है। | ही file एनकोड करता आली नाही. ती तुमच्या डिवाइस मेमरीसाठी खूप मोठी असू शकते. |
| `base64.file.pasteLabel` | Paste Base64 or data: URI | Base64 या data: URI पेस्ट करें | Base64 किंवा data: URI पेस्ट करा |
| `base64.file.pastePlaceholder` | Paste raw Base64 (standard or URL-safe) or a data:image/png;base64,… URI | सामान्य/URL-safe Base64 या data:image/png;base64,… URI पेस्ट करें | साधे/URL-safe Base64 किंवा data:image/png;base64,… URI पेस्ट करा |
| `base64.file.filenameLabel` | Filename (optional) | फ़ाइल नाम (वैकल्पिक) | File नाव (ऐच्छिक) |
| `base64.file.mimeLabel` | MIME type (optional) | MIME प्रकार (वैकल्पिक) | MIME प्रकार (ऐच्छिक) |
| `base64.file.decodedPreviewAlt` | Decoded image preview | डिकोड की गई फ़ोटो का प्रीव्यू | डिकोड झालेल्या फोटोचा प्रिव्ह्यू |
| `base64.file.downloadFile` | Download file | File डाउनलोड करें | File डाउनलोड करा |
| `base64.file.errorInvalid` | Invalid Base64 data. | अमान्य Base64 डेटा। | अवैध Base64 डेटा. |
| `base64.error.invalidChars` | Input contains characters that are not valid Base64. | इनपुट में ऐसे अक्षर हैं जो मान्य Base64 नहीं हैं। | इनपुटमध्ये वैध Base64 नसलेली अक्षरं आहेत. |
| `base64.error.invalidLength` | Invalid Base64 length. | Base64 की लंबाई मान्य नहीं है। | Base64 ची लांबी अवैध आहे. |
| `csvJson.title` | CSV ↔ JSON Converter | CSV ↔ JSON कन्वर्टर | CSV ↔ JSON कन्व्हर्टर |
| `csvJson.description` | Convert CSV to JSON and JSON to CSV in browser memory with delimiter detection, nested object flattening, table preview, and .csv or .json download. | डिलिमिटर पहचान, नेस्टेड ऑब्जेक्ट फ़्लैटनिंग, टेबल प्रीव्यू और .csv या .json डाउनलोड के साथ browser मेमोरी में CSV को JSON और JSON को CSV में बदलें। | डिलिमिटर ओळख, नेस्टेड ऑब्जेक्ट फ्लॅटनिंग, टेबल प्रिव्ह्यू आणि .csv किंवा .json डाउनलोडसह browser मेमरीमध्ये CSV ते JSON आणि JSON ते CSV बदला. |
| `csvJson.directionAriaLabel` | Conversion direction | रूपांतरण दिशा | रूपांतरण दिशा |
| `csvJson.dir.csvToJson` | CSV → JSON | CSV → JSON | CSV → JSON |
| `csvJson.dir.jsonToCsv` | JSON → CSV | JSON → CSV | JSON → CSV |
| `csvJson.loadFileAria` | Load local CSV or JSON file | लोकल CSV या JSON file लोड करें | लोकल CSV किंवा JSON file लोड करा |
| `csvJson.loadFile` | Load file | File लोड करें | File लोड करा |
| `csvJson.swap` | Swap | अदल-बदल करें | अदलाबदल करा |
| `csvJson.largeWarning` | Large input ({size}). Converting or rendering very large datasets may be slow on phones. | बड़ा इनपुट ({size})। बहुत बड़े डेटासेट को बदलना या दिखाना फ़ोन पर धीमा हो सकता है। | मोठे इनपुट ({size}). खूप मोठा डेटा रूपांतरित करणे किंवा दाखवणे फोनवर संथ होऊ शकते. |
| `csvJson.inputLabelCsv` | CSV / TSV input (paste or drop a .csv file) | CSV / TSV इनपुट (पेस्ट करें या .csv file खींचकर छोड़ें) | CSV / TSV इनपुट (पेस्ट करा किंवा .csv file ड्रॅग करून सोडा) |
| `csvJson.inputLabelJson` | JSON input (paste or drop a .json file) | JSON इनपुट (पेस्ट करें या .json file खींचकर छोड़ें) | JSON इनपुट (पेस्ट करा किंवा .json file ड्रॅग करून सोडा) |
| `csvJson.opt.delimiter` | Delimiter | डिलिमिटर | डिलिमिटर |
| `csvJson.opt.delimAuto` | Auto-detect | ऑटो पहचान | ऑटो ओळख |
| `csvJson.opt.delimComma` | Comma (,) | कॉमा (,) | कॉमा (,) |
| `csvJson.opt.delimSemicolon` | Semicolon (;) | सेमीकोलन (;) | सेमीकोलन (;) |
| `csvJson.opt.delimTab` | Tab | टैब | टॅब |
| `csvJson.opt.delimPipe` | Pipe (\|) | पाइप (\|) | पाइप (\|) |
| `csvJson.opt.format` | Format | फ़ॉर्मेट | फॉरमॅट |
| `csvJson.opt.indent2` | 2 spaces | 2 स्पेस | 2 स्पेस |
| `csvJson.opt.indent4` | 4 spaces | 4 स्पेस | 4 स्पेस |
| `csvJson.opt.indentCompact` | Compact | कॉम्पैक्ट | कॉम्पॅक्ट |
| `csvJson.opt.firstRowHeaders` | First row is headers | पहली पंक्ति हेडर है | पहिली ओळ हेडर आहे |
| `csvJson.opt.inferTypes` | Parse numbers & booleans | संख्या और बूलियन पार्स करें | संख्या आणि बूलियन पार्स करा |
| `csvJson.opt.flattenNested` | Flatten nested objects | नेस्टेड ऑब्जेक्ट फ़्लैट करें | नेस्टेड ऑब्जेक्ट फ्लॅट करा |
| `csvJson.opt.includeHeader` | Include header row | हेडर पंक्ति शामिल करें | हेडर ओळ समाविष्ट करा |
| `csvJson.errorHeading` | Conversion error | रूपांतरण में गलती | रूपांतरणात चूक |
| `csvJson.errorHeadingLine` | Conversion error (line {line}) | रूपांतरण में गलती (लाइन {line}) | रूपांतरणात चूक (ओळ {line}) |
| `csvJson.errorHeadingLineCol` | Conversion error (line {line}, column {col}) | रूपांतरण में गलती (लाइन {line}, कॉलम {col}) | रूपांतरणात चूक (ओळ {line}, स्तंभ {col}) |
| `csvJson.errorFallback` | Conversion failed. | रूपांतरण विफल रहा। | रूपांतरण अयशस्वी झाले. |
| `csvJson.error.unclosedQuote` | Unclosed quoted field starting on line {line}. | लाइन {line} से शुरू होने वाला कोट बंद नहीं हुआ है। | ओळ {line} वर सुरू झालेले कोट बंद केलेले नाही. |
| `csvJson.error.rootType` | JSON root must be an array of objects, an array of arrays, or a single object. | JSON का रूट ऑब्जेक्ट्स की ऐरे, ऐरे की ऐरे, या एक ऑब्जेक्ट होना चाहिए। | JSON चे मूळ ऑब्जेक्ट्सचा अ‍ॅरे, अ‍ॅरेचा अ‍ॅरे किंवा एक ऑब्जेक्ट असणे आवश्यक आहे. |
| `csvJson.outputLabelJson` | JSON output | JSON आउटपुट | JSON आउटपुट |
| `csvJson.outputLabelCsv` | CSV output | CSV आउटपुट | CSV आउटपुट |
| `csvJson.rowOne` | {count} row | {count} पंक्ति | {count} ओळ |
| `csvJson.rowMany` | {count} rows | {count} पंक्तियाँ | {count} ओळी |
| `csvJson.colOne` | {count} column | {count} कॉलम | {count} कॉलम |
| `csvJson.colMany` | {count} columns | {count} कॉलम | {count} कॉलम |
| `csvJson.viewAriaLabel` | Output view | आउटपुट व्यू | आउटपुट व्ह्यू |
| `csvJson.view.raw` | Raw | Raw | Raw |
| `csvJson.view.table` | Table | टेबल | टेबल |
| `csvJson.tableEmpty` | Header only — no data rows. | केवल हेडर — कोई डेटा पंक्ति नहीं है। | फक्त हेडर — डेटाच्या ओळी नाहीत. |
| `csvJson.tableTruncated` | Showing first {limit} of {total} rows. | कुल {total} में से पहली {limit} पंक्तियाँ दिख रही हैं। | एकूण {total} पैकी पहिल्या {limit} ओळी दिसत आहेत. |
| `csvJson.outputAriaLabel` | Converted output | बदला हुआ आउटपुट | रूपांतरित आउटपुट |
| `csvJson.outputPlaceholder` | Converted output will appear here… | बदला हुआ आउटपुट यहाँ दिखेगा… | रूपांतरित आउटपुट इथे दिसेल… |
| `csvJson.copy` | Copy | कॉपी करें | कॉपी करा |
| `csvJson.copied` | Copied | कॉपी हो गया | कॉपी झाले |
| `csvJson.downloadJson` | Download .json | .json डाउनलोड करें | .json डाउनलोड करा |
| `csvJson.downloadCsv` | Download .csv | .csv डाउनलोड करें | .csv डाउनलोड करा |
| `jwtDecoder.title` | JWT Decoder | JWT डिकोडर | JWT डिकोडर |
| `jwtDecoder.description` | Decode JWT header and payload locally in your browser and read exp, iat, and nbf claims in IST and UTC. | सीधे अपने browser में JWT हेडर और पेलोड डिकोड करें तथा exp, iat और nbf समय IST व UTC में देखें। | थेट तुमच्या browser मध्ये JWT हेडर आणि पेलोड डिकोड करा व exp, iat आणि nbf वेळा IST व UTC मध्ये पहा. |
| `jwtDecoder.privacyNote` | Decoded strictly in your browser with zero network calls. Tokens are never logged, stored, or sent anywhere. | बिना किसी नेटवर्क कॉल के सीधे browser में डिकोड किया जाता है। टोकन कहीं सेव, लॉग या भेजे नहीं जाते। | नेटवर्क कॉलशिवाय थेट browser मध्ये डिकोड केले जाते. टोकन कधीही लॉग, सेव्ह किंवा पाठवले जात नाहीत. |
| `jwtDecoder.warningSigBold` | Signature is NOT verified. | सिग्नेचर की जाँच नहीं होती। | सिग्नेचर तपासले जात नाही. |
| `jwtDecoder.warningSigBody` | This tool only Base64URL-decodes the header and payload—it does not check whether the token is authentic or untampered. | यह टूल केवल हेडर और पेलोड को Base64URL से डिकोड करता है — यह नहीं जाँचता कि टोकन असली है या बदला गया है। | हा टूल फक्त हेडर आणि पेलोड Base64URL ने डिकोड करतो — टोकन खरे आहे की छेडछाड केलेले हे तपासत नाही. |
| `jwtDecoder.warningSecretBold` | Tokens are secrets. | टोकन गोपनीय होते हैं। | टोकन गुप्त असतात. |
| `jwtDecoder.warningSecretBody` | A JWT can grant access to accounts or APIs. Do not share decoded tokens or paste live production tokens into untrusted sites. | एक JWT किसी अकाउंट या API का एक्सेस दे सकता है। डिकोड टोकन साझा न करें और लाइव प्रोडक्शन टोकन अनजान साइट पर पेस्ट न करें। | JWT मुळे अकाउंट किंवा API चा प्रवेश मिळू शकतो. डिकोड केलेले टोकन शेअर करू नका आणि लाइव्ह टोकन अविश्वासू साइटवर पेस्ट करू नका. |
| `jwtDecoder.inputLabel` | Encoded JWT (optional “Bearer ” prefix supported) | एनकोड किया JWT (“Bearer ” प्रिफ़िक्स अपने-आप हटेगा) | एनकोड केलेला JWT (“Bearer ” भाग आपोआप काढला जाईल) |
| `jwtDecoder.loadDemo` | Load demo token | डेमो टोकन लोड करें | डेमो टोकन लोड करा |
| `jwtDecoder.clear` | Clear | साफ़ करें | साफ करा |
| `jwtDecoder.timestampsHeading` | Token timestamps (exp, iat, nbf) | टोकन टाइमस्टैम्प (exp, iat, nbf) | टोकन टाइमस्टॅम्प (exp, iat, nbf) |
| `jwtDecoder.noTimestamps` | No numeric exp, iat, or nbf claims found in this payload. | इस पेलोड में कोई संख्यात्मक exp, iat या nbf क्लेम नहीं मिला। | या पेलोडमध्ये कोणतेही संख्यात्मक exp, iat किंवा nbf क्लेम आढळले नाहीत. |
| `jwtDecoder.claim.exp` | Expires (exp) | समाप्ति (exp) | मुदत समाप्ती (exp) |
| `jwtDecoder.claim.iat` | Issued at (iat) | जारी समय (iat) | जारी वेळ (iat) |
| `jwtDecoder.claim.nbf` | Not before (nbf) | मान्य होने से पहले नहीं (nbf) | लागू होण्याची वेळ (nbf) |
| `jwtDecoder.badge.expired` | Expired ({rel}) | समाप्त ({rel}) | मुदत संपली ({rel}) |
| `jwtDecoder.badge.notValidYet` | Not valid yet ({rel}) | अभी मान्य नहीं ({rel}) | अजून लागू नाही ({rel}) |
| `jwtDecoder.badge.notExpired` | Not expired ({rel}) | समाप्त नहीं ({rel}) | मुदत बाकी ({rel}) |
| `jwtDecoder.headerHeading` | Header | Header | Header |
| `jwtDecoder.payloadHeading` | Payload (Claims) | Payload (Claims) | Payload (Claims) |
| `jwtDecoder.copyJson` | Copy JSON | JSON कॉपी करें | JSON कॉपी करा |
| `jwtDecoder.copied` | Copied | कॉपी हो गया | कॉपी झाले |
| `jwtDecoder.sigLabel` | Signature (not verified): | सिग्नेचर (सत्यापित नहीं): | सिग्नेचर (पडताळलेले नाही): |
| `jwtDecoder.sigPresent` | {count} Base64URL characters present. Verify server-side before trusting any claim. | {count} Base64URL अक्षर मौजूद हैं। किसी भी जानकारी पर भरोसा करने से पहले सर्वर पर जाँचें। | {count} Base64URL अक्षरे आहेत. कोणत्याही माहितीवर विश्वास ठेवण्याआधी सर्व्हरवर तपासा. |
| `jwtDecoder.sigAbsent` | No signature segment present (unsigned or 2-part token). | कोई सिग्नेचर भाग मौजूद नहीं है (अनसाइन्ड या 2-भाग वाला टोकन)। | कोणताही सिग्नेचर भाग नाही (अनसाइन केलेले किंवा 2-भागांचे टोकन). |
| `jwtDecoder.error.empty` | Paste a JWT token to decode. | डिकोड करने के लिए JWT टोकन पेस्ट करें। | डिकोड करण्यासाठी JWT टोकन पेस्ट करा. |
| `jwtDecoder.error.partCount` | Expected 3 dot-separated parts (header.payload.signature), found {count}. | डॉट से अलग 3 भाग (header.payload.signature) होने चाहिए, {count} मिले। | डॉटने वेगळे केलेले 3 भाग (header.payload.signature) अपेक्षित होते, {count} आढळले. |
| `jwtDecoder.error.emptySegment` | JWT header or payload segment is empty. | JWT हेडर या पेलोड भाग खाली है। | JWT हेडर किंवा पेलोड भाग रिकामा आहे. |
| `jwtDecoder.error.headerNotObject` | JWT header did not decode to a JSON object. | JWT हेडर एक JSON ऑब्जेक्ट नहीं बना। | JWT हेडरमधून JSON ऑब्जेक्ट तयार झाले नाही. |
| `jwtDecoder.error.payloadNotObject` | JWT payload did not decode to a JSON object. | JWT पेलोड एक JSON ऑब्जेक्ट नहीं बना। | JWT पेलोडमधून JSON ऑब्जेक्ट तयार झाले नाही. |
| `jwtDecoder.error.invalidHeader` | Invalid JWT header: {reason} | अमान्य JWT हेडर: {reason} | अवैध JWT हेडर: {reason} |
| `jwtDecoder.error.invalidPayload` | Invalid JWT payload: {reason} | अमान्य JWT पेलोड: {reason} | अवैध JWT पेलोड: {reason} |
| `jwtDecoder.error.invalidBase64Url` | Contains invalid Base64URL characters. | अमान्य Base64URL अक्षर मौजूद हैं। | अवैध Base64URL अक्षरे आहेत. |
| `uuidUlid.title` | UUID / ULID Generator | UUID / ULID जनरेटर | UUID / ULID जनरेटर |
| `uuidUlid.description` | Generate cryptographically random RFC 4122 UUID v4 identifiers and sortable ULIDs in bulk using crypto.getRandomValues. | crypto.getRandomValues का उपयोग करके एक साथ क्रिप्टोग्राफ़िक रैंडम RFC 4122 UUID v4 और क्रमबद्ध ULID बनाएँ। | crypto.getRandomValues वापरून एकत्र क्रिप्टोग्राफिक रँडम RFC 4122 UUID v4 आणि क्रमानुसार लावता येणारे ULID बनवा. |
| `uuidUlid.privacyNote` | Generated locally using Web Crypto (crypto.getRandomValues). Zero network calls, nothing saved. | Web Crypto (crypto.getRandomValues) से सीधे browser में बनाए जाते हैं। कोई नेटवर्क कॉल नहीं, कुछ सेव नहीं होता। | Web Crypto (crypto.getRandomValues) वापरून थेट browser मध्ये तयार होतात. नेटवर्क कॉल नाही, काही सेव्ह नाही. |
| `uuidUlid.typeLegend` | ID type | ID प्रकार | ID प्रकार |
| `uuidUlid.type.uuidHint` | 36 chars · random RFC 4122 | 36 अक्षर · रैंडम RFC 4122 | 36 अक्षरं · रँडम RFC 4122 |
| `uuidUlid.type.ulidHint` | 26 chars · sortable + timestamp | 26 अक्षर · क्रमबद्ध + टाइमस्टैम्प | 26 अक्षरं · क्रमबद्ध + टाइमस्टॅम्प |
| `uuidUlid.countLabel` | How many (1–500) | कितनी ID (1–500) | किती ID (1–500) |
| `uuidUlid.uppercase` | Uppercase | बड़े अक्षर (Uppercase) | मोठी अक्षरं (Uppercase) |
| `uuidUlid.noHyphens` | Without hyphens | बिना हाइफ़न (-) | हायफनशिवाय (-) |
| `uuidUlid.generateOne` | Generate 1 ID | 1 ID बनाएँ | 1 ID बनवा |
| `uuidUlid.generateMany` | Generate {count} IDs | {count} ID बनाएँ | {count} ID बनवा |
| `uuidUlid.copyAll` | Copy all | सभी कॉपी करें | सर्व कॉपी करा |
| `uuidUlid.copiedAll` | Copied all | सभी कॉपी हो गईं | सर्व कॉपी झाले |
| `uuidUlid.listHeading` | Generated {type} list ({count}) | बनी हुई {type} लिस्ट ({count}) | तयार केलेली {type} लिस्ट ({count}) |
| `uuidUlid.monotonicHint` | Monotonically sorted | मोनोटोनिक क्रमबद्ध | मोनोटोनिक क्रमबद्ध |
| `uuidUlid.copyOneAria` | Copy {id} | {id} कॉपी करें | {id} कॉपी करा |
| `uuidUlid.copy` | Copy | कॉपी करें | कॉपी करा |
| `uuidUlid.copied` | Copied | कॉपी हो गया | कॉपी झाले |
| `uuidUlid.textareaAria` | Generated IDs | बनी हुई ID | तयार केलेल्या ID |
| `timestamp.title` | Timestamp Converter | टाइमस्टैम्प कन्वर्टर | टाइमस्टॅम्प कन्व्हर्टर |
| `timestamp.description` | Convert Unix timestamps (seconds or milliseconds) to dates and back across IST, UTC, and your device time zone. | Unix टाइमस्टैम्प (सेकंड या मिलीसेकंड) को IST, UTC और डिवाइस समय में बदलें और वापस टाइमस्टैम्प निकालें। | Unix टाइमस्टॅम्प (सेकंद किंवा मिलीसेकंद) IST, UTC आणि डिवाइस वेळेत बदला आणि पुन्हा टाइमस्टॅम्प काढा. |
| `timestamp.privacyNote` | All date and time zone conversions run locally in your browser using Intl.DateTimeFormat. Zero network calls. | सारी तारीख़ और टाइम ज़ोन गणना Intl.DateTimeFormat से सीधे browser में होती है। कोई नेटवर्क कॉल नहीं। | सर्व तारीख आणि टाइम झोन रूपांतरणे Intl.DateTimeFormat ने थेट browser मध्ये होतात. नेटवर्क कॉल नाही. |
| `timestamp.copyAria` | Copy {value} | {value} कॉपी करें | {value} कॉपी करा |
| `timestamp.copy` | Copy | कॉपी करें | कॉपी करा |
| `timestamp.copied` | Copied | कॉपी हो गया | कॉपी झाले |
| `timestamp.currentTime` | Current time | वर्तमान समय | सध्याची वेळ |
| `timestamp.useNow` | Use now | अभी का समय लें | आत्ताची वेळ घ्या |
| `timestamp.pause` | Pause | रोकें | थांबवा |
| `timestamp.resume` | Resume | चलाएँ | सुरू करा |
| `timestamp.unixSeconds` | Unix seconds | Unix सेकंड | Unix सेकंद |
| `timestamp.unixMilliseconds` | Unix milliseconds | Unix मिलीसेकंड | Unix मिलीसेकंद |
| `timestamp.deviceLabel` | Device | डिवाइस | डिवाइस |
| `timestamp.tsToDateHeading` | 1. Timestamp → Date | 1. टाइमस्टैम्प → तारीख़ | 1. टाइमस्टॅम्प → तारीख |
| `timestamp.unit.auto` | auto | ऑटो | ऑटो |
| `timestamp.unit.seconds` | seconds | सेकंड | सेकंद |
| `timestamp.unit.milliseconds` | milliseconds | मिलीसेकंड | मिलीसेकंद |
| `timestamp.tsInputPlaceholder` | e.g. 1735689600 or 1735689600000 | जैसे 1735689600 या 1735689600000 | उदा. 1735689600 किंवा 1735689600000 |
| `timestamp.tsInputAria` | Unix timestamp input | Unix टाइमस्टैम्प इनपुट | Unix टाइमस्टॅम्प इनपुट |
| `timestamp.interpretedAs` | Interpreted as | इस रूप में पढ़ा गया: | या स्वरूपात वाचले: |
| `timestamp.rowIst` | IST (Asia/Kolkata, UTC+5:30) | IST (Asia/Kolkata, UTC+5:30) | IST (Asia/Kolkata, UTC+5:30) |
| `timestamp.rowUtc` | UTC | UTC | UTC |
| `timestamp.rowDevice` | Device ({tz}) | डिवाइस ({tz}) | डिवाइस ({tz}) |
| `timestamp.rowIso` | ISO 8601 (UTC) | ISO 8601 (UTC) | ISO 8601 (UTC) |
| `timestamp.dateToTsHeading` | 2. Date → Timestamp | 2. तारीख़ → टाइमस्टैम्प | 2. तारीख → टाइमस्टॅम्प |
| `timestamp.zone.ist` | IST | IST | IST |
| `timestamp.zone.utc` | UTC | UTC | UTC |
| `timestamp.zone.device` | Device | डिवाइस | डिवाइस |
| `timestamp.dateInputAria` | Date and time input | तारीख़ और समय इनपुट | तारीख आणि वेळ इनपुट |
| `timestamp.secondsLabel` | Seconds | सेकंड | सेकंद |
| `timestamp.millisecondsLabel` | Milliseconds | मिलीसेकंड | मिलीसेकंद |
| `timestamp.rel.justNow` | just now | अभी-अभी | आत्ताच |
| `timestamp.rel.inFuture` | in {value} {unit} | {value} {unit} में | {value} {unit} नंतर |
| `timestamp.rel.ago` | {value} {unit} ago | {value} {unit} पहले | {value} {unit} पूर्वी |
| `timestamp.rel.unit.year.one` | year | साल | वर्ष |
| `timestamp.rel.unit.year.many` | years | साल | वर्षे |
| `timestamp.rel.unit.month.one` | month | महीने | महिना |
| `timestamp.rel.unit.month.many` | months | महीनों | महिने |
| `timestamp.rel.unit.day.one` | day | दिन | दिवस |
| `timestamp.rel.unit.day.many` | days | दिन | दिवस |
| `timestamp.rel.unit.hour.one` | hour | घंटे | तास |
| `timestamp.rel.unit.hour.many` | hours | घंटों | तास |
| `timestamp.rel.unit.minute.one` | minute | मिनट | मिनिट |
| `timestamp.rel.unit.minute.many` | minutes | मिनट | मिनिटे |
| `timestamp.rel.unit.second.one` | second | सेकंड | सेकंद |
| `timestamp.rel.unit.second.many` | seconds | सेकंड | सेकंद |
| `timestamp.error.enterTs` | Enter a Unix timestamp. | एक Unix टाइमस्टैम्प डालें। | एक Unix टाइमस्टॅम्प टाका. |
| `timestamp.error.invalidTs` | Timestamp must be a valid number (for example, 1735689600). | टाइमस्टैम्प सही संख्या होनी चाहिए (जैसे 1735689600)। | टाइमस्टॅम्प वैध संख्या असणे आवश्यक आहे (उदा. 1735689600). |
| `timestamp.error.tsRange` | Timestamp is out of range. | टाइमस्टैम्प सीमा से बाहर है। | टाइमस्टॅम्प मर्यादेबाहेर आहे. |
| `timestamp.error.jsDateRange` | Timestamp is outside JavaScript Date range (±275,760 years). | टाइमस्टैम्प JavaScript Date सीमा (±275,760 वर्ष) से बाहर है। | टाइमस्टॅम्प JavaScript Date मर्यादेबाहेर (±275,760 वर्षे) आहे. |
| `timestamp.error.enterDate` | Choose or enter a date and time. | तारीख़ और समय चुनें या डालें। | तारीख आणि वेळ निवडा किंवा टाका. |
| `timestamp.error.parseDate` | Could not parse that date/time string. | उस तारीख़/समय को पढ़ा नहीं जा सका। | ती तारीख/वेळ वाचता आली नाही. |
| `timestamp.error.dateFormat` | Use format YYYY-MM-DD HH:mm:ss (or pick from the date control). | YYYY-MM-DD HH:mm:ss फ़ॉर्मेट इस्तेमाल करें। | YYYY-MM-DD HH:mm:ss फॉरमॅट वापरा. |
| `timestamp.error.dateValuesRange` | Date or time values are out of range. | तारीख़ या समय का मान सीमा से बाहर है। | तारीख किंवा वेळेची मूल्ये मर्यादेबाहेर आहेत. |
| `timestamp.error.dateNotExist` | That calendar date does not exist. | कैलेंडर में यह तारीख़ मौजूद नहीं है। | कॅलेंडरमध्ये ही तारीख अस्तित्वात नाही. |
| `timestamp.error.convertDate` | Could not convert that date to a timestamp. | उस तारीख़ को टाइमस्टैम्प में नहीं बदला जा सका। | ती तारीख टाइमस्टॅम्पमध्ये बदलता आली नाही. |
