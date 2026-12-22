import type { GuideSection } from '../types';

export const sections: GuideSection[] = [
  {
    "paragraphs": [
      "Most free PDF websites work the same way: you pick two files, the site uploads them to a remote server, merges them in the cloud, and sends a download link back. For a public flyer that is rarely a problem. For tax returns, ID scans, leases, or client contracts, sending copies to an unknown server creates unnecessary risk.",
      "Modern browsers can merge PDFs locally instead. Using JavaScript libraries such as pdf-lib, your browser reads the PDF bytes directly from disk into memory, copies pages into a new document, and hands you a downloadable file. No server ever receives the document."
    ]
  },
  {
    "heading": "Steps to merge PDFs locally",
    "paragraphs": [
      "You do not need to install desktop software or create an account to combine files privately."
    ],
    "bullets": [
      "Open the Merge PDF tool in your browser and select two or more PDF files from your device.",
      "Wait a moment while thumbnails load. All preview rendering happens on your device.",
      "Drag files or use the move controls to put them in the order you want.",
      "Click merge to build a single combined PDF in browser memory.",
      "Save the finished file to your computer or phone, then close the tab to clear memory."
    ]
  },
  {
    "heading": "How to verify nothing was uploaded",
    "paragraphs": [
      "You do not have to take any website at its word. On a desktop browser, open Developer Tools and switch to the Network tab before selecting your files. When you add PDFs and merge them, you should not see any POST requests or large outgoing uploads. Once the page has loaded, you can even disconnect from Wi-Fi or turn on airplane mode and the merge will still finish normally."
    ]
  },
  {
    "heading": "Practical limits to keep in mind",
    "paragraphs": [
      "Because your own device does all the work, very large PDFs—hundreds of pages or high-resolution scans—use more RAM and take longer on older phones than on a laptop. Password-protected PDFs must be unlocked before they can be merged. Also keep in mind that standard PDF merging keeps page contents intact, so check the final document if you combined files with unusual forms, digital signatures, or interactive layers. For everyday documents, local browser merging is fast, free, and keeps sensitive copies strictly on your own device."
    ]
  }
];
