import { FILE_KINDS_ORDER } from '../lib/fileKinds';
import type { ToolRouteMeta } from './types';

export const UTILITY_TOOL_META: ToolRouteMeta[] = [
  {
    path: '/utilities/zip',
    category: 'utilities',
    group: 'Utilities',
    title: 'ZIP Create & Extract',
    description: 'Create a ZIP from multiple files, or open a ZIP to list and download its files.',
    keywords: ['zip', 'unzip', 'create zip', 'extract zip', 'open zip', 'archive', 'compress files', 'zip tool'],
    accepts: [...FILE_KINDS_ORDER],
    inputMode: 'multiple',
    seoTitle: 'ZIP Creator & Extractor - No Upload | Private Toolkit',
    seoDescription:
      'Create a ZIP from multiple files or extract files from an archive locally in your browser with JSZip. Password-protected ZIPs are not supported.',
    staticDescription:
      'Pack multiple files into a downloadable ZIP archive or open an existing ZIP to browse and save individual files directly in browser memory. Password-protected ZIPs are not supported.',
    hi: {
      heading: 'ZIP बनाएँ और खोलें',
      staticDescription:
        'कई file को मिलाकर एक ZIP file बनाएँ, या किसी ZIP को खोलकर उसके अंदर की file देखें और डाउनलोड करें। ध्यान रहे: पासवर्ड वाली ZIP file सपोर्ट नहीं होतीं।',
    },
    mr: {
      heading: 'ZIP बनवा आणि उघडा',
      staticDescription:
        'अनेक file एकत्र करून एक ZIP file बनवा, किंवा कोणतीही ZIP उघडून त्यातील file पहा आणि डाउनलोड करा. लक्षात ठेवा: पासवर्ड असलेल्या ZIP file चालत नाहीत.',
    },
  },
  {
    path: '/utilities/zip-editor',
    category: 'utilities',
    group: 'Utilities',
    title: 'Edit ZIP Online',
    description: 'Browse a ZIP folder tree, remove unwanted files without extracting, undo changes, and export a smaller archive.',
    keywords: [
      'edit zip online',
      'remove files from zip without extracting',
      'delete files from zip',
      'zip editor',
      'trim zip',
      'reduce zip size',
      'zip tree',
      'clean zip',
    ],
    accepts: ['zip'],
    inputMode: 'single',
    layout: 'workspace',
    smartDropRank: 1,
    seoTitle: 'Edit ZIP Online - No Upload | Private Toolkit',
    seoDescription:
      'Open a ZIP in your browser, browse folders, remove or add files without extracting, undo edits, and export a new archive. No encrypted ZIP support.',
    staticDescription:
      'Inspect a ZIP as a collapsible folder tree, search inside archives, quick-select large or pattern-matching files, save removal rules locally, add files or folders into a chosen path, undo removals, review changes before export, and download <name>-edited.zip on your device. Files over 300 MB warn about memory, and encrypted ZIPs are not supported.',
    hi: {
      heading: 'ZIP ऑनलाइन एडिट करें',
      staticDescription:
        'बिना पासवर्ड वाली ZIP को फ़ोल्डर ट्री में खोलें, बिना पूरा निकाले फ़ाइलें हटाएँ, Undo करें, पसंदीदा पैटर्न नियम सेव करें, नई फ़ाइलें या फ़ोल्डर जोड़ें, बदलाव सूची देखें और नई ZIP सेव करें। 300 MB से बड़ी फ़ाइल पर चेतावनी दिखती है और पासवर्ड वाली ZIP सपोर्ट नहीं होतीं।',
    },
    mr: {
      heading: 'ZIP ऑनलाइन एडिट करा',
      staticDescription:
        'पासवर्ड नसलेली ZIP फोल्डर ट्रीमध्ये उघडा, पूर्ण न काढता फाइल्स काढा, Undo करा, काढण्याचे पॅटर्न सेव्ह करा, नवीन फाइल्स किंवा फोल्डर जोडा, बदलांची यादी पहा आणि नवीन ZIP सेव्ह करा. 300 MB पेक्षा मोठ्या फाइलवर इशारा दिसतो आणि पासवर्ड असलेल्या ZIP चालत नाहीत.',
    },
  },
  {
    path: '/utilities/word-counter',
    category: 'utilities',
    group: 'Utilities',
    title: 'Word & Character Counter',
    description: 'Count words and characters, convert case (UPPER, lower, Title), clean extra spaces, and check form limits.',
    keywords: ['word counter', 'character counter', 'case converter', 'uppercase', 'lowercase', 'title case', 'remove extra spaces', 'form limit'],
    accepts: [],
    inputMode: 'text',
    seoTitle: 'Word & Character Counter | Private Toolkit',
    seoDescription:
      'Count words, characters, sentences, and paragraphs, convert case (UPPER, lower, Title), clean extra spaces, and check form limits in your browser.',
    staticDescription:
      'Count words, characters (with and without spaces), sentences, paragraphs, and reading time directly in your browser. Includes UPPER/lower/Title case conversion, extra-space cleanup, and common form-limit meters.',
    hi: {
      heading: 'शब्द और अक्षर गिनती (Word Counter)',
      staticDescription:
        'सीधे अपने browser में शब्द, अक्षर (स्पेस सहित और बिना स्पेस), वाक्य, पैराग्राफ और पढ़ने का समय गिनें। साथ ही केस बदलें, फ़ालतू स्पेस साफ़ करें और फ़ॉर्म की शब्द-सीमा जाँचें।',
    },
    mr: {
      heading: 'शब्द आणि अक्षर मोजणी (Word Counter)',
      staticDescription:
        'थेट तुमच्या browser मध्ये शब्द, अक्षरं (स्पेससह आणि स्पेसशिवाय), वाक्ये, परिच्छेद आणि वाचण्याचा वेळ मोजा. तसेच केस बदला, जास्त स्पेस काढा आणि फॉर्मची मर्यादा तपासा.',
    },
  },
  {
    path: '/utilities/age-calculator',
    category: 'utilities',
    group: 'Utilities',
    title: 'Age Calculator',
    description: 'Calculate exact age in years, months, and days on any cutoff date, with an optional min/max age check for exam or job forms.',
    keywords: ['age calculator', 'age as on', 'exam age limit', 'job form age', 'dob calculator', 'leap year age', 'eligibility check'],
    accepts: [],
    inputMode: 'text',
    seoTitle: 'Age Calculator (Exact Age) | Private Toolkit',
    seoDescription:
      'Calculate exact age in years, months, and days to any cutoff date locally in your browser. Handles leap years and optional min/max age checks.',
    staticDescription:
      'Compute exact age in years, months, and days between a date of birth and an “age as on” cutoff date, handling leap years accurately with optional minimum/maximum age eligibility checks. Always check the official notification.',
    hi: {
      heading: 'सटीक उम्र कैलकुलेटर (Age Calculator)',
      staticDescription:
        'जन्म तिथि से किसी भी तय तारीख तक साल, महीने और दिन में सटीक उम्र निकालें। लीप ईयर भी सही गिने जाते हैं और परीक्षा फ़ॉर्म की न्यूनतम/अधिकतम उम्र जाँच सकते हैं। चेतावनी: आधिकारिक सूचना ज़रूर देखें।',
    },
    mr: {
      heading: 'अचूक वय मोजणी (Age Calculator)',
      staticDescription:
        'जन्मतारखेवरून कोणत्याही ठरलेल्या तारखेपर्यंत वर्षे, महिने आणि दिवसांत अचूक वय काढा. लीप वर्षेही अचूक मोजली जातात आणि फॉर्मची किमान/कमाल वयोमर्यादा तपासता येते. चेतावणी: अधिकृत जाहिरात नक्की तपासा.',
    },
  },
  {
    path: '/utilities/diff-checker',
    layout: 'wide',
    category: 'utilities',
    group: 'Utilities',
    title: 'Text Diff Checker',
    description: 'Compare two texts to see added and removed lines with highlighted word changes, plus ignore-case and ignore-whitespace toggles.',
    keywords: ['diff checker', 'text compare', 'compare text', 'word diff', 'line diff', 'ignore whitespace', 'ignore case'],
    accepts: [],
    inputMode: 'text',
    seoTitle: 'Text Diff Checker (Line & Word Diff) | Private Toolkit',
    seoDescription:
      'Compare two texts locally in your browser to highlight added and removed lines and changed words, with toggles to ignore case and whitespace. Zero uploads.',
    staticDescription:
      'Compare original and modified text directly in browser memory to inspect added/removed lines and word-level changes, with ignore-case and ignore-whitespace options.',
    hi: {
      heading: 'Text तुलना टूल (Diff Checker)',
      staticDescription:
        'सीधे browser की मेमोरी में मूल और बदले हुए text की तुलना करें। जोड़ी व हटाई गई लाइनें, शब्द स्तर के बदलाव, और ignore-case व ignore-whitespace विकल्प शामिल हैं।',
    },
    mr: {
      heading: 'Text तुलना टूल (Diff Checker)',
      staticDescription:
        'थेट browser मेमरीमध्ये मूळ आणि बदललेल्या text ची तुलना करा. जोडलेल्या व काढलेल्या ओळी, शब्दांमधील बदल, आणि ignore-case व ignore-whitespace पर्याय उपलब्ध आहेत.',
    },
  },
];
