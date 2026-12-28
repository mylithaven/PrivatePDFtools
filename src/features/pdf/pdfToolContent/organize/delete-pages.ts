import type { ToolGuideContent } from '../types';

export const ORGANIZE_DELETE_PAGES_CONTENT: Record<string, ToolGuideContent> = {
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
    hi: {
      steps: [
        "हर पेज का प्रीव्यू देखने के लिए अपने डिवाइस से एक PDF file चुनें।",
        "जिन पेजों को हटाना है उन पर क्लिक करें, या जल्दी चुनने के लिए \"2, 5-7\" जैसे पेज नंबर लिखें।",
        "सेव बटन दबाएँ और हटाए गए पेजों के बिना नई साफ़ PDF file डाउनलोड करें।",
      ],
      privacyLines: [
        "पेज प्रीव्यू और पेज हटाने का काम pdf.js व pdf-lib से सीधे आपके browser की मेमोरी में होता है।",
        "आपकी असली PDF file आपके डिवाइस पर सुरक्षित रहती है और कभी upload नहीं होती।",
      ],
      faqs: [
        {
          question: "क्या पेज हटाने से मेरी असली PDF file बदल जाती है?",
          answer: "नहीं। आपकी पुरानी file बिल्कुल वैसी ही रहती है और केवल रखे गए पेजों की एक नई PDF file डाउनलोड होती है।",
        },
        {
          question: "सुझाव: क्या सेव करने से पहले हटाने के लिए चुने पेज को वापस जोड़ा जा सकता है?",
          answer: "हाँ। सेव करने से पहले किसी भी समय उस पेज पर दोबारा क्लिक करें या सभी पेज रखने वाला बटन दबाएँ।",
        },
        {
          question: "क्या 4 से 8 जैसे कई पेज एक साथ हटाए जा सकते हैं?",
          answer: "हाँ। बॉक्स में \"4-8\" लिखकर हटाने के लिए चुनें दबाएँ या सीधे उन पेजों पर क्लिक करें।",
        },
      ],
    },
    mr: {
      steps: [
        "प्रत्येक पानाचा प्रिव्ह्यू पाहण्यासाठी तुमच्या डिवाइसवरून एक PDF file निवडा.",
        "जी पानं काढायची आहेत त्यावर क्लिक करा, किंवा झटपट निवडण्यासाठी \"2, 5-7\" असे पान नंबर लिहा.",
        "सेव्ह बटण दाबा आणि काढलेल्या पानांशिवाय नवीन स्वच्छ PDF file डाउनलोड करा.",
      ],
      privacyLines: [
        "पानांचा प्रिव्ह्यू आणि पानं काढण्याचं काम pdf.js आणि pdf-lib ने थेट तुमच्या browser मेमरीमध्ये होतं.",
        "तुमची मूळ PDF file तुमच्या डिवाइसवर तशीच राहते आणि कधीही अपलोड होत नाही.",
      ],
      faqs: [
        {
          question: "पानं काढल्यामुळे माझी मूळ PDF file बदलते का?",
          answer: "नाही. तुमची मूळ file तशीच राहते आणि फक्त ठेवलेल्या पानांची एक नवीन PDF file डाउनलोड होते.",
        },
        {
          question: "टीप: सेव्ह करण्याआधी काढण्यासाठी निवडलेलं पान परत ठेवता येतं का?",
          answer: "हो. सेव्ह करण्याआधी केव्हाही त्या पानावर पुन्हा क्लिक करा किंवा सर्व पानं ठेवण्याचं बटण दाबा.",
        },
        {
          question: "4 ते 8 अशी अनेक पानं एकाच वेळी काढता येतात का?",
          answer: "हो. बॉक्समध्ये \"4-8\" लिहून काढण्यासाठी निवडा बटण दाबा किंवा थेट त्या पानांवर क्लिक करा.",
        },
      ],
    },
  },
};
