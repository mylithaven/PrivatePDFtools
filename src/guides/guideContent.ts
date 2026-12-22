export interface GuideSection {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideLink {
  path: string;
  label: string;
}

export interface GuideEntry {
  slug: string;
  path: `/guides/${string}`;
  title: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  toolPath: string;
  toolLabel: string;
  secondaryLinks?: GuideLink[];
  sections: GuideSection[];
}

export const GUIDES_INDEX_PATH = '/guides';

export interface GuideTextSegment {
  text: string;
  href?: string;
}

const GUIDE_TOOL_LINKS: ReadonlyArray<{ label: string; path: string }> = [
  { label: 'Remove Photo Location & Info', path: '/image/metadata' },
  { label: 'View or Remove PDF Info', path: '/pdf/metadata' },
  { label: 'Scanned PDF to Text', path: '/pdf/ocr' },
  { label: 'Hindi PDF OCR', path: '/pdf/hindi-ocr' },
  { label: 'Marathi PDF OCR', path: '/pdf/marathi-ocr' },
  { label: 'Image to Text', path: '/image/ocr' },
  { label: 'Hindi Image to Text', path: '/image/hindi-ocr' },
  { label: 'Marathi Image to Text', path: '/image/marathi-ocr' },
  { label: 'Reorder PDF Pages', path: '/pdf/reorder' },
  { label: 'Delete PDF Pages', path: '/pdf/delete-pages' },
  { label: 'Duplicate PDF Pages', path: '/pdf/duplicate-pages' },
  { label: 'Reverse PDF Pages', path: '/pdf/reverse' },
  { label: 'Extract PDF Pages', path: '/pdf/extract' },
  { label: 'Crop & Edit Image', path: '/image/editor' },
  { label: 'Blur & Redact Image', path: '/image/blur' },
  { label: 'Remove Background', path: '/image/remove-background' },
  { label: 'QR Code Generator', path: '/qr/qr-generator' },
  { label: 'QR Code Reader', path: '/qr/qr-reader' },
  { label: 'Favicon Generator', path: '/image/favicon' },
  { label: 'Images to PDF', path: '/pdf/images-to-pdf' },
  { label: 'PDF to Images', path: '/pdf/to-images' },
  { label: 'Markdown to PDF', path: '/convert/markdown-to-pdf' },
  { label: 'Word to PDF', path: '/convert/word-to-pdf' },
  { label: 'PDF to Word', path: '/convert/pdf-to-word' },
  { label: 'Text to PDF', path: '/pdf/text-to-pdf' },
  { label: 'PDF to Text', path: '/pdf/to-text' },
  { label: 'Compress Image', path: '/image/compress' },
  { label: 'Image Compress', path: '/image/compress' },
  { label: 'Resize Image', path: '/image/resize' },
  { label: 'Image Resize', path: '/image/resize' },
  { label: 'Compress PDF', path: '/pdf/compress' },
  { label: 'Merge PDF', path: '/pdf/merge' },
  { label: 'Split PDF', path: '/pdf/split' },
  { label: 'Rotate PDF', path: '/pdf/rotate' },
  { label: 'Crop PDF', path: '/pdf/crop' },
  { label: 'Sign PDF', path: '/pdf/sign' },
  { label: 'Redact PDF', path: '/pdf/redact' },
  { label: 'Unlock PDF', path: '/pdf/unlock' },
  { label: 'Watermark Image', path: '/image/watermark' },
];

const TOOL_LINK_MAP = new Map(GUIDE_TOOL_LINKS.map((item) => [item.label, item.path]));

const TOOL_LINK_REGEX = new RegExp(
  `\\b(${GUIDE_TOOL_LINKS.map((item) => item.label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`,
  'g'
);

export function splitGuideTextWithToolLinks(text: string): GuideTextSegment[] {
  const segments: GuideTextSegment[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(TOOL_LINK_REGEX)) {
    const start = match.index ?? 0;
    const label = match[0];
    const href = TOOL_LINK_MAP.get(label);
    if (!href) continue;

    if (start > lastIndex) {
      segments.push({ text: text.slice(lastIndex, start) });
    }
    segments.push({ text: label, href });
    lastIndex = start + label.length;
  }

  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex) });
  }

  return segments.length > 0 ? segments : [{ text }];
}

export const GUIDE_ENTRIES: GuideEntry[] = [
  {
    slug: 'merge-pdfs-without-uploading',
    path: '/guides/merge-pdfs-without-uploading',
    title: 'How to merge PDFs without uploading them',
    seoTitle: 'How to Merge PDFs Without Uploading | Private Toolkit',
    seoDescription:
      'Combine multiple PDF files directly in your browser without sending them to a server. Clear steps, privacy checks, and practical limits.',
    summary:
      'Combine contracts, receipts, or study notes inside your browser memory so the files never leave your device.',
    toolPath: '/pdf/merge',
    toolLabel: 'Open Merge PDF',
    secondaryLinks: [
      { path: '/pdf/reorder', label: 'Reorder PDF Pages' },
      { path: '/pdf/split', label: 'Split PDF' },
    ],
    sections: [
      {
        paragraphs: [
          'Most free PDF websites work the same way: you pick two files, the site uploads them to a remote server, merges them in the cloud, and sends a download link back. For a public flyer that is rarely a problem. For tax returns, ID scans, leases, or client contracts, sending copies to an unknown server creates unnecessary risk.',
          'Modern browsers can merge PDFs locally instead. Using JavaScript libraries such as pdf-lib, your browser reads the PDF bytes directly from disk into memory, copies pages into a new document, and hands you a downloadable file. No server ever receives the document.',
        ],
      },
      {
        heading: 'Steps to merge PDFs locally',
        paragraphs: [
          'You do not need to install desktop software or create an account to combine files privately.',
        ],
        bullets: [
          'Open the Merge PDF tool in your browser and select two or more PDF files from your device.',
          'Wait a moment while thumbnails load. All preview rendering happens on your device.',
          'Drag files or use the move controls to put them in the order you want.',
          'Click merge to build a single combined PDF in browser memory.',
          'Save the finished file to your computer or phone, then close the tab to clear memory.',
        ],
      },
      {
        heading: 'How to verify nothing was uploaded',
        paragraphs: [
          'You do not have to take any website at its word. On a desktop browser, open Developer Tools and switch to the Network tab before selecting your files. When you add PDFs and merge them, you should not see any POST requests or large outgoing uploads. Once the page has loaded, you can even disconnect from Wi-Fi or turn on airplane mode and the merge will still finish normally.',
        ],
      },
      {
        heading: 'Practical limits to keep in mind',
        paragraphs: [
          'Because your own device does all the work, very large PDFs—hundreds of pages or high-resolution scans—use more RAM and take longer on older phones than on a laptop. Password-protected PDFs must be unlocked before they can be merged. Also keep in mind that standard PDF merging keeps page contents intact, so check the final document if you combined files with unusual forms, digital signatures, or interactive layers. For everyday documents, local browser merging is fast, free, and keeps sensitive copies strictly on your own device.',
        ],
      },
    ],
  },
  {
    slug: 'compress-pdf-privately',
    path: '/guides/compress-pdf-privately',
    title: 'How to compress a PDF privately',
    seoTitle: 'How to Compress a PDF Privately | Private Toolkit',
    seoDescription:
      'Shrink large PDF files right inside your browser with no uploads. Understand how compression works, what changes, and when to use it.',
    summary:
      'Reduce PDF file size for email or upload portals locally, and understand the trade-off between size and sharpness.',
    toolPath: '/pdf/compress',
    toolLabel: 'Open Compress PDF',
    secondaryLinks: [
      { path: '/pdf/split', label: 'Split PDF' },
      { path: '/pdf/to-images', label: 'PDF to Images' },
    ],
    sections: [
      {
        paragraphs: [
          'Many email services and application portals reject PDFs larger than 5 MB or 10 MB. Most of the time, the culprit is embedded photos or scanned pages saved at higher resolution than needed for reading on a screen. Using a cloud compressor solves the size limit, but it also requires uploading your full file to someone else’s server.',
          'Compressing a PDF locally in your browser avoids that upload altogether. Your device opens the PDF in memory, re-encodes pages at a lower quality or resolution, and saves a smaller copy straight back to your downloads folder.',
        ],
      },
      {
        heading: 'Steps to shrink a PDF without uploading it',
        paragraphs: ['The process takes a few seconds for typical documents:'],
        bullets: [
          'Open Compress PDF and pick the file from your device.',
          'Choose a compression level or image quality setting depending on whether you need crisp print detail or a smaller email attachment.',
          'Run the compression locally and compare the before-and-after file size shown on screen.',
          'Download the new PDF and open it once to double-check text readability and image clarity before sending it.',
        ],
      },
      {
        heading: 'Honest trade-offs to know first',
        paragraphs: [
          'Browser-based PDF compression works by re-rendering pages into compressed images and rebuilding the PDF. That reliably shrinks scan-heavy and photo-heavy documents, often cutting file size dramatically. However, it comes with two important side effects you should know about before overwriting your original file.',
          'First, pages that are converted to images lose selectable text and clickable links. If you need searchable text for archiving or form filling, keep your original copy and only share the compressed version where a small file size matters. Second, PDFs that are already mostly plain text with tiny vector fonts may not shrink much—and rasterizing them could even make them slightly larger.',
        ],
      },
      {
        heading: 'Tips for better results',
        paragraphs: [
          'Always save the compressed file under a new name so your original remains untouched. On phones, compressing very long documents uses noticeable memory, so closing other heavy browser tabs helps avoid slowdowns. If a multi-document packet is still too big after compression, splitting it into two smaller PDFs is often cleaner than pushing image quality so low that text becomes blurry.',
        ],
      },
    ],
  },
  {
    slug: 'remove-photo-location-gps',
    path: '/guides/remove-photo-location-gps',
    title: "How to remove a photo's location (GPS) data",
    seoTitle: 'How to Remove Photo GPS Location Data | Private Toolkit',
    seoDescription:
      'Inspect and strip hidden GPS coordinates and camera EXIF metadata from photos locally in your browser before sharing online.',
    summary:
      'Check for hidden GPS coordinates and camera details inside your photos, then remove them locally before sharing.',
    toolPath: '/image/metadata',
    toolLabel: 'Open Remove Photo Location & Info',
    secondaryLinks: [
      { path: '/image/blur', label: 'Blur & Redact Image' },
      { path: '/image/compress', label: 'Compress Image' },
    ],
    sections: [
      {
        paragraphs: [
          'When you take a photo on a phone or modern camera, the image file usually stores more than just pixels. Hidden inside the file is a block of metadata called EXIF data. Depending on your camera settings, that metadata can include the exact GPS latitude and longitude where the photo was taken, the date and time, the phone model, and camera lens settings.',
          'Many major social networks strip metadata when you post publicly, though not every platform does—and email attachments, messaging apps that send “original quality” files, forums, and cloud links often preserve the full original file. Stripping location data before sharing a photo of your home, workplace, school, or an item for sale is a simple habit that protects your privacy.',
        ],
      },
      {
        heading: 'Steps to inspect and clean a photo locally',
        paragraphs: [
          'You can view and remove hidden tags right in your browser without uploading your personal photos:',
        ],
        bullets: [
          'Open the Remove Photo Location & Info tool and select your photo from disk.',
          'Review the detected EXIF tags to see whether GPS coordinates, date, or device model are stored in the file.',
          'Use the remove option to re-encode a clean copy without those metadata tags.',
          'Download the cleaned image and share that copy instead of the original.',
        ],
      },
      {
        heading: 'What stripping metadata removes—and what it does not',
        paragraphs: [
          'Removing EXIF tags clears hidden technical fields such as GPS coordinates, timestamps, and camera info. It does not hide anything that is actually visible inside the picture itself. Street signs, house numbers, license plates, reflected badges, or recognizable landmarks in the background can still reveal where a photo was taken. If those appear in your shot, blur or cover them before sending.',
          'Also note that re-saving a JPEG file applies a fresh compression pass, which can slightly alter file size or quality. PNG and WebP files generated from scratch by your browser drop standard camera EXIF blocks too.',
        ],
      },
      {
        heading: 'Preventing GPS tags on future photos',
        paragraphs: [
          'If you rarely use photo maps on your phone, turning off Location access for the Camera app stops new photos from recording GPS coordinates in the first place. For pictures you already took, cleaning a copy locally takes only a few seconds and leaves your original safely stored in your library.',
        ],
      },
    ],
  },
  {
    slug: 'convert-word-to-pdf-offline',
    path: '/guides/convert-word-to-pdf-offline',
    title: 'How to convert Word to PDF offline',
    seoTitle: 'How to Convert Word to PDF Offline | Private Toolkit',
    seoDescription:
      'Turn .docx Word documents into PDFs locally in your browser with no uploads. Know what formatting works well and what can differ.',
    summary:
      'Convert .docx files into PDFs right inside your browser without sending documents to an online converter, with honest layout notes.',
    toolPath: '/convert/word-to-pdf',
    toolLabel: 'Open Word to PDF',
    secondaryLinks: [
      { path: '/convert/pdf-to-word', label: 'PDF to Word' },
      { path: '/convert/markdown-to-pdf', label: 'Markdown to PDF' },
    ],
    sections: [
      {
        paragraphs: [
          'Word documents often contain resumes, HR letters, drafts, or school assignments that you would rather not upload to a third-party website. Converting a `.docx` file to PDF directly inside your browser lets you keep the document on your own device while producing a shareable file.',
          'If you already have Microsoft Word, LibreOffice, or Apple Pages installed, using their built-in “Save as PDF” or “Export to PDF” option will always match the exact original layout most faithfully. When you are on a device without office software—such as a borrowed laptop, Chromebook, or phone—a local browser converter fills the gap.',
        ],
      },
      {
        heading: 'Steps to convert a .docx file in your browser',
        paragraphs: [
          'Once the site is loaded, conversion runs locally inside browser memory:',
        ],
        bullets: [
          'Open the Word to PDF tool and select a `.docx` file (older binary `.doc` files are not supported).',
          'Check the generated output for headings, paragraphs, lists, basic tables, and embedded images.',
          'Download the resulting PDF directly to your device and review page breaks before sending it.',
        ],
      },
      {
        heading: 'Honest limitations of browser-only conversion',
        paragraphs: [
          'Faithfully rendering every corner of Microsoft Word’s layout engine normally requires heavy server software like LibreOffice running on a backend machine. Because this tool runs 100% locally in JavaScript, it performs a basic conversion rather than an exact pixel-for-pixel print match.',
          'Simple documents—text, bold and italic formatting, headings, bullet lists, straightforward tables, and embedded images—generally convert cleanly. Complex resumes with multi-column text boxes, custom fonts, floating graphics, tracked changes, headers, footers, or intricate margins may shift or simplify in the PDF.',
        ],
      },
      {
        heading: 'When to use another option',
        paragraphs: [
          'If you need a quick, private PDF of a letter, report, or plain draft without uploading it, local conversion is fast and convenient. If you are submitting a tightly designed brochure, legal form, or multi-column resume where exact spacing is critical, open it in Word, Google Docs, or LibreOffice and export to PDF directly so every font and margin stays locked in place.',
        ],
      },
    ],
  },
  {
    slug: 'remove-background-from-photo',
    path: '/guides/remove-background-from-photo',
    title: 'How to remove a background from a photo',
    seoTitle: 'How to Remove Photo Background Locally | Private Toolkit',
    seoDescription:
      'Cut out portrait backgrounds directly in your browser using a locally cached AI model. No uploads, clear size notice, and honest limits.',
    summary:
      'Create transparent PNG cutouts from portraits right on your device using a self-hosted model—no cloud uploads required.',
    toolPath: '/image/remove-background',
    toolLabel: 'Open Remove Background',
    secondaryLinks: [
      { path: '/image/editor', label: 'Crop & Edit Image' },
      { path: '/image/blur', label: 'Blur & Redact Image' },
    ],
    sections: [
      {
        paragraphs: [
          'Most background removal websites send your photo to a remote GPU server to run an AI model, then return the cutout. That is convenient for public product shots, but less comfortable for personal headshots, passport photos, or pictures of family members. Browser-based local AI now lets your own device do that cutout without uploading the photo anywhere.',
          'This tool uses the MODNet portrait model running locally inside a Web Worker. All model and runtime files are hosted directly on this site—nothing is fetched from Hugging Face or external CDNs, and your image never leaves your browser memory.',
        ],
      },
      {
        heading: 'What to expect on first use',
        paragraphs: [
          'Because the AI runs on your device instead of a server, your browser has to download the model once before the first cutout. You will see the exact download size and a Download model button before anything starts. Once downloaded, the files are stored in your browser cache so future visits do not download them again, and you can delete the cached model anytime from the same page.',
          'Typical browsers download around 14 MB to 17 MB of runtime files alongside the roughly 6.6 MB model, depending on whether your browser uses WebGPU or WASM.',
        ],
      },
      {
        heading: 'Steps to cut out a portrait',
        paragraphs: ['For clean edges, start with a clear, well-lit photo:'],
        bullets: [
          'Open Remove Background and click Download model on your first visit.',
          'Select a portrait photo. Larger images are resized to at most 1024 px before processing to keep memory usage reasonable.',
          'Wait for the local progress bar to finish. Supported desktop browsers use WebGPU when available, and others fall back to WASM.',
          'Check the cutout against the checkerboard preview and download the transparent PNG.',
        ],
      },
      {
        heading: 'Honest limits',
        paragraphs: [
          'This model is built for people and portraits. It handles headshots and standing portraits reasonably well, especially when the background contrasts with the subject. It is not meant for product cutouts, vehicles, logos, or busy group scenes, where edges may look rough or parts may disappear. Processing is also noticeably slower on phones and older laptops than on modern desktops, and very low-memory tabs can run out of memory if too many apps are open.',
        ],
      },
    ],
  },
  {
    slug: 'is-it-safe-to-use-online-pdf-tools',
    path: '/guides/is-it-safe-to-use-online-pdf-tools',
    title: 'Is it safe to use online PDF tools?',
    seoTitle: 'Is It Safe to Use Online PDF Tools? | Private Toolkit',
    seoDescription:
      'An honest guide to the privacy difference between upload-based PDF sites and browser-local tools, plus quick ways to check any site yourself.',
    summary:
      'Learn how to tell whether a PDF website uploads your files or processes them on your device, and what risks still apply.',
    toolPath: '/privacy',
    toolLabel: 'Read Privacy & Limits',
    secondaryLinks: [
      { path: '/pdf/merge', label: 'Merge PDF' },
      { path: '/pdf/compress', label: 'Compress PDF' },
    ],
    sections: [
      {
        paragraphs: [
          'The short answer is: it depends on where the file is actually processed. “Online PDF tool” describes two very different kinds of websites that look almost identical on the surface.',
          'Traditional PDF websites upload your document to their servers, process it with backend software, and let you download the result. Many reputable companies delete files automatically after an hour or two, and use encrypted HTTPS connections. Even so, while your file sits on someone else’s server, you are trusting their security, retention policy, backups, and staff access controls.',
          'Browser-local PDF tools work differently. The website sends HTML and JavaScript to your browser once, and then the actual file editing runs inside your own device’s memory using open-source libraries. Your PDF is never transmitted over the internet.',
        ],
      },
      {
        heading: 'When upload-based tools are usually fine vs. risky',
        paragraphs: [
          'For non-sensitive files—like a restaurant menu, a public brochure, or blank templates—an established cloud tool is generally convenient and low risk. For files containing personal identifiers, bank details, medical records, legal contracts, passwords, or private company data, keeping processing on your own device eliminates the risk of an accidental server leak or third-party retention.',
        ],
      },
      {
        heading: 'How to check any PDF site yourself',
        paragraphs: [
          'Privacy claims on a landing page are easy to write. Checking what a site actually does takes less than a minute on a computer:',
        ],
        bullets: [
          'Open your browser’s Developer Tools and select the Network tab before picking a file.',
          'Watch what happens when you drop a PDF and click convert or merge. Upload-based sites send large outgoing requests; local tools keep file data in memory with no document uploads.',
          'For an even simpler test, let the page finish loading, turn off Wi-Fi or unplug Ethernet, and run the tool. A truly local tool will still finish the job.',
          'Check whether the site asks for an account, email address, or cloud storage connection you do not need.',
        ],
      },
      {
        heading: 'Limits of local tools too',
        paragraphs: [
          'Running locally protects your file in transit and keeps it off remote servers, though it does not replace basic device security. Malware on your computer, malicious browser extensions, or leaving downloaded copies on a shared PC can still expose files. And remember that some tasks—like pixel-exact Office document rendering or heavy server OCR—are simply stronger on desktop software or trusted backends. Choosing the right tool means matching the sensitivity of your document to how the tool actually works.',
        ],
      },
    ],
  },
  {
    slug: 'reduce-photo-size-to-50kb',
    path: '/guides/reduce-photo-size-to-50kb',
    title: 'How to reduce photo size to 50 KB for an online form',
    seoTitle: 'How to Reduce Photo Size to 50 KB for Forms | Private Toolkit',
    seoDescription:
      'Reduce a photo to under 50 KB for online forms right on your phone or computer with no uploads. Simple steps and honest limits.',
    summary:
      'Shrink a passport photo or ID image to under 50 KB right in your browser, using the built-in target KB setting—with no uploads.',
    toolPath: '/image/compress',
    toolLabel: 'Open Image Compress',
    secondaryLinks: [
      { path: '/image/resize', label: 'Image Resize' },
      { path: '/image/editor', label: 'Crop & Edit Image' },
    ],
    sections: [
      {
        paragraphs: [
          'Many exam, job, college, and bank forms ask you to upload a photo under 50 KB. Photos clicked on a modern phone are usually 2 MB to 5 MB, so the form rejects them. Using Image Compress on this site shrinks your photo directly on your phone or computer. Your photo is never uploaded to any server.',
          'Good news: Image Compress already has a Target file size option in KB and MB, so you do not have to guess a slider value.',
        ],
      },
      {
        heading: 'Steps to shrink your photo under 50 KB',
        paragraphs: ['It takes only a few seconds for one photo:'],
        bullets: [
          'Open Image Compress and pick your photo from your phone or computer.',
          'Keep Output format set to JPG, because most online forms ask for JPG. Choose WebP only if the form accepts it.',
          'Select Target file size instead of Quality slider.',
          'Type 50 in the box and make sure KB is selected.',
          'Click Compress image. The tool checks quality levels between 5% and 96% to find the clearest result that stays under 50 KB.',
          'Check the new file size shown on screen, download the photo, and open it once to make sure your face looks clear.',
        ],
      },
      {
        heading: 'What this tool can and cannot do',
        paragraphs: [
          'Image Compress changes file quality only, not pixel width or height. A very large photo may stay above 50 KB even at 5% quality. If you see that warning, resize the photo smaller in Image Resize first, then compress to 50 KB.',
          'It saves JPG or WebP only, not PNG. If a form requires a minimum size (such as 20 KB to 50 KB) and the result is too small, switch to the Quality slider and pick a higher setting.',
        ],
      },
      {
        heading: 'Before you submit',
        paragraphs: [
          'Zoom in once on the final photo before uploading. If it looks blurry, reduce the pixel size first for clearer quality under 50 KB.',
        ],
      },
    ],
  },
  {
    slug: 'reduce-pdf-under-200kb',
    path: '/guides/reduce-pdf-under-200kb',
    title: 'How to reduce a PDF to under 200 KB',
    seoTitle: 'How to Reduce a PDF to Under 200 KB | Private Toolkit',
    seoDescription:
      'Lower a PDF file size to under 200 KB in your browser without uploading personal documents. Step-by-step guide and honest limits.',
    summary:
      'Make scanned marksheets, certificates, or ID PDFs smaller for strict upload limits directly on your device—and know what changes.',
    toolPath: '/pdf/compress',
    toolLabel: 'Open Compress PDF',
    secondaryLinks: [
      { path: '/pdf/split', label: 'Split PDF' },
      { path: '/pdf/delete-pages', label: 'Delete PDF Pages' },
    ],
    sections: [
      {
        paragraphs: [
          'Job portals, college forms, and government websites often ask for a PDF under 200 KB. Scanned marksheets, Aadhaar copies, and certificates are personal files, so it is safer to shrink them inside your own browser instead of uploading them to a random website.',
          'Please note clearly: Compress PDF does not have a "target file size (KB)" box right now. Instead, you choose resolution (DPI) and JPEG quality, then check the output size.',
        ],
      },
      {
        heading: 'Steps to bring a PDF under 200 KB',
        paragraphs: ['You may need one or two quick tries to hit the limit:'],
        bullets: [
          'Open Compress PDF and pick your PDF file. If it has a password, type it to unlock the file in browser memory.',
          'Choose a low resolution such as 100 DPI or 72 DPI for strict limits like 200 KB.',
          'Move the JPEG quality slider lower (it runs from 20% to 95%). Trying 45% to 55% is a good first attempt.',
          'Click Compress PDF and look at the Result size shown on screen.',
          'If the file is still above 200 KB, select 72 DPI and lower the quality slider a little more, then run it again.',
          'Download the finished PDF and open it once to check that every word and number is easy to read.',
        ],
      },
      {
        heading: 'Honest limits to know first',
        paragraphs: [
          'Because there is no automatic target-KB setting, the tool cannot guarantee an exact size under 200 KB in one click. It works best for scanned or photo-heavy PDFs.',
          'Compress PDF turns each page into a JPEG image. That means you can no longer select or copy text, and clickable links are removed. Always keep your original PDF safely on your device.',
          'For plain-text PDFs or files that are already very small, compressing can sometimes make the file bigger instead of smaller. If that happens, the tool warns you and offers a button to download your original file.',
        ],
      },
      {
        heading: 'When a file will not go below 200 KB',
        paragraphs: [
          'If a PDF has many pages, shrinking all of them under 200 KB can make the text blurry and hard to read. Remove unwanted pages with Delete PDF Pages, or break it into separate files using Split PDF before compressing.',
        ],
      },
    ],
  },
  {
    slug: 'join-pdfs-for-job-application',
    path: '/guides/join-pdfs-for-job-application',
    title: 'How to join PDFs for a job application',
    seoTitle: 'How to Join PDFs for a Job Application | Private Toolkit',
    seoDescription:
      'Join your resume, cover letter, and certificates into one PDF on your own phone or computer with no uploads. Simple steps and tips.',
    summary:
      'Combine your resume, cover letter, marksheets, and experience letters into one clean PDF inside your browser memory.',
    toolPath: '/pdf/merge',
    toolLabel: 'Open Merge PDF',
    secondaryLinks: [
      { path: '/pdf/images-to-pdf', label: 'Images to PDF' },
      { path: '/pdf/compress', label: 'Compress PDF' },
      { path: '/pdf/reorder', label: 'Reorder PDF Pages' },
    ],
    sections: [
      {
        paragraphs: [
          'Many job portals and HR emails allow only one PDF upload. Instead of sending separate files for your resume, cover letter, marksheets, and experience letters, it is cleaner to join them into a single document.',
          'These documents contain personal details like your phone number, address, and marks. Joining them with Merge PDF happens directly in your browser on your own phone or computer. No file is uploaded to any server.',
        ],
      },
      {
        heading: 'Steps to combine your application documents',
        paragraphs: [
          'If any certificate is still a photo (JPG or PNG), convert it to PDF first using Images to PDF. Then follow these steps:',
        ],
        bullets: [
          'Open Merge PDF and select two or more PDF files from your device.',
          'Arrange them in the order an HR manager expects—for example, resume first, then cover letter, then degree and experience letters.',
          'Use drag-and-drop on a computer or the up and down arrow buttons on a phone to reorder files.',
          'If any PDF is password-protected, enter its password when asked so it can be unlocked in memory.',
          'Type a clear name in the Output filename box, such as FirstName-LastName-Application.',
          'Click Merge PDFs, check the total page count and file size, and download the single file.',
        ],
      },
      {
        heading: 'Honest limits to keep in mind',
        paragraphs: [
          'Merge PDF moves whole files up and down, not individual pages inside one file. If pages inside a single PDF are mixed up, fix that first with Reorder PDF Pages.',
          'When you unlock a password-protected PDF during merging, its pages are rebuilt from images. That means text on those locked pages may no longer be selectable or searchable.',
          'Adding many large scanned certificates can create a heavy PDF, and very large files may run slowly on older phones. Merge PDF does not compress files automatically. If the job portal has a size limit, run the final PDF through Compress PDF afterwards.',
        ],
      },
      {
        heading: 'Quick final check',
        paragraphs: [
          'Before you apply, open the joined PDF once from start to finish. Check that every page is right-side up, in the correct order, and clear enough to read on a normal screen.',
        ],
      },
    ],
  },
  {
    slug: 'resize-signature-image-exam-forms',
    path: '/guides/resize-signature-image-exam-forms',
    title: 'How to resize a signature image for exam forms',
    seoTitle: 'How to Resize a Signature Image for Exam Forms | Private Toolkit',
    seoDescription:
      'Resize a scanned or photographed signature to exact pixels for exam forms directly in your browser. Simple steps and honest limits.',
    summary:
      'Crop extra white paper, set exact width and height in pixels, and meet KB limits for Indian exam and recruitment forms privately.',
    toolPath: '/image/resize',
    toolLabel: 'Open Image Resize',
    secondaryLinks: [
      { path: '/image/editor', label: 'Crop & Edit Image' },
      { path: '/image/compress', label: 'Image Compress' },
    ],
    sections: [
      {
        paragraphs: [
          'Online exam and government job forms are strict about signature uploads. They usually ask for an exact pixel width and height, a JPG file, and a small size limit such as 10 KB to 20 KB or 20 KB to 50 KB.',
          'A phone photo of your signature is normally huge and shows extra blank paper. You can fix it directly inside your browser without uploading your signature to any website.',
        ],
      },
      {
        heading: 'Steps to prepare your signature image',
        paragraphs: [
          'Always read your exam form instructions first for the exact pixel size, colour, and KB limit. Then follow these steps:',
        ],
        bullets: [
          'First, trim extra white space. Image Resize does not crop photos, so open Crop & Edit Image first if there is empty paper or table background around your signature.',
          'Open Image Resize and select your cropped signature image.',
          'Stay on the Pixels tab and type the Width (px) and Height (px) asked by your form.',
          'Keep aspect ratio is switched on by default so your signature does not look stretched. Switch it off only if the form forces exact pixels that differ from your crop shape.',
          'Choose JPG as the output format (unless your form asks for PNG or WebP).',
          'Click Resize image and download the file.',
        ],
      },
      {
        heading: 'What to do about KB size limits',
        paragraphs: [
          'Image Resize saves JPG files at a fixed high quality (90%) and does not have a target file size (KB) box. If your resized signature is still larger than the form allows, open Image Compress, pick Target file size, enter the KB limit, and download the smaller copy.',
        ],
      },
      {
        heading: 'Honest limits and tips',
        paragraphs: [
          'Image Resize cannot remove dark shadows, yellow lighting, or folds from paper. For a clean result, sign clearly on plain white paper with dark blue or black ink and click the photo in bright daylight without flash shadow.',
          'If a resized signature looks stretched or squashed, crop it again to roughly match the width-to-height shape required by the form, then resize with Keep aspect ratio turned on. Always open the final file once before uploading to confirm your signature is sharp and easy to read.',
        ],
      },
    ],
  },
  {
    slug: 'hindi-ocr-pdf-and-images',
    path: '/guides/hindi-ocr-pdf-and-images',
    title: 'How to extract Hindi text from scanned PDFs and images',
    seoTitle: 'Hindi OCR for Scanned PDFs and Images | Private Toolkit',
    seoDescription:
      'Extract Devanagari Hindi text from scanned PDFs, notices, and photos right in your browser with no file uploads.',
    summary:
      'Read printed Hindi (Devanagari) text from scanned PDFs or photos using Hindi PDF OCR and Hindi Image to Text, directly on your device.',
    toolPath: '/pdf/hindi-ocr',
    toolLabel: 'Open Hindi PDF OCR',
    secondaryLinks: [
      { path: '/image/hindi-ocr', label: 'Hindi Image to Text' },
      { path: '/pdf/marathi-ocr', label: 'Marathi PDF OCR' },
      { path: '/pdf/ocr', label: 'Scanned PDF to Text' },
    ],
    sections: [
      {
        paragraphs: [
          'Scanned PDFs and phone photos store words as pictures, so you cannot select, copy, or search the text inside them. Use Hindi PDF OCR for multi-page PDF documents or Hindi Image to Text for single screenshots and photos.',
          'Recognition runs locally inside your browser using Tesseract.js with the Hindi language file—your letters, notices, forms, or book pages are never uploaded to a server.',
        ],
      },
      {
        heading: 'How to extract Hindi text',
        paragraphs: ['Choose the tool that matches your file type:'],
        bullets: [
          'For PDFs, open Hindi PDF OCR and select your scanned file.',
          'Pick a scan sharpness: 150 DPI (Faster) for clear scans, 200 DPI (Balanced) for most documents, or 300 DPI (Crisper) for small or faint Devanagari text.',
          'For photos or screenshots, open Hindi Image to Text and upload JPG, PNG, or WebP images.',
          'Run recognition, review the extracted text on screen, copy it, or click Download .txt to save a plain text copy.',
        ],
      },
      {
        heading: 'First-time download and offline use',
        paragraphs: [
          'Connect to the internet the first time you use this tool so your browser can load and cache the local Tesseract worker, WASM cores, and Hindi trained data (~1.4 MB language file, ~13 MB total offline cache).',
          'You can also click Make OCR available offline inside the tool to cache everything ahead of time. These files are served from this site, and your documents stay on your device.',
        ],
      },
      {
        heading: 'Honest limits and tips',
        paragraphs: [
          'Sharp, upright, high-contrast printed pages give the best Hindi results. Faint photocopies, skewed photos, heavy shadows, decorative fonts, and handwriting often introduce mistakes.',
          'Devanagari matras, half-letters, names, dates, and numbers can be misread on noisy scans. Try 300 DPI for small print, use straight daylight photos, and proofread important names and figures before pasting them into a form or email.',
          'For English documents, use Scanned PDF to Text or Image to Text. For Marathi pages, use Marathi PDF OCR.',
        ],
      },
    ],
  },
  {
    slug: 'marathi-ocr-pdf-and-images',
    path: '/guides/marathi-ocr-pdf-and-images',
    title: 'How to extract Marathi text from scanned PDFs and images',
    seoTitle: 'Marathi OCR for Scanned PDFs and Images | Private Toolkit',
    seoDescription:
      'Extract Marathi (Devanagari) text from scanned PDFs, circulars, and photos privately in your browser without uploading files.',
    summary:
      'Turn scanned Marathi circulars, forms, and photos into editable text with Marathi PDF OCR and Marathi Image to Text, processed locally.',
    toolPath: '/pdf/marathi-ocr',
    toolLabel: 'Open Marathi PDF OCR',
    secondaryLinks: [
      { path: '/image/marathi-ocr', label: 'Marathi Image to Text' },
      { path: '/pdf/hindi-ocr', label: 'Hindi PDF OCR' },
      { path: '/pdf/ocr', label: 'Scanned PDF to Text' },
    ],
    sections: [
      {
        paragraphs: [
          'Government circulars, land notices, application forms, and book scans are often shared as image-only PDFs or phone photos. Use Marathi PDF OCR for scanned PDFs and Marathi Image to Text for standalone images.',
          'All text recognition runs inside your browser with Tesseract.js and the Marathi trained model, so sensitive records never leave your phone or computer.',
        ],
      },
      {
        heading: 'How to extract Marathi text',
        paragraphs: ['Follow these steps to copy editable Marathi text:'],
        bullets: [
          'Open Marathi PDF OCR for scanned PDF files, or Marathi Image to Text for photos and screenshots.',
          'On scanned PDFs, choose 150 DPI (Faster), 200 DPI (Balanced), or 300 DPI (Crisper) based on how sharp and small the print is.',
          'Start recognition and wait for your browser to read each page locally.',
          'Copy the text directly or click Download .txt to keep a plain text file on your device.',
        ],
      },
      {
        heading: 'First-time download and offline use',
        paragraphs: [
          'Connect to the internet the first time you use this tool so your browser can save the local Tesseract worker, WASM cores, and Marathi trained data (~1.9 MB language file, ~13 MB total offline cache).',
          'You can also tap Make OCR available offline inside the tool before travelling or working offline. Nothing you scan is sent over the network.',
        ],
      },
      {
        heading: 'Honest limits and tips',
        paragraphs: [
          'Clean, upright printed Marathi text gives far better accuracy than blurry, tilted, or handwritten pages. If a scan is faint or crowded, switching to 300 DPI usually helps.',
          'Dense Marathi conjuncts (jodakshar), matras, stamps, tables, and small footnotes may still contain errors. Always double-check names, survey numbers, dates, and amounts against the original scan.',
          'For Hindi documents, use Hindi PDF OCR. For English text, use Scanned PDF to Text or Image to Text.',
        ],
      },
    ],
  },
  {
    slug: 'create-and-scan-qr-codes-privately',
    path: '/guides/create-and-scan-qr-codes-privately',
    title: 'How to create and scan QR codes privately in your browser',
    seoTitle: 'Create and Scan QR Codes Privately | Private Toolkit',
    seoDescription:
      'Generate PNG QR codes with no tracking redirects and scan QR images or camera frames directly on your device.',
    summary:
      'Make static QR codes with QR Code Generator and decode QR images or live camera feeds with QR Code Reader—all locally with no tracking or expiry.',
    toolPath: '/qr/qr-generator',
    toolLabel: 'Open QR Code Generator',
    secondaryLinks: [
      { path: '/qr/qr-reader', label: 'QR Code Reader' },
      { path: '/image/compress', label: 'Image Compress' },
    ],
    sections: [
      {
        paragraphs: [
          'Many free QR websites wrap your link inside a tracking redirect that logs scans or stops working after a trial. QR Code Generator creates a direct static QR code inside your browser using the local qrcode library, so the encoded text or URL stays yours with no expiry.',
          'QR Code Reader works the same way in reverse: uploaded images and live camera frames are decoded directly on your device and are never sent to a server.',
        ],
      },
      {
        heading: 'How to create a QR code',
        paragraphs: ['Use QR Code Generator to build a clean PNG image:'],
        bullets: [
          'Paste a link, plain text, email address, phone number, or Wi-Fi/UPI text payload.',
          'Pick an output size (256, 512, 768, or 1024 px) and error correction level: L (7%), M (15%), Q (25%), or H (30%). Higher error correction helps if a printed code might get scratched or folded.',
          'Keep strong contrast between foreground and background colors and leave a quiet margin around the squares so phone cameras lock on quickly.',
          'Enter a filename and click Download PNG. If you need a smaller file size for a web upload, pass it through Image Compress.',
        ],
      },
      {
        heading: 'How to scan a QR code',
        paragraphs: ['Open QR Code Reader to decode codes on-device:'],
        bullets: [
          'Upload or drop a screenshot or photo containing a QR code, or switch to the camera option to scan live with your device camera.',
          'Copy the decoded text directly, or check the full URL before opening any link.',
          'If a long text payload fails to generate, shorten the text or lower error correction to L (7%).',
        ],
      },
      {
        heading: 'Honest limits and browser support',
        paragraphs: [
          'QR Code Reader uses your browser’s built-in BarcodeDetector API so it needs no extra third-party upload or large scanner download. Because not every browser supports BarcodeDetector (for example, desktop Firefox), switch to Chrome, Edge, or a supported mobile browser if the tool says detection is unavailable.',
          'Before printing lots of flyers or sharing a QR code, scan it once with a phone camera to verify the link or text opens as expected. Only open links you recognize.',
        ],
      },
    ],
  },
];

export function findGuideByPath(path: string): GuideEntry | undefined {
  return GUIDE_ENTRIES.find((guide) => guide.path === path);
}

export function buildGuidesIndexBreadcrumbJsonLd(siteUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${siteUrl}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Guides',
        item: `${siteUrl}${GUIDES_INDEX_PATH}`,
      },
    ],
  };
}

export function buildGuideBreadcrumbJsonLd(
  siteUrl: string,
  guide: GuideEntry
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${siteUrl}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Guides',
        item: `${siteUrl}${GUIDES_INDEX_PATH}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: guide.title,
        item: `${siteUrl}${guide.path}`,
      },
    ],
  };
}
