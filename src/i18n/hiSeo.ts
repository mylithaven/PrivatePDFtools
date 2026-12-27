import type { LocaleSeoEntry } from './seo';

// Per-route Hindi SEO metadata keyed by bare English path (e.g. '/', '/pdf/merge').
// Empty routes fall back to a unique Hindi-tagged title and description.
export const hiSeo: Partial<Record<string, LocaleSeoEntry>> = {
  '/': {
    title: 'Private Toolkit – फ़्री, बिना अपलोड PDF और फ़ोटो टूल्स',
    description:
      'PDF और फ़ोटो को सीधे अपने ब्राउज़र में मर्ज, स्प्लिट, रोटेट, छोटा और एडिट करें। बिल्कुल फ़्री, आसान, बिना अपलोड और बिना अकाउंट के।',
  },
  '/about': {
    title: 'हमारे बारे में | Private Toolkit',
    description:
      'Private Toolkit क्या है, ब्राउज़र में लोकल प्रोसेसिंग 3 आसान चरणों में कैसे काम करती है, क्या सपोर्ट नहीं है, और हमसे संपर्क कैसे करें।',
  },
  '/privacy': {
    title: 'प्राइवेसी और सीमाएँ | Private Toolkit',
    description:
      'जानें कि Private Toolkit बिना अपलोड और बिना अकाउंट के आपकी PDF और फ़ोटो को सीधे ब्राउज़र मेमोरी में कैसे प्रोसेस करता है, और इसकी सीमाएँ क्या हैं।',
  },
  '/pdf/merge': {
    title: 'PDF मर्ज करें – कई PDF जोड़ें | Private Toolkit',
    description:
      'दो या ज़्यादा PDF file को एक document में जोड़ें और सही क्रम में लगाएँ। सारा काम आपके browser में होता है, बिना upload के और फ़्री।',
  },
  '/pdf/split': {
    title: 'PDF स्प्लिट करें – पेज अलग करें | Private Toolkit',
    description:
      'किसी PDF के मनचाहे पेज अलग करें या हर पेज को अलग file में सेव करें। बिना upload के सीधे अपने browser में काम करें।',
  },
  '/pdf/compress': {
    title: 'PDF छोटा करें – साइज़ कम करें | Private Toolkit',
    description:
      'ईमेल या फ़ॉर्म के लिए बड़ी PDF file का साइज़ कम करें। पहले और बाद का साइज़ देखें। सारा काम आपके browser में, बिना upload के।',
  },
  '/convert/word-to-pdf': {
    title: 'Word से PDF बनाएँ (.docx) | Private Toolkit',
    description:
      '.docx Word file को सीधे अपने browser में PDF बनाएँ। हेडिंग, पैराग्राफ, लिस्ट, टेबल और फ़ोटो सपोर्ट होते हैं, बिना upload के।',
  },
  '/convert/pdf-to-word': {
    title: 'PDF से Word बनाएँ (.docx) | Private Toolkit',
    description:
      'PDF का text निकालकर .docx Word file में सेव करें। केवल text निकलता है, layout और फ़ोटो नहीं। बिना upload के browser में काम।',
  },
  '/pdf/ocr': {
    title: 'स्कैन PDF से text (OCR) | Private Toolkit',
    description:
      'स्कैन या फ़ोटो वाली PDF से English text पढ़ें और copy करें या .txt में सेव करें। पूरा काम आपके browser में, बिना upload के।',
  },
  '/image/compress': {
    title: 'फ़ोटो छोटा करें – साइज़ कम करें | Private Toolkit',
    description:
      'JPG और WebP फ़ोटो का साइज़ कम करें ताकि ईमेल और फ़ॉर्म में फ़िट हो। बिना upload के सीधे अपने browser में, बिल्कुल फ़्री।',
  },
  '/image/remove-background': {
    title: 'फ़ोटो का background हटाएँ – PNG | Private Toolkit',
    description:
      'लोगों और पोर्ट्रेट फ़ोटो का background हटाकर transparent PNG बनाएँ। पूरा काम आपके browser में होता है, बिना upload के।',
  },
  '/image/metadata': {
    title: 'फ़ोटो की location और EXIF हटाएँ | Private Toolkit',
    description:
      'शेयर करने से पहले फ़ोटो में छुपी GPS location और camera EXIF जानकारी देखें और हटाएँ। सारा काम आपके browser में, बिना upload के।',
  },
  '/qr/qr-generator': {
    title: 'QR कोड बनाएँ – फ़्री PNG | Private Toolkit',
    description:
      'किसी भी text या link से तुरंत QR कोड बनाएँ और PNG में डाउनलोड करें। साइज़ और रंग बदलें, बिना upload या tracking के।',
  },
  '/pdf/rotate': {
    title: 'PDF घुमाएँ – पेज सीधा करें | Private Toolkit',
    description:
      'टेढ़े या उल्टे PDF पेज को सीधे अपने browser में 90° या 180° घुमाकर सीधा करें। सारा काम बिना file upload के फ़्री होता है।',
  },
  '/pdf/lock': {
    title: 'PDF लॉक करें – पासवर्ड लगाएँ | Private Toolkit',
    description:
      'अपने PDF पर browser में ही 256-bit AES पासवर्ड लगाएँ। text सेलेक्ट करने योग्य रहता है। ध्यान रहे: भूला पासवर्ड रिकवर नहीं होता।',
  },
  '/pdf/to-images': {
    title: 'PDF से JPG, PNG फ़ोटो बनाएँ | Private Toolkit',
    description:
      'PDF के हर पेज को 72 से 300 DPI पर JPG, PNG या WebP फ़ोटो में बदलें। एक-एक फ़ोटो या ZIP डाउनलोड करें, सीधे browser में।',
  },
  '/pdf/images-to-pdf': {
    title: 'फ़ोटो से PDF बनाएँ (JPG, PNG) | Private Toolkit',
    description:
      'कई JPG, PNG या WebP फ़ोटो को जोड़कर एक A4, Letter या असली साइज़ की PDF file बनाएँ। क्रम बदलें और browser में ही सेव करें।',
  },
  '/image/resize': {
    title: 'फ़ोटो का साइज़ बदलें (Resize) | Private Toolkit',
    description:
      'फ़ॉर्म या सोशल मीडिया के लिए फ़ोटो की चौड़ाई, ऊँचाई (pixels) या प्रतिशत बदलें। एक साथ कई फ़ोटो रीसाइज़ करें, सीधे browser में।',
  },
  '/image/editor': {
    title: 'फ़ोटो क्रॉप और एडिट करें | Private Toolkit',
    description:
      'फ़ोटो को क्रॉप करें, घुमाएँ, पलटें और ब्राइटनेस, कॉन्ट्रास्ट या ब्लैक एंड वाइट बदलें। लाइव प्रीव्यू के साथ सीधे browser में।',
  },
  '/image/convert': {
    title: 'फ़ोटो फ़ॉर्मेट बदलें (JPG, PNG) | Private Toolkit',
    description:
      'JPG, PNG, WebP और BMP फ़ोटो को एक दूसरे फ़ॉर्मेट में बदलें। कई फ़ोटो एक साथ बदलें, बिना file upload के सीधे browser में।',
  },
  '/utilities/word-counter': {
    title: 'शब्द और अक्षर गिनें (Word Counter) | Private Toolkit',
    description:
      'शब्द, अक्षर, वाक्य गिनें, UPPER/lower/Title केस बदलें, फ़ालतू स्पेस हटाएँ और फ़ॉर्म की लिमिट जाँचें। पूरा काम सीधे browser में।',
  },
  '/developer/json-formatter': {
    title: 'JSON फ़ॉर्मेट और जाँच टूल | Private Toolkit',
    description:
      'JSON को साफ़ फ़ॉर्मेट करें, छोटा (minify) करें और सही लाइन-कॉलम के साथ गलती जाँचें। केवल JSON.parse से सीधे browser में चले।',
  },
  '/utilities/age-calculator': {
    title: 'उम्र कैलकुलेटर (साल, महीने, दिन) | Private Toolkit',
    description:
      'किसी भी तारीख तक अपनी सटीक उम्र साल, महीने और दिन में गिनें। परीक्षा या नौकरी फ़ॉर्म की उम्र जाँचें — हमेशा आधिकारिक नियम भी देखें।',
  },
  '/pdf/unlock': {
    title: 'PDF अनलॉक करें – पासवर्ड हटाएँ | Private Toolkit',
    description:
      'पासवर्ड वाली PDF file को अनलॉक कर बिना पासवर्ड के सेव करें। खुलने पर सही पासवर्ड डालें — सारा काम सीधे browser में, बिना upload के।',
  },
  '/pdf/sign': {
    title: 'PDF पर साइन करें – डिजिटल हस्ताक्षर | Private Toolkit',
    description:
      'अपनी PDF file पर साइन बनाएँ, टाइप करें या साइन फ़ोटो जोड़ें और सही जगह लगाएँ। बिना upload के सीधे browser में काम करें।',
  },
  '/pdf/delete-pages': {
    title: 'PDF पेज हटाएँ – फ़ालतू पेज निकालें | Private Toolkit',
    description:
      'किसी भी PDF file से गैर-ज़रूरी या खाली पेज चुनकर हटाएँ और नई PDF सेव करें। पूरा काम आपके browser में होता है, बिना file upload के।',
  },
  '/pdf/watermark': {
    title: 'PDF वॉटरमार्क और पेज नंबर जोड़ें | Private Toolkit',
    description:
      'अपनी PDF file के पेजों पर कस्टम text वॉटरमार्क और पेज नंबर जोड़ें। रंग, आकार और पारदर्शिता बदलें, सीधे browser में बिना upload के।',
  },
  '/pdf/hindi-ocr': {
    title: 'हिंदी PDF OCR – स्कैन PDF से text | Private Toolkit',
    description:
      'स्कैन या फ़ोटो वाली हिंदी PDF से text पढ़ें, copy करें या .txt file में सेव करें। देवनागरी OCR सीधे आपके browser में, बिना upload के।',
  },
  '/pdf/marathi-ocr': {
    title: 'मराठी PDF OCR – स्कैन PDF से text | Private Toolkit',
    description:
      'स्कैन या फ़ोटो वाली मराठी PDF से text पढ़ें, copy करें या .txt file में सेव करें। देवनागरी OCR सीधे आपके browser में, बिना upload के।',
  },
  '/image/ocr': {
    title: 'फ़ोटो से text निकालें (OCR) | Private Toolkit',
    description:
      'JPG या PNG फ़ोटो, स्क्रीनशॉट या रसीद से text पहचानें और copy करें या .txt file डाउनलोड करें। बिना upload के सीधे आपके browser में।',
  },
  '/image/blur': {
    title: 'फ़ोटो ब्लर या ब्लैकआउट करें | Private Toolkit',
    description:
      'शेयर करने से पहले फ़ोटो में चेहरा, नंबर या निजी जानकारी ब्लर, पिक्सेलेट या काले बॉक्स से ढकें। सारा काम सीधे browser में, बिना upload के।',
  },
  '/qr/upi-qr': {
    title: 'UPI QR कोड बनाएँ – फ़्री PNG | Private Toolkit',
    description:
      'दुकान या पर्सनल पेमेंट के लिए UPI ID और रकम से QR कोड बनाएँ। प्रिंट करने से पहले ₹1 का टेस्ट पेमेंट ज़रूर जाँचें — सीधे browser में।',
  },
  '/utilities/zip': {
    title: 'ZIP file बनाएँ और खोलें | Private Toolkit',
    description:
      'कई file को जोड़कर एक ZIP बनाएँ या किसी ZIP file से अंदर की फ़ाइलें निकालें। बिना server upload के सीधे आपके browser में।',
  },
  '/pdf': {
    title: 'PDF टूल्स – मर्ज, स्प्लिट, लॉक और OCR | Private Toolkit',
    description:
      'बिना अपलोड के अपने browser में PDF मर्ज, स्प्लिट, रोटेट, छोटा, लॉक, अनलॉक और OCR करें। सारा काम आपके डिवाइस पर फ़्री होता है।',
  },
  '/convert': {
    title: 'फ़ाइल कन्वर्ट – PDF, Word व फ़ोटो | Private Toolkit',
    description:
      'PDF, Word (.docx), Markdown, सादा text और फ़ोटो फ़ॉर्मेट बिना अपलोड किए browser में बदलें। English, हिन्दी व मराठी OCR भी शामिल।',
  },
  '/image': {
    title: 'फ़ोटो टूल्स – छोटा, रीसाइज़ व एडिट | Private Toolkit',
    description:
      'बिना अपलोड किए अपने browser में फ़ोटो छोटा करें, रीसाइज़, क्रॉप, कन्वर्ट, GPS हटाएँ, वॉटरमार्क और पासपोर्ट शीट बनाएँ।',
  },
  '/qr': {
    title: 'QR और बारकोड टूल्स – जनरेटर व स्कैनर | Private Toolkit',
    description:
      'लिंक, UPI पेमेंट, Wi-Fi और कॉन्टैक्ट के लिए PNG QR कोड व बारकोड बनाएँ या स्कैन करें — बिना अपलोड और बिना ट्रैकिंग के।',
  },
  '/utilities': {
    title: 'अन्य टूल्स – ZIP, शब्द व उम्र गिनती | Private Toolkit',
    description:
      'बिना अपलोड के browser में ZIP बनाएँ या खोलें, शब्द गिनें, उम्र निकालें और दो text की तुलना करें। बिल्कुल फ़्री और प्राइवेट।',
  },
  '/developer': {
    title: 'डेवलपर टूल्स – JSON, JWT व Base64 | Private Toolkit',
    description:
      'बिना नेटवर्क कॉल के browser में JWT डिकोड, UUID/ULID, Unix टाइमस्टैम्प, Base64, JSON फ़ॉर्मेट और CSV ↔ JSON कन्वर्ट करें।',
  },
  '/private': {
    title: 'प्राइवेसी टूल्स – पासवर्ड व File लॉक | Private Toolkit',
    description:
      'मजबूत पासवर्ड बनाएँ, SHA-256 जाँचें, ट्रैकिंग लिंक साफ़ करें, AES-256 से file लॉक करें और ईमेल हेडर देखें — बिना अपलोड के।',
  },
  '/guides': {
    title: 'PDF और फ़ोटो गाइड्स | Private Toolkit',
    description:
      'बिना अपलोड किए browser में PDF छोटा करने, जोड़ने, फ़ोटो 50 KB बनाने और प्राइवेसी सुरक्षित रखने के आसान और ईमानदार गाइड।',
  },
  '/image/heic-converter': {
    title: 'HEIC, AVIF और SVG से JPG/PNG | Private Toolkit',
    description:
      'iPhone HEIC/HEIF फ़ोटो, AVIF इमेज और SVG को बिना अपलोड के browser में JPG या PNG में बदलें। बैच ZIP डाउनलोड और लोकल डिकोडर।',
  },
  '/guides/reduce-photo-size-to-50kb': {
    title: 'फ़ोटो का साइज़ 50 KB से कम कैसे करें | Private Toolkit',
    description:
      'Online form के लिए फ़ोटो का साइज़ 50 KB से कम कैसे करें — बिना upload किए सीधे phone या computer पर। आसान चरण और ज़रूरी सीमाएँ।',
  },
  '/guides/reduce-pdf-under-200kb': {
    title: 'PDF का साइज़ 200 KB से कम कैसे करें | Private Toolkit',
    description:
      'निजी दस्तावेज़ बिना upload किए अपने browser में ही PDF का साइज़ 200 KB से कम कैसे करें। आसान चरण और ज़रूरी सीमाएँ।',
  },
  '/guides/join-pdfs-for-job-application': {
    title: 'जॉब एप्लिकेशन के लिए PDF कैसे जोड़ें | Private Toolkit',
    description:
      'Resume, cover letter और certificates को बिना upload किए phone या computer पर एक PDF में कैसे जोड़ें। आसान चरण और ज़रूरी बातें।',
  },
  '/guides/compress-pdf-privately': {
    title: 'PDF को बिना अपलोड किए छोटा करें | Private Toolkit',
    description:
      'बिना upload किए सीधे अपने browser में बड़ी PDF का साइज़ कम करें। जानें कि कंप्रेस कैसे काम करता है, क्या बदलता है, और इसे कब इस्तेमाल करें।',
  },
  '/guides/is-it-safe-to-use-online-pdf-tools': {
    title: 'क्या Online PDF टूल सुरक्षित हैं? | Private Toolkit',
    description:
      'Upload वाले PDF टूल और browser-local टूल में प्राइवेसी का अंतर समझें, और जानें कि किसी भी साइट को खुद एक मिनट में कैसे जाँचें।',
  },
  '/guides/resize-signature-image-exam-forms': {
    title: 'एग्जाम फॉर्म के लिए साइन रीसाइज़ करें | Private Toolkit',
    description:
      'बिना upload किए browser में ही एग्जाम फॉर्म के लिए साइन की फ़ोटो को सही pixels और JPG में रीसाइज़ करें। आसान चरण और ज़रूरी सीमाएँ।',
  },
  '/guides/hindi-ocr-pdf-and-images': {
    title: 'स्कैन PDF व फ़ोटो से हिंदी text निकालें | Private Toolkit',
    description:
      'बिना file upload किए सीधे अपने browser में स्कैन PDF, नोटिस और फ़ोटो से देवनागरी हिंदी text निकालें। आसान चरण और ऑफ़लाइन कैश जानकारी।',
  },
  '/guides/marathi-ocr-pdf-and-images': {
    title: 'स्कैन PDF व फ़ोटो से मराठी text निकालें | Private Toolkit',
    description:
      'बिना file upload किए सीधे अपने browser में स्कैन PDF, परिपत्र और फ़ोटो से देवनागरी मराठी text निकालें। आसान चरण और सीमाएँ।',
  },
  '/guides/merge-pdfs-without-uploading': {
    title: 'बिना अपलोड किए PDF कैसे जोड़ें | Private Toolkit',
    description:
      'बिना किसी server पर upload किए सीधे अपने browser में कई PDF फ़ाइलें जोड़ें। आसान चरण, प्राइवेसी जाँच और व्यावहारिक सीमाएँ।',
  },
  '/guides/remove-photo-location-gps': {
    title: 'फ़ोटो की GPS लोकेशन कैसे हटाएँ | Private Toolkit',
    description:
      'ऑनलाइन शेयर करने से पहले सीधे browser में फ़ोटो से छुपी GPS लोकेशन और कैमरा EXIF जानकारी देखें और हटाएँ। बिना upload के।',
  },
  '/guides/convert-word-to-pdf-offline': {
    title: 'Word को PDF में ऑफ़लाइन बदलें | Private Toolkit',
    description:
      'बिना upload किए सीधे browser में .docx Word फ़ाइलों को PDF बनाएँ। जानें कि कौन-सा लेआउट सही रहता है और कहाँ अंतर आ सकता है।',
  },
  '/guides/remove-background-from-photo': {
    title: 'फ़ोटो का बैकग्राउंड लोकल हटाएँ | Private Toolkit',
    description:
      'लोकल कैश्ड AI मॉडल से सीधे browser में पोर्ट्रेट फ़ोटो का बैकग्राउंड हटाएँ। बिना upload, साफ़ साइज़ जानकारी और ईमानदार सीमाएँ।',
  },
  '/guides/create-and-scan-qr-codes-privately': {
    title: 'निजी तौर पर QR कोड बनाएँ व स्कैन करें | Private Toolkit',
    description:
      'बिना ट्रैकिंग रीडायरेक्ट वाले PNG QR कोड बनाएँ और सीधे अपने डिवाइस पर फ़ोटो या कैमरे से QR कोड स्कैन करें।',
  },
  '/pdf/redact': {
    title: 'PDF रिडैक्ट करें – काला बॉक्स | Private Toolkit',
    description:
      'सीधे browser में PDF पेजों पर काले बॉक्स बनाएँ। सेव करते समय हर पेज image बनता है ताकि छुपा text और shared डेटा न रह जाए।',
  },
  '/pdf/editor': {
    title: 'PDF पेज एडिटर – हटाएँ, घुमाएँ | Private Toolkit',
    description:
      'एक ही जगह PDF के पेज हटाएँ, घुमाएँ, कॉपी करें, उलटें और सही क्रम में लगाएँ। सारा काम आपके browser में होता है, बिना file upload के।',
  },
  '/image/id-card-merger': {
    title: 'ID कार्ड मर्जर (आगे-पीछे A4) | Private Toolkit',
    description:
      'Aadhaar, लाइसेंस या वोटर ID का आगे-पीछे एक A4 पेज पर सजाएँ (असली 85.6 × 54 mm या फ़िट), कारण-तारीख लिखकर PDF या PNG डाउनलोड करें।',
  },
  '/image/passport-photo-sheet': {
    title: 'पासपोर्ट फ़ोटो शीट मेकर (300 DPI) | Private Toolkit',
    description:
      'फ़ोटो को 35×45 mm या 2×2 inch में क्रॉप कर 4×6 या A4 शीट पर 300 DPI में 6, 8 या 12 कॉपी सजाएँ और कट लाइन के साथ PDF या PNG सेव करें।',
  },
  '/image/watermark': {
    title: 'फ़ोटो पर वॉटरमार्क (Text व लोगो) | Private Toolkit',
    description:
      'एक या कई फ़ोटो पर text या लोगो वॉटरमार्क लगाएँ, जगह, साइज़, पारदर्शिता व घुमाव बदलें और एक फ़ाइल या ZIP डाउनलोड करें — बिना upload के।',
  },
  '/image/screenshot-splitter': {
    title: 'स्क्रीनशॉट स्प्लिटर (ZIP/PDF) | Private Toolkit',
    description:
      'लंबे स्क्रीनशॉट या चौड़ी फ़ोटो को बराबर हिस्सों या पिक्सल ऊँचाई में काटें और सीधे browser से PNG/JPG का ZIP या मल्टी-पेज A4 PDF सेव करें।',
  },
  '/qr/qr-reader': {
    title: 'QR कोड रीडर व स्कैनर – फ़्री | Private Toolkit',
    description:
      'अपलोड की गई फ़ोटो या डिवाइस कैमरे से QR कोड सीधे browser में स्कैन करें (BarcodeDetector API से)। आपकी तस्वीर या वीडियो कहीं upload नहीं होता।',
  },
  '/qr/wifi-qr': {
    title: 'Wi-Fi QR कोड बनाएँ – फ़्री | Private Toolkit',
    description:
      'अपने Wi-Fi नाम, सुरक्षा प्रकार और पासवर्ड से डाउनलोड करने लायक PNG Wi-Fi QR कोड बनाएँ। पासवर्ड डिवाइस से बाहर नहीं जाता।',
  },
  '/qr/contact-qr': {
    title: 'कॉन्टैक्ट (vCard) QR कोड बनाएँ | Private Toolkit',
    description:
      'नाम, फ़ोन, ईमेल और पते के साथ मानक vCard 3.0 कॉन्टैक्ट QR कोड (PNG) सीधे browser में बनाएँ। कोई upload या tracking नहीं।',
  },
  '/qr/barcode-generator': {
    title: 'बारकोड जनरेटर (EAN/Code 128) | Private Toolkit',
    description:
      'चेक-डिजिट जाँच के साथ Code 128 और EAN-13 बारकोड बनाएँ व PNG/SVG डाउनलोड करें। इससे पंजीकृत GS1 प्रोडक्ट नंबर नहीं मिलता।',
  },
  '/private/password-generator': {
    title: 'पासवर्ड व पासफ़्रेज़ जनरेटर | Private Toolkit',
    description:
      'crypto.getRandomValues से सीधे browser मेमोरी में मज़बूत रैंडम पासवर्ड या पासफ़्रेज़ बनाएँ। कोई पासवर्ड सेव, लॉग या कहीं भेजा नहीं जाता।',
  },
  '/private/sha256': {
    title: 'SHA-256 हैश व दो फ़ाइल तुलना | Private Toolkit',
    description:
      'सीधे browser में file या text का SHA-256 हैश निकालें, दो फ़ाइलों की तुलना करें (एक जैसी या अलग) या सही हैश से मिलान जाँचें। कोई upload नहीं।',
  },
  '/private/clean-url': {
    title: 'लिंक साफ़ करें (Tracking हटाएँ) | Private Toolkit',
    description:
      'लिंक को बिना खोले utm_*, fbclid, gclid, msclkid व igshid जैसे ट्रैकिंग हिस्से सीधे browser में टेक्स्ट की तरह हटाएँ। शॉर्ट लिंक सपोर्ट नहीं।',
  },
  '/private/lock-file': {
    title: 'फ़ाइल व टेक्स्ट लॉक (AES-256) | Private Toolkit',
    description:
      'AES-256-GCM और 600,000 PBKDF2-SHA256 राउंड से कोई भी file या टेक्स्ट browser में लॉक व अनलॉक करें। कोई upload या पासवर्ड स्टोरेज नहीं।',
  },
  '/private/email-header': {
    title: 'ईमेल हेडर जाँच टूल (.eml) | Private Toolkit',
    description:
      'पेस्ट किए ईमेल हेडर या .eml file में Received हॉप्स (क्रम से), From/Reply-To/Return-Path और दर्ज SPF/DKIM/DMARC नतीजे देखें — बिना upload के।',
  },
  '/convert/markdown-to-pdf': {
    title: 'Markdown से PDF (.md) – फ़्री | Private Toolkit',
    description:
      'Markdown पेस्ट करें या .md file चुनें, लाइव प्रीव्यू देखें और बिना upload के सीधे browser में PDF डाउनलोड करें। लिंक व कोड ब्लॉक सपोर्ट।',
  },
  '/image/hindi-ocr': {
    title: 'हिंदी फ़ोटो से text निकालें (OCR) | Private Toolkit',
    description:
      'फ़ोटो, स्क्रीनशॉट या स्कैन से हिंदी (देवनागरी) text निकालें, कॉपी करें या .txt file डाउनलोड करें। बिना upload के सीधे आपके browser में।',
  },
  '/image/marathi-ocr': {
    title: 'मराठी फ़ोटो से text निकालें (OCR) | Private Toolkit',
    description:
      'फ़ोटो, स्क्रीनशॉट या स्कैन से मराठी (देवनागरी) text निकालें, कॉपी करें या .txt file डाउनलोड करें। बिना upload के सीधे आपके browser में।',
  },
  '/image/favicon': {
    title: 'फ़ेविकॉन जनरेटर (PNG व ZIP) | Private Toolkit',
    description:
      'एक लोगो या फ़ोटो से 16, 32, 180, 192 और 512 px के PNG फ़ेविकॉन बनाएँ, ZIP डाउनलोड करें और तैयार HTML कोड कॉपी करें — बिना upload के।',
  },
  '/pdf/extract': {
    title: 'PDF से पेज निकालें (Extract) | Private Toolkit',
    description:
      'प्रीव्यू देखकर अपनी पसंद के PDF पेज चुनें और एक नई PDF या अलग ZIP file में सेव करें। सारा काम सीधे browser में, बिना upload के।',
  },
  '/pdf/reorder': {
    title: 'PDF पेज का क्रम बदलें | Private Toolkit',
    description:
      'PDF पेजों को खींचकर या तीर बटन से मनचाहे क्रम में लगाएँ और नई file सेव करें। पूरा काम बिना file upload के सीधे browser में।',
  },
  '/pdf/duplicate-pages': {
    title: 'PDF पेज कॉपी (Duplicate) करें | Private Toolkit',
    description:
      'अपनी PDF के किसी भी पेज की एक या ज़्यादा कॉपी जोड़ें और नई PDF सेव करें। पूरा काम सीधे आपके browser में, बिना upload के।',
  },
  '/pdf/reverse': {
    title: 'PDF पेज उल्टा (Reverse) करें | Private Toolkit',
    description:
      'PDF के सभी पेजों का क्रम उल्टा करें ताकि आखिरी पेज पहले नंबर पर आ जाए। बिना file upload के सीधे browser में फ़्री सेव करें।',
  },
  '/pdf/page-tools': {
    title: 'PDF में खाली पेज व साइज़ बदलें | Private Toolkit',
    description:
      'PDF में कहीं भी खाली पेज जोड़ें या सभी पेजों को A4 अथवा Letter साइज़ में बदलें। सारा काम सीधे browser में, बिना upload के।',
  },
  '/pdf/crop': {
    title: 'PDF क्रॉप करें – मार्जिन काटें | Private Toolkit',
    description:
      'लाइव प्रीव्यू देखकर PDF के सफ़ेद किनारे और मार्जिन क्रॉप करें। सभी पेज या चुने पेज पर लागू करें, सीधे browser में बिना upload के।',
  },
  '/pdf/to-text': {
    title: 'PDF से text निकालें (.txt) | Private Toolkit',
    description:
      'PDF का सेलेक्ट होने वाला text निकालें, तुरंत कॉपी करें या .txt file डाउनलोड करें। सारा काम सीधे browser में, बिना upload के।',
  },
  '/pdf/text-to-pdf': {
    title: 'Text से PDF बनाएँ (.txt) | Private Toolkit',
    description:
      'लिखा हुआ text या .txt file से साफ़ A4 या Letter PDF बनाएँ। फ़ॉन्ट साइज़ व मार्जिन बदलें, सीधे browser में बिना upload के।',
  },
  '/pdf/metadata': {
    title: 'PDF जानकारी देखें व हटाएँ | Private Toolkit',
    description:
      'PDF में छुपी Author, Title, Subject और तारीख जैसी जानकारी देखें और चुने हुए फ़ील्ड साफ़ करें। सीधे browser में, बिना upload के।',
  },
  '/pdf/compare': {
    title: 'दो PDF की तुलना करें (Compare) | Private Toolkit',
    description:
      'दो PDF file की पेज दर पेज तुलना करें, जोड़े व हटाए text देखें और साथ-साथ प्रीव्यू जांचें। सीधे browser में, बिना upload के।',
  },
  '/pdf/bookmarks': {
    title: 'PDF बुकमार्क (Outline) बदलें | Private Toolkit',
    description:
      'PDF बुकमार्क देखें, हिन्दी या मराठी सहित शीर्षक, पेज नंबर व क्रम बदलें और नई कॉपी सेव करें। सीधे browser में, बिना upload के।',
  },
  '/utilities/diff-checker': {
    title: 'Text तुलना टूल (Diff Checker) | Private Toolkit',
    description:
      'दो text की तुलना करें, जोड़े और हटाए गए शब्द व लाइन देखें, और ignore-case व whitespace विकल्प चुनें। सीधे browser में, बिना upload के।',
  },
  '/developer/base64': {
    title: 'Base64 एनकोड और डिकोड | Private Toolkit',
    description:
      'UTF-8 text (हिन्दी व मराठी सहित) और फ़ाइल/फ़ोटो को Base64 में बदलें (URL-safe सहित)। ध्यान दें: Base64 एन्क्रिप्शन नहीं है।',
  },
  '/developer/csv-json': {
    title: 'CSV ↔ JSON कन्वर्टर टूल | Private Toolkit',
    description:
      'CSV को JSON और JSON को CSV में सीधे browser में बदलें। ऑटो डिलिमिटर, नेस्टेड फ़्लैटनिंग, टेबल प्रीव्यू और डाउनलोड। बिना upload के।',
  },
  '/developer/jwt-decoder': {
    title: 'JWT डिकोडर (IST और UTC) | Private Toolkit',
    description:
      'JWT हेडर और पेलोड सीधे browser में डिकोड करें और exp, iat, nbf समय IST व UTC में देखें। यह सिग्नेचर जाँचता नहीं है; टोकन गोपनीय हैं।',
  },
  '/developer/uuid-ulid': {
    title: 'UUID v4 व ULID जनरेटर | Private Toolkit',
    description:
      'crypto.getRandomValues से सीधे browser में एक साथ 1 से 500 RFC 4122 UUID v4 या क्रमबद्ध ULID बनाएँ। बिना नेटवर्क कॉल के।',
  },
  '/developer/timestamp-converter': {
    title: 'Unix टाइमस्टैम्प कन्वर्टर | Private Toolkit',
    description:
      'Unix टाइमस्टैम्प (सेकंड या मिलीसेकंड) को IST, UTC व डिवाइस समय में बदलें और वापस टाइमस्टैम्प पाएँ। बिना नेटवर्क कॉल के।',
  },
};
