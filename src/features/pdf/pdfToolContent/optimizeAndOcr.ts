import type { ToolGuideContent } from './types';

export const OPTIMIZE_OCR_PDF_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  "/pdf/images-to-pdf": {
    steps: [
      "Add one or more JPG, PNG, or WebP images.",
      "Drag to reorder images and choose page size, orientation, and margins.",
      "Build and download the resulting PDF.",
    ],
    privacyLines: [
      "Images are read locally in browser memory and embedded into a PDF with pdf-lib.",
      "Your photos never touch a remote server.",
    ],
    faqs: [
      {
        question: "Which image formats are supported?",
        answer: "JPG, PNG, and WebP images are supported directly in the browser.",
      },
      {
        question: "Can each PDF page match the size of its image?",
        answer: "Yes. Pick \"Match image\" for native dimensions, or pick A4 or Letter for uniform document pages.",
      },
      {
        question: "Does image order affect the PDF page order?",
        answer: "Yes. Pages appear in the exact order shown in your image list.",
      },
    ],
  },
  "/pdf/to-images": {
    steps: [
      "Open a PDF file from your device.",
      "Choose JPG, PNG, or WebP output format and a DPI resolution (72 to 300).",
      "Export the pages and download them individually or as a ZIP.",
    ],
    privacyLines: [
      "Each page is rendered onto a local HTML canvas by pdf.js inside your browser.",
      "Converted images remain in local memory until you save them.",
    ],
    faqs: [
      {
        question: "Which image format should I choose?",
        answer: "PNG preserves crisp edges and text, while JPG and WebP produce much smaller files.",
      },
      {
        question: "Why does 300 DPI take longer or use more memory?",
        answer: "Higher DPI multiplies canvas pixel dimensions, which requires more device memory per page.",
      },
      {
        question: "How are multi-page exports packaged?",
        answer: "Single-page exports download directly as an image; multi-page exports download as a ZIP archive.",
      },
    ],
  },
  "/pdf/text-to-pdf": {
    steps: [
      "Type or paste text, or load a plain .txt file.",
      "Select page size (A4 or Letter), font size, and page margins.",
      "Click Create PDF and download your document.",
    ],
    privacyLines: [
      "Text layout and pagination run locally in browser memory using pdf-lib.",
      "Your notes and text files are never uploaded anywhere.",
    ],
    faqs: [
      {
        question: "Does long text wrap across multiple pages automatically?",
        answer: "Yes. Lines wrap to fit the chosen page width and flow onto new pages automatically.",
      },
      {
        question: "Can I upload a .txt file instead of pasting?",
        answer: "Yes. You can load a local .txt file directly into the editor before generating the PDF.",
      },
      {
        question: "Which characters are supported?",
        answer: "Standard PDF built-in Helvetica (WinAnsi) characters are supported cleanly.",
      },
    ],
  },
  "/pdf/to-text": {
    steps: [
      "Select a PDF file from your device.",
      "Choose whether to include page header separators.",
      "Extract text, then copy it or download it as a .txt file.",
    ],
    privacyLines: [
      "Text items are read locally in browser memory with pdf.js.",
      "No document text is sent to any server.",
    ],
    faqs: [
      {
        question: "Why did my PDF return no selectable text?",
        answer: "Scanned PDFs store pages as images rather than text. Use Scanned PDF to Text (OCR) for those files.",
      },
      {
        question: "Can I turn off the page separator headers?",
        answer: "Yes. Toggle page headers off before copying or downloading the .txt output.",
      },
      {
        question: "Does this tool use OCR?",
        answer: "No. PDF to Text extracts embedded selectable text quickly without running OCR.",
      },
    ],
  },
  "/pdf/compress": {
    steps: [
      "Open a PDF file on your device.",
      "Pick a target DPI and JPEG quality, noting that text becomes non-selectable.",
      "Compress pages one at a time and compare before and after file sizes.",
    ],
    privacyLines: [
      "Each page is rendered on a local canvas and rebuilt with pdf-lib inside your browser.",
      "Your PDF never leaves your device.",
    ],
    faqs: [
      {
        question: "Why does text become non-selectable after compression?",
        answer: "Pages are re-rendered as JPEG images to reduce size, which flattens selectable text into pixels.",
      },
      {
        question: "What if the compressed PDF ends up larger than the original?",
        answer: "The tool shows both sizes, warns you if the new file is larger, and offers a download button for the original file.",
      },
      {
        question: "Why are pages processed one by one?",
        answer: "Processing sequentially keeps browser memory usage lower on large documents.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से एक PDF file खोलें।",
        "DPI और JPEG quality चुनें। ध्यान दें: ऐसा करने से PDF का text सेलेक्ट नहीं रहेगा।",
        "एक-एक पेज छोटा होने दें और पहले व बाद के file साइज़ की तुलना करें।",
      ],
      privacyLines: [
        "हर पेज आपके browser के अंदर ही canvas पर बनता है और pdf-lib से दोबारा PDF में जुड़ता है।",
        "आपकी PDF कभी आपके डिवाइस से बाहर नहीं जाती।",
      ],
      faqs: [
        {
          question: "PDF छोटा करने के बाद text सेलेक्ट क्यों नहीं होता?",
          answer: "साइज़ कम करने के लिए पेज को JPEG फ़ोटो की तरह सेव किया जाता है, इसलिए text फ़ोटो का हिस्सा बन जाता है।",
        },
        {
          question: "अगर नई PDF पुरानी से बड़ी बन जाए तो क्या करें?",
          answer: "यह टूल दोनों साइज़ दिखाता है, बड़ी file होने पर चेतावनी देता है, और पुरानी file डाउनलोड करने का बटन भी देता है।",
        },
        {
          question: "पेज एक-एक करके क्यों प्रोसेस होते हैं?",
          answer: "एक-एक करके काम करने से बड़ी PDF पर browser की मेमोरी ज़्यादा नहीं भरती और डिवाइस अटकता नहीं है।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून एक PDF file उघडा.",
        "DPI आणि JPEG quality निवडा. लक्षात ठेवा: यानंतर PDF मधील text सेलेक्ट होत नाही.",
        "एक-एक पान छोटं होऊ द्या आणि आधीचा व नंतरचा file साइज तपासा.",
      ],
      privacyLines: [
        "प्रत्येक पान तुमच्या browser मध्येच Canvas वर तयार होतं आणि pdf-lib वापरून पुन्हा PDF मध्ये जोडलं जातं.",
        "तुमची PDF कधीही तुमच्या डिवाइसच्या बाहेर जात नाही.",
      ],
      faqs: [
        {
          question: "PDF लहान केल्यावर text सेलेक्ट का होत नाही?",
          answer: "साइज कमी करण्यासाठी पान JPEG फोटोसारखं सेव्ह केलं जातं, त्यामुळे text फोटोचा भाग बनतं.",
        },
        {
          question: "नवीन PDF जुन्यापेक्षा मोठी झाली तर काय करावं?",
          answer: "हा टूल दोन्ही साइज दाखवतो, नवीन file मोठी असल्यास चेतावणी देतो आणि मूळ file डाउनलोड करण्याचं बटणही देतो.",
        },
        {
          question: "पानं एक-एक करून का प्रोसेस होतात?",
          answer: "एका-एका पानावर काम केल्यामुळे मोठ्या PDF वर browser ची मेमरी जास्त भरत नाही आणि फोन किंवा कॉम्प्युटर अटकत नाही.",
        },
      ],
    },
  },
  "/pdf/ocr": {
    steps: [
      "Select a scanned PDF and choose a render DPI (150, 200, or 300).",
      "Click Run OCR to render and recognize each page one at a time.",
      "Copy the combined text or download it as a .txt file.",
    ],
    privacyLines: [
      "Pages render with pdf.js and run through local bundled Tesseract.js files in a Web Worker.",
      "No page images, OCR data, or recognized text are sent to external servers or CDNs.",
    ],
    faqs: [
      {
        question: "Which languages does OCR support on this site?",
        answer: "This tool runs English OCR. Dedicated Hindi PDF OCR and Marathi PDF OCR tools are available separately under PDF Tools.",
      },
      {
        question: "Can I stop a long OCR job partway through?",
        answer: "Yes. Click Cancel at any time to terminate the OCR worker.",
      },
      {
        question: "Can I cache the OCR files for offline use?",
        answer: "Yes. Click \"Make OCR available offline\" on the page to store the local worker, WASM cores, and language data in browser cache.",
      },
    ],
    hi: {
      steps: [
        "एक स्कैन की हुई PDF चुनें और DPI (150, 200 या 300) सेट करें।",
        "OCR चलाने के बटन पर क्लिक करें ताकि हर पेज से एक-एक करके text पढ़ा जा सके।",
        "सारा text कॉपी करें या .txt file के रूप में डाउनलोड करें।",
      ],
      privacyLines: [
        "पेज pdf.js से रेंडर होते हैं और इसी साइट पर रखे Tesseract.js से browser के अंदर ही OCR चलता है।",
        "आपके पेज की फ़ोटो, OCR डेटा या निकाला गया text किसी बाहरी सर्वर पर नहीं जाता।",
      ],
      faqs: [
        {
          question: "यह OCR किन भाषाओं को पढ़ता है?",
          answer: "यह टूल English text के लिए है। हिन्दी और मराठी स्कैन PDF के लिए अलग OCR टूल PDF टूल्स में उपलब्ध हैं।",
        },
        {
          question: "क्या मैं लंबे OCR काम को बीच में रोक सकता हूँ?",
          answer: "हाँ, किसी भी समय कैंसिल बटन दबाकर OCR प्रोसेस को रोक सकते हैं।",
        },
        {
          question: "क्या इसे ऑफ़लाइन इस्तेमाल किया जा सकता है?",
          answer: "हाँ, पहली बार इंटरनेट से पेज की लोकल OCR file लोड कर लें और ऑफ़लाइन बटन से browser कैश में सेव कर लें। आपकी file कभी upload नहीं होती।",
        },
      ],
    },
    mr: {
      steps: [
        "स्कॅन केलेली PDF निवडा आणि DPI (150, 200 किंवा 300) ठरवा.",
        "OCR सुरू करण्याच्या बटणावर क्लिक करा, म्हणजे प्रत्येक पानावरून एक-एक करून text वाचलं जाईल.",
        "सगळं text कॉपी करा किंवा .txt file म्हणून डाउनलोड करा.",
      ],
      privacyLines: [
        "पानं pdf.js ने रेंडर होतात आणि या साइटवरच असलेल्या Tesseract.js मधून browser मध्येच OCR चालतं.",
        "तुमच्या पानांचे फोटो, OCR डेटा किंवा काढलेलं text कोणत्याही बाहेरच्या सर्व्हरवर जात नाही.",
      ],
      faqs: [
        {
          question: "हा OCR कोणत्या भाषा वाचतो?",
          answer: "हा टूल English text साठी आहे. मराठी आणि हिंदी स्कॅन PDF साठी वेगळे OCR टूल PDF टूल्समध्ये उपलब्ध आहेत.",
        },
        {
          question: "मोठं OCR काम मध्येच थांबवता येतं का?",
          answer: "हो, केव्हाही रद्द करा बटण दाबून OCR प्रक्रिया थांबवू शकता.",
        },
        {
          question: "हे ऑफलाइन वापरता येतं का?",
          answer: "हो, पहिल्यांदा इंटरनेटवरून या साइटच्या लोकल OCR file लोड करा आणि ऑफलाइन बटणाने browser कॅशमध्ये सेव्ह करा. तुमची file कधी अपलोड होत नाही.",
        },
      ],
    },
  },
  "/pdf/hindi-ocr": {
    steps: [
      "Select a scanned PDF containing Hindi (Devanagari) text and choose a render DPI (150, 200, or 300).",
      "Click Run OCR to render and recognize each page one at a time locally.",
      "Copy the extracted Hindi text or download it as a .txt file.",
    ],
    privacyLines: [
      "Pages render with pdf.js and run through local bundled Tesseract.js worker, WASM cores, and Hindi trained data (~1.4 MB).",
      "No PDF pages, language files, or extracted Hindi text leave your browser or contact external CDNs.",
    ],
    faqs: [
      {
        question: "Does Hindi PDF OCR upload my PDF or recognized text?",
        answer: "No. Connect to the internet the first time you use this tool so your browser can load the local Hindi OCR data from this host—your files are never uploaded.",
      },
      {
        question: "What DPI should I pick for Hindi Devanagari text?",
        answer: "200 DPI works well for most clear scans. Switch to 300 DPI for small print, faint ink, or dense Devanagari matras.",
      },
      {
        question: "Looking for English or Marathi PDF OCR instead?",
        answer: "Dedicated Scanned PDF to Text (English) and Marathi PDF OCR tools are available separately under PDF Tools.",
      },
    ],
  },
  "/pdf/marathi-ocr": {
    steps: [
      "Select a scanned PDF containing Marathi (Devanagari) text and choose a render DPI (150, 200, or 300).",
      "Click Run OCR to render and recognize each page one at a time locally.",
      "Copy the extracted Marathi text or download it as a .txt file.",
    ],
    privacyLines: [
      "Pages render with pdf.js and run through local bundled Tesseract.js worker, WASM cores, and Marathi trained data (~1.9 MB).",
      "No PDF pages, language files, or extracted Marathi text leave your browser or contact external CDNs.",
    ],
    faqs: [
      {
        question: "Does Marathi PDF OCR upload my PDF or recognized text?",
        answer: "No. Connect to the internet the first time you use this tool so your browser can load the local Marathi OCR data from this host—your files are never uploaded.",
      },
      {
        question: "What DPI should I pick for Marathi Devanagari documents?",
        answer: "200 DPI works well for clean scans. Use 300 DPI if the scan has small letters, dense Devanagari conjuncts, or low contrast.",
      },
      {
        question: "Looking for English or Hindi PDF OCR instead?",
        answer: "Dedicated Scanned PDF to Text (English) and Hindi PDF OCR tools are available separately under PDF Tools.",
      },
    ],
  },
};
