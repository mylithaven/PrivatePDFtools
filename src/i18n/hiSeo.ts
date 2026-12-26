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
};
