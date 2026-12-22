export const en = {
  // Brand
  'brand.name': 'Private Toolkit',

  // Navigation bar
  'nav.ariaLabel': 'Primary',
  'nav.mobileAriaLabel': 'Primary mobile',
  'nav.home': 'Home',
  'nav.pdf': 'PDF Tools',
  'nav.convert': 'Convert',
  'nav.image': 'Image Tools',
  'nav.qr': 'QR Tools',
  'nav.private': 'Privacy Tools',
  'nav.more': 'More Tools',
  'nav.privacy': 'Privacy',
  'nav.about': 'About',
  'nav.search': 'Search tools',
  'nav.openMenu': 'Open navigation menu',
  'nav.closeMenu': 'Close navigation menu',
  'nav.language': 'Language',

  // Brand splash screen
  'splash.tagline': 'Your files. Your device. Your privacy.',

  // Home page — Hero
  'home.hero.title': 'Your files. Your device. Your privacy.',
  'home.hero.subtitle':
    'Simple PDF and image tools that work right in your browser—with no uploads, no sign-ups, and no waiting.',
  'home.hero.browsePdf': 'Browse PDF Tools',
  'home.hero.browseImage': 'Browse Image Tools',

  // Home page — Quick start panel
  'home.quickStart.ariaLabel': 'Quick start tools and privacy summary',
  'home.quickStart.title': 'Quick start',
  'home.quickStart.footer': 'No uploads · Runs in browser memory · Free',
  'home.quickStart.mergePdf.label': 'Merge PDF',
  'home.quickStart.mergePdf.hint': 'Combine multiple PDFs',
  'home.quickStart.compressPdf.label': 'Compress PDF',
  'home.quickStart.compressPdf.hint': 'Make a PDF smaller',
  'home.quickStart.wordToPdf.label': 'Word to PDF',
  'home.quickStart.wordToPdf.hint': 'Convert .docx to PDF',
  'home.quickStart.signPdf.label': 'Sign PDF',
  'home.quickStart.signPdf.hint': 'Draw & place signature',
  'home.quickStart.compressImage.label': 'Compress Image',
  'home.quickStart.compressImage.hint': 'Shrink photos for email',
  'home.quickStart.qrGenerator.label': 'QR Code Generator',
  'home.quickStart.qrGenerator.hint': 'Make a PNG QR code',

  // Home page — Category sections
  'home.sections.pdf': 'PDF Tools',
  'home.sections.convert': 'Convert',
  'home.sections.image': 'Image Tools',
  'home.sections.qr': 'QR Tools',
  'home.sections.viewAll': 'View all',

  // Home page — Why use private tools?
  'home.whyPrivate.title': 'Why use private tools?',
  'home.whyPrivate.intro':
    'Most online PDF and photo tools ask you to upload your file to their server. Your file then leaves your phone or computer and goes to a machine owned by someone else. You cannot see what happens next.',
  'home.whyPrivate.risk1':
    'A copy of your file may stay on their server longer than they say.',
  'home.whyPrivate.risk2': 'Their server can be hacked, and your files can leak.',
  'home.whyPrivate.risk3':
    'Your files may be seen by staff, or used for ads, tracking or other purposes.',
  'home.whyPrivate.risk4':
    'Documents like Aadhaar, PAN, bank statements, marksheets and resumes hold very personal details.',
  'home.whyPrivate.summary':
    'Here, your file is opened and changed inside your own browser—never sent to us, with no login and no storage. Some tools have limits, such as basic Word conversion, and very large files may fail on older phones.',
  'home.whyPrivate.readMore': 'Read more',

  // Home page — Privacy explainer
  'home.privacy.title': 'Private by design',
  'home.privacy.body':
    'Every PDF and image tool runs directly in your browser memory. Nothing is uploaded to a server, stored in a database, or tracked.',
  'home.privacy.readMore': 'Read more',

  // Home page — FAQ
  'home.faq.title': 'Frequently asked questions',
  'home.faq.q1.question': 'Are my PDFs or photos ever uploaded to a server?',
  'home.faq.q1.answer':
    'No. Files are read into your browser memory and processed right on your device. Closing the tab or clicking Reset clears the working copy.',
  'home.faq.q2.question': 'Do I need an account or subscription to use these tools?',
  'home.faq.q2.answer':
    'No. Every tool is free to use in your browser with no sign-up, login, or tracking.',
  'home.faq.q3.question': 'Can I work with password-protected PDFs?',
  'home.faq.q3.answer':
    'Yes, you can type the password to unlock a PDF in memory so you can split, merge, rotate, or export it. Adding a new password to lock a PDF is not supported here.',
  'home.faq.q4.question':
    'Which languages are supported for reading text from scans or images?',
  'home.faq.q4.answer':
    'Dedicated OCR tools support English, Hindi (हिन्दी), and Marathi (मराठी) for both images and scanned PDFs, using locally bundled Tesseract.js data without calling any external servers.',
  'home.faq.q5.question': 'Why can very large files feel slow on a phone?',
  'home.faq.q5.answer':
    'Because everything runs inside your device memory rather than on a remote server, huge PDFs, long documents, or high-resolution images depend on your device memory and speed.',
  'home.faq.q6.question': 'Which tools need one online use before working offline?',
  'home.faq.q6.answer':
    'On your first visit, only the main app is saved offline. Every individual PDF, Convert, Image, and QR tool saves its own files the first time you open it while online—including OCR (Tesseract engine & English, Hindi, or Marathi language data), Remove Background (AI model & ONNX Runtime), and Unlock PDF (qpdf-wasm). Open any tool once while online and it will work offline afterward.',

  // Footer
  'footer.ariaLabel': 'Footer',
  'footer.pdf': 'PDF Tools',
  'footer.convert': 'Convert',
  'footer.image': 'Image Tools',
  'footer.qr': 'QR Tools',
  'footer.more': 'More Tools',
  'footer.guides': 'Guides',
  'footer.privacy': 'Privacy',
  'footer.about': 'About',
} as const;

export type TranslationKey = keyof typeof en;
