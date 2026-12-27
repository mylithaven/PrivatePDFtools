export const enQr = {
  // Shared QR canvas panel
  'qrPanel.unknownError': 'Unknown error',
  'qrPanel.tooLongError':
    'This data is too long for a QR code at the selected error correction level. Shorten the fields or pick L (7%).',
  'qrPanel.errorPrefix': 'Could not generate QR code',
  'qrPanel.detailLabel': 'detail',
  'qrPanel.pngSizeLabel': 'PNG size',
  'qrPanel.sizeAriaLabel': 'QR code size',
  'qrPanel.ecLabel': 'Error correction',
  'qrPanel.ecAriaLabel': 'Error correction level',
  'qrPanel.ecTitlePrefix': 'Error correction',
  'qrPanel.quietMarginLabel': 'Quiet margin',
  'qrPanel.foregroundLabel': 'Foreground',
  'qrPanel.foregroundAriaLabel': 'QR foreground colour',
  'qrPanel.backgroundLabel': 'Background',
  'qrPanel.backgroundAriaLabel': 'QR background colour',
  'qrPanel.outputFilenameLabel': 'Output filename',
  'qrPanel.encodedPreviewSummary': 'Preview encoded QR data',
  'qrPanel.canvasAriaLabel': 'Generated QR code preview',
  'qrPanel.downloadPng': 'Download PNG',

  // QR Code Generator
  'qrGenerator.title': 'QR Code Generator',
  'qrGenerator.description':
    'Create downloadable PNG QR codes from any text or URL locally in your browser—no uploads, no tracking redirects.',
  'qrGenerator.emptyMessage': 'Enter text or a URL to preview your QR code.',
  'qrGenerator.inputLabel': 'Text or URL',
  'qrGenerator.inputPlaceholder': 'https://example.com or any text…',
  'qrGenerator.hintBeforeCode': 'Generated locally in your browser using the',
  'qrGenerator.hintAfterCode': 'library. Quick presets:',
  'qrGenerator.presetUpi': 'UPI QR',
  'qrGenerator.presetWifi': 'Wi-Fi QR',
  'qrGenerator.presetContact': 'Contact QR',
  'qrGenerator.presetOr': 'or',
  'qrGenerator.presetReader': 'QR Code Reader',

  // UPI QR Code Generator
  'upiQr.title': 'UPI QR Code Generator',
  'upiQr.description':
    'Create a scannable UPI payment QR code from your UPI ID, payee name, and optional amount directly in your browser—no uploads, no redirects.',
  'upiQr.warningTitle':
    'Check the UPI ID carefully before printing or sharing. We do not process payments.',
  'upiQr.warningBody': 'Test with a ₹1 payment before printing.',
  'upiQr.emptyMessage': 'Enter a UPI ID and payee name to preview your UPI QR code.',
  'upiQr.previewNote':
    'Scan with your UPI app once to confirm the payee name before printing or sharing.',
  'upiQr.upiIdLabel': 'UPI ID',
  'upiQr.upiIdPlaceholder': 'yourname@okaxis',
  'upiQr.nameLabel': 'Payee name',
  'upiQr.namePlaceholder': 'Your name or shop name',
  'upiQr.amountLabel': 'Amount in INR (optional)',
  'upiQr.amountPlaceholder': 'e.g. 250 or 99.50',
  'upiQr.noteLabel': 'Note (optional)',
  'upiQr.notePlaceholder': 'Invoice or order note',
  'upiQr.error.missingUpiId': 'Enter a UPI ID (for example, name@bank).',
  'upiQr.error.invalidUpiId': 'Enter a valid UPI ID format like name@okaxis or shop@ybl.',
  'upiQr.error.missingName': 'Enter the payee name.',
  'upiQr.error.invalidAmount':
    'Enter a positive amount with up to 2 decimal places (or leave it blank).',

  // QR Code Reader
  'qrReader.title': 'QR Code Reader',
  'qrReader.description':
    'Scan and decode QR codes from an uploaded image or your camera using your browser’s built-in BarcodeDetector—no uploads.',
  'qrReader.unsupportedBeforeCode': 'This browser does not support the built-in',
  'qrReader.unsupportedAfterCode':
    'API for local QR scanning. Try Chrome, Edge, or a supported mobile browser. To create QR codes instead, open',
  'qrReader.infoNote':
    'Scans QR codes locally using your browser’s built-in BarcodeDetector. Camera frames and uploaded images never leave your device. Need to make one? Open',
  'qrReader.generatorLink': 'QR Code Generator',
  'qrReader.dropzone.choose': 'Upload an image with a QR code',
  'qrReader.dropzone.replace': 'Scan another image',
  'qrReader.dropzone.hint': 'Tap to browse or drop a JPG, PNG, or WebP screenshot',
  'qrReader.camera.scan': 'Scan with camera',
  'qrReader.camera.stop': 'Stop camera',
  'qrReader.camera.starting': 'Starting camera…',
  'qrReader.camera.point': 'Point your camera at a QR code…',
  'qrReader.camera.detected': 'QR code detected.',
  'qrReader.image.scanning': 'Scanning image…',
  'qrReader.error.unsupported':
    'Your browser does not support built-in QR code detection (BarcodeDetector).',
  'qrReader.error.noQrFound':
    'No QR code was found in this image. Try a clearer, well-lit image.',
  'qrReader.error.imageScanFailed':
    'Could not scan this image. Please try a JPG, PNG, or WebP photo.',
  'qrReader.error.cameraUnavailable':
    'Camera access is not available in this browser or context.',
  'qrReader.error.cameraDenied':
    'Could not access the camera. Allow camera permission or upload an image instead.',
  'qrReader.resultsHeading': 'Decoded QR content',
  'qrReader.copy': 'Copy',
  'qrReader.copied': 'Copied',
  'qrReader.openLink': 'Open link',

  // Wi-Fi QR Code Generator
  'wifiQr.title': 'Wi-Fi QR Code Generator',
  'wifiQr.description':
    'Create a scannable Wi-Fi QR code so guests can join your network without typing the password. Generated locally in your browser.',
  'wifiQr.emptyMessage': 'Enter your Wi-Fi network name and password to preview the QR code.',
  'wifiQr.previewNote':
    'Anyone who scans this QR code can read the Wi-Fi password. Share it only with trusted guests.',
  'wifiQr.ssidLabel': 'Network name (SSID)',
  'wifiQr.ssidPlaceholder': 'Home-WiFi',
  'wifiQr.securityLabel': 'Security type',
  'wifiQr.securityAriaLabel': 'Wi-Fi security type',
  'wifiQr.security.wpa': 'WPA/WPA2/WPA3',
  'wifiQr.security.wep': 'WEP',
  'wifiQr.security.none': 'None',
  'wifiQr.passwordLabel': 'Password',
  'wifiQr.passwordPlaceholder': 'Enter Wi-Fi password',
  'wifiQr.showPassword': 'Show password',
  'wifiQr.hidePassword': 'Hide password',
  'wifiQr.hiddenNetwork': 'Hidden network (SSID not broadcast)',
  'wifiQr.privacyNote':
    'Your Wi-Fi password stays in browser memory and is never uploaded to any server.',
  'wifiQr.error.missingPassword':
    'Enter the Wi-Fi password, or choose None for an open network.',

  // Contact QR Code Generator
  'contactQr.title': 'Contact QR Code Generator (vCard)',
  'contactQr.description':
    'Create a scannable vCard contact QR code with name, phone, email, and address—generated locally in your browser with no uploads.',
  'contactQr.emptyMessage':
    'Enter a full name and contact details to preview your vCard QR code.',
  'contactQr.previewNote':
    'Uses standard vCard 3.0 format supported by Android and iPhone camera apps.',
  'contactQr.nameLabel': 'Full name',
  'contactQr.namePlaceholder': 'Aarav Sharma',
  'contactQr.phoneLabel': 'Phone (optional)',
  'contactQr.phonePlaceholder': '+91 98765 43210',
  'contactQr.emailLabel': 'Email (optional)',
  'contactQr.emailPlaceholder': 'name@example.com',
  'contactQr.addressLabel': 'Address (optional)',
  'contactQr.addressPlaceholder': 'Street, city, state, PIN code',
  'contactQr.privacyNote':
    'Your contact details are encoded only in your browser and never sent anywhere.',
  'contactQr.error.missingName': 'Enter a full name for the contact card.',

  // Barcode Generator
  'barcode.title': 'Barcode Generator',
  'barcode.description':
    'Create Code 128 and EAN-13 barcodes locally in your browser with EAN-13 check-digit validation, and download as PNG or SVG.',
  'barcode.gs1Note':
    'A barcode printed here does not give you a registered retail product number (GS1), and scanning depends on print quality.',
  'barcode.formatAriaLabel': 'Barcode format',
  'barcode.format.code128': 'Code 128',
  'barcode.format.ean13': 'EAN-13',
  'barcode.label.code128': 'Text or code (ASCII)',
  'barcode.label.ean13': 'EAN-13 number (13 digits)',
  'barcode.placeholder.code128': 'e.g. ITEM-12345',
  'barcode.placeholder.ean13': 'e.g. 8901234567890',
  'barcode.error.asciiOnly':
    'Code 128 supports standard ASCII characters (letters, numbers, and basic symbols) only.',
  'barcode.error.digitsOnly': 'EAN-13 accepts digits (0–9) only.',
  'barcode.error.ean12Digits':
    'Enter all 13 digits (check digit for these 12 digits is {expected}).',
  'barcode.error.eanWrongLength':
    'EAN-13 requires exactly 13 digits (currently {count}).',
  'barcode.error.eanInvalidCheck':
    'Invalid EAN-13 check digit. Expected {expected}, got {actual}.',
  'barcode.status.validCheckDigit': 'Valid EAN-13 check digit ({expected}).',
  'barcode.useSuggested': 'Use {value}',
  'barcode.renderError':
    'Could not render barcode for this value. Check the format and characters.',
  'barcode.previewAria': '{format} barcode for {value}',
  'barcode.previewFallbackAria': 'Barcode preview',
  'barcode.loading': 'Loading barcode renderer…',
  'barcode.emptyEan13': 'Enter a valid 13-digit EAN-13 number to preview.',
  'barcode.emptyCode128': 'Enter text or numbers above to preview.',
  'barcode.downloadPng': 'Download PNG',
  'barcode.downloadSvg': 'Download SVG',
  'barcode.barWidth': 'Bar width',
  'barcode.barHeight': 'Bar height',
  'barcode.quietMargin': 'Quiet margin',
  'barcode.showValue': 'Show number below bars',
  'barcode.barsColor': 'Bars',
  'barcode.backgroundColor': 'Background',
} as const;
