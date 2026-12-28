import type { ToolGuideContent } from '../../../pdf/pdfToolContent/types';

export const CREATE_PRIVACY_IMAGE_WATERMARK_CONTENT: Record<string, ToolGuideContent> = {
  '/image/watermark': {
    steps: [
      'Choose one or more JPG, PNG, WebP, or BMP images to watermark.',
      'Pick Text or Logo image, customize position (9-point grid or tiled), size, opacity, rotation, and edge margin.',
      'Click Apply watermark to export at full resolution and download files individually or together in a ZIP.',
    ],
    privacyLines: [
      'Watermarking and ZIP packaging run strictly inside your browser using Canvas and JSZip.',
      'Your photos and logo file never leave your device or touch a server.',
    ],
    faqs: [
      {
        question: 'Can I watermark a batch of photos at once?',
        answer: 'Yes. Select multiple images to apply the same watermark proportionally across every file and download the entire batch as a single ZIP archive.',
      },
      {
        question: 'What kind of logo file works best?',
        answer: 'A transparent PNG or WebP logo blends cleanly onto photos, and the opacity slider lets you make it subtle or prominent.',
      },
      {
        question: 'Does the watermark size match across differently sized photos?',
        answer: 'Yes. Size and margin scale as percentages of each image’s smaller dimension so previews and batch exports stay balanced.',
      },
    ],
    hi: {
      steps: [
        'वॉटरमार्क लगाने के लिए अपने डिवाइस से एक या अधिक JPG, PNG, WebP या BMP फ़ोटो चुनें।',
        'Text या Logo इमेज चुनें, जगह (9-पॉइंट ग्रिड या टाइल), साइज़, पारदर्शिता, घुमाव और किनारे की दूरी सेट करें।',
        'Apply watermark दबाएँ और पूरे रिज़ॉल्यूशन में फ़ोटो अलग-अलग या ZIP में एक साथ डाउनलोड करें।',
      ],
      privacyLines: [
        'वॉटरमार्क लगाना और ZIP बनाना पूरी तरह आपके browser में Canvas और JSZip की मदद से होता है।',
        'आपकी फ़ोटो और लोगो file कभी आपके डिवाइस से बाहर नहीं जातीं और न किसी सर्वर तक पहुँचती हैं।',
      ],
      faqs: [
        {
          question: 'क्या मैं एक साथ कई फ़ोटो पर वॉटरमार्क लगा सकता हूँ?',
          answer: 'हाँ। एक साथ कई फ़ोटो चुनें ताकि हर फ़ोटो पर समान अनुपात में वॉटरमार्क लगे और पूरा बैच एक ही ZIP फ़ाइल में डाउनलोड हो सके।',
        },
        {
          question: 'किस तरह की लोगो file सबसे अच्छी लगती है?',
          answer: 'पारदर्शी PNG या WebP लोगो फ़ोटो पर साफ़ दिखता है, और आप पारदर्शिता स्लाइडर से इसे हल्का या गहरा रख सकते हैं।',
        },
        {
          question: 'क्या अलग-अलग साइज़ की फ़ोटो पर वॉटरमार्क एक जैसा दिखता है?',
          answer: 'हाँ। साइज़ और मार्जिन हर फ़ोटो के छोटे किनारे के प्रतिशत से तय होते हैं, इसलिए हर आकार की फ़ोटो में संतुलन बना रहता है।',
        },
      ],
    },
    mr: {
      steps: [
        'वॉटरमार्क लावण्यासाठी तुमच्या डिवाइसवरून एक किंवा अनेक JPG, PNG, WebP किंवा BMP फोटो निवडा.',
        'Text किंवा Logo निवडा, जागा (9-पॉइंट ग्रिड किंवा टाइल), आकार, पारदर्शकता, फिरवणे आणि कडेचे अंतर सेट करा.',
        'Apply watermark दाबा आणि मूळ रिझोल्यूशनमध्ये फोटो एकेक करून किंवा ZIP मध्ये एकत्र डाउनलोड करा.',
      ],
      privacyLines: [
        'वॉटरमार्क लावणे आणि ZIP तयार करणे पूर्णपणे तुमच्या browser मध्ये Canvas आणि JSZip वापरून होते.',
        'तुमचे फोटो आणि लोगो file कधीही तुमच्या डिवाइसबाहेर जात नाहीत किंवा सर्व्हरवर पोहोचत नाहीत.',
      ],
      faqs: [
        {
          question: 'एकाच वेळी अनेक फोटोंवर वॉटरमार्क लावता येतो का?',
          answer: 'हो. एकाच वेळी अनेक फोटो निवडा, म्हणजे प्रत्येक फोटोवर सारख्या प्रमाणात वॉटरमार्क बसेल आणि सर्व फोटो एकाच ZIP मध्ये डाउनलोड करता येतील.',
        },
        {
          question: 'कोणत्या प्रकारची लोगो file सर्वात चांगली दिसते?',
          answer: 'पारदर्शक PNG किंवा WebP लोगो फोटोवर स्वच्छ दिसतो आणि पारदर्शकता स्लायडरने तुम्ही तो फिका किंवा गडद करू शकता.',
        },
        {
          question: 'वेगवेगळ्या आकाराच्या फोटोंवर वॉटरमार्क सारखाच दिसतो का?',
          answer: 'हो. आकार आणि मार्जिन प्रत्येक फोटोच्या लहान बाजूच्या टक्केवारीनुसार ठरतात, त्यामुळे प्रिव्ह्यू आणि डाउनलोड केलेले फोटो संतुलित राहतात.',
        },
      ],
    },
  },
};
