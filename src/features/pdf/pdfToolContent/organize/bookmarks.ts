import type { ToolGuideContent } from '../types';

export const ORGANIZE_BOOKMARKS_CONTENT: Record<string, ToolGuideContent> = {
  "/pdf/bookmarks": {
    steps: [
      "Choose a PDF file to read and display its existing bookmarks (title, page number, and indent level).",
      "Import the existing list or add rows manually, editing titles (Hindi, Marathi, and English supported), page numbers, order, and indent levels.",
      "Click Save PDF to download a new copy with the entire bookmark tree replaced and PageMode set to UseOutlines.",
    ],
    privacyLines: [
      "Bookmarks are parsed with pdf.js and written with low-level pdf-lib Outlines objects strictly in browser memory.",
      "Your PDF is never uploaded, and Unicode titles are encoded as UTF-16BE locally.",
    ],
    faqs: [
      {
        question: "Does saving bookmarks affect existing digital signatures?",
        answer: "Yes. Re-saving any PDF with pdf-lib modifies the file structure and invalidates existing digital signatures. Always keep a copy of the original signed PDF.",
      },
      {
        question: "Do Hindi and Marathi bookmark titles work?",
        answer: "Yes. Titles are encoded as UTF-16BE hex strings with a BOM prefix so Devanagari characters display correctly in PDF readers.",
      },
      {
        question: "What happens with password-protected PDFs?",
        answer: "You can enter the password to view bookmarks in memory, but unlocking inside pdf-lib rebuilds pages as images. To keep selectable text, unlock the PDF first with Unlock PDF.",
      },
    ],
    hi: {
      steps: [
        "मौजूदा बुकमार्क (शीर्षक, पेज नंबर और इंडेंट लेवल) देखने के लिए एक PDF file चुनें।",
        "मौजूदा लिस्ट इम्पोर्ट करें या नई लाइन जोड़ें, हिन्दी, मराठी या English में शीर्षक, पेज नंबर, क्रम व इंडेंट बदलें।",
        "पूरे बुकमार्क ट्री और PageMode = UseOutlines के साथ नई कॉपी डाउनलोड करने के लिए PDF सेव करें।",
      ],
      privacyLines: [
        "बुकमार्क pdf.js से पढ़े जाते हैं और pdf-lib Outlines ऑब्जेक्ट से सीधे आपके browser की मेमोरी में लिखे जाते हैं।",
        "आपकी PDF कभी upload नहीं होती और Unicode शीर्षक लोकल स्तर पर UTF-16BE में एन्कोड होते हैं।",
      ],
      faqs: [
        {
          question: "क्या बुकमार्क सेव करने से मौजूदा डिजिटल साइन पर असर पड़ता है?",
          answer: "हाँ। pdf-lib से किसी भी PDF को दोबारा सेव करने पर उसकी संरचना बदलती है और पुराने डिजिटल साइन अमान्य हो जाते हैं। साइन की हुई असली PDF की कॉपी हमेशा अलग रखें।",
        },
        {
          question: "क्या हिन्दी और मराठी में बुकमार्क शीर्षक काम करते हैं?",
          answer: "हाँ। शीर्षक BOM के साथ UTF-16BE हेक्स स्ट्रिंग में सेव होते हैं ताकि PDF रीडर में देवनागरी अक्षर सही दिखें।",
        },
        {
          question: "पासवर्ड वाली PDF के साथ क्या होता है?",
          answer: "आप मेमोरी में बुकमार्क देखने के लिए पासवर्ड डाल सकते हैं, पर सेव करते समय पेज image के रूप में दोबारा बनते हैं। text सेलेक्ट रखने के लिए पहले Unlock PDF टूल इस्तेमाल करें।",
        },
      ],
    },
    mr: {
      steps: [
        "सध्याचे बुकमार्क (शीर्षक, पान नंबर आणि इंडेंट पातळी) पाहण्यासाठी एक PDF file निवडा.",
        "विद्यमान यादी इम्पोर्ट करा किंवा नवीन ओळी जोडा, मराठी, हिंदी किंवा English मध्ये शीर्षक, पान नंबर, क्रम व इंडेंट बदला.",
        "संपूर्ण बुकमार्क ट्री आणि PageMode = UseOutlines सह नवीन कॉपी डाउनलोड करण्यासाठी PDF सेव्ह करा.",
      ],
      privacyLines: [
        "बुकमार्क pdf.js ने वाचले जातात आणि pdf-lib Outlines ऑब्जेक्ट्सने थेट तुमच्या browser मेमरीमध्ये लिहिले जातात.",
        "तुमची PDF कधीही अपलोड होत नाही आणि Unicode शीर्षके लोकली UTF-16BE मध्ये एन्कोड होतात.",
      ],
      faqs: [
        {
          question: "बुकमार्क सेव्ह केल्यामुळे डिजिटल स्वाक्षऱ्यांवर परिणाम होतो का?",
          answer: "हो. pdf-lib ने कोणतीही PDF पुन्हा सेव्ह केल्याने तिची रचना बदलते आणि आधीच्या डिजिटल स्वाक्षऱ्या अवैध ठरतात. मूळ स्वाक्षरी असलेली PDF नेहमी जपून ठेवा.",
        },
        {
          question: "मराठी आणि हिंदीतील बुकमार्क शीर्षके चालतात का?",
          answer: "हो. शीर्षके BOM सह UTF-16BE हेक्स स्ट्रिंगमध्ये सेव्ह केली जातात, त्यामुळे PDF रीडरमध्ये देवनागरी अक्षरे अचूक दिसतात.",
        },
        {
          question: "पासवर्ड असलेल्या PDF चे काय होते?",
          answer: "मेमरीमध्ये बुकमार्क पाहण्यासाठी पासवर्ड टाकता येतो, पण सेव्ह करताना पानं image म्हणून पुन्हा तयार होतात. text निवडता येण्यासाठी आधी Unlock PDF टूल वापरा.",
        },
      ],
    },
  },
};
