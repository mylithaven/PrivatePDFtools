import type { ToolGuideContent } from '../types';

export const UTILITIES_PRIVATE_BASE64_CONTENT: Record<string, ToolGuideContent> = {
  "/developer/base64": {
    steps: [
      "Pick Text (UTF-8) to encode or decode text (English, Hindi, Marathi, or emoji), or switch to File / Image.",
      "Toggle URL-safe if you need - and _ instead of + and / without trailing = padding.",
      "Copy the Base64 result, swap direction in place, or download the decoded file directly.",
    ],
    privacyLines: [
      "All encoding and decoding happen inside your browser memory with zero network calls.",
      "Base64 is not encryption—anyone can decode it immediately, so never use it to hide passwords or secrets.",
    ],
    faqs: [
      {
        question: "Does Base64 encoding here support Hindi and Marathi text?",
        answer: "Yes. Text is encoded and decoded as UTF-8 bytes with TextEncoder and TextDecoder, so Devanagari scripts and emoji round-trip cleanly.",
      },
      {
        question: "What is URL-safe Base64?",
        answer: "It replaces + with -, replaces / with _, and strips trailing = padding so the string can safely sit inside URLs or filenames.",
      },
      {
        question: "Is Base64 safe for protecting passwords or private documents?",
        answer: "No. Base64 is only a text representation of binary data, not encryption. It provides zero secrecy.",
      },
    ],
    hi: {
      steps: [
        "text (English, हिन्दी, मराठी या इमोजी) को एनकोड या डिकोड करने के लिए Text (UTF-8) चुनें, या File / Image टैब पर जाएँ।",
        "यदि + और / के बदले - और _ बिना अंतिम = चिह्न के चाहिए तो URL-safe चालू करें।",
        "Base64 परिणाम कॉपी करें, दिशा उलटने के लिए Swap दबाएँ या डिकोड की गई file सीधे डाउनलोड करें।",
      ],
      privacyLines: [
        "सारी एनकोडिंग और डिकोडिंग बिना किसी नेटवर्क कॉल के सीधे आपके browser की मेमोरी में होती है।",
        "चेतावनी: Base64 एन्क्रिप्शन नहीं है — कोई भी इसे तुरंत डिकोड कर सकता है, इसलिए पासवर्ड या गोपनीय जानकारी छिपाने के लिए इसका उपयोग न करें।",
      ],
      faqs: [
        {
          question: "क्या यहाँ Base64 में हिन्दी और मराठी text सपोर्ट होता है?",
          answer: "हाँ। text को TextEncoder और TextDecoder से UTF-8 बाइट्स में बदला जाता है, इसलिए देवनागरी अक्षर और इमोजी बिना बिगड़े सही बदलते हैं।",
        },
        {
          question: "URL-safe Base64 क्या होता है?",
          answer: "यह + की जगह -, / की जगह _ रखता है और आख़िर के = चिह्न हटा देता है ताकि text को लिंक (URL) या file के नाम में सुरक्षित रखा जा सके।",
        },
        {
          question: "चेतावनी: क्या पासवर्ड या निजी दस्तावेज़ छिपाने के लिए Base64 सुरक्षित है?",
          answer: "नहीं। Base64 बाइनरी डेटा को लिखने का एक तरीका मात्र है, एन्क्रिप्शन नहीं। इससे डेटा बिल्कुल भी गुप्त नहीं रहता।",
        },
      ],
    },
    mr: {
      steps: [
        "text (English, हिंदी, मराठी किंवा इमोजी) एनकोड किंवा डिकोड करण्यासाठी Text (UTF-8) निवडा, किंवा File / Image टॅब उघडा.",
        "+ आणि / ऐवजी - आणि _ तसेच शेवटचे = चिन्ह काढायचे असल्यास URL-safe चालू करा.",
        "Base64 निकाल कॉपी करा, दिशा बदलण्यासाठी Swap दाबा किंवा डिकोड केलेली file थेट डाउनलोड करा.",
      ],
      privacyLines: [
        "सर्व एनकोडिंग आणि डिकोडिंग कोणत्याही नेटवर्क कॉलशिवाय थेट तुमच्या browser मेमरीमध्ये होते.",
        "चेतावणी: Base64 हे एन्क्रिप्शन नाही — कोणीही ते लगेच डिकोड करू शकते, त्यामुळे पासवर्ड किंवा गुप्त माहिती लपवण्यासाठी याचा वापर करू नका.",
      ],
      faqs: [
        {
          question: "येथे Base64 मध्ये मराठी आणि हिंदी text चालते का?",
          answer: "हो. text ला TextEncoder आणि TextDecoder ने UTF-8 बाइट्समध्ये रूपांतरित केले जाते, त्यामुळे देवनागरी अक्षरे आणि इमोजी अचूक बदलतात.",
        },
        {
          question: "URL-safe Base64 म्हणजे काय?",
          answer: "यात + ऐवजी -, / ऐवजी _ वापरले जाते आणि शेवटचे = काढले जाते, ज्यामुळे ही स्ट्रिंग URL किंवा file च्या नावात सुरक्षित वापरता येते.",
        },
        {
          question: "चेतावणी: पासवर्ड किंवा खाजगी कागदपत्रांसाठी Base64 सुरक्षित आहे का?",
          answer: "नाही. Base64 हे फक्त बायनरी डेटा दाखवण्याचे एक रूप आहे, एन्क्रिप्शन नाही. यात कोणतीही गोपनीयता नसते.",
        },
      ],
    },
  },
};
