import type { ToolRouteMeta } from './types';

export const DEVELOPER_TOOL_META: ToolRouteMeta[] = [
  {
    path: '/developer/base64',
    category: 'developer',
    group: 'Developer Tools',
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
    path: '/developer/json-formatter',
    category: 'developer',
    group: 'Developer Tools',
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
    path: '/developer/csv-json',
    category: 'developer',
    group: 'Developer Tools',
    title: 'CSV ↔ JSON Converter',
    description: 'Convert CSV to JSON and JSON to CSV locally with auto delimiter detection, nested flattening, table preview, and .csv/.json download.',
    keywords: ['csv to json', 'json to csv', 'csv json converter', 'tsv to json', 'csv parser', 'flatten json to csv', 'spreadsheet to json'],
    seoTitle: 'CSV & JSON Converter | Private Toolkit',
    seoDescription:
      'Convert CSV to JSON and JSON to CSV locally in your browser. Custom delimiters, quoted fields, nested flattening, preview table, and file download.',
    staticDescription:
      'Convert CSV/TSV files or pasted text to JSON and JSON back to CSV directly in browser memory, with delimiter detection, nested object flattening, table preview, and .csv/.json export.',
  },
  {
    path: '/developer/jwt-decoder',
    category: 'developer',
    group: 'Developer Tools',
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
    path: '/developer/uuid-ulid',
    category: 'developer',
    group: 'Developer Tools',
    title: 'UUID / ULID Generator',
    description: 'Generate bulk RFC 4122 v4 UUIDs and sortable ULIDs locally using crypto.getRandomValues.',
    keywords: ['uuid generator', 'uuid v4', 'ulid generator', 'bulk uuid', 'random id', 'sortable id', 'crypto getrandomvalues'],
    seoTitle: 'UUID v4 & ULID Generator | Private Toolkit',
    seoDescription:
      'Generate cryptographically random RFC 4122 UUID v4 identifiers and monotonic ULIDs in bulk locally using crypto.getRandomValues with instant copy.',
    staticDescription:
      'Generate 1 to 500 RFC 4122 UUID v4 or monotonically sortable ULID strings strictly inside browser memory using crypto.getRandomValues. Includes uppercase, hyphen-free, and copy options.',
  },
  {
    path: '/developer/timestamp-converter',
    category: 'developer',
    group: 'Developer Tools',
    title: 'Timestamp Converter',
    description: 'Convert Unix timestamps (seconds or milliseconds) to dates and back across IST, UTC, and device time.',
    keywords: ['timestamp converter', 'unix timestamp', 'epoch converter', 'seconds to date', 'milliseconds to date', 'ist', 'utc'],
    seoTitle: 'Unix Timestamp Converter | Private Toolkit',
    seoDescription:
      'Convert Unix epoch seconds or milliseconds to readable dates and back across IST, UTC, and device time locally in your browser with zero network calls.',
    staticDescription:
      'Convert Unix epoch timestamps (seconds or milliseconds) to readable dates and convert dates back to seconds and milliseconds across IST (UTC+5:30), UTC, and your device time zone.',
  },
];
