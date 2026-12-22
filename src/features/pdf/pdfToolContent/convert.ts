import type { ToolGuideContent } from './types';

export const CONVERT_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  "/convert/word-to-pdf": {
    steps: [
      "Select a .docx Word document from your device.",
      "Adjust page size (A4 or Letter), margins, body text size, and output filename if needed.",
      "Click Convert to PDF and download your finished PDF file.",
    ],
    privacyLines: [
      "The .docx file is parsed with mammoth.js and rendered into a PDF with pdf-lib directly inside your browser.",
      "No document text, tables, or images leave your device.",
    ],
    faqs: [
      {
        question: "What Word formatting is supported?",
        answer: "Headings, paragraphs (bold, italic, underline, links, code), bulleted and numbered lists, tables, and embedded PNG/JPG/WebP/GIF images are converted. Basic conversion; complex layouts such as floating text boxes, columns, headers, footers, or custom fonts may differ.",
      },
      {
        question: "Are older .doc files supported?",
        answer: "No. Only modern .docx files are supported locally in the browser. Re-save older .doc files as .docx in Word or LibreOffice first.",
      },
      {
        question: "Does this upload my Word document to a server?",
        answer: "No. Both mammoth.js and pdf-lib run inside your browser memory after loading dynamically when you convert.",
      },
    ],
  },
  "/convert/markdown-to-pdf": {
    steps: [
      "Paste Markdown directly into the editor or upload a .md / .markdown file.",
      "Check the live preview and choose page size (A4 or Letter), margins, body font size, and page numbers.",
      "Click Export PDF to generate and download your PDF locally with pdf-lib.",
    ],
    privacyLines: [
      "Markdown is parsed safely into structured elements and exported with pdf-lib directly inside your browser.",
      "Your notes and .md files never leave your device or touch a server.",
    ],
    faqs: [
      {
        question: "Which Markdown syntax is supported?",
        answer: "Basic layout is supported: headings (H1–H6), paragraphs, bold, italic, bold italic, ordered and unordered lists, inline code, fenced code blocks, blockquotes, horizontal rules, and clickable links (http/https/mailto).",
      },
      {
        question: "Are tables, images, or raw HTML converted?",
        answer: "No. To keep processing fast, safe, and lightweight, raw HTML and complex extensions like tables or math blocks are not rendered in the basic layout.",
      },
      {
        question: "Are links clickable in the exported PDF?",
        answer: "Yes. Valid http, https, and mailto links are exported with clickable PDF link annotations.",
      },
    ],
  },
  "/convert/pdf-to-word": {
    steps: [
      "Choose a PDF file from your device.",
      "Wait for selectable text to be extracted locally and adjust page break or filename options if needed.",
      "Click Download .docx to save the Word document.",
    ],
    privacyLines: [
      "Text is read using pdf.js and packaged into a .docx file with the docx library inside your browser memory.",
      "No PDF pages, text, or Word files are uploaded anywhere.",
    ],
    faqs: [
      {
        question: "Does PDF to Word keep images, columns, or original layout?",
        answer: "No. Text only; layout and images are not preserved. Paragraphs are saved cleanly so you can edit or reformat them in Word.",
      },
      {
        question: "Why did my scanned PDF produce no text?",
        answer: "Scanned PDFs have no embedded text layer—they store page pictures. Use Scanned PDF to Text (English), Hindi PDF OCR, or Marathi PDF OCR to read text from scans.",
      },
      {
        question: "Does it work with password-protected PDFs?",
        answer: "Yes. If a PDF is locked, you will be prompted for the password so it can be unlocked locally in memory.",
      },
    ],
  },
};
