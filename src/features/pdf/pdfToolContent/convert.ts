import type { ToolGuideContent } from './types';

export const CONVERT_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  "/convert/word-to-pdf": {
    steps: [
      "Select a .docx Word document from your device.",
      "Adjust page size (A4 or Letter), margins, body text size, and output filename if needed.",
      "Click Convert to PDF and download your finished PDF file.",
    ],
    privacyLines: [
      "The .docx file is parsed with mammoth.js and rendered into a PDF with pdf-lib directly inside your browser.",
      "No document text, tables, or images leave your device.",
    ],
    faqs: [
      {
        question: "What Word formatting is supported?",
        answer: "Headings, paragraphs (bold, italic, underline, links, code), bulleted and numbered lists, tables, and embedded PNG/JPG/WebP/GIF images are converted. Basic conversion; complex layouts such as floating text boxes, columns, headers, footers, or custom fonts may differ.",
      },
      {
        question: "Are older .doc files supported?",
        answer: "No. Only modern .docx files are supported locally in the browser. Re-save older .doc files as .docx in Word or LibreOffice first.",
      },
      {
        question: "Does this upload my Word document to a server?",
        answer: "No. Both mammoth.js and pdf-lib run inside your browser memory after loading dynamically when you convert.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से एक .docx Word file चुनें।",
        "ज़्यादा ज़रूरत हो तो पेज साइज़ (A4 या Letter), मार्जिन, अक्षरों का साइज़ और नई file का नाम बदलें।",
        "PDF बनाने के बटन पर क्लिक करें और तैयार file डाउनलोड करें।",
      ],
      privacyLines: [
        ".docx file को सीधे आपके browser में mammoth.js से पढ़ा जाता है और pdf-lib से PDF बनाया जाता है।",
        "आपके दस्तावेज़ का कोई भी text, टेबल या फ़ोटो डिवाइस से बाहर नहीं जाता।",
      ],
      faqs: [
        {
          question: "Word की कौन-सी डिज़ाइन चीजें PDF में आती हैं?",
          answer: "हेडिंग, पैराग्राफ (बोल्ड, इटैलिक, अंडरलाइन, लिंक), लिस्ट, टेबल और PNG/JPG/WebP/GIF फ़ोटो बनते हैं। यह बेसिक कन्वर्जन है, इसलिए फ्लोटिंग बॉक्स, कॉलम, हेडर-फ़ुटर या खास फ़ॉन्ट थोड़े अलग दिख सकते हैं।",
        },
        {
          question: "क्या पुरानी .doc file सपोर्ट होती हैं?",
          answer: "नहीं। browser में केवल नई .docx file सपोर्ट होती हैं। पुरानी .doc file को पहले Word या LibreOffice में .docx के रूप में सेव कर लें।",
        },
        {
          question: "क्या यह मेरी Word file को किसी सर्वर पर भेजता है?",
          answer: "नहीं। दोनों ज़रूरी लाइब्रेरी आपके browser में लोड होती हैं और सारा काम आपकी डिवाइस की मेमोरी में होता है।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून एक .docx Word file निवडा.",
        "हवं असल्यास पान साइज (A4 किंवा Letter), मार्जिन, अक्षरांचा साइज आणि नवीन file चं नाव बदला.",
        "PDF बनवण्याच्या बटणावर क्लिक करा आणि तयार file डाउनलोड करा.",
      ],
      privacyLines: [
        ".docx file थेट तुमच्या browser मध्ये mammoth.js ने वाचली जाते आणि pdf-lib ने PDF बनते.",
        "तुमच्या डॉक्युमेंटमधलं कोणतंही text, टेबल किंवा फोटो डिवाइसच्या बाहेर जात नाही.",
      ],
      faqs: [
        {
          question: "Word मधील कोणतं डिझाइन PDF मध्ये येतं?",
          answer: "हेडिंग, पॅराग्राफ (बोल्ड, इटॅलिक, अंडरलाइन, लिंक), लिस्ट, टेबल आणि PNG/JPG/WebP/GIF फोटो येतात. हे बेसिक कन्व्हर्जन आहे, त्यामुळे फ्लोटिंग बॉक्स, कॉलम, हेडर-फुटर किंवा खास फॉन्ट थोडे वेगळे दिसू शकतात.",
        },
        {
          question: "जुन्या .doc file चालतात का?",
          answer: "नाही. browser मध्ये फक्त नवीन .docx file चालतात. जुनी .doc file आधी Word किंवा LibreOffice मध्ये .docx म्हणून सेव्ह करून घ्या.",
        },
        {
          question: "हे माझी Word file कोणत्या सर्व्हरवर पाठवतं का?",
          answer: "नाही. दोन्ही लागणाऱ्या लायब्ररी तुमच्या browser मध्ये लोड होतात आणि सगळं काम तुमच्या डिवाइसच्या मेमरीमध्ये होतं.",
        },
      ],
    },
  },
  "/convert/markdown-to-pdf": {
    steps: [
      "Paste Markdown directly into the editor or upload a .md / .markdown file.",
      "Check the live preview and choose page size (A4 or Letter), margins, body font size, and page numbers.",
      "Click Export PDF to generate and download your PDF locally with pdf-lib.",
    ],
    privacyLines: [
      "Markdown is parsed safely into structured elements and exported with pdf-lib directly inside your browser.",
      "Your notes and .md files never leave your device or touch a server.",
    ],
    faqs: [
      {
        question: "Which Markdown syntax is supported?",
        answer: "Basic layout is supported: headings (H1–H6), paragraphs, bold, italic, bold italic, ordered and unordered lists, inline code, fenced code blocks, blockquotes, horizontal rules, and clickable links (http/https/mailto).",
      },
      {
        question: "Are tables, images, or raw HTML converted?",
        answer: "No. To keep processing fast, safe, and lightweight, raw HTML and complex extensions like tables or math blocks are not rendered in the basic layout.",
      },
      {
        question: "Are links clickable in the exported PDF?",
        answer: "Yes. Valid http, https, and mailto links are exported with clickable PDF link annotations.",
      },
    ],
    hi: {
      steps: [
        "Markdown सीधे एडिटर में पेस्ट करें या अपने डिवाइस से .md / .markdown file चुनें।",
        "लाइव प्रीव्यू देखें और पेज साइज़ (A4 या Letter), मार्जिन, अक्षरों का साइज़ व पेज नंबर चुनें।",
        "PDF एक्सपोर्ट बटन पर क्लिक करें और pdf-lib से बनी PDF डाउनलोड करें।",
      ],
      privacyLines: [
        "Markdown को आपके browser के अंदर ही सुरक्षित रूप से पढ़कर pdf-lib से PDF बनाया जाता है।",
        "आपके नोट्स और .md file कभी आपके डिवाइस से बाहर नहीं जाते और न किसी सर्वर तक पहुँचते हैं।",
      ],
      faqs: [
        {
          question: "कौन-सा Markdown सिंटैक्स सपोर्ट होता है?",
          answer: "बेसिक लेआउट सपोर्ट होता है: हेडिंग (H1–H6), पैराग्राफ, बोल्ड, इटैलिक, बोल्ड इटैलिक, नंबर व बुलेट लिस्ट, इनलाइन कोड, कोड ब्लॉक, कोट (blockquote), सीधी लाइन और क्लिक होने वाले लिंक (http/https/mailto)।",
        },
        {
          question: "क्या टेबल, फ़ोटो या कच्चा HTML भी कन्वर्ट होते हैं?",
          answer: "नहीं। प्रोसेसिंग तेज़, सुरक्षित और हल्की रखने के लिए कच्चा HTML और टेबल या मैथ ब्लॉक जैसे जटिल हिस्से बेसिक लेआउट में नहीं बनते।",
        },
        {
          question: "क्या डाउनलोड की गई PDF में लिंक पर क्लिक होता है?",
          answer: "हाँ। सही http, https और mailto लिंक PDF में क्लिक होने वाले लिंक के रूप में सेव होते हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "Markdown थेट एडिटरमध्ये पेस्ट करा किंवा तुमच्या डिवाइसवरून .md / .markdown file निवडा.",
        "लाइव्ह प्रिव्ह्यू तपासा आणि पान साइज (A4 किंवा Letter), मार्जिन, अक्षरांचा साइज व पान क्रमांक निवडा.",
        "PDF एक्सपोर्ट बटणावर क्लिक करा आणि pdf-lib ने तयार झालेली PDF डाउनलोड करा.",
      ],
      privacyLines: [
        "Markdown तुमच्या browser मध्येच सुरक्षितपणे वाचले जाते आणि pdf-lib ने PDF तयार होते.",
        "तुमच्या नोट्स आणि .md file कधीही डिवाइसबाहेर जात नाहीत किंवा सर्व्हरवर पोहोचत नाहीत.",
      ],
      faqs: [
        {
          question: "कोणते Markdown सिंटॅक्स सपोर्ट होते?",
          answer: "बेसिक लेआउट सपोर्ट होते: हेडिंग (H1–H6), पॅराग्राफ, बोल्ड, इटॅलिक, बोल्ड इटॅलिक, नंबर व बुलेट लिस्ट, इनलाइन कोड, कोड ब्लॉक, कोट (blockquote), आडवी रेषा आणि क्लिक होणाऱ्या लिंक (http/https/mailto).",
        },
        {
          question: "टेबल, फोटो किंवा कच्चे HTML कन्व्हर्ट होतात का?",
          answer: "नाही. काम जलद, सुरक्षित आणि हलके ठेवण्यासाठी कच्चे HTML आणि टेबल किंवा मॅथ ब्लॉकसारखे गुंतागुंतीचे भाग बेसिक लेआउटमध्ये दिसत नाहीत.",
        },
        {
          question: "डाउनलोड केलेल्या PDF मध्ये लिंक क्लिक होतात का?",
          answer: "हो. योग्य http, https आणि mailto लिंक PDF मध्ये क्लिक होणाऱ्या लिंक म्हणून सेव्ह होतात.",
        },
      ],
    },
  },
  "/convert/pdf-to-word": {
    steps: [
      "Choose a PDF file from your device.",
      "Wait for selectable text to be extracted locally and adjust page break or filename options if needed.",
      "Click Download .docx to save the Word document.",
    ],
    privacyLines: [
      "Text is read using pdf.js and packaged into a .docx file with the docx library inside your browser memory.",
      "No PDF pages, text, or Word files are uploaded anywhere.",
    ],
    faqs: [
      {
        question: "Does PDF to Word keep images, columns, or original layout?",
        answer: "No. Text only; layout and images are not preserved. Paragraphs are saved cleanly so you can edit or reformat them in Word.",
      },
      {
        question: "Why did my scanned PDF produce no text?",
        answer: "Scanned PDFs have no embedded text layer—they store page pictures. Use Scanned PDF to Text (English), Hindi PDF OCR, or Marathi PDF OCR to read text from scans.",
      },
      {
        question: "Does it work with password-protected PDFs?",
        answer: "Yes. If a PDF is locked, you will be prompted for the password so it can be unlocked locally in memory.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से एक PDF file चुनें।",
        "browser में text निकलने का इंतज़ार करें और चाहें तो पेज ब्रेक या file का नाम बदलें।",
        ".docx file डाउनलोड करके Word में खोलें।",
      ],
      privacyLines: [
        "text को pdf.js से पढ़ा जाता है और docx लाइब्रेरी से आपके browser की मेमोरी में .docx file बनती है।",
        "आपकी PDF का कोई पेज, text या Word file कहीं upload नहीं होती।",
      ],
      faqs: [
        {
          question: "क्या PDF से Word बनाने पर फ़ोटो और पुराना डिज़ाइन बचा रहता है?",
          answer: "नहीं। केवल text निकलता है; डिज़ाइन, कॉलम और फ़ोटो सेव नहीं होते। पैराग्राफ साफ़-सुथरे रहते हैं ताकि आप उन्हें Word में आसानी से एडिट कर सकें।",
        },
        {
          question: "स्कैन की हुई PDF से कोई text क्यों नहीं निकला?",
          answer: "स्कैन PDF में असली text नहीं होता, सिर्फ़ पेज की फ़ोटो होती है। ऐसी file के लिए English, हिन्दी या मराठी PDF OCR टूल इस्तेमाल करें।",
        },
        {
          question: "क्या यह पासवर्ड वाली PDF के साथ काम करता है?",
          answer: "हाँ। अगर PDF लॉक है, तो आपसे पासवर्ड पूछा जाएगा ताकि file आपके डिवाइस की मेमोरी में खुल सके।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून एक PDF file निवडा.",
        "browser मध्ये text निघेपर्यंत थांबा आणि हवं तर पान ब्रेक किंवा file चं नाव बदला.",
        ".docx file डाउनलोड करून Word मध्ये उघडा.",
      ],
      privacyLines: [
        "text pdf.js ने वाचलं जातं आणि docx लायब्ररीने तुमच्या browser मेमरीमध्ये .docx file तयार होते.",
        "तुमच्या PDF मधलं कोणतंही पान, text किंवा Word file कुठेही अपलोड होत नाही.",
      ],
      faqs: [
        {
          question: "PDF मधून Word बनवल्यावर फोटो आणि जुनं डिझाइन टिकतं का?",
          answer: "नाही. फक्त text निघतं; डिझाइन, कॉलम आणि फोटो सेव्ह होत नाहीत. पॅराग्राफ स्वच्छ राहतात, त्यामुळे तुम्ही Word मध्ये सहज एडिट करू शकता.",
        },
        {
          question: "स्कॅन केलेल्या PDF मधून text का नाही निघालं?",
          answer: "स्कॅन PDF मध्ये खरं text नसतं, फक्त पानाचा फोटो असतो. अशा file साठी English, मराठी किंवा हिंदी PDF OCR टूल वापरा.",
        },
        {
          question: "पासवर्ड असलेल्या PDF वर हे चालतं का?",
          answer: "हो. PDF लॉक असेल तर तुम्हाला पासवर्ड विचारला जाईल, म्हणजे file तुमच्या डिवाइसच्या मेमरीमध्ये उघडता येईल.",
        },
      ],
    },
  },
};
