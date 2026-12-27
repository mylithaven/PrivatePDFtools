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
    hi: {
      steps: [
        "text (English, हिन्दी, मराठी या इमोजी) को एनकोड या डिकोड करने के लिए Text (UTF-8) चुनें, या File / Image टैब पर जाएँ।",
        "यदि + और / के बदले - और _ बिना अंतिम = चिह्न के चाहिए तो URL-safe चालू करें।",
        "Base64 परिणाम कॉपी करें, दिशा उलटने के लिए Swap दबाएँ या डिकोड की गई file सीधे डाउनलोड करें।",
      ],
      privacyLines: [
        "सारी एनकोडिंग और डिकोडिंग बिना किसी नेटवर्क कॉल के सीधे आपके browser की मेमोरी में होती है।",
        "चेतावनी: Base64 एन्क्रिप्शन नहीं है — कोई भी इसे तुरंत डिकोड कर सकता है, इसलिए पासवर्ड या गोपनीय जानकारी छिपाने के लिए इसका उपयोग न करें।",
      ],
      faqs: [
        {
          question: "क्या यहाँ Base64 में हिन्दी और मराठी text सपोर्ट होता है?",
          answer: "हाँ। text को TextEncoder और TextDecoder से UTF-8 बाइट्स में बदला जाता है, इसलिए देवनागरी अक्षर और इमोजी बिना बिगड़े सही बदलते हैं।",
        },
        {
          question: "URL-safe Base64 क्या होता है?",
          answer: "यह + की जगह -, / की जगह _ रखता है और आख़िर के = चिह्न हटा देता है ताकि text को लिंक (URL) या file के नाम में सुरक्षित रखा जा सके।",
        },
        {
          question: "चेतावनी: क्या पासवर्ड या निजी दस्तावेज़ छिपाने के लिए Base64 सुरक्षित है?",
          answer: "नहीं। Base64 बाइनरी डेटा को लिखने का एक तरीका मात्र है, एन्क्रिप्शन नहीं। इससे डेटा बिल्कुल भी गुप्त नहीं रहता।",
        },
      ],
    },
    mr: {
      steps: [
        "text (English, हिंदी, मराठी किंवा इमोजी) एनकोड किंवा डिकोड करण्यासाठी Text (UTF-8) निवडा, किंवा File / Image टॅब उघडा.",
        "+ आणि / ऐवजी - आणि _ तसेच शेवटचे = चिन्ह काढायचे असल्यास URL-safe चालू करा.",
        "Base64 निकाल कॉपी करा, दिशा बदलण्यासाठी Swap दाबा किंवा डिकोड केलेली file थेट डाउनलोड करा.",
      ],
      privacyLines: [
        "सर्व एनकोडिंग आणि डिकोडिंग कोणत्याही नेटवर्क कॉलशिवाय थेट तुमच्या browser मेमरीमध्ये होते.",
        "चेतावणी: Base64 हे एन्क्रिप्शन नाही — कोणीही ते लगेच डिकोड करू शकते, त्यामुळे पासवर्ड किंवा गुप्त माहिती लपवण्यासाठी याचा वापर करू नका.",
      ],
      faqs: [
        {
          question: "येथे Base64 मध्ये मराठी आणि हिंदी text चालते का?",
          answer: "हो. text ला TextEncoder आणि TextDecoder ने UTF-8 बाइट्समध्ये रूपांतरित केले जाते, त्यामुळे देवनागरी अक्षरे आणि इमोजी अचूक बदलतात.",
        },
        {
          question: "URL-safe Base64 म्हणजे काय?",
          answer: "यात + ऐवजी -, / ऐवजी _ वापरले जाते आणि शेवटचे = काढले जाते, ज्यामुळे ही स्ट्रिंग URL किंवा file च्या नावात सुरक्षित वापरता येते.",
        },
        {
          question: "चेतावणी: पासवर्ड किंवा खाजगी कागदपत्रांसाठी Base64 सुरक्षित आहे का?",
          answer: "नाही. Base64 हे फक्त बायनरी डेटा दाखवण्याचे एक रूप आहे, एन्क्रिप्शन नाही. यात कोणतीही गोपनीयता नसते.",
        },
      ],
    },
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
    hi: {
      steps: [
        "मूल text और बदला हुआ text दोनों बॉक्स में पेस्ट करें (फ़ोन पर ऊपर-नीचे और बड़ी स्क्रीन पर साथ-साथ दिखेंगे)।",
        "केवल असल सामग्री के बदलाव देखने के लिए Ignore case या Ignore whitespace चालू करें।",
        "सारांश गिनती, जोड़ी/हटाई गई लाइनें और हाइलाइट किए गए बदले शब्द देखें।",
      ],
      privacyLines: [
        "सारी तुलना हल्के इन-बिल्ट एल्गोरिदम से सीधे आपके browser की मेमोरी में होती है।",
        "आपका text न कभी upload होता है, न सेव और न कहीं भेजा जाता है।",
      ],
      faqs: [
        {
          question: "क्या यह बदली हुई लाइन में अलग शब्दों को भी हाइलाइट करता है?",
          answer: "हाँ। लगातार हटाई और जोड़ी गई लाइनों को मिलाकर शब्द-स्तर की तुलना की जाती है ताकि केवल बदले शब्द ही हाइलाइट हों।",
        },
        {
          question: "बहुत बड़ा text पेस्ट करने पर क्या होता है?",
          answer: "फ़ोन का browser अटकने से बचाने के लिए, बड़ी सामग्री होने पर टूल अपने-आप तेज़ लाइन-दर-लाइन तुलना मोड पर चला जाता है।",
        },
        {
          question: "क्या ignore-case या whitespace विकल्प दिखने वाला text बदल देते हैं?",
          answer: "नहीं। आउटपुट में असली अक्षर और स्पेस वैसे ही दिखते हैं; ये विकल्प केवल तुलना के नियम पर असर डालते हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "मूळ text आणि बदललेले text दोन्ही बॉक्समध्ये पेस्ट करा (मोबाइलवर एकाखाली एक, मोठ्या स्क्रीनवर शेजारी-शेजारी दिसतात).",
        "फक्त मजकुरातील खरे बदल पहायचे असल्यास Ignore case किंवा Ignore whitespace चालू करा.",
        "सारांश मोजणी, जोडलेल्या/काढलेल्या ओळी आणि हायलाइट केलेले बदललेले शब्द पहा.",
      ],
      privacyLines: [
        "सर्व तुलना हलक्या इन-बिल्ट अल्गोरिदमने थेट तुमच्या browser मेमरीमध्ये होतात.",
        "तुमचे text कधीही अपलोड, सेव्ह किंवा कुठेही पाठवले जात नाही.",
      ],
      faqs: [
        {
          question: "बदललेल्या ओळींमधील वेगळे शब्दही हायलाइट होतात का?",
          answer: "हो. सलग काढलेल्या व जोडलेल्या ओळींची जोडी लावून शब्द-स्तरीय तुलना केली जाते, ज्यामुळे फक्त बदललेले शब्द हायलाइट होतात.",
        },
        {
          question: "खूप मोठे text पेस्ट केल्यावर काय होते?",
          answer: "मोबाइल browser अडकू नये म्हणून मोठ्या इनपुटवर हा टूल आपोआप वेगवान ओळ-दर-ओळ तुलना पद्धत वापरतो.",
        },
        {
          question: "ignore-case किंवा whitespace पर्यायांमुळे दिसणारा मजकूर बदलतो का?",
          answer: "नाही. आउटपुटमध्ये मूळ अक्षरं आणि स्पेस जशीच्या तशी दिसतात; हे पर्याय फक्त तुलना करताना लागू होतात.",
        },
      ],
    },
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
