# Wave 3 Step 3 (`/pdf/lock` & `/pdf/unlock`) — Hindi & Marathi Drafts (For Review)

Draft translation table per `TR-2`, `TR-3`, `TR-4`, and `TR-5`.

> **Loaded after review (`TR-2`)** into `src/i18n/dicts/{hi,mr}/pdfSecuritySign.ts` with the requested fix for `unlockPdf.sharedPasswordLabel`. Updated `routeMeta` EN copy in `src/routeMeta/pdf/secure.ts` still awaits Hindi and Marathi SEO review.

---

## Lock PDF (`src/i18n/dicts/{en,hi,mr}/pdfSecuritySign.ts`)

| key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `lockPdf.description` | Add 256-bit AES password protection to one or more PDFs locally in your browser—selectable text and original layout stay intact. | ब्राउज़र में ही एक या ज़्यादा PDF पर 256-bit AES पासवर्ड लगाएँ — लिखा हुआ टेक्स्ट और मूल लेआउट सुरक्षित रहते हैं। | ब्राउझरमध्येच एक किंवा अनेक PDF ला 256-bit AES पासवर्ड लावा — निवडता येणारा मजकूर आणि मूळ मांडणी तशीच राहते। |
| `lockPdf.dropzone.choose` | Choose PDF files to lock | लॉक करने के लिए PDF चुनें | लॉक करण्यासाठी PDF निवडा |
| `lockPdf.dropzone.addMore` | Add more PDFs | और PDF जोड़ें | आणखी PDF जोडा |
| `lockPdf.dropzone.hint` | Tap to browse or drag and drop one or more PDFs (no uploads) | एक या ज़्यादा PDF चुनने के लिए टैप करें या खींचकर छोड़ें (कोई अपलोड नहीं) | एक किंवा अनेक PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा (अपलोड नाही) |
| `lockPdf.removeAria` | Remove {name} | हटाएँ: {name} | काढा: {name} |
| `lockPdf.currentPasswordVerified` | Unlocked for re-locking | नया पासवर्ड लगाने के लिए तैयार | नवीन पासवर्ड लावण्यासाठी तयार |
| `lockPdf.statusItemLocked` | Locked | लॉक हो गई | लॉक केले |
| `lockPdf.perFileCurrentPasswordNote` | Enter this PDF’s current password to unlock it in memory before applying the new lock. | नया लॉक लगाने से पहले इस PDF को सिर्फ़ मेमोरी में अनलॉक करने के लिए इसका मौजूदा पासवर्ड डालें। | नवीन लॉक लावण्यापूर्वी ही PDF फक्त मेमोरीमध्ये अनलॉक करण्यासाठी तिचा सध्याचा पासवर्ड टाका. |
| `lockPdf.actionLockMany` | Lock {count} PDFs | {count} PDF लॉक करें | {count} PDF लॉक करा |
| `lockPdf.statusSingleReady` | PDF locked and ready to download | PDF लॉक हो गई और डाउनलोड के लिए तैयार है | PDF लॉक झाली आणि डाउनलोडसाठी तयार आहे |
| `lockPdf.statusBatchReady` | Locked {count} PDFs — ready as ZIP or separate downloads | {count} PDF लॉक हो गईं — ZIP या अलग-अलग डाउनलोड के लिए तैयार | {count} PDF लॉक झाल्या — ZIP किंवा स्वतंत्र डाउनलोडसाठी तयार |
| `lockPdf.batchLockedLabel` | locked PDFs | लॉक की गई PDF | लॉक केलेल्या PDF |
| `lockPdf.batchNoneLocked` | Could not lock any PDFs. Check per-file errors or passwords above. | कोई भी PDF लॉक नहीं हो सकी। ऊपर हर फ़ाइल की गड़बड़ी या पासवर्ड जाँचें। | कोणतीही PDF लॉक होऊ शकली नाही. वरील प्रत्येक फाइलची चूक किंवा पासवर्ड तपासा. |

---

## Unlock PDF (`src/i18n/dicts/{en,hi,mr}/pdfSecuritySign.ts`)

| key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `unlockPdf.description` | Remove password protection from one or more PDFs you own and know the password for—losslessly in your browser with selectable text preserved. | अपनी एक या ज़्यादा PDF जिनका पासवर्ड आपके पास है, उनका पासवर्ड लॉसलेस तरीके से ब्राउज़र में हटाएँ — टेक्स्ट सिलेक्ट करने लायक बना रहता है। | तुमच्या मालकीच्या आणि पासवर्ड माहित असलेल्या एक किंवा अनेक PDF चा पासवर्ड लॉसलेस पद्धतीने ब्राउझरमध्ये काढा — मजकूर निवडण्याजोगा राहतो. |
| `unlockPdf.dropzone.choose` | Choose password-protected PDFs | पासवर्ड वाली PDF चुनें | पासवर्ड असलेली PDF निवडा |
| `unlockPdf.dropzone.addMore` | Add more PDFs | और PDF जोड़ें | आणखी PDF जोडा |
| `unlockPdf.dropzone.hint` | Tap to browse or drag and drop one or more PDFs (no uploads) | एक या ज़्यादा PDF चुनने के लिए टैप करें या खींचकर छोड़ें (कोई अपलोड नहीं) | एक किंवा अनेक PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा (अपलोड नाही) |
| `unlockPdf.removeAria` | Remove {name} | हटाएँ: {name} | काढा: {name} |
| `unlockPdf.statusItemUnlocked` | Unlocked | अनलॉक हो गई | अनलॉक झाली |
| `unlockPdf.ownPasswordButton` | Own password | अलग पासवर्ड | वेगळा पासवर्ड |
| `unlockPdf.perFilePasswordNote` | Enter this PDF’s own password. Used only in browser memory and never stored. | इस PDF का अपना पासवर्ड डालें। यह सिर्फ़ ब्राउज़र मेमोरी में इस्तेमाल होता है और कभी सेव नहीं होता। | या PDF चा स्वतःचा पासवर्ड टाका. फक्त ब्राउझर मेमरीमध्ये वापरला जातो आणि कधीही सेव्ह होत नाही. |
| `unlockPdf.sharedPasswordLabel` | Shared PDF password | सभी PDF के लिए एक पासवर्ड | सर्व PDF साठी एकच पासवर्ड |
| `unlockPdf.sharedPasswordHint` | Applied to all selected PDFs and cleared automatically after unlocking. Files with a different password will ask inline. | चुनी गई सभी PDF पर लागू होगा और अनलॉक होने के बाद अपने-आप साफ़ हो जाएगा। अलग पासवर्ड वाली फ़ाइलें वहीं पासवर्ड पूछेंगी। | निवडलेल्या सर्व PDF साठी वापरला जाईल आणि अनलॉक झाल्यावर आपोआप साफ होईल. वेगळा पासवर्ड असलेल्या फाइल्स तेथेच पासवर्ड विचारतील. |
| `unlockPdf.actionUnlockMany` | Unlock {count} PDFs | {count} PDF अनलॉक करें | {count} PDF अनलॉक करा |
| `unlockPdf.statusSingleReady` | PDF unlocked and ready to download | PDF अनलॉक हो गई और डाउनलोड के लिए तैयार है | PDF अनलॉक झाली आणि डाउनलोडसाठी तयार आहे |
| `unlockPdf.statusBatchReady` | Unlocked {count} PDFs — ready as ZIP or separate downloads | {count} PDF अनलॉक हो गईं — ZIP या अलग-अलग डाउनलोड के लिए तैयार | {count} PDF अनलॉक झाल्या — ZIP किंवा स्वतंत्र डाउनलोडसाठी तयार |
| `unlockPdf.statusPartialReady` | Unlocked {done} of {total} PDFs — enter remaining per-file passwords above. | {total} में से {done} PDF अनलॉक हो गईं — बाकी फ़ाइलों के पासवर्ड ऊपर डालें। | {total} पैकी {done} PDF अनलॉक झाल्या — उर्वरित फाइल्सचे पासवर्ड वर टाका. |
| `unlockPdf.batchUnlockedLabel` | unlocked PDFs | अनलॉक की गई PDF | अनलॉक केलेल्या PDF |
| `unlockPdf.batchNoneUnlocked` | Could not unlock any PDFs. Check the password or enter per-file passwords above. | कोई भी PDF अनलॉक नहीं हो सकी। पासवर्ड जाँचें या ऊपर हर फ़ाइल का पासवर्ड डालें। | कोणतीही PDF अनलॉक होऊ शकली नाही. पासवर्ड तपासा किंवा वर प्रत्येक फाइलचा पासवर्ड टाका. |
