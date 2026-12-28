import type { ToolGuideContent } from '../../../pdf/pdfToolContent/types';

export const CREATE_PRIVACY_IMAGE_BLUR_CONTENT: Record<string, ToolGuideContent> = {
  '/image/blur': {
    steps: [
      'Choose a JPG, PNG, WebP, or BMP image from your device.',
      'Select Blur, Pixelate, or Solid black, then drag rectangles over the areas you want to hide.',
      'Drag boxes to reposition, use Undo or Remove box as needed, pick an output format, and click Apply & download.',
    ],
    privacyLines: [
      'All drawing, blurring, pixelation, black-out rendering, and image exports run locally on browser Canvas.',
      'Re-encoding through Canvas also strips original EXIF metadata, and your image never leaves your device.',
    ],
    faqs: [
      {
        question: 'Is blur safe for hiding passwords, IDs, or private numbers?',
        answer: 'No. Blur and pixelation are weaker than a solid black block because blurred text or faces can sometimes be guessed or partially recovered. Always use Solid black for sensitive information.',
      },
      {
        question: 'Does the download keep my image’s original resolution?',
        answer: 'Yes. The live preview scales large images to fit smoothly on screen, while the exported file renders every box at full original pixel dimensions.',
      },
      {
        question: 'Does this work with touch screens on phones and tablets?',
        answer: 'Yes. Pointer events with touch-action disabled on the canvas let you draw and move rectangles smoothly with a finger without scrolling the page.',
      },
    ],
    hi: {
      steps: [
        'अपने डिवाइस से कोई JPG, PNG, WebP या BMP फ़ोटो चुनें।',
        'ब्लर, पिक्सल या ठोस काला बॉक्स चुनें, फिर फ़ोटो पर छिपाने वाली जगह पर बॉक्स खींचें।',
        'बॉक्स को खिसकाकर सही सेट करें, PNG या JPG फ़ॉर्मेट चुनें और डाउनलोड करें।',
      ],
      privacyLines: [
        'बॉक्स बनाना, ब्लर या काला करना और नई फ़ोटो सेव करना सीधे आपके browser में होता है।',
        'दोबारा सेव करने से पुरानी EXIF जानकारी भी हट जाती है और फ़ोटो डिवाइस से बाहर नहीं जाती।',
      ],
      faqs: [
        {
          question: 'चेतावनी: क्या पासवर्ड, नंबर या ID छिपाने के लिए ब्लर सुरक्षित है?',
          answer: 'नहीं। ब्लर या पिक्सल किए गए अक्षर कभी-कभी पढ़े जा सकते हैं। पासवर्ड, Aadhaar, PAN या बैंक नंबर के लिए हमेशा ठोस काला बॉक्स (Solid black) चुनें।',
        },
        {
          question: 'क्या डाउनलोड की गई फ़ोटो असली साइज़ जितनी साफ़ रहती है?',
          answer: 'हाँ। स्क्रीन पर प्रीव्यू फ़िट दिखता है, लेकिन डाउनलोड होने वाली फ़ोटो पूरे असली रिज़ॉल्यूशन में बनती है।',
        },
        {
          question: 'सुझाव: क्या यह फ़ोन और टैबलेट की टच स्क्रीन पर भी चलता है?',
          answer: 'हाँ। फ़ोटो पर उँगली से बॉक्स खींचते समय पेज ऊपर-नीचे नहीं खिसकता, इसलिए मोबाइल पर भी आसानी से चलता है।',
        },
      ],
    },
    mr: {
      steps: [
        'तुमच्या डिवाइसवरून कोणताही JPG, PNG, WebP किंवा BMP फोटो निवडा.',
        'ब्लर, पिक्सेल किंवा काळा बॉक्स निवडा आणि लपवायच्या भागावर बोटाने किंवा माउसने चौकोन काढा.',
        'बॉक्स सरकवून नीट बसवा, PNG किंवा JPG फॉरमॅट निवडा आणि डाउनलोड करा.',
      ],
      privacyLines: [
        'चौकोन काढणं, ब्लर किंवा काळा करणं आणि नवीन फोटो सेव्ह करणं हे सगळं थेट तुमच्या browser मध्ये होतं.',
        'पुन्हा सेव्ह केल्यामुळे जुनी EXIF माहितीही निघून जाते आणि फोटो डिवाइसच्या बाहेर जात नाही.',
      ],
      faqs: [
        {
          question: 'चेतावणी: पासवर्ड, नंबर किंवा ID लपवण्यासाठी ब्लर सुरक्षित आहे का?',
          answer: 'नाही. ब्लर किंवा पिक्सेल केलेला भाग कधीकधी ओळखता येऊ शकतो. पासवर्ड, Aadhaar, PAN किंवा बँक नंबरसाठी नेहमी काळा बॉक्स (Solid black) वापरा.',
        },
        {
          question: 'डाउनलोड केलेल्या फोटोची मूळ स्पष्टता टिकून राहते का?',
          answer: 'हो. स्क्रीनवर प्रिव्ह्यू लहान दिसला तरी डाउनलोड होणारा फोटो मूळ पूर्ण आकारात तयार होतो.',
        },
        {
          question: 'टीप: हे फोन आणि टॅबलेटच्या टच स्क्रीनवर चालतं का?',
          answer: 'हो. फोटोवर बोटाने चौकोन काढताना पान वर-खाली हलत नाही, त्यामुळे फोनवरही सहज वापरता येतं.',
        },
      ],
    },
  },
};
