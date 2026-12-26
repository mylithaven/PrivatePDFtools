import type { ToolGuideContent } from './types';

export const UTILITIES_PRIVATE_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  "/utilities/zip": {
    steps: [
      "Choose Create ZIP to drop multiple files, pick a filename and compression mode, click Create ZIP, and download the archive.",
      "Choose Open ZIP to select an unencrypted .zip file and inspect all files inside it.",
      "Click Download next to any file inside the archive to save it to your device.",
    ],
    privacyLines: [
      "ZIP creation and extraction run entirely inside browser memory using JSZip.",
      "Password-protected or encrypted ZIPs are not supported, and no files are ever uploaded.",
    ],
    faqs: [
      {
        question: "Are password-protected ZIP files supported?",
        answer: "No. JSZip only supports unencrypted standard ZIP archives, so password-protected ZIPs cannot be created or extracted here.",
      },
      {
        question: "What happens if two added files have the same name?",
        answer: "Duplicate names are automatically numbered (for example, file (2).pdf) so no file silently overwrites another.",
      },
      {
        question: "Are there file size limits?",
        answer: "There is no server limit, but very large files or archives depend on your browser and device memory (especially on phones).",
      },
    ],
    hi: {
      steps: [
        "ZIP बनाने के लिए कई file चुनें, नया नाम व कम्प्रेशन मोड सेट करें और ZIP file डाउनलोड करें।",
        "ZIP खोलने के लिए बिना पासवर्ड वाली .zip file चुनें ताकि उसके अंदर की सभी file दिख सकें।",
        "लिस्ट में किसी भी file के आगे डाउनलोड बटन दबाकर उसे अपने डिवाइस में सेव करें।",
      ],
      privacyLines: [
        "ZIP बनाने और खोलने का पूरा काम JSZip से सीधे आपके browser की मेमोरी में होता है।",
        "चेतावनी: पासवर्ड वाली ZIP file सपोर्ट नहीं होतीं और कोई भी file कहीं upload नहीं की जाती।",
      ],
      faqs: [
        {
          question: "चेतावनी: क्या पासवर्ड वाली ZIP file बनती या खुलती हैं?",
          answer: "नहीं। JSZip केवल बिना पासवर्ड वाली साधारण ZIP file चलाता है, इसलिए पासवर्ड वाली ZIP यहाँ न तो बनती हैं और न खुलती हैं।",
        },
        {
          question: "अगर दो चुनी हुई file का नाम एक जैसा हो तो क्या होगा?",
          answer: "एक जैसे नाम वाली file के आगे अपने-आप नंबर जुड़ जाता है (जैसे file (2).pdf) ताकि कोई भी पुरानी file गलती से न हटे।",
        },
        {
          question: "सुझाव: क्या file के साइज़ की कोई सीमा है?",
          answer: "सर्वर की कोई सीमा नहीं है, लेकिन बहुत बड़ी file या भारी ZIP आपके फ़ोन या browser की मेमोरी पर निर्भर करती हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "ZIP बनवण्यासाठी अनेक file निवडा, नवीन नाव आणि कॉम्प्रेशन प्रकार ठरवा आणि ZIP file डाउनलोड करा.",
        "ZIP उघडण्यासाठी पासवर्ड नसलेली .zip file निवडा, म्हणजे त्यातील सर्व file दिसतील.",
        "लिस्टमध्ये कोणत्याही file समोरचं डाउनलोड बटण दाबून ती तुमच्या डिवाइसवर सेव्ह करा.",
      ],
      privacyLines: [
        "ZIP बनवणं आणि उघडण्याचं सगळं काम JSZip ने थेट तुमच्या browser मेमरीमध्ये होतं.",
        "चेतावणी: पासवर्ड असलेल्या ZIP file चालत नाहीत आणि कोणतीही file कुठेही अपलोड केली जात नाही.",
      ],
      faqs: [
        {
          question: "चेतावणी: पासवर्ड असलेल्या ZIP file इथे बनतात किंवा उघडतात का?",
          answer: "नाही. JSZip फक्त पासवर्ड नसलेल्या साध्या ZIP file सपोर्ट करतो, त्यामुळे पासवर्ड असलेल्या ZIP इथे बनत नाहीत किंवा उघडत नाहीत.",
        },
        {
          question: "दोन निवडलेल्या file चं नाव एकसारखं असेल तर काय होतं?",
          answer: "सारख्या नावाच्या file पुढे आपोआप क्रमांक लागतो (जसे file (2).pdf), त्यामुळे कोणतीही file चुकून पुसली जात नाही.",
        },
        {
          question: "टीप: file च्या साइजची काही मर्यादा आहे का?",
          answer: "सर्व्हरची मर्यादा नाही, पण खूप मोठ्या file किंवा जड ZIP तुमच्या फोनच्या किंवा browser च्या मेमरीवर अवलंबून असतात.",
        },
      ],
    },
  },
  "/utilities/word-counter": {
    steps: [
      "Paste or type your text into the box to see live counts for words, characters, sentences, paragraphs, lines, and reading time.",
      "Use UPPERCASE, lowercase, Title Case, or Clean extra spaces to format the text in place.",
      "Check the Common form limits cards to see how many characters or words remain (or if you are over the limit), then click Copy text.",
    ],
    privacyLines: [
      "Counting, case conversion, and space cleanup run strictly inside your browser memory.",
      "Your text is never saved, logged, or sent to any server.",
    ],
    faqs: [
      {
        question: "What does Clean extra spaces do?",
        answer: "It trims spaces at the start and end of lines, collapses repeated spaces or tabs into a single space, and reduces extra blank lines to at most one.",
      },
      {
        question: "Does Title Case leave small words lowercase?",
        answer: "Yes. Short articles, conjunctions, and prepositions like “a”, “the”, “and”, “of”, and “in” stay lowercase unless they are the first word.",
      },
      {
        question: "Can I count Hindi, Marathi, or other Unicode text?",
        answer: "Yes. Word, character, line, and sentence counting (including the Devanagari danda “।”) work directly on Unicode text in your browser.",
      },
    ],
    hi: {
      steps: [
        "अपना text बॉक्स में टाइप या पेस्ट करें — शब्द, अक्षर, वाक्य, पैराग्राफ, लाइन और पढ़ने का समय तुरंत दिखेगा।",
        "text को ठीक करने के लिए UPPERCASE, lowercase, Title Case या फ़ालतू स्पेस हटाने वाले बटन दबाएँ।",
        "नीचे फ़ॉर्म लिमिट कार्ड में बचे हुए अक्षर या शब्द देखें और कॉपी बटन से text कॉपी करें।",
      ],
      privacyLines: [
        "शब्द गिनने, केस बदलने और स्पेस साफ़ करने का पूरा काम आपके browser की मेमोरी में होता है।",
        "आपका लिखा text न कहीं सेव होता है, न लॉग होता है और न किसी सर्वर पर जाता है।",
      ],
      faqs: [
        {
          question: "सुझाव: फ़ालतू स्पेस साफ़ करने वाला बटन क्या करता है?",
          answer: "यह लाइन के शुरू और आख़िर के खाली स्पेस हटाता है, दोहरे स्पेस को एक करता है और ज़्यादा खाली लाइनों को कम करता है।",
        },
        {
          question: "क्या Title Case छोटे शब्दों को छोटे अक्षरों में छोड़ता है?",
          answer: "हाँ। पहले शब्द को छोड़कर \"a\", \"the\", \"and\", \"of\", \"in\" जैसे छोटे अंग्रेज़ी शब्द छोटे अक्षरों में ही रहते हैं।",
        },
        {
          question: "क्या इसमें हिन्दी और मराठी text भी गिना जा सकता है?",
          answer: "हाँ। हिन्दी, मराठी और अन्य Unicode अक्षर, शब्द और पूर्णविराम (\"।\") वाले वाक्य सीधे आपके browser में सही गिने जाते हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमचं text बॉक्समध्ये टाइप किंवा पेस्ट करा — शब्द, अक्षरं, वाक्ये, परिच्छेद, ओळी आणि वाचण्याचा वेळ लगेच दिसेल.",
        "text व्यवस्थित करण्यासाठी UPPERCASE, lowercase, Title Case किंवा जास्त स्पेस काढण्याचं बटण वापरा.",
        "खाली फॉर्म मर्यादा कार्डमध्ये शिल्लक अक्षरं किंवा शब्द पहा आणि कॉपी बटणाने text कॉपी करा.",
      ],
      privacyLines: [
        "शब्द मोजणं, केस बदलणं आणि जास्त स्पेस काढण्याचं सगळं काम तुमच्या browser मेमरीमध्ये होतं.",
        "तुम्ही लिहिलेलं text कुठेही सेव्ह होत नाही, रेकॉर्ड होत नाही आणि कोणत्याही सर्व्हरवर पाठवलं जात नाही.",
      ],
      faqs: [
        {
          question: "टीप: जास्त स्पेस काढणारं बटण नेमकं काय करतं?",
          answer: "ते ओळीच्या सुरुवातीची आणि शेवटची मोकळी जागा काढतं, एकापेक्षा जास्त स्पेस एकात बदलतं आणि अतिरिक्त रिकाम्या ओळी कमी करतं.",
        },
        {
          question: "Title Case मध्ये छोटे शब्द लहान अक्षरांतच राहतात का?",
          answer: "हो. पहिल्या शब्दाशिवाय \"a\", \"the\", \"and\", \"of\", \"in\" असे छोटे इंग्रजी शब्द लहान अक्षरांतच राहतात.",
        },
        {
          question: "यात मराठी आणि हिंदी text सुद्धा मोजता येतं का?",
          answer: "हो. मराठी, हिंदी आणि इतर Unicode अक्षरं, शब्द आणि वाक्यांची मोजणी थेट तुमच्या browser मध्ये अचूक होते.",
        },
      ],
    },
  },
  "/developer/base64": {
    steps: [
      "Pick Text (UTF-8) to encode or decode text (English, Hindi, Marathi, or emoji), or switch to File / Image.",
      "Toggle URL-safe if you need - and _ instead of + and / without trailing = padding.",
      "Copy the Base64 result, swap direction in place, or download the decoded file directly.",
    ],
    privacyLines: [
      "All encoding and decoding happen inside your browser memory with zero network calls.",
      "Base64 is not encryption—anyone can decode it immediately, so never use it to hide passwords or secrets.",
    ],
    faqs: [
      {
        question: "Does Base64 encoding here support Hindi and Marathi text?",
        answer: "Yes. Text is encoded and decoded as UTF-8 bytes with TextEncoder and TextDecoder, so Devanagari scripts and emoji round-trip cleanly.",
      },
      {
        question: "What is URL-safe Base64?",
        answer: "It replaces + with -, replaces / with _, and strips trailing = padding so the string can safely sit inside URLs or filenames.",
      },
      {
        question: "Is Base64 safe for protecting passwords or private documents?",
        answer: "No. Base64 is only a text representation of binary data, not encryption. It provides zero secrecy.",
      },
    ],
  },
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
  "/developer/json-formatter": {
    steps: [
      "Paste JSON into the input box to validate it live with JSON.parse.",
      "Choose an indent size (2 spaces, 4 spaces, or Tab) and optionally check Sort keys (A–Z).",
      "Click Format or Minify, then Copy or Download .json.",
    ],
    privacyLines: [
      "JSON parsing, formatting, minifying, and key sorting run strictly in browser memory using JSON.parse only (never eval).",
      "No JSON payloads are saved, logged, or sent over the network.",
    ],
    faqs: [
      {
        question: "Does this tool use eval() to parse JSON?",
        answer: "No. It uses the browser’s native JSON.parse() exclusively, so pasted input is never executed as JavaScript.",
      },
      {
        question: "Does sorting keys change array order?",
        answer: "No. Only object keys are sorted alphabetically (recursively); array item order is preserved exactly.",
      },
      {
        question: "How does it locate syntax errors?",
        answer: "It reads the engine’s reported line/column or character position and displays the exact line number, column number, and offending line snippet.",
      },
    ],
    hi: {
      steps: [
        "अपना JSON इनपुट बॉक्स में पेस्ट करें — यह तुरंत JSON.parse से जाँच लिया जाएगा।",
        "इन्डेंट का आकार (2 स्पेस, 4 स्पेस या Tab) चुनें और चाहें तो Sort keys (A–Z) चालू करें।",
        "Format या Minify दबाएँ, फिर परिणाम को कॉपी करें या .json file के रूप में डाउनलोड करें।",
      ],
      privacyLines: [
        "JSON जाँचने, सजाने और छोटा करने का पूरा काम केवल JSON.parse से आपके browser की मेमोरी में होता है (कभी eval नहीं)।",
        "आपका कोई भी JSON डेटा न कहीं सेव होता है, न लॉग होता है और न नेटवर्क पर भेजा जाता है।",
      ],
      faqs: [
        {
          question: "सुरक्षा नोट: क्या यह टूल JSON पढ़ने के लिए eval() इस्तेमाल करता है?",
          answer: "नहीं। यह केवल browser के सुरक्षित JSON.parse() का उपयोग करता है, इसलिए पेस्ट किया गया कोड कभी चलता नहीं है।",
        },
        {
          question: "क्या Sort keys चालू करने से ऐरे (array) का क्रम बदल जाता है?",
          answer: "नहीं। केवल ऑब्जेक्ट की कुंजियाँ (keys) A से Z के क्रम में लगती हैं; ऐरे के आइटम अपने पुराने क्रम में ही रहते हैं।",
        },
        {
          question: "सुझाव: सिंटैक्स की गलती कैसे पकड़ी जाती है?",
          answer: "गलती मिलने पर टूल इंजन से सही लाइन नंबर, कॉलम नंबर और गलती वाली लाइन का हिस्सा तुरंत दिखा देता है।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमचा JSON इनपुट बॉक्समध्ये पेस्ट करा — तो लगेच JSON.parse ने तपासला जाईल.",
        "इन्डेंटचा आकार (2 स्पेस, 4 स्पेस किंवा Tab) निवडा आणि हवं असल्यास Sort keys (A–Z) चालू करा.",
        "Format किंवा Minify दाबा, नंतर आउटपुट कॉपी करा किंवा .json file म्हणून डाउनलोड करा.",
      ],
      privacyLines: [
        "JSON तपासणं, नीट लावणं आणि लहान करणं हे सगळं फक्त JSON.parse ने तुमच्या browser मेमरीमध्ये होतं (कधीही eval नाही).",
        "तुमचा कोणताही JSON डेटा कुठेही सेव्ह होत नाही, रेकॉर्ड होत नाही किंवा नेटवर्कवर पाठवला जात नाही.",
      ],
      faqs: [
        {
          question: "सुरक्षा टीप: हा टूल JSON वाचण्यासाठी eval() वापरतो का?",
          answer: "नाही. हा फक्त browser चं सुरक्षित JSON.parse() वापरतो, त्यामुळे पेस्ट केलेला डेटा कधीही कोड म्हणून चालत नाही.",
        },
        {
          question: "Sort keys चालू केल्यास अ‍ॅरे (array) मधील क्रम बदलतो का?",
          answer: "नाही. फक्त ऑब्जेक्टमधील की (keys) A ते Z क्रमाने लावल्या जातात; अ‍ॅरेमधील आयटम त्यांच्या मूळ क्रमानेच राहतात.",
        },
        {
          question: "टीप: चूक नेमकी कुठे आहे ते कसं कळतं?",
          answer: "चूक सापडल्यास हा टूल अचूक ओळ क्रमांक, स्तंभ क्रमांक आणि चूक असलेल्या ओळीचा भाग लगेच दाखवतो.",
        },
      ],
    },
  },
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
  },
  "/utilities/diff-checker": {
    steps: [
      "Paste the original text and the modified text into the two boxes (stacked on mobile, side by side on wider screens).",
      "Toggle Ignore case or Ignore whitespace if you only want to spot content changes.",
      "Review the summary counts, added/removed lines, and inline highlighted word differences.",
    ],
    privacyLines: [
      "All diff comparisons run strictly inside your browser memory using a lightweight built-in diff algorithm.",
      "Your text is never uploaded, stored, or sent anywhere.",
    ],
    faqs: [
      {
        question: "Does Diff Checker highlight word changes inside modified lines?",
        answer: "Yes. Consecutive removed and added lines are paired up to run a word-level diff that highlights only the changed words.",
      },
      {
        question: "What happens when I paste very large texts?",
        answer: "To avoid freezing mobile browsers, inputs above the dynamic-programming threshold automatically switch to a fast linear line-by-line comparison.",
      },
      {
        question: "Does ignoring case or whitespace change the displayed text?",
        answer: "No. Original casing and spacing stay visible in the output; the toggles affect comparison only.",
      },
    ],
  },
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
  },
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
  },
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
  },
  "/private/password-generator": {
    steps: [
      "Choose Random password or Passphrase mode.",
      "Adjust length or word count, toggle symbols/options, and click New to regenerate anytime.",
      "Click Copy to place the result on your clipboard and paste it directly into your password manager or signup form.",
    ],
    privacyLines: [
      "Passwords are made in browser memory using crypto.getRandomValues and are never saved, logged, or sent anywhere.",
      "No browser storage, cookies, or network requests are used to hold generated passwords.",
    ],
    faqs: [
      {
        question: "Why use crypto.getRandomValues instead of Math.random()?",
        answer: "crypto.getRandomValues provides cryptographically strong randomness from your operating system, using unbiased rejection sampling so every character or word is equally likely.",
      },
      {
        question: "Should I choose a random password or a passphrase?",
        answer: "Random passwords with 16+ characters are ideal for password managers. Passphrases (5+ words) are easier to type and remember for device logins or master passwords.",
      },
      {
        question: "Are generated passwords stored anywhere when I close the tab?",
        answer: "No. They live only in temporary page memory and disappear as soon as you refresh, close the tab, or generate a new one.",
      },
    ],
  },
  "/private/sha256": {
    steps: [
      "Choose File to hash one file, Text to hash UTF-8 text, or Compare two files to drop File A and File B side by side.",
      "Copy the computed 64-character SHA-256 hash (toggle Uppercase if needed) and review exact byte sizes.",
      "In single mode, paste an expected hash for Match / Does not match; in Compare two files mode, read Identical or Different immediately.",
    ],
    privacyLines: [
      "Hashing runs strictly inside your browser memory using Web Crypto (crypto.subtle.digest).",
      "No files, text, or hashes are uploaded, stored, or sent anywhere. A match is meaningful only if the expected hash came from a trusted source.",
    ],
    faqs: [
      {
        question: "Why does a large file sometimes fail on a phone?",
        answer: "The browser reads the file into memory at once to pass it to crypto.subtle.digest. Very large files can hit memory limits on mobile devices.",
      },
      {
        question: "Does Compare two files check filenames or only file contents?",
        answer: "It compares exact file sizes and SHA-256 digests of the raw bytes. Two copies with different filenames still show Identical if every byte matches.",
      },
      {
        question: "Can a SHA-256 match prove a file is safe on its own?",
        answer: "Only if the expected hash came from a trusted source (for example, an official download page over HTTPS). Comparing against an untrusted hash proves nothing.",
      },
    ],
  },
  "/private/clean-url": {
    steps: [
      "Paste any link into the box—it is parsed purely as text in your browser.",
      "Review the Removed and Kept lists, and check Keep next to any tracking parameter you want to preserve.",
      "Click Copy to copy the cleaned link without ever opening or fetching it.",
    ],
    privacyLines: [
      "Everything runs strictly as text parsing in browser memory—this tool never opens, previews, or fetches the link.",
      "Shortened links (like bit.ly) cannot be unwrapped without a network request, so they are not supported.",
    ],
    faqs: [
      {
        question: "Which tracking parameters are removed?",
        answer: "All utm_* parameters plus common click and campaign trackers such as fbclid, gclid, gclsrc, dclid, gbraid, wbraid, msclkid, igshid, igsh, mc_cid, mc_eid, yclid, ttclid, twclid, li_fat_id, si, srsltid, and similar tags.",
      },
      {
        question: "Why are shortened links like bit.ly not unwrapped?",
        answer: "Unwrapping a short link requires contacting the shortening service over the network, which breaks our no-network-request privacy model.",
      },
      {
        question: "What if removing a parameter breaks a link?",
        answer: "Use the Keep checkbox beside any removed parameter to immediately restore it in the cleaned URL.",
      },
    ],
  },
  "/private/lock-file": {
    steps: [
      "Choose File (for any document, image, or archive) or Text (to encrypt and decrypt pasted messages as copyable text).",
      "For files, pick a file and password to download a .locked file or unlock one back to its original name and type.",
      "For text, choose Encrypt text or Decrypt text, paste your text and passphrase, and copy the resulting PTLOCKTXT1: message or decrypted text.",
    ],
    privacyLines: [
      "Encryption and decryption run strictly in browser memory using Web Crypto AES-256-GCM with 600,000 PBKDF2-SHA256 iterations and random salt and IV per encryption.",
      "If you forget the passphrase, nothing can recover it. Neither your data nor your passphrase is ever stored or sent.",
    ],
    faqs: [
      {
        question: "What file types and text can I lock with this tool?",
        answer: "Any file type works—including Word (.docx), Excel (.xlsx), PowerPoint, PDF, JPG/PNG photos, ZIP archives, and JSON—saved as a .locked file. Text mode encrypts pasted UTF-8 text into a copyable PTLOCKTXT1: string that you can paste back here to decrypt.",
      },
      {
        question: "How is this different from Lock PDF under PDF Tools?",
        answer: "Lock PDF creates a standard password-protected PDF that opens directly in Adobe Reader, Chrome, or Preview. This tool encrypts any file format or pasted text with AES-256-GCM and 600,000 PBKDF2-SHA256 iterations.",
      },
      {
        question: "Can a forgotten passphrase be recovered?",
        answer: "No. If you forget the passphrase, nothing can recover it. Save your passphrase safely before closing the tab.",
      },
    ],
  },
  "/private/email-header": {
    steps: [
      "Open a saved .eml file from your device or paste the raw email headers directly into the text box.",
      "Check From, Reply-To, and Return-Path (with a warning if the Reply-To domain differs from From) alongside the recorded SPF, DKIM, and DMARC results.",
      "Trace the Received hops from Hop 1 (earliest recorded server) to the final hop closest to the inbox, including IPs, timestamps (IST & UTC), and hop delays.",
    ],
    privacyLines: [
      "Headers are parsed strictly inside your browser memory with zero network or DNS lookups.",
      "This tool cannot verify SPF, DKIM, or DMARC signatures itself—it only displays what receiving mail servers recorded in Authentication-Results.",
    ],
    faqs: [
      {
        question: "Can this analyzer verify SPF, DKIM, or DMARC signatures?",
        answer: "No. Cryptographic DKIM verification and live SPF/DMARC policy checks require DNS lookups and the exact raw body bytes. This tool only displays results already recorded inside Authentication-Results headers.",
      },
      {
        question: "Can headers inside an email be forged?",
        answer: "Yes. Earlier Received lines and Authentication-Results entries added by untrusted relays can be spoofed. Trust only the headers stamped by your own receiving mail provider (typically near the top).",
      },
      {
        question: "Why are Received hops shown in reverse order?",
        answer: "Mail servers prepend each new Received header at the top of the message. Reversing them puts Hop 1 (earliest sender) first so delivery flows chronologically down the list.",
      },
    ],
  },
};
