import type { ToolGuideContent } from '../../../pdf/pdfToolContent/types';

export const CREATE_PRIVACY_IMAGE_METADATA_CONTENT: Record<string, ToolGuideContent> = {
  '/image/metadata': {
    steps: [
      'Drop one or more JPG, PNG, or WebP photos to inspect readable EXIF, camera, and GPS tags.',
      'Pick an output format (PNG, JPG, or WebP) and quality setting.',
      'Re-encode via Canvas and download the clean copy (individually or as a ZIP for batches).',
    ],
    privacyLines: [
      'EXIF parsing and Canvas re-encoding happen strictly inside browser memory.',
      'Your photos and any embedded GPS coordinates never leave your device.',
    ],
    faqs: [
      {
        question: 'How does metadata removal work?',
        answer: 'The image pixels are drawn onto a fresh HTML Canvas and re-encoded, stripping EXIF, GPS, XMP, IPTC, and text chunks.',
      },
      {
        question: 'Does re-encoding remove everything from a file?',
        answer: 'Standard metadata blocks are stripped, though visual information inside the pixels themselves (such as visible timestamps or watermarks) stays.',
      },
      {
        question: 'Will my photo turn sideways after stripping EXIF orientation?',
        answer: 'No. Orientation is baked into the exported pixel layout so the cleaned photo stays upright.',
      },
    ],
    hi: {
      steps: [
        'JPG, PNG या WebP फ़ोटो डालें और उसमें छुपी EXIF, कैमरे और GPS जानकारी देखें।',
        'नई file का फ़ॉर्मेट (PNG, JPG या WebP) और quality चुनें।',
        'Canvas से दोबारा बनाकर साफ़ की गई फ़ोटो डाउनलोड करें।',
      ],
      privacyLines: [
        'EXIF जाँचने और नई फ़ोटो बनाने का पूरा काम आपके browser की मेमोरी में होता है।',
        'आपकी फ़ोटो और उसकी GPS location कभी डिवाइस से बाहर नहीं जाती।',
      ],
      faqs: [
        {
          question: 'फ़ोटो से जानकारी हटाने का काम कैसे होता है?',
          answer: 'फ़ोटो के पिक्सल एक नए HTML Canvas पर बनाए जाते हैं और दोबारा सेव किए जाते हैं, जिससे EXIF, GPS, XMP और IPTC डेटा हट जाता है।',
        },
        {
          question: 'क्या इससे फ़ोटो में दिखने वाली तारीख या वॉटरमार्क भी हट जाते हैं?',
          answer: 'नहीं। केवल फ़ोटो के अंदर छुपा डेटा हटता है। जो जानकारी फ़ोटो के ऊपर तस्वीर में दिखती है, वह वहीं रहती है।',
        },
        {
          question: 'EXIF हटाने के बाद क्या मेरी फ़ोटो टेढ़ी हो जाएगी?',
          answer: 'नहीं। सही दिशा (orientation) पहले ही पिक्सल में सेव हो जाती है, इसलिए साफ़ की गई फ़ोटो सीधी ही रहती है।',
        },
      ],
    },
    mr: {
      steps: [
        'JPG, PNG किंवा WebP फोटो निवडा आणि त्यातील लपलेली EXIF, कॅमेरा आणि GPS माहिती पहा.',
        'नवीन file चा फॉरमॅट (PNG, JPG किंवा WebP) आणि quality निवडा.',
        'Canvas वरून पुन्हा तयार करून स्वच्छ केलेला फोटो डाउनलोड करा.',
      ],
      privacyLines: [
        'EXIF तपासण्याचं आणि नवीन फोटो तयार करण्याचं सगळं काम तुमच्या browser मेमरीमध्ये होतं.',
        'तुमचा फोटो आणि त्याची GPS location कधीही डिवाइसच्या बाहेर जात नाही.',
      ],
      faqs: [
        {
          question: 'फोटोमधून माहिती कशी काढली जाते?',
          answer: 'फोटोचे पिक्सेल एका नवीन HTML Canvas वर काढून पुन्हा सेव्ह केले जातात, त्यामुळे EXIF, GPS, XMP आणि IPTC डेटा निघून जातो.',
        },
        {
          question: 'याने फोटोवर दिसणारी तारीख किंवा वॉटरमार्कही निघतो का?',
          answer: 'नाही. फक्त फोटोच्या आत लपलेला डेटा निघतो. जी माहिती थेट फोटोवर चित्रात दिसते, ती तशीच राहते.',
        },
        {
          question: 'EXIF काढल्यावर माझा फोटो वाकडा होईल का?',
          answer: 'नाही. फोटोची योग्य दिशा (orientation) आधीच पिक्सेलमध्ये सेव्ह होते, त्यामुळे स्वच्छ केलेला फोटो सरळच राहतो.',
        },
      ],
    },
  },
};
