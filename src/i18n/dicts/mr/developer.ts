import type { TranslationKey } from '../../en';

export const mrDeveloper: Partial<Record<TranslationKey, string>> = {
  // JSON Formatter & Validator
  'jsonFormatter.title': 'JSON फॉरमॅटर आणि व्हॅलिडेटर',
  'jsonFormatter.description':
    'लाइन आणि कॉलम क्रमांकासह JSON फॉरमॅट, मिनिफाय आणि व्हॅलिडेट करा, हवे असल्यास की (keys) सॉर्ट करा आणि कॉपी किंवा डाउनलोड करा. फक्त JSON.parse वापरते.',
  'jsonFormatter.largeWarning':
    'मोठा JSON इनपुट ({size}). खूप मोठा JSON फॉरमॅट, सॉर्ट किंवा दाखवण्यासाठी फोनवर वेळ लागू शकतो.',
  'jsonFormatter.inputLabel': 'JSON इनपुट',
  'jsonFormatter.action.format': 'फॉरमॅट',
  'jsonFormatter.action.minify': 'मिनिफाय',
  'jsonFormatter.action.validate': 'व्हॅलिडेट',
  'jsonFormatter.indentLabel': 'इंडेंट',
  'jsonFormatter.indent.two': '2 स्पेस',
  'jsonFormatter.indent.four': '4 स्पेस',
  'jsonFormatter.indent.tab': 'टॅब',
  'jsonFormatter.sortKeysLabel': 'की सॉर्ट करा (A–Z)',
  'jsonFormatter.status.valid': 'योग्य JSON आहे.',
  'jsonFormatter.status.validFormatted': 'योग्य JSON — फॉरमॅट झाले.',
  'jsonFormatter.status.validFormattedSorted': 'योग्य JSON — की सॉर्ट करून फॉरमॅट झाले.',
  'jsonFormatter.status.validMinified': 'योग्य JSON — मिनिफाय झाले.',
  'jsonFormatter.status.validMinifiedSorted': 'योग्य JSON — की सॉर्ट करून मिनिफाय झाले.',
  'jsonFormatter.status.invalid': 'चुकीचा JSON',
  'jsonFormatter.status.invalidLine': 'चुकीचा JSON (लाइन {line})',
  'jsonFormatter.status.invalidLineCol': 'चुकीचा JSON (लाइन {line}, कॉलम {col})',
  'jsonFormatter.status.invalidFallback': 'चुकीचा JSON.',
  'jsonFormatter.outputLabel': 'आउटपुट',
  'jsonFormatter.action.copy': 'कॉपी करा',
  'jsonFormatter.action.copied': 'कॉपी झाले',
  'jsonFormatter.download': '.json डाउनलोड करा',
};
