import type { GuideSection } from '../types';

export const sections: GuideSection[] = [
  {
    "paragraphs": [
      "Online exam and government job forms are strict about signature uploads. They usually ask for an exact pixel width and height, a JPG file, and a small size limit such as 10 KB to 20 KB or 20 KB to 50 KB.",
      "A phone photo of your signature is normally huge and shows extra blank paper. You can fix it directly inside your browser without uploading your signature to any website."
    ]
  },
  {
    "heading": "Steps to prepare your signature image",
    "paragraphs": [
      "Always read your exam form instructions first for the exact pixel size, colour, and KB limit. Then follow these steps:"
    ],
    "bullets": [
      "First, trim extra white space. Image Resize does not crop photos, so open Crop & Edit Image first if there is empty paper or table background around your signature.",
      "Open Image Resize and select your cropped signature image.",
      "Stay on the Pixels tab and type the Width (px) and Height (px) asked by your form.",
      "Keep aspect ratio is switched on by default so your signature does not look stretched. Switch it off only if the form forces exact pixels that differ from your crop shape.",
      "Choose JPG as the output format (unless your form asks for PNG or WebP).",
      "Click Resize image and download the file."
    ]
  },
  {
    "heading": "What to do about KB size limits",
    "paragraphs": [
      "Image Resize saves JPG files at a fixed high quality (90%) and does not have a target file size (KB) box. If your resized signature is still larger than the form allows, open Image Compress, pick Target file size, enter the KB limit, and download the smaller copy."
    ]
  },
  {
    "heading": "Honest limits and tips",
    "paragraphs": [
      "Image Resize cannot remove dark shadows, yellow lighting, or folds from paper. For a clean result, sign clearly on plain white paper with dark blue or black ink and click the photo in bright daylight without flash shadow.",
      "If a resized signature looks stretched or squashed, crop it again to roughly match the width-to-height shape required by the form, then resize with Keep aspect ratio turned on. Always open the final file once before uploading to confirm your signature is sharp and easy to read."
    ]
  }
];
