import type { ToolGuideContent } from '../types';

export const UTILITIES_PRIVATE_CSV_JSON_CONTENT: Record<string, ToolGuideContent> = {
  "/developer/csv-json": {
    steps: [
      "Choose CSV → JSON or JSON → CSV, then paste data or click Load file (or drop a .csv, .tsv, or .json file).",
      "Adjust delimiter detection, header row, number/boolean parsing, indent, or nested-object flattening options.",
      "Inspect the Raw output or Table preview, then Copy, Swap direction, or Download .json / .csv.",
    ],
    privacyLines: [
      "CSV parsing, delimiter detection, JSON parsing (with JSON.parse only), and conversion run strictly inside your browser memory.",
      "No spreadsheets, tabular records, or JSON files are uploaded, logged, or saved.",
    ],
    faqs: [
      {
        question: "Does it preserve leading zeros in PIN codes, IDs, or phone numbers?",
        answer: "Yes. Even with Parse numbers & booleans enabled, values with leading zeros (like 00123) and very large integer IDs stay strings so digits are never lost.",
      },
      {
        question: "How are nested JSON objects handled when converting to CSV?",
        answer: "With Flatten nested objects enabled, nested keys become dot-separated columns (like user.name). Nested arrays are serialized safely into a single CSV cell.",
      },
      {
        question: "Can it open semicolon- or tab-separated files?",
        answer: "Yes. Auto-detect recognizes comma, semicolon, tab, and pipe delimiters outside quotes, or you can pick a delimiter manually.",
      },
    ],
    hi: {
      steps: [
        "CSV → JSON या JSON → CSV चुनें, फिर डेटा पेस्ट करें या file चुनें (.csv, .tsv या .json file खींचकर छोड़ें)।",
        "डिलिमिटर पहचान, हेडर रो, संख्या/बूलियन पार्सिंग, इन्डेंट या नेस्टेड ऑब्जेक्ट फ़्लैट करने के विकल्प बदलें।",
        "Raw आउटपुट या टेबल प्रीव्यू देखें, फिर कॉपी करें, दिशा बदलें या .json / .csv डाउनलोड करें।",
      ],
      privacyLines: [
        "CSV पढ़ना, डिलिमिटर पहचान, JSON पढ़ना (केवल JSON.parse से) और रूपांतरण सीधे आपके browser की मेमोरी में होता है।",
        "कोई भी स्प्रेडशीट, तालिका रिकॉर्ड या JSON file न कहीं upload होती है, न लॉग और न सेव होती है।",
      ],
      faqs: [
        {
          question: "क्या पिन कोड, ID या फ़ोन नंबर के आगे लगे शून्य सुरक्षित रहते हैं?",
          answer: "हाँ। Parse numbers & booleans चालू रहने पर भी 00123 जैसे आगे शून्य वाले मान और बहुत बड़ी पूर्णांक ID text ही रहती हैं ताकि अंक न खोएँ।",
        },
        {
          question: "JSON से CSV बनाते समय नेस्टेड ऑब्जेक्ट कैसे बदलते हैं?",
          answer: "Flatten nested objects चालू रखने पर अंदरूनी कुंजियाँ डॉट वाले कॉलम (जैसे user.name) बन जाती हैं और नेस्टेड ऐरे एक CSV सेल में सुरक्षित सेव होते हैं।",
        },
        {
          question: "क्या इसमें सेमीकोलन या टैब से अलग की गई file खुलती हैं?",
          answer: "हाँ। Auto-detect कोट्स के बाहर कॉमा, सेमीकोलन, टैब और पाइप पहचान लेता है, या आप खुद भी डिलिमिटर चुन सकते हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "CSV → JSON किंवा JSON → CSV निवडा, नंतर डेटा पेस्ट करा किंवा file लोड करा (.csv, .tsv किंवा .json file ड्रॅग करून सोडा).",
        "डिलिमिटर ओळख, हेडर ओळ, संख्या/बूलियन पार्सिंग, इन्डेंट किंवा नेस्टेड ऑब्जेक्ट फ्लॅटनिंग पर्याय बदला.",
        "Raw आउटपुट किंवा टेबल प्रिव्ह्यू पहा, नंतर कॉपी करा, दिशा बदला किंवा .json / .csv डाउनलोड करा.",
      ],
      privacyLines: [
        "CSV पार्सिंग, डिलिमिटर ओळख, JSON पार्सिंग (फक्त JSON.parse ने) आणि रूपांतरण थेट तुमच्या browser मेमरीमध्ये होते.",
        "कोणतीही स्प्रेडशीट, टेबल माहिती किंवा JSON file अपलोड, लॉग किंवा सेव्ह केली जात नाही.",
      ],
      faqs: [
        {
          question: "पिन कोड, ID किंवा फोन नंबरच्या सुरुवातीचे शून्य टिकून राहतात का?",
          answer: "हो. Parse numbers & booleans चालू असले तरी 00123 सारखी मूल्ये आणि खूप मोठे पूर्णांक ID मजकूर म्हणूनच राहतात जेणेकरून अंक हरवत नाहीत.",
        },
        {
          question: "JSON मधून CSV करताना नेस्टेड ऑब्जेक्ट कसे बदलले जातात?",
          answer: "Flatten nested objects चालू असताना आतल्या की डॉट-विभक्त कॉलम (जसे user.name) बनतात आणि नेस्टेड अ‍ॅरे एकाच CSV सेलमध्ये सुरक्षित सेव्ह होतात.",
        },
        {
          question: "यात सेमीकोलन किंवा टॅबने वेगळ्या केलेल्या file उघडतात का?",
          answer: "हो. Auto-detect कोट्सबाहेरील कॉमा, सेमीकोलन, टॅब आणि पाइप आपोआप ओळखते किंवा तुम्ही स्वतः डिलिमिटर निवडू शकता.",
        },
      ],
    },
  },
};
