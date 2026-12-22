import type { GuideSection } from '../types';

export const sections: GuideSection[] = [
  {
    "paragraphs": [
      "Word documents often contain resumes, HR letters, drafts, or school assignments that you would rather not upload to a third-party website. Converting a `.docx` file to PDF directly inside your browser lets you keep the document on your own device while producing a shareable file.",
      "If you already have Microsoft Word, LibreOffice, or Apple Pages installed, using their built-in “Save as PDF” or “Export to PDF” option will always match the exact original layout most faithfully. When you are on a device without office software—such as a borrowed laptop, Chromebook, or phone—a local browser converter fills the gap."
    ]
  },
  {
    "heading": "Steps to convert a .docx file in your browser",
    "paragraphs": [
      "Once the site is loaded, conversion runs locally inside browser memory:"
    ],
    "bullets": [
      "Open the Word to PDF tool and select a `.docx` file (older binary `.doc` files are not supported).",
      "Check the generated output for headings, paragraphs, lists, basic tables, and embedded images.",
      "Download the resulting PDF directly to your device and review page breaks before sending it."
    ]
  },
  {
    "heading": "Honest limitations of browser-only conversion",
    "paragraphs": [
      "Faithfully rendering every corner of Microsoft Word’s layout engine normally requires heavy server software like LibreOffice running on a backend machine. Because this tool runs 100% locally in JavaScript, it performs a basic conversion rather than an exact pixel-for-pixel print match.",
      "Simple documents—text, bold and italic formatting, headings, bullet lists, straightforward tables, and embedded images—generally convert cleanly. Complex resumes with multi-column text boxes, custom fonts, floating graphics, tracked changes, headers, footers, or intricate margins may shift or simplify in the PDF."
    ]
  },
  {
    "heading": "When to use another option",
    "paragraphs": [
      "If you need a quick, private PDF of a letter, report, or plain draft without uploading it, local conversion is fast and convenient. If you are submitting a tightly designed brochure, legal form, or multi-column resume where exact spacing is critical, open it in Word, Google Docs, or LibreOffice and export to PDF directly so every font and margin stays locked in place."
    ]
  }
];
