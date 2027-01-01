import type { ToolRouteMeta } from '../types';

export const PDF_ORGANIZE_META: ToolRouteMeta[] = [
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
    description: 'Break one PDF into smaller files or save every page separately or as a ZIP.',
    keywords: ['separate', 'divide', 'break apart', 'cut pdf', 'split pages', 'zip'],
    accepts: ['pdf'],
    inputMode: 'single',
    smartDropRank: 2,
    seoTitle: 'Split PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Split a PDF by custom page ranges or every page, and download separate PDF files or a ZIP locally with no uploads.',
    staticDescription:
      'Split a PDF by page ranges or save every page separately—download individual PDFs, all files at once, or a ZIP archive. Processing happens locally in your browser memory without uploading your document.',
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
    layout: 'workspace',
    category: 'pdf',
    group: 'Organize',
    title: 'Extract PDF Pages',
    description: 'Pick the pages you want and save as one combined PDF, separate PDFs, or a ZIP.',
    keywords: ['pull out pages', 'keep pages', 'select pages', 'save specific pages', 'copy pages out'],
    accepts: ['pdf'],
    inputMode: 'single',
    smartDropRank: 6,
    seoTitle: 'Extract PDF Pages Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Select specific PDF pages by preview thumbnail and save as one combined PDF, separate files, or a ZIP directly in your browser.',
    staticDescription:
      'Browse page previews and pick the exact pages you want to keep as one combined PDF, separate PDFs, or a ZIP archive. All rendering and saving runs locally on your device.',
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
    path: '/pdf/delete-pages',
    layout: 'workspace',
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
    layout: 'workspace',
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
    layout: 'workspace',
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
    description: 'Flip one or more PDFs so the last page comes first.',
    keywords: ['backwards', 'invert order', 'flip page order', 'last to first', 'reverse order', 'batch'],
    accepts: ['pdf'],
    inputMode: 'multiple',
    seoTitle: 'Reverse PDF Pages Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Flip one or multiple PDFs so the last page comes first in one click. Reverse PDF page order locally in your browser without uploading files.',
    staticDescription:
      'Flip the page order of one or more PDFs backwards so the last page becomes page 1, and download separately or as a ZIP. Runs locally in browser memory with no file uploads.',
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
    path: '/pdf/compare',
    layout: 'wide',
    category: 'pdf',
    group: 'Organize',
    title: 'Compare PDFs',
    description: 'Compare text between two PDFs page by page with side-by-side page previews.',
    keywords: ['compare pdf', 'diff pdf', 'pdf difference', 'side by side', 'compare versions', 'added removed lines', 'contract diff'],
    accepts: ['pdf'],
    inputMode: 'two',
    minFiles: 2,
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
];
