import type { ToolGuideContent } from '../../../pdf/pdfToolContent/types';

export const CREATE_PRIVACY_IMAGE_SCREENSHOT_SPLITTER_CONTENT: Record<string, ToolGuideContent> = {
  '/image/screenshot-splitter': {
    steps: [
      'Choose a tall scrolling screenshot or wide image (PNG, JPG, or WebP). Direction is detected automatically and can be switched between Vertical and Horizontal.',
      'Split by an equal number of parts (2–50) or by a fixed tile height/width in pixels, checking the dashed cut lines in the preview.',
      'Choose PNG or JPG tiles and download everything as a ZIP archive or as a multi-page A4 PDF with auto, portrait, or landscape pages.',
    ],
    privacyLines: [
      'Image slicing, ZIP creation, and multi-page A4 PDF generation run strictly inside your browser using Canvas, JSZip, and pdf-lib.',
      'Your screenshots and images never leave your device or touch any external server.',
    ],
    faqs: [
      {
        question: 'When should I split by equal parts vs tile height?',
        answer: 'Use equal parts when you want a fixed number of slides or pages (for example 4 carousel panels or 3 equal strips). Use tile height/width when you want each slice to match a specific pixel size, with the last tile holding any remainder.',
      },
      {
        question: 'Should I choose PNG or JPG?',
        answer: 'Choose PNG for screenshots, chats, invoices, or text-heavy pages so lettering stays razor sharp. Choose JPG if you want a smaller ZIP or PDF file for photographic banners.',
      },
      {
        question: 'How are vertical tiles placed on A4 PDF pages?',
        answer: 'Each tile gets its own A4 page, scaled proportionally to fit inside your chosen margin without cropping. Vertical tiles align to the top margin so scrolling screenshots read naturally from page to page.',
      },
    ],
    hi: {
      steps: [
        'कोई लंबा स्क्रॉलिंग स्क्रीनशॉट या चौड़ी इमेज (PNG, JPG या WebP) चुनें। काटने की दिशा अपने-आप तय होती है और आप Vertical या Horizontal बदल सकते हैं।',
        'बराबर हिस्सों की संख्या (2–50) या पिक्सल में तय ऊँचाई/चौड़ाई चुनें, और प्रीव्यू में डॉटेड कट लाइनें देखें।',
        'PNG या JPG फ़ॉर्मेट चुनें और सभी हिस्से ZIP आर्काइव या ऑटो, पोर्ट्रेट व लैंडस्केप पेजों वाले मल्टी-पेज A4 PDF में डाउनलोड करें।',
      ],
      privacyLines: [
        'इमेज के टुकड़े करना, ZIP बनाना और मल्टी-पेज A4 PDF तैयार करना पूरी तरह आपके browser में Canvas, JSZip और pdf-lib से होता है।',
        'आपके स्क्रीनशॉट और फ़ोटो कभी आपके डिवाइस से बाहर नहीं जाते और न किसी बाहरी सर्वर तक पहुँचते हैं।',
      ],
      faqs: [
        {
          question: 'बराबर हिस्से चुनना कब सही है और पिक्सल ऊँचाई कब?',
          answer: 'जब आपको तय संख्या में स्लाइड या पेज चाहिए (जैसे 4 कैरोसेल पैनल या 3 बराबर पट्टियाँ) तब बराबर हिस्से चुनें। जब हर टुकड़ा तय पिक्सल माप का चाहिए तब ऊँचाई/चौड़ाई चुनें — बचा हिस्सा आखिरी टुकड़े में रहता है।',
        },
        {
          question: 'PNG चुनना चाहिए या JPG?',
          answer: 'स्क्रीनशॉट, चैट, बिल या ज़्यादा text वाले पेजों के लिए PNG चुनें ताकि अक्षर बिल्कुल साफ़ रहें। फ़ोटो वाले बैनर की छोटी ZIP या PDF file के लिए JPG चुनें।',
        },
        {
          question: 'A4 PDF पेजों पर खड़े टुकड़े कैसे रखे जाते हैं?',
          answer: 'हर टुकड़े को अलग A4 पेज मिलता है, जो बिना कटे आपके चुने हुए मार्जिन के अंदर समान अनुपात में फ़िट होता है। खड़े हिस्से ऊपर के मार्जिन से जुड़ते हैं ताकि लंबा स्क्रीनशॉट एक पेज से दूसरे पेज तक आसानी से पढ़ा जाए।',
        },
      ],
    },
    mr: {
      steps: [
        'उंच स्क्रोलिंग स्क्रीनशॉट किंवा रुंद इमेज (PNG, JPG किंवा WebP) निवडा. दिशा आपोआप ओळखली जाते आणि ती Vertical किंवा Horizontal मध्ये बदलता येते.',
        'समान भागांची संख्या (2–50) किंवा पिक्सेलमधील ठराविक उंची/रुंदी ठरवा आणि प्रिव्ह्यूमधील तुटक रेषा पहा.',
        'PNG किंवा JPG भाग निवडा आणि सर्व काही ZIP किंवा ऑटो, उभ्या व आडव्या पानांच्या मल्टी-पेज A4 PDF मध्ये डाउनलोड करा.',
      ],
      privacyLines: [
        'इमेज कापणे, ZIP बनवणे आणि मल्टी-पेज A4 PDF तयार करणे पूर्णपणे तुमच्या browser मध्ये Canvas, JSZip आणि pdf-lib वापरून होते.',
        'तुमचे स्क्रीनशॉट आणि इमेजेस कधीही तुमच्या डिवाइसबाहेर जात नाहीत किंवा कोणत्याही बाहेरील सर्व्हरवर पोहोचत नाहीत.',
      ],
      faqs: [
        {
          question: 'समान भाग आणि पिक्सेल उंची यापैकी कधी काय निवडावे?',
          answer: 'ठराविक संख्येच्या स्लाइड्स किंवा पाने हवी असल्यास (उदा. 4 पॅनेल किंवा 3 समान पट्ट्या) समान भाग वापरा. प्रत्येक तुकडा ठराविक पिक्सेल मापाचा हवा असल्यास उंची/रुंदी निवडा — उरलेला भाग शेवटच्या तुकड्यात येतो.',
        },
        {
          question: 'PNG निवडावे की JPG?',
          answer: 'स्क्रीनशॉट्स, चॅट्स, बिले किंवा मजकूर असलेल्या पानांसाठी PNG निवडा म्हणजे अक्षरे अगदी स्पष्ट राहतील. फोटोंच्या बॅनरसाठी लहान ZIP किंवा PDF file हवी असल्यास JPG निवडा.',
        },
        {
          question: 'उभे भाग A4 PDF पानांवर कसे बसवले जातात?',
          answer: 'प्रत्येक तुकड्याला स्वतंत्र A4 पान मिळते आणि कोणतीही कापछाट न करता तुमच्या निवडलेल्या मार्जिनमध्ये ते प्रमाणबद्ध बसते. उभे भाग वरच्या मार्जिनला जुळतात जेणेकरून लांब स्क्रीनशॉट सलग वाचता येतो.',
        },
      ],
    },
  },
};
