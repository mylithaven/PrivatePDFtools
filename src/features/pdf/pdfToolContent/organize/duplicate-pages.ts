import type { ToolGuideContent } from '../types';

export const ORGANIZE_DUPLICATE_PAGES_CONTENT: Record<string, ToolGuideContent> = {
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
    hi: {
      steps: [
        "सभी पेजों का प्रीव्यू देखने के लिए अपने डिवाइस से एक PDF file चुनें।",
        "किसी भी पेज के तुरंत बाद उसकी कॉपी जोड़ने के लिए \"+ कॉपी\" बटन दबाएँ।",
        "नई जोड़ी गई कॉपियों के साथ PDF डाउनलोड करने के लिए सेव बटन पर क्लिक करें।",
      ],
      privacyLines: [
        "पेज कॉपी करने का काम pdf-lib से सीधे आपके browser की मेमोरी में होता है।",
        "आपकी file पूरी तरह आपके डिवाइस पर ही सुरक्षित रहती हैं।",
      ],
      faqs: [
        {
          question: "क्या मैं एक ही पेज की कई कॉपी बना सकता हूँ?",
          answer: "हाँ। जितनी कॉपी चाहिए, उतनी बार \"+ कॉपी\" बटन पर क्लिक करें।",
        },
        {
          question: "अगर ज़्यादा बार क्लिक हो जाए तो क्या अतिरिक्त कॉपी हटा सकते हैं?",
          answer: "हाँ। किसी भी कार्ड पर हटाएँ बटन दबाएँ या दोबारा शुरू करने के लिए रीसेट चुनें।",
        },
        {
          question: "क्या पेज कॉपी करने से उसकी quality कम होती है?",
          answer: "नहीं। pdf-lib बिना resolution घटाए पेज को सीधे कॉपी करता है।",
        },
      ],
    },
    mr: {
      steps: [
        "सर्व पानांचा प्रिव्ह्यू पाहण्यासाठी तुमच्या डिवाइसवरून एक PDF file निवडा.",
        "कोणत्याही पानानंतर लगेच त्याची कॉपी जोडण्यासाठी \"+ कॉपी\" बटण दाबा.",
        "जोडलेल्या कॉपींसह PDF डाउनलोड करण्यासाठी सेव्ह बटणावर क्लिक करा.",
      ],
      privacyLines: [
        "पानं कॉपी करण्याचं काम pdf-lib ने थेट तुमच्या browser मेमरीमध्ये होतं.",
        "तुमच्या file पूर्णपणे तुमच्या डिवाइसवरच सुरक्षित राहतात.",
      ],
      faqs: [
        {
          question: "मी एकाच पानाच्या अनेक कॉपी बनवू शकतो का?",
          answer: "हो. जितक्या कॉपी हव्यात तितक्या वेळा \"+ कॉपी\" बटणावर क्लिक करा.",
        },
        {
          question: "जास्त वेळा क्लिक झालं तर जास्तीची कॉपी काढता येते का?",
          answer: "हो. कोणत्याही कार्डवर काढा बटण दाबा किंवा पुन्हा सुरू करण्यासाठी Reset निवडा.",
        },
        {
          question: "पान कॉपी केल्यावर त्याची quality कमी होते का?",
          answer: "नाही. pdf-lib कोणतीही स्पष्टता कमी न करता पान थेट कॉपी करतं.",
        },
      ],
    },
  },
};
