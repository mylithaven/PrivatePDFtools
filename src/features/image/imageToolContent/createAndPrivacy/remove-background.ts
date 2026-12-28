import type { ToolGuideContent } from '../../../pdf/pdfToolContent/types';

export const CREATE_PRIVACY_IMAGE_REMOVE_BACKGROUND_CONTENT: Record<string, ToolGuideContent> = {
  '/image/remove-background': {
    steps: [
      'Click Download model to cache the local Xenova/modnet model and ONNX Runtime in your browser (~20–23 MB, stored under toolkit-models-v1).',
      'Choose a portrait or photo of a person (images are automatically resized to at most 1024 px for smooth local processing).',
      'Click Remove background, preview the transparent result on the checkerboard, and download as a PNG.',
    ],
    privacyLines: [
      'The AI model runs strictly inside a browser Web Worker using self-hosted files under /models/ and /ort/ with remote downloads disabled.',
      'Your photos never leave your device, and no third-party CDNs or Hugging Face servers are contacted.',
    ],
    faqs: [
      {
        question: 'What types of photos work best?',
        answer: 'Best for people and portraits. Because the lightweight MODNet model is trained for portrait matting, complex objects or products may have rough edges.',
      },
      {
        question: 'Is the model downloaded every time I visit the site?',
        answer: 'No. It is only downloaded when you click "Download model" and cached under "toolkit-models-v1" so future visits work immediately (and app updates do not wipe it). It is never precached during normal site visits.',
      },
      {
        question: 'Why are images resized to 1024 px before removing the background?',
        answer: 'Resizing the longest edge to 1024 px keeps memory use and processing time practical on laptops and mobile phones, while WebGPU acceleration is used when supported with automatic WASM fallback.',
      },
    ],
    hi: {
      steps: [
        'पहली बार मॉडल डाउनलोड बटन पर क्लिक करके लोकल MODNet मॉडल (~20–23 MB) अपने browser में सेव करें।',
        'किसी व्यक्ति या पोर्ट्रेट की फ़ोटो चुनें (आसान प्रोसेसिंग के लिए बड़ी फ़ोटो अपने-आप 1024 px तक छोटी हो जाती है)।',
        'बैकग्राउंड हटाएँ, चेकरबोर्ड पर पारदर्शी प्रीव्यू देखें और PNG में डाउनलोड करें।',
      ],
      privacyLines: [
        'AI मॉडल आपके browser के अंदर Web Worker में चलता है और इसी साइट पर होस्ट की गई files इस्तेमाल करता है।',
        'आपकी फ़ोटो डिवाइस से बाहर नहीं जाती और किसी बाहरी सर्वर या CDN से संपर्क नहीं होता।',
      ],
      faqs: [
        {
          question: 'किस तरह की फ़ोटो पर सबसे अच्छा रिज़ल्ट मिलता है?',
          answer: 'यह टूल लोगों और पोर्ट्रेट फ़ोटो के लिए सबसे अच्छा काम करता है। मॉडल हल्का और पोर्ट्रेट के लिए बना है, इसलिए बाकी चीज़ों या प्रोडक्ट के किनारे थोड़े रफ़ दिख सकते हैं।',
        },
        {
          question: 'क्या हर बार साइट खोलने पर मॉडल डाउनलोड होगा?',
          answer: 'नहीं। मॉडल केवल आपके क्लिक करने पर डाउनलोड होता है और browser के कैश में सेव रहता है, इसलिए अगली बार तुरंत काम करता है।',
        },
        {
          question: 'बैकग्राउंड हटाने से पहले फ़ोटो 1024 px क्यों की जाती है?',
          answer: 'ऐसा करने से फ़ोन और लैपटॉप की मेमोरी ज़्यादा नहीं भरती और काम जल्दी पूरा होता है। सपोर्ट होने पर WebGPU, वरना WASM का उपयोग होता है।',
        },
      ],
    },
    mr: {
      steps: [
        'पहिल्यांदा मॉडेल डाउनलोड बटणावर क्लिक करून लोकल MODNet मॉडेल (~20–23 MB) तुमच्या browser मध्ये सेव्ह करा.',
        'माणसाचा किंवा पोर्ट्रेट फोटो निवडा (सोप्या प्रोसेसिंगसाठी मोठा फोटो आपोआप 1024 px पर्यंत लहान होतो).',
        'बॅकग्राउंड काढा, चेकरबोर्डवर पारदर्शक प्रिव्ह्यू पहा आणि PNG मध्ये डाउनलोड करा.',
      ],
      privacyLines: [
        'AI मॉडेल तुमच्या browser मधील Web Worker मध्ये चालतं आणि या साइटवरच ठेवलेल्या files वापरतं.',
        'तुमचा फोटो डिवाइसच्या बाहेर जात नाही आणि कोणत्याही बाहेरच्या सर्व्हर किंवा CDN शी संपर्क होत नाही.',
      ],
      faqs: [
        {
          question: 'कोणत्या प्रकारच्या फोटोवर सर्वात चांगलं काम होतं?',
          answer: 'हा टूल माणसांच्या आणि पोर्ट्रेट फोटोवर सर्वात चांगला चालतो. मॉडेल हलकं आणि पोर्ट्रेटसाठी बनवलं असल्यामुळे इतर वस्तू किंवा प्रॉडक्टच्या कडा थोड्या खरबरीत दिसू शकतात.',
        },
        {
          question: 'प्रत्येक वेळी साइट उघडल्यावर मॉडेल डाउनलोड होतं का?',
          answer: 'नाही. मॉडेल फक्त तुम्ही क्लिक केल्यावर डाउनलोड होतं आणि browser कॅशमध्ये सेव्ह राहतं, त्यामुळे पुढच्या वेळी लगेच चालतं.',
        },
        {
          question: 'बॅकग्राउंड काढण्याआधी फोटो 1024 px का केला जातो?',
          answer: 'असं केल्यामुळे फोन आणि लॅपटॉपची मेमरी जास्त भरत नाही आणि काम लवकर होतं. सपोर्ट असेल तेव्हा WebGPU, नाहीतर WASM वापरलं जातं.',
        },
      ],
    },
  },
};
