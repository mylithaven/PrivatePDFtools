import type { ToolGuideContent } from '../types';

export const ORGANIZE_SPLIT_CONTENT: Record<string, ToolGuideContent> = {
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
};
