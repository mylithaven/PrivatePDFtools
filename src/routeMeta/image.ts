import type { ToolRouteMeta } from './types';

export const IMAGE_TOOL_META: ToolRouteMeta[] = [
  {
    path: '/image/compress',
    category: 'image',
    group: 'Compress & Resize',
    title: 'Compress Image',
    description: 'Make photos smaller to fit email, forms, or a file size limit.',
    keywords: ['shrink photo', 'reduce image size', 'smaller kb', 'mb', 'target size', 'compress jpg', 'webp'],
    accepts: ['image'],
    inputMode: 'multiple',
    smartDropRank: 2,
    seoTitle: 'Compress Image Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Make JPG and WebP photos smaller locally using quality controls or a target file size limit directly in your browser.',
    staticDescription:
      'Shrink JPG and WebP images using a quality slider or an automatic target file size limit. Runs locally in your browser without uploading photos.',
    hi: {
      heading: 'फ़ोटो छोटा करें',
      staticDescription:
        'फ़ोटो का साइज़ छोटा करें — JPG और WebP फ़ोटो को quality slider या तय file साइज़ के हिसाब से कम करें। सारा काम आपके browser में होता है, फ़ोटो upload नहीं होती।',
    },
    mr: {
      heading: 'फोटो साइज कमी करा',
      staticDescription:
        'फोटोचा साइज कमी करा — JPG आणि WebP फोटो quality slider किंवा ठरलेल्या file साइजनुसार छोटे करा. सगळं काम तुमच्या browser मध्ये होतं, फोटो अपलोड होत नाही.',
    },
  },
  {
    path: '/image/resize',
    category: 'image',
    group: 'Compress & Resize',
    title: 'Resize Image',
    description: 'Change a picture’s width, height, or size for forms or social.',
    keywords: ['dimensions', 'pixels', 'scale', 'passport size', 'profile picture', 'make photo smaller', 'width height'],
    accepts: ['image'],
    inputMode: 'single',
    smartDropRank: 3,
    seoTitle: 'Resize Image Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Resize images by exact pixels, percentage scale, or common presets with aspect ratio lock locally in your browser.',
    staticDescription:
      'Resize pictures by exact pixel width and height, percentage scale, or common presets while keeping proportions locked. Processed locally in your browser with no uploads.',
    hi: {
      heading: 'फ़ोटो की लंबाई-चौड़ाई बदलें (Resize)',
      staticDescription:
        'फ़ोटो की सही चौड़ाई-ऊँचाई, प्रतिशत या आम प्रीसेट चुनकर नया साइज़ बनाएँ। अनुपात लॉक रखने का विकल्प भी है। सारा काम आपके browser में बिना file upload के होता है।',
    },
    mr: {
      heading: 'फोटोची लांबी-रुंदी बदला (Resize)',
      staticDescription:
        'फोटोची अचूक रुंदी-उंची, टक्केवारी किंवा नेहमीचे प्रीसेट निवडून नवीन आकार बनवा. प्रमाण लॉक ठेवण्याचा पर्यायही आहे. सगळं काम तुमच्या browser मध्ये अपलोडशिवाय होतं.',
    },
  },
  {
    path: '/image/convert',
    category: 'image',
    group: 'Convert',
    title: 'Convert Image Format',
    description: 'Change pictures between JPG, PNG, WebP, and BMP.',
    keywords: ['png to jpg', 'jpg to png', 'webp to jpg', 'webp to png', 'bmp', 'change image format'],
    accepts: ['image'],
    inputMode: 'single',
    smartDropRank: 4,
    seoTitle: 'Convert Image Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Convert pictures between JPG, PNG, WebP, and BMP formats locally in your browser without uploading files.',
    staticDescription:
      'Convert pictures between JPG, PNG, WebP, and 24-bit BMP formats right inside your browser. No files are uploaded to any server.',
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
    description: 'Convert iPhone HEIC/HEIF photos, AVIF pictures, and SVG graphics to JPG or PNG.',
    keywords: ['heic to jpg', 'heic to png', 'heif', 'iphone photo', 'avif to jpg', 'avif to png', 'svg to png', 'svg to jpg', 'batch zip'],
    accepts: ['image'],
    inputMode: 'multiple',
    smartDropRank: 11,
    seoTitle: 'HEIC, AVIF & SVG to JPG/PNG | Private Toolkit',
    seoDescription:
      'Convert iPhone HEIC/HEIF photos, AVIF images, and SVG graphics to JPG or PNG locally in your browser with batch ZIP export and zero uploads.',
    staticDescription:
      'Convert iPhone HEIC/HEIF photos, AVIF pictures, and SVG graphics to JPG or PNG right inside your browser. Uses native decoding first and a lazy-loaded local libheif WebAssembly fallback with zero uploads or CDNs.',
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
    path: '/image/editor',
    category: 'image',
    group: 'Edit',
    title: 'Crop & Edit Image',
    description: 'Crop, rotate, flip, black & white, or brighten a picture.',
    keywords: ['crop photo', 'cut image', 'rotate image', 'flip photo', 'black and white', 'grayscale', 'brightness', 'contrast'],
    accepts: ['image'],
    inputMode: 'single',
    smartDropRank: 5,
    seoTitle: 'Crop & Edit Image Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Crop, rotate, flip, and adjust brightness, contrast, and black-and-white on images with live preview in your browser.',
    staticDescription:
      'Crop, rotate, flip, and adjust brightness, contrast, or black-and-white on pictures with a live preview. All edits stay local on your device.',
    hi: {
      heading: 'फ़ोटो क्रॉप और एडिट करें',
      staticDescription:
        'फ़ोटो को क्रॉप करें, घुमाएँ, पलटें और ब्राइटनेस, कॉन्ट्रास्ट या ब्लैक एंड वाइट रंग बदलें। लाइव प्रीव्यू देखें और बिना file upload के browser में ही सेव करें।',
    },
    mr: {
      heading: 'फोटो क्रॉप आणि एडिट करा',
      staticDescription:
        'फोटो क्रॉप करा, फिरवा, उलटवा आणि ब्राइटनेस, कॉन्ट्रास्ट किंवा ब्लॅक अँड व्हाइट बदला. थेट प्रिव्ह्यू पहा आणि अपलोडशिवाय browser मध्येच सेव्ह करा.',
    },
  },
  {
    path: '/image/watermark',
    category: 'image',
    group: 'Edit',
    title: 'Watermark Image',
    description: 'Add a text or logo watermark with position, size, opacity, and batch ZIP export.',
    keywords: ['watermark image', 'add logo', 'stamp photo', 'copyright', 'batch watermark', 'tiled watermark', 'zip'],
    accepts: ['image'],
    inputMode: 'multiple',
    smartDropRank: 10,
    seoTitle: 'Watermark Image (Text & Logo) | Private Toolkit',
    seoDescription:
      'Add text or logo watermarks to single or batch images with custom position, size, opacity, and rotation. Export one file or a ZIP locally.',
    staticDescription:
      'Stamp a text or logo watermark across one or multiple photos with 9-point placement, tiling, size, opacity, and rotation controls. Batch exports bundle into a ZIP right inside your browser.',
    hi: {
      heading: 'फ़ोटो पर वॉटरमार्क लगाएँ (Text व लोगो)',
      staticDescription:
        'एक या कई फ़ोटो पर text या लोगो वॉटरमार्क लगाएँ, 9 जगहों या टाइल पैटर्न में सेट करें, और साइज़, पारदर्शिता व घुमाव बदलें। कई फ़ोटो एक साथ ZIP में सेव होती हैं।',
    },
    mr: {
      heading: 'फोटोवर वॉटरमार्क लावा (Text व लोगो)',
      staticDescription:
        'एक किंवा अनेक फोटोवर text किंवा लोगो वॉटरमार्क लावा, 9 जागा किंवा टाइल पॅटर्नमध्ये बसवा, आणि आकार, पारदर्शकता व कोन बदला. अनेक फोटो एकत्र ZIP मध्ये सेव्ह होतात.',
    },
  },
  {
    path: '/image/favicon',
    category: 'image',
    group: 'Edit',
    title: 'Favicon Generator',
    description: 'Create 16, 32, 180, 192, and 512 px PNG favicons in a ZIP with HTML snippet.',
    keywords: ['favicon', 'favicon generator', 'app icon', 'apple touch icon', 'pwa icon', 'png icons', 'site icon', 'zip'],
    accepts: ['image'],
    inputMode: 'single',
    seoTitle: 'Favicon Generator (PNG & ZIP) | Private Toolkit',
    seoDescription:
      'Generate crisp 16, 32, 180, 192, and 512 px PNG favicons from a single image packaged in a ZIP archive with a copyable HTML link snippet. Zero uploads.',
    staticDescription:
      'Turn one logo or image into standard 16×16, 32×32, 180×180, 192×192, and 512×512 PNG icons bundled in a ZIP alongside a short HTML snippet to paste into your site head.',
    hi: {
      heading: 'फ़ेविकॉन जनरेटर (Favicon Generator)',
      staticDescription:
        'एक लोगो या फ़ोटो से 16×16, 32×32, 180×180, 192×192 और 512×512 px के PNG आइकॉन बनाएँ। सभी आइकॉन एक ZIP में डाउनलोड होते हैं और साथ में वेबसाइट के head टैग में पेस्ट करने के लिए छोटा HTML कोड भी मिलता है।',
    },
    mr: {
      heading: 'फेव्हिकॉन जनरेटर (Favicon Generator)',
      staticDescription:
        'एका लोगो किंवा फोटोतून 16×16, 32×32, 180×180, 192×192 आणि 512×512 px चे PNG आयकॉन बनवा. सर्व आयकॉन एका ZIP मध्ये डाउनलोड होतात आणि वेबसाइटच्या head भागात पेस्ट करण्यासाठी छोटा HTML कोडही मिळतो.',
    },
  },
  {
    path: '/image/id-card-merger',
    category: 'image',
    group: 'Edit',
    title: 'ID Card Merger',
    description: 'Combine front and back photos of an ID card onto one A4 page as PDF or PNG.',
    keywords: [
      'id card merger',
      'aadhaar front and back',
      'driving licence',
      'voter id',
      'pan card',
      'id card on a4',
      '85.6 x 54 mm',
      'kyc copy',
    ],
    accepts: ['image'],
    inputMode: 'two',
    seoTitle: 'ID Card Front & Back Merger | Private Toolkit',
    seoDescription:
      'Place front and back photos of Aadhaar, licence, or voter ID on one A4 page (stacked or side by side) at actual card size with optional purpose text.',
    staticDescription:
      'Place the front and back photos of an ID card (Aadhaar, driving licence, voter ID, or PAN) onto a single A4 page—stacked or side by side—at actual 85.6 × 54 mm card size or fitted to page, with margins and an optional purpose line. Download locally as PDF or PNG.',
    hi: {
      heading: 'ID कार्ड मर्जर (आगे-पीछे एक A4 पेज पर)',
      staticDescription:
        'Aadhaar, ड्राइविंग लाइसेंस, वोटर ID या PAN कार्ड के आगे और पीछे की फ़ोटो एक ही A4 पेज पर ऊपर-नीचे या अगल-बगल सजाएँ — असली 85.6 × 54 mm साइज़ या फ़िट टू पेज में, तारीख व कारण लिखकर PDF या PNG डाउनलोड करें।',
    },
    mr: {
      heading: 'ID कार्ड मर्जर (दोन्ही बाजू एका A4 पानावर)',
      staticDescription:
        'Aadhaar, ड्रायव्हिंग लायसन्स, मतदान कार्ड किंवा PAN कार्डची पुढची आणि मागची बाजू एकाच A4 पानावर वर-खाली किंवा शेजारी-शेजारी लावा — मूळ 85.6 × 54 mm आकारात किंवा पानानुसार फिट करून कारण-तारीख लिहून PDF किंवा PNG डाउनलोड करा.',
    },
  },
  {
    path: '/image/passport-photo-sheet',
    category: 'image',
    group: 'Edit',
    title: 'Passport Photo Sheet',
    description: 'Crop one photo and tile 6, 8, or 12 copies on a 300 DPI 4×6 or A4 sheet.',
    keywords: [
      'passport photo sheet',
      'passport size photo maker',
      '35x45 mm',
      '2x2 inch',
      '4x6 sheet',
      'a4 passport photos',
      '300 dpi',
      'cut guides',
      'visa photo',
    ],
    accepts: ['image'],
    inputMode: 'single',
    seoTitle: 'Passport Photo Sheet Maker | Private Toolkit',
    seoDescription:
      'Crop a portrait to 35×45 mm, 2×2 inch, or custom size and arrange 6, 8, or 12 copies on a 300 DPI 4×6 inch or A4 sheet with optional cut guides.',
    staticDescription:
      'Crop and position one photo inside a passport frame (35×45 mm, 2×2 inch, 35×35 mm, 25×35 mm, or custom mm) and fill a 4×6 inch or A4 sheet with 6, 8, or 12 copies at 300 DPI with optional cut guides. Download as PDF or PNG. Check the size your form requires.',
    hi: {
      heading: 'पासपोर्ट फ़ोटो शीट (300 DPI प्रिंट शीट)',
      staticDescription:
        'एक फ़ोटो को पासपोर्ट फ़्रेम (35×45 mm, 2×2 inch, 35×35 mm, 25×35 mm या कस्टम mm) में क्रॉप करें और 300 DPI पर 4×6 या A4 शीट में 6, 8 या 12 कॉपी कट गाइड के साथ PDF या PNG में सेव करें। अपने फ़ॉर्म का सही साइज़ ज़रूर जाँचें।',
    },
    mr: {
      heading: 'पासपोर्ट फोटो शीट (300 DPI प्रिंट शीट)',
      staticDescription:
        'एक फोटो पासपोर्ट फ्रेममध्ये (35×45 mm, 2×2 inch, 35×35 mm, 25×35 mm किंवा कस्टम mm) क्रॉप करा आणि 300 DPI वर 4×6 किंवा A4 शीटवर 6, 8 किंवा 12 प्रती कट गाइडसह PDF किंवा PNG मध्ये सेव्ह करा. तुमच्या फॉर्मसाठी लागणारा अचूक आकार नक्की तपासा.',
    },
  },
  {
    path: '/image/screenshot-splitter',
    category: 'image',
    group: 'Edit',
    title: 'Screenshot Splitter',
    description: 'Split a tall screenshot or wide image into equal tiles as a ZIP of images or multi-page A4 PDF.',
    keywords: [
      'screenshot splitter',
      'split tall screenshot',
      'split long image',
      'image slicer',
      'split image to pdf',
      'split image to zip',
      'multi page a4 pdf',
      'carousel slicer',
    ],
    accepts: ['image'],
    inputMode: 'single',
    seoTitle: 'Screenshot Splitter (ZIP/PDF) | Private Toolkit',
    seoDescription:
      'Split a tall screenshot or wide image into equal tiles by number of parts or pixel height. Download locally as a ZIP of PNG/JPG images or a multi-page A4 PDF.',
    staticDescription:
      'Split tall scrolling screenshots or wide panoramic images into equal vertical or horizontal tiles by number of parts or exact pixel height/width. Download locally as a ZIP archive of PNG/JPG images or a multi-page A4 PDF with zero uploads.',
    hi: {
      heading: 'स्क्रीनशॉट स्प्लिटर (बराबर हिस्से काटें)',
      staticDescription:
        'लंबे स्क्रॉलिंग स्क्रीनशॉट या चौड़ी फ़ोटो को बराबर हिस्सों की संख्या या तय पिक्सल ऊँचाई/चौड़ाई से अलग-अलग टुकड़ों में काटें। सीधे browser से PNG/JPG फ़ोटो का ZIP या मल्टी-पेज A4 PDF डाउनलोड करें।',
    },
    mr: {
      heading: 'स्क्रीनशॉट स्प्लिटर (समान भाग कापा)',
      staticDescription:
        'लांब स्क्रॉलिंग स्क्रीनशॉट किंवा रुंद फोटोचे ठराविक भाग किंवा पिक्सेल उंची/रुंदीनुसार समान तुकडे करा. थेट browser मधूनच PNG/JPG फोटोचा ZIP किंवा मल्टी-पेज A4 PDF डाउनलोड करा.',
    },
  },
  {
    path: '/image/remove-background',
    category: 'image',
    group: 'Edit',
    title: 'Remove Background',
    description: 'Cut out backgrounds from portraits locally with AI (transparent PNG). Best for people and portraits.',
    keywords: ['remove background', 'cutout', 'transparent background', 'portrait cutout', 'bg remover', 'modnet', 'png'],
    accepts: ['image'],
    inputMode: 'single',
    smartDropRank: 6,
    seoTitle: 'Remove Portrait Background | Private Toolkit',
    seoDescription:
      'Remove portrait backgrounds locally in your browser using MODNet (WebGPU/WASM) with no uploads or CDNs. Preview and download a transparent PNG.',
    staticDescription:
      'Remove backgrounds from people and portrait photos directly in your browser using a locally cached MODNet model in a Web Worker. Download a transparent PNG with zero uploads or external CDNs.',
    hi: {
      heading: 'फ़ोटो का बैकग्राउंड हटाएँ',
      staticDescription:
        'लोगों और पोर्ट्रेट फ़ोटो का बैकग्राउंड सीधे अपने browser में हटाएँ और transparent PNG डाउनलोड करें। यह काम लोकल MODNet मॉडल से होता है, आपकी फ़ोटो बाहर नहीं जाती।',
    },
    mr: {
      heading: 'फोटोचा बॅकग्राउंड काढा',
      staticDescription:
        'माणसांच्या आणि पोर्ट्रेट फोटोचा बॅकग्राउंड थेट तुमच्या browser मध्ये काढा आणि transparent PNG डाउनलोड करा. हे काम लोकल MODNet मॉडेलवर होतं, तुमचा फोटो बाहेर जात नाही.',
    },
  },
  {
    path: '/image/metadata',
    category: 'image',
    group: 'Privacy',
    title: 'Remove Photo Location & Info',
    description: 'Check or remove hidden GPS location and camera details.',
    keywords: ['exif', 'gps', 'location', 'remove location from photo', 'strip exif', 'camera info', 'privacy'],
    accepts: ['image'],
    inputMode: 'single',
    smartDropRank: 7,
    seoTitle: 'Remove Photo GPS & EXIF Data - Free | Private Toolkit',
    seoDescription:
      'Inspect hidden camera EXIF and GPS location tags in photos and strip them locally in your browser before sharing.',
    staticDescription:
      'Inspect hidden camera EXIF and GPS location details stored inside photos and remove them locally before sharing. Runs completely inside your browser.',
    hi: {
      heading: 'फ़ोटो की location और EXIF हटाएँ',
      staticDescription:
        'शेयर करने से पहले फ़ोटो में छुपी GPS location और कैमरे की EXIF जानकारी देखें और हटाएँ। पूरा काम आपके browser में होता है, फ़ोटो upload नहीं होती।',
    },
    mr: {
      heading: 'फोटोची location आणि EXIF काढा',
      staticDescription:
        'शेअर करण्याआधी फोटोमध्ये लपलेली GPS location आणि कॅमेऱ्याची EXIF माहिती पहा आणि काढा. सगळं काम तुमच्या browser मध्ये होतं, फोटो अपलोड होत नाही.',
    },
  },
  {
    path: '/image/blur',
    category: 'image',
    group: 'Privacy',
    title: 'Blur & Redact Image',
    description: 'Draw rectangles to blur, pixelate, or black out faces, text, or private info.',
    keywords: ['blur image', 'pixelate', 'mosaic', 'redact image', 'censor photo', 'black out', 'hide face', 'hide text', 'privacy', 'sensitive info'],
    accepts: ['image'],
    inputMode: 'single',
    smartDropRank: 8,
    seoTitle: 'Blur & Black Out Image - No Upload | Private Toolkit',
    seoDescription:
      'Draw boxes on photos or screenshots to blur, pixelate, or black out areas locally in your browser with undo and full-resolution export. No uploads.',
    staticDescription:
      'Draw rectangles on any image using mouse or touch to blur, pixelate, or cover areas with a solid black block directly in your browser. Includes undo, full-resolution export, and zero uploads.',
    hi: {
      heading: 'फ़ोटो ब्लर और काला करें (Blur & Redact)',
      staticDescription:
        'फ़ोटो या स्क्रीनशॉट पर चेहरा, नंबर या निजी जानकारी छिपाने के लिए ब्लर, पिक्सल या ठोस काला बॉक्स बनाएँ। चेतावनी: पासवर्ड या ID के लिए हमेशा ठोस काला बॉक्स चुनें।',
    },
    mr: {
      heading: 'फोटो ब्लर आणि काळा करा (Blur & Redact)',
      staticDescription:
        'फोटो किंवा स्क्रीनशॉटवर चेहरा, नंबर किंवा खाजगी माहिती लपवण्यासाठी ब्लर, पिक्सेल किंवा काळा बॉक्स काढा. चेतावणी: पासवर्ड किंवा ID साठी नेहमी काळा बॉक्स वापरा.',
    },
  },
  {
    path: '/image/ocr',
    category: 'image',
    group: 'Convert',
    title: 'Image to Text (OCR)',
    description: 'Copy English text out of a screenshot, photo, or document picture.',
    keywords: ['picture to text', 'screenshot to text', 'photo to text', 'read text in image', 'ocr', 'grab text', 'english ocr'],
    accepts: ['image'],
    inputMode: 'single',
    smartDropRank: 9,
    seoTitle: 'Image to Text (English OCR) - Free | Private Toolkit',
    seoDescription:
      'Copy English text out of screenshots and photos locally in your browser using bundled Tesseract.js with no uploads.',
    staticDescription:
      'Copy English text out of images, photos, and screenshots locally in your browser. Copy the text or save a .txt file with zero server or CDN calls.',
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
    description: 'Copy Hindi (हिन्दी) text out of a photo, scan, or screenshot.',
    keywords: [
      'hindi ocr',
      'hindi image to text',
      'hindi photo to text',
      'screenshot to hindi text',
      'devanagari ocr',
      'हिन्दी ocr',
      'हिंदी इमेज से टेक्स्ट',
      'ocr',
    ],
    accepts: ['image'],
    inputMode: 'single',
    seoTitle: 'Hindi Image OCR (हिन्दी) | Private Toolkit',
    seoDescription:
      'Extract Hindi (हिन्दी / Devanagari) text from photos, scans, and screenshots locally in your browser using bundled Tesseract.js with no uploads.',
    staticDescription:
      'Extract Hindi (हिन्दी / Devanagari) text from photos, scanned pages, and screenshots right inside your browser. Copy the text or save a .txt file with zero server or CDN calls.',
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
    description: 'Copy Marathi (मराठी) text out of a photo, scan, or screenshot.',
    keywords: [
      'marathi ocr',
      'marathi image to text',
      'marathi photo to text',
      'screenshot to marathi text',
      'devanagari ocr',
      'मराठी ocr',
      'मराठी इमेज टू टेक्स्ट',
      'ocr',
    ],
    accepts: ['image'],
    inputMode: 'single',
    seoTitle: 'Marathi Image OCR (मराठी) | Private Toolkit',
    seoDescription:
      'Extract Marathi (मराठी / Devanagari) text from photos, scans, and screenshots locally in your browser using bundled Tesseract.js with no uploads.',
    staticDescription:
      'Extract Marathi (मराठी / Devanagari) text from photos, scanned pages, and screenshots right inside your browser. Copy the text or save a .txt file with zero server or CDN calls.',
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
