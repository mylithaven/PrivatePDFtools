# Phase 1 — Batch 1C Translations (`en` / `hi` / `mr`)

Total keys added: **238** (`1122` total keys across the app).

Tools covered:
- `/image/convert` (`ImageConvertTool.tsx`)
- `/image/editor` (`ImageEditorTool.tsx` + `editor/*.tsx` + `useImageEditorState.ts`)
- `/image/metadata` (`ImageMetadataTool.tsx`)
- `/image/blur` (`ImageBlurTool.tsx` + `blur/*.tsx` + `useImageBlurState.ts`)
- `/utilities/zip` (`ZipTool.tsx`)
- `/utilities/word-counter` (`WordCounterTool.tsx`)
- `/utilities/age-calculator` (`AgeCalculatorTool.tsx`)
- `/developer/json-formatter` (`JsonFormatterTool.tsx`)

> **Review status:** Applied in code. **Marathi (`mr`) copy is flagged for native Marathi reader review per `TR-2`.**

## `imageEdit.ts` — Image Convert, Editor, Metadata & Blur (117 keys)

| Key | English | Hindi (hi) | Marathi (mr) |
| --- | --- | --- | --- |
| `imageConvert.title` | Image Convert | इमेज बदलें (Image Convert) | इमेज बदला (Image Convert) |
| `imageConvert.description` | Convert images between JPG, PNG, WebP, and BMP locally in your browser. | अपने ब्राउज़र में ही फ़ोटो को JPG, PNG, WebP और BMP फ़ॉर्मेट में बदलें। | तुमच्या ब्राउझरमध्येच फोटो JPG, PNG, WebP आणि BMP फॉरमॅटमध्ये बदला. |
| `imageConvert.dropzone.choose` | Choose an image | फ़ोटो चुनें | फोटो निवडा |
| `imageConvert.dropzone.replace` | Replace image | दूसरी फ़ोटो चुनें | दुसरा फोटो निवडा |
| `imageConvert.dropzone.hint` | Tap to browse or drag and drop an image | फ़ोटो चुनने के लिए टैप करें या खींचकर छोड़ें | फोटो निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा |
| `imageConvert.transparentTag` | Transparent | ट्रांसपेरेंट | पारदर्शक |
| `imageConvert.convertToLabel` | Convert to | इस फ़ॉर्मेट में बदलें | या फॉरमॅटमध्ये बदला |
| `imageConvert.outputFormatAriaLabel` | Output format | आउटपुट फ़ॉर्मेट | आउटपुट फॉरमॅट |
| `imageConvert.transparencyWarning` | This image contains transparency. {format} does not support transparency, so transparent areas will be filled with white. | इस फ़ोटो में ट्रांसपेरेंट हिस्से हैं। {format} में ट्रांसपेरेंसी सपोर्ट नहीं होती, इसलिए वे हिस्से सफ़ेद बैकग्राउंड से भर जाएंगे। | या फोटोमध्ये पारदर्शक भाग आहेत. {format} मध्ये पारदर्शकता सपोर्ट होत नाही, त्यामुळे ते भाग पांढऱ्या बॅकग्राउंडने भरले जातील. |
| `imageConvert.qualityLabel` | Quality | क्वालिटी | क्वालिटी |
| `imageConvert.statusConverting` | Converting image… | फ़ोटो बदल रही है… | फोटो बदलत आहे… |
| `imageConvert.statusConverted` | Converted to {format} | {format} में बदल गई | {format} मध्ये बदलले |
| `imageConvert.fallbackTargetLabel` | image | इमेज | इमेज |
| `imageConvert.actionConverting` | Converting… | बदल रहे हैं… | बदलत आहे… |
| `imageConvert.actionConvert` | Convert to {format} | {format} में बदलें | {format} मध्ये बदला |
| `imageConvert.download` | Download {format} | {format} डाउनलोड करें | {format} डाउनलोड करा |
| `imageEditor.title` | Image Editor | इमेज एडिटर | इमेज एडिटर |
| `imageEditor.description` | Crop, rotate, flip, and adjust brightness, contrast, or grayscale with live preview. | लाइव प्रीव्यू के साथ फ़ोटो क्रॉप करें, घुमाएँ, फ़्लिप करें और ब्राइटनेस, कॉन्ट्रास्ट या ग्रेस्केल सेट करें। | लाइव्ह प्रीव्ह्यूसह फोटो क्रॉप करा, फिरवा, फ्लिप करा आणि ब्राइटनेस, कॉन्ट्रास्ट किंवा ग्रेस्केल बदला. |
| `imageEditor.dropzone.choose` | Choose an image | फ़ोटो चुनें | फोटो निवडा |
| `imageEditor.dropzone.replace` | Replace image | दूसरी फ़ोटो चुनें | दुसरा फोटो निवडा |
| `imageEditor.dropzone.hint` | Tap to browse or drag and drop an image | फ़ोटो चुनने के लिए टैप करें या खींचकर छोड़ें | फोटो निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा |
| `imageEditor.previewAlt` | Live edited preview | एडिट की गई फ़ोटो का लाइव प्रीव्यू | एडिट केलेल्या फोटोचा लाइव्ह प्रीव्ह्यू |
| `imageEditor.outputLabel` | Output: {width}×{height} px | नया साइज़: {width}×{height} px | नवीन आकार: {width}×{height} px |
| `imageEditor.grayscaleTag` | Grayscale | ग्रेस्केल | ग्रेस्केल |
| `imageEditor.resetEdits` | Reset edits | एडिट रीसेट करें | बदल रीसेट करा |
| `imageEditor.tabsAriaLabel` | Editor tools | एडिटर टूल | एडिटर टूल |
| `imageEditor.tab.crop` | Crop | क्रॉप | क्रॉप |
| `imageEditor.tab.transform` | Transform | घुमाएँ / फ़्लिप | फिरवा / फ्लिप |
| `imageEditor.tab.adjust` | Adjust | एडजस्ट | अॅडजस्ट |
| `imageEditor.aspect.free` | Full | पूरा | पूर्ण |
| `imageEditor.crop.width` | Width | चौड़ाई | रुंदी |
| `imageEditor.crop.height` | Height | ऊँचाई | उंची |
| `imageEditor.crop.offsetX` | Horizontal offset | दाएँ-बाएँ स्थिति | डावी-उजवी स्थिती |
| `imageEditor.crop.offsetY` | Vertical offset | ऊपर-नीचे स्थिति | वर-खाली स्थिती |
| `imageEditor.transform.left` | Left | बाएँ | डावीकडे |
| `imageEditor.transform.right` | Right | दाएँ | उजवीकडे |
| `imageEditor.transform.flipH` | Flip H | आड़ा पलटें | आडवा पलटा |
| `imageEditor.transform.flipV` | Flip V | खड़ा पलटें | उभा पलटा |
| `imageEditor.adjust.brightness` | Brightness | ब्राइटनेस | ब्राइटनेस |
| `imageEditor.adjust.contrast` | Contrast | कॉन्ट्रास्ट | कॉन्ट्रास्ट |
| `imageEditor.adjust.grayscaleOn` | Grayscale: On | ग्रेस्केल: चालू | ग्रेस्केल: चालू |
| `imageEditor.adjust.grayscaleOff` | Grayscale: Off | ग्रेस्केल: बंद | ग्रेस्केल: बंद |
| `imageEditor.exportFormatLabel` | Export format | सेव फ़ॉर्मेट | सेव्ह फॉरमॅट |
| `imageEditor.exportFormatAriaLabel` | Export format | सेव फ़ॉर्मेट | सेव्ह फॉरमॅट |
| `imageEditor.statusApplying` | Applying edits… | बदलाव लागू हो रहे हैं… | बदल लागू होत आहेत… |
| `imageEditor.statusSaved` | Saved {width}×{height} | {width}×{height} में सेव हो गया | {width}×{height} मध्ये सेव्ह झाले |
| `imageEditor.actionSaving` | Saving… | सेव हो रहा है… | सेव्ह होत आहे… |
| `imageEditor.actionSave` | Save image | फ़ोटो सेव करें | फोटो सेव्ह करा |
| `imageEditor.download` | Download image | फ़ोटो डाउनलोड करें | फोटो डाउनलोड करा |
| `imageMetadata.title` | Image Metadata | इमेज मेटाडेटा (EXIF / GPS) | इमेज मेटाडेटा (EXIF / GPS) |
| `imageMetadata.description` | Inspect EXIF, camera, and GPS tags stored inside an image, then strip metadata by re-encoding through canvas. | फ़ोटो के अंदर छुपे EXIF, कैमरा और GPS टैग देखें, फिर कैनवास पर दोबारा एन्कोड करके मेटाडेटा हटाएँ। | फोटोमधील EXIF, कॅमेरा आणि GPS टॅग पहा, आणि कॅनव्हासद्वारे पुन्हा एन्कोड करून मेटाडेटा काढून टाका. |
| `imageMetadata.dropzone.choose` | Choose an image | फ़ोटो चुनें | फोटो निवडा |
| `imageMetadata.dropzone.replace` | Replace image | दूसरी फ़ोटो चुनें | दुसरा फोटो निवडा |
| `imageMetadata.dropzone.hint` | Supports EXIF inspection for JPG, PNG, and WebP | JPG, PNG और WebP फ़ोटो का EXIF चेक करता है | JPG, PNG आणि WebP फोटोमधील EXIF तपासते |
| `imageMetadata.loading` | Reading image metadata… | फ़ोटो का मेटाडेटा पढ़ा जा रहा है… | फोटोचा मेटाडेटा वाचत आहे… |
| `imageMetadata.detectedHeading` | Detected metadata | मिला हुआ मेटाडेटा | सापडलेला मेटाडेटा |
| `imageMetadata.gpsFound` | Location (GPS) found | लोकेशन (GPS) मिली | लोकेशन (GPS) सापडले |
| `imageMetadata.blocksFoundOne` | {count} metadata block found | {count} मेटाडेटा ब्लॉक मिला | {count} मेटाडेटा ब्लॉक सापडला |
| `imageMetadata.blocksFoundMany` | {count} metadata blocks found | {count} मेटाडेटा ब्लॉक मिले | {count} मेटाडेटा ब्लॉक सापडले |
| `imageMetadata.noChunksFound` | No EXIF or text chunks found | कोई EXIF या टेक्स्ट चंक नहीं मिला | कोणतेही EXIF किंवा टेक्स्ट चंक सापडले नाहीत |
| `imageMetadata.sectionsPrefix` | Sections: | सेक्शन: | विभाग: |
| `imageMetadata.noEntries` | No readable EXIF tags were found in this file. You can still re-encode it to strip any remaining hidden chunks. | इस फ़ाइल में कोई पढ़ने लायक EXIF टैग नहीं मिला। किसी भी छुपे हुए हिस्से को हटाने के लिए आप फिर भी इसे दोबारा एन्कोड कर सकते हैं। | या फाइलमध्ये कोणतेही वाचण्याजोगे EXIF टॅग सापडले नाहीत. कोणतेही लपलेले भाग काढण्यासाठी तुम्ही अजूनही फाइल पुन्हा एन्कोड करू शकता. |
| `imageMetadata.lastModifiedNote` | File system modified date: {date} (not embedded in the image). | फ़ाइल सिस्टम की बदली हुई तारीख़: {date} (यह फ़ोटो के अंदर सेव नहीं होती)। | फाइल सिस्टमची बदललेली तारीख: {date} (ही फोटोमध्ये सेव्ह केलेली नसते). |
| `imageMetadata.outputFormatLabel` | Output format for clean copy | साफ़ कॉपी का फ़ॉर्मेट | स्वच्छ कॉपीचा फॉरमॅट |
| `imageMetadata.outputFormatAriaLabel` | Output format | आउटपुट फ़ॉर्मेट | आउटपुट फॉरमॅट |
| `imageMetadata.qualityLabel` | Quality | क्वालिटी | क्वालिटी |
| `imageMetadata.howItWorks` | Removal works by drawing the image onto a browser canvas and re-encoding it. This strips EXIF, GPS, XMP, IPTC, and text chunks. Orientation is baked into the pixels, and lossy formats (JPG/WebP) re-compress slightly. | मेटाडेटा हटाने के लिए फ़ोटो को ब्राउज़र कैनवास पर बनाकर दोबारा एन्कोड किया जाता है। इससे EXIF, GPS, XMP, IPTC और टेक्स्ट चंक हट जाते हैं। फ़ोटो की दिशा (orientation) पिक्सल में फिक्स हो जाती है और JPG/WebP थोड़ा दोबारा कंप्रेस हो सकते हैं। | मेटाडेटा काढण्यासाठी फोटो ब्राउझर कॅनव्हासवर काढून पुन्हा एन्कोड केला जातो. यामुळे EXIF, GPS, XMP, IPTC आणि टेक्स्ट चंक निघून जातात. फोटोची दिशा (orientation) पिक्सेलमध्ये फिक्स होते आणि JPG/WebP थोडे पुन्हा कॉम्प्रेस होऊ शकतात. |
| `imageMetadata.statusReencoding` | Re-encoding image through canvas… | कैनवास से फ़ोटो दोबारा तैयार हो रही है… | कॅनव्हासद्वारे फोटो पुन्हा तयार होत आहे… |
| `imageMetadata.statusRemoved` | Metadata removed | मेटाडेटा हट गया | मेटाडेटा काढून टाकला |
| `imageMetadata.actionRemoving` | Removing metadata… | मेटाडेटा हट रहा है… | मेटाडेटा काढत आहे… |
| `imageMetadata.actionRemove` | Remove metadata & build copy | मेटाडेटा हटाएँ और कॉपी बनाएँ | मेटाडेटा काढा आणि कॉपी बनवा |
| `imageMetadata.cleanConfirm` | No EXIF, GPS, or text metadata blocks detected in the re-encoded copy. | दोबारा बनाई गई कॉपी में कोई EXIF, GPS या टेक्स्ट मेटाडेटा ब्लॉक नहीं मिला। | पुन्हा तयार केलेल्या कॉपीमध्ये कोणतेही EXIF, GPS किंवा टेक्स्ट मेटाडेटा ब्लॉक आढळले नाहीत. |
| `imageMetadata.remainingWarning` | Re-encoded copy still contains: {chunks}. | दोबारा बनाई गई कॉपी में अभी भी यह मौजूद है: {chunks}। | पुन्हा तयार केलेल्या कॉपीमध्ये अजूनही हे आहे: {chunks}. |
| `imageMetadata.downloadClean` | Download clean image | साफ़ फ़ोटो डाउनलोड करें | स्वच्छ फोटो डाउनलोड करा |
| `imageBlur.title` | Blur & Redact Image | फ़ोटो ब्लर व छुपाएँ (Blur & Redact) | फोटो ब्लर व लपवा (Blur & Redact) |
| `imageBlur.description` | Draw rectangles on a photo or screenshot to blur, pixelate, or cover areas with solid black directly in your browser. | फ़ोटो या स्क्रीनशॉट पर चौकोर बॉक्स खींचकर किसी हिस्से को ब्राउज़र में ही ब्लर, पिक्सलेट या काले रंग से ढक दें। | फोटो किंवा स्क्रीनशॉटवर चौकोन काढून काही भाग थेट ब्राउझरमध्येच ब्लर, पिक्सेलेट किंवा काळ्या रंगाने झाका. |
| `imageBlur.dropzone.choose` | Choose an image | फ़ोटो चुनें | फोटो निवडा |
| `imageBlur.dropzone.hint` | Supports JPG, PNG, WebP, and BMP. Stays completely on your device. | JPG, PNG, WebP और BMP सपोर्ट करता है। फ़ोटो पूरी तरह आपके डिवाइस पर ही रहती है। | JPG, PNG, WebP आणि BMP सपोर्ट करते. फोटो पूर्णपणे तुमच्या डिवाइसवरच राहतो. |
| `imageBlur.loadingPreview` | Loading image preview… | फ़ोटो का प्रीव्यू लोड हो रहा है… | फोटोचा प्रीव्ह्यू लोड होत आहे… |
| `imageBlur.securityNoteTitle` | Security note: | सुरक्षा नोट: | सुरक्षा टीप: |
| `imageBlur.securityNoteBefore` | Blur and pixelation are weaker than a solid black block for sensitive information—text or faces may sometimes be guessed or partially recovered. Use | संवेदनशील जानकारी के लिए ब्लर और पिक्सलेट, पूरी तरह काले बॉक्स से कमज़ोर होते हैं—कुछ टेक्स्ट या चेहरे का अंदाज़ा लगाया जा सकता है। पासवर्ड, ID, अकाउंट नंबर या गोपनीय जानकारी के लिए | संवेदनशील माहितीसाठी ब्लर आणि पिक्सेलेट हे पूर्ण काळ्या बॉक्सपेक्षा कमकुवत असतात—कधीकधी मजकूर किंवा चेहरा ओळखता येऊ शकतो. पासवर्ड, ID, खाते क्रमांक किंवा गोपनीय माहितीसाठी |
| `imageBlur.securityNoteBold` | Solid black | सॉलिड काला (Solid black) | सॉलिड काळा (Solid black) |
| `imageBlur.securityNoteAfter` | for passwords, IDs, account numbers, or confidential details. | इस्तेमाल करें। | वापरा. |
| `imageBlur.mode.blur` | Blur | ब्लर | ब्लर |
| `imageBlur.mode.blurDesc` | Soft Gaussian blur | हल्का गॉसियन ब्लर | हलका गॉसियन ब्लर |
| `imageBlur.mode.pixelate` | Pixelate | पिक्सलेट | पिक्सेलेट |
| `imageBlur.mode.pixelateDesc` | Mosaic blocks | मोज़ेक ब्लॉक | मोज़ेक ब्लॉक |
| `imageBlur.mode.black` | Solid black | सॉलिड काला | सॉलिड काळा |
| `imageBlur.mode.blackDesc` | Best for sensitive info | संवेदनशील जानकारी के लिए सबसे अच्छा | संवेदनशील माहितीसाठी सर्वोत्तम |
| `imageBlur.regionAria.blur` | Blurred region. Drag to move. | ब्लर किया गया हिस्सा। खिसकाने के लिए खींचें। | ब्लर केलेला भाग. हलवण्यासाठी ड्रॅग करा. |
| `imageBlur.regionAria.pixelate` | Pixelated region. Drag to move. | पिक्सलेट किया गया हिस्सा। खिसकाने के लिए खींचें। | पिक्सेलेट केलेला भाग. हलवण्यासाठी ड्रॅग करा. |
| `imageBlur.regionAria.black` | Solid black region. Drag to move. | सॉलिड काला हिस्सा। खिसकाने के लिए खींचें। | सॉलिड काळा भाग. हलवण्यासाठी ड्रॅग करा. |
| `imageBlur.undo` | Undo | पीछे जाएँ (Undo) | मागे जा (Undo) |
| `imageBlur.removeBox` | Remove box | बॉक्स हटाएँ | बॉक्स काढा |
| `imageBlur.clearAll` | Clear all | सब हटाएँ | सर्व काढा |
| `imageBlur.blockSizeLabel` | Block size | ब्लॉक साइज़ | ब्लॉक आकार |
| `imageBlur.blurStrengthLabel` | Blur strength | ब्लर की ताकत | ब्लर तीव्रता |
| `imageBlur.drawHint` | Drag on the image to draw a rectangle. Tap or drag any existing box to select or reposition it. | बॉक्स बनाने के लिए फ़ोटो पर खींचकर छोड़ें। किसी बॉक्स को चुनने या खिसकाने के लिए उस पर टैप या ड्रैग करें। | बॉक्स काढण्यासाठी फोटोवर ड्रॅग करून सोडा. कोणताही बॉक्स निवडण्यासाठी किंवा हलवण्यासाठी त्यावर टॅप किंवा ड्रॅग करा. |
| `imageBlur.areasMarkedOne` | {count} area marked | {count} हिस्सा चुना गया | {count} भाग निवडला |
| `imageBlur.areasMarkedMany` | {count} areas marked | {count} हिस्से चुने गए | {count} भाग निवडले |
| `imageBlur.weakEffectTip` | (consider Solid black for sensitive text). | (संवेदनशील टेक्स्ट के लिए सॉलिड काला चुनें)। | (संवेदनशील मजकुरासाठी सॉलिड काळा वापरा). |
| `imageBlur.canvasAriaLabel` | Image canvas. Drag to draw blur, pixelate, or solid black rectangles. | इमेज कैनवास। ब्लर, पिक्सलेट या सॉलिड काला बॉक्स बनाने के लिए खींचें। | इमेज कॅनव्हास. ब्लर, पिक्सेलेट किंवा सॉलिड काळा बॉक्स काढण्यासाठी ड्रॅग करा. |
| `imageBlur.originalSize` | Original size: {width} × {height} px | असली साइज़: {width} × {height} px | मूळ आकार: {width} × {height} px |
| `imageBlur.exportNote` | Export runs at full original resolution and strips EXIF metadata. | डाउनलोड पूरे असली रेज़ोल्यूशन पर होता है और EXIF मेटाडेटा हट जाता है। | डाउनलोड पूर्ण मूळ रेझोल्यूशनवर होते आणि EXIF मेटाडेटा काढला जातो. |
| `imageBlur.outputFormatLabel` | Output format | आउटपुट फ़ॉर्मेट | आउटपुट फॉरमॅट |
| `imageBlur.outputFilenameLabel` | Output filename | नई फ़ाइल का नाम | नवीन फाइलचे नाव |
| `imageBlur.outputFilenamePlaceholder` | image-blurred | image-blurred | image-blurred |
| `imageBlur.qualityLabel` | Quality: | क्वालिटी: | क्वालिटी: |
| `imageBlur.statusRendering` | Rendering full-resolution image locally… | फ़ोटो पूरे रेज़ोल्यूशन पर तैयार हो रही है… | फोटो पूर्ण रेझोल्यूशनवर तयार होत आहे… |
| `imageBlur.statusAppliedOne` | Applied 1 region and prepared image for download | 1 हिस्सा लागू हुआ और फ़ोटो डाउनलोड के लिए तैयार है | 1 भाग लागू झाला आणि फोटो डाउनलोडसाठी तयार आहे |
| `imageBlur.statusAppliedMany` | Applied {count} regions and prepared image for download | {count} हिस्से लागू हुए और फ़ोटो डाउनलोड के लिए तैयार है | {count} भाग लागू झाले आणि फोटो डाउनलोडसाठी तयार आहे |
| `imageBlur.actionProcessing` | Processing… | तैयार हो रहा है… | तयार होत आहे… |
| `imageBlur.actionApply` | Apply & download | लागू करें और डाउनलोड करें | लागू करा आणि डाउनलोड करा |
| `imageBlur.drawFirstHint` | Draw at least one rectangle on the image to enable download. | डाउनलोड चालू करने के लिए फ़ोटो पर कम से कम एक बॉक्स बनाएँ। | डाउनलोड सुरू करण्यासाठी फोटोवर किमान एक बॉक्स काढा. |
| `imageBlur.regionsAppliedOne` | {count} region applied | {count} हिस्सा लागू हुआ | {count} भाग लागू झाला |
| `imageBlur.regionsAppliedMany` | {count} regions applied | {count} हिस्से लागू हुए | {count} भाग लागू झाले |
| `imageBlur.downloadAgain` | Download again | दोबारा डाउनलोड करें | पुन्हा डाउनलोड करा |

## `utilities.ts` — ZIP, Word Counter & Age Calculator (96 keys)

| Key | English | Hindi (hi) | Marathi (mr) |
| --- | --- | --- | --- |
| `zipTool.title` | ZIP Create & Extract | ZIP बनाएँ व खोलें | ZIP बनवा व उघडा |
| `zipTool.description` | Create a ZIP archive from multiple files or open a ZIP to browse and download its files—entirely in your browser memory with no uploads. | कई फ़ाइलों से ZIP बनाएँ या किसी ZIP को खोलकर उसकी फ़ाइलें देखें व डाउनलोड करें—पूरी तरह आपके ब्राउज़र में, बिना अपलोड किए। | अनेक फाइलपासून ZIP बनवा किंवा कोणतीही ZIP उघडून त्यातील फाइल पहा व डाउनलोड करा—पूर्णपणे तुमच्या ब्राउझरमध्ये, अपलोड न करता. |
| `zipTool.encryptedNoticeTitle` | Password-protected ZIPs are not supported. | पासवर्ड वाली ZIP फ़ाइलें सपोर्ट नहीं होतीं। | पासवर्ड असलेल्या ZIP फाइल सपोर्ट होत नाहीत. |
| `zipTool.encryptedNoticeBody` | Only unencrypted standard ZIP files can be created or opened in browser memory. | ब्राउज़र मेमोरी में सिर्फ़ बिना पासवर्ड वाली सामान्य ZIP फ़ाइलें ही बनाई या खोली जा सकती हैं। | ब्राउझर मेमरीमध्ये फक्त पासवर्ड नसलेल्या सामान्य ZIP फाइलच बनवता किंवा उघडता येतात. |
| `zipTool.modeAriaLabel` | ZIP tool mode | ZIP टूल मोड | ZIP टूल मोड |
| `zipTool.mode.create` | Create ZIP | ZIP बनाएँ | ZIP बनवा |
| `zipTool.mode.open` | Open ZIP | ZIP खोलें | ZIP उघडा |
| `zipTool.create.dropzoneLabel` | Choose files to zip | ZIP बनाने के लिए फ़ाइलें चुनें | ZIP करण्यासाठी फाइल निवडा |
| `zipTool.create.dropzoneHint` | Select or drop multiple files of any type—they stay in your browser memory. | किसी भी तरह की कई फ़ाइलें चुनें या खींचकर छोड़ें—ये आपके ब्राउज़र में ही रहती हैं। | कोणत्याही प्रकारच्या अनेक फाइल निवडा किंवा ड्रॅग करून सोडा—त्या तुमच्या ब्राउझरमध्येच राहतात. |
| `zipTool.create.selectedOne` | {count} file selected | {count} फ़ाइल चुनी गई | {count} फाइल निवडली |
| `zipTool.create.selectedMany` | {count} files selected | {count} फ़ाइलें चुनी गईं | {count} फाइल निवडल्या |
| `zipTool.removeFileAria` | Remove {name} | {name} हटाएँ | {name} काढा |
| `zipTool.create.archiveNameLabel` | Archive filename | ZIP फ़ाइल का नाम | ZIP फाइलचे नाव |
| `zipTool.create.compressionLabel` | Compression | कंप्रेशन | कॉम्प्रेशन |
| `zipTool.create.compressionAriaLabel` | ZIP compression mode | ZIP कंप्रेशन मोड | ZIP कॉम्प्रेशन मोड |
| `zipTool.create.compressionDeflate` | Normal (Deflate) | सामान्य (Deflate) | सामान्य (Deflate) |
| `zipTool.create.compressionStore` | Store (Faster) | स्टोर (तेज़) | स्टोर (वेगवान) |
| `zipTool.create.errorWithReason` | Could not create ZIP: {reason} | ZIP नहीं बन सकी: {reason} | ZIP बनवता आली नाही: {reason} |
| `zipTool.create.errorGeneric` | Could not create ZIP in browser memory. | ब्राउज़र मेमोरी में ZIP नहीं बन सकी। | ब्राउझर मेमरीमध्ये ZIP बनवता आली नाही. |
| `zipTool.create.actionCreating` | Creating ZIP… {progress}% | ZIP बन रही है… {progress}% | ZIP बनवत आहे… {progress}% |
| `zipTool.create.actionCreate` | Create ZIP | ZIP बनाएँ | ZIP बनवा |
| `zipTool.create.download` | Download {name} | {name} डाउनलोड करें | {name} डाउनलोड करा |
| `zipTool.open.dropzoneLabel` | Choose a ZIP file to open | खोलने के लिए ZIP फ़ाइल चुनें | उघडण्यासाठी ZIP फाइल निवडा |
| `zipTool.open.dropzoneHint` | Inspect contents and download individual files locally in browser memory. | अंदर की फ़ाइलें देखें और अलग-अलग फ़ाइलें सीधे ब्राउज़र से डाउनलोड करें। | आतील फाइल पहा आणि वेगवेगळ्या फाइल थेट ब्राउझरमधून डाउनलोड करा. |
| `zipTool.open.reading` | Reading ZIP archive… | ZIP फ़ाइल पढ़ी जा रही है… | ZIP फाइल वाचत आहे… |
| `zipTool.open.errorEncrypted` | Could not open this ZIP. Password-protected or encrypted ZIP files are not supported. | यह ZIP नहीं खुल सकी। पासवर्ड लगी या एन्क्रिप्टेड ZIP फ़ाइलें सपोर्ट नहीं होतीं। | ही ZIP उघडता आली नाही. पासवर्ड असलेल्या किंवा एन्क्रिप्ट केलेल्या ZIP फाइल सपोर्ट होत नाहीत. |
| `zipTool.open.errorRead` | Could not read this ZIP file. It may be corrupted or use an unsupported format. | यह ZIP फ़ाइल पढ़ी नहीं जा सकी। शायद फ़ाइल खराब है या इसका फ़ॉर्मेट सपोर्ट नहीं है। | ही ZIP फाइल वाचता आली नाही. फाइल खराब असू शकते किंवा तिचा फॉरमॅट सपोर्ट नाही. |
| `zipTool.open.errorNotFound` | File “{name}” was not found inside the ZIP. | ZIP के अंदर “{name}” फ़ाइल नहीं मिली। | ZIP मध्ये “{name}” फाइल सापडली नाही. |
| `zipTool.open.errorExtractEncrypted` | Could not extract “{name}”. Password-protected ZIP files are not supported. | “{name}” निकाली नहीं जा सकी। पासवर्ड लगी ZIP फ़ाइलें सपोर्ट नहीं होतीं। | “{name}” काढता आली नाही. पासवर्ड असलेल्या ZIP फाइल सपोर्ट होत नाहीत. |
| `zipTool.open.errorExtract` | Could not extract “{name}”. | “{name}” निकाली नहीं जा सकी। | “{name}” काढता आली नाही. |
| `zipTool.open.empty` | This ZIP archive contains no files. | इस ZIP फ़ाइल में कोई फ़ाइल नहीं है। | या ZIP फाइलमध्ये कोणतीही फाइल नाही. |
| `zipTool.open.countOne` | {count} file inside archive | ZIP के अंदर {count} फ़ाइल | ZIP मध्ये {count} फाइल |
| `zipTool.open.countMany` | {count} files inside archive | ZIP के अंदर {count} फ़ाइलें | ZIP मध्ये {count} फाइल |
| `zipTool.open.clickToDownload` | Click any file to download | डाउनलोड करने के लिए किसी भी फ़ाइल पर क्लिक करें | डाउनलोड करण्यासाठी कोणत्याही फाइलवर क्लिक करा |
| `zipTool.open.saving` | Saving… | सेव हो रहा है… | सेव्ह होत आहे… |
| `zipTool.open.download` | Download | डाउनलोड | डाउनलोड |
| `wordCounter.title` | Word & Character Counter | शब्द और अक्षर गिनती (Word Counter) | शब्द आणि अक्षर मोजणी (Word Counter) |
| `wordCounter.description` | Count words, characters, sentences, and paragraphs, convert text case, clean up extra spaces, and check common form limits—all in your browser. | शब्द, अक्षर, वाक्य और पैराग्राफ़ गिनें, टेक्स्ट का केस बदलें, फालतू स्पेस हटाएँ और फ़ॉर्म की आम सीमाएँ जाँचें—सब ब्राउज़र में ही। | शब्द, अक्षरे, वाक्ये आणि परिच्छेद मोजा, मजकुराचा केस बदला, जादा स्पेस काढा आणि फॉर्मच्या सामान्य मर्यादा तपासा—सर्व ब्राउझरमध्येच. |
| `wordCounter.stat.words` | Words | शब्द | शब्द |
| `wordCounter.stat.characters` | Characters | अक्षर | अक्षरे |
| `wordCounter.stat.noSpaces` | No spaces | बिना स्पेस | स्पेसशिवाय |
| `wordCounter.stat.sentences` | Sentences | वाक्य | वाक्ये |
| `wordCounter.stat.paragraphs` | Paragraphs | पैराग्राफ़ | परिच्छेद |
| `wordCounter.stat.lines` | Lines | लाइनें | ओळी |
| `wordCounter.stat.readTime` | Read time | पढ़ने का समय | वाचण्याचा वेळ |
| `wordCounter.readTimeValue` | ~{minutes} min | ~{minutes} मिनट | ~{minutes} मिनिटे |
| `wordCounter.readTimeZero` | 0 min | 0 मिनट | 0 मिनिटे |
| `wordCounter.inputLabel` | Paste or type your text | अपना टेक्स्ट पेस्ट करें या लिखें | तुमचा मजकूर पेस्ट करा किंवा टाइप करा |
| `wordCounter.inputPlaceholder` | Paste your essay, application answer, caption, or note here… | अपना निबंध, आवेदन का जवाब, कैप्शन या नोट यहाँ पेस्ट करें… | तुमचा निबंध, अर्जाचे उत्तर, कॅप्शन किंवा नोंद येथे पेस्ट करा… |
| `wordCounter.action.uppercase` | UPPERCASE | UPPERCASE | UPPERCASE |
| `wordCounter.action.lowercase` | lowercase | lowercase | lowercase |
| `wordCounter.action.titleCase` | Title Case | Title Case | Title Case |
| `wordCounter.action.cleanSpaces` | Clean extra spaces | फालतू स्पेस हटाएँ | जादा स्पेस काढा |
| `wordCounter.action.copy` | Copy text | टेक्स्ट कॉपी करें | मजकूर कॉपी करा |
| `wordCounter.action.copied` | Copied | कॉपी हो गया | कॉपी झाले |
| `wordCounter.limitsHeading` | Common form limits | आम फ़ॉर्म सीमाएँ | सामान्य फॉर्म मर्यादा |
| `wordCounter.limit.seoTitle` | SEO title | SEO शीर्षक | SEO शीर्षक |
| `wordCounter.limit.metaDesc` | SMS / Meta description | SMS / Meta विवरण | SMS / Meta वर्णन |
| `wordCounter.limit.linkedinHeadline` | LinkedIn headline | LinkedIn हेडलाइन | LinkedIn हेडलाइन |
| `wordCounter.limit.xPost` | X / Twitter post | X / Twitter पोस्ट | X / Twitter पोस्ट |
| `wordCounter.limit.shortBio` | Short form / Bio | छोटा फ़ॉर्म / बायो | लहान फॉर्म / बायो |
| `wordCounter.limit.shortAnswer` | Short answer | छोटा उत्तर | थोडक्यात उत्तर |
| `wordCounter.limit.essay` | Statement / Essay | विवरण / निबंध | निवेदन / निबंध |
| `wordCounter.unit.chars` | chars | अक्षर | अक्षरे |
| `wordCounter.unit.words` | words | शब्द | शब्द |
| `wordCounter.overLimit` | {count} {unit} over limit | सीमा से {count} {unit} ज़्यादा | मर्यादेपेक्षा {count} {unit} जास्त |
| `wordCounter.remaining` | {count} {unit} remaining | {count} {unit} बाकी | {count} {unit} शिल्लक |
| `wordCounter.privacyNote` | Everything stays in your browser memory—no text is saved or sent anywhere. | सब कुछ आपके ब्राउज़र में ही रहता है—कोई भी टेक्स्ट सेव या कहीं भेजा नहीं जाता। | सर्व काही तुमच्या ब्राउझरमध्येच राहते—कोणताही मजकूर सेव्ह किंवा कुठेही पाठवला जात नाही. |
| `ageCalc.title` | Age Calculator | उम्र कैलकुलेटर (Age Calculator) | वय कॅल्क्युलेटर (Age Calculator) |
| `ageCalc.description` | Calculate exact age in years, months, and days on any cutoff date, with optional minimum and maximum age checks for exam or job forms. | किसी भी तारीख़ पर सही उम्र (साल, महीने, दिन) निकालें और परीक्षा या नौकरी फ़ॉर्म के लिए न्यूनतम व अधिकतम उम्र जाँचें। | कोणत्याही तारखेला अचूक वय (वर्षे, महिने, दिवस) काढा आणि परीक्षा किंवा नोकरी फॉर्मसाठी किमान व कमाल वयाची तपासणी करा. |
| `ageCalc.dobLabel` | Date of birth | जन्म तिथि | जन्मतारीख |
| `ageCalc.asOnLabel` | Age as on | इस तारीख़ तक उम्र | या तारखेपर्यंत वय |
| `ageCalc.today` | Today | आज | आज |
| `ageCalc.eligibilityHeading` | Optional exam / job age check (in years) | परीक्षा / नौकरी उम्र जाँच (वैकल्पिक, सालों में) | परीक्षा / नोकरी वय तपासणी (ऐच्छिक, वर्षांत) |
| `ageCalc.minAgeLabel` | Minimum age (years) | न्यूनतम उम्र (साल) | किमान वय (वर्षे) |
| `ageCalc.minAgePlaceholder` | e.g. 18 | जैसे 18 | उदा. 18 |
| `ageCalc.maxAgeLabel` | Maximum age (years) | अधिकतम उम्र (साल) | कमाल वय (वर्षे) |
| `ageCalc.maxAgePlaceholder` | e.g. 30 | जैसे 30 | उदा. 30 |
| `ageCalc.error.invalidDob` | Please enter a valid date of birth. | कृपया सही जन्म तिथि चुनें। | कृपया योग्य जन्मतारीख निवडा. |
| `ageCalc.error.invalidAsOn` | Please enter a valid “Age as on” date. | कृपया “इस तारीख़ तक उम्र” में सही तारीख़ चुनें। | कृपया “या तारखेपर्यंत वय” मध्ये योग्य तारीख निवडा. |
| `ageCalc.error.asOnBeforeDob` | “Age as on” date must be on or after the date of birth. | “इस तारीख़ तक उम्र” की तारीख़ जन्म तिथि के बराबर या उसके बाद की होनी चाहिए। | “या तारखेपर्यंत वय” ही तारीख जन्मतारखेएवढी किंवा त्यानंतरची असावी. |
| `ageCalc.eligibility.invalidYears` | Enter valid non-negative years for minimum and maximum age. | न्यूनतम और अधिकतम उम्र के लिए सही धनात्मक संख्या लिखें। | किमान आणि कमाल वयासाठी योग्य धन संख्या टाका. |
| `ageCalc.eligibility.minGreaterThanMax` | Minimum age cannot be greater than maximum age. | न्यूनतम उम्र अधिकतम उम्र से ज़्यादा नहीं हो सकती। | किमान वय कमाल वयापेक्षा जास्त असू शकत नाही. |
| `ageCalc.eligibility.belowMin` | Below minimum age ({years} years). | न्यूनतम उम्र ({years} साल) से कम है। | किमान वयापेक्षा ({years} वर्षे) कमी आहे. |
| `ageCalc.eligibility.aboveMax` | Above maximum age ({years} years). | अधिकतम उम्र ({years} साल) से ज़्यादा है। | कमाल वयापेक्षा ({years} वर्षे) जास्त आहे. |
| `ageCalc.eligibility.pass` | Meets the entered age limit. | दर्ज उम्र सीमा के अंदर है। | दिलेल्या वयोमर्यादेत बसते. |
| `ageCalc.result.years` | Years | साल | वर्षे |
| `ageCalc.result.months` | Months | महीने | महिने |
| `ageCalc.result.days` | Days | दिन | दिवस |
| `ageCalc.totalMonths` | Total months: {count} | कुल महीने: {count} | एकूण महिने: {count} |
| `ageCalc.totalWeeksOne` | Total weeks: {weeks} weeks, {days} day | कुल सप्ताह: {weeks} सप्ताह, {days} दिन | एकूण आठवडे: {weeks} आठवडे, {days} दिवस |
| `ageCalc.totalWeeksMany` | Total weeks: {weeks} weeks, {days} days | कुल सप्ताह: {weeks} सप्ताह, {days} दिन | एकूण आठवडे: {weeks} आठवडे, {days} दिवस |
| `ageCalc.totalDays` | Total days: {count} | कुल दिन: {count} | एकूण दिवस: {count} |
| `ageCalc.leapDayNotice` | Leap-year date of birth (29 February) detected. Month and day differences use exact calendar days for each month and year. | लीप वर्ष की जन्म तिथि (29 फ़रवरी) मिली। महीने और दिन की गणना हर महीने और साल के सही दिनों से की गई है। | लीप वर्षातील जन्मतारीख (29 फेब्रुवारी) आढळली. महिने व दिवसांचा फरक प्रत्येक महिन्याच्या व वर्षाच्या अचूक दिवसांनुसार काढला आहे. |
| `ageCalc.disclaimerTitle` | Always check the official notification. | हमेशा आधिकारिक नोटिफ़िकेशन ज़रूर जाँचें। | नेहमी अधिकृत अधिसूचना तपासा. |
| `ageCalc.disclaimerBody` | Rules for cutoff dates, leap-day birthdays, and category age relaxations vary by exam or employer. | कट-ऑफ़ तारीख़, लीप-डे जन्मदिन और श्रेणी के हिसाब से उम्र में छूट के नियम हर परीक्षा या संस्था में अलग हो सकते हैं। | कट-ऑफ तारीख, लीप-डे वाढदिवस आणि प्रवर्गनिहाय वयोमर्यादा सवलतीचे नियम परीक्षा किंवा संस्थेनुसार वेगळे असू शकतात. |

## `developer.ts` — JSON Formatter & Validator (25 keys)

| Key | English | Hindi (hi) | Marathi (mr) |
| --- | --- | --- | --- |
| `jsonFormatter.title` | JSON Formatter & Validator | JSON फ़ॉर्मेटर और वैलिडेटर | JSON फॉरमॅटर आणि व्हॅलिडेटर |
| `jsonFormatter.description` | Format, minify, and validate JSON locally with exact error line and column numbers, optional key sorting, and copy or download. Uses JSON.parse only. | लाइन और कॉलम नंबर के साथ JSON को फ़ॉर्मेट, मिनिफ़ाई और वैलिडेट करें, ज़रूरत हो तो की (keys) सॉर्ट करें और कॉपी या डाउनलोड करें। सिर्फ़ JSON.parse का उपयोग करता है। | लाइन आणि कॉलम क्रमांकासह JSON फॉरमॅट, मिनिफाय आणि व्हॅलिडेट करा, हवे असल्यास की (keys) सॉर्ट करा आणि कॉपी किंवा डाउनलोड करा. फक्त JSON.parse वापरते. |
| `jsonFormatter.largeWarning` | Large JSON input ({size}). Formatting, sorting keys, or rendering very large JSON may be slow on phones. | बड़ा JSON इनपुट ({size})। बहुत बड़े JSON को फ़ॉर्मेट, सॉर्ट या दिखाने में फ़ोन पर समय लग सकता है। | मोठा JSON इनपुट ({size}). खूप मोठा JSON फॉरमॅट, सॉर्ट किंवा दाखवण्यासाठी फोनवर वेळ लागू शकतो. |
| `jsonFormatter.inputLabel` | JSON input | JSON इनपुट | JSON इनपुट |
| `jsonFormatter.action.format` | Format | फ़ॉर्मेट | फॉरमॅट |
| `jsonFormatter.action.minify` | Minify | मिनिफ़ाई | मिनिफाय |
| `jsonFormatter.action.validate` | Validate | वैलिडेट | व्हॅलिडेट |
| `jsonFormatter.indentLabel` | Indent | इंडेंट | इंडेंट |
| `jsonFormatter.indent.two` | 2 spaces | 2 स्पेस | 2 स्पेस |
| `jsonFormatter.indent.four` | 4 spaces | 4 स्पेस | 4 स्पेस |
| `jsonFormatter.indent.tab` | Tab | टैब | टॅब |
| `jsonFormatter.sortKeysLabel` | Sort keys (A–Z) | की सॉर्ट करें (A–Z) | की सॉर्ट करा (A–Z) |
| `jsonFormatter.status.valid` | Valid JSON. | सही JSON है। | योग्य JSON आहे. |
| `jsonFormatter.status.validFormatted` | Valid JSON — formatted. | सही JSON — फ़ॉर्मेट हो गया। | योग्य JSON — फॉरमॅट झाले. |
| `jsonFormatter.status.validFormattedSorted` | Valid JSON — formatted with sorted keys. | सही JSON — की सॉर्ट करके फ़ॉर्मेट हो गया। | योग्य JSON — की सॉर्ट करून फॉरमॅट झाले. |
| `jsonFormatter.status.validMinified` | Valid JSON — minified. | सही JSON — मिनिफ़ाई हो गया। | योग्य JSON — मिनिफाय झाले. |
| `jsonFormatter.status.validMinifiedSorted` | Valid JSON — minified with sorted keys. | सही JSON — की सॉर्ट करके मिनिफ़ाई हो गया। | योग्य JSON — की सॉर्ट करून मिनिफाय झाले. |
| `jsonFormatter.status.invalid` | Invalid JSON | ग़लत JSON | चुकीचा JSON |
| `jsonFormatter.status.invalidLine` | Invalid JSON (line {line}) | ग़लत JSON (लाइन {line}) | चुकीचा JSON (लाइन {line}) |
| `jsonFormatter.status.invalidLineCol` | Invalid JSON (line {line}, column {col}) | ग़लत JSON (लाइन {line}, कॉलम {col}) | चुकीचा JSON (लाइन {line}, कॉलम {col}) |
| `jsonFormatter.status.invalidFallback` | Invalid JSON. | ग़लत JSON। | चुकीचा JSON. |
| `jsonFormatter.outputLabel` | Output | आउटपुट | आउटपुट |
| `jsonFormatter.action.copy` | Copy | कॉपी करें | कॉपी करा |
| `jsonFormatter.action.copied` | Copied | कॉपी हो गया | कॉपी झाले |
| `jsonFormatter.download` | Download .json | .json डाउनलोड करें | .json डाउनलोड करा |
