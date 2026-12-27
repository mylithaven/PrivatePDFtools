export const enDevDiffAndBase64 = {
  // Text Diff Checker
  'diffChecker.title': 'Text Diff Checker',
  'diffChecker.description':
    'Compare two texts side by side to spot added and removed lines with word-level highlights, plus ignore-case and ignore-whitespace toggles.',
  'diffChecker.originalLabel': 'Original text',
  'diffChecker.originalPlaceholder': 'Paste the original version here…',
  'diffChecker.modifiedLabel': 'Modified text',
  'diffChecker.modifiedPlaceholder': 'Paste the modified version here…',
  'diffChecker.ignoreCase': 'Ignore case',
  'diffChecker.ignoreWhitespace': 'Ignore whitespace',
  'diffChecker.swap': 'Swap',
  'diffChecker.largeFallbackNotice':
    'Input is very large, so a fast line-by-line comparison was used to keep your browser responsive.',
  'diffChecker.differencesHeading': 'Differences',
  'diffChecker.noDifferences': 'No differences found',
  'diffChecker.addedCount': '+{count} added',
  'diffChecker.removedCount': '−{count} removed',
  'diffChecker.unchangedCount': '{count} unchanged',

  // Base64 Encoder & Decoder
  'base64.title': 'Base64 Encoder & Decoder',
  'base64.description':
    'Encode or decode UTF-8 text (including Hindi and Marathi) and convert files or images to Base64 and back, with URL-safe support.',
  'base64.notEncryptionBold': 'Base64 is not encryption.',
  'base64.notEncryptionBody':
    'Anyone can decode it instantly—do not use it to hide passwords or private secrets.',
  'base64.modeAriaLabel': 'Base64 mode',
  'base64.mode.text': 'Text (UTF-8)',
  'base64.mode.file': 'File / Image',

  'base64.text.directionAriaLabel': 'Text conversion direction',
  'base64.text.encode': 'Encode',
  'base64.text.decode': 'Decode',
  'base64.text.urlSafe': 'URL-safe (- _ without =)',
  'base64.text.inputLabelEncode': 'Plain text (UTF-8)',
  'base64.text.inputLabelDecode': 'Base64 string',
  'base64.text.countBytes': '{count} bytes',
  'base64.text.countChars': '{count} chars',
  'base64.text.placeholderEncode': 'Type or paste English, हिन्दी, मराठी, or any UTF-8 text…',
  'base64.text.placeholderDecode': 'Paste standard or URL-safe Base64 to decode…',
  'base64.text.swap': 'Swap',
  'base64.text.copyOutput': 'Copy output',
  'base64.text.copied': 'Copied',
  'base64.text.outputLabelEncode': 'Base64 output',
  'base64.text.outputLabelDecode': 'Decoded text (UTF-8)',
  'base64.text.outputPlaceholder': 'Output will appear here…',
  'base64.text.errorDecodeFallback': 'Could not decode Base64 as valid UTF-8 text.',
  'base64.text.errorEncodeFallback': 'Could not encode text to Base64.',

  'base64.file.directionAriaLabel': 'File conversion direction',
  'base64.file.toBase64': 'File to Base64',
  'base64.file.toFile': 'Base64 to File',
  'base64.file.sizeWarning':
    'Base64 output is about 33% larger than the original file. Large files may be slow on phones.',
  'base64.file.dropzoneLabel': 'Choose any file or image',
  'base64.file.dropzoneHint': 'Converted to Base64 locally in browser memory',
  'base64.file.includeDataUri': 'Include data: URI prefix',
  'base64.file.urlSafe': 'URL-safe (- _ without =)',
  'base64.file.previewAlt': 'Selected image preview',
  'base64.file.outputLabel': 'Base64 output',
  'base64.file.encoding': 'Encoding…',
  'base64.file.copy': 'Copy',
  'base64.file.copied': 'Copied',
  'base64.file.downloadTxt': 'Download .txt',
  'base64.file.errorTooLarge':
    'Could not encode this file. It may be too large for your device memory.',
  'base64.file.pasteLabel': 'Paste Base64 or data: URI',
  'base64.file.pastePlaceholder':
    'Paste raw Base64 (standard or URL-safe) or a data:image/png;base64,… URI',
  'base64.file.filenameLabel': 'Filename (optional)',
  'base64.file.mimeLabel': 'MIME type (optional)',
  'base64.file.decodedPreviewAlt': 'Decoded image preview',
  'base64.file.downloadFile': 'Download file',
  'base64.file.errorInvalid': 'Invalid Base64 data.',

  'base64.error.invalidChars': 'Input contains characters that are not valid Base64.',
  'base64.error.invalidLength': 'Invalid Base64 length.',
} as const;
