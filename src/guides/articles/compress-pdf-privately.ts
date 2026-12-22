import type { GuideSection } from '../types';

export const sections: GuideSection[] = [
  {
    "paragraphs": [
      "Many email services and application portals reject PDFs larger than 5 MB or 10 MB. Most of the time, the culprit is embedded photos or scanned pages saved at higher resolution than needed for reading on a screen. Using a cloud compressor solves the size limit, but it also requires uploading your full file to someone else’s server.",
      "Compressing a PDF locally in your browser avoids that upload altogether. Your device opens the PDF in memory, re-encodes pages at a lower quality or resolution, and saves a smaller copy straight back to your downloads folder."
    ]
  },
  {
    "heading": "Steps to shrink a PDF without uploading it",
    "paragraphs": [
      "The process takes a few seconds for typical documents:"
    ],
    "bullets": [
      "Open Compress PDF and pick the file from your device.",
      "Choose a compression level or image quality setting depending on whether you need crisp print detail or a smaller email attachment.",
      "Run the compression locally and compare the before-and-after file size shown on screen.",
      "Download the new PDF and open it once to double-check text readability and image clarity before sending it."
    ]
  },
  {
    "heading": "Honest trade-offs to know first",
    "paragraphs": [
      "Browser-based PDF compression works by re-rendering pages into compressed images and rebuilding the PDF. That reliably shrinks scan-heavy and photo-heavy documents, often cutting file size dramatically. However, it comes with two important side effects you should know about before overwriting your original file.",
      "First, pages that are converted to images lose selectable text and clickable links. If you need searchable text for archiving or form filling, keep your original copy and only share the compressed version where a small file size matters. Second, PDFs that are already mostly plain text with tiny vector fonts may not shrink much—and rasterizing them could even make them slightly larger."
    ]
  },
  {
    "heading": "Tips for better results",
    "paragraphs": [
      "Always save the compressed file under a new name so your original remains untouched. On phones, compressing very long documents uses noticeable memory, so closing other heavy browser tabs helps avoid slowdowns. If a multi-document packet is still too big after compression, splitting it into two smaller PDFs is often cleaner than pushing image quality so low that text becomes blurry."
    ]
  }
];
