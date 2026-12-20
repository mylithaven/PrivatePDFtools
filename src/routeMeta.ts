export const SITE_URL = 'https://privatepdfs.ai.studio';

export interface StaticPageSeoMeta {
  path: '/' | '/pdf' | '/image' | '/privacy';
  heading: string;
  seoTitle: string;
  seoDescription: string;
  staticDescription: string;
}

export interface ToolRouteMeta {
  path: string;
  category: 'pdf' | 'image';
  title: string;
  description: string;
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
      'Merge, split, compress, OCR, and edit PDFs and images locally in your browser. Free, fast, no uploads, and no accounts.',
    staticDescription:
      'Merge, split, edit, compress, and convert PDFs and images directly in your browser. All processing runs locally in device memory with no uploads, no accounts, and no tracking.',
  },
  {
    path: '/pdf',
    heading: 'PDF Tools',
    seoTitle: 'PDF Tools Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Merge, split, extract, reorder, compress, watermark, and OCR PDFs directly in your browser. Free PDF tools with zero uploads.',
    staticDescription:
      'Work with PDF files directly on your device using client-side tools to merge, split, extract, edit, compress, watermark, and run local OCR. No file data is ever uploaded to a server.',
  },
  {
    path: '/image',
    heading: 'Image Tools',
    seoTitle: 'Image Tools Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Compress, resize, convert, crop, strip EXIF metadata, and OCR images locally in your browser. Free image tools with no uploads.',
    staticDescription:
      'Compress, resize, convert, crop, strip EXIF metadata, and extract text from images locally in your browser. Everything runs on your device without uploads or accounts.',
  },
  {
    path: '/privacy',
    heading: 'Privacy & Limits',
    seoTitle: 'Privacy & Limits | Private Toolkit',
    seoDescription:
      'Learn how Private Toolkit processes PDFs and images locally in browser memory with no uploads, no accounts, and known limits.',
    staticDescription:
      'Private Toolkit processes your PDFs and images inside browser memory using client-side libraries with no uploads, accounts, or analytics. Review what happens to your files and the known browser limits.',
  },
];

export const TOOL_ROUTE_META: ToolRouteMeta[] = [
  {
    path: '/pdf/merge',
    category: 'pdf',
    title: 'Merge PDF',
    description: 'Combine multiple PDFs into one file and reorder pages.',
    seoTitle: 'Merge PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Combine multiple PDF files into one document and reorder pages directly in your browser. Free, fast, and 100% private.',
    staticDescription:
      'Combine multiple PDF documents into a single file and drag to reorder them before saving. Everything runs locally in your browser with no file uploads.',
  },
  {
    path: '/pdf/split',
    category: 'pdf',
    title: 'Split PDF',
    description: 'Split by page ranges or save every page as its own file.',
    seoTitle: 'Split PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Split a PDF by custom page ranges or extract every page into separate PDF files locally in your browser with no uploads.',
    staticDescription:
      'Split a PDF by custom page ranges or save every page as its own PDF file or ZIP archive. Processing happens locally in your browser memory without uploading your document.',
  },
  {
    path: '/pdf/extract',
    category: 'pdf',
    title: 'Extract Pages',
    description: 'Pick pages by thumbnail to save as a new PDF or ZIP.',
    seoTitle: 'Extract PDF Pages Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Select specific PDF pages by thumbnail preview and save them as a new PDF or ZIP file directly in your browser.',
    staticDescription:
      'Browse page thumbnails and select the exact pages you want to keep as a combined PDF or separate files in a ZIP. All rendering and saving runs locally on your device.',
  },
  {
    path: '/pdf/editor',
    category: 'pdf',
    title: 'Page Editor',
    description: 'Delete, duplicate, rotate, reorder, and reverse pages.',
    seoTitle: 'PDF Page Editor Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Delete, duplicate, rotate, reverse, and drag-and-drop reorder PDF pages locally in your browser without uploading files.',
    staticDescription:
      'Reorder, rotate, duplicate, delete, or reverse PDF pages visually using page thumbnails. Changes are applied locally in your browser and never leave your device.',
  },
  {
    path: '/pdf/page-tools',
    category: 'pdf',
    title: 'Page Tools',
    description: 'Insert blank pages and resize pages to A4 or Letter.',
    seoTitle: 'PDF Page Tools Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Insert blank pages at any position and resize existing PDF pages to A4 or Letter size locally in your browser.',
    staticDescription:
      'Insert blank pages at the start, end, or around a specific page, and resize existing PDF pages to A4 or Letter dimensions. Runs locally in your browser with pdf-lib and no uploads.',
  },
  {
    path: '/pdf/images-to-pdf',
    category: 'pdf',
    title: 'Images to PDF',
    description: 'Combine multiple images into a single PDF document.',
    seoTitle: 'Images to PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Convert and combine JPG, PNG, and WebP images into a single A4, Letter, or auto-sized PDF locally in your browser.',
    staticDescription:
      'Combine JPG, PNG, and WebP images into a single PDF with selectable page size, orientation, and margins. Conversion happens locally in your browser without uploading photos.',
  },
  {
    path: '/pdf/to-images',
    category: 'pdf',
    title: 'PDF to Images',
    description: 'Export PDF pages as JPG, PNG, or WebP with selectable DPI.',
    seoTitle: 'PDF to Images Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Render PDF pages to JPG, PNG, or WebP images at 72 to 300 DPI and download as images or a ZIP archive in your browser.',
    staticDescription:
      'Export PDF pages as JPG, PNG, or WebP images at 72, 150, 200, or 300 DPI and save them individually or in a ZIP archive. All rendering takes place locally inside your browser.',
  },
  {
    path: '/pdf/metadata',
    category: 'pdf',
    title: 'PDF Metadata',
    description: 'View and clear standard document info fields from a PDF.',
    seoTitle: 'PDF Metadata Editor Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Inspect and edit or clear PDF title, author, subject, keywords, creator, and producer metadata locally with no uploads.',
    staticDescription:
      'View, edit, or clear standard PDF metadata fields including title, author, subject, keywords, creator, and producer. Processing stays completely on your device.',
  },
  {
    path: '/pdf/watermark',
    category: 'pdf',
    title: 'Watermark & Page Numbers',
    description: 'Add text watermarks and page numbers to selected pages.',
    seoTitle: 'Watermark & Number PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Add custom text watermarks and page numbers with flexible placement and formatting to PDFs directly in your browser.',
    staticDescription:
      'Stamp custom text watermarks and page numbers onto all or selected pages of a PDF document. Everything is processed locally in your browser with no file uploads.',
  },
  {
    path: '/pdf/text-to-pdf',
    category: 'pdf',
    title: 'Text to PDF',
    description: 'Turn pasted text or a .txt file into a paginated PDF.',
    seoTitle: 'Text to PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Convert typed text or uploaded .txt files into a clean paginated A4 or Letter PDF locally in your browser with no uploads.',
    staticDescription:
      'Turn pasted plain text or a .txt file into a cleanly paginated A4 or Letter PDF with customizable font size and margins. Generated directly inside your browser.',
  },
  {
    path: '/pdf/to-text',
    category: 'pdf',
    title: 'PDF to Text',
    description: 'Extract selectable text from a PDF to copy or download as .txt.',
    seoTitle: 'PDF to Text Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Extract selectable text from PDF documents locally in your browser to copy to clipboard or download as a .txt file.',
    staticDescription:
      'Extract embedded selectable text from a PDF page by page to copy or download as a .txt file. Runs completely in your browser with no server processing.',
  },
  {
    path: '/pdf/compress',
    category: 'pdf',
    title: 'Compress PDF',
    description: 'Re-render pages as JPEG at chosen DPI and quality to reduce size.',
    seoTitle: 'Compress PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Reduce PDF file size locally by re-rendering pages at a chosen DPI and JPEG quality directly inside your browser.',
    staticDescription:
      'Reduce PDF file size by rendering pages sequentially as JPEG images at your chosen DPI and quality setting. Runs locally in browser memory and compares before and after sizes.',
  },
  {
    path: '/pdf/ocr',
    category: 'pdf',
    title: 'Scanned PDF to Text',
    description: 'Run local OCR page by page on scanned PDFs (English).',
    seoTitle: 'Scanned PDF to Text (OCR) Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Recognize English text from scanned PDFs page by page locally using bundled Tesseract.js OCR with zero uploads.',
    staticDescription:
      'Render scanned PDF pages one at a time and recognize English text locally using bundled Tesseract.js OCR. Copy the combined text or download it as a .txt file with zero uploads.',
  },
  {
    path: '/image/compress',
    category: 'image',
    title: 'Image Compress',
    description: 'Reduce image file size with quality slider or target size.',
    seoTitle: 'Compress Image Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Shrink JPG and WebP images locally using quality controls or a target file size limit directly in your browser.',
    staticDescription:
      'Compress JPG and WebP images using a quality slider or an automatic target file size search. Runs locally in your browser with optional Web Worker offloading.',
  },
  {
    path: '/image/resize',
    category: 'image',
    title: 'Image Resize',
    description: 'Resize by pixels, percentage, or common presets.',
    seoTitle: 'Resize Image Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Resize images by exact pixels, percentage scale, or social presets with aspect ratio lock locally in your browser.',
    staticDescription:
      'Resize images by exact pixel dimensions, percentage scale, or common presets while keeping aspect ratio locked. Processed locally in your browser without uploading files.',
  },
  {
    path: '/image/convert',
    category: 'image',
    title: 'Image Convert',
    description: 'Convert between JPG, PNG, WebP, and BMP formats.',
    seoTitle: 'Convert Image Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Convert images between JPG, PNG, WebP, and BMP formats locally in your browser without uploading files.',
    staticDescription:
      'Convert images between JPG, PNG, WebP, and 24-bit BMP formats right inside your browser. No files are uploaded to any server.',
  },
  {
    path: '/image/editor',
    category: 'image',
    title: 'Image Editor',
    description: 'Crop, rotate, flip, and adjust brightness, contrast, or grayscale.',
    seoTitle: 'Edit Image Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Crop, rotate, flip, and adjust brightness, contrast, and grayscale on images with live preview in your browser.',
    staticDescription:
      'Crop, rotate, flip, and adjust brightness, contrast, and grayscale on images with a live canvas preview. All edits stay local on your device.',
  },
  {
    path: '/image/metadata',
    category: 'image',
    title: 'Image Metadata',
    description: 'Inspect EXIF/GPS tags and strip metadata via canvas re-encode.',
    seoTitle: 'Image EXIF Metadata Remover Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Inspect camera EXIF and GPS tags in photos and strip metadata by canvas re-encoding locally in your browser.',
    staticDescription:
      'Inspect camera EXIF and GPS location tags stored inside photos and strip metadata by re-encoding through an HTML canvas. Runs completely locally in your browser.',
  },
  {
    path: '/image/ocr',
    category: 'image',
    title: 'Image OCR',
    description: 'Extract English text from images locally with Tesseract.js.',
    seoTitle: 'Image to Text (OCR) Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Extract English text from screenshots and photos locally in your browser using bundled Tesseract.js with no CDN calls.',
    staticDescription:
      'Extract English text from images and screenshots using bundled Tesseract.js OCR running locally in a Web Worker. Copy the text or download a .txt file with zero CDN or server calls.',
  },
];
