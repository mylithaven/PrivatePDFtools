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
  },
};
