import type { ToolGuideContent } from './types';

export const EDIT_SECURE_PDF_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  "/pdf/metadata": {
    steps: [
      "Select a PDF to inspect its Title, Author, Subject, Keywords, Creator, and Producer fields.",
      "Edit any field or clear the standard metadata values.",
      "Save and download the updated PDF.",
    ],
    privacyLines: [
      "Document metadata is read and updated locally in browser memory via pdf-lib.",
      "Neither your PDF content nor its metadata is uploaded.",
    ],
    faqs: [
      {
        question: "Does clearing fields remove every piece of metadata in the PDF?",
        answer: "No. Standard document info fields are cleared, but custom XMP streams or embedded objects may remain.",
      },
      {
        question: "Are the pages or text inside my PDF changed?",
        answer: "No. Only the standard PDF metadata fields are modified when saving.",
      },
      {
        question: "Can I view metadata without saving a new file?",
        answer: "Yes. Dropping a PDF immediately shows the current values on screen.",
      },
    ],
    hi: {
      steps: [
        "Title, Author, Subject, Creator, Producer और तारीख देखने के लिए एक PDF file चुनें।",
        "जिन जानकारी फ़ील्ड को हटाना हो उन्हें चुनें या एक साथ सभी चुनें।",
        "चुने फ़ील्ड हटाने के बटन पर क्लिक करें और साफ़ PDF डाउनलोड करें।",
      ],
      privacyLines: [
        "PDF की जानकारी pdf-lib से सीधे आपके browser की मेमोरी में पढ़ी और साफ़ की जाती है।",
        "न तो आपकी PDF की सामग्री और न उसका डेटा कहीं upload होता है।",
      ],
      faqs: [
        {
          question: "क्या फ़ील्ड साफ़ करने से PDF की हर छुपी जानकारी मिट जाती है?",
          answer: "नहीं। सामान्य document info फ़ील्ड हट जाते हैं, लेकिन अलग XMP स्ट्रीम या एम्बेडेड ऑब्जेक्ट बाकी रह सकते हैं।",
        },
        {
          question: "क्या सेव करने से PDF के पेज या text में कोई बदलाव होता है?",
          answer: "नहीं। केवल चुने हुए मानक PDF मेटाडेटा फ़ील्ड ही हटाए जाते हैं।",
        },
        {
          question: "क्या बिना नई file सेव किए केवल जानकारी देख सकते हैं?",
          answer: "हाँ। PDF चुनते ही मौजूदा मान तुरंत स्क्रीन पर दिखाई देने लगते हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "Title, Author, Subject, Creator, Producer आणि तारीख पाहण्यासाठी एक PDF file निवडा.",
        "जे माहिती फील्ड काढायचे आहेत ते निवडा किंवा सर्व एकत्र निवडा.",
        "निवडलेले फील्ड काढण्याच्या बटणावर क्लिक करा आणि स्वच्छ PDF डाउनलोड करा.",
      ],
      privacyLines: [
        "PDF ची माहिती pdf-lib ने थेट तुमच्या browser मेमरीमध्ये वाचली व साफ केली जाते.",
        "तुमच्या PDF मधील मजकूर किंवा तिचा डेटा कुठेही अपलोड होत नाही.",
      ],
      faqs: [
        {
          question: "फील्ड साफ केल्यावर PDF मधील प्रत्येक लपलेली माहिती निघून जाते का?",
          answer: "नाही. सामान्य document info फील्ड काढले जातात, पण वेगळे XMP स्ट्रीम किंवा एम्बेडेड ऑब्जेक्ट्स शिल्लक राहू शकतात.",
        },
        {
          question: "सेव्ह केल्याने PDF ची पानं किंवा text बदलतं का?",
          answer: "नाही. फक्त निवडलेले मानक PDF मेटाडेटा फील्डच काढले जातात.",
        },
        {
          question: "नवीन file सेव्ह न करता फक्त माहिती पाहता येते का?",
          answer: "हो. PDF निवडताच सध्याची माहिती लगेच स्क्रीनवर दिसते.",
        },
      ],
    },
  },
  "/pdf/watermark": {
    steps: [
      "Load a PDF file and choose all pages or a custom page range.",
      "Customize your text watermark, page numbers, or both.",
      "Click Apply and download the stamped PDF.",
    ],
    privacyLines: [
      "Watermarks and page numbers are drawn locally onto pages using pdf-lib.",
      "Your file stays inside your browser memory the entire time.",
    ],
    faqs: [
      {
        question: "Can I add page numbers without a watermark?",
        answer: "Yes. Toggle the text watermark off and keep page numbers enabled.",
      },
      {
        question: "Can I skip cover pages when stamping?",
        answer: "Yes. Switch Pages to update to Custom range and list only the pages you want stamped.",
      },
      {
        question: "What page number formats are available?",
        answer: "You can choose plain numbers (1), \"Page 1\", \"1 / N\", or \"Page 1 of N\" with a custom starting number.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से एक PDF file चुनें और सभी पेज या मनचाहे पेज नंबर तय करें।",
        "अपनी पसंद का text वॉटरमार्क, पेज नंबर, या दोनों चालू करके जगह व स्टाइल चुनें।",
        "लागू करें बटन दबाएँ और तैयार PDF file डाउनलोड करें।",
      ],
      privacyLines: [
        "वॉटरमार्क और पेज नंबर pdf-lib की मदद से सीधे आपके browser में पेज पर लिखे जाते हैं।",
        "आपकी PDF file पूरे समय आपके डिवाइस की मेमोरी में ही रहती है और कहीं upload नहीं होती।",
      ],
      faqs: [
        {
          question: "क्या बिना वॉटरमार्क के सिर्फ़ पेज नंबर लगाए जा सकते हैं?",
          answer: "हाँ। वॉटरमार्क का विकल्प बंद कर दें और केवल पेज नंबर वाला विकल्प चालू रखें।",
        },
        {
          question: "सुझाव: क्या पहले कवर पेज को छोड़कर बाकी पेजों पर नंबर लग सकते हैं?",
          answer: "हाँ। मनचाहे पेज चुनकर केवल उन्हीं पेजों की संख्या लिखें जिन पर वॉटरमार्क या नंबर चाहिए।",
        },
        {
          question: "पेज नंबर के कौन-कौन से फ़ॉर्मेट मिलते हैं?",
          answer: "आप साधारण नंबर (1), \"Page 1\", \"1 / N\" या \"Page 1 of N\" चुन सकते हैं और शुरुआती नंबर भी बदल सकते हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून एक PDF file निवडा आणि सर्व पानं किंवा हवे ते पान नंबर ठरवा.",
        "तुमचा text वॉटरमार्क, पान नंबर, किंवा दोन्ही चालू करून जागा आणि स्टाइल निवडा.",
        "लागू करा बटण दाबा आणि तयार झालेली PDF file डाउनलोड करा.",
      ],
      privacyLines: [
        "वॉटरमार्क आणि पान नंबर pdf-lib वापरून थेट तुमच्या browser मध्ये पानांवर लिहिले जातात.",
        "तुमची PDF file संपूर्ण वेळ तुमच्या डिवाइसच्या मेमरीमध्येच राहते आणि अपलोड होत नाही.",
      ],
      faqs: [
        {
          question: "वॉटरमार्कशिवाय फक्त पान नंबर लावता येतात का?",
          answer: "हो. text वॉटरमार्क बंद करा आणि फक्त पान नंबरचा पर्याय चालू ठेवा.",
        },
        {
          question: "टीप: पहिलं कव्हर पान सोडून इतर पानांवर नंबर लावता येतात का?",
          answer: "हो. पान नंबरची मर्यादा बदलून तुम्हाला ज्या पानांवर नंबर किंवा वॉटरमार्क हवा आहे तीच पानं लिहा.",
        },
        {
          question: "पान नंबरचे कोणते प्रकार उपलब्ध आहेत?",
          answer: "तुम्ही साधा नंबर (1), \"Page 1\", \"1 / N\" किंवा \"Page 1 of N\" निवडू शकता आणि सुरुवातीचा नंबरही बदलू शकता.",
        },
      ],
    },
  },
  "/pdf/sign": {
    steps: [
      "Choose a PDF file and navigate to the page you want to sign.",
      "Draw your signature on the touch-friendly pad (and add typed text or today’s date if needed), then place them on the page.",
      "Drag to position, resize using the corner handle or slider, and click Save signed PDF.",
    ],
    privacyLines: [
      "Page previews render with pdf.js and signatures, text, and dates are embedded with pdf-lib inside your browser memory.",
      "Your signature and PDF never leave your device or touch any server.",
    ],
    faqs: [
      {
        question: "Does Sign PDF work on phones and tablets?",
        answer: "Yes. The signature pad and placement overlay use touch-friendly pointer events that prevent accidental scrolling while you draw or drag.",
      },
      {
        question: "Is this a cryptographic digital certificate signature?",
        answer: "No. It places a visual image of your signature along with optional typed text or date directly onto the PDF page—ideal for everyday forms and approvals.",
      },
      {
        question: "Can I sign multiple pages in the same PDF?",
        answer: "Yes. Use the Next and Previous page buttons to move between pages and place signatures, text, or dates on as many pages as you need before saving.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से एक PDF file चुनें और उस पेज पर जाएँ जहाँ साइन करना है।",
        "टच पैड पर अपना साइन बनाएँ (चाहें तो टाइप किया text या आज की तारीख भी जोड़ें) और पेज पर लगाएँ।",
        "खींचकर सही जगह रखें, कोने से साइज़ बदलें और साइन की हुई PDF file सेव करें।",
      ],
      privacyLines: [
        "पेज प्रीव्यू pdf.js से दिखते हैं और साइन, text व तारीख pdf-lib से सीधे आपके browser की मेमोरी में जुड़ते हैं।",
        "आपका साइन और PDF file कभी डिवाइस से बाहर नहीं जाते और न किसी सर्वर तक पहुँचते हैं।",
      ],
      faqs: [
        {
          question: "क्या फ़ोन और टैबलेट पर भी साइन बनाना आसान है?",
          answer: "हाँ। साइन पैड टच स्क्रीन के लिए बना है ताकि उँगली से साइन बनाते या जगह बदलते समय स्क्रीन अपने-आप ऊपर-नीचे न खिसके।",
        },
        {
          question: "चेतावनी: क्या यह कोई सरकारी डिजिटल सर्टिफ़िकेट साइन है?",
          answer: "नहीं। यह PDF पेज पर आपके हाथ से बने साइन की तस्वीर, नाम या तारीख लगाता है — आम फ़ॉर्म और दस्तख़त के लिए बढ़िया है।",
        },
        {
          question: "सुझाव: क्या एक ही PDF के कई पेजों पर साइन लगाए जा सकते हैं?",
          answer: "हाँ। सेव करने से पहले अगला/पिछला पेज बटन दबाकर ज़रूरत के अनुसार हर पेज पर साइन, नाम या तारीख लगा लें।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून एक PDF file निवडा आणि ज्या पानावर सही करायची आहे त्या पानावर जा.",
        "पॅडवर तुमची सही काढा (हवं असल्यास टाइप केलेलं नाव किंवा आजची तारीख जोडा) आणि पानावर लावा.",
        "ओढून योग्य जागी ठेवा, कोपऱ्यावरून आकार बदला आणि सही असलेली PDF file सेव्ह करा.",
      ],
      privacyLines: [
        "पानाचा प्रिव्ह्यू pdf.js ने दिसतो आणि सही, नाव व तारीख pdf-lib ने थेट तुमच्या browser मेमरीमध्ये जोडली जाते.",
        "तुमची सही आणि PDF file कधीही तुमच्या डिवाइसच्या बाहेर जात नाहीत किंवा सर्व्हरवर जात नाहीत.",
      ],
      faqs: [
        {
          question: "फोन आणि टॅबलेटवरही सही काढता येते का?",
          answer: "हो. सही पॅड टच स्क्रीनसाठी बनवला आहे, त्यामुळे बोटाने सही काढताना किंवा सरकवताना पान चुकून वर-खाली सरकत नाही.",
        },
        {
          question: "चेतावणी: ही डिजिटल सर्टिफिकेट सही आहे का?",
          answer: "नाही. हे PDF पानावर तुमच्या सहीचं चित्र, नाव किंवा तारीख लावतं — रोजचे फॉर्म आणि अर्जांच्या सह्यांसाठी हे उपयुक्त आहे.",
        },
        {
          question: "टीप: एकाच PDF मधील अनेक पानांवर सह्या करता येतात का?",
          answer: "हो. सेव्ह करण्याआधी पुढचं/मागचं पान बटण वापरून हव्या तेवढ्या पानांवर सही, नाव किंवा तारीख ठेवता येते.",
        },
      ],
    },
  },
  "/pdf/redact": {
    steps: [
      "Choose a PDF file and navigate to the page containing sensitive details.",
      "Drag directly on the page to draw solid black redaction boxes (tap Undo or Remove selected to adjust).",
      "Click Export redacted PDF—every page is rendered fresh as an image with black boxes burned in, removing hidden text, links, comments, and form fields.",
    ],
    privacyLines: [
      "Every page is re-rendered locally using pdf.js and assembled into a new PDF with pdf-lib in browser memory—zero uploads.",
      "Nothing is copied from the original PDF structure, so hidden text behind black boxes and shared resources cannot carry over into the output file.",
    ],
    faqs: [
      {
        question: "Can someone copy or recover the text behind the black boxes?",
        answer: "No. Every page is rendered into a fresh image with black boxes burned into the pixels, so the original text layer and shared resources are not copied into the output file.",
      },
      {
        question: "Why is text no longer selectable on any page after redaction?",
        answer: "Every page is flattened to an image on export—not just pages with black boxes. Copying untouched pages directly could carry over shared PDF resources or hidden content from redacted pages, and flattening also removes links, comments, and interactive form fields.",
      },
      {
        question: "Are PDFs processed safely on phones?",
        answer: "Yes. Pages are rendered and released strictly one page at a time to keep browser memory usage low. Very large PDFs may still run slowly on older phones.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से PDF file चुनें और उस पेज पर जाएँ जहाँ निजी जानकारी छिपानी है।",
        "पेज पर सीधे खींचकर ठोस काले बॉक्स बनाएँ (बदलाव के लिए Undo या चुना बॉक्स हटाएँ दबाएँ)।",
        "Export redacted PDF पर क्लिक करें — हर पेज नई image के रूप में बनता है जिसमें काले बॉक्स जुड़ जाते हैं, और छुपा text, लिंक, कमेंट व फॉर्म फ़ील्ड हट जाते हैं।",
      ],
      privacyLines: [
        "हर पेज आपके browser की मेमोरी में pdf.js से नए सिरे से बनाकर pdf-lib से नई PDF में जोड़ा जाता है — कोई upload नहीं होता।",
        "original PDF के अंदर का कोई भी हिस्सा सीधे कॉपी नहीं किया जाता, इसलिए काले बॉक्स के पीछे का text या shared डेटा नई file में नहीं आ सकता।",
      ],
      faqs: [
        {
          question: "क्या कोई काले बॉक्स के पीछे का text कॉपी या रिकवर कर सकता है?",
          answer: "नहीं। हर पेज नई image के रूप में बनता है और काले बॉक्स सीधे उसी image में जुड़ जाते हैं, इसलिए original text लेयर और shared डेटा नई file में कॉपी नहीं होते।",
        },
        {
          question: "रिडैक्शन के बाद किसी भी पेज का text सेलेक्ट क्यों नहीं होता?",
          answer: "सेव करते समय सिर्फ़ काले बॉक्स वाले ही नहीं, बल्कि हर पेज को image बनाया जाता है। बिना बदले हुए पेजों को सीधे कॉपी करने से shared PDF डेटा या छुपी हुई सामग्री नई file में जा सकती है; image बनाने से लिंक, कमेंट और फॉर्म फ़ील्ड भी हट जाते हैं।",
        },
        {
          question: "क्या फ़ोन पर PDF प्रोसेस करना सुरक्षित है?",
          answer: "हाँ। browser की मेमोरी कम रखने के लिए पेज एक-एक करके रेंडर और साफ़ किए जाते हैं। बहुत बड़ी PDF file पुराने फ़ोन पर थोड़ी धीमी चल सकती हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून PDF file निवडा आणि खाजगी माहिती लपवायच्या पानावर जा.",
        "पानावर थेट ओढून गडद काळे बॉक्स काढा (सुधारण्यासाठी Undo किंवा निवडलेला बॉक्स काढा बटण दाबा).",
        "Export redacted PDF वर क्लिक करा — प्रत्येक पान नवीन image म्हणून तयार होते ज्यात काळे बॉक्स मिसळलेले असतात, आणि लपलेले text, लिंक, कमेंट व फॉर्म फील्ड काढून टाकले जातात.",
      ],
      privacyLines: [
        "प्रत्येक पान तुमच्या browser मेमरीमध्ये pdf.js ने नव्याने तयार करून pdf-lib ने नवीन PDF मध्ये जोडले जाते — कोणतेही upload होत नाही.",
        "मूळ PDF मधील कोणताही भाग थेट कॉपी केला जात नाही, त्यामुळे काळ्या बॉक्समागील text किंवा shared डेटा नवीन file मध्ये येऊ शकत नाही.",
      ],
      faqs: [
        {
          question: "काळ्या बॉक्समागील text कोणी कॉपी किंवा परत मिळवू शकते का?",
          answer: "नाही. प्रत्येक पान नवीन image म्हणून तयार होते आणि काळे बॉक्स थेट त्याच image मध्ये मिसळतात, त्यामुळे मूळ text लेयर आणि shared डेटा नवीन file मध्ये कॉपी होत नाहीत.",
        },
        {
          question: "रिडॅक्शननंतर कोणत्याही पानावरील text निवडता का येत नाही?",
          answer: "सेव्ह करताना फक्त काळे बॉक्स असलेलीच नाही तर प्रत्येक पान image मध्ये बदलले जाते. इतर पाने थेट कॉपी केल्यास shared PDF डेटा किंवा लपलेला मजकूर नवीन file मध्ये जाऊ शकतो; image बनवल्याने लिंक, कमेंट आणि फॉर्म फील्डही निघून जातात.",
        },
        {
          question: "फोनवर PDF प्रोसेस करणे सुरक्षित आहे का?",
          answer: "हो. browser मेमरी कमी ठेवण्यासाठी एका वेळी एकच पान रेंडर करून मोकळे केले जाते. खूप मोठ्या PDF file जुन्या फोनवर थोड्या हळू चालू शकतात.",
        },
      ],
    },
  },
  "/pdf/lock": {
    steps: [
      "Choose a PDF file from your device (if it already has a password, enter the current password to re-lock it).",
      "Enter and confirm an open password, and optionally expand Permissions to set an owner password or restrict printing, copying, or editing.",
      "Click Lock PDF and download your 256-bit AES password-protected PDF.",
    ],
    privacyLines: [
      "Locking runs right inside your browser using a small local file (~1.3 MB) with no server calls or uploads.",
      "Passwords stay strictly in memory, error logs stay muted during locking, and password fields clear right after success.",
    ],
    faqs: [
      {
        question: "Does locking keep text selectable and original PDF layout intact?",
        answer: "Yes. This tool applies strong 256-bit password protection directly to the PDF structure rather than turning pages into images, so fonts, links, and selectable text stay intact.",
      },
      {
        question: "Can my password be recovered if I forget it?",
        answer: "No. Nothing is saved on any server or in browser storage. Keep a copy of your password somewhere safe before closing the tab.",
      },
      {
        question: "What is the difference between Open password and Owner password?",
        answer: "An Open password is required to view the PDF at all. An optional Owner password lets you set permissions for printing, copying text, or editing—even if you leave the Open password blank.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से एक PDF file चुनें (अगर उस पर पहले से पासवर्ड है, तो नया पासवर्ड लगाने के लिए पुराना पासवर्ड डालें)।",
        "खोलने का पासवर्ड दो बार लिखें, और चाहें तो Permissions खोलकर प्रिंट, कॉपी या एडिट की सीमा तय करें।",
        "लॉक बटन दबाएँ और 256-bit AES पासवर्ड से सुरक्षित PDF file डाउनलोड करें।",
      ],
      privacyLines: [
        "पासवर्ड लगाने का पूरा काम qpdf-wasm (~1.3 MB) की मदद से आपके browser में होता है, बिना किसी सर्वर या file upload के।",
        "पासवर्ड केवल मेमोरी में रहता है, कोई लॉग नहीं बनता और काम पूरा होते ही पासवर्ड बॉक्स खाली हो जाते हैं।",
      ],
      faqs: [
        {
          question: "क्या लॉक करने के बाद PDF का text सेलेक्ट करने योग्य रहता है?",
          answer: "हाँ। qpdf-wasm पेज को फ़ोटो में बदलने के बजाय PDF पर सीधे 256-bit AES एन्क्रिप्शन लगाता है, इसलिए फ़ॉन्ट, लिंक और text सुरक्षित रहते हैं।",
        },
        {
          question: "चेतावनी: अगर मैं पासवर्ड भूल जाऊँ तो क्या वह रिकवर हो सकता है?",
          answer: "नहीं। पासवर्ड न किसी सर्वर पर जाता है न browser में सेव होता है। इसलिए टैब बंद करने से पहले अपना पासवर्ड कहीं सुरक्षित लिख लें।",
        },
        {
          question: "Open पासवर्ड और Owner पासवर्ड में क्या फ़र्क है?",
          answer: "Open पासवर्ड के बिना कोई भी PDF खोल नहीं सकता। Owner पासवर्ड प्रिंट, कॉपी या बदलाव रोकने के लिए होता है — आप सिर्फ़ अनुमतियाँ लॉक करने के लिए भी इसे रख सकते हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून एक PDF file निवडा (आधीच पासवर्ड असेल तर नवीन पासवर्ड लावण्यासाठी जुना पासवर्ड टाका).",
        "उघडण्याचा पासवर्ड दोनदा टाका आणि हवं असल्यास Permissions उघडून प्रिंट, कॉपी किंवा एडिट मर्यादा ठरवा.",
        "लॉक बटण दाबा आणि 256-bit AES पासवर्डने सुरक्षित PDF file डाउनलोड करा.",
      ],
      privacyLines: [
        "पासवर्ड लावण्याचं सगळं काम qpdf-wasm (~1.3 MB) वापरून तुमच्या browser मध्ये होतं, कोणताही सर्व्हर किंवा file अपलोड नाही.",
        "पासवर्ड फक्त मेमरीमध्ये राहतो, कुठेही सेव्ह होत नाही आणि काम झाल्यावर पासवर्डचे रकाने लगेच मोकळे होतात.",
      ],
      faqs: [
        {
          question: "लॉक केल्यावर PDF मधलं text निवडता येतं का?",
          answer: "हो. qpdf-wasm पानं फोटोत न बदलता थेट PDF वर 256-bit AES सुरक्षा लावतं, त्यामुळे फॉन्ट, लिंक आणि text तसेच राहतात.",
        },
        {
          question: "चेतावणी: मी पासवर्ड विसरलो तर तो परत मिळेल का?",
          answer: "नाही. पासवर्ड कोणत्याही सर्व्हरवर किंवा browser मध्ये सेव्ह होत नाही. त्यामुळे टॅब बंद करण्याआधी पासवर्ड सुरक्षित ठिकाणी लिहून ठेवा.",
        },
        {
          question: "Open पासवर्ड आणि Owner पासवर्डमध्ये काय फरक आहे?",
          answer: "Open पासवर्डशिवाय PDF उघडता येत नाही. Owner पासवर्ड प्रिंट, कॉपी किंवा बदल रोखण्यासाठी असतो — तुम्ही फक्त परवानग्यांसाठीही तो ठेवू शकता.",
        },
      ],
    },
  },
  "/pdf/unlock": {
    steps: [
      "Select a password-protected PDF file you own from your device.",
      "Enter the PDF password (user or owner password).",
      "Click Unlock PDF to decrypt it locally and download the unlocked copy.",
    ],
    privacyLines: [
      "Unlocking runs inside your browser using a small local file served from this site, with no outside server calls.",
      "Your password is only used in memory during unlocking, cleared automatically afterward, and never stored or logged.",
    ],
    faqs: [
      {
        question: "Does unlocking keep text selectable and original quality?",
        answer: "Yes. Unlike tools that turn pages into images, this tool unlocks the real PDF file so fonts, links, drawings, and selectable text stay intact.",
      },
      {
        question: "Can Unlock PDF crack a PDF if I forgot the password?",
        answer: "No. This tool only removes encryption from PDFs you already own and have the correct password for.",
      },
      {
        question: "Is my password stored, logged, or sent over the network?",
        answer: "No. Debug output is muted during unlocking, nothing is written to storage, and the input is cleared right after unlocking succeeds.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से वह पासवर्ड वाली PDF file चुनें जिसका पासवर्ड आपके पास है।",
        "PDF खोलने का सही पासवर्ड (user या owner पासवर्ड) डालें।",
        "अनलॉक बटन पर क्लिक करें और बिना पासवर्ड वाली नई PDF file डाउनलोड करें।",
      ],
      privacyLines: [
        "पासवर्ड हटाने का काम इसी साइट पर मौजूद qpdf-wasm से सीधे आपके browser में होता है — कोई सर्वर कॉल नहीं होती।",
        "आपका पासवर्ड केवल मेमोरी में इस्तेमाल होता है, कभी सेव या लॉग नहीं होता और काम होते ही हट जाता है।",
      ],
      faqs: [
        {
          question: "क्या पासवर्ड हटाने के बाद PDF का text सेलेक्ट करने योग्य रहता है?",
          answer: "हाँ। पेज को फ़ोटो बनाए बिना qpdf-wasm असली PDF से सुरक्षा हटाता है, इसलिए फ़ॉन्ट, लिंक और text पहले जैसे रहते हैं।",
        },
        {
          question: "चेतावनी: क्या अगर मैं पासवर्ड भूल जाऊँ तो यह टूल PDF खोल सकता है?",
          answer: "नहीं। यह टूल केवल उन्हीं PDF का पासवर्ड हटाता है जिनका सही पासवर्ड आपको पहले से पता हो।",
        },
        {
          question: "क्या मेरा पासवर्ड कहीं सेव या नेटवर्क पर भेजा जाता है?",
          answer: "नहीं। अनलॉक के दौरान कोई लॉग नहीं लिखा जाता, कुछ भी स्टोरेज में सेव नहीं होता और सफल होते ही पासवर्ड साफ हो जाता है।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून पासवर्ड असलेली PDF file निवडा.",
        "त्या PDF चा बरोबर पासवर्ड (user किंवा owner पासवर्ड) टाका.",
        "अनलॉक बटणावर क्लिक करा आणि पासवर्डशिवाय नवीन PDF file डाउनलोड करा.",
      ],
      privacyLines: [
        "पासवर्ड काढण्याचं काम या साइटवर असलेल्या qpdf-wasm ने थेट तुमच्या browser मध्ये होतं — कोणतीही सर्व्हर कॉल नाही.",
        "तुमचा पासवर्ड फक्त मेमरीमध्ये वापरला जातो, कुठेही सेव्ह किंवा रेकॉर्ड होत नाही आणि काम झाल्यावर लगेच साफ होतो.",
      ],
      faqs: [
        {
          question: "पासवर्ड काढल्यानंतर PDF मधलं text निवडता येतं का?",
          answer: "हो. पानं फोटोत न बदलता qpdf-wasm मूळ PDF मधूनच सुरक्षा काढतं, त्यामुळे फॉन्ट, लिंक आणि text तसेच राहतात.",
        },
        {
          question: "चेतावणी: मी पासवर्ड विसरलो तर हे टूल PDF उघडू शकतं का?",
          answer: "नाही. हे टूल फक्त तुमच्याकडे असलेल्या आणि बरोबर पासवर्ड माहीत असलेल्या PDF मधलाच पासवर्ड काढतं.",
        },
        {
          question: "माझा पासवर्ड कुठे सेव्ह होतो किंवा नेटवर्कवर पाठवला जातो का?",
          answer: "नाही. अनलॉक करताना कोणताही लॉग लिहिला जात नाही, स्टोरेजमध्ये काही सेव्ह होत नाही आणि यशस्वी झाल्यावर पासवर्ड लगेच पुसला जातो.",
        },
      ],
    },
  },
};
