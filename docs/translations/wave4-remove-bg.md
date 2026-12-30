# Wave 4 — Remove Background (multi-image queue)

Pending Hindi (`hi`) and Marathi (`mr`) translation drafts for `/image/remove-background`.
Do NOT load into `src/i18n/dicts/{hi,mr}/ocrAndBg.ts` until reviewed.

## New keys

| Key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `removeBg.phoneSlowWarning` | Running background removal on multiple photos can be slow and use a lot of memory on phones. Images are resized to at most 1024 px and processed one at a time. | कई फ़ोटो से बैकग्राउंड हटाना फ़ोन पर धीमा चल सकता है और ज़्यादा मेमोरी ले सकता है। फ़ोटो को अधिकतम 1024 px तक छोटा करके एक-एक कर प्रोसेस किया जाता है। | अनेक फोटोचा बॅकग्राउंड काढणे फोनवर हळू चालू शकते आणि जास्त मेमरी वापरू शकते. फोटो जास्तीत जास्त 1024 px पर्यंत लहान करून एक-एक करून प्रोसेस केले जातात. |
| `removeBg.dropzone.chooseMany` | Choose portrait photos (up to {max}) | पोर्ट्रेट फ़ोटो चुनें (अधिकतम {max}) | पोर्ट्रेट फोटो निवडा (कमाल {max}) |
| `removeBg.dropzone.addMore` | Add more photos | और फ़ोटो जोड़ें | आणखी फोटो जोडा |
| `removeBg.dropzone.hintMany` | JPG, PNG, WebP, or BMP. Up to {max} photos processed one at a time locally. | JPG, PNG, WebP या BMP। अधिकतम {max} फ़ोटो आपके डिवाइस पर एक-एक करके प्रोसेस होती हैं। | JPG, PNG, WebP किंवा BMP. कमाल {max} फोटो तुमच्या डिवाइसवर एक-एक करून प्रोसेस होतात. |
| `removeBg.batchLimitNotice` | Only the first {max} photos are kept per run. {skipped} extra photo(s) were skipped to stay within device memory. | एक बार में सिर्फ़ पहली {max} फ़ोटो रखी जाती हैं। डिवाइस मेमोरी बचाने के लिए {skipped} अतिरिक्त फ़ोटो छोड़ दी गईं। | एका वेळी फक्त पहिले {max} फोटो ठेवले जातात. डिवाइसची मेमरी वाचवण्यासाठी {skipped} जास्तीचे फोटो वगळले आहेत. |
| `removeBg.removeAria` | Remove {name} | {name} हटाएँ | {name} काढा |
| `removeBg.statusPending` | Ready | तैयार | तयार |
| `removeBg.statusProcessing` | Removing… | हट रहा है… | काढत आहे… |
| `removeBg.statusDoneShort` | Done | पूरा हुआ | पूर्ण झाले |
| `removeBg.statusFailed` | Failed | विफल | अयशस्वी |
| `removeBg.statusImageStep` | Photo {done} of {total} — {step} | फ़ोटो {done} / {total} — {step} | फोटो {done} / {total} — {step} |
| `removeBg.actionRemoveMany` | Remove Backgrounds ({count} photos) | बैकग्राउंड हटाएँ ({count} फ़ोटो) | बॅकग्राउंड काढा ({count} फोटो) |
| `removeBg.statusBatchReady` | Removed backgrounds from {count} photos — ready as ZIP or separate PNGs | {count} फ़ोटो से बैकग्राउंड हट गया — ZIP या अलग PNG डाउनलोड के लिए तैयार | {count} फोटोचा बॅकग्राउंड निघाला — ZIP किंवा वेगळ्या PNG डाउनलोडसाठी तयार |
| `removeBg.statusPartialReady` | Removed backgrounds from {succeeded} of {total} photos | {total} में से {succeeded} फ़ोटो का बैकग्राउंड हट गया | {total} पैकी {succeeded} फोटोचा बॅकग्राउंड निघाला |
| `removeBg.errorAllFailed` | Could not remove the background from any of the selected photos. | चुनी गई किसी भी फ़ोटो का बैकग्राउंड नहीं हटाया जा सका। | निवडलेल्या कोणत्याही फोटोचा बॅकग्राउंड काढता आला नाही. |
| `removeBg.batchFilesLabel` | transparent PNGs | पारदर्शी PNG | पारदर्शक PNG |
| `removeBg.previewAltItem` | Preview of {name} | {name} का प्रीव्यू | {name} चा प्रिव्ह्यू |
| `removeBg.outputFilenameHint` | Output resized to max {maxPx} px · background processing stops when finished or cancelled to free memory. | नतीजा अधिकतम {maxPx} px तक — मेमोरी खाली करने के लिए काम पूरा या रद्द होते ही बैकग्राउंड प्रोसेसिंग बंद हो जाती है। | परिणाम जास्तीत जास्त {maxPx} px — मेमरी रिकामी करण्यासाठी काम पूर्ण किंवा रद्द झाल्यावर बॅकग्राउंड प्रक्रिया थांबते. |
