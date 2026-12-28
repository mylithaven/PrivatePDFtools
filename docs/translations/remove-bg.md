# Remove Background — Hindi & Marathi Draft Tables

Draft reference per `TR-2`, `TR-3`, `TR-4`, and `TR-5` for the new keys added from `src/features/image/ImageRemoveBgTool.tsx` and `src/features/image/removeBg/*`.

Until review completes, `src/i18n/dicts/hi/ocrAndBg.ts` and `src/i18n/dicts/mr/ocrAndBg.ts` keep English fallback text for these keys (`TR-9`). Existing reviewed `removeBg.*` keys (reused for `Removing background…`, `Checking local model cache…`, `Downloading…`, `Cancel`, and `Download cancelled.`) are already loaded and unchanged.

Consistent terminology (`TR-4`, `TR-5`):
- `Reset` = `रीसेट` (`hi` & `mr`)
- `Background` = `बैकग्राउंड` (`hi`), `बॅकग्राउंड` (`mr`)
- `Device` = `डिवाइस` (`hi` & `mr`)
- Unchanged terms: `AI`, `PNG`, `Cache API`, placeholders (`{device}`, `{size}`), and punctuation.

| Key | English | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `removeBg.screenTitle` | Remove Portrait Background | पोर्ट्रेट का बैकग्राउंड हटाएँ | पोर्ट्रेटचा बॅकग्राउंड काढा |
| `removeBg.screenDescription` | Extract subjects from portraits locally in your browser with AI. No uploads. | बिना अपलोड के AI से अपने ब्राउज़र में ही पोर्ट्रेट फ़ोटो से व्यक्ति को अलग करें। | अपलोड न करता AI ने तुमच्या ब्राउझरमध्येच पोर्ट्रेट फोटोमधून व्यक्ती वेगळी करा. |
| `removeBg.actionRemoveLabel` | Remove Background | बैकग्राउंड हटाएँ | बॅकग्राउंड काढा |
| `removeBg.downloadModelFirst` | Download model above first | पहले ऊपर दिया मॉडल डाउनलोड करें | आधी वर दिलेले मॉडेल डाउनलोड करा |
| `removeBg.modelCardTitle` | Local AI Background Removal ({device}) | लोकल AI बैकग्राउंड हटाना ({device}) | लोकल AI बॅकग्राउंड काढणे ({device}) |
| `removeBg.modelCardReadyDesc` | AI model is cached locally in browser storage and ready offline. | AI मॉडल आपके ब्राउज़र स्टोरेज में सेव है और ऑफ़लाइन के लिए तैयार है। | AI मॉडेल तुमच्या ब्राउझर स्टोरेजमध्ये सेव्ह आहे आणि ऑफलाइनसाठी तयार आहे. |
| `removeBg.modelCardDownloadDesc` | Model download required (~{size} once). Files never leave your device. | एक बार मॉडल डाउनलोड करना होगा (~{size})। फ़ाइलें आपके डिवाइस से बाहर नहीं जातीं। | एकदाच मॉडेल डाउनलोड करावे लागेल (~{size}). फाइल्स तुमच्या डिवाइसच्या बाहेर जात नाहीत. |
| `removeBg.checkingShort` | Checking… | जाँचा जा रहा है… | तपासत आहे… |
| `removeBg.modelReadyBadge` | Model Ready | मॉडल तैयार है | मॉडेल तयार आहे |
| `removeBg.resetCache` | Reset Cache | कैश रीसेट करें | कॅश रीसेट करा |
| `removeBg.downloadModelBtn` | Download Model (~{size}) | मॉडल डाउनलोड करें (~{size}) | मॉडेल डाउनलोड करा (~{size}) |
| `removeBg.cacheUnavailableShort` | Cache API not available in private browsing | प्राइवेट ब्राउज़िंग में Cache API उपलब्ध नहीं है | प्रायव्हेट ब्राउझिंगमध्ये Cache API उपलब्ध नाही |
| `removeBg.originalPhotoHeading` | Original Photo | असली फ़ोटो | मूळ फोटो |
| `removeBg.originalImgAlt` | Original | असली फ़ोटो | मूळ फोटो |
| `removeBg.transparentResultHeading` | Transparent Result (PNG) | पारदर्शी नतीजा (PNG) | पारदर्शक परिणाम (PNG) |
| `removeBg.outputImgAlt` | Background Removed | बैकग्राउंड हटाया हुआ | बॅकग्राउंड काढलेला |
| `removeBg.resultPlaceholder` | Processing result will appear here… | तैयार नतीजा यहाँ दिखेगा… | तयार परिणाम इथे दिसेल… |
| `removeBg.downloadTransparentPng` | Download Transparent PNG | पारदर्शी PNG डाउनलोड करें | पारदर्शक PNG डाउनलोड करा |
| `removeBg.statusLoadingModel` | Loading background removal model… | बैकग्राउंड हटाने वाला मॉडल लोड हो रहा है… | बॅकग्राउंड काढणारे मॉडेल लोड होत आहे… |
| `removeBg.statusRemovedSuccess` | Background removed successfully. | बैकग्राउंड सफलतापूर्वक हट गया। | बॅकग्राउंड यशस्वीपणे निघाला. |
