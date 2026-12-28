import type { ToolGuideContent } from '../types';

export const UTILITIES_PRIVATE_DIFF_CHECKER_CONTENT: Record<string, ToolGuideContent> = {
  "/utilities/diff-checker": {
    steps: [
      "Paste the original text and the modified text into the two boxes (stacked on mobile, side by side on wider screens).",
      "Toggle Ignore case or Ignore whitespace if you only want to spot content changes.",
      "Review the summary counts, added/removed lines, and inline highlighted word differences.",
    ],
    privacyLines: [
      "All diff comparisons run strictly inside your browser memory using a lightweight built-in diff algorithm.",
      "Your text is never uploaded, stored, or sent anywhere.",
    ],
    faqs: [
      {
        question: "Does Diff Checker highlight word changes inside modified lines?",
        answer: "Yes. Consecutive removed and added lines are paired up to run a word-level diff that highlights only the changed words.",
      },
      {
        question: "What happens when I paste very large texts?",
        answer: "To avoid freezing mobile browsers, inputs above the dynamic-programming threshold automatically switch to a fast linear line-by-line comparison.",
      },
      {
        question: "Does ignoring case or whitespace change the displayed text?",
        answer: "No. Original casing and spacing stay visible in the output; the toggles affect comparison only.",
      },
    ],
    hi: {
      steps: [
        "मूल text और बदला हुआ text दोनों बॉक्स में पेस्ट करें (फ़ोन पर ऊपर-नीचे और बड़ी स्क्रीन पर साथ-साथ दिखेंगे)।",
        "केवल असल सामग्री के बदलाव देखने के लिए Ignore case या Ignore whitespace चालू करें।",
        "सारांश गिनती, जोड़ी/हटाई गई लाइनें और हाइलाइट किए गए बदले शब्द देखें।",
      ],
      privacyLines: [
        "सारी तुलना हल्के इन-बिल्ट एल्गोरिदम से सीधे आपके browser की मेमोरी में होती है।",
        "आपका text न कभी upload होता है, न सेव और न कहीं भेजा जाता है।",
      ],
      faqs: [
        {
          question: "क्या यह बदली हुई लाइन में अलग शब्दों को भी हाइलाइट करता है?",
          answer: "हाँ। लगातार हटाई और जोड़ी गई लाइनों को मिलाकर शब्द-स्तर की तुलना की जाती है ताकि केवल बदले शब्द ही हाइलाइट हों।",
        },
        {
          question: "बहुत बड़ा text पेस्ट करने पर क्या होता है?",
          answer: "फ़ोन का browser अटकने से बचाने के लिए, बड़ी सामग्री होने पर टूल अपने-आप तेज़ लाइन-दर-लाइन तुलना मोड पर चला जाता है।",
        },
        {
          question: "क्या ignore-case या whitespace विकल्प दिखने वाला text बदल देते हैं?",
          answer: "नहीं। आउटपुट में असली अक्षर और स्पेस वैसे ही दिखते हैं; ये विकल्प केवल तुलना के नियम पर असर डालते हैं।",
        },
      ],
    },
    mr: {
      steps: [
        "मूळ text आणि बदललेले text दोन्ही बॉक्समध्ये पेस्ट करा (मोबाइलवर एकाखाली एक, मोठ्या स्क्रीनवर शेजारी-शेजारी दिसतात).",
        "फक्त मजकुरातील खरे बदल पहायचे असल्यास Ignore case किंवा Ignore whitespace चालू करा.",
        "सारांश मोजणी, जोडलेल्या/काढलेल्या ओळी आणि हायलाइट केलेले बदललेले शब्द पहा.",
      ],
      privacyLines: [
        "सर्व तुलना हलक्या इन-बिल्ट अल्गोरिदमने थेट तुमच्या browser मेमरीमध्ये होतात.",
        "तुमचे text कधीही अपलोड, सेव्ह किंवा कुठेही पाठवले जात नाही.",
      ],
      faqs: [
        {
          question: "बदललेल्या ओळींमधील वेगळे शब्दही हायलाइट होतात का?",
          answer: "हो. सलग काढलेल्या व जोडलेल्या ओळींची जोडी लावून शब्द-स्तरीय तुलना केली जाते, ज्यामुळे फक्त बदललेले शब्द हायलाइट होतात.",
        },
        {
          question: "खूप मोठे text पेस्ट केल्यावर काय होते?",
          answer: "मोबाइल browser अडकू नये म्हणून मोठ्या इनपुटवर हा टूल आपोआप वेगवान ओळ-दर-ओळ तुलना पद्धत वापरतो.",
        },
        {
          question: "ignore-case किंवा whitespace पर्यायांमुळे दिसणारा मजकूर बदलतो का?",
          answer: "नाही. आउटपुटमध्ये मूळ अक्षरं आणि स्पेस जशीच्या तशी दिसतात; हे पर्याय फक्त तुलना करताना लागू होतात.",
        },
      ],
    },
  },
};
