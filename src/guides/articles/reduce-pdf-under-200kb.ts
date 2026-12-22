import type { GuideSection } from '../types';

export const sections: GuideSection[] = [
  {
    "paragraphs": [
      "Job portals, college forms, and government websites often ask for a PDF under 200 KB. Scanned marksheets, Aadhaar copies, and certificates are personal files, so it is safer to shrink them inside your own browser instead of uploading them to a random website.",
      "Please note clearly: Compress PDF does not have a \"target file size (KB)\" box right now. Instead, you choose resolution (DPI) and JPEG quality, then check the output size."
    ]
  },
  {
    "heading": "Steps to bring a PDF under 200 KB",
    "paragraphs": [
      "You may need one or two quick tries to hit the limit:"
    ],
    "bullets": [
      "Open Compress PDF and pick your PDF file. If it has a password, type it to unlock the file in browser memory.",
      "Choose a low resolution such as 100 DPI or 72 DPI for strict limits like 200 KB.",
      "Move the JPEG quality slider lower (it runs from 20% to 95%). Trying 45% to 55% is a good first attempt.",
      "Click Compress PDF and look at the Result size shown on screen.",
      "If the file is still above 200 KB, select 72 DPI and lower the quality slider a little more, then run it again.",
      "Download the finished PDF and open it once to check that every word and number is easy to read."
    ]
  },
  {
    "heading": "Honest limits to know first",
    "paragraphs": [
      "Because there is no automatic target-KB setting, the tool cannot guarantee an exact size under 200 KB in one click. It works best for scanned or photo-heavy PDFs.",
      "Compress PDF turns each page into a JPEG image. That means you can no longer select or copy text, and clickable links are removed. Always keep your original PDF safely on your device.",
      "For plain-text PDFs or files that are already very small, compressing can sometimes make the file bigger instead of smaller. If that happens, the tool warns you and offers a button to download your original file."
    ]
  },
  {
    "heading": "When a file will not go below 200 KB",
    "paragraphs": [
      "If a PDF has many pages, shrinking all of them under 200 KB can make the text blurry and hard to read. Remove unwanted pages with Delete PDF Pages, or break it into separate files using Split PDF before compressing."
    ]
  }
];
