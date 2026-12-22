import type { GuideSection } from '../types';

export const sections: GuideSection[] = [
  {
    "paragraphs": [
      "Government circulars, land notices, application forms, and book scans are often shared as image-only PDFs or phone photos. Use Marathi PDF OCR for scanned PDFs and Marathi Image to Text for standalone images.",
      "All text recognition runs inside your browser with Tesseract.js and the Marathi trained model, so sensitive records never leave your phone or computer."
    ]
  },
  {
    "heading": "How to extract Marathi text",
    "paragraphs": [
      "Follow these steps to copy editable Marathi text:"
    ],
    "bullets": [
      "Open Marathi PDF OCR for scanned PDF files, or Marathi Image to Text for photos and screenshots.",
      "On scanned PDFs, choose 150 DPI (Faster), 200 DPI (Balanced), or 300 DPI (Crisper) based on how sharp and small the print is.",
      "Start recognition and wait for your browser to read each page locally.",
      "Copy the text directly or click Download .txt to keep a plain text file on your device."
    ]
  },
  {
    "heading": "First-time download and offline use",
    "paragraphs": [
      "Connect to the internet the first time you use this tool so your browser can save the local Tesseract worker, WASM cores, and Marathi trained data (~1.9 MB language file, ~13 MB total offline cache).",
      "You can also tap Make OCR available offline inside the tool before travelling or working offline. Nothing you scan is sent over the network."
    ]
  },
  {
    "heading": "Honest limits and tips",
    "paragraphs": [
      "Clean, upright printed Marathi text gives far better accuracy than blurry, tilted, or handwritten pages. If a scan is faint or crowded, switching to 300 DPI usually helps.",
      "Dense Marathi conjuncts (jodakshar), matras, stamps, tables, and small footnotes may still contain errors. Always double-check names, survey numbers, dates, and amounts against the original scan.",
      "For Hindi documents, use Hindi PDF OCR. For English text, use Scanned PDF to Text or Image to Text."
    ]
  }
];
