import type { ToolRouteMeta } from './types';

export const PDF_TOOL_META: ToolRouteMeta[] = [
  {
    path: '/pdf/merge',
    category: 'pdf',
    group: 'Organize',
    title: 'Merge PDF',
    description: 'Combine two or more PDF files into one document.',
    keywords: ['combine', 'join', 'put together', 'bind', 'append', 'multiple pdfs', 'merge'],
    accepts: ['pdf'],
    inputMode: 'multiple',
    minFiles: 2,
    smartDropRank: 1,
    seoTitle: 'Merge PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Combine multiple PDF files into one document and arrange their order directly in your browser. Free and fast. Your file stays on your device.',
    staticDescription:
      'Combine multiple PDF documents into a single file and drag or move them into order before saving. Everything runs locally in your browser with no file uploads.',
    hi: {
      heading: 'PDF मर्ज करें',
      staticDescription:
        'कई PDF को जोड़ें और सेव करने से पहले उन्हें सही क्रम में लगाएँ। सारा काम आपके browser में होता है, बिना किसी file upload के।',
    },
    mr: {
      heading: 'PDF जोडा',
      staticDescription:
        'अनेक PDF जोडा आणि सेव्ह करण्याआधी त्या योग्य क्रमाने लावा. सगळं काम तुमच्या browser मध्ये होतं, कोणतीही file अपलोड न करता.',
    },
  },
  {
    path: '/pdf/split',
    category: 'pdf',
    group: 'Organize',
    title: 'Split PDF',
    description: 'Break one PDF into smaller files or save every page separately.',
    keywords: ['separate', 'divide', 'break apart', 'cut pdf', 'split pages', 'zip'],
    accepts: ['pdf'],
    inputMode: 'single',
    smartDropRank: 2,
    seoTitle: 'Split PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Split a PDF by custom page ranges or save every page as its own file locally in your browser with no uploads.',
    staticDescription:
      'Split a PDF by page ranges or save every page as its own PDF file or ZIP archive. Processing happens locally in your browser memory without uploading your document.',
    hi: {
      heading: 'PDF स्प्लिट करें',
      staticDescription:
        'किसी PDF को मनचाहे पेज नंबर के हिसाब से अलग करें या हर पेज को अलग PDF या ZIP में सेव करें। सारा काम आपके browser की मेमोरी में होता है, file upload नहीं होती।',
    },
    mr: {
      heading: 'PDF वेगळी करा',
      staticDescription:
        'कोणतीही PDF हव्या त्या पान नंबरनुसार वेगळी करा किंवा प्रत्येक पान वेगळी PDF किंवा ZIP म्हणून सेव्ह करा. सगळं काम तुमच्या browser मेमरीमध्ये होतं, अपलोडशिवाय.',
    },
  },
  {
    path: '/pdf/extract',
    category: 'pdf',
    group: 'Organize',
    title: 'Extract PDF Pages',
    description: 'Pick only the pages you want and save them as a new PDF.',
    keywords: ['pull out pages', 'keep pages', 'select pages', 'save specific pages', 'copy pages out'],
    accepts: ['pdf'],
    inputMode: 'single',
    smartDropRank: 6,
    seoTitle: 'Extract PDF Pages Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Select specific PDF pages by preview thumbnail and save them as a new PDF or ZIP file directly in your browser.',
    staticDescription:
      'Browse page previews and pick the exact pages you want to keep as one combined PDF or separate files in a ZIP. All rendering and saving runs locally on your device.',
    hi: {
      heading: 'PDF से पेज निकालें (Extract Pages)',
      staticDescription:
        'पेज प्रीव्यू देखकर मनचाहे पेज चुनें और उन्हें एक नई PDF या अलग-अलग ZIP file में सेव करें। सारा काम सीधे आपके डिवाइस पर होता है, बिना upload के।',
    },
    mr: {
      heading: 'PDF मधून पानं काढा (Extract Pages)',
      staticDescription:
        'पानांचा प्रिव्ह्यू पाहून हवी ती पानं निवडा आणि एक नवीन PDF किंवा वेगळ्या ZIP file मध्ये सेव्ह करा. सगळं काम थेट तुमच्या डिवाइसवर होतं, अपलोडशिवाय.',
    },
  },
  {
    path: '/pdf/rotate',
    category: 'pdf',
    group: 'Edit',
    title: 'Rotate PDF',
    description: 'Turn sideways or upside-down PDF pages upright.',
    keywords: ['turn', 'rotate pages', 'sideways', 'upside down', '90 degrees', '180', 'portrait', 'landscape', 'orientation'],
    accepts: ['pdf'],
    inputMode: 'single',
    smartDropRank: 4,
    seoTitle: 'Rotate PDF Pages Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Turn sideways or upside-down PDF pages upright in seconds. Rotate one page or the whole PDF in your browser with no uploads.',
    staticDescription:
      'Rotate individual PDF pages or every page at once by 90° left, 90° right, or 180° using visual previews. Saved right inside your browser without uploading your file.',
    hi: {
      heading: 'PDF घुमाएँ (रोटेट करें)',
      staticDescription:
        'एक पेज या पूरी PDF को 90° बाएँ, 90° दाएँ या 180° घुमाकर सीधा करें। प्रीव्यू देखकर सेव करें — आपकी file बिना upload के आपके browser में ही रहती है।',
    },
    mr: {
      heading: 'PDF फिरवा (रोटेट करा)',
      staticDescription:
        'एक पान किंवा संपूर्ण PDF 90° डावीकडे, 90° उजवीकडे किंवा 180° फिरवून सरळ करा. प्रिव्ह्यू पाहून सेव्ह करा — तुमची file अपलोड न होता तुमच्या browser मध्येच राहते.',
    },
  },
  {
    path: '/pdf/delete-pages',
    category: 'pdf',
    group: 'Organize',
    title: 'Delete PDF Pages',
    description: 'Remove unwanted pages from any PDF file.',
    keywords: ['remove pages', 'erase pages', 'cut out pages', 'drop pages', 'delete page', 'take out'],
    accepts: ['pdf'],
    inputMode: 'single',
    smartDropRank: 5,
    seoTitle: 'Delete PDF Pages Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Remove unwanted pages from any PDF file right in your browser. Preview thumbnails, pick pages to delete, and save privately.',
    staticDescription:
      'Click pages you do not need or type page numbers to remove them from your PDF. Only the pages you keep are saved locally on your device.',
    hi: {
      heading: 'PDF के पेज हटाएँ',
      staticDescription:
        'PDF से गैर-ज़रूरी पेज हटाने के लिए पेज पर क्लिक करें या पेज नंबर डालें। केवल चुने हुए पेज ही आपकी नई PDF file में सेव होते हैं — सारा काम सीधे browser में होता है।',
    },
    mr: {
      heading: 'PDF मधील पानं काढा',
      staticDescription:
        'PDF मधून नको असलेली पानं काढण्यासाठी पानावर क्लिक करा किंवा पान नंबर टाका. फक्त तुम्ही ठेवलेली पानंच नवीन PDF file मध्ये सेव्ह होतात — सगळं काम थेट browser मध्ये होतं.',
    },
  },
  {
    path: '/pdf/reorder',
    category: 'pdf',
    group: 'Organize',
    title: 'Reorder PDF Pages',
    description: 'Move pages into the exact order you want.',
    keywords: ['rearrange', 'sort pages', 'swap pages', 'move pages', 'change page order', 'organize'],
    accepts: ['pdf'],
    inputMode: 'single',
    smartDropRank: 8,
    seoTitle: 'Reorder PDF Pages Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Drag and move PDF pages into the exact order you want directly in your browser. Free and fast. Your file stays on your device.',
    staticDescription:
      'Drag page previews or use arrow buttons to move PDF pages into the exact sequence you want. Changes stay on your device from start to finish.',
    hi: {
      heading: 'PDF पेजों का क्रम बदलें',
      staticDescription:
        'पेज प्रीव्यू को खींचकर या तीर बटन से PDF पेजों को सही क्रम में लगाएँ। शुरू से आखिर तक सारा काम आपके डिवाइस पर ही रहता है।',
    },
    mr: {
      heading: 'PDF पानांचा क्रम बदला',
      staticDescription:
        'पानांचा प्रिव्ह्यू ड्रॅग करून किंवा बाण बटणांनी PDF ची पानं हव्या त्या क्रमाने लावा. सुरुवातीपासून शेवटपर्यंत सगळं काम तुमच्या डिवाइसवरच राहतं.',
    },
  },
  {
    path: '/pdf/duplicate-pages',
    category: 'pdf',
    group: 'Organize',
    title: 'Duplicate PDF Pages',
    description: 'Make extra copies of any page inside your PDF.',
    keywords: ['copy page', 'repeat page', 'clone page', 'add copy', 'duplicate'],
    accepts: ['pdf'],
    inputMode: 'single',
    seoTitle: 'Duplicate PDF Pages - Free, No Upload | Private Toolkit',
    seoDescription:
      'Make extra copies of any page inside your PDF directly in your browser. Click to repeat pages and save with zero uploads.',
    staticDescription:
      'Repeat or insert extra copies of any page inside your PDF document with a click. Everything runs locally in your browser memory.',
    hi: {
      heading: 'PDF पेज कॉपी करें (Duplicate)',
      staticDescription:
        'एक क्लिक में अपनी PDF के किसी भी पेज की एक या ज़्यादा अतिरिक्त कॉपी जोड़ें। पूरा काम सीधे आपके browser की मेमोरी में होता है।',
    },
    mr: {
      heading: 'PDF पानं कॉपी करा (Duplicate)',
      staticDescription:
        'एका क्लिकमध्ये तुमच्या PDF मधील कोणत्याही पानाची एक किंवा जास्त जास्तीच्या कॉपी जोडा. सगळं काम थेट तुमच्या browser मेमरीमध्ये होतं.',
    },
  },
  {
    path: '/pdf/reverse',
    category: 'pdf',
    group: 'Organize',
    title: 'Reverse PDF Pages',
    description: 'Flip a PDF so the last page comes first.',
    keywords: ['backwards', 'invert order', 'flip page order', 'last to first', 'reverse order'],
    accepts: ['pdf'],
    inputMode: 'single',
    seoTitle: 'Reverse PDF Pages Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Flip a PDF so the last page comes first in one click. Reverse PDF page order locally in your browser without uploading files.',
    staticDescription:
      'Flip the entire page order of your PDF backwards so the last page becomes page 1. Runs locally in browser memory with no file uploads.',
    hi: {
      heading: 'PDF पेजों को उल्टा करें (Reverse)',
      staticDescription:
        'अपनी PDF के पूरे पेज क्रम को उल्टा करें ताकि आखिरी पेज नंबर 1 बन जाए। बिना file upload के सीधे browser की मेमोरी में चलता है।',
    },
    mr: {
      heading: 'PDF पानं उलटी करा (Reverse)',
      staticDescription:
        'तुमच्या PDF मधील सर्व पानांचा क्रम उलटा करा जेणेकरून शेवटचे पान पान 1 होईल. अपलोडशिवाय थेट browser मेमरीमध्ये चालतं.',
    },
  },
  {
    path: '/pdf/editor',
    category: 'pdf',
    group: 'Edit',
    title: 'Edit PDF Pages (All-in-One)',
    description: 'Delete, rotate, reorder, copy, or flip pages in one place.',
    keywords: ['page editor', 'organize pdf', 'manage pages', 'fix pages', 'all in one'],
    accepts: ['pdf'],
    inputMode: 'single',
    smartDropRank: 7,
    seoTitle: 'PDF Page Editor Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Delete, copy, rotate, reverse, and reorder PDF pages together in one place locally in your browser with no file uploads.',
    staticDescription:
      'Combine multiple page edits in a single view: reorder, rotate, copy, delete, or reverse PDF pages visually. Changes are applied locally and never leave your device.',
    hi: {
      heading: 'PDF पेज एडिटर (एक ही जगह सब काम)',
      staticDescription:
        'एक ही जगह पर PDF के पेज हटाएँ, घुमाएँ, कॉपी करें, क्रम बदलें या उल्टा करें। सारे बदलाव सीधे आपके browser में होते हैं और file कभी डिवाइस से बाहर नहीं जाती।',
    },
    mr: {
      heading: 'PDF पान एडिटर (एकाच ठिकाणी सर्व कामे)',
      staticDescription:
        'एकाच ठिकाणी PDF ची पानं काढा, फिरवा, कॉपी करा, क्रम बदला किंवा उलटवा. सगळे बदल थेट तुमच्या browser मध्ये होतात आणि file कधीही डिवाइसच्या बाहेर जात नाही.',
    },
  },
  {
    path: '/pdf/page-tools',
    category: 'pdf',
    group: 'Edit',
    title: 'Add Blank Pages & Resize',
    description: 'Add empty pages anywhere or resize pages to A4 or Letter.',
    keywords: ['blank page', 'empty page', 'insert page', 'resize pdf', 'a4', 'letter', 'paper size', 'page size'],
    accepts: ['pdf'],
    inputMode: 'single',
    seoTitle: 'Add Blank Pages & Resize PDF | Private Toolkit',
    seoDescription:
      'Insert blank pages at any spot and resize existing PDF pages to standard A4 or Letter paper size locally in your browser.',
    staticDescription:
      'Insert blank pages at the start, end, or around a specific page, and resize existing PDF pages to A4 or Letter dimensions. Runs locally in your browser with no uploads.',
    hi: {
      heading: 'खाली पेज जोड़ें और PDF साइज़ बदलें',
      staticDescription:
        'PDF के शुरू, आखिर या किसी तय पेज के पहले/बाद में खाली पेज जोड़ें, और मौजूदा पेजों को A4 या Letter साइज़ में बदलें। बिना upload के browser में काम।',
    },
    mr: {
      heading: 'रिकामी पानं जोडा आणि PDF साइज बदला',
      staticDescription:
        'PDF च्या सुरुवातीला, शेवटी किंवा ठरावीक पानाआधी/नंतर रिकामी पानं जोडा आणि विद्यमान पानं A4 किंवा Letter साइजमध्ये बदला. अपलोडशिवाय browser मध्ये काम.',
    },
  },
  {
    path: '/pdf/crop',
    category: 'pdf',
    group: 'Edit',
    title: 'Crop PDF',
    description: 'Trim page margins visually by dragging a crop box on all pages or a chosen range.',
    keywords: ['crop pdf', 'trim margins', 'cut borders', 'remove white space', 'crop pages', 'setCropBox'],
    accepts: ['pdf'],
    inputMode: 'single',
    seoTitle: 'Crop PDF Pages Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Crop PDF margins visually by dragging a touch-friendly box over a page thumbnail. Apply to all pages or a chosen range locally with pdf-lib setCropBox.',
    staticDescription:
      'Trim white borders and page margins by dragging a touch-friendly crop box over a page thumbnail with live before-and-after previews. Applied to all pages or a chosen range locally using pdf-lib setCropBox.',
    hi: {
      heading: 'PDF क्रॉप करें (मार्जिन काटें)',
      staticDescription:
        'लाइव पहले-और-बाद प्रीव्यू के साथ पेज पर क्रॉप बॉक्स खींचकर सफ़ेद किनारे और मार्जिन काटें। सभी पेज या चुने हुए पेजों पर pdf-lib setCropBox से सीधे browser में लागू करें।',
    },
    mr: {
      heading: 'PDF क्रॉप करा (मार्जिन कापा)',
      staticDescription:
        'लाइव्ह आधी-आणि-नंतरच्या प्रिव्ह्यूसह पानावर क्रॉप बॉक्स ड्रॅग करून पांढऱ्या कडा व मार्जिन कापा. सर्व किंवा निवडक पानांवर pdf-lib setCropBox वापरून थेट browser मध्ये लागू करा.',
    },
  },
  {
    path: '/pdf/images-to-pdf',
    category: 'pdf',
    group: 'To PDF',
    title: 'Photos & Images to PDF',
    description: 'Turn JPG, PNG, or WebP pictures into one PDF file.',
    keywords: ['jpg to pdf', 'jpeg to pdf', 'png to pdf', 'photo to pdf', 'picture to pdf', 'screenshots to pdf'],
    accepts: ['image'],
    inputMode: 'multiple',
    smartDropRank: 1,
    seoTitle: 'Images to PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Convert and combine JPG, PNG, and WebP pictures into a single A4, Letter, or auto-sized PDF locally in your browser.',
    staticDescription:
      'Combine JPG, PNG, and WebP photos into a single PDF with selectable page size, orientation, and margins. Conversion happens locally in your browser without uploading photos.',
    hi: {
      heading: 'फ़ोटो से PDF बनाएँ (JPG, PNG, WebP)',
      staticDescription:
        'एक या ज़्यादा JPG, PNG या WebP फ़ोटो को एक PDF file में बदलें। पेज साइज़ (A4, Letter या फ़ोटो के बराबर), दिशा और मार्जिन चुनें — बिना file upload के।',
    },
    mr: {
      heading: 'फोटोमधून PDF बनवा (JPG, PNG, WebP)',
      staticDescription:
        'एक किंवा जास्त JPG, PNG किंवा WebP फोटो एका PDF file मध्ये बदला. पान साइज (A4, Letter किंवा फोटोएवढा), दिशा आणि मार्जिन निवडा — अपलोडशिवाय.',
    },
  },
  {
    path: '/pdf/to-images',
    category: 'pdf',
    group: 'From PDF',
    title: 'PDF to Images',
    description: 'Save PDF pages as JPG, PNG, or WebP pictures.',
    keywords: ['pdf to jpg', 'pdf to png', 'pdf to photo', 'pdf to picture', 'export image', 'dpi'],
    accepts: ['pdf'],
    inputMode: 'single',
    smartDropRank: 9,
    seoTitle: 'PDF to Images Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Save PDF pages as JPG, PNG, or WebP pictures at 72 to 300 DPI and download as images or a ZIP archive in your browser.',
    staticDescription:
      'Save PDF pages as JPG, PNG, or WebP pictures at 72, 150, 200, or 300 DPI and download them individually or in a ZIP archive. All rendering runs locally in your browser.',
    hi: {
      heading: 'PDF से फ़ोटो बनाएँ (JPG, PNG, WebP)',
      staticDescription:
        'PDF के पेज को 72, 150, 200 या 300 DPI पर साफ़ JPG, PNG या WebP फ़ोटो में सेव करें। एक से ज़्यादा पेज होने पर सभी फ़ोटो एक ZIP file में डाउनलोड होती हैं।',
    },
    mr: {
      heading: 'PDF मधून फोटो बनवा (JPG, PNG, WebP)',
      staticDescription:
        'PDF ची पानं 72, 150, 200 किंवा 300 DPI वर स्पष्ट JPG, PNG किंवा WebP फोटोत सेव्ह करा. एकापेक्षा जास्त पानं असल्यास सर्व फोटो एका ZIP file मध्ये डाउनलोड होतात.',
    },
  },
  {
    path: '/pdf/compress',
    category: 'pdf',
    group: 'Optimize',
    title: 'Compress PDF',
    description: 'Make one or multiple PDFs smaller by quality or target file size.',
    keywords: ['shrink pdf', 'reduce pdf size', 'smaller pdf', 'file too big', 'mb', 'kb', 'email', 'optimize', 'target size', 'batch'],
    accepts: ['pdf'],
    inputMode: 'multiple',
    smartDropRank: 3,
    seoTitle: 'Compress PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Compress one or multiple PDFs locally by DPI and quality or target file size, and download files separately or as a ZIP archive.',
    staticDescription:
      'Compress one or multiple PDF files locally by choosing DPI and JPEG quality or setting a target file size in KB/MB, with before-and-after comparison and separate or ZIP downloads.',
    hi: {
      heading: 'PDF छोटा करें',
      staticDescription:
        'एक या कई PDF फ़ाइलों को DPI और क्वालिटी या तय फ़ाइल साइज़ (KB/MB) के हिसाब से ब्राउज़र मेमोरी में छोटा करें, और अलग-अलग या ZIP के रूप में डाउनलोड करें।',
    },
    mr: {
      heading: 'PDF साइज कमी करा',
      staticDescription:
        'एक किंवा अनेक PDF फाइली DPI आणि क्वालिटीनुसार किंवा ठरलेल्या फाइल साइजप्रमाणे (KB/MB) ब्राउझर मेमरीमध्ये लहान करा आणि वेगवेगळ्या किंवा ZIP स्वरूपात डाउनलोड करा.',
    },
  },
  {
    path: '/pdf/watermark',
    category: 'pdf',
    group: 'Secure',
    title: 'Watermark & Page Numbers',
    description: 'Stamp text like "Draft" or add page numbers to a PDF.',
    keywords: ['stamp', 'confidential', 'draft', 'number pages', 'add page numbers', 'header', 'footer', 'watermark'],
    accepts: ['pdf'],
    inputMode: 'single',
    seoTitle: 'Watermark & Number PDF - No Upload | Private Toolkit',
    seoDescription:
      'Add custom text stamps, watermarks, and page numbers with flexible placement to PDFs directly in your browser.',
    staticDescription:
      'Stamp custom text watermarks and page numbers onto all or selected pages of a PDF document. Everything is processed locally in your browser with no file uploads.',
    hi: {
      heading: 'PDF वॉटरमार्क और पेज नंबर',
      staticDescription:
        'अपनी PDF file के सभी या चुने हुए पेजों पर Draft जैसा text वॉटरमार्क और पेज नंबर लगाएँ। पूरा काम बिना file upload के सीधे आपके browser में होता है।',
    },
    mr: {
      heading: 'PDF वॉटरमार्क आणि पान नंबर',
      staticDescription:
        'तुमच्या PDF file च्या सर्व किंवा निवडलेल्या पानांवर Draft सारखा text वॉटरमार्क आणि पान नंबर लावा. सगळं काम अपलोडशिवाय थेट तुमच्या browser मध्ये होतं.',
    },
  },
  {
    path: '/pdf/sign',
    category: 'pdf',
    group: 'Secure',
    title: 'Sign PDF',
    description: 'Draw a signature, add text or today’s date, place it on any page, and save.',
    keywords: ['sign pdf', 'signature', 'draw signature', 'e-sign', 'fill and sign', 'add date', 'initials'],
    accepts: ['pdf'],
    inputMode: 'single',
    smartDropRank: 10,
    seoTitle: 'Sign PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Draw a signature with mouse or touch, place and resize it on any PDF page, add typed text or date, and save locally with pdf-lib. No uploads.',
    staticDescription:
      'Draw your signature on a touch-friendly pad, place and resize it on any PDF page, add typed text or today’s date, and save a new PDF directly in your browser with zero uploads.',
    hi: {
      heading: 'PDF पर साइन करें (Sign PDF)',
      staticDescription:
        'स्क्रीन या माउस से अपना साइन बनाएँ, नाम या आज की तारीख लिखें, PDF के किसी भी पेज पर सही जगह व साइज़ में लगाएँ और सेव करें। ध्यान रहे: यह डिजिटल सर्टिफ़िकेट साइन नहीं है।',
    },
    mr: {
      heading: 'PDF वर सही करा (Sign PDF)',
      staticDescription:
        'स्क्रीन किंवा माउसने तुमची सही काढा, नाव किंवा आजची तारीख लिहा, PDF च्या कोणत्याही पानावर योग्य जागी व आकारात लावा आणि सेव्ह करा. लक्षात ठेवा: ही डिजिटल सर्टिफिकेट सही नाही.',
    },
  },
  {
    path: '/pdf/redact',
    category: 'pdf',
    group: 'Secure',
    title: 'Redact PDF',
    description: 'Black out sensitive details permanently. Every page is flattened to an image on export so hidden text cannot remain.',
    keywords: ['redact pdf', 'black out', 'hide text', 'remove sensitive info', 'censor pdf', 'permanent redaction', 'mask'],
    accepts: ['pdf'],
    inputMode: 'single',
    seoTitle: 'Redact PDF Permanently - No Upload | Private Toolkit',
    seoDescription:
      'Draw black redaction boxes on PDF pages locally. Every page is flattened to an image on export so hidden text and shared resources cannot remain.',
    staticDescription:
      'Draw solid black boxes on PDF pages directly in your browser. On export, every page is re-rendered one at a time as a fresh image with black boxes burned in, so hidden text, shared resources, links, comments, and interactive form fields cannot carry over into the saved file. Text is no longer selectable on any page.',
    hi: {
      heading: 'PDF रिडैक्ट करें (निजी जानकारी हमेशा के लिए ढकें)',
      staticDescription:
        'सीधे अपने browser में PDF पेजों पर ठोस काले बॉक्स बनाएँ। सेव करते समय हर पेज को एक-एक करके नई image के रूप में बनाया जाता है और काले बॉक्स उसी में जुड़ जाते हैं, इसलिए छुपा text, shared डेटा, लिंक, कमेंट और फॉर्म फ़ील्ड नई file में नहीं आते। किसी भी पेज का text सेलेक्ट नहीं रहता।',
    },
    mr: {
      heading: 'PDF रिडॅक्ट करा (खाजगी माहिती कायमची झाका)',
      staticDescription:
        'थेट तुमच्या browser मध्ये PDF पानांवर गडद काळे बॉक्स काढा. सेव्ह करताना प्रत्येक पान एक-एक करून नवीन image म्हणून तयार केले जाते आणि काळे बॉक्स त्यात मिसळले जातात, त्यामुळे लपलेले text, shared डेटा, लिंक, कमेंट आणि फॉर्म फील्ड नवीन file मध्ये येत नाहीत. कोणत्याही पानावरील text निवडता येत नाही.',
    },
  },
  {
    path: '/pdf/lock',
    category: 'pdf',
    group: 'Secure',
    title: 'Lock PDF',
    description: 'Protect a PDF with a password using 256-bit AES encryption—text stays selectable.',
    keywords: ['lock pdf', 'password protect pdf', 'encrypt pdf', 'add password to pdf', 'pdf security'],
    accepts: ['pdf'],
    inputMode: 'single',
    seoTitle: 'Lock PDF - Add Password Protection | Private Toolkit',
    seoDescription:
      'Add 256-bit AES password protection to a PDF locally in your browser using qpdf-wasm. Selectable text stays intact with zero uploads or password logging.',
    staticDescription:
      'Add a password and optional print, copy, or edit permissions to a PDF directly in your browser using qpdf-wasm with 256-bit AES encryption. Selectable text stays intact, and passwords are never uploaded, stored, or logged.',
    hi: {
      heading: 'PDF लॉक करें (पासवर्ड लगाएँ)',
      staticDescription:
        'अपनी PDF file पर सीधे browser में 256-bit AES पासवर्ड लगाएँ और चाहें तो प्रिंट, कॉपी या एडिट की अनुमति तय करें। text सेलेक्ट रहता है; चेतावनी: भूला पासवर्ड रिकवर नहीं होता।',
    },
    mr: {
      heading: 'PDF लॉक करा (पासवर्ड लावा)',
      staticDescription:
        'तुमच्या PDF file ला थेट browser मध्ये 256-bit AES पासवर्ड लावा आणि हवं असल्यास प्रिंट, कॉपी किंवा एडिट परवानग्या ठरवा. text निवडता येतो; चेतावणी: विसरलेला पासवर्ड परत मिळत नाही.',
    },
  },
  {
    path: '/pdf/unlock',
    category: 'pdf',
    group: 'Secure',
    title: 'Unlock PDF',
    description: 'Remove password protection from a PDF you know the password for—text stays selectable.',
    keywords: ['unlock pdf', 'remove password', 'decrypt pdf', 'password protected pdf', 'unprotect pdf'],
    accepts: ['pdf'],
    inputMode: 'single',
    seoTitle: 'Unlock PDF - Remove Password | Private Toolkit',
    seoDescription:
      'Remove password protection from PDFs you own locally using qpdf-wasm. Lossless decryption keeps text selectable with zero uploads and no password logging.',
    staticDescription:
      'Remove password protection from a PDF you own and know the password for right in your browser using qpdf-wasm. Decryption is lossless so text remains selectable, and passwords are never uploaded, stored, or logged.',
    hi: {
      heading: 'PDF अनलॉक करें (पासवर्ड हटाएँ)',
      staticDescription:
        'जिस PDF file का पासवर्ड आपको मालूम है, उसका पासवर्ड सीधे अपने browser में हटाएँ। text सेलेक्ट रहता है और पासवर्ड कहीं सेव नहीं होता। चेतावनी: यह भूला पासवर्ड नहीं तोड़ता।',
    },
    mr: {
      heading: 'PDF अनलॉक करा (पासवर्ड काढा)',
      staticDescription:
        'ज्या PDF file चा पासवर्ड तुम्हाला माहीत आहे, तिचा पासवर्ड थेट तुमच्या browser मध्ये काढा. text निवडता येतो आणि पासवर्ड कुठेही सेव्ह होत नाही. चेतावणी: विसरलेला पासवर्ड निघत नाही.',
    },
  },
  {
    path: '/pdf/to-text',
    category: 'pdf',
    group: 'From PDF',
    title: 'PDF to Text',
    description: 'Copy text out of a PDF or save it as a .txt file.',
    keywords: ['extract text', 'copy text', 'pdf to txt', 'get text', 'selectable text'],
    accepts: ['pdf'],
    inputMode: 'single',
    seoTitle: 'PDF to Text Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Copy selectable text out of PDF documents locally in your browser or download it as a plain .txt file with no uploads.',
    staticDescription:
      'Pull embedded selectable text from a PDF page by page to copy to your clipboard or save as a .txt file. Runs completely in your browser with no server processing.',
    hi: {
      heading: 'PDF से text निकालें (.txt)',
      staticDescription:
        'PDF के अंदर से सेलेक्ट होने वाला text पेज दर पेज निकालें और कॉपी करें या .txt file के रूप में सेव करें। पूरा काम आपके browser में होता है, बिना सर्वर के।',
    },
    mr: {
      heading: 'PDF मधून text काढा (.txt)',
      staticDescription:
        'PDF मधील निवडता येणारे text पान-दर-पान काढा आणि कॉपी करा किंवा .txt file म्हणून सेव्ह करा. सगळं काम तुमच्या browser मध्ये होतं, सर्व्हरशिवाय.',
    },
  },
  {
    path: '/pdf/ocr',
    category: 'pdf',
    group: 'From PDF',
    title: 'Scanned PDF to Text (OCR)',
    description: 'Read and copy English text from scanned or photo-based PDFs.',
    keywords: ['ocr', 'scanned pdf', 'read scan', 'photo pdf to text', 'recognize text', 'english ocr'],
    accepts: ['pdf'],
    inputMode: 'single',
    seoTitle: 'Scanned PDF to Text (English OCR) | Private Toolkit',
    seoDescription:
      'Read and copy English text from scanned PDFs page by page locally using bundled Tesseract.js OCR with zero uploads.',
    staticDescription:
      'Read scanned PDF pages one at a time and recognise English text locally in your browser. Copy the combined text or download it as a .txt file with zero uploads.',
    hi: {
      heading: 'स्कैन PDF से text निकालें (OCR)',
      staticDescription:
        'स्कैन या फ़ोटो वाली PDF के एक-एक पेज से English text सीधे अपने browser में पढ़ें। सारा text कॉपी करें या .txt file डाउनलोड करें, बिना file upload के।',
    },
    mr: {
      heading: 'स्कॅन PDF मधून text काढा (OCR)',
      staticDescription:
        'स्कॅन किंवा फोटो असलेल्या PDF च्या एका-एका पानावरून English text थेट तुमच्या browser मध्ये वाचा. सगळं text कॉपी करा किंवा .txt file डाउनलोड करा, अपलोडशिवाय.',
    },
  },
  {
    path: '/pdf/hindi-ocr',
    category: 'pdf',
    group: 'From PDF',
    title: 'Hindi PDF OCR (हिन्दी)',
    description: 'Read and extract Hindi (Devanagari) text from scanned PDFs locally.',
    keywords: [
      'hindi ocr',
      'hindi pdf to text',
      'scanned hindi pdf',
      'devanagari ocr',
      'हिन्दी ocr',
      'हिंदी पीडीएफ',
      'ocr',
    ],
    accepts: ['pdf'],
    inputMode: 'single',
    seoTitle: 'Hindi PDF OCR (हिन्दी) | Private Toolkit',
    seoDescription:
      'Extract Hindi (हिन्दी / Devanagari) text from scanned PDFs page by page locally in your browser with bundled Tesseract.js OCR and zero uploads.',
    staticDescription:
      'Render scanned Hindi PDF pages one at a time and recognise Devanagari (हिन्दी) text locally inside your browser. Copy the extracted Hindi text or download it as a .txt file without uploading your document.',
    hi: {
      heading: 'हिन्दी PDF OCR (स्कैन PDF से text)',
      staticDescription:
        'स्कैन की हुई हिन्दी PDF के एक-एक पेज से देवनागरी (हिन्दी) text सीधे अपने browser में पढ़ें। सारा text कॉपी करें या .txt file डाउनलोड करें — बिना file upload के।',
    },
    mr: {
      heading: 'हिंदी PDF OCR (स्कॅन PDF मधून text)',
      staticDescription:
        'स्कॅन केलेल्या हिंदी PDF च्या एका-एका पानावरून देवनागरी (हिन्दी) text थेट तुमच्या browser मध्ये वाचा. सगळं text कॉपी करा किंवा .txt file डाउनलोड करा — अपलोडशिवाय.',
    },
  },
  {
    path: '/pdf/marathi-ocr',
    category: 'pdf',
    group: 'From PDF',
    title: 'Marathi PDF OCR (मराठी)',
    description: 'Read and extract Marathi (Devanagari) text from scanned PDFs locally.',
    keywords: [
      'marathi ocr',
      'marathi pdf to text',
      'scanned marathi pdf',
      'devanagari ocr',
      'मराठी ocr',
      'मराठी पीडीएफ',
      'ocr',
    ],
    accepts: ['pdf'],
    inputMode: 'single',
    seoTitle: 'Marathi PDF OCR (मराठी) | Private Toolkit',
    seoDescription:
      'Extract Marathi (मराठी / Devanagari) text from scanned PDFs page by page locally in your browser with bundled Tesseract.js OCR and zero uploads.',
    staticDescription:
      'Render scanned Marathi PDF pages one at a time and recognise Devanagari (मराठी) text locally inside your browser. Copy the extracted Marathi text or download it as a .txt file without uploading your document.',
    hi: {
      heading: 'मराठी PDF OCR (स्कैन PDF से text)',
      staticDescription:
        'स्कैन की हुई मराठी PDF के एक-एक पेज से देवनागरी (मराठी) text सीधे अपने browser में पढ़ें। निकाला गया text कॉपी करें या .txt file डाउनलोड करें — बिना file upload के।',
    },
    mr: {
      heading: 'मराठी PDF OCR (स्कॅन PDF मधून text)',
      staticDescription:
        'स्कॅन केलेल्या मराठी PDF च्या एका-एका पानावरून देवनागरी (मराठी) text थेट तुमच्या browser मध्ये वाचा. काढलेलं text कॉपी करा किंवा .txt file डाउनलोड करा — अपलोडशिवाय.',
    },
  },
  {
    path: '/pdf/text-to-pdf',
    category: 'pdf',
    group: 'To PDF',
    title: 'Text to PDF',
    description: 'Turn typed text or a .txt note into a clean PDF document.',
    keywords: ['txt to pdf', 'notes to pdf', 'paste text', 'write pdf', 'plain text'],
    accepts: ['text'],
    inputMode: 'single',
    smartDropRank: 3,
    seoTitle: 'Text to PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Convert typed text or uploaded .txt files into a clean paginated A4 or Letter PDF locally in your browser with no uploads.',
    staticDescription:
      'Turn pasted plain text or a .txt file into a cleanly formatted A4 or Letter PDF with customisable font size and margins. Generated directly inside your browser.',
    hi: {
      heading: 'Text से PDF बनाएँ (.txt)',
      staticDescription:
        'पेस्ट किए गए text या .txt file को अपनी पसंद के फ़ॉन्ट साइज़ और मार्जिन के साथ साफ़ A4 या Letter PDF में बदलें। सीधे आपके browser में बनता है।',
    },
    mr: {
      heading: 'Text मधून PDF बनवा (.txt)',
      staticDescription:
        'पेस्ट केलेले text किंवा .txt file आवडीच्या फॉन्ट साइज व मार्जिनसह स्वच्छ A4 किंवा Letter PDF मध्ये बदला. थेट तुमच्या browser मध्ये तयार होते.',
    },
  },
  {
    path: '/pdf/metadata',
    category: 'pdf',
    group: 'Secure',
    title: 'View or Remove PDF Info',
    description: 'See or clear hidden details like author, title, and date.',
    keywords: ['metadata', 'author', 'title', 'creator', 'properties', 'hidden info', 'remove author', 'clean pdf'],
    accepts: ['pdf'],
    inputMode: 'single',
    seoTitle: 'PDF Metadata Viewer & Remover | Private Toolkit',
    seoDescription:
      'Inspect and clear hidden PDF author, title, subject, creator, and date details locally in your browser with no uploads.',
    staticDescription:
      'Check or clear hidden document details stored inside a PDF such as author, title, subject, creator, and creation date. Processing stays completely on your device.',
    hi: {
      heading: 'PDF की जानकारी (Metadata) देखें व हटाएँ',
      staticDescription:
        'PDF में छुपी Author, Title, Subject, Creator और तारीख जैसी जानकारी देखें या साफ़ करें। पूरा काम आपके डिवाइस पर ही रहता है।',
    },
    mr: {
      heading: 'PDF ची माहिती (Metadata) पहा आणि काढा',
      staticDescription:
        'PDF मधील लपलेली Author, Title, Subject, Creator आणि तारीख अशी माहिती पहा किंवा साफ करा. सगळं काम तुमच्या डिवाइसवरच राहते.',
    },
  },
  {
    path: '/pdf/compare',
    category: 'pdf',
    group: 'Organize',
    title: 'Compare PDFs',
    description: 'Compare text between two PDFs page by page with side-by-side page previews.',
    keywords: ['compare pdf', 'diff pdf', 'pdf difference', 'side by side', 'compare versions', 'added removed lines', 'contract diff'],
    accepts: ['pdf'],
    inputMode: 'two',
    seoTitle: 'Compare Two PDFs Offline | Private Toolkit',
    seoDescription:
      'Compare two PDF files page by page in your browser with added and removed text highlights and side-by-side page previews. No uploads.',
    staticDescription:
      'Pick two PDFs to extract selectable text one page at a time, highlight added and removed lines, and inspect side-by-side page previews locally in your browser. Scanned PDFs without a text layer cannot be compared by text.',
    hi: {
      heading: 'दो PDF की तुलना करें (Compare PDFs)',
      staticDescription:
        'दो PDF चुनकर पेज दर पेज जोड़े और हटाए गए text को देखें और दोनों पेजों का साथ-साथ प्रीव्यू जांचें। स्कैन की गई बिना text layer वाली PDF की text तुलना नहीं हो सकती।',
    },
    mr: {
      heading: 'दोन PDF ची तुलना करा (Compare PDFs)',
      staticDescription:
        'दोन PDF निवडून पान-दर-पान जोडलेला व काढलेला text पहा आणि दोन्ही पानांचा एकत्र प्रिव्ह्यू तपासा. text layer नसलेल्या स्कॅन PDF ची text तुलना होऊ शकत नाही.',
    },
  },
  {
    path: '/pdf/bookmarks',
    category: 'pdf',
    group: 'Edit',
    title: 'PDF Bookmarks (Outline)',
    description: 'View existing bookmarks, edit titles (including Hindi and Marathi), pages, and indent levels, and save a new copy.',
    keywords: ['pdf bookmarks', 'pdf outline', 'table of contents', 'add bookmarks', 'edit bookmarks', 'toc pdf', 'hindi bookmark', 'marathi bookmark'],
    accepts: ['pdf'],
    inputMode: 'single',
    seoTitle: 'PDF Bookmarks Editor Offline | Private Toolkit',
    seoDescription:
      'View and replace PDF bookmarks (outline) in your browser with Unicode titles including Hindi and Marathi. Sets PageMode to UseOutlines. No uploads.',
    staticDescription:
      'Read existing PDF bookmarks with pdf.js, import them as a starting point, edit titles, page numbers, and indent levels (including Hindi and Marathi via UTF-16BE), and save a new PDF with PageMode set to UseOutlines. Saving breaks existing digital signatures.',
    hi: {
      heading: 'PDF बुकमार्क (Outline) संपादित करें',
      staticDescription:
        'PDF के मौजूदा बुकमार्क देखें, हिन्दी या मराठी सहित शीर्षक, पेज नंबर और इंडेंट बदलें और नए बुकमार्क के साथ नई कॉपी सेव करें। सेव करने से मौजूदा डिजिटल साइन टूट जाते हैं।',
    },
    mr: {
      heading: 'PDF बुकमार्क (Outline) संपादित करा',
      staticDescription:
        'PDF मधील विद्यमान बुकमार्क पहा, मराठी किंवा हिंदीसह शीर्षक, पान नंबर व इंडेंट बदला आणि नवीन बुकमार्कसह कॉपी सेव्ह करा. सेव्ह केल्यास डिजिटल स्वाक्षऱ्या अवैध होतात.',
    },
  },
];
