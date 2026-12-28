import type { ToolGuideContent } from '../types';

export const UTILITIES_PRIVATE_JWT_DECODER_CONTENT: Record<string, ToolGuideContent> = {
  "/developer/jwt-decoder": {
    steps: [
      "Paste an encoded JWT (an optional “Bearer ” prefix is stripped automatically) or click Load demo token to preview the layout.",
      "Inspect the decoded Header and Payload JSON blocks and copy either one with a single click.",
      "Check the readable IST and UTC dates for exp (expiration), iat (issued at), and nbf (not before) claims.",
    ],
    privacyLines: [
      "Decoding runs strictly in your browser using Base64URL and JSON.parse with zero network calls.",
      "This tool does NOT verify signatures, and tokens are secrets—do not paste live production tokens into untrusted sites or share decoded outputs.",
    ],
    faqs: [
      {
        question: "Does this JWT Decoder verify the token signature?",
        answer: "No. It only decodes the Base64URL header and payload to inspect their contents. Anyone can craft an unsigned or tampered JWT with any claims, so always verify signatures server-side with your trusted secret or public key.",
      },
      {
        question: "Why should I treat JWT tokens as secrets?",
        answer: "Bearer JWTs often act as live session keys granting access to accounts or APIs until they expire. Never share them in screenshots, bug reports, or chat logs.",
      },
      {
        question: "Are exp, iat, and nbf claims read as seconds or milliseconds?",
        answer: "Per the JWT specification (RFC 7519), NumericDate claims such as exp, iat, and nbf are Unix timestamps in seconds and are displayed here in both IST (UTC+5:30) and UTC.",
      },
    ],
    hi: {
      steps: [
        "एनकोड किया JWT पेस्ट करें (“Bearer ” प्रिफ़िक्स अपने-आप हट जाता है) या लेआउट देखने के लिए डेमो टोकन लोड करें।",
        "डिकोड हुए Header और Payload JSON ब्लॉक जाँचें और एक क्लिक से किसी को भी कॉपी करें।",
        "exp (समाप्ति), iat (जारी समय) और nbf (मान्य होने का समय) को पढ़ने योग्य IST और UTC तारीख़ों में देखें।",
      ],
      privacyLines: [
        "डिकोडिंग बिना नेटवर्क कॉल के Base64URL और JSON.parse से सीधे आपके browser में होती है।",
        "चेतावनी: यह टूल सिग्नेचर की जाँच नहीं करता और टोकन गोपनीय होते हैं — लाइव प्रोडक्शन टोकन कहीं अनजान साइट पर पेस्ट न करें और डिकोड आउटपुट साझा न करें।",
      ],
      faqs: [
        {
          question: "चेतावनी: क्या यह JWT डिकोडर टोकन के सिग्नेचर की जाँच करता है?",
          answer: "नहीं। यह केवल Base64URL हेडर और पेलोड डिकोड करता है। कोई भी बदला हुआ JWT बना सकता है, इसलिए सिग्नेचर हमेशा सर्वर पर ही असली कुंजी से जाँचें।",
        },
        {
          question: "JWT टोकन को गोपनीय क्यों रखना चाहिए?",
          answer: "Bearer JWT अक्सर लाइव सेशन कुंजी की तरह काम करते हैं जो समाप्ति तक अकाउंट या API का एक्सेस देते हैं। इन्हें स्क्रीनशॉट या चैट में कभी साझा न करें।",
        },
        {
          question: "क्या exp, iat और nbf सेकंड में पढ़े जाते हैं या मिलीसेकंड में?",
          answer: "JWT मानक (RFC 7519) के अनुसार exp, iat और nbf Unix टाइमस्टैम्प सेकंड में होते हैं और यहाँ IST (UTC+5:30) व UTC दोनों में दिखाए जाते हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "एनकोड केलेला JWT पेस्ट करा (“Bearer ” भाग आपोआप काढला जातो) किंवा नमुना पाहण्यासाठी डेमो टोकन लोड करा.",
        "डिकोड झालेले Header आणि Payload JSON ब्लॉक पहा आणि एका क्लिकने कॉपी करा.",
        "exp (मुदत संपण्याची वेळ), iat (जारी वेळ) आणि nbf (लागू होण्याची वेळ) यांसाठी IST आणि UTC तारखा तपासा.",
      ],
      privacyLines: [
        "डिकोडिंग कोणत्याही नेटवर्क कॉलशिवाय Base64URL आणि JSON.parse वापरून थेट तुमच्या browser मध्ये होते.",
        "चेतावणी: हा टूल सिग्नेचर तपासत नाही आणि टोकन गुप्त असतात — लाइव्ह प्रोडक्शन टोकन अविश्वासू साइटवर पेस्ट करू नका आणि डिकोड केलेली माहिती शेअर करू नका.",
      ],
      faqs: [
        {
          question: "चेतावणी: हा JWT डिकोडर टोकनचे सिग्नेचर तपासतो का?",
          answer: "नाही. हा फक्त Base64URL हेडर आणि पेलोड डिकोड करतो. कोणीही बनावट JWT तयार करू शकतो, त्यामुळे सिग्नेचर नेहमी सर्व्हरवरच अधिकृत की ने तपासा.",
        },
        {
          question: "JWT टोकन गुप्त का ठेवावेत?",
          answer: "Bearer JWT बहुधा लाइव्ह सेशन की म्हणून काम करतात आणि मुदत संपेपर्यंत अकाउंट किंवा API चा प्रवेश देतात. ते स्क्रीनशॉट किंवा चॅटमध्ये कधीही शेअर करू नका.",
        },
        {
          question: "exp, iat आणि nbf हे सेकंदांत वाचले जातात की मिलीसेकंदांत?",
          answer: "JWT मानक (RFC 7519) नुसार exp, iat आणि nbf हे सेकंदांमधील Unix टाइमस्टॅम्प असतात आणि इथे IST (UTC+5:30) व UTC दोन्हीत दिसतात.",
        },
      ],
    },
  },
};
