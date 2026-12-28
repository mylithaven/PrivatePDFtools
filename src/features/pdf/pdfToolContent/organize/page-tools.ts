import type { ToolGuideContent } from '../types';

export const ORGANIZE_PAGE_TOOLS_CONTENT: Record<string, ToolGuideContent> = {
  "/pdf/page-tools": {
    steps: [
      "Select a PDF file from your device.",
      "Enable blank page insertion (position and count) and/or A4 or Letter resizing.",
      "Click Apply and download the updated PDF.",
    ],
    privacyLines: [
      "Blank pages and resizing are applied locally in browser memory using pdf-lib.",
      "Your document never leaves your device.",
    ],
    faqs: [
      {
        question: "Where can I insert blank pages?",
        answer: "You can add 1 to 100 blank pages at the start, end, or before or after any specific page number.",
      },
      {
        question: "Does resizing to A4 or Letter crop my pages?",
        answer: "No. Existing pages are scaled proportionally and centered to fit inside the chosen target page size.",
      },
      {
        question: "Can I insert blank pages and resize all pages at the same time?",
        answer: "Yes. Both options can be enabled together and applied in a single pass.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से एक PDF file चुनें।",
        "खाली पेज जोड़ना (जगह व संख्या) और/या A4 अथवा Letter रीसाइज़ चालू करें।",
        "लागू करें बटन दबाएँ और अपडेट की गई PDF डाउनलोड करें।",
      ],
      privacyLines: [
        "खाली पेज जोड़ने और रीसाइज़ का काम pdf-lib से सीधे आपके browser की मेमोरी में होता है।",
        "आपका दस्तावेज़ कभी आपके डिवाइस से बाहर नहीं जाता।",
      ],
      faqs: [
        {
          question: "खाली पेज कहाँ-कहाँ जोड़े जा सकते हैं?",
          answer: "आप शुरू में, आखिर में, या किसी तय पेज नंबर से पहले या बाद में 1 से 100 खाली पेज जोड़ सकते हैं।",
        },
        {
          question: "क्या A4 या Letter में बदलने से पेज कट जाते हैं?",
          answer: "नहीं। मौजूदा पेजों को बिना काटे अनुपात में छोटा-बड़ा करके नए पेज साइज़ के बीच में रखा जाता है।",
        },
        {
          question: "क्या खाली पेज जोड़ने और रीसाइज़ दोनों एक साथ कर सकते हैं?",
          answer: "हाँ। दोनों विकल्प एक साथ चालू कर एक ही बार में लागू किए जा सकते हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून एक PDF file निवडा.",
        "रिकामी पानं जोडणे (जागा व संख्या) आणि/किंवा A4 अथवा Letter रिसाइज चालू करा.",
        "लागू करा बटण दाबा आणि अपडेटेड PDF डाउनलोड करा.",
      ],
      privacyLines: [
        "रिकामी पानं जोडणे व रिसाइजचं काम pdf-lib ने थेट तुमच्या browser मेमरीमध्ये होतं.",
        "तुमचं डॉक्युमेंट कधीही तुमच्या डिवाइसच्या बाहेर जात नाही.",
      ],
      faqs: [
        {
          question: "रिकामी पानं कुठे-कुठे जोडता येतात?",
          answer: "तुम्ही सुरुवातीला, शेवटी किंवा ठरावीक पान नंबरआधी अथवा नंतर 1 ते 100 रिकामी पानं जोडू शकता.",
        },
        {
          question: "A4 किंवा Letter साइजमध्ये बदलल्यामुळे पानं कापली जातात का?",
          answer: "नाही. मूळ पानं न कापता प्रमाणबद्ध रीतीने नवीन पानाच्या मध्यभागी बसवली जातात.",
        },
        {
          question: "रिकामी पानं जोडणे आणि रिसाइज दोन्ही एकत्र करता येते का?",
          answer: "हो. दोन्ही पर्याय एकत्र चालू करून एकाच वेळी लागू करता येतात.",
        },
      ],
    },
  },
};
