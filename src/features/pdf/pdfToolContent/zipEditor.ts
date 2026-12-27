import type { ToolGuideContent } from './types';

export const ZIP_EDITOR_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  '/utilities/zip-editor': {
    steps: [
      'Drop or choose an unencrypted .zip file to inspect it as a collapsible folder tree. Files above 300 MB show a device memory warning first.',
      'Use search, quick select (size limit, pattern, or 10 largest), saved pattern rules, or Remove selected with Undo, and add files or a folder into any target folder.',
      'Review the pre-export changes list, choose a compression level, export the archive, and download <name>-edited.zip.',
    ],
    privacyLines: [
      'Your ZIP stays on your device. Reading, editing, and exporting all run locally in your browser memory; saved pattern rules store patterns only, never filenames.',
      'Password-protected (encrypted) ZIP files are not supported.',
    ],
    faqs: [
      {
        question: 'Can I remove or add files in a ZIP without extracting everything?',
        answer:
          'Yes. Tick files or folders (or apply saved removal patterns), add new files or a folder into a chosen path, review the changes list, and export a new <name>-edited.zip archive.',
      },
      {
        question: 'Are password-protected or encrypted ZIPs supported?',
        answer:
          'No. This tool detects encrypted ZIP archives when you open them and stops with a clear message.',
      },
      {
        question: 'Why is there a warning above 300 MB?',
        answer:
          'Large ZIP files are held in your device memory while you edit and export them. On phones or older laptops, archives over 300 MB may slow down or run out of memory.',
      },
    ],
    hi: {
      steps: [
        'बिना पासवर्ड वाली .zip फ़ाइल चुनें या खींचकर छोड़ें ताकि फ़ोल्डर ट्री दिखे। 300 MB से बड़ी फ़ाइल पर मेमोरी चेतावनी दिखेगी।',
        'सर्च, क्विक सिलेक्ट (साइज़ सीमा, पैटर्न या 10 सबसे बड़ी फ़ाइलें) व सेव पैटर्न नियम से फ़ाइलें हटाएँ (Undo उपलब्ध), या किसी फ़ोल्डर में नई फ़ाइलें जोड़ें।',
        'एक्सपोर्ट से पहले बदलाव सूची जाँचें, कम्प्रेशन स्तर चुनें और <name>-edited.zip डाउनलोड करें।',
      ],
      privacyLines: [
        'आपकी ZIP आपके डिवाइस पर ही रहती है। पढ़ना, एडिट करना और सेव करना सीधे ब्राउज़र में होता है; सेव पैटर्न में किसी फ़ाइल का नाम नहीं रखा जाता।',
        'पासवर्ड वाली (एन्क्रिप्टेड) ZIP फ़ाइलें सपोर्ट नहीं होतीं।',
      ],
      faqs: [
        {
          question: 'क्या ZIP को पूरी तरह निकाले बिना फ़ाइलें हटाई या जोड़ी जा सकती हैं?',
          answer:
            'हाँ। फ़ाइलें या फ़ोल्डर चुनकर हटाएँ, नई फ़ाइलें या फ़ोल्डर किसी तय रास्ते में जोड़ें, बदलाव सूची देखें और नई <name>-edited.zip डाउनलोड करें।',
        },
        {
          question: 'क्या पासवर्ड वाली ZIP फ़ाइलें सपोर्ट होती हैं?',
          answer:
            'नहीं। एन्क्रिप्टेड ZIP खुलने पर यह टूल साफ़ संदेश दिखाकर रुक जाता है।',
        },
        {
          question: '300 MB से ऊपर चेतावनी क्यों दिखती है?',
          answer:
            'बड़ी ZIP फ़ाइलें एडिट और एक्सपोर्ट करते समय डिवाइस की मेमोरी में रहती हैं। फ़ोन या पुराने कंप्यूटर पर 300 MB से बड़ी फ़ाइल धीमी पड़ सकती है।',
        },
      ],
    },
    mr: {
      steps: [
        'पासवर्ड नसलेली .zip फाइल निवडा किंवा ड्रॅग करून सोडा, म्हणजे फोल्डर ट्री दिसेल. 300 MB पेक्षा मोठ्या फाइलवर मेमरी इशारा दिसेल.',
        'सर्च, क्विक सिलेक्ट (आकार मर्यादा, पॅटर्न किंवा 10 सर्वात मोठ्या फाइल्स) व सेव्ह पॅटर्न वापरून फाइल्स काढा (Undo सह), किंवा कोणत्याही फोल्डरमध्ये नवीन फाइल्स जोडा.',
        'एक्सपोर्टपूर्वी बदलांची यादी तपासा, कॉम्प्रेशन पातळी निवडा आणि <name>-edited.zip डाउनलोड करा.',
      ],
      privacyLines: [
        'तुमची ZIP तुमच्या डिव्हाइसवरच राहते. वाचणे, एडिट करणे आणि सेव्ह करणे थेट ब्राउझरमध्ये होते; सेव्ह पॅटर्नमध्ये कोणतेही फाइल नाव ठेवले जात नाही.',
        'पासवर्ड असलेल्या (एन्क्रिप्टेड) ZIP फाइल्स चालत नाहीत.',
      ],
      faqs: [
        {
          question: 'ZIP पूर्णपणे न काढता आतील फाइल्स काढता किंवा जोडता येतात का?',
          answer:
            'होय. फाइल्स किंवा फोल्डर निवडून काढा, हव्या त्या मार्गावर नवीन फाइल्स किंवा फोल्डर जोडा, बदलांची यादी पहा आणि नवीन <name>-edited.zip डाउनलोड करा.',
        },
        {
          question: 'पासवर्ड असलेल्या ZIP फाइल्स सपोर्ट होतात का?',
          answer:
            'नाही. एन्क्रिप्टेड ZIP उघडल्यावर हे टूल स्पष्ट संदेश दाखवून थांबते.',
        },
        {
          question: '300 MB पेक्षा मोठ्या फाइलवर इशारा का दिसतो?',
          answer:
            'मोठ्या ZIP फाइल्स एडिट आणि एक्सपोर्ट करताना डिव्हाइसच्या मेमरीमध्ये ठेवल्या जातात. फोनवर किंवा जुन्या लॅपटॉपवर 300 MB पेक्षा मोठ्या फाइल्समुळे वेग कमी होऊ शकतो.',
        },
      ],
    },
  },
};
