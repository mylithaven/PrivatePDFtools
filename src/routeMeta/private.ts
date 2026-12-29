import { FILE_KINDS_ORDER } from '../lib/fileKinds';
import type { ToolRouteMeta } from './types';

export const PRIVATE_TOOL_META: ToolRouteMeta[] = [
  {
    path: '/private/password-generator',
    category: 'private',
    group: 'Privacy Tools',
    title: 'Password Generator',
    description: 'Generate strong random passwords or passphrases using crypto.getRandomValues in memory.',
    keywords: ['password generator', 'passphrase generator', 'strong password', 'random password', 'crypto getrandomvalues', 'secure password', 'private password'],
    accepts: [],
    inputMode: 'text',
    seoTitle: 'Password & Passphrase Generator | Private Toolkit',
    seoDescription:
      'Generate strong random passwords or passphrases in browser memory using crypto.getRandomValues. Passwords are never saved, logged, or sent.',
    staticDescription:
      'Create unbiased random passwords (with custom length, symbols, and ambiguous-character filtering) or readable passphrases using crypto.getRandomValues. Generated in memory and never saved or sent.',
    hi: {
      heading: 'पासवर्ड जनरेटर (Password & Passphrase)',
      staticDescription:
        'कस्टम लंबाई, चिह्न और एक जैसे दिखने वाले अक्षरों को हटाने के विकल्प के साथ रैंडम पासवर्ड या आसान पासफ़्रेज़ बनाएँ। सब कुछ crypto.getRandomValues से ब्राउज़र मेमोरी में ही बनता है और कभी सेव, लॉग या बाहर भेजा नहीं जाता।',
    },
    mr: {
      heading: 'पासवर्ड जनरेटर (Password & Passphrase)',
      staticDescription:
        'हवी तेवढी लांबी, चिन्हे आणि गोंधळात टाकणारे अक्षरे वगळण्याच्या पर्यायासह रँडम पासवर्ड किंवा वाचण्यास सोपे पासफ्रेज तयार करा. सर्व काही crypto.getRandomValues ने फक्त ब्राउझर मेमरीमध्येच तयार होते आणि कधीही सेव्ह किंवा पाठवले जात नाही.',
    },
  },
  {
    path: '/private/sha256',
    category: 'private',
    group: 'Privacy Tools',
    title: 'SHA-256 Hash Generator & Verifier',
    description: 'Compute SHA-256 hashes for single or multiple files (export checksums.sha256), text, compare two files, or verify against a checksum list locally.',
    keywords: ['sha256', 'sha-256', 'hash', 'checksum', 'checksums.sha256', 'sha256sum', 'batch hash', 'multiple files hash', 'verify hash', 'file hash', 'compare two files', 'identical files', 'crypto subtle digest', 'integrity check'],
    accepts: [...FILE_KINDS_ORDER],
    inputMode: 'multiple',
    seoTitle: 'SHA-256 Hash & File Compare | Private Toolkit',
    seoDescription:
      'Hash single or multiple files (checksums.sha256), text, or compare two files in browser memory with Web Crypto. Large files load fully into RAM.',
    staticDescription:
      'Compute SHA-256 checksums for one file, multiple files in sequence (table, copy/download checksums.sha256, and verify against a pasted list), or UTF-8 text, and compare two files side by side using Web Crypto. Web Crypto loads each file completely into device memory (not streamed), so files over 250 MB show a warning. A match is meaningful only if the expected hash came from a trusted source.',
    hi: {
      heading: 'SHA-256 हैश जनरेटर और फ़ाइल तुलना',
      staticDescription:
        'Web Crypto की मदद से किसी भी फ़ाइल या UTF-8 टेक्स्ट का SHA-256 चेकसम निकालें, दो फ़ाइलों की बगल में तुलना करें (एक जैसी या अलग), और अपेक्षित हैश से मिलान जाँचें। हैश का मेल केवल तभी भरोसेमंद है जब अपेक्षित हैश किसी विश्वसनीय स्रोत से मिला हो।',
    },
    mr: {
      heading: 'SHA-256 हॅश जनरेटर आणि फाइल तुलना',
      staticDescription:
        'Web Crypto वापरून कोणत्याही फाइल किंवा UTF-8 मजकुराचा SHA-256 चेकसम काढा, दोन फाइल्स शेजारी-शेजारी तपासा (सारख्या की वेगळ्या), आणि अपेक्षित हॅशशी जुळवून पहा. अपेक्षित हॅश विश्वसनीय स्रोताकडून आला असेल तरच जुळणी विश्वासार्ह ठरते.',
    },
  },
  {
    path: '/private/clean-url',
    category: 'private',
    group: 'Privacy Tools',
    title: 'Clean URL (Remove Tracking)',
    description: 'Paste a link and strip tracking parameters (utm_*, fbclid, gclid, msclkid, igshid, mc_cid, mc_eid) as plain text—never opens or fetches the link.',
    keywords: ['clean url', 'remove tracking', 'utm remover', 'fbclid', 'gclid', 'msclkid', 'igshid', 'mc_cid', 'mc_eid', 'strip tracking params', 'link cleaner'],
    accepts: [],
    inputMode: 'text',
    seoTitle: 'Clean URL – Remove Tracking | Private Toolkit',
    seoDescription:
      'Strip utm_*, fbclid, gclid, msclkid, igshid, and other tracking params from links as plain text in your browser. Shortened links unsupported.',
    staticDescription:
      'Strip common tracking parameters from URLs locally as plain text with a toggle to keep chosen parameters. Never opens or fetches the link; shortened links (like bit.ly) cannot be unwrapped without a network request.',
    hi: {
      heading: 'लिंक साफ़ करें (Tracking हटाएँ)',
      staticDescription:
        'अपनी ज़रूरत के पैरामीटर रखने के विकल्प के साथ URL से आम ट्रैकिंग हिस्से ब्राउज़र में ही सादे टेक्स्ट की तरह हटाएँ। यह टूल कभी लिंक को खोलता या सर्वर से मँगाता नहीं है; bit.ly जैसे छोटे किए लिंक बिना नेटवर्क अनुरोध के नहीं खोले जा सकते।',
    },
    mr: {
      heading: 'लिंक स्वच्छ करा (Tracking काढा)',
      staticDescription:
        'हवे असलेले पॅरामीटर्स ठेवण्याच्या पर्यायासह URL मधील नेहमीचे ट्रॅकिंग भाग तुमच्या ब्राउझरमध्येच साध्या मजकुराप्रमाणे काढा. हा टूल कधीही लिंक उघडत नाही किंवा सर्व्हरवरून आणत नाही; bit.ly सारख्या लहान केलेल्या लिंक्स नेटवर्क विनंतीशिवाय उघडता येत नाहीत.',
    },
  },
  {
    path: '/private/lock-file',
    category: 'private',
    group: 'Privacy Tools',
    title: 'Lock & Unlock Files or Text',
    description: 'Lock or unlock multiple files or pasted text locally with Web Crypto AES-256-GCM (PBKDF2-SHA256) and fresh salt and IV per file.',
    keywords: [
      'lock file',
      'lock multiple files',
      'batch encrypt files',
      'encrypt file',
      'unlock file',
      'decrypt file',
      'encrypt text',
      'decrypt text',
      'lock text',
      'password protect file',
      'lock word file',
      'lock docx',
      'lock excel',
      'aes 256',
      'aes-gcm',
      'pbkdf2',
      'file locker',
    ],
    accepts: [...FILE_KINDS_ORDER],
    inputMode: 'multiple',
    seoTitle: 'Lock Files & Encrypt Text (AES-256) | Private Toolkit',
    seoDescription:
      'Lock or unlock multiple files or pasted text locally with AES-256-GCM (PBKDF2-SHA256). Fresh salt & IV per file; passphrase stays in memory.',
    staticDescription:
      'Lock or unlock multiple files of any type (Word .docx, Excel .xlsx, PDF, photos, ZIP) with one in-memory passphrase, or encrypt and decrypt pasted text locally using Web Crypto AES-256-GCM with 600,000 PBKDF2-SHA256 iterations and a fresh random salt and IV per file. Download restored or locked files individually or as a ZIP. If you forget the passphrase, nothing can recover it.',
    hi: {
      heading: 'फ़ाइल व टेक्स्ट लॉक और अनलॉक करें',
      staticDescription:
        'ब्राउज़र मेमोरी में Web Crypto AES-256-GCM और 600,000 PBKDF2-SHA256 राउंड (रैंडम सॉल्ट और IV) से किसी भी फ़ाइल (Word .docx, Excel .xlsx, PDF, फ़ोटो, ZIP) को .locked बनाएँ या कॉपी करने लायक एन्क्रिप्टेड टेक्स्ट पाएँ। अगर आप पासफ़्रेज़ भूल जाते हैं, तो कुछ भी इसे वापस नहीं ला सकता।',
    },
    mr: {
      heading: 'फाइल आणि मजकूर लॉक व अनलॉक करा',
      staticDescription:
        'ब्राउझर मेमरीमध्ये Web Crypto AES-256-GCM आणि 600,000 PBKDF2-SHA256 फेऱ्या (रँडम सॉल्ट व IV) वापरून कोणतीही फाइल (Word .docx, Excel .xlsx, PDF, फोटो, ZIP) लॉक/अनलॉक करा किंवा कॉपी करण्याजोगा एनक्रिप्टेड मजकूर बनवा. तुम्ही पासफ्रेज विसरलात, तर काहीही तो परत मिळवू शकत नाही.',
    },
  },
  {
    path: '/private/email-header',
    category: 'private',
    group: 'Privacy Tools',
    title: 'Email Header Analyser',
    description: 'Paste headers or open a .eml file locally to view Received hops, sender fields, and recorded SPF/DKIM/DMARC results.',
    keywords: [
      'email header analyzer',
      'parse email headers',
      'eml viewer',
      'received hops',
      'spf dkim dmarc',
      'authentication results',
      'return-path',
      'reply-to mismatch',
    ],
    accepts: ['text'],
    inputMode: 'single',
    smartDropRank: 4,
    seoTitle: 'Email Header Analyser | Private Toolkit',
    seoDescription:
      'Inspect pasted email headers or local .eml files for Received hops in order, From/Reply-To/Return-Path, and recorded SPF/DKIM/DMARC results. Zero uploads.',
    staticDescription:
      'Paste raw email headers or open a .eml file locally to trace Received hops in chronological order, inspect From, Reply-To, and Return-Path, and read SPF, DKIM, and DMARC entries recorded in Authentication-Results. This tool cannot verify signatures itself.',
    hi: {
      heading: 'ईमेल हेडर जाँच टूल (.eml व हेडर)',
      staticDescription:
        'कच्चे ईमेल हेडर पेस्ट करें या डिवाइस से .eml फ़ाइल खोलकर समय के क्रम में Received हॉप्स, From, Reply-To, Return-Path और Authentication-Results में दर्ज SPF, DKIM व DMARC रिकॉर्ड देखें। यह टूल खुद सिग्नेचर की जाँच नहीं कर सकता।',
    },
    mr: {
      heading: 'ईमेल हेडर तपासणी टूल (.eml व हेडर)',
      staticDescription:
        'कच्चे ईमेल हेडर पेस्ट करा किंवा डिवाइसवरून .eml फाइल उघडून कालक्रमानुसार Received हॉप्स, From, Reply-To, Return-Path आणि Authentication-Results मध्ये नोंदवलेले SPF, DKIM व DMARC निकाल पहा. हा टूल स्वतः स्वाक्षरींची पडताळणी करू शकत नाही.',
    },
  },
];
