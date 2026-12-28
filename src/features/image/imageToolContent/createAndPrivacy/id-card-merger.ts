import type { ToolGuideContent } from '../../../pdf/pdfToolContent/types';

export const CREATE_PRIVACY_IMAGE_ID_CARD_MERGER_CONTENT: Record<string, ToolGuideContent> = {
  '/image/id-card-merger': {
    steps: [
      'Choose the front photo and the back photo of your ID card (Aadhaar, driving licence, voter ID, or PAN).',
      'Pick Stacked (portrait A4) or Side by side (landscape A4), choose Actual size (85.6 × 54 mm) or Fit to page, adjust margins, and add an optional purpose line such as "For [purpose] only - [date]".',
      'Check the live A4 preview and download your print-ready sheet as PDF or 300 DPI PNG.',
    ],
    privacyLines: [
      'Your ID card photos are combined strictly inside your browser using HTML Canvas and pdf-lib.',
      'No ID image, number, or purpose text is ever uploaded to any server or stored outside memory.',
    ],
    faqs: [
      {
        question: 'How do I print the cards at exact physical size?',
        answer: 'Choose "Actual size (85.6 × 54 mm)", download as PDF, and select "Actual size / 100%" in your printer dialog instead of "Fit to page".',
      },
      {
        question: 'Why add a "For [purpose] only - [date]" line across the cards?',
        answer: 'Marking photocopies with the specific purpose and date helps prevent misuse if a KYC copy is ever misplaced or shared beyond that request.',
      },
      {
        question: 'Will corners or numbers on my ID card be cropped?',
        answer: 'No. Both photos are contain-fitted to preserve their original proportions so every corner, photo, QR code, and digit stays visible.',
      },
    ],
    hi: {
      steps: [
        'अपने ID कार्ड (Aadhaar, ड्राइविंग लाइसेंस, वोटर ID या PAN) की आगे और पीछे की फ़ोटो चुनें।',
        'ऊपर-नीचे (खड़ा A4) या अगल-बगल (आड़ा A4), असली साइज़ (85.6 × 54 mm) या पेज में फ़िट चुनें, मार्जिन सेट करें और चाहें तो "केवल [उद्देश्य] के लिए - [तारीख]" जैसी लाइन जोड़ें।',
        'लाइव A4 प्रीव्यू देखें और प्रिंट के लिए तैयार शीट को PDF या 300 DPI PNG में डाउनलोड करें।',
      ],
      privacyLines: [
        'आपके ID कार्ड की फ़ोटो आपके browser के अंदर ही HTML Canvas और pdf-lib की मदद से जोड़ी जाती हैं।',
        'कोई भी ID फ़ोटो, नंबर या उद्देश्य वाली लाइन कभी किसी सर्वर पर upload नहीं होती और न मेमोरी के बाहर सेव होती है।',
      ],
      faqs: [
        {
          question: 'कार्ड को ठीक असली साइज़ में कैसे प्रिंट करें?',
          answer: '"Actual size (85.6 × 54 mm)" चुनें, PDF डाउनलोड करें और प्रिंटर सेटिंग में "Fit to page" के बजाय "Actual size / 100%" चुनें।',
        },
        {
          question: 'कार्ड पर "केवल [उद्देश्य] के लिए - [तारीख]" लाइन क्यों लिखें?',
          answer: 'KYC कॉपी पर खास उद्देश्य और तारीख लिखने से कॉपी गुम होने या गलत जगह इस्तेमाल होने का जोखिम कम हो जाता है।',
        },
        {
          question: 'क्या मेरे ID कार्ड के कोने या नंबर कट जाएँगे?',
          answer: 'नहीं। दोनों फ़ोटो पूरे अनुपात के साथ फ़िट की जाती हैं ताकि हर कोना, फ़ोटो, QR कोड और अंक साफ़ दिखते रहें।',
        },
      ],
    },
    mr: {
      steps: [
        'तुमच्या ID कार्डचा (Aadhaar, ड्रायव्हिंग लायसन्स, वोटर ID किंवा PAN) पुढचा आणि मागचा फोटो निवडा.',
        'एकाखाली एक (उभे A4) किंवा शेजारी-शेजारी (आडवे A4), मूळ आकार (85.6 × 54 mm) किंवा पानात बसणारे निवडा, मार्जिन ठरवा आणि हवी असल्यास "फक्त [कारणासाठी] - [तारीख]" अशी ओळ जोडा.',
        'लाइव्ह A4 प्रिव्ह्यू तपासा आणि प्रिंटसाठी तयार शीट PDF किंवा 300 DPI PNG म्हणून डाउनलोड करा.',
      ],
      privacyLines: [
        'तुमच्या ID कार्डचे फोटो तुमच्या browser मध्येच HTML Canvas आणि pdf-lib वापरून जोडले जातात.',
        'कोणताही ID फोटो, नंबर किंवा वापराची ओळ कधीही कोणत्याही सर्व्हरवर upload होत नाही किंवा मेमरीबाहेर सेव्ह होत नाही.',
      ],
      faqs: [
        {
          question: 'कार्ड अचूक मूळ आकारात कसे प्रिंट करावे?',
          answer: '"Actual size (85.6 × 54 mm)" निवडा, PDF डाउनलोड करा आणि प्रिंटर डायलॉगमध्ये "Fit to page" ऐवजी "Actual size / 100%" निवडा.',
        },
        {
          question: 'कार्डवर "फक्त [कारणासाठी] - [तारीख]" ओळ का लिहावी?',
          answer: 'KYC प्रतीवर ठराविक कारण आणि तारीख लिहिल्याने ती प्रत हरवल्यास किंवा इतरत्र वापरली गेल्यास गैरवापर टाळण्यास मदत होते.',
        },
        {
          question: 'माझ्या ID कार्डचे कोपरे किंवा नंबर कापले जातील का?',
          answer: 'नाही. दोन्ही फोटो मूळ प्रमाण राखून बसवले जातात, त्यामुळे प्रत्येक कोपरा, फोटो, QR कोड आणि अंक स्पष्ट दिसतात.',
        },
      ],
    },
  },
};
