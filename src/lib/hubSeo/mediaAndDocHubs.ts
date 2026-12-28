import type { Locale } from '../../i18n/seo';
import type { HubPath, LocalizedHubContent } from './types';

export const MEDIA_AND_DOC_HUB_CONTENT: Pick<
  Record<HubPath, Record<Locale, LocalizedHubContent>>,
  '/pdf' | '/convert' | '/image'
> = {
  '/pdf': {
    en: {
      heading: 'PDF Tools',
      intro:
        'Organize, edit, secure, shrink, and convert PDF documents right inside your browser with zero file uploads. Every PDF is processed locally in device memory, so sensitive records like marksheets, bank statements, and IDs stay on your phone or computer. Some tasks such as OCR or password locking load local engine files once while online and work offline afterward.',
      allToolsHeading: 'All PDF tools',
      crossLinkBefore: 'All conversion tools are also collected on ',
      crossLinkLabel: 'Convert',
      crossLinkPath: '/convert',
      crossLinkAfter: '.',
      secondaryCrossLinkBefore: 'Need a password generator, SHA-256 checksum, or AES file locker? Visit ',
      secondaryCrossLinkLabel: 'Privacy Tools',
      secondaryCrossLinkPath: '/private',
      secondaryCrossLinkAfter: '.',
    },
    hi: {
      heading: 'PDF टूल्स',
      intro:
        'अपनी PDF files को बिना upload किए सीधे अपने browser में व्यवस्थित करें, एडिट करें, सुरक्षित करें, छोटा करें और बदलें। हर file आपके फ़ोन या कंप्यूटर की मेमोरी में ही प्रोसेस होती है, जिससे मार्कशीट, बैंक स्टेटमेंट और ID जैसे निजी दस्तावेज़ आपके पास ही रहते हैं। OCR और पासवर्ड लॉक जैसे कुछ टूल्स पहली बार ऑनलाइन खुलते ही लोकल फ़ाइल सेव कर लेते हैं और बाद में ऑफ़लाइन भी चलते हैं।',
      allToolsHeading: 'सभी PDF टूल्स',
      crossLinkBefore: 'सभी कन्वर्ट टूल्स एक साथ ',
      crossLinkLabel: 'कन्वर्ट',
      crossLinkPath: '/convert',
      crossLinkAfter: ' पेज पर भी मिलेंगे।',
      secondaryCrossLinkBefore: 'पासवर्ड जनरेटर, SHA-256 चेकसम या AES file लॉकर चाहिए? ',
      secondaryCrossLinkLabel: 'प्राइवेसी टूल्स',
      secondaryCrossLinkPath: '/private',
      secondaryCrossLinkAfter: ' देखें।',
    },
    mr: {
      heading: 'PDF टूल्स',
      intro:
        'कोणतीही file अपलोड न करता तुमच्या PDF files थेट browser मध्ये जोडा, एडिट करा, सुरक्षित करा, लहान करा आणि बदला. प्रत्येक file तुमच्या फोन किंवा कॉम्प्युटरच्या मेमरीमध्येच प्रोसेस होते, त्यामुळे गुणपत्रिका, बँक स्टेटमेंट आणि ID यांसारखी खाजगी कागदपत्रे तुमच्याकडेच राहतात. OCR आणि पासवर्ड लॉकसारखे काही टूल्स पहिल्यांदा ऑनलाइन उघडल्यावर लोकल फाइल सेव्ह करतात आणि पुढे ऑफलाइनही चालतात.',
      allToolsHeading: 'सर्व PDF टूल्स',
      crossLinkBefore: 'सर्व कन्व्हर्ट टूल्स एकत्र ',
      crossLinkLabel: 'कन्व्हर्ट',
      crossLinkPath: '/convert',
      crossLinkAfter: ' पेजवरही उपलब्ध आहेत.',
      secondaryCrossLinkBefore: 'पासवर्ड जनरेटर, SHA-256 चेकसम किंवा AES file लॉकर हवा आहे का? ',
      secondaryCrossLinkLabel: 'प्रायव्हसी टूल्स',
      secondaryCrossLinkPath: '/private',
      secondaryCrossLinkAfter: ' पहा.',
    },
  },
  '/convert': {
    en: {
      heading: 'Convert Files',
      intro:
        'Convert between PDF, Word (.docx), Markdown, plain text, and image formats directly in your browser without uploading files to any server. You can also extract English, Hindi, and Marathi text from scanned PDFs and photos using locally bundled OCR. Basic document conversions keep formatting simple, so check complex layouts before sharing.',
      allToolsHeading: 'All conversion tools',
      crossLinkBefore: 'Need to merge, split, compress, or sign PDFs? Visit ',
      crossLinkLabel: 'PDF Tools',
      crossLinkPath: '/pdf',
      crossLinkAfter: '.',
      secondaryCrossLinkBefore: 'Looking to compress, resize, crop, or watermark photos? Visit ',
      secondaryCrossLinkLabel: 'Image Tools',
      secondaryCrossLinkPath: '/image',
      secondaryCrossLinkAfter: '.',
    },
    hi: {
      heading: 'फ़ाइल कन्वर्ट करें',
      intro:
        'PDF, Word (.docx), Markdown, सादे text और फ़ोटो फ़ॉर्मेट को बिना किसी server पर upload किए सीधे अपने browser में बदलें। आप लोकल OCR से स्कैन की हुई PDF और फ़ोटो से English, हिन्दी और मराठी text भी निकाल सकते हैं। Word और Markdown जैसे बेसिक कन्वर्जन में जटिल layout थोड़ा बदल सकता है, इसलिए भेजने से पहले प्रीव्यू ज़रूर देखें।',
      allToolsHeading: 'सभी कन्वर्ट टूल्स',
      crossLinkBefore: 'PDF जोड़ना, तोड़ना, छोटा करना या साइन करना है? ',
      crossLinkLabel: 'PDF टूल्स',
      crossLinkPath: '/pdf',
      crossLinkAfter: ' देखें।',
      secondaryCrossLinkBefore: 'फ़ोटो छोटा, रीसाइज़, क्रॉप या वॉटरमार्क करना है? ',
      secondaryCrossLinkLabel: 'फ़ोटो टूल्स',
      secondaryCrossLinkPath: '/image',
      secondaryCrossLinkAfter: ' देखें।',
    },
    mr: {
      heading: 'फाइल्स कन्व्हर्ट करा',
      intro:
        'PDF, Word (.docx), Markdown, साधे text आणि फोटो फॉरमॅट कोणत्याही सर्व्हरवर अपलोड न करता थेट तुमच्या browser मध्ये बदला. लोकल OCR वापरून तुम्ही स्कॅन केलेल्या PDF आणि फोटोमधून English, हिंदी आणि मराठी text देखील काढू शकता. Word आणि Markdown सारख्या बेसिक कन्व्हर्जनमध्ये गुंतागुंतीचे layout थोडे बदलू शकते, त्यामुळे पाठवण्याआधी एकदा तपासून पहा.',
      allToolsHeading: 'सर्व कन्व्हर्ट टूल्स',
      crossLinkBefore: 'PDF जोडायच्या, वेगळ्या करायच्या, लहान किंवा सही करायच्या आहेत का? ',
      crossLinkLabel: 'PDF टूल्स',
      crossLinkPath: '/pdf',
      crossLinkAfter: ' पहा.',
      secondaryCrossLinkBefore: 'फोटो लहान, रिसाइज, क्रॉप किंवा वॉटरमार्क करायचे आहेत का? ',
      secondaryCrossLinkLabel: 'फोटो टूल्स',
      secondaryCrossLinkPath: '/image',
      secondaryCrossLinkAfter: ' पहा.',
    },
  },
  '/image': {
    en: {
      heading: 'Image Tools',
      intro:
        'Shrink, resize, crop, convert, watermark, and protect your photos directly on your phone or computer with no uploads. Build ready-to-print ID card sheets, 300 DPI passport photo sheets, favicons, and split tall screenshots right in browser memory. Strip hidden GPS location details or black out sensitive areas before sharing any picture online.',
      allToolsHeading: 'All image tools',
      crossLinkBefore: 'Converting images, PDFs, Word, or extracting text with OCR? Visit ',
      crossLinkLabel: 'Convert',
      crossLinkPath: '/convert',
      crossLinkAfter: '.',
      secondaryCrossLinkBefore: 'Need to generate or scan QR codes and barcodes? Visit ',
      secondaryCrossLinkLabel: 'QR Tools',
      secondaryCrossLinkPath: '/qr',
      secondaryCrossLinkAfter: '.',
    },
    hi: {
      heading: 'फ़ोटो टूल्स',
      intro:
        'बिना किसी file upload के सीधे अपने फ़ोन या कंप्यूटर पर फ़ोटो को छोटा करें, रीसाइज़ करें, क्रॉप करें, फ़ॉर्मेट बदलें, वॉटरमार्क लगाएँ और सुरक्षित करें। browser मेमोरी में ही A4 ID कार्ड शीट, 300 DPI पासपोर्ट फ़ोटो शीट, favicon और लंबे स्क्रीनशॉट के हिस्से तैयार करें। किसी भी फ़ोटो को ऑनलाइन शेयर करने से पहले उसकी छुपी GPS लोकेशन हटाएँ या निजी जानकारी काले बॉक्स से ढक दें।',
      allToolsHeading: 'सभी फ़ोटो टूल्स',
      crossLinkBefore: 'फ़ोटो, PDF या Word बदलना है, या OCR से text निकालना है? ',
      crossLinkLabel: 'कन्वर्ट',
      crossLinkPath: '/convert',
      crossLinkAfter: ' देखें।',
      secondaryCrossLinkBefore: 'QR कोड या बारकोड बनाना या स्कैन करना है? ',
      secondaryCrossLinkLabel: 'QR टूल्स',
      secondaryCrossLinkPath: '/qr',
      secondaryCrossLinkAfter: ' देखें।',
    },
    mr: {
      heading: 'फोटो टूल्स',
      intro:
        'अपलोड न करता थेट तुमच्या फोन किंवा कॉम्प्युटरवर फोटो लहान करा, रिसाइज करा, क्रॉप करा, फॉरमॅट बदला, वॉटरमार्क लावा आणि सुरक्षित करा. browser मेमरीमध्येच A4 ID कार्ड शीट, 300 DPI पासपोर्ट फोटो शीट, favicon आणि लांब स्क्रीनशॉटचे भाग तयार करा. कोणताही फोटो ऑनलाइन शेअर करण्यापूर्वी त्यातील लपलेली GPS लोकेशन काढा किंवा खाजगी माहिती काळ्या बॉक्सने झाका.',
      allToolsHeading: 'सर्व फोटो टूल्स',
      crossLinkBefore: 'फोटो, PDF किंवा Word बदलायचे आहे का, किंवा OCR ने text काढायचे आहे? ',
      crossLinkLabel: 'कन्व्हर्ट',
      crossLinkPath: '/convert',
      crossLinkAfter: ' पहा.',
      secondaryCrossLinkBefore: 'QR कोड किंवा बारकोड बनवायचा किंवा स्कॅन करायचा आहे का? ',
      secondaryCrossLinkLabel: 'QR टूल्स',
      secondaryCrossLinkPath: '/qr',
      secondaryCrossLinkAfter: ' पहा.',
    },
  },
};
