import type { ToolGuideContent } from '../types';

export const OPTIMIZE_OCR_COMPRESS_CONTENT: Record<string, ToolGuideContent> = {
  "/pdf/compress": {
    steps: [
      "Open one or multiple PDF files on your device.",
      "Pick Quality & DPI or set a target file size (KB/MB), noting that text becomes non-selectable.",
      "Compress files locally and download them separately or together as a ZIP archive.",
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
        "अपने डिवाइस से एक या कई PDF फ़ाइलें खोलें।",
        "DPI व JPEG क्वालिटी चुनें या तय फ़ाइल साइज़ (KB/MB) डालें। ध्यान दें: ऐसा करने से PDF का text सेलेक्ट नहीं रहेगा।",
        "फ़ाइलें लोकल प्रोसेस होने दें और उन्हें अलग-अलग या ZIP फ़ाइल के रूप में डाउनलोड करें।",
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
        "तुमच्या डिवाइसवरून एक किंवा अनेक PDF फाइली उघडा.",
        "DPI व JPEG क्वालिटी निवडा किंवा ठरलेला फाइल साइज (KB/MB) टाका. लक्षात ठेवा: यानंतर PDF मधील मजकूर निवडता येणार नाही.",
        "फाइली स्थानिक पातळीवर लहान झाल्यावर त्या वेगवेगळ्या किंवा एकत्र ZIP मध्ये डाउनलोड करा.",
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
};
