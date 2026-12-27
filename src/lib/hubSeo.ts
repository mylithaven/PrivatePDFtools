import { HREFLANG_CODES, localizePath, type Locale } from '../i18n/seo';
import {
  CONVERT_GROUPS,
  DEVELOPER_GROUPS,
  IMAGE_GROUPS,
  PDF_GROUPS,
  PRIVACY_TOOL_GROUPS,
  QR_GROUPS,
  TOOL_ROUTE_META,
  UTILITY_GROUPS,
  type ToolGroup,
  type ToolRouteMeta,
} from '../routeMeta';
import { HUB_TOOL_LABELS } from './hubToolLabels';

export type HubPath = '/pdf' | '/convert' | '/image' | '/qr' | '/private' | '/utilities' | '/developer';

export const HUB_PATHS: readonly HubPath[] = [
  '/pdf',
  '/convert',
  '/image',
  '/qr',
  '/private',
  '/utilities',
  '/developer',
];

export interface LocalizedHubContent {
  heading: string;
  intro: string;
  allToolsHeading: string;
  crossLinkBefore?: string;
  crossLinkLabel?: string;
  crossLinkPath?: HubPath;
  crossLinkAfter?: string;
  secondaryCrossLinkBefore?: string;
  secondaryCrossLinkLabel?: string;
  secondaryCrossLinkPath?: HubPath;
  secondaryCrossLinkAfter?: string;
}

const HUB_CONTENT_BY_LOCALE: Record<HubPath, Record<Locale, LocalizedHubContent>> = {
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
  '/qr': {
    en: {
      heading: 'QR Tools',
      intro:
        'Create static PNG QR codes for links, UPI payments, Wi-Fi networks, and vCard contacts, or generate Code 128 and EAN-13 barcodes right in your browser. You can also scan QR codes from an uploaded picture or your device camera without sending images anywhere. Generated codes have no tracking redirects or expiry—always verify UPI details with a small test payment before printing.',
      allToolsHeading: 'All QR & barcode tools',
      crossLinkBefore: 'Need to resize, crop, compress, or print photos? Visit ',
      crossLinkLabel: 'Image Tools',
      crossLinkPath: '/image',
      crossLinkAfter: '.',
      secondaryCrossLinkBefore: 'Looking for ZIP, Word Counter, Age Calculator, or Diff tools? Visit ',
      secondaryCrossLinkLabel: 'More Tools',
      secondaryCrossLinkPath: '/utilities',
      secondaryCrossLinkAfter: '.',
    },
    hi: {
      heading: 'QR टूल्स',
      intro:
        'लिंक, UPI पेमेंट, Wi-Fi नेटवर्क और vCard कॉन्टैक्ट के लिए स्थिर PNG QR कोड बनाएँ, या सीधे अपने browser में Code 128 व EAN-13 बारकोड तैयार करें। फ़ोटो अपलोड किए बिना किसी भी इमेज या अपने डिवाइस के कैमरे से QR कोड स्कैन करके पढ़ भी सकते हैं। बने हुए कोड में कोई ट्रैकिंग लिंक या एक्सपायरी नहीं होती — प्रिंट करने से पहले UPI QR पर छोटा टेस्ट पेमेंट करके ज़रूर जाँचें।',
      allToolsHeading: 'सभी QR और बारकोड टूल्स',
      crossLinkBefore: 'फ़ोटो छोटा, क्रॉप, रीसाइज़ या प्रिंट शीट बनानी है? ',
      crossLinkLabel: 'फ़ोटो टूल्स',
      crossLinkPath: '/image',
      crossLinkAfter: ' देखें।',
      secondaryCrossLinkBefore: 'ZIP, वर्ड काउंटर, उम्र कैलकुलेटर या Diff टूल चाहिए? ',
      secondaryCrossLinkLabel: 'अन्य टूल्स',
      secondaryCrossLinkPath: '/utilities',
      secondaryCrossLinkAfter: ' देखें।',
    },
    mr: {
      heading: 'QR टूल्स',
      intro:
        'लिंक, UPI पेमेंट, Wi-Fi नेटवर्क आणि vCard कॉन्टॅक्टसाठी स्थिर PNG QR कोड बनवा, किंवा थेट तुमच्या browser मध्ये Code 128 व EAN-13 बारकोड तयार करा. फोटो कुठेही अपलोड न करता इमेजमधून किंवा तुमच्या डिव्हाइसच्या कॅमेऱ्याने QR कोड स्कॅन करून वाचू शकता. तयार केलेल्या कोडमध्ये कोणतेही ट्रॅकिंग किंवा कालबाह्यता नसते — प्रिंट करण्यापूर्वी UPI QR वर लहान टेस्ट पेमेंट करून नक्की तपासा.',
      allToolsHeading: 'सर्व QR आणि बारकोड टूल्स',
      crossLinkBefore: 'फोटो लहान, क्रॉप, रिसाइज किंवा प्रिंट शीट बनवायची आहे का? ',
      crossLinkLabel: 'फोटो टूल्स',
      crossLinkPath: '/image',
      crossLinkAfter: ' पहा.',
      secondaryCrossLinkBefore: 'ZIP, वर्ड काउंटर, वय मोजणी किंवा Diff टूल्स हवी आहेत का? ',
      secondaryCrossLinkLabel: 'इतर टूल्स',
      secondaryCrossLinkPath: '/utilities',
      secondaryCrossLinkAfter: ' पहा.',
    },
  },
  '/private': {
    en: {
      heading: 'Privacy Tools',
      intro:
        'Protect sensitive files, links, and messages using security utilities that run strictly in your browser memory with zero network requests. Generate unbiased passwords, compute or compare SHA-256 checksums, strip tracking parameters as plain text, encrypt any file or message with AES-256-GCM, and inspect local .eml email headers. Nothing you paste or open is ever saved, logged, or sent to any server.',
      allToolsHeading: 'All privacy tools',
      crossLinkBefore: 'Looking for JWT, JSON, Base64, UUID, or CSV utilities? Visit ',
      crossLinkLabel: 'Developer Tools',
      crossLinkPath: '/developer',
      crossLinkAfter: '.',
      secondaryCrossLinkBefore: 'Need to lock, unlock, or redact PDFs locally? Visit ',
      secondaryCrossLinkLabel: 'PDF Tools',
      secondaryCrossLinkPath: '/pdf',
      secondaryCrossLinkAfter: '.',
    },
    hi: {
      heading: 'प्राइवेसी टूल्स',
      intro:
        'बिना किसी नेटवर्क कॉल के सीधे अपनी browser मेमोरी में चलने वाले सुरक्षा टूल्स से निजी files, लिंक और संदेशों को सुरक्षित रखें। मजबूत पासवर्ड बनाएँ, SHA-256 चेकसम निकालें या दो files की तुलना करें, लिंक के ट्रैकिंग पैरामीटर हटाएँ, AES-256-GCM से कोई भी file या text लॉक करें और लोकल .eml ईमेल हेडर देखें। आप जो भी खोलते या पेस्ट करते हैं, वह कभी सेव, लॉग या बाहर भेजा नहीं जाता।',
      allToolsHeading: 'सभी प्राइवेसी टूल्स',
      crossLinkBefore: 'JWT, JSON, Base64, UUID या CSV टूल्स चाहिए? ',
      crossLinkLabel: 'डेवलपर टूल्स',
      crossLinkPath: '/developer',
      crossLinkAfter: ' देखें।',
      secondaryCrossLinkBefore: 'PDF लॉक, अनलॉक या redact करनी है? ',
      secondaryCrossLinkLabel: 'PDF टूल्स',
      secondaryCrossLinkPath: '/pdf',
      secondaryCrossLinkAfter: ' देखें।',
    },
    mr: {
      heading: 'प्रायव्हसी टूल्स',
      intro:
        'कोणतीही नेटवर्क विनंती न करता पूर्णपणे तुमच्या browser मेमरीमध्ये चालणाऱ्या सुरक्षा टूल्सने खाजगी files, लिंक आणि संदेश सुरक्षित ठेवा. मजबूत पासवर्ड बनवा, SHA-256 चेकसम काढा किंवा दोन files ची तुलना करा, लिंकमधील ट्रॅकिंग पॅरामीटर काढा, AES-256-GCM ने कोणतीही file किंवा text लॉक करा आणि लोकल .eml ईमेल हेडर पहा. तुम्ही जे उघडता किंवा पेस्ट करता ते कधीही सेव्ह, लॉग किंवा बाहेर पाठवले जात नाही.',
      allToolsHeading: 'सर्व प्रायव्हसी टूल्स',
      crossLinkBefore: 'JWT, JSON, Base64, UUID किंवा CSV टूल्स हवी आहेत का? ',
      crossLinkLabel: 'डेव्हलपर टूल्स',
      crossLinkPath: '/developer',
      crossLinkAfter: ' पहा.',
      secondaryCrossLinkBefore: 'PDF लॉक, अनलॉक किंवा redact करायची आहे का? ',
      secondaryCrossLinkLabel: 'PDF टूल्स',
      secondaryCrossLinkPath: '/pdf',
      secondaryCrossLinkAfter: ' पहा.',
    },
  },
  '/utilities': {
    en: {
      heading: 'More Tools',
      intro:
        'Handle everyday archive, text, and date tasks directly in your browser without creating accounts or uploading files. Pack, extract, or edit ZIP archives without full extraction, count words and characters, calculate exact age on any cutoff date, and compare two texts side by side. Everything runs locally on your device so your notes and files stay private.',
      allToolsHeading: 'All utility tools',
      crossLinkBefore: 'Looking for JSON, JWT, UUID, Timestamp, Base64, or CSV converters? Visit ',
      crossLinkLabel: 'Developer Tools',
      crossLinkPath: '/developer',
      crossLinkAfter: '.',
      secondaryCrossLinkBefore: 'Looking for security utilities? Visit ',
      secondaryCrossLinkLabel: 'Privacy Tools',
      secondaryCrossLinkPath: '/private',
      secondaryCrossLinkAfter: ' for the local Password Generator and File Locker.',
    },
    hi: {
      heading: 'अन्य टूल्स',
      intro:
        'बिना अकाउंट बनाए या file upload किए रोज़ के ZIP, text और तारीख से जुड़े काम सीधे अपने browser में पूरे करें। ZIP बनाएँ, खोलें या बिना पूरा निकाले एडिट करें, शब्द और अक्षर गिनें, किसी भी तारीख तक सटीक उम्र निकालें और दो text की तुलना करें। सारा काम आपके डिवाइस पर ही चलता है, इसलिए आपके नोट्स और files निजी रहते हैं।',
      allToolsHeading: 'सभी अन्य टूल्स',
      crossLinkBefore: 'JSON, JWT, UUID, Timestamp, Base64 या CSV कन्वर्टर चाहिए? ',
      crossLinkLabel: 'डेवलपर टूल्स',
      crossLinkPath: '/developer',
      crossLinkAfter: ' देखें।',
      secondaryCrossLinkBefore: 'सुरक्षा से जुड़े टूल्स चाहिए? पासवर्ड जनरेटर और file लॉकर के लिए ',
      secondaryCrossLinkLabel: 'प्राइवेसी टूल्स',
      secondaryCrossLinkPath: '/private',
      secondaryCrossLinkAfter: ' देखें।',
    },
    mr: {
      heading: 'इतर टूल्स',
      intro:
        'अकाउंट न बनवता किंवा file अपलोड न करता रोजची ZIP, text आणि तारखेशी संबंधित कामे थेट तुमच्या browser मध्ये पूर्ण करा. ZIP बनवा, उघडा किंवा पूर्ण न काढता एडिट करा, शब्द आणि अक्षरं मोजा, कोणत्याही तारखेपर्यंत अचूक वय काढा आणि दोन text मधील फरक तपासा. सर्व काम तुमच्या डिव्हाइसवरच चालते, त्यामुळे तुमच्या नोट्स आणि files खाजगी राहतात.',
      allToolsHeading: 'सर्व इतर टूल्स',
      crossLinkBefore: 'JSON, JWT, UUID, Timestamp, Base64 किंवा CSV कन्व्हर्टर हवे आहेत का? ',
      crossLinkLabel: 'डेव्हलपर टूल्स',
      crossLinkPath: '/developer',
      crossLinkAfter: ' पहा.',
      secondaryCrossLinkBefore: 'सुरक्षेची टूल्स हवी आहेत का? पासवर्ड जनरेटर आणि file लॉकरसाठी ',
      secondaryCrossLinkLabel: 'प्रायव्हसी टूल्स',
      secondaryCrossLinkPath: '/private',
      secondaryCrossLinkAfter: ' पहा.',
    },
  },
  '/developer': {
    en: {
      heading: 'Developer Tools',
      intro:
        'Inspect tokens, convert data formats, and generate IDs strictly inside your browser memory with zero network requests. Decode JWT headers and payloads (IST & UTC), generate bulk UUID v4 and sortable ULID values, convert Unix timestamps, encode or decode UTF-8 Base64, format and validate JSON, and convert between CSV and JSON. Nothing you paste is ever sent, logged, or saved.',
      allToolsHeading: 'All developer tools',
      crossLinkBefore: 'Looking for everyday ZIP, Word Counter, Age Calculator, or Diff tools? Visit ',
      crossLinkLabel: 'More Tools',
      crossLinkPath: '/utilities',
      crossLinkAfter: '.',
      secondaryCrossLinkBefore: 'Need Password Generator, SHA-256, or AES File Locker? Visit ',
      secondaryCrossLinkLabel: 'Privacy Tools',
      secondaryCrossLinkPath: '/private',
      secondaryCrossLinkAfter: '.',
    },
    hi: {
      heading: 'डेवलपर टूल्स',
      intro:
        'बिना किसी नेटवर्क कॉल के सीधे अपनी browser मेमोरी में टोकन देखें, डेटा फ़ॉर्मेट बदलें और ID बनाएँ। JWT के header और payload डिकोड करें (IST और UTC), एक साथ कई UUID v4 और ULID बनाएँ, Unix timestamp कन्वर्ट करें, UTF-8 Base64 एनकोड/डिकोड करें, JSON फ़ॉर्मेट व जाँच करें और CSV ↔ JSON बदलें। आपका पेस्ट किया हुआ डेटा कभी भेजा, लॉग या सेव नहीं होता।',
      allToolsHeading: 'सभी डेवलपर टूल्स',
      crossLinkBefore: 'रोज़ के ZIP, वर्ड काउंटर, उम्र कैलकुलेटर या Diff टूल चाहिए? ',
      crossLinkLabel: 'अन्य टूल्स',
      crossLinkPath: '/utilities',
      crossLinkAfter: ' देखें।',
      secondaryCrossLinkBefore: 'पासवर्ड जनरेटर, SHA-256 या AES file लॉकर चाहिए? ',
      secondaryCrossLinkLabel: 'प्राइवेसी टूल्स',
      secondaryCrossLinkPath: '/private',
      secondaryCrossLinkAfter: ' देखें।',
    },
    mr: {
      heading: 'डेव्हलपर टूल्स',
      intro:
        'कोणतीही नेटवर्क विनंती न करता पूर्णपणे तुमच्या browser मेमरीमध्ये टोकन पहा, डेटा फॉरमॅट बदला आणि ID बनवा. JWT चे header व payload डिकोड करा (IST आणि UTC), एकत्र अनेक UUID v4 व ULID बनवा, Unix timestamp बदला, UTF-8 Base64 एनकोड/डिकोड करा, JSON फॉरमॅट व तपासा आणि CSV ↔ JSON रूपांतर करा. पेस्ट केलेला डेटा कधीही पाठवला, लॉग किंवा सेव्ह केला जात नाही.',
      allToolsHeading: 'सर्व डेव्हलपर टूल्स',
      crossLinkBefore: 'रोजची ZIP, वर्ड काउंटर, वय मोजणी किंवा Diff टूल्स हवी आहेत का? ',
      crossLinkLabel: 'इतर टूल्स',
      crossLinkPath: '/utilities',
      crossLinkAfter: ' पहा.',
      secondaryCrossLinkBefore: 'पासवर्ड जनरेटर, SHA-256 किंवा AES file लॉकर हवा आहे का? ',
      secondaryCrossLinkLabel: 'प्रायव्हसी टूल्स',
      secondaryCrossLinkPath: '/private',
      secondaryCrossLinkAfter: ' पहा.',
    },
  },
};

const GROUP_LABELS: Record<ToolGroup, Record<Locale, string>> = {
  Organize: { en: 'Organize', hi: 'व्यवस्थित करें', mr: 'व्यवस्थित करा' },
  Edit: { en: 'Edit', hi: 'एडिट करें', mr: 'एडिट करा' },
  Secure: { en: 'Secure', hi: 'सुरक्षा', mr: 'सुरक्षा' },
  Optimize: { en: 'Optimize', hi: 'साइज़ कम करें', mr: 'साइज कमी करा' },
  'To PDF': { en: 'To PDF', hi: 'PDF बनाएँ', mr: 'PDF बनवा' },
  'From PDF': { en: 'From PDF', hi: 'PDF से बदलें', mr: 'PDF मधून बदला' },
  'Compress & Resize': {
    en: 'Compress & Resize',
    hi: 'छोटा करें और रीसाइज़',
    mr: 'लहान करा आणि रिसाइज',
  },
  Convert: { en: 'Convert', hi: 'कन्वर्ट', mr: 'कन्व्हर्ट' },
  Privacy: { en: 'Privacy', hi: 'प्राइवेसी', mr: 'प्रायव्हसी' },
  'QR Tools': { en: 'QR Tools', hi: 'QR टूल्स', mr: 'QR टूल्स' },
  Utilities: { en: 'Utilities', hi: 'उपयोगी टूल्स', mr: 'उपयुक्त टूल्स' },
  'Developer Tools': { en: 'Developer Tools', hi: 'डेवलपर टूल्स', mr: 'डेव्हलपर टूल्स' },
  'Privacy Tools': { en: 'Privacy Tools', hi: 'प्राइवेसी टूल्स', mr: 'प्रायव्हसी टूल्स' },
};

const IMAGE_CONVERT_PATHS = new Set([
  '/image/convert',
  '/image/ocr',
  '/image/hindi-ocr',
  '/image/marathi-ocr',
]);

export function isConvertHubTool(tool: ToolRouteMeta): boolean {
  return (
    tool.group === 'To PDF' ||
    tool.group === 'From PDF' ||
    IMAGE_CONVERT_PATHS.has(tool.path)
  );
}

export function isHubPath(path: string): path is HubPath {
  return (HUB_PATHS as readonly string[]).includes(path);
}

export function getHubContent(hubPath: HubPath, locale: Locale): LocalizedHubContent {
  return HUB_CONTENT_BY_LOCALE[hubPath][locale];
}

export function getLocalizedGroupLabel(group: ToolGroup, locale: Locale): string {
  return GROUP_LABELS[group][locale] ?? group;
}

export function getLocalizedToolSummary(
  tool: ToolRouteMeta,
  locale: Locale
): { title: string; description: string } {
  if (locale === 'hi' || locale === 'mr') {
    const entry = HUB_TOOL_LABELS[tool.path]?.[locale];
    if (entry) {
      return entry;
    }
  }
  return { title: tool.title, description: tool.description };
}

export interface HubToolSection {
  group: ToolGroup;
  label: string;
  tools: ToolRouteMeta[];
}

export function getHubGroups(hubPath: HubPath): readonly ToolGroup[] {
  switch (hubPath) {
    case '/pdf':
      return [...PDF_GROUPS, ...CONVERT_GROUPS];
    case '/convert':
      return [...CONVERT_GROUPS, 'Convert'];
    case '/image':
      return IMAGE_GROUPS;
    case '/qr':
      return QR_GROUPS;
    case '/private':
      return PRIVACY_TOOL_GROUPS;
    case '/utilities':
      return UTILITY_GROUPS;
    case '/developer':
      return DEVELOPER_GROUPS;
  }
}

export function getHubToolSections(hubPath: HubPath, locale: Locale): HubToolSection[] {
  if (hubPath === '/convert') {
    const pdfConvertTools = TOOL_ROUTE_META.filter(
      (tool) => tool.group === 'To PDF' || tool.group === 'From PDF'
    );
    const imageConvertTools = TOOL_ROUTE_META.filter((tool) =>
      IMAGE_CONVERT_PATHS.has(tool.path)
    );
    const imagePrefix = locale === 'en' ? 'Image' : locale === 'hi' ? 'फ़ोटो' : 'फोटो';
    const sections: HubToolSection[] = [];
    for (const group of CONVERT_GROUPS) {
      const items = pdfConvertTools.filter((t) => t.group === group);
      if (items.length > 0) {
        sections.push({
          group,
          label: getLocalizedGroupLabel(group, locale),
          tools: items,
        });
      }
    }
    if (imageConvertTools.length > 0) {
      sections.push({
        group: 'Convert',
        label: `${imagePrefix} · ${getLocalizedGroupLabel('Convert', locale)}`,
        tools: imageConvertTools,
      });
    }
    return sections;
  }

  const categoryMap: Record<Exclude<HubPath, '/convert'>, ToolRouteMeta['category']> = {
    '/pdf': 'pdf',
    '/image': 'image',
    '/qr': 'qr',
    '/private': 'private',
    '/utilities': 'utilities',
    '/developer': 'developer',
  };
  const category = categoryMap[hubPath];
  const categoryTools = TOOL_ROUTE_META.filter((tool) => tool.category === category);
  const groups = getHubGroups(hubPath);
  const sections: HubToolSection[] = [];

  for (const group of groups) {
    const items = categoryTools.filter((tool) => tool.group === group);
    if (items.length > 0) {
      sections.push({
        group,
        label: getLocalizedGroupLabel(group, locale),
        tools: items,
      });
    }
  }
  return sections;
}

export function getHubTools(hubPath: HubPath): ToolRouteMeta[] {
  return getHubToolSections(hubPath, 'en').flatMap((section) => section.tools);
}

export function buildHubJsonLd(
  siteUrl: string,
  hubPath: HubPath,
  locale: Locale = 'en'
): Array<Record<string, unknown>> {
  const cleanUrl = siteUrl.replace(/\/+$/, '');
  const content = getHubContent(hubPath, locale);
  const tools = getHubTools(hubPath);
  const pageUrl = `${cleanUrl}${localizePath(hubPath, locale)}`;

  const itemListElements = tools.map((tool, index) => {
    const summary = getLocalizedToolSummary(tool, locale);
    return {
      '@type': 'ListItem',
      position: index + 1,
      name: summary.title,
      description: summary.description,
      url: `${cleanUrl}${localizePath(tool.path, locale)}`,
    };
  });

  const itemListId = `${pageUrl}#itemlist`;

  const itemList: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': itemListId,
    name: content.heading,
    url: pageUrl,
    numberOfItems: itemListElements.length,
    itemListElement: itemListElements,
  };

  const collectionPage: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${content.heading} – Private Toolkit`,
    description: content.intro,
    url: pageUrl,
    inLanguage: HREFLANG_CODES[locale],
    mainEntity: {
      '@id': itemListId,
    },
  };

  return [collectionPage, itemList];
}
