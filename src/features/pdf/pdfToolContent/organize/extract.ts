import type { ToolGuideContent } from '../types';

export const ORGANIZE_EXTRACT_CONTENT: Record<string, ToolGuideContent> = {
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
    hi: {
      steps: [
        "हर पेज का प्रीव्यू देखने के लिए अपने डिवाइस से एक PDF file चुनें।",
        "जिन पेजों को रखना है उन पर क्लिक करके चुनें।",
        "चुने हुए पेजों को एक PDF या अलग-अलग file के ZIP के रूप में डाउनलोड करें।",
      ],
      privacyLines: [
        "पेज प्रीव्यू pdf.js से और पेज निकालने का काम pdf-lib से सीधे आपके browser में होता है।",
        "शुरू से आखिर तक आपकी असली PDF आपके डिवाइस पर ही रहती है।",
      ],
      faqs: [
        {
          question: "क्या मैं अलग-अलग नंबर के पेजों को एक ही PDF में निकाल सकता हूँ?",
          answer: "हाँ। आप कोई भी पेज चुनकर उन्हें एक ही नई PDF file में साथ सेव कर सकते हैं।",
        },
        {
          question: "क्या पेज निकालने से मेरी असली PDF बदल जाती है?",
          answer: "नहीं। आपकी असली file बिल्कुल वैसी ही रहती है और डाउनलोड के लिए एक नई file बनती है।",
        },
        {
          question: "बड़ी PDF में प्रीव्यू धीरे-धीरे क्यों लोड होते हैं?",
          answer: "browser की मेमोरी ज़्यादा न भरे, इसलिए हर पेज का प्रीव्यू आपके डिवाइस पर एक-एक करके बनाया जाता है।",
        },
      ],
    },
    mr: {
      steps: [
        "प्रत्येक पानाचा प्रिव्ह्यू पाहण्यासाठी तुमच्या डिवाइसवरून एक PDF file निवडा.",
        "जी पानं ठेवायची आहेत त्यावर क्लिक करून ती निवडा.",
        "निवडलेली पानं एका PDF किंवा वेगवेगळ्या file च्या ZIP मध्ये डाउनलोड करा.",
      ],
      privacyLines: [
        "पानांचा प्रिव्ह्यू pdf.js ने आणि पानं काढण्याचं काम pdf-lib ने थेट तुमच्या browser मध्ये होतं.",
        "सुरुवातीपासून शेवटपर्यंत तुमची मूळ PDF तुमच्या डिवाइसवरच राहते.",
      ],
      faqs: [
        {
          question: "मी वेगवेगळ्या नंबरची पानं एकाच PDF मध्ये काढू शकतो का?",
          answer: "हो. तुम्ही कोणतीही पानं निवडून ती एकत्र एकाच नवीन PDF file मध्ये सेव्ह करू शकता.",
        },
        {
          question: "पानं काढल्यामुळे माझी मूळ PDF बदलते का?",
          answer: "नाही. तुमची मूळ file तशीच राहते आणि डाउनलोडसाठी एक नवीन file तयार होते.",
        },
        {
          question: "मोठ्या PDF मध्ये प्रिव्ह्यू हळूहळू का लोड होतात?",
          answer: "browser ची मेमरी जास्त भरू नये म्हणून प्रत्येक पानाचा प्रिव्ह्यू तुमच्या डिवाइसवर एक-एक करून तयार केला जातो.",
        },
      ],
    },
  },
};
