import type { ToolRouteMeta } from './types';

export const CONVERT_TOOL_META: ToolRouteMeta[] = [
  {
    path: '/convert/pdf-to-word',
    category: 'pdf',
    group: 'From PDF',
    title: 'PDF to Word',
    description: 'Save text from one or more PDFs as .docx files. Text only; layout and images are not preserved.',
    keywords: ['pdf to docx', 'pdf to word', 'export word', 'convert pdf to doc', 'editable text'],
    accepts: ['pdf'],
    inputMode: 'multiple',
    smartDropRank: 11,
    seoTitle: 'PDF to Word (.docx) - No Upload | Private Toolkit',
    seoDescription:
      'Extract selectable text from one or more PDFs and save as .docx Word documents locally in your browser using pdf.js and docx. Text only; no uploads.',
    staticDescription:
      'Extract selectable text from one or more PDFs directly in your browser and download them as .docx Word files (individually or as a ZIP). Text only; layout and images are not preserved. Scanned PDFs have no text layer.',
    hi: {
      heading: 'PDF से Word बनाएँ',
      staticDescription:
        'एक या ज़्यादा PDF से text निकालकर अलग-अलग .docx Word फ़ाइलें या ZIP डाउनलोड करें। ध्यान दें: केवल text निकलता है, डिज़ाइन और फ़ोटो सेव नहीं होते। स्कैन PDF में text लेयर नहीं होती।',
    },
    mr: {
      heading: 'PDF मधून Word बनवा',
      staticDescription:
        'एक किंवा अनेक PDF मधून text काढून स्वतंत्र .docx Word फाइल्स किंवा ZIP डाउनलोड करा. लक्षात ठेवा: फक्त text निघते, डिझाइन आणि फोटो सेव्ह होत नाहीत. स्कॅन PDF मध्ये text लेयर नसते.',
    },
  },
  {
    path: '/convert/word-to-pdf',
    category: 'pdf',
    group: 'To PDF',
    title: 'Word to PDF',
    description: 'Turn one or more .docx Word documents into PDFs. Basic conversion; complex layouts may differ.',
    keywords: ['docx to pdf', 'word to pdf', 'doc to pdf', 'microsoft word', 'convert docx', 'document to pdf'],
    accepts: ['docx'],
    inputMode: 'multiple',
    smartDropRank: 1,
    seoTitle: 'Word to PDF (.docx) - No Upload | Private Toolkit',
    seoDescription:
      'Convert one or more .docx Word files to PDF in your browser with mammoth.js and pdf-lib. Supports headings, lists, tables, and images with no uploads.',
    staticDescription:
      'Convert one or more .docx Word documents into separate PDF files (or a ZIP archive) directly in your browser with support for headings, paragraphs, lists, tables, and embedded images. Basic conversion; complex layouts may differ.',
    hi: {
      heading: 'Word से PDF बनाएँ',
      staticDescription:
        '.docx फ़ाइल को PDF बनाएँ — इसमें हेडिंग, पैराग्राफ, लिस्ट, टेबल और फ़ोटो शामिल होते हैं। यह बेसिक कन्वर्जन है, इसलिए जटिल डिज़ाइन थोड़ा अलग दिख सकता है।',
    },
    mr: {
      heading: 'Word मधून PDF बनवा',
      staticDescription:
        '.docx file PDF बनवा — यात हेडिंग, पॅराग्राफ, लिस्ट, टेबल आणि फोटो चालतात. हे बेसिक कन्व्हर्जन आहे, त्यामुळे गुंतागुंतीचं डिझाइन थोडं वेगळं दिसू शकतं.',
    },
  },
  {
    path: '/convert/markdown-to-pdf',
    layout: 'wide',
    category: 'pdf',
    group: 'To PDF',
    title: 'Markdown to PDF',
    description: 'Paste Markdown or upload one or more .md files, preview live, and export PDFs. Basic layout.',
    keywords: ['markdown to pdf', 'md to pdf', 'convert markdown', 'readme to pdf', 'notes to pdf', 'pdf-lib'],
    accepts: ['text'],
    acceptsSubtypes: ['md', 'txt'],
    boostSubtypes: ['md'],
    inputMode: 'multiple',
    smartDropRank: 2,
    seoTitle: 'Markdown to PDF (.md) - No Upload | Private Toolkit',
    seoDescription:
      'Paste Markdown or upload one or more .md files with live preview and export PDFs locally using pdf-lib. Supports headings, bold/italic, lists, code, and links.',
    staticDescription:
      'Paste Markdown or upload one or more .md files, check the live preview, and export clean A4 or Letter PDFs (individually or as a ZIP) right in your browser with pdf-lib. Basic layout supporting headings, bold/italic, lists, code blocks, and clickable links.',
    hi: {
      heading: 'Markdown से PDF बनाएँ',
      staticDescription:
        'Markdown पेस्ट करें या .md file चुनें, लाइव प्रीव्यू देखें और सीधे अपने browser में pdf-lib से साफ़ A4 या Letter PDF डाउनलोड करें। यह बेसिक लेआउट है, जिसमें हेडिंग, बोल्ड/इटैलिक, लिस्ट, कोड ब्लॉक और क्लिक होने वाले लिंक सपोर्ट हैं।',
    },
    mr: {
      heading: 'Markdown मधून PDF बनवा',
      staticDescription:
        'Markdown पेस्ट करा किंवा .md file निवडा, लाइव्ह प्रिव्ह्यू तपासा आणि थेट तुमच्या browser मध्ये pdf-lib ने स्वच्छ A4 किंवा Letter PDF डाउनलोड करा. हे बेसिक लेआउट असून हेडिंग, बोल्ड/इटॅलिक, लिस्ट, कोड ब्लॉक आणि क्लिक होणाऱ्या लिंकना सपोर्ट आहे.',
    },
  },
];
