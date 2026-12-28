import type { ToolGuideContent } from '../types';

export const UTILITIES_PRIVATE_AGE_CALCULATOR_CONTENT: Record<string, ToolGuideContent> = {
  "/utilities/age-calculator": {
    steps: [
      "Select your Date of birth and adjust the “Age as on” cutoff date (defaults to today).",
      "Read your exact age in years, months, and days—plus total months, weeks, and days.",
      "Optionally enter minimum and maximum age limits (in years) to check exam or job form eligibility.",
    ],
    privacyLines: [
      "All date calculations run strictly in your browser memory—no birth dates are saved or sent anywhere.",
      "Always check the official notification for exact cutoff and relaxation rules.",
    ],
    faqs: [
      {
        question: "How are leap years and 29 February birthdays handled?",
        answer: "Calculations use exact calendar days per month and year (including 29 days in leap-year Februarys) without timezone drift.",
      },
      {
        question: "Does the maximum age check allow exact cutoff birthdays?",
        answer: "Yes. Exact equality (for example, 30 years, 0 months, 0 days for a maximum of 30) passes, while 30 years and 1 day is flagged as above maximum.",
      },
      {
        question: "Can I rely on this alone for a competitive exam or job application?",
        answer: "No. Always check the official notification, since cutoff dates, leap-day handling, and category age relaxations vary by organization.",
      },
    ],
    hi: {
      steps: [
        "अपनी जन्म तिथि चुनें और तय तारीख (\"Age as on\") सेट करें (डिफ़ॉल्ट आज की तारीख रहती है)।",
        "साल, महीने और दिनों में अपनी सटीक उम्र देखें — साथ ही कुल महीने, सप्ताह और दिन भी दिखेंगे।",
        "चाहें तो परीक्षा या नौकरी फ़ॉर्म के लिए न्यूनतम और अधिकतम उम्र (साल में) डालकर पात्रता जाँचें।",
      ],
      privacyLines: [
        "तारीखों की सारी गिनती सीधे आपके browser की मेमोरी में होती है — कोई जन्म तिथि कहीं सेव या भेजी नहीं जाती।",
        "चेतावनी: उम्र की सही कट-ऑफ और छूट के नियमों के लिए हमेशा आधिकारिक अधिसूचना ज़रूर जाँचें।",
      ],
      faqs: [
        {
          question: "क्या लीप ईयर और 29 फरवरी का जन्मदिन सही गिना जाता है?",
          answer: "हाँ। हर महीने और साल के असली कैलेंडर दिन (लीप ईयर की 29 फरवरी सहित) बिना टाइमज़ोन की गड़बड़ी के गिने जाते हैं।",
        },
        {
          question: "क्या अधिकतम उम्र की सीमा में ठीक उसी दिन का जन्मदिन मान्य होता है?",
          answer: "हाँ। यदि अधिकतम सीमा 30 साल है, तो ठीक 30 साल 0 महीने 0 दिन मान्य होता है, और 30 साल 1 दिन होने पर सीमा पार दिखती है।",
        },
        {
          question: "चेतावनी: क्या नौकरी या परीक्षा फ़ॉर्म के लिए केवल इसी नतीजे पर भरोसा करना ठीक है?",
          answer: "नहीं। हर परीक्षा या भर्ती में कट-ऑफ तारीख, लीप-डे नियम और श्रेणी की छूट अलग हो सकती है, इसलिए हमेशा आधिकारिक नियम अवश्य पढ़ें।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमची जन्मतारीख निवडा आणि ठरलेली तारीख (\"Age as on\") सेट करा (डिफॉल्ट आजची तारीख असते).",
        "वर्षे, महिने आणि दिवसांत तुमचं अचूक वय पहा — तसेच एकूण महिने, आठवडे आणि दिवसही दिसतील.",
        "हवं असल्यास परीक्षा किंवा नोकरी फॉर्मसाठी किमान आणि कमाल वय (वर्षांत) टाकून पात्रता तपासा.",
      ],
      privacyLines: [
        "तारखांची सर्व मोजणी थेट तुमच्या browser मेमरीमध्ये होते — कोणतीही जन्मतारीख कुठेही सेव्ह किंवा पाठवली जात नाही.",
        "चेतावणी: अचूक कट-ऑफ तारीख आणि वयातील सवलतीच्या नियमांसाठी नेहमी अधिकृत जाहिरात किंवा सूचना नक्की वाचा.",
      ],
      faqs: [
        {
          question: "लीप वर्ष आणि 29 फेब्रुवारीचा वाढदिवस अचूक मोजला जातो का?",
          answer: "हो. प्रत्येक महिन्याचे आणि वर्षाचे खरे कॅलेंडर दिवस (लीप वर्षातील 29 फेब्रुवारीसह) टाइमझोनच्या चुकीशिवाय मोजले जातात.",
        },
        {
          question: "कमाल वयोमर्यादेत नेमक्या त्याच दिवशीचा वाढदिवस चालतो का?",
          answer: "हो. कमाल मर्यादा 30 वर्षे असल्यास नेमके 30 वर्षे 0 महिने 0 दिवस पात्र ठरतात, तर 30 वर्षे 1 दिवस मर्यादेबाहेर दाखवला जातो.",
        },
        {
          question: "चेतावणी: स्पर्धा परीक्षा किंवा नोकरी फॉर्मसाठी फक्त या निकालावरच अवलंबून राहता येईल का?",
          answer: "नाही. प्रत्येक संस्थेची कट-ऑफ तारीख, लीप-डे नियम आणि प्रवर्गानुसार सवलत वेगळी असू शकते, त्यामुळे नेहमी अधिकृत नियम पहा.",
        },
      ],
    },
  },
};
