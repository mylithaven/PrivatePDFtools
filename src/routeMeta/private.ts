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
      'Check SHA-256 hashes for one or more files, text, or compare two files right in your browser. Very large files load fully into device memory.',
    staticDescription:
      'Calculate SHA-256 checksums for one file, multiple files in sequence (table, copy/download checksums.sha256, and verify against a pasted list), or text, and compare two files side by side in your browser. Each file loads completely into device memory (not streamed), so files over 250 MB show a warning. A match is meaningful only if the expected hash came from a trusted source.',
    hi: {
      heading: 'SHA-256 हैश जनरेटर और फ़ाइल तुलना',
      staticDescription:
        'अपने ब्राउज़र में एक या कई फ़ाइलों (तालिका, checksums.sha256 कॉपी/डाउनलोड व सूची जाँच) या टेक्स्ट का SHA-256 निकालें और दो फ़ाइलों की तुलना करें। हर फ़ाइल पूरी तरह डिवाइस मेमोरी में लोड होती है (स्ट्रीम नहीं होती), इसलिए 250 MB से बड़ी फ़ाइल पर चेतावनी दिखती है।',
    },
    mr: {
      heading: 'SHA-256 हॅश जनरेटर आणि फाइल तुलना',
      staticDescription:
        'तुमच्या ब्राउझरमध्ये एक किंवा अनेक फाइल्सचा (तक्ता, checksums.sha256 कॉपी/डाउनलोड व यादी तपासणी) किंवा मजकुराचा SHA-256 काढा आणि दोन फाइल्सची तुलना करा. प्रत्येक फाइल पूर्णपणे डिव्हाइस मेमरीमध्ये लोड होते (स्ट्रीम होत नाही), म्हणून 250 MB पेक्षा मोठ्या फाइलवर इशारा दिसतो.',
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
    description: 'Lock or unlock multiple files or pasted text with strong password-based encryption in your browser; your password is never stored.',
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
    boostSubtypes: ['ptlock'],
    inputMode: 'multiple',
    seoTitle: 'Lock Files & Encrypt Text (AES-256) | Private Toolkit',
    seoDescription:
      'Lock or unlock multiple files or pasted text with strong password-based encryption in your browser. Your password is never stored or sent.',
    staticDescription:
      'Lock or unlock multiple files of any type (Word .docx, Excel .xlsx, PDF, photos, ZIP) with one password kept only in memory, or lock and unlock pasted text right in your browser using strong password-based encryption with a fresh random code per file. Download locked or restored files individually or as a ZIP. If you forget the password, nothing can recover it.',
    hi: {
      heading: 'फ़ाइल व टेक्स्ट लॉक और अनलॉक करें',
      staticDescription:
        'अपने ब्राउज़र में मज़बूत पासवर्ड-आधारित एन्क्रिप्शन से कई फ़ाइलें या पेस्ट किया टेक्स्ट लॉक व अनलॉक करें। आपका पासवर्ड कभी सेव या भेजा नहीं जाता; पासवर्ड भूल जाने पर कुछ भी वापस नहीं मिल सकता।',
    },
    mr: {
      heading: 'फाइल आणि मजकूर लॉक व अनलॉक करा',
      staticDescription:
        'तुमच्या ब्राउझरमध्ये मजबूत पासवर्ड-आधारित एन्क्रिप्शनने अनेक फाइल्स किंवा पेस्ट केलेला मजकूर लॉक आणि अनलॉक करा. तुमचा पासवर्ड कधीही सेव्ह किंवा पाठवला जात नाही; पासवर्ड विसरल्यास काहीही परत मिळू शकत नाही.',
    },
  },
  {
    path: '/private/email-header',
    category: 'private',
    group: 'Privacy Tools',
    title: 'Email Header Analyser',
    description: 'Paste headers or open one or more .eml files locally to view Received hops, sender fields, recorded SPF/DKIM/DMARC results, and export .txt/.json reports.',
    keywords: [
      'email header analyzer',
      'parse email headers',
      'eml viewer',
      'multiple eml',
      'received hops',
      'spf dkim dmarc',
      'authentication results',
      'return-path',
      'reply-to mismatch',
    ],
    accepts: ['text'],
    acceptsSubtypes: ['eml'],
    boostSubtypes: ['eml'],
    inputMode: 'multiple',
    layout: 'split',
    smartDropRank: 4,
    seoTitle: 'Email Header Analyser | Private Toolkit',
    seoDescription:
      'Inspect pasted email headers or multiple local .eml files for Received hops, From/Reply-To/Return-Path, and SPF/DKIM/DMARC results. Zero uploads.',
    staticDescription:
      'Paste raw email headers or open one or more .eml files locally to switch between messages, trace Received hops in chronological order, inspect From, Reply-To, and Return-Path, read SPF, DKIM, and DMARC entries recorded in Authentication-Results, and export .txt or .json reports. This tool cannot verify signatures itself.',
    hi: {
      heading: 'ईमेल हेडर जाँच टूल (.eml व हेडर)',
      staticDescription:
        'कच्चे ईमेल हेडर पेस्ट करें या एक अथवा ज़्यादा .eml फ़ाइलें खोलकर समय के क्रम में Received हॉप्स, From, Reply-To, Return-Path और दर्ज SPF, DKIM व DMARC रिकॉर्ड देखें तथा .txt/.json रिपोर्ट डाउनलोड करें। यह टूल खुद सिग्नेचर की जाँच नहीं कर सकता।',
    },
    mr: {
      heading: 'ईमेल हेडर तपासणी टूल (.eml व हेडर)',
      staticDescription:
        'कच्चे ईमेल हेडर पेस्ट करा किंवा एक अथवा अनेक .eml फाइल्स उघडून कालक्रमानुसार Received हॉप्स, From, Reply-To, Return-Path आणि नोंदवलेले SPF, DKIM व DMARC निकाल पहा व .txt/.json अहवाल डाउनलोड करा. हा टूल स्वतः स्वाक्षरींची पडताळणी करू शकत नाही.',
    },
  },
];
