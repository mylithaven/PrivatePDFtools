import { HREFLANG_CODES, localizePath, type Locale } from '../i18n/seo';

export interface LocalizedHomeIntro {
  heading: string;
  paragraphs: readonly string[];
}

export const HOME_INTRO_HEADING = 'About Private Toolkit';

export const HOME_INTRO_PARAGRAPHS: readonly string[] = [
  'Private Toolkit is a collection of everyday file utilities that run inside your web browser. It is designed for common tasks with documents, photos, and codes without installing desktop software.',
  'Every tool reads and edits your file in your browser memory on your own phone or computer. Your files are never uploaded to a server, never stored in a database, and never sent over the network. You can confirm this yourself by opening the browser Network tab or turning off your internet connection after a tool has loaded.',
  'The site groups tools into four main areas. PDF tools help you merge, split, rotate, delete, reorder, crop, sign, redact, unlock, compress, and read text from scanned PDFs. Convert tools move files between Word (.docx), Markdown, text, images, and PDF. Image tools compress, resize, crop, convert, blur, watermark, generate favicons, remove portrait backgrounds, and strip GPS location data. QR tools create and scan codes for links, UPI payments, Wi-Fi networks, vCard contacts, and standard barcodes.',
  'No account, sign-up, or subscription is needed. Open any tool, choose your file, and save the result directly to your device.',
];

export const HOME_INTRO_BY_LOCALE: Record<'en' | 'hi' | 'mr', LocalizedHomeIntro> = {
  en: {
    heading: HOME_INTRO_HEADING,
    paragraphs: HOME_INTRO_PARAGRAPHS,
  },
  hi: {
    heading: 'Private Toolkit के बारे में',
    paragraphs: [
      'Private Toolkit रोज़ के काम आने वाले file टूल्स का एक संग्रह है, जो सीधे आपके web browser में चलता है। बिना कोई कंप्यूटर सॉफ़्टवेयर इंस्टॉल किए आप दस्तावेज़, फ़ोटो और कोड से जुड़े आम काम यहाँ आसानी से कर सकते हैं।',
      'हर टूल आपकी file को आपके ही फ़ोन या कंप्यूटर की browser मेमोरी में खोलता और बदलता है। आपकी file कभी किसी सर्वर पर अपलोड नहीं होती, किसी डेटाबेस में सेव नहीं होती और इंटरनेट पर कहीं नहीं भेजी जाती। आप चाहें तो browser का Network टैब खोलकर या टूल लोड होने के बाद इंटरनेट बंद करके खुद इसकी जाँच कर सकते हैं।',
      'इस साइट पर टूल्स चार मुख्य हिस्सों में बँटे हैं। PDF टूल्स से आप PDF जोड़ सकते हैं, अलग कर सकते हैं, पेज घुमा सकते हैं, हटा सकते हैं, क्रम बदल सकते हैं, क्रॉप कर सकते हैं, साइन कर सकते हैं, निजी जानकारी काली कर सकते हैं, पासवर्ड हटा सकते हैं, साइज़ कम कर सकते हैं और स्कैन PDF से OCR के ज़रिए text पढ़ सकते हैं। कन्वर्ट टूल्स Word (.docx), Markdown, text, फ़ोटो और PDF के बीच file बदलते हैं। फ़ोटो टूल्स साइज़ कम करने, रिसाइज़, क्रॉप, फ़ॉर्मेट बदलने, ब्लर, वॉटरमार्क, favicon बनाने, पोर्ट्रेट फ़ोटो का बैकग्राउंड हटाने और GPS लोकेशन हटाने के काम आते हैं। QR टूल्स लिंक, UPI पेमेंट, Wi-Fi, कॉन्टैक्ट कार्ड और बारकोड के लिए QR कोड बनाते और स्कैन करते हैं।',
      'इसके लिए कोई अकाउंट, साइन-अप या सब्सक्रिप्शन नहीं चाहिए। कोई भी टूल खोलें, अपनी file चुनें और तैयार परिणाम सीधे अपने डिवाइस पर सेव करें।',
    ],
  },
  mr: {
    heading: 'Private Toolkit बद्दल',
    paragraphs: [
      'Private Toolkit हा रोजच्या कामाच्या file टूल्सचा एक संच आहे, जो थेट तुमच्या web browser मध्ये चालतो. कॉम्प्युटरवर कोणतंही सॉफ्टवेअर इन्स्टॉल न करता तुम्ही डॉक्युमेंट्स, फोटो आणि कोडची नेहमीची कामं इथे सहज करू शकता.',
      'प्रत्येक टूल तुमची file तुमच्याच फोन किंवा कॉम्प्युटरच्या browser मेमरीमध्ये उघडतो आणि बदलतो. तुमची file कधीही कोणत्याही सर्व्हरवर अपलोड होत नाही, डेटाबेसमध्ये सेव्ह होत नाही किंवा इंटरनेटवर पाठवली जात नाही. टूल लोड झाल्यावर तुम्ही browser चा Network टॅब उघडून किंवा इंटरनेट बंद करून स्वतः याची खात्री करू शकता.',
      'या साइटवर टूल्स चार मुख्य भागांत विभागलेले आहेत. PDF टूल्सने तुम्ही PDF जोडू शकता, वेगळी करू शकता, पानं फिरवू शकता, काढू शकता, क्रम बदलू शकता, क्रॉप करू शकता, सही लावू शकता, खाजगी माहिती काळी करू शकता, पासवर्ड काढू शकता, साइज कमी करू शकता आणि स्कॅन PDF मधून OCR ने text वाचू शकता. कन्व्हर्ट टूल्स Word (.docx), Markdown, text, फोटो आणि PDF मध्ये file बदलतात. फोटो टूल्स साइज कमी करणे, रिसाइज, क्रॉप, फॉरमॅट बदलणे, ब्लर, वॉटरमार्क, favicon तयार करणे, पोर्ट्रेट फोटोचा बॅकग्राउंड काढणे आणि GPS लोकेशन काढण्यासाठी उपयोगी आहेत. QR टूल्स लिंक, UPI पेमेंट, Wi-Fi, कॉन्टॅक्ट कार्ड आणि बारकोडसाठी QR कोड बनवतात आणि स्कॅन करतात.',
      'यासाठी कोणतंही अकाउंट, साइन-अप किंवा पैसे लागत नाहीत. कोणताही टूल उघडा, तुमची file निवडा आणि तयार file थेट तुमच्या डिवाइसवर सेव्ह करा.',
    ],
  },
};

export function getHomeIntro(locale: string): LocalizedHomeIntro {
  if (locale === 'hi') {
    return HOME_INTRO_BY_LOCALE.hi;
  }
  if (locale === 'mr') {
    return HOME_INTRO_BY_LOCALE.mr;
  }
  return HOME_INTRO_BY_LOCALE.en;
}

export function buildHomeJsonLd(siteUrl: string): Array<Record<string, unknown>> {
  const cleanUrl = siteUrl.replace(/\/+$/, '');
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Private Toolkit',
      url: `${cleanUrl}/`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Private Toolkit',
      url: `${cleanUrl}/`,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any (web browser)',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
  ];
}

export function buildStaticPageJsonLd(
  siteUrl: string,
  basePath: '/privacy' | '/about',
  locale: Locale,
  name: string,
  description: string
): Record<string, unknown> {
  const cleanUrl = siteUrl.replace(/\/+$/, '');
  const pageUrl = `${cleanUrl}${localizePath(basePath, locale)}`;

  return {
    '@context': 'https://schema.org',
    '@type': basePath === '/privacy' ? 'WebPage' : 'AboutPage',
    name,
    description,
    url: pageUrl,
    inLanguage: HREFLANG_CODES[locale],
  };
}
