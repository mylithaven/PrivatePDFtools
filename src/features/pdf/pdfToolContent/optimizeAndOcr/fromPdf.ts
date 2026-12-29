import type { ToolGuideContent } from '../types';

export const OPTIMIZE_OCR_FROM_PDF_CONTENT: Record<string, ToolGuideContent> = {
  "/pdf/to-images": {
    steps: [
      "Open a PDF file from your device.",
      "Choose JPG, PNG, or WebP output format and a DPI resolution (72 to 300).",
      "Export the pages and download them individually or as a ZIP.",
    ],
    privacyLines: [
      "Each page is rendered onto a local HTML canvas by pdf.js inside your browser.",
      "Converted images remain in local memory until you save them.",
    ],
    faqs: [
      {
        question: "Which image format should I choose?",
        answer: "PNG preserves crisp edges and text, while JPG and WebP produce much smaller files.",
      },
      {
        question: "Why does 300 DPI take longer or use more memory?",
        answer: "Higher DPI multiplies canvas pixel dimensions, which requires more device memory per page.",
      },
      {
        question: "How are multi-page exports packaged?",
        answer: "Single-page exports download directly as an image; multi-page exports download as a ZIP archive.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से एक PDF file चुनें।",
        "फ़ोटो का फ़ॉर्मेट (JPG, PNG या WebP) और क्वालिटी के लिए DPI (72 से 300) चुनें।",
        "पेज बदलें और फ़ोटो को अलग-अलग या एक साथ ZIP file में डाउनलोड करें।",
      ],
      privacyLines: [
        "हर पेज pdf.js से सीधे आपके browser में लोकल कैनवास पर बनाया जाता है।",
        "तैयार फ़ोटो आपके डिवाइस की मेमोरी में रहती हैं और किसी सर्वर पर upload नहीं होतीं।",
      ],
      faqs: [
        {
          question: "सुझाव: मुझे JPG, PNG या WebP में से कौन-सा चुनना चाहिए?",
          answer: "साफ़ किनारों और बारीक अक्षरों के लिए PNG सबसे अच्छा है, जबकि छोटे file साइज़ के लिए JPG या WebP बेहतर रहते हैं।",
        },
        {
          question: "चेतावनी: 300 DPI चुनने पर समय ज़्यादा क्यों लगता है?",
          answer: "ज़्यादा DPI से फ़ोटो के पिक्सल कई गुना बढ़ जाते हैं, जिससे फ़ोन या कम मेमोरी वाले डिवाइस पर समय और मेमोरी ज़्यादा लगती है।",
        },
        {
          question: "कई पेजों की फ़ोटो एक साथ कैसे डाउनलोड होती हैं?",
          answer: "एक पेज की PDF सीधे फ़ोटो के रूप में डाउनलोड होती है, और ज़्यादा पेज होने पर सब कुछ एक ZIP file में मिल जाता है।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून एक PDF file निवडा.",
        "फोटोचा फॉरमॅट (JPG, PNG किंवा WebP) आणि स्पष्टतेसाठी DPI (72 ते 300) निवडा.",
        "पानं रूपांतरित करा आणि फोटो एक-एक किंवा एकत्र ZIP file मध्ये डाउनलोड करा.",
      ],
      privacyLines: [
        "प्रत्येक पान pdf.js ने थेट तुमच्या browser मधल्या लोकल कैनवासवर तयार होतं.",
        "तयार झालेले फोटो तुमच्या डिवाइसच्या मेमरीमध्येच राहतात आणि कोणत्याही सर्व्हरवर पाठवले जात नाहीत.",
      ],
      faqs: [
        {
          question: "टीप: JPG, PNG किंवा WebP पैकी कोणता फॉरमॅट निवडावा?",
          answer: "स्वच्छ कडा आणि बारीक अक्षरांसाठी PNG उत्तम आहे, तर लहान file साइजसाठी JPG किंवा WebP चांगले ठरतात.",
        },
        {
          question: "चेतावणी: 300 DPI निवडल्यावर जास्त वेळ का लागतो?",
          answer: "जास्त DPI मुळे फोटोचे पिक्सेल अनेक पटींनी वाढतात, त्यामुळे फोनवर किंवा कमी मेमरीच्या डिवाइसवर जास्त वेळ आणि मेमोरी लागते.",
        },
        {
          question: "अनेक पानांचे फोटो एकत्र कसे डाउनलोड होतात?",
          answer: "एकच पान असेल तर थेट फोटो डाउनलोड होतो, आणि जास्त पानं असल्यास सर्व फोटो एकाच ZIP file मध्ये मिळतात.",
        },
      ],
    },
  },
  "/pdf/to-text": {
    steps: [
      "Select a PDF file from your device.",
      "Choose whether to include page header separators.",
      "Extract text, then copy it or download it as a .txt file.",
    ],
    privacyLines: [
      "Text items are read locally in browser memory with pdf.js.",
      "No document text is sent to any server.",
    ],
    faqs: [
      {
        question: "Why did my PDF return no selectable text?",
        answer: "Scanned PDFs store pages as images rather than text. Use Scanned PDF to Text (OCR) for those files.",
      },
      {
        question: "Can I turn off the page separator headers?",
        answer: "Yes. Toggle page headers off before copying or downloading the .txt output.",
      },
      {
        question: "Does this tool use OCR?",
        answer: "No. PDF to Text extracts embedded selectable text quickly without running OCR.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से एक PDF file चुनें।",
        "तय करें कि पेजों के बीच पेज हेडर लाइन दिखानी है या नहीं।",
        "निकाला गया text कॉपी करें या .txt file के रूप में डाउनलोड करें।",
      ],
      privacyLines: [
        "text pdf.js की मदद से सीधे आपके browser की मेमोरी में पढ़ा जाता है।",
        "आपके दस्तावेज़ का कोई भी text किसी सर्वर पर नहीं भेजा जाता।",
      ],
      faqs: [
        {
          question: "मेरी PDF से कोई text क्यों नहीं निकला?",
          answer: "स्कैन PDF में पेज फ़ोटो की तरह सेव होते हैं, text की तरह नहीं। ऐसी file के लिए Scanned PDF to Text (OCR) टूल इस्तेमाल करें।",
        },
        {
          question: "क्या मैं पेज हेडर लाइन बंद कर सकता हूँ?",
          answer: "हाँ। कॉपी करने या .txt डाउनलोड करने से पहले पेज हेडर विकल्प बंद कर दें।",
        },
        {
          question: "क्या यह टूल OCR इस्तेमाल करता है?",
          answer: "नहीं। PDF से Text टूल बिना OCR चलाए केवल मौजूदा सेलेक्ट होने वाला text जल्दी निकालता है।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून एक PDF file निवडा.",
        "पानांमध्ये पान हेडर ओळ दाखवायची की नाही ते निवडा.",
        "काढलेला text कॉपी करा किंवा .txt file म्हणून डाउनलोड करा.",
      ],
      privacyLines: [
        "text pdf.js वापरून थेट तुमच्या browser मेमरीमध्ये वाचला जातो.",
        "तुमच्या डॉक्युमेंटमधील कोणताही text कोणत्याही सर्व्हरवर पाठवला जात नाही.",
      ],
      faqs: [
        {
          question: "माझ्या PDF मधून कोणताही text का निघाला नाही?",
          answer: "स्कॅन PDF मध्ये पानं फोटो म्हणून सेव्ह असतात, text म्हणून नाही. अशा file साठी Scanned PDF to Text (OCR) टूल वापरा.",
        },
        {
          question: "मी पान हेडर ओळ बंद करू शकतो का?",
          answer: "हो. कॉपी करण्याआधी किंवा .txt डाउनलोड करण्याआधी पान हेडर पर्याय बंद करा.",
        },
        {
          question: "हे टूल OCR वापरते का?",
          answer: "नाही. PDF मधून Text टूल OCR न चालवता फक्त विद्यमान निवडता येणारा text झटपट काढतं.",
        },
      ],
    },
  },
};
