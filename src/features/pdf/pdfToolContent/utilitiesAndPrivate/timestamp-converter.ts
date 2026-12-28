import type { ToolGuideContent } from '../types';

export const UTILITIES_PRIVATE_TIMESTAMP_CONVERTER_CONTENT: Record<string, ToolGuideContent> = {
  "/developer/timestamp-converter": {
    steps: [
      "Use the live clock card at the top to copy the current Unix timestamp in seconds or milliseconds, or pause it anytime.",
      "Under Timestamp → Date, enter a Unix timestamp (seconds, milliseconds, or auto-detect) to read IST, UTC, Device time, and ISO 8601.",
      "Under Date → Timestamp, pick IST, UTC, or Device time and enter YYYY-MM-DDTHH:mm:ss to get exact seconds and milliseconds.",
    ],
    privacyLines: [
      "All timestamp and time zone conversions run strictly inside your browser using built-in Date and Intl.DateTimeFormat APIs.",
      "Zero network calls are made, and no entered dates or timestamps are stored.",
    ],
    faqs: [
      {
        question: "How does Auto mode tell seconds apart from milliseconds?",
        answer: "Numbers with magnitude 100,000,000,000 (1e11) or larger are treated as milliseconds (covering dates after March 1973); smaller numbers are treated as seconds. You can also force Seconds or Milliseconds manually.",
      },
      {
        question: "How is IST calculated?",
        answer: "Indian Standard Time (Asia/Kolkata) is fixed at UTC+05:30 with no daylight saving time, so conversions stay consistent year-round.",
      },
      {
        question: "Can I convert pre-1970 negative timestamps or fractional seconds?",
        answer: "Yes. Negative Unix timestamps (before 1970-01-01 UTC) and decimal seconds (such as 1735689600.5) are both supported.",
      },
    ],
    hi: {
      steps: [
        "ऊपर वाले लाइव घड़ी कार्ड से अभी का Unix टाइमस्टैम्प सेकंड या मिलीसेकंड में कॉपी करें या घड़ी रोकें।",
        "Timestamp → Date में सेकंड, मिलीसेकंड या auto-detect चुनकर IST, UTC, डिवाइस समय और ISO 8601 देखें।",
        "Date → Timestamp में IST, UTC या डिवाइस समय चुनें और YYYY-MM-DDTHH:mm:ss डालकर सही सेकंड व मिलीसेकंड पाएँ।",
      ],
      privacyLines: [
        "सारे टाइमस्टैम्प और टाइम ज़ोन रूपांतरण browser के इन-बिल्ट Date और Intl.DateTimeFormat API से होते हैं।",
        "कोई नेटवर्क कॉल नहीं होती और डाली गई तारीख़ या टाइमस्टैम्प कहीं सेव नहीं होते।",
      ],
      faqs: [
        {
          question: "Auto मोड सेकंड और मिलीसेकंड में अंतर कैसे पहचानता है?",
          answer: "100,000,000,000 (1e11) या उससे बड़ी संख्या मिलीसेकंड मानी जाती है (मार्च 1973 के बाद की तारीख़ें); छोटी संख्या सेकंड मानी जाती है। आप चाहें तो खुद भी चुन सकते हैं।",
        },
        {
          question: "IST की गणना कैसे होती है?",
          answer: "भारतीय मानक समय (Asia/Kolkata) पूरे साल स्थिर UTC+05:30 पर रहता है और इसमें डेलाइट सेविंग बदलाव नहीं होता।",
        },
        {
          question: "क्या 1970 से पहले के नेगेटिव टाइमस्टैम्प और दशमलव सेकंड चलते हैं?",
          answer: "हाँ। 1970-01-01 UTC से पहले के नेगेटिव Unix टाइमस्टैम्प और दशमलव सेकंड (जैसे 1735689600.5) दोनों सपोर्टेड हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "वरच्या लाइव्ह घड्याळ कार्डवरून सध्याचा Unix टाइमस्टॅम्प सेकंद किंवा मिलीसेकंदमध्ये कॉपी करा किंवा घड्याळ थांबवा.",
        "Timestamp → Date मध्ये सेकंद, मिलीसेकंद किंवा auto-detect वापरून IST, UTC, डिवाइस वेळ आणि ISO 8601 पहा.",
        "Date → Timestamp मध्ये IST, UTC किंवा डिवाइस वेळ निवडा आणि YYYY-MM-DDTHH:mm:ss टाकून अचूक सेकंद व मिलीसेकंद मिळवा.",
      ],
      privacyLines: [
        "सर्व टाइमस्टॅम्प आणि टाइम झोन रूपांतरणे browser च्या Date आणि Intl.DateTimeFormat API ने थेट इथेच होतात.",
        "कोणताही नेटवर्क कॉल होत नाही आणि टाकलेल्या तारखा किंवा टाइमस्टॅम्प कुठेही सेव्ह केले जात नाहीत.",
      ],
      faqs: [
        {
          question: "Auto मोड सेकंद आणि मिलीसेकंद कसे ओळखतो?",
          answer: "100,000,000,000 (1e11) किंवा त्यापेक्षा मोठ्या संख्या मिलीसेकंद मानल्या जातात (मार्च 1973 नंतरच्या तारखा); लहान संख्या सेकंद मानल्या जातात. तुम्ही स्वतःही निवडू शकता.",
        },
        {
          question: "IST कसा मोजला जातो?",
          answer: "भारतीय प्रमाणवेळ (Asia/Kolkata) वर्षभर स्थिर UTC+05:30 असते आणि त्यात डेलाइट सेविंग बदल होत नाही.",
        },
        {
          question: "1970 आधीचे निगेटिव्ह टाइमस्टॅम्प आणि दशांश सेकंद चालतात का?",
          answer: "हो. 1970-01-01 UTC पूर्वीचे निगेटिव्ह Unix टाइमस्टॅम्प आणि दशांश सेकंद (जसे 1735689600.5) दोन्ही सपोर्टेड आहेत.",
        },
      ],
    },
  },
};
