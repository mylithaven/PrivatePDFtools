import type { ToolRouteMeta } from './types';

export const UTILITY_TOOL_META: ToolRouteMeta[] = [
  {
    path: '/utilities/zip',
    category: 'utilities',
    group: 'Utilities',
    title: 'ZIP Create & Extract',
    description: 'Create a ZIP from multiple files, or open a ZIP to list and download its files.',
    keywords: ['zip', 'unzip', 'create zip', 'extract zip', 'open zip', 'archive', 'compress files', 'zip tool'],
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
    path: '/utilities/word-counter',
    category: 'utilities',
    group: 'Utilities',
    title: 'Word & Character Counter',
    description: 'Count words and characters, convert case (UPPER, lower, Title), clean extra spaces, and check form limits.',
    keywords: ['word counter', 'character counter', 'case converter', 'uppercase', 'lowercase', 'title case', 'remove extra spaces', 'form limit'],
    seoTitle: 'Word & Character Counter + Case Converter - No Upload',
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
    path: '/utilities/base64',
    category: 'utilities',
    group: 'Utilities',
    title: 'Base64 Encoder & Decoder',
    description: 'Encode or decode UTF-8 text (including Hindi & Marathi) and convert files or images to Base64 and back, with a URL-safe option.',
    keywords: ['base64', 'base64 encode', 'base64 decode', 'url safe base64', 'data uri', 'image to base64', 'file to base64', 'utf-8 base64'],
    seoTitle: 'Base64 Encoder & Decoder - No Upload | Private Toolkit',
    seoDescription:
      'Encode and decode UTF-8 text (English, Hindi, Marathi) or files and images to Base64 with URL-safe support locally. Base64 is not encryption.',
    staticDescription:
      'Encode or decode UTF-8 text (English, Hindi, Marathi, emoji) and convert files or images to Base64 or data URIs and back directly in browser memory with URL-safe support. Note: Base64 is not encryption.',
  },
  {
    path: '/utilities/age-calculator',
    category: 'utilities',
    group: 'Utilities',
    title: 'Age Calculator',
    description: 'Calculate exact age in years, months, and days on any cutoff date, with an optional min/max age check for exam or job forms.',
    keywords: ['age calculator', 'age as on', 'exam age limit', 'job form age', 'dob calculator', 'leap year age', 'eligibility check'],
    seoTitle: 'Age Calculator (Years, Months, Days) - No Upload',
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
    path: '/utilities/json-formatter',
    category: 'utilities',
    group: 'Utilities',
    title: 'JSON Formatter & Validator',
    description: 'Format, minify, and validate JSON with exact error line and column, optional key sorting, and copy or download. Uses JSON.parse only.',
    keywords: ['json formatter', 'json validator', 'minify json', 'prettify json', 'sort json keys', 'json error line column', 'json lint'],
    seoTitle: 'JSON Formatter, Minifier & Validator | Private Toolkit',
    seoDescription:
      'Format, minify, and validate JSON locally using JSON.parse only (no eval). Shows error line and column, optional key sorting, and copy/download.',
    staticDescription:
      'Format, minify, and validate JSON directly in browser memory using JSON.parse only with error line/column pointers, recursive key sorting, copy, and .json download.',
    hi: {
      heading: 'JSON फ़ॉर्मेट और वैलिडेटर',
      staticDescription:
        'JSON को सीधे अपने browser में फ़ॉर्मेट, छोटा (minify) और चेक करें। गलती होने पर सही लाइन और कॉलम नंबर दिखता है, और कुंजियाँ (keys) A–Z क्रम में लगाई जा सकती हैं। बिना eval और बिना upload के।',
    },
    mr: {
      heading: 'JSON फॉरमॅट आणि पडताळणी',
      staticDescription:
        'JSON थेट तुमच्या browser मध्ये फॉरमॅट, लहान (minify) आणि तपासा. चूक असल्यास अचूक ओळ आणि स्तंभ क्रमांक दिसतो, तसेच की (keys) A–Z क्रमाने लावता येतात. eval किंवा अपलोडशिवाय.',
    },
  },
  {
    path: '/utilities/csv-json',
    category: 'utilities',
    group: 'Utilities',
    title: 'CSV ↔ JSON Converter',
    description: 'Convert CSV to JSON and JSON to CSV locally with auto delimiter detection, nested flattening, table preview, and .csv/.json download.',
    keywords: ['csv to json', 'json to csv', 'csv json converter', 'tsv to json', 'csv parser', 'flatten json to csv', 'spreadsheet to json'],
    seoTitle: 'CSV to JSON & JSON to CSV Converter - No Upload',
    seoDescription:
      'Convert CSV to JSON and JSON to CSV locally in your browser. Custom delimiters, quoted fields, nested flattening, preview table, and file download.',
    staticDescription:
      'Convert CSV/TSV files or pasted text to JSON and JSON back to CSV directly in browser memory, with delimiter detection, nested object flattening, table preview, and .csv/.json export.',
  },
  {
    path: '/utilities/diff-checker',
    category: 'utilities',
    group: 'Utilities',
    title: 'Text Diff Checker',
    description: 'Compare two texts to see added and removed lines with highlighted word changes, plus ignore-case and ignore-whitespace toggles.',
    keywords: ['diff checker', 'text compare', 'compare text', 'word diff', 'line diff', 'ignore whitespace', 'ignore case'],
    seoTitle: 'Text Diff Checker (Line & Word Diff) | Private Toolkit',
    seoDescription:
      'Compare two texts locally in your browser to highlight added and removed lines and changed words, with toggles to ignore case and whitespace. Zero uploads.',
    staticDescription:
      'Compare original and modified text directly in browser memory to inspect added/removed lines and word-level changes, with ignore-case and ignore-whitespace options.',
  },
  {
    path: '/utilities/jwt-decoder',
    category: 'utilities',
    group: 'Utilities',
    title: 'JWT Decoder',
    description: 'Decode JWT header and payload locally and read exp, iat, and nbf dates in IST and UTC. Does not verify signatures.',
    keywords: ['jwt decoder', 'decode jwt', 'json web token', 'exp iat nbf', 'bearer token', 'jwt ist', 'jwt utc'],
    seoTitle: 'JWT Decoder (No Upload, IST & UTC) | Private Toolkit',
    seoDescription:
      'Decode JWT headers and payloads locally and inspect exp, iat, and nbf claims as IST and UTC dates. Does not verify signatures; tokens are secrets.',
    staticDescription:
      'Decode a JSON Web Token (JWT) header and payload locally in browser memory and convert exp, iat, and nbf claims to readable IST and UTC dates. Note: this tool does not verify signatures, and tokens are secrets.',
  },
  {
    path: '/utilities/uuid-ulid',
    category: 'utilities',
    group: 'Utilities',
    title: 'UUID / ULID Generator',
    description: 'Generate bulk RFC 4122 v4 UUIDs and sortable ULIDs locally using crypto.getRandomValues.',
    keywords: ['uuid generator', 'uuid v4', 'ulid generator', 'bulk uuid', 'random id', 'sortable id', 'crypto getrandomvalues'],
    seoTitle: 'UUID v4 & ULID Generator (Bulk) - Free, No Upload',
    seoDescription:
      'Generate cryptographically random RFC 4122 UUID v4 identifiers and monotonic ULIDs in bulk locally using crypto.getRandomValues with instant copy.',
    staticDescription:
      'Generate 1 to 500 RFC 4122 UUID v4 or monotonically sortable ULID strings strictly inside browser memory using crypto.getRandomValues. Includes uppercase, hyphen-free, and copy options.',
  },
  {
    path: '/utilities/timestamp-converter',
    category: 'utilities',
    group: 'Utilities',
    title: 'Timestamp Converter',
    description: 'Convert Unix timestamps (seconds or milliseconds) to dates and back across IST, UTC, and device time.',
    keywords: ['timestamp converter', 'unix timestamp', 'epoch converter', 'seconds to date', 'milliseconds to date', 'ist', 'utc'],
    seoTitle: 'Unix Timestamp Converter (IST, UTC, Local) - Free',
    seoDescription:
      'Convert Unix epoch seconds or milliseconds to readable dates and back across IST, UTC, and device time locally in your browser with zero network calls.',
    staticDescription:
      'Convert Unix epoch timestamps (seconds or milliseconds) to readable dates and convert dates back to seconds and milliseconds across IST (UTC+5:30), UTC, and your device time zone.',
  },
];
