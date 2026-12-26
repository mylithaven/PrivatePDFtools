import type { GuideSection } from '../../types';

export const sections: GuideSection[] = [
  {
    paragraphs: [
      'कई job portals और HR emails में सिर्फ़ एक ही PDF file upload करने की जगह होती है। Resume, cover letter, marksheet और experience letters को अलग-अलग भेजने से बेहतर है कि उन सबको जोड़कर एक ही document बना दिया जाए।',
      'इन documents में आपका फ़ोन नंबर, पता और marks जैसी निजी जानकारी होती है। Merge PDF से इन्हें जोड़ने का पूरा काम आपके अपने phone या computer के browser में ही होता है — कोई भी file किसी server पर upload नहीं होती।',
    ],
  },
  {
    heading: 'आवेदन के दस्तावेज़ों को एक PDF में जोड़ने के चरण',
    paragraphs: [
      'अगर आपका कोई certificate अभी भी फ़ोटो (JPG या PNG) है, तो पहले उसे Images to PDF से PDF बना लें। फिर ये चरण अपनाएँ:',
    ],
    bullets: [
      'Merge PDF खोलें और अपने device से दो या ज़्यादा PDF files चुनें (2 से कम files पर बटन कम से कम 2 PDF जोड़ें दिखाता है)।',
      'उन्हें उसी क्रम में लगाएँ जैसा HR manager देखना चाहेगा — जैसे पहले resume, फिर cover letter, उसके बाद degree और experience letters।',
      'Files का क्रम बदलने के लिए computer पर drag-and-drop का इस्तेमाल करें, या phone पर ऊपर-नीचे (up/down) arrow बटन दबाएँ।',
      'अगर किसी PDF पर password लगा है, तो पूछे जाने पर password डालें ताकि वह memory में unlock हो सके।',
      'नई फ़ाइल का नाम बॉक्स में साफ़ नाम लिखें, जैसे FirstName-LastName-Application।',
      'PDF जोड़ें पर क्लिक करें, कुल page count और file size जाँचें, और तैयार file डाउनलोड कर लें।',
    ],
  },
  {
    heading: 'ध्यान रखने वाली ज़रूरी सीमाएँ',
    paragraphs: [
      'Merge PDF पूरी-पूरी files को ऊपर-नीचे करता है, किसी एक file के अंदर के अलग-अलग pages को नहीं। अगर किसी एक PDF के अंदर के pages आगे-पीछे हो गए हैं, तो उन्हें पहले Reorder PDF Pages से ठीक कर लें।',
      'जोड़ते समय जब किसी password-protected PDF को unlock किया जाता है, तो उसके pages images से दोबारा बनते हैं। इसका मतलब है कि उन locked pages का text आगे select या search नहीं किया जा सकता।',
      'बहुत सारे बड़े scanned certificates जोड़ने से PDF भारी बन सकती है, और बहुत बड़ी files पुराने phones पर धीरे चल सकती हैं। Merge PDF files को अपने आप compress नहीं करता। अगर job portal पर साइज़ की सीमा है, तो बाद में तैयार PDF को Compress PDF से छोटा कर लें।',
    ],
  },
  {
    heading: 'भेजने से पहले अंतिम जाँच',
    paragraphs: [
      'Apply करने से पहले, जुड़ी हुई PDF को शुरू से आख़िर तक एक बार खोलकर देख लें। जाँचें कि हर page सीधा है, सही क्रम में है, और सामान्य स्क्रीन पर आसानी से पढ़ा जा रहा है।',
    ],
  },
];
