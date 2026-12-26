import type { TranslationKey } from './en';

// Marathi translations (brand, splash, nav, footer, and Home; missing keys fall back to English).
export const mr: Partial<Record<TranslationKey, string>> = {
  // Brand
  'brand.name': 'Private Toolkit',

  // Navigation bar
  'nav.ariaLabel': 'मुख्य मेनू',
  'nav.mobileAriaLabel': 'मोबाइल मेनू',
  'nav.home': 'होम',
  'nav.pdf': 'PDF टूल्स',
  'nav.convert': 'कन्व्हर्ट',
  'nav.image': 'फोटो टूल्स',
  'nav.qr': 'QR टूल्स',
  'nav.private': 'प्रायव्हसी टूल्स',
  'nav.more': 'आणखी टूल्स',
  'nav.privacy': 'प्रायव्हसी',
  'nav.about': 'आमच्याबद्दल',
  'nav.search': 'टूल शोधा',
  'nav.openMenu': 'मेनू उघडा',
  'nav.closeMenu': 'मेनू बंद करा',
  'nav.language': 'भाषा',

  // Brand splash screen
  'splash.tagline': 'तुमच्या फाइल्स. तुमचा डिवाइस. तुमची प्रायव्हसी.',

  // Home page — Hero
  'home.hero.title': 'तुमच्या फाइल्स. तुमचा डिवाइस. तुमची प्रायव्हसी.',
  'home.hero.subtitle':
    'सोपे PDF आणि फोटो टूल्स जे थेट तुमच्या ब्राउझरमध्ये चालतात — अपलोड नाही, अकाउंट नाही आणि वाट पाहावी लागत नाही.',
  'home.hero.browsePdf': 'PDF टूल्स पहा',
  'home.hero.browseImage': 'फोटो टूल्स पहा',

  // Home page — Quick start panel
  'home.quickStart.ariaLabel': 'झटपट सुरू करण्याचे टूल्स आणि प्रायव्हसी माहिती',
  'home.quickStart.title': 'झटपट सुरू करा',
  'home.quickStart.footer': 'अपलोड नाही · ब्राउझर मेमरीमध्ये चालते · मोफत',
  'home.quickStart.mergePdf.label': 'Merge PDF',
  'home.quickStart.mergePdf.hint': 'अनेक PDF जोडा',
  'home.quickStart.compressPdf.label': 'Compress PDF',
  'home.quickStart.compressPdf.hint': 'PDF चा साइज कमी करा',
  'home.quickStart.wordToPdf.label': 'Word to PDF',
  'home.quickStart.wordToPdf.hint': '.docx फाइल PDF बनवा',
  'home.quickStart.signPdf.label': 'Sign PDF',
  'home.quickStart.signPdf.hint': 'सही काढून PDF वर लावा',
  'home.quickStart.compressImage.label': 'Compress Image',
  'home.quickStart.compressImage.hint': 'फोटोचा साइज कमी करा',
  'home.quickStart.qrGenerator.label': 'QR Code Generator',
  'home.quickStart.qrGenerator.hint': 'QR कोड बनवा',

  // Home page — Category sections
  'home.sections.pdf': 'PDF टूल्स',
  'home.sections.convert': 'कन्व्हर्ट',
  'home.sections.image': 'फोटो टूल्स',
  'home.sections.qr': 'QR टूल्स',
  'home.sections.viewAll': 'सर्व पहा',

  // Home page — Why use private tools?
  'home.whyPrivate.title': 'प्रायव्हेट टूल्स का वापरावेत?',
  'home.whyPrivate.intro':
    'बहुतेक ऑनलाइन PDF आणि फोटो साइट्स तुमची फाइल त्यांच्या सर्व्हरवर अपलोड करायला सांगतात. त्यामुळे फाइल तुमच्या फोन किंवा कॉम्प्युटरमधून दुसऱ्या कोणाच्या मशीनवर जाते. पुढे त्या फाइलचं काय होतं, ते तुम्हाला दिसत नाही.',
  'home.whyPrivate.risk1':
    'तुमच्या फाइलची कॉपी ते सांगतात त्यापेक्षा जास्त काळ सर्व्हरवर राहू शकते.',
  'home.whyPrivate.risk2': 'त्यांचा सर्व्हर हॅक होऊ शकतो आणि तुमच्या फाइल्स लीक होऊ शकतात.',
  'home.whyPrivate.risk3':
    'तिथला स्टाफ तुमच्या फाइल्स पाहू शकतो, किंवा त्यांचा वापर जाहिराती, ट्रॅकिंग किंवा इतर कामांसाठी होऊ शकतो.',
  'home.whyPrivate.risk4':
    'Aadhaar, PAN, बँक स्टेटमेंट, मार्कशीट आणि रिझ्युमे यांसारख्या फाइल्समध्ये खूप वैयक्तिक माहिती असते.',
  'home.whyPrivate.summary':
    'इथे तुमची फाइल तुमच्याच ब्राउझरमध्ये उघडते आणि बदलते — ती आमच्याकडे पाठवली जात नाही, लॉगिन नाही आणि काहीही सेव्ह होत नाही. काही टूल्सना मर्यादा आहेत, जसे की Word मधून PDF बनवणं फक्त बेसिक आहे आणि खूप मोठ्या फाइल्स जुन्या फोनवर अडकू शकतात.',
  'home.whyPrivate.readMore': 'अधिक वाचा',

  // Home page — Privacy explainer
  'home.privacy.title': 'सुरुवातीपासूनच प्रायव्हेट',
  'home.privacy.body':
    'प्रत्येक PDF आणि फोटो टूल थेट तुमच्या ब्राउझरच्या मेमरीमध्ये चालतं. काहीही सर्व्हरवर अपलोड होत नाही, डेटाबेसमध्ये सेव्ह होत नाही किंवा ट्रॅक होत नाही.',
  'home.privacy.readMore': 'अधिक वाचा',

  // Home page — FAQ
  'home.faq.title': 'नेहमी विचारले जाणारे प्रश्न',
  'home.faq.q1.question': 'माझ्या PDF किंवा फोटो कधी सर्व्हरवर अपलोड होतात का?',
  'home.faq.q1.answer':
    'नाही. फाइल्स थेट तुमच्या ब्राउझर मेमरीमध्ये उघडतात आणि तुमच्याच डिवाइसवर काम होतं. टॅब बंद केला किंवा रीसेट दाबलं की कामाची कॉपी निघून जाते.',
  'home.faq.q2.question': 'हे टूल्स वापरण्यासाठी अकाउंट किंवा पैसे द्यावे लागतात का?',
  'home.faq.q2.answer':
    'नाही. प्रत्येक टूल पूर्णपणे मोफत आहे — साइन-अप नाही, लॉगिन नाही, ट्रॅकिंग नाही.',
  'home.faq.q3.question': 'पासवर्ड असलेल्या PDF वर काम करता येतं का?',
  'home.faq.q3.answer':
    'हो. तुम्ही Lock PDF ने 256-bit AES पासवर्ड लावू शकता, किंवा पासवर्ड माहीत असेल तर Unlock PDF आणि इतर टूल्समध्ये PDF उघडून जोडता, वेगळी करता किंवा फिरवता येते — सगळं काम मेमरीमध्ये होतं आणि टेक्स्ट निवडता येण्याजोगा राहतो.',
  'home.faq.q4.question': 'स्कॅन केलेल्या PDF किंवा फोटोमधून टेक्स्ट वाचण्यासाठी कोणत्या भाषा चालतात?',
  'home.faq.q4.answer':
    'स्कॅन केलेल्या PDF आणि फोटोमधून टेक्स्ट वाचण्यासाठी वेगळे OCR टूल्स आहेत, जे English, हिन्दी आणि मराठी वाचू शकतात. ते साइटसोबत दिलेल्या Tesseract.js डेटामधून चालतात आणि कोणत्याही बाहेरच्या सर्व्हरशी संपर्क करत नाहीत.',
  'home.faq.q5.question': 'खूप मोठ्या फाइल्स फोनवर हळू का चालतात?',
  'home.faq.q5.answer':
    'कारण सगळं काम सर्व्हरऐवजी तुमच्या फोनच्या मेमरीमध्ये होतं. त्यामुळे खूप मोठ्या PDF, जास्त पानांच्या फाइल्स किंवा जड फोटोचा वेग तुमच्या फोनच्या मेमरीवर अवलंबून असतो.',
  'home.faq.q6.question': 'कोणते टूल्स ऑफलाइन चालवण्यापूर्वी एकदा ऑनलाइन उघडावे लागतात?',
  'home.faq.q6.answer':
    'पहिल्यांदा साइट उघडताना फक्त मुख्य अॅप ऑफलाइन सेव्ह होतं. प्रत्येक PDF, Convert, फोटो आणि QR टूल पहिल्यांदा ऑनलाइन उघडल्यावर त्याच्या फाइल्स सेव्ह करतं — यामध्ये OCR (Tesseract इंजिन आणि English, हिन्दी किंवा मराठी भाषा डेटा), Remove Background (AI मॉडेल आणि ONNX Runtime) आणि Lock व Unlock PDF (qpdf-wasm) यांचा समावेश आहे. कोणतंही टूल एकदा ऑनलाइन उघडून ठेवा, त्यानंतर ते ऑफलाइनही चालेल.',

  // Footer
  'footer.ariaLabel': 'फुटर',
  'footer.pdf': 'PDF टूल्स',
  'footer.convert': 'कन्व्हर्ट',
  'footer.image': 'फोटो टूल्स',
  'footer.qr': 'QR टूल्स',
  'footer.more': 'आणखी टूल्स',
  'footer.developer': 'डेव्हलपर टूल्स',
  'footer.guides': 'गाइड्स',
  'footer.privacy': 'प्रायव्हसी',
  'footer.about': 'आमच्याबद्दल',

  // About page
  'about.title': 'Private Toolkit बद्दल',
  'about.intro':
    'Private Toolkit हा रोजच्या वापरातील PDF, कन्व्हर्ट, फोटो आणि QR टूल्सचा एक मोफत सेट आहे. हे सर्व टूल्स थेट तुमच्या ब्राउझरमध्ये चालतात — फाइल अपलोड नाही, अकाउंट नाही आणि ट्रॅकिंग नाही.',
  'about.why.heading': 'प्रायव्हेट टूल्स का वापरावेत?',
  'about.why.body':
    'बहुतेक ऑनलाइन PDF आणि फोटो साइट्स तुमची फाइल त्यांच्या सर्व्हरवर अपलोड करायला सांगतात. त्यामुळे फाइल तुमच्या फोन किंवा कॉम्प्युटरमधून दुसऱ्या कोणाच्या मशीनवर जाते. पुढे त्या फाइलचं काय होतं, ते तुम्हाला दिसत नाही.',
  'about.why.wrongHeading': 'काय चुकीचं होऊ शकतं',
  'about.why.wrong1': 'तुमच्या फाइलची कॉपी ते सांगतात त्यापेक्षा जास्त काळ सर्व्हरवर राहू शकते.',
  'about.why.wrong2': 'त्यांचा सर्व्हर हॅक होऊ शकतो आणि तुमच्या फाइल्स लीक होऊ शकतात.',
  'about.why.wrong3':
    'तिथला स्टाफ तुमच्या फाइल्स पाहू शकतो, किंवा त्यांचा वापर जाहिराती, ट्रॅकिंग किंवा इतर कामांसाठी होऊ शकतो.',
  'about.why.wrong4':
    'Aadhaar, PAN, बँक स्टेटमेंट, मार्कशीट आणि रिझ्युमे यांसारख्या फाइल्समध्ये खूप वैयक्तिक माहिती असते.',
  'about.why.summary':
    'प्रत्येक साइट असुरक्षित असते असं नाही. पण तुम्ही अपलोड करता, तेव्हा तुम्हाला त्यांच्या वचनावर विश्वास ठेवावा लागतो — ते तुम्ही स्वतः तपासू शकत नाही.',
  'about.why.differentHeading': 'Private Toolkit वेगळं कसं आहे',
  'about.why.differentBody':
    'इथे तुमची फाइल तुमच्याच ब्राउझरमध्ये उघडते आणि बदलते. ती आमच्याकडे पाठवली जात नाही. लॉगिन नाही आणि आम्ही तुमच्या फाइल्स सेव्ह करत नाही. तुम्ही स्वतः ब्राउझरच्या Network टॅबमध्ये हे तपासू शकता. काही टूल्सना मर्यादा आहेत, जसे की Word मधून PDF बनवणं फक्त बेसिक आहे आणि खूप मोठ्या फाइल्स जुन्या फोनवर अडकू शकतात.',
  'about.how.heading': 'तुमच्या डिवाइसवर काम कसं होतं',
  'about.how.step1Title': 'तुमच्या डिवाइसवरून फाइल निवडा.',
  'about.how.step1Body':
    'ब्राउझर फाइल सर्व्हरवर अपलोड करण्याऐवजी थेट तुमच्या डिवाइसच्या मेमरीमध्ये उघडतो.',
  'about.how.step2Title': 'ब्राउझरमध्येच बदल होतात.',
  'about.how.step2Body':
    'ओपन-सोर्स ब्राउझर लायब्ररी (pdf-lib, pdf.js, qpdf-wasm, JSZip, Tesseract.js, ONNX Runtime / Transformers.js, mammoth, docx, qrcode आणि Canvas) तुमच्याच डिवाइसवर काम पूर्ण करतात.',
  'about.how.step3Title': 'डाउनलोड करा आणि बंद करा.',
  'about.how.step3Body':
    'तयार फाइल थेट तुमच्या फोन किंवा कॉम्प्युटरवर सेव्ह करा. टॅब बंद केला किंवा रीसेट दाबलं की कामाची कॉपी मेमरीमधून निघून जाते.',
  'about.how.offlineTitle': 'ऑफलाइन वापर:',
  'about.how.offlineBodyBeforeCode':
    'पहिल्यांदा साइट उघडताना फक्त मुख्य अॅप सेव्ह होतं. प्रत्येक PDF, Convert, फोटो आणि QR टूल — ज्यामध्ये OCR (Tesseract डेटा), Remove Background (लोकल AI मॉडेल आणि ONNX Runtime) आणि Lock व Unlock PDF (',
  'about.how.offlineBodyCode': 'qpdf-wasm',
  'about.how.offlineBodyAfterCode':
    ') सारखे मोठे टूल्सही येतात — एकदा ऑनलाइन उघडावं किंवा वापरावं लागतं, म्हणजे ब्राउझर त्याच्या फाइल्स ऑफलाइन वापरासाठी सेव्ह करू शकेल.',
  'about.limits.heading': 'काय-काय इथे सपोर्ट नाही (आणि का)',
  'about.limits.intro':
    'काही नेहमीची कामं आम्ही जाणूनबुजून ठेवलेली नाहीत, कारण ती नीट करण्यासाठी सर्व्हर सॉफ्टवेअर आणि फाइल अपलोड करावी लागते:',
  'about.limits.item1Title': 'PowerPoint किंवा Excel मधून PDF (आणि गुंतागुंतीचे Word डिझाइन):',
  'about.limits.item1Body':
    'प्रेझेंटेशन, शीट्स किंवा जास्त डिझाइनच्या Word फाइल्स जशाच्या तशा PDF करायला सहसा सर्व्हर सॉफ्टवेअर (जसं की LibreOffice) लागतं, म्हणजे फाइल अपलोड करावी लागते. मात्र साध्या .docx फाइलसाठी बेसिक कन्व्हर्जन इथे उपलब्ध आहे.',
  'about.limits.item2Title': 'विसरलेले PDF पासवर्ड रिकव्हर करणं:',
  'about.limits.item2BodyBeforeCode': 'Lock PDF आणि Unlock PDF दोन्ही तुमच्या डिवाइसच्या मेमरीमध्ये ',
  'about.limits.item2BodyCode': 'qpdf-wasm',
  'about.limits.item2BodyAfterCode':
    ' द्वारे चालतात (टेक्स्ट निवडता येण्याजोगा ठेवून), पण पासवर्ड कुठेही सेव्ह होत नाही — त्यामुळे विसरलेला पासवर्ड तोडता किंवा रिकव्हर करता येत नाही.',
  'about.limits.item3Title': 'इतर भाषांमधील OCR:',
  'about.limits.item3Body':
    'अनेक भाषांचे मॉडेल्स जोडल्यास होस्टिंग आणि डाउनलोड खूप मोठं झालं असतं, म्हणून लोकल OCR वेगळ्या PDF आणि फोटो OCR टूल्सद्वारे English, हिन्दी आणि मराठी सपोर्ट करतं.',
  'about.limits.item4Title': 'अकाउंट, क्लाउड स्टोरेज किंवा फाइल हिस्ट्री:',
  'about.limits.item4Body':
    'इथे कोणताही बॅकएंड डेटाबेस नाही. त्यामुळे पेज बंद केल्यावर काहीही सेव्ह किंवा सिंक राहत नाही.',
  'about.limits.item5Title': 'माणसांव्यतिरिक्त इतर गोष्टींचा (प्रॉडक्ट, गाडी इ.) बॅकग्राउंड काढणं:',
  'about.limits.item5Body':
    'बॅकग्राउंड काढणारं टूल या साइटवरच ठेवलेल्या मॉडेलवर चालतं आणि पहिल्यांदा वापरताना मॉडेल एकदा डाउनलोड करतं. ते माणसांच्या आणि पोर्ट्रेट फोटोवर सर्वात चांगलं चालतं आणि फोनवर थोडं हळू असू शकतं.',
  'about.limits.item6Title': 'सर्व मेटाडेटा पूर्णपणे निघून जाण्याची खात्री:',
  'about.limits.item6Body':
    'PDF मधील नेहमीची माहिती साफ केल्याने आतला प्रत्येक कस्टम डेटा (जसे XMP) नेहमीच निघत नाही. खूप मोठ्या फाइल्स तुमच्या डिवाइसच्या मेमरीच्या मर्यादेतच चालतात.',
  'about.contact.heading': 'सोर्स कोड आणि संपर्क',
  'about.contact.githubLabel': 'GitHub रिपॉझिटरी:',
  'about.contact.githubLinkText': 'github.com/mylithaven/PrivatePDFtools',
  'about.contact.emailLabel': 'संपर्क ईमेल:',
  'about.contact.emailLinkText': 'pvtpdftools@gmail.com',

  // Privacy page
  'privacy.title': 'प्रायव्हसी',
  'privacy.intro':
    'Private Toolkit असं बनवलं आहे की तुमच्या फाइल्स आणि फोटो सुरुवातीपासून शेवटपर्यंत तुमच्याच डिवाइसवर राहतील.',
  'privacy.files.heading': 'तुमच्या फाइल्सचं काय होतं',
  'privacy.files.body1':
    'तुम्ही फाइल निवडता किंवा ड्रॉप करता, तेव्हा ब्राउझर ती थेट तुमच्या डिवाइसच्या मेमरीमध्ये वाचतो आणि तुमच्या डिवाइसवरच काम करतो (pdf-lib, pdf.js, qpdf-wasm, JSZip, Tesseract.js, ONNX Runtime / Transformers.js, mammoth, docx, qrcode आणि Canvas API द्वारे). फाइलचा कोणताही डेटा इंटरनेटवर पाठवला जात नाही, सर्व्हरवर अपलोड होत नाही किंवा बाहेरच्या कोणत्याही सर्विससोबत शेअर होत नाही.',
  'privacy.files.body2':
    'प्रिव्ह्यू आणि डाउनलोड लिंक तुमच्या डिवाइसवरच तयार होतात आणि वापरानंतर काढल्या जातात. फाइल काढली, टूल रीसेट केलं किंवा टॅब बंद केला की कामाची कॉपी मेमरीमधून साफ होते.',
  'privacy.host.heading': 'सर्व्हर (होस्ट) काय पाठवतो',
  'privacy.host.body':
    'होस्ट फक्त अॅप चालवण्यासाठी लागणारा कोड आणि या साइटवरच असलेल्या आवश्यक फाइल्स पाठवतो: HTML, स्टाइलशीट्स, JavaScript, लोकल PDF.js वर्कर आणि गरज असेल तेव्हा लोकल मॉडेल फाइल्स (जसे OCR डेटा आणि बॅकग्राउंड काढण्याचं मॉडेल). जड लायब्ररी आणि मॉडेल्स तुम्ही त्या टूलचा वापर कराल तेव्हाच लोड होतात.',
  'privacy.notStored.heading': 'काय सेव्ह होत नाही',
  'privacy.notStored.item1':
    'कोणत्याही सर्व्हरवर तुमच्या फाइल्स, थंबनेल किंवा तयार आउटपुट सेव्ह होत नाहीत.',
  'privacy.notStored.item2': 'या अॅपमध्ये कोणतंही अकाउंट, लॉगिन किंवा डेटाबेस नाही.',
  'privacy.notStored.item3':
    'कोणतीही अॅनालिटिक्स, टेलीमेट्री किंवा ट्रॅकिंग स्क्रिप्ट तुमच्या फाइल्स किंवा वापरावर लक्ष ठेवत नाही.',
  'privacy.notStored.item4':
    'फाइलचा डेटा कुकीज किंवा ब्राउझरच्या कायमच्या स्टोरेजमध्ये लिहिला जात नाही.',
  'privacy.limits.heading': 'मर्यादा (लक्षात ठेवा)',
  'privacy.limits.item1':
    'विसरलेला PDF पासवर्ड रिकव्हर किंवा बायपास करता येत नाही; लॉक आणि अनलॉक दोन्हीसाठी तुमचा पासवर्ड आवश्यक आहे.',
  'privacy.limits.item2': 'मेटाडेटा काढल्यावरही फाइलमध्ये लपलेली प्रत्येक माहिती नेहमीच निघत नाही.',
  'privacy.limits.item3':
    'सर्व काम तुमच्या डिवाइसच्या मेमरीमध्ये होतं, त्यामुळे खूप मोठ्या फाइल्स, जास्त पानांची PDF किंवा हाय-DPI एक्सपोर्ट हळू चालतात किंवा कमी मेमरीच्या फोनवर फेल होऊ शकतात.',
  'privacy.limits.item4':
    'OCR ची अचूकता स्कॅन किती साफ आहे यावर अवलंबून असते आणि सध्या वेगळ्या OCR टूल्सद्वारे English, हिन्दी आणि मराठी सपोर्ट करतं.',
  'privacy.limits.qrBeforeCode': 'QR Code Reader तुमच्या ब्राउझरच्या इन-बिल्ट ',
  'privacy.limits.qrCode': 'BarcodeDetector',
  'privacy.limits.qrAfterCode':
    ' API चा वापर करतो, जो प्रत्येक ब्राउझरमध्ये सपोर्ट होत नाही (जसं डेस्कटॉप Firefox). अपलोड केलेले फोटो आणि कॅमेरा फ्रेम्स तुमच्याच डिवाइसवर राहतात.',
  'privacy.limits.bg':
    'बॅकग्राउंड काढण्याचं काम या साइटवर ठेवलेल्या फाइल्समधून लोकली होतं — कोणताही अपलोड किंवा बाहेरची AI सर्विस नाही. पहिल्यांदा वापरताना ब्राउझर मॉडेल एकदा डाउनलोड करून कॅशमध्ये ठेवतो (ते तुम्ही कधीही काढू शकता). हे पोर्ट्रेट फोटोवर सर्वात चांगलं चालतं आणि फोनवर हळू होऊ शकतं.',
  'privacy.limits.offlineTitle': 'ऑफलाइन उपलब्धता:',
  'privacy.limits.offlinePart1':
    ' पहिल्यांदा साइट उघडताना फक्त मुख्य अॅप कॅश होतं. प्रत्येक PDF, Convert, फोटो आणि QR टूल पहिल्यांदा ऑनलाइन उघडल्यावर स्वतःचा कोड सेव्ह करतं. याशिवाय ',
  'privacy.limits.offlineOcrBold': 'PDF आणि फोटो OCR टूल्स',
  'privacy.limits.offlinePart2':
    ' (English, हिन्दी आणि मराठी) ना Tesseract इंजिन आणि त्या टूलचा भाषा डेटा कॅश करण्यासाठी एकदा ऑनलाइन वापरावं लागतं (किंवा “Make OCR available offline” दाबावं लागतं), ',
  'privacy.limits.offlineBgBold': 'Remove Background',
  'privacy.limits.offlinePart3':
    ' ला लोकल AI मॉडेल आणि ONNX Runtime डाउनलोड करून कॅश करण्यासाठी एकदा ऑनलाइन वापरावं लागतं, आणि ',
  'privacy.limits.offlineUnlockBold': 'Lock आणि Unlock PDF',
  'privacy.limits.offlinePart4': ' ला ',
  'privacy.limits.offlineCode': 'qpdf-wasm',
  'privacy.limits.offlinePart5': ' कॅश करण्यासाठी एकदा ऑनलाइन वापरावं लागतं.',
  'privacy.limits.hosting':
    'नेहमीची होस्टिंग सिस्टिम डिलिव्हरी आणि सुरक्षेसाठी बेसिक रिक्वेस्ट माहिती (जसं IP अॅड्रेस, वेळ, ब्राउझरची माहिती आणि मागितलेली कोड फाइल) लॉग करू शकते, पण तिला तुमच्या फाइलचा डेटा कधीच मिळत नाही.',
  'privacy.limits.downloads':
    'डाउनलोड केलेल्या फाइल्स तुमच्या ब्राउझरद्वारे तुमच्या डिवाइसवर सेव्ह होतात — गरजेनुसार तुम्ही त्या Downloads फोल्डरमधून व्यवस्थापित किंवा डिलीट करू शकता.',
  'privacy.limits.network':
    'तुम्ही केव्हाही ब्राउझरचा Network टॅब उघडून टूल्स वापरताना नेमकं काय लोड होतं आहे ते स्वतः तपासू शकता.',
  'privacy.source.heading': 'सोर्स कोड',
  'privacy.source.label': 'तुम्ही पूर्ण क्लाइंट-साइड सोर्स कोड GitHub वर पाहू शकता:',
  'privacy.source.linkText': 'github.com/mylithaven/PrivatePDFtools',

  // DownloadButton
  'downloadButton.label': 'डाउनलोड करा',

  // ToolLayout
  'toolLayout.defaultPrivacyNote':
    'सगळं काम तुमच्या ब्राउझरमध्ये होतं. तुमची फाइल या डिवाइसच्या बाहेर जात नाही.',
  'toolLayout.reset': 'रीसेट करा',
  'toolLayout.back': 'मागे जा',

  // FileDropzone
  'dropzone.chooseFiles': 'फाइल निवडा',
  'dropzone.unsupportedPrefix': 'हा फाइल प्रकार सपोर्ट होत नाही: ',
  'dropzone.unsupportedMoreBefore': ' आणि ',
  'dropzone.unsupportedMoreAfter': ' इतर',
  'dropzone.unsupportedSuffix': '.',
  'dropzone.hintMultiple': 'फाइल्स निवडण्यासाठी टॅप करा किंवा इथे ड्रॅग करून सोडा',
  'dropzone.hintSingle': 'फाइल निवडण्यासाठी टॅप करा किंवा इथे ड्रॅग करून सोडा',
  'dropzone.continueAnyway': 'तरीही पुढे जा',
  'dropzone.cancel': 'रद्द करा',
  'dropzone.removePrefix': 'काढा: ',

  // PdfPasswordPrompt
  'passwordPrompt.defaultNote':
    'पासवर्ड फक्त फाइल उघडण्यासाठी मेमरीमध्ये वापरला जातो. तो कुठेही सेव्ह किंवा रेकॉर्ड होत नाही.',
  'passwordPrompt.labelWithFilePrefix': 'या फाइलसाठी पासवर्ड हवा आहे: ',
  'passwordPrompt.labelDefault': 'या PDF ला पासवर्ड आहे',
  'passwordPrompt.placeholder': 'PDF चा पासवर्ड टाका',
  'passwordPrompt.hidePassword': 'पासवर्ड लपवा',
  'passwordPrompt.showPassword': 'पासवर्ड दाखवा',
  'passwordPrompt.unlocking': 'अनलॉक होत आहे…',
  'passwordPrompt.unlock': 'अनलॉक करा',

  // PWAInstallButton
  'pwa.install': 'इन्स्टॉल करा',
  'pwa.iosTitle': 'होम स्क्रीनवर जोडा',
  'pwa.close': 'बंद करा',
  'pwa.iosStep1Before': 'Safari मध्ये',
  'pwa.iosStep1Bold': 'Share',
  'pwa.iosStep1After': 'बटणावर टॅप करा.',
  'pwa.iosStep2Before': 'खाली स्क्रोल करा आणि',
  'pwa.iosStep2Bold': 'Add to Home Screen',
  'pwa.iosStep2After': ' वर टॅप करा.',

  // OfflineIndicator
  'offline.status': 'ऑफलाइन — इंटरनेट कनेक्शन नाही',

  // NotFoundPage
  'notFound.code': '404',
  'notFound.title': 'पेज सापडलं नाही',
  'notFound.bodyBeforeCode': 'या पत्त्यावर कोणतंही टूल किंवा पेज नाही:',
  'notFound.bodyAfterCode': '',
  'notFound.backHome': 'होम पेजवर जा',

  // Merge PDF
  'mergePdf.title': 'PDF जोडा (Merge PDF)',
  'mergePdf.description': 'अनेक PDF फाइल्स तुम्हाला हव्या त्या क्रमाने एकाच फाइलमध्ये जोडा.',
  'mergePdf.dropzone.label': 'PDF फाइल्स जोडा',
  'mergePdf.dropzone.hint': 'दोन किंवा जास्त PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा',
  'mergePdf.fileSingular': 'फाइल',
  'mergePdf.filePlural': 'फाइल्स',
  'mergePdf.pageSingular': 'पान',
  'mergePdf.pagePlural': 'पाने',
  'mergePdf.reorderHint': 'क्रम बदलण्यासाठी ओढा किंवा बाणांची बटणे वापरा',
  'mergePdf.previewAltPrefix': 'पहिल्या पानाचा प्रिव्ह्यू:',
  'mergePdf.passwordRequired': 'पासवर्ड आवश्यक आहे',
  'mergePdf.moveUpPrefix': 'फाइल',
  'mergePdf.moveUpSuffix': 'वर न्या',
  'mergePdf.moveDownPrefix': 'फाइल',
  'mergePdf.moveDownSuffix': 'खाली न्या',
  'mergePdf.removePrefix': 'काढा:',
  'mergePdf.passwordNote':
    'ही फाइल उघडण्यासाठी पासवर्ड फक्त तुमच्या ब्राउझरच्या मेमरीमध्ये वापरला जातो. जोडताना अनलॉक केलेली पाने पुन्हा इमेजमधून तयार होतात.',
  'mergePdf.outputFilenameLabel': 'नवीन फाइलचे नाव',
  'mergePdf.statusPreparing': 'फाइल्स तयार होत आहेत…',
  'mergePdf.actionMerging': 'जोडल्या जात आहेत…',
  'mergePdf.actionUnlockFirst': 'आधी लॉक केलेल्या PDF उघडा',
  'mergePdf.actionNeedTwo': 'किमान 2 PDF जोडा',
  'mergePdf.actionMerge': 'PDF जोडा',
  'mergePdf.downloadPdf': 'PDF डाउनलोड करा',

  // Split PDF
  'splitPdf.title': 'PDF चे भाग करा (Split PDF)',
  'splitPdf.description':
    'कोणतीही PDF पान क्रमांकानुसार किंवा प्रत्येक पान वेगळे करून विभागा. एकापेक्षा जास्त फाइल्स असल्यास ZIP डाउनलोड होते.',
  'splitPdf.dropzone.choose': 'PDF फाइल निवडा',
  'splitPdf.dropzone.replace': 'दुसरी PDF फाइल निवडा',
  'splitPdf.dropzone.hint': 'एक PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा',
  'splitPdf.previewAltPrefix': 'पहिल्या पानाचा प्रिव्ह्यू:',
  'splitPdf.pageSingular': 'पान',
  'splitPdf.pagePlural': 'पाने',
  'splitPdf.fileSingular': 'फाइल',
  'splitPdf.filePlural': 'फाइल्स',
  'splitPdf.passwordNote':
    'ही फाइल उघडण्यासाठी पासवर्ड फक्त तुमच्या ब्राउझरच्या मेमरीमध्ये वापरला जातो. वेगळे करताना अनलॉक केलेली पाने पुन्हा इमेजमधून तयार होतात.',
  'splitPdf.modeAriaLabel': 'वेगळे करण्याची पद्धत',
  'splitPdf.modeRange': 'पान क्रमांकानुसार',
  'splitPdf.modeEvery': 'प्रत्येक पान वेगळे',
  'splitPdf.rangesLabel': 'पान क्रमांक (Range)',
  'splitPdf.rangesPlaceholder': 'उदा. 1-3, 4-6, 7',
  'splitPdf.rangeCreatesPrefix': 'एकूण तयार होतील:',
  'splitPdf.rangeFileSingular': 'PDF फाइल',
  'splitPdf.rangeFilePlural': 'PDF फाइल्स',
  'splitPdf.rangeZipSuffix': '(एका ZIP मध्ये)',
  'splitPdf.rangesHintPrefix': 'प्रत्येक नवीन PDF साठी स्वल्पविराम (comma) द्या. उपलब्ध पाने:',
  'splitPdf.everyPrefix': 'सर्व',
  'splitPdf.everyInto': 'वेगळी होतील आणि तयार होतील',
  'splitPdf.everySeparateSingular': 'स्वतंत्र PDF फाइल',
  'splitPdf.everySeparatePlural': 'स्वतंत्र PDF फाइल्स',
  'splitPdf.everyZipSuffix': ', ज्या ZIP मध्ये डाउनलोड होतील.',
  'splitPdf.statusPreparing': 'PDF तयार होत आहे…',
  'splitPdf.statusReady': 'डाउनलोडसाठी तयार',
  'splitPdf.statusZipPrefix': 'ZIP मध्ये',
  'splitPdf.statusZipSuffix': 'PDF तयार आहेत',
  'splitPdf.actionSplitting': 'वेगळे केले जात आहे…',
  'splitPdf.actionSplit': 'PDF वेगळी करा',
  'splitPdf.downloadZip': 'ZIP डाउनलोड करा',
  'splitPdf.downloadPdf': 'PDF डाउनलोड करा',

  // Compress PDF
  'compressPdf.title': 'PDF लहान करा (Compress PDF)',
  'compressPdf.description':
    'जास्त फोटो असलेल्या PDF मधील प्रत्येक पान लहान JPEG इमेज करून नवीन PDF बनवा.',
  'compressPdf.warningTitle': 'यातील मजकूर निवडता किंवा कॉपी करता येणार नाही.',
  'compressPdf.warningBody':
    'पाने JPEG इमेजमध्ये बदलली जातात, त्यामुळे निवडण्याजोगा मजकूर, लिंक्स आणि वेक्टर ग्राफिक्स साध्या इमेज बनतात.',
  'compressPdf.dropzone.choose': 'PDF फाइल निवडा',
  'compressPdf.dropzone.replace': 'दुसरी PDF फाइल निवडा',
  'compressPdf.dropzone.hint': 'एक PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा',
  'compressPdf.previewAltPrefix': 'पहिल्या पानाचा प्रिव्ह्यू:',
  'compressPdf.pageSingular': 'पान',
  'compressPdf.pagePlural': 'पाने',
  'compressPdf.passwordNote':
    'ही फाइल लहान करण्यासाठी पासवर्ड फक्त तुमच्या ब्राउझरच्या मेमरीमध्ये वापरला जातो.',
  'compressPdf.dpiLabel': 'स्पष्टता (DPI)',
  'compressPdf.dpiHint.72': 'सर्वात लहान',
  'compressPdf.dpiHint.100': 'कमी',
  'compressPdf.dpiHint.120': 'मध्यम',
  'compressPdf.dpiHint.150': 'स्पष्ट',
  'compressPdf.dpiHint.200': 'अतिशय स्पष्ट',
  'compressPdf.qualityLabel': 'JPEG क्वालिटी',
  'compressPdf.memoryHint': 'ब्राउझरची मेमरी कमी वापरावी म्हणून एका वेळी एकच पान तयार केले जाते.',
  'compressPdf.statusPreparing': 'PDF तयार होत आहे…',
  'compressPdf.actionCompressing': 'लहान होत आहे…',
  'compressPdf.actionCompress': 'PDF लहान करा',
  'compressPdf.actionCancel': 'रद्द करा',
  'compressPdf.statOriginal': 'मूळ फाइल',
  'compressPdf.statResult': 'नवीन फाइल',
  'compressPdf.statChange': 'फरक',
  'compressPdf.largerWarning':
    'नवीन फाइल मूळ फाइलपेक्षा मोठी झाली आहे (जास्त मजकूर असलेल्या किंवा आधीच लहान केलेल्या PDF मध्ये असे होते). DPI किंवा क्वालिटी कमी करून पुन्हा प्रयत्न करा, किंवा खालील मूळ फाइल डाउनलोड करा.',
  'compressPdf.downloadAnyway': 'तरीही नवीन फाइल डाउनलोड करा',
  'compressPdf.downloadOriginal': 'मूळ फाइल डाउनलोड करा',
  'compressPdf.downloadCompressed': 'लहान PDF डाउनलोड करा',

  // Image Compress
  'imageCompress.title': 'फोटो साइज कमी करा (Image Compress)',
  'imageCompress.description': 'एक किंवा अनेक फोटो थेट तुमच्या ब्राउझरमध्ये JPG किंवा WebP बनवून लहान करा.',
  'imageCompress.dropzone.label': 'फोटो निवडा',
  'imageCompress.dropzone.hint': 'एक किंवा जास्त फोटो निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा',
  'imageCompress.savedSuffix': 'कमी झाला',
  'imageCompress.largerSuffix': 'मोठा झाला',
  'imageCompress.targetNotMetPrefix': 'मूळ रेझोल्यूशनवर सर्वात लहान साइज एवढाच होऊ शकतो',
  'imageCompress.targetNotMetSuffix': 'WebP वापरून पहा किंवा फोटोचा आकार लहान करा.',
  'imageCompress.removePrefix': 'काढा:',
  'imageCompress.outputFormatLabel': 'नवीन फाइलचा फॉरमॅट',
  'imageCompress.compressionModeLabel': 'साइज कमी करण्याची पद्धत',
  'imageCompress.modeQuality': 'क्वालिटी स्लायडर',
  'imageCompress.modeTarget': 'ठरलेला फाइल साइज',
  'imageCompress.qualityLabel': 'क्वालिटी',
  'imageCompress.qualityHint':
    'कमी आकडा ठेवल्यास फाइल लहान होते. 70–85% वर साइज आणि क्वालिटी दोन्ही चांगले राहतात.',
  'imageCompress.targetLabel': 'प्रत्येक फोटोचा जास्तीत जास्त साइज',
  'imageCompress.sizeUnitAriaLabel': 'साइजचे एकक',
  'imageCompress.targetHint':
    'ठरलेल्या साइजमध्ये बसणारी सर्वोत्तम क्वालिटी 5–96% मधून आपोआप निवडली जाते.',
  'imageCompress.statusPreparing': 'फोटो तयार होत आहेत…',
  'imageCompress.statusReady': 'डाउनलोडसाठी तयार',
  'imageCompress.statusZipPrefix': 'ZIP मध्ये',
  'imageCompress.statusZipSuffix': 'फोटो तयार आहेत',
  'imageCompress.actionCompressing': 'साइज कमी होत आहे…',
  'imageCompress.actionCompressOne': 'फोटो लहान करा',
  'imageCompress.actionCompressManyPrefix': 'सर्व',
  'imageCompress.actionCompressManySuffix': 'फोटो लहान करा',
  'imageCompress.downloadZip': 'ZIP डाउनलोड करा',
  'imageCompress.downloadImage': 'फोटो डाउनलोड करा',

  // Image Resize
  'imageResize.title': 'फोटोची लांबी-रुंदी बदला (Image Resize)',
  'imageResize.description': 'अचूक पिक्सेल, टक्केवारी किंवा तयार प्रीसेट निवडून फोटोचा आकार बदला.',
  'imageResize.dropzone.choose': 'फोटो निवडा',
  'imageResize.dropzone.replace': 'दुसरा फोटो निवडा',
  'imageResize.dropzone.hint': 'एक फोटो निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा',
  'imageResize.modeAriaLabel': 'आकार बदलण्याची पद्धत',
  'imageResize.modePixels': 'पिक्सेल',
  'imageResize.modePercent': 'टक्केवारी',
  'imageResize.modePresets': 'प्रीसेट',
  'imageResize.widthLabel': 'रुंदी (px)',
  'imageResize.heightLabel': 'उंची (px)',
  'imageResize.keepAspect': 'लांबी-रुंदीचे प्रमाण लॉक ठेवा',
  'imageResize.scaleLabel': 'स्केल',
  'imageResize.preset.profile': 'प्रोफाइल',
  'imageResize.preset.socialSquare': 'सोशल पोस्ट',
  'imageResize.preset.socialLink': 'सोशल शेअर',
  'imageResize.preset.socialStory': 'स्टोरी',
  'imageResize.preset.thumbHd': 'थंबनेल',
  'imageResize.preset.thumbYt': 'व्हिडिओ कव्हर',
  'imageResize.outputFormatLabel': 'नवीन फाइलचा फॉरमॅट',
  'imageResize.statusResizing': 'फोटोचा आकार बदलत आहे…',
  'imageResize.statusResizedPrefix': 'नवीन आकार झाला:',
  'imageResize.actionResizing': 'आकार बदलत आहे…',
  'imageResize.actionResize': 'फोटोचा आकार बदला',
  'imageResize.downloadImage': 'फोटो डाउनलोड करा',

  // Shared QR canvas panel
  'qrPanel.unknownError': 'काहीतरी चूक झाली',
  'qrPanel.tooLongError':
    'निवडलेल्या एरर करेक्शन पातळीवर हा डेटा QR कोडसाठी खूप मोठा आहे. माहिती कमी करा किंवा L (7%) निवडा.',
  'qrPanel.errorPrefix': 'QR कोड तयार करता आला नाही',
  'qrPanel.detailLabel': 'तपशील',
  'qrPanel.pngSizeLabel': 'PNG आकार',
  'qrPanel.sizeAriaLabel': 'QR कोडचा आकार',
  'qrPanel.ecLabel': 'एरर करेक्शन',
  'qrPanel.ecAriaLabel': 'एरर करेक्शन पातळी',
  'qrPanel.ecTitlePrefix': 'एरर करेक्शन',
  'qrPanel.quietMarginLabel': 'मोकळी कडा (Margin)',
  'qrPanel.foregroundLabel': 'QR चा रंग',
  'qrPanel.foregroundAriaLabel': 'QR च्या ठिपक्यांचा रंग',
  'qrPanel.backgroundLabel': 'बॅकग्राउंडचा रंग',
  'qrPanel.backgroundAriaLabel': 'QR च्या मागचा रंग',
  'qrPanel.outputFilenameLabel': 'नवीन फाइलचे नाव',
  'qrPanel.encodedPreviewSummary': 'QR मधील डेटा पहा',
  'qrPanel.canvasAriaLabel': 'तयार QR कोडचा प्रिव्ह्यू',
  'qrPanel.downloadPng': 'PNG डाउनलोड करा',

  // QR Code Generator
  'qrGenerator.title': 'QR कोड तयार करा',
  'qrGenerator.description':
    'कोणत्याही मजकुरापासून किंवा लिंकपासून थेट तुमच्या ब्राउझरमध्ये PNG QR कोड बनवा — अपलोड आणि ट्रॅकिंगशिवाय.',
  'qrGenerator.emptyMessage': 'QR कोड पाहण्यासाठी मजकूर किंवा लिंक लिहा.',
  'qrGenerator.inputLabel': 'मजकूर किंवा लिंक (URL)',
  'qrGenerator.inputPlaceholder': 'https://example.com किंवा कोणताही मजकूर…',
  'qrGenerator.hintBeforeCode': 'हे तुमच्या ब्राउझरमध्ये',
  'qrGenerator.hintAfterCode': 'लायब्ररी वापरून तयार होते. इतर पर्याय:',
  'qrGenerator.presetUpi': 'UPI QR',
  'qrGenerator.presetWifi': 'Wi-Fi QR',
  'qrGenerator.presetContact': 'कॉन्टॅक्ट QR',
  'qrGenerator.presetOr': 'किंवा',
  'qrGenerator.presetReader': 'QR कोड रीडर',

  // UPI QR Code Generator
  'upiQr.title': 'UPI QR कोड तयार करा',
  'upiQr.description':
    'तुमच्या UPI ID, नाव आणि रकमेसह (हवे असल्यास) थेट तुमच्या ब्राउझरमध्ये स्कॅन करता येणारा UPI QR कोड बनवा — अपलोडशिवाय.',
  'upiQr.warningTitle':
    'प्रिंट किंवा शेअर करण्यापूर्वी UPI ID नीट तपासा. आम्ही कोणतेही पेमेंट करत नाही.',
  'upiQr.warningBody': 'प्रिंट करण्यापूर्वी ₹1 पाठवून तपासून पहा.',
  'upiQr.emptyMessage': 'UPI QR कोड पाहण्यासाठी UPI ID आणि पैसे घेणाऱ्याचे नाव टाका.',
  'upiQr.previewNote':
    'प्रिंट किंवा शेअर करण्यापूर्वी तुमच्या UPI अॅपने एकदा स्कॅन करून नाव तपासून घ्या.',
  'upiQr.upiIdLabel': 'UPI ID',
  'upiQr.upiIdPlaceholder': 'yourname@okaxis',
  'upiQr.nameLabel': 'पैसे घेणाऱ्याचे नाव',
  'upiQr.namePlaceholder': 'तुमचे नाव किंवा दुकानाचे नाव',
  'upiQr.amountLabel': 'रक्कम रुपयांत (हवे असल्यास)',
  'upiQr.amountPlaceholder': 'उदा. 250 किंवा 99.50',
  'upiQr.noteLabel': 'टीप (हवे असल्यास)',
  'upiQr.notePlaceholder': 'बिल किंवा ऑर्डर टीप',
  'upiQr.error.missingUpiId': 'कृपया UPI ID टाका (उदा. name@bank).',
  'upiQr.error.invalidUpiId': 'कृपया योग्य UPI ID टाका, उदा. name@okaxis किंवा shop@ybl.',
  'upiQr.error.missingName': 'कृपया पैसे घेणाऱ्याचे नाव टाका.',
  'upiQr.error.invalidAmount':
    'कृपया योग्य रक्कम टाका (शून्यापेक्षा जास्त, जास्तीत जास्त 2 दशांश अंक), किंवा रिकामे ठेवा.',

  // HEIC, AVIF & SVG Converter
  'heicConverter.title': 'HEIC, AVIF आणि SVG ते JPG/PNG',
  'heicConverter.description':
    'iPhone HEIC/HEIF फोटो, AVIF इमेज आणि SVG ग्राफिक्स थेट तुमच्या browser मध्ये JPG किंवा PNG मध्ये बदला.',
  'heicConverter.dropzone.choose': 'HEIC, AVIF किंवा SVG files निवडा',
  'heicConverter.dropzone.replace': 'आणखी files जोडा किंवा बदला',
  'heicConverter.dropzone.hint': 'एक किंवा जास्त .heic, .heif, .avif किंवा .svg files निवडा',
  'heicConverter.qualityLabel': 'JPG क्वालिटी',
  'heicConverter.jpgTransparencyHint':
    'JPG म्हणून सेव्ह करताना SVG, AVIF किंवा HEIC मधील पारदर्शक (transparent) भाग पांढऱ्या बैकग्राउंडवर ठेवले जातात.',
  'heicConverter.decoderHint':
    'आधी तुमच्या browser चा बिल्ट-इन डिकोडर वापरला जातो (Safari वर 0 KB). सपोर्ट नसेल तर या साइटवरून 1.4 MB चा लोकल libheif WebAssembly डिकोडर लोड होतो — CDN वरून नाही.',
  'heicConverter.limitsHint':
    'मर्यादा: Live Photos किंवा मल्टी-इमेज HEIC files मध्ये फक्त मुख्य फोटो घेतला जातो. 50 MP पेक्षा मोठ्या फोटोसाठी इशारा दिसतो आणि जास्त मेमरी लागू शकते. सेव्ह करताना EXIF/GPS माहिती काढून टाकली जाते.',
  'heicConverter.statusConvertingPrefix': 'बदलत आहे:',
  'heicConverter.statusConvertedPrefix': 'बदलले:',
  'heicConverter.fileSingular': 'file',
  'heicConverter.filePlural': 'files',
  'heicConverter.of': '/',
  'heicConverter.to': '→',
  'heicConverter.failedSuffix': 'अयशस्वी',
  'heicConverter.errorFallback': 'निवडलेली file बदलता आली नाही. दुसरा फोटो वापरून पहा.',
  'heicConverter.actionConverting': 'बदलत आहे…',
  'heicConverter.actionConvertPrefix': 'बदला',
  'heicConverter.downloadPrefix': 'डाउनलोड करा:',
  'heicConverter.zipBuilding': 'ZIP बनवत आहे…',
  'heicConverter.downloadAllPrefix': 'सर्व डाउनलोड करा:',
  'heicConverter.zipSuffix': '(ZIP)',
  'heicConverter.previewAltPrefix': 'प्रीव्ह्यू:',
  'heicConverter.decoder.libheifWasm': 'libheif WASM',
  'heicConverter.decoder.imgElement': 'browser इमेज',
  'heicConverter.decoder.native': 'नेटिव्ह डिकोडर',
  'heicConverter.privacyNote':
    'सर्व डिकोडिंग आणि कन्व्हर्जन थेट तुमच्या browser मेमरीमध्ये चालते. SVG फक्त एका वेगळ्या <img> मध्ये लोड होते (पेजमध्ये जोडले जात नाही), आणि आवश्यक असल्यास HEIC डिकोडर याच साइटवरून लोड होतो — CDN वरून नाही.',
};

export { mrSeo } from './mrSeo';
