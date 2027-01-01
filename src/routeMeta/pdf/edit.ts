import type { ToolRouteMeta } from '../types';

export const PDF_EDIT_META: ToolRouteMeta[] = [
  {
    path: '/pdf/rotate',
    layout: 'workspace',
    category: 'pdf',
    group: 'Edit',
    title: 'Rotate PDF',
    description: 'Turn individual pages or batch-rotate all pages across multiple PDFs by 90°, 180°, or 270°.',
    keywords: ['turn', 'rotate pages', 'batch rotate pdf', 'rotate all pages', 'sideways', 'upside down', '90 degrees', '180', '270', 'portrait', 'landscape', 'orientation'],
    accepts: ['pdf'],
    inputMode: 'multiple',
    smartDropRank: 4,
    seoTitle: 'Rotate PDF Pages Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Rotate individual PDF pages interactively or batch-rotate all pages of multiple PDFs by 90°, 180°, or 270° with ZIP or separate downloads. No uploads.',
    staticDescription:
      'Rotate individual PDF pages by 90° left, 90° right, or 180° using visual previews, or switch to batch mode to rotate all pages across multiple PDFs (90°, 180°, or 270°) with per-file password prompts and ZIP or separate downloads. Saved locally with no uploads.',
    hi: {
      heading: 'PDF घुमाएँ (रोटेट करें)',
      staticDescription:
        'एक PDF के हर पेज को अलग-अलग 90° बाएँ, 90° दाएँ या 180° घुमाएँ, या बैच मोड में कई PDF के सभी पेजों को एक साथ 90°, 180° या 270° घुमाकर ZIP या अलग-अलग डाउनलोड करें। आपकी file बिना upload के आपके browser में ही रहती है।',
    },
    mr: {
      heading: 'PDF फिरवा (रोटेट करा)',
      staticDescription:
        'एका PDF ची पाने स्वतंत्रपणे 90° डावीकडे, 90° उजवीकडे किंवा 180° फिरवा, किंवा बॅच मोडमध्ये अनेक PDF ची सर्व पाने एकाच वेळी 90°, 180° किंवा 270° फिरवून ZIP किंवा स्वतंत्रपणे डाउनलोड करा. तुमची file अपलोड न होता तुमच्या browser मध्येच राहते.',
    },
  },
  {
    path: '/pdf/editor',
    layout: 'workspace',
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
    description: 'Add empty pages to one PDF or batch-resize multiple PDFs to A4 or Letter.',
    keywords: ['blank page', 'empty page', 'insert page', 'resize pdf', 'batch resize pdf', 'a4', 'letter', 'paper size', 'page size'],
    accepts: ['pdf'],
    inputMode: 'multiple',
    seoTitle: 'Add Blank Pages & Resize PDF | Private Toolkit',
    seoDescription:
      'Insert blank pages at any spot in a PDF or batch-resize multiple PDFs to A4 or Letter paper size locally with ZIP or separate downloads.',
    staticDescription:
      'Insert blank pages at the start, end, or around a specific page in one PDF, or resize one or multiple PDFs to A4 or Letter dimensions with ZIP or separate downloads. Runs locally in your browser with no uploads.',
    hi: {
      heading: 'खाली पेज जोड़ें और PDF साइज़ बदलें',
      staticDescription:
        'एक PDF में खाली पेज जोड़ें, या एक अथवा ज़्यादा PDF के सभी पेजों को A4 या Letter साइज़ में बदलकर ZIP या अलग डाउनलोड करें। बिना upload के browser में काम।',
    },
    mr: {
      heading: 'रिकामी पानं जोडा आणि PDF साइज बदला',
      staticDescription:
        'एका PDF मध्ये रिकामी पानं जोडा किंवा एक अथवा अनेक PDF ची पानं A4 किंवा Letter साइजमध्ये बदलून ZIP किंवा स्वतंत्र डाउनलोड करा. अपलोडशिवाय browser मध्ये काम.',
    },
  },
  {
    path: '/pdf/crop',
    layout: 'wide',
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
    path: '/pdf/bookmarks',
    category: 'pdf',
    group: 'Edit',
    title: 'PDF Bookmarks (Outline)',
    description: 'View existing bookmarks, edit titles (including Hindi and Marathi), pages, and indent levels, and save a new copy.',
    keywords: ['pdf bookmarks', 'pdf outline', 'table of contents', 'add bookmarks', 'edit bookmarks', 'toc pdf', 'hindi bookmark', 'marathi bookmark'],
    accepts: ['pdf'],
    inputMode: 'single',
    layout: 'workspace',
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
