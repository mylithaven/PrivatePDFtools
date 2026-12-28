import type { ToolGuideContent } from '../types';

export const ORGANIZE_ROTATE_CONTENT: Record<string, ToolGuideContent> = {
  "/pdf/rotate": {
    steps: [
      "Choose a PDF file to see previews of all its pages.",
      "Rotate individual pages left, right, or 180°, or use the top buttons to rotate every page at once.",
      "Click Save rotated PDF and download your file.",
    ],
    privacyLines: [
      "Page previews and rotations happen directly in your browser using pdf.js and pdf-lib.",
      "Your PDF never leaves your device or touches any server.",
    ],
    faqs: [
      {
        question: "Can I rotate just one sideways page instead of the whole PDF?",
        answer: "Yes. Each page card has its own left, right, and 180° buttons, or you can rotate all pages at once.",
      },
      {
        question: "Does rotating pages lower the text or image quality?",
        answer: "No. For standard unencrypted PDFs, rotation updates the PDF page orientation directly without re-rendering content.",
      },
      {
        question: "Will my rotation stay saved when I open the PDF in another app?",
        answer: "Yes. The new rotation angle is written permanently into the downloaded PDF.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से एक PDF file चुनें ताकि सभी पेज का प्रीव्यू दिखे।",
        "किसी एक पेज को बाएँ, दाएँ या 180° घुमाएँ, या ऊपर के बटन से सभी पेज एक साथ घुमाएँ।",
        "सेव बटन पर क्लिक करें और सीधी हुई PDF file डाउनलोड करें।",
      ],
      privacyLines: [
        "पेज प्रीव्यू और घुमाने का काम pdf.js और pdf-lib की मदद से सीधे आपके browser में होता है।",
        "आपकी PDF file न तो डिवाइस से बाहर जाती है और न किसी सर्वर पर भेजी जाती है।",
      ],
      faqs: [
        {
          question: "क्या पूरी PDF के बजाय सिर्फ़ एक टेढ़ा पेज घुमाया जा सकता है?",
          answer: "हाँ। हर पेज कार्ड पर अलग से बाएँ, दाएँ और 180° के बटन होते हैं, या चाहें तो सभी पेज एक साथ घुमा सकते हैं।",
        },
        {
          question: "क्या पेज घुमाने से text या फ़ोटो की सफ़ाई कम होती है?",
          answer: "नहीं। बिना पासवर्ड वाली PDF में पेज दोबारा नहीं बनते, बल्कि सिर्फ़ दिशा सेव होती है, इसलिए quality वैसी ही रहती है।",
        },
        {
          question: "दूसरे ऐप में खोलने पर भी क्या पेज सीधा रहेगा?",
          answer: "हाँ। नया घुमाव डाउनलोड की गई PDF file में हमेशा के लिए सेव हो जाता है।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून एक PDF file निवडा, म्हणजे सर्व पानांचा प्रिव्ह्यू दिसेल.",
        "एक-एक पान डावीकडे, उजवीकडे किंवा 180° फिरवा, किंवा वरच्या बटणांनी सर्व पानं एकत्र फिरवा.",
        "सेव्ह बटणावर क्लिक करा आणि सरळ केलेली PDF file डाउनलोड करा.",
      ],
      privacyLines: [
        "पानांचा प्रिव्ह्यू आणि फिरवण्याचं काम pdf.js आणि pdf-lib वापरून थेट तुमच्या browser मध्ये होतं.",
        "तुमची PDF file डिवाइसच्या बाहेर जात नाही आणि कोणत्याही सर्व्हरवर पाठवली जात नाही.",
      ],
      faqs: [
        {
          question: "संपूर्ण PDF ऐवजी फक्त एकच वाकडं पान फिरवता येतं का?",
          answer: "हो. प्रत्येक पानाच्या कार्डवर वेगळी डावीकडे, उजवीकडे आणि 180° बटणं आहेत, किंवा तुम्ही सर्व पानं एकाच वेळी फिरवू शकता.",
        },
        {
          question: "पानं फिरवल्यामुळे text किंवा फोटोची स्पष्टता कमी होते का?",
          answer: "नाही. पासवर्ड नसलेल्या PDF मध्ये पानं पुन्हा तयार होत नाहीत, फक्त दिशा बदलली जाते, त्यामुळे गुणवत्ता तशीच राहते.",
        },
        {
          question: "दुसऱ्या अॅपमध्ये उघडल्यावरही पान सरळ राहील का?",
          answer: "हो. नवीन दिशा डाउनलोड केलेल्या PDF file मध्ये कायमची सेव्ह होते.",
        },
      ],
    },
  },
};
