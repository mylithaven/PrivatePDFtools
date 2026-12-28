import type { ToolGuideContent } from '../types';

export const ORGANIZE_CROP_CONTENT: Record<string, ToolGuideContent> = {
  "/pdf/crop": {
    steps: [
      "Choose a PDF file to display a page thumbnail (use Previous/Next to preview any page).",
      "Drag the crop box or its corner/edge handles—or click a trim preset—and check the live before-and-after preview.",
      "Choose All pages or enter a page range (like 1-3, 5), then click Crop PDF to save.",
    ],
    privacyLines: [
      "Thumbnails render with pdf.js and page cropping applies pdf-lib setCropBox directly inside your browser.",
      "Your PDF never leaves your device or touches any server.",
    ],
    faqs: [
      {
        question: "Does cropping lower the text or image quality?",
        answer: "No. Setting the PDF CropBox keeps all original vector text and images at full sharpness without re-rendering.",
      },
      {
        question: "Does cropping permanently erase hidden content outside the box?",
        answer: "No. Standard PDF CropBox hides margins visually, so content outside the box can still exist inside the file. Do not rely on cropping alone to redact sensitive information.",
      },
      {
        question: "Can I crop only specific pages?",
        answer: "Yes. Switch \"Apply crop to\" from All pages to Page range and enter pages like \"1-3, 5\".",
      },
    ],
    hi: {
      steps: [
        "पेज प्रीव्यू देखने के लिए एक PDF file चुनें (अन्य पेज देखने के लिए पिछला/अगला दबाएँ)।",
        "क्रॉप बॉक्स या उसके कोने/किनारे खींचें, या कोई ट्रिम प्रीसेट चुनकर लाइव पहले-व-बाद का प्रीव्यू देखें।",
        "सभी पेज चुनें या पेज रेंज (जैसे 1-3, 5) लिखें, फिर सेव करने के लिए PDF क्रॉप करें दबाएँ।",
      ],
      privacyLines: [
        "प्रीव्यू pdf.js से बनते हैं और क्रॉपिंग सीधे आपके browser में pdf-lib setCropBox से होती है।",
        "आपकी PDF कभी आपके डिवाइस से बाहर नहीं जाती और न किसी सर्वर को छूती है।",
      ],
      faqs: [
        {
          question: "क्या क्रॉप करने से text या फ़ोटो की quality कम होती है?",
          answer: "नहीं। PDF CropBox सेट करने से मूल vector text और फ़ोटो बिना दोबारा बने पूरी सफ़ाई के साथ सुरक्षित रहते हैं।",
        },
        {
          question: "क्या क्रॉप करने से बॉक्स के बाहर की जानकारी हमेशा के लिए मिट जाती है?",
          answer: "नहीं। सामान्य PDF CropBox मार्जिन को केवल देखने से छुपाता है, बाहर का डेटा file के अंदर रह सकता है। निजी जानकारी ढकने के लिए क्रॉप के बजाय Redact PDF टूल इस्तेमाल करें।",
        },
        {
          question: "क्या केवल कुछ तय पेजों को ही क्रॉप किया जा सकता है?",
          answer: "हाँ। \"क्रॉप लागू करें\" को सभी पेज से पेज रेंज पर बदलें और \"1-3, 5\" जैसे पेज नंबर लिखें।",
        },
      ],
    },
    mr: {
      steps: [
        "पानाचा प्रिव्ह्यू पाहण्यासाठी एक PDF file निवडा (इतर पानं पाहण्यासाठी मागचे/पुढचे दाबा).",
        "क्रॉप बॉक्स किंवा त्याचे कोपरे/कडा ड्रॅग करा, किंवा ट्रिम प्रीसेट निवडून लाइव्ह आधी-आणि-नंतर प्रिव्ह्यू तपासा.",
        "सर्व पानं निवडा किंवा पान रेंज (जसे 1-3, 5) लिहा, नंतर सेव्ह करण्यासाठी PDF क्रॉप करा दाबा.",
      ],
      privacyLines: [
        "प्रिव्ह्यू pdf.js ने दिसतात आणि क्रॉपिंग थेट तुमच्या browser मध्ये pdf-lib setCropBox ने होतं.",
        "तुमची PDF कधीही तुमच्या डिवाइसच्या बाहेर जात नाही किंवा कोणत्याही सर्व्हरवर जात नाही.",
      ],
      faqs: [
        {
          question: "क्रॉप केल्यामुळे text किंवा फोटोची quality कमी होते का?",
          answer: "नाही. PDF CropBox सेट केल्याने मूळ vector text आणि फोटो पुन्हा न बनवता पूर्ण स्पष्टतेसह टिकून राहतात.",
        },
        {
          question: "क्रॉप केल्यावर बॉक्सच्या बाहेरचा मजकूर कायमचा पुसला जातो का?",
          answer: "नाही. सामान्य PDF CropBox फक्त कडा दिसायच्या बंद करतो, बाहेरचा डेटा file मध्ये राहू शकतो. खाजगी माहिती कायमची लपवण्यासाठी Redact PDF टूल वापरा.",
        },
        {
          question: "फक्त काही निवडक पानंच क्रॉप करता येतात का?",
          answer: "हो. \"क्रॉप लागू करा\" हे सर्व पानं ऐवजी पान रेंजवर बदला आणि \"1-3, 5\" असे पान नंबर लिहा.",
        },
      ],
    },
  },
};
