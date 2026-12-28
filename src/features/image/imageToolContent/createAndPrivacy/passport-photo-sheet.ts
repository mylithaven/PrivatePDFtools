import type { ToolGuideContent } from '../../../pdf/pdfToolContent/types';

export const CREATE_PRIVACY_IMAGE_PASSPORT_PHOTO_SHEET_CONTENT: Record<string, ToolGuideContent> = {
  '/image/passport-photo-sheet': {
    steps: [
      'Choose one clear portrait photo and drag or zoom inside the frame to center your face.',
      'Select a preset size (35×45 mm, 2×2 inch, 35×35 mm, 25×35 mm) or enter custom millimetre dimensions. Check the size your form requires.',
      'Pick a 4×6 inch or A4 sheet with 6, 8, or 12 copies, toggle cut guides if needed, and download at 300 DPI as PDF or PNG.',
    ],
    privacyLines: [
      'Cropping, 300 DPI sheet rendering, and PDF generation run strictly inside your browser using Canvas and pdf-lib.',
      'Your portrait photo never leaves your device or touches an external server.',
    ],
    faqs: [
      {
        question: 'Which photo size should I pick?',
        answer: 'Check the size your form requires. 35 × 45 mm is common for Indian passports and many forms, while 2 × 2 inch (50.8 × 50.8 mm) is used for US visas and OCI applications.',
      },
      {
        question: 'Why do 12 copies of 2×2 inch not fit on a 4×6 inch sheet?',
        answer: 'A 4×6 inch sheet is physically 101.6 × 152.4 mm, which holds at most 6 true-size 2×2 inch (50.8 × 50.8 mm) photos. Switch to A4 to print 8 or 12 copies without shrinking them.',
      },
      {
        question: 'How do I make sure printed copies match exact millimetre dimensions?',
        answer: 'Download as PDF and print at "Actual size / 100%" (disable "Scale to fit" or "Borderless scaling") so every tile stays true to its millimetre measurements.',
      },
    ],
    hi: {
      steps: [
        'एक साफ़ पोर्ट्रेट फ़ोटो चुनें और फ़्रेम के अंदर खींचकर या ज़ूम करके चेहरे को बीच में सेट करें।',
        'तैयार साइज़ (35×45 mm, 2×2 इंच, 35×35 mm, 25×35 mm) चुनें या मिलीमीटर में खुद नाप लिखें। अपने फ़ॉर्म की ज़रूरत के अनुसार साइज़ जाँच लें।',
        '6, 8 या 12 कॉपी के साथ 4×6 इंच या A4 शीट चुनें, चाहें तो काटने की लाइनें चालू करें और 300 DPI पर PDF या PNG डाउनलोड करें।',
      ],
      privacyLines: [
        'क्रॉपिंग, 300 DPI शीट बनाना और PDF तैयार करना पूरी तरह आपके browser में Canvas और pdf-lib से होता है।',
        'आपकी फ़ोटो कभी आपके डिवाइस से बाहर नहीं जाती और न किसी बाहरी सर्वर तक पहुँचती है।',
      ],
      faqs: [
        {
          question: 'मुझे किस साइज़ की फ़ोटो चुननी चाहिए?',
          answer: 'अपने फ़ॉर्म के निर्देश देखें। भारतीय पासपोर्ट और कई फ़ॉर्म में 35 × 45 mm चलता है, जबकि US वीज़ा और OCI आवेदन में 2 × 2 इंच (50.8 × 50.8 mm) माँगा जाता है।',
        },
        {
          question: '4×6 इंच शीट पर 2×2 इंच की 12 कॉपी क्यों नहीं आ पातीं?',
          answer: '4×6 इंच शीट असल में 101.6 × 152.4 mm की होती है, जिसमें पूरे साइज़ की 2×2 इंच (50.8 × 50.8 mm) की ज़्यादा से ज़्यादा 6 फ़ोटो ही आती हैं। छोटा किए बिना 8 या 12 कॉपी प्रिंट करने के लिए A4 चुनें।',
        },
        {
          question: 'प्रिंट करने पर मिलीमीटर का नाप बिल्कुल सही कैसे रहेगा?',
          answer: 'PDF डाउनलोड करें और प्रिंटर में "Actual size / 100%" चुनकर प्रिंट करें ("Scale to fit" या "Borderless scaling" बंद रखें) ताकि हर फ़ोटो असली नाप की रहे।',
        },
      ],
    },
    mr: {
      steps: [
        'एक स्पष्ट पोर्ट्रेट फोटो निवडा आणि फ्रेममध्ये ओढून किंवा झूम करून चेहरा मध्यभागी बसवा.',
        'तयार आकार (35×45 mm, 2×2 इंच, 35×35 mm, 25×35 mm) निवडा किंवा मिलीमीटरमध्ये स्वतः माप टाका. तुमच्या फॉर्मची आवश्यकता तपासून घ्या.',
        '6, 8 किंवा 12 प्रतींसह 4×6 इंच किंवा A4 शीट निवडा, हव्या असल्यास कापण्याच्या रेषा चालू करा आणि 300 DPI वर PDF किंवा PNG डाउनलोड करा.',
      ],
      privacyLines: [
        'क्रॉपिंग, 300 DPI शीट तयार करणे आणि PDF बनवणे पूर्णपणे तुमच्या browser मध्ये Canvas आणि pdf-lib वापरून होते.',
        'तुमचा फोटो कधीही तुमच्या डिवाइसबाहेर जात नाही किंवा बाहेरील सर्व्हरवर पोहोचत नाही.',
      ],
      faqs: [
        {
          question: 'मी कोणता फोटो आकार निवडावा?',
          answer: 'तुमच्या फॉर्मला कोणता आकार हवा ते तपासा. भारतीय पासपोर्ट आणि अनेक फॉर्मसाठी 35 × 45 mm वापरतात, तर US व्हिसा आणि OCI अर्जासाठी 2 × 2 इंच (50.8 × 50.8 mm) वापरतात.',
        },
        {
          question: '4×6 इंच शीटवर 2×2 इंचाच्या 12 प्रती का बसत नाहीत?',
          answer: '4×6 इंच शीट प्रत्यक्षात 101.6 × 152.4 mm असते, ज्यात खऱ्या आकाराच्या 2×2 इंच (50.8 × 50.8 mm) च्या जास्तीत जास्त 6 प्रतीच बसतात. लहान न करता 8 किंवा 12 प्रतींसाठी A4 निवडा.',
        },
        {
          question: 'प्रिंट केलेल्या प्रती अचूक मिलीमीटर आकारात कशा येतील?',
          answer: 'PDF म्हणून डाउनलोड करा आणि "Actual size / 100%" वर प्रिंट करा ("Scale to fit" किंवा "Borderless scaling" बंद ठेवा), म्हणजे प्रत्येक फोटो अचूक मापात राहील.',
        },
      ],
    },
  },
};
