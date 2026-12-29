import type { ToolRouteMeta } from '../types';

export const IMAGE_CONVERT_META: ToolRouteMeta[] = [
  {
    path: '/image/convert',
    category: 'image',
    group: 'Convert',
    title: 'Convert Image Format',
    description: 'Change pictures between JPG, PNG, WebP, and BMP.',
    keywords: ['png to jpg', 'jpg to png', 'webp to jpg', 'webp to png', 'bmp', 'change image format'],
    accepts: ['image'],
    inputMode: 'multiple',
    smartDropRank: 4,
    seoTitle: 'Convert Image Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Convert single or batch images between JPG, PNG, WebP, and BMP locally with optional target KB/MB size for JPG and WebP.',
    staticDescription:
      'Convert one or more pictures between JPG, PNG, WebP, and 24-bit BMP right inside your browser, with optional target KB/MB size for JPG/WebP and ZIP or separate downloads. No files are uploaded to any server.',
    hi: {
      heading: 'फ़ोटो का फ़ॉर्मेट बदलें (JPG, PNG, WebP)',
      staticDescription:
        'JPG, PNG, WebP और 24-bit BMP फ़ोटो को आपस में बदलें। JPG या BMP में बदलने पर पारदर्शी हिस्सा सफ़ेद बैकग्राउंड पर आता है। सारा काम बिना upload के browser में होता है।',
    },
    mr: {
      heading: 'फोटोचा फॉरमॅट बदला (JPG, PNG, WebP)',
      staticDescription:
        'JPG, PNG, WebP आणि 24-bit BMP फोटो परस्परांमध्ये बदला. JPG किंवा BMP मध्ये बदलल्यास पारदर्शक भाग पांढऱ्या पार्श्वभूमीवर येतो. सगळं काम अपलोडशिवाय browser मध्ये होतं.',
    },
  },
  {
    path: '/image/heic-converter',
    category: 'image',
    group: 'Convert',
    title: 'HEIC, AVIF & SVG to JPG/PNG',
    description: 'Convert iPhone HEIC/HEIF, AVIF, and SVG images to JPG, PNG, or WebP with target size.',
    keywords: ['heic to jpg', 'heic to png', 'heic to webp', 'heif', 'iphone photo', 'avif to jpg', 'avif to png', 'svg to png', 'svg to jpg', 'batch zip'],
    accepts: ['image'],
    inputMode: 'multiple',
    smartDropRank: 11,
    seoTitle: 'HEIC, AVIF & SVG to JPG/PNG | Private Toolkit',
    seoDescription:
      'Convert iPhone HEIC/HEIF, AVIF, and SVG images to JPG, PNG, or WebP locally with optional target KB/MB size and batch ZIP or separate downloads.',
    staticDescription:
      'Convert iPhone HEIC/HEIF photos, AVIF pictures, and SVG graphics to JPG, PNG, or WebP right inside your browser, with optional target KB/MB size for JPG/WebP and ZIP or separate downloads. Uses native decoding first and a lazy-loaded local libheif WebAssembly fallback with zero uploads or CDNs.',
    hi: {
      heading: 'HEIC, AVIF और SVG से JPG/PNG',
      staticDescription:
        'iPhone HEIC/HEIF फ़ोटो, AVIF इमेज और SVG ग्राफ़िक्स को सीधे अपने browser में JPG या PNG में बदलें। पहले browser का बिल्ट-इन डिकोडर उपयोग होता है और ज़रूरत पड़ने पर इसी साइट से लोकल libheif WebAssembly डिकोडर लोड होता है — बिना upload या CDN के।',
    },
    mr: {
      heading: 'HEIC, AVIF आणि SVG ते JPG/PNG',
      staticDescription:
        'iPhone HEIC/HEIF फोटो, AVIF इमेज आणि SVG ग्राफिक्स थेट तुमच्या browser मध्ये JPG किंवा PNG मध्ये बदला. आधी browser चा बिल्ट-इन डिकोडर वापरला जातो आणि गरज असल्यास याच साइटवरून लोकल libheif WebAssembly डिकोडर लोड होतो — अपलोड किंवा CDN शिवाय.',
    },
  },
  {
    path: '/image/ocr',
    category: 'image',
    group: 'Convert',
    title: 'Image to Text (OCR)',
    description: 'Copy English text out of one or more screenshots, photos, or document pictures.',
    keywords: ['picture to text', 'screenshot to text', 'photo to text', 'read text in image', 'ocr', 'grab text', 'english ocr', 'batch ocr'],
    accepts: ['image'],
    inputMode: 'multiple',
    smartDropRank: 9,
    seoTitle: 'Image to Text (English OCR) - Free | Private Toolkit',
    seoDescription:
      'Extract English text from one or more screenshots and photos locally with Tesseract.js. Save one .txt per image (ZIP/separate) or one combined .txt.',
    staticDescription:
      'Copy English text out of one or more images, photos, and screenshots locally in your browser using a single reused OCR worker. Save one .txt per image (as a ZIP or separate downloads) or one combined .txt with zero server or CDN calls. Accuracy varies with image quality.',
    hi: {
      heading: 'फ़ोटो से text निकालें (OCR)',
      staticDescription:
        'स्क्रीनशॉट, दस्तावेज़ या फ़ोटो में लिखा English text सीधे अपने browser में पढ़ें। निकाला गया text कॉपी करें या .txt file डाउनलोड करें — बिना file upload के।',
    },
    mr: {
      heading: 'फोटोमधून text काढा (OCR)',
      staticDescription:
        'स्क्रीनशॉट, कागदपत्र किंवा फोटोमधील English text थेट तुमच्या browser मध्ये वाचा. काढलेलं text कॉपी करा किंवा .txt file डाउनलोड करा — अपलोडशिवाय.',
    },
  },
  {
    path: '/image/hindi-ocr',
    category: 'image',
    group: 'Convert',
    title: 'Hindi Image to Text (OCR)',
    description: 'Extract Hindi (हिन्दी) text from one or more photos, scans, or screenshots.',
    keywords: [
      'hindi ocr',
      'hindi image to text',
      'hindi photo to text',
      'screenshot to hindi text',
      'devanagari ocr',
      'हिन्दी ocr',
      'हिंदी इमेज से टेक्स्ट',
      'ocr',
      'batch ocr',
    ],
    accepts: ['image'],
    inputMode: 'multiple',
    seoTitle: 'Hindi Image OCR (हिन्दी) | Private Toolkit',
    seoDescription:
      'Extract Hindi (Devanagari) text from one or more photos and screenshots locally with Tesseract.js. Save separate .txt/ZIP or one combined .txt.',
    staticDescription:
      'Extract Hindi (हिन्दी / Devanagari) text from one or more photos, scanned pages, and screenshots right inside your browser using a single reused OCR worker. Save one .txt per image (ZIP or separate) or one combined .txt with zero server or CDN calls. Accuracy varies with image quality.',
    hi: {
      heading: 'हिंदी फ़ोटो से text निकालें (OCR)',
      staticDescription:
        'फ़ोटो, स्कैन किए गए पेज और स्क्रीनशॉट से हिंदी (हिन्दी / देवनागरी) text सीधे अपने browser में निकालें। text को कॉपी करें या .txt file के रूप में सेव करें — बिना किसी सर्वर या CDN कॉल के।',
    },
    mr: {
      heading: 'हिंदी फोटोमधून text काढा (OCR)',
      staticDescription:
        'फोटो, स्कॅन केलेली पाने आणि स्क्रीनशॉटमधून हिंदी (हिन्दी / देवनागरी) text थेट तुमच्या browser मध्ये वाचा. text कॉपी करा किंवा .txt file सेव्ह करा — कोणत्याही सर्व्हर किंवा CDN कॉलशिवाय.',
    },
  },
  {
    path: '/image/marathi-ocr',
    category: 'image',
    group: 'Convert',
    title: 'Marathi Image to Text (OCR)',
    description: 'Extract Marathi (मराठी) text from one or more photos, scans, or screenshots.',
    keywords: [
      'marathi ocr',
      'marathi image to text',
      'marathi photo to text',
      'screenshot to marathi text',
      'devanagari ocr',
      'मराठी ocr',
      'मराठी इमेज टू टेक्स्ट',
      'ocr',
      'batch ocr',
    ],
    accepts: ['image'],
    inputMode: 'multiple',
    seoTitle: 'Marathi Image OCR (मराठी) | Private Toolkit',
    seoDescription:
      'Extract Marathi (Devanagari) text from one or more photos and screenshots locally with Tesseract.js. Save separate .txt/ZIP or one combined .txt.',
    staticDescription:
      'Extract Marathi (मराठी / Devanagari) text from one or more photos, scanned pages, and screenshots right inside your browser using a single reused OCR worker. Save one .txt per image (ZIP or separate) or one combined .txt with zero server or CDN calls. Accuracy varies with image quality.',
    hi: {
      heading: 'मराठी फ़ोटो से text निकालें (OCR)',
      staticDescription:
        'फ़ोटो, स्कैन किए गए पेज और स्क्रीनशॉट से मराठी (देवनागरी) text सीधे अपने browser में निकालें। text को कॉपी करें या .txt file के रूप में सेव करें — बिना किसी सर्वर या CDN कॉल के।',
    },
    mr: {
      heading: 'मराठी फोटोमधून text काढा (OCR)',
      staticDescription:
        'फोटो, स्कॅन केलेली पाने आणि स्क्रीनशॉटमधून मराठी (देवनागरी) text थेट तुमच्या browser मध्ये वाचा. text कॉपी करा किंवा .txt file सेव्ह करा — कोणत्याही सर्व्हर किंवा CDN कॉलशिवाय.',
    },
  },
];
