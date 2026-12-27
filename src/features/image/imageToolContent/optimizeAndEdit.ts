import type { ToolGuideContent } from '../../pdf/pdfToolContent';

export const OPTIMIZE_EDIT_IMAGE_TOOL_CONTENT: Record<string, ToolGuideContent> = {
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
    hi: {
      steps: [
        'अपने डिवाइस से एक या ज़्यादा JPG, PNG या WebP फ़ोटो चुनें।',
        'सही चौड़ाई-ऊँचाई (pixels), प्रतिशत या प्रीसेट चुनें और चाहें तो अनुपात लॉक रखें।',
        'रीसाइज़ लागू करें और हर फ़ोटो अलग से या एक ZIP file में डाउनलोड करें।',
      ],
      privacyLines: [
        'रीसाइज़ करने का काम आपके browser में Web Worker और लोकल कैनवास पर होता है।',
        'आपकी फ़ोटो न तो डिवाइस से बाहर जाती हैं और न किसी सर्वर तक पहुँचती हैं।',
      ],
      faqs: [
        {
          question: 'सुझाव: चौड़ाई या ऊँचाई बदलते समय फ़ोटो खिंचने से कैसे बचाएँ?',
          answer: 'अनुपात लॉक (Aspect ratio lock) चालू रखें। एक मान बदलने पर दूसरा मान अपने-आप सही अनुपात में बदल जाएगा।',
        },
        {
          question: 'क्या मैं एक साथ कई फ़ोटो का साइज़ बदल सकता हूँ?',
          answer: 'हाँ। एक साथ कई फ़ोटो चुनें — सभी पर एक जैसी सेटिंग लागू होंगी और आप उन्हें अलग या ZIP में डाउनलोड कर सकते हैं।',
        },
        {
          question: 'चेतावनी: छोटी फ़ोटो को बहुत बड़ा करने पर क्या होता है?',
          answer: 'पिक्सल साइज़ तो बढ़ जाएगा, लेकिन असली साइज़ से ज़्यादा बड़ा करने पर फ़ोटो धुँधली या हल्की फटी दिख सकती है।',
        },
      ],
    },
    mr: {
      steps: [
        'तुमच्या डिवाइसवरून एक किंवा जास्त JPG, PNG किंवा WebP फोटो निवडा.',
        'अचूक रुंदी-उंची (pixels), टक्केवारी किंवा प्रीसेट निवडा आणि हवं असल्यास प्रमाण लॉक ठेवा.',
        'नवीन आकार लागू करा आणि प्रत्येक फोटो वेगळा किंवा एकत्र ZIP file मध्ये डाउनलोड करा.',
      ],
      privacyLines: [
        'आकार बदलण्याचं काम तुमच्या browser मध्ये Web Worker आणि लोकल कैनवासवर होतं.',
        'तुमचे फोटो डिवाइसच्या बाहेर जात नाहीत आणि कोणत्याही सर्व्हरवर पोहोचत नाहीत.',
      ],
      faqs: [
        {
          question: 'टीप: रुंदी किंवा उंची बदलताना फोटो ताणला जाऊ नये म्हणून काय करावं?',
          answer: 'प्रमाण लॉक (Aspect ratio lock) चालू ठेवा. एक आकडा बदलल्यावर दुसरा आकडा आपोआप योग्य प्रमाणात बदलतो.',
        },
        {
          question: 'एकाच वेळी अनेक फोटोचा आकार बदलता येतो का?',
          answer: 'हो. एकाच वेळी अनेक फोटो निवडा — सर्वांवर सारखीच सेटिंग लागू होते आणि ते वेगळे किंवा ZIP मध्ये डाउनलोड करता येतात.',
        },
        {
          question: 'चेतावणी: लहान फोटो खूप मोठा केल्यावर काय होतं?',
          answer: 'पिक्सेलचा आकार वाढतो, पण मूळ आकारापेक्षा मोठा केल्यास फोटो थोडा अस्पष्ट किंवा धुसर दिसू शकतो.',
        },
      ],
    },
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
    hi: {
      steps: [
        'अपने डिवाइस से एक या ज़्यादा फ़ोटो चुनें।',
        'नया फ़ॉर्मेट (JPG, PNG, WebP या 24-bit BMP) चुनें और JPG/WebP के लिए क्वालिटी सेट करें।',
        'browser में बदलें और हर file अलग से या ZIP में डाउनलोड करें।',
      ],
      privacyLines: [
        'फ़ॉर्मेट बदलने का काम आपके browser में Web Worker और लोकल कैनवास से होता है।',
        'कोई भी फ़ोटो किसी बाहरी सर्वर पर नहीं भेजी जाती।',
      ],
      faqs: [
        {
          question: 'चेतावनी: JPG या BMP में बदलने पर पारदर्शी हिस्से का क्या होता है?',
          answer: 'JPG और 24-bit BMP पारदर्शिता सपोर्ट नहीं करते, इसलिए पारदर्शी हिस्सा ठोस बैकग्राउंड पर आ जाता है और टूल पहले चेतावनी दिखाता है।',
        },
        {
          question: 'सुझाव: PNG की जगह WebP कब चुनना चाहिए?',
          answer: 'बारीक text या लोगो की साफ़ सफ़ाई के लिए PNG चुनें, और पारदर्शिता के साथ छोटा file साइज़ पाने के लिए WebP चुनें।',
        },
        {
          question: 'क्या फ़ॉर्मेट बदलने से पुरानी EXIF जानकारी हट जाती है?',
          answer: 'हाँ। दोबारा सेव करने पर नई file बनती है जिसमें पुराने कैमरे या GPS वाले EXIF टैग शामिल नहीं होते।',
        },
      ],
    },
    mr: {
      steps: [
        'तुमच्या डिवाइसवरून एक किंवा जास्त फोटो निवडा.',
        'नवीन फॉरमॅट (JPG, PNG, WebP किंवा 24-bit BMP) निवडा आणि JPG/WebP साठी क्वालिटी ठरवा.',
        'browser मध्ये रूपांतरित करा आणि प्रत्येक file वेगळी किंवा ZIP मध्ये डाउनलोड करा.',
      ],
      privacyLines: [
        'फॉरमॅट बदलण्याचं काम तुमच्या browser मध्ये Web Worker आणि लोकल कैनवासवर होतं.',
        'कोणताही फोटो बाहेरच्या सर्व्हरवर पाठवला जात नाही.',
      ],
      faqs: [
        {
          question: 'चेतावणी: JPG किंवा BMP मध्ये बदलल्यास पारदर्शक भागाचं काय होतं?',
          answer: 'JPG आणि 24-bit BMP पारदर्शकता सपोर्ट करत नाहीत, त्यामुळे पारदर्शक भाग एका रंगाच्या पार्श्वभूमीवर येतो आणि टूल आधी चेतावणी देतं.',
        },
        {
          question: 'टीप: PNG ऐवजी WebP कधी निवडावा?',
          answer: 'बारीक अक्षरं किंवा लोगो स्पष्ट ठेवण्यासाठी PNG निवडा, आणि पारदर्शकतेसह लहान file साइज हवा असल्यास WebP निवडा.',
        },
        {
          question: 'फॉरमॅट बदलल्यावर जुनी EXIF माहिती निघून जाते का?',
          answer: 'हो. पुन्हा सेव्ह करताना नवीन file बनते, ज्यामध्ये जुन्या कॅमेरा किंवा GPS चे EXIF टॅग नसतात.',
        },
      ],
    },
  },
  '/image/heic-converter': {
    steps: [
      'Select one or more HEIC, HEIF, AVIF, or SVG files from your device.',
      'Choose JPG or PNG output (adjust the quality slider for JPG; transparent areas turn white in JPG).',
      'Convert locally in your browser and download each file or a single ZIP archive.',
    ],
    privacyLines: [
      'All decoding and conversion stays strictly inside your browser memory with zero uploads.',
      'If your browser lacks native HEIC support, a local 1.4 MB libheif WebAssembly decoder loads from this site—never from a CDN.',
    ],
    faqs: [
      {
        question: 'Why does Safari convert HEIC instantly without downloading a decoder?',
        answer: 'iOS and macOS Safari include native HEIC decoding via createImageBitmap, so no extra download is needed. Other browsers lazily load the self-hosted libheif WebAssembly decoder only when needed.',
      },
      {
        question: 'Is it safe to convert SVG files?',
        answer: 'Yes. SVGs are loaded solely inside a detached <img> element and drawn to a canvas—SVG markup is never inserted into the page DOM.',
      },
      {
        question: 'What happens to transparency and Live Photos?',
        answer: 'When saving as JPG, transparent areas are filled with a solid white background. For Live Photos or multi-image HEIC containers, only the primary still image is converted. Images above 50 MP show a warning.',
      },
    ],
    hi: {
      steps: [
        'अपने डिवाइस से एक या ज़्यादा HEIC, HEIF, AVIF या SVG files चुनें।',
        'आउटपुट फ़ॉर्मेट JPG या PNG चुनें (JPG के लिए quality स्लाइडर सेट करें; JPG में पारदर्शी हिस्सा सफ़ेद हो जाता है)।',
        'अपने browser में कन्वर्ट करें और हर फ़ोटो अलग से या एक ZIP में डाउनलोड करें।',
      ],
      privacyLines: [
        'सारी डिकोडिंग और कन्वर्ज़न केवल आपके browser की मेमोरी में होती है — कोई upload नहीं होता।',
        'यदि आपके browser में बिल्ट-इन HEIC सपोर्ट नहीं है, तो इसी साइट से 1.4 MB का लोकल libheif WebAssembly डिकोडर लोड होता है — किसी बाहरी CDN से नहीं।',
      ],
      faqs: [
        {
          question: 'Safari बिना कोई डिकोडर डाउनलोड किए HEIC तुरंत कैसे बदल देता है?',
          answer: 'iOS और macOS Safari में पहले से HEIC डिकोडिंग मौजूद होती है, इसलिए कोई अतिरिक्त फ़ाइल डाउनलोड नहीं होती। बाकी browser केवल ज़रूरत पड़ने पर इसी साइट से लोकल libheif WebAssembly डिकोडर लोड करते हैं।',
        },
        {
          question: 'क्या SVG files को कन्वर्ट करना सुरक्षित है?',
          answer: 'हाँ। SVG केवल एक अलग <img> में लोड होकर canvas पर बनाया जाता है — SVG कोड को पेज पर नहीं जोड़ा जाता।',
        },
        {
          question: 'पारदर्शी हिस्से और Live Photos का क्या होता है?',
          answer: 'JPG के रूप में सेव करते समय पारदर्शी हिस्सों पर सफ़ेद बैकग्राउंड आ जाता है। Live Photos या मल्टी-इमेज HEIC में केवल मुख्य फ़ोटो बदली जाती है। 50 MP से बड़ी फ़ोटो पर चेतावनी दिखती है।',
        },
      ],
    },
    mr: {
      steps: [
        'तुमच्या डिवाइसवरून एक किंवा जास्त HEIC, HEIF, AVIF किंवा SVG files निवडा.',
        'आउटपुट फॉरमॅट JPG किंवा PNG निवडा (JPG साठी quality स्लायडर सेट करा; JPG मध्ये पारदर्शक भाग पांढरा होतो).',
        'तुमच्या browser मध्ये कन्व्हर्ट करा आणि प्रत्येक फोटो वेगळा किंवा एकाच ZIP मध्ये डाउनलोड करा.',
      ],
      privacyLines: [
        'सर्व डिकोडिंग आणि कन्व्हर्जन फक्त तुमच्या browser मेमरीमध्ये चालते — कोणतेही अपलोड होत नाही.',
        'तुमच्या browser मध्ये बिल्ट-इन HEIC सपोर्ट नसेल, तर याच साइटवरून 1.4 MB चा लोकल libheif WebAssembly डिकोडर लोड होतो — बाहेरच्या CDN वरून नाही.',
      ],
      faqs: [
        {
          question: 'Safari कोणताही डिकोडर डाउनलोड न करता HEIC लगेच कसे बदलतो?',
          answer: 'iOS आणि macOS Safari मध्ये आधीपासूनच HEIC डिकोडिंग असते, त्यामुळे वेगळी फाइल डाउनलोड होत नाही. इतर browser फक्त गरज असेल तेव्हाच याच साइटवरून लोकल libheif WebAssembly डिकोडर लोड करतात.',
        },
        {
          question: 'SVG files कन्व्हर्ट करणे सुरक्षित आहे का?',
          answer: 'हो. SVG फक्त एका वेगळ्या <img> मध्ये लोड होऊन canvas वर काढले जाते — SVG कोड पेजवर जोडला जात नाही.',
        },
        {
          question: 'पारदर्शक भाग आणि Live Photos चे काय होते?',
          answer: 'JPG म्हणून सेव्ह करताना पारदर्शक भागावर पांढरा बॅकग्राउंड येतो. Live Photos किंवा मल्टी-इमेज HEIC मध्ये फक्त मुख्य फोटो बदलला जातो. 50 MP पेक्षा मोठ्या फोटोसाठी इशारा दिसतो.',
        },
      ],
    },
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
    hi: {
      steps: [
        'अपने डिवाइस से कोई फ़ोटो चुनें ताकि उसका लाइव प्रीव्यू दिख सके।',
        'फ़ोटो क्रॉप करें, घुमाएँ, पलटें, या ब्राइटनेस, कॉन्ट्रास्ट और ब्लैक एंड वाइट सेट करें।',
        'तैयार फ़ोटो को PNG, JPG या WebP फ़ॉर्मेट में सेव करें।',
      ],
      privacyLines: [
        'क्रॉप, रोटेशन, रंग बदलाव और एक्सपोर्ट का पूरा काम सीधे आपके browser में होता है।',
        'आपकी असली फ़ोटो डिवाइस पर वैसी की वैसी रहती है और कभी upload नहीं होती।',
      ],
      faqs: [
        {
          question: 'क्या बदलाव मेरी असली फ़ोटो file को बदल देते हैं?',
          answer: 'नहीं। सारे बदलाव केवल मेमोरी में होते हैं और आप एडिट की गई एक नई फ़ोटो अलग से डाउनलोड करते हैं।',
        },
        {
          question: 'सुझाव: क्रॉप करने के कौन-कौन से विकल्प मिलते हैं?',
          answer: 'आप चौड़ाई, ऊँचाई और स्थिति के स्लाइडर चला सकते हैं या 1:1, 4:3, 16:9 जैसे तैयार अनुपात चुन सकते हैं।',
        },
        {
          question: 'चेतावनी: बहुत ज़्यादा मेगापिक्सल की फ़ोटो पर स्लाइडर थोड़ा धीमे क्यों चलते हैं?',
          answer: 'बहुत बड़ी फ़ोटो को लाइव प्रीव्यू में बार-बार दिखाने में डिवाइस की मेमोरी और प्रोसेसर पर ज़्यादा ज़ोर पड़ता है।',
        },
      ],
    },
    mr: {
      steps: [
        'तुमच्या डिवाइसवरून एक फोटो निवडा, म्हणजे थेट प्रिव्ह्यू दिसेल.',
        'फोटो क्रॉप करा, फिरवा, उलटवा किंवा ब्राइटनेस, कॉन्ट्रास्ट आणि ब्लॅक अँड व्हाइट सेट करा.',
        'तयार फोटो PNG, JPG किंवा WebP फॉरमॅटमध्ये सेव्ह करा.',
      ],
      privacyLines: [
        'क्रॉप, फिरवणं, रंगातील बदल आणि एक्सपोर्ट हे सगळं थेट तुमच्या browser मध्ये होतं.',
        'तुमचा मूळ फोटो डिवाइसवर तसाच सुरक्षित राहतो आणि कधीही अपलोड होत नाही.',
      ],
      faqs: [
        {
          question: 'केलेले बदल माझ्या मूळ फोटो file मध्ये बदल करतात का?',
          answer: 'नाही. सर्व बदल फक्त मेमरीमध्ये होतात आणि तुम्ही एडिट केलेला नवीन फोटो वेगळा डाउनलोड करता.',
        },
        {
          question: 'टीप: क्रॉप करण्यासाठी कोणते पर्याय मिळतात?',
          answer: 'तुम्ही रुंदी, उंची आणि जागेचे स्लाइडर हलवू शकता किंवा 1:1, 4:3, 16:9 असे तयार गुणोत्तर वापरू शकता.',
        },
        {
          question: 'चेतावणी: खूप मोठ्या मेगापिक्सेल फोटोवर स्लाइडर थोडे हळू का चालतात?',
          answer: 'खूप मोठा फोटो प्रिव्ह्यूमध्ये पुन्हा-पुन्हा दाखवण्यासाठी डिवाइसची मेमरी आणि प्रोसेसर जास्त वापरले जातात.',
        },
      ],
    },
  },
};
