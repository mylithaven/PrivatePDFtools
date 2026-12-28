import type { ToolGuideContent } from '../types';

export const UTILITIES_PRIVATE_UUID_ULID_CONTENT: Record<string, ToolGuideContent> = {
  "/developer/uuid-ulid": {
    steps: [
      "Choose UUID v4 (36-character random RFC 4122 IDs) or ULID (26-character timestamp-prefixed sortable IDs).",
      "Pick how many IDs to generate (1 to 500) and toggle Uppercase or Without hyphens (UUID v4 only).",
      "Click Generate to refresh the batch, then copy individual IDs or use Copy all.",
    ],
    privacyLines: [
      "Every ID is generated strictly in browser memory using crypto.getRandomValues (never Math.random()).",
      "Zero network requests are made and generated IDs are never stored or logged.",
    ],
    faqs: [
      {
        question: "When should I pick ULID instead of UUID v4?",
        answer: "UUID v4 is completely random, making it great for unguessable tokens and general primary keys. ULID encodes a 48-bit millisecond timestamp first, so IDs sort naturally by creation time in databases and logs.",
      },
      {
        question: "How are multiple ULIDs generated in the same millisecond kept in order?",
        answer: "Bulk ULID generation uses monotonic incrementing on the 80-bit random portion so every ID in a batch stays strictly increasing even within the same millisecond.",
      },
      {
        question: "Does this generator use secure randomness?",
        answer: "Yes. Both UUID v4 bytes and ULID random bits come directly from the browser’s Web Crypto API (crypto.getRandomValues).",
      },
    ],
    hi: {
      steps: [
        "UUID v4 (36 अक्षरों की रैंडम RFC 4122 ID) या ULID (26 अक्षरों की टाइमस्टैम्प वाली क्रमबद्ध ID) चुनें।",
        "कितनी ID बनानी हैं (1 से 500) वह चुनें और चाहें तो Uppercase या Without hyphens (केवल UUID v4) चालू करें।",
        "नया बैच बनाने के लिए Generate दबाएँ, फिर एक-एक ID कॉपी करें या Copy all का उपयोग करें।",
      ],
      privacyLines: [
        "हर ID crypto.getRandomValues से सीधे आपके browser की मेमोरी में बनती है (कभी Math.random() नहीं)।",
        "कोई नेटवर्क कॉल नहीं होती और बनी हुई ID न कहीं सेव होती हैं, न लॉग की जाती हैं।",
      ],
      faqs: [
        {
          question: "UUID v4 के बजाय ULID कब चुनना चाहिए?",
          answer: "UUID v4 पूरी तरह रैंडम होता है, जो टोकन और सामान्य प्राइमरी की के लिए अच्छा है। ULID में पहले 48-बिट मिलीसेकंड टाइमस्टैम्प होता है, इसलिए डेटाबेस और लॉग में ID बनने के समय से अपने-आप क्रम में रहती हैं।",
        },
        {
          question: "एक ही मिलीसेकंड में बने कई ULID सही क्रम में कैसे रहते हैं?",
          answer: "एक साथ कई ULID बनाते समय 80-बिट रैंडम हिस्से को मोनोटोनिक तरीके से बढ़ाया जाता है, जिससे हर अगली ID पिछली से बड़ी रहती है।",
        },
        {
          question: "क्या यह जनरेटर सुरक्षित रैंडम नंबर का उपयोग करता है?",
          answer: "हाँ। UUID v4 और ULID दोनों के रैंडम बिट्स सीधे browser के Web Crypto API (crypto.getRandomValues) से बनते हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "UUID v4 (36 अक्षरांची रँडम RFC 4122 ID) किंवा ULID (26 अक्षरांची टाइमस्टॅम्पसह क्रमाने लावता येणारी ID) निवडा.",
        "किती ID बनवायच्या (1 ते 500) ते ठरवा आणि हवं असल्यास Uppercase किंवा Without hyphens (फक्त UUID v4) चालू करा.",
        "नवीन बॅचसाठी Generate दाबा, नंतर एक-एक ID किंवा Copy all ने सर्व एकत्र कॉपी करा.",
      ],
      privacyLines: [
        "प्रत्येक ID ही crypto.getRandomValues ने थेट तुमच्या browser मेमरीमध्ये तयार होते (कधीही Math.random() नाही).",
        "कोणताही नेटवर्क कॉल होत नाही आणि तयार झालेल्या ID कधीही सेव्ह किंवा लॉग केल्या जात नाहीत.",
      ],
      faqs: [
        {
          question: "UUID v4 ऐवजी ULID कधी निवडावा?",
          answer: "UUID v4 पूर्णपणे रँडम असतो, त्यामुळे तो टोकन आणि सामान्य प्राइमरी की साठी उत्तम आहे. ULID मध्ये आधी 48-बिट मिलीसेकंद टाइमस्टॅम्प असतो, त्यामुळे डेटाबेस आणि लॉगमध्ये ID वेळेनुसार आपोआप क्रमाने राहतात.",
        },
        {
          question: "एकाच मिलीसेकंदमध्ये तयार झालेले अनेक ULID क्रमाने कसे राहतात?",
          answer: "अनेक ULID एकत्र बनवताना 80-बिट रँडम भागामध्ये मोनोटोनिक वाढ केली जाते, त्यामुळे प्रत्येक नवीन ID आधीच्यापेक्षा मोठी राहते.",
        },
        {
          question: "हा जनरेटर सुरक्षित रँडम संख्या वापरतो का?",
          answer: "हो. UUID v4 आणि ULID या दोघांचे रँडम बिट्स थेट browser च्या Web Crypto API (crypto.getRandomValues) मधून येतात.",
        },
      ],
    },
  },
};
