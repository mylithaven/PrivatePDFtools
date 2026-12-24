import type { ToolGuideContent } from '../../pdf/pdfToolContent';

export const CREATE_PRIVACY_IMAGE_TOOL_CONTENT: Record<string, ToolGuideContent> = {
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
  '/image/id-card-merger': {
    steps: [
      'Choose the front photo and the back photo of your ID card (Aadhaar, driving licence, voter ID, or PAN).',
      'Pick Stacked (portrait A4) or Side by side (landscape A4), choose Actual size (85.6 × 54 mm) or Fit to page, adjust margins, and add an optional purpose line such as "For [purpose] only - [date]".',
      'Check the live A4 preview and download your print-ready sheet as PDF or 300 DPI PNG.',
    ],
    privacyLines: [
      'Your ID card photos are combined strictly inside your browser using HTML Canvas and pdf-lib.',
      'No ID image, number, or purpose text is ever uploaded to any server or stored outside memory.',
    ],
    faqs: [
      {
        question: 'How do I print the cards at exact physical size?',
        answer: 'Choose "Actual size (85.6 × 54 mm)", download as PDF, and select "Actual size / 100%" in your printer dialog instead of "Fit to page".',
      },
      {
        question: 'Why add a "For [purpose] only - [date]" line across the cards?',
        answer: 'Marking photocopies with the specific purpose and date helps prevent misuse if a KYC copy is ever misplaced or shared beyond that request.',
      },
      {
        question: 'Will corners or numbers on my ID card be cropped?',
        answer: 'No. Both photos are contain-fitted to preserve their original proportions so every corner, photo, QR code, and digit stays visible.',
      },
    ],
  },
  '/image/passport-photo-sheet': {
    steps: [
      'Choose one clear portrait photo and drag or zoom inside the frame to center your face.',
      'Select a preset size (35×45 mm, 2×2 inch, 35×35 mm, 25×35 mm) or enter custom millimetre dimensions. Check the size your form requires.',
      'Pick a 4×6 inch or A4 sheet with 6, 8, or 12 copies, toggle cut guides if needed, and download at 300 DPI as PDF or PNG.',
    ],
    privacyLines: [
      'Cropping, 300 DPI sheet rendering, and PDF generation run strictly inside your browser using Canvas and pdf-lib.',
      'Your portrait photo never leaves your device or touches an external server.',
    ],
    faqs: [
      {
        question: 'Which photo size should I pick?',
        answer: 'Check the size your form requires. 35 × 45 mm is common for Indian passports and many forms, while 2 × 2 inch (50.8 × 50.8 mm) is used for US visas and OCI applications.',
      },
      {
        question: 'Why do 12 copies of 2×2 inch not fit on a 4×6 inch sheet?',
        answer: 'A 4×6 inch sheet is physically 101.6 × 152.4 mm, which holds at most 6 true-size 2×2 inch (50.8 × 50.8 mm) photos. Switch to A4 to print 8 or 12 copies without shrinking them.',
      },
      {
        question: 'How do I make sure printed copies match exact millimetre dimensions?',
        answer: 'Download as PDF and print at "Actual size / 100%" (disable "Scale to fit" or "Borderless scaling") so every tile stays true to its millimetre measurements.',
      },
    ],
  },
  '/image/screenshot-splitter': {
    steps: [
      'Choose a tall scrolling screenshot or wide image (PNG, JPG, or WebP). Direction is detected automatically and can be switched between Vertical and Horizontal.',
      'Split by an equal number of parts (2–50) or by a fixed tile height/width in pixels, checking the dashed cut lines in the preview.',
      'Choose PNG or JPG tiles and download everything as a ZIP archive or as a multi-page A4 PDF with auto, portrait, or landscape pages.',
    ],
    privacyLines: [
      'Image slicing, ZIP creation, and multi-page A4 PDF generation run strictly inside your browser using Canvas, JSZip, and pdf-lib.',
      'Your screenshots and images never leave your device or touch any external server.',
    ],
    faqs: [
      {
        question: 'When should I split by equal parts vs tile height?',
        answer: 'Use equal parts when you want a fixed number of slides or pages (for example 4 carousel panels or 3 equal strips). Use tile height/width when you want each slice to match a specific pixel size, with the last tile holding any remainder.',
      },
      {
        question: 'Should I choose PNG or JPG?',
        answer: 'Choose PNG for screenshots, chats, invoices, or text-heavy pages so lettering stays razor sharp. Choose JPG if you want a smaller ZIP or PDF file for photographic banners.',
      },
      {
        question: 'How are vertical tiles placed on A4 PDF pages?',
        answer: 'Each tile gets its own A4 page, scaled proportionally to fit inside your chosen margin without cropping. Vertical tiles align to the top margin so scrolling screenshots read naturally from page to page.',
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
    hi: {
      steps: [
        'अपने डिवाइस से कोई JPG, PNG, WebP या BMP फ़ोटो चुनें।',
        'ब्लर, पिक्सल या ठोस काला बॉक्स चुनें, फिर फ़ोटो पर छिपाने वाली जगह पर बॉक्स खींचें।',
        'बॉक्स को खिसकाकर सही सेट करें, PNG या JPG फ़ॉर्मेट चुनें और डाउनलोड करें।',
      ],
      privacyLines: [
        'बॉक्स बनाना, ब्लर या काला करना और नई फ़ोटो सेव करना सीधे आपके browser में होता है।',
        'दोबारा सेव करने से पुरानी EXIF जानकारी भी हट जाती है और फ़ोटो डिवाइस से बाहर नहीं जाती।',
      ],
      faqs: [
        {
          question: 'चेतावनी: क्या पासवर्ड, नंबर या ID छिपाने के लिए ब्लर सुरक्षित है?',
          answer: 'नहीं। ब्लर या पिक्सल किए गए अक्षर कभी-कभी पढ़े जा सकते हैं। पासवर्ड, Aadhaar, PAN या बैंक नंबर के लिए हमेशा ठोस काला बॉक्स (Solid black) चुनें।',
        },
        {
          question: 'क्या डाउनलोड की गई फ़ोटो असली साइज़ जितनी साफ़ रहती है?',
          answer: 'हाँ। स्क्रीन पर प्रीव्यू फ़िट दिखता है, लेकिन डाउनलोड होने वाली फ़ोटो पूरे असली रिज़ॉल्यूशन में बनती है।',
        },
        {
          question: 'सुझाव: क्या यह फ़ोन और टैबलेट की टच स्क्रीन पर भी चलता है?',
          answer: 'हाँ। फ़ोटो पर उँगली से बॉक्स खींचते समय पेज ऊपर-नीचे नहीं खिसकता, इसलिए मोबाइल पर भी आसानी से चलता है।',
        },
      ],
    },
    mr: {
      steps: [
        'तुमच्या डिवाइसवरून कोणताही JPG, PNG, WebP किंवा BMP फोटो निवडा.',
        'ब्लर, पिक्सेल किंवा काळा बॉक्स निवडा आणि लपवायच्या भागावर बोटाने किंवा माउसने चौकोन काढा.',
        'बॉक्स सरकवून नीट बसवा, PNG किंवा JPG फॉरमॅट निवडा आणि डाउनलोड करा.',
      ],
      privacyLines: [
        'चौकोन काढणं, ब्लर किंवा काळा करणं आणि नवीन फोटो सेव्ह करणं हे सगळं थेट तुमच्या browser मध्ये होतं.',
        'पुन्हा सेव्ह केल्यामुळे जुनी EXIF माहितीही निघून जाते आणि फोटो डिवाइसच्या बाहेर जात नाही.',
      ],
      faqs: [
        {
          question: 'चेतावणी: पासवर्ड, नंबर किंवा ID लपवण्यासाठी ब्लर सुरक्षित आहे का?',
          answer: 'नाही. ब्लर किंवा पिक्सेल केलेला भाग कधीकधी ओळखता येऊ शकतो. पासवर्ड, Aadhaar, PAN किंवा बँक नंबरसाठी नेहमी काळा बॉक्स (Solid black) वापरा.',
        },
        {
          question: 'डाउनलोड केलेल्या फोटोची मूळ स्पष्टता टिकून राहते का?',
          answer: 'हो. स्क्रीनवर प्रिव्ह्यू लहान दिसला तरी डाउनलोड होणारा फोटो मूळ पूर्ण आकारात तयार होतो.',
        },
        {
          question: 'टीप: हे फोन आणि टॅबलेटच्या टच स्क्रीनवर चालतं का?',
          answer: 'हो. फोटोवर बोटाने चौकोन काढताना पान वर-खाली हलत नाही, त्यामुळे फोनवरही सहज वापरता येतं.',
        },
      ],
    },
  },
};
