import type { TranslationKey } from './en';

// Hindi translations.
export const hi: Partial<Record<TranslationKey, string>> = {
  // Brand
  'brand.name': 'Private Toolkit',

  // Navigation bar
  'nav.ariaLabel': 'मुख्य मेन्यू',
  'nav.mobileAriaLabel': 'मोबाइल मेन्यू',
  'nav.home': 'होम',
  'nav.pdf': 'PDF टूल्स',
  'nav.convert': 'कन्वर्ट',
  'nav.image': 'फ़ोटो टूल्स',
  'nav.qr': 'QR टूल्स',
  'nav.private': 'प्राइवेसी टूल्स',
  'nav.more': 'और टूल्स',
  'nav.privacy': 'प्राइवेसी',
  'nav.about': 'हमारे बारे में',
  'nav.search': 'टूल खोजें',
  'nav.openMenu': 'मेन्यू खोलें',
  'nav.closeMenu': 'मेन्यू बंद करें',
  'nav.language': 'भाषा',

  // Brand splash screen
  'splash.tagline': 'आपकी फ़ाइलें। आपका डिवाइस। आपकी प्राइवेसी।',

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

  // Footer
  'footer.ariaLabel': 'फुटर',
  'footer.pdf': 'PDF टूल्स',
  'footer.convert': 'कन्वर्ट',
  'footer.image': 'फ़ोटो टूल्स',
  'footer.qr': 'QR टूल्स',
  'footer.more': 'और टूल्स',
  'footer.developer': 'डेवलपर टूल्स',
  'footer.guides': 'गाइड्स',
  'footer.privacy': 'प्राइवेसी',
  'footer.about': 'हमारे बारे में',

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
  'about.how.step1Title': 'अपने डिवाइस से फ़ाइल चुनें।',
  'about.how.step1Body':
    'आपका ब्राउज़र फ़ाइल को सर्वर पर अपलोड करने की जगह सीधे अपने डिवाइस की मेमोरी में खोलता है।',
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
    'आम होस्टिंग सिस्टम डिलीवरी और सुरक्षा के लिए बेसिक अनुरोध जानकारी (जैसे IP एड्रेस, समय, ब्राउज़र की जानकारी और कौन सा कोड फ़ाइल माँगा गया) लॉग कर सकता है, लेकिन उसे आपकी फ़ाइल का डेटा कभी नहीं मिलता।',
  'privacy.limits.downloads':
    'डाउनलोड की गई फ़ाइलें आपके ब्राउज़र से आपके डिवाइस में सेव होती हैं — काम के बाद आप उन्हें अपने Downloads फ़ोल्डर से हटा या सँभाल सकते हैं।',
  'privacy.limits.network':
    'आप किसी भी समय ब्राउज़र का Network टैब खोलकर खुद देख सकते हैं कि टूल्स इस्तेमाल करते वक़्त क्या लोड हो रहा है।',
  'privacy.source.heading': 'सोर्स कोड',
  'privacy.source.label': 'आप पूरा क्लाइंट-साइड सोर्स कोड GitHub पर देख सकते हैं:',
  'privacy.source.linkText': 'github.com/mylithaven/PrivatePDFtools',

  // DownloadButton
  'downloadButton.label': 'डाउनलोड करें',

  // ToolLayout
  'toolLayout.defaultPrivacyNote':
    'सारा काम आपके ब्राउज़र में होता है। आपकी फ़ाइल इस डिवाइस से बाहर नहीं जाती।',
  'toolLayout.reset': 'रीसेट करें',
  'toolLayout.back': 'पीछे जाएँ',

  // FileDropzone
  'dropzone.chooseFiles': 'फ़ाइल चुनें',
  'dropzone.unsupportedPrefix': 'यह फ़ाइल टाइप सपोर्ट नहीं होता: ',
  'dropzone.unsupportedMoreBefore': ' और ',
  'dropzone.unsupportedMoreAfter': ' अन्य',
  'dropzone.unsupportedSuffix': '.',
  'dropzone.hintMultiple': 'फ़ाइलें चुनने के लिए टैप करें या यहाँ खींचकर छोड़ें',
  'dropzone.hintSingle': 'फ़ाइल चुनने के लिए टैप करें या यहाँ खींचकर छोड़ें',
  'dropzone.continueAnyway': 'फिर भी आगे बढ़ें',
  'dropzone.cancel': 'रद्द करें',
  'dropzone.removePrefix': 'हटाएँ: ',

  // PdfPasswordPrompt
  'passwordPrompt.defaultNote':
    'पासवर्ड सिर्फ़ फ़ाइल खोलने के लिए मेमोरी में इस्तेमाल होता है। यह कहीं सेव या रिकॉर्ड नहीं होता।',
  'passwordPrompt.labelWithFilePrefix': 'इस फ़ाइल के लिए पासवर्ड चाहिए: ',
  'passwordPrompt.labelDefault': 'इस PDF पर पासवर्ड लगा है',
  'passwordPrompt.placeholder': 'PDF का पासवर्ड डालें',
  'passwordPrompt.hidePassword': 'पासवर्ड छिपाएँ',
  'passwordPrompt.showPassword': 'पासवर्ड दिखाएँ',
  'passwordPrompt.unlocking': 'अनलॉक हो रहा है…',
  'passwordPrompt.unlock': 'अनलॉक करें',

  // PWAInstallButton
  'pwa.install': 'इंस्टॉल करें',
  'pwa.iosTitle': 'होम स्क्रीन पर जोड़ें',
  'pwa.close': 'बंद करें',
  'pwa.iosStep1Before': 'Safari में',
  'pwa.iosStep1Bold': 'Share',
  'pwa.iosStep1After': 'बटन पर टैप करें।',
  'pwa.iosStep2Before': 'नीचे स्क्रॉल करें और',
  'pwa.iosStep2Bold': 'Add to Home Screen',
  'pwa.iosStep2After': ' पर टैप करें।',

  // OfflineIndicator
  'offline.status': 'ऑफ़लाइन — इंटरनेट कनेक्शन नहीं है',

  // NotFoundPage
  'notFound.code': '404',
  'notFound.title': 'पेज नहीं मिला',
  'notFound.bodyBeforeCode': 'इस पते पर कोई टूल या पेज नहीं है:',
  'notFound.bodyAfterCode': '',
  'notFound.backHome': 'होम पेज पर जाएँ',

  // Merge PDF
  'mergePdf.title': 'PDF जोड़ें (Merge PDF)',
  'mergePdf.description': 'कई PDF फ़ाइलों को अपने चुने हुए क्रम में एक साथ जोड़ें।',
  'mergePdf.dropzone.label': 'PDF फ़ाइलें जोड़ें',
  'mergePdf.dropzone.hint': 'दो या अधिक PDF चुनने के लिए टैप करें या खींचकर छोड़ें',
  'mergePdf.fileSingular': 'फ़ाइल',
  'mergePdf.filePlural': 'फ़ाइलें',
  'mergePdf.pageSingular': 'पेज',
  'mergePdf.pagePlural': 'पेज',
  'mergePdf.reorderHint': 'क्रम बदलने के लिए खींचें या तीर के बटन दबाएँ',
  'mergePdf.previewAltPrefix': 'पहले पेज का प्रीव्यू:',
  'mergePdf.passwordRequired': 'पासवर्ड ज़रूरी है',
  'mergePdf.moveUpPrefix': 'फ़ाइल',
  'mergePdf.moveUpSuffix': 'को ऊपर ले जाएँ',
  'mergePdf.moveDownPrefix': 'फ़ाइल',
  'mergePdf.moveDownSuffix': 'को नीचे ले जाएँ',
  'mergePdf.removePrefix': 'हटाएँ:',
  'mergePdf.passwordNote':
    'पासवर्ड सिर्फ़ आपके ब्राउज़र की मेमोरी में यह फ़ाइल खोलने के लिए इस्तेमाल होता है। जोड़ते समय अनलॉक किए गए पेज दोबारा इमेज से बनते हैं।',
  'mergePdf.outputFilenameLabel': 'नई फ़ाइल का नाम',
  'mergePdf.statusPreparing': 'फ़ाइलें तैयार हो रही हैं…',
  'mergePdf.actionMerging': 'जुड़ रही हैं…',
  'mergePdf.actionUnlockFirst': 'पहले लॉक की गई PDF खोलें',
  'mergePdf.actionNeedTwo': 'कम से कम 2 PDF जोड़ें',
  'mergePdf.actionMerge': 'PDF जोड़ें',
  'mergePdf.downloadPdf': 'PDF डाउनलोड करें',

  // Split PDF
  'splitPdf.title': 'PDF अलग करें (Split PDF)',
  'splitPdf.description':
    'किसी PDF को अपनी पसंद की पेज रेंज या हर एक पेज के हिसाब से अलग करें। एक से ज़्यादा फ़ाइल होने पर ZIP डाउनलोड होगी।',
  'splitPdf.dropzone.choose': 'PDF फ़ाइल चुनें',
  'splitPdf.dropzone.replace': 'दूसरी PDF फ़ाइल चुनें',
  'splitPdf.dropzone.hint': 'एक PDF चुनने के लिए टैप करें या खींचकर छोड़ें',
  'splitPdf.previewAltPrefix': 'पहले पेज का प्रीव्यू:',
  'splitPdf.pageSingular': 'पेज',
  'splitPdf.pagePlural': 'पेज',
  'splitPdf.fileSingular': 'फ़ाइल',
  'splitPdf.filePlural': 'फ़ाइलें',
  'splitPdf.passwordNote':
    'पासवर्ड सिर्फ़ आपके ब्राउज़र की मेमोरी में यह फ़ाइल खोलने के लिए इस्तेमाल होता है। अलग करते समय अनलॉक किए गए पेज दोबारा इमेज से बनते हैं।',
  'splitPdf.modeAriaLabel': 'अलग करने का तरीका',
  'splitPdf.modeRange': 'पेज रेंज से',
  'splitPdf.modeEvery': 'हर पेज अलग',
  'splitPdf.rangesLabel': 'पेज रेंज',
  'splitPdf.rangesPlaceholder': 'जैसे 1-3, 4-6, 7',
  'splitPdf.rangeCreatesPrefix': 'कुल बनेंगी:',
  'splitPdf.rangeFileSingular': 'PDF फ़ाइल',
  'splitPdf.rangeFilePlural': 'PDF फ़ाइलें',
  'splitPdf.rangeZipSuffix': '(एक ZIP में)',
  'splitPdf.rangesHintPrefix': 'हर नई PDF को कॉमा से अलग लिखें। उपलब्ध पेज:',
  'splitPdf.everyPrefix': 'सभी',
  'splitPdf.everyInto': 'अलग होंगे और बनेंगी',
  'splitPdf.everySeparateSingular': 'अलग PDF फ़ाइल',
  'splitPdf.everySeparatePlural': 'अलग PDF फ़ाइलें',
  'splitPdf.everyZipSuffix': ', जो ZIP में डाउनलोड होंगी।',
  'splitPdf.statusPreparing': 'PDF तैयार हो रही है…',
  'splitPdf.statusReady': 'डाउनलोड के लिए तैयार',
  'splitPdf.statusZipPrefix': 'ZIP में',
  'splitPdf.statusZipSuffix': 'PDF तैयार हैं',
  'splitPdf.actionSplitting': 'अलग हो रही है…',
  'splitPdf.actionSplit': 'PDF अलग करें',
  'splitPdf.downloadZip': 'ZIP डाउनलोड करें',
  'splitPdf.downloadPdf': 'PDF डाउनलोड करें',

  // Compress PDF
  'compressPdf.title': 'PDF छोटी करें (Compress PDF)',
  'compressPdf.description':
    'ज़्यादा फ़ोटो वाली PDF के हर पेज को छोटी JPEG इमेज बनाकर नई PDF में बदलें।',
  'compressPdf.warningTitle': 'लिखा हुआ टेक्स्ट कॉपी नहीं किया जा सकेगा।',
  'compressPdf.warningBody':
    'पेज JPEG इमेज में बदल जाते हैं, इसलिए सिलेक्ट करने लायक टेक्स्ट, लिंक और वेक्टर ग्राफ़िक्स सामान्य इमेज बन जाते हैं।',
  'compressPdf.dropzone.choose': 'PDF फ़ाइल चुनें',
  'compressPdf.dropzone.replace': 'दूसरी PDF फ़ाइल चुनें',
  'compressPdf.dropzone.hint': 'एक PDF चुनने के लिए टैप करें या खींचकर छोड़ें',
  'compressPdf.previewAltPrefix': 'पहले पेज का प्रीव्यू:',
  'compressPdf.pageSingular': 'पेज',
  'compressPdf.pagePlural': 'पेज',
  'compressPdf.passwordNote':
    'पासवर्ड सिर्फ़ आपके ब्राउज़र की मेमोरी में इस फ़ाइल को छोटा करने के लिए इस्तेमाल होता है।',
  'compressPdf.dpiLabel': 'रेज़ोल्यूशन (DPI)',
  'compressPdf.dpiHint.72': 'सबसे छोटी',
  'compressPdf.dpiHint.100': 'कम',
  'compressPdf.dpiHint.120': 'बीच का',
  'compressPdf.dpiHint.150': 'साफ़',
  'compressPdf.dpiHint.200': 'बहुत साफ़',
  'compressPdf.qualityLabel': 'JPEG क्वालिटी',
  'compressPdf.memoryHint': 'ब्राउज़र की मेमोरी कम लगे, इसलिए एक बार में एक ही पेज तैयार होता है।',
  'compressPdf.statusPreparing': 'PDF तैयार हो रही है…',
  'compressPdf.actionCompressing': 'छोटी हो रही है…',
  'compressPdf.actionCompress': 'PDF छोटी करें',
  'compressPdf.actionCancel': 'रद्द करें',
  'compressPdf.statOriginal': 'पुरानी फ़ाइल',
  'compressPdf.statResult': 'नई फ़ाइल',
  'compressPdf.statChange': 'फ़र्क',
  'compressPdf.largerWarning':
    'नई फ़ाइल पुरानी फ़ाइल से बड़ी बन गई है (ऐसा ज़्यादा टेक्स्ट वाली या पहले से छोटी PDF में अक्सर होता है)। DPI या क्वालिटी कम करके फिर से देखें, या नीचे से पुरानी फ़ाइल डाउनलोड कर लें।',
  'compressPdf.downloadAnyway': 'फिर भी नई फ़ाइल डाउनलोड करें',
  'compressPdf.downloadOriginal': 'पुरानी फ़ाइल डाउनलोड करें',
  'compressPdf.downloadCompressed': 'छोटी PDF डाउनलोड करें',

  // Image Compress
  'imageCompress.title': 'फ़ोटो छोटी करें (Image Compress)',
  'imageCompress.description': 'एक या कई फ़ोटो को सीधे अपने ब्राउज़र में JPG या WebP बनाकर छोटा करें।',
  'imageCompress.dropzone.label': 'फ़ोटो चुनें',
  'imageCompress.dropzone.hint': 'एक या अधिक फ़ोटो चुनने के लिए टैप करें या खींचकर छोड़ें',
  'imageCompress.savedSuffix': 'कम हुआ',
  'imageCompress.largerSuffix': 'बड़ा हुआ',
  'imageCompress.targetNotMetPrefix': 'पूरे रेज़ोल्यूशन पर सबसे छोटा साइज़ इतना ही हो सका',
  'imageCompress.targetNotMetSuffix': 'WebP चुनें या फ़ोटो का साइज़ थोड़ा छोटा करें।',
  'imageCompress.removePrefix': 'हटाएँ:',
  'imageCompress.outputFormatLabel': 'नई फ़ाइल का फ़ॉर्मेट',
  'imageCompress.compressionModeLabel': 'छोटा करने का तरीका',
  'imageCompress.modeQuality': 'क्वालिटी स्लाइडर',
  'imageCompress.modeTarget': 'तय फ़ाइल साइज़',
  'imageCompress.qualityLabel': 'क्वालिटी',
  'imageCompress.qualityHint':
    'कम नंबर रखने से फ़ाइल छोटी बनती है। 70–85% पर साइज़ और क्वालिटी दोनों ठीक रहते हैं।',
  'imageCompress.targetLabel': 'हर फ़ोटो का ज़्यादा से ज़्यादा साइज़',
  'imageCompress.sizeUnitAriaLabel': 'साइज़ की इकाई',
  'imageCompress.targetHint':
    'अपने-आप 5–96% में से वह सबसे अच्छी क्वालिटी चुनता है जो आपके तय साइज़ के अंदर फ़िट हो।',
  'imageCompress.statusPreparing': 'फ़ोटो तैयार हो रही हैं…',
  'imageCompress.statusReady': 'डाउनलोड के लिए तैयार',
  'imageCompress.statusZipPrefix': 'ZIP में',
  'imageCompress.statusZipSuffix': 'फ़ोटो तैयार हैं',
  'imageCompress.actionCompressing': 'छोटी हो रही है…',
  'imageCompress.actionCompressOne': 'फ़ोटो छोटी करें',
  'imageCompress.actionCompressManyPrefix': 'सभी',
  'imageCompress.actionCompressManySuffix': 'फ़ोटो छोटी करें',
  'imageCompress.downloadZip': 'ZIP डाउनलोड करें',
  'imageCompress.downloadImage': 'फ़ोटो डाउनलोड करें',

  // Image Resize
  'imageResize.title': 'फ़ोटो की लंबाई-चौड़ाई बदलें (Image Resize)',
  'imageResize.description': 'फ़ोटो का साइज़ सही पिक्सल, प्रतिशत या तैयार प्रीसेट चुनकर बदलें।',
  'imageResize.dropzone.choose': 'फ़ोटो चुनें',
  'imageResize.dropzone.replace': 'दूसरी फ़ोटो चुनें',
  'imageResize.dropzone.hint': 'एक फ़ोटो चुनने के लिए टैप करें या खींचकर छोड़ें',
  'imageResize.modeAriaLabel': 'रीसाइज़ करने का तरीका',
  'imageResize.modePixels': 'पिक्सल',
  'imageResize.modePercent': 'प्रतिशत',
  'imageResize.modePresets': 'प्रीसेट',
  'imageResize.widthLabel': 'चौड़ाई (px)',
  'imageResize.heightLabel': 'ऊँचाई (px)',
  'imageResize.keepAspect': 'लंबाई-चौड़ाई का अनुपात लॉक रखें',
  'imageResize.scaleLabel': 'स्केल',
  'imageResize.preset.profile': 'प्रोफ़ाइल',
  'imageResize.preset.socialSquare': 'सोशल पोस्ट',
  'imageResize.preset.socialLink': 'सोशल शेयर',
  'imageResize.preset.socialStory': 'स्टोरी',
  'imageResize.preset.thumbHd': 'थंबनेल',
  'imageResize.preset.thumbYt': 'वीडियो कवर',
  'imageResize.outputFormatLabel': 'नई फ़ाइल का फ़ॉर्मेट',
  'imageResize.statusResizing': 'फ़ोटो का साइज़ बदल रहा है…',
  'imageResize.statusResizedPrefix': 'नया साइज़ बना:',
  'imageResize.actionResizing': 'साइज़ बदल रहा है…',
  'imageResize.actionResize': 'फ़ोटो का साइज़ बदलें',
  'imageResize.downloadImage': 'फ़ोटो डाउनलोड करें',

  // Shared QR canvas panel
  'qrPanel.unknownError': 'कुछ गड़बड़ हो गई',
  'qrPanel.tooLongError':
    'चुने गए एरर करेक्शन लेवल पर यह डेटा QR कोड के लिए बहुत लंबा है। जानकारी छोटी करें या L (7%) चुनें।',
  'qrPanel.errorPrefix': 'QR कोड नहीं बन सका',
  'qrPanel.detailLabel': 'विवरण',
  'qrPanel.pngSizeLabel': 'PNG साइज़',
  'qrPanel.sizeAriaLabel': 'QR कोड का साइज़',
  'qrPanel.ecLabel': 'एरर करेक्शन',
  'qrPanel.ecAriaLabel': 'एरर करेक्शन लेवल',
  'qrPanel.ecTitlePrefix': 'एरर करेक्शन',
  'qrPanel.quietMarginLabel': 'खाली किनारा (Margin)',
  'qrPanel.foregroundLabel': 'QR का रंग',
  'qrPanel.foregroundAriaLabel': 'QR के डॉट्स का रंग',
  'qrPanel.backgroundLabel': 'बैकग्राउंड का रंग',
  'qrPanel.backgroundAriaLabel': 'QR के पीछे का रंग',
  'qrPanel.outputFilenameLabel': 'नई फ़ाइल का नाम',
  'qrPanel.encodedPreviewSummary': 'QR में सेव किया गया डेटा देखें',
  'qrPanel.canvasAriaLabel': 'तैयार QR कोड का प्रीव्यू',
  'qrPanel.downloadPng': 'PNG डाउनलोड करें',

  // QR Code Generator
  'qrGenerator.title': 'QR कोड बनाएँ',
  'qrGenerator.description':
    'किसी भी टेक्स्ट या लिंक से सीधे अपने ब्राउज़र में PNG QR कोड बनाएँ — बिना अपलोड और बिना ट्रैकिंग के।',
  'qrGenerator.emptyMessage': 'QR कोड देखने के लिए कोई टेक्स्ट या लिंक लिखें।',
  'qrGenerator.inputLabel': 'टेक्स्ट या लिंक (URL)',
  'qrGenerator.inputPlaceholder': 'https://example.com या कोई भी टेक्स्ट…',
  'qrGenerator.hintBeforeCode': 'यह आपके ब्राउज़र में',
  'qrGenerator.hintAfterCode': 'लाइब्रेरी से बनता है। अन्य विकल्प:',
  'qrGenerator.presetUpi': 'UPI QR',
  'qrGenerator.presetWifi': 'Wi-Fi QR',
  'qrGenerator.presetContact': 'कॉन्टैक्ट QR',
  'qrGenerator.presetOr': 'या',
  'qrGenerator.presetReader': 'QR कोड रीडर',

  // UPI QR Code Generator
  'upiQr.title': 'UPI QR कोड बनाएँ',
  'upiQr.description':
    'अपनी UPI ID, नाम और राशि (ज़रूरी नहीं) के साथ सीधे अपने ब्राउज़र में स्कैन करने लायक UPI QR कोड बनाएँ — बिना अपलोड के।',
  'upiQr.warningTitle':
    'प्रिंट या शेयर करने से पहले UPI ID ध्यान से जाँच लें। हम कोई पेमेंट प्रोसेस नहीं करते।',
  'upiQr.warningBody': 'प्रिंट करने से पहले ₹1 भेजकर जाँच लें।',
  'upiQr.emptyMessage': 'UPI QR कोड देखने के लिए UPI ID और पाने वाले का नाम भरें।',
  'upiQr.previewNote':
    'प्रिंट या शेयर करने से पहले अपने UPI ऐप से एक बार स्कैन करके नाम की जाँच कर लें।',
  'upiQr.upiIdLabel': 'UPI ID',
  'upiQr.upiIdPlaceholder': 'yourname@okaxis',
  'upiQr.nameLabel': 'पाने वाले का नाम',
  'upiQr.namePlaceholder': 'आपका नाम या दुकान का नाम',
  'upiQr.amountLabel': 'राशि रुपये में (ज़रूरी नहीं)',
  'upiQr.amountPlaceholder': 'जैसे 250 या 99.50',
  'upiQr.noteLabel': 'नोट (ज़रूरी नहीं)',
  'upiQr.notePlaceholder': 'बिल या ऑर्डर नोट',
  'upiQr.error.missingUpiId': 'कृपया UPI ID लिखें (जैसे name@bank)।',
  'upiQr.error.invalidUpiId': 'कृपया सही UPI ID लिखें, जैसे name@okaxis या shop@ybl।',
  'upiQr.error.missingName': 'कृपया पाने वाले का नाम लिखें।',
  'upiQr.error.invalidAmount':
    'सही राशि लिखें (शून्य से बड़ी, अधिकतम 2 दशमलव अंक), या इसे खाली छोड़ दें।',

  // HEIC, AVIF & SVG Converter
  'heicConverter.title': 'HEIC, AVIF और SVG से JPG/PNG',
  'heicConverter.description':
    'iPhone HEIC/HEIF फ़ोटो, AVIF इमेज और SVG ग्राफ़िक्स को सीधे अपने browser में JPG या PNG में बदलें।',
  'heicConverter.dropzone.choose': 'HEIC, AVIF या SVG files चुनें',
  'heicConverter.dropzone.replace': 'और files जोड़ें या बदलें',
  'heicConverter.dropzone.hint': 'एक या ज़्यादा .heic, .heif, .avif या .svg files चुनें',
  'heicConverter.qualityLabel': 'JPG क्वालिटी',
  'heicConverter.jpgTransparencyHint':
    'JPG बनाते समय SVG, AVIF या HEIC के पारदर्शी (transparent) हिस्से सफ़ेद बैकग्राउंड पर रखे जाते हैं।',
  'heicConverter.decoderHint':
    'पहले आपके browser का बिल्ट-इन डिकोडर इस्तेमाल होता है (Safari पर 0 KB)। सपोर्ट न होने पर इसी साइट से 1.4 MB का लोकल libheif WebAssembly डिकोडर लोड होता है — CDN से नहीं।',
  'heicConverter.limitsHint':
    'सीमाएँ: Live Photos या मल्टी-इमेज HEIC files में सिर्फ़ मुख्य फ़ोटो ली जाती है। 50 MP से बड़ी फ़ोटो पर चेतावनी दिखती है और ज़्यादा मेमोरी लग सकती है। सेव करते समय EXIF/GPS डेटा हट जाता है।',
  'heicConverter.statusConvertingPrefix': 'बदल रहे हैं:',
  'heicConverter.statusConvertedPrefix': 'बदल गया:',
  'heicConverter.fileSingular': 'file',
  'heicConverter.filePlural': 'files',
  'heicConverter.of': '/',
  'heicConverter.to': '→',
  'heicConverter.failedSuffix': 'असफल',
  'heicConverter.errorFallback': 'चुनी हुई file बदली नहीं जा सकी। दूसरी फ़ोटो चुनकर देखें।',
  'heicConverter.actionConverting': 'बदल रहे हैं…',
  'heicConverter.actionConvertPrefix': 'बदलें',
  'heicConverter.downloadPrefix': 'डाउनलोड करें:',
  'heicConverter.zipBuilding': 'ZIP बना रहे हैं…',
  'heicConverter.downloadAllPrefix': 'सभी डाउनलोड करें:',
  'heicConverter.zipSuffix': '(ZIP)',
  'heicConverter.previewAltPrefix': 'प्रीव्यू:',
  'heicConverter.decoder.libheifWasm': 'libheif WASM',
  'heicConverter.decoder.imgElement': 'browser इमेज',
  'heicConverter.decoder.native': 'नेटिव डिकोडर',
  'heicConverter.privacyNote':
    'सारी डिकोडिंग और कन्वर्ज़न सीधे आपके browser की मेमोरी में होती है। SVG सिर्फ़ एक अलग <img> में लोड होता है (पेज पर नहीं जोड़ा जाता), और ज़रूरत पड़ने पर HEIC डिकोडर इसी साइट से लोड होता है — CDN से नहीं।',
};

export { hiSeo } from './hiSeo';
