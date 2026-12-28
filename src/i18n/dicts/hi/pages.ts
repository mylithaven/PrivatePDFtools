import type { TranslationKey } from '../../en';

export const hiPages: Partial<Record<TranslationKey, string>> = {
  // Home page — Hero
  'home.hero.title': 'आपकी फ़ाइलें। आपका डिवाइस। आपकी प्राइवेसी।',
  'home.hero.subtitle':
    'आसान PDF और फ़ोटो टूल्स जो सीधे आपके ब्राउज़र में चलते हैं — न कोई अपलोड, न अकाउंट बनाना, न इंतज़ार।',
  'home.hero.browsePdf': 'PDF टूल्स देखें',
  'home.hero.browseImage': 'फ़ोटो टूल्स देखें',

  // Home page — Quick start panel
  'home.quickStart.ariaLabel': 'झटपट शुरू करने वाले टूल्स और प्राइवेसी जानकारी',
  'home.quickStart.title': 'झटपट शुरू करें',
  'home.quickStart.footer': 'कोई अपलोड नहीं · ब्राउज़र मेमोरी में चलता है · बिल्कुल फ़्री',
  'home.quickStart.mergePdf.label': 'Merge PDF',
  'home.quickStart.mergePdf.hint': 'कई PDF को जोड़ें',
  'home.quickStart.compressPdf.label': 'Compress PDF',
  'home.quickStart.compressPdf.hint': 'PDF का साइज़ कम करें',
  'home.quickStart.wordToPdf.label': 'Word to PDF',
  'home.quickStart.wordToPdf.hint': '.docx फ़ाइल को PDF बनाएँ',
  'home.quickStart.signPdf.label': 'Sign PDF',
  'home.quickStart.signPdf.hint': 'साइन बनाकर PDF पर लगाएँ',
  'home.quickStart.compressImage.label': 'Compress Image',
  'home.quickStart.compressImage.hint': 'फ़ोटो का साइज़ छोटा करें',
  'home.quickStart.qrGenerator.label': 'QR Code Generator',
  'home.quickStart.qrGenerator.hint': 'QR कोड बनाएँ',

  // Home page — Category sections
  'home.sections.pdf': 'PDF टूल्स',
  'home.sections.convert': 'कन्वर्ट',
  'home.sections.image': 'फ़ोटो टूल्स',
  'home.sections.qr': 'QR टूल्स',
  'home.categories.ariaLabel': 'टूल कैटेगरी',
  'home.sections.viewAll': 'सभी देखें',

  // Home page — Why use private tools?
  'home.whyPrivate.title': 'प्राइवेट टूल्स क्यों इस्तेमाल करें?',
  'home.whyPrivate.intro':
    'ज़्यादातर ऑनलाइन PDF और फ़ोटो साइट्स आपसे फ़ाइल अपने सर्वर पर अपलोड करने को कहती हैं। इससे आपकी फ़ाइल आपके फ़ोन या कंप्यूटर से निकलकर किसी और की मशीन पर चली जाती है। उसके बाद उसका क्या होता है, आप नहीं देख सकते।',
  'home.whyPrivate.risk1':
    'आपकी फ़ाइल की एक कॉपी उनके बताए समय से ज़्यादा दिनों तक सर्वर पर रह सकती है।',
  'home.whyPrivate.risk2': 'उनका सर्वर हैक हो सकता है और आपकी फ़ाइलें लीक हो सकती हैं।',
  'home.whyPrivate.risk3':
    'आपकी फ़ाइलें वहाँ का स्टाफ़ देख सकता है, या उनका इस्तेमाल विज्ञापन, ट्रैकिंग या दूसरे कामों में हो सकता है।',
  'home.whyPrivate.risk4':
    'Aadhaar, PAN, बैंक स्टेटमेंट, मार्कशीट और रिज़्यूमे जैसी फ़ाइलों में बहुत निजी जानकारी होती है।',
  'home.whyPrivate.summary':
    'यहाँ आपकी फ़ाइल आपके ही ब्राउज़र में खुलती और बदलती है — वह हमें भेजी नहीं जाती, न कोई लॉगिन है, न कोई स्टोरेज। कुछ टूल्स की सीमाएँ हैं, जैसे Word से PDF बनाना सिर्फ़ बेसिक है, और बहुत बड़ी फ़ाइलें पुराने फ़ोन पर अटक सकती हैं।',
  'home.whyPrivate.readMore': 'और पढ़ें',

  // Home page — Privacy explainer
  'home.privacy.title': 'शुरुआत से ही प्राइवेट',
  'home.privacy.body':
    'हर PDF और फ़ोटो टूल सीधे आपके ब्राउज़र की मेमोरी में चलता है। कुछ भी किसी सर्वर पर अपलोड नहीं होता, न कहीं सेव होता है, न ट्रैक किया जाता है।',
  'home.privacy.readMore': 'और पढ़ें',

  // Home page — FAQ
  'home.faq.title': 'अक्सर पूछे जाने वाले सवाल',
  'home.faq.q1.question': 'क्या मेरी PDF या फ़ोटो कभी किसी सर्वर पर अपलोड होती हैं?',
  'home.faq.q1.answer':
    'नहीं। फ़ाइलें सीधे आपके ब्राउज़र की मेमोरी में खुलती हैं और आपके ही डिवाइस पर काम होता है। टैब बंद करने या रीसेट दबाने पर काम की कॉपी हट जाती है।',
  'home.faq.q2.question': 'क्या इन टूल्स के लिए अकाउंट या पैसे देने की ज़रूरत है?',
  'home.faq.q2.answer':
    'नहीं। हर टूल बिल्कुल फ़्री है — न साइन-अप, न लॉगिन, न कोई ट्रैकिंग।',
  'home.faq.q3.question': 'क्या पासवर्ड वाली PDF पर काम हो सकता है?',
  'home.faq.q3.answer':
    'हाँ। आप Lock PDF से 256-bit AES पासवर्ड लगा सकते हैं, या सही पासवर्ड डालकर Unlock PDF और बाकी टूल्स में PDF खोलकर मर्ज, स्प्लिट या रोटेट कर सकते हैं — सारा काम मेमोरी में होता है और टेक्स्ट सेलेक्ट करने योग्य रहता है।',
  'home.faq.q4.question': 'स्कैन की हुई PDF या फ़ोटो से टेक्स्ट पढ़ने में कौन सी भाषाएँ चलती हैं?',
  'home.faq.q4.answer':
    'स्कैन की हुई PDF और फ़ोटो से टेक्स्ट पढ़ने के लिए अलग OCR टूल हैं, जो English, हिन्दी और मराठी पढ़ सकते हैं। ये साइट के साथ दिए गए Tesseract.js डेटा से चलते हैं और किसी बाहरी सर्वर से संपर्क नहीं करते।',
  'home.faq.q5.question': 'बहुत बड़ी फ़ाइलें फ़ोन पर धीमी क्यों चलती हैं?',
  'home.faq.q5.answer':
    'क्योंकि सारा काम किसी सर्वर की जगह आपके फ़ोन की मेमोरी में होता है। इसलिए बहुत बड़ी PDF, ज़्यादा पन्नों वाली फ़ाइल या भारी फ़ोटो की स्पीड आपके फ़ोन की मेमोरी पर निर्भर करती है।',
  'home.faq.q6.question':
    'कौन से टूल्स को ऑफ़लाइन चलाने से पहले एक बार ऑनलाइन खोलना पड़ता है?',
  'home.faq.q6.answer':
    'पहली बार साइट खोलने पर सिर्फ़ मुख्य ऐप ऑफ़लाइन सेव होता है। हर PDF, Convert, फ़ोटो और QR टूल पहली बार ऑनलाइन खोलने पर अपनी फ़ाइलें सेव कर लेता है — इनमें OCR (Tesseract इंजन और English, हिन्दी या मराठी भाषा डेटा), Remove Background (AI मॉडल और ONNX Runtime) और Lock व Unlock PDF (qpdf-wasm) शामिल हैं। किसी भी टूल को एक बार ऑनलाइन खोल दें, उसके बाद वह ऑफ़लाइन भी काम करेगा।',

  // About page
  'about.title': 'Private Toolkit के बारे में',
  'about.intro':
    'Private Toolkit रोज़ के काम के PDF, कन्वर्ट, फ़ोटो और QR टूल्स का एक फ़्री सेट है। ये सारे टूल्स सीधे आपके ब्राउज़र में चलते हैं — न कोई फ़ाइल अपलोड, न अकाउंट, न ट्रैकिंग।',
  'about.why.heading': 'प्राइवेट टूल्स क्यों इस्तेमाल करें?',
  'about.why.body':
    'ज़्यादातर ऑनलाइन PDF और फ़ोटो साइट्स आपसे फ़ाइल अपने सर्वर पर अपलोड करने को कहती हैं। इससे आपकी फ़ाइल आपके फ़ोन या कंप्यूटर से निकलकर किसी और की मशीन पर चली जाती है। उसके बाद उसका क्या होता है, आप नहीं देख सकते।',
  'about.why.wrongHeading': 'क्या ग़लत हो सकता है',
  'about.why.wrong1': 'आपकी फ़ाइल की एक कॉपी उनके बताए समय से ज़्यादा दिनों तक सर्वर पर रह सकती है।',
  'about.why.wrong2': 'उनका सर्वर हैक हो सकता है और आपकी फ़ाइलें लीक हो सकती हैं।',
  'about.why.wrong3':
    'आपकी फ़ाइलें वहाँ का स्टाफ़ देख सकता है, या उनका इस्तेमाल विज्ञापन, ट्रैकिंग या दूसरे कामों में हो सकता है।',
  'about.why.wrong4':
    'Aadhaar, PAN, बैंक स्टेटमेंट, मार्कशीट और रिज़्यूमे जैसी फ़ाइलों में बहुत निजी जानकारी होती है।',
  'about.why.summary':
    'हर साइट ख़राब नहीं होती। लेकिन जब आप फ़ाइल अपलोड करते हैं, तो आपको सिर्फ़ उनके वादे पर भरोसा करना पड़ता है — आप खुद चेक नहीं कर सकते।',
  'about.why.differentHeading': 'Private Toolkit अलग कैसे है',
  'about.why.differentBody':
    'यहाँ आपकी फ़ाइल आपके ही ब्राउज़र में खुलती और बदलती है। वह हमें भेजी नहीं जाती। न कोई लॉगिन है, न हम आपकी फ़ाइलें सेव करते हैं। आप खुद अपने ब्राउज़र के Network टैब में यह चेक कर सकते हैं। कुछ टूल्स की सीमाएँ हैं, जैसे Word से PDF बनाना सिर्फ़ बेसिक है, और बहुत बड़ी फ़ाइलें पुराने फ़ोन पर अटक सकती हैं।',
  'about.how.heading': 'आपके डिवाइस पर काम कैसे होता है',
  'about.how.step1Title': 'अपने डिवाइस से फ़ाइल चुनें, खींचकर छोड़ें या पेस्ट करें।',
  'about.how.step1Body':
    'आपका ब्राउज़र फ़ाइल को सर्वर पर अपलोड करने या परमानेंट स्टोरेज में लिखने के बजाय सीधे अपने डिवाइस की मेमोरी में खोलता है (जिसमें होम पेज का Smart Drop भी शामिल है)।',
  'about.how.step2Title': 'ब्राउज़र के अंदर ही बदलाव होता है।',
  'about.how.step2Body':
    'ओपन-सोर्स ब्राउज़र लाइब्रेरी (pdf-lib, pdf.js, qpdf-wasm, JSZip, Tesseract.js, ONNX Runtime / Transformers.js, mammoth, docx, qrcode और Canvas) आपके ही डिवाइस पर काम पूरा करती हैं।',
  'about.how.step3Title': 'डाउनलोड करें और बंद करें।',
  'about.how.step3Body':
    'तैयार फ़ाइल सीधे अपने फ़ोन या कंप्यूटर में सेव करें। टैब बंद करते ही या रीसेट दबाते ही काम की कॉपी मेमोरी से हट जाती है।',
  'about.how.offlineTitle': 'ऑफ़लाइन इस्तेमाल:',
  'about.how.offlineBodyBeforeCode':
    'पहली बार साइट खोलने पर सिर्फ़ मुख्य ऐप सेव होता है। हर PDF, Convert, फ़ोटो और QR टूल — जिनमें भारी टूल्स जैसे OCR (Tesseract डेटा), Remove Background (लोकल AI मॉडल और ONNX Runtime) और Lock व Unlock PDF (',
  'about.how.offlineBodyCode': 'qpdf-wasm',
  'about.how.offlineBodyAfterCode':
    ') शामिल हैं — को एक बार ऑनलाइन खोलना या चलाना पड़ता है ताकि ब्राउज़र उसकी फ़ाइलें ऑफ़लाइन इस्तेमाल के लिए सेव कर सके।',
  'about.limits.heading': 'क्या-क्या यहाँ नहीं है (और क्यों)',
  'about.limits.intro':
    'कुछ आम फ़ीचर हमने जान-बूझकर नहीं रखे, क्योंकि उन्हें सही से करने के लिए सर्वर पर फ़ाइल अपलोड करनी पड़ती है:',
  'about.limits.item1Title': 'PowerPoint या Excel से PDF (और भारी Word डिज़ाइन):',
  'about.limits.item1Body':
    'प्रेज़ेंटेशन, शीट या ज़्यादा डिज़ाइन वाली Word फ़ाइलें बिल्कुल वैसी की वैसी PDF में बदलने के लिए आमतौर पर सर्वर सॉफ़्टवेयर (जैसे LibreOffice) चाहिए, यानी फ़ाइल अपलोड करनी पड़ती है। हाँ, साधारण .docx फ़ाइल के लिए बेसिक कन्वर्ज़न यहाँ मौजूद है।',
  'about.limits.item2Title': 'भूले हुए PDF पासवर्ड रिकवर करना:',
  'about.limits.item2BodyBeforeCode':
    'Lock PDF और Unlock PDF दोनों आपके डिवाइस की मेमोरी में ',
  'about.limits.item2BodyCode': 'qpdf-wasm',
  'about.limits.item2BodyAfterCode':
    ' से चलते हैं (टेक्स्ट सेलेक्ट करने योग्य रखते हुए), लेकिन पासवर्ड कहीं सेव नहीं होता — इसलिए भुलाए गए पासवर्ड को तोड़ा या रिकवर नहीं किया जा सकता।',
  'about.limits.item3Title': 'अन्य भाषाओं का OCR:',
  'about.limits.item3Body':
    'दर्जनों भाषाओं के मॉडल जोड़ने से होस्टिंग और डाउनलोड बहुत भारी हो जाते, इसलिए लोकल OCR अलग PDF और फ़ोटो OCR टूल्स के ज़रिए English, हिन्दी और मराठी सपोर्ट करता है।',
  'about.limits.item4Title': 'अकाउंट, क्लाउड स्टोरेज या पुरानी फ़ाइलों की हिस्ट्री:',
  'about.limits.item4Body':
    'यहाँ कोई बैकएंड डेटाबेस नहीं है। पेज बंद करने के बाद कुछ भी सेव या सिंक नहीं रहता।',
  'about.limits.item5Title':
    'इंसानों के अलावा दूसरी चीज़ों (प्रोडक्ट, गाड़ी आदि) का बैकग्राउंड हटाना:',
  'about.limits.item5Body':
    'बैकग्राउंड हटाने वाला टूल इसी साइट पर मौजूद मॉडल से चलता है और पहली बार इस्तेमाल करने पर मॉडल एक बार डाउनलोड करता है। यह लोगों और पोर्ट्रेट फ़ोटो पर सबसे अच्छा काम करता है और फ़ोन पर थोड़ा धीमा चल सकता है।',
  'about.limits.item6Title': 'हर तरह के मेटाडेटा के पूरी तरह हटने की गारंटी:',
  'about.limits.item6Body':
    'PDF की आम जानकारी साफ़ करने से हर अंदरूनी या कस्टम डेटा (जैसे XMP) हमेशा नहीं हटता। साथ ही बहुत बड़ी फ़ाइलें आपके डिवाइस की मेमोरी की सीमा तक ही चलती हैं।',
  'about.limits.item7Title': 'Smart Drop बैच और मीडिया सीमाएँ:',
  'about.limits.item7Body':
    'Smart Drop एक बार में अधिकतम 100 फ़ाइलें लेता है और स्थानीय सुझावों के लिए केवल पहली 20 फ़ाइलों की जाँच करता है। ऑडियो और वीडियो फ़ाइलों (साथ ही PowerPoint और Excel दस्तावेज़ों) के लिए यहाँ कोई लोकल एडिटर या कन्वर्टर नहीं है — केवल Lock File, ZIP, SHA-256 और Base64 जैसे यूनिवर्सल टूल चलते हैं। ZIP एक्सट्रैक्ट करने वाला व्यू केवल बिना पासवर्ड वाली ZIP खोलता है, 300 MB से ऊपर चेतावनी देता है, 2,000 एंट्री या 1 GB से ऊपर रुक जाता है, और अंदर मौजूद ZIP को बिना खोले दिखाता है।',
  'about.contact.heading': 'सोर्स कोड और संपर्क',
  'about.contact.githubLabel': 'GitHub रिपॉज़िटरी:',
  'about.contact.githubLinkText': 'github.com/mylithaven/PrivatePDFtools',
  'about.contact.emailLabel': 'संपर्क ईमेल:',
  'about.contact.emailLinkText': 'pvtpdftools@gmail.com',

  // Privacy page
  'privacy.title': 'प्राइवेसी',
  'privacy.intro':
    'Private Toolkit ऐसे बनाया गया है कि आपकी फ़ाइलें और फ़ोटो शुरू से आख़िर तक आपके ही डिवाइस पर रहें।',
  'privacy.files.heading': 'आपकी फ़ाइलों का क्या होता है',
  'privacy.files.body1':
    'जब आप कोई फ़ाइल चुनते हैं या ड्रॉप करते हैं, तो आपका ब्राउज़र उसे सीधे अपने डिवाइस की मेमोरी में पढ़ता है और आपके डिवाइस पर ही काम करता है (pdf-lib, pdf.js, qpdf-wasm, JSZip, Tesseract.js, ONNX Runtime / Transformers.js, mammoth, docx, qrcode और Canvas API के ज़रिए)। फ़ाइल का कोई भी डेटा इंटरनेट पर नहीं भेजा जाता, न किसी सर्वर पर अपलोड होता है, न किसी बाहरी सर्विस के साथ शेयर होता है।',
  'privacy.files.body2':
    'प्रीव्यू और डाउनलोड के लिंक आपके डिवाइस पर ही बनते हैं और काम के बाद हटा दिए जाते हैं। फ़ाइल हटाने, टूल को रीसेट करने या टैब बंद करने पर काम की कॉपी मेमोरी से साफ़ हो जाती है।',
  'privacy.host.heading': 'सर्वर (होस्ट) क्या भेजता है',
  'privacy.host.body':
    'होस्ट सिर्फ़ ऐप चलाने के लिए ज़रूरी कोड और इसी साइट पर रखी ज़रूरी फ़ाइलें भेजता है: HTML, स्टाइलशीट, JavaScript, लोकल PDF.js वर्कर, और ज़रूरत पड़ने पर लोकल मॉडल फ़ाइलें (जैसे OCR डेटा और बैकग्राउंड हटाने का मॉडल)। भारी लाइब्रेरी और मॉडल तभी लोड होते हैं जब आप उस टूल को खोलते हैं।',
  'privacy.notStored.heading': 'क्या सेव नहीं होता',
  'privacy.notStored.item1':
    'किसी भी सर्वर पर आपकी फ़ाइल, थंबनेल या तैयार आउटपुट सेव नहीं होता।',
  'privacy.notStored.item2': 'इस ऐप में कोई अकाउंट, लॉगिन या डेटाबेस नहीं है।',
  'privacy.notStored.item3':
    'कोई एनालिटिक्स, टेलीमेट्री या ट्रैकिंग स्क्रिप्ट आपकी फ़ाइलों या इस्तेमाल पर नज़र नहीं रखती।',
  'privacy.notStored.item4': 'फ़ाइल का डेटा कुकीज़ या ब्राउज़र की परमानेंट स्टोरेज में नहीं लिखा जाता।',
  'privacy.limits.heading': 'सीमाएँ (ध्यान रखें)',
  'privacy.limits.item1':
    'भूला हुआ PDF पासवर्ड रिकवर या बायपास नहीं किया जा सकता; लॉक और अनलॉक दोनों के लिए आपका पासवर्ड ज़रूरी है।',
  'privacy.limits.item2': 'मेटाडेटा हटाने पर भी फ़ाइल के अंदर छिपी हर जानकारी हमेशा नहीं हटती।',
  'privacy.limits.item3':
    'पूरा काम आपके डिवाइस की मेमोरी में होता है, इसलिए बहुत बड़ी फ़ाइलें, ज़्यादा पन्नों वाले PDF या हाई-DPI एक्सपोर्ट धीमे चल सकते हैं या कम मेमोरी वाले फ़ोन पर फ़ेल हो सकते हैं।',
  'privacy.limits.item4':
    'OCR की सटीकता स्कैन की साफ़-सफ़ाई पर निर्भर करती है और अभी अलग OCR टूल्स के ज़रिए English, हिन्दी और मराठी सपोर्ट करता है।',
  'privacy.limits.qrBeforeCode': 'QR Code Reader आपके ब्राउज़र के इन-बिल्ट ',
  'privacy.limits.qrCode': 'BarcodeDetector',
  'privacy.limits.qrAfterCode':
    ' API का इस्तेमाल करता है, जो हर ब्राउज़र में सपोर्ट नहीं होता (जैसे डेस्कटॉप Firefox)। अपलोड की गई फ़ोटो और कैमरा फ़्रेम आपके ही डिवाइस पर रहते हैं।',
  'privacy.limits.bg':
    'बैकग्राउंड हटाने का काम इसी साइट पर रखी फ़ाइलों से लोकली होता है — कोई अपलोड या बाहरी AI सर्विस नहीं। पहली बार इस्तेमाल पर ब्राउज़र मॉडल को एक बार डाउनलोड करके कैश में रख लेता है (जिसे आप कभी भी हटा सकते हैं)। यह पोर्ट्रेट फ़ोटो पर सबसे अच्छा चलता है और फ़ोन पर धीमा हो सकता है।',
  'privacy.limits.offlineTitle': 'ऑफ़लाइन उपलब्धता:',
  'privacy.limits.offlinePart1':
    ' पहली बार साइट खोलने पर सिर्फ़ मुख्य ऐप कैश होता है। हर PDF, Convert, फ़ोटो और QR टूल पहली बार ऑनलाइन खोलने पर अपना कोड सेव कर लेता है। इसके अलावा ',
  'privacy.limits.offlineOcrBold': 'PDF और फ़ोटो OCR टूल्स',
  'privacy.limits.offlinePart2':
    ' (English, हिन्दी और मराठी) को Tesseract इंजन और उस टूल का भाषा डेटा कैश करने के लिए एक बार ऑनलाइन चलाना पड़ता है (या “Make OCR available offline” दबाना पड़ता है), ',
  'privacy.limits.offlineBgBold': 'Remove Background',
  'privacy.limits.offlinePart3':
    ' को लोकल AI मॉडल और ONNX Runtime डाउनलोड कर कैश करने के लिए एक बार ऑनलाइन चलाना पड़ता है, और ',
  'privacy.limits.offlineUnlockBold': 'Lock और Unlock PDF',
  'privacy.limits.offlinePart4': ' को ',
  'privacy.limits.offlineCode': 'qpdf-wasm',
  'privacy.limits.offlinePart5': ' कैश करने के लिए एक बार ऑनलाइन चलाना पड़ता है।',
  'privacy.limits.hosting':
    'आम होस्टिंग सिस्टम डिलीवरी और सुरक्षा के लिए बेसिक अनुरोध जानकारी (जैसे IP एड्रेस, समय, ब्राउज़र की जानकारी और कोड फ़ाइल माँगी गई) लॉग कर सकता है, लेकिन उसे आपकी फ़ाइल का डेटा कभी नहीं मिलता।',
  'privacy.limits.downloads':
    'डाउनलोड की गई फ़ाइलें आपके ब्राउज़र से आपके डिवाइस में सेव होती हैं — काम के बाद आप उन्हें अपने Downloads फ़ोल्डर से हटा या सँभाल सकते हैं।',
  'privacy.limits.network':
    'आप किसी भी समय ब्राउज़र का Network टैब खोलकर खुद देख सकते हैं कि टूल्स इस्तेमाल करते वक़्त क्या लोड हो रहा है।',
  'privacy.limits.smartDrop':
    'Smart Drop एक बार में अधिकतम 100 फ़ाइलें जाँचता है (सुझावों के लिए मेमोरी में केवल पहली 20 फ़ाइलों को देखता है) और फ़ाइलों को टूल्स तक केवल अस्थायी मेमोरी वेरिएबल से पहुँचाता है — कभी localStorage या IndexedDB में नहीं।',
  'privacy.source.heading': 'सोर्स कोड',
  'privacy.source.label': 'आप पूरा क्लाइंट-साइड सोर्स कोड GitHub पर देख सकते हैं:',
  'privacy.source.linkText': 'github.com/mylithaven/PrivatePDFtools',
};
