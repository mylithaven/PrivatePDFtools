import type { ToolGuideContent } from '../types';

export const OPTIMIZE_OCR_TO_PDF_CONTENT: Record<string, ToolGuideContent> = {
  "/pdf/images-to-pdf": {
    steps: [
      "Add one or more JPG, PNG, or WebP images.",
      "Drag to reorder images and choose page size, orientation, and margins.",
      "Build and download the resulting PDF.",
    ],
    privacyLines: [
      "Images are read locally in browser memory and embedded into a PDF with pdf-lib.",
      "Your photos never touch a remote server.",
    ],
    faqs: [
      {
        question: "Which image formats are supported?",
        answer: "JPG, PNG, and WebP images are supported directly in the browser.",
      },
      {
        question: "Can each PDF page match the size of its image?",
        answer: "Yes. Pick \"Match image\" for native dimensions, or pick A4 or Letter for uniform document pages.",
      },
      {
        question: "Does image order affect the PDF page order?",
        answer: "Yes. Pages appear in the exact order shown in your image list.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से एक या ज़्यादा JPG, PNG या WebP फ़ोटो चुनें।",
        "फ़ोटो को खींचकर सही क्रम में लगाएँ और पेज साइज़, दिशा व मार्जिन सेट करें।",
        "PDF बनाने के बटन पर क्लिक करें और तैयार PDF file डाउनलोड करें।",
      ],
      privacyLines: [
        "फ़ोटो आपके browser की मेमोरी में पढ़ी जाती हैं और pdf-lib से सीधे PDF में जुड़ती हैं।",
        "आपकी निजी तस्वीरें या दस्तावेज़ कभी किसी दूर के सर्वर पर नहीं जाते।",
      ],
      faqs: [
        {
          question: "कौन-कौन से फ़ोटो फ़ॉर्मेट सपोर्ट होते हैं?",
          answer: "browser में सीधे JPG, PNG और WebP फ़ोटो बिना किसी अपलोड के सपोर्ट होती हैं।",
        },
        {
          question: "सुझाव: क्या हर PDF पेज का साइज़ फ़ोटो जितना रखा जा सकता है?",
          answer: "हाँ। असली साइज़ के लिए \"Match image\" चुनें, या सभी पेजों को एक बराबर रखने के लिए A4 या Letter चुनें।",
        },
        {
          question: "क्या फ़ोटो का क्रम बदलने से PDF के पेजों का क्रम बदलता है?",
          answer: "हाँ। लिस्ट में फ़ोटो जिस क्रम में दिखती हैं, PDF के पेज बिल्कुल उसी क्रम में बनते हैं। बहुत भारी फ़ोटो होने पर पहले फ़ोटो छोटी कर लें।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून एक किंवा जास्त JPG, PNG किंवा WebP फोटो निवडा.",
        "फोटो ओढून योग्य क्रमाने लावा आणि पान साइज, दिशा व मार्जिन ठरवा.",
        "PDF बनवण्याच्या बटणावर क्लिक करा आणि तयार PDF file डाउनलोड करा.",
      ],
      privacyLines: [
        "फोटो तुमच्या browser मेमरीमध्ये वाचले जातात आणि pdf-lib ने थेट PDF मध्ये जोडले जातात.",
        "तुमचे वैयक्तिक फोटो किंवा कागदपत्रे कधीही बाहेरच्या सर्व्हरवर जात नाहीत.",
      ],
      faqs: [
        {
          question: "कोणते फोटो फॉरमॅट चालतात?",
          answer: "browser मध्ये थेट JPG, PNG आणि WebP फोटो अपलोडशिवाय चालतात.",
        },
        {
          question: "टीप: प्रत्येक PDF पानाचा साइज फोटोएवढा ठेवता येतो का?",
          answer: "हो. मूळ आकारासाठी \"Match image\" निवडा, किंवा सर्व पानं सारख्या आकाराची ठेवण्यासाठी A4 किंवा Letter निवडा.",
        },
        {
          question: "फोटोचा क्रम बदलल्यास PDF मधील पानांचा क्रम बदलतो का?",
          answer: "हो. लिस्टमध्ये फोटो ज्या क्रमाने असतील, त्याच क्रमाने PDF मध्ये पानं तयार होतात. खूप मोठे फोटो असल्यास आधी त्यांचा साइज कमी करा.",
        },
      ],
    },
  },
  "/pdf/text-to-pdf": {
    steps: [
      "Type or paste text, or load a plain .txt file.",
      "Select page size (A4 or Letter), font size, and page margins.",
      "Click Create PDF and download your document.",
    ],
    privacyLines: [
      "Text layout and pagination run locally in browser memory using pdf-lib.",
      "Your notes and text files are never uploaded anywhere.",
    ],
    faqs: [
      {
        question: "Does long text wrap across multiple pages automatically?",
        answer: "Yes. Lines wrap to fit the chosen page width and flow onto new pages automatically.",
      },
      {
        question: "Can I upload a .txt file instead of pasting?",
        answer: "Yes. You can load a local .txt file directly into the editor before generating the PDF.",
      },
      {
        question: "Which characters are supported?",
        answer: "Standard PDF built-in Helvetica (WinAnsi) characters are supported cleanly.",
      },
    ],
    hi: {
      steps: [
        "text लिखें या पेस्ट करें, या कोई सादी .txt file चुनें।",
        "पेज साइज़ (A4 या Letter), फ़ॉन्ट साइज़ और मार्जिन चुनें।",
        "PDF बनाएँ पर क्लिक करें और तैयार दस्तावेज़ डाउनलोड करें।",
      ],
      privacyLines: [
        "text लेआउट और पेज बनाने का काम pdf-lib से सीधे आपके browser की मेमोरी में होता है।",
        "आपके नोट्स और text file कभी कहीं upload नहीं होते।",
      ],
      faqs: [
        {
          question: "क्या लंबा text अपने-आप कई पेजों में आ जाता है?",
          answer: "हाँ। लाइनें पेज की चौड़ाई के हिसाब से अपने-आप मुड़ती हैं और नए पेजों पर चली जाती हैं।",
        },
        {
          question: "क्या पेस्ट करने के बजाय .txt file अपलोड कर सकते हैं?",
          answer: "हाँ। PDF बनाने से पहले आप लोकल .txt file सीधे एडिटर में खोल सकते हैं।",
        },
        {
          question: "कौन-से अक्षर सही से सपोर्ट होते हैं?",
          answer: "PDF के मानक Helvetica (WinAnsi) अक्षर साफ़ दिखते हैं। देवनागरी या इमोजी \"?\" के रूप में दिख सकते हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "text टाइप करा किंवा पेस्ट करा, किंवा साधी .txt file निवडा.",
        "पान साइज (A4 किंवा Letter), फॉन्ट साइज आणि मार्जिन निवडा.",
        "PDF बनवा बटणावर क्लिक करा आणि तयार डॉक्युमेंट डाउनलोड करा.",
      ],
      privacyLines: [
        "text लेआउट आणि पानं तयार करण्याचं काम pdf-lib ने थेट तुमच्या browser मेमरीमध्ये होतं.",
        "तुमच्या नोट्स आणि text file कधीही कुठेही अपलोड होत नाहीत.",
      ],
      faqs: [
        {
          question: "लांब text आपोआप अनेक पानांवर जातो का?",
          answer: "हो. ओळी पानाच्या रुंदीनुसार आपोआप जुळतात आणि नवीन पानांवर पुढे जातात.",
        },
        {
          question: "पेस्ट करण्याऐवजी .txt file निवडता येते का?",
          answer: "हो. PDF बनवण्याआधी तुम्ही लोकल .txt file थेट एडिटरमध्ये उघडू शकता.",
        },
        {
          question: "कोणती अक्षरे नीट सपोर्ट होतात?",
          answer: "PDF मधील मानक Helvetica (WinAnsi) अक्षरे स्वच्छ दिसतात. देवनागरी किंवा इमोजी \"?\" म्हणून दिसू शकतात.",
        },
      ],
    },
  },
};
