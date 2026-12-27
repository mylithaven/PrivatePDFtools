import type { ToolGuideContent } from './types';

export const ORGANIZE_PDF_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  "/pdf/merge": {
    steps: [
      "Drop two or more PDF files into the picker.",
      "Drag files or use the arrow buttons to set the exact order.",
      "Click Merge PDFs and download the combined document.",
    ],
    privacyLines: [
      "Pages are combined locally in your browser memory using pdf-lib, with zero file uploads.",
      "Removing files, resetting the tool, or closing the tab clears your PDFs from memory.",
    ],
    faqs: [
      {
        question: "Can I reorder pages or files before merging?",
        answer: "You can reorder the PDF files in the list before merging. To reorder individual pages afterward, open the result in Page Editor.",
      },
      {
        question: "What happens if one of my PDFs is password-protected?",
        answer: "You will be prompted for the password so the tool can unlock that file in memory on your device.",
      },
      {
        question: "Is there a file size limit?",
        answer: "There is no server limit, but browser memory limits apply. Warnings appear above 50 MB per file or 200 MB total.",
      },
    ],
    hi: {
      steps: [
        "दो या ज़्यादा PDF file चुनें।",
        "file को ऊपर-नीचे खींचकर या तीर बटन से सही क्रम में लगाएँ।",
        "PDF जोड़ने के बटन पर क्लिक करें और नई file डाउनलोड करें।",
      ],
      privacyLines: [
        "सारा काम आपके browser की मेमोरी में pdf-lib से होता है। आपकी file इस डिवाइस से बाहर नहीं जाती।",
        "file हटाने, रीसेट करने या टैब बंद करने पर आपकी PDF मेमोरी से साफ़ हो जाती हैं।",
      ],
      faqs: [
        {
          question: "क्या जोड़ने से पहले मैं file का क्रम बदल सकता हूँ?",
          answer: "हाँ, जोड़ने से पहले आप लिस्ट में PDF file का क्रम बदल सकते हैं। अगर बाद में अलग-अलग पेज आगे-पीछे करने हों, तो पेज एडिटर टूल इस्तेमाल करें।",
        },
        {
          question: "अगर किसी PDF पर पासवर्ड लगा हो तो क्या होगा?",
          answer: "आपसे पासवर्ड पूछा जाएगा ताकि यह टूल आपके डिवाइस की मेमोरी में उस file को खोल सके। पासवर्ड कहीं भेजा नहीं जाता।",
        },
        {
          question: "क्या file के साइज़ की कोई सीमा है?",
          answer: "सर्वर की कोई सीमा नहीं है, लेकिन browser की मेमोरी की सीमा लागू होती है। 50 MB से बड़ी एक file या कुल 200 MB से ज़्यादा होने पर चेतावनी दिखती है।",
        },
      ],
    },
    mr: {
      steps: [
        "दोन किंवा जास्त PDF file निवडा.",
        "file वर-खाली ओढून किंवा बाण बटण वापरून योग्य क्रमाने लावा.",
        "PDF जोडा बटणावर क्लिक करा आणि नवीन file डाउनलोड करा.",
      ],
      privacyLines: [
        "सगळं काम तुमच्या browser मेमरीमध्ये pdf-lib वापरून होतं. तुमची file या डिवाइसच्या बाहेर जात नाही.",
        "file काढली, Reset केलं किंवा टॅब बंद केला की तुमच्या PDF मेमरीमधून साफ होतात.",
      ],
      faqs: [
        {
          question: "जोडण्याआधी मी file चा क्रम बदलू शकतो का?",
          answer: "हो, जोडण्याआधी तुम्ही लिस्टमध्ये PDF file चा क्रम बदलू शकता. नंतर वेगळी पानं पुढे-मागे करायची असतील, तर पेज एडिटर टूल वापरा.",
        },
        {
          question: "एखाद्या PDF ला पासवर्ड असेल तर काय होईल?",
          answer: "तुम्हाला पासवर्ड विचारला जाईल, जेणेकरून टूल तुमच्या डिवाइसच्या मेमरीमध्ये ती file उघडू शकेल. पासवर्ड कुठेही पाठवला जात नाही.",
        },
        {
          question: "file च्या साइजची काही मर्यादा आहे का?",
          answer: "सर्व्हरची मर्यादा नाही, पण browser च्या मेमरीची मर्यादा लागते. एक file 50 MB पेक्षा मोठी किंवा एकूण 200 MB पेक्षा जास्त असल्यास चेतावणी दिसते.",
        },
      ],
    },
  },
  "/pdf/split": {
    steps: [
      "Choose a PDF file from your device.",
      "Pick custom page ranges or choose to split every page into its own PDF.",
      "Download the split PDF or a ZIP archive containing all generated files.",
    ],
    privacyLines: [
      "Your PDF is split directly in browser memory using pdf-lib and packaged with JSZip.",
      "No document pages or extracted ranges are sent over the network.",
    ],
    faqs: [
      {
        question: "How should I write custom page ranges?",
        answer: "Use commas and hyphens, such as \"1-3, 5, 8-10\". Each range can be saved as its own file.",
      },
      {
        question: "Does splitting re-compress or lower page quality?",
        answer: "No. Existing PDF pages are copied into new PDFs without re-rendering them.",
      },
      {
        question: "When does Split PDF download a ZIP file?",
        answer: "Whenever your split produces more than one output PDF, the files are bundled into a single ZIP download.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से एक PDF file चुनें।",
        "अपनी पसंद के पेज नंबर लिखें या हर पेज को अलग PDF बनाने का विकल्प चुनें।",
        "तैयार PDF डाउनलोड करें, या एक से ज़्यादा file होने पर ZIP डाउनलोड करें।",
      ],
      privacyLines: [
        "आपकी PDF सीधे browser की मेमोरी में pdf-lib से अलग होती है और JSZip से ZIP बनती है।",
        "आपके दस्तावेज़ का कोई भी पेज या जानकारी इंटरनेट पर नहीं भेजी जाती।",
      ],
      faqs: [
        {
          question: "पेज नंबर की रेंज कैसे लिखनी चाहिए?",
          answer: "कॉमा और हाइफ़न का इस्तेमाल करें, जैसे \"1-3, 5, 8-10\"। हर रेंज को अलग file के रूप में सेव किया जा सकता है।",
        },
        {
          question: "क्या PDF स्प्लिट करने से पेज की quality कम होती है?",
          answer: "नहीं। पुराने पेज बिना दोबारा बनाए सीधे नई PDF में कॉपी किए जाते हैं, इसलिए quality वैसी ही रहती है।",
        },
        {
          question: "ZIP file कब डाउनलोड होती है?",
          answer: "जब एक से ज़्यादा PDF file बनती हैं, तो सभी file एक साथ ZIP में डाउनलोड होती हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून एक PDF file निवडा.",
        "हवे असलेले पान नंबर लिहा किंवा प्रत्येक पान वेगळी PDF करण्याचा पर्याय निवडा.",
        "तयार PDF डाउनलोड करा, किंवा एकापेक्षा जास्त file असतील तर ZIP डाउनलोड करा.",
      ],
      privacyLines: [
        "तुमची PDF थेट browser मेमरीमध्ये pdf-lib ने वेगळी होते आणि JSZip ने ZIP तयार होते.",
        "तुमच्या डॉक्युमेंटमधलं कोणतंही पान किंवा माहिती इंटरनेटवर पाठवली जात नाही.",
      ],
      faqs: [
        {
          question: "पान नंबरची रेंज कशी लिहायची?",
          answer: "कॉमा आणि हायफन वापरा, जसं की \"1-3, 5, 8-10\". प्रत्येक रेंज वेगळ्या file मध्ये सेव्ह करता येते.",
        },
        {
          question: "PDF वेगळी केल्यावर पानांची quality कमी होते का?",
          answer: "नाही. जुनी पानं पुन्हा न बनवता थेट नवीन PDF मध्ये कॉपी होतात, त्यामुळे quality तशीच राहते.",
        },
        {
          question: "ZIP file कधी डाउनलोड होते?",
          answer: "जेव्हा एकापेक्षा जास्त PDF file तयार होतात, तेव्हा सगळ्या file एकाच ZIP मध्ये डाउनलोड होतात.",
        },
      ],
    },
  },
  "/pdf/extract": {
    steps: [
      "Open a PDF to render thumbnails for every page.",
      "Click the pages you want to keep, or enter a selection range.",
      "Save the chosen pages as one PDF or separate files in a ZIP.",
    ],
    privacyLines: [
      "Thumbnails are rendered locally by pdf.js and pages are extracted by pdf-lib inside your browser.",
      "Your original document stays on your device from start to finish.",
    ],
    faqs: [
      {
        question: "Can I extract non-adjacent pages into a single PDF?",
        answer: "Yes. Select any combination of pages and export them together as one combined PDF.",
      },
      {
        question: "Does extracting pages modify my original PDF?",
        answer: "No. Your source file stays untouched and a new file is generated for download.",
      },
      {
        question: "Why do thumbnails load gradually on large PDFs?",
        answer: "Each page preview is rendered locally on your device CPU to avoid spiking browser memory.",
      },
    ],
    hi: {
      steps: [
        "हर पेज का प्रीव्यू देखने के लिए अपने डिवाइस से एक PDF file चुनें।",
        "जिन पेजों को रखना है उन पर क्लिक करके चुनें।",
        "चुने हुए पेजों को एक PDF या अलग-अलग file के ZIP के रूप में डाउनलोड करें।",
      ],
      privacyLines: [
        "पेज प्रीव्यू pdf.js से और पेज निकालने का काम pdf-lib से सीधे आपके browser में होता है।",
        "शुरू से आखिर तक आपकी असली PDF आपके डिवाइस पर ही रहती है।",
      ],
      faqs: [
        {
          question: "क्या मैं अलग-अलग नंबर के पेजों को एक ही PDF में निकाल सकता हूँ?",
          answer: "हाँ। आप कोई भी पेज चुनकर उन्हें एक ही नई PDF file में साथ सेव कर सकते हैं।",
        },
        {
          question: "क्या पेज निकालने से मेरी असली PDF बदल जाती है?",
          answer: "नहीं। आपकी असली file बिल्कुल वैसी ही रहती है और डाउनलोड के लिए एक नई file बनती है।",
        },
        {
          question: "बड़ी PDF में प्रीव्यू धीरे-धीरे क्यों लोड होते हैं?",
          answer: "browser की मेमोरी ज़्यादा न भरे, इसलिए हर पेज का प्रीव्यू आपके डिवाइस पर एक-एक करके बनाया जाता है।",
        },
      ],
    },
    mr: {
      steps: [
        "प्रत्येक पानाचा प्रिव्ह्यू पाहण्यासाठी तुमच्या डिवाइसवरून एक PDF file निवडा.",
        "जी पानं ठेवायची आहेत त्यावर क्लिक करून ती निवडा.",
        "निवडलेली पानं एका PDF किंवा वेगवेगळ्या file च्या ZIP मध्ये डाउनलोड करा.",
      ],
      privacyLines: [
        "पानांचा प्रिव्ह्यू pdf.js ने आणि पानं काढण्याचं काम pdf-lib ने थेट तुमच्या browser मध्ये होतं.",
        "सुरुवातीपासून शेवटपर्यंत तुमची मूळ PDF तुमच्या डिवाइसवरच राहते.",
      ],
      faqs: [
        {
          question: "मी वेगवेगळ्या नंबरची पानं एकाच PDF मध्ये काढू शकतो का?",
          answer: "हो. तुम्ही कोणतीही पानं निवडून ती एकत्र एकाच नवीन PDF file मध्ये सेव्ह करू शकता.",
        },
        {
          question: "पानं काढल्यामुळे माझी मूळ PDF बदलते का?",
          answer: "नाही. तुमची मूळ file तशीच राहते आणि डाउनलोडसाठी एक नवीन file तयार होते.",
        },
        {
          question: "मोठ्या PDF मध्ये प्रिव्ह्यू हळूहळू का लोड होतात?",
          answer: "browser ची मेमरी जास्त भरू नये म्हणून प्रत्येक पानाचा प्रिव्ह्यू तुमच्या डिवाइसवर एक-एक करून तयार केला जातो.",
        },
      ],
    },
  },
  "/pdf/rotate": {
    steps: [
      "Choose a PDF file to see previews of all its pages.",
      "Rotate individual pages left, right, or 180°, or use the top buttons to rotate every page at once.",
      "Click Save rotated PDF and download your file.",
    ],
    privacyLines: [
      "Page previews and rotations happen directly in your browser using pdf.js and pdf-lib.",
      "Your PDF never leaves your device or touches any server.",
    ],
    faqs: [
      {
        question: "Can I rotate just one sideways page instead of the whole PDF?",
        answer: "Yes. Each page card has its own left, right, and 180° buttons, or you can rotate all pages at once.",
      },
      {
        question: "Does rotating pages lower the text or image quality?",
        answer: "No. For standard unencrypted PDFs, rotation updates the PDF page orientation directly without re-rendering content.",
      },
      {
        question: "Will my rotation stay saved when I open the PDF in another app?",
        answer: "Yes. The new rotation angle is written permanently into the downloaded PDF.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से एक PDF file चुनें ताकि सभी पेज का प्रीव्यू दिखे।",
        "किसी एक पेज को बाएँ, दाएँ या 180° घुमाएँ, या ऊपर के बटन से सभी पेज एक साथ घुमाएँ।",
        "सेव बटन पर क्लिक करें और सीधी हुई PDF file डाउनलोड करें।",
      ],
      privacyLines: [
        "पेज प्रीव्यू और घुमाने का काम pdf.js और pdf-lib की मदद से सीधे आपके browser में होता है।",
        "आपकी PDF file न तो डिवाइस से बाहर जाती है और न किसी सर्वर पर भेजी जाती है।",
      ],
      faqs: [
        {
          question: "क्या पूरी PDF के बजाय सिर्फ़ एक टेढ़ा पेज घुमाया जा सकता है?",
          answer: "हाँ। हर पेज कार्ड पर अलग से बाएँ, दाएँ और 180° के बटन होते हैं, या चाहें तो सभी पेज एक साथ घुमा सकते हैं।",
        },
        {
          question: "क्या पेज घुमाने से text या फ़ोटो की सफ़ाई कम होती है?",
          answer: "नहीं। बिना पासवर्ड वाली PDF में पेज दोबारा नहीं बनते, बल्कि सिर्फ़ दिशा सेव होती है, इसलिए quality वैसी ही रहती है।",
        },
        {
          question: "दूसरे ऐप में खोलने पर भी क्या पेज सीधा रहेगा?",
          answer: "हाँ। नया घुमाव डाउनलोड की गई PDF file में हमेशा के लिए सेव हो जाता है।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून एक PDF file निवडा, म्हणजे सर्व पानांचा प्रिव्ह्यू दिसेल.",
        "एक-एक पान डावीकडे, उजवीकडे किंवा 180° फिरवा, किंवा वरच्या बटणांनी सर्व पानं एकत्र फिरवा.",
        "सेव्ह बटणावर क्लिक करा आणि सरळ केलेली PDF file डाउनलोड करा.",
      ],
      privacyLines: [
        "पानांचा प्रिव्ह्यू आणि फिरवण्याचं काम pdf.js आणि pdf-lib वापरून थेट तुमच्या browser मध्ये होतं.",
        "तुमची PDF file डिवाइसच्या बाहेर जात नाही आणि कोणत्याही सर्व्हरवर पाठवली जात नाही.",
      ],
      faqs: [
        {
          question: "संपूर्ण PDF ऐवजी फक्त एकच वाकडं पान फिरवता येतं का?",
          answer: "हो. प्रत्येक पानाच्या कार्डवर वेगळी डावीकडे, उजवीकडे आणि 180° बटणं आहेत, किंवा तुम्ही सर्व पानं एकाच वेळी फिरवू शकता.",
        },
        {
          question: "पानं फिरवल्यामुळे text किंवा फोटोची स्पष्टता कमी होते का?",
          answer: "नाही. पासवर्ड नसलेल्या PDF मध्ये पानं पुन्हा तयार होत नाहीत, फक्त दिशा बदलली जाते, त्यामुळे गुणवत्ता तशीच राहते.",
        },
        {
          question: "दुसऱ्या अॅपमध्ये उघडल्यावरही पान सरळ राहील का?",
          answer: "हो. नवीन दिशा डाउनलोड केलेल्या PDF file मध्ये कायमची सेव्ह होते.",
        },
      ],
    },
  },
  "/pdf/delete-pages": {
    steps: [
      "Open a PDF file to preview every page.",
      "Click any page to mark it for removal, or type page numbers like \"2, 5-7\" to mark them quickly.",
      "Click Save PDF to download a clean copy without the deleted pages.",
    ],
    privacyLines: [
      "Thumbnails and page removal run locally in browser memory using pdf.js and pdf-lib.",
      "Your original document stays untouched on your device.",
    ],
    faqs: [
      {
        question: "Does deleting pages change my original PDF file?",
        answer: "No. Your original file stays untouched and you download a brand-new PDF containing only the pages you kept.",
      },
      {
        question: "Can I undo a page I marked for deletion before saving?",
        answer: "Yes. Click the page again (or click Keep all) anytime before saving to restore it.",
      },
      {
        question: "Can I delete a range of pages like pages 4 to 8 at once?",
        answer: "Yes. Enter \"4-8\" in the quick box and click Mark for removal, or click those pages directly.",
      },
    ],
    hi: {
      steps: [
        "हर पेज का प्रीव्यू देखने के लिए अपने डिवाइस से एक PDF file चुनें।",
        "जिन पेजों को हटाना है उन पर क्लिक करें, या जल्दी चुनने के लिए \"2, 5-7\" जैसे पेज नंबर लिखें।",
        "सेव बटन दबाएँ और हटाए गए पेजों के बिना नई साफ़ PDF file डाउनलोड करें।",
      ],
      privacyLines: [
        "पेज प्रीव्यू और पेज हटाने का काम pdf.js व pdf-lib से सीधे आपके browser की मेमोरी में होता है।",
        "आपकी असली PDF file आपके डिवाइस पर सुरक्षित रहती है और कभी upload नहीं होती।",
      ],
      faqs: [
        {
          question: "क्या पेज हटाने से मेरी असली PDF file बदल जाती है?",
          answer: "नहीं। आपकी पुरानी file बिल्कुल वैसी ही रहती है और केवल रखे गए पेजों की एक नई PDF file डाउनलोड होती है।",
        },
        {
          question: "सुझाव: क्या सेव करने से पहले हटाने के लिए चुने पेज को वापस जोड़ा जा सकता है?",
          answer: "हाँ। सेव करने से पहले किसी भी समय उस पेज पर दोबारा क्लिक करें या सभी पेज रखने वाला बटन दबाएँ।",
        },
        {
          question: "क्या 4 से 8 जैसे कई पेज एक साथ हटाए जा सकते हैं?",
          answer: "हाँ। बॉक्स में \"4-8\" लिखकर हटाने के लिए चुनें दबाएँ या सीधे उन पेजों पर क्लिक करें।",
        },
      ],
    },
    mr: {
      steps: [
        "प्रत्येक पानाचा प्रिव्ह्यू पाहण्यासाठी तुमच्या डिवाइसवरून एक PDF file निवडा.",
        "जी पानं काढायची आहेत त्यावर क्लिक करा, किंवा झटपट निवडण्यासाठी \"2, 5-7\" असे पान नंबर लिहा.",
        "सेव्ह बटण दाबा आणि काढलेल्या पानांशिवाय नवीन स्वच्छ PDF file डाउनलोड करा.",
      ],
      privacyLines: [
        "पानांचा प्रिव्ह्यू आणि पानं काढण्याचं काम pdf.js आणि pdf-lib ने थेट तुमच्या browser मेमरीमध्ये होतं.",
        "तुमची मूळ PDF file तुमच्या डिवाइसवर तशीच राहते आणि कधीही अपलोड होत नाही.",
      ],
      faqs: [
        {
          question: "पानं काढल्यामुळे माझी मूळ PDF file बदलते का?",
          answer: "नाही. तुमची मूळ file तशीच राहते आणि फक्त ठेवलेल्या पानांची एक नवीन PDF file डाउनलोड होते.",
        },
        {
          question: "टीप: सेव्ह करण्याआधी काढण्यासाठी निवडलेलं पान परत ठेवता येतं का?",
          answer: "हो. सेव्ह करण्याआधी केव्हाही त्या पानावर पुन्हा क्लिक करा किंवा सर्व पानं ठेवण्याचं बटण दाबा.",
        },
        {
          question: "4 ते 8 अशी अनेक पानं एकाच वेळी काढता येतात का?",
          answer: "हो. बॉक्समध्ये \"4-8\" लिहून काढण्यासाठी निवडा बटण दाबा किंवा थेट त्या पानांवर क्लिक करा.",
        },
      ],
    },
  },
  "/pdf/reorder": {
    steps: [
      "Select a PDF to view page previews in their current order.",
      "Drag pages into new spots or use the arrow buttons to move them earlier or later.",
      "Click Save reordered PDF to download the updated file.",
    ],
    privacyLines: [
      "All previews and page reordering happen locally inside your browser.",
      "Nothing is uploaded or stored on any server.",
    ],
    faqs: [
      {
        question: "Can I reorder pages on a phone or tablet without dragging?",
        answer: "Yes. Every page card has tap-friendly Left and Right arrow buttons alongside drag-and-drop.",
      },
      {
        question: "Does reordering change text clarity or links inside pages?",
        answer: "No. Unencrypted PDF pages are copied in their new order without re-rendering.",
      },
      {
        question: "Can I jump back to the original page order if I make a mistake?",
        answer: "Yes. Click Reset order in the top bar at any time before downloading.",
      },
    ],
    hi: {
      steps: [
        "मौजूदा क्रम में पेज प्रीव्यू देखने के लिए एक PDF file चुनें।",
        "पेजों को नई जगह खींचकर छोड़ें या तीर बटन से आगे-पीछे करें।",
        "नए क्रम में सेव करने के बटन पर क्लिक करें और अपडेट PDF डाउनलोड करें।",
      ],
      privacyLines: [
        "सभी प्रीव्यू और पेज क्रम बदलने का काम सीधे आपके browser में होता है।",
        "कोई भी file किसी सर्वर पर upload या सेव नहीं होती।",
      ],
      faqs: [
        {
          question: "क्या फ़ोन या टैबलेट पर बिना खींचे भी पेजों का क्रम बदल सकते हैं?",
          answer: "हाँ। ड्रैग करने के साथ-साथ हर पेज कार्ड पर बाएँ और दाएँ तीर बटन भी दिए गए हैं।",
        },
        {
          question: "क्या क्रम बदलने से text की सफ़ाई या पेज लिंक बदलते हैं?",
          answer: "नहीं। बिना पासवर्ड वाली PDF के पेज दोबारा बनाए बिना सीधे नए क्रम में कॉपी होते हैं।",
        },
        {
          question: "गलती होने पर क्या मैं असली क्रम वापस ला सकता हूँ?",
          answer: "हाँ। डाउनलोड करने से पहले किसी भी समय ऊपर दिए क्रम रीसेट बटन पर क्लिक करें।",
        },
      ],
    },
    mr: {
      steps: [
        "सध्याच्या क्रमानुसार पानांचा प्रिव्ह्यू पाहण्यासाठी एक PDF file निवडा.",
        "पानं नवीन जागी ड्रॅग करून सोडा किंवा बाण बटणांनी पुढे-मागे सरकवा.",
        "नवीन क्रमाने सेव्ह करण्याच्या बटणावर क्लिक करा आणि अपडेटेड PDF डाउनलोड करा.",
      ],
      privacyLines: [
        "सर्व प्रिव्ह्यू आणि पानांचा क्रम बदलण्याचं काम थेट तुमच्या browser मध्ये होतं.",
        "कोणतीही file कोणत्याही सर्व्हरवर अपलोड किंवा सेव्ह होत नाही.",
      ],
      faqs: [
        {
          question: "फोन किंवा टॅबलेटवर ड्रॅग न करता पानांचा क्रम बदलता येतो का?",
          answer: "हो. ड्रॅग करण्यासोबत प्रत्येक पानाच्या कार्डवर डावे आणि उजवे बाण बटणही दिले आहेत.",
        },
        {
          question: "क्रम बदलल्यामुळे text ची स्पष्टता किंवा पानातील लिंक बदलतात का?",
          answer: "नाही. पासवर्ड नसलेल्या PDF मधील पानं पुन्हा तयार न करता थेट नवीन क्रमाने कॉपी होतात.",
        },
        {
          question: "चूक झाली तर मी मूळ क्रम परत आणू शकतो का?",
          answer: "हो. डाउनलोड करण्याआधी केव्हाही वरच्या क्रम Reset बटणावर क्लिक करा.",
        },
      ],
    },
  },
  "/pdf/duplicate-pages": {
    steps: [
      "Open a PDF file to see previews of all pages.",
      "Click \"+ Copy\" on any page to insert a duplicate right after it (repeat as many times as needed).",
      "Click Save PDF to download the document with the added copies.",
    ],
    privacyLines: [
      "Page duplication is handled locally in browser memory using pdf-lib.",
      "Your files stay completely private on your device.",
    ],
    faqs: [
      {
        question: "Can I make more than one copy of the same page?",
        answer: "Yes. Click \"+ Copy\" as many times as you like to add multiple copies of any page.",
      },
      {
        question: "Can I remove an extra copy if I clicked too many times?",
        answer: "Yes. Click Remove on any duplicate page card, or click Reset to start over.",
      },
      {
        question: "Does duplicating a page keep its original quality?",
        answer: "Yes. Pages are copied directly with pdf-lib without reducing resolution.",
      },
    ],
    hi: {
      steps: [
        "सभी पेजों का प्रीव्यू देखने के लिए अपने डिवाइस से एक PDF file चुनें।",
        "किसी भी पेज के तुरंत बाद उसकी कॉपी जोड़ने के लिए \"+ कॉपी\" बटन दबाएँ।",
        "नई जोड़ी गई कॉपियों के साथ PDF डाउनलोड करने के लिए सेव बटन पर क्लिक करें।",
      ],
      privacyLines: [
        "पेज कॉपी करने का काम pdf-lib से सीधे आपके browser की मेमोरी में होता है।",
        "आपकी file पूरी तरह आपके डिवाइस पर ही सुरक्षित रहती हैं।",
      ],
      faqs: [
        {
          question: "क्या मैं एक ही पेज की कई कॉपी बना सकता हूँ?",
          answer: "हाँ। जितनी कॉपी चाहिए, उतनी बार \"+ कॉपी\" बटन पर क्लिक करें।",
        },
        {
          question: "अगर ज़्यादा बार क्लिक हो जाए तो क्या अतिरिक्त कॉपी हटा सकते हैं?",
          answer: "हाँ। किसी भी कार्ड पर हटाएँ बटन दबाएँ या दोबारा शुरू करने के लिए रीसेट चुनें।",
        },
        {
          question: "क्या पेज कॉपी करने से उसकी quality कम होती है?",
          answer: "नहीं। pdf-lib बिना resolution घटाए पेज को सीधे कॉपी करता है।",
        },
      ],
    },
    mr: {
      steps: [
        "सर्व पानांचा प्रिव्ह्यू पाहण्यासाठी तुमच्या डिवाइसवरून एक PDF file निवडा.",
        "कोणत्याही पानानंतर लगेच त्याची कॉपी जोडण्यासाठी \"+ कॉपी\" बटण दाबा.",
        "जोडलेल्या कॉपींसह PDF डाउनलोड करण्यासाठी सेव्ह बटणावर क्लिक करा.",
      ],
      privacyLines: [
        "पानं कॉपी करण्याचं काम pdf-lib ने थेट तुमच्या browser मेमरीमध्ये होतं.",
        "तुमच्या file पूर्णपणे तुमच्या डिवाइसवरच सुरक्षित राहतात.",
      ],
      faqs: [
        {
          question: "मी एकाच पानाच्या अनेक कॉपी बनवू शकतो का?",
          answer: "हो. जितक्या कॉपी हव्यात तितक्या वेळा \"+ कॉपी\" बटणावर क्लिक करा.",
        },
        {
          question: "जास्त वेळा क्लिक झालं तर जास्तीची कॉपी काढता येते का?",
          answer: "हो. कोणत्याही कार्डवर काढा बटण दाबा किंवा पुन्हा सुरू करण्यासाठी Reset निवडा.",
        },
        {
          question: "पान कॉपी केल्यावर त्याची quality कमी होते का?",
          answer: "नाही. pdf-lib कोणतीही स्पष्टता कमी न करता पान थेट कॉपी करतं.",
        },
      ],
    },
  },
  "/pdf/reverse": {
    steps: [
      "Choose a PDF file from your device.",
      "Preview the flipped order where the last page becomes page 1.",
      "Click Reverse & save PDF to download the reversed document.",
    ],
    privacyLines: [
      "Page reversal runs locally in browser memory with pdf.js and pdf-lib.",
      "No document data is ever uploaded over the network.",
    ],
    faqs: [
      {
        question: "When is reversing PDF pages useful?",
        answer: "It is helpful when a scanner fed a stack of pages backwards so page 1 ended up at the end.",
      },
      {
        question: "Can I check the page order before downloading?",
        answer: "Yes. Page previews show each page’s new number alongside its original page number.",
      },
      {
        question: "Does reversing change page orientation or rotation?",
        answer: "No. Pages keep their original orientation; only the front-to-back page order is flipped.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से एक PDF file चुनें।",
        "उल्टे क्रम का प्रीव्यू देखें जहाँ आखिरी पेज नंबर 1 बन जाता है।",
        "उल्टी की हुई PDF डाउनलोड करने के लिए उल्टा करके सेव बटन दबाएँ।",
      ],
      privacyLines: [
        "पेज उल्टा करने का काम pdf.js और pdf-lib से आपके browser की मेमोरी में होता है।",
        "आपके दस्तावेज़ का कोई डेटा नेटवर्क पर upload नहीं होता।",
      ],
      faqs: [
        {
          question: "PDF पेजों को उल्टा करना कब काम आता है?",
          answer: "यह तब उपयोगी है जब स्कैनर में पेज उल्टे लग गए हों और पहला पेज आखिर में आ गया हो।",
        },
        {
          question: "क्या डाउनलोड से पहले पेज का नया क्रम देख सकते हैं?",
          answer: "हाँ। हर प्रीव्यू पर नए पेज नंबर के साथ उसका पुराना पेज नंबर भी दिखता है।",
        },
        {
          question: "क्या क्रम उल्टा करने से पेज की दिशा या घुमाव बदलता है?",
          answer: "नहीं। सभी पेज अपनी असली दिशा में ही रहते हैं, बस उनका आगे-पीछे का क्रम बदलता है।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून एक PDF file निवडा.",
        "उलट्या क्रमाचा प्रिव्ह्यू पहा जिथे शेवटचे पान पान 1 बनते.",
        "उलटी केलेली PDF डाउनलोड करण्यासाठी उलटवून सेव्ह बटणावर क्लिक करा.",
      ],
      privacyLines: [
        "पानं उलटी करण्याचं काम pdf.js आणि pdf-lib ने तुमच्या browser मेमरीमध्ये होतं.",
        "तुमच्या डॉक्युमेंटचा कोणताही डेटा नेटवर्कवर अपलोड होत नाही.",
      ],
      faqs: [
        {
          question: "PDF ची पानं उलटी करणं कधी उपयोगी पडतं?",
          answer: "स्कॅनरने पानं उलटी स्कॅन केल्यावर पहिलं पान शेवटी गेलं असेल तेव्हा हे खूप उपयोगी ठरतं.",
        },
        {
          question: "डाउनलोड करण्याआधी पानांचा नवीन क्रम तपासता येतो का?",
          answer: "हो. प्रत्येक प्रिव्ह्यूवर नवीन पान नंबरसोबत त्याचा जुना पान नंबरही दिसतो.",
        },
        {
          question: "क्रम उलटा केल्यामुळे पानाची दिशा किंवा फिरवलेला कोन बदलतो का?",
          answer: "नाही. पानं त्यांच्या मूळ दिशेतच राहतात, फक्त त्यांचा पुढे-मागे क्रम बदलतो.",
        },
      ],
    },
  },
  "/pdf/editor": {
    steps: [
      "Load a PDF to view previews for all pages.",
      "Reorder, rotate, copy, delete, or reverse pages together in one view.",
      "Save and download the updated PDF.",
    ],
    privacyLines: [
      "Previews and edits run locally with pdf.js and pdf-lib inside your browser memory.",
      "Nothing is uploaded, saved on a server, or tracked.",
    ],
    faqs: [
      {
        question: "Can I undo edits before downloading?",
        answer: "You can keep adjusting pages or click Restore to reload the original order without touching your original file.",
      },
      {
        question: "Are page rotations preserved in the downloaded PDF?",
        answer: "Yes. Each page rotation is saved into the exported PDF using pdf-lib.",
      },
      {
        question: "What if I only want to do one quick task like Rotate or Delete?",
        answer: "You can open dedicated Rotate PDF, Delete PDF Pages, Reorder PDF Pages, Duplicate PDF Pages, or Reverse PDF Pages tools directly.",
      },
    ],
    hi: {
      steps: [
        "सभी पेजों के प्रीव्यू देखने के लिए अपने डिवाइस से एक PDF file चुनें।",
        "एक ही स्क्रीन पर पेजों का क्रम बदलें, घुमाएँ, कॉपी करें, हटाएँ या उल्टा करें।",
        "अपडेट की गई PDF file सेव और डाउनलोड करें।",
      ],
      privacyLines: [
        "प्रीव्यू और सभी बदलाव pdf.js और pdf-lib की मदद से सीधे आपके browser की मेमोरी में होते हैं।",
        "कोई भी file upload नहीं होती, सर्वर पर सेव नहीं होती और न ही ट्रैक की जाती है।",
      ],
      faqs: [
        {
          question: "क्या डाउनलोड करने से पहले बदलाव वापस लिए जा सकते हैं?",
          answer: "हाँ। आप पेजों में आगे भी बदलाव कर सकते हैं या अपनी असली file को छुए बिना मूल क्रम वापस लाने के लिए Restore दबा सकते हैं।",
        },
        {
          question: "क्या डाउनलोड की गई PDF में पेजों का घुमाव सेव रहता है?",
          answer: "हाँ। हर पेज का घुमाव कोण pdf-lib की मदद से नई PDF file में पक्का सेव होता है।",
        },
        {
          question: "अगर मुझे सिर्फ़ पेज घुमाने या हटाने जैसा एक काम करना हो तो?",
          answer: "आप सीधे अलग से बने Rotate PDF, Delete PDF Pages, Reorder PDF Pages, Duplicate PDF Pages या Reverse PDF Pages टूल भी खोल सकते हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "सर्व पानांचे प्रिव्ह्यू पाहण्यासाठी तुमच्या डिवाइसवरून एक PDF file निवडा.",
        "एकाच स्क्रीनवर पानांचा क्रम बदला, फिरवा, कॉपी करा, काढा किंवा उलटा करा.",
        "अपडेट केलेली PDF file सेव्ह आणि डाउनलोड करा.",
      ],
      privacyLines: [
        "प्रिव्ह्यू आणि सर्व बदल pdf.js आणि pdf-lib वापरून थेट तुमच्या browser मेमरीमध्ये होतात.",
        "कोणतीही file upload होत नाही, सर्व्हरवर सेव्ह होत नाही आणि ट्रॅक केली जात नाही.",
      ],
      faqs: [
        {
          question: "डाउनलोड करण्याआधी बदल परत पूर्ववत करता येतात का?",
          answer: "हो. तुम्ही पानांमध्ये बदल करत राहू शकता किंवा मूळ file ला धक्का न लावता सुरुवातीचा क्रम परत आणण्यासाठी Restore दाबू शकता.",
        },
        {
          question: "डाउनलोड केलेल्या PDF मध्ये पानांचे फिरवणे सेव्ह राहते का?",
          answer: "हो. प्रत्येक पानाचा फिरवलेला कोन pdf-lib वापरून नवीन PDF file मध्ये कायमचा सेव्ह होतो.",
        },
        {
          question: "मला फक्त पान फिरवणे किंवा काढणे असे एकच काम करायचे असेल तर?",
          answer: "तुम्ही थेट स्वतंत्र Rotate PDF, Delete PDF Pages, Reorder PDF Pages, Duplicate PDF Pages किंवा Reverse PDF Pages टूलही उघडू शकता.",
        },
      ],
    },
  },
  "/pdf/page-tools": {
    steps: [
      "Select a PDF file from your device.",
      "Enable blank page insertion (position and count) and/or A4 or Letter resizing.",
      "Click Apply and download the updated PDF.",
    ],
    privacyLines: [
      "Blank pages and resizing are applied locally in browser memory using pdf-lib.",
      "Your document never leaves your device.",
    ],
    faqs: [
      {
        question: "Where can I insert blank pages?",
        answer: "You can add 1 to 100 blank pages at the start, end, or before or after any specific page number.",
      },
      {
        question: "Does resizing to A4 or Letter crop my pages?",
        answer: "No. Existing pages are scaled proportionally and centered to fit inside the chosen target page size.",
      },
      {
        question: "Can I insert blank pages and resize all pages at the same time?",
        answer: "Yes. Both options can be enabled together and applied in a single pass.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से एक PDF file चुनें।",
        "खाली पेज जोड़ना (जगह व संख्या) और/या A4 अथवा Letter रीसाइज़ चालू करें।",
        "लागू करें बटन दबाएँ और अपडेट की गई PDF डाउनलोड करें।",
      ],
      privacyLines: [
        "खाली पेज जोड़ने और रीसाइज़ का काम pdf-lib से सीधे आपके browser की मेमोरी में होता है।",
        "आपका दस्तावेज़ कभी आपके डिवाइस से बाहर नहीं जाता।",
      ],
      faqs: [
        {
          question: "खाली पेज कहाँ-कहाँ जोड़े जा सकते हैं?",
          answer: "आप शुरू में, आखिर में, या किसी तय पेज नंबर से पहले या बाद में 1 से 100 खाली पेज जोड़ सकते हैं।",
        },
        {
          question: "क्या A4 या Letter में बदलने से पेज कट जाते हैं?",
          answer: "नहीं। मौजूदा पेजों को बिना काटे अनुपात में छोटा-बड़ा करके नए पेज साइज़ के बीच में रखा जाता है।",
        },
        {
          question: "क्या खाली पेज जोड़ने और रीसाइज़ दोनों एक साथ कर सकते हैं?",
          answer: "हाँ। दोनों विकल्प एक साथ चालू कर एक ही बार में लागू किए जा सकते हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून एक PDF file निवडा.",
        "रिकामी पानं जोडणे (जागा व संख्या) आणि/किंवा A4 अथवा Letter रिसाइज चालू करा.",
        "लागू करा बटण दाबा आणि अपडेटेड PDF डाउनलोड करा.",
      ],
      privacyLines: [
        "रिकामी पानं जोडणे व रिसाइजचं काम pdf-lib ने थेट तुमच्या browser मेमरीमध्ये होतं.",
        "तुमचं डॉक्युमेंट कधीही तुमच्या डिवाइसच्या बाहेर जात नाही.",
      ],
      faqs: [
        {
          question: "रिकामी पानं कुठे-कुठे जोडता येतात?",
          answer: "तुम्ही सुरुवातीला, शेवटी किंवा ठरावीक पान नंबरआधी अथवा नंतर 1 ते 100 रिकामी पानं जोडू शकता.",
        },
        {
          question: "A4 किंवा Letter साइजमध्ये बदलल्यामुळे पानं कापली जातात का?",
          answer: "नाही. मूळ पानं न कापता प्रमाणबद्ध रीतीने नवीन पानाच्या मध्यभागी बसवली जातात.",
        },
        {
          question: "रिकामी पानं जोडणे आणि रिसाइज दोन्ही एकत्र करता येते का?",
          answer: "हो. दोन्ही पर्याय एकत्र चालू करून एकाच वेळी लागू करता येतात.",
        },
      ],
    },
  },
  "/pdf/crop": {
    steps: [
      "Choose a PDF file to display a page thumbnail (use Previous/Next to preview any page).",
      "Drag the crop box or its corner/edge handles—or click a trim preset—and check the live before-and-after preview.",
      "Choose All pages or enter a page range (like 1-3, 5), then click Crop PDF to save.",
    ],
    privacyLines: [
      "Thumbnails render with pdf.js and page cropping applies pdf-lib setCropBox directly inside your browser.",
      "Your PDF never leaves your device or touches any server.",
    ],
    faqs: [
      {
        question: "Does cropping lower the text or image quality?",
        answer: "No. Setting the PDF CropBox keeps all original vector text and images at full sharpness without re-rendering.",
      },
      {
        question: "Does cropping permanently erase hidden content outside the box?",
        answer: "No. Standard PDF CropBox hides margins visually, so content outside the box can still exist inside the file. Do not rely on cropping alone to redact sensitive information.",
      },
      {
        question: "Can I crop only specific pages?",
        answer: "Yes. Switch \"Apply crop to\" from All pages to Page range and enter pages like \"1-3, 5\".",
      },
    ],
    hi: {
      steps: [
        "पेज प्रीव्यू देखने के लिए एक PDF file चुनें (अन्य पेज देखने के लिए पिछला/अगला दबाएँ)।",
        "क्रॉप बॉक्स या उसके कोने/किनारे खींचें, या कोई ट्रिम प्रीसेट चुनकर लाइव पहले-व-बाद का प्रीव्यू देखें।",
        "सभी पेज चुनें या पेज रेंज (जैसे 1-3, 5) लिखें, फिर सेव करने के लिए PDF क्रॉप करें दबाएँ।",
      ],
      privacyLines: [
        "प्रीव्यू pdf.js से बनते हैं और क्रॉपिंग सीधे आपके browser में pdf-lib setCropBox से होती है।",
        "आपकी PDF कभी आपके डिवाइस से बाहर नहीं जाती और न किसी सर्वर को छूती है।",
      ],
      faqs: [
        {
          question: "क्या क्रॉप करने से text या फ़ोटो की quality कम होती है?",
          answer: "नहीं। PDF CropBox सेट करने से मूल vector text और फ़ोटो बिना दोबारा बने पूरी सफ़ाई के साथ सुरक्षित रहते हैं।",
        },
        {
          question: "क्या क्रॉप करने से बॉक्स के बाहर की जानकारी हमेशा के लिए मिट जाती है?",
          answer: "नहीं। सामान्य PDF CropBox मार्जिन को केवल देखने से छुपाता है, बाहर का डेटा file के अंदर रह सकता है। निजी जानकारी ढकने के लिए क्रॉप के बजाय Redact PDF टूल इस्तेमाल करें।",
        },
        {
          question: "क्या केवल कुछ तय पेजों को ही क्रॉप किया जा सकता है?",
          answer: "हाँ। \"क्रॉप लागू करें\" को सभी पेज से पेज रेंज पर बदलें और \"1-3, 5\" जैसे पेज नंबर लिखें।",
        },
      ],
    },
    mr: {
      steps: [
        "पानाचा प्रिव्ह्यू पाहण्यासाठी एक PDF file निवडा (इतर पानं पाहण्यासाठी मागचे/पुढचे दाबा).",
        "क्रॉप बॉक्स किंवा त्याचे कोपरे/कडा ड्रॅग करा, किंवा ट्रिम प्रीसेट निवडून लाइव्ह आधी-आणि-नंतर प्रिव्ह्यू तपासा.",
        "सर्व पानं निवडा किंवा पान रेंज (जसे 1-3, 5) लिहा, नंतर सेव्ह करण्यासाठी PDF क्रॉप करा दाबा.",
      ],
      privacyLines: [
        "प्रिव्ह्यू pdf.js ने दिसतात आणि क्रॉपिंग थेट तुमच्या browser मध्ये pdf-lib setCropBox ने होतं.",
        "तुमची PDF कधीही तुमच्या डिवाइसच्या बाहेर जात नाही किंवा कोणत्याही सर्व्हरवर जात नाही.",
      ],
      faqs: [
        {
          question: "क्रॉप केल्यामुळे text किंवा फोटोची quality कमी होते का?",
          answer: "नाही. PDF CropBox सेट केल्याने मूळ vector text आणि फोटो पुन्हा न बनवता पूर्ण स्पष्टतेसह टिकून राहतात.",
        },
        {
          question: "क्रॉप केल्यावर बॉक्सच्या बाहेरचा मजकूर कायमचा पुसला जातो का?",
          answer: "नाही. सामान्य PDF CropBox फक्त कडा दिसायच्या बंद करतो, बाहेरचा डेटा file मध्ये राहू शकतो. खाजगी माहिती कायमची लपवण्यासाठी Redact PDF टूल वापरा.",
        },
        {
          question: "फक्त काही निवडक पानंच क्रॉप करता येतात का?",
          answer: "हो. \"क्रॉप लागू करा\" हे सर्व पानं ऐवजी पान रेंजवर बदला आणि \"1-3, 5\" असे पान नंबर लिहा.",
        },
      ],
    },
  },
  "/pdf/compare": {
    steps: [
      "Choose PDF A (original) and PDF B (updated) from your device.",
      "Optionally toggle Ignore case, Ignore extra whitespace, or Show changed pages only, then click Compare PDFs.",
      "Switch between pages to inspect the side-by-side page previews and highlighted added or removed text lines.",
    ],
    privacyLines: [
      "Text extraction and preview rendering run locally in your browser using pdf.js and the built-in diff helper.",
      "Both PDFs stay strictly in browser memory and are never uploaded anywhere.",
    ],
    faqs: [
      {
        question: "Can I compare scanned PDFs?",
        answer: "No. Scanned PDFs without an embedded text layer cannot be compared by text. Run OCR first to extract text, or use the side-by-side page previews to check them visually.",
      },
      {
        question: "Is there a page limit for comparing large PDFs?",
        answer: "Pages are extracted and rendered one at a time to keep memory usage low. Comparisons over 50 pages show a warning because very long documents can feel slow on phones.",
      },
      {
        question: "Does it handle password-protected PDFs?",
        answer: "Yes. If either PDF requires a password, you will be prompted to enter it locally in memory before text extraction continues.",
      },
    ],
    hi: {
      steps: [
        "अपने डिवाइस से PDF A (मूल) और PDF B (अपडेट की गई) चुनें।",
        "चाहें तो छोटे-बड़े अक्षर नजरअंदाज़ करें, अतिरिक्त स्पेस छोड़ें, या केवल बदले हुए पेज चुनें, फिर तुलना बटन दबाएँ।",
        "अलग-अलग पेजों पर जाकर साथ-साथ प्रीव्यू और जोड़ी या हटाई गई text लाइनें देखें।",
      ],
      privacyLines: [
        "text निकालना और प्रीव्यू बनाना pdf.js व लोकल diff helper से सीधे आपके browser में होता है।",
        "दोनों PDF पूरी तरह आपके browser की मेमोरी में रहती हैं और कहीं upload नहीं होतीं।",
      ],
      faqs: [
        {
          question: "क्या स्कैन की गई PDF की तुलना हो सकती है?",
          answer: "नहीं। बिना text लेयर वाली स्कैन PDF की तुलना text से नहीं हो सकती। पहले OCR चलाकर text निकालें, या दोनों पेजों के प्रीव्यू को आँखों से देखकर तुलना करें।",
        },
        {
          question: "क्या बड़ी PDF तुलना करने की कोई सीमा है?",
          answer: "मेमोरी कम रखने के लिए पेज एक-एक करके पढ़े व दिखाए जाते हैं। 50 से ज़्यादा पेजों पर चेतावनी दिखती है क्योंकि बहुत लंबी file फ़ोन पर धीमी चल सकती हैं।",
        },
        {
          question: "क्या पासवर्ड वाली PDF की तुलना हो जाती है?",
          answer: "हाँ। अगर किसी भी PDF पर पासवर्ड लगा हो, तो तुलना से पहले केवल मेमोरी में उसे डालने का विकल्प मिलता है।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमच्या डिवाइसवरून PDF A (मूळ) आणि PDF B (अपडेट केलेली) निवडा.",
        "हवं असल्यास केस दुर्लक्ष करा, जास्त स्पेस टाळा किंवा फक्त बदललेली पानं निवडा, नंतर तुलना बटणावर क्लिक करा.",
        "वेगवेगळ्या पानांवर जाऊन एकत्र प्रिव्ह्यू आणि जोडलेल्या किंवा काढलेल्या text ओळी पहा.",
      ],
      privacyLines: [
        "text काढणे आणि प्रिव्ह्यू तयार करणे pdf.js व लोकल diff helper ने थेट तुमच्या browser मध्ये होतं.",
        "दोन्ही PDF पूर्णपणे तुमच्या browser मेमरीमध्ये राहतात आणि कुठेही अपलोड होत नाहीत.",
      ],
      faqs: [
        {
          question: "स्कॅन केलेल्या PDF ची तुलना करता येते का?",
          answer: "नाही. text लेयर नसलेल्या स्कॅन PDF ची तुलना text नुसार होत नाही. आधी OCR वापरून text काढा किंवा दोन्ही बाजूंचे प्रिव्ह्यू डोळ्यांनी पहा.",
        },
        {
          question: "मोठ्या PDF ची तुलना करण्यासाठी काही मर्यादा आहे का?",
          answer: "मेमरी कमी वापरण्यासाठी पानं एक-एक करून वाचली व दाखवली जातात. 50 पेक्षा जास्त पानांवर चेतावणी दिसते कारण खूप मोठी डॉक्युमेंट्स फोनवर हळू चालू शकतात.",
        },
        {
          question: "पासवर्ड असलेल्या PDF ची तुलना होते का?",
          answer: "हो. कोणत्याही PDF ला पासवर्ड असल्यास तुलना पुढे जाण्यापूर्वी मेमरीमध्ये पासवर्ड विचारला जातो.",
        },
      ],
    },
  },
  "/pdf/bookmarks": {
    steps: [
      "Choose a PDF file to read and display its existing bookmarks (title, page number, and indent level).",
      "Import the existing list or add rows manually, editing titles (Hindi, Marathi, and English supported), page numbers, order, and indent levels.",
      "Click Save PDF to download a new copy with the entire bookmark tree replaced and PageMode set to UseOutlines.",
    ],
    privacyLines: [
      "Bookmarks are parsed with pdf.js and written with low-level pdf-lib Outlines objects strictly in browser memory.",
      "Your PDF is never uploaded, and Unicode titles are encoded as UTF-16BE locally.",
    ],
    faqs: [
      {
        question: "Does saving bookmarks affect existing digital signatures?",
        answer: "Yes. Re-saving any PDF with pdf-lib modifies the file structure and invalidates existing digital signatures. Always keep a copy of the original signed PDF.",
      },
      {
        question: "Do Hindi and Marathi bookmark titles work?",
        answer: "Yes. Titles are encoded as UTF-16BE hex strings with a BOM prefix so Devanagari characters display correctly in PDF readers.",
      },
      {
        question: "What happens with password-protected PDFs?",
        answer: "You can enter the password to view bookmarks in memory, but unlocking inside pdf-lib rebuilds pages as images. To keep selectable text, unlock the PDF first with Unlock PDF.",
      },
    ],
    hi: {
      steps: [
        "मौजूदा बुकमार्क (शीर्षक, पेज नंबर और इंडेंट लेवल) देखने के लिए एक PDF file चुनें।",
        "मौजूदा लिस्ट इम्पोर्ट करें या नई लाइन जोड़ें, हिन्दी, मराठी या English में शीर्षक, पेज नंबर, क्रम व इंडेंट बदलें।",
        "पूरे बुकमार्क ट्री और PageMode = UseOutlines के साथ नई कॉपी डाउनलोड करने के लिए PDF सेव करें।",
      ],
      privacyLines: [
        "बुकमार्क pdf.js से पढ़े जाते हैं और pdf-lib Outlines ऑब्जेक्ट से सीधे आपके browser की मेमोरी में लिखे जाते हैं।",
        "आपकी PDF कभी upload नहीं होती और Unicode शीर्षक लोकल स्तर पर UTF-16BE में एन्कोड होते हैं।",
      ],
      faqs: [
        {
          question: "क्या बुकमार्क सेव करने से मौजूदा डिजिटल साइन पर असर पड़ता है?",
          answer: "हाँ। pdf-lib से किसी भी PDF को दोबारा सेव करने पर उसकी संरचना बदलती है और पुराने डिजिटल साइन अमान्य हो जाते हैं। साइन की हुई असली PDF की कॉपी हमेशा अलग रखें।",
        },
        {
          question: "क्या हिन्दी और मराठी में बुकमार्क शीर्षक काम करते हैं?",
          answer: "हाँ। शीर्षक BOM के साथ UTF-16BE हेक्स स्ट्रिंग में सेव होते हैं ताकि PDF रीडर में देवनागरी अक्षर सही दिखें।",
        },
        {
          question: "पासवर्ड वाली PDF के साथ क्या होता है?",
          answer: "आप मेमोरी में बुकमार्क देखने के लिए पासवर्ड डाल सकते हैं, पर सेव करते समय पेज image के रूप में दोबारा बनते हैं। text सेलेक्ट रखने के लिए पहले Unlock PDF टूल इस्तेमाल करें।",
        },
      ],
    },
    mr: {
      steps: [
        "सध्याचे बुकमार्क (शीर्षक, पान नंबर आणि इंडेंट पातळी) पाहण्यासाठी एक PDF file निवडा.",
        "विद्यमान यादी इम्पोर्ट करा किंवा नवीन ओळी जोडा, मराठी, हिंदी किंवा English मध्ये शीर्षक, पान नंबर, क्रम व इंडेंट बदला.",
        "संपूर्ण बुकमार्क ट्री आणि PageMode = UseOutlines सह नवीन कॉपी डाउनलोड करण्यासाठी PDF सेव्ह करा.",
      ],
      privacyLines: [
        "बुकमार्क pdf.js ने वाचले जातात आणि pdf-lib Outlines ऑब्जेक्ट्सने थेट तुमच्या browser मेमरीमध्ये लिहिले जातात.",
        "तुमची PDF कधीही अपलोड होत नाही आणि Unicode शीर्षके लोकली UTF-16BE मध्ये एन्कोड होतात.",
      ],
      faqs: [
        {
          question: "बुकमार्क सेव्ह केल्यामुळे डिजिटल स्वाक्षऱ्यांवर परिणाम होतो का?",
          answer: "हो. pdf-lib ने कोणतीही PDF पुन्हा सेव्ह केल्याने तिची रचना बदलते आणि आधीच्या डिजिटल स्वाक्षऱ्या अवैध ठरतात. मूळ स्वाक्षरी असलेली PDF नेहमी जपून ठेवा.",
        },
        {
          question: "मराठी आणि हिंदीतील बुकमार्क शीर्षके चालतात का?",
          answer: "हो. शीर्षके BOM सह UTF-16BE हेक्स स्ट्रिंगमध्ये सेव्ह केली जातात, त्यामुळे PDF रीडरमध्ये देवनागरी अक्षरे अचूक दिसतात.",
        },
        {
          question: "पासवर्ड असलेल्या PDF चे काय होते?",
          answer: "मेमरीमध्ये बुकमार्क पाहण्यासाठी पासवर्ड टाकता येतो, पण सेव्ह करताना पानं image म्हणून पुन्हा तयार होतात. text निवडता येण्यासाठी आधी Unlock PDF टूल वापरा.",
        },
      ],
    },
  },
};
