import type { ToolGuideContent } from '../types';

export const UTILITIES_PRIVATE_WORD_COUNTER_CONTENT: Record<string, ToolGuideContent> = {
  "/utilities/word-counter": {
    steps: [
      "Paste or type your text into the box to see live counts for words, characters, sentences, paragraphs, lines, and reading time.",
      "Use UPPERCASE, lowercase, Title Case, or Clean extra spaces to format the text in place.",
      "Check the Common form limits cards to see how many characters or words remain (or if you are over the limit), then click Copy text.",
    ],
    privacyLines: [
      "Counting, case conversion, and space cleanup run strictly inside your browser memory.",
      "Your text is never saved, logged, or sent to any server.",
    ],
    faqs: [
      {
        question: "What does Clean extra spaces do?",
        answer: "It trims spaces at the start and end of lines, collapses repeated spaces or tabs into a single space, and reduces extra blank lines to at most one.",
      },
      {
        question: "Does Title Case leave small words lowercase?",
        answer: "Yes. Short articles, conjunctions, and prepositions like “a”, “the”, “and”, “of”, and “in” stay lowercase unless they are the first word.",
      },
      {
        question: "Can I count Hindi, Marathi, or other Unicode text?",
        answer: "Yes. Word, character, line, and sentence counting (including the Devanagari danda “।”) work directly on Unicode text in your browser.",
      },
    ],
    hi: {
      steps: [
        "अपना text बॉक्स में टाइप या पेस्ट करें — शब्द, अक्षर, वाक्य, पैराग्राफ, लाइन और पढ़ने का समय तुरंत दिखेगा।",
        "text को ठीक करने के लिए UPPERCASE, lowercase, Title Case या फ़ालतू स्पेस हटाने वाले बटन दबाएँ।",
        "नीचे फ़ॉर्म लिमिट कार्ड में बचे हुए अक्षर या शब्द देखें और कॉपी बटन से text कॉपी करें।",
      ],
      privacyLines: [
        "शब्द गिनने, केस बदलने और स्पेस साफ़ करने का पूरा काम आपके browser की मेमोरी में होता है।",
        "आपका लिखा text न कहीं सेव होता है, न लॉग होता है और न किसी सर्वर पर जाता है।",
      ],
      faqs: [
        {
          question: "सुझाव: फ़ालतू स्पेस साफ़ करने वाला बटन क्या करता है?",
          answer: "यह लाइन के शुरू और आख़िर के खाली स्पेस हटाता है, दोहरे स्पेस को एक करता है और ज़्यादा खाली लाइनों को कम करता है।",
        },
        {
          question: "क्या Title Case छोटे शब्दों को छोटे अक्षरों में छोड़ता है?",
          answer: "हाँ। पहले शब्द को छोड़कर \"a\", \"the\", \"and\", \"of\", \"in\" जैसे छोटे अंग्रेज़ी शब्द छोटे अक्षरों में ही रहते हैं।",
        },
        {
          question: "क्या इसमें हिन्दी और मराठी text भी गिना जा सकता है?",
          answer: "हाँ। हिन्दी, मराठी और अन्य Unicode अक्षर, शब्द और पूर्णविराम (\"।\") वाले वाक्य सीधे आपके browser में सही गिने जाते हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "तुमचं text बॉक्समध्ये टाइप किंवा पेस्ट करा — शब्द, अक्षरं, वाक्ये, परिच्छेद, ओळी आणि वाचण्याचा वेळ लगेच दिसेल.",
        "text व्यवस्थित करण्यासाठी UPPERCASE, lowercase, Title Case किंवा जास्त स्पेस काढण्याचं बटण वापरा.",
        "खाली फॉर्म मर्यादा कार्डमध्ये शिल्लक अक्षरं किंवा शब्द पहा आणि कॉपी बटणाने text कॉपी करा.",
      ],
      privacyLines: [
        "शब्द मोजणं, केस बदलणं आणि जास्त स्पेस काढण्याचं सगळं काम तुमच्या browser मेमरीमध्ये होतं.",
        "तुम्ही लिहिलेलं text कुठेही सेव्ह होत नाही, रेकॉर्ड होत नाही आणि कोणत्याही सर्व्हरवर पाठवलं जात नाही.",
      ],
      faqs: [
        {
          question: "टीप: जास्त स्पेस काढणारं बटण नेमकं काय करतं?",
          answer: "ते ओळीच्या सुरुवातीची आणि शेवटची मोकळी जागा काढतं, एकापेक्षा जास्त स्पेस एकात बदलतं आणि अतिरिक्त रिकाम्या ओळी कमी करतं.",
        },
        {
          question: "Title Case मध्ये छोटे शब्द लहान अक्षरांतच राहतात का?",
          answer: "हो. पहिल्या शब्दाशिवाय \"a\", \"the\", \"and\", \"of\", \"in\" असे छोटे इंग्रजी शब्द लहान अक्षरांतच राहतात.",
        },
        {
          question: "यात मराठी आणि हिंदी text सुद्धा मोजता येतं का?",
          answer: "हो. मराठी, हिंदी आणि इतर Unicode अक्षरं, शब्द आणि वाक्यांची मोजणी थेट तुमच्या browser मध्ये अचूक होते.",
        },
      ],
    },
  },
};
