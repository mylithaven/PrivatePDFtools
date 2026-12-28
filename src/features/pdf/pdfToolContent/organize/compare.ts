import type { ToolGuideContent } from '../types';

export const ORGANIZE_COMPARE_CONTENT: Record<string, ToolGuideContent> = {
  "/pdf/compare": {
    steps: [
      "Choose PDF A (original) and PDF B (updated) from your device.",
      "Optionally toggle Ignore case, Ignore extra whitespace, or Show changed pages only, then click Compare PDFs.",
      "Switch between pages to inspect the side-by-side page previews and highlighted added or removed text lines.",
    ],
    privacyLines: [
      "Text extraction and preview rendering run locally in your browser using pdf.js and the built-in diff helper.",
      "Both PDFs stay strictly in browser memory and are never uploaded anywhere.",
    ],
    faqs: [
      {
        question: "Can I compare scanned PDFs?",
        answer: "No. Scanned PDFs without an embedded text layer cannot be compared by text. Run OCR first to extract text, or use the side-by-side page previews to check them visually.",
      },
      {
        question: "Is there a page limit for comparing large PDFs?",
        answer: "Pages are extracted and rendered one at a time to keep memory usage low. Comparisons over 50 pages show a warning because very long documents can feel slow on phones.",
      },
      {
        question: "Does it handle password-protected PDFs?",
        answer: "Yes. If either PDF requires a password, you will be prompted to enter it locally in memory before text extraction continues.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से PDF A (मूल) और PDF B (अपडेट की गई) चुनें।",
        "चाहें तो छोटे-बड़े अक्षर नजरअंदाज़ करें, अतिरिक्त स्पेस छोड़ें, या केवल बदले हुए पेज चुनें, फिर तुलना बटन दबाएँ।",
        "अलग-अलग पेजों पर जाकर साथ-साथ प्रीव्यू और जोड़ी या हटाई गई text लाइनें देखें।",
      ],
      privacyLines: [
        "text निकालना और प्रीव्यू बनाना pdf.js व लोकल diff helper से सीधे आपके browser में होता है।",
        "दोनों PDF पूरी तरह आपके browser की मेमोरी में रहती हैं और कहीं upload नहीं होतीं।",
      ],
      faqs: [
        {
          question: "क्या स्कैन की गई PDF की तुलना हो सकती है?",
          answer: "नहीं। बिना text लेयर वाली स्कैन PDF की तुलना text से नहीं हो सकती। पहले OCR चलाकर text निकालें, या दोनों पेजों के प्रीव्यू को आँखों से देखकर तुलना करें।",
        },
        {
          question: "क्या बड़ी PDF तुलना करने की कोई सीमा है?",
          answer: "मेमोरी कम रखने के लिए पेज एक-एक करके पढ़े व दिखाए जाते हैं। 50 से ज़्यादा पेजों पर चेतावनी दिखती है क्योंकि बहुत लंबी file फ़ोन पर धीमी चल सकती हैं।",
        },
        {
          question: "क्या पासवर्ड वाली PDF की तुलना हो जाती है?",
          answer: "हाँ। अगर किसी भी PDF पर पासवर्ड लगा हो, तो तुलना से पहले केवल मेमोरी में उसे डालने का विकल्प मिलता है।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून PDF A (मूळ) आणि PDF B (अपडेट केलेली) निवडा.",
        "हवं असल्यास केस दुर्लक्ष करा, जास्त स्पेस टाळा किंवा फक्त बदललेली पानं निवडा, नंतर तुलना बटणावर क्लिक करा.",
        "वेगवेगळ्या पानांवर जाऊन एकत्र प्रिव्ह्यू आणि जोडलेल्या किंवा काढलेल्या text ओळी पहा.",
      ],
      privacyLines: [
        "text काढणे आणि प्रिव्ह्यू तयार करणे pdf.js व लोकल diff helper ने थेट तुमच्या browser मध्ये होतं.",
        "दोन्ही PDF पूर्णपणे तुमच्या browser मेमरीमध्ये राहतात आणि कुठेही अपलोड होत नाहीत.",
      ],
      faqs: [
        {
          question: "स्कॅन केलेल्या PDF ची तुलना करता येते का?",
          answer: "नाही. text लेयर नसलेल्या स्कॅन PDF ची तुलना text नुसार होत नाही. आधी OCR वापरून text काढा किंवा दोन्ही बाजूंचे प्रिव्ह्यू डोळ्यांनी पहा.",
        },
        {
          question: "मोठ्या PDF ची तुलना करण्यासाठी काही मर्यादा आहे का?",
          answer: "मेमरी कमी वापरण्यासाठी पानं एक-एक करून वाचली व दाखवली जातात. 50 पेक्षा जास्त पानांवर चेतावणी दिसते कारण खूप मोठी डॉक्युमेंट्स फोनवर हळू चालू शकतात.",
        },
        {
          question: "पासवर्ड असलेल्या PDF ची तुलना होते का?",
          answer: "हो. कोणत्याही PDF ला पासवर्ड असल्यास तुलना पुढे जाण्यापूर्वी मेमरीमध्ये पासवर्ड विचारला जातो.",
        },
      ],
    },
  },
};
