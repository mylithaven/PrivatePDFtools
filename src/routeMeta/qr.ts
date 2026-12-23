import type { ToolRouteMeta } from './types';

export const QR_TOOL_META: ToolRouteMeta[] = [
  {
    path: '/qr/qr-generator',
    category: 'qr',
    group: 'QR Tools',
    title: 'QR Code Generator',
    description: 'Create downloadable PNG QR codes from any text or URL right in your browser.',
    keywords: ['qr code', 'qr generator', 'make qr code', 'create qr', 'url to qr', 'text to qr', 'barcode'],
    seoTitle: 'QR Code Generator Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Generate PNG QR codes from text or URLs locally in your browser with qrcode. Customize size, colors, margin, and error correction. No uploads.',
    staticDescription:
      'Create PNG QR codes from any URL or text locally in your browser with customizable size, colors, quiet margin, and error correction. No uploads or tracking redirects.',
    hi: {
      heading: 'QR कोड बनाएँ',
      staticDescription:
        'PNG में QR कोड बनाएँ — किसी भी text या link से सीधे अपने browser में QR कोड तैयार करें। साइज़, रंग, मार्जिन और error correction अपने हिसाब से बदलें। कोई upload या tracking नहीं।',
    },
    mr: {
      heading: 'QR कोड बनवा',
      staticDescription:
        'PNG मध्ये QR कोड बनवा — कोणत्याही text किंवा लिंकवरून थेट तुमच्या browser मध्ये QR कोड तयार करा. साइज, रंग, मार्जिन आणि error correction स्वतः ठरवा. अपलोड किंवा ट्रॅकिंग नाही.',
    },
  },
  {
    path: '/qr/qr-reader',
    category: 'qr',
    group: 'QR Tools',
    title: 'QR Code Reader',
    description: 'Scan and decode QR codes from an uploaded image or your camera.',
    keywords: ['qr reader', 'qr scanner', 'scan qr code', 'decode qr', 'read qr', 'barcode scanner'],
    seoTitle: 'QR Code Reader & Scanner - Free | Private Toolkit',
    seoDescription:
      'Read and decode QR codes locally from an image upload or your camera using the built-in browser BarcodeDetector API. Zero uploads.',
    staticDescription:
      'Scan QR codes from uploaded images or your camera right inside your browser using BarcodeDetector where supported. Images and camera frames never leave your device.',
  },
  {
    path: '/qr/upi-qr',
    category: 'qr',
    group: 'QR Tools',
    title: 'UPI QR Code Generator',
    description: 'Create a static UPI payment QR code from a UPI ID, name, and optional amount.',
    keywords: ['upi qr', 'upi qr code generator', 'gpay qr', 'phonepe qr', 'paytm qr', 'bhim qr', 'payment qr', 'india upi'],
    seoTitle: 'UPI QR Code Generator - No Upload | Private Toolkit',
    seoDescription:
      'Generate a static UPI payment QR code (PNG) locally from your UPI ID, payee name, and optional amount. No uploads, redirects, or payments.',
    staticDescription:
      'Build a scannable UPI QR code from your UPI ID, payee name, and optional INR amount directly in your browser. Check the UPI ID carefully before printing or sharing—we do not process payments.',
    hi: {
      heading: 'UPI QR कोड बनाएँ',
      staticDescription:
        'अपनी UPI ID, नाम और तय रकम से सीधे browser में UPI पेमेंट QR कोड (PNG) बनाएँ। चेतावनी: प्रिंट या शेयर करने से पहले ₹1 का टेस्ट पेमेंट करके ज़रूर जाँचें।',
    },
    mr: {
      heading: 'UPI QR कोड बनवा',
      staticDescription:
        'तुमच्या UPI ID, नाव आणि ठरलेल्या रकमेवरून थेट browser मध्ये UPI पेमेंट QR कोड (PNG) बनवा. चेतावणी: प्रिंट किंवा शेअर करण्याआधी ₹1 चं टेस्ट पेमेंट करून नक्की तपासा.',
    },
  },
  {
    path: '/qr/wifi-qr',
    category: 'qr',
    group: 'QR Tools',
    title: 'Wi-Fi QR Code Generator',
    description: 'Create a QR code so guests can join your Wi-Fi without typing the password.',
    keywords: ['wifi qr', 'wifi qr code generator', 'share wifi qr', 'ssid qr', 'wpa2 qr', 'guest wifi'],
    seoTitle: 'Wi-Fi QR Code Generator - Free | Private Toolkit',
    seoDescription:
      'Generate a downloadable PNG Wi-Fi QR code (WPA/WPA2/WPA3, WEP, or open network) locally in your browser. Your Wi-Fi password never leaves your device.',
    staticDescription:
      'Create a scannable Wi-Fi QR code from your network name (SSID), security type, and password locally inside your browser so guests can connect quickly without uploading your password.',
  },
  {
    path: '/qr/contact-qr',
    category: 'qr',
    group: 'QR Tools',
    title: 'Contact QR Code Generator (vCard)',
    description: 'Create a vCard QR code with name, phone, email, and address.',
    keywords: ['contact qr', 'vcard qr', 'vcard qr code generator', 'business card qr', 'digital contact qr', 'save contact qr'],
    seoTitle: 'Contact (vCard) QR Code Generator - Free, No Upload',
    seoDescription:
      'Create a standard vCard 3.0 contact QR code (PNG) with name, phone, email, and address directly in your browser. No uploads or tracking redirects.',
    staticDescription:
      'Generate a scannable vCard 3.0 contact QR code containing name, phone number, email address, and postal address entirely in your browser with zero uploads.',
  },
  {
    path: '/qr/barcode-generator',
    category: 'qr',
    group: 'QR Tools',
    title: 'Barcode Generator (Code 128 & EAN-13)',
    description: 'Create Code 128 and EAN-13 barcodes with check-digit validation and download as PNG or SVG.',
    keywords: ['barcode generator', 'code 128', 'code128', 'ean 13', 'ean-13', 'ean13', 'barcode svg', 'barcode png', 'check digit'],
    seoTitle: 'Barcode Generator (Code 128 & EAN-13) - No Upload',
    seoDescription:
      'Generate Code 128 and EAN-13 barcodes locally with check-digit validation and PNG/SVG download. Does not provide a registered GS1 product number.',
    staticDescription:
      'Create Code 128 and EAN-13 barcodes directly in browser memory using JsBarcode and download as crisp PNG or SVG. Note: a printed barcode does not grant a registered retail GS1 product number, and scanning depends on print quality.',
  },
];
