import type { LocaleSeoEntry } from './seo';

// Per-route Marathi SEO metadata keyed by bare English path (e.g. '/', '/pdf/merge').
// Empty routes fall back to a unique Marathi-tagged title and description.
export const mrSeo: Partial<Record<string, LocaleSeoEntry>> = {
  '/': {
    title: 'Private Toolkit – मोफत, अपलोडशिवाय PDF आणि फोटो टूल्स',
    description:
      'थेट तुमच्या ब्राउझरमध्ये PDF आणि फोटो जोडा, वेगळे करा, फिरवा, छोटे करा आणि एडिट करा. मोफत, सोपे, अपलोड नाही आणि अकाउंट नाही.',
  },
  '/about': {
    title: 'आमच्याबद्दल | Private Toolkit',
    description:
      'Private Toolkit काय आहे, ब्राउझरमध्ये लोकल प्रोसेसिंग 3 सोप्या टप्प्यांत कसं चालतं, काय सपोर्ट नाही आणि आमच्याशी संपर्क कसा साधावा.',
  },
  '/privacy': {
    title: 'प्रायव्हसी आणि मर्यादा | Private Toolkit',
    description:
      'Private Toolkit अपलोड किंवा अकाउंटशिवाय तुमच्या PDF आणि फोटो ब्राउझर मेमरीमध्ये कसे प्रोसेस करतं आणि त्याच्या मर्यादा काय आहेत, ते जाणून घ्या.',
  },
  '/pdf/merge': {
    title: 'PDF जोडा – अनेक PDF एकत्र करा | Private Toolkit',
    description:
      'दोन किंवा जास्त PDF file एका document मध्ये जोडा आणि योग्य क्रमाने लावा. सगळं काम तुमच्या browser मध्ये होतं, अपलोडशिवाय आणि मोफत.',
  },
  '/pdf/split': {
    title: 'PDF वेगळी करा – पानं वेगळी करा | Private Toolkit',
    description:
      'कोणत्याही PDF मधील हवी ती पानं वेगळी करा किंवा प्रत्येक पान वेगळ्या file मध्ये सेव्ह करा. अपलोडशिवाय थेट तुमच्या browser मध्ये.',
  },
  '/pdf/compress': {
    title: 'PDF साइज कमी करा – मोफत | Private Toolkit',
    description:
      'ईमेल किंवा फॉर्मसाठी मोठ्या PDF file चा साइज कमी करा. आधीचा आणि नंतरचा साइज पहा. सगळं काम तुमच्या browser मध्ये, अपलोडशिवाय.',
  },
  '/convert/word-to-pdf': {
    title: 'Word मधून PDF बनवा (.docx) | Private Toolkit',
    description:
      '.docx Word file थेट तुमच्या browser मध्ये PDF बनवा. हेडिंग, पॅराग्राफ, लिस्ट, टेबल आणि फोटो चालतात. अपलोड नाही, मोफत.',
  },
  '/convert/pdf-to-word': {
    title: 'PDF मधून Word बनवा (.docx) | Private Toolkit',
    description:
      'PDF मधील text काढून .docx Word file मध्ये सेव्ह करा. फक्त text निघतं, डिझाइन आणि फोटो नाही. अपलोडशिवाय browser मध्ये काम.',
  },
  '/pdf/ocr': {
    title: 'स्कॅन PDF मधून text (OCR) | Private Toolkit',
    description:
      'स्कॅन किंवा फोटोच्या PDF मधून English text वाचा आणि कॉपी किंवा .txt मध्ये सेव्ह करा. सगळं काम तुमच्या browser मध्ये, अपलोडशिवाय.',
  },
  '/image/compress': {
    title: 'फोटो साइज कमी करा – मोफत | Private Toolkit',
    description:
      'ईमेल आणि फॉर्मसाठी JPG आणि WebP फोटोचा साइज कमी करा. अपलोडशिवाय थेट तुमच्या browser मध्ये आणि पूर्णपणे मोफत.',
  },
  '/image/remove-background': {
    title: 'फोटोचा background काढा – PNG | Private Toolkit',
    description:
      'माणसांच्या आणि पोर्ट्रेट फोटोचा background काढून transparent PNG बनवा. सगळं काम तुमच्या browser मध्ये होतं, अपलोडशिवाय.',
  },
  '/image/metadata': {
    title: 'फोटोची location आणि EXIF काढा | Private Toolkit',
    description:
      'शेअर करण्याआधी फोटोमधील लपलेली GPS location आणि कॅमेऱ्याची EXIF माहिती पहा आणि काढा. सगळं काम तुमच्या browser मध्ये.',
  },
  '/qr/qr-generator': {
    title: 'QR कोड बनवा – मोफत PNG | Private Toolkit',
    description:
      'कोणत्याही text किंवा लिंकवरून लगेच QR कोड बनवा आणि PNG मध्ये डाउनलोड करा. साइज आणि रंग बदला, अपलोड किंवा ट्रॅकिंगशिवाय.',
  },
};
