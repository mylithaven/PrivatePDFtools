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
};
