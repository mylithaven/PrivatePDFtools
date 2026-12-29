# Wave 5 — Lock & Unlock File (multi-file queue)

Pending Hindi (`hi`) and Marathi (`mr`) translation drafts for `/private/lock-file` (file mode only; text mode unchanged).
Do NOT load into `src/i18n/dicts/{hi,mr}/privateLockAndEmail.ts` until reviewed.

## New keys

| Key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `lockFile.dropzone.chooseLockMany` | Choose files to lock | लॉक करने के लिए फ़ाइलें चुनें | लॉक करण्यासाठी फाइल्स निवडा |
| `lockFile.dropzone.chooseUnlockMany` | Choose .locked files to unlock | अनलॉक करने के लिए .locked फ़ाइलें चुनें | अनलॉक करण्यासाठी .locked फाइल्स निवडा |
| `lockFile.dropzone.addMore` | Add more files | और फ़ाइलें जोड़ें | आणखी फाइल्स जोडा |
| `lockFile.dropzone.hintLockMany` | PDF, Word, Excel, images, ZIP, text, or any file · Each file gets a fresh salt & IV · No uploads | PDF, Word, Excel, फ़ोटो, ZIP, टेक्स्ट या कोई भी फ़ाइल · हर फ़ाइल को नया सॉल्ट व IV मिलता है · कोई अपलोड नहीं | PDF, Word, Excel, फोटो, ZIP, मजकूर किंवा कोणतीही फाइल · प्रत्येक फाइलला नवीन सॉल्ट व IV मिळतो · अपलोड नाही |
| `lockFile.dropzone.hintUnlockMany` | Drop one or more .locked files to restore their original names and contents | मूल नाम और सामग्री वापस पाने के लिए एक या अधिक .locked फ़ाइलें छोड़ें | मूळ नावे आणि मजकूर परत मिळवण्यासाठी एक किंवा जास्त .locked फाइल्स सोडा |
| `lockFile.removeAria` | Remove {name} | {name} हटाएँ | {name} काढा |
| `lockFile.statusPending` | Ready | तैयार | तयार |
| `lockFile.statusProcessing` | Processing… | प्रोसेस हो रहा है… | प्रोसेस होत आहे… |
| `lockFile.statusDone` | Done | पूरा हुआ | पूर्ण झाले |
| `lockFile.statusFailed` | Failed | विफल | अयशस्वी |
| `lockFile.statusFileStep` | File {done} of {total} — {step} | फ़ाइल {done} / {total} — {step} | फाइल {done} / {total} — {step} |
| `lockFile.action.lockMany` | Lock {count} files | {count} फ़ाइलें लॉक करें | {count} फाइल्स लॉक करा |
| `lockFile.action.unlockMany` | Unlock {count} files | {count} फ़ाइलें अनलॉक करें | {count} फाइल्स अनलॉक करा |
| `lockFile.cancel` | Cancel | रद्द करें | रद्द करा |
| `lockFile.fields.sharedLockHint` | One passphrase locks every file in the queue using a fresh random salt and IV per file. Held only in memory. | एक ही पासफ़्रेज़ हर फ़ाइल को अलग रैंडम सॉल्ट और IV से लॉक करता है। पासफ़्रेज़ सिर्फ़ मेमोरी में रहता है। | एकाच पासफ्रेजने प्रत्येक फाइल वेगळ्या रँडम सॉल्ट आणि IV ने लॉक होते. पासफ्रेज फक्त मेमरीमध्ये राहतो. |
| `lockFile.fields.sharedUnlockHint` | One passphrase is tried for each .locked file in memory. Original names and types are restored after unlocking. | हर .locked फ़ाइल पर यही पासफ़्रेज़ मेमोरी में आज़माया जाता है। अनलॉक के बाद मूल नाम और प्रकार वापस मिल जाते हैं। | प्रत्येक .locked फाइलसाठी हा पासफ्रेज मेमरीमध्ये तपासला जातो. अनलॉक झाल्यावर मूळ नावे आणि प्रकार परत मिळतात. |
| `lockFile.fields.lostWarningBanner` | If you forget this passphrase, nothing can recover locked files. | यदि आप यह पासफ़्रेज़ भूल जाते हैं, तो लॉक की गई फ़ाइलों को कुछ भी वापस नहीं ला सकता। | तुम्ही हा पासफ्रेज विसरलात, तर लॉक केलेल्या फाइल्स काहीही परत मिळवू शकत नाही. |
| `lockFile.statusBatchLocked` | Locked {count} files — ready as ZIP or separate downloads | {count} फ़ाइलें लॉक हो गईं — ZIP या अलग डाउनलोड के लिए तैयार | {count} फाइल्स लॉक झाल्या — ZIP किंवा वेगळ्या डाउनलोडसाठी तयार |
| `lockFile.statusBatchUnlocked` | Unlocked {count} files — original names restored | {count} फ़ाइलें अनलॉक हो गईं — मूल नाम वापस आ गए | {count} फाइल्स अनलॉक झाल्या — मूळ नावे परत आली |
| `lockFile.statusPartialLocked` | Locked {succeeded} of {total} files | {total} में से {succeeded} फ़ाइलें लॉक हुईं | {total} पैकी {succeeded} फाइल्स लॉक झाल्या |
| `lockFile.statusPartialUnlocked` | Unlocked {succeeded} of {total} files | {total} में से {succeeded} फ़ाइलें अनलॉक हुईं | {total} पैकी {succeeded} फाइल्स अनलॉक झाल्या |
| `lockFile.errorAllFailedLock` | Could not lock any of the selected files. | चुनी गई किसी भी फ़ाइल को लॉक नहीं किया जा सका। | निवडलेल्या कोणत्याही फाइलला लॉक करता आले नाही. |
| `lockFile.errorAllFailedUnlock` | Could not unlock any of the selected files. Check the passphrase and try again. | चुनी गई किसी भी फ़ाइल को अनलॉक नहीं किया जा सका। पासफ़्रेज़ जाँचकर फिर कोशिश करें। | निवडलेल्या कोणत्याही फाइलला अनलॉक करता आले नाही. पासफ्रेज तपासून पुन्हा प्रयत्न करा. |
| `lockFile.errorWrongPassphraseFile` | Incorrect passphrase for this file, or the file was modified. | इस फ़ाइल के लिए पासफ़्रेज़ ग़लत है, या फ़ाइल बदल गई है। | या फाइलसाठी पासफ्रेज चुकीचा आहे, किंवा फाइल बदललेली आहे. |
| `lockFile.batchLockedFilesLabel` | locked files | लॉक फ़ाइलें | लॉक फाइल्स |
| `lockFile.batchUnlockedFilesLabel` | unlocked files | अनलॉक फ़ाइलें | अनलॉक फाइल्स |
| `lockFile.restoredAsLabel` | Restored as {name} | {name} के रूप में वापस मिला | {name} म्हणून परत मिळाले |
| `lockFile.largeFileConfirmPending` | Confirm large file first | पहले बड़ी फ़ाइल की पुष्टि करें | आधी मोठ्या फाइलची खात्री करा |
| `lockFile.mixedDetectedNotice` | Queue contains both plain and .locked files. Choose Lock or Unlock above. | सूची में सामान्य और .locked दोनों फ़ाइलें हैं। ऊपर से लॉक या अनलॉक चुनें। | यादीत साध्या आणि .locked दोन्ही फाइल्स आहेत. वरून लॉक किंवा अनलॉक निवडा. |
