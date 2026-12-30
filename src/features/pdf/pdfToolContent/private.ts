import type { ToolGuideContent } from './types';

export const PRIVATE_TOOL_CONTENT: Record<string, ToolGuideContent> = {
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
    hi: {
      steps: [
        "रैंडम पासवर्ड या पासफ़्रेज़ में से अपनी ज़रूरत का मोड चुनें।",
        "लंबाई या शब्दों की संख्या चुनें, चिह्न या दूसरे विकल्प सेट करें और नया बनाने के लिए \"नया\" दबाएँ।",
        "परिणाम को कॉपी करके सीधे अपने पासवर्ड मैनेजर या साइन-अप फ़ॉर्म में पेस्ट करें।",
      ],
      privacyLines: [
        "सभी पासवर्ड crypto.getRandomValues से ब्राउज़र मेमोरी में ही बनते हैं और कभी सेव, लॉग या बाहर भेजे नहीं जाते।",
        "बने हुए पासवर्ड रखने के लिए कोई ब्राउज़र स्टोरेज, कुकी या नेटवर्क अनुरोध इस्तेमाल नहीं होता।",
      ],
      faqs: [
        {
          question: "Math.random() के बजाय crypto.getRandomValues क्यों इस्तेमाल किया जाता है?",
          answer: "crypto.getRandomValues आपके सिस्टम से सुरक्षित रैंडम नंबर लाता है और बिना किसी झुकाव के हर अक्षर या शब्द को बराबर मौका देता है।",
        },
        {
          question: "मुझे रैंडम पासवर्ड चुनना चाहिए या पासफ़्रेज़?",
          answer: "पासवर्ड मैनेजर के लिए 16+ अक्षरों का रैंडम पासवर्ड अच्छा है। डिवाइस लॉगिन या याद रखने वाले मुख्य पासवर्ड के लिए 5+ शब्दों का पासफ़्रेज़ आसान रहता है।",
        },
        {
          question: "टैब बंद करने पर क्या बनाए गए पासवर्ड कहीं सेव रहते हैं?",
          answer: "नहीं। वे केवल अस्थायी पेज मेमोरी में रहते हैं और पेज रिफ़्रेश करते ही, टैब बंद करते ही या नया पासवर्ड बनाते ही मिट जाते हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "रँडम पासवर्ड किंवा पासफ्रेज यापैकी हवे असलेले मोड निवडा.",
        "लांबी किंवा शब्दांची संख्या ठरवा, चिन्हे किंवा इतर पर्याय सेट करा आणि नवीन बनवण्यासाठी \"नवीन\" दाबा.",
        "तयार झालेला पासवर्ड कॉपी करा आणि थेट तुमच्या पासवर्ड मॅनेजरमध्ये किंवा साइन-अप फॉर्ममध्ये पेस्ट करा.",
      ],
      privacyLines: [
        "सर्व पासवर्ड crypto.getRandomValues ने फक्त ब्राउझर मेमरीमध्येच बनवले जातात आणि कधीही सेव्ह, लॉग किंवा बाहेर पाठवले जात नाहीत.",
        "तयार झालेले पासवर्ड साठवण्यासाठी कोणताही ब्राउझर स्टोरेज, कुकीज किंवा नेटवर्क विनंती वापरली जात नाही.",
      ],
      faqs: [
        {
          question: "Math.random() ऐवजी crypto.getRandomValues का वापरतात?",
          answer: "crypto.getRandomValues तुमच्या डिवाइसच्या ऑपरेटिंग सिस्टमकडून सुरक्षित रँडम संख्या देतो आणि प्रत्येक अक्षर किंवा शब्दाला समान संधी देतो.",
        },
        {
          question: "रँडम पासवर्ड निवडावा की पासफ्रेज?",
          answer: "पासवर्ड मॅनेजरमध्ये सेव्ह करण्यासाठी 16+ अक्षरांचा रँडम पासवर्ड उत्तम असतो. स्वतः लक्षात ठेवण्यासाठी किंवा डिवाइस लॉगिनसाठी 5+ शब्दांचा पासफ्रेज सोपा पडतो.",
        },
        {
          question: "टॅब बंद केल्यावर तयार केलेले पासवर्ड कुठे सेव्ह राहतात का?",
          answer: "नाही. ते फक्त तात्पुरत्या पेज मेमरीमध्ये असतात आणि रिफ्रेश केल्यावर, टॅब बंद केल्यावर किंवा नवीन बनवल्यावर लगेच नाहीसे होतात.",
        },
      ],
    },
  },
  "/private/sha256": {
    steps: [
      "Choose File to hash one file, Text to hash UTF-8 text, or Compare two files to drop File A and File B side by side.",
      "Copy the computed 64-character SHA-256 hash (toggle Uppercase if needed) and review exact byte sizes.",
      "In single mode, paste an expected hash for Match / Does not match; in Compare two files mode, read Identical or Different immediately.",
    ],
    privacyLines: [
      "Checking runs strictly inside your browser memory using your browser’s built-in file-hashing feature.",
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
    hi: {
      steps: [
        "एक file का हैश निकालने के लिए \"फ़ाइल\", टेक्स्ट के लिए \"टेक्स्ट\" या File A व File B की बगल में तुलना के लिए \"दो फ़ाइल तुलना\" चुनें।",
        "बना हुआ 64 अक्षरों वाला SHA-256 हैश कॉपी करें (ज़रूरत हो तो Uppercase चुनें) और सही बाइट साइज़ देखें।",
        "सिंगल मोड में अपेक्षित हैश पेस्ट करके मिलान जाँचें; दो फ़ाइल तुलना मोड में तुरंत देखें कि फ़ाइलें एक जैसी हैं या अलग।",
      ],
      privacyLines: [
        "हैश निकालने का पूरा काम Web Crypto (crypto.subtle.digest) से सीधे आपके ब्राउज़र की मेमोरी में होता है।",
        "कोई फ़ाइल, टेक्स्ट या हैश कहीं अपलोड या सेव नहीं होता। ध्यान रहे: हैश का मेल केवल तभी भरोसेमंद है जब अपेक्षित हैश किसी विश्वसनीय स्रोत से मिला हो।",
      ],
      faqs: [
        {
          question: "चेतावनी: बहुत बड़ी फ़ाइल कभी-कभी फ़ोन पर फेल क्यों हो जाती है?",
          answer: "crypto.subtle.digest को देने के लिए ब्राउज़र पूरी फ़ाइल को एक साथ मेमोरी में पढ़ता है, इसलिए मोबाइल फ़ोन की मेमोरी सीमा जल्दी भर सकती है।",
        },
        {
          question: "क्या दो फ़ाइल तुलना में फ़ाइल का नाम देखा जाता है या अंदर का डेटा?",
          answer: "यह केवल असली बाइट साइज़ और SHA-256 हैश की तुलना करता है। नाम अलग होने पर भी यदि हर बाइट एक जैसा है तो \"एक जैसी\" दिखेगा।",
        },
        {
          question: "चेतावनी: क्या SHA-256 मेल होने से अपने-आप फ़ाइल सुरक्षित साबित हो जाती है?",
          answer: "केवल तभी जब तुलना किया गया अपेक्षित हैश किसी असली और भरोसेमंद वेबसाइट (जैसे आधिकारिक HTTPS पेज) से मिला हो। अनजान हैश से तुलना कोई सबूत नहीं है।",
        },
      ],
    },
    mr: {
      steps: [
        "एका file चा हॅश काढण्यासाठी \"फाइल\", मजकुरासाठी \"मजकूर\" किंवा File A व File B ची तुलना करण्यासाठी \"दोन फाइल तुलना\" निवडा.",
        "तयार झालेला 64 अक्षरांचा SHA-256 हॅश कॉपी करा (हवे असल्यास Uppercase निवडा) आणि अचूक बाइट साइज पहा.",
        "सिंगल मोडमध्ये अपेक्षित हॅश पेस्ट करून जुळतो का ते तपासा; दोन फाइल तुलना मोडमध्ये फाइल्स सारख्या आहेत की वेगळ्या ते लगेच पहा.",
      ],
      privacyLines: [
        "हॅश काढण्याचे सगळे काम Web Crypto (crypto.subtle.digest) ने थेट तुमच्या ब्राउझर मेमरीमध्येच होते.",
        "कोणतीही फाइल, मजकूर किंवा हॅश कुठेही अपलोड किंवा सेव्ह होत नाही. लक्षात ठेवा: अपेक्षित हॅश विश्वसनीय स्रोताकडून आला असेल तरच जुळणी विश्वासार्ह असते.",
      ],
      faqs: [
        {
          question: "चेतावणी: खूप मोठी फाइल कधीकधी फोनवर का अडकते किंवा फेल होते?",
          answer: "crypto.subtle.digest साठी ब्राउझर संपूर्ण फाइल एकाच वेळी मेमरीमध्ये वाचतो, त्यामुळे फोनची मेमरी मर्यादा लवकर भरू शकते.",
        },
        {
          question: "दोन फाइल तुलना करताना फाइलचे नाव तपासले जाते की आतील डेटा?",
          answer: "फक्त अचूक बाइट साइज आणि कच्च्या बाइट्सचा SHA-256 हॅश तपासला जातो. नावे वेगळी असूनही प्रत्येक बाइट सारखा असेल तर \"सारख्या\" दिसतात.",
        },
        {
          question: "चेतावणी: फक्त SHA-256 जुळला म्हणजे फाइल सुरक्षित आहे असे सिद्ध होते का?",
          answer: "अपेक्षित हॅश अधिकृत HTTPS डाउनलोड पेजसारख्या विश्वसनीय ठिकाणाहून आला असेल तरच. अविश्वसनीय हॅशशी जुळवून काहीही सिद्ध होत नाही.",
        },
      ],
    },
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
    hi: {
      steps: [
        "कोई भी लिंक बॉक्स में पेस्ट करें — टूल उसे केवल सादे टेक्स्ट की तरह आपके ब्राउज़र में पढ़ता है।",
        "\"हटाए गए\" और \"रखे गए\" पैरामीटर देखें, और किसी ज़रूरी पैरामीटर को वापस रखने के लिए \"रखें\" पर टिक करें।",
        "लिंक को कभी खोले या लोड किए बिना साफ़ किया हुआ लिंक कॉपी करें।",
      ],
      privacyLines: [
        "पूरा काम केवल टेक्स्ट के रूप में ब्राउज़र मेमोरी में होता है — यह टूल लिंक को न खोलता है, न प्रीव्यू दिखाता है और न सर्वर से मँगाता है।",
        "चेतावनी: bit.ly जैसे छोटे किए गए लिंक बिना नेटवर्क अनुरोध के नहीं खोले जा सकते, इसलिए वे यहाँ अनरैप नहीं होते।",
      ],
      faqs: [
        {
          question: "कौन-कौन से ट्रैकिंग पैरामीटर हटाए जाते हैं?",
          answer: "सभी utm_* पैरामीटर के साथ fbclid, gclid, gclsrc, dclid, gbraid, wbraid, msclkid, igshid, igsh, mc_cid, mc_eid, yclid, ttclid, twclid, li_fat_id, si और srsltid जैसे आम ट्रैकर हटाए जाते हैं।",
        },
        {
          question: "bit.ly जैसे शॉर्ट किए गए लिंक क्यों नहीं खुलते?",
          answer: "शॉर्ट लिंक का असली पता जानने के लिए शॉर्टनर सर्वर से नेटवर्क संपर्क करना पड़ता है, जो हमारी बिना-नेटवर्क-अनुरोध वाली प्राइवेसी के ख़िलाफ़ है।",
        },
        {
          question: "अगर कोई पैरामीटर हटाने से लिंक काम न करे तो क्या करें?",
          answer: "हटाए गए पैरामीटर के सामने मौजूद \"रखें\" बॉक्स पर टिक करें — वह तुरंत साफ़ किए लिंक में वापस जुड़ जाएगा।",
        },
      ],
    },
    mr: {
      steps: [
        "कोणतीही लिंक बॉक्समध्ये पेस्ट करा — ती तुमच्या ब्राउझरमध्ये फक्त साध्या मजकुराप्रमाणे वाचली जाते.",
        "\"काढलेले\" आणि \"ठेवलेले\" पॅरामीटर्स पहा, आणि एखादा आवश्यक पॅरामीटर ठेवण्यासाठी त्यासमोर \"ठेवा\" टिक करा.",
        "लिंक कधीही न उघडता किंवा लोड न करता स्वच्छ केलेली लिंक कॉपी करा.",
      ],
      privacyLines: [
        "सगळे काम फक्त मजकूर तपासून ब्राउझर मेमरीमध्येच होते — हा टूल लिंक कधीही उघडत नाही, प्रीव्ह्यू दाखवत नाही किंवा सर्व्हरवरून आणत नाही.",
        "चेतावणी: bit.ly सारख्या लहान केलेल्या लिंक्स नेटवर्क विनंतीशिवाय उघडता येत नाहीत, त्यामुळे त्या येथे सपोर्ट केल्या जात नाहीत.",
      ],
      faqs: [
        {
          question: "कोणते ट्रॅकिंग पॅरामीटर्स काढले जातात?",
          answer: "सर्व utm_* पॅरामीटर्ससह fbclid, gclid, gclsrc, dclid, gbraid, wbraid, msclkid, igshid, igsh, mc_cid, mc_eid, yclid, ttclid, twclid, li_fat_id, si आणि srsltid सारखे नेहमीचे ट्रॅकर काढले जातात.",
        },
        {
          question: "bit.ly सारख्या शॉर्ट लिंक्स मूळ स्वरूपात का उघडल्या जात नाहीत?",
          answer: "शॉर्ट लिंकचा खरा पत्ता शोधण्यासाठी संबंधित सर्व्हरशी नेटवर्कद्वारे संपर्क साधावा लागतो, जे आमच्या नेटवर्क-विनंती-मुक्त प्रायव्हसी नियमाविरोधी आहे.",
        },
        {
          question: "एखादा पॅरामीटर काढल्यामुळे लिंक चालत नसेल तर काय करावे?",
          answer: "काढलेल्या पॅरामीटरशेजारी असलेला \"ठेवा\" चेकबॉक्स टिक करा — तो पॅरामीटर लगेच स्वच्छ लिंकमध्ये परत येईल.",
        },
      ],
    },
  },
  "/private/lock-file": {
    steps: [
      "Choose File (for any document, image, or archive) or Text (to encrypt and decrypt pasted messages as copyable text).",
      "For files, pick a file and password to download a .locked file or unlock one back to its original name and type.",
      "For text, choose Encrypt text or Decrypt text, paste your text and passphrase, and copy the resulting PTLOCKTXT1: message or decrypted text.",
    ],
    privacyLines: [
      "Locking and unlocking run strictly in browser memory using strong password-based encryption (600,000 strengthening rounds and a fresh random code per file or message).",
      "If you forget the passphrase, nothing can recover it. Neither your data nor your passphrase is ever stored or sent.",
    ],
    faqs: [
      {
        question: "What file types and text can I lock with this tool?",
        answer: "Any file type works—including Word (.docx), Excel (.xlsx), PowerPoint, PDF, JPG/PNG photos, ZIP archives, and JSON—saved as a .locked file. Text mode encrypts pasted UTF-8 text into a copyable PTLOCKTXT1: string that you can paste back here to decrypt.",
      },
      {
        question: "How is this different from Lock PDF under PDF Tools?",
        answer: "Lock PDF creates a standard password-protected PDF that opens directly in Adobe Reader, Chrome, or Preview. This tool protects any file format or pasted text with strong password-based encryption in your browser; your password is never stored.",
      },
      {
        question: "Can a forgotten passphrase be recovered?",
        answer: "No. If you forget the passphrase, nothing can recover it. Save your passphrase safely before closing the tab.",
      },
    ],
    hi: {
      steps: [
        "किसी भी दस्तावेज़, फ़ोटो या ZIP के लिए \"फ़ाइल\" चुनें, या कॉपी करने लायक संदेश के लिए \"टेक्स्ट\" चुनें।",
        "फ़ाइल के लिए पासवर्ड डालकर .locked फ़ाइल डाउनलोड करें, या .locked फ़ाइल चुनकर उसे पुराने नाम और फ़ॉर्मेट में अनलॉक करें।",
        "टेक्स्ट के लिए \"टेक्स्ट एन्क्रिप्ट करें\" या \"डिक्रिप्ट करें\" चुनें, पासफ़्रेज़ डालें और मिला PTLOCKTXT1: टेक्स्ट या खुला टेक्स्ट कॉपी करें।",
      ],
      privacyLines: [
        "एन्क्रिप्शन और डिक्रिप्शन सीधे ब्राउज़र मेमोरी में Web Crypto AES-256-GCM (600,000 PBKDF2-SHA256 राउंड, हर बार नया सॉल्ट और IV) से होता है।",
        "चेतावनी: यदि आप पासफ़्रेज़ भूल जाते हैं, तो कुछ भी इसे वापस नहीं ला सकता। आपका डेटा और पासफ़्रेज़ कहीं सेव या भेजे नहीं जाते।",
      ],
      faqs: [
        {
          question: "इस टूल से कौन-सी फ़ाइलें और टेक्स्ट लॉक किए जा सकते हैं?",
          answer: "Word (.docx), Excel (.xlsx), PowerPoint, PDF, JPG/PNG फ़ोटो, ZIP और JSON समेत कोई भी फ़ाइल .locked बन सकती है। टेक्स्ट मोड में UTF-8 टेक्स्ट से कॉपी करने लायक PTLOCKTXT1: स्ट्रिंग बनती है।",
        },
        {
          question: "यह PDF टूल्स के अंदर मौजूद \"Lock PDF\" से कैसे अलग है?",
          answer: "Lock PDF एक सामान्य पासवर्ड वाली PDF बनाता है जो Adobe Reader, Chrome या Preview में खुलती है। यह टूल किसी भी फ़ाइल या टेक्स्ट को AES-256-GCM और 600,000 PBKDF2-SHA256 राउंड से एन्क्रिप्ट करता है।",
        },
        {
          question: "चेतावनी: क्या भूला हुआ पासफ़्रेज़ वापस पाया जा सकता है?",
          answer: "नहीं। यदि आप पासफ़्रेज़ या पासवर्ड भूल जाते हैं, तो कोई भी इसे वापस नहीं ला सकता। टैब बंद करने से पहले अपना पासफ़्रेज़ सुरक्षित जगह लिख लें।",
        },
      ],
    },
    mr: {
      steps: [
        "कोणत्याही दस्तऐवज, फोटो किंवा ZIP साठी \"फाइल\" निवडा, किंवा कॉपी करण्याजोग्या संदेशासाठी \"मजकूर\" निवडा.",
        "फाइलसाठी पासवर्ड टाकून .locked फाइल डाउनलोड करा, किंवा .locked फाइल निवडून ती मूळ नाव व स्वरूपात अनलॉक करा.",
        "मजकुरासाठी \"मजकूर एनक्रिप्ट करा\" किंवा \"डिक्रिप्ट करा\" निवडा, पासफ्रेज टाका आणि मिळालेला PTLOCKTXT1: मजकूर किंवा उघडलेला मजकूर कॉपी करा.",
      ],
      privacyLines: [
        "एनक्रिप्शन आणि डिक्रिप्शन थेट ब्राउझर मेमरीमध्ये Web Crypto AES-256-GCM (600,000 PBKDF2-SHA256 फेऱ्या, प्रत्येक वेळी नवीन सॉल्ट व IV) ने होते.",
        "चेतावणी: तुम्ही पासफ्रेज विसरलात, तर काहीही तो परत मिळवू शकत नाही. तुमचा डेटा किंवा पासफ्रेज कुठेही सेव्ह किंवा पाठवला जात नाही.",
      ],
      faqs: [
        {
          question: "या टूलने कोणत्या प्रकारच्या फाइल्स आणि मजकूर लॉक करता येतो?",
          answer: "Word (.docx), Excel (.xlsx), PowerPoint, PDF, JPG/PNG फोटो, ZIP आणि JSON यांसह कोणतीही फाइल .locked करता येते. मजकूर मोडमध्ये UTF-8 मजकुराचे कॉपी करण्याजोग्या PTLOCKTXT1: स्ट्रिंगमध्ये रूपांतर होते.",
        },
        {
          question: "PDF टूल्समधील \"Lock PDF\" पेक्षा हे वेगळे कसे आहे?",
          answer: "Lock PDF ने तयार होणारी फाइल Adobe Reader, Chrome किंवा Preview मध्ये थेट उघडणारी पासवर्ड PDF असते. हा टूल कोणतीही फाइल किंवा मजकूर AES-256-GCM आणि 600,000 PBKDF2-SHA256 फेऱ्यांनी एनक्रिप्ट करतो.",
        },
        {
          question: "चेतावणी: विसरलेला पासफ्रेज परत मिळवता येतो का?",
          answer: "नाही. तुम्ही पासफ्रेज किंवा पासवर्ड विसरलात, तर कोणीही तो परत मिळवू शकत नाही. टॅब बंद करण्यापूर्वी तुमचा पासफ्रेज सुरक्षित ठेवा.",
        },
      ],
    },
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
    hi: {
      steps: [
        "अपने डिवाइस से सेव की हुई .eml फ़ाइल खोलें या कच्चे ईमेल हेडर सीधे टेक्स्ट बॉक्स में पेस्ट करें।",
        "From, Reply-To और Return-Path देखें (यदि Reply-To डोमेन From से अलग हो तो चेतावनी दिखेगी) और दर्ज SPF, DKIM व DMARC नतीजे पढ़ें।",
        "हॉप 1 (सबसे पहला सर्वर) से इनबॉक्स तक के Received हॉप्स, IP, समय (IST व UTC) और बीच में लगा समय क्रम से जाँचें।",
      ],
      privacyLines: [
        "सभी हेडर बिना किसी नेटवर्क या DNS जाँच के सीधे आपके ब्राउज़र की मेमोरी में पढ़े जाते हैं।",
        "चेतावनी: यह टूल खुद SPF, DKIM या DMARC सिग्नेचर की जाँच नहीं कर सकता — यह केवल मेल सर्वर द्वारा Authentication-Results में लिखे नतीजे दिखाता है।",
      ],
      faqs: [
        {
          question: "चेतावनी: क्या यह टूल SPF, DKIM या DMARC सिग्नेचर की असली जाँच कर सकता है?",
          answer: "नहीं। DKIM सिग्नेचर और लाइव SPF/DMARC नियम जाँचने के लिए DNS और पूरे मूल संदेश की ज़रूरत होती है। यह टूल केवल Authentication-Results हेडर में पहले से दर्ज नतीजे दिखाता है।",
        },
        {
          question: "क्या ईमेल के अंदर के हेडर नकली (फ़र्जी) हो सकते हैं?",
          answer: "हाँ। अविश्वसनीय सर्वरों द्वारा जोड़ी गई पुरानी Received लाइनें और Authentication-Results नकली हो सकते हैं। केवल अपने ईमेल प्रोवाइडर द्वारा सबसे ऊपर जोड़े गए हेडर पर भरोसा करें।",
        },
        {
          question: "Received हॉप्स को उल्टे क्रम में क्यों दिखाया जाता है?",
          answer: "हर नया मेल सर्वर अपनी Received लाइन संदेश में सबसे ऊपर जोड़ता है। उन्हें पलटने से हॉप 1 (शुरुआती सर्वर) ऊपर आता है और ईमेल का सफ़र सही समय क्रम में दिखता है।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून सेव्ह केलेली .eml फाइल उघडा किंवा कच्चे ईमेल हेडर थेट टेक्स्ट बॉक्समध्ये पेस्ट करा.",
        "From, Reply-To आणि Return-Path तपासा (Reply-To डोमेन From पेक्षा वेगळा असल्यास चेतावणी दिसेल) तसेच नोंदवलेले SPF, DKIM आणि DMARC निकाल पहा.",
        "हॉप 1 (सुरुवातीचा सर्व्हर) ते इनबॉक्सपर्यंतचे Received हॉप्स, IP, वेळा (IST आणि UTC) आणि टप्प्यामधील विलंब क्रमाने पहा.",
      ],
      privacyLines: [
        "सर्व हेडर कोणतीही नेटवर्क किंवा DNS तपासणी न करता थेट तुमच्या ब्राउझर मेमरीमध्येच वाचले जातात.",
        "चेतावणी: हा टूल स्वतः SPF, DKIM किंवा DMARC स्वाक्षरींची पडताळणी करू शकत नाही — तो फक्त मेल सर्व्हरने Authentication-Results मध्ये नोंदवलेले निकाल दाखवतो.",
      ],
      faqs: [
        {
          question: "चेतावणी: हा टूल स्वतः SPF, DKIM किंवा DMARC स्वाक्षरी तपासतो का?",
          answer: "नाही. क्रिप्टोग्राफिक DKIM पडताळणी आणि थेट SPF/DMARC नियम तपासणीसाठी DNS पाहणे आवश्यक असते. हा टूल फक्त Authentication-Results हेडरमध्ये आधीच नोंदवलेले निकाल दाखवतो.",
        },
        {
          question: "ईमेलमधील हेडर बनावट असू शकतात का?",
          answer: "हो. अविश्वसनीय सर्व्हरने जोडलेल्या जुन्या Received ओळी आणि Authentication-Results नोंदी बनावट असू शकतात. फक्त तुमच्या स्वतःच्या ईमेल सेवेने सर्वात वर जोडलेल्या हेडरवरच विश्वास ठेवा.",
        },
        {
          question: "Received हॉप्स उलट्या क्रमाने का दाखवले जातात?",
          answer: "प्रत्येक नवीन मेल सर्व्हर आपली Received ओळ संदेशाच्या सर्वात वर जोडतो. त्या उलट्या केल्यामुळे हॉप 1 (सुरुवातीचा सर्व्हर) सर्वात वर येतो आणि प्रवास कालक्रमानुसार दिसतो.",
        },
      ],
    },
  },
};
