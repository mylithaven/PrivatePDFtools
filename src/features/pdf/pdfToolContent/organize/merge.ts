import type { ToolGuideContent } from '../types';

export const ORGANIZE_MERGE_CONTENT: Record<string, ToolGuideContent> = {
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
    hi: {
      steps: [
        "दो या ज़्यादा PDF file चुनें।",
        "file को ऊपर-नीचे खींचकर या तीर बटन से सही क्रम में लगाएँ।",
        "PDF जोड़ने के बटन पर क्लिक करें और नई file डाउनलोड करें।",
      ],
      privacyLines: [
        "सारा काम आपके browser की मेमोरी में pdf-lib से होता है। आपकी file इस डिवाइस से बाहर नहीं जाती।",
        "file हटाने, रीसेट करने या टैब बंद करने पर आपकी PDF मेमोरी से साफ़ हो जाती हैं।",
      ],
      faqs: [
        {
          question: "क्या जोड़ने से पहले मैं file का क्रम बदल सकता हूँ?",
          answer: "हाँ, जोड़ने से पहले आप लिस्ट में PDF file का क्रम बदल सकते हैं। अगर बाद में अलग-अलग पेज आगे-पीछे करने हों, तो पेज एडिटर टूल इस्तेमाल करें।",
        },
        {
          question: "अगर किसी PDF पर पासवर्ड लगा हो तो क्या होगा?",
          answer: "आपसे पासवर्ड पूछा जाएगा ताकि यह टूल आपके डिवाइस की मेमोरी में उस file को खोल सके। पासवर्ड कहीं भेजा नहीं जाता।",
        },
        {
          question: "क्या file के साइज़ की कोई सीमा है?",
          answer: "सर्वर की कोई सीमा नहीं है, लेकिन browser की मेमोरी की सीमा लागू होती है। 50 MB से बड़ी एक file या कुल 200 MB से ज़्यादा होने पर चेतावनी दिखती है।",
        },
      ],
    },
    mr: {
      steps: [
        "दोन किंवा जास्त PDF file निवडा.",
        "file वर-खाली ओढून किंवा बाण बटण वापरून योग्य क्रमाने लावा.",
        "PDF जोडा बटणावर क्लिक करा आणि नवीन file डाउनलोड करा.",
      ],
      privacyLines: [
        "सगळं काम तुमच्या browser मेमरीमध्ये pdf-lib वापरून होतं. तुमची file या डिवाइसच्या बाहेर जात नाही.",
        "file काढली, Reset केलं किंवा टॅब बंद केला की तुमच्या PDF मेमरीमधून साफ होतात.",
      ],
      faqs: [
        {
          question: "जोडण्याआधी मी file चा क्रम बदलू शकतो का?",
          answer: "हो, जोडण्याआधी तुम्ही लिस्टमध्ये PDF file चा क्रम बदलू शकता. नंतर वेगळी पानं पुढे-मागे करायची असतील, तर पेज एडिटर टूल वापरा.",
        },
        {
          question: "एखाद्या PDF ला पासवर्ड असेल तर काय होईल?",
          answer: "तुम्हाला पासवर्ड विचारला जाईल, जेणेकरून टूल तुमच्या डिवाइसच्या मेमरीमध्ये ती file उघडू शकेल. पासवर्ड कुठेही पाठवला जात नाही.",
        },
        {
          question: "file च्या साइजची काही मर्यादा आहे का?",
          answer: "सर्व्हरची मर्यादा नाही, पण browser च्या मेमरीची मर्यादा लागते. एक file 50 MB पेक्षा मोठी किंवा एकूण 200 MB पेक्षा जास्त असल्यास चेतावणी दिसते.",
        },
      ],
    },
  },
};
