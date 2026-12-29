export const mrPrivateLockAndEmail = {
  // Lock & Unlock Files or Text
  'lockFile.title': 'फाइल आणि मजकूर लॉक व अनलॉक करा',
  'lockFile.description':
    'कोणत्याही फाइलला पासवर्ड लावा किंवा पेस्ट केलेला मजकूर थेट ब्राउझरमध्ये AES-256-GCM (PBKDF2-SHA256, 600,000 फेऱ्या) वापरून एनक्रिप्ट करा.',
  'lockFile.infoBeforeAlgo': 'फाइल्स आणि मजकूर ब्राउझर मेमरीमध्ये',
  'lockFile.infoBetweenAlgo':
    '(PBKDF2-SHA256, 600,000 फेऱ्या, रँडम सॉल्ट व IV) वापरून एनक्रिप्ट होतात. मूळ फाइलची नावे',
  'lockFile.infoAfterExt': 'फाइल्समध्ये सुरक्षित राहतात; पासफ्रेज कधीही सेव्ह किंवा पाठवले जात नाहीत.',
  'lockFile.infoNoRecovery': 'तुम्ही पासफ्रेज विसरलात, तर काहीही तो परत मिळवू शकत नाही.',
  'lockFile.infoPdfHintBefore': 'साधा PDF पासवर्ड हवा आहे का? PDF टूल्समध्ये',
  'lockFile.infoPdfHintBold': 'Lock PDF',
  'lockFile.infoPdfHintAfter': 'वापरा.',
  'lockFile.targetAriaLabel': 'एनक्रिप्शन प्रकार',
  'lockFile.target.file': 'फाइल',
  'lockFile.target.text': 'मजकूर',
  'lockFile.actionAriaLabel': 'फाइल लॉक कृती',
  'lockFile.action.lock': 'फाइल लॉक करा',
  'lockFile.action.unlock': 'फाइल अनलॉक करा',
  'lockFile.dropzone.replace': 'फाइल बदला',
  'lockFile.dropzone.chooseLock': 'लॉक करण्यासाठी कोणतीही फाइल निवडा',
  'lockFile.dropzone.chooseUnlock': 'अनलॉक करण्यासाठी .locked फाइल निवडा',
  'lockFile.dropzone.hintLock':
    'PDF, Word (.docx), Excel (.xlsx), फोटो, ZIP, मजकूर किंवा कोणतीही फाइल · अपलोड नाही',
  'lockFile.dropzone.hintUnlock':
    'मूळ फाइल परत मिळवण्यासाठी इथे बनवलेली .locked फाइल टाका',
  'lockFile.lockingBusy': 'फाइल लॉक होत आहे…',
  'lockFile.unlockingBusy': 'फाइल अनलॉक होत आहे…',
  'lockFile.preparingEncrypt': 'एनक्रिप्ट करण्याची तयारी होत आहे…',
  'lockFile.preparingDecrypt': 'डिक्रिप्ट करण्याची तयारी होत आहे…',
  'lockFile.error.missingLockPassword': 'ही फाइल लॉक करण्यासाठी पासवर्ड टाका.',
  'lockFile.error.missingUnlockPassword': 'ही फाइल अनलॉक करण्यासाठी पासवर्ड टाका.',
  'lockFile.error.passwordMismatch': 'पासवर्ड जुळत नाहीत. खात्री करण्यासाठी पुन्हा टाइप करा.',
  'lockFile.resultLockedNote':
    'AES-256-GCM ने एनक्रिप्ट झाले. ही .locked फाइल तुम्ही कधीही इथेच अनलॉक करू शकता.',
  'lockFile.resultUnlockedNote': 'ब्राउझर मेमरीमध्ये डिक्रिप्ट आणि तपासली गेली.',
  'lockFile.downloadLocked': 'लॉक केलेली फाइल डाउनलोड करा',
  'lockFile.downloadUnlocked': 'अनलॉक केलेली फाइल डाउनलोड करा',
  'lockFile.detectedLocked': 'एनक्रिप्ट केलेली .locked फाइल आढळली',
  'lockFile.detectedPlain': 'लॉक करण्यासाठी सामान्य फाइल तयार आहे',
  'lockFile.largeFileHeading': 'मोठी फाइल ({size})',
  'lockFile.largeFileBody':
    'ही फाइल 250 MB पेक्षा मोठी आहे. एनक्रिप्ट किंवा डिक्रिप्ट करताना संपूर्ण फाइल ब्राउझर मेमरीमध्ये येते आणि फोनवर फेल होऊ शकते.',
  'lockFile.continueAnyway': 'तरीही पुढे जा',
  'lockFile.removeFile': 'फाइल काढा',
  'lockFile.fields.filePassword': 'फाइलचा पासवर्ड',
  'lockFile.fields.unlockPlaceholder': 'ही फाइल लॉक करताना वापरलेला पासवर्ड टाका',
  'lockFile.fields.hidePassword': 'पासवर्ड लपवा',
  'lockFile.fields.showPassword': 'पासवर्ड दाखवा',
  'lockFile.fields.unlockHint': 'अनलॉक झाल्यावर मूळ फाइल नाव आणि प्रकार परत मिळतो.',
  'lockFile.fields.encryptionPassword': 'एनक्रिप्शन पासवर्ड',
  'lockFile.fields.copied': 'कॉपी झाले',
  'lockFile.fields.copyPassword': 'पासवर्ड कॉपी करा',
  'lockFile.fields.generateStrong': 'मजबूत बनवा',
  'lockFile.fields.password': 'पासवर्ड',
  'lockFile.fields.lockPlaceholder': 'फाइल लॉक करण्यासाठी पासवर्ड टाका',
  'lockFile.fields.hidePasswords': 'पासवर्ड लपवा',
  'lockFile.fields.showPasswords': 'पासवर्ड दाखवा',
  'lockFile.fields.confirmPassword': 'पासवर्डची पुष्टी करा',
  'lockFile.fields.confirmPlaceholder': 'पासवर्ड पुन्हा टाका',
  'lockFile.fields.passwordsMismatch': 'पासवर्ड जुळत नाहीत.',
  'lockFile.fields.outputFilename': 'आउटपुट फाइल नाव',
  'lockFile.fields.outputPlaceholder': 'document.docx.locked',
  'lockFile.fields.savedAsLabel': 'या नावाने सेव्ह होईल:',
  'lockFile.fields.lockedContainerNote':
    '".locked" ही एक कंटेनर फाइल आहे जी Lock File ने पुन्हा उघडते. अनलॉक केल्यावर मूळ नाव आणि प्रकार परत मिळतो.',
  'lockFile.fields.saveWarning':
    'लॉक करण्यापूर्वी पासवर्ड जतन करा — विसरलेला पासवर्ड परत मिळवता येत नाही.',
  'lockFile.text.warningStrong': 'तुम्ही पासफ्रेज विसरलात, तर काहीही तो परत मिळवू शकत नाही.',
  'lockFile.text.warningBeforeAlgo':
    'एनक्रिप्ट केलेला मजकूर प्रत्येक वेळी रँडम सॉल्ट व IV, Web Crypto',
  'lockFile.text.warningAnd': 'आणि',
  'lockFile.text.warningAfterAlgo': 'वापरतो. काहीही सेव्ह किंवा कुठेही पाठवले जात नाही.',
  'lockFile.text.algoIterations': 'PBKDF2-SHA256 (600,000 फेऱ्या)',
  'lockFile.text.actionAriaLabel': 'मजकूर एनक्रिप्शन कृती',
  'lockFile.text.encrypt': 'मजकूर एनक्रिप्ट करा',
  'lockFile.text.decrypt': 'मजकूर डिक्रिप्ट करा',
  'lockFile.text.inputEncryptLabel': 'एनक्रिप्ट करण्यासाठी मजकूर',
  'lockFile.text.inputDecryptLabel': 'डिक्रिप्ट करण्यासाठी एनक्रिप्ट केलेला मजकूर',
  'lockFile.text.charCount': '{count} अक्षरे',
  'lockFile.text.clear': 'साफ करा',
  'lockFile.text.inputEncryptPlaceholder':
    'खाजगी नोंदी, रिकव्हरी कोड किंवा संवेदनशील मजकूर इथे पेस्ट किंवा टाइप करा…',
  'lockFile.text.inputDecryptPlaceholder':
    '{prefix} ने सुरू होणारा एनक्रिप्ट केलेला मजकूर पेस्ट करा',
  'lockFile.text.detectedEncrypted': 'हा एनक्रिप्ट केलेला मजकूर ({prefix}…) दिसतो आहे.',
  'lockFile.text.switchToDecrypt': 'मजकूर डिक्रिप्ट मोडवर जा',
  'lockFile.text.passphraseHeading': 'पासफ्रेज',
  'lockFile.text.copyPassphrase': 'पासफ्रेज कॉपी करा',
  'lockFile.text.enterPassphrase': 'पासफ्रेज टाका',
  'lockFile.text.passphraseUsed': 'एनक्रिप्ट करताना वापरलेला पासफ्रेज',
  'lockFile.text.enterStrongPassphrase': 'मजबूत पासफ्रेज टाका',
  'lockFile.text.hidePassphrase': 'पासफ्रेज लपवा',
  'lockFile.text.showPassphrase': 'पासफ्रेज दाखवा',
  'lockFile.text.confirmPassphrase': 'पासफ्रेजची पुष्टी करा',
  'lockFile.text.reenterPassphrase': 'पासफ्रेज पुन्हा टाका',
  'lockFile.text.passphrasesMismatch': 'पासफ्रेज जुळत नाहीत.',
  'lockFile.text.encrypting': 'मजकूर एनक्रिप्ट होत आहे…',
  'lockFile.text.decrypting': 'मजकूर डिक्रिप्ट होत आहे…',
  'lockFile.text.derivingEncrypt':
    '256-बिट की (PBKDF2 600,000 फेऱ्या) तयार करून एनक्रिप्ट होत आहे…',
  'lockFile.text.derivingDecrypt':
    '256-बिट की (PBKDF2 600,000 फेऱ्या) तयार करून डिक्रिप्ट होत आहे…',
  'lockFile.text.encryptedSuccess':
    'मजकूर AES-256-GCM ने लोकली एनक्रिप्ट झाला. खालील आउटपुट कॉपी करा आणि पासफ्रेज वेगळा जपून ठेवा.',
  'lockFile.text.decryptedSuccess': 'ब्राउझर मेमरीमध्ये मजकूर डिक्रिप्ट आणि तपासला गेला.',
  'lockFile.text.outputEncryptLabel': 'एनक्रिप्ट केलेला आउटपुट (कॉपी करण्याजोगा मजकूर)',
  'lockFile.text.outputDecryptLabel': 'डिक्रिप्ट केलेला मजकूर',
  'lockFile.text.copyOutput': 'आउटपुट कॉपी करा',
  'lockFile.text.keepPrefixBefore': 'येथून सुरू होणारा हा संपूर्ण मजकूर जपून ठेवा:',
  'lockFile.text.keepPrefixAfter':
    'तुम्ही पासफ्रेज विसरलात, तर काहीही तो परत मिळवू शकत नाही.',

  // Lock file service errors & progress
  'lockFile.service.webCryptoUnavailable':
    'या ब्राउझर संदर्भात Web Crypto (crypto.subtle) उपलब्ध नाही.',
  'lockFile.service.randomUnavailable':
    'सुरक्षित रँडम जनरेटर (crypto.getRandomValues) उपलब्ध नाही.',
  'lockFile.service.metaTooLarge': 'फाइल नावाची माहिती एनक्रिप्ट करण्यासाठी खूप मोठी आहे.',
  'lockFile.service.notValidLocked':
    'ही फाइल Private Toolkit ची योग्य लॉक केलेली (.locked) फाइल नाही.',
  'lockFile.service.damagedHeader':
    'या लॉक केलेल्या फाइलचा एनक्रिप्शन हेडर खराब आहे किंवा सपोर्टेड नाही.',
  'lockFile.service.unlockMemory':
    'ही फाइल अनलॉक करताना डिवाइसची मेमरी संपली. संगणकावर पुन्हा प्रयत्न करा.',
  'lockFile.service.wrongFilePassword':
    'पासवर्ड चुकीचा आहे, किंवा ही लॉक केलेली फाइल बदललेली किंवा खराब आहे.',
  'lockFile.service.damagedPayload': 'अनलॉक केलेला डेटा खराब आहे.',
  'lockFile.service.damagedMeta': 'अनलॉक केलेल्या फाइलची हेडर माहिती खराब आहे.',
  'lockFile.service.unreadableMeta': 'अनलॉक केलेल्या फाइलची माहिती वाचता आली नाही.',
  'lockFile.service.emptyFile': 'ही फाइल रिकामी दिसते.',
  'lockFile.service.readingFile': 'फाइल ब्राउझर मेमरीमध्ये वाचत आहे…',
  'lockFile.service.derivingEncryptFile': '256-बिट की तयार करून एनक्रिप्ट करत आहे…',
  'lockFile.service.preparingLockedFile': 'लॉक केलेली फाइल तयार करत आहे…',
  'lockFile.service.lockedDone': '{name} लॉक झाली',
  'lockFile.service.lockMemory':
    'ही फाइल लॉक करताना डिवाइसची मेमरी संपली. संगणकावर प्रयत्न करा किंवा लहान फाइल वापरा.',
  'lockFile.service.readingLockedFile': 'लॉक केलेली फाइल ब्राउझर मेमरीमध्ये वाचत आहे…',
  'lockFile.service.verifyingDecryptFile': 'पासवर्ड तपासून डिक्रिप्ट करत आहे…',
  'lockFile.service.restoringOriginal': 'मूळ फाइल परत तयार करत आहे…',
  'lockFile.service.unlockedDone': '{name} अनलॉक झाली',
  'lockFile.service.invalidBase64Text':
    'हा मजकूर योग्य एनक्रिप्ट केलेला मजकूर नाही (Base64 डिकोडिंग अयशस्वी).',
  'lockFile.service.enterTextToEncrypt': 'एनक्रिप्ट करण्यासाठी मजकूर टाका किंवा पेस्ट करा.',
  'lockFile.service.enterTextPassphraseEncrypt':
    'हा मजकूर एनक्रिप्ट करण्यासाठी पासफ्रेज टाका.',
  'lockFile.service.invalidIterations': 'PBKDF2 फेऱ्या {min} ते {max} दरम्यान असाव्यात.',
  'lockFile.service.enterTextPassphraseDecrypt':
    'हा मजकूर डिक्रिप्ट करण्यासाठी पासफ्रेज टाका.',
  'lockFile.service.missingPrefix': '{prefix} ने सुरू होणारा एनक्रिप्ट केलेला मजकूर पेस्ट करा',
  'lockFile.service.emptyTextPayload': 'एनक्रिप्ट केलेला मजकूर रिकामा आहे.',
  'lockFile.service.notValidEncryptedText':
    'हा मजकूर Private Toolkit चा योग्य एनक्रिप्ट केलेला संदेश नाही.',
  'lockFile.service.damagedTextHeader':
    'या एनक्रिप्ट केलेल्या मजकुराचा हेडर खराब आहे किंवा सपोर्टेड नाही.',
  'lockFile.service.decryptTextMemory':
    'हा मजकूर डिक्रिप्ट करताना डिवाइसची मेमरी संपली.',
  'lockFile.service.wrongTextPassphrase':
    'पासफ्रेज चुकीचा आहे, किंवा हा एनक्रिप्ट केलेला मजकूर बदलला किंवा अपूर्ण आहे.',
  'lockFile.dropzone.chooseLockMany': 'Choose files to lock',
  'lockFile.dropzone.chooseUnlockMany': 'Choose .locked files to unlock',
  'lockFile.dropzone.addMore': 'Add more files',
  'lockFile.dropzone.hintLockMany':
    'PDF, Word, Excel, images, ZIP, text, or any file · Each file gets a fresh salt & IV · No uploads',
  'lockFile.dropzone.hintUnlockMany':
    'Drop one or more .locked files to restore their original names and contents',
  'lockFile.removeAria': 'Remove {name}',
  'lockFile.statusPending': 'Ready',
  'lockFile.statusProcessing': 'Processing…',
  'lockFile.statusDone': 'Done',
  'lockFile.statusFailed': 'Failed',
  'lockFile.statusFileStep': 'File {done} of {total} — {step}',
  'lockFile.action.lockMany': 'Lock {count} files',
  'lockFile.action.unlockMany': 'Unlock {count} files',
  'lockFile.cancel': 'Cancel',
  'lockFile.fields.sharedLockHint':
    'One passphrase locks every file in the queue using a fresh random salt and IV per file. Held only in memory.',
  'lockFile.fields.sharedUnlockHint':
    'One passphrase is tried for each .locked file in memory. Original names and types are restored after unlocking.',
  'lockFile.fields.lostWarningBanner':
    'If you forget this passphrase, nothing can recover locked files.',
  'lockFile.statusBatchLocked': 'Locked {count} files — ready as ZIP or separate downloads',
  'lockFile.statusBatchUnlocked': 'Unlocked {count} files — original names restored',
  'lockFile.statusPartialLocked': 'Locked {succeeded} of {total} files',
  'lockFile.statusPartialUnlocked': 'Unlocked {succeeded} of {total} files',
  'lockFile.errorAllFailedLock': 'Could not lock any of the selected files.',
  'lockFile.errorAllFailedUnlock':
    'Could not unlock any of the selected files. Check the passphrase and try again.',
  'lockFile.errorWrongPassphraseFile':
    'Incorrect passphrase for this file, or the file was modified.',
  'lockFile.batchLockedFilesLabel': 'locked files',
  'lockFile.batchUnlockedFilesLabel': 'unlocked files',
  'lockFile.restoredAsLabel': 'Restored as {name}',
  'lockFile.largeFileConfirmPending': 'Confirm large file first',
  'lockFile.mixedDetectedNotice':
    'Queue contains both plain and .locked files. Choose Lock or Unlock above.',

  // Email Header Analyzer
  'emailHeader.title': 'ईमेल हेडर तपासणी टूल',
  'emailHeader.description':
    'Received हॉप्स क्रमाने पाहण्यासाठी, प्रेषक फील्ड आणि नोंदवलेले SPF/DKIM/DMARC निकाल वाचण्यासाठी ईमेल हेडर पेस्ट करा किंवा .eml फाइल उघडा.',
  'emailHeader.privacyNote':
    'कोणत्याही नेटवर्क किंवा DNS विनंतीशिवाय थेट तुमच्या ब्राउझर मेमरीमध्येच वाचले जाते. ईमेल कधीही अपलोड किंवा सेव्ह होत नाहीत.',
  'emailHeader.disclaimerStrong': 'हे टूल स्वतः स्वाक्षरींची पडताळणी करू शकत नाही.',
  'emailHeader.disclaimerBeforeCode':
    'हे टूल फक्त मेल सर्व्हर्सनी',
  'emailHeader.disclaimerAfterCode':
    'हेडरमध्ये आधीच नोंदवलेले SPF, DKIM आणि DMARC निकाल दाखवतो. तो कोणतीही DNS किंवा क्रिप्टोग्राफिक पडताळणी करत नाही आणि तुमच्या विश्वसनीय मेल सर्व्हरच्या आधीचे हेडर बनावट असू शकतात.',
  'emailHeader.dropzone.choose': '.eml फाइल उघडा (ऐच्छिक)',
  'emailHeader.dropzone.hint': 'फाइलच्या सुरुवातीचा फक्त हेडर भाग लोकली वाचला जातो.',
  'emailHeader.error.readEml': 'ती .eml फाइल वाचता आली नाही.',
  'emailHeader.pasteLabel': 'किंवा कच्चे ईमेल हेडर पेस्ट करा',
  'emailHeader.loadSample': 'नमुना हेडर लोड करा',
  'emailHeader.clear': 'साफ करा',
  'emailHeader.placeholder':
    'संपूर्ण ईमेल हेडर इथे पेस्ट करा (Received:, From:, Authentication-Results: …)',
  'emailHeader.noHeadersBefore': 'कोणतेही वैध RFC 5322 हेडर सापडले नाहीत. अशा ओळी पेस्ट करा:',
  'emailHeader.noHeadersMid': 'किंवा एखादी',
  'emailHeader.noHeadersAfter': 'फाइल उघडा.',
  'emailHeader.senderHeading': 'प्रेषक आणि रूटिंग फील्ड',
  'emailHeader.replyToWarningPrefix': 'सावधान:',
  'emailHeader.replyToWarningBeforeReplyTo': '',
  'emailHeader.replyToWarningBeforeFrom': 'चे डोमेन',
  'emailHeader.replyToWarningAfterFrom': 'च्या डोमेनपेक्षा वेगळे आहे. उत्तर देण्यापूर्वी नक्की तपासा.',
  'emailHeader.authHeading': 'SPF / DKIM / DMARC (Authentication-Results मध्ये नोंदवल्याप्रमाणे)',
  'emailHeader.authSubheading':
    'फक्त प्राप्तकर्ता मेल सर्व्हरच्या हेडरमधून नोंदवलेले — या टूलकडून स्वतंत्रपणे तपासलेले नाही.',
  'emailHeader.authNotFound': 'सापडले नाही',
  'emailHeader.authNoEntry': 'Authentication-Results मध्ये {label} ची नोंद सापडली नाही.',
  'emailHeader.authRecordedBy': 'नोंदवणारा सर्व्हर:',
  'emailHeader.hopsHeading': 'Received हॉप्स ({count}, सर्वात जुना → सर्वात नवीन)',
  'emailHeader.hopsSubheading':
    'हॉप 1 हा सर्वात आधी नोंदवलेला सर्व्हर आहे; शेवटचा हॉप इनबॉक्सच्या सर्वात जवळ आहे.',
  'emailHeader.noReceivedBefore': 'कोणतेही',
  'emailHeader.noReceivedAfter': 'हेडर सापडले नाहीत.',
  'emailHeader.hopLabel': 'हॉप {num}',
  'emailHeader.clockSkew': 'घड्याळ फरक',
  'emailHeader.noFrom': '(from नाही)',
  'emailHeader.noBy': '(by नाही)',
  'emailHeader.ipsLabel': 'IP पत्ते: {ips}',
  'emailHeader.rawReceivedSummary': 'मूळ Received ओळ',
  'emailHeader.allHeadersSummary': 'सर्व वाचलेले हेडर ({count})',
} as const;
