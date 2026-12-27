import type { LocalizedToolSummaryPair } from './types';

export const QR_UTILITIES_PRIVATE_HUB_TOOL_LABELS: Record<string, LocalizedToolSummaryPair> = {
  // QR Tools
  '/qr/qr-generator': {
    hi: {
      title: 'QR कोड बनाएँ',
      description: 'किसी भी text या लिंक से PNG QR कोड सीधे browser में बनाएँ।',
    },
    mr: {
      title: 'QR कोड बनवा',
      description: 'कोणत्याही text किंवा लिंकवरून PNG QR कोड थेट browser मध्ये बनवा.',
    },
  },
  '/qr/qr-reader': {
    hi: {
      title: 'QR कोड रीडर',
      description: 'अपलोड की गई फ़ोटो या कैमरे से QR कोड स्कैन करके पढ़ें।',
    },
    mr: {
      title: 'QR कोड रीडर',
      description: 'निवडलेल्या फोटोतून किंवा कॅमेऱ्याने QR कोड स्कॅन करून वाचा.',
    },
  },
  '/qr/upi-qr': {
    hi: {
      title: 'UPI QR कोड बनाएँ',
      description: 'UPI ID, नाम और तय रकम से पेमेंट QR कोड बनाएँ।',
    },
    mr: {
      title: 'UPI QR कोड बनवा',
      description: 'UPI ID, नाव आणि रकमेवरून पेमेंट QR कोड बनवा.',
    },
  },
  '/qr/wifi-qr': {
    hi: {
      title: 'Wi-Fi QR कोड बनाएँ',
      description: 'पासवर्ड टाइप किए बिना मेहमानों के जुड़ने के लिए Wi-Fi QR बनाएँ।',
    },
    mr: {
      title: 'Wi-Fi QR कोड बनवा',
      description: 'पासवर्ड टाइप न करता पाहुण्यांना जोडण्यासाठी Wi-Fi QR बनवा.',
    },
  },
  '/qr/contact-qr': {
    hi: {
      title: 'कॉन्टैक्ट QR कोड (vCard)',
      description: 'नाम, फ़ोन, ईमेल और पते वाला vCard QR कोड बनाएँ।',
    },
    mr: {
      title: 'कॉन्टॅक्ट QR कोड (vCard)',
      description: 'नाव, फोन, ईमेल आणि पत्ता असलेला vCard QR कोड बनवा.',
    },
  },
  '/qr/barcode-generator': {
    hi: {
      title: 'बारकोड जनरेटर (Code 128 व EAN-13)',
      description: 'चेक-डिजिट जाँच के साथ PNG या SVG बारकोड बनाएँ।',
    },
    mr: {
      title: 'बारकोड जनरेटर (Code 128 व EAN-13)',
      description: 'चेक-डिजिट तपासणीसह PNG किंवा SVG बारकोड बनवा.',
    },
  },

  // Utilities
  '/utilities/zip': {
    hi: {
      title: 'ZIP बनाएँ और खोलें',
      description: 'कई file से ZIP बनाएँ या किसी ZIP को खोलकर फ़ाइलें डाउनलोड करें।',
    },
    mr: {
      title: 'ZIP बनवा आणि उघडा',
      description: 'अनेक file पासून ZIP बनवा किंवा ZIP उघडून फाइल्स डाउनलोड करा.',
    },
  },
  '/utilities/zip-editor': {
    hi: {
      title: 'ZIP ऑनलाइन एडिट करें',
      description: 'फ़ोल्डर ट्री में फ़ाइलें देखें, बिना खोले हटाएँ, Undo करें और नई ZIP सेव करें।',
    },
    mr: {
      title: 'ZIP ऑनलाइन एडिट करा',
      description: 'फोल्डर ट्रीमध्ये फाइल्स पहा, न काढता डिलीट करा, Undo करा आणि नवीन ZIP सेव्ह करा.',
    },
  },
  '/utilities/word-counter': {
    hi: {
      title: 'शब्द और अक्षर गिनती',
      description: 'शब्द गिनें, केस बदलें, फ़ालतू स्पेस हटाएँ और फ़ॉर्म की लिमिट जाँचें।',
    },
    mr: {
      title: 'शब्द आणि अक्षर मोजणी',
      description: 'शब्द मोजा, केस बदला, जास्त स्पेस काढा आणि फॉर्मची मर्यादा तपासा.',
    },
  },
  '/developer/base64': {
    hi: {
      title: 'Base64 एनकोडर व डिकोडर',
      description: 'UTF-8 text, हिन्दी, मराठी या file को Base64 में बदलें और वापस पाएँ।',
    },
    mr: {
      title: 'Base64 एनकोडर व डिकोडर',
      description: 'UTF-8 text, हिंदी, मराठी किंवा file चे Base64 मध्ये रूपांतर करा.',
    },
  },
  '/utilities/age-calculator': {
    hi: {
      title: 'उम्र कैलकुलेटर',
      description: 'किसी भी तारीख तक साल, महीने और दिन में सटीक उम्र निकालें।',
    },
    mr: {
      title: 'वय मोजणी टूल',
      description: 'कोणत्याही तारखेपर्यंत वर्षे, महिने आणि दिवसांत अचूक वय काढा.',
    },
  },
  '/developer/json-formatter': {
    hi: {
      title: 'JSON फ़ॉर्मेट और जाँच',
      description: 'केवल JSON.parse से JSON को फ़ॉर्मेट, minify और लाइन-कॉलम सहित जाँचें।',
    },
    mr: {
      title: 'JSON फॉरमॅट आणि तपासणी',
      description: 'फक्त JSON.parse वापरून JSON फॉरमॅट, minify आणि ओळ-स्तंभासह तपासा.',
    },
  },
  '/developer/csv-json': {
    hi: {
      title: 'CSV ↔ JSON कन्वर्टर',
      description: 'टेबल प्रीव्यू और डाउनलोड के साथ CSV को JSON और JSON को CSV में बदलें।',
    },
    mr: {
      title: 'CSV ↔ JSON कन्व्हर्टर',
      description: 'टेबल प्रिव्ह्यू आणि डाउनलोडसह CSV चे JSON आणि JSON चे CSV करा.',
    },
  },
  '/utilities/diff-checker': {
    hi: {
      title: 'Text अंतर जाँचें (Diff)',
      description: 'दो text की तुलना कर जोड़ी और हटाई गई लाइन व शब्द हाइलाइट करें।',
    },
    mr: {
      title: 'Text फरक तपासा (Diff)',
      description: 'दोन text ची तुलना करून जोडलेल्या व काढलेल्या ओळी आणि शब्द पहा.',
    },
  },
  '/developer/jwt-decoder': {
    hi: {
      title: 'JWT डिकोडर',
      description: 'JWT के header/payload और exp, iat, nbf तारीख IST व UTC में देखें।',
    },
    mr: {
      title: 'JWT डिकोडर',
      description: 'JWT चे header/payload आणि exp, iat, nbf तारखा IST व UTC मध्ये पहा.',
    },
  },
  '/developer/uuid-ulid': {
    hi: {
      title: 'UUID / ULID जनरेटर',
      description: 'crypto.getRandomValues से एक साथ कई v4 UUID और ULID बनाएँ।',
    },
    mr: {
      title: 'UUID / ULID जनरेटर',
      description: 'crypto.getRandomValues ने एकदम अनेक v4 UUID आणि ULID बनवा.',
    },
  },
  '/developer/timestamp-converter': {
    hi: {
      title: 'Timestamp कन्वर्टर',
      description: 'Unix सेकंड या मिलीसेकंड को IST, UTC व लोकल तारीख में बदलें और वापस पाएँ।',
    },
    mr: {
      title: 'Timestamp कन्व्हर्टर',
      description: 'Unix सेकंद किंवा मिलिसेकंद IST, UTC व स्थानिक तारखेत बदला आणि उलटही करा.',
    },
  },

  // Privacy Tools
  '/private/password-generator': {
    hi: {
      title: 'पासवर्ड जनरेटर',
      description: 'मेमोरी में ही मजबूत रैंडम पासवर्ड या पासफ़्रेज़ बनाएँ।',
    },
    mr: {
      title: 'पासवर्ड जनरेटर',
      description: 'मेमरीमध्येच मजबूत रँडम पासवर्ड किंवा पासफ्रेज बनवा.',
    },
  },
  '/private/sha256': {
    hi: {
      title: 'SHA-256 हैश व तुलना',
      description: 'file या text का SHA-256 निकालें, या दो files की तुलना करें।',
    },
    mr: {
      title: 'SHA-256 हॅश आणि तुलना',
      description: 'file किंवा text चा SHA-256 काढा किंवा दोन files ची तुलना करा.',
    },
  },
  '/private/clean-url': {
    hi: {
      title: 'लिंक साफ़ करें (Clean URL)',
      description: 'लिंक खोले बिना utm_*, fbclid और gclid जैसे ट्रैकिंग हिस्से हटाएँ।',
    },
    mr: {
      title: 'लिंक स्वच्छ करा (Clean URL)',
      description: 'लिंक न उघडता utm_*, fbclid आणि gclid सारखे ट्रॅकिंग भाग काढा.',
    },
  },
  '/private/lock-file': {
    hi: {
      title: 'file या text लॉक व अनलॉक करें',
      description: 'AES-256-GCM और 600,000 PBKDF2 राउंड से file या text एन्क्रिप्ट करें।',
    },
    mr: {
      title: 'file किंवा text लॉक व अनलॉक करा',
      description: 'AES-256-GCM आणि 600,000 PBKDF2 फेऱ्यांनी file किंवा text एनक्रिप्ट करा.',
    },
  },
  '/private/email-header': {
    hi: {
      title: 'ईमेल हेडर जाँच टूल',
      description: '.eml file या हेडर में Received हॉप्स और SPF/DKIM/DMARC रिकॉर्ड देखें।',
    },
    mr: {
      title: 'ईमेल हेडर तपासणी टूल',
      description: '.eml file किंवा हेडरमध्ये Received हॉप्स आणि SPF/DKIM/DMARC नोंदी पहा.',
    },
  },
};
