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
};
