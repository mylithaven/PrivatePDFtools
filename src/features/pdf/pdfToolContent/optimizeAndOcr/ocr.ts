import type { ToolGuideContent } from '../types';

export const OPTIMIZE_OCR_OCR_CONTENT: Record<string, ToolGuideContent> = {
  "/pdf/ocr": {
    steps: [
      "Select a scanned PDF and choose a render DPI (150, 200, or 300).",
      "Click Run OCR to render and recognize each page one at a time.",
      "Copy the combined text or download it as a .txt file.",
    ],
    privacyLines: [
      "Pages are prepared and read inside your browser using local files served from this site.",
      "No page images, language data, or recognised text are sent to external servers.",
    ],
    faqs: [
      {
        question: "Which languages does OCR support on this site?",
        answer: "This tool runs English OCR. Dedicated Hindi PDF OCR and Marathi PDF OCR tools are available separately under PDF Tools.",
      },
      {
        question: "Can I stop a long OCR job partway through?",
        answer: "Yes. Click Cancel at any time to stop reading pages immediately.",
      },
      {
        question: "Can I cache the OCR files for offline use?",
        answer: "Yes. Click \"Make OCR available offline\" on the page to save the local text-reading files and language data in browser storage.",
      },
    ],
    hi: {
      steps: [
        "एक स्कैन की हुई PDF चुनें और DPI (150, 200 या 300) सेट करें।",
        "OCR चलाने के बटन पर क्लिक करें ताकि हर पेज से एक-एक करके text पढ़ा जा सके।",
        "सारा text कॉपी करें या .txt file के रूप में डाउनलोड करें।",
      ],
      privacyLines: [
        "पेज pdf.js से रेंडर होते हैं और इसी साइट पर रखे Tesseract.js से browser के अंदर ही OCR चलता है।",
        "आपके पेज की फ़ोटो, OCR डेटा या निकाला गया text किसी बाहरी सर्वर पर नहीं जाता।",
      ],
      faqs: [
        {
          question: "यह OCR किन भाषाओं को पढ़ता है?",
          answer: "यह टूल English text के लिए है। हिन्दी और मराठी स्कैन PDF के लिए अलग OCR टूल PDF टूल्स में उपलब्ध हैं।",
        },
        {
          question: "क्या मैं लंबे OCR काम को बीच में रोक सकता हूँ?",
          answer: "हाँ, किसी भी समय कैंसिल बटन दबाकर OCR प्रोसेस को रोक सकते हैं।",
        },
        {
          question: "क्या इसे ऑफ़लाइन इस्तेमाल किया जा सकता है?",
          answer: "हाँ, पहली बार इंटरनेट से पेज की लोकल OCR file लोड कर लें और ऑफ़लाइन बटन से browser कैश में सेव कर लें। आपकी file कभी upload नहीं होती।",
        },
      ],
    },
    mr: {
      steps: [
        "स्कॅन केलेली PDF निवडा आणि DPI (150, 200 किंवा 300) ठरवा.",
        "OCR सुरू करण्याच्या बटणावर क्लिक करा, म्हणजे प्रत्येक पानावरून एक-एक करून text वाचलं जाईल.",
        "सगळं text कॉपी करा किंवा .txt file म्हणून डाउनलोड करा.",
      ],
      privacyLines: [
        "पानं pdf.js ने रेंडर होतात आणि या साइटवरच असलेल्या Tesseract.js मधून browser मध्येच OCR चालतं.",
        "तुमच्या पानांचे फोटो, OCR डेटा किंवा काढलेलं text कोणत्याही बाहेरच्या सर्व्हरवर जात नाही.",
      ],
      faqs: [
        {
          question: "हा OCR कोणत्या भाषा वाचतो?",
          answer: "हा टूल English text साठी आहे. मराठी आणि हिंदी स्कॅन PDF साठी वेगळे OCR टूल PDF टूल्समध्ये उपलब्ध आहेत.",
        },
        {
          question: "मोठं OCR काम मध्येच थांबवता येतं का?",
          answer: "हो, केव्हाही रद्द करा बटण दाबून OCR प्रक्रिया थांबवू शकता.",
        },
        {
          question: "हे ऑफलाइन वापरता येतं का?",
          answer: "हो, पहिल्यांदा इंटरनेटवरून या साइटच्या लोकल OCR file लोड करा आणि ऑफलाइन बटणाने browser कॅशमध्ये सेव्ह करा. तुमची file कधी अपलोड होत नाही.",
        },
      ],
    },
  },
  "/pdf/hindi-ocr": {
    steps: [
      "Select a scanned PDF containing Hindi (Devanagari) text and choose a render DPI (150, 200, or 300).",
      "Click Run OCR to render and recognize each page one at a time locally.",
      "Copy the extracted Hindi text or download it as a .txt file.",
    ],
    privacyLines: [
      "Pages are prepared and read inside your browser using local text-reading files and Hindi language data (~1.4 MB) served from this site.",
      "No PDF pages, language files, or extracted Hindi text leave your browser or contact external CDNs.",
    ],
    faqs: [
      {
        question: "Does Hindi PDF OCR upload my PDF or recognized text?",
        answer: "No. Connect to the internet the first time you use this tool so your browser can load the local Hindi OCR data from this host—your files are never uploaded.",
      },
      {
        question: "What DPI should I pick for Hindi Devanagari text?",
        answer: "200 DPI works well for most clear scans. Switch to 300 DPI for small print, faint ink, or dense Devanagari matras.",
      },
      {
        question: "Looking for English or Marathi PDF OCR instead?",
        answer: "Dedicated Scanned PDF to Text (English) and Marathi PDF OCR tools are available separately under PDF Tools.",
      },
    ],
    hi: {
      steps: [
        "हिन्दी (देवनागरी) text वाली स्कैन PDF file चुनें और DPI (150, 200 या 300) सेट करें।",
        "OCR चलाने के बटन पर क्लिक करें ताकि हर पेज एक-एक करके आपके browser में पढ़ा जाए।",
        "निकाला गया हिन्दी text कॉपी करें या .txt file के रूप में डाउनलोड करें।",
      ],
      privacyLines: [
        "पेज pdf.js से बनते हैं और इसी साइट पर रखी Tesseract.js व हिन्दी भाषा file (~1.4 MB) से OCR चलता है।",
        "आपकी PDF का कोई पेज या निकाला गया text किसी बाहरी सर्वर पर नहीं जाता।",
      ],
      faqs: [
        {
          question: "क्या हिन्दी OCR के लिए मेरी PDF upload होती है?",
          answer: "नहीं। पहली बार टूल खोलने पर इस साइट की लोकल OCR file लोड होने के लिए इंटरनेट चाहिए — आपकी PDF कभी upload नहीं होती।",
        },
        {
          question: "सुझाव: हिन्दी मात्राओं के लिए कौन-सा DPI चुनना बेहतर है?",
          answer: "ज़्यादातर साफ़ स्कैन के लिए 200 DPI अच्छा है। बहुत छोटे अक्षर, हल्की छपाई या धुँधले स्कैन के लिए 300 DPI चुनें।",
        },
        {
          question: "क्या English या मराठी PDF के लिए अलग टूल है?",
          answer: "हाँ। PDF टूल्स में English OCR और मराठी PDF OCR के लिए अलग समर्पित टूल मौजूद हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "हिन्दी (देवनागरी) text असलेली स्कॅन PDF file निवडा आणि DPI (150, 200 किंवा 300) सेट करा.",
        "OCR सुरू करण्याच्या बटणावर क्लिक करा, म्हणजे प्रत्येक पान तुमच्या browser मध्ये वाचलं जाईल.",
        "काढलेलं हिन्दी text कॉपी करा किंवा .txt file म्हणून डाउनलोड करा.",
      ],
      privacyLines: [
        "पानं pdf.js ने दिसतात आणि या साइटवरच असलेल्या Tesseract.js व हिन्दी भाषा file (~1.4 MB) ने OCR चालतं.",
        "तुमच्या PDF मधलं कोणतंही पान किंवा काढलेलं text बाहेरच्या सर्व्हरवर जात नाही.",
      ],
      faqs: [
        {
          question: "हिन्दी OCR साठी माझी PDF अपलोड होते का?",
          answer: "नाही. पहिल्यांदा टूल उघडताना या साइटवरील लोकल OCR file लोड होण्यासाठी इंटरनेट लागतं — तुमची PDF कधीही अपलोड होत नाही.",
        },
        {
          question: "टीप: देवनागरी अक्षरांसाठी कोणता DPI निवडावा?",
          answer: "बहुतेक स्वच्छ स्कॅनसाठी 200 DPI योग्य आहे. खूप बारीक अक्षरं किंवा अस्पष्ट स्कॅनसाठी 300 DPI निवडा.",
        },
        {
          question: "English किंवा मराठी PDF साठी वेगळा टूल आहे का?",
          answer: "हो. PDF टूल्समध्ये English OCR आणि मराठी PDF OCR साठी वेगळे टूल्स उपलब्ध आहेत.",
        },
      ],
    },
  },
  "/pdf/marathi-ocr": {
    steps: [
      "Select a scanned PDF containing Marathi (Devanagari) text and choose a render DPI (150, 200, or 300).",
      "Click Run OCR to render and recognize each page one at a time locally.",
      "Copy the extracted Marathi text or download it as a .txt file.",
    ],
    privacyLines: [
      "Pages are prepared and read inside your browser using local text-reading files and Marathi language data (~1.9 MB) served from this site.",
      "No PDF pages, language files, or extracted Marathi text leave your browser or contact external CDNs.",
    ],
    faqs: [
      {
        question: "Does Marathi PDF OCR upload my PDF or recognized text?",
        answer: "No. Connect to the internet the first time you use this tool so your browser can load the local Marathi OCR data from this host—your files are never uploaded.",
      },
      {
        question: "What DPI should I pick for Marathi Devanagari documents?",
        answer: "200 DPI works well for clean scans. Use 300 DPI if the scan has small letters, dense Devanagari conjuncts, or low contrast.",
      },
      {
        question: "Looking for English or Hindi PDF OCR instead?",
        answer: "Dedicated Scanned PDF to Text (English) and Hindi PDF OCR tools are available separately under PDF Tools.",
      },
    ],
    hi: {
      steps: [
        "मराठी (देवनागरी) text वाली स्कैन PDF file चुनें और DPI (150, 200 या 300) सेट करें।",
        "OCR चलाने के बटन पर क्लिक करें ताकि हर पेज एक-एक करके आपके browser में पढ़ा जाए।",
        "निकाला गया मराठी text कॉपी करें या .txt file के रूप में डाउनलोड करें।",
      ],
      privacyLines: [
        "पेज pdf.js से बनते हैं और इसी साइट पर रखी Tesseract.js व मराठी भाषा file (~1.9 MB) से OCR चलता है।",
        "आपकी PDF का कोई पेज या निकाला गया मराठी text किसी बाहरी सर्वर पर नहीं जाता।",
      ],
      faqs: [
        {
          question: "क्या मराठी OCR के लिए मेरी PDF upload होती है?",
          answer: "नहीं। पहली बार टूल खोलने पर इस साइट की लोकल OCR file लोड होने के लिए इंटरनेट चाहिए — आपकी PDF कभी upload नहीं होती।",
        },
        {
          question: "सुझाव: मराठी जोड़ाक्षरों के लिए कौन-सा DPI चुनें?",
          answer: "साफ़ स्कैन के लिए 200 DPI सही रहता है। छोटे अक्षरों, जोड़ाक्षरों या कम रोशनी वाले स्कैन के लिए 300 DPI चुनें।",
        },
        {
          question: "क्या English या हिन्दी PDF OCR भी उपलब्ध है?",
          answer: "हाँ। PDF टूल्स में English OCR और हिन्दी PDF OCR अलग से उपलब्ध हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "मराठी (देवनागरी) text असलेली स्कॅन PDF file निवडा आणि DPI (150, 200 किंवा 300) निवडा.",
        "OCR सुरू करण्याच्या बटणावर क्लिक करा, म्हणजे प्रत्येक पान तुमच्या browser मध्ये वाचलं जाईल.",
        "काढलेलं मराठी text कॉपी करा किंवा .txt file म्हणून डाउनलोड करा.",
      ],
      privacyLines: [
        "पानं pdf.js ने तयार होतात आणि या साइटवरच असलेल्या Tesseract.js व मराठी भाषा file (~1.9 MB) ने OCR चालतं.",
        "तुमच्या PDF मधलं कोणतंही पान किंवा काढलेलं मराठी text बाहेरच्या सर्व्हरवर जात नाही.",
      ],
      faqs: [
        {
          question: "मराठी PDF OCR साठी माझी PDF अपलोड होते का?",
          answer: "नाही. पहिल्यांदा टूल वापरताना या साइटवरील लोकल मराठी OCR file लोड करण्यासाठी इंटरनेट लागतं — तुमची file कधीही अपलोड होत नाही.",
        },
        {
          question: "टीप: मराठी जोडाक्षरे नीट वाचण्यासाठी कोणता DPI निवडावा?",
          answer: "स्वच्छ स्कॅनसाठी 200 DPI पुरेसं आहे. लहान अक्षरं, जास्त जोडाक्षरे किंवा फिकट स्कॅन असल्यास 300 DPI निवडा.",
        },
        {
          question: "English किंवा हिंदी PDF OCR वेगळं उपलब्ध आहे का?",
          answer: "हो. PDF टूल्समध्ये English OCR आणि हिंदी PDF OCR वेगळे दिले आहेत.",
        },
      ],
    },
  },
};
