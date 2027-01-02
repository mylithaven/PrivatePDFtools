import { FILE_KINDS_ORDER } from '../lib/fileKinds';
import type { ToolRouteMeta } from './types';

export const DEVELOPER_TOOL_META: ToolRouteMeta[] = [
  {
    path: '/developer/base64',
    category: 'developer',
    group: 'Developer Tools',
    title: 'Base64 Encoder & Decoder',
    description: 'Encode or decode UTF-8 text (including Hindi & Marathi) and convert one or multiple files/images to Base64 and back with ZIP or separate downloads.',
    keywords: ['base64', 'base64 encode', 'base64 decode', 'url safe base64', 'data uri', 'image to base64', 'file to base64', 'batch base64', 'utf-8 base64'],
    accepts: [...FILE_KINDS_ORDER],
    inputMode: 'multiple',
    seoTitle: 'Base64 Encoder & Decoder - No Upload | Private Toolkit',
    seoDescription:
      'Encode and decode UTF-8 text or batch-encode multiple files and images to Base64 locally with ZIP or separate .b64.txt downloads. Not encryption.',
    staticDescription:
      'Encode or decode UTF-8 text (English, Hindi, Marathi, emoji) and convert one or multiple files/images sequentially to Base64 or data URIs with ZIP or separate .b64.txt downloads directly in browser memory. Note: Base64 is not encryption.',
    hi: {
      heading: 'Base64 एनकोडर और डिकोडर',
      staticDescription:
        'UTF-8 text (English, हिन्दी, मराठी, इमोजी) को एनकोड या डिकोड करें और फ़ाइल या फ़ोटो को Base64 / data URI में बदलें। URL-safe विकल्प उपलब्ध है। ध्यान दें: Base64 एन्क्रिप्शन नहीं है।',
    },
    mr: {
      heading: 'Base64 एनकोडर आणि डिकोडर',
      staticDescription:
        'UTF-8 text (English, हिंदी, मराठी, इमोजी) एनकोड किंवा डिकोड करा आणि file किंवा फोटो Base64 / data URI मध्ये बदला. URL-safe पर्याय उपलब्ध. लक्षात ठेवा: Base64 एन्क्रिप्शन नाही.',
    },
  },
  {
    path: '/developer/json-formatter',
    category: 'developer',
    group: 'Developer Tools',
    title: 'JSON Formatter & Validator',
    description: 'Format, minify, and validate pasted JSON or multiple .json files with error line and column, optional key sorting, and ZIP or separate downloads. Uses JSON.parse only.',
    keywords: ['json formatter', 'json validator', 'batch json', 'minify json', 'prettify json', 'sort json keys', 'json error line column', 'json lint'],
    accepts: ['text'],
    acceptsSubtypes: ['json'],
    boostSubtypes: ['json'],
    inputMode: 'multiple',
    layout: 'split',
    seoTitle: 'JSON Formatter, Minifier & Validator | Private Toolkit',
    seoDescription:
      'Format, minify, and validate pasted JSON or multiple .json files locally using JSON.parse only (no eval). ZIP or separate downloads.',
    staticDescription:
      'Format, minify, and validate pasted JSON or multiple .json files directly in browser memory using JSON.parse only with error line/column pointers, recursive key sorting, copy, and ZIP or separate .json downloads.',
    hi: {
      heading: 'JSON फ़ॉर्मेट और वैलिडेटर',
      staticDescription:
        'JSON टेक्स्ट या एक से ज़्यादा .json फ़ाइलों को सीधे अपने browser में फ़ॉर्मेट, छोटा (minify) और चेक करें। गलती होने पर सही लाइन और कॉलम नंबर दिखता है, की A–Z क्रम में लगाई जा सकती हैं, और ZIP या अलग डाउनलोड मिलता है। बिना eval और बिना upload के।',
    },
    mr: {
      heading: 'JSON फॉरमॅट आणि पडताळणी',
      staticDescription:
        'JSON मजकूर किंवा अनेक .json फाइल्स थेट तुमच्या browser मध्ये फॉरमॅट, लहान (minify) आणि तपासा. चूक असल्यास अचूक ओळ व स्तंभ क्रमांक दिसतो, की A–Z क्रमाने लावता येतात आणि ZIP किंवा स्वतंत्र डाउनलोड मिळते. eval किंवा अपलोडशिवाय.',
    },
  },
  {
    path: '/developer/csv-json',
    category: 'developer',
    group: 'Developer Tools',
    title: 'CSV ↔ JSON Converter',
    description: 'Convert CSV to JSON and JSON to CSV locally as text or in multi-file batches with auto delimiter detection, flattening, preview, and ZIP or separate downloads.',
    keywords: ['csv to json', 'json to csv', 'csv json converter', 'batch csv to json', 'tsv to json', 'csv parser', 'flatten json to csv', 'spreadsheet to json'],
    accepts: ['text'],
    acceptsSubtypes: ['csv', 'json'],
    boostSubtypes: ['csv', 'json'],
    inputMode: 'multiple',
    layout: 'split',
    smartDropRank: 1,
    seoTitle: 'CSV & JSON Converter | Private Toolkit',
    seoDescription:
      'Convert CSV to JSON and JSON to CSV locally as text or in multi-file batches with delimiters, flattening, table preview, and ZIP/separate downloads.',
    staticDescription:
      'Convert pasted text or multiple CSV/TSV and JSON files sequentially directly in browser memory, with delimiter detection, nested object flattening, table preview, per-file errors, and ZIP or separate .csv/.json downloads.',
    hi: {
      heading: 'CSV ↔ JSON कन्वर्टर',
      staticDescription:
        'CSV/TSV file या पेस्ट किए text को सीधे browser मेमोरी में JSON और JSON को वापस CSV में बदलें। ऑटो डिलिमिटर पहचान, नेस्टेड फ़्लैटनिंग, टेबल प्रीव्यू और .csv/.json डाउनलोड शामिल हैं।',
    },
    mr: {
      heading: 'CSV ↔ JSON कन्व्हर्टर',
      staticDescription:
        'CSV/TSV file किंवा पेस्ट केलेला text थेट browser मेमरीमध्ये JSON आणि JSON पुन्हा CSV मध्ये बदला. ऑटो डिलिमिटर ओळख, नेस्टेड फ्लॅटनिंग, टेबल प्रिव्ह्यू आणि .csv/.json डाउनलोड उपलब्ध.',
    },
  },
  {
    path: '/developer/jwt-decoder',
    category: 'developer',
    group: 'Developer Tools',
    title: 'JWT Decoder',
    description: 'Decode JWT header and payload locally and read exp, iat, and nbf dates in IST and UTC. Does not verify signatures.',
    keywords: ['jwt decoder', 'decode jwt', 'json web token', 'exp iat nbf', 'bearer token', 'jwt ist', 'jwt utc'],
    accepts: [],
    inputMode: 'text',
    layout: 'split',
    seoTitle: 'JWT Decoder (No Upload, IST & UTC) | Private Toolkit',
    seoDescription:
      'Decode JWT headers and payloads locally and inspect exp, iat, and nbf claims as IST and UTC dates. Does not verify signatures; tokens are secrets.',
    staticDescription:
      'Decode a JSON Web Token (JWT) header and payload locally in browser memory and convert exp, iat, and nbf claims to readable IST and UTC dates. Note: this tool does not verify signatures, and tokens are secrets.',
    hi: {
      heading: 'JWT डिकोडर',
      staticDescription:
        'सीधे browser की मेमोरी में JSON Web Token (JWT) के हेडर और पेलोड को डिकोड करें तथा exp, iat और nbf समय IST व UTC में देखें। चेतावनी: यह टूल सिग्नेचर नहीं जाँचता और टोकन गोपनीय होते हैं।',
    },
    mr: {
      heading: 'JWT डिकोडर',
      staticDescription:
        'थेट browser मेमरीमध्ये JSON Web Token (JWT) चे हेडर आणि पेलोड डिकोड करा व exp, iat आणि nbf वेळा IST आणि UTC मध्ये पहा. चेतावणी: हा टूल सिग्नेचर तपासत नाही आणि टोकन गुप्त असतात.',
    },
  },
  {
    path: '/developer/uuid-ulid',
    category: 'developer',
    group: 'Developer Tools',
    title: 'UUID / ULID Generator',
    description: 'Generate bulk RFC 4122 v4 UUIDs and sortable ULIDs locally using crypto.getRandomValues.',
    keywords: ['uuid generator', 'uuid v4', 'ulid generator', 'bulk uuid', 'random id', 'sortable id', 'crypto getrandomvalues'],
    accepts: [],
    inputMode: 'text',
    seoTitle: 'UUID v4 & ULID Generator | Private Toolkit',
    seoDescription:
      'Generate cryptographically random RFC 4122 UUID v4 identifiers and monotonic ULIDs in bulk locally using crypto.getRandomValues with instant copy.',
    staticDescription:
      'Generate 1 to 500 RFC 4122 UUID v4 or monotonically sortable ULID strings strictly inside browser memory using crypto.getRandomValues. Includes uppercase, hyphen-free, and copy options.',
    hi: {
      heading: 'UUID / ULID जनरेटर',
      staticDescription:
        'crypto.getRandomValues से सीधे browser मेमोरी में 1 से 500 RFC 4122 UUID v4 या क्रमबद्ध ULID बनाएँ। बड़े अक्षर (uppercase), बिना हाइफ़न और तुरंत कॉपी के विकल्प शामिल हैं।',
    },
    mr: {
      heading: 'UUID / ULID जनरेटर',
      staticDescription:
        'crypto.getRandomValues ने थेट browser मेमरीमध्ये 1 ते 500 RFC 4122 UUID v4 किंवा क्रमाने लावता येणारे ULID बनवा. मोठी अक्षरे (uppercase), हायफनशिवाय आणि कॉपी पर्याय उपलब्ध.',
    },
  },
  {
    path: '/developer/timestamp-converter',
    category: 'developer',
    group: 'Developer Tools',
    title: 'Timestamp Converter',
    description: 'Convert Unix timestamps (seconds or milliseconds) to dates and back across IST, UTC, and device time.',
    keywords: ['timestamp converter', 'unix timestamp', 'epoch converter', 'seconds to date', 'milliseconds to date', 'ist', 'utc'],
    accepts: [],
    inputMode: 'text',
    layout: 'split',
    seoTitle: 'Unix Timestamp Converter | Private Toolkit',
    seoDescription:
      'Convert Unix epoch seconds or milliseconds to readable dates and back across IST, UTC, and device time locally in your browser with zero network calls.',
    staticDescription:
      'Convert Unix epoch timestamps (seconds or milliseconds) to readable dates and convert dates back to seconds and milliseconds across IST (UTC+5:30), UTC, and your device time zone.',
    hi: {
      heading: 'Unix टाइमस्टैम्प कन्वर्टर',
      staticDescription:
        'Unix टाइमस्टैम्प (सेकंड या मिलीसेकंड) को पढ़ने योग्य तारीख़ में और तारीख़ को वापस सेकंड व मिलीसेकंड में बदलें। IST (UTC+5:30), UTC और डिवाइस टाइम ज़ोन सपोर्टेड हैं।',
    },
    mr: {
      heading: 'Unix टाइमस्टॅम्प कन्व्हर्टर',
      staticDescription:
        'Unix टाइमस्टॅम्प (सेकंद किंवा मिलीसेकंद) वाचण्यायोग्य तारखेत आणि तारीख पुन्हा सेकंद व मिलीसेकंदमध्ये बदला. IST (UTC+5:30), UTC आणि डिवाइस टाइम झोन सपोर्टेड.',
    },
  },
];
