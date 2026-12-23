import type { ToolGuideContent } from './types';

export const UTILITIES_PRIVATE_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  "/utilities/zip": {
    steps: [
      "Choose Create ZIP to drop multiple files, pick a filename and compression mode, click Create ZIP, and download the archive.",
      "Choose Open ZIP to select an unencrypted .zip file and inspect all files inside it.",
      "Click Download next to any file inside the archive to save it to your device.",
    ],
    privacyLines: [
      "ZIP creation and extraction run entirely inside browser memory using JSZip.",
      "Password-protected or encrypted ZIPs are not supported, and no files are ever uploaded.",
    ],
    faqs: [
      {
        question: "Are password-protected ZIP files supported?",
        answer: "No. JSZip only supports unencrypted standard ZIP archives, so password-protected ZIPs cannot be created or extracted here.",
      },
      {
        question: "What happens if two added files have the same name?",
        answer: "Duplicate names are automatically numbered (for example, file (2).pdf) so no file silently overwrites another.",
      },
      {
        question: "Are there file size limits?",
        answer: "There is no server limit, but very large files or archives depend on your browser and device memory (especially on phones).",
      },
    ],
  },
  "/utilities/word-counter": {
    steps: [
      "Paste or type your text into the box to see live counts for words, characters, sentences, paragraphs, lines, and reading time.",
      "Use UPPERCASE, lowercase, Title Case, or Clean extra spaces to format the text in place.",
      "Check the Common form limits cards to see how many characters or words remain (or if you are over the limit), then click Copy text.",
    ],
    privacyLines: [
      "Counting, case conversion, and space cleanup run strictly inside your browser memory.",
      "Your text is never saved, logged, or sent to any server.",
    ],
    faqs: [
      {
        question: "What does Clean extra spaces do?",
        answer: "It trims spaces at the start and end of lines, collapses repeated spaces or tabs into a single space, and reduces extra blank lines to at most one.",
      },
      {
        question: "Does Title Case leave small words lowercase?",
        answer: "Yes. Short articles, conjunctions, and prepositions like “a”, “the”, “and”, “of”, and “in” stay lowercase unless they are the first word.",
      },
      {
        question: "Can I count Hindi, Marathi, or other Unicode text?",
        answer: "Yes. Word, character, line, and sentence counting (including the Devanagari danda “।”) work directly on Unicode text in your browser.",
      },
    ],
  },
  "/utilities/base64": {
    steps: [
      "Pick Text (UTF-8) to encode or decode text (English, Hindi, Marathi, or emoji), or switch to File / Image.",
      "Toggle URL-safe if you need - and _ instead of + and / without trailing = padding.",
      "Copy the Base64 result, swap direction in place, or download the decoded file directly.",
    ],
    privacyLines: [
      "All encoding and decoding happen inside your browser memory with zero network calls.",
      "Base64 is not encryption—anyone can decode it immediately, so never use it to hide passwords or secrets.",
    ],
    faqs: [
      {
        question: "Does Base64 encoding here support Hindi and Marathi text?",
        answer: "Yes. Text is encoded and decoded as UTF-8 bytes with TextEncoder and TextDecoder, so Devanagari scripts and emoji round-trip cleanly.",
      },
      {
        question: "What is URL-safe Base64?",
        answer: "It replaces + with -, replaces / with _, and strips trailing = padding so the string can safely sit inside URLs or filenames.",
      },
      {
        question: "Is Base64 safe for protecting passwords or private documents?",
        answer: "No. Base64 is only a text representation of binary data, not encryption. It provides zero secrecy.",
      },
    ],
  },
  "/utilities/age-calculator": {
    steps: [
      "Select your Date of birth and adjust the “Age as on” cutoff date (defaults to today).",
      "Read your exact age in years, months, and days—plus total months, weeks, and days.",
      "Optionally enter minimum and maximum age limits (in years) to check exam or job form eligibility.",
    ],
    privacyLines: [
      "All date calculations run strictly in your browser memory—no birth dates are saved or sent anywhere.",
      "Always check the official notification for exact cutoff and relaxation rules.",
    ],
    faqs: [
      {
        question: "How are leap years and 29 February birthdays handled?",
        answer: "Calculations use exact calendar days per month and year (including 29 days in leap-year Februarys) without timezone drift.",
      },
      {
        question: "Does the maximum age check allow exact cutoff birthdays?",
        answer: "Yes. Exact equality (for example, 30 years, 0 months, 0 days for a maximum of 30) passes, while 30 years and 1 day is flagged as above maximum.",
      },
      {
        question: "Can I rely on this alone for a competitive exam or job application?",
        answer: "No. Always check the official notification, since cutoff dates, leap-day handling, and category age relaxations vary by organization.",
      },
    ],
  },
  "/utilities/json-formatter": {
    steps: [
      "Paste JSON into the input box to validate it live with JSON.parse.",
      "Choose an indent size (2 spaces, 4 spaces, or Tab) and optionally check Sort keys (A–Z).",
      "Click Format or Minify, then Copy or Download .json.",
    ],
    privacyLines: [
      "JSON parsing, formatting, minifying, and key sorting run strictly in browser memory using JSON.parse only (never eval).",
      "No JSON payloads are saved, logged, or sent over the network.",
    ],
    faqs: [
      {
        question: "Does this tool use eval() to parse JSON?",
        answer: "No. It uses the browser’s native JSON.parse() exclusively, so pasted input is never executed as JavaScript.",
      },
      {
        question: "Does sorting keys change array order?",
        answer: "No. Only object keys are sorted alphabetically (recursively); array item order is preserved exactly.",
      },
      {
        question: "How does it locate syntax errors?",
        answer: "It reads the engine’s reported line/column or character position and displays the exact line number, column number, and offending line snippet.",
      },
    ],
  },
  "/utilities/csv-json": {
    steps: [
      "Choose CSV → JSON or JSON → CSV, then paste data or click Load file (or drop a .csv, .tsv, or .json file).",
      "Adjust delimiter detection, header row, number/boolean parsing, indent, or nested-object flattening options.",
      "Inspect the Raw output or Table preview, then Copy, Swap direction, or Download .json / .csv.",
    ],
    privacyLines: [
      "CSV parsing, delimiter detection, JSON parsing (with JSON.parse only), and conversion run strictly inside your browser memory.",
      "No spreadsheets, tabular records, or JSON files are uploaded, logged, or saved.",
    ],
    faqs: [
      {
        question: "Does it preserve leading zeros in PIN codes, IDs, or phone numbers?",
        answer: "Yes. Even with Parse numbers & booleans enabled, values with leading zeros (like 00123) and very large integer IDs stay strings so digits are never lost.",
      },
      {
        question: "How are nested JSON objects handled when converting to CSV?",
        answer: "With Flatten nested objects enabled, nested keys become dot-separated columns (like user.name). Nested arrays are serialized safely into a single CSV cell.",
      },
      {
        question: "Can it open semicolon- or tab-separated files?",
        answer: "Yes. Auto-detect recognizes comma, semicolon, tab, and pipe delimiters outside quotes, or you can pick a delimiter manually.",
      },
    ],
  },
  "/utilities/diff-checker": {
    steps: [
      "Paste the original text and the modified text into the two boxes (stacked on mobile, side by side on wider screens).",
      "Toggle Ignore case or Ignore whitespace if you only want to spot content changes.",
      "Review the summary counts, added/removed lines, and inline highlighted word differences.",
    ],
    privacyLines: [
      "All diff comparisons run strictly inside your browser memory using a lightweight built-in diff algorithm.",
      "Your text is never uploaded, stored, or sent anywhere.",
    ],
    faqs: [
      {
        question: "Does Diff Checker highlight word changes inside modified lines?",
        answer: "Yes. Consecutive removed and added lines are paired up to run a word-level diff that highlights only the changed words.",
      },
      {
        question: "What happens when I paste very large texts?",
        answer: "To avoid freezing mobile browsers, inputs above the dynamic-programming threshold automatically switch to a fast linear line-by-line comparison.",
      },
      {
        question: "Does ignoring case or whitespace change the displayed text?",
        answer: "No. Original casing and spacing stay visible in the output; the toggles affect comparison only.",
      },
    ],
  },
  "/private/password-generator": {
    steps: [
      "Choose Random password or Passphrase mode.",
      "Adjust length or word count, toggle symbols/options, and click New to regenerate anytime.",
      "Click Copy to place the result on your clipboard and paste it directly into your password manager or signup form.",
    ],
    privacyLines: [
      "Passwords are made in browser memory using crypto.getRandomValues and are never saved, logged, or sent anywhere.",
      "No browser storage, cookies, or network requests are used to hold generated passwords.",
    ],
    faqs: [
      {
        question: "Why use crypto.getRandomValues instead of Math.random()?",
        answer: "crypto.getRandomValues provides cryptographically strong randomness from your operating system, using unbiased rejection sampling so every character or word is equally likely.",
      },
      {
        question: "Should I choose a random password or a passphrase?",
        answer: "Random passwords with 16+ characters are ideal for password managers. Passphrases (5+ words) are easier to type and remember for device logins or master passwords.",
      },
      {
        question: "Are generated passwords stored anywhere when I close the tab?",
        answer: "No. They live only in temporary page memory and disappear as soon as you refresh, close the tab, or generate a new one.",
      },
    ],
  },
  "/private/sha256": {
    steps: [
      "Choose File to pick any file from your device, or switch to Text and paste your text.",
      "Copy the computed 64-character SHA-256 hash (toggle Uppercase if needed).",
      "Optionally paste an expected hash to see instantly whether it shows “Match” or “Does not match”.",
    ],
    privacyLines: [
      "Hashing runs strictly inside your browser memory using Web Crypto (crypto.subtle.digest).",
      "No files, text, or hashes are uploaded, stored, or sent anywhere. A match is meaningful only if the expected hash came from a trusted source.",
    ],
    faqs: [
      {
        question: "Why does a large file sometimes fail on a phone?",
        answer: "The browser reads the file into memory at once to pass it to crypto.subtle.digest. Very large files can hit memory limits on mobile devices.",
      },
      {
        question: "Does letter case matter when verifying an expected hash?",
        answer: "No. Comparison trims surrounding spaces and ignores uppercase vs. lowercase letters.",
      },
      {
        question: "Can a SHA-256 match prove a file is safe on its own?",
        answer: "Only if the expected hash came from a trusted source (for example, an official download page over HTTPS). Comparing against an untrusted hash proves nothing.",
      },
    ],
  },
  "/private/clean-url": {
    steps: [
      "Paste any link into the box—it is parsed purely as text in your browser.",
      "Review the Removed and Kept lists, and check Keep next to any tracking parameter you want to preserve.",
      "Click Copy to copy the cleaned link without ever opening or fetching it.",
    ],
    privacyLines: [
      "Everything runs strictly as text parsing in browser memory—this tool never opens, previews, or fetches the link.",
      "Shortened links (like bit.ly) cannot be unwrapped without a network request, so they are not supported.",
    ],
    faqs: [
      {
        question: "Which tracking parameters are removed?",
        answer: "All utm_* parameters plus common click and campaign trackers such as fbclid, gclid, gclsrc, dclid, gbraid, wbraid, msclkid, igshid, igsh, mc_cid, mc_eid, yclid, ttclid, twclid, li_fat_id, si, srsltid, and similar tags.",
      },
      {
        question: "Why are shortened links like bit.ly not unwrapped?",
        answer: "Unwrapping a short link requires contacting the shortening service over the network, which breaks our no-network-request privacy model.",
      },
      {
        question: "What if removing a parameter breaks a link?",
        answer: "Use the Keep checkbox beside any removed parameter to immediately restore it in the cleaned URL.",
      },
    ],
  },
  "/private/lock-file": {
    steps: [
      "Choose Lock file or Unlock file (dropping a .locked file automatically switches to Unlock file).",
      "Pick any file from your device (Word .docx, Excel .xlsx, PDF, photo, ZIP, text, etc.) and enter your password—or click Generate strong and copy it first.",
      "Click Lock file to download a .locked encrypted file, or Unlock file to restore the original file with its exact filename and type.",
    ],
    privacyLines: [
      "Encryption and decryption run strictly in browser memory using Web Crypto AES-256-GCM with 600,000 PBKDF2-SHA256 iterations and random salt/IV per file.",
      "Original filenames and MIME types are encrypted inside the payload, passwords clear from memory immediately after processing, and zero data leaves your device.",
    ],
    faqs: [
      {
        question: "What file types can I lock with this tool?",
        answer: "Any file type works—including Word (.docx), Excel (.xlsx), PowerPoint, PDF, JPG/PNG photos, ZIP archives, JSON, and plain text. The output is saved as a .locked file that you can unlock right back here.",
      },
      {
        question: "How is this different from Lock PDF under PDF Tools?",
        answer: "Lock PDF creates a standard password-protected PDF that opens directly in Adobe Reader, Chrome, or Preview. Lock & Unlock Any File encrypts any file format with AES-256-GCM into a .locked file (and hides the original filename too).",
      },
      {
        question: "Can a forgotten password be recovered?",
        answer: "No. Neither the password nor the file is ever stored anywhere. Keep a copy of your password safely before closing the tab.",
      },
    ],
  },
};
