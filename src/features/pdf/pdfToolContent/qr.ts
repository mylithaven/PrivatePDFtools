import type { ToolGuideContent } from './types';

export const QR_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  "/qr/qr-generator": {
    steps: [
      "Type text or paste a URL into the content field to render a live QR preview.",
      "Customize output size, foreground/background colors, quiet-zone margin, and error correction level.",
      "Click Download PNG to save the QR code image directly to your device.",
    ],
    privacyLines: [
      "QR codes are generated locally with the qrcode library inside your browser memory.",
      "Nothing you type or encode is sent to any server or wrapped in tracking redirects.",
    ],
    faqs: [
      {
        question: "Do generated QR codes expire?",
        answer: "No. They encode your exact text or URL directly with no tracking redirects or external services.",
      },
      {
        question: "What size and error correction level should I choose?",
        answer: "512 px and level M (15%) work well for most screens and printouts. Choose 1024 px or level H (30%) for larger prints or codes that might get partially smudged.",
      },
      {
        question: "Can I scan a QR code I already have?",
        answer: "Yes. Open the QR Code Reader tool to decode codes from an image upload or your device camera.",
      },
    ],
    hi: {
      steps: [
        "text लिखें या कोई link पेस्ट करें, तुरंत QR कोड का प्रीव्यू दिखेगा।",
        "अपनी ज़रूरत के हिसाब से साइज़, रंग, किनारों का मार्जिन और error correction सेट करें।",
        "डाउनलोड बटन पर क्लिक करके PNG file अपने डिवाइस में सेव करें।",
      ],
      privacyLines: [
        "QR कोड आपके browser की मेमोरी में qrcode लाइब्रेरी से तुरंत बनता है।",
        "जो text या link आप लिखते हैं, वह किसी सर्वर पर नहीं जाता और उसमें कोई tracking link नहीं जुड़ता।",
      ],
      faqs: [
        {
          question: "क्या यहाँ बनाए गए QR कोड कभी एक्सपायर होते हैं?",
          answer: "नहीं। इनमें आपका असली text या link सीधे रहता है, इसलिए बिना किसी बाहरी सर्विस के ये हमेशा काम करते हैं।",
        },
        {
          question: "कौन-सा साइज़ और error correction चुनना ठीक रहेगा?",
          answer: "स्क्रीन और साधारण प्रिंट के लिए 512 px और level M (15%) अच्छा रहता है। बड़े प्रिंट या हल्के निशान वाली जगह के लिए 1024 px या level H (30%) चुनें।",
        },
        {
          question: "क्या मैं पहले से मौजूद QR कोड को स्कैन कर सकता हूँ?",
          answer: "हाँ। फ़ोटो से या डिवाइस कैमरे से कोड पढ़ने के लिए QR कोड रीडर टूल खोलें।",
        },
      ],
    },
    mr: {
      steps: [
        "text लिहा किंवा कोणतीही लिंक पेस्ट करा, लगेच QR कोडचा प्रिव्ह्यू दिसेल.",
        "गरजेनुसार साइज, रंग, कडांवरचं मार्जिन आणि error correction सेट करा.",
        "डाउनलोड बटणावर क्लिक करून PNG file तुमच्या डिवाइसवर सेव्ह करा.",
      ],
      privacyLines: [
        "QR कोड तुमच्या browser मेमरीमध्ये qrcode लायब्ररीने लगेच तयार होतो.",
        "तुम्ही लिहिलेलं text किंवा लिंक कोणत्याही सर्व्हरवर जात नाही आणि त्यात कोणतीही ट्रॅकिंग लिंक जोडली जात नाही.",
      ],
      faqs: [
        {
          question: "इथे बनवलेले QR कोड कधी एक्सपायर होतात का?",
          answer: "नाही. त्यात तुमचं मूळ text किंवा लिंक थेट असते, त्यामुळे बाहेरच्या कोणत्याही सर्विसशिवाय हे नेहमी चालतात.",
        },
        {
          question: "कोणता साइज आणि error correction निवडावा?",
          answer: "स्क्रीन आणि साध्या प्रिंटसाठी 512 px आणि level M (15%) योग्य राहतं. मोठ्या प्रिंटसाठी किंवा थोडा डाग पडू शकणाऱ्या जागेसाठी 1024 px किंवा level H (30%) निवडा.",
        },
        {
          question: "माझ्याकडे आधीच असलेला QR कोड स्कॅन करता येतो का?",
          answer: "हो. फोटोमधून किंवा डिवाइस कॅमेऱ्याने कोड वाचण्यासाठी QR कोड रीडर टूल उघडा.",
        },
      ],
    },
  },
  "/qr/qr-reader": {
    steps: [
      "Upload an image containing a QR code, or switch to Camera scan to use your device camera.",
      "Wait for the browser BarcodeDetector API to decode the QR code locally on your device.",
      "Copy the decoded text or open the URL directly.",
    ],
    privacyLines: [
      "Image uploads and live camera frames are processed entirely on-device via BarcodeDetector.",
      "No photos or camera video ever leave your browser or touch a server.",
    ],
    faqs: [
      {
        question: "Why is the QR scanner unavailable in my browser?",
        answer: "The reader uses the built-in browser BarcodeDetector API, which is not supported in every browser (such as desktop Firefox). Try Chrome, Edge, or Safari on a supported device.",
      },
      {
        question: "Are camera frames recorded or uploaded?",
        answer: "No. Frames are scanned directly in browser memory and discarded immediately when you stop the camera or leave the page.",
      },
      {
        question: "Need to create a QR code instead?",
        answer: "Use the separate QR Code Generator tool to turn text or links into downloadable PNG QR codes.",
      },
    ],
    hi: {
      steps: [
        "QR कोड वाली फ़ोटो चुनें, या अपने डिवाइस कैमरे से पढ़ने के लिए Camera scan पर जाएँ।",
        "browser का BarcodeDetector फ़ीचर अपने डिवाइस पर लोकल तरीके से QR कोड पढ़ लेगा।",
        "पढ़ा गया text कॉपी करें या मिला हुआ link सीधे खोलें।",
      ],
      privacyLines: [
        "अपलोड की गई फ़ोटो और लाइव कैमरा फ़्रेम पूरी तरह आपके डिवाइस पर BarcodeDetector से स्कैन होते हैं।",
        "कोई भी फ़ोटो या कैमरा वीडियो आपके browser से बाहर नहीं जाता और न किसी सर्वर तक पहुँचता है।",
      ],
      faqs: [
        {
          question: "मेरे browser में QR स्कैनर उपलब्ध क्यों नहीं दिख रहा है?",
          answer: "यह रीडर browser में बने BarcodeDetector API का उपयोग करता है, जो हर browser (जैसे डेस्कटॉप Firefox) में नहीं होता। इसके लिए Chrome, Edge या सपोर्टेड डिवाइस पर Safari आज़माएँ।",
        },
        {
          question: "क्या कैमरे के फ़्रेम रिकॉर्ड या upload होते हैं?",
          answer: "नहीं। फ़्रेम सीधे browser की मेमोरी में स्कैन होते हैं और कैमरा बंद करने या पेज छोड़ने पर तुरंत साफ़ हो जाते हैं।",
        },
        {
          question: "क्या मुझे नया QR कोड बनाना है?",
          answer: "text या लिंक से डाउनलोड करने लायक PNG QR कोड बनाने के लिए अलग QR कोड जनरेटर टूल का उपयोग करें।",
        },
      ],
    },
    mr: {
      steps: [
        "QR कोड असलेला फोटो निवडा, किंवा तुमच्या डिवाइस कॅमेऱ्याने वाचण्यासाठी Camera scan वर स्विच करा.",
        "browser मधील BarcodeDetector आपल्या डिवाइसवर लोकली QR कोड वाचतो.",
        "वाचलेला मजकूर कॉपी करा किंवा मिळालेली लिंक थेट उघडा.",
      ],
      privacyLines: [
        "निवडलेला फोटो आणि लाइव्ह कॅमेरा फ्रेम पूर्णपणे तुमच्या डिवाइसवर BarcodeDetector ने स्कॅन होतात.",
        "कोणताही फोटो किंवा कॅमेरा व्हिडिओ तुमच्या browser बाहेर जात नाही किंवा सर्व्हरवर पोहोचत नाही.",
      ],
      faqs: [
        {
          question: "माझ्या browser मध्ये QR स्कॅनर का उपलब्ध नाही?",
          answer: "हा रीडर browser मधील BarcodeDetector API वापरतो, जो प्रत्येक browser मध्ये (जसे डेस्कटॉप Firefox) उपलब्ध नसतो. समर्थित डिवाइसवर Chrome, Edge किंवा Safari वापरून पहा.",
        },
        {
          question: "कॅमेरा फ्रेम्स रेकॉर्ड किंवा upload होतात का?",
          answer: "नाही. फ्रेम्स थेट browser मेमरीमध्ये स्कॅन केल्या जातात आणि कॅमेरा बंद केल्यावर किंवा पान सोडल्यावर लगेच नष्ट होतात.",
        },
        {
          question: "त्याऐवजी नवीन QR कोड तयार करायचा आहे का?",
          answer: "मजकूर किंवा लिंकवरून डाउनलोड करण्यायोग्य PNG QR कोड बनवण्यासाठी स्वतंत्र QR कोड जनरेटर टूल वापरा.",
        },
      ],
    },
  },
  "/qr/upi-qr": {
    steps: [
      "Enter the payee UPI ID (such as name@okaxis) and payee name.",
      "Optionally enter a fixed amount in INR or a short payment note.",
      "Scan the preview once with a UPI app to confirm the payee name and UPI ID, then click Download PNG.",
    ],
    privacyLines: [
      "The UPI link and QR image are built locally inside your browser using the qrcode library.",
      "Check the UPI ID carefully before printing or sharing. We do not process payments, verify accounts, or store any details.",
    ],
    faqs: [
      {
        question: "Does Private Toolkit process or track UPI payments?",
        answer: "No. This tool only encodes a standard upi://pay link into a static PNG QR image. All payments happen directly between the payer’s UPI app and their bank.",
      },
      {
        question: "What if I leave the amount field blank?",
        answer: "When left blank, the payer can type any amount in their UPI app after scanning—useful for shops or donations.",
      },
      {
        question: "Why should I test-scan before printing?",
        answer: "A single typo in the UPI ID can send money to the wrong account or cause errors. Always verify the encoded data and test-scan once before sharing or printing.",
      },
    ],
    hi: {
      steps: [
        "पेमेंट पाने वाले की UPI ID (जैसे name@okaxis) और नाम लिखें।",
        "चाहें तो रुपये में तय रकम या छोटा पेमेंट नोट भी लिखें।",
        "प्रिंट करने या शेयर करने से पहले ₹1 का टेस्ट पेमेंट करके नाम और ID जाँच लें, फिर PNG डाउनलोड करें।",
      ],
      privacyLines: [
        "UPI लिंक और QR कोड की तस्वीर आपके browser में ही qrcode लाइब्रेरी से बनती है।",
        "चेतावनी: हम कोई पेमेंट नहीं करते या खाते की जाँच नहीं करते — प्रिंट से पहले UPI ID ध्यान से जाँचें और ₹1 से टेस्ट करें।",
      ],
      faqs: [
        {
          question: "क्या Private Toolkit मेरे UPI पेमेंट देखता या प्रोसेस करता है?",
          answer: "नहीं। यह टूल केवल मानक upi://pay लिंक को PNG QR तस्वीर में बदलता है। पूरा पेमेंट सीधे पेमेंट ऐप और बैंक के बीच होता है।",
        },
        {
          question: "सुझाव: अगर मैं रकम का बॉक्स खाली छोड़ दूँ तो क्या होगा?",
          answer: "रकम खाली रखने पर ग्राहक स्कैन करने के बाद अपने UPI ऐप में खुद कोई भी रकम लिख सकता है — दुकानों के लिए यह बहुत उपयोगी है।",
        },
        {
          question: "चेतावनी: प्रिंट करने से पहले ₹1 से टेस्ट करना क्यों ज़रूरी है?",
          answer: "UPI ID में एक अक्षर की भी गलती होने पर पैसा गलत जगह जा सकता है या पेमेंट फ़ेल हो सकता है। इसलिए हमेशा पहले ₹1 भेजकर जाँच लें।",
        },
      ],
    },
    mr: {
      steps: [
        "पैसे मिळणाऱ्या व्यक्तीचा UPI ID (जसं name@okaxis) आणि नाव टाका.",
        "हवं असल्यास रुपयांमध्ये ठरलेली रक्कम किंवा छोटा पेमेंट नोट लिहा.",
        "प्रिंट किंवा शेअर करण्याआधी ₹1 चं टेस्ट पेमेंट करून नाव व ID तपासा, नंतर PNG डाउनलोड करा.",
      ],
      privacyLines: [
        "UPI लिंक आणि QR कोडचं चित्र तुमच्या browser मध्येच qrcode लायब्ररीने तयार होतं.",
        "चेतावणी: आम्ही कोणतंही पेमेंट करत नाही किंवा खाते तपासत नाही — प्रिंटआधी UPI ID नीट तपासा आणि ₹1 ने टेस्ट करा.",
      ],
      faqs: [
        {
          question: "Private Toolkit माझे UPI पेमेंट पाहतो किंवा हाताळतो का?",
          answer: "नाही. हे टूल फक्त प्रमाणित upi://pay लिंकचं PNG QR चित्र बनवतं. सर्व व्यवहार थेट वापरकर्त्याचं UPI अॅप आणि बँकेमध्ये होतात.",
        },
        {
          question: "टीप: रकमेचा रकाना रिकामा ठेवल्यास काय होतं?",
          answer: "रक्कम रिकामी ठेवल्यास पैसे पाठवणारा QR स्कॅन करून स्वतःच्या अॅपमध्ये हवी ती रक्कम टाकू शकतो — दुकानांसाठी हे उपयुक्त ठरतं.",
        },
        {
          question: "चेतावणी: प्रिंट करण्याआधी ₹1 ने टेस्ट पेमेंट का करावं?",
          answer: "UPI ID मध्ये एका अक्षराची जरी चूक झाली तरी पैसे चुकीच्या खात्यात जाऊ शकतात किंवा व्यवहार अडकतो. म्हणून आधी ₹1 पाठवून खात्री करा.",
        },
      ],
    },
  },
  "/qr/wifi-qr": {
    steps: [
      "Enter your Wi-Fi network name (SSID) exactly as it appears on devices (case-sensitive).",
      "Choose the security type (WPA/WPA2/WPA3, WEP, or None) and enter the password if needed.",
      "Tick Hidden network if your router does not broadcast its name, then click Download PNG.",
    ],
    privacyLines: [
      "Your Wi-Fi password is encoded inside browser memory and is never uploaded or stored anywhere.",
      "Anyone who scans the generated QR code can view the password, so share it only with trusted guests.",
    ],
    faqs: [
      {
        question: "Which security option should I pick?",
        answer: "Most home and office routers use WPA/WPA2/WPA3. Choose WEP only for legacy routers or None for open public networks.",
      },
      {
        question: "Do special characters in Wi-Fi passwords work?",
        answer: "Yes. Backslashes, semicolons, commas, colons, and quotes are automatically escaped using the standard Wi-Fi QR format.",
      },
      {
        question: "Will it work on both Android and iPhone?",
        answer: "Yes. Modern Android and iPhone camera apps recognize standard WIFI: QR codes and prompt to join the network automatically.",
      },
    ],
    hi: {
      steps: [
        "अपने Wi-Fi नेटवर्क का नाम (SSID) बिल्कुल वैसा ही लिखें जैसा डिवाइस में दिखता है (बड़े-छोटे अक्षरों का ध्यान रखें)।",
        "सिक्योरिटी प्रकार (WPA/WPA2/WPA3, WEP या None) चुनें और ज़रूरत हो तो पासवर्ड लिखें।",
        "अगर आपका राउटर नाम प्रसारित नहीं करता तो Hidden network चुनें, फिर PNG डाउनलोड करें।",
      ],
      privacyLines: [
        "आपका Wi-Fi पासवर्ड केवल browser की मेमोरी में कोड होता है और कहीं upload या सेव नहीं होता।",
        "जो भी व्यक्ति बना हुआ QR कोड स्कैन करेगा वह पासवर्ड देख सकता है, इसलिए इसे केवल भरोसेमंद लोगों के साथ साझा करें।",
      ],
      faqs: [
        {
          question: "मुझे कौन-सा सिक्योरिटी विकल्प चुनना चाहिए?",
          answer: "घर और ऑफ़िस के ज़्यादातर राउटर WPA/WPA2/WPA3 इस्तेमाल करते हैं। WEP केवल पुराने राउटर के लिए और None बिना पासवर्ड वाले ओपन नेटवर्क के लिए चुनें।",
        },
        {
          question: "क्या Wi-Fi पासवर्ड के खास चिह्न (special characters) काम करते हैं?",
          answer: "हाँ। मानक Wi-Fi QR फ़ॉर्मेट के अनुसार backslash, semicolon, comma, colon और quotes अपने-आप सुरक्षित तरीके से एस्केप हो जाते हैं।",
        },
        {
          question: "क्या यह Android और iPhone दोनों पर काम करेगा?",
          answer: "हाँ। नए Android और iPhone कैमरा ऐप मानक WIFI: QR कोड पहचानते हैं और अपने-आप नेटवर्क से जुड़ने का विकल्प दिखाते हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या Wi-Fi नेटवर्कचे नाव (SSID) डिवाइसवर दिसते तसे अचूक लिहा (मोठ्या-लहान अक्षरांची काळजी घ्या).",
        "सिक्योरिटी प्रकार (WPA/WPA2/WPA3, WEP किंवा None) निवडा आणि आवश्यक असल्यास पासवर्ड लिहा.",
        "तुमचा राउटर नाव दाखवत नसेल तर Hidden network निवडा, नंतर PNG डाउनलोड करा.",
      ],
      privacyLines: [
        "तुमचा Wi-Fi पासवर्ड फक्त browser मेमरीमध्ये कोड होतो आणि कुठेही upload किंवा सेव्ह होत नाही.",
        "तयार झालेला QR कोड जो कोणी स्कॅन करेल त्याला पासवर्ड दिसू शकतो, त्यामुळे फक्त विश्वासू पाहुण्यांनाच शेअर करा.",
      ],
      faqs: [
        {
          question: "कोणता सिक्योरिटी पर्याय निवडावा?",
          answer: "घरातील आणि ऑफिसमधील बहुतांश राउटर WPA/WPA2/WPA3 वापरतात. फक्त जुन्या राउटरसाठी WEP आणि पासवर्ड नसलेल्या ओपन नेटवर्कसाठी None निवडा.",
        },
        {
          question: "Wi-Fi पासवर्डमधील खास चिन्हे चालतात का?",
          answer: "हो. प्रमाणित Wi-Fi QR फॉरमॅटनुसार backslash, semicolon, comma, colon आणि quotes आपोआप योग्य प्रकारे एन्कोड होतात.",
        },
        {
          question: "हे Android आणि iPhone दोन्हीवर काम करेल का?",
          answer: "हो. आधुनिक Android आणि iPhone कॅमेरा अॅप्स प्रमाणित WIFI: QR कोड ओळखतात आणि आपोआप नेटवर्कशी जोडण्याचा पर्याय दाखवतात.",
        },
      ],
    },
  },
  "/qr/contact-qr": {
    steps: [
      "Enter the full name and any optional phone number, email address, or postal address.",
      "Customize the PNG size, error correction level, quiet margin, or colors if needed.",
      "Click Download PNG to save your vCard contact QR code for business cards, badges, or email signatures.",
    ],
    privacyLines: [
      "Your contact details are formatted into a vCard 3.0 payload locally inside your browser.",
      "Nothing you type is sent to a server, stored online, or wrapped in tracking redirects.",
    ],
    faqs: [
      {
        question: "What format does the Contact QR code use?",
        answer: "It uses the standard vCard 3.0 format, which Android and iPhone cameras open directly as a “Save contact” prompt.",
      },
      {
        question: "Do I have to fill in every field?",
        answer: "No. Only the full name is required—empty phone, email, or address fields are omitted so the QR code stays simple and easy to scan.",
      },
      {
        question: "Why does the QR pattern look dense with a long address?",
        answer: "More text adds more squares. Choose a larger PNG size (512–1024 px) and keep strong foreground/background contrast for reliable scanning.",
      },
    ],
    hi: {
      steps: [
        "पूरा नाम लिखें और चाहें तो फ़ोन नंबर, ईमेल पता या डाक पता जोड़ें।",
        "ज़रूरत हो तो PNG साइज़, एरर करेक्शन लेवल, खाली किनारा या रंग बदलें।",
        "बिज़नेस कार्ड, बैज या ईमेल सिग्नेचर के लिए vCard कॉन्टैक्ट QR कोड सेव करने हेतु PNG डाउनलोड करें।",
      ],
      privacyLines: [
        "आपका संपर्क विवरण आपके browser के अंदर ही लोकल तरीके से vCard 3.0 फ़ॉर्मेट में तैयार होता है।",
        "आप जो लिखते हैं वह न किसी सर्वर पर भेजा जाता है, न ऑनलाइन सेव होता है और न ट्रैकिंग लिंक में बदलता है।",
      ],
      faqs: [
        {
          question: "कॉन्टैक्ट QR कोड किस फ़ॉर्मेट का उपयोग करता है?",
          answer: "यह मानक vCard 3.0 फ़ॉर्मेट का उपयोग करता है, जिसे Android और iPhone कैमरे सीधे \"Save contact\" के रूप में खोलते हैं।",
        },
        {
          question: "क्या मुझे हर बॉक्स भरना ज़रूरी है?",
          answer: "नहीं। केवल पूरा नाम ज़रूरी है — खाली फ़ोन, ईमेल या पता अपने-आप छोड़ दिए जाते हैं ताकि QR कोड साफ़ और आसानी से स्कैन होने लायक रहे।",
        },
        {
          question: "लंबा पता लिखने पर QR पैटर्न इतना घना क्यों दिखता है?",
          answer: "ज़्यादा text होने से अधिक छोटे चौकोर बनते हैं। भरोसेमंद स्कैनिंग के लिए बड़ा PNG साइज़ (512–1024 px) चुनें और गहरे व हल्के रंग का साफ़ अंतर रखें।",
        },
      ],
    },
    mr: {
      steps: [
        "पूर्ण नाव लिहा आणि हवे असल्यास फोन नंबर, ईमेल पत्ता किंवा पोस्टाचा पत्ता जोडा.",
        "गरज असल्यास PNG साइज, एरर करेक्शन पातळी, मोकळी कडा किंवा रंग बदला.",
        "बिझनेस कार्ड, बॅज किंवा ईमेल स्वाक्षरीसाठी vCard कॉन्टॅक्ट QR कोड सेव्ह करण्यासाठी PNG डाउनलोड करा.",
      ],
      privacyLines: [
        "तुमचा संपर्क तपशील तुमच्या browser मध्येच लोकली vCard 3.0 फॉरमॅटमध्ये तयार होतो.",
        "तुम्ही टाइप केलेली कोणतीही माहिती सर्व्हरवर पाठवली जात नाही, ऑनलाइन सेव्ह होत नाही किंवा ट्रॅकिंग लिंकमध्ये गुंडाळली जात नाही.",
      ],
      faqs: [
        {
          question: "कॉन्टॅक्ट QR कोड कोणता फॉरमॅट वापरतो?",
          answer: "हा प्रमाणित vCard 3.0 फॉरमॅट वापरतो, जो Android आणि iPhone कॅमेरे थेट \"Save contact\" पर्यायासह उघडतात.",
        },
        {
          question: "प्रत्येक रकाना भरणे आवश्यक आहे का?",
          answer: "नाही. फक्त पूर्ण नाव आवश्यक आहे — रिकामा फोन, ईमेल किंवा पत्ता आपोआप वगळला जातो जेणेकरून QR कोड सोपा आणि झटपट स्कॅन होण्यासारखा राहील.",
        },
        {
          question: "लांब पत्ता लिहिल्यावर QR पॅटर्न दाट का दिसतो?",
          answer: "जास्त मजकुरामुळे अधिक चौकोन तयार होतात. अचूक स्कॅनिंगसाठी मोठा PNG साइज (512–1024 px) निवडा आणि गडद व फिक्या रंगात स्पष्ट फरक ठेवा.",
        },
      ],
    },
  },
  "/qr/barcode-generator": {
    steps: [
      "Choose Code 128 (for general ASCII text/IDs) or EAN-13 (13-digit numeric barcode).",
      "Enter your value—EAN-13 validates the 13th check digit automatically and offers a one-click fix if needed.",
      "Adjust bar width, height, quiet margin, or colors, then click Download PNG or Download SVG.",
    ],
    privacyLines: [
      "Barcodes are rendered locally inside your browser using a dynamically loaded JsBarcode module.",
      "No codes or downloads are uploaded, stored, or tracked anywhere.",
    ],
    faqs: [
      {
        question: "Does generating an EAN-13 barcode register my product for retail?",
        answer: "No. A barcode printed here does not give you a registered retail product number (GS1). Official retail numbers must be licensed from GS1.",
      },
      {
        question: "How is the EAN-13 check digit validated?",
        answer: "It applies the standard Modulo-10 check over the first 12 digits (alternating weights 1 and 3). If the 13th digit does not match, a one-click fix shows the correct digit.",
      },
      {
        question: "Should I download PNG or SVG for printing?",
        answer: "SVG stays razor-sharp at any print size and is best for labels or PDFs. PNG is convenient for quick sharing or pasting into documents. Scanning always depends on print quality and contrast.",
      },
    ],
    hi: {
      steps: [
        "Code 128 (सामान्य ASCII text या ID के लिए) या EAN-13 (13 अंकों वाला संख्यात्मक बारकोड) चुनें।",
        "अपना कोड लिखें — EAN-13 अपने-आप 13वें चेक अंक की जाँच करता है और ज़रूरत होने पर एक क्लिक में सुधार का सुझाव देता है।",
        "बार की चौड़ाई, ऊँचाई, खाली किनारा या रंग सेट करें, फिर PNG या SVG डाउनलोड करें।",
      ],
      privacyLines: [
        "बारकोड आपके browser में ही लोकल तरीके से JsBarcode मॉड्यूल से तैयार होते हैं।",
        "कोई भी कोड या डाउनलोड की गई file कहीं upload, सेव या ट्रैक नहीं होती।",
      ],
      faqs: [
        {
          question: "क्या EAN-13 बारकोड बनाने से मेरा प्रोडक्ट रिटेल के लिए रजिस्टर हो जाता है?",
          answer: "नहीं। यहाँ प्रिंट किया गया बारकोड आपको रजिस्टर्ड रिटेल प्रोडक्ट नंबर (GS1) नहीं देता। आधिकारिक रिटेल नंबर GS1 से लाइसेंस लेने होते हैं।",
        },
        {
          question: "EAN-13 चेक अंक की जाँच कैसे होती है?",
          answer: "यह पहले 12 अंकों पर मानक Modulo-10 नियम (बारी-बारी से 1 और 3 का वज़न) लगाता है। अगर 13वाँ अंक मेल नहीं खाता, तो एक क्लिक में सही अंक का विकल्प दिखता है।",
        },
        {
          question: "प्रिंट के लिए PNG डाउनलोड करना ठीक रहेगा या SVG?",
          answer: "किसी भी प्रिंट साइज़ पर SVG बिल्कुल साफ़ रहता है और लेबल या PDF के लिए सबसे अच्छा है। जल्दी शेयर करने या दस्तावेज़ में चिपकाने के लिए PNG सुविधाजनक है। स्कैनिंग हमेशा प्रिंट की सफ़ाई और कंट्रास्ट पर निर्भर करती है।",
        },
      ],
    },
    mr: {
      steps: [
        "Code 128 (सामान्य ASCII text किंवा ID साठी) किंवा EAN-13 (13 अंकी संख्यात्मक बारकोड) निवडा.",
        "तुमची किंमत लिहा — EAN-13 आपोआप 13 व्या चेक अंकाची तपासणी करतो आणि गरज असल्यास एका क्लिकमध्ये दुरुस्ती सुचवतो.",
        "बारची रुंदी, उंची, मोकळी कडा किंवा रंग सेट करा, नंतर PNG किंवा SVG डाउनलोड करा.",
      ],
      privacyLines: [
        "बारकोड तुमच्या browser मध्येच लोकली JsBarcode मॉड्यूल वापरून तयार केले जातात.",
        "कोणताही कोड किंवा डाउनलोड कुठेही upload, सेव्ह किंवा ट्रॅक केले जात नाहीत.",
      ],
      faqs: [
        {
          question: "EAN-13 बारकोड तयार केल्याने माझे उत्पादन रिटेलसाठी नोंदणीकृत होते का?",
          answer: "नाही. इथे प्रिंट केलेला बारकोड तुम्हाला नोंदणीकृत रिटेल प्रॉडक्ट नंबर (GS1) देत नाही. अधिकृत रिटेल क्रमांक GS1 कडून परवान्यासह घ्यावे लागतात.",
        },
        {
          question: "EAN-13 चेक अंक कसा तपासला जातो?",
          answer: "हा पहिल्या 12 अंकांवर प्रमाणित Modulo-10 तपासणी (आलटून-पालटून 1 आणि 3 वजन) वापरतो. 13 वा अंक जुळला नाही तर एका क्लिकची दुरुस्ती योग्य अंक दाखवते.",
        },
        {
          question: "प्रिंटसाठी PNG डाउनलोड करावे की SVG?",
          answer: "कोणत्याही प्रिंट आकारात SVG अगदी स्पष्ट राहतो आणि लेबल्स किंवा PDF साठी सर्वोत्तम आहे. झटपट शेअर करण्यासाठी किंवा कागदपत्रांत जोडण्यासाठी PNG सोयीचे आहे. स्कॅनिंग नेहमी प्रिंटच्या स्पष्टतेवर आणि कॉन्ट्रास्टवर अवलंबून असते.",
        },
      ],
    },
  },
};
