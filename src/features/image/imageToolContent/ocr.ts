import type { ToolGuideContent } from '../../pdf/pdfToolContent';

export const OCR_IMAGE_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  '/image/ocr': {
    steps: [
      'Choose a photo or screenshot containing English text.',
      'Click Extract text to run local Tesseract.js OCR in a Web Worker.',
      'Copy the recognized text or download it as a .txt file.',
    ],
    privacyLines: [
      'OCR runs inside a local Web Worker using bundled Tesseract.js core and English data hosted on this site with no CDN requests.',
      'Your image and extracted text never leave your browser.',
    ],
    faqs: [
      {
        question: 'Which languages does Image OCR support?',
        answer: 'This tool recognizes English text. Separate Hindi Image to Text (OCR) and Marathi Image to Text (OCR) tools are available under Image Tools.',
      },
      {
        question: 'Can I use Image OCR offline?',
        answer: 'Yes. Click "Make OCR available offline" on the tool page to cache the local OCR worker, WASM cores, and language data in browser storage.',
      },
      {
        question: 'Why does OCR accuracy vary between images?',
        answer: 'Sharp, high-contrast, upright text works best; blurry, skewed, or stylized text can produce errors.',
      },
    ],
    hi: {
      steps: [
        'English text वाली कोई फ़ोटो या स्क्रीनशॉट अपने डिवाइस से चुनें।',
        'text निकालने वाले बटन पर क्लिक करें ताकि browser के अंदर ही OCR चले।',
        'पढ़ा गया text कॉपी करें या .txt file के रूप में डाउनलोड करें।',
      ],
      privacyLines: [
        'OCR आपके browser के अंदर ही इसी साइट पर रखी Tesseract.js और English डेटा file से चलता है।',
        'आपकी फ़ोटो और निकाला गया text कभी डिवाइस से बाहर नहीं जाता।',
      ],
      faqs: [
        {
          question: 'यह फ़ोटो OCR किन भाषाओं को पढ़ता है?',
          answer: 'यह टूल English text पढ़ता है। हिन्दी और मराठी फ़ोटो के लिए फ़ोटो टूल्स में अलग OCR टूल मौजूद हैं।',
        },
        {
          question: 'सुझाव: क्या मैं इसे बिना इंटरनेट (ऑफ़लाइन) इस्तेमाल कर सकता हूँ?',
          answer: 'हाँ। पेज पर मौजूद ऑफ़लाइन बटन पर क्लिक करके लोकल OCR file को एक बार browser कैश में सेव कर लें।',
        },
        {
          question: 'चेतावनी: कुछ फ़ोटो से text सही क्यों नहीं निकलता?',
          answer: 'सीधे, साफ़ और तेज़ कॉन्ट्रास्ट वाले अक्षर सबसे अच्छे पढ़े जाते हैं। धुँधली, तिरछी या डिज़ाइनदार लिखावट में गलती हो सकती है।',
        },
      ],
    },
    mr: {
      steps: [
        'English text असलेला फोटो किंवा स्क्रीनशॉट तुमच्या डिवाइसवरून निवडा.',
        'text काढण्याच्या बटणावर क्लिक करा, म्हणजे तुमच्या browser मध्येच OCR चालेल.',
        'वाचलेलं text कॉपी करा किंवा .txt file म्हणून डाउनलोड करा.',
      ],
      privacyLines: [
        'OCR तुमच्या browser मध्येच या साइटवर असलेल्या Tesseract.js आणि English डेटा file मधून चालतं.',
        'तुमचा फोटो आणि काढलेलं text कधीही डिवाइसच्या बाहेर जात नाही.',
      ],
      faqs: [
        {
          question: 'हे फोटो OCR कोणत्या भाषा वाचतं?',
          answer: 'हे टूल English text वाचतं. मराठी आणि हिंदी फोटोसाठी फोटो टूल्समध्ये वेगळे OCR टूल्स दिले आहेत.',
        },
        {
          question: 'टीप: हे ऑफलाइन वापरता येतं का?',
          answer: 'हो. पेजवरच्या ऑफलाइन बटणावर क्लिक करून लोकल OCR file एकदा browser कॅशमध्ये सेव्ह करून ठेवा.',
        },
        {
          question: 'चेतावणी: काही फोटोमधून text अचूक का येत नाही?',
          answer: 'सरळ, स्पष्ट आणि चांगला कॉन्ट्रास्ट असलेली अक्षरं सर्वात नीट वाचली जातात. धुसर, तिरक्या किंवा फॅन्सी अक्षरांत चूक होऊ शकते.',
        },
      ],
    },
  },
  '/image/hindi-ocr': {
    steps: [
      'Choose a clear photo, scan, or screenshot containing Hindi (Devanagari) text.',
      'Click Extract text to run local Tesseract.js Hindi OCR inside a Web Worker.',
      'Copy the recognized Hindi text or save it as a .txt file.',
    ],
    privacyLines: [
      'OCR runs inside a local Web Worker using bundled Tesseract.js core and Hindi trained data (~1.4 MB) hosted on this site with no CDN requests.',
      'Your image and extracted Hindi text never leave your browser.',
    ],
    faqs: [
      {
        question: 'Does Hindi Image OCR upload my photos or screenshots?',
        answer: 'No. Connect to the internet the first time you use this tool to load the local Hindi OCR files from this host—your images are never uploaded.',
      },
      {
        question: 'Can I use Hindi Image OCR offline?',
        answer: 'Yes. Click "Make OCR available offline" on the page to cache the local worker, WASM cores, and Hindi language data in browser storage.',
      },
      {
        question: 'Need English or Marathi image OCR instead?',
        answer: 'Dedicated Image to Text (English) and Marathi Image to Text (OCR) tools are available separately under Image Tools.',
      },
    ],
  },
  '/image/marathi-ocr': {
    steps: [
      'Choose a clear photo, scan, or screenshot containing Marathi (Devanagari) text.',
      'Click Extract text to run local Tesseract.js Marathi OCR inside a Web Worker.',
      'Copy the recognized Marathi text or save it as a .txt file.',
    ],
    privacyLines: [
      'OCR runs inside a local Web Worker using bundled Tesseract.js core and Marathi trained data (~1.9 MB) hosted on this site with no CDN requests.',
      'Your image and extracted Marathi text never leave your browser.',
    ],
    faqs: [
      {
        question: 'Does Marathi Image OCR upload my photos or screenshots?',
        answer: 'No. Connect to the internet the first time you use this tool to load the local Marathi OCR files from this host—your images are never uploaded.',
      },
      {
        question: 'Can I use Marathi Image OCR offline?',
        answer: 'Yes. Click "Make OCR available offline" on the page to cache the local worker, WASM cores, and Marathi language data in browser storage.',
      },
      {
        question: 'Need English or Hindi image OCR instead?',
        answer: 'Dedicated Image to Text (English) and Hindi Image to Text (OCR) tools are available separately under Image Tools.',
      },
    ],
  },
};
