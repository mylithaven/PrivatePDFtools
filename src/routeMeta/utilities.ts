import type { ToolRouteMeta } from './types';

export const UTILITY_TOOL_META: ToolRouteMeta[] = [
  {
    path: '/utilities/zip',
    category: 'utilities',
    group: 'Utilities',
    title: 'ZIP Create & Extract',
    description: 'Create a ZIP from multiple files, or open a ZIP to list and download its files.',
    keywords: ['zip', 'unzip', 'create zip', 'extract zip', 'open zip', 'archive', 'compress files', 'zip tool'],
    seoTitle: 'ZIP Creator & Extractor Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Create a ZIP archive from multiple files or open a ZIP to list and download individual files locally in your browser memory using JSZip. Password-protected ZIPs are not supported.',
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
    seoTitle: 'Word & Character Counter + Case Converter - Free, No Upload | Private Toolkit',
    seoDescription:
      'Count words, characters, sentences, and paragraphs, convert text case (UPPER, lower, Title), clean extra spaces, and check common form limits locally in your browser.',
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
    seoTitle: 'Base64 Encoder & Decoder (Text, File, Image, URL-Safe) - No Upload | Private Toolkit',
    seoDescription:
      'Encode and decode UTF-8 text (including Hindi and Marathi) or convert files and images to Base64 and back locally in your browser with URL-safe support. Base64 is not encryption.',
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
    seoTitle: 'Age Calculator (Exact Years, Months, Days & Exam Limit) - No Upload | Private Toolkit',
    seoDescription:
      'Calculate exact age in years, months, and days from date of birth to any cutoff date locally in your browser. Handles leap years with optional min/max age check. Always check the official notification.',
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
    seoTitle: 'JSON Formatter, Minifier & Validator - No Upload | Private Toolkit',
    seoDescription:
      'Format, minify, and validate JSON locally in your browser using JSON.parse only (no eval). Shows error line and column, optional A–Z key sorting, and copy/download.',
    staticDescription:
      'Format, minify, and validate JSON directly in browser memory using JSON.parse only with error line/column pointers, recursive key sorting, copy, and .json download.',
  },
  {
    path: '/utilities/diff-checker',
    category: 'utilities',
    group: 'Utilities',
    title: 'Text Diff Checker',
    description: 'Compare two texts to see added and removed lines with highlighted word changes, plus ignore-case and ignore-whitespace toggles.',
    keywords: ['diff checker', 'text compare', 'compare text', 'word diff', 'line diff', 'ignore whitespace', 'ignore case'],
    seoTitle: 'Text Diff Checker (Line & Word Highlights) - No Upload | Private Toolkit',
    seoDescription:
      'Compare two texts locally in your browser to highlight added and removed lines and changed words, with toggles to ignore case and whitespace. Zero uploads.',
    staticDescription:
      'Compare original and modified text directly in browser memory to inspect added/removed lines and word-level changes, with ignore-case and ignore-whitespace options.',
  },
];
