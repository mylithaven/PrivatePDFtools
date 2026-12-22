import type { GuideSection } from '../types';

export const sections: GuideSection[] = [
  {
    "paragraphs": [
      "Scanned PDFs and phone photos store words as pictures, so you cannot select, copy, or search the text inside them. Use Hindi PDF OCR for multi-page PDF documents or Hindi Image to Text for single screenshots and photos.",
      "Recognition runs locally inside your browser using Tesseract.js with the Hindi language file—your letters, notices, forms, or book pages are never uploaded to a server."
    ]
  },
  {
    "heading": "How to extract Hindi text",
    "paragraphs": [
      "Choose the tool that matches your file type:"
    ],
    "bullets": [
      "For PDFs, open Hindi PDF OCR and select your scanned file.",
      "Pick a scan sharpness: 150 DPI (Faster) for clear scans, 200 DPI (Balanced) for most documents, or 300 DPI (Crisper) for small or faint Devanagari text.",
      "For photos or screenshots, open Hindi Image to Text and upload JPG, PNG, or WebP images.",
      "Run recognition, review the extracted text on screen, copy it, or click Download .txt to save a plain text copy."
    ]
  },
  {
    "heading": "First-time download and offline use",
    "paragraphs": [
      "Connect to the internet the first time you use this tool so your browser can load and cache the local Tesseract worker, WASM cores, and Hindi trained data (~1.4 MB language file, ~13 MB total offline cache).",
      "You can also click Make OCR available offline inside the tool to cache everything ahead of time. These files are served from this site, and your documents stay on your device."
    ]
  },
  {
    "heading": "Honest limits and tips",
    "paragraphs": [
      "Sharp, upright, high-contrast printed pages give the best Hindi results. Faint photocopies, skewed photos, heavy shadows, decorative fonts, and handwriting often introduce mistakes.",
      "Devanagari matras, half-letters, names, dates, and numbers can be misread on noisy scans. Try 300 DPI for small print, use straight daylight photos, and proofread important names and figures before pasting them into a form or email.",
      "For English documents, use Scanned PDF to Text or Image to Text. For Marathi pages, use Marathi PDF OCR."
    ]
  }
];
