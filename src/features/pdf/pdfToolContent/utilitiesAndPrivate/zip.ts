import type { ToolGuideContent } from '../types';

export const UTILITIES_PRIVATE_ZIP_CONTENT: Record<string, ToolGuideContent> = {
  "/utilities/zip": {
    steps: [
      "Choose Create ZIP to drop multiple files, pick a filename and compression mode, click Create ZIP, and download the archive.",
      "Choose Open ZIP to select an unencrypted .zip file and inspect all files inside it.",
      "Click Download next to any file inside the archive to save it to your device.",
    ],
    privacyLines: [
      "ZIP creation and extraction run entirely inside browser memory using JSZip.",
      "Password-protected or encrypted ZIPs are not supported, and no files are ever uploaded.",
    ],
    faqs: [
      {
        question: "Are password-protected ZIP files supported?",
        answer: "No. JSZip only supports unencrypted standard ZIP archives, so password-protected ZIPs cannot be created or extracted here.",
      },
      {
        question: "What happens if two added files have the same name?",
        answer: "Duplicate names are automatically numbered (for example, file (2).pdf) so no file silently overwrites another.",
      },
      {
        question: "Are there file size limits?",
        answer: "There is no server limit, but very large files or archives depend on your browser and device memory (especially on phones).",
      },
    ],
    hi: {
      steps: [
        "ZIP बनाने के लिए कई file चुनें, नया नाम व कम्प्रेशन मोड सेट करें और ZIP file डाउनलोड करें।",
        "ZIP खोलने के लिए बिना पासवर्ड वाली .zip file चुनें ताकि उसके अंदर की सभी file दिख सकें।",
        "लिस्ट में किसी भी file के आगे डाउनलोड बटन दबाकर उसे अपने डिवाइस में सेव करें।",
      ],
      privacyLines: [
        "ZIP बनाने और खोलने का पूरा काम JSZip से सीधे आपके browser की मेमोरी में होता है।",
        "चेतावनी: पासवर्ड वाली ZIP file सपोर्ट नहीं होतीं और कोई भी file कहीं upload नहीं की जाती।",
      ],
      faqs: [
        {
          question: "चेतावनी: क्या पासवर्ड वाली ZIP file बनती या खुलती हैं?",
          answer: "नहीं। JSZip केवल बिना पासवर्ड वाली साधारण ZIP file चलाता है, इसलिए पासवर्ड वाली ZIP यहाँ न तो बनती हैं और न खुलती हैं।",
        },
        {
          question: "अगर दो चुनी हुई file का नाम एक जैसा हो तो क्या होगा?",
          answer: "एक जैसे नाम वाली file के आगे अपने-आप नंबर जुड़ जाता है (जैसे file (2).pdf) ताकि कोई भी पुरानी file गलती से न हटे।",
        },
        {
          question: "सुझाव: क्या file के साइज़ की कोई सीमा है?",
          answer: "सर्वर की कोई सीमा नहीं है, लेकिन बहुत बड़ी file या भारी ZIP आपके फ़ोन या browser की मेमोरी पर निर्भर करती हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "ZIP बनवण्यासाठी अनेक file निवडा, नवीन नाव आणि कॉम्प्रेशन प्रकार ठरवा आणि ZIP file डाउनलोड करा.",
        "ZIP उघडण्यासाठी पासवर्ड नसलेली .zip file निवडा, म्हणजे त्यातील सर्व file दिसतील.",
        "लिस्टमध्ये कोणत्याही file समोरचं डाउनलोड बटण दाबून ती तुमच्या डिवाइसवर सेव्ह करा.",
      ],
      privacyLines: [
        "ZIP बनवणं आणि उघडण्याचं सगळं काम JSZip ने थेट तुमच्या browser मेमरीमध्ये होतं.",
        "चेतावणी: पासवर्ड असलेल्या ZIP file चालत नाहीत आणि कोणतीही file कुठेही अपलोड केली जात नाही.",
      ],
      faqs: [
        {
          question: "चेतावणी: पासवर्ड असलेल्या ZIP file इथे बनतात किंवा उघडतात का?",
          answer: "नाही. JSZip फक्त पासवर्ड नसलेल्या साध्या ZIP file सपोर्ट करतो, त्यामुळे पासवर्ड असलेल्या ZIP इथे बनत नाहीत किंवा उघडत नाहीत.",
        },
        {
          question: "दोन निवडलेल्या file चं नाव एकसारखं असेल तर काय होतं?",
          answer: "सारख्या नावाच्या file पुढे आपोआप क्रमांक लागतो (जसे file (2).pdf), त्यामुळे कोणतीही file चुकून पुसली जात नाही.",
        },
        {
          question: "टीप: file च्या साइजची काही मर्यादा आहे का?",
          answer: "सर्व्हरची मर्यादा नाही, पण खूप मोठ्या file किंवा जड ZIP तुमच्या फोनच्या किंवा browser च्या मेमरीवर अवलंबून असतात.",
        },
      ],
    },
  },
};
