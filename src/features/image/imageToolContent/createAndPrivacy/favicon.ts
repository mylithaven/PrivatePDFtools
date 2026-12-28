import type { ToolGuideContent } from '../../../pdf/pdfToolContent/types';

export const CREATE_PRIVACY_IMAGE_FAVICON_CONTENT: Record<string, ToolGuideContent> = {
  '/image/favicon': {
    steps: [
      'Upload a logo or square image (512×512 PNG or SVG works best).',
      'Adjust fit mode (contain or cover), background color or transparency, padding, and corner radius while checking the live previews.',
      'Click Generate favicon ZIP to download all five PNG icons (16, 32, 180, 192, 512 px) and copy the HTML snippet for your site head.',
    ],
    privacyLines: [
      'All five PNG icons and the ZIP file are generated locally in your browser using Canvas and JSZip.',
      'Your brand artwork is never uploaded to any external server.',
    ],
    faqs: [
      {
        question: 'Which icon sizes are included in the ZIP?',
        answer: 'You get favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png (180×180), icon-192.png, and icon-512.png.',
      },
      {
        question: 'How do I keep tiny 16×16 and 32×32 icons looking sharp?',
        answer: 'Use a simple, high-contrast symbol with minimal text and leave little or no padding. The generator also uses multi-step downsampling for crisper edges.',
      },
      {
        question: 'Where do I paste the HTML snippet?',
        answer: 'Upload the extracted PNG files to your website root folder and paste the copied <link> tags inside the <head> section of your HTML.',
      },
    ],
    hi: {
      steps: [
        'एक लोगो या चौकोर फ़ोटो चुनें (512×512 PNG या SVG से सबसे साफ़ नतीजा मिलता है)।',
        'लाइव प्रीव्यू देखते हुए फ़िट मोड (अंदर फ़िट या पूरा भरें), बैकग्राउंड रंग या पारदर्शी, पैडिंग और गोल कोने सेट करें।',
        'फ़ेविकॉन ZIP बनाएँ दबाएँ ताकि पाँचों PNG आइकॉन (16, 32, 180, 192, 512 px) डाउनलोड हों और HTML कोड कॉपी करें।',
      ],
      privacyLines: [
        'पाँचों PNG आइकॉन और ZIP file आपके browser के अंदर ही Canvas और JSZip से बनाए जाते हैं।',
        'आपका लोगो या ब्रांड इमेज कभी किसी बाहरी सर्वर पर अपलोड नहीं होती।',
      ],
      faqs: [
        {
          question: 'ZIP में कौन-कौन से साइज़ के आइकॉन मिलते हैं?',
          answer: 'आपको favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png (180×180), icon-192.png और icon-512.png मिलते हैं।',
        },
        {
          question: 'छोटे 16×16 और 32×32 आइकॉन साफ़ कैसे दिखेंगे?',
          answer: 'कम text और तेज़ कंट्रास्ट वाला साधारण चिह्न चुनें व पैडिंग कम रखें। यह टूल बेहतर शार्पनेस के लिए कई चरणों में छोटा करता है।',
        },
        {
          question: 'कॉपी किया हुआ HTML कोड कहाँ पेस्ट करना है?',
          answer: 'निकाली गई PNG files अपनी वेबसाइट के रूट फ़ोल्डर में डालें और कॉपी किए <link> टैग HTML के <head> हिस्से में पेस्ट करें।',
        },
      ],
    },
    mr: {
      steps: [
        'एक लोगो किंवा चौरस फोटो निवडा (512×512 PNG किंवा SVG वर सर्वोत्तम स्पष्टता मिळते).',
        'लाइव्ह प्रिव्ह्यू पाहत फिट मोड (आत बसवा किंवा पूर्ण भरा), बॅकग्राउंड रंग किंवा पारदर्शक, पॅडिंग आणि गोल कोपरे सेट करा.',
        'फेव्हिकॉन ZIP बनवा वर क्लिक करून पाचही PNG आयकॉन (16, 32, 180, 192, 512 px) डाउनलोड करा आणि HTML कोड कॉपी करा.',
      ],
      privacyLines: [
        'पाचही PNG आयकॉन आणि ZIP file तुमच्या browser मध्येच Canvas आणि JSZip ने बनवली जाते.',
        'तुमचा लोगो किंवा ब्रँड इमेज कधीही कोणत्याही बाहेरील सर्व्हरवर अपलोड होत नाही.',
      ],
      faqs: [
        {
          question: 'ZIP मध्ये कोणत्या आकाराचे आयकॉन मिळतात?',
          answer: 'तुम्हाला favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png (180×180), icon-192.png आणि icon-512.png मिळतात.',
        },
        {
          question: 'लहान 16×16 आणि 32×32 आयकॉन स्पष्ट कसे दिसतील?',
          answer: 'कमी text आणि चांगला कॉन्ट्रास्ट असलेले साधे चिन्ह वापरा व पॅडिंग कमी ठेवा. हा टूल स्पष्ट कडांसाठी टप्प्याटप्प्याने आकार लहान करतो.',
        },
        {
          question: 'कॉपी केलेला HTML कोड कुठे पेस्ट करायचा?',
          answer: 'बाहेर काढलेल्या PNG files तुमच्या वेबसाइटच्या रूट फोल्डरमध्ये ठेवा आणि कॉपी केलेले <link> टॅग HTML च्या <head> भागात पेस्ट करा.',
        },
      ],
    },
  },
};
