import type { TranslationKey } from '../../en';

export const hiDeveloper: Partial<Record<TranslationKey, string>> = {
  // JSON Formatter & Validator
  'jsonFormatter.title': 'JSON फ़ॉर्मेटर और वैलिडेटर',
  'jsonFormatter.description':
    'लाइन और कॉलम नंबर के साथ JSON को फ़ॉर्मेट, मिनिफ़ाई और वैलिडेट करें, ज़रूरत हो तो की (keys) सॉर्ट करें और कॉपी या डाउनलोड करें। सिर्फ़ JSON.parse का उपयोग करता है।',
  'jsonFormatter.largeWarning':
    'बड़ा JSON इनपुट ({size})। बहुत बड़े JSON को फ़ॉर्मेट, सॉर्ट या दिखाने में फ़ोन पर समय लग सकता है।',
  'jsonFormatter.inputLabel': 'JSON इनपुट',
  'jsonFormatter.action.format': 'फ़ॉर्मेट',
  'jsonFormatter.action.minify': 'मिनिफ़ाई',
  'jsonFormatter.action.validate': 'वैलिडेट',
  'jsonFormatter.indentLabel': 'इंडेंट',
  'jsonFormatter.indent.two': '2 स्पेस',
  'jsonFormatter.indent.four': '4 स्पेस',
  'jsonFormatter.indent.tab': 'टैब',
  'jsonFormatter.sortKeysLabel': 'की सॉर्ट करें (A–Z)',
  'jsonFormatter.status.valid': 'सही JSON है।',
  'jsonFormatter.status.validFormatted': 'सही JSON — फ़ॉर्मेट हो गया।',
  'jsonFormatter.status.validFormattedSorted': 'सही JSON — की सॉर्ट करके फ़ॉर्मेट हो गया।',
  'jsonFormatter.status.validMinified': 'सही JSON — मिनिफ़ाई हो गया।',
  'jsonFormatter.status.validMinifiedSorted': 'सही JSON — की सॉर्ट करके मिनिफ़ाई हो गया।',
  'jsonFormatter.status.invalid': 'ग़लत JSON',
  'jsonFormatter.status.invalidLine': 'ग़लत JSON (लाइन {line})',
  'jsonFormatter.status.invalidLineCol': 'ग़लत JSON (लाइन {line}, कॉलम {col})',
  'jsonFormatter.status.invalidFallback': 'ग़लत JSON।',
  'jsonFormatter.outputLabel': 'आउटपुट',
  'jsonFormatter.action.copy': 'कॉपी करें',
  'jsonFormatter.action.copied': 'कॉपी हो गया',
  'jsonFormatter.download': '.json डाउनलोड करें',
};
