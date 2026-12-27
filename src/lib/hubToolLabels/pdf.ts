import type { LocalizedToolSummaryPair } from './types';

export const PDF_HUB_TOOL_LABELS: Record<string, LocalizedToolSummaryPair> = {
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
};
