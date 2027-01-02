import type { ToolRouteMeta } from './types';

export const QR_TOOL_META: ToolRouteMeta[] = [
  {
    path: '/qr/qr-generator',
    layout: 'wide',
    category: 'qr',
    group: 'QR Tools',
    title: 'QR Code Generator',
    description: 'Create single or bulk PNG QR codes (up to 200 lines) from text or links locally.',
    keywords: ['qr code', 'qr generator', 'bulk qr', 'batch qr', 'make qr code', 'create qr', 'url to qr', 'text to qr', 'zip'],
    accepts: [],
    inputMode: 'text',
    seoTitle: 'QR Code Generator Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Generate single or bulk PNG QR codes (up to 200 lines) locally in your browser. Export as ZIP or separate files. No uploads; UPI stays single.',
    staticDescription:
      'Create single or bulk PNG QR codes (up to 200 lines at a time) from any URL or text locally in your browser with customisable size, colours, quiet margin, and error correction. Export as a ZIP or separate PNGs. UPI payment QR codes stay single-only.',
    hi: {
      heading: 'QR कोड बनाएँ',
      staticDescription:
        'PNG में एक या एक साथ 200 तक QR कोड बनाएँ — हर लाइन में एक text या link लिखें और ZIP या अलग-अलग PNG डाउनलोड करें। साइज़, रंग, मार्जिन और error correction बदलें। UPI पेमेंट QR बल्क मोड से बाहर हैं।',
    },
    mr: {
      heading: 'QR कोड बनवा',
      staticDescription:
        'PNG मध्ये एक किंवा एका वेळी 200 पर्यंत QR कोड बनवा — प्रत्येक ओळीत एक text किंवा लिंक लिहा आणि ZIP किंवा वेगवेगळ्या PNG डाउनलोड करा. साइज, रंग, मार्जिन आणि error correction ठरवा. UPI पेमेंट QR बल्क मोडमधून वगळले आहेत.',
    },
  },
  {
    path: '/qr/qr-reader',
    category: 'qr',
    group: 'QR Tools',
    title: 'QR Code Reader',
    description: 'Scan and decode QR codes from one or multiple images or your live camera.',
    keywords: ['qr reader', 'qr scanner', 'batch qr scan', 'scan multiple qr codes', 'scan qr code', 'decode qr', 'read qr', 'barcode scanner'],
    accepts: ['image'],
    inputMode: 'multiple',
    seoTitle: 'QR Code Reader & Scanner - Free | Private Toolkit',
    seoDescription:
      'Read QR codes locally from one or multiple images or live camera using BarcodeDetector. Copy all or download .txt/.csv. Links never auto-open.',
    staticDescription:
      'Scan QR codes sequentially from one or multiple uploaded images or your live camera right inside your browser using BarcodeDetector where supported. Copy all results or download them as .txt or .csv. Links are never opened automatically and images never leave your device.',
    hi: {
      heading: 'QR कोड रीडर (फ़ोटो व कैमरे से स्कैन)',
      staticDescription:
        'सपोर्ट करने वाले browser में BarcodeDetector की मदद से एक या ज़्यादा फ़ोटो को एक-एक करके या डिवाइस कैमरे से QR कोड स्कैन करें। रिज़ल्ट को कॉपी करें या .txt/.csv में डाउनलोड करें। कोई लिंक अपने-आप नहीं खुलता और आपकी तस्वीर कभी डिवाइस से बाहर नहीं जाती।',
    },
    mr: {
      heading: 'QR कोड रीडर (फोटो व कॅमेऱ्याने स्कॅन)',
      staticDescription:
        'सपोर्ट असलेल्या browser मध्ये BarcodeDetector च्या मदतीने एक किंवा अधिक फोटो एक-एक करून किंवा कॅमेऱ्याने QR कोड स्कॅन करा. निकाल कॉपी करा किंवा .txt/.csv मध्ये डाउनलोड करा. कोणतीही लिंक आपोआप उघडत नाही आणि फोटो कधीही डिवाइसबाहेर जात नाहीत.',
    },
  },
  {
    path: '/qr/upi-qr',
    layout: 'wide',
    category: 'qr',
    group: 'QR Tools',
    title: 'UPI QR Code Generator',
    description: 'Create a static UPI payment QR code from a UPI ID, name, and optional amount.',
    keywords: ['upi qr', 'upi qr code generator', 'gpay qr', 'phonepe qr', 'paytm qr', 'bhim qr', 'payment qr', 'india upi'],
    accepts: [],
    inputMode: 'text',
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
    layout: 'wide',
    category: 'qr',
    group: 'QR Tools',
    title: 'Wi-Fi QR Code Generator',
    description: 'Create a QR code so guests can join your Wi-Fi without typing the password.',
    keywords: ['wifi qr', 'wifi qr code generator', 'share wifi qr', 'ssid qr', 'wpa2 qr', 'guest wifi'],
    accepts: [],
    inputMode: 'text',
    seoTitle: 'Wi-Fi QR Code Generator - Free | Private Toolkit',
    seoDescription:
      'Generate a downloadable PNG Wi-Fi QR code (WPA/WPA2/WPA3, WEP, or open network) locally in your browser. Your Wi-Fi password never leaves your device.',
    staticDescription:
      'Create a scannable Wi-Fi QR code from your network name (SSID), security type, and password locally inside your browser so guests can connect quickly without uploading your password.',
    hi: {
      heading: 'Wi-Fi QR कोड बनाएँ',
      staticDescription:
        'अपने नेटवर्क के नाम (SSID), सुरक्षा प्रकार और पासवर्ड से सीधे browser में Wi-Fi QR कोड बनाएँ ताकि मेहमान पासवर्ड टाइप किए बिना जुड़ सकें। आपका पासवर्ड कहीं upload नहीं होता।',
    },
    mr: {
      heading: 'Wi-Fi QR कोड बनवा',
      staticDescription:
        'तुमच्या नेटवर्कचे नाव (SSID), सुरक्षा प्रकार आणि पासवर्डवरून थेट browser मध्ये Wi-Fi QR कोड बनवा, जेणेकरून पाहुणे पासवर्ड टाइप न करता जोडू शकतील. तुमचा पासवर्ड अपलोड होत नाही.',
    },
  },
  {
    path: '/qr/contact-qr',
    layout: 'wide',
    category: 'qr',
    group: 'QR Tools',
    title: 'Contact QR Code Generator (vCard)',
    description: 'Create a vCard QR code with name, phone, email, and address.',
    keywords: ['contact qr', 'vcard qr', 'vcard qr code generator', 'business card qr', 'digital contact qr', 'save contact qr'],
    accepts: [],
    inputMode: 'text',
    seoTitle: 'Contact (vCard) QR Generator | Private Toolkit',
    seoDescription:
      'Create a standard vCard 3.0 contact QR code (PNG) with name, phone, email, and address directly in your browser. No uploads or tracking redirects.',
    staticDescription:
      'Generate a scannable vCard 3.0 contact QR code containing name, phone number, email address, and postal address entirely in your browser with zero uploads.',
    hi: {
      heading: 'कॉन्टैक्ट QR कोड बनाएँ (vCard)',
      staticDescription:
        'नाम, फ़ोन नंबर, ईमेल और पते वाला मानक vCard 3.0 कॉन्टैक्ट QR कोड सीधे अपने browser में बनाएँ। आपका कोई भी विवरण इंटरनेट पर नहीं भेजा जाता।',
    },
    mr: {
      heading: 'कॉन्टॅक्ट QR कोड बनवा (vCard)',
      staticDescription:
        'नाव, फोन नंबर, ईमेल आणि पत्ता असलेला प्रमाणित vCard 3.0 कॉन्टॅक्ट QR कोड थेट तुमच्या browser मध्ये बनवा. तुमची कोणतीही माहिती इंटरनेटवर पाठवली जात नाही.',
    },
  },
  {
    path: '/qr/barcode-generator',
    category: 'qr',
    group: 'QR Tools',
    title: 'Barcode Generator (Code 128 & EAN-13)',
    description: 'Create single or bulk Code 128 and EAN-13 barcodes (up to 200 lines) with check-digit validation.',
    keywords: ['barcode generator', 'bulk barcode', 'batch barcode', 'code 128', 'code128', 'ean 13', 'ean-13', 'ean13', 'barcode svg', 'barcode png', 'check digit', 'zip'],
    accepts: [],
    inputMode: 'text',
    layout: 'split',
    seoTitle: 'Barcode Generator (EAN/128) | Private Toolkit',
    seoDescription:
      'Generate single or bulk Code 128 and EAN-13 barcodes (up to 200 lines) with check-digit validation and ZIP or separate PNG download. No GS1 ID.',
    staticDescription:
      'Create single Code 128 and EAN-13 barcodes (PNG/SVG) or bulk batches of up to 200 lines (ZIP or separate PNGs) directly in browser memory using JsBarcode, with per-line EAN-13 check-digit validation. Note: a printed barcode does not grant a registered retail GS1 product number, and scanning depends on print quality.',
    hi: {
      heading: 'बारकोड जनरेटर (Code 128 और EAN-13)',
      staticDescription:
        'सीधे browser में JsBarcode से एक या एक साथ 200 तक Code 128 और EAN-13 बारकोड बनाएँ। EAN-13 चेक-अंक की हर लाइन पर जाँच होती है; PNG को ZIP या अलग-अलग फ़ाइल डाउनलोड करें। यहाँ बने बारकोड से GS1 नंबर नहीं मिलता।',
    },
    mr: {
      heading: 'बारकोड जनरेटर (Code 128 आणि EAN-13)',
      staticDescription:
        'थेट browser मध्ये JsBarcode ने एक किंवा एका वेळी 200 पर्यंत Code 128 आणि EAN-13 बारकोड बनवा. EAN-13 चेक-अंकाची प्रत्येक ओळीवर तपासणी होते; PNG फाइल्स ZIP किंवा वेगवेगळ्या डाउनलोड करा. इथे बनवलेल्या बारकोडने GS1 नंबर मिळत नाही.',
    },
  },
];
