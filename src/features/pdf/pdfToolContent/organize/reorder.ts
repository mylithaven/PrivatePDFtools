import type { ToolGuideContent } from '../types';

export const ORGANIZE_REORDER_CONTENT: Record<string, ToolGuideContent> = {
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
    hi: {
      steps: [
        "मौजूदा क्रम में पेज प्रीव्यू देखने के लिए एक PDF file चुनें।",
        "पेजों को नई जगह खींचकर छोड़ें या तीर बटन से आगे-पीछे करें।",
        "नए क्रम में सेव करने के बटन पर क्लिक करें और अपडेट PDF डाउनलोड करें।",
      ],
      privacyLines: [
        "सभी प्रीव्यू और पेज क्रम बदलने का काम सीधे आपके browser में होता है।",
        "कोई भी file किसी सर्वर पर upload या सेव नहीं होती।",
      ],
      faqs: [
        {
          question: "क्या फ़ोन या टैबलेट पर बिना खींचे भी पेजों का क्रम बदल सकते हैं?",
          answer: "हाँ। ड्रैग करने के साथ-साथ हर पेज कार्ड पर बाएँ और दाएँ तीर बटन भी दिए गए हैं।",
        },
        {
          question: "क्या क्रम बदलने से text की सफ़ाई या पेज लिंक बदलते हैं?",
          answer: "नहीं। बिना पासवर्ड वाली PDF के पेज दोबारा बनाए बिना सीधे नए क्रम में कॉपी होते हैं।",
        },
        {
          question: "गलती होने पर क्या मैं असली क्रम वापस ला सकता हूँ?",
          answer: "हाँ। डाउनलोड करने से पहले किसी भी समय ऊपर दिए क्रम रीसेट बटन पर क्लिक करें।",
        },
      ],
    },
    mr: {
      steps: [
        "सध्याच्या क्रमानुसार पानांचा प्रिव्ह्यू पाहण्यासाठी एक PDF file निवडा.",
        "पानं नवीन जागी ड्रॅग करून सोडा किंवा बाण बटणांनी पुढे-मागे सरकवा.",
        "नवीन क्रमाने सेव्ह करण्याच्या बटणावर क्लिक करा आणि अपडेटेड PDF डाउनलोड करा.",
      ],
      privacyLines: [
        "सर्व प्रिव्ह्यू आणि पानांचा क्रम बदलण्याचं काम थेट तुमच्या browser मध्ये होतं.",
        "कोणतीही file कोणत्याही सर्व्हरवर अपलोड किंवा सेव्ह होत नाही.",
      ],
      faqs: [
        {
          question: "फोन किंवा टॅबलेटवर ड्रॅग न करता पानांचा क्रम बदलता येतो का?",
          answer: "हो. ड्रॅग करण्यासोबत प्रत्येक पानाच्या कार्डवर डावे आणि उजवे बाण बटणही दिले आहेत.",
        },
        {
          question: "क्रम बदलल्यामुळे text ची स्पष्टता किंवा पानातील लिंक बदलतात का?",
          answer: "नाही. पासवर्ड नसलेल्या PDF मधील पानं पुन्हा तयार न करता थेट नवीन क्रमाने कॉपी होतात.",
        },
        {
          question: "चूक झाली तर मी मूळ क्रम परत आणू शकतो का?",
          answer: "हो. डाउनलोड करण्याआधी केव्हाही वरच्या क्रम Reset बटणावर क्लिक करा.",
        },
      ],
    },
  },
};
