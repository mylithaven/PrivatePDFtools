import type { ToolGuideContent } from '../pdf/pdfToolContent';

export const IMAGE_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  '/image/compress': {
    steps: [
      'Drop one or more JPG, PNG, or WebP images into the picker.',
      'Pick JPG or WebP output and choose a quality slider or target file size.',
      'Compress locally and download images individually or as a ZIP.',
    ],
    privacyLines: [
      'Images are decoded and re-encoded locally using a Web Worker and browser Canvas.',
      'Your photos stay in device memory and are never uploaded.',
    ],
    faqs: [
      {
        question: 'How does the target file size option work?',
        answer: 'It runs a binary search across quality levels (5–96%) in your browser to find the highest quality that fits under your target size.',
      },
      {
        question: 'What if a full-resolution image cannot fit under my target size?',
        answer: 'The tool shows the smallest size achievable at full resolution and suggests trying WebP or resizing smaller first.',
      },
      {
        question: 'How are multiple compressed images downloaded?',
        answer: 'You can save each compressed image individually or download the entire batch together in a single ZIP file.',
      },
    ],
    hi: {
      steps: [
        'एक या ज़्यादा JPG, PNG या WebP फ़ोटो चुनें।',
        'आउटपुट फ़ॉर्मेट (JPG या WebP) चुनें और quality slider या तय file साइज़ सेट करें।',
        'फ़ोटो छोटी होने पर उन्हें एक-एक करके या एक साथ ZIP में डाउनलोड करें।',
      ],
      privacyLines: [
        'फ़ोटो आपके browser में Web Worker और Canvas की मदद से छोटी होती हैं।',
        'आपकी फ़ोटो इस डिवाइस की मेमोरी में रहती हैं और कहीं upload नहीं होतीं।',
      ],
      faqs: [
        {
          question: 'तय file साइज़ वाला विकल्प कैसे काम करता है?',
          answer: 'यह आपके browser में 5–96% तक अलग-अलग quality जाँचकर वह सबसे अच्छी quality चुनता है जो आपके तय साइज़ के अंदर फ़िट हो।',
        },
        {
          question: 'अगर पूरी साइज़ की फ़ोटो तय लिमिट से छोटी न हो सके तो क्या करें?',
          answer: 'टूल सबसे छोटा संभव साइज़ दिखाता है और WebP चुनने या पहले फ़ोटो का रेज़ोल्यूशन कम करने का सुझाव देता है।',
        },
        {
          question: 'एक साथ कई फ़ोटो कैसे डाउनलोड होंगी?',
          answer: 'आप हर फ़ोटो को अलग से सेव कर सकते हैं या सभी को एक ही ZIP file में डाउनलोड कर सकते हैं।',
        },
      ],
    },
    mr: {
      steps: [
        'एक किंवा जास्त JPG, PNG किंवा WebP फोटो निवडा.',
        'आउटपुट फॉरमॅट (JPG किंवा WebP) निवडा आणि quality slider किंवा ठरलेला file साइज सेट करा.',
        'फोटो लहान झाल्यावर एक-एक करून किंवा सगळे एकत्र ZIP मध्ये डाउनलोड करा.',
      ],
      privacyLines: [
        'फोटो तुमच्या browser मध्ये Web Worker आणि Canvas वापरून लहान केले जातात.',
        'तुमचे फोटो या डिवाइसच्या मेमरीमध्येच राहतात आणि कुठेही अपलोड होत नाहीत.',
      ],
      faqs: [
        {
          question: 'ठरलेल्या file साइजचा पर्याय कसा चालतो?',
          answer: 'हा तुमच्या browser मध्ये 5–96% दरम्यान वेगवेगळी quality तपासून तुमच्या ठरलेल्या साइजमध्ये बसणारी सर्वोत्तम quality निवडतो.',
        },
        {
          question: 'मूळ आकाराचा फोटो ठरलेल्या मर्यादेपेक्षा लहान झाला नाही तर काय करावं?',
          answer: 'हा टूल शक्य असलेला सर्वात लहान साइज दाखवतो आणि WebP निवडण्याचा किंवा आधी फोटोचा आकार छोटा करण्याचा सल्ला देतो.',
        },
        {
          question: 'एकाच वेळी अनेक फोटो कसे डाउनलोड करायचे?',
          answer: 'तुम्ही प्रत्येक फोटो वेगळा सेव्ह करू शकता किंवा सगळे फोटो एकाच ZIP file मध्ये डाउनलोड करू शकता.',
        },
      ],
    },
  },
  '/image/resize': {
    steps: [
      'Choose one or more images from your device.',
      'Set exact pixel dimensions, a percentage scale, or a preset with optional aspect ratio lock.',
      'Apply the resize and download images individually or in a ZIP.',
    ],
    privacyLines: [
      'Resizing runs locally on browser Canvas and OffscreenCanvas inside a Web Worker.',
      'No images ever leave your browser or touch an external server.',
    ],
    faqs: [
      {
        question: 'Can I keep proportions from distorting when entering width or height?',
        answer: 'Yes. Keep aspect ratio locked and updating either width or height adjusts the other dimension automatically.',
      },
      {
        question: 'Can I resize multiple images at once?',
        answer: 'Yes. Drop a batch of images to resize them with the same settings and download them individually or as a ZIP.',
      },
      {
        question: 'What happens if I enlarge a small image?',
        answer: 'Pixel dimensions increase as requested, though enlarging past the original size softens fine details.',
      },
    ],
  },
  '/image/convert': {
    steps: [
      'Select one or more images from your device.',
      'Choose JPG, PNG, WebP, or 24-bit BMP output (plus quality for JPG or WebP).',
      'Convert locally and download each file or a ZIP archive.',
    ],
    privacyLines: [
      'Format conversion runs inside your browser using Canvas and a Web Worker.',
      'No files are uploaded to any conversion server.',
    ],
    faqs: [
      {
        question: 'What happens to transparency when converting to JPG or BMP?',
        answer: 'JPG and 24-bit BMP do not support alpha transparency, so transparent pixels are flattened onto a solid background and the tool warns you first.',
      },
      {
        question: 'When should I pick WebP instead of PNG?',
        answer: 'Use PNG for lossless crisp text or graphics, and WebP for smaller file sizes while still supporting transparency.',
      },
      {
        question: 'Does converting strip original EXIF metadata?',
        answer: 'Yes. Re-encoding through Canvas creates a fresh file in the target format without copying original EXIF headers.',
      },
    ],
  },
  '/image/editor': {
    steps: [
      'Open an image from your device to load the live Canvas preview.',
      'Crop, rotate, flip, or adjust brightness, contrast, and grayscale.',
      'Export the edited result as PNG, JPG, or WebP.',
    ],
    privacyLines: [
      'All cropping, rotation, filter adjustments, and exports happen locally on browser Canvas.',
      'Your original photo stays untouched on your device and is never uploaded.',
    ],
    faqs: [
      {
        question: 'Are edits saved over my original image file?',
        answer: 'No. Edits are applied in memory so you download a separate edited copy.',
      },
      {
        question: 'What crop controls are included?',
        answer: 'You can set crop box coordinates and size directly or use aspect-ratio presets.',
      },
      {
        question: 'Why can high-megapixel photos feel slower on slider adjustments?',
        answer: 'Very large pixel buffers take more device memory and CPU to redraw live on Canvas.',
      },
    ],
  },
  '/image/watermark': {
    steps: [
      'Choose one or more JPG, PNG, WebP, or BMP images to watermark.',
      'Pick Text or Logo image, customize position (9-point grid or tiled), size, opacity, rotation, and edge margin.',
      'Click Apply watermark to export at full resolution and download files individually or together in a ZIP.',
    ],
    privacyLines: [
      'Watermarking and ZIP packaging run strictly inside your browser using Canvas and JSZip.',
      'Your photos and logo file never leave your device or touch a server.',
    ],
    faqs: [
      {
        question: 'Can I watermark a batch of photos at once?',
        answer: 'Yes. Select multiple images to apply the same watermark proportionally across every file and download the entire batch as a single ZIP archive.',
      },
      {
        question: 'What kind of logo file works best?',
        answer: 'A transparent PNG or WebP logo blends cleanly onto photos, and the opacity slider lets you make it subtle or prominent.',
      },
      {
        question: 'Does the watermark size match across differently sized photos?',
        answer: 'Yes. Size and margin scale as percentages of each image’s smaller dimension so previews and batch exports stay balanced.',
      },
    ],
  },
  '/image/favicon': {
    steps: [
      'Upload a logo or square image (512×512 PNG or SVG works best).',
      'Adjust fit mode (contain or cover), background color or transparency, padding, and corner radius while checking the live previews.',
      'Click Generate favicon ZIP to download all five PNG icons (16, 32, 180, 192, 512 px) and copy the HTML snippet for your site head.',
    ],
    privacyLines: [
      'All five PNG icons and the ZIP file are generated locally in your browser using Canvas and JSZip.',
      'Your brand artwork is never uploaded to any external server.',
    ],
    faqs: [
      {
        question: 'Which icon sizes are included in the ZIP?',
        answer: 'You get favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png (180×180), icon-192.png, and icon-512.png.',
      },
      {
        question: 'How do I keep tiny 16×16 and 32×32 icons looking sharp?',
        answer: 'Use a simple, high-contrast symbol with minimal text and leave little or no padding. The generator also uses multi-step downsampling for crisper edges.',
      },
      {
        question: 'Where do I paste the HTML snippet?',
        answer: 'Upload the extracted PNG files to your website root folder and paste the copied <link> tags inside the <head> section of your HTML.',
      },
    ],
  },
  '/image/remove-background': {
    steps: [
      'Click Download model to cache the local Xenova/modnet model and ONNX Runtime in your browser (~20–23 MB, stored under toolkit-models-v1).',
      'Choose a portrait or photo of a person (images are automatically resized to at most 1024 px for smooth local processing).',
      'Click Remove background, preview the transparent result on the checkerboard, and download as a PNG.',
    ],
    privacyLines: [
      'The AI model runs strictly inside a browser Web Worker using self-hosted files under /models/ and /ort/ with remote downloads disabled.',
      'Your photos never leave your device, and no third-party CDNs or Hugging Face servers are contacted.',
    ],
    faqs: [
      {
        question: 'What types of photos work best?',
        answer: 'Best for people and portraits. Because the lightweight MODNet model is trained for portrait matting, complex objects or products may have rough edges.',
      },
      {
        question: 'Is the model downloaded every time I visit the site?',
        answer: 'No. It is only downloaded when you click "Download model" and cached under "toolkit-models-v1" so future visits work immediately (and app updates do not wipe it). It is never precached during normal site visits.',
      },
      {
        question: 'Why are images resized to 1024 px before removing the background?',
        answer: 'Resizing the longest edge to 1024 px keeps memory use and processing time practical on laptops and mobile phones, while WebGPU acceleration is used when supported with automatic WASM fallback.',
      },
    ],
    hi: {
      steps: [
        'पहली बार मॉडल डाउनलोड बटन पर क्लिक करके लोकल MODNet मॉडल (~20–23 MB) अपने browser में सेव करें।',
        'किसी व्यक्ति या पोर्ट्रेट की फ़ोटो चुनें (आसान प्रोसेसिंग के लिए बड़ी फ़ोटो अपने-आप 1024 px तक छोटी हो जाती है)।',
        'background हटाएँ, चेकरबोर्ड पर पारदर्शी प्रीव्यू देखें और PNG में डाउनलोड करें।',
      ],
      privacyLines: [
        'AI मॉडल आपके browser के अंदर Web Worker में चलता है और इसी साइट पर होस्ट की गई files इस्तेमाल करता है।',
        'आपकी फ़ोटो डिवाइस से बाहर नहीं जाती और किसी बाहरी सर्वर या CDN से संपर्क नहीं होता।',
      ],
      faqs: [
        {
          question: 'किस तरह की फ़ोटो पर सबसे अच्छा रिज़ल्ट मिलता है?',
          answer: 'यह टूल लोगों और पोर्ट्रेट फ़ोटो के लिए सबसे अच्छा काम करता है। मॉडल हल्का और पोर्ट्रेट के लिए बना है, इसलिए बाकी चीज़ों या प्रोडक्ट के किनारे थोड़े रफ़ दिख सकते हैं।',
        },
        {
          question: 'क्या हर बार साइट खोलने पर मॉडल डाउनलोड होगा?',
          answer: 'नहीं। मॉडल केवल आपके क्लिक करने पर डाउनलोड होता है और browser के कैश में सेव रहता है, इसलिए अगली बार तुरंत काम करता है।',
        },
        {
          question: 'background हटाने से पहले फ़ोटो 1024 px क्यों की जाती है?',
          answer: 'ऐसा करने से फ़ोन और लैपटॉप की मेमोरी ज़्यादा नहीं भरती और काम जल्दी पूरा होता है। सपोर्ट होने पर WebGPU, वरना WASM का उपयोग होता है।',
        },
      ],
    },
    mr: {
      steps: [
        'पहिल्यांदा मॉडेल डाउनलोड बटणावर क्लिक करून लोकल MODNet मॉडेल (~20–23 MB) तुमच्या browser मध्ये सेव्ह करा.',
        'माणसाचा किंवा पोर्ट्रेट फोटो निवडा (सोप्या प्रोसेसिंगसाठी मोठा फोटो आपोआप 1024 px पर्यंत लहान होतो).',
        'background काढा, चेकरबोर्डवर पारदर्शक प्रिव्ह्यू पहा आणि PNG मध्ये डाउनलोड करा.',
      ],
      privacyLines: [
        'AI मॉडेल तुमच्या browser मधील Web Worker मध्ये चालतं आणि या साइटवरच ठेवलेल्या files वापरतं.',
        'तुमचा फोटो डिवाइसच्या बाहेर जात नाही आणि कोणत्याही बाहेरच्या सर्व्हर किंवा CDN शी संपर्क होत नाही.',
      ],
      faqs: [
        {
          question: 'कोणत्या प्रकारच्या फोटोवर सर्वात चांगलं काम होतं?',
          answer: 'हा टूल माणसांच्या आणि पोर्ट्रेट फोटोवर सर्वात चांगला चालतो. मॉडेल हलकं आणि पोर्ट्रेटसाठी बनवलं असल्यामुळे इतर वस्तू किंवा प्रॉडक्टच्या कडा थोड्या खरबरीत दिसू शकतात.',
        },
        {
          question: 'प्रत्येक वेळी साइट उघडल्यावर मॉडेल डाउनलोड होतं का?',
          answer: 'नाही. मॉडेल फक्त तुम्ही क्लिक केल्यावर डाउनलोड होतं आणि browser कॅशमध्ये सेव्ह राहतं, त्यामुळे पुढच्या वेळी लगेच चालतं.',
        },
        {
          question: 'background काढण्याआधी फोटो 1024 px का केला जातो?',
          answer: 'असं केल्यामुळे फोन आणि लॅपटॉपची मेमरी जास्त भरत नाही आणि काम लवकर होतं. सपोर्ट असेल तेव्हा WebGPU, नाहीतर WASM वापरलं जातं.',
        },
      ],
    },
  },
  '/image/metadata': {
    steps: [
      'Drop a JPG, PNG, or WebP photo to inspect readable EXIF, camera, and GPS tags.',
      'Pick an output format (PNG, JPG, or WebP) and quality setting.',
      'Re-encode via Canvas and download the cleaned image.',
    ],
    privacyLines: [
      'EXIF parsing and Canvas re-encoding happen strictly inside browser memory.',
      'Your photos and any embedded GPS coordinates never leave your device.',
    ],
    faqs: [
      {
        question: 'How does metadata removal work?',
        answer: 'The image pixels are drawn onto a fresh HTML Canvas and re-encoded, stripping EXIF, GPS, XMP, IPTC, and text chunks.',
      },
      {
        question: 'Does re-encoding remove everything from a file?',
        answer: 'Standard metadata blocks are stripped, though visual information inside the pixels themselves (such as visible timestamps or watermarks) stays.',
      },
      {
        question: 'Will my photo turn sideways after stripping EXIF orientation?',
        answer: 'No. Orientation is baked into the exported pixel layout so the cleaned photo stays upright.',
      },
    ],
    hi: {
      steps: [
        'JPG, PNG या WebP फ़ोटो डालें और उसमें छुपी EXIF, कैमरे और GPS जानकारी देखें।',
        'नई file का फ़ॉर्मेट (PNG, JPG या WebP) और quality चुनें।',
        'Canvas से दोबारा बनाकर साफ़ की गई फ़ोटो डाउनलोड करें।',
      ],
      privacyLines: [
        'EXIF जाँचने और नई फ़ोटो बनाने का पूरा काम आपके browser की मेमोरी में होता है।',
        'आपकी फ़ोटो और उसकी GPS location कभी डिवाइस से बाहर नहीं जाती।',
      ],
      faqs: [
        {
          question: 'फ़ोटो से जानकारी हटाने का काम कैसे होता है?',
          answer: 'फ़ोटो के पिक्सल एक नए HTML Canvas पर बनाए जाते हैं और दोबारा सेव किए जाते हैं, जिससे EXIF, GPS, XMP और IPTC डेटा हट जाता है।',
        },
        {
          question: 'क्या इससे फ़ोटो में दिखने वाली तारीख या वॉटरमार्क भी हट जाते हैं?',
          answer: 'नहीं। केवल फ़ोटो के अंदर छुपा डेटा हटता है। जो जानकारी फ़ोटो के ऊपर तस्वीर में दिखती है, वह वहीं रहती है।',
        },
        {
          question: 'EXIF हटाने के बाद क्या मेरी फ़ोटो टेढ़ी हो जाएगी?',
          answer: 'नहीं। सही दिशा (orientation) पहले ही पिक्सल में सेव हो जाती है, इसलिए साफ़ की गई फ़ोटो सीधी ही रहती है।',
        },
      ],
    },
    mr: {
      steps: [
        'JPG, PNG किंवा WebP फोटो निवडा आणि त्यातील लपलेली EXIF, कॅमेरा आणि GPS माहिती पहा.',
        'नवीन file चा फॉरमॅट (PNG, JPG किंवा WebP) आणि quality निवडा.',
        'Canvas वरून पुन्हा तयार करून स्वच्छ केलेला फोटो डाउनलोड करा.',
      ],
      privacyLines: [
        'EXIF तपासण्याचं आणि नवीन फोटो तयार करण्याचं सगळं काम तुमच्या browser मेमरीमध्ये होतं.',
        'तुमचा फोटो आणि त्याची GPS location कधीही डिवाइसच्या बाहेर जात नाही.',
      ],
      faqs: [
        {
          question: 'फोटोमधून माहिती कशी काढली जाते?',
          answer: 'फोटोचे पिक्सेल एका नवीन HTML Canvas वर काढून पुन्हा सेव्ह केले जातात, त्यामुळे EXIF, GPS, XMP आणि IPTC डेटा निघून जातो.',
        },
        {
          question: 'याने फोटोवर दिसणारी तारीख किंवा वॉटरमार्कही निघतो का?',
          answer: 'नाही. फक्त फोटोच्या आत लपलेला डेटा निघतो. जी माहिती थेट फोटोवर चित्रात दिसते, ती तशीच राहते.',
        },
        {
          question: 'EXIF काढल्यावर माझा फोटो वाकडा होईल का?',
          answer: 'नाही. फोटोची योग्य दिशा (orientation) आधीच पिक्सेलमध्ये सेव्ह होते, त्यामुळे स्वच्छ केलेला फोटो सरळच राहतो.',
        },
      ],
    },
  },
  '/image/blur': {
    steps: [
      'Choose a JPG, PNG, WebP, or BMP image from your device.',
      'Select Blur, Pixelate, or Solid black, then drag rectangles over the areas you want to hide.',
      'Drag boxes to reposition, use Undo or Remove box as needed, pick an output format, and click Apply & download.',
    ],
    privacyLines: [
      'All drawing, blurring, pixelation, black-out rendering, and image exports run locally on browser Canvas.',
      'Re-encoding through Canvas also strips original EXIF metadata, and your image never leaves your device.',
    ],
    faqs: [
      {
        question: 'Is blur safe for hiding passwords, IDs, or private numbers?',
        answer: 'No. Blur and pixelation are weaker than a solid black block because blurred text or faces can sometimes be guessed or partially recovered. Always use Solid black for sensitive information.',
      },
      {
        question: 'Does the download keep my image’s original resolution?',
        answer: 'Yes. The live preview scales large images to fit smoothly on screen, while the exported file renders every box at full original pixel dimensions.',
      },
      {
        question: 'Does this work with touch screens on phones and tablets?',
        answer: 'Yes. Pointer events with touch-action disabled on the canvas let you draw and move rectangles smoothly with a finger without scrolling the page.',
      },
    ],
  },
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
