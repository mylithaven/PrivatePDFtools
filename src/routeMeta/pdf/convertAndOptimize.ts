import type { ToolRouteMeta } from '../types';

export const PDF_CONVERT_AND_OPTIMIZE_META: ToolRouteMeta[] = [
  {
    path: '/pdf/images-to-pdf',
    category: 'pdf',
    group: 'To PDF',
    title: 'Photos & Images to PDF',
    description: 'Turn JPG, PNG, or WebP pictures into one PDF file, with an optional target PDF size.',
    keywords: ['jpg to pdf', 'jpeg to pdf', 'png to pdf', 'photo to pdf', 'picture to pdf', 'screenshots to pdf', 'target size', 'kb', 'mb'],
    accepts: ['image'],
    inputMode: 'multiple',
    smartDropRank: 1,
    seoTitle: 'Images to PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Convert and combine JPG, PNG, and WebP pictures into a single A4, Letter, or auto-sized PDF with an optional KB/MB target size locally in your browser.',
    staticDescription:
      'Combine JPG, PNG, and WebP photos into a single PDF with selectable page size, margins, and an optional target final PDF size in KB or MB. Conversion happens locally in your browser without uploading photos.',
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
    description: 'Convert one or more PDFs into JPG, PNG, or WebP pictures by quality or target KB/MB size.',
    keywords: ['pdf to jpg', 'pdf to png', 'pdf to photo', 'pdf to picture', 'export image', 'dpi', 'target size', 'kb', 'batch'],
    accepts: ['pdf'],
    inputMode: 'multiple',
    smartDropRank: 9,
    seoTitle: 'PDF to Images Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Convert one or more PDFs into JPG, PNG, or WebP images at 72 to 300 DPI or a target KB/MB size per image, downloaded separately or as a ZIP archive.',
    staticDescription:
      'Convert one or multiple PDF documents page by page into JPG, PNG, or WebP pictures at 72, 150, 200, or 300 DPI or a target KB/MB size per image, and download them separately or in a ZIP archive locally.',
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
    path: '/pdf/to-text',
    category: 'pdf',
    group: 'From PDF',
    title: 'PDF to Text',
    description: 'Extract selectable text from one or more PDFs into separate .txt files, a ZIP, or one combined .txt.',
    keywords: ['extract text', 'copy text', 'pdf to txt', 'get text', 'selectable text', 'batch', 'combined txt'],
    accepts: ['pdf'],
    inputMode: 'multiple',
    seoTitle: 'PDF to Text Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Extract selectable text from one or more PDFs page by page locally. Save one .txt per PDF as ZIP/separate files, or one combined .txt with no uploads.',
    staticDescription:
      'Pull embedded selectable text from one or multiple PDFs page by page to copy or download as separate .txt files, a ZIP archive, or one combined .txt with a heading per file. Runs completely in your browser with no server processing.',
    hi: {
      heading: 'PDF से text निकालें (.txt)',
      staticDescription:
        'एक या ज़्यादा PDF से सेलेक्ट होने वाला text पेज दर पेज निकालें और कॉपी करें या अलग-अलग .txt फ़ाइलें, ZIP या हर फ़ाइल के हेडिंग के साथ एक combined .txt डाउनलोड करें। पूरा काम आपके browser में होता है, बिना सर्वर के।',
    },
    mr: {
      heading: 'PDF मधून text काढा (.txt)',
      staticDescription:
        'एक किंवा अनेक PDF मधील निवडता येणारे text पान-दर-पान काढा आणि कॉपी करा किंवा वेगवेगळ्या .txt फाइल्स, ZIP किंवा प्रत्येक फाइलच्या हेडिंगसह एक एकत्रित .txt डाउनलोड करा. सगळं काम तुमच्या browser मध्ये होतं, सर्व्हरशिवाय.',
    },
  },
  {
    path: '/pdf/ocr',
    category: 'pdf',
    group: 'From PDF',
    title: 'Scanned PDF to Text (OCR)',
    description: 'Read English text from one or more scanned PDFs into separate .txt files, a ZIP, or one combined .txt.',
    keywords: ['ocr', 'scanned pdf', 'read scan', 'photo pdf to text', 'recognize text', 'english ocr', 'batch'],
    accepts: ['pdf'],
    inputMode: 'multiple',
    seoTitle: 'Scanned PDF to Text (English OCR) | Private Toolkit',
    seoDescription:
      'Read English text from one or more scanned PDFs page by page right in your browser. Save separate .txt files, a ZIP, or combined text with no uploads.',
    staticDescription:
      'Read scanned PDF pages one at a time across a queue of PDFs and copy English text directly in your browser. Download one .txt per PDF (ZIP or separate) or one combined .txt with zero uploads.',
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
    description: 'Extract Hindi (Devanagari) text from one or more scanned PDFs into separate .txt files, a ZIP, or combined text.',
    keywords: [
      'hindi ocr',
      'hindi pdf to text',
      'scanned hindi pdf',
      'devanagari ocr',
      'हिन्दी ocr',
      'हिंदी पीडीएफ',
      'ocr',
      'batch',
    ],
    accepts: ['pdf'],
    inputMode: 'multiple',
    seoTitle: 'Hindi PDF OCR (हिन्दी) | Private Toolkit',
    seoDescription:
      'Read Hindi (Devanagari) text from one or more scanned PDFs page by page right in your browser. Save as ZIP, separate, or combined .txt with no uploads.',
    staticDescription:
      'Read scanned Hindi PDF pages one at a time across a queue of PDFs and copy Devanagari (हिन्दी) text directly in your browser. Save one .txt per PDF (ZIP or separate) or one combined .txt without uploads.',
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
    description: 'Extract Marathi (Devanagari) text from one or more scanned PDFs into separate .txt files, a ZIP, or combined text.',
    keywords: [
      'marathi ocr',
      'marathi pdf to text',
      'scanned marathi pdf',
      'devanagari ocr',
      'मराठी ocr',
      'मराठी पीडीएफ',
      'ocr',
      'batch',
    ],
    accepts: ['pdf'],
    inputMode: 'multiple',
    seoTitle: 'Marathi PDF OCR (मराठी) | Private Toolkit',
    seoDescription:
      'Read Marathi (Devanagari) text from one or more scanned PDFs page by page in your browser. Save as ZIP, separate, or combined .txt with no uploads.',
    staticDescription:
      'Read scanned Marathi PDF pages one at a time across a queue of PDFs and copy Devanagari (मराठी) text directly in your browser. Save one .txt per PDF (ZIP or separate) or one combined .txt without uploads.',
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
    description: 'Turn typed text or one or more .txt notes into clean PDF documents.',
    keywords: ['txt to pdf', 'notes to pdf', 'paste text', 'write pdf', 'plain text'],
    accepts: ['text'],
    inputMode: 'multiple',
    smartDropRank: 3,
    seoTitle: 'Text to PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Convert typed text or multiple .txt files into clean paginated A4 or Letter PDFs locally in your browser with no uploads.',
    staticDescription:
      'Turn pasted plain text or one or more .txt files into cleanly formatted A4 or Letter PDFs (downloadable individually or as a ZIP) with customisable font size and margins. Generated directly inside your browser.',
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
];
