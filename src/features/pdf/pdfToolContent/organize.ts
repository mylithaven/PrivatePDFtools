import type { ToolGuideContent } from './types';

export const ORGANIZE_PDF_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  "/pdf/merge": {
    steps: [
      "Drop two or more PDF files into the picker.",
      "Drag files or use the arrow buttons to set the exact order.",
      "Click Merge PDFs and download the combined document.",
    ],
    privacyLines: [
      "Pages are combined locally in your browser memory using pdf-lib, with zero file uploads.",
      "Removing files, resetting the tool, or closing the tab clears your PDFs from memory.",
    ],
    faqs: [
      {
        question: "Can I reorder pages or files before merging?",
        answer: "You can reorder the PDF files in the list before merging. To reorder individual pages afterward, open the result in Page Editor.",
      },
      {
        question: "What happens if one of my PDFs is password-protected?",
        answer: "You will be prompted for the password so the tool can unlock that file in memory on your device.",
      },
      {
        question: "Is there a file size limit?",
        answer: "There is no server limit, but browser memory limits apply. Warnings appear above 50 MB per file or 200 MB total.",
      },
    ],
  },
  "/pdf/split": {
    steps: [
      "Choose a PDF file from your device.",
      "Pick custom page ranges or choose to split every page into its own PDF.",
      "Download the split PDF or a ZIP archive containing all generated files.",
    ],
    privacyLines: [
      "Your PDF is split directly in browser memory using pdf-lib and packaged with JSZip.",
      "No document pages or extracted ranges are sent over the network.",
    ],
    faqs: [
      {
        question: "How should I write custom page ranges?",
        answer: "Use commas and hyphens, such as \"1-3, 5, 8-10\". Each range can be saved as its own file.",
      },
      {
        question: "Does splitting re-compress or lower page quality?",
        answer: "No. Existing PDF pages are copied into new PDFs without re-rendering them.",
      },
      {
        question: "When does Split PDF download a ZIP file?",
        answer: "Whenever your split produces more than one output PDF, the files are bundled into a single ZIP download.",
      },
    ],
  },
  "/pdf/extract": {
    steps: [
      "Open a PDF to render thumbnails for every page.",
      "Click the pages you want to keep, or enter a selection range.",
      "Save the chosen pages as one PDF or separate files in a ZIP.",
    ],
    privacyLines: [
      "Thumbnails are rendered locally by pdf.js and pages are extracted by pdf-lib inside your browser.",
      "Your original document stays on your device from start to finish.",
    ],
    faqs: [
      {
        question: "Can I extract non-adjacent pages into a single PDF?",
        answer: "Yes. Select any combination of pages and export them together as one combined PDF.",
      },
      {
        question: "Does extracting pages modify my original PDF?",
        answer: "No. Your source file stays untouched and a new file is generated for download.",
      },
      {
        question: "Why do thumbnails load gradually on large PDFs?",
        answer: "Each page preview is rendered locally on your device CPU to avoid spiking browser memory.",
      },
    ],
  },
  "/pdf/rotate": {
    steps: [
      "Choose a PDF file to see previews of all its pages.",
      "Rotate individual pages left, right, or 180°, or use the top buttons to rotate every page at once.",
      "Click Save rotated PDF and download your file.",
    ],
    privacyLines: [
      "Page previews and rotations happen directly in your browser using pdf.js and pdf-lib.",
      "Your PDF never leaves your device or touches any server.",
    ],
    faqs: [
      {
        question: "Can I rotate just one sideways page instead of the whole PDF?",
        answer: "Yes. Each page card has its own left, right, and 180° buttons, or you can rotate all pages at once.",
      },
      {
        question: "Does rotating pages lower the text or image quality?",
        answer: "No. For standard unencrypted PDFs, rotation updates the PDF page orientation directly without re-rendering content.",
      },
      {
        question: "Will my rotation stay saved when I open the PDF in another app?",
        answer: "Yes. The new rotation angle is written permanently into the downloaded PDF.",
      },
    ],
  },
  "/pdf/delete-pages": {
    steps: [
      "Open a PDF file to preview every page.",
      "Click any page to mark it for removal, or type page numbers like \"2, 5-7\" to mark them quickly.",
      "Click Save PDF to download a clean copy without the deleted pages.",
    ],
    privacyLines: [
      "Thumbnails and page removal run locally in browser memory using pdf.js and pdf-lib.",
      "Your original document stays untouched on your device.",
    ],
    faqs: [
      {
        question: "Does deleting pages change my original PDF file?",
        answer: "No. Your original file stays untouched and you download a brand-new PDF containing only the pages you kept.",
      },
      {
        question: "Can I undo a page I marked for deletion before saving?",
        answer: "Yes. Click the page again (or click Keep all) anytime before saving to restore it.",
      },
      {
        question: "Can I delete a range of pages like pages 4 to 8 at once?",
        answer: "Yes. Enter \"4-8\" in the quick box and click Mark for removal, or click those pages directly.",
      },
    ],
  },
  "/pdf/reorder": {
    steps: [
      "Select a PDF to view page previews in their current order.",
      "Drag pages into new spots or use the arrow buttons to move them earlier or later.",
      "Click Save reordered PDF to download the updated file.",
    ],
    privacyLines: [
      "All previews and page reordering happen locally inside your browser.",
      "Nothing is uploaded or stored on any server.",
    ],
    faqs: [
      {
        question: "Can I reorder pages on a phone or tablet without dragging?",
        answer: "Yes. Every page card has tap-friendly Left and Right arrow buttons alongside drag-and-drop.",
      },
      {
        question: "Does reordering change text clarity or links inside pages?",
        answer: "No. Unencrypted PDF pages are copied in their new order without re-rendering.",
      },
      {
        question: "Can I jump back to the original page order if I make a mistake?",
        answer: "Yes. Click Reset order in the top bar at any time before downloading.",
      },
    ],
  },
  "/pdf/duplicate-pages": {
    steps: [
      "Open a PDF file to see previews of all pages.",
      "Click \"+ Copy\" on any page to insert a duplicate right after it (repeat as many times as needed).",
      "Click Save PDF to download the document with the added copies.",
    ],
    privacyLines: [
      "Page duplication is handled locally in browser memory using pdf-lib.",
      "Your files stay completely private on your device.",
    ],
    faqs: [
      {
        question: "Can I make more than one copy of the same page?",
        answer: "Yes. Click \"+ Copy\" as many times as you like to add multiple copies of any page.",
      },
      {
        question: "Can I remove an extra copy if I clicked too many times?",
        answer: "Yes. Click Remove on any duplicate page card, or click Reset to start over.",
      },
      {
        question: "Does duplicating a page keep its original quality?",
        answer: "Yes. Pages are copied directly with pdf-lib without reducing resolution.",
      },
    ],
  },
  "/pdf/reverse": {
    steps: [
      "Choose a PDF file from your device.",
      "Preview the flipped order where the last page becomes page 1.",
      "Click Reverse & save PDF to download the reversed document.",
    ],
    privacyLines: [
      "Page reversal runs locally in browser memory with pdf.js and pdf-lib.",
      "No document data is ever uploaded over the network.",
    ],
    faqs: [
      {
        question: "When is reversing PDF pages useful?",
        answer: "It is helpful when a scanner fed a stack of pages backwards so page 1 ended up at the end.",
      },
      {
        question: "Can I check the page order before downloading?",
        answer: "Yes. Page previews show each page’s new number alongside its original page number.",
      },
      {
        question: "Does reversing change page orientation or rotation?",
        answer: "No. Pages keep their original orientation; only the front-to-back page order is flipped.",
      },
    ],
  },
  "/pdf/editor": {
    steps: [
      "Load a PDF to view previews for all pages.",
      "Reorder, rotate, copy, delete, or reverse pages together in one view.",
      "Save and download the updated PDF.",
    ],
    privacyLines: [
      "Previews and edits run locally with pdf.js and pdf-lib inside your browser memory.",
      "Nothing is uploaded, saved on a server, or tracked.",
    ],
    faqs: [
      {
        question: "Can I undo edits before downloading?",
        answer: "You can keep adjusting pages or click Restore to reload the original order without touching your original file.",
      },
      {
        question: "Are page rotations preserved in the downloaded PDF?",
        answer: "Yes. Each page rotation is saved into the exported PDF using pdf-lib.",
      },
      {
        question: "What if I only want to do one quick task like Rotate or Delete?",
        answer: "You can open dedicated Rotate PDF, Delete PDF Pages, Reorder PDF Pages, Duplicate PDF Pages, or Reverse PDF Pages tools directly.",
      },
    ],
  },
  "/pdf/page-tools": {
    steps: [
      "Select a PDF file from your device.",
      "Enable blank page insertion (position and count) and/or A4 or Letter resizing.",
      "Click Apply and download the updated PDF.",
    ],
    privacyLines: [
      "Blank pages and resizing are applied locally in browser memory using pdf-lib.",
      "Your document never leaves your device.",
    ],
    faqs: [
      {
        question: "Where can I insert blank pages?",
        answer: "You can add 1 to 100 blank pages at the start, end, or before or after any specific page number.",
      },
      {
        question: "Does resizing to A4 or Letter crop my pages?",
        answer: "No. Existing pages are scaled proportionally and centered to fit inside the chosen target page size.",
      },
      {
        question: "Can I insert blank pages and resize all pages at the same time?",
        answer: "Yes. Both options can be enabled together and applied in a single pass.",
      },
    ],
  },
  "/pdf/crop": {
    steps: [
      "Choose a PDF file to display a page thumbnail (use Previous/Next to preview any page).",
      "Drag the crop box or its corner/edge handles—or click a trim preset—and check the live before-and-after preview.",
      "Choose All pages or enter a page range (like 1-3, 5), then click Crop PDF to save.",
    ],
    privacyLines: [
      "Thumbnails render with pdf.js and page cropping applies pdf-lib setCropBox directly inside your browser.",
      "Your PDF never leaves your device or touches any server.",
    ],
    faqs: [
      {
        question: "Does cropping lower the text or image quality?",
        answer: "No. Setting the PDF CropBox keeps all original vector text and images at full sharpness without re-rendering.",
      },
      {
        question: "Does cropping permanently erase hidden content outside the box?",
        answer: "No. Standard PDF CropBox hides margins visually, so content outside the box can still exist inside the file. Do not rely on cropping alone to redact sensitive information.",
      },
      {
        question: "Can I crop only specific pages?",
        answer: "Yes. Switch \"Apply crop to\" from All pages to Page range and enter pages like \"1-3, 5\".",
      },
    ],
  },
};
