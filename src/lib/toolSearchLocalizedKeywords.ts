import type { Locale } from '../i18n/seo';
import type { StaticPageSeoMeta } from '../routeMeta';

export const POPULAR_SEARCH_EXAMPLES_BY_LOCALE: Record<Locale, readonly string[]> = {
  en: ['Rotate PDF', '50 KB photo', 'Word to PDF', 'Sign PDF', 'Remove background', 'QR code'],
  hi: ['PDF घुमाएँ', '50 KB फ़ोटो', 'Word से PDF', 'PDF साइन', 'बैकग्राउंड हटाएँ', 'QR कोड'],
  mr: ['PDF फिरवा', '50 KB फोटो', 'Word मधून PDF', 'PDF सही', 'बॅकग्राउंड काढा', 'QR कोड'],
};

export const LOCALIZED_FILLER_WORDS = new Set([
  // Hindi
  'के',
  'की',
  'को',
  'का',
  'में',
  'से',
  'पर',
  'और',
  'या',
  'करें',
  'करना',
  'कैसे',
  'है',
  'हैं',
  'होता',
  'एक',
  'बिना',
  'अपने',
  'चाहिए',
  // Marathi
  'चा',
  'ची',
  'चे',
  'च्या',
  'मध्ये',
  'मधून',
  'वरून',
  'वर',
  'आणि',
  'किंवा',
  'करा',
  'करणे',
  'कसे',
  'कसा',
  'कशी',
  'कशा',
  'ते',
  'साठी',
  // Transliterated Hindi/Marathi
  'kaise',
  'kare',
  'karna',
  'kase',
  'karava',
  'karave',
  'sathi',
  'ani',
  'peksha',
]);

export const LOCALIZED_EVERYDAY_SYNONYMS: Record<string, string[]> = {
  // Compress / Shrink / Resize
  छोटा: ['compress', 'smaller', 'shrink', 'resize', 'कम', 'लहान'],
  कम: ['compress', 'smaller', 'shrink', 'कमी'],
  लहान: ['compress', 'smaller', 'shrink', 'resize', 'कमी', 'छोटा'],
  कमी: ['compress', 'smaller', 'shrink', 'लहान'],
  chota: ['compress', 'smaller', 'shrink'],
  kami: ['compress', 'smaller', 'shrink'],
  // Rotate
  घुमाएँ: ['rotate', 'turn', 'रोटेट', 'फिरवा'],
  रोटेट: ['rotate', 'घुमाएँ', 'फिरवा'],
  फिरवा: ['rotate', 'turn', 'रोटेट', 'घुमाएँ'],
  ghuma: ['rotate'],
  phirva: ['rotate'],
  // Delete / Remove / Erase
  हटाएँ: ['delete', 'remove', 'strip', 'clear', 'काढा'],
  काढा: ['delete', 'remove', 'strip', 'clear', 'extract', 'हटाएँ'],
  निकालें: ['extract', 'delete', 'remove'],
  // Merge / Split
  जोड़ें: ['merge', 'combine', 'join', 'मर्ज', 'जोडा'],
  मर्ज: ['merge', 'combine', 'जोड़ें', 'जोडा'],
  जोडा: ['merge', 'combine', 'join', 'जोड़ें', 'मर्ज'],
  jodo: ['merge', 'join'],
  स्प्लिट: ['split', 'बाँटें', 'वेगळी'],
  वेगळी: ['split', 'स्प्लिट'],
  बाँटें: ['split', 'स्प्लिट'],
  // Convert
  बदलें: ['convert', 'कन्वर्ट'],
  बदला: ['convert', 'कन्व्हर्ट'],
  कन्वर्ट: ['convert', 'बदलें'],
  कन्व्हर्ट: ['convert', 'बदला'],
  // Photo / Image
  फ़ोटो: ['photo', 'image', 'jpg', 'png', 'फोटो'],
  फोटो: ['photo', 'image', 'jpg', 'png', 'फ़ोटो'],
  // Sign / Signature
  साइन: ['sign', 'signature', 'हस्ताक्षर', 'सही'],
  हस्ताक्षर: ['signature', 'sign', 'साइन', 'सही'],
  सही: ['signature', 'sign', 'साइन', 'हस्ताक्षर'],
  // Background removal
  बैकग्राउंड: ['background', 'remove background', 'cutout', 'transparent', 'बॅकग्राउंड'],
  बॅकग्राउंड: ['background', 'remove background', 'cutout', 'transparent', 'बैकग्राउंड'],
  // Password / Lock / Unlock
  पासवर्ड: ['password', 'lock', 'unlock', 'encrypt'],
  लॉक: ['lock', 'encrypt', 'protect', 'password'],
  अनलॉक: ['unlock', 'decrypt', 'password'],
  // QR & Guides & Privacy
  कोड: ['code', 'qr', 'barcode'],
  प्राइवेसी: ['privacy', 'private', 'safe', 'प्रायव्हसी'],
  प्रायव्हसी: ['privacy', 'private', 'safe', 'प्राइवेसी'],
  गाइड: ['guide', 'guides', 'how to'],
  गाइड्स: ['guide', 'guides', 'how to'],
  पासपोर्ट: ['passport', 'passport photo'],
  आधार: ['aadhaar', 'id card', 'redact', 'blur'],
  मार्कशीट: ['marksheet', '200 kb', 'compress', 'merge'],
  गुणपत्रिका: ['marksheet', '200 kb', 'compress', 'merge'],
  बुकमार्क: ['bookmarks', 'outline'],
};

export const LOCALIZED_EXTRA_TOOL_KEYWORDS: Partial<Record<string, string[]>> = {
  '/pdf/merge': ['pdf जोड़ें', 'pdf मर्ज', 'pdf जोडा', 'pdf jodo', 'दो pdf एक करें'],
  '/pdf/split': ['pdf बाँटें', 'pdf वेगळी करा', 'पेज अलग करें'],
  '/pdf/rotate': ['pdf घुमाएँ', 'pdf फिरवा', 'पेज सीधा करें'],
  '/pdf/compress': ['pdf छोटा करें', 'pdf लहान करा', '200 kb', '200kb', 'मार्कशीट', 'गुणपत्रिका'],
  '/pdf/sign': ['pdf साइन', 'pdf पर साइन', 'pdf सही', 'pdf वर सही', 'हस्ताक्षर'],
  '/pdf/redact': ['काला करें', 'काळा करा', 'आधार छिपाएँ', 'माहिती लपवा'],
  '/pdf/lock': ['pdf लॉक', 'पासवर्ड लगाएँ', 'पासवर्ड लावा'],
  '/pdf/unlock': ['pdf अनलॉक', 'पासवर्ड हटाएँ', 'पासवर्ड काढा'],
  '/convert/word-to-pdf': ['word से pdf', 'word मधून pdf', 'word ते pdf', 'docx से pdf'],
  '/convert/pdf-to-word': ['pdf से word', 'pdf मधून word', 'pdf ते word'],
  '/image/compress': ['50 kb फ़ोटो', '50 kb फोटो', 'फ़ोटो छोटा', 'फोटो लहान', 'फोटो साइज कमी', '50kb'],
  '/image/resize': ['हस्ताक्षर रीसाइज़', 'सही रिसाइज', 'फ़ोटो आकार', 'फोटो साइज'],
  '/image/remove-background': ['बैकग्राउंड हटाएँ', 'बॅकग्राउंड काढा', 'background हटाएँ', 'background काढा'],
  '/image/heic-converter': ['heic से jpg', 'heic ते jpg', 'iphone फ़ोटो', 'iphone फोटो'],
  '/image/id-card-merger': ['आधार कार्ड जोड़ें', 'आधार कार्ड जोडा', 'id कार्ड'],
  '/image/passport-photo-sheet': ['पासपोर्ट फ़ोटो शीट', 'पासपोर्ट फोटो शीट'],
  '/qr/qr-generator': ['qr कोड बनाएँ', 'qr कोड बनवा', 'qr कोड'],
  '/qr/upi-qr': ['upi qr कोड', 'पेमेंट qr', 'पैसे qr'],
  '/qr/qr-reader': ['qr कोड स्कैन', 'qr स्कॅन'],
  '/private/password-generator': ['मजबूत पासवर्ड', 'पासवर्ड जनरेटर'],
  '/private/lock-file': ['फ़ाइल लॉक', 'फाइल लॉक', 'एन्क्रिप्ट'],
};

export const LOCALIZED_GUIDE_PAGE_KEYWORDS: readonly string[] = [
  'गाइड',
  'गाइड्स',
  'मदद',
  'जानकारी',
  'माहिती',
];

export const LOCALIZED_STATIC_PAGE_OVERRIDES: Partial<
  Record<
    StaticPageSeoMeta['path'],
    Partial<Record<Exclude<Locale, 'en'>, { title: string; description: string }>>
  >
> = {
  '/guides': {
    hi: {
      title: 'गाइड्स',
      description:
        'अपने browser में PDF और फ़ोटो पर सुरक्षित काम करने के आसान और ईमानदार गाइड — क्या अच्छे से काम करता है और कहाँ सीमाएँ हैं।',
    },
    mr: {
      title: 'गाइड्स',
      description:
        'तुमच्या browser मध्ये PDF आणि फोटोवर सुरक्षित काम करण्याचे सोपे आणि खरे गाइड — काय चांगले चालते आणि मर्यादा काय आहेत.',
    },
  },
};
