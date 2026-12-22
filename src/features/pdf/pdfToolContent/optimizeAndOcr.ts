import type { ToolGuideContent } from './types';

export const OPTIMIZE_OCR_PDF_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  "/pdf/images-to-pdf": {
    steps: [
      "Add one or more JPG, PNG, or WebP images.",
      "Drag to reorder images and choose page size, orientation, and margins.",
      "Build and download the resulting PDF.",
    ],
    privacyLines: [
      "Images are read locally in browser memory and embedded into a PDF with pdf-lib.",
      "Your photos never touch a remote server.",
    ],
    faqs: [
      {
        question: "Which image formats are supported?",
        answer: "JPG, PNG, and WebP images are supported directly in the browser.",
      },
      {
        question: "Can each PDF page match the size of its image?",
        answer: "Yes. Pick \"Match image\" for native dimensions, or pick A4 or Letter for uniform document pages.",
      },
      {
        question: "Does image order affect the PDF page order?",
        answer: "Yes. Pages appear in the exact order shown in your image list.",
      },
    ],
  },
  "/pdf/to-images": {
    steps: [
      "Open a PDF file from your device.",
      "Choose JPG, PNG, or WebP output format and a DPI resolution (72 to 300).",
      "Export the pages and download them individually or as a ZIP.",
    ],
    privacyLines: [
      "Each page is rendered onto a local HTML canvas by pdf.js inside your browser.",
      "Converted images remain in local memory until you save them.",
    ],
    faqs: [
      {
        question: "Which image format should I choose?",
        answer: "PNG preserves crisp edges and text, while JPG and WebP produce much smaller files.",
      },
      {
        question: "Why does 300 DPI take longer or use more memory?",
        answer: "Higher DPI multiplies canvas pixel dimensions, which requires more device memory per page.",
      },
      {
        question: "How are multi-page exports packaged?",
        answer: "Single-page exports download directly as an image; multi-page exports download as a ZIP archive.",
      },
    ],
  },
  "/pdf/text-to-pdf": {
    steps: [
      "Type or paste text, or load a plain .txt file.",
      "Select page size (A4 or Letter), font size, and page margins.",
      "Click Create PDF and download your document.",
    ],
    privacyLines: [
      "Text layout and pagination run locally in browser memory using pdf-lib.",
      "Your notes and text files are never uploaded anywhere.",
    ],
    faqs: [
      {
        question: "Does long text wrap across multiple pages automatically?",
        answer: "Yes. Lines wrap to fit the chosen page width and flow onto new pages automatically.",
      },
      {
        question: "Can I upload a .txt file instead of pasting?",
        answer: "Yes. You can load a local .txt file directly into the editor before generating the PDF.",
      },
      {
        question: "Which characters are supported?",
        answer: "Standard PDF built-in Helvetica (WinAnsi) characters are supported cleanly.",
      },
    ],
  },
  "/pdf/to-text": {
    steps: [
      "Select a PDF file from your device.",
      "Choose whether to include page header separators.",
      "Extract text, then copy it or download it as a .txt file.",
    ],
    privacyLines: [
      "Text items are read locally in browser memory with pdf.js.",
      "No document text is sent to any server.",
    ],
    faqs: [
      {
        question: "Why did my PDF return no selectable text?",
        answer: "Scanned PDFs store pages as images rather than text. Use Scanned PDF to Text (OCR) for those files.",
      },
      {
        question: "Can I turn off the page separator headers?",
        answer: "Yes. Toggle page headers off before copying or downloading the .txt output.",
      },
      {
        question: "Does this tool use OCR?",
        answer: "No. PDF to Text extracts embedded selectable text quickly without running OCR.",
      },
    ],
  },
  "/pdf/compress": {
    steps: [
      "Open a PDF file on your device.",
      "Pick a target DPI and JPEG quality, noting that text becomes non-selectable.",
      "Compress pages one at a time and compare before and after file sizes.",
    ],
    privacyLines: [
      "Each page is rendered on a local canvas and rebuilt with pdf-lib inside your browser.",
      "Your PDF never leaves your device.",
    ],
    faqs: [
      {
        question: "Why does text become non-selectable after compression?",
        answer: "Pages are re-rendered as JPEG images to reduce size, which flattens selectable text into pixels.",
      },
      {
        question: "What if the compressed PDF ends up larger than the original?",
        answer: "The tool shows both sizes, warns you if the new file is larger, and offers a download button for the original file.",
      },
      {
        question: "Why are pages processed one by one?",
        answer: "Processing sequentially keeps browser memory usage lower on large documents.",
      },
    ],
  },
  "/pdf/ocr": {
    steps: [
      "Select a scanned PDF and choose a render DPI (150, 200, or 300).",
      "Click Run OCR to render and recognize each page one at a time.",
      "Copy the combined text or download it as a .txt file.",
    ],
    privacyLines: [
      "Pages render with pdf.js and run through local bundled Tesseract.js files in a Web Worker.",
      "No page images, OCR data, or recognized text are sent to external servers or CDNs.",
    ],
    faqs: [
      {
        question: "Which languages does OCR support on this site?",
        answer: "This tool runs English OCR. Dedicated Hindi PDF OCR and Marathi PDF OCR tools are available separately under PDF Tools.",
      },
      {
        question: "Can I stop a long OCR job partway through?",
        answer: "Yes. Click Cancel at any time to terminate the OCR worker.",
      },
      {
        question: "Can I cache the OCR files for offline use?",
        answer: "Yes. Click \"Make OCR available offline\" on the page to store the local worker, WASM cores, and language data in browser cache.",
      },
    ],
  },
  "/pdf/hindi-ocr": {
    steps: [
      "Select a scanned PDF containing Hindi (Devanagari) text and choose a render DPI (150, 200, or 300).",
      "Click Run OCR to render and recognize each page one at a time locally.",
      "Copy the extracted Hindi text or download it as a .txt file.",
    ],
    privacyLines: [
      "Pages render with pdf.js and run through local bundled Tesseract.js worker, WASM cores, and Hindi trained data (~1.4 MB).",
      "No PDF pages, language files, or extracted Hindi text leave your browser or contact external CDNs.",
    ],
    faqs: [
      {
        question: "Does Hindi PDF OCR upload my PDF or recognized text?",
        answer: "No. Connect to the internet the first time you use this tool so your browser can load the local Hindi OCR data from this host—your files are never uploaded.",
      },
      {
        question: "What DPI should I pick for Hindi Devanagari text?",
        answer: "200 DPI works well for most clear scans. Switch to 300 DPI for small print, faint ink, or dense Devanagari matras.",
      },
      {
        question: "Looking for English or Marathi PDF OCR instead?",
        answer: "Dedicated Scanned PDF to Text (English) and Marathi PDF OCR tools are available separately under PDF Tools.",
      },
    ],
  },
  "/pdf/marathi-ocr": {
    steps: [
      "Select a scanned PDF containing Marathi (Devanagari) text and choose a render DPI (150, 200, or 300).",
      "Click Run OCR to render and recognize each page one at a time locally.",
      "Copy the extracted Marathi text or download it as a .txt file.",
    ],
    privacyLines: [
      "Pages render with pdf.js and run through local bundled Tesseract.js worker, WASM cores, and Marathi trained data (~1.9 MB).",
      "No PDF pages, language files, or extracted Marathi text leave your browser or contact external CDNs.",
    ],
    faqs: [
      {
        question: "Does Marathi PDF OCR upload my PDF or recognized text?",
        answer: "No. Connect to the internet the first time you use this tool so your browser can load the local Marathi OCR data from this host—your files are never uploaded.",
      },
      {
        question: "What DPI should I pick for Marathi Devanagari documents?",
        answer: "200 DPI works well for clean scans. Use 300 DPI if the scan has small letters, dense Devanagari conjuncts, or low contrast.",
      },
      {
        question: "Looking for English or Hindi PDF OCR instead?",
        answer: "Dedicated Scanned PDF to Text (English) and Hindi PDF OCR tools are available separately under PDF Tools.",
      },
    ],
  },
};
