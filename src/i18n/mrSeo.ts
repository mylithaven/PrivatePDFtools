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
  '/pdf': {
    title: 'PDF टूल्स – जोडा, वेगळी व लॉक करा | Private Toolkit',
    description:
      'अपलोड न करता तुमच्या browser मध्ये PDF जोडा, वेगळी करा, फिरवा, लहान, लॉक, अनलॉक आणि OCR करा. सगळं काम डिवाइसवर मोफत होतं.',
  },
  '/convert': {
    title: 'फाइल्स कन्व्हर्ट – PDF, Word व फोटो | Private Toolkit',
    description:
      'PDF, Word (.docx), Markdown, साधे text आणि फोटो फॉरमॅट अपलोडशिवाय browser मध्ये बदला. English, हिंदी व मराठी OCR सह.',
  },
  '/image': {
    title: 'फोटो टूल्स – लहान, रिसाइज व एडिट | Private Toolkit',
    description:
      'अपलोड न करता browser मध्ये फोटो लहान, रिसाइज, क्रॉप, कन्व्हर्ट करा, GPS माहिती काढा, वॉटरमार्क व पासपोर्ट शीट बनवा.',
  },
  '/qr': {
    title: 'QR आणि बारकोड टूल्स – जनरेटर व रीडर | Private Toolkit',
    description:
      'लिंक, UPI पेमेंट, Wi-Fi आणि कॉन्टॅक्टसाठी PNG QR कोड व बारकोड बनवा किंवा स्कॅन करा — अपलोड आणि ट्रॅकिंगशिवाय.',
  },
  '/utilities': {
    title: 'इतर टूल्स – ZIP, शब्द व वय मोजणी | Private Toolkit',
    description:
      'अपलोड न करता browser मध्ये ZIP बनवा किंवा उघडा, शब्द मोजा, अचूक वय काढा आणि दोन text मधील फरक पहा. मोफत व प्रायव्हेट.',
  },
  '/developer': {
    title: 'डेव्हलपर टूल्स – JSON, JWT व Base64 | Private Toolkit',
    description:
      'नेटवर्क कॉलशिवाय browser मध्ये JWT डिकोड, UUID/ULID, Unix टाइमस्टॅम्प, Base64, JSON फॉरमॅट आणि CSV ↔ JSON बदला.',
  },
  '/private': {
    title: 'प्रायव्हसी टूल्स – पासवर्ड व File लॉक | Private Toolkit',
    description:
      'मजबूत पासवर्ड बनवा, SHA-256 तपासा, ट्रॅकिंग लिंक स्वच्छ करा, AES-256 ने file लॉक करा आणि ईमेल हेडर पहा — अपलोडशिवाय.',
  },
  '/guides': {
    title: 'PDF आणि फोटो गाइड्स | Private Toolkit',
    description:
      'अपलोडशिवाय browser मध्ये PDF लहान करणे, जोडणे, फोटो 50 KB बनवणे आणि प्रायव्हसी जपण्याचे सोपे व खरे गाइड्स.',
  },
  '/image/heic-converter': {
    title: 'HEIC, AVIF आणि SVG ते JPG/PNG | Private Toolkit',
    description:
      'iPhone HEIC/HEIF फोटो, AVIF इमेज आणि SVG अपलोड न करता browser मध्ये JPG किंवा PNG मध्ये बदला. बॅच ZIP व लोकल डिकोडर.',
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
  '/guides/compress-pdf-privately': {
    title: 'PDF अपलोड न करता लहान करा | Private Toolkit',
    description:
      'Upload न करता थेट तुमच्या browser मध्ये मोठ्या PDF चा साइज कमी करा. कॉम्प्रेशन कसे चालते, काय बदलते आणि ते कधी वापरावे ते जाणून घ्या.',
  },
  '/guides/is-it-safe-to-use-online-pdf-tools': {
    title: 'Online PDF टूल सुरक्षित आहेत का? | Private Toolkit',
    description:
      'Upload होणारे PDF टूल आणि browser-local टूलमधील प्रायव्हसीचा फरक जाणा आणि कोणतीही साइट स्वतः एका मिनिटात कशी तपासावी ते शिका.',
  },
  '/guides/resize-signature-image-exam-forms': {
    title: 'परीक्षा फॉर्मसाठी सही रिसाइज करा | Private Toolkit',
    description:
      'Upload न करता थेट browser मध्ये परीक्षा फॉर्मसाठी सहीचा फोटो अचूक pixels आणि JPG मध्ये रिसाइज करा. सोप्या पायऱ्या आणि मर्यादा.',
  },
  '/guides/hindi-ocr-pdf-and-images': {
    title: 'स्कॅन PDF व फोटोतून हिंदी text काढा | Private Toolkit',
    description:
      'File upload न करता थेट तुमच्या browser मध्ये स्कॅन PDF, नोटीस आणि फोटोमधून देवनागरी हिंदी text काढा. सोप्या पायऱ्या आणि मर्यादा.',
  },
  '/guides/marathi-ocr-pdf-and-images': {
    title: 'स्कॅन PDF व फोटोतून मराठी text काढा | Private Toolkit',
    description:
      'File upload न करता थेट तुमच्या browser मध्ये स्कॅन PDF, परिपत्रके आणि फोटोमधून देवनागरी मराठी text काढा. सोप्या पायऱ्या व मर्यादा.',
  },
  '/guides/merge-pdfs-without-uploading': {
    title: 'अपलोड न करता PDF कशा जोडाव्यात | Private Toolkit',
    description:
      'कोणत्याही server वर upload न करता थेट तुमच्या browser मध्ये अनेक PDF फाइल्स जोडा. सोप्या पायऱ्या, प्रायव्हसी तपासणी व मर्यादा.',
  },
  '/guides/remove-photo-location-gps': {
    title: 'फोटोची GPS लोकेशन कशी काढावी | Private Toolkit',
    description:
      'ऑनलाइन शेअर करण्यापूर्वी थेट browser मध्ये फोटोमधील लपलेली GPS लोकेशन व कॅमेरा EXIF माहिती पहा आणि काढा. अपलोडशिवाय.',
  },
  '/guides/convert-word-to-pdf-offline': {
    title: 'Word चे PDF मध्ये ऑफलाइन रूपांतर | Private Toolkit',
    description:
      'Upload न करता थेट browser मध्ये .docx Word फाइल्सचे PDF करा. कोणते लेआउट चांगले दिसते आणि कुठे बदल होऊ शकतो ते जाणा.',
  },
  '/guides/remove-background-from-photo': {
    title: 'फोटोचा background लोकल काढा | Private Toolkit',
    description:
      'लोकल कॅश्ड AI मॉडेलने थेट browser मध्ये पोर्ट्रेट फोटोचा background काढा. अपलोड नाही, स्पष्ट साइज माहिती व महत्त्वाच्या मर्यादा.',
  },
  '/guides/create-and-scan-qr-codes-privately': {
    title: 'खाजगीपणे QR कोड बनवा व स्कॅन करा | Private Toolkit',
    description:
      'ट्रॅकिंग रीडायरेक्टशिवाय PNG QR कोड बनवा आणि थेट तुमच्या डिवाइसवर फोटो किंवा कॅमेऱ्याने QR कोड स्कॅन करा.',
  },
  '/pdf/redact': {
    title: 'PDF रिडॅक्ट करा – काळा बॉक्स | Private Toolkit',
    description:
      'थेट browser मध्ये PDF पानांवर काळे बॉक्स काढा. सेव्ह करताना प्रत्येक पान image बनते, ज्यामुळे लपलेले text व shared डेटा उरत नाही.',
  },
  '/pdf/editor': {
    title: 'PDF पान एडिटर – काढा, फिरवा | Private Toolkit',
    description:
      'एकाच ठिकाणी PDF ची पानं काढा, फिरवा, कॉपी करा, उलटवा आणि योग्य क्रमाने लावा. सगळं काम तुमच्या browser मध्ये होतं, अपलोडशिवाय.',
  },
  '/image/id-card-merger': {
    title: 'ID कार्ड मर्जर (दोन्ही बाजू A4) | Private Toolkit',
    description:
      'Aadhaar, लायसन्स किंवा मतदान कार्डची दोन्ही बाजू एका A4 पानावर लावा (मूळ 85.6 × 54 mm किंवा फिट), कारण-तारीख लिहून PDF किंवा PNG बनवा.',
  },
  '/image/passport-photo-sheet': {
    title: 'पासपोर्ट फोटो शीट मेकर (300 DPI) | Private Toolkit',
    description:
      'फोटो 35×45 mm किंवा 2×2 inch मध्ये क्रॉप करून 4×6 किंवा A4 शीटवर 300 DPI वर 6, 8 किंवा 12 प्रती लावा आणि कट लाइन्ससह PDF किंवा PNG सेव्ह करा.',
  },
  '/image/watermark': {
    title: 'फोटोवर वॉटरमार्क (Text व लोगो) | Private Toolkit',
    description:
      'एक किंवा अनेक फोटोवर text किंवा लोगो वॉटरमार्क लावा, जागा, आकार, पारदर्शकता व कोन बदला आणि एक फाइल किंवा ZIP डाउनलोड करा — अपलोडशिवाय.',
  },
  '/image/screenshot-splitter': {
    title: 'स्क्रीनशॉट स्प्लिटर (ZIP/PDF) | Private Toolkit',
    description:
      'लांब स्क्रीनशॉट किंवा रुंद फोटोचे समान भाग किंवा पिक्सेल उंचीनुसार तुकडे करा आणि browser मधूनच PNG/JPG चा ZIP किंवा A4 PDF डाउनलोड करा.',
  },
  '/qr/qr-reader': {
    title: 'QR कोड रीडर आणि स्कॅनर – मोफत | Private Toolkit',
    description:
      'निवडलेल्या फोटोतून किंवा डिवाइस कॅमेऱ्याने QR कोड थेट browser मध्ये स्कॅन करा (BarcodeDetector API ने). तुमचे फोटो किंवा व्हिडिओ अपलोड होत नाहीत.',
  },
  '/qr/wifi-qr': {
    title: 'Wi-Fi QR कोड बनवा – मोफत | Private Toolkit',
    description:
      'तुमच्या Wi-Fi चे नाव, सुरक्षा प्रकार आणि पासवर्डवरून PNG Wi-Fi QR कोड बनवा. तुमचा पासवर्ड कधीही डिवाइसच्या बाहेर जात नाही.',
  },
  '/qr/contact-qr': {
    title: 'कॉन्टॅक्ट (vCard) QR कोड बनवा | Private Toolkit',
    description:
      'नाव, फोन, ईमेल आणि पत्त्यासह प्रमाणित vCard 3.0 कॉन्टॅक्ट QR कोड (PNG) थेट browser मध्ये बनवा. अपलोड किंवा ट्रॅकिंग नाही.',
  },
  '/qr/barcode-generator': {
    title: 'बारकोड जनरेटर (EAN/Code 128) | Private Toolkit',
    description:
      'चेक-डिजिट तपासणीसह Code 128 आणि EAN-13 बारकोड बनवा व PNG/SVG डाउनलोड करा. यातून नोंदणीकृत GS1 उत्पादन क्रमांक मिळत नाही.',
  },
  '/private/password-generator': {
    title: 'पासवर्ड व पासफ्रेज जनरेटर | Private Toolkit',
    description:
      'crypto.getRandomValues वापरून थेट browser मेमरीमध्ये मजबूत रँडम पासवर्ड किंवा पासफ्रेज बनवा. पासवर्ड कधीही सेव्ह किंवा पाठवला जात नाही.',
  },
  '/private/sha256': {
    title: 'SHA-256 हॅश व दोन फाइल तुलना | Private Toolkit',
    description:
      'थेट browser मध्ये file किंवा text चा SHA-256 हॅश काढा, दोन फाइल्स सारख्या आहेत का ते तपासा किंवा अपेक्षित हॅशशी जुळवून पहा. अपलोड नाही.',
  },
  '/private/clean-url': {
    title: 'लिंक स्वच्छ करा (Tracking काढा) | Private Toolkit',
    description:
      'लिंक न उघडता browser मध्येच टेक्स्टप्रमाणे utm_*, fbclid, gclid, msclkid व igshid सारखे ट्रॅकिंग भाग काढा. शॉर्ट लिंक्स सपोर्टेड नाहीत.',
  },
  '/private/lock-file': {
    title: 'फाइल व मजकूर लॉक (AES-256) | Private Toolkit',
    description:
      'AES-256-GCM आणि 600,000 PBKDF2-SHA256 फेऱ्यांनी कोणतीही file किंवा मजकूर थेट browser मध्ये लॉक व अनलॉक करा. अपलोड किंवा पासवर्ड सेव्ह नाही.',
  },
  '/private/email-header': {
    title: 'ईमेल हेडर तपासणी टूल (.eml) | Private Toolkit',
    description:
      'पेस्ट केलेले ईमेल हेडर किंवा .eml file मधून Received हॉप्स (क्रमाने), From/Reply-To/Return-Path आणि नोंदवलेले SPF/DKIM/DMARC निकाल पहा. अपलोड नाही.',
  },
  '/convert/markdown-to-pdf': {
    title: 'Markdown मधून PDF (.md) | Private Toolkit',
    description:
      'Markdown पेस्ट करा किंवा .md file निवडा, लाइव्ह प्रिव्ह्यू पहा आणि अपलोडशिवाय थेट browser मध्ये PDF डाउनलोड करा. लिंक व कोड सपोर्ट.',
  },
  '/image/hindi-ocr': {
    title: 'हिंदी फोटो OCR – text काढा | Private Toolkit',
    description:
      'फोटो, स्क्रीनशॉट किंवा स्कॅनमधून हिंदी (देवनागरी) text वाचा, कॉपी करा किंवा .txt file सेव्ह करा. अपलोडशिवाय थेट browser मध्ये.',
  },
  '/image/marathi-ocr': {
    title: 'मराठी फोटो OCR – text काढा | Private Toolkit',
    description:
      'फोटो, स्क्रीनशॉट किंवा स्कॅनमधून मराठी (देवनागरी) text वाचा, कॉपी करा किंवा .txt file सेव्ह करा. अपलोडशिवाय थेट browser मध्ये.',
  },
  '/image/favicon': {
    title: 'फेव्हिकॉन जनरेटर (PNG व ZIP) | Private Toolkit',
    description:
      'एका लोगो किंवा फोटोतून 16, 32, 180, 192 आणि 512 px चे PNG फेव्हिकॉन बनवा, ZIP डाउनलोड करा आणि HTML कोड कॉपी करा — अपलोडशिवाय.',
  },
  '/pdf/extract': {
    title: 'PDF मधून पानं काढा (Extract) | Private Toolkit',
    description:
      'प्रिव्ह्यू पाहून हवी ती PDF पानं निवडा आणि नवीन PDF किंवा वेगळ्या ZIP file मध्ये सेव्ह करा. सगळं काम थेट browser मध्ये, अपलोडशिवाय.',
  },
  '/pdf/reorder': {
    title: 'PDF पानांचा क्रम बदला | Private Toolkit',
    description:
      'PDF ची पानं ड्रॅग करून किंवा बाण बटणाने हव्या त्या क्रमाने लावा आणि नवीन file सेव्ह करा. सगळं काम थेट browser मध्ये, अपलोडशिवाय.',
  },
  '/pdf/duplicate-pages': {
    title: 'PDF पानं कॉपी (Duplicate) करा | Private Toolkit',
    description:
      'तुमच्या PDF मधील कोणत्याही पानाची एक किंवा जास्त कॉपी जोडा आणि नवीन PDF सेव्ह करा. सगळं काम थेट browser मध्ये, अपलोडशिवाय.',
  },
  '/pdf/reverse': {
    title: 'PDF पानं उलटी (Reverse) करा | Private Toolkit',
    description:
      'PDF मधील सर्व पानांचा क्रम उलटा करा जेणेकरून शेवटचे पान पहिले होईल. अपलोडशिवाय थेट browser मध्ये मोफत सेव्ह करा.',
  },
  '/pdf/page-tools': {
    title: 'PDF मध्ये रिकामी पानं व साइज बदला | Private Toolkit',
    description:
      'PDF मध्ये कुठेही रिकामी पानं जोडा किंवा सर्व पानं A4 अथवा Letter साइजमध्ये बदला. सगळं काम थेट browser मध्ये, अपलोडशिवाय.',
  },
  '/pdf/crop': {
    title: 'PDF क्रॉप करा – मार्जिन कापा | Private Toolkit',
    description:
      'लाइव्ह प्रिव्ह्यू पाहून PDF च्या पांढऱ्या कडा आणि मार्जिन क्रॉप करा. सर्व किंवा निवडलेल्या पानांवर लागू करा, अपलोडशिवाय.',
  },
  '/pdf/to-text': {
    title: 'PDF मधून text काढा (.txt) | Private Toolkit',
    description:
      'PDF मधून निवडता येणारे text काढा, लगेच कॉपी करा किंवा .txt file डाउनलोड करा. सगळं काम थेट browser मध्ये, अपलोडशिवाय.',
  },
  '/pdf/text-to-pdf': {
    title: 'Text मधून PDF बनवा (.txt) | Private Toolkit',
    description:
      'टाइप केलेले text किंवा .txt file मधून स्वच्छ A4 किंवा Letter PDF बनवा. फॉन्ट साइज व मार्जिन बदला, थेट browser मध्ये अपलोडशिवाय.',
  },
  '/pdf/metadata': {
    title: 'PDF माहिती पहा आणि काढा | Private Toolkit',
    description:
      'PDF मधील लपलेली Author, Title, Subject आणि तारीख अशी माहिती पहा व निवडलेले फील्ड काढा. थेट browser मध्ये, अपलोडशिवाय.',
  },
  '/pdf/compare': {
    title: 'दोन PDF ची तुलना करा (Compare) | Private Toolkit',
    description:
      'दोन PDF file ची पान-दर-पान तुलना करा, जोडलेला व काढलेला text पहा आणि एकत्र प्रिव्ह्यू तपासा. थेट browser मध्ये, अपलोडशिवाय.',
  },
  '/pdf/bookmarks': {
    title: 'PDF बुकमार्क (Outline) बदला | Private Toolkit',
    description:
      'PDF बुकमार्क पहा, मराठी किंवा हिंदीसह शीर्षक, पान नंबर व क्रम बदला आणि नवीन कॉपी सेव्ह करा. थेट browser मध्ये, अपलोडशिवाय.',
  },
  '/utilities/diff-checker': {
    title: 'Text तुलना टूल (Diff Checker) | Private Toolkit',
    description:
      'दोन text ची तुलना करा, जोडलेल्या व काढलेल्या ओळी व बदललेले शब्द पहा आणि case व whitespace पर्याय वापरा. थेट browser मध्ये.',
  },
  '/developer/base64': {
    title: 'Base64 एनकोड आणि डिकोड | Private Toolkit',
    description:
      'UTF-8 text (मराठी व हिंदीसह) आणि file/फोटो Base64 मध्ये बदला (URL-safe सह). लक्षात ठेवा: Base64 हे एन्क्रिप्शन नाही.',
  },
  '/developer/csv-json': {
    title: 'CSV ↔ JSON कन्व्हर्टर टूल | Private Toolkit',
    description:
      'CSV मधून JSON आणि JSON मधून CSV थेट browser मध्ये बदला. ऑटो डिलिमिटर, नेस्टेड फ्लॅटनिंग, टेबल प्रिव्ह्यू आणि डाउनलोड. अपलोडशिवाय.',
  },
  '/developer/jwt-decoder': {
    title: 'JWT डिकोडर (IST आणि UTC) | Private Toolkit',
    description:
      'JWT हेडर आणि पेलोड थेट browser मध्ये डिकोड करा आणि exp, iat, nbf वेळा IST व UTC मध्ये पहा. सिग्नेचर तपासलं जात नाही; टोकन गुप्त असतात.',
  },
  '/developer/uuid-ulid': {
    title: 'UUID v4 व ULID जनरेटर | Private Toolkit',
    description:
      'crypto.getRandomValues ने थेट browser मध्ये एकत्र 1 ते 500 RFC 4122 UUID v4 किंवा क्रमानुसार ULID बनवा. नेटवर्क कॉलशिवाय.',
  },
  '/developer/timestamp-converter': {
    title: 'Unix टाइमस्टॅम्प कन्व्हर्टर | Private Toolkit',
    description:
      'Unix टाइमस्टॅम्प (सेकंद किंवा मिलीसेकंद) IST, UTC व डिवाइस वेळेत बदला आणि पुन्हा टाइमस्टॅम्प काढा. नेटवर्क कॉलशिवाय.',
  },
};
