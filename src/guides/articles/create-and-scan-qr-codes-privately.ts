import type { GuideSection } from '../types';

export const sections: GuideSection[] = [
  {
    "paragraphs": [
      "Many free QR websites wrap your link inside a tracking redirect that logs scans or stops working after a trial. QR Code Generator creates a direct static QR code inside your browser using the local qrcode library, so the encoded text or URL stays yours with no expiry.",
      "QR Code Reader works the same way in reverse: uploaded images and live camera frames are decoded directly on your device and are never sent to a server."
    ]
  },
  {
    "heading": "How to create a QR code",
    "paragraphs": [
      "Use QR Code Generator to build a clean PNG image:"
    ],
    "bullets": [
      "Paste a link, plain text, email address, phone number, or Wi-Fi/UPI text payload.",
      "Pick an output size (256, 512, 768, or 1024 px) and error correction level: L (7%), M (15%), Q (25%), or H (30%). Higher error correction helps if a printed code might get scratched or folded.",
      "Keep strong contrast between foreground and background colors and leave a quiet margin around the squares so phone cameras lock on quickly.",
      "Enter a filename and click Download PNG. If you need a smaller file size for a web upload, pass it through Image Compress."
    ]
  },
  {
    "heading": "How to scan a QR code",
    "paragraphs": [
      "Open QR Code Reader to decode codes on-device:"
    ],
    "bullets": [
      "Upload or drop a screenshot or photo containing a QR code, or switch to the camera option to scan live with your device camera.",
      "Copy the decoded text directly, or check the full URL before opening any link.",
      "If a long text payload fails to generate, shorten the text or lower error correction to L (7%)."
    ]
  },
  {
    "heading": "Honest limits and browser support",
    "paragraphs": [
      "QR Code Reader uses your browser’s built-in BarcodeDetector API so it needs no extra third-party upload or large scanner download. Because not every browser supports BarcodeDetector (for example, desktop Firefox), switch to Chrome, Edge, or a supported mobile browser if the tool says detection is unavailable.",
      "Before printing lots of flyers or sharing a QR code, scan it once with a phone camera to verify the link or text opens as expected. Only open links you recognize."
    ]
  }
];
