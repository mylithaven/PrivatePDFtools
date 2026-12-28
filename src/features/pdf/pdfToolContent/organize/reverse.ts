import type { ToolGuideContent } from '../types';

export const ORGANIZE_REVERSE_CONTENT: Record<string, ToolGuideContent> = {
  "/pdf/reverse": {
    steps: [
      "Choose a PDF file from your device.",
      "Preview the flipped order where the last page becomes page 1.",
      "Click Reverse & save PDF to download the reversed document.",
    ],
    privacyLines: [
      "Page reversal runs locally in browser memory with pdf.js and pdf-lib.",
      "No document data is ever uploaded over the network.",
    ],
    faqs: [
      {
        question: "When is reversing PDF pages useful?",
        answer: "It is helpful when a scanner fed a stack of pages backwards so page 1 ended up at the end.",
      },
      {
        question: "Can I check the page order before downloading?",
        answer: "Yes. Page previews show each page’s new number alongside its original page number.",
      },
      {
        question: "Does reversing change page orientation or rotation?",
        answer: "No. Pages keep their original orientation; only the front-to-back page order is flipped.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से एक PDF file चुनें।",
        "उल्टे क्रम का प्रीव्यू देखें जहाँ आखिरी पेज नंबर 1 बन जाता है।",
        "उल्टी की हुई PDF डाउनलोड करने के लिए उल्टा करके सेव बटन दबाएँ।",
      ],
      privacyLines: [
        "पेज उल्टा करने का काम pdf.js और pdf-lib से आपके browser की मेमोरी में होता है।",
        "आपके दस्तावेज़ का कोई डेटा नेटवर्क पर upload नहीं होता।",
      ],
      faqs: [
        {
          question: "PDF पेजों को उल्टा करना कब काम आता है?",
          answer: "यह तब उपयोगी है जब स्कैनर में पेज उल्टे लग गए हों और पहला पेज आखिर में आ गया हो।",
        },
        {
          question: "क्या डाउनलोड से पहले पेज का नया क्रम देख सकते हैं?",
          answer: "हाँ। हर प्रीव्यू पर नए पेज नंबर के साथ उसका पुराना पेज नंबर भी दिखता है।",
        },
        {
          question: "क्या क्रम उल्टा करने से पेज की दिशा या घुमाव बदलता है?",
          answer: "नहीं। सभी पेज अपनी असली दिशा में ही रहते हैं, बस उनका आगे-पीछे का क्रम बदलता है।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून एक PDF file निवडा.",
        "उलट्या क्रमाचा प्रिव्ह्यू पहा जिथे शेवटचे पान पान 1 बनते.",
        "उलटी केलेली PDF डाउनलोड करण्यासाठी उलटवून सेव्ह बटणावर क्लिक करा.",
      ],
      privacyLines: [
        "पानं उलटी करण्याचं काम pdf.js आणि pdf-lib ने तुमच्या browser मेमरीमध्ये होतं.",
        "तुमच्या डॉक्युमेंटचा कोणताही डेटा नेटवर्कवर अपलोड होत नाही.",
      ],
      faqs: [
        {
          question: "PDF ची पानं उलटी करणं कधी उपयोगी पडतं?",
          answer: "स्कॅनरने पानं उलटी स्कॅन केल्यावर पहिलं पान शेवटी गेलं असेल तेव्हा हे खूप उपयोगी ठरतं.",
        },
        {
          question: "डाउनलोड करण्याआधी पानांचा नवीन क्रम तपासता येतो का?",
          answer: "हो. प्रत्येक प्रिव्ह्यूवर नवीन पान नंबरसोबत त्याचा जुना पान नंबरही दिसतो.",
        },
        {
          question: "क्रम उलटा केल्यामुळे पानाची दिशा किंवा फिरवलेला कोन बदलतो का?",
          answer: "नाही. पानं त्यांच्या मूळ दिशेतच राहतात, फक्त त्यांचा पुढे-मागे क्रम बदलतो.",
        },
      ],
    },
  },
};
