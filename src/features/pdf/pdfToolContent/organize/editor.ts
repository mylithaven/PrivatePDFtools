import type { ToolGuideContent } from '../types';

export const ORGANIZE_EDITOR_CONTENT: Record<string, ToolGuideContent> = {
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
    hi: {
      steps: [
        "सभी पेजों के प्रीव्यू देखने के लिए अपने डिवाइस से एक PDF file चुनें।",
        "एक ही स्क्रीन पर पेजों का क्रम बदलें, घुमाएँ, कॉपी करें, हटाएँ या उल्टा करें।",
        "अपडेट की गई PDF file सेव और डाउनलोड करें।",
      ],
      privacyLines: [
        "प्रीव्यू और सभी बदलाव pdf.js और pdf-lib की मदद से सीधे आपके browser की मेमोरी में होते हैं।",
        "कोई भी file upload नहीं होती, सर्वर पर सेव नहीं होती और न ही ट्रैक की जाती है।",
      ],
      faqs: [
        {
          question: "क्या डाउनलोड करने से पहले बदलाव वापस लिए जा सकते हैं?",
          answer: "हाँ। आप पेजों में आगे भी बदलाव कर सकते हैं या अपनी असली file को छुए बिना मूल क्रम वापस लाने के लिए Restore दबा सकते हैं।",
        },
        {
          question: "क्या डाउनलोड की गई PDF में पेजों का घुमाव सेव रहता है?",
          answer: "हाँ। हर पेज का घुमाव कोण pdf-lib की मदद से नई PDF file में पक्का सेव होता है।",
        },
        {
          question: "अगर मुझे सिर्फ़ पेज घुमाने या हटाने जैसा एक काम करना हो तो?",
          answer: "आप सीधे अलग से बने Rotate PDF, Delete PDF Pages, Reorder PDF Pages, Duplicate PDF Pages या Reverse PDF Pages टूल भी खोल सकते हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "सर्व पानांचे प्रिव्ह्यू पाहण्यासाठी तुमच्या डिवाइसवरून एक PDF file निवडा.",
        "एकाच स्क्रीनवर पानांचा क्रम बदला, फिरवा, कॉपी करा, काढा किंवा उलटा करा.",
        "अपडेट केलेली PDF file सेव्ह आणि डाउनलोड करा.",
      ],
      privacyLines: [
        "प्रिव्ह्यू आणि सर्व बदल pdf.js आणि pdf-lib वापरून थेट तुमच्या browser मेमरीमध्ये होतात.",
        "कोणतीही file upload होत नाही, सर्व्हरवर सेव्ह होत नाही आणि ट्रॅक केली जात नाही.",
      ],
      faqs: [
        {
          question: "डाउनलोड करण्याआधी बदल परत पूर्ववत करता येतात का?",
          answer: "हो. तुम्ही पानांमध्ये बदल करत राहू शकता किंवा मूळ file ला धक्का न लावता सुरुवातीचा क्रम परत आणण्यासाठी Restore दाबू शकता.",
        },
        {
          question: "डाउनलोड केलेल्या PDF मध्ये पानांचे फिरवणे सेव्ह राहते का?",
          answer: "हो. प्रत्येक पानाचा फिरवलेला कोन pdf-lib वापरून नवीन PDF file मध्ये कायमचा सेव्ह होतो.",
        },
        {
          question: "मला फक्त पान फिरवणे किंवा काढणे असे एकच काम करायचे असेल तर?",
          answer: "तुम्ही थेट स्वतंत्र Rotate PDF, Delete PDF Pages, Reorder PDF Pages, Duplicate PDF Pages किंवा Reverse PDF Pages टूलही उघडू शकता.",
        },
      ],
    },
  },
};
