import type { ToolGuideContent } from '../pdf/pdfToolContent';

export const IMAGE_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  '/image/compress': {
    steps: [
      'Drop one or more JPG, PNG, or WebP images into the picker.',
      'Pick JPG or WebP output and choose a quality slider or target file size.',
      'Compress locally and download images individually or as a ZIP.',
    ],
    privacyLines: [
      'Images are decoded and re-encoded locally using a Web Worker and browser Canvas.',
      'Your photos stay in device memory and are never uploaded.',
    ],
    faqs: [
      {
        question: 'How does the target file size option work?',
        answer: 'It runs a binary search across quality levels (5–96%) in your browser to find the highest quality that fits under your target size.',
      },
      {
        question: 'What if a full-resolution image cannot fit under my target size?',
        answer: 'The tool shows the smallest size achievable at full resolution and suggests trying WebP or resizing smaller first.',
      },
      {
        question: 'How are multiple compressed images downloaded?',
        answer: 'You can save each compressed image individually or download the entire batch together in a single ZIP file.',
      },
    ],
  },
  '/image/resize': {
    steps: [
      'Choose one or more images from your device.',
      'Set exact pixel dimensions, a percentage scale, or a preset with optional aspect ratio lock.',
      'Apply the resize and download images individually or in a ZIP.',
    ],
    privacyLines: [
      'Resizing runs locally on browser Canvas and OffscreenCanvas inside a Web Worker.',
      'No images ever leave your browser or touch an external server.',
    ],
    faqs: [
      {
        question: 'Can I keep proportions from distorting when entering width or height?',
        answer: 'Yes. Keep aspect ratio locked and updating either width or height adjusts the other dimension automatically.',
      },
      {
        question: 'Can I resize multiple images at once?',
        answer: 'Yes. Drop a batch of images to resize them with the same settings and download them individually or as a ZIP.',
      },
      {
        question: 'What happens if I enlarge a small image?',
        answer: 'Pixel dimensions increase as requested, though enlarging past the original size softens fine details.',
      },
    ],
  },
  '/image/convert': {
    steps: [
      'Select one or more images from your device.',
      'Choose JPG, PNG, WebP, or 24-bit BMP output (plus quality for JPG or WebP).',
      'Convert locally and download each file or a ZIP archive.',
    ],
    privacyLines: [
      'Format conversion runs inside your browser using Canvas and a Web Worker.',
      'No files are uploaded to any conversion server.',
    ],
    faqs: [
      {
        question: 'What happens to transparency when converting to JPG or BMP?',
        answer: 'JPG and 24-bit BMP do not support alpha transparency, so transparent pixels are flattened onto a solid background and the tool warns you first.',
      },
      {
        question: 'When should I pick WebP instead of PNG?',
        answer: 'Use PNG for lossless crisp text or graphics, and WebP for smaller file sizes while still supporting transparency.',
      },
      {
        question: 'Does converting strip original EXIF metadata?',
        answer: 'Yes. Re-encoding through Canvas creates a fresh file in the target format without copying original EXIF headers.',
      },
    ],
  },
  '/image/editor': {
    steps: [
      'Open an image from your device to load the live Canvas preview.',
      'Crop, rotate, flip, or adjust brightness, contrast, and grayscale.',
      'Export the edited result as PNG, JPG, or WebP.',
    ],
    privacyLines: [
      'All cropping, rotation, filter adjustments, and exports happen locally on browser Canvas.',
      'Your original photo stays untouched on your device and is never uploaded.',
    ],
    faqs: [
      {
        question: 'Are edits saved over my original image file?',
        answer: 'No. Edits are applied in memory so you download a separate edited copy.',
      },
      {
        question: 'What crop controls are included?',
        answer: 'You can set crop box coordinates and size directly or use aspect-ratio presets.',
      },
      {
        question: 'Why can high-megapixel photos feel slower on slider adjustments?',
        answer: 'Very large pixel buffers take more device memory and CPU to redraw live on Canvas.',
      },
    ],
  },
  '/image/watermark': {
    steps: [
      'Choose one or more JPG, PNG, WebP, or BMP images to watermark.',
      'Pick Text or Logo image, customize position (9-point grid or tiled), size, opacity, rotation, and edge margin.',
      'Click Apply watermark to export at full resolution and download files individually or together in a ZIP.',
    ],
    privacyLines: [
      'Watermarking and ZIP packaging run strictly inside your browser using Canvas and JSZip.',
      'Your photos and logo file never leave your device or touch a server.',
    ],
    faqs: [
      {
        question: 'Can I watermark a batch of photos at once?',
        answer: 'Yes. Select multiple images to apply the same watermark proportionally across every file and download the entire batch as a single ZIP archive.',
      },
      {
        question: 'What kind of logo file works best?',
        answer: 'A transparent PNG or WebP logo blends cleanly onto photos, and the opacity slider lets you make it subtle or prominent.',
      },
      {
        question: 'Does the watermark size match across differently sized photos?',
        answer: 'Yes. Size and margin scale as percentages of each image’s smaller dimension so previews and batch exports stay balanced.',
      },
    ],
  },
  '/image/favicon': {
    steps: [
      'Upload a logo or square image (512×512 PNG or SVG works best).',
      'Adjust fit mode (contain or cover), background color or transparency, padding, and corner radius while checking the live previews.',
      'Click Generate favicon ZIP to download all five PNG icons (16, 32, 180, 192, 512 px) and copy the HTML snippet for your site head.',
    ],
    privacyLines: [
      'All five PNG icons and the ZIP file are generated locally in your browser using Canvas and JSZip.',
      'Your brand artwork is never uploaded to any external server.',
    ],
    faqs: [
      {
        question: 'Which icon sizes are included in the ZIP?',
        answer: 'You get favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png (180×180), icon-192.png, and icon-512.png.',
      },
      {
        question: 'How do I keep tiny 16×16 and 32×32 icons looking sharp?',
        answer: 'Use a simple, high-contrast symbol with minimal text and leave little or no padding. The generator also uses multi-step downsampling for crisper edges.',
      },
      {
        question: 'Where do I paste the HTML snippet?',
        answer: 'Upload the extracted PNG files to your website root folder and paste the copied <link> tags inside the <head> section of your HTML.',
      },
    ],
  },
  '/image/remove-background': {
    steps: [
      'Click Download model to cache the local Xenova/modnet model and ONNX Runtime in your browser (~20–23 MB, stored under toolkit-models-v1).',
      'Choose a portrait or photo of a person (images are automatically resized to at most 1024 px for smooth local processing).',
      'Click Remove background, preview the transparent result on the checkerboard, and download as a PNG.',
    ],
    privacyLines: [
      'The AI model runs strictly inside a browser Web Worker using self-hosted files under /models/ and /ort/ with remote downloads disabled.',
      'Your photos never leave your device, and no third-party CDNs or Hugging Face servers are contacted.',
    ],
    faqs: [
      {
        question: 'What types of photos work best?',
        answer: 'Best for people and portraits. Because the lightweight MODNet model is trained for portrait matting, complex objects or products may have rough edges.',
      },
      {
        question: 'Is the model downloaded every time I visit the site?',
        answer: 'No. It is only downloaded when you click "Download model" and cached under "toolkit-models-v1" so future visits work immediately (and app updates do not wipe it). It is never precached during normal site visits.',
      },
      {
        question: 'Why are images resized to 1024 px before removing the background?',
        answer: 'Resizing the longest edge to 1024 px keeps memory use and processing time practical on laptops and mobile phones, while WebGPU acceleration is used when supported with automatic WASM fallback.',
      },
    ],
  },
  '/image/metadata': {
    steps: [
      'Drop a JPG, PNG, or WebP photo to inspect readable EXIF, camera, and GPS tags.',
      'Pick an output format (PNG, JPG, or WebP) and quality setting.',
      'Re-encode via Canvas and download the cleaned image.',
    ],
    privacyLines: [
      'EXIF parsing and Canvas re-encoding happen strictly inside browser memory.',
      'Your photos and any embedded GPS coordinates never leave your device.',
    ],
    faqs: [
      {
        question: 'How does metadata removal work?',
        answer: 'The image pixels are drawn onto a fresh HTML Canvas and re-encoded, stripping EXIF, GPS, XMP, IPTC, and text chunks.',
      },
      {
        question: 'Does re-encoding remove everything from a file?',
        answer: 'Standard metadata blocks are stripped, though visual information inside the pixels themselves (such as visible timestamps or watermarks) stays.',
      },
      {
        question: 'Will my photo turn sideways after stripping EXIF orientation?',
        answer: 'No. Orientation is baked into the exported pixel layout so the cleaned photo stays upright.',
      },
    ],
  },
  '/image/blur': {
    steps: [
      'Choose a JPG, PNG, WebP, or BMP image from your device.',
      'Select Blur, Pixelate, or Solid black, then drag rectangles over the areas you want to hide.',
      'Drag boxes to reposition, use Undo or Remove box as needed, pick an output format, and click Apply & download.',
    ],
    privacyLines: [
      'All drawing, blurring, pixelation, black-out rendering, and image exports run locally on browser Canvas.',
      'Re-encoding through Canvas also strips original EXIF metadata, and your image never leaves your device.',
    ],
    faqs: [
      {
        question: 'Is blur safe for hiding passwords, IDs, or private numbers?',
        answer: 'No. Blur and pixelation are weaker than a solid black block because blurred text or faces can sometimes be guessed or partially recovered. Always use Solid black for sensitive information.',
      },
      {
        question: 'Does the download keep my image’s original resolution?',
        answer: 'Yes. The live preview scales large images to fit smoothly on screen, while the exported file renders every box at full original pixel dimensions.',
      },
      {
        question: 'Does this work with touch screens on phones and tablets?',
        answer: 'Yes. Pointer events with touch-action disabled on the canvas let you draw and move rectangles smoothly with a finger without scrolling the page.',
      },
    ],
  },
  '/image/ocr': {
    steps: [
      'Choose a photo or screenshot containing English text.',
      'Click Extract text to run local Tesseract.js OCR in a Web Worker.',
      'Copy the recognized text or download it as a .txt file.',
    ],
    privacyLines: [
      'OCR runs inside a local Web Worker using bundled Tesseract.js core and English data hosted on this site with no CDN requests.',
      'Your image and extracted text never leave your browser.',
    ],
    faqs: [
      {
        question: 'Which languages does Image OCR support?',
        answer: 'This tool recognizes English text. Separate Hindi Image to Text (OCR) and Marathi Image to Text (OCR) tools are available under Image Tools.',
      },
      {
        question: 'Can I use Image OCR offline?',
        answer: 'Yes. Click "Make OCR available offline" on the tool page to cache the local OCR worker, WASM cores, and language data in browser storage.',
      },
      {
        question: 'Why does OCR accuracy vary between images?',
        answer: 'Sharp, high-contrast, upright text works best; blurry, skewed, or stylized text can produce errors.',
      },
    ],
  },
  '/image/hindi-ocr': {
    steps: [
      'Choose a clear photo, scan, or screenshot containing Hindi (Devanagari) text.',
      'Click Extract text to run local Tesseract.js Hindi OCR inside a Web Worker.',
      'Copy the recognized Hindi text or save it as a .txt file.',
    ],
    privacyLines: [
      'OCR runs inside a local Web Worker using bundled Tesseract.js core and Hindi trained data (~1.4 MB) hosted on this site with no CDN requests.',
      'Your image and extracted Hindi text never leave your browser.',
    ],
    faqs: [
      {
        question: 'Does Hindi Image OCR upload my photos or screenshots?',
        answer: 'No. Connect to the internet the first time you use this tool to load the local Hindi OCR files from this host—your images are never uploaded.',
      },
      {
        question: 'Can I use Hindi Image OCR offline?',
        answer: 'Yes. Click "Make OCR available offline" on the page to cache the local worker, WASM cores, and Hindi language data in browser storage.',
      },
      {
        question: 'Need English or Marathi image OCR instead?',
        answer: 'Dedicated Image to Text (English) and Marathi Image to Text (OCR) tools are available separately under Image Tools.',
      },
    ],
  },
  '/image/marathi-ocr': {
    steps: [
      'Choose a clear photo, scan, or screenshot containing Marathi (Devanagari) text.',
      'Click Extract text to run local Tesseract.js Marathi OCR inside a Web Worker.',
      'Copy the recognized Marathi text or save it as a .txt file.',
    ],
    privacyLines: [
      'OCR runs inside a local Web Worker using bundled Tesseract.js core and Marathi trained data (~1.9 MB) hosted on this site with no CDN requests.',
      'Your image and extracted Marathi text never leave your browser.',
    ],
    faqs: [
      {
        question: 'Does Marathi Image OCR upload my photos or screenshots?',
        answer: 'No. Connect to the internet the first time you use this tool to load the local Marathi OCR files from this host—your images are never uploaded.',
      },
      {
        question: 'Can I use Marathi Image OCR offline?',
        answer: 'Yes. Click "Make OCR available offline" on the page to cache the local worker, WASM cores, and Marathi language data in browser storage.',
      },
      {
        question: 'Need English or Hindi image OCR instead?',
        answer: 'Dedicated Image to Text (English) and Hindi Image to Text (OCR) tools are available separately under Image Tools.',
      },
    ],
  },
};
