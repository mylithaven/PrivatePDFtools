import type { ToolRouteMeta } from '../types';

export const PDF_SECURE_META: ToolRouteMeta[] = [
  {
    path: '/pdf/watermark',
    category: 'pdf',
    group: 'Secure',
    title: 'Watermark & Page Numbers',
    description: 'Stamp text like "Draft" or add page numbers to one or more PDFs.',
    keywords: ['stamp', 'confidential', 'draft', 'number pages', 'add page numbers', 'header', 'footer', 'watermark', 'batch'],
    accepts: ['pdf'],
    inputMode: 'multiple',
    seoTitle: 'Watermark & Number PDF - No Upload | Private Toolkit',
    seoDescription:
      'Add custom text stamps, watermarks, and page numbers to one or multiple PDFs directly in your browser.',
    staticDescription:
      'Stamp custom text watermarks and page numbers onto all or selected pages of one or more PDF documents, then download individually or as a ZIP. Processed locally with no file uploads.',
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
    description: 'Protect one or more PDFs with a password using 256-bit AES encryption—text stays selectable.',
    keywords: ['lock pdf', 'password protect pdf', 'encrypt pdf', 'add password to pdf', 'pdf security', 'batch'],
    accepts: ['pdf'],
    inputMode: 'multiple',
    seoTitle: 'Lock PDF - Add Password Protection | Private Toolkit',
    seoDescription:
      'Add 256-bit AES password protection to one or multiple PDFs locally in your browser using qpdf-wasm. Selectable text stays intact with zero uploads or password logging.',
    staticDescription:
      'Add a password and optional print, copy, or edit permissions to one or more PDFs directly in your browser using qpdf-wasm with 256-bit AES encryption. Selectable text stays intact, downloads are available individually or as a ZIP, and passwords stay strictly in memory.',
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
    description: 'Remove password protection from one or more PDFs you know the password for—text stays selectable.',
    keywords: ['unlock pdf', 'remove password', 'decrypt pdf', 'password protected pdf', 'unprotect pdf', 'batch'],
    accepts: ['pdf'],
    inputMode: 'multiple',
    seoTitle: 'Unlock PDF - Remove Password | Private Toolkit',
    seoDescription:
      'Remove password protection from one or multiple PDFs you own locally using qpdf-wasm. Lossless decryption keeps text selectable with zero uploads and no password logging.',
    staticDescription:
      'Remove password protection from one or more PDFs you own and know the password for right in your browser using qpdf-wasm. Use one shared password or enter per-file passwords inline; decryption is lossless, downloads work individually or as a ZIP, and passwords are never stored or logged.',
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
    path: '/pdf/metadata',
    category: 'pdf',
    group: 'Secure',
    title: 'View or Remove PDF Info',
    description: 'Inspect or clear hidden details like author, title, and date across one or more PDFs.',
    keywords: ['metadata', 'author', 'title', 'creator', 'properties', 'hidden info', 'remove author', 'clean pdf', 'batch'],
    accepts: ['pdf'],
    inputMode: 'multiple',
    seoTitle: 'PDF Metadata Viewer & Remover | Private Toolkit',
    seoDescription:
      'Inspect and clear hidden PDF author, title, subject, creator, and date details across one or multiple PDFs locally in your browser with no uploads.',
    staticDescription:
      'Check or clear hidden document details stored inside one or more PDFs such as author, title, subject, creator, and creation date, and download cleaned files separately or as a ZIP. Processing stays completely on your device.',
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
];
