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
];
