export const SITE_URL = 'https://privatepdfs.ai.studio';

export interface StaticPageSeoMeta {
  path: '/' | '/pdf' | '/convert' | '/image' | '/qr' | '/utilities' | '/private' | '/guides' | '/privacy' | '/about';
  heading: string;
  seoTitle: string;
  seoDescription: string;
  staticDescription: string;
}

export type ToolGroup =
  | 'Organize'
  | 'Edit'
  | 'Secure'
  | 'Optimize'
  | 'To PDF'
  | 'From PDF'
  | 'Compress & Resize'
  | 'Convert'
  | 'Privacy'
  | 'QR Tools'
  | 'Utilities'
  | 'Privacy Tools';

export const PDF_GROUPS: readonly ToolGroup[] = ['Organize', 'Edit', 'Secure', 'Optimize'];
export const CONVERT_GROUPS: readonly ToolGroup[] = ['To PDF', 'From PDF'];
export const IMAGE_GROUPS: readonly ToolGroup[] = ['Compress & Resize', 'Convert', 'Edit', 'Privacy'];
export const QR_GROUPS: readonly ToolGroup[] = ['QR Tools'];
export const UTILITY_GROUPS: readonly ToolGroup[] = ['Utilities'];
export const PRIVACY_TOOL_GROUPS: readonly ToolGroup[] = ['Privacy Tools'];

export interface ToolRouteMeta {
  path: string;
  category: 'pdf' | 'image' | 'qr' | 'utilities' | 'private';
  group: ToolGroup;
  title: string;
  description: string;
  keywords: string[];
  seoTitle: string;
  seoDescription: string;
  staticDescription: string;
}

export const STATIC_PAGE_SEO: StaticPageSeoMeta[] = [
  {
    path: '/',
    heading: 'Private Toolkit',
    seoTitle: 'Private Toolkit – Free, No-Upload PDF & Image Tools',
    seoDescription:
      'Merge, split, rotate, shrink, and edit PDFs and photos directly in your browser. Free, simple, no uploads, and no accounts.',
    staticDescription:
      'Simple PDF and image tools that work right in your browser. Combine, split, rotate, delete pages, shrink file size, and convert files on your device with no uploads or accounts.',
  },
  {
    path: '/pdf',
    heading: 'PDF Tools',
    seoTitle: 'PDF Tools Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Merge, split, rotate, delete pages, reorder, shrink, run English, Hindi, or Marathi OCR, and convert PDFs directly in your browser with zero uploads.',
    staticDescription:
      'Work with PDF files directly on your device to combine files, remove or rotate pages, shrink large PDFs, convert to photos, and extract English, Hindi, or Marathi text without uploading anything.',
  },
  {
    path: '/convert',
    heading: 'Convert Files',
    seoTitle: 'Convert PDF, Image & Text Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Convert images to PDF, text to PDF, PDF to images, PDF to text, run English, Hindi, or Marathi OCR, and convert image formats locally with no uploads.',
    staticDescription:
      'Convert JPG, PNG, WebP, or plain text into PDFs, turn PDF pages into images or selectable text, run local English, Hindi, and Marathi OCR, and switch between image formats right in your browser without uploading files.',
  },
  {
    path: '/image',
    heading: 'Image Tools',
    seoTitle: 'Image Tools Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Shrink, resize, convert, crop, remove GPS location, and extract English, Hindi, or Marathi text from images locally in your browser with no uploads.',
    staticDescription:
      'Make photos smaller, resize dimensions, convert between JPG/PNG/WebP/BMP, crop, remove hidden GPS location info, and extract English, Hindi, or Marathi text from screenshots right in your browser.',
  },
  {
    path: '/qr',
    heading: 'QR Tools',
    seoTitle: 'QR Tools – Free Generator, UPI, Wi-Fi, vCard & Scanner | Private Toolkit',
    seoDescription:
      'Create downloadable PNG QR codes for links, UPI payments, Wi-Fi, and vCard contacts, or scan QR codes locally in your browser. No uploads or accounts.',
    staticDescription:
      'Create PNG QR codes for links, UPI payments, Wi-Fi networks, and vCard contacts, or scan QR codes from images or your camera right in your browser with zero uploads or accounts.',
  },
  {
    path: '/utilities',
    heading: 'More Tools',
    seoTitle: 'More Tools – ZIP, Word Counter & Local Utilities | Private Toolkit',
    seoDescription:
      'Create and extract ZIP archives, count words and characters, convert text case, and clean up extra spaces directly in your browser with no uploads.',
    staticDescription:
      'Everyday local utilities that run directly in browser memory—including ZIP creation/extraction and Word & Character Counter—with zero uploads or accounts.',
  },
  {
    path: '/private',
    heading: 'Privacy Tools',
    seoTitle: 'Privacy Tools – Password Generator, No Upload | Private Toolkit',
    seoDescription:
      'Local privacy utilities that run strictly in browser memory, including a crypto.getRandomValues Password & Passphrase Generator. Nothing is saved or sent.',
    staticDescription:
      'Privacy-focused browser utilities such as a secure Password & Passphrase Generator powered by crypto.getRandomValues. Passwords are created in memory and never saved or sent.',
  },
  {
    path: '/guides',
    heading: 'Guides',
    seoTitle: 'Privacy Guides for PDF & Image Tasks | Private Toolkit',
    seoDescription:
      'Short, honest guides on merging and compressing PDFs privately, removing photo GPS data, converting Word to PDF, and checking tool safety.',
    staticDescription:
      'Plain, honest walkthroughs for handling everyday PDF and image tasks locally inside your browser—with step-by-step instructions, privacy checks, and real limits.',
  },
  {
    path: '/privacy',
    heading: 'Privacy & Limits',
    seoTitle: 'Privacy & Limits | Private Toolkit',
    seoDescription:
      'Learn how Private Toolkit processes PDFs and images locally in browser memory with no uploads, no accounts, and known limits.',
    staticDescription:
      'Private Toolkit processes your PDFs and images inside browser memory using client-side libraries with no uploads, accounts, or analytics. Review what happens to your files and known limits.',
  },
  {
    path: '/about',
    heading: 'About Private Toolkit',
    seoTitle: 'About | Private Toolkit',
    seoDescription:
      'What Private Toolkit is, how local in-browser processing works in 3 steps, what is not supported, and how to get in touch.',
    staticDescription:
      'Private Toolkit is a free set of PDF and image tools that run locally inside your browser with no file uploads, accounts, or tracking. Learn how local processing works and what is not supported.',
  },
];

export const TOOL_ROUTE_META: ToolRouteMeta[] = [
  {
    path: '/pdf/merge',
    category: 'pdf',
    group: 'Organize',
    title: 'Merge PDF',
    description: 'Combine two or more PDF files into one document.',
    keywords: ['combine', 'join', 'put together', 'bind', 'append', 'multiple pdfs', 'merge'],
    seoTitle: 'Merge PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Combine multiple PDF files into one document and arrange their order directly in your browser. Free, fast, and 100% private.',
    staticDescription:
      'Combine multiple PDF documents into a single file and drag or move them into order before saving. Everything runs locally in your browser with no file uploads.',
  },
  {
    path: '/pdf/split',
    category: 'pdf',
    group: 'Organize',
    title: 'Split PDF',
    description: 'Break one PDF into smaller files or save every page separately.',
    keywords: ['separate', 'divide', 'break apart', 'cut pdf', 'split pages', 'zip'],
    seoTitle: 'Split PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Split a PDF by custom page ranges or save every page as its own file locally in your browser with no uploads.',
    staticDescription:
      'Split a PDF by page ranges or save every page as its own PDF file or ZIP archive. Processing happens locally in your browser memory without uploading your document.',
  },
  {
    path: '/pdf/extract',
    category: 'pdf',
    group: 'Organize',
    title: 'Extract PDF Pages',
    description: 'Pick only the pages you want and save them as a new PDF.',
    keywords: ['pull out pages', 'keep pages', 'select pages', 'save specific pages', 'copy pages out'],
    seoTitle: 'Extract PDF Pages Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Select specific PDF pages by preview thumbnail and save them as a new PDF or ZIP file directly in your browser.',
    staticDescription:
      'Browse page previews and pick the exact pages you want to keep as one combined PDF or separate files in a ZIP. All rendering and saving runs locally on your device.',
  },
  {
    path: '/pdf/rotate',
    category: 'pdf',
    group: 'Edit',
    title: 'Rotate PDF',
    description: 'Turn sideways or upside-down PDF pages upright.',
    keywords: ['turn', 'rotate pages', 'sideways', 'upside down', '90 degrees', '180', 'portrait', 'landscape', 'orientation'],
    seoTitle: 'Rotate PDF Pages Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Turn sideways or upside-down PDF pages upright in seconds. Rotate one page or the whole PDF in your browser with no uploads.',
    staticDescription:
      'Rotate individual PDF pages or every page at once by 90° left, 90° right, or 180° using visual previews. Saved right inside your browser without uploading your file.',
  },
  {
    path: '/pdf/delete-pages',
    category: 'pdf',
    group: 'Organize',
    title: 'Delete PDF Pages',
    description: 'Remove unwanted pages from any PDF file.',
    keywords: ['remove pages', 'erase pages', 'cut out pages', 'drop pages', 'delete page', 'take out'],
    seoTitle: 'Delete PDF Pages Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Remove unwanted pages from any PDF file right in your browser. Preview thumbnails, pick pages to delete, and save privately.',
    staticDescription:
      'Click pages you do not need or type page numbers to remove them from your PDF. Only the pages you keep are saved locally on your device.',
  },
  {
    path: '/pdf/reorder',
    category: 'pdf',
    group: 'Organize',
    title: 'Reorder PDF Pages',
    description: 'Move pages into the exact order you want.',
    keywords: ['rearrange', 'sort pages', 'swap pages', 'move pages', 'change page order', 'organize'],
    seoTitle: 'Reorder PDF Pages Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Drag and move PDF pages into the exact order you want directly in your browser. Free, fast, and 100% private with no uploads.',
    staticDescription:
      'Drag page previews or use arrow buttons to move PDF pages into the exact sequence you want. Changes stay on your device from start to finish.',
  },
  {
    path: '/pdf/duplicate-pages',
    category: 'pdf',
    group: 'Organize',
    title: 'Duplicate PDF Pages',
    description: 'Make extra copies of any page inside your PDF.',
    keywords: ['copy page', 'repeat page', 'clone page', 'add copy', 'duplicate'],
    seoTitle: 'Duplicate PDF Pages Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Make extra copies of any page inside your PDF directly in your browser. Click to repeat pages and save with zero uploads.',
    staticDescription:
      'Repeat or insert extra copies of any page inside your PDF document with a click. Everything runs locally in your browser memory.',
  },
  {
    path: '/pdf/reverse',
    category: 'pdf',
    group: 'Organize',
    title: 'Reverse PDF Pages',
    description: 'Flip a PDF so the last page comes first.',
    keywords: ['backwards', 'invert order', 'flip page order', 'last to first', 'reverse order'],
    seoTitle: 'Reverse PDF Pages Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Flip a PDF so the last page comes first in one click. Reverse PDF page order locally in your browser without uploading files.',
    staticDescription:
      'Flip the entire page order of your PDF backwards so the last page becomes page 1. Runs locally in browser memory with no file uploads.',
  },
  {
    path: '/pdf/editor',
    category: 'pdf',
    group: 'Edit',
    title: 'Edit PDF Pages (All-in-One)',
    description: 'Delete, rotate, reorder, copy, or flip pages in one place.',
    keywords: ['page editor', 'organize pdf', 'manage pages', 'fix pages', 'all in one'],
    seoTitle: 'PDF Page Editor Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Delete, copy, rotate, reverse, and reorder PDF pages together in one place locally in your browser with no file uploads.',
    staticDescription:
      'Combine multiple page edits in a single view: reorder, rotate, copy, delete, or reverse PDF pages visually. Changes are applied locally and never leave your device.',
  },
  {
    path: '/pdf/page-tools',
    category: 'pdf',
    group: 'Edit',
    title: 'Add Blank Pages & Resize',
    description: 'Add empty pages anywhere or resize pages to A4 or Letter.',
    keywords: ['blank page', 'empty page', 'insert page', 'resize pdf', 'a4', 'letter', 'paper size', 'page size'],
    seoTitle: 'Add Blank Pages & Resize PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Insert blank pages at any spot and resize existing PDF pages to standard A4 or Letter paper size locally in your browser.',
    staticDescription:
      'Insert blank pages at the start, end, or around a specific page, and resize existing PDF pages to A4 or Letter dimensions. Runs locally in your browser with no uploads.',
  },
  {
    path: '/pdf/crop',
    category: 'pdf',
    group: 'Edit',
    title: 'Crop PDF',
    description: 'Trim page margins visually by dragging a crop box on all pages or a chosen range.',
    keywords: ['crop pdf', 'trim margins', 'cut borders', 'remove white space', 'crop pages', 'setCropBox'],
    seoTitle: 'Crop PDF Pages Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Crop PDF margins visually by dragging a touch-friendly box over a page thumbnail. Apply to all pages or a chosen range locally with pdf-lib setCropBox.',
    staticDescription:
      'Trim white borders and page margins by dragging a touch-friendly crop box over a page thumbnail with live before-and-after previews. Applied to all pages or a chosen range locally using pdf-lib setCropBox.',
  },
  {
    path: '/pdf/images-to-pdf',
    category: 'pdf',
    group: 'To PDF',
    title: 'Photos & Images to PDF',
    description: 'Turn JPG, PNG, or WebP pictures into one PDF file.',
    keywords: ['jpg to pdf', 'jpeg to pdf', 'png to pdf', 'photo to pdf', 'picture to pdf', 'screenshots to pdf'],
    seoTitle: 'Images to PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Convert and combine JPG, PNG, and WebP pictures into a single A4, Letter, or auto-sized PDF locally in your browser.',
    staticDescription:
      'Combine JPG, PNG, and WebP photos into a single PDF with selectable page size, orientation, and margins. Conversion happens locally in your browser without uploading photos.',
  },
  {
    path: '/pdf/to-images',
    category: 'pdf',
    group: 'From PDF',
    title: 'PDF to Images',
    description: 'Save PDF pages as JPG, PNG, or WebP pictures.',
    keywords: ['pdf to jpg', 'pdf to png', 'pdf to photo', 'pdf to picture', 'export image', 'dpi'],
    seoTitle: 'PDF to Images Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Save PDF pages as JPG, PNG, or WebP pictures at 72 to 300 DPI and download as images or a ZIP archive in your browser.',
    staticDescription:
      'Save PDF pages as JPG, PNG, or WebP pictures at 72, 150, 200, or 300 DPI and download them individually or in a ZIP archive. All rendering runs locally in your browser.',
  },
  {
    path: '/pdf/compress',
    category: 'pdf',
    group: 'Optimize',
    title: 'Compress PDF',
    description: 'Make a PDF smaller so it is easier to email or upload.',
    keywords: ['shrink pdf', 'reduce pdf size', 'smaller pdf', 'file too big', 'mb', 'kb', 'email', 'optimize'],
    seoTitle: 'Compress PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Make a PDF smaller right in your browser so it fits email or upload limits, with before-and-after file size comparison.',
    staticDescription:
      'Make large PDF files smaller by adjusting page quality and resolution directly in browser memory. Compare before and after sizes with no file uploads.',
  },
  {
    path: '/pdf/watermark',
    category: 'pdf',
    group: 'Secure',
    title: 'Watermark & Page Numbers',
    description: 'Stamp text like "Draft" or add page numbers to a PDF.',
    keywords: ['stamp', 'confidential', 'draft', 'number pages', 'add page numbers', 'header', 'footer', 'watermark'],
    seoTitle: 'Watermark & Number PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Add custom text stamps, watermarks, and page numbers with flexible placement to PDFs directly in your browser.',
    staticDescription:
      'Stamp custom text watermarks and page numbers onto all or selected pages of a PDF document. Everything is processed locally in your browser with no file uploads.',
  },
  {
    path: '/pdf/sign',
    category: 'pdf',
    group: 'Secure',
    title: 'Sign PDF',
    description: 'Draw a signature, add text or today’s date, place it on any page, and save.',
    keywords: ['sign pdf', 'signature', 'draw signature', 'e-sign', 'fill and sign', 'add date', 'initials'],
    seoTitle: 'Sign PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Draw a signature with mouse or touch, place and resize it on any PDF page, add typed text or date, and save locally with pdf-lib. No uploads.',
    staticDescription:
      'Draw your signature on a touch-friendly pad, place and resize it on any PDF page, add typed text or today’s date, and save a new PDF directly in your browser with zero uploads.',
  },
  {
    path: '/pdf/redact',
    category: 'pdf',
    group: 'Secure',
    title: 'Redact PDF',
    description: 'Black out sensitive details permanently. Redacted pages become images; untouched pages stay as they are.',
    keywords: ['redact pdf', 'black out', 'hide text', 'remove sensitive info', 'censor pdf', 'permanent redaction', 'mask'],
    seoTitle: 'Redact PDF Permanently Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Draw black redaction boxes on PDF pages locally. Redacted pages are flattened to images with boxes burned in so hidden text is permanently removed. No uploads.',
    staticDescription:
      'Draw solid black boxes on PDF pages directly in your browser. On export, redacted pages are re-rendered one at a time as images with boxes burned in so hidden text is gone, while untouched pages stay unchanged.',
  },
  {
    path: '/pdf/unlock',
    category: 'pdf',
    group: 'Secure',
    title: 'Unlock PDF',
    description: 'Remove password protection from a PDF you know the password for—text stays selectable.',
    keywords: ['unlock pdf', 'remove password', 'decrypt pdf', 'password protected pdf', 'unprotect pdf'],
    seoTitle: 'Unlock PDF Online - Remove Password, No Upload | Private Toolkit',
    seoDescription:
      'Remove password protection from PDFs you own locally using qpdf-wasm. Lossless decryption keeps text selectable with zero uploads and no password logging.',
    staticDescription:
      'Remove password protection from a PDF you own and know the password for right in your browser using qpdf-wasm. Decryption is lossless so text remains selectable, and passwords are never uploaded, stored, or logged.',
  },
  {
    path: '/pdf/to-text',
    category: 'pdf',
    group: 'From PDF',
    title: 'PDF to Text',
    description: 'Copy text out of a PDF or save it as a .txt file.',
    keywords: ['extract text', 'copy text', 'pdf to txt', 'get text', 'selectable text'],
    seoTitle: 'PDF to Text Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Copy selectable text out of PDF documents locally in your browser or download it as a plain .txt file with no uploads.',
    staticDescription:
      'Pull embedded selectable text from a PDF page by page to copy to your clipboard or save as a .txt file. Runs completely in your browser with no server processing.',
  },
  {
    path: '/convert/pdf-to-word',
    category: 'pdf',
    group: 'From PDF',
    title: 'PDF to Word',
    description: 'Save text from a PDF as a .docx file. Text only; layout and images are not preserved.',
    keywords: ['pdf to docx', 'pdf to word', 'export word', 'convert pdf to doc', 'editable text'],
    seoTitle: 'PDF to Word (.docx) Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Extract selectable text from a PDF and save it as a .docx Word document locally in your browser using pdf.js and docx. Text only; no uploads.',
    staticDescription:
      'Extract selectable text from a PDF directly in your browser and download it as a .docx Word file. Text only; layout and images are not preserved. Scanned PDFs have no text layer.',
  },
  {
    path: '/pdf/ocr',
    category: 'pdf',
    group: 'From PDF',
    title: 'Scanned PDF to Text (OCR)',
    description: 'Read and copy English text from scanned or photo-based PDFs.',
    keywords: ['ocr', 'scanned pdf', 'read scan', 'photo pdf to text', 'recognize text', 'english ocr'],
    seoTitle: 'Scanned PDF to Text (English OCR) Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Read and copy English text from scanned PDFs page by page locally using bundled Tesseract.js OCR with zero uploads.',
    staticDescription:
      'Read scanned PDF pages one at a time and recognize English text locally in your browser. Copy the combined text or download it as a .txt file with zero uploads.',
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
    seoTitle: 'Hindi PDF OCR Online (हिन्दी PDF to Text) - Free, No Upload | Private Toolkit',
    seoDescription:
      'Extract Hindi (हिन्दी / Devanagari) text from scanned PDFs page by page locally in your browser with bundled Tesseract.js OCR and zero uploads.',
    staticDescription:
      'Render scanned Hindi PDF pages one at a time and recognize Devanagari (हिन्दी) text locally inside your browser. Copy the extracted Hindi text or download it as a .txt file without uploading your document.',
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
    seoTitle: 'Marathi PDF OCR Online (मराठी PDF to Text) - Free, No Upload | Private Toolkit',
    seoDescription:
      'Extract Marathi (मराठी / Devanagari) text from scanned PDFs page by page locally in your browser with bundled Tesseract.js OCR and zero uploads.',
    staticDescription:
      'Render scanned Marathi PDF pages one at a time and recognize Devanagari (मराठी) text locally inside your browser. Copy the extracted Marathi text or download it as a .txt file without uploading your document.',
  },
  {
    path: '/pdf/text-to-pdf',
    category: 'pdf',
    group: 'To PDF',
    title: 'Text to PDF',
    description: 'Turn typed text or a .txt note into a clean PDF document.',
    keywords: ['txt to pdf', 'notes to pdf', 'paste text', 'write pdf', 'plain text'],
    seoTitle: 'Text to PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Convert typed text or uploaded .txt files into a clean paginated A4 or Letter PDF locally in your browser with no uploads.',
    staticDescription:
      'Turn pasted plain text or a .txt file into a cleanly formatted A4 or Letter PDF with customizable font size and margins. Generated directly inside your browser.',
  },
  {
    path: '/convert/word-to-pdf',
    category: 'pdf',
    group: 'To PDF',
    title: 'Word to PDF',
    description: 'Turn a .docx Word document into a PDF. Basic conversion; complex layouts may differ.',
    keywords: ['docx to pdf', 'word to pdf', 'doc to pdf', 'microsoft word', 'convert docx', 'document to pdf'],
    seoTitle: 'Word to PDF (.docx) Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Convert .docx Word files to PDF locally in your browser using mammoth.js and pdf-lib. Supports headings, paragraphs, lists, tables, and images with no uploads.',
    staticDescription:
      'Convert .docx Word documents into PDF files directly in your browser with support for headings, paragraphs, lists, tables, and embedded images. Basic conversion; complex layouts may differ.',
  },
  {
    path: '/convert/markdown-to-pdf',
    category: 'pdf',
    group: 'To PDF',
    title: 'Markdown to PDF',
    description: 'Paste Markdown or upload a .md file, preview it live, and export a PDF. Basic layout.',
    keywords: ['markdown to pdf', 'md to pdf', 'convert markdown', 'readme to pdf', 'notes to pdf', 'pdf-lib'],
    seoTitle: 'Markdown (.md) to PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Paste Markdown or upload a .md file with live preview and export a clean PDF locally using pdf-lib. Basic layout supporting headings, bold/italic, lists, code blocks, and links.',
    staticDescription:
      'Paste Markdown or upload a .md file, check the live preview, and export a clean A4 or Letter PDF right in your browser with pdf-lib. Basic layout supporting headings, bold/italic, lists, code blocks, and clickable links.',
  },
  {
    path: '/pdf/metadata',
    category: 'pdf',
    group: 'Secure',
    title: 'View or Remove PDF Info',
    description: 'See or clear hidden details like author, title, and date.',
    keywords: ['metadata', 'author', 'title', 'creator', 'properties', 'hidden info', 'remove author', 'clean pdf'],
    seoTitle: 'PDF Metadata Viewer & Remover - Free, No Upload | Private Toolkit',
    seoDescription:
      'Inspect and clear hidden PDF author, title, subject, creator, and date details locally in your browser with no uploads.',
    staticDescription:
      'Check or clear hidden document details stored inside a PDF such as author, title, subject, creator, and creation date. Processing stays completely on your device.',
  },
  {
    path: '/image/compress',
    category: 'image',
    group: 'Compress & Resize',
    title: 'Compress Image',
    description: 'Make photos smaller to fit email, forms, or a file size limit.',
    keywords: ['shrink photo', 'reduce image size', 'smaller kb', 'mb', 'target size', 'compress jpg', 'webp'],
    seoTitle: 'Compress Image Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Make JPG and WebP photos smaller locally using quality controls or a target file size limit directly in your browser.',
    staticDescription:
      'Shrink JPG and WebP images using a quality slider or an automatic target file size limit. Runs locally in your browser without uploading photos.',
  },
  {
    path: '/image/resize',
    category: 'image',
    group: 'Compress & Resize',
    title: 'Resize Image',
    description: 'Change a picture’s width, height, or size for forms or social.',
    keywords: ['dimensions', 'pixels', 'scale', 'passport size', 'profile picture', 'make photo smaller', 'width height'],
    seoTitle: 'Resize Image Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Resize images by exact pixels, percentage scale, or common presets with aspect ratio lock locally in your browser.',
    staticDescription:
      'Resize pictures by exact pixel width and height, percentage scale, or common presets while keeping proportions locked. Processed locally in your browser with no uploads.',
  },
  {
    path: '/image/convert',
    category: 'image',
    group: 'Convert',
    title: 'Convert Image Format',
    description: 'Change pictures between JPG, PNG, WebP, and BMP.',
    keywords: ['png to jpg', 'jpg to png', 'webp to jpg', 'webp to png', 'bmp', 'change image format'],
    seoTitle: 'Convert Image Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Convert pictures between JPG, PNG, WebP, and BMP formats locally in your browser without uploading files.',
    staticDescription:
      'Convert pictures between JPG, PNG, WebP, and 24-bit BMP formats right inside your browser. No files are uploaded to any server.',
  },
  {
    path: '/image/editor',
    category: 'image',
    group: 'Edit',
    title: 'Crop & Edit Image',
    description: 'Crop, rotate, flip, black & white, or brighten a picture.',
    keywords: ['crop photo', 'cut image', 'rotate image', 'flip photo', 'black and white', 'grayscale', 'brightness', 'contrast'],
    seoTitle: 'Crop & Edit Image Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Crop, rotate, flip, and adjust brightness, contrast, and black-and-white on images with live preview in your browser.',
    staticDescription:
      'Crop, rotate, flip, and adjust brightness, contrast, or black-and-white on pictures with a live preview. All edits stay local on your device.',
  },
  {
    path: '/image/watermark',
    category: 'image',
    group: 'Edit',
    title: 'Watermark Image',
    description: 'Add a text or logo watermark with position, size, opacity, and batch ZIP export.',
    keywords: ['watermark image', 'add logo', 'stamp photo', 'copyright', 'batch watermark', 'tiled watermark', 'zip'],
    seoTitle: 'Watermark Image Online (Text or Logo) - Free, No Upload | Private Toolkit',
    seoDescription:
      'Add text or logo watermarks to single or batch images with custom position, size, opacity, and rotation. Download individually or as a ZIP locally with no uploads.',
    staticDescription:
      'Stamp a text or logo watermark across one or multiple photos with 9-point placement, tiling, size, opacity, and rotation controls. Batch exports bundle into a ZIP right inside your browser.',
  },
  {
    path: '/image/favicon',
    category: 'image',
    group: 'Edit',
    title: 'Favicon Generator',
    description: 'Create 16, 32, 180, 192, and 512 px PNG favicons in a ZIP with HTML snippet.',
    keywords: ['favicon', 'favicon generator', 'app icon', 'apple touch icon', 'pwa icon', 'png icons', 'site icon', 'zip'],
    seoTitle: 'Favicon Generator Online (PNG ZIP + HTML) - Free, No Upload | Private Toolkit',
    seoDescription:
      'Generate crisp 16, 32, 180, 192, and 512 px PNG favicons from a single image packaged in a ZIP archive with a copyable HTML link snippet. Zero uploads.',
    staticDescription:
      'Turn one logo or image into standard 16×16, 32×32, 180×180, 192×192, and 512×512 PNG icons bundled in a ZIP alongside a short HTML snippet to paste into your site head.',
  },
  {
    path: '/image/remove-background',
    category: 'image',
    group: 'Edit',
    title: 'Remove Background',
    description: 'Cut out backgrounds from portraits locally with AI (transparent PNG). Best for people and portraits.',
    keywords: ['remove background', 'cutout', 'transparent background', 'portrait cutout', 'bg remover', 'modnet', 'png'],
    seoTitle: 'Remove Background from Portraits Online - Local AI, No Upload | Private Toolkit',
    seoDescription:
      'Remove backgrounds from portrait photos locally in your browser using MODNet (WebGPU/WASM) with zero uploads or CDNs. Preview on checkerboard and download as transparent PNG.',
    staticDescription:
      'Remove backgrounds from people and portrait photos directly in your browser using a locally cached MODNet model in a Web Worker. Download a transparent PNG with zero uploads or external CDNs.',
  },
  {
    path: '/image/metadata',
    category: 'image',
    group: 'Privacy',
    title: 'Remove Photo Location & Info',
    description: 'Check or remove hidden GPS location and camera details.',
    keywords: ['exif', 'gps', 'location', 'remove location from photo', 'strip exif', 'camera info', 'privacy'],
    seoTitle: 'Remove Photo GPS & EXIF Metadata - Free, No Upload | Private Toolkit',
    seoDescription:
      'Inspect hidden camera EXIF and GPS location tags in photos and strip them locally in your browser before sharing.',
    staticDescription:
      'Inspect hidden camera EXIF and GPS location details stored inside photos and remove them locally before sharing. Runs completely inside your browser.',
  },
  {
    path: '/image/blur',
    category: 'image',
    group: 'Privacy',
    title: 'Blur & Redact Image',
    description: 'Draw rectangles to blur, pixelate, or black out faces, text, or private info.',
    keywords: ['blur image', 'pixelate', 'mosaic', 'redact image', 'censor photo', 'black out', 'hide face', 'hide text', 'privacy', 'sensitive info'],
    seoTitle: 'Blur, Pixelate & Black Out Image Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Draw rectangles on photos or screenshots to apply blur, pixelation, or solid black blocks locally in your browser with undo and full-resolution download. No uploads.',
    staticDescription:
      'Draw rectangles on any image using mouse or touch to blur, pixelate, or cover areas with a solid black block directly in your browser. Includes undo, full-resolution export, and zero uploads.',
  },
  {
    path: '/image/ocr',
    category: 'image',
    group: 'Convert',
    title: 'Image to Text (OCR)',
    description: 'Copy English text out of a screenshot, photo, or document picture.',
    keywords: ['picture to text', 'screenshot to text', 'photo to text', 'read text in image', 'ocr', 'grab text', 'english ocr'],
    seoTitle: 'Image to Text (English OCR) Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Copy English text out of screenshots and photos locally in your browser using bundled Tesseract.js with no uploads.',
    staticDescription:
      'Copy English text out of images, photos, and screenshots locally in your browser. Copy the text or save a .txt file with zero server or CDN calls.',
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
    seoTitle: 'Hindi Image to Text (हिन्दी OCR) Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Extract Hindi (हिन्दी / Devanagari) text from photos, scans, and screenshots locally in your browser using bundled Tesseract.js with no uploads.',
    staticDescription:
      'Extract Hindi (हिन्दी / Devanagari) text from photos, scanned pages, and screenshots right inside your browser. Copy the text or save a .txt file with zero server or CDN calls.',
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
    seoTitle: 'Marathi Image to Text (मराठी OCR) Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Extract Marathi (मराठी / Devanagari) text from photos, scans, and screenshots locally in your browser using bundled Tesseract.js with no uploads.',
    staticDescription:
      'Extract Marathi (मराठी / Devanagari) text from photos, scanned pages, and screenshots right inside your browser. Copy the text or save a .txt file with zero server or CDN calls.',
  },
  {
    path: '/qr/qr-generator',
    category: 'qr',
    group: 'QR Tools',
    title: 'QR Code Generator',
    description: 'Create downloadable PNG QR codes from any text or URL right in your browser.',
    keywords: ['qr code', 'qr generator', 'make qr code', 'create qr', 'url to qr', 'text to qr', 'barcode'],
    seoTitle: 'QR Code Generator Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Generate downloadable PNG QR codes from text or URLs locally in your browser using the qrcode library. Customize size, colors, margin, and error correction.',
    staticDescription:
      'Create PNG QR codes from any URL or text locally in your browser with customizable size, colors, quiet margin, and error correction. No uploads or tracking redirects.',
  },
  {
    path: '/qr/qr-reader',
    category: 'qr',
    group: 'QR Tools',
    title: 'QR Code Reader',
    description: 'Scan and decode QR codes from an uploaded image or your camera.',
    keywords: ['qr reader', 'qr scanner', 'scan qr code', 'decode qr', 'read qr', 'barcode scanner'],
    seoTitle: 'QR Code Reader & Scanner Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Read and decode QR codes locally from an image upload or your camera using the built-in browser BarcodeDetector API. Zero uploads.',
    staticDescription:
      'Scan QR codes from uploaded images or your camera right inside your browser using BarcodeDetector where supported. Images and camera frames never leave your device.',
  },
  {
    path: '/qr/upi-qr',
    category: 'qr',
    group: 'QR Tools',
    title: 'UPI QR Code Generator',
    description: 'Create a static UPI payment QR code from a UPI ID, name, and optional amount.',
    keywords: ['upi qr', 'upi qr code generator', 'gpay qr', 'phonepe qr', 'paytm qr', 'bhim qr', 'payment qr', 'india upi'],
    seoTitle: 'UPI QR Code Generator Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Generate a static UPI payment QR code (PNG) locally in your browser from your UPI ID, payee name, and optional amount. No uploads, no redirects, no payment processing.',
    staticDescription:
      'Build a scannable UPI QR code from your UPI ID, payee name, and optional INR amount directly in your browser. Check the UPI ID carefully before printing or sharing—we do not process payments.',
  },
  {
    path: '/qr/wifi-qr',
    category: 'qr',
    group: 'QR Tools',
    title: 'Wi-Fi QR Code Generator',
    description: 'Create a QR code so guests can join your Wi-Fi without typing the password.',
    keywords: ['wifi qr', 'wifi qr code generator', 'share wifi qr', 'ssid qr', 'wpa2 qr', 'guest wifi'],
    seoTitle: 'Wi-Fi QR Code Generator Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Generate a downloadable PNG Wi-Fi QR code (WPA/WPA2/WPA3, WEP, or open network) locally in your browser. Your Wi-Fi password never leaves your device.',
    staticDescription:
      'Create a scannable Wi-Fi QR code from your network name (SSID), security type, and password locally inside your browser so guests can connect quickly without uploading your password.',
  },
  {
    path: '/qr/contact-qr',
    category: 'qr',
    group: 'QR Tools',
    title: 'Contact QR Code Generator (vCard)',
    description: 'Create a vCard QR code with name, phone, email, and address.',
    keywords: ['contact qr', 'vcard qr', 'vcard qr code generator', 'business card qr', 'digital contact qr', 'save contact qr'],
    seoTitle: 'Contact (vCard) QR Code Generator - Free, No Upload | Private Toolkit',
    seoDescription:
      'Create a standard vCard 3.0 contact QR code (PNG) with name, phone, email, and address directly in your browser. No uploads or tracking redirects.',
    staticDescription:
      'Generate a scannable vCard 3.0 contact QR code containing name, phone number, email address, and postal address entirely in your browser with zero uploads.',
  },
  {
    path: '/qr/barcode-generator',
    category: 'qr',
    group: 'QR Tools',
    title: 'Barcode Generator (Code 128 & EAN-13)',
    description: 'Create Code 128 and EAN-13 barcodes with check-digit validation and download as PNG or SVG.',
    keywords: ['barcode generator', 'code 128', 'code128', 'ean 13', 'ean-13', 'ean13', 'barcode svg', 'barcode png', 'check digit'],
    seoTitle: 'Barcode Generator (Code 128 & EAN-13, PNG & SVG) - No Upload | Private Toolkit',
    seoDescription:
      'Generate Code 128 and EAN-13 barcodes locally in your browser with EAN-13 check-digit validation and PNG/SVG download. Does not provide a registered GS1 product number.',
    staticDescription:
      'Create Code 128 and EAN-13 barcodes directly in browser memory using JsBarcode and download as crisp PNG or SVG. Note: a printed barcode does not grant a registered retail GS1 product number, and scanning depends on print quality.',
  },
  {
    path: '/utilities/zip',
    category: 'utilities',
    group: 'Utilities',
    title: 'ZIP Create & Extract',
    description: 'Create a ZIP from multiple files, or open a ZIP to list and download its files.',
    keywords: ['zip', 'unzip', 'create zip', 'extract zip', 'open zip', 'archive', 'compress files', 'zip tool'],
    seoTitle: 'ZIP Creator & Extractor Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Create a ZIP archive from multiple files or open a ZIP to list and download individual files locally in your browser memory using JSZip. Password-protected ZIPs are not supported.',
    staticDescription:
      'Pack multiple files into a downloadable ZIP archive or open an existing ZIP to browse and save individual files directly in browser memory. Password-protected ZIPs are not supported.',
  },
  {
    path: '/utilities/word-counter',
    category: 'utilities',
    group: 'Utilities',
    title: 'Word & Character Counter',
    description: 'Count words and characters, convert case (UPPER, lower, Title), clean extra spaces, and check form limits.',
    keywords: ['word counter', 'character counter', 'case converter', 'uppercase', 'lowercase', 'title case', 'remove extra spaces', 'form limit'],
    seoTitle: 'Word & Character Counter + Case Converter - Free, No Upload | Private Toolkit',
    seoDescription:
      'Count words, characters, sentences, and paragraphs, convert text case (UPPER, lower, Title), clean extra spaces, and check common form limits locally in your browser.',
    staticDescription:
      'Count words, characters (with and without spaces), sentences, paragraphs, and reading time directly in your browser. Includes UPPER/lower/Title case conversion, extra-space cleanup, and common form-limit meters.',
  },
  {
    path: '/utilities/base64',
    category: 'utilities',
    group: 'Utilities',
    title: 'Base64 Encoder & Decoder',
    description: 'Encode or decode UTF-8 text (including Hindi & Marathi) and convert files or images to Base64 and back, with a URL-safe option.',
    keywords: ['base64', 'base64 encode', 'base64 decode', 'url safe base64', 'data uri', 'image to base64', 'file to base64', 'utf-8 base64'],
    seoTitle: 'Base64 Encoder & Decoder (Text, File, Image, URL-Safe) - No Upload | Private Toolkit',
    seoDescription:
      'Encode and decode UTF-8 text (including Hindi and Marathi) or convert files and images to Base64 and back locally in your browser with URL-safe support. Base64 is not encryption.',
    staticDescription:
      'Encode or decode UTF-8 text (English, Hindi, Marathi, emoji) and convert files or images to Base64 or data URIs and back directly in browser memory with URL-safe support. Note: Base64 is not encryption.',
  },
  {
    path: '/utilities/age-calculator',
    category: 'utilities',
    group: 'Utilities',
    title: 'Age Calculator',
    description: 'Calculate exact age in years, months, and days on any cutoff date, with an optional min/max age check for exam or job forms.',
    keywords: ['age calculator', 'age as on', 'exam age limit', 'job form age', 'dob calculator', 'leap year age', 'eligibility check'],
    seoTitle: 'Age Calculator (Exact Years, Months, Days & Exam Limit) - No Upload | Private Toolkit',
    seoDescription:
      'Calculate exact age in years, months, and days from date of birth to any cutoff date locally in your browser. Handles leap years with optional min/max age check. Always check the official notification.',
    staticDescription:
      'Compute exact age in years, months, and days between a date of birth and an “age as on” cutoff date, handling leap years accurately with optional minimum/maximum age eligibility checks. Always check the official notification.',
  },
  {
    path: '/utilities/json-formatter',
    category: 'utilities',
    group: 'Utilities',
    title: 'JSON Formatter & Validator',
    description: 'Format, minify, and validate JSON with exact error line and column, optional key sorting, and copy or download. Uses JSON.parse only.',
    keywords: ['json formatter', 'json validator', 'minify json', 'prettify json', 'sort json keys', 'json error line column', 'json lint'],
    seoTitle: 'JSON Formatter, Minifier & Validator - No Upload | Private Toolkit',
    seoDescription:
      'Format, minify, and validate JSON locally in your browser using JSON.parse only (no eval). Shows error line and column, optional A–Z key sorting, and copy/download.',
    staticDescription:
      'Format, minify, and validate JSON directly in browser memory using JSON.parse only with error line/column pointers, recursive key sorting, copy, and .json download.',
  },
  {
    path: '/utilities/diff-checker',
    category: 'utilities',
    group: 'Utilities',
    title: 'Text Diff Checker',
    description: 'Compare two texts to see added and removed lines with highlighted word changes, plus ignore-case and ignore-whitespace toggles.',
    keywords: ['diff checker', 'text compare', 'compare text', 'word diff', 'line diff', 'ignore whitespace', 'ignore case'],
    seoTitle: 'Text Diff Checker (Line & Word Highlights) - No Upload | Private Toolkit',
    seoDescription:
      'Compare two texts locally in your browser to highlight added and removed lines and changed words, with toggles to ignore case and whitespace. Zero uploads.',
    staticDescription:
      'Compare original and modified text directly in browser memory to inspect added/removed lines and word-level changes, with ignore-case and ignore-whitespace options.',
  },
  {
    path: '/private/password-generator',
    category: 'private',
    group: 'Privacy Tools',
    title: 'Password Generator',
    description: 'Generate strong random passwords or passphrases using crypto.getRandomValues in memory.',
    keywords: ['password generator', 'passphrase generator', 'strong password', 'random password', 'crypto getrandomvalues', 'secure password', 'private password'],
    seoTitle: 'Password & Passphrase Generator - Local & Private | Private Toolkit',
    seoDescription:
      'Generate strong random passwords or multi-word passphrases locally in browser memory using crypto.getRandomValues. Passwords are never saved, logged, or sent.',
    staticDescription:
      'Create unbiased random passwords (with custom length, symbols, and ambiguous-character filtering) or readable passphrases using crypto.getRandomValues. Generated in memory and never saved or sent.',
  },
  {
    path: '/private/sha256',
    category: 'private',
    group: 'Privacy Tools',
    title: 'SHA-256 Hash Generator & Verifier',
    description: 'Compute SHA-256 hashes for files or text using Web Crypto (crypto.subtle.digest) and verify against an expected hash.',
    keywords: ['sha256', 'sha-256', 'hash', 'checksum', 'verify hash', 'file hash', 'crypto subtle digest', 'integrity check'],
    seoTitle: 'SHA-256 Hash Generator & Verifier (File & Text) - No Upload | Private Toolkit',
    seoDescription:
      'Pick a file or paste text to calculate its SHA-256 hash locally using Web Crypto (crypto.subtle.digest) and check if it matches an expected checksum. Zero uploads.',
    staticDescription:
      'Compute SHA-256 checksums for files or UTF-8 text directly in browser memory using Web Crypto and compare against an expected hash. A match is meaningful only if the expected hash came from a trusted source.',
  },
  {
    path: '/private/clean-url',
    category: 'private',
    group: 'Privacy Tools',
    title: 'Clean URL (Remove Tracking)',
    description: 'Paste a link and strip tracking parameters (utm_*, fbclid, gclid, msclkid, igshid, mc_cid, mc_eid) as plain text—never opens or fetches the link.',
    keywords: ['clean url', 'remove tracking', 'utm remover', 'fbclid', 'gclid', 'msclkid', 'igshid', 'mc_cid', 'mc_eid', 'strip tracking params', 'link cleaner'],
    seoTitle: 'Clean URL – Remove Tracking Parameters (utm, fbclid, gclid) | Private Toolkit',
    seoDescription:
      'Remove utm_*, fbclid, gclid, msclkid, igshid, mc_cid, mc_eid, and other tracking parameters from links purely as text in your browser. Shortened links are not supported.',
    staticDescription:
      'Strip common tracking parameters from URLs locally as plain text with a toggle to keep chosen parameters. Never opens or fetches the link; shortened links (like bit.ly) cannot be unwrapped without a network request.',
  },
];

export interface ToolSectionInfo {
  label: string;
  path: '/pdf' | '/convert' | '/image' | '/qr' | '/utilities' | '/private';
}

export function getToolSection(tool: ToolRouteMeta): ToolSectionInfo {
  if (tool.path.startsWith('/convert/')) {
    return { label: 'Convert', path: '/convert' };
  }
  switch (tool.category) {
    case 'pdf':
      return { label: 'PDF Tools', path: '/pdf' };
    case 'image':
      return { label: 'Image Tools', path: '/image' };
    case 'qr':
      return { label: 'QR Tools', path: '/qr' };
    case 'utilities':
      return { label: 'More Tools', path: '/utilities' };
    case 'private':
      return { label: 'Privacy Tools', path: '/private' };
  }
}

export function getRelatedTools(tool: ToolRouteMeta, limit = 4): ToolRouteMeta[] {
  const candidates = TOOL_ROUTE_META.filter((item) => item.path !== tool.path);
  const sameGroupAndCategory = candidates.filter(
    (item) => item.group === tool.group && item.category === tool.category
  );
  const sameCategory = candidates.filter(
    (item) => item.category === tool.category && item.group !== tool.group
  );
  const sameGroupOtherCategory = candidates.filter(
    (item) => item.group === tool.group && item.category !== tool.category
  );
  const remaining = candidates.filter(
    (item) => item.category !== tool.category && item.group !== tool.group
  );

  const ordered = [
    ...sameGroupAndCategory,
    ...sameGroupOtherCategory,
    ...sameCategory,
    ...remaining,
  ];
  return ordered.slice(0, Math.max(0, limit));
}

export function buildToolWebAppJsonLd(tool: ToolRouteMeta): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: `${tool.title} – Private Toolkit`,
    url: `${SITE_URL}${tool.path}`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All',
    browserRequirements: 'Requires JavaScript. Runs locally in a modern web browser.',
    isAccessibleForFree: true,
    description: tool.seoDescription,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };
}

export function buildToolBreadcrumbJsonLd(tool: ToolRouteMeta): Record<string, unknown> {
  const section = getToolSection(tool);
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: section.label,
        item: `${SITE_URL}${section.path}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: tool.title,
        item: `${SITE_URL}${tool.path}`,
      },
    ],
  };
}

