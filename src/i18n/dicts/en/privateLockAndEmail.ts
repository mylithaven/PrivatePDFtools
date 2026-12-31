export const enPrivateLockAndEmail = {
  // Lock & Unlock Files or Text
  'lockFile.title': 'Lock & Unlock Files or Text',
  'lockFile.description':
    'Password-protect any file or pasted text with strong password-based encryption in your browser; your password is never stored.',
  'lockFile.infoBeforeAlgo': 'Files and text are locked in browser memory using',
  'lockFile.infoBetweenAlgo':
    '(with strong key strengthening and a fresh random code per file). Original filenames stay hidden inside',
  'lockFile.infoAfterExt': 'files; passphrases are never stored or sent.',
  'lockFile.infoNoRecovery': 'If you forget the passphrase, nothing can recover it.',
  'lockFile.infoPdfHintBefore': 'Need a native PDF password? Use',
  'lockFile.infoPdfHintBold': 'Lock PDF',
  'lockFile.infoPdfHintAfter': 'under PDF Tools.',
  'lockFile.targetAriaLabel': 'Encryption target',
  'lockFile.target.file': 'File',
  'lockFile.target.text': 'Text',
  'lockFile.actionAriaLabel': 'File lock action',
  'lockFile.action.lock': 'Lock file',
  'lockFile.action.unlock': 'Unlock file',
  'lockFile.dropzone.replace': 'Replace file',
  'lockFile.dropzone.chooseLock': 'Choose any file to lock',
  'lockFile.dropzone.chooseUnlock': 'Choose a .locked file to unlock',
  'lockFile.dropzone.hintLock':
    'PDF, Word (.docx), Excel (.xlsx), images, ZIP, text, or any file · No uploads',
  'lockFile.dropzone.hintUnlock':
    'Drop a .locked file created here to restore the original file',
  'lockFile.lockingBusy': 'Locking file…',
  'lockFile.unlockingBusy': 'Unlocking file…',
  'lockFile.preparingEncrypt': 'Preparing to encrypt…',
  'lockFile.preparingDecrypt': 'Preparing to decrypt…',
  'lockFile.error.missingLockPassword': 'Enter a password to lock this file.',
  'lockFile.error.missingUnlockPassword': 'Enter the password to unlock this file.',
  'lockFile.error.passwordMismatch': 'Passwords do not match. Re-type to confirm.',
  'lockFile.resultLockedNote':
    'Protected with strong password-based encryption in your browser. Unlock this .locked file anytime right here.',
  'lockFile.resultUnlockedNote': 'Decrypted and verified in browser memory.',
  'lockFile.downloadLocked': 'Download locked file',
  'lockFile.downloadUnlocked': 'Download unlocked file',
  'lockFile.detectedLocked': 'Encrypted .locked file detected',
  'lockFile.detectedPlain': 'Standard file ready to lock',
  'lockFile.largeFileHeading': 'Large file ({size})',
  'lockFile.largeFileBody':
    'This file is over 250 MB. Encrypting or decrypting loads the whole file into browser memory and may fail on phones.',
  'lockFile.continueAnyway': 'Continue anyway',
  'lockFile.removeFile': 'Remove file',
  'lockFile.fields.filePassword': 'File password',
  'lockFile.fields.unlockPlaceholder': 'Enter password used to lock this file',
  'lockFile.fields.hidePassword': 'Hide password',
  'lockFile.fields.showPassword': 'Show password',
  'lockFile.fields.unlockHint':
    'Restores the original filename and file type once unlocked.',
  'lockFile.fields.encryptionPassword': 'Encryption password',
  'lockFile.fields.copied': 'Copied',
  'lockFile.fields.copyPassword': 'Copy password',
  'lockFile.fields.generateStrong': 'Generate strong',
  'lockFile.fields.password': 'Password',
  'lockFile.fields.lockPlaceholder': 'Enter password to lock file',
  'lockFile.fields.hidePasswords': 'Hide passwords',
  'lockFile.fields.showPasswords': 'Show passwords',
  'lockFile.fields.confirmPassword': 'Confirm password',
  'lockFile.fields.confirmPlaceholder': 'Re-enter password',
  'lockFile.fields.passwordsMismatch': 'Passwords do not match.',
  'lockFile.fields.outputFilename': 'Output filename',
  'lockFile.fields.outputPlaceholder': 'document.docx.locked',
  'lockFile.fields.savedAsLabel': 'Will be saved as:',
  'lockFile.fields.lockedContainerNote':
    '".locked" is a container that opens again with Lock File. Your original name and type come back after unlocking.',
  'lockFile.fields.saveWarning':
    'Save your password before locking—lost passwords cannot be recovered.',
  'lockFile.text.warningStrong': 'If you forget the passphrase, nothing can recover it.',
  'lockFile.text.warningBeforeAlgo':
    'Encrypted text uses a fresh random code every time,',
  'lockFile.text.warningAnd': 'and',
  'lockFile.text.warningAfterAlgo': 'Nothing is saved or sent anywhere.',
  'lockFile.text.algoIterations': 'strong key strengthening (600,000 rounds)',
  'lockFile.text.actionAriaLabel': 'Text encryption action',
  'lockFile.text.encrypt': 'Encrypt text',
  'lockFile.text.decrypt': 'Decrypt text',
  'lockFile.text.inputEncryptLabel': 'Text to encrypt',
  'lockFile.text.inputDecryptLabel': 'Encrypted text to decrypt',
  'lockFile.text.charCount': '{count} chars',
  'lockFile.text.clear': 'Clear',
  'lockFile.text.inputEncryptPlaceholder':
    'Paste or type private notes, recovery codes, or sensitive text…',
  'lockFile.text.inputDecryptPlaceholder': 'Paste encrypted text starting with {prefix}',
  'lockFile.text.detectedEncrypted': 'This looks like encrypted text ({prefix}…).',
  'lockFile.text.switchToDecrypt': 'Switch to Decrypt text',
  'lockFile.text.passphraseHeading': 'Passphrase',
  'lockFile.text.copyPassphrase': 'Copy passphrase',
  'lockFile.text.enterPassphrase': 'Enter passphrase',
  'lockFile.text.passphraseUsed': 'Passphrase used to encrypt',
  'lockFile.text.enterStrongPassphrase': 'Enter a strong passphrase',
  'lockFile.text.hidePassphrase': 'Hide passphrase',
  'lockFile.text.showPassphrase': 'Show passphrase',
  'lockFile.text.confirmPassphrase': 'Confirm passphrase',
  'lockFile.text.reenterPassphrase': 'Re-enter passphrase',
  'lockFile.text.passphrasesMismatch': 'Passphrases do not match.',
  'lockFile.text.encrypting': 'Encrypting text…',
  'lockFile.text.decrypting': 'Decrypting text…',
  'lockFile.text.derivingEncrypt':
    'Strengthening password (600,000 rounds) & locking…',
  'lockFile.text.derivingDecrypt':
    'Checking password (600,000 rounds) & unlocking…',
  'lockFile.text.encryptedSuccess':
    'Text locked with strong password-based encryption in your browser. Copy the output below and store your passphrase separately.',
  'lockFile.text.decryptedSuccess': 'Text decrypted and authenticated in browser memory.',
  'lockFile.text.outputEncryptLabel': 'Encrypted output (copyable text)',
  'lockFile.text.outputDecryptLabel': 'Decrypted text',
  'lockFile.text.copyOutput': 'Copy output',
  'lockFile.text.keepPrefixBefore': 'Keep this entire text starting with',
  'lockFile.text.keepPrefixAfter':
    'If you forget the passphrase, nothing can recover it.',

  // Lock file service errors & progress
  'lockFile.service.webCryptoUnavailable':
    'Built-in browser encryption is unavailable in this browser.',
  'lockFile.service.randomUnavailable':
    'Secure randomness (crypto.getRandomValues) is unavailable.',
  'lockFile.service.metaTooLarge': 'Filename metadata is too large to encrypt.',
  'lockFile.service.notValidLocked':
    'This file is not a valid Private Toolkit locked (.locked) file.',
  'lockFile.service.damagedHeader':
    'This locked file has an unsupported or damaged encryption header.',
  'lockFile.service.unlockMemory':
    'Your device ran out of memory while unlocking this file. Try again on a computer.',
  'lockFile.service.wrongFilePassword':
    'Incorrect password, or this locked file has been modified or damaged.',
  'lockFile.service.damagedPayload': 'Unlocked payload is damaged.',
  'lockFile.service.damagedMeta': 'Unlocked file header metadata is damaged.',
  'lockFile.service.unreadableMeta': 'Unlocked file metadata could not be read.',
  'lockFile.service.emptyFile': 'This file appears to be empty.',
  'lockFile.service.readingFile': 'Reading file into browser memory…',
  'lockFile.service.derivingEncryptFile': 'Deriving 256-bit key & encrypting…',
  'lockFile.service.preparingLockedFile': 'Preparing locked file…',
  'lockFile.service.lockedDone': 'Locked {name}',
  'lockFile.service.lockMemory':
    'Your device ran out of memory while locking this file. Try again on a computer or use a smaller file.',
  'lockFile.service.readingLockedFile': 'Reading locked file into browser memory…',
  'lockFile.service.verifyingDecryptFile': 'Verifying password & decrypting…',
  'lockFile.service.restoringOriginal': 'Restoring original file…',
  'lockFile.service.unlockedDone': 'Unlocked {name}',
  'lockFile.service.invalidBase64Text':
    'This text is not valid encrypted text (Base64 decoding failed).',
  'lockFile.service.enterTextToEncrypt': 'Enter or paste text to encrypt.',
  'lockFile.service.enterTextPassphraseEncrypt': 'Enter a passphrase to encrypt this text.',
  'lockFile.service.invalidIterations':
    'Key-strengthening rounds must be between {min} and {max}.',
  'lockFile.service.enterTextPassphraseDecrypt': 'Enter the passphrase to decrypt this text.',
  'lockFile.service.missingPrefix': 'Paste encrypted text starting with {prefix}',
  'lockFile.service.emptyTextPayload': 'Encrypted text payload is empty.',
  'lockFile.service.notValidEncryptedText':
    'This text is not a valid Private Toolkit encrypted message.',
  'lockFile.service.damagedTextHeader':
    'This encrypted text has an unsupported or damaged encryption header.',
  'lockFile.service.decryptTextMemory':
    'Your device ran out of memory while decrypting this text.',
  'lockFile.service.wrongTextPassphrase':
    'Incorrect passphrase, or this encrypted text has been modified or truncated.',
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
  'emailHeader.title': 'Email Header Analyzer',
  'emailHeader.description':
    'Paste email headers or open a .eml file locally to inspect Received hops in order, sender fields, and recorded SPF/DKIM/DMARC results.',
  'emailHeader.privacyNote':
    'Parsed strictly inside your browser memory with zero network or DNS calls. Emails are never uploaded or stored.',
  'emailHeader.disclaimerStrong': 'Cannot verify signatures itself.',
  'emailHeader.disclaimerBeforeCode':
    'This tool only displays SPF, DKIM, and DMARC results as recorded inside the',
  'emailHeader.disclaimerAfterCode':
    'headers written by mail servers. It performs no DNS or cryptographic verification, and headers added before your trusted mail server can be forged.',
  'emailHeader.dropzone.choose': 'Open a .eml file (optional)',
  'emailHeader.dropzone.hint': 'Only the header block at the top of the file is read locally.',
  'emailHeader.error.readEml': 'Could not read that .eml file.',
  'emailHeader.pasteLabel': 'Or paste raw email headers',
  'emailHeader.loadSample': 'Load sample headers',
  'emailHeader.clear': 'Clear',
  'emailHeader.placeholder':
    'Paste full email headers here (Received:, From:, Authentication-Results: …)',
  'emailHeader.noHeadersBefore': 'No valid RFC 5322 headers found. Paste lines like',
  'emailHeader.noHeadersMid': 'or open a',
  'emailHeader.noHeadersAfter': 'file.',
  'emailHeader.senderHeading': 'Sender & routing fields',
  'emailHeader.replyToWarningPrefix': 'Heads up:',
  'emailHeader.replyToWarningBeforeReplyTo': 'The',
  'emailHeader.replyToWarningBeforeFrom': 'domain differs from the',
  'emailHeader.replyToWarningAfterFrom': 'domain. Verify before replying.',
  'emailHeader.authHeading': 'SPF / DKIM / DMARC (as recorded in Authentication-Results)',
  'emailHeader.authSubheading':
    'Reported by receiving mail server headers only — not independently verified by this tool.',
  'emailHeader.authNotFound': 'not found',
  'emailHeader.authNoEntry': 'No recorded {label} entry in Authentication-Results.',
  'emailHeader.authRecordedBy': 'Recorded by',
  'emailHeader.hopsHeading': 'Received hops ({count}, oldest → newest)',
  'emailHeader.hopsSubheading':
    'Hop 1 is the earliest recorded server; the last hop is closest to the inbox.',
  'emailHeader.noReceivedBefore': 'No',
  'emailHeader.noReceivedAfter': 'headers found.',
  'emailHeader.hopLabel': 'Hop {num}',
  'emailHeader.clockSkew': 'clock skew',
  'emailHeader.noFrom': '(no from)',
  'emailHeader.noBy': '(no by)',
  'emailHeader.ipsLabel': 'IPs: {ips}',
  'emailHeader.rawReceivedSummary': 'Raw Received line',
  'emailHeader.allHeadersSummary': 'All parsed headers ({count})',
  'emailHeader.dropzone.addMore': 'Add more .eml files',
  'emailHeader.batchSummary': 'Loaded messages ({count}) — select a file to inspect',
  'emailHeader.batchListAria': 'Loaded email header files',
  'emailHeader.batchHopCount': '{count} hops',
  'emailHeader.removeAria': 'Remove {name}',
  'emailHeader.exportBatchLabel': 'Combined report ({count} messages)',
  'emailHeader.exportTxt': 'Export .txt',
  'emailHeader.exportJson': 'Export .json',
  'emailHeader.exportAllTxt': 'Download all .txt',
  'emailHeader.exportAllJson': 'Download all .json',
} as const;
