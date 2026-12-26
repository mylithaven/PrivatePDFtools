import type { GuideMeta, GuideTextSegment } from './types';

export const GUIDES_INDEX_PATH = '/guides';

const GUIDE_TOOL_LINKS: ReadonlyArray<{ label: string; path: string }> = [
  { label: 'Remove Photo Location & Info', path: '/image/metadata' },
  { label: 'View or Remove PDF Info', path: '/pdf/metadata' },
  { label: 'Scanned PDF to Text', path: '/pdf/ocr' },
  { label: 'Hindi PDF OCR', path: '/pdf/hindi-ocr' },
  { label: 'Marathi PDF OCR', path: '/pdf/marathi-ocr' },
  { label: 'Image to Text', path: '/image/ocr' },
  { label: 'Hindi Image to Text', path: '/image/hindi-ocr' },
  { label: 'Marathi Image to Text', path: '/image/marathi-ocr' },
  { label: 'Reorder PDF Pages', path: '/pdf/reorder' },
  { label: 'Delete PDF Pages', path: '/pdf/delete-pages' },
  { label: 'Duplicate PDF Pages', path: '/pdf/duplicate-pages' },
  { label: 'Reverse PDF Pages', path: '/pdf/reverse' },
  { label: 'Extract PDF Pages', path: '/pdf/extract' },
  { label: 'Crop & Edit Image', path: '/image/editor' },
  { label: 'Blur & Redact Image', path: '/image/blur' },
  { label: 'Remove Background', path: '/image/remove-background' },
  { label: 'QR Code Generator', path: '/qr/qr-generator' },
  { label: 'QR Code Reader', path: '/qr/qr-reader' },
  { label: 'Favicon Generator', path: '/image/favicon' },
  { label: 'Images to PDF', path: '/pdf/images-to-pdf' },
  { label: 'PDF to Images', path: '/pdf/to-images' },
  { label: 'Markdown to PDF', path: '/convert/markdown-to-pdf' },
  { label: 'Word to PDF', path: '/convert/word-to-pdf' },
  { label: 'PDF to Word', path: '/convert/pdf-to-word' },
  { label: 'Text to PDF', path: '/pdf/text-to-pdf' },
  { label: 'PDF to Text', path: '/pdf/to-text' },
  { label: 'Compress Image', path: '/image/compress' },
  { label: 'Image Compress', path: '/image/compress' },
  { label: 'Resize Image', path: '/image/resize' },
  { label: 'Image Resize', path: '/image/resize' },
  { label: 'Compress PDF', path: '/pdf/compress' },
  { label: 'Merge PDF', path: '/pdf/merge' },
  { label: 'Split PDF', path: '/pdf/split' },
  { label: 'Rotate PDF', path: '/pdf/rotate' },
  { label: 'Crop PDF', path: '/pdf/crop' },
  { label: 'Sign PDF', path: '/pdf/sign' },
  { label: 'Redact PDF', path: '/pdf/redact' },
  { label: 'Unlock PDF', path: '/pdf/unlock' },
  { label: 'Watermark Image', path: '/image/watermark' },
];

const TOOL_LINK_MAP = new Map(GUIDE_TOOL_LINKS.map((item) => [item.label, item.path]));

const TOOL_LINK_REGEX = new RegExp(
  `\\b(${GUIDE_TOOL_LINKS.map((item) => item.label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`,
  'g'
);

export function splitGuideTextWithToolLinks(text: string): GuideTextSegment[] {
  const segments: GuideTextSegment[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(TOOL_LINK_REGEX)) {
    const start = match.index ?? 0;
    const label = match[0];
    const href = TOOL_LINK_MAP.get(label);
    if (!href) continue;

    if (start > lastIndex) {
      segments.push({ text: text.slice(lastIndex, start) });
    }
    segments.push({ text: label, href });
    lastIndex = start + label.length;
  }

  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex) });
  }

  return segments.length > 0 ? segments : [{ text }];
}

export const GUIDE_META_LIST: GuideMeta[] = [
  {
    "slug": "merge-pdfs-without-uploading",
    "path": "/guides/merge-pdfs-without-uploading",
    "title": "How to merge PDFs without uploading them",
    "seoTitle": "How to Merge PDFs Without Uploading | Private Toolkit",
    "seoDescription": "Combine multiple PDF files directly in your browser without sending them to a server. Clear steps, privacy checks, and practical limits.",
    "summary": "Combine contracts, receipts, or study notes inside your browser memory so the files never leave your device.",
    "toolPath": "/pdf/merge",
    "toolLabel": "Open Merge PDF",
    "secondaryLinks": [
      {
        "path": "/pdf/reorder",
        "label": "Reorder PDF Pages"
      },
      {
        "path": "/pdf/split",
        "label": "Split PDF"
      }
    ]
  },
  {
    "slug": "compress-pdf-privately",
    "path": "/guides/compress-pdf-privately",
    "title": "How to compress a PDF privately",
    "seoTitle": "How to Compress a PDF Privately | Private Toolkit",
    "seoDescription": "Shrink large PDF files right inside your browser with no uploads. Understand how compression works, what changes, and when to use it.",
    "summary": "Reduce PDF file size for email or upload portals locally, and understand the trade-off between size and sharpness.",
    "toolPath": "/pdf/compress",
    "toolLabel": "Open Compress PDF",
    "secondaryLinks": [
      {
        "path": "/pdf/split",
        "label": "Split PDF"
      },
      {
        "path": "/pdf/to-images",
        "label": "PDF to Images"
      }
    ]
  },
  {
    "slug": "remove-photo-location-gps",
    "path": "/guides/remove-photo-location-gps",
    "title": "How to remove a photo's location (GPS) data",
    "seoTitle": "How to Remove Photo GPS Location Data | Private Toolkit",
    "seoDescription": "Inspect and strip hidden GPS coordinates and camera EXIF metadata from photos locally in your browser before sharing online.",
    "summary": "Check for hidden GPS coordinates and camera details inside your photos, then remove them locally before sharing.",
    "toolPath": "/image/metadata",
    "toolLabel": "Open Remove Photo Location & Info",
    "secondaryLinks": [
      {
        "path": "/image/blur",
        "label": "Blur & Redact Image"
      },
      {
        "path": "/image/compress",
        "label": "Compress Image"
      }
    ]
  },
  {
    "slug": "convert-word-to-pdf-offline",
    "path": "/guides/convert-word-to-pdf-offline",
    "title": "How to convert Word to PDF offline",
    "seoTitle": "How to Convert Word to PDF Offline | Private Toolkit",
    "seoDescription": "Turn .docx Word documents into PDFs locally in your browser with no uploads. Know what formatting works well and what can differ.",
    "summary": "Convert .docx files into PDFs right inside your browser without sending documents to an online converter, with honest layout notes.",
    "toolPath": "/convert/word-to-pdf",
    "toolLabel": "Open Word to PDF",
    "secondaryLinks": [
      {
        "path": "/convert/pdf-to-word",
        "label": "PDF to Word"
      },
      {
        "path": "/convert/markdown-to-pdf",
        "label": "Markdown to PDF"
      }
    ]
  },
  {
    "slug": "remove-background-from-photo",
    "path": "/guides/remove-background-from-photo",
    "title": "How to remove a background from a photo",
    "seoTitle": "How to Remove Photo Background Locally | Private Toolkit",
    "seoDescription": "Cut out portrait backgrounds directly in your browser using a locally cached AI model. No uploads, clear size notice, and honest limits.",
    "summary": "Create transparent PNG cutouts from portraits right on your device using a self-hosted model—no cloud uploads required.",
    "toolPath": "/image/remove-background",
    "toolLabel": "Open Remove Background",
    "secondaryLinks": [
      {
        "path": "/image/editor",
        "label": "Crop & Edit Image"
      },
      {
        "path": "/image/blur",
        "label": "Blur & Redact Image"
      }
    ]
  },
  {
    "slug": "is-it-safe-to-use-online-pdf-tools",
    "path": "/guides/is-it-safe-to-use-online-pdf-tools",
    "title": "Is it safe to use online PDF tools?",
    "seoTitle": "Is It Safe to Use Online PDF Tools? | Private Toolkit",
    "seoDescription": "An honest guide to the privacy difference between upload-based PDF sites and browser-local tools, plus quick ways to check any site yourself.",
    "summary": "Learn how to tell whether a PDF website uploads your files or processes them on your device, and what risks still apply.",
    "toolPath": "/privacy",
    "toolLabel": "Read Privacy & Limits",
    "secondaryLinks": [
      {
        "path": "/pdf/merge",
        "label": "Merge PDF"
      },
      {
        "path": "/pdf/compress",
        "label": "Compress PDF"
      }
    ]
  },
  {
    "slug": "reduce-photo-size-to-50kb",
    "path": "/guides/reduce-photo-size-to-50kb",
    "title": "How to reduce photo size to 50 KB for an online form",
    "seoTitle": "Reduce Photo Size to 50 KB for Forms | Private Toolkit",
    "seoDescription": "Reduce a photo to under 50 KB for online forms right on your phone or computer with no uploads. Simple steps and honest limits.",
    "summary": "Shrink a passport photo or ID image to under 50 KB right in your browser, using the built-in target KB setting—with no uploads.",
    "toolPath": "/image/compress",
    "toolLabel": "Open Image Compress",
    "secondaryLinks": [
      {
        "path": "/image/resize",
        "label": "Image Resize"
      },
      {
        "path": "/image/editor",
        "label": "Crop & Edit Image"
      }
    ],
    "hi": {
      "title": "फ़ोटो का साइज़ 50 KB से कम कैसे करें",
      "seoTitle": "फ़ोटो का साइज़ 50 KB से कम कैसे करें | Private Toolkit",
      "seoDescription": "Online form के लिए फ़ोटो का साइज़ 50 KB से कम कैसे करें — बिना upload किए सीधे phone या computer पर। आसान चरण और ज़रूरी सीमाएँ।",
      "summary": "तय फ़ाइल साइज़ (KB) विकल्प से अपने browser में ही passport photo या ID फ़ोटो को 50 KB से कम करें — कोई upload नहीं।",
      "toolLabel": "Image Compress खोलें",
      "keywords": [
        "photo ka size 50 kb kaise kare",
        "photo 50kb se kam kaise kare",
        "passport photo compress 50kb",
        "online form photo size kam kaise kare"
      ]
    },
    "mr": {
      "title": "फोटोचा साइज 50 KB पेक्षा कमी कसा करावा",
      "seoTitle": "फोटोचा साइज 50 KB पेक्षा कमी करा | Private Toolkit",
      "seoDescription": "Online form साठी फोटोचा साइज 50 KB पेक्षा कमी कसा करावा — upload न करता थेट phone किंवा computer वर. सोप्या पायऱ्या आणि मर्यादा.",
      "summary": "ठरलेला फाइल साइज (KB) पर्याय वापरून तुमच्या browser मध्येच passport photo किंवा ID फोटो 50 KB पेक्षा कमी करा — upload न करता.",
      "toolLabel": "Image Compress उघडा",
      "keywords": [
        "photo size 50 kb kasa karava",
        "photo 50kb peksha kami kasa karava",
        "online form photo size kami karava",
        "passport photo 50kb marathi"
      ]
    }
  },
  {
    "slug": "reduce-pdf-under-200kb",
    "path": "/guides/reduce-pdf-under-200kb",
    "title": "How to reduce a PDF to under 200 KB",
    "seoTitle": "How to Reduce a PDF to Under 200 KB | Private Toolkit",
    "seoDescription": "Lower a PDF file size to under 200 KB in your browser without uploading personal documents. Step-by-step guide and honest limits.",
    "summary": "Make scanned marksheets, certificates, or ID PDFs smaller for strict upload limits directly on your device—and know what changes.",
    "toolPath": "/pdf/compress",
    "toolLabel": "Open Compress PDF",
    "secondaryLinks": [
      {
        "path": "/pdf/split",
        "label": "Split PDF"
      },
      {
        "path": "/pdf/delete-pages",
        "label": "Delete PDF Pages"
      }
    ],
    "hi": {
      "title": "PDF का साइज़ 200 KB से कम कैसे करें",
      "seoTitle": "PDF का साइज़ 200 KB से कम कैसे करें | Private Toolkit",
      "seoDescription": "निजी दस्तावेज़ बिना upload किए अपने browser में ही PDF का साइज़ 200 KB से कम कैसे करें। आसान चरण और ज़रूरी सीमाएँ।",
      "summary": "Scanned marksheet, certificate या ID PDF को सख़्त upload limit के लिए अपने device पर ही छोटा करें — और जानें कि क्या बदलता है।",
      "toolLabel": "Compress PDF खोलें",
      "keywords": [
        "pdf ka size 200 kb se kam kaise kare",
        "pdf size kam kaise kare",
        "pdf compress under 200kb",
        "marksheet pdf chota kaise kare"
      ]
    },
    "mr": {
      "title": "PDF चा साइज 200 KB पेक्षा कमी कसा करावा",
      "seoTitle": "PDF चा साइज 200 KB पेक्षा कमी करा | Private Toolkit",
      "seoDescription": "वैयक्तिक कागदपत्रे upload न करता browser मध्येच PDF चा साइज 200 KB पेक्षा कमी कसा करावा. सोप्या पायऱ्या आणि महत्त्वाच्या मर्यादा.",
      "summary": "Scanned गुणपत्रिका, प्रमाणपत्रे किंवा ID PDF चा साइज कडक upload limit साठी तुमच्याच device वर कमी करा — आणि काय बदलते ते जाणा.",
      "toolLabel": "Compress PDF उघडा",
      "keywords": [
        "pdf size 200 kb peksha kami kasa karava",
        "pdf lahan kasa karava",
        "pdf compress 200kb marathi",
        "marksheet pdf size kami kasa karava"
      ]
    }
  },
  {
    "slug": "join-pdfs-for-job-application",
    "path": "/guides/join-pdfs-for-job-application",
    "title": "How to join PDFs for a job application",
    "seoTitle": "How to Join PDFs for a Job Application | Private Toolkit",
    "seoDescription": "Join your resume, cover letter, and certificates into one PDF on your own phone or computer with no uploads. Simple steps and tips.",
    "summary": "Combine your resume, cover letter, marksheets, and experience letters into one clean PDF inside your browser memory.",
    "toolPath": "/pdf/merge",
    "toolLabel": "Open Merge PDF",
    "secondaryLinks": [
      {
        "path": "/pdf/images-to-pdf",
        "label": "Images to PDF"
      },
      {
        "path": "/pdf/compress",
        "label": "Compress PDF"
      },
      {
        "path": "/pdf/reorder",
        "label": "Reorder PDF Pages"
      }
    ],
    "hi": {
      "title": "जॉब एप्लिकेशन के लिए PDF कैसे जोड़ें",
      "seoTitle": "जॉब एप्लिकेशन के लिए PDF कैसे जोड़ें | Private Toolkit",
      "seoDescription": "Resume, cover letter और certificates को बिना upload किए phone या computer पर एक PDF में कैसे जोड़ें। आसान चरण और ज़रूरी बातें।",
      "summary": "अपने browser की memory में ही resume, cover letter, marksheet और experience letters को एक साफ़ PDF में जोड़ें।",
      "toolLabel": "Merge PDF खोलें",
      "keywords": [
        "job application ke liye pdf merge kaise kare",
        "do pdf ko ek kaise kare",
        "resume aur certificate pdf join kaise kare",
        "ek pdf me sab document kaise lagaye"
      ]
    },
    "mr": {
      "title": "नोकरी अर्जासाठी PDF कशा जोडाव्यात",
      "seoTitle": "नोकरी अर्जासाठी PDF कशा जोडाव्यात | Private Toolkit",
      "seoDescription": "Resume, cover letter आणि प्रमाणपत्रे upload न करता phone किंवा computer वर एका PDF मध्ये कशी जोडायची. सोप्या पायऱ्या आणि टिप्स.",
      "summary": "तुमच्या browser memory मध्येच resume, cover letter, गुणपत्रिका आणि अनुभव प्रमाणपत्रे एका व्यवस्थित PDF मध्ये जोडा.",
      "toolLabel": "Merge PDF उघडा",
      "keywords": [
        "job application sathi pdf merge kase karave",
        "don pdf ek kase karave",
        "pdf jodaychya kashya",
        "resume ani certificate ek pdf kase banvayche"
      ]
    }
  },
  {
    "slug": "resize-signature-image-exam-forms",
    "path": "/guides/resize-signature-image-exam-forms",
    "title": "How to resize a signature image for exam forms",
    "seoTitle": "Resize a Signature Image for Exam Forms | Private Toolkit",
    "seoDescription": "Resize a scanned or photographed signature to exact pixels for exam forms directly in your browser. Simple steps and honest limits.",
    "summary": "Crop extra white paper, set exact width and height in pixels, and meet KB limits for Indian exam and recruitment forms privately.",
    "toolPath": "/image/resize",
    "toolLabel": "Open Image Resize",
    "secondaryLinks": [
      {
        "path": "/image/editor",
        "label": "Crop & Edit Image"
      },
      {
        "path": "/image/compress",
        "label": "Image Compress"
      }
    ]
  },
  {
    "slug": "hindi-ocr-pdf-and-images",
    "path": "/guides/hindi-ocr-pdf-and-images",
    "title": "How to extract Hindi text from scanned PDFs and images",
    "seoTitle": "Hindi OCR for Scanned PDFs and Images | Private Toolkit",
    "seoDescription": "Extract Devanagari Hindi text from scanned PDFs, notices, and photos right in your browser with no file uploads.",
    "summary": "Read printed Hindi (Devanagari) text from scanned PDFs or photos using Hindi PDF OCR and Hindi Image to Text, directly on your device.",
    "toolPath": "/pdf/hindi-ocr",
    "toolLabel": "Open Hindi PDF OCR",
    "secondaryLinks": [
      {
        "path": "/image/hindi-ocr",
        "label": "Hindi Image to Text"
      },
      {
        "path": "/pdf/marathi-ocr",
        "label": "Marathi PDF OCR"
      },
      {
        "path": "/pdf/ocr",
        "label": "Scanned PDF to Text"
      }
    ]
  },
  {
    "slug": "marathi-ocr-pdf-and-images",
    "path": "/guides/marathi-ocr-pdf-and-images",
    "title": "How to extract Marathi text from scanned PDFs and images",
    "seoTitle": "Marathi OCR for Scanned PDFs and Images | Private Toolkit",
    "seoDescription": "Extract Marathi (Devanagari) text from scanned PDFs, circulars, and photos privately in your browser without uploading files.",
    "summary": "Turn scanned Marathi circulars, forms, and photos into editable text with Marathi PDF OCR and Marathi Image to Text, processed locally.",
    "toolPath": "/pdf/marathi-ocr",
    "toolLabel": "Open Marathi PDF OCR",
    "secondaryLinks": [
      {
        "path": "/image/marathi-ocr",
        "label": "Marathi Image to Text"
      },
      {
        "path": "/pdf/hindi-ocr",
        "label": "Hindi PDF OCR"
      },
      {
        "path": "/pdf/ocr",
        "label": "Scanned PDF to Text"
      }
    ]
  },
  {
    "slug": "create-and-scan-qr-codes-privately",
    "path": "/guides/create-and-scan-qr-codes-privately",
    "title": "How to create and scan QR codes privately in your browser",
    "seoTitle": "Create and Scan QR Codes Privately | Private Toolkit",
    "seoDescription": "Generate PNG QR codes with no tracking redirects and scan QR images or camera frames directly on your device.",
    "summary": "Make static QR codes with QR Code Generator and decode QR images or live camera feeds with QR Code Reader—all locally with no tracking or expiry.",
    "toolPath": "/qr/qr-generator",
    "toolLabel": "Open QR Code Generator",
    "secondaryLinks": [
      {
        "path": "/qr/qr-reader",
        "label": "QR Code Reader"
      },
      {
        "path": "/image/compress",
        "label": "Image Compress"
      }
    ]
  }
];

export function findGuideMetaByPath(path: string): GuideMeta | undefined {
  return GUIDE_META_LIST.find((guide) => guide.path === path);
}

export function getLocalizedGuideMeta(
  guide: GuideMeta,
  locale: 'en' | 'hi' | 'mr'
): GuideMeta {
  const localized = locale === 'hi' ? guide.hi : locale === 'mr' ? guide.mr : undefined;
  if (!localized) {
    return guide;
  }
  return {
    ...guide,
    title: localized.title,
    seoTitle: localized.seoTitle,
    seoDescription: localized.seoDescription,
    summary: localized.summary,
    toolLabel: localized.toolLabel,
  };
}

export function buildGuidesIndexBreadcrumbJsonLd(siteUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${siteUrl}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Guides',
        item: `${siteUrl}${GUIDES_INDEX_PATH}`,
      },
    ],
  };
}

const DEFAULT_GUIDE_DATE = '2026-12-24';

export function buildGuideArticleJsonLd(
  siteUrl: string,
  guide: Pick<GuideMeta, 'title' | 'seoDescription' | 'path' | 'datePublished' | 'dateModified'>
): Record<string, unknown> {
  const cleanUrl = siteUrl.replace(/\/+$/, '');
  const pageUrl = `${cleanUrl}${guide.path}`;
  const datePublished = guide.datePublished ?? DEFAULT_GUIDE_DATE;
  const dateModified = guide.dateModified ?? datePublished;

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.seoDescription,
    datePublished,
    dateModified,
    url: pageUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
    author: {
      '@type': 'Organization',
      name: 'Private Toolkit',
      url: `${cleanUrl}/`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Private Toolkit',
      url: `${cleanUrl}/`,
    },
  };
}

export function buildGuideBreadcrumbJsonLd(
  siteUrl: string,
  guide: Pick<GuideMeta, 'title' | 'path'>
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${siteUrl}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Guides',
        item: `${siteUrl}${GUIDES_INDEX_PATH}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: guide.title,
        item: `${siteUrl}${guide.path}`,
      },
    ],
  };
}
