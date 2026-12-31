import type { LocaleSeoEntry } from '../seo';

export const hiSeoPagesAndGuides: Partial<Record<string, LocaleSeoEntry>> = {
  '/': {
    title: 'Private Toolkit – फ़्री, बिना अपलोड PDF और फ़ोटो टूल्स',
    description:
      'PDF और फ़ोटो को सीधे अपने ब्राउज़र में मर्ज, स्प्लिट, रोटेट, छोटा और एडिट करें। बिल्कुल फ़्री, आसान, बिना अपलोड और बिना अकाउंट के।',
  },
  '/smartdrop': {
    title: 'SmartDrop – फ़ाइल छोड़ें, टूल चुनें | Private Toolkit',
    description:
      'PDF, फ़ोटो, Word या ZIP फ़ाइल यहाँ छोड़ें और अपने browser में ही सही लोकल टूल चुनें। बिना अपलोड और बिना अकाउंट के सीधे डिवाइस पर प्रोसेस।',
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
      'मज़बूत पासवर्ड जनरेटर, SHA-256 जाँच, ट्रैकिंग लिंक सफ़ाई, पासवर्ड-आधारित फ़ाइल लॉक और ईमेल हेडर टूल — बिना अपलोड के।',
  },
  '/guides': {
    title: 'PDF और फ़ोटो गाइड्स | Private Toolkit',
    description:
      'बिना अपलोड किए browser में PDF छोटा करने, जोड़ने, फ़ोटो 50 KB बनाने और प्राइवेसी सुरक्षित रखने के आसान और ईमानदार गाइड।',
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
};
