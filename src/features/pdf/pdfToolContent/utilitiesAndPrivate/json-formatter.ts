import type { ToolGuideContent } from '../types';

export const UTILITIES_PRIVATE_JSON_FORMATTER_CONTENT: Record<string, ToolGuideContent> = {
  "/developer/json-formatter": {
    steps: [
      "Paste JSON into the input box to validate it live with JSON.parse.",
      "Choose an indent size (2 spaces, 4 spaces, or Tab) and optionally check Sort keys (A–Z).",
      "Click Format or Minify, then Copy or Download .json.",
    ],
    privacyLines: [
      "JSON parsing, formatting, minifying, and key sorting run strictly in browser memory using JSON.parse only (never eval).",
      "No JSON payloads are saved, logged, or sent over the network.",
    ],
    faqs: [
      {
        question: "Does this tool use eval() to parse JSON?",
        answer: "No. It uses the browser’s native JSON.parse() exclusively, so pasted input is never executed as JavaScript.",
      },
      {
        question: "Does sorting keys change array order?",
        answer: "No. Only object keys are sorted alphabetically (recursively); array item order is preserved exactly.",
      },
      {
        question: "How does it locate syntax errors?",
        answer: "It reads the engine’s reported line/column or character position and displays the exact line number, column number, and offending line snippet.",
      },
    ],
    hi: {
      steps: [
        "अपना JSON इनपुट बॉक्स में पेस्ट करें — यह तुरंत JSON.parse से जाँच लिया जाएगा।",
        "इन्डेंट का आकार (2 स्पेस, 4 स्पेस या Tab) चुनें और चाहें तो Sort keys (A–Z) चालू करें।",
        "Format या Minify दबाएँ, फिर परिणाम को कॉपी करें या .json file के रूप में डाउनलोड करें।",
      ],
      privacyLines: [
        "JSON जाँचने, सजाने और छोटा करने का पूरा काम केवल JSON.parse से आपके browser की मेमोरी में होता है (कभी eval नहीं)।",
        "आपका कोई भी JSON डेटा न कहीं सेव होता है, न लॉग होता है और न नेटवर्क पर भेजा जाता है।",
      ],
      faqs: [
        {
          question: "सुरक्षा नोट: क्या यह टूल JSON पढ़ने के लिए eval() इस्तेमाल करता है?",
          answer: "नहीं। यह केवल browser के सुरक्षित JSON.parse() का उपयोग करता है, इसलिए पेस्ट किया गया कोड कभी चलता नहीं है।",
        },
        {
          question: "क्या Sort keys चालू करने से ऐरे (array) का क्रम बदल जाता है?",
          answer: "नहीं। केवल ऑब्जेक्ट की कुंजियाँ (keys) A से Z के क्रम में लगती हैं; ऐरे के आइटम अपने पुराने क्रम में ही रहते हैं।",
        },
        {
          question: "सुझाव: सिंटैक्स की गलती कैसे पकड़ी जाती है?",
          answer: "गलती मिलने पर टूल इंजन से सही लाइन नंबर, कॉलम नंबर और गलती वाली लाइन का हिस्सा तुरंत दिखा देता है।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमचा JSON इनपुट बॉक्समध्ये पेस्ट करा — तो लगेच JSON.parse ने तपासला जाईल.",
        "इन्डेंटचा आकार (2 स्पेस, 4 स्पेस किंवा Tab) निवडा आणि हवं असल्यास Sort keys (A–Z) चालू करा.",
        "Format किंवा Minify दाबा, नंतर आउटपुट कॉपी करा किंवा .json file म्हणून डाउनलोड करा.",
      ],
      privacyLines: [
        "JSON तपासणं, नीट लावणं आणि लहान करणं हे सगळं फक्त JSON.parse ने तुमच्या browser मेमरीमध्ये होतं (कधीही eval नाही).",
        "तुमचा कोणताही JSON डेटा कुठेही सेव्ह होत नाही, रेकॉर्ड होत नाही किंवा नेटवर्कवर पाठवला जात नाही.",
      ],
      faqs: [
        {
          question: "सुरक्षा टीप: हा टूल JSON वाचण्यासाठी eval() वापरतो का?",
          answer: "नाही. हा फक्त browser चं सुरक्षित JSON.parse() वापरतो, त्यामुळे पेस्ट केलेला डेटा कधीही कोड म्हणून चालत नाही.",
        },
        {
          question: "Sort keys चालू केल्यास अ‍ॅरे (array) मधील क्रम बदलतो का?",
          answer: "नाही. फक्त ऑब्जेक्टमधील की (keys) A ते Z क्रमाने लावल्या जातात; अ‍ॅरेमधील आयटम त्यांच्या मूळ क्रमानेच राहतात.",
        },
        {
          question: "टीप: चूक नेमकी कुठे आहे ते कसं कळतं?",
          answer: "चूक सापडल्यास हा टूल अचूक ओळ क्रमांक, स्तंभ क्रमांक आणि चूक असलेल्या ओळीचा भाग लगेच दाखवतो.",
        },
      ],
    },
  },
};
