import type { LocalizedToolSummaryPair } from './types';

export const IMAGE_HUB_TOOL_LABELS: Record<string, LocalizedToolSummaryPair> = {
  // Image Tools
  '/image/compress': {
    hi: {
      title: 'फ़ोटो छोटा करें (Compress)',
      description: 'ईमेल, फ़ॉर्म या KB लिमिट के लिए JPG और WebP का साइज़ कम करें।',
    },
    mr: {
      title: 'फोटो साइज कमी करा (Compress)',
      description: 'ईमेल, फॉर्म किंवा KB मर्यादेसाठी JPG आणि WebP चा साइज लहान करा.',
    },
  },
  '/image/resize': {
    hi: {
      title: 'फ़ोटो रीसाइज़ करें',
      description: 'फ़ॉर्म या सोशल मीडिया के लिए फ़ोटो की चौड़ाई और ऊँचाई बदलें।',
    },
    mr: {
      title: 'फोटो रिसाइज करा',
      description: 'फॉर्म किंवा सोशल मीडियासाठी फोटोची रुंदी आणि उंची बदला.',
    },
  },
  '/image/convert': {
    hi: {
      title: 'फ़ोटो फ़ॉर्मेट बदलें',
      description: 'JPG, PNG, WebP और BMP फ़ोटो को एक-दूसरे फ़ॉर्मेट में बदलें।',
    },
    mr: {
      title: 'फोटो फॉरमॅट बदला',
      description: 'JPG, PNG, WebP आणि BMP फोटो एकमेकांच्या फॉरमॅटमध्ये बदला.',
    },
  },
  '/image/heic-converter': {
    hi: {
      title: 'HEIC, AVIF और SVG से JPG/PNG',
      description: 'iPhone HEIC, AVIF और SVG फ़ाइलों को ब्राउज़र में ही JPG या PNG में बदलें।',
    },
    mr: {
      title: 'HEIC, AVIF आणि SVG चे JPG/PNG',
      description: 'iPhone HEIC, AVIF आणि SVG फाइल ब्राउझरमध्येच JPG किंवा PNG मध्ये बदला.',
    },
  },
  '/image/editor': {
    hi: {
      title: 'फ़ोटो क्रॉप और एडिट करें',
      description: 'फ़ोटो क्रॉप करें, घुमाएँ, पलटें और ब्राइटनेस या कॉन्ट्रास्ट बदलें।',
    },
    mr: {
      title: 'फोटो क्रॉप आणि एडिट करा',
      description: 'फोटो क्रॉप करा, फिरवा, उलटवा आणि ब्राइटनेस किंवा कॉन्ट्रास्ट बदला.',
    },
  },
  '/image/watermark': {
    hi: {
      title: 'फ़ोटो पर वॉटरमार्क लगाएँ',
      description: 'एक या कई फ़ोटो पर text या लोगो वॉटरमार्क लगाकर ZIP डाउनलोड करें।',
    },
    mr: {
      title: 'फोटोवर वॉटरमार्क लावा',
      description: 'एक किंवा अनेक फोटोवर text किंवा लोगो वॉटरमार्क लावून ZIP डाउनलोड करा.',
    },
  },
  '/image/favicon': {
    hi: {
      title: 'Favicon जनरेटर',
      description: '16 से 512 px के PNG favicon और HTML कोड ZIP में बनाएँ।',
    },
    mr: {
      title: 'Favicon जनरेटर',
      description: '16 ते 512 px चे PNG favicon आणि HTML कोड ZIP मध्ये बनवा.',
    },
  },
  '/image/id-card-merger': {
    hi: {
      title: 'ID कार्ड मर्जर (A4)',
      description: 'Aadhaar या लाइसेंस का आगे-पीछे एक A4 पेज पर PDF या PNG बनाएँ।',
    },
    mr: {
      title: 'ID कार्ड मर्जर (A4)',
      description: 'Aadhaar किंवा लायसन्सची दोन्ही बाजू एका A4 पानावर PDF किंवा PNG बनवा.',
    },
  },
  '/image/passport-photo-sheet': {
    hi: {
      title: 'पासपोर्ट फ़ोटो शीट',
      description: '300 DPI पर 4×6 या A4 शीट पर 6, 8 या 12 पासपोर्ट फ़ोटो सजाएँ।',
    },
    mr: {
      title: 'पासपोर्ट फोटो शीट',
      description: '300 DPI वर 4×6 किंवा A4 शीटवर 6, 8 किंवा 12 पासपोर्ट फोटो लावा.',
    },
  },
  '/image/screenshot-splitter': {
    hi: {
      title: 'स्क्रीनशॉट स्प्लिटर',
      description: 'लंबे स्क्रीनशॉट को बराबर हिस्सों में काटकर ZIP या A4 PDF बनाएँ।',
    },
    mr: {
      title: 'स्क्रीनशॉट स्प्लिटर',
      description: 'लांब स्क्रीनशॉटचे समान भाग करून ZIP किंवा A4 PDF बनवा.',
    },
  },
  '/image/remove-background': {
    hi: {
      title: 'बैकग्राउंड हटाएँ (AI)',
      description: 'पोर्ट्रेट फ़ोटो का बैकग्राउंड हटाकर transparent PNG बनाएँ।',
    },
    mr: {
      title: 'बॅकग्राउंड काढा (AI)',
      description: 'पोर्ट्रेट फोटोचा बॅकग्राउंड काढून transparent PNG बनवा.',
    },
  },
  '/image/metadata': {
    hi: {
      title: 'फ़ोटो की location और EXIF हटाएँ',
      description: 'फ़ोटो में छुपी GPS लोकेशन और कैमरा जानकारी देखें और हटाएँ।',
    },
    mr: {
      title: 'फोटोची location आणि EXIF काढा',
      description: 'फोटोमध्ये लपलेली GPS लोकेशन आणि कॅमेऱ्याची माहिती पहा आणि काढा.',
    },
  },
  '/image/blur': {
    hi: {
      title: 'फ़ोटो ब्लर या काला करें',
      description: 'चेहरा, नंबर या निजी जानकारी ब्लर, पिक्सेलेट या काले बॉक्स से ढकें।',
    },
    mr: {
      title: 'फोटो ब्लर किंवा काळा करा',
      description: 'चेहरा, नंबर किंवा खाजगी माहिती ब्लर, पिक्सेलेट किंवा काळ्या बॉक्सने झाका.',
    },
  },
  '/image/ocr': {
    hi: {
      title: 'फ़ोटो से English text (OCR)',
      description: 'स्क्रीनशॉट, रसीद या फ़ोटो से English text कॉपी करें।',
    },
    mr: {
      title: 'फोटोमधून English text (OCR)',
      description: 'स्क्रीनशॉट, पावती किंवा फोटोमधील English text कॉपी करा.',
    },
  },
  '/image/hindi-ocr': {
    hi: {
      title: 'हिन्दी फ़ोटो OCR',
      description: 'फ़ोटो, स्कैन या स्क्रीनशॉट से हिन्दी (देवनागरी) text निकालें।',
    },
    mr: {
      title: 'हिंदी फोटो OCR',
      description: 'फोटो, स्कॅन किंवा स्क्रीनशॉटमधून हिंदी (देवनागरी) text काढा.',
    },
  },
  '/image/marathi-ocr': {
    hi: {
      title: 'मराठी फ़ोटो OCR',
      description: 'फ़ोटो, स्कैन या स्क्रीनशॉट से मराठी (देवनागरी) text निकालें।',
    },
    mr: {
      title: 'मराठी फोटो OCR',
      description: 'फोटो, स्कॅन किंवा स्क्रीनशॉटमधून मराठी (देवनागरी) text काढा.',
    },
  },
};
