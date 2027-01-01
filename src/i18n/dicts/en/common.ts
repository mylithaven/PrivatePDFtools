export const enCommon = {
  // Brand
  'brand.name': 'Private Toolkit',

  // Navigation bar
  'nav.ariaLabel': 'Primary',
  'nav.mobileAriaLabel': 'Primary mobile',
  'nav.home': 'Home',
  'nav.pdf': 'PDF Tools',
  'nav.convert': 'Convert',
  'nav.image': 'Image Tools',
  'nav.qr': 'QR Tools',
  'nav.private': 'Privacy Tools',
  'nav.more': 'More Tools',
  'nav.privacy': 'Privacy',
  'nav.about': 'About',
  'nav.search': 'Search tools',
  'nav.openMenu': 'Open navigation menu',
  'nav.closeMenu': 'Close navigation menu',
  'nav.language': 'Language',
  'nav.skipToContent': 'Skip to main content',

  // Brand splash screen
  'splash.tagline': 'Your files. Your device. Your privacy.',

  // Footer
  'footer.ariaLabel': 'Footer',
  'footer.pdf': 'PDF Tools',
  'footer.convert': 'Convert',
  'footer.image': 'Image Tools',
  'footer.qr': 'QR Tools',
  'footer.more': 'More Tools',
  'footer.developer': 'Developer Tools',
  'footer.guides': 'Guides',
  'footer.privacy': 'Privacy',
  'footer.about': 'About',

  // DownloadButton
  'downloadButton.label': 'Download',
  'downloadButton.fileNameLabel': 'File name',

  // Target size & batch controls
  'targetSize.modeLabel': 'Size mode',
  'targetSize.modeQuality': 'Quality preset',
  'targetSize.modeTarget': 'Target file size',
  'targetSize.targetLabel': 'Max size per file',
  'targetSize.unitAriaLabel': 'Target file size unit',
  'targetSize.hint': 'Automatically lowers quality to try to stay under this size.',
  'targetSize.invalid': 'Enter a positive target size.',
  'batch.downloadModeLabel': 'Download option',
  'batch.downloadModeZip': 'ZIP archive',
  'batch.downloadModeSeparate': 'Separate files',
  'batch.downloadAllSeparately': 'Download all separately',
  'batch.downloadZip': 'Download ZIP',
  'batch.statOriginal': 'Original',
  'batch.statResult': 'Result',
  'batch.statChange': 'Change',
  'batch.statFiles': 'Files',
  'batch.largerWarningSingle':
    'The output file is larger than the original. Try lowering quality, or keep your original file.',
  'batch.largerWarningBatch':
    'Some output files ended up larger than their originals. You can download the originals individually below.',
  'batch.targetUnmetSingle':
    'Could not shrink all the way down to the requested size. Smallest result is ready below.',
  'batch.targetUnmetBatch':
    '{count} files could not reach the requested size even at minimum quality. Smallest results are ready below.',

  // Hub highlight strips
  'hubStrip.qr':
    'Static codes, no tracking links · Test UPI with ₹1 first · Works offline after you open each tool once',
  'hubStrip.private':
    'Your files never leave your device · AES-256 encryption in your browser · Passwords are never saved',

  // ToolLayout
  'toolLayout.defaultPrivacyNote':
    'Processed locally in your browser. Your files never leave this device.',
  'toolLayout.reset': 'Reset',
  'toolLayout.back': 'Back',
  'toolLayout.emptyPreview': 'Your preview will appear here',

  // FileDropzone
  'dropzone.chooseFiles': 'Choose files',
  'dropzone.unsupportedPrefix': 'Unsupported file type: ',
  'dropzone.unsupportedMoreBefore': ' and ',
  'dropzone.unsupportedMoreAfter': ' more',
  'dropzone.unsupportedSuffix': '.',
  'dropzone.hintMultiple': 'Tap to browse or drag and drop files',
  'dropzone.hintSingle': 'Tap to browse or drag and drop a file',
  'dropzone.continueAnyway': 'Continue anyway',
  'dropzone.cancel': 'Cancel',
  'dropzone.removePrefix': 'Remove ',

  // PdfPasswordPrompt
  'passwordPrompt.defaultNote':
    'The password is used only in memory to unlock this file and is never stored or logged.',
  'passwordPrompt.labelWithFilePrefix': 'Password required for ',
  'passwordPrompt.labelDefault': 'This PDF is password-protected',
  'passwordPrompt.placeholder': 'Enter PDF password',
  'passwordPrompt.hidePassword': 'Hide password',
  'passwordPrompt.showPassword': 'Show password',
  'passwordPrompt.unlocking': 'Unlocking…',
  'passwordPrompt.unlock': 'Unlock',

  // PWAInstallButton
  'pwa.install': 'Install',
  'pwa.iosTitle': 'Add to Home Screen',
  'pwa.close': 'Close',
  'pwa.iosStep1Before': 'Tap the',
  'pwa.iosStep1Bold': 'Share',
  'pwa.iosStep1After': 'button in Safari.',
  'pwa.iosStep2Before': 'Scroll down and tap',
  'pwa.iosStep2Bold': 'Add to Home Screen',
  'pwa.iosStep2After': '.',

  // OfflineIndicator
  'offline.status': 'Offline — no internet connection',

  // NotFoundPage
  'notFound.code': '404',
  'notFound.title': 'Page not found',
  'notFound.bodyBeforeCode': 'No tool or page exists at',
  'notFound.bodyAfterCode': '.',
  'notFound.backHome': 'Back to home',

  // RelatedTools
  'relatedTools.heading': 'Related tools',

  // ProcessingStatus
  'processing.processing': 'Processing…',
  'processing.done': 'Done',
  'processing.error': 'Something went wrong',

  // RouteFallback
  'routeFallback.loading': 'Loading tool…',

  // ErrorBoundary
  'errorBoundary.title': 'Something went wrong loading this tool',
  'errorBoundary.body':
    'A cached file may be out of date. Reload to clear cached app data and try again.',
  'errorBoundary.reloading': 'Reloading…',
  'errorBoundary.reload': 'Reload',

  // OcrOfflineCard
  'ocrOffline.lang.eng': 'English',
  'ocrOffline.lang.hin': 'Hindi',
  'ocrOffline.lang.mar': 'Marathi',
  'ocrOffline.preparing': 'Preparing OCR files…',
  'ocrOffline.readyBadge': 'Ready offline',
  'ocrOffline.caching': 'Caching…',
  'ocrOffline.makeOffline': 'Make OCR available offline',
  'ocrOffline.cachingFile': 'Caching {filename} ({index}/{total})…',
  'ocrOffline.cachedFile': 'Cached {filename} ({index}/{total})',
  'ocrOffline.readyDesc':
    'The local {lang} text-reading files and PDF WASM decoders ({size}) are saved on this device for offline use. Your files are not uploaded.',
  'ocrOffline.notReadyDesc':
    'Connect to the internet the first time you use this tool. Your files are not uploaded. Cache the local {lang} OCR files and PDF WASM decoders ({size}) in browser storage for use without a connection.',

  // Search
  'search.barPlaceholder':
    'Search tools in plain words (e.g. "rotate pdf", "make smaller", "jpg to pdf")…',
  'search.barAriaLabel': 'Search tools',
  'search.clear': 'Clear search',
  'search.dialogAriaLabel': 'Search site',
  'search.dialogInputLabel': 'Search all tools, guides, and pages',
  'search.dialogPlaceholder':
    'Search tools, guides, or tasks (e.g. 50 KB, rotate, privacy)…',
  'search.close': 'Close search',
  'search.tryLabel': 'Try:',
  'search.noMatch': 'No exact match for “{query}”',
  'search.popularFallbackHint': 'Here are 6 popular tools you can open instead:',

  // Friendly errors
  'error.invalidFile':
    'This file could not be read. Please choose a valid file and try again.',
  'error.corruptedPdf':
    'This PDF appears to be damaged or unreadable. Try another copy of the file.',
  'error.encryptedPdf':
    'This PDF is password-protected. Enter the password to unlock it.',
  'error.wrongPassword': 'Incorrect password. Please try again.',
  'error.fileTooLarge':
    'This file is too large to process safely in your browser. Try a smaller file.',
  'error.unsupportedFormat': 'This file format is not supported by this tool.',
  'error.unknown':
    'Something went wrong while processing your file. Please try again.',
} as const;
