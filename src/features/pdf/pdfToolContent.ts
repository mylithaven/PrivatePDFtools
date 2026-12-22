export interface ToolFaqItem {
  question: string;
  answer: string;
}

export interface ToolGuideContent {
  steps: [string, string, string];
  privacyLines: [string, string];
  faqs: [ToolFaqItem, ToolFaqItem, ToolFaqItem];
}

export const PDF_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  '/pdf/merge': {
    steps: [
      'Drop two or more PDF files into the picker.',
      'Drag files or use the arrow buttons to set the exact order.',
      'Click Merge PDFs and download the combined document.',
    ],
    privacyLines: [
      'Pages are combined locally in your browser memory using pdf-lib, with zero file uploads.',
      'Removing files, resetting the tool, or closing the tab clears your PDFs from memory.',
    ],
    faqs: [
      {
        question: 'Can I reorder pages or files before merging?',
        answer: 'You can reorder the PDF files in the list before merging. To reorder individual pages afterward, open the result in Page Editor.',
      },
      {
        question: 'What happens if one of my PDFs is password-protected?',
        answer: 'You will be prompted for the password so the tool can unlock that file in memory on your device.',
      },
      {
        question: 'Is there a file size limit?',
        answer: 'There is no server limit, but browser memory limits apply. Warnings appear above 50 MB per file or 200 MB total.',
      },
    ],
  },
  '/pdf/split': {
    steps: [
      'Choose a PDF file from your device.',
      'Pick custom page ranges or choose to split every page into its own PDF.',
      'Download the split PDF or a ZIP archive containing all generated files.',
    ],
    privacyLines: [
      'Your PDF is split directly in browser memory using pdf-lib and packaged with JSZip.',
      'No document pages or extracted ranges are sent over the network.',
    ],
    faqs: [
      {
        question: 'How should I write custom page ranges?',
        answer: 'Use commas and hyphens, such as "1-3, 5, 8-10". Each range can be saved as its own file.',
      },
      {
        question: 'Does splitting re-compress or lower page quality?',
        answer: 'No. Existing PDF pages are copied into new PDFs without re-rendering them.',
      },
      {
        question: 'When does Split PDF download a ZIP file?',
        answer: 'Whenever your split produces more than one output PDF, the files are bundled into a single ZIP download.',
      },
    ],
  },
  '/pdf/extract': {
    steps: [
      'Open a PDF to render thumbnails for every page.',
      'Click the pages you want to keep, or enter a selection range.',
      'Save the chosen pages as one PDF or separate files in a ZIP.',
    ],
    privacyLines: [
      'Thumbnails are rendered locally by pdf.js and pages are extracted by pdf-lib inside your browser.',
      'Your original document stays on your device from start to finish.',
    ],
    faqs: [
      {
        question: 'Can I extract non-adjacent pages into a single PDF?',
        answer: 'Yes. Select any combination of pages and export them together as one combined PDF.',
      },
      {
        question: 'Does extracting pages modify my original PDF?',
        answer: 'No. Your source file stays untouched and a new file is generated for download.',
      },
      {
        question: 'Why do thumbnails load gradually on large PDFs?',
        answer: 'Each page preview is rendered locally on your device CPU to avoid spiking browser memory.',
      },
    ],
  },
  '/pdf/rotate': {
    steps: [
      'Choose a PDF file to see previews of all its pages.',
      'Rotate individual pages left, right, or 180°, or use the top buttons to rotate every page at once.',
      'Click Save rotated PDF and download your file.',
    ],
    privacyLines: [
      'Page previews and rotations happen directly in your browser using pdf.js and pdf-lib.',
      'Your PDF never leaves your device or touches any server.',
    ],
    faqs: [
      {
        question: 'Can I rotate just one sideways page instead of the whole PDF?',
        answer: 'Yes. Each page card has its own left, right, and 180° buttons, or you can rotate all pages at once.',
      },
      {
        question: 'Does rotating pages lower the text or image quality?',
        answer: 'No. For standard unencrypted PDFs, rotation updates the PDF page orientation directly without re-rendering content.',
      },
      {
        question: 'Will my rotation stay saved when I open the PDF in another app?',
        answer: 'Yes. The new rotation angle is written permanently into the downloaded PDF.',
      },
    ],
  },
  '/pdf/delete-pages': {
    steps: [
      'Open a PDF file to preview every page.',
      'Click any page to mark it for removal, or type page numbers like "2, 5-7" to mark them quickly.',
      'Click Save PDF to download a clean copy without the deleted pages.',
    ],
    privacyLines: [
      'Thumbnails and page removal run locally in browser memory using pdf.js and pdf-lib.',
      'Your original document stays untouched on your device.',
    ],
    faqs: [
      {
        question: 'Does deleting pages change my original PDF file?',
        answer: 'No. Your original file stays untouched and you download a brand-new PDF containing only the pages you kept.',
      },
      {
        question: 'Can I undo a page I marked for deletion before saving?',
        answer: 'Yes. Click the page again (or click Keep all) anytime before saving to restore it.',
      },
      {
        question: 'Can I delete a range of pages like pages 4 to 8 at once?',
        answer: 'Yes. Enter "4-8" in the quick box and click Mark for removal, or click those pages directly.',
      },
    ],
  },
  '/pdf/reorder': {
    steps: [
      'Select a PDF to view page previews in their current order.',
      'Drag pages into new spots or use the arrow buttons to move them earlier or later.',
      'Click Save reordered PDF to download the updated file.',
    ],
    privacyLines: [
      'All previews and page reordering happen locally inside your browser.',
      'Nothing is uploaded or stored on any server.',
    ],
    faqs: [
      {
        question: 'Can I reorder pages on a phone or tablet without dragging?',
        answer: 'Yes. Every page card has tap-friendly Left and Right arrow buttons alongside drag-and-drop.',
      },
      {
        question: 'Does reordering change text clarity or links inside pages?',
        answer: 'No. Unencrypted PDF pages are copied in their new order without re-rendering.',
      },
      {
        question: 'Can I jump back to the original page order if I make a mistake?',
        answer: 'Yes. Click Reset order in the top bar at any time before downloading.',
      },
    ],
  },
  '/pdf/duplicate-pages': {
    steps: [
      'Open a PDF file to see previews of all pages.',
      'Click "+ Copy" on any page to insert a duplicate right after it (repeat as many times as needed).',
      'Click Save PDF to download the document with the added copies.',
    ],
    privacyLines: [
      'Page duplication is handled locally in browser memory using pdf-lib.',
      'Your files stay completely private on your device.',
    ],
    faqs: [
      {
        question: 'Can I make more than one copy of the same page?',
        answer: 'Yes. Click "+ Copy" as many times as you like to add multiple copies of any page.',
      },
      {
        question: 'Can I remove an extra copy if I clicked too many times?',
        answer: 'Yes. Click Remove on any duplicate page card, or click Reset to start over.',
      },
      {
        question: 'Does duplicating a page keep its original quality?',
        answer: 'Yes. Pages are copied directly with pdf-lib without reducing resolution.',
      },
    ],
  },
  '/pdf/reverse': {
    steps: [
      'Choose a PDF file from your device.',
      'Preview the flipped order where the last page becomes page 1.',
      'Click Reverse & save PDF to download the reversed document.',
    ],
    privacyLines: [
      'Page reversal runs locally in browser memory with pdf.js and pdf-lib.',
      'No document data is ever uploaded over the network.',
    ],
    faqs: [
      {
        question: 'When is reversing PDF pages useful?',
        answer: 'It is helpful when a scanner fed a stack of pages backwards so page 1 ended up at the end.',
      },
      {
        question: 'Can I check the page order before downloading?',
        answer: 'Yes. Page previews show each page’s new number alongside its original page number.',
      },
      {
        question: 'Does reversing change page orientation or rotation?',
        answer: 'No. Pages keep their original orientation; only the front-to-back page order is flipped.',
      },
    ],
  },
  '/pdf/editor': {
    steps: [
      'Load a PDF to view previews for all pages.',
      'Reorder, rotate, copy, delete, or reverse pages together in one view.',
      'Save and download the updated PDF.',
    ],
    privacyLines: [
      'Previews and edits run locally with pdf.js and pdf-lib inside your browser memory.',
      'Nothing is uploaded, saved on a server, or tracked.',
    ],
    faqs: [
      {
        question: 'Can I undo edits before downloading?',
        answer: 'You can keep adjusting pages or click Restore to reload the original order without touching your original file.',
      },
      {
        question: 'Are page rotations preserved in the downloaded PDF?',
        answer: 'Yes. Each page rotation is saved into the exported PDF using pdf-lib.',
      },
      {
        question: 'What if I only want to do one quick task like Rotate or Delete?',
        answer: 'You can open dedicated Rotate PDF, Delete PDF Pages, Reorder PDF Pages, Duplicate PDF Pages, or Reverse PDF Pages tools directly.',
      },
    ],
  },
  '/pdf/page-tools': {
    steps: [
      'Select a PDF file from your device.',
      'Enable blank page insertion (position and count) and/or A4 or Letter resizing.',
      'Click Apply and download the updated PDF.',
    ],
    privacyLines: [
      'Blank pages and resizing are applied locally in browser memory using pdf-lib.',
      'Your document never leaves your device.',
    ],
    faqs: [
      {
        question: 'Where can I insert blank pages?',
        answer: 'You can add 1 to 100 blank pages at the start, end, or before or after any specific page number.',
      },
      {
        question: 'Does resizing to A4 or Letter crop my pages?',
        answer: 'No. Existing pages are scaled proportionally and centered to fit inside the chosen target page size.',
      },
      {
        question: 'Can I insert blank pages and resize all pages at the same time?',
        answer: 'Yes. Both options can be enabled together and applied in a single pass.',
      },
    ],
  },
  '/pdf/images-to-pdf': {
    steps: [
      'Add one or more JPG, PNG, or WebP images.',
      'Drag to reorder images and choose page size, orientation, and margins.',
      'Build and download the resulting PDF.',
    ],
    privacyLines: [
      'Images are read locally in browser memory and embedded into a PDF with pdf-lib.',
      'Your photos never touch a remote server.',
    ],
    faqs: [
      {
        question: 'Which image formats are supported?',
        answer: 'JPG, PNG, and WebP images are supported directly in the browser.',
      },
      {
        question: 'Can each PDF page match the size of its image?',
        answer: 'Yes. Pick "Match image" for native dimensions, or pick A4 or Letter for uniform document pages.',
      },
      {
        question: 'Does image order affect the PDF page order?',
        answer: 'Yes. Pages appear in the exact order shown in your image list.',
      },
    ],
  },
  '/pdf/to-images': {
    steps: [
      'Open a PDF file from your device.',
      'Choose JPG, PNG, or WebP output format and a DPI resolution (72 to 300).',
      'Export the pages and download them individually or as a ZIP.',
    ],
    privacyLines: [
      'Each page is rendered onto a local HTML canvas by pdf.js inside your browser.',
      'Converted images remain in local memory until you save them.',
    ],
    faqs: [
      {
        question: 'Which image format should I choose?',
        answer: 'PNG preserves crisp edges and text, while JPG and WebP produce much smaller files.',
      },
      {
        question: 'Why does 300 DPI take longer or use more memory?',
        answer: 'Higher DPI multiplies canvas pixel dimensions, which requires more device memory per page.',
      },
      {
        question: 'How are multi-page exports packaged?',
        answer: 'Single-page exports download directly as an image; multi-page exports download as a ZIP archive.',
      },
    ],
  },
  '/pdf/metadata': {
    steps: [
      'Select a PDF to inspect its Title, Author, Subject, Keywords, Creator, and Producer fields.',
      'Edit any field or clear the standard metadata values.',
      'Save and download the updated PDF.',
    ],
    privacyLines: [
      'Document metadata is read and updated locally in browser memory via pdf-lib.',
      'Neither your PDF content nor its metadata is uploaded.',
    ],
    faqs: [
      {
        question: 'Does clearing fields remove every piece of metadata in the PDF?',
        answer: 'No. Standard document info fields are cleared, but custom XMP streams or embedded objects may remain.',
      },
      {
        question: 'Are the pages or text inside my PDF changed?',
        answer: 'No. Only the standard PDF metadata fields are modified when saving.',
      },
      {
        question: 'Can I view metadata without saving a new file?',
        answer: 'Yes. Dropping a PDF immediately shows the current values on screen.',
      },
    ],
  },
  '/pdf/watermark': {
    steps: [
      'Load a PDF file and choose all pages or a custom page range.',
      'Customize your text watermark, page numbers, or both.',
      'Click Apply and download the stamped PDF.',
    ],
    privacyLines: [
      'Watermarks and page numbers are drawn locally onto pages using pdf-lib.',
      'Your file stays inside your browser memory the entire time.',
    ],
    faqs: [
      {
        question: 'Can I add page numbers without a watermark?',
        answer: 'Yes. Toggle the text watermark off and keep page numbers enabled.',
      },
      {
        question: 'Can I skip cover pages when stamping?',
        answer: 'Yes. Switch Pages to update to Custom range and list only the pages you want stamped.',
      },
      {
        question: 'What page number formats are available?',
        answer: 'You can choose plain numbers (1), "Page 1", "1 / N", or "Page 1 of N" with a custom starting number.',
      },
    ],
  },
  '/pdf/text-to-pdf': {
    steps: [
      'Type or paste text, or load a plain .txt file.',
      'Select page size (A4 or Letter), font size, and page margins.',
      'Click Create PDF and download your document.',
    ],
    privacyLines: [
      'Text layout and pagination run locally in browser memory using pdf-lib.',
      'Your notes and text files are never uploaded anywhere.',
    ],
    faqs: [
      {
        question: 'Does long text wrap across multiple pages automatically?',
        answer: 'Yes. Lines wrap to fit the chosen page width and flow onto new pages automatically.',
      },
      {
        question: 'Can I upload a .txt file instead of pasting?',
        answer: 'Yes. You can load a local .txt file directly into the editor before generating the PDF.',
      },
      {
        question: 'Which characters are supported?',
        answer: 'Standard PDF built-in Helvetica (WinAnsi) characters are supported cleanly.',
      },
    ],
  },
  '/pdf/to-text': {
    steps: [
      'Select a PDF file from your device.',
      'Choose whether to include page header separators.',
      'Extract text, then copy it or download it as a .txt file.',
    ],
    privacyLines: [
      'Text items are read locally in browser memory with pdf.js.',
      'No document text is sent to any server.',
    ],
    faqs: [
      {
        question: 'Why did my PDF return no selectable text?',
        answer: 'Scanned PDFs store pages as images rather than text. Use Scanned PDF to Text (OCR) for those files.',
      },
      {
        question: 'Can I turn off the page separator headers?',
        answer: 'Yes. Toggle page headers off before copying or downloading the .txt output.',
      },
      {
        question: 'Does this tool use OCR?',
        answer: 'No. PDF to Text extracts embedded selectable text quickly without running OCR.',
      },
    ],
  },
  '/pdf/compress': {
    steps: [
      'Open a PDF file on your device.',
      'Pick a target DPI and JPEG quality, noting that text becomes non-selectable.',
      'Compress pages one at a time and compare before and after file sizes.',
    ],
    privacyLines: [
      'Each page is rendered on a local canvas and rebuilt with pdf-lib inside your browser.',
      'Your PDF never leaves your device.',
    ],
    faqs: [
      {
        question: 'Why does text become non-selectable after compression?',
        answer: 'Pages are re-rendered as JPEG images to reduce size, which flattens selectable text into pixels.',
      },
      {
        question: 'What if the compressed PDF ends up larger than the original?',
        answer: 'The tool shows both sizes, warns you if the new file is larger, and offers a download button for the original file.',
      },
      {
        question: 'Why are pages processed one by one?',
        answer: 'Processing sequentially keeps browser memory usage lower on large documents.',
      },
    ],
  },
  '/pdf/ocr': {
    steps: [
      'Select a scanned PDF and choose a render DPI (150, 200, or 300).',
      'Click Run OCR to render and recognize each page one at a time.',
      'Copy the combined text or download it as a .txt file.',
    ],
    privacyLines: [
      'Pages render with pdf.js and run through local bundled Tesseract.js files in a Web Worker.',
      'No page images, OCR data, or recognized text are sent to external servers or CDNs.',
    ],
    faqs: [
      {
        question: 'Which languages does OCR support on this site?',
        answer: 'This tool runs English OCR. Dedicated Hindi PDF OCR and Marathi PDF OCR tools are available separately under PDF Tools.',
      },
      {
        question: 'Can I stop a long OCR job partway through?',
        answer: 'Yes. Click Cancel at any time to terminate the OCR worker.',
      },
      {
        question: 'Can I cache the OCR files for offline use?',
        answer: 'Yes. Click "Make OCR available offline" on the page to store the local worker, WASM cores, and language data in browser cache.',
      },
    ],
  },
  '/pdf/hindi-ocr': {
    steps: [
      'Select a scanned PDF containing Hindi (Devanagari) text and choose a render DPI (150, 200, or 300).',
      'Click Run OCR to render and recognize each page one at a time locally.',
      'Copy the extracted Hindi text or download it as a .txt file.',
    ],
    privacyLines: [
      'Pages render with pdf.js and run through local bundled Tesseract.js worker, WASM cores, and Hindi trained data (~1.4 MB).',
      'No PDF pages, language files, or extracted Hindi text leave your browser or contact external CDNs.',
    ],
    faqs: [
      {
        question: 'Does Hindi PDF OCR upload my PDF or recognized text?',
        answer: 'No. Connect to the internet the first time you use this tool so your browser can load the local Hindi OCR data from this host—your files are never uploaded.',
      },
      {
        question: 'What DPI should I pick for Hindi Devanagari text?',
        answer: '200 DPI works well for most clear scans. Switch to 300 DPI for small print, faint ink, or dense Devanagari matras.',
      },
      {
        question: 'Looking for English or Marathi PDF OCR instead?',
        answer: 'Dedicated Scanned PDF to Text (English) and Marathi PDF OCR tools are available separately under PDF Tools.',
      },
    ],
  },
  '/pdf/marathi-ocr': {
    steps: [
      'Select a scanned PDF containing Marathi (Devanagari) text and choose a render DPI (150, 200, or 300).',
      'Click Run OCR to render and recognize each page one at a time locally.',
      'Copy the extracted Marathi text or download it as a .txt file.',
    ],
    privacyLines: [
      'Pages render with pdf.js and run through local bundled Tesseract.js worker, WASM cores, and Marathi trained data (~1.9 MB).',
      'No PDF pages, language files, or extracted Marathi text leave your browser or contact external CDNs.',
    ],
    faqs: [
      {
        question: 'Does Marathi PDF OCR upload my PDF or recognized text?',
        answer: 'No. Connect to the internet the first time you use this tool so your browser can load the local Marathi OCR data from this host—your files are never uploaded.',
      },
      {
        question: 'What DPI should I pick for Marathi Devanagari documents?',
        answer: '200 DPI works well for clean scans. Use 300 DPI if the scan has small letters, dense Devanagari conjuncts, or low contrast.',
      },
      {
        question: 'Looking for English or Hindi PDF OCR instead?',
        answer: 'Dedicated Scanned PDF to Text (English) and Hindi PDF OCR tools are available separately under PDF Tools.',
      },
    ],
  },
  '/convert/word-to-pdf': {
    steps: [
      'Select a .docx Word document from your device.',
      'Adjust page size (A4 or Letter), margins, body text size, and output filename if needed.',
      'Click Convert to PDF and download your finished PDF file.',
    ],
    privacyLines: [
      'The .docx file is parsed with mammoth.js and rendered into a PDF with pdf-lib directly inside your browser.',
      'No document text, tables, or images leave your device.',
    ],
    faqs: [
      {
        question: 'What Word formatting is supported?',
        answer: 'Headings, paragraphs (bold, italic, underline, links, code), bulleted and numbered lists, tables, and embedded PNG/JPG/WebP/GIF images are converted. Basic conversion; complex layouts such as floating text boxes, columns, headers, footers, or custom fonts may differ.',
      },
      {
        question: 'Are older .doc files supported?',
        answer: 'No. Only modern .docx files are supported locally in the browser. Re-save older .doc files as .docx in Word or LibreOffice first.',
      },
      {
        question: 'Does this upload my Word document to a server?',
        answer: 'No. Both mammoth.js and pdf-lib run inside your browser memory after loading dynamically when you convert.',
      },
    ],
  },
  '/convert/markdown-to-pdf': {
    steps: [
      'Paste Markdown directly into the editor or upload a .md / .markdown file.',
      'Check the live preview and choose page size (A4 or Letter), margins, body font size, and page numbers.',
      'Click Export PDF to generate and download your PDF locally with pdf-lib.',
    ],
    privacyLines: [
      'Markdown is parsed safely into structured elements and exported with pdf-lib directly inside your browser.',
      'Your notes and .md files never leave your device or touch a server.',
    ],
    faqs: [
      {
        question: 'Which Markdown syntax is supported?',
        answer: 'Basic layout is supported: headings (H1–H6), paragraphs, bold, italic, bold italic, ordered and unordered lists, inline code, fenced code blocks, blockquotes, horizontal rules, and clickable links (http/https/mailto).',
      },
      {
        question: 'Are tables, images, or raw HTML converted?',
        answer: 'No. To keep processing fast, safe, and lightweight, raw HTML and complex extensions like tables or math blocks are not rendered in the basic layout.',
      },
      {
        question: 'Are links clickable in the exported PDF?',
        answer: 'Yes. Valid http, https, and mailto links are exported with clickable PDF link annotations.',
      },
    ],
  },
  '/convert/pdf-to-word': {
    steps: [
      'Choose a PDF file from your device.',
      'Wait for selectable text to be extracted locally and adjust page break or filename options if needed.',
      'Click Download .docx to save the Word document.',
    ],
    privacyLines: [
      'Text is read using pdf.js and packaged into a .docx file with the docx library inside your browser memory.',
      'No PDF pages, text, or Word files are uploaded anywhere.',
    ],
    faqs: [
      {
        question: 'Does PDF to Word keep images, columns, or original layout?',
        answer: 'No. Text only; layout and images are not preserved. Paragraphs are saved cleanly so you can edit or reformat them in Word.',
      },
      {
        question: 'Why did my scanned PDF produce no text?',
        answer: 'Scanned PDFs have no embedded text layer—they store page pictures. Use Scanned PDF to Text (English), Hindi PDF OCR, or Marathi PDF OCR to read text from scans.',
      },
      {
        question: 'Does it work with password-protected PDFs?',
        answer: 'Yes. If a PDF is locked, you will be prompted for the password so it can be unlocked locally in memory.',
      },
    ],
  },
  '/pdf/sign': {
    steps: [
      'Choose a PDF file and navigate to the page you want to sign.',
      'Draw your signature on the touch-friendly pad (and add typed text or today’s date if needed), then place them on the page.',
      'Drag to position, resize using the corner handle or slider, and click Save signed PDF.',
    ],
    privacyLines: [
      'Page previews render with pdf.js and signatures, text, and dates are embedded with pdf-lib inside your browser memory.',
      'Your signature and PDF never leave your device or touch any server.',
    ],
    faqs: [
      {
        question: 'Does Sign PDF work on phones and tablets?',
        answer: 'Yes. The signature pad and placement overlay use touch-friendly pointer events that prevent accidental scrolling while you draw or drag.',
      },
      {
        question: 'Is this a cryptographic digital certificate signature?',
        answer: 'No. It places a visual image of your signature along with optional typed text or date directly onto the PDF page—ideal for everyday forms and approvals.',
      },
      {
        question: 'Can I sign multiple pages in the same PDF?',
        answer: 'Yes. Use the Next and Previous page buttons to move between pages and place signatures, text, or dates on as many pages as you need before saving.',
      },
    ],
  },
  '/qr/qr-generator': {
    steps: [
      'Type text or paste a URL into the content field to render a live QR preview.',
      'Customize output size, foreground/background colors, quiet-zone margin, and error correction level.',
      'Click Download PNG to save the QR code image directly to your device.',
    ],
    privacyLines: [
      'QR codes are generated locally with the qrcode library inside your browser memory.',
      'Nothing you type or encode is sent to any server or wrapped in tracking redirects.',
    ],
    faqs: [
      {
        question: 'Do generated QR codes expire?',
        answer: 'No. They encode your exact text or URL directly with no tracking redirects or external services.',
      },
      {
        question: 'What size and error correction level should I choose?',
        answer: '512 px and level M (15%) work well for most screens and printouts. Choose 1024 px or level H (30%) for larger prints or codes that might get partially smudged.',
      },
      {
        question: 'Can I scan a QR code I already have?',
        answer: 'Yes. Open the QR Code Reader tool to decode codes from an image upload or your device camera.',
      },
    ],
  },
  '/qr/qr-reader': {
    steps: [
      'Upload an image containing a QR code, or switch to Camera scan to use your device camera.',
      'Wait for the browser BarcodeDetector API to decode the QR code locally on your device.',
      'Copy the decoded text or open the URL directly.',
    ],
    privacyLines: [
      'Image uploads and live camera frames are processed entirely on-device via BarcodeDetector.',
      'No photos or camera video ever leave your browser or touch a server.',
    ],
    faqs: [
      {
        question: 'Why is the QR scanner unavailable in my browser?',
        answer: 'The reader uses the built-in browser BarcodeDetector API, which is not supported in every browser (such as desktop Firefox). Try Chrome, Edge, or Safari on a supported device.',
      },
      {
        question: 'Are camera frames recorded or uploaded?',
        answer: 'No. Frames are scanned directly in browser memory and discarded immediately when you stop the camera or leave the page.',
      },
      {
        question: 'Need to create a QR code instead?',
        answer: 'Use the separate QR Code Generator tool to turn text or links into downloadable PNG QR codes.',
      },
    ],
  },
  '/qr/upi-qr': {
    steps: [
      'Enter the payee UPI ID (such as name@okaxis) and payee name.',
      'Optionally enter a fixed amount in INR or a short payment note.',
      'Scan the preview once with a UPI app to confirm the payee name and UPI ID, then click Download PNG.',
    ],
    privacyLines: [
      'The UPI link and QR image are built locally inside your browser using the qrcode library.',
      'Check the UPI ID carefully before printing or sharing. We do not process payments, verify accounts, or store any details.',
    ],
    faqs: [
      {
        question: 'Does Private Toolkit process or track UPI payments?',
        answer: 'No. This tool only encodes a standard upi://pay link into a static PNG QR image. All payments happen directly between the payer’s UPI app and their bank.',
      },
      {
        question: 'What if I leave the amount field blank?',
        answer: 'When left blank, the payer can type any amount in their UPI app after scanning—useful for shops or donations.',
      },
      {
        question: 'Why should I test-scan before printing?',
        answer: 'A single typo in the UPI ID can send money to the wrong account or cause errors. Always verify the encoded data and test-scan once before sharing or printing.',
      },
    ],
  },
  '/qr/wifi-qr': {
    steps: [
      'Enter your Wi-Fi network name (SSID) exactly as it appears on devices (case-sensitive).',
      'Choose the security type (WPA/WPA2/WPA3, WEP, or None) and enter the password if needed.',
      'Tick Hidden network if your router does not broadcast its name, then click Download PNG.',
    ],
    privacyLines: [
      'Your Wi-Fi password is encoded inside browser memory and is never uploaded or stored anywhere.',
      'Anyone who scans the generated QR code can view the password, so share it only with trusted guests.',
    ],
    faqs: [
      {
        question: 'Which security option should I pick?',
        answer: 'Most home and office routers use WPA/WPA2/WPA3. Choose WEP only for legacy routers or None for open public networks.',
      },
      {
        question: 'Do special characters in Wi-Fi passwords work?',
        answer: 'Yes. Backslashes, semicolons, commas, colons, and quotes are automatically escaped using the standard Wi-Fi QR format.',
      },
      {
        question: 'Will it work on both Android and iPhone?',
        answer: 'Yes. Modern Android and iPhone camera apps recognize standard WIFI: QR codes and prompt to join the network automatically.',
      },
    ],
  },
  '/qr/contact-qr': {
    steps: [
      'Enter the full name and any optional phone number, email address, or postal address.',
      'Customize the PNG size, error correction level, quiet margin, or colors if needed.',
      'Click Download PNG to save your vCard contact QR code for business cards, badges, or email signatures.',
    ],
    privacyLines: [
      'Your contact details are formatted into a vCard 3.0 payload locally inside your browser.',
      'Nothing you type is sent to a server, stored online, or wrapped in tracking redirects.',
    ],
    faqs: [
      {
        question: 'What format does the Contact QR code use?',
        answer: 'It uses the standard vCard 3.0 format, which Android and iPhone cameras open directly as a “Save contact” prompt.',
      },
      {
        question: 'Do I have to fill in every field?',
        answer: 'No. Only the full name is required—empty phone, email, or address fields are omitted so the QR code stays simple and easy to scan.',
      },
      {
        question: 'Why does the QR pattern look dense with a long address?',
        answer: 'More text adds more squares. Choose a larger PNG size (512–1024 px) and keep strong foreground/background contrast for reliable scanning.',
      },
    ],
  },
  '/qr/barcode-generator': {
    steps: [
      'Choose Code 128 (for general ASCII text/IDs) or EAN-13 (13-digit numeric barcode).',
      'Enter your value—EAN-13 validates the 13th check digit automatically and offers a one-click fix if needed.',
      'Adjust bar width, height, quiet margin, or colors, then click Download PNG or Download SVG.',
    ],
    privacyLines: [
      'Barcodes are rendered locally inside your browser using a dynamically loaded JsBarcode module.',
      'No codes or downloads are uploaded, stored, or tracked anywhere.',
    ],
    faqs: [
      {
        question: 'Does generating an EAN-13 barcode register my product for retail?',
        answer: 'No. A barcode printed here does not give you a registered retail product number (GS1). Official retail numbers must be licensed from GS1.',
      },
      {
        question: 'How is the EAN-13 check digit validated?',
        answer: 'It applies the standard Modulo-10 check over the first 12 digits (alternating weights 1 and 3). If the 13th digit does not match, a one-click fix shows the correct digit.',
      },
      {
        question: 'Should I download PNG or SVG for printing?',
        answer: 'SVG stays razor-sharp at any print size and is best for labels or PDFs. PNG is convenient for quick sharing or pasting into documents. Scanning always depends on print quality and contrast.',
      },
    ],
  },
  '/utilities/zip': {
    steps: [
      'Choose Create ZIP to drop multiple files, pick a filename and compression mode, click Create ZIP, and download the archive.',
      'Choose Open ZIP to select an unencrypted .zip file and inspect all files inside it.',
      'Click Download next to any file inside the archive to save it to your device.',
    ],
    privacyLines: [
      'ZIP creation and extraction run entirely inside browser memory using JSZip.',
      'Password-protected or encrypted ZIPs are not supported, and no files are ever uploaded.',
    ],
    faqs: [
      {
        question: 'Are password-protected ZIP files supported?',
        answer: 'No. JSZip only supports unencrypted standard ZIP archives, so password-protected ZIPs cannot be created or extracted here.',
      },
      {
        question: 'What happens if two added files have the same name?',
        answer: 'Duplicate names are automatically numbered (for example, file (2).pdf) so no file silently overwrites another.',
      },
      {
        question: 'Are there file size limits?',
        answer: 'There is no server limit, but very large files or archives depend on your browser and device memory (especially on phones).',
      },
    ],
  },
  '/utilities/word-counter': {
    steps: [
      'Paste or type your text into the box to see live counts for words, characters, sentences, paragraphs, lines, and reading time.',
      'Use UPPERCASE, lowercase, Title Case, or Clean extra spaces to format the text in place.',
      'Check the Common form limits cards to see how many characters or words remain (or if you are over the limit), then click Copy text.',
    ],
    privacyLines: [
      'Counting, case conversion, and space cleanup run strictly inside your browser memory.',
      'Your text is never saved, logged, or sent to any server.',
    ],
    faqs: [
      {
        question: 'What does Clean extra spaces do?',
        answer: 'It trims spaces at the start and end of lines, collapses repeated spaces or tabs into a single space, and reduces extra blank lines to at most one.',
      },
      {
        question: 'Does Title Case leave small words lowercase?',
        answer: 'Yes. Short articles, conjunctions, and prepositions like “a”, “the”, “and”, “of”, and “in” stay lowercase unless they are the first word.',
      },
      {
        question: 'Can I count Hindi, Marathi, or other Unicode text?',
        answer: 'Yes. Word, character, line, and sentence counting (including the Devanagari danda “।”) work directly on Unicode text in your browser.',
      },
    ],
  },
  '/private/password-generator': {
    steps: [
      'Choose Random password or Passphrase mode.',
      'Adjust length or word count, toggle symbols/options, and click New to regenerate anytime.',
      'Click Copy to place the result on your clipboard and paste it directly into your password manager or signup form.',
    ],
    privacyLines: [
      'Passwords are made in browser memory using crypto.getRandomValues and are never saved, logged, or sent anywhere.',
      'No browser storage, cookies, or network requests are used to hold generated passwords.',
    ],
    faqs: [
      {
        question: 'Why use crypto.getRandomValues instead of Math.random()?',
        answer: 'crypto.getRandomValues provides cryptographically strong randomness from your operating system, using unbiased rejection sampling so every character or word is equally likely.',
      },
      {
        question: 'Should I choose a random password or a passphrase?',
        answer: 'Random passwords with 16+ characters are ideal for password managers. Passphrases (5+ words) are easier to type and remember for device logins or master passwords.',
      },
      {
        question: 'Are generated passwords stored anywhere when I close the tab?',
        answer: 'No. They live only in temporary page memory and disappear as soon as you refresh, close the tab, or generate a new one.',
      },
    ],
  },
  '/private/sha256': {
    steps: [
      'Choose File to pick any file from your device, or switch to Text and paste your text.',
      'Copy the computed 64-character SHA-256 hash (toggle Uppercase if needed).',
      'Optionally paste an expected hash to see instantly whether it shows “Match” or “Does not match”.',
    ],
    privacyLines: [
      'Hashing runs strictly inside your browser memory using Web Crypto (crypto.subtle.digest).',
      'No files, text, or hashes are uploaded, stored, or sent anywhere. A match is meaningful only if the expected hash came from a trusted source.',
    ],
    faqs: [
      {
        question: 'Why does a large file sometimes fail on a phone?',
        answer: 'The browser reads the file into memory at once to pass it to crypto.subtle.digest. Very large files can hit memory limits on mobile devices.',
      },
      {
        question: 'Does letter case matter when verifying an expected hash?',
        answer: 'No. Comparison trims surrounding spaces and ignores uppercase vs. lowercase letters.',
      },
      {
        question: 'Can a SHA-256 match prove a file is safe on its own?',
        answer: 'Only if the expected hash came from a trusted source (for example, an official download page over HTTPS). Comparing against an untrusted hash proves nothing.',
      },
    ],
  },
  '/utilities/base64': {
    steps: [
      'Pick Text (UTF-8) to encode or decode text (English, Hindi, Marathi, or emoji), or switch to File / Image.',
      'Toggle URL-safe if you need - and _ instead of + and / without trailing = padding.',
      'Copy the Base64 result, swap direction in place, or download the decoded file directly.',
    ],
    privacyLines: [
      'All encoding and decoding happen inside your browser memory with zero network calls.',
      'Base64 is not encryption—anyone can decode it immediately, so never use it to hide passwords or secrets.',
    ],
    faqs: [
      {
        question: 'Does Base64 encoding here support Hindi and Marathi text?',
        answer: 'Yes. Text is encoded and decoded as UTF-8 bytes with TextEncoder and TextDecoder, so Devanagari scripts and emoji round-trip cleanly.',
      },
      {
        question: 'What is URL-safe Base64?',
        answer: 'It replaces + with -, replaces / with _, and strips trailing = padding so the string can safely sit inside URLs or filenames.',
      },
      {
        question: 'Is Base64 safe for protecting passwords or private documents?',
        answer: 'No. Base64 is only a text representation of binary data, not encryption. It provides zero secrecy.',
      },
    ],
  },
  '/private/clean-url': {
    steps: [
      'Paste any link into the box—it is parsed purely as text in your browser.',
      'Review the Removed and Kept lists, and check Keep next to any tracking parameter you want to preserve.',
      'Click Copy to copy the cleaned link without ever opening or fetching it.',
    ],
    privacyLines: [
      'Everything runs strictly as text parsing in browser memory—this tool never opens, previews, or fetches the link.',
      'Shortened links (like bit.ly) cannot be unwrapped without a network request, so they are not supported.',
    ],
    faqs: [
      {
        question: 'Which tracking parameters are removed?',
        answer: 'All utm_* parameters plus common click and campaign trackers such as fbclid, gclid, gclsrc, dclid, gbraid, wbraid, msclkid, igshid, igsh, mc_cid, mc_eid, yclid, ttclid, twclid, li_fat_id, si, srsltid, and similar tags.',
      },
      {
        question: 'Why are shortened links like bit.ly not unwrapped?',
        answer: 'Unwrapping a short link requires contacting the shortening service over the network, which breaks our no-network-request privacy model.',
      },
      {
        question: 'What if removing a parameter breaks a link?',
        answer: 'Use the Keep checkbox beside any removed parameter to immediately restore it in the cleaned URL.',
      },
    ],
  },
  '/utilities/age-calculator': {
    steps: [
      'Select your Date of birth and adjust the “Age as on” cutoff date (defaults to today).',
      'Read your exact age in years, months, and days—plus total months, weeks, and days.',
      'Optionally enter minimum and maximum age limits (in years) to check exam or job form eligibility.',
    ],
    privacyLines: [
      'All date calculations run strictly in your browser memory—no birth dates are saved or sent anywhere.',
      'Always check the official notification for exact cutoff and relaxation rules.',
    ],
    faqs: [
      {
        question: 'How are leap years and 29 February birthdays handled?',
        answer: 'Calculations use exact calendar days per month and year (including 29 days in leap-year Februarys) without timezone drift.',
      },
      {
        question: 'Does the maximum age check allow exact cutoff birthdays?',
        answer: 'Yes. Exact equality (for example, 30 years, 0 months, 0 days for a maximum of 30) passes, while 30 years and 1 day is flagged as above maximum.',
      },
      {
        question: 'Can I rely on this alone for a competitive exam or job application?',
        answer: 'No. Always check the official notification, since cutoff dates, leap-day handling, and category age relaxations vary by organization.',
      },
    ],
  },
  '/utilities/json-formatter': {
    steps: [
      'Paste JSON into the input box to validate it live with JSON.parse.',
      'Choose an indent size (2 spaces, 4 spaces, or Tab) and optionally check Sort keys (A–Z).',
      'Click Format or Minify, then Copy or Download .json.',
    ],
    privacyLines: [
      'JSON parsing, formatting, minifying, and key sorting run strictly in browser memory using JSON.parse only (never eval).',
      'No JSON payloads are saved, logged, or sent over the network.',
    ],
    faqs: [
      {
        question: 'Does this tool use eval() to parse JSON?',
        answer: 'No. It uses the browser’s native JSON.parse() exclusively, so pasted input is never executed as JavaScript.',
      },
      {
        question: 'Does sorting keys change array order?',
        answer: 'No. Only object keys are sorted alphabetically (recursively); array item order is preserved exactly.',
      },
      {
        question: 'How does it locate syntax errors?',
        answer: 'It reads the engine’s reported line/column or character position and displays the exact line number, column number, and offending line snippet.',
      },
    ],
  },
  '/utilities/diff-checker': {
    steps: [
      'Paste the original text and the modified text into the two boxes (stacked on mobile, side by side on wider screens).',
      'Toggle Ignore case or Ignore whitespace if you only want to spot content changes.',
      'Review the summary counts, added/removed lines, and inline highlighted word differences.',
    ],
    privacyLines: [
      'All diff comparisons run strictly inside your browser memory using a lightweight built-in diff algorithm.',
      'Your text is never uploaded, stored, or sent anywhere.',
    ],
    faqs: [
      {
        question: 'Does Diff Checker highlight word changes inside modified lines?',
        answer: 'Yes. Consecutive removed and added lines are paired up to run a word-level diff that highlights only the changed words.',
      },
      {
        question: 'What happens when I paste very large texts?',
        answer: 'To avoid freezing mobile browsers, inputs above the dynamic-programming threshold automatically switch to a fast linear line-by-line comparison.',
      },
      {
        question: 'Does ignoring case or whitespace change the displayed text?',
        answer: 'No. Original casing and spacing stay visible in the output; the toggles affect comparison only.',
      },
    ],
  },
  '/pdf/crop': {
    steps: [
      'Choose a PDF file to display a page thumbnail (use Previous/Next to preview any page).',
      'Drag the crop box or its corner/edge handles—or click a trim preset—and check the live before-and-after preview.',
      'Choose All pages or enter a page range (like 1-3, 5), then click Crop PDF to save.',
    ],
    privacyLines: [
      'Thumbnails render with pdf.js and page cropping applies pdf-lib setCropBox directly inside your browser.',
      'Your PDF never leaves your device or touches any server.',
    ],
    faqs: [
      {
        question: 'Does cropping lower the text or image quality?',
        answer: 'No. Setting the PDF CropBox keeps all original vector text and images at full sharpness without re-rendering.',
      },
      {
        question: 'Does cropping permanently erase hidden content outside the box?',
        answer: 'No. Standard PDF CropBox hides margins visually, so content outside the box can still exist inside the file. Do not rely on cropping alone to redact sensitive information.',
      },
      {
        question: 'Can I crop only specific pages?',
        answer: 'Yes. Switch "Apply crop to" from All pages to Page range and enter pages like "1-3, 5".',
      },
    ],
  },
  '/pdf/redact': {
    steps: [
      'Choose a PDF file and navigate to the page containing sensitive information.',
      'Drag directly on the page to draw solid black redaction boxes (tap Undo or Remove selected to adjust).',
      'Click Export redacted PDF—redacted pages are re-rendered with boxes burned in, while links, comments, and unflattened form fields are stripped from copied pages (pages with filled form values are rendered as images so those values stay visible).',
    ],
    privacyLines: [
      'Pages are re-rendered locally using pdf.js and reassembled with pdf-lib in browser memory—zero uploads.',
      'Text underneath black boxes on redacted pages is destroyed from the rendered image, and page annotations/links are stripped from copied pages so hidden pages cannot be referenced.',
    ],
    faqs: [
      {
        question: 'Can someone copy or recover the text behind the black boxes?',
        answer: 'No. On redacted pages, the tool re-renders the entire page as an image with the black boxes burned into the pixels, so the original text layer is completely removed.',
      },
      {
        question: 'Why is text no longer selectable on redacted pages?',
        answer: 'Flattening redacted pages to images is required to guarantee the hidden text is permanently gone. Pages without redaction boxes keep selectable text unless they have filled form values (which are flattened to images so values do not disappear), and links, comments, and unflattened form fields are removed for privacy.',
      },
      {
        question: 'Are PDFs processed safely on phones?',
        answer: 'Yes. Redacted pages are rendered and released strictly one page at a time to keep browser memory usage low.',
      },
    ],
  },
  '/pdf/unlock': {
    steps: [
      'Select a password-protected PDF file you own from your device.',
      'Enter the PDF password (user or owner password).',
      'Click Unlock PDF to decrypt it locally and download the unlocked copy.',
    ],
    privacyLines: [
      'Decryption runs inside your browser using a locally bundled qpdf-wasm binary with zero CDN or server calls.',
      'Your password is only used in memory during decryption, cleared automatically afterward, and never stored or logged.',
    ],
    faqs: [
      {
        question: 'Does unlocking keep text selectable and original quality?',
        answer: 'Yes. Unlike image-based fallbacks, qpdf-wasm performs lossless PDF decryption so fonts, links, vectors, and selectable text are preserved.',
      },
      {
        question: 'Can Unlock PDF crack a PDF if I forgot the password?',
        answer: 'No. This tool only removes encryption from PDFs you already own and have the correct password for.',
      },
      {
        question: 'Is my password stored, logged, or sent over the network?',
        answer: 'No. Console output from qpdf is suppressed during decryption, nothing is written to storage, and the input is cleared right after unlocking succeeds.',
      },
    ],
  },
};
