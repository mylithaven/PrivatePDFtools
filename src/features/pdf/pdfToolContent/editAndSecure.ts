import type { ToolGuideContent } from './types';

export const EDIT_SECURE_PDF_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  "/pdf/metadata": {
    steps: [
      "Select a PDF to inspect its Title, Author, Subject, Keywords, Creator, and Producer fields.",
      "Edit any field or clear the standard metadata values.",
      "Save and download the updated PDF.",
    ],
    privacyLines: [
      "Document metadata is read and updated locally in browser memory via pdf-lib.",
      "Neither your PDF content nor its metadata is uploaded.",
    ],
    faqs: [
      {
        question: "Does clearing fields remove every piece of metadata in the PDF?",
        answer: "No. Standard document info fields are cleared, but custom XMP streams or embedded objects may remain.",
      },
      {
        question: "Are the pages or text inside my PDF changed?",
        answer: "No. Only the standard PDF metadata fields are modified when saving.",
      },
      {
        question: "Can I view metadata without saving a new file?",
        answer: "Yes. Dropping a PDF immediately shows the current values on screen.",
      },
    ],
  },
  "/pdf/watermark": {
    steps: [
      "Load a PDF file and choose all pages or a custom page range.",
      "Customize your text watermark, page numbers, or both.",
      "Click Apply and download the stamped PDF.",
    ],
    privacyLines: [
      "Watermarks and page numbers are drawn locally onto pages using pdf-lib.",
      "Your file stays inside your browser memory the entire time.",
    ],
    faqs: [
      {
        question: "Can I add page numbers without a watermark?",
        answer: "Yes. Toggle the text watermark off and keep page numbers enabled.",
      },
      {
        question: "Can I skip cover pages when stamping?",
        answer: "Yes. Switch Pages to update to Custom range and list only the pages you want stamped.",
      },
      {
        question: "What page number formats are available?",
        answer: "You can choose plain numbers (1), \"Page 1\", \"1 / N\", or \"Page 1 of N\" with a custom starting number.",
      },
    ],
  },
  "/pdf/sign": {
    steps: [
      "Choose a PDF file and navigate to the page you want to sign.",
      "Draw your signature on the touch-friendly pad (and add typed text or today’s date if needed), then place them on the page.",
      "Drag to position, resize using the corner handle or slider, and click Save signed PDF.",
    ],
    privacyLines: [
      "Page previews render with pdf.js and signatures, text, and dates are embedded with pdf-lib inside your browser memory.",
      "Your signature and PDF never leave your device or touch any server.",
    ],
    faqs: [
      {
        question: "Does Sign PDF work on phones and tablets?",
        answer: "Yes. The signature pad and placement overlay use touch-friendly pointer events that prevent accidental scrolling while you draw or drag.",
      },
      {
        question: "Is this a cryptographic digital certificate signature?",
        answer: "No. It places a visual image of your signature along with optional typed text or date directly onto the PDF page—ideal for everyday forms and approvals.",
      },
      {
        question: "Can I sign multiple pages in the same PDF?",
        answer: "Yes. Use the Next and Previous page buttons to move between pages and place signatures, text, or dates on as many pages as you need before saving.",
      },
    ],
  },
  "/pdf/redact": {
    steps: [
      "Choose a PDF file and navigate to the page containing sensitive information.",
      "Drag directly on the page to draw solid black redaction boxes (tap Undo or Remove selected to adjust).",
      "Click Export redacted PDF—redacted pages are re-rendered with boxes burned in, while links, comments, and unflattened form fields are stripped from copied pages (pages with filled form values are rendered as images so those values stay visible).",
    ],
    privacyLines: [
      "Pages are re-rendered locally using pdf.js and reassembled with pdf-lib in browser memory—zero uploads.",
      "Text underneath black boxes on redacted pages is destroyed from the rendered image, and page annotations/links are stripped from copied pages so hidden pages cannot be referenced.",
    ],
    faqs: [
      {
        question: "Can someone copy or recover the text behind the black boxes?",
        answer: "No. On redacted pages, the tool re-renders the entire page as an image with the black boxes burned into the pixels, so the original text layer is completely removed.",
      },
      {
        question: "Why is text no longer selectable on redacted pages?",
        answer: "Flattening redacted pages to images is required to guarantee the hidden text is permanently gone. Pages without redaction boxes keep selectable text unless they have filled form values (which are flattened to images so values do not disappear), and links, comments, and unflattened form fields are removed for privacy.",
      },
      {
        question: "Are PDFs processed safely on phones?",
        answer: "Yes. Redacted pages are rendered and released strictly one page at a time to keep browser memory usage low.",
      },
    ],
  },
  "/pdf/lock": {
    steps: [
      "Choose a PDF file from your device (if it already has a password, enter the current password to re-lock it).",
      "Enter and confirm an open password, and optionally expand Permissions to set an owner password or restrict printing, copying, or editing.",
      "Click Lock PDF and download your 256-bit AES password-protected PDF.",
    ],
    privacyLines: [
      "Encryption runs locally inside your browser via qpdf-wasm (~1.3 MB) with zero server calls or uploads.",
      "Passwords stay strictly in memory, console output is suppressed during encryption, and password fields clear right after success.",
    ],
    faqs: [
      {
        question: "Does locking keep text selectable and original PDF layout intact?",
        answer: "Yes. qpdf-wasm encrypts the PDF structure directly with 256-bit AES rather than converting pages to images, so fonts, links, and selectable text are preserved.",
      },
      {
        question: "Can my password be recovered if I forget it?",
        answer: "No. Nothing is saved on any server or in browser storage. Keep a copy of your password somewhere safe before closing the tab.",
      },
      {
        question: "What is the difference between Open password and Owner password?",
        answer: "An Open password is required to view the PDF at all. An optional Owner password lets you set permissions for printing, copying text, or editing—even if you leave the Open password blank.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से एक PDF file चुनें (अगर उस पर पहले से पासवर्ड है, तो नया पासवर्ड लगाने के लिए पुराना पासवर्ड डालें)।",
        "खोलने का पासवर्ड दो बार लिखें, और चाहें तो Permissions खोलकर प्रिंट, कॉपी या एडिट की सीमा तय करें।",
        "लॉक बटन दबाएँ और 256-bit AES पासवर्ड से सुरक्षित PDF file डाउनलोड करें।",
      ],
      privacyLines: [
        "पासवर्ड लगाने का पूरा काम qpdf-wasm (~1.3 MB) की मदद से आपके browser में होता है, बिना किसी सर्वर या file upload के।",
        "पासवर्ड केवल मेमोरी में रहता है, कोई लॉग नहीं बनता और काम पूरा होते ही पासवर्ड बॉक्स खाली हो जाते हैं।",
      ],
      faqs: [
        {
          question: "क्या लॉक करने के बाद PDF का text सेलेक्ट करने योग्य रहता है?",
          answer: "हाँ। qpdf-wasm पेज को फ़ोटो में बदलने के बजाय PDF पर सीधे 256-bit AES एन्क्रिप्शन लगाता है, इसलिए फ़ॉन्ट, लिंक और text सुरक्षित रहते हैं।",
        },
        {
          question: "चेतावनी: अगर मैं पासवर्ड भूल जाऊँ तो क्या वह रिकवर हो सकता है?",
          answer: "नहीं। पासवर्ड न किसी सर्वर पर जाता है न browser में सेव होता है। इसलिए टैब बंद करने से पहले अपना पासवर्ड कहीं सुरक्षित लिख लें।",
        },
        {
          question: "Open पासवर्ड और Owner पासवर्ड में क्या फ़र्क है?",
          answer: "Open पासवर्ड के बिना कोई भी PDF खोल नहीं सकता। Owner पासवर्ड प्रिंट, कॉपी या बदलाव रोकने के लिए होता है — आप सिर्फ़ अनुमतियाँ लॉक करने के लिए भी इसे रख सकते हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून एक PDF file निवडा (आधीच पासवर्ड असेल तर नवीन पासवर्ड लावण्यासाठी जुना पासवर्ड टाका).",
        "उघडण्याचा पासवर्ड दोनदा टाका आणि हवं असल्यास Permissions उघडून प्रिंट, कॉपी किंवा एडिट मर्यादा ठरवा.",
        "लॉक बटण दाबा आणि 256-bit AES पासवर्डने सुरक्षित PDF file डाउनलोड करा.",
      ],
      privacyLines: [
        "पासवर्ड लावण्याचं सगळं काम qpdf-wasm (~1.3 MB) वापरून तुमच्या browser मध्ये होतं, कोणताही सर्व्हर किंवा file अपलोड नाही.",
        "पासवर्ड फक्त मेमरीमध्ये राहतो, कुठेही सेव्ह होत नाही आणि काम झाल्यावर पासवर्डचे रकाने लगेच मोकळे होतात.",
      ],
      faqs: [
        {
          question: "लॉक केल्यावर PDF मधलं text निवडता येतं का?",
          answer: "हो. qpdf-wasm पानं फोटोत न बदलता थेट PDF वर 256-bit AES सुरक्षा लावतं, त्यामुळे फॉन्ट, लिंक आणि text तसेच राहतात.",
        },
        {
          question: "चेतावणी: मी पासवर्ड विसरलो तर तो परत मिळेल का?",
          answer: "नाही. पासवर्ड कोणत्याही सर्व्हरवर किंवा browser मध्ये सेव्ह होत नाही. त्यामुळे टॅब बंद करण्याआधी पासवर्ड सुरक्षित ठिकाणी लिहून ठेवा.",
        },
        {
          question: "Open पासवर्ड आणि Owner पासवर्डमध्ये काय फरक आहे?",
          answer: "Open पासवर्डशिवाय PDF उघडता येत नाही. Owner पासवर्ड प्रिंट, कॉपी किंवा बदल रोखण्यासाठी असतो — तुम्ही फक्त परवानग्यांसाठीही तो ठेवू शकता.",
        },
      ],
    },
  },
  "/pdf/unlock": {
    steps: [
      "Select a password-protected PDF file you own from your device.",
      "Enter the PDF password (user or owner password).",
      "Click Unlock PDF to decrypt it locally and download the unlocked copy.",
    ],
    privacyLines: [
      "Decryption runs inside your browser using a locally bundled qpdf-wasm binary with zero CDN or server calls.",
      "Your password is only used in memory during decryption, cleared automatically afterward, and never stored or logged.",
    ],
    faqs: [
      {
        question: "Does unlocking keep text selectable and original quality?",
        answer: "Yes. Unlike image-based fallbacks, qpdf-wasm performs lossless PDF decryption so fonts, links, vectors, and selectable text are preserved.",
      },
      {
        question: "Can Unlock PDF crack a PDF if I forgot the password?",
        answer: "No. This tool only removes encryption from PDFs you already own and have the correct password for.",
      },
      {
        question: "Is my password stored, logged, or sent over the network?",
        answer: "No. Console output from qpdf is suppressed during decryption, nothing is written to storage, and the input is cleared right after unlocking succeeds.",
      },
    ],
  },
};
