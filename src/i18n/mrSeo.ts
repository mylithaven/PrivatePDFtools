import type { LocaleSeoEntry } from './seo';

// Per-route Marathi SEO metadata keyed by bare English path (e.g. '/', '/pdf/merge').
// Empty routes fall back to a unique Marathi-tagged title and description.
export const mrSeo: Partial<Record<string, LocaleSeoEntry>> = {
  '/': {
    title: 'Private Toolkit – मोफत, अपलोडशिवाय PDF आणि फोटो टूल्स',
    description:
      'थेट तुमच्या ब्राउझरमध्ये PDF आणि फोटो जोडा, वेगळे करा, फिरवा, छोटे करा आणि एडिट करा. मोफत, सोपे, अपलोड नाही आणि अकाउंट नाही.',
  },
  '/about': {
    title: 'आमच्याबद्दल | Private Toolkit',
    description:
      'Private Toolkit काय आहे, ब्राउझरमध्ये लोकल प्रोसेसिंग 3 सोप्या टप्प्यांत कसं चालतं, काय सपोर्ट नाही आणि आमच्याशी संपर्क कसा साधावा.',
  },
  '/privacy': {
    title: 'प्रायव्हसी आणि मर्यादा | Private Toolkit',
    description:
      'Private Toolkit अपलोड किंवा अकाउंटशिवाय तुमच्या PDF आणि फोटो ब्राउझर मेमरीमध्ये कसे प्रोसेस करतं आणि त्याच्या मर्यादा काय आहेत, ते जाणून घ्या.',
  },
  '/pdf/merge': {
    title: 'PDF जोडा – अनेक PDF एकत्र करा | Private Toolkit',
    description:
      'दोन किंवा जास्त PDF file एका document मध्ये जोडा आणि योग्य क्रमाने लावा. सगळं काम तुमच्या browser मध्ये होतं, अपलोडशिवाय आणि मोफत.',
  },
  '/pdf/split': {
    title: 'PDF वेगळी करा – पानं वेगळी करा | Private Toolkit',
    description:
      'कोणत्याही PDF मधील हवी ती पानं वेगळी करा किंवा प्रत्येक पान वेगळ्या file मध्ये सेव्ह करा. अपलोडशिवाय थेट तुमच्या browser मध्ये.',
  },
  '/pdf/compress': {
    title: 'PDF साइज कमी करा – मोफत | Private Toolkit',
    description:
      'ईमेल किंवा फॉर्मसाठी मोठ्या PDF file चा साइज कमी करा. आधीचा आणि नंतरचा साइज पहा. सगळं काम तुमच्या browser मध्ये, अपलोडशिवाय.',
  },
  '/convert/word-to-pdf': {
    title: 'Word मधून PDF बनवा (.docx) | Private Toolkit',
    description:
      '.docx Word file थेट तुमच्या browser मध्ये PDF बनवा. हेडिंग, पॅराग्राफ, लिस्ट, टेबल आणि फोटो चालतात. अपलोड नाही, मोफत.',
  },
  '/convert/pdf-to-word': {
    title: 'PDF मधून Word बनवा (.docx) | Private Toolkit',
    description:
      'PDF मधील text काढून .docx Word file मध्ये सेव्ह करा. फक्त text निघतं, डिझाइन आणि फोटो नाही. अपलोडशिवाय browser मध्ये काम.',
  },
  '/pdf/ocr': {
    title: 'स्कॅन PDF मधून text (OCR) | Private Toolkit',
    description:
      'स्कॅन किंवा फोटोच्या PDF मधून English text वाचा आणि कॉपी किंवा .txt मध्ये सेव्ह करा. सगळं काम तुमच्या browser मध्ये, अपलोडशिवाय.',
  },
  '/image/compress': {
    title: 'फोटो साइज कमी करा – मोफत | Private Toolkit',
    description:
      'ईमेल आणि फॉर्मसाठी JPG आणि WebP फोटोचा साइज कमी करा. अपलोडशिवाय थेट तुमच्या browser मध्ये आणि पूर्णपणे मोफत.',
  },
  '/image/remove-background': {
    title: 'फोटोचा background काढा – PNG | Private Toolkit',
    description:
      'माणसांच्या आणि पोर्ट्रेट फोटोचा background काढून transparent PNG बनवा. सगळं काम तुमच्या browser मध्ये होतं, अपलोडशिवाय.',
  },
  '/image/metadata': {
    title: 'फोटोची location आणि EXIF काढा | Private Toolkit',
    description:
      'शेअर करण्याआधी फोटोमधील लपलेली GPS location आणि कॅमेऱ्याची EXIF माहिती पहा आणि काढा. सगळं काम तुमच्या browser मध्ये.',
  },
  '/qr/qr-generator': {
    title: 'QR कोड बनवा – मोफत PNG | Private Toolkit',
    description:
      'कोणत्याही text किंवा लिंकवरून लगेच QR कोड बनवा आणि PNG मध्ये डाउनलोड करा. साइज आणि रंग बदला, अपलोड किंवा ट्रॅकिंगशिवाय.',
  },
  '/pdf/rotate': {
    title: 'PDF फिरवा – पानं सरळ करा | Private Toolkit',
    description:
      'वाकडी किंवा उलटी PDF पानं थेट तुमच्या browser मध्ये 90° किंवा 180° फिरवून सरळ करा. सगळं काम file अपलोडशिवाय आणि मोफत होतं.',
  },
  '/pdf/lock': {
    title: 'PDF लॉक करा – पासवर्ड लावा | Private Toolkit',
    description:
      'तुमच्या PDF ला browser मध्येच 256-bit AES पासवर्ड लावा. text निवडता येण्याजोगा राहतो. लक्षात ठेवा: विसरलेला पासवर्ड परत मिळत नाही.',
  },
  '/pdf/to-images': {
    title: 'PDF मधून JPG, PNG फोटो बनवा | Private Toolkit',
    description:
      'PDF मधील प्रत्येक पान 72 ते 300 DPI वर JPG, PNG किंवा WebP फोटोमध्ये बदला. एक-एक फोटो किंवा ZIP डाउनलोड करा, थेट browser मध्ये.',
  },
  '/pdf/images-to-pdf': {
    title: 'फोटोमधून PDF बनवा (JPG, PNG) | Private Toolkit',
    description:
      'अनेक JPG, PNG किंवा WebP फोटो जोडून एक A4, Letter किंवा मूळ आकाराची PDF file बनवा. क्रम बदला आणि थेट browser मध्ये सेव्ह करा.',
  },
  '/image/resize': {
    title: 'फोटोचा आकार बदला (Resize) | Private Toolkit',
    description:
      'फॉर्म किंवा सोशल मीडियासाठी फोटोची रुंदी, उंची (pixels) किंवा टक्केवारी बदला. अनेक फोटो एकत्र रिसाइज करा, थेट browser मध्ये.',
  },
  '/image/editor': {
    title: 'फोटो क्रॉप आणि एडिट करा | Private Toolkit',
    description:
      'फोटो क्रॉप करा, फिरवा, उलटवा आणि ब्राइटनेस, कॉन्ट्रास्ट किंवा ब्लॅक अँड व्हाइट बदला. थेट प्रिव्ह्यूसह तुमच्या browser मध्येच.',
  },
  '/image/convert': {
    title: 'फोटो फॉरमॅट बदला (JPG, PNG) | Private Toolkit',
    description:
      'JPG, PNG, WebP आणि BMP फोटो एकमेकांच्या फॉरमॅटमध्ये बदला. अनेक फोटो एकत्र रूपांतरित करा, अपलोडशिवाय थेट browser मध्ये.',
  },
  '/utilities/word-counter': {
    title: 'शब्द आणि अक्षर मोजा (Word Counter) | Private Toolkit',
    description:
      'शब्द, अक्षरं, वाक्ये मोजा, UPPER/lower/Title केस बदला, जास्त स्पेस काढा आणि फॉर्मची मर्यादा तपासा. सगळं काम थेट browser मध्ये.',
  },
  '/developer/json-formatter': {
    title: 'JSON फॉरमॅट आणि तपासणी टूल | Private Toolkit',
    description:
      'JSON नीट फॉरमॅट करा, लहान (minify) करा आणि अचूक ओळ-स्तंभासह चूक तपासा. फक्त JSON.parse वापरून थेट browser मध्ये चालतं.',
  },
  '/utilities/age-calculator': {
    title: 'वय मोजणी टूल (वर्षे, महिने, दिवस) | Private Toolkit',
    description:
      'कोणत्याही तारखेनुसार तुमचं अचूक वय वर्षे, महिने आणि दिवसांत मोजा. परीक्षा किंवा नोकरी फॉर्मची वयोमर्यादा तपासा — नेहमी अधिकृत नियम पहा.',
  },
  '/pdf/unlock': {
    title: 'PDF अनलॉक करा – पासवर्ड काढा | Private Toolkit',
    description:
      'पासवर्ड असलेल्या PDF file मधून पासवर्ड काढून सेव्ह करा. उघडण्यासाठी सध्याचा पासवर्ड टाका — सगळं काम थेट browser मध्ये, अपलोडशिवाय.',
  },
  '/pdf/sign': {
    title: 'PDF वर सही करा – स्वाक्षरी जोडा | Private Toolkit',
    description:
      'तुमच्या PDF file वर सही काढा, टाइप करा किंवा स्वाक्षरीचा फोटो जोडा आणि योग्य ठिकाणी लावा. अपलोडशिवाय थेट तुमच्या browser मध्ये.',
  },
  '/pdf/delete-pages': {
    title: 'PDF ची पानं काढा – नको असलेली पानं | Private Toolkit',
    description:
      'कोणत्याही PDF file मधील नको असलेली किंवा रिकामी पानं निवडून काढा आणि नवीन PDF सेव्ह करा. सगळं काम तुमच्या browser मध्ये, अपलोडशिवाय.',
  },
  '/pdf/watermark': {
    title: 'PDF वर वॉटरमार्क आणि पान क्रमांक | Private Toolkit',
    description:
      'तुमच्या PDF file च्या पानांवर वॉटरमार्क आणि पान क्रमांक जोडा. रंग, आकार आणि पारदर्शकता बदला, अपलोडशिवाय थेट browser मध्ये.',
  },
  '/pdf/hindi-ocr': {
    title: 'हिंदी PDF OCR – स्कॅन PDF मधून text | Private Toolkit',
    description:
      'स्कॅन किंवा फोटो असलेल्या हिंदी PDF मधून देवनागरी text वाचा, कॉपी करा किंवा .txt file मध्ये सेव्ह करा. सगळं काम थेट browser मध्ये.',
  },
  '/pdf/marathi-ocr': {
    title: 'मराठी PDF OCR – स्कॅन PDF मधून text | Private Toolkit',
    description:
      'स्कॅन किंवा फोटो असलेल्या मराठी PDF मधून देवनागरी text वाचा, कॉपी करा किंवा .txt file मध्ये सेव्ह करा. सगळं काम थेट browser मध्ये.',
  },
  '/image/ocr': {
    title: 'फोटोमधून text काढा (OCR) | Private Toolkit',
    description:
      'JPG किंवा PNG फोटो, स्क्रीनशॉट किंवा पावतीमधील text ओळखा आणि कॉपी करा किंवा .txt file डाउनलोड करा. अपलोडशिवाय थेट browser मध्ये.',
  },
  '/image/blur': {
    title: 'फोटो ब्लर किंवा ब्लॅकआउट करा | Private Toolkit',
    description:
      'शेअर करण्याआधी फोटोमधील चेहरा, नंबर किंवा खाजगी माहिती ब्लर, पिक्सेलेट किंवा काळ्या बॉक्सने झाका. सगळं काम थेट browser मध्ये.',
  },
  '/qr/upi-qr': {
    title: 'UPI QR कोड बनवा – मोफत PNG | Private Toolkit',
    description:
      'दुकानासाठी किंवा वैयक्तिक पेमेंटसाठी UPI ID आणि रकमेवरून QR कोड बनवा. प्रिंट करण्याआधी ₹1 चं टेस्ट पेमेंट नक्की तपासा — थेट browser मध्ये.',
  },
  '/utilities/zip': {
    title: 'ZIP file बनवा आणि उघडा | Private Toolkit',
    description:
      'अनेक file एकत्र करून एक ZIP बनवा किंवा ZIP file मधील फाइल्स बाहेर काढा. कोणत्याही सर्व्हर अपलोडशिवाय थेट तुमच्या browser मध्ये.',
  },
  '/guides/reduce-photo-size-to-50kb': {
    title: 'फोटोचा साइज 50 KB पेक्षा कमी करा | Private Toolkit',
    description:
      'Online form साठी फोटोचा साइज 50 KB पेक्षा कमी कसा करावा — upload न करता थेट phone किंवा computer वर. सोप्या पायऱ्या आणि मर्यादा.',
  },
  '/guides/reduce-pdf-under-200kb': {
    title: 'PDF चा साइज 200 KB पेक्षा कमी करा | Private Toolkit',
    description:
      'वैयक्तिक कागदपत्रे upload न करता browser मध्येच PDF चा साइज 200 KB पेक्षा कमी कसा करावा. सोप्या पायऱ्या आणि महत्त्वाच्या मर्यादा.',
  },
  '/guides/join-pdfs-for-job-application': {
    title: 'नोकरी अर्जासाठी PDF कशा जोडाव्यात | Private Toolkit',
    description:
      'Resume, cover letter आणि प्रमाणपत्रे upload न करता phone किंवा computer वर एका PDF मध्ये कशी जोडायची. सोप्या पायऱ्या आणि टिप्स.',
  },
};
