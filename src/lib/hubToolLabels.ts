export interface LocalizedToolSummary {
  title: string;
  description: string;
}

export interface LocalizedToolSummaryPair {
  hi: LocalizedToolSummary;
  mr: LocalizedToolSummary;
}

// One-line Hindi and Marathi names and descriptions for every tool displayed on hub pages.
// Keeps common English words (PDF, JPG, PNG, WebP, OCR, QR, UPI, ZIP, browser, file) natural.
export const HUB_TOOL_LABELS: Record<string, LocalizedToolSummaryPair> = {
  // PDF Tools
  '/pdf/merge': {
    hi: {
      title: 'PDF मर्ज करें',
      description: 'दो या ज़्यादा PDF file को एक document में जोड़ें।',
    },
    mr: {
      title: 'PDF जोडा',
      description: 'दोन किंवा अधिक PDF file एका document मध्ये एकत्र करा.',
    },
  },
  '/pdf/compare': {
    hi: {
      title: 'PDF तुलना करें',
      description: 'दो PDF में पेज दर पेज text अंतर और साथ-साथ प्रीव्यू देखें।',
    },
    mr: {
      title: 'PDF तुलना करा',
      description: 'दोन PDF मधील पान-दर-पान text बदल आणि एकत्र प्रिव्ह्यू पहा.',
    },
  },
  '/pdf/bookmarks': {
    hi: {
      title: 'PDF बुकमार्क (Outline)',
      description: 'मौजूदा बुकमार्क देखें, हिन्दी/मराठी सहित संपादित करें और नई PDF सेव करें।',
    },
    mr: {
      title: 'PDF बुकमार्क (Outline)',
      description: 'विद्यमान बुकमार्क पहा, मराठी/हिंदीसह संपादित करा आणि नवीन PDF सेव्ह करा।',
    },
  },
  '/pdf/split': {
    hi: {
      title: 'PDF स्प्लिट करें',
      description: 'एक PDF को छोटी files में बाँटें या हर पेज अलग सेव करें।',
    },
    mr: {
      title: 'PDF वेगळी करा',
      description: 'एक PDF लहान files मध्ये विभागा किंवा प्रत्येक पान वेगळे सेव्ह करा.',
    },
  },
  '/pdf/extract': {
    hi: {
      title: 'PDF पेज निकालें',
      description: 'केवल चुने हुए पेज निकालकर नई PDF file में सेव करें।',
    },
    mr: {
      title: 'PDF मधील पानं निवडा',
      description: 'फक्त हवी असलेली पानं निवडून नवीन PDF file म्हणून सेव्ह करा.',
    },
  },
  '/pdf/rotate': {
    hi: {
      title: 'PDF घुमाएँ (रोटेट)',
      description: 'टेढ़े या उल्टे PDF पेज को 90° या 180° घुमाकर सीधा करें।',
    },
    mr: {
      title: 'PDF फिरवा (रोटेट)',
      description: 'वाकडी किंवा उलटी PDF पानं 90° किंवा 180° फिरवून सरळ करा.',
    },
  },
  '/pdf/delete-pages': {
    hi: {
      title: 'PDF पेज हटाएँ',
      description: 'किसी भी PDF file से गैर-ज़रूरी या खाली पेज हटाएँ।',
    },
    mr: {
      title: 'PDF ची पानं काढा',
      description: 'कोणत्याही PDF file मधून नको असलेली किंवा रिकामी पानं काढा.',
    },
  },
  '/pdf/reorder': {
    hi: {
      title: 'PDF पेज का क्रम बदलें',
      description: 'PDF के पेजों को अपने मनचाहे सही क्रम में लगाएँ।',
    },
    mr: {
      title: 'PDF पानांचा क्रम बदला',
      description: 'PDF मधील पानं तुम्हाला हव्या त्या अचूक क्रमाने लावा.',
    },
  },
  '/pdf/duplicate-pages': {
    hi: {
      title: 'PDF पेज की कॉपी बनाएँ',
      description: 'अपनी PDF में किसी भी पेज की अतिरिक्त कॉपी जोड़ें।',
    },
    mr: {
      title: 'PDF पानांची प्रत बनवा',
      description: 'तुमच्या PDF मधील कोणत्याही पानाची अतिरिक्त प्रत जोडा.',
    },
  },
  '/pdf/reverse': {
    hi: {
      title: 'PDF पेज उलटें',
      description: 'PDF का क्रम उलटा करें ताकि आखिरी पेज सबसे पहले आए।',
    },
    mr: {
      title: 'PDF पानं उलटवा',
      description: 'PDF चा क्रम उलट करा म्हणजे शेवटचे पान पहिल्यांदा येईल.',
    },
  },
  '/pdf/editor': {
    hi: {
      title: 'PDF पेज एडिटर',
      description: 'एक ही जगह पेज हटाएँ, घुमाएँ, क्रम बदलें, कॉपी करें या उलटें।',
    },
    mr: {
      title: 'PDF पान एडिटर',
      description: 'एकाच ठिकाणी पानं काढा, फिरवा, क्रम बदला, कॉपी करा किंवा उलटवा.',
    },
  },
  '/pdf/page-tools': {
    hi: {
      title: 'खाली पेज जोड़ें और साइज़ बदलें',
      description: 'PDF में खाली पेज जोड़ें या पेज को A4 / Letter साइज़ में बदलें।',
    },
    mr: {
      title: 'रिकामे पान जोडा आणि साइज बदला',
      description: 'PDF मध्ये रिकामे पान जोडा किंवा पानं A4 / Letter साइजमध्ये बदला.',
    },
  },
  '/pdf/crop': {
    hi: {
      title: 'PDF क्रॉप करें',
      description: 'क्रॉप बॉक्स खींचकर सभी या चुने हुए पेजों का मार्जिन काटें।',
    },
    mr: {
      title: 'PDF क्रॉप करा',
      description: 'क्रॉप बॉक्स ओढून सर्व किंवा निवडलेल्या पानांचे मार्जिन कापा.',
    },
  },
  '/pdf/images-to-pdf': {
    hi: {
      title: 'फ़ोटो से PDF बनाएँ',
      description: 'JPG, PNG या WebP फ़ोटो को जोड़कर एक PDF file बनाएँ।',
    },
    mr: {
      title: 'फोटोमधून PDF बनवा',
      description: 'JPG, PNG किंवा WebP फोटो एकत्र करून एक PDF file बनवा.',
    },
  },
  '/pdf/to-images': {
    hi: {
      title: 'PDF से फ़ोटो बनाएँ',
      description: 'PDF के पेजों को JPG, PNG या WebP फ़ोटो में सेव करें।',
    },
    mr: {
      title: 'PDF मधून फोटो बनवा',
      description: 'PDF ची पानं JPG, PNG किंवा WebP फोटोमध्ये सेव्ह करा.',
    },
  },
  '/pdf/compress': {
    hi: {
      title: 'PDF छोटा करें (Compress)',
      description: 'ईमेल या ऑनलाइन फ़ॉर्म के लिए PDF file का साइज़ कम करें।',
    },
    mr: {
      title: 'PDF साइज कमी करा (Compress)',
      description: 'ईमेल किंवा ऑनलाइन फॉर्मसाठी PDF file चा साइज लहान करा.',
    },
  },
  '/pdf/watermark': {
    hi: {
      title: 'वॉटरमार्क और पेज नंबर',
      description: 'PDF पर Draft जैसा text वॉटरमार्क या पेज नंबर जोड़ें।',
    },
    mr: {
      title: 'वॉटरमार्क आणि पान नंबर',
      description: 'PDF वर Draft सारखा text वॉटरमार्क किंवा पान नंबर जोडा.',
    },
  },
  '/pdf/sign': {
    hi: {
      title: 'PDF पर साइन करें',
      description: 'साइन बनाएँ, नाम या तारीख जोड़ें और किसी भी पेज पर लगाएँ।',
    },
    mr: {
      title: 'PDF वर सही करा',
      description: 'सही काढा, नाव किंवा तारीख जोडा आणि कोणत्याही पानावर लावा.',
    },
  },
  '/pdf/redact': {
    hi: {
      title: 'PDF रिडैक्ट (काला) करें',
      description: 'निजी जानकारी को काले बॉक्स से हमेशा के लिए ढक दें। सेव करते समय हर पेज को image बनाया जाता है ताकि छुपा text बाकी न रहे।',
    },
    mr: {
      title: 'PDF रिडॅक्ट (काळे) करा',
      description: 'खाजगी माहिती काळ्या बॉक्सने कायमची झाका. सेव्ह करताना प्रत्येक पान image मध्ये बदलते, त्यामुळे लपलेले text शिल्लक राहत नाही.',
    },
  },
  '/pdf/lock': {
    hi: {
      title: 'PDF लॉक करें',
      description: '256-bit AES पासवर्ड से PDF सुरक्षित करें; text सेलेक्ट रहता है।',
    },
    mr: {
      title: 'PDF लॉक करा',
      description: '256-bit AES पासवर्डने PDF सुरक्षित करा; text निवडता येते.',
    },
  },
  '/pdf/unlock': {
    hi: {
      title: 'PDF अनलॉक करें',
      description: 'जिस PDF का पासवर्ड पता है, उसका पासवर्ड हटाकर सेव करें।',
    },
    mr: {
      title: 'PDF अनलॉक करा',
      description: 'ज्या PDF चा पासवर्ड माहीत आहे, तिचा पासवर्ड काढून सेव्ह करा.',
    },
  },
  '/pdf/to-text': {
    hi: {
      title: 'PDF से text निकालें',
      description: 'PDF का text कॉपी करें या .txt file के रूप में सेव करें।',
    },
    mr: {
      title: 'PDF मधून text काढा',
      description: 'PDF मधील text कॉपी करा किंवा .txt file म्हणून सेव्ह करा.',
    },
  },
  '/pdf/ocr': {
    hi: {
      title: 'स्कैन PDF से English text (OCR)',
      description: 'स्कैन या फ़ोटो वाली PDF से English text पढ़ें और कॉपी करें।',
    },
    mr: {
      title: 'स्कॅन PDF मधून English text (OCR)',
      description: 'स्कॅन किंवा फोटोच्या PDF मधून English text वाचा आणि कॉपी करा.',
    },
  },
  '/pdf/hindi-ocr': {
    hi: {
      title: 'हिन्दी PDF OCR',
      description: 'स्कैन PDF से हिन्दी (देवनागरी) text सीधे browser में निकालें।',
    },
    mr: {
      title: 'हिंदी PDF OCR',
      description: 'स्कॅन PDF मधून हिंदी (देवनागरी) text थेट browser मध्ये काढा.',
    },
  },
  '/pdf/marathi-ocr': {
    hi: {
      title: 'मराठी PDF OCR',
      description: 'स्कैन PDF से मराठी (देवनागरी) text सीधे browser में निकालें।',
    },
    mr: {
      title: 'मराठी PDF OCR',
      description: 'स्कॅन PDF मधून मराठी (देवनागरी) text थेट browser मध्ये काढा.',
    },
  },
  '/pdf/text-to-pdf': {
    hi: {
      title: 'Text से PDF बनाएँ',
      description: 'टाइप किए गए text या .txt नोट से साफ़ PDF file बनाएँ।',
    },
    mr: {
      title: 'Text मधून PDF बनवा',
      description: 'टाइप केलेले text किंवा .txt नोटवरून स्वच्छ PDF file बनवा.',
    },
  },
  '/pdf/metadata': {
    hi: {
      title: 'PDF जानकारी देखें या हटाएँ',
      description: 'author, title और तारीख जैसी छुपी PDF जानकारी देखें या साफ़ करें।',
    },
    mr: {
      title: 'PDF माहिती पहा किंवा काढा',
      description: 'author, title आणि तारीख यांसारखी लपलेली PDF माहिती पहा किंवा काढा.',
    },
  },

  // Convert Tools (category: pdf)
  '/convert/pdf-to-word': {
    hi: {
      title: 'PDF से Word (.docx)',
      description: 'PDF का text .docx में सेव करें; केवल text निकलता है।',
    },
    mr: {
      title: 'PDF मधून Word (.docx)',
      description: 'PDF मधील text .docx मध्ये सेव्ह करा; फक्त text निघते.',
    },
  },
  '/convert/word-to-pdf': {
    hi: {
      title: 'Word से PDF (.docx)',
      description: '.docx Word file को बेसिक layout के साथ PDF में बदलें।',
    },
    mr: {
      title: 'Word मधून PDF (.docx)',
      description: '.docx Word file बेसिक layout सह PDF मध्ये बदला.',
    },
  },
  '/convert/markdown-to-pdf': {
    hi: {
      title: 'Markdown से PDF (.md)',
      description: 'Markdown या .md file का लाइव प्रीव्यू देखकर PDF डाउनलोड करें।',
    },
    mr: {
      title: 'Markdown मधून PDF (.md)',
      description: 'Markdown किंवा .md file चा प्रिव्ह्यू पाहून PDF डाउनलोड करा.',
    },
  },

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
      title: 'background हटाएँ (AI)',
      description: 'पोर्ट्रेट फ़ोटो का background हटाकर transparent PNG बनाएँ।',
    },
    mr: {
      title: 'background काढा (AI)',
      description: 'पोर्ट्रेट फोटोचा background काढून transparent PNG बनवा.',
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
