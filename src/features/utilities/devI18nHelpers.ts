import type { TranslationKey } from '../../i18n';

type TranslateFn = (key: TranslationKey) => string;

export function localizeBase64Error(message: string, t: TranslateFn): string {
  if (message === 'Input contains characters that are not valid Base64.') {
    return t('base64.error.invalidChars');
  }
  if (message === 'Invalid Base64 length.') {
    return t('base64.error.invalidLength');
  }
  return message;
}

export function localizeCsvJsonError(message: string, t: TranslateFn): string {
  const unclosedMatch = /^Unclosed quoted field starting on line (\d+)\.$/.exec(message);
  if (unclosedMatch) {
    return t('csvJson.error.unclosedQuote').replace('{line}', unclosedMatch[1]);
  }
  if (message === 'JSON root must be an array of objects, an array of arrays, or a single object.') {
    return t('csvJson.error.rootType');
  }
  return message;
}

export function localizeJwtError(message: string, t: TranslateFn): string {
  if (message === 'Paste a JWT token to decode.') {
    return t('jwtDecoder.error.empty');
  }
  const partMatch = /^Expected 3 dot-separated parts \(header\.payload\.signature\), found (\d+)\.$/.exec(
    message
  );
  if (partMatch) {
    return t('jwtDecoder.error.partCount').replace('{count}', partMatch[1]);
  }
  if (message === 'JWT header or payload segment is empty.') {
    return t('jwtDecoder.error.emptySegment');
  }
  if (message === 'JWT header did not decode to a JSON object.') {
    return t('jwtDecoder.error.headerNotObject');
  }
  if (message === 'JWT payload did not decode to a JSON object.') {
    return t('jwtDecoder.error.payloadNotObject');
  }
  if (message.startsWith('Invalid JWT header: ')) {
    const rawReason = message.slice('Invalid JWT header: '.length);
    const reason =
      rawReason === 'Contains invalid Base64URL characters.'
        ? t('jwtDecoder.error.invalidBase64Url')
        : rawReason;
    return t('jwtDecoder.error.invalidHeader').replace('{reason}', reason);
  }
  if (message.startsWith('Invalid JWT payload: ')) {
    const rawReason = message.slice('Invalid JWT payload: '.length);
    const reason =
      rawReason === 'Contains invalid Base64URL characters.'
        ? t('jwtDecoder.error.invalidBase64Url')
        : rawReason;
    return t('jwtDecoder.error.invalidPayload').replace('{reason}', reason);
  }
  return message;
}

export function localizeRelativeTime(englishRel: string, t: TranslateFn): string {
  if (englishRel === 'just now') return t('timestamp.rel.justNow');
  const futureMatch = /^in (\d+) (year|month|day|hour|minute|second)s?$/.exec(englishRel);
  if (futureMatch) {
    const value = Number(futureMatch[1]);
    const unitKey = futureMatch[2] as 'year' | 'month' | 'day' | 'hour' | 'minute' | 'second';
    const unit = t(
      value === 1 ? `timestamp.rel.unit.${unitKey}.one` : `timestamp.rel.unit.${unitKey}.many`
    );
    return t('timestamp.rel.inFuture')
      .replace('{value}', String(value))
      .replace('{unit}', unit);
  }
  const pastMatch = /^(\d+) (year|month|day|hour|minute|second)s? ago$/.exec(englishRel);
  if (pastMatch) {
    const value = Number(pastMatch[1]);
    const unitKey = pastMatch[2] as 'year' | 'month' | 'day' | 'hour' | 'minute' | 'second';
    const unit = t(
      value === 1 ? `timestamp.rel.unit.${unitKey}.one` : `timestamp.rel.unit.${unitKey}.many`
    );
    return t('timestamp.rel.ago').replace('{value}', String(value)).replace('{unit}', unit);
  }
  return englishRel;
}

export function localizeTimestampError(message: string, t: TranslateFn): string {
  switch (message) {
    case 'Enter a Unix timestamp.':
      return t('timestamp.error.enterTs');
    case 'Timestamp must be a valid number (for example, 1735689600).':
      return t('timestamp.error.invalidTs');
    case 'Timestamp is out of range.':
      return t('timestamp.error.tsRange');
    case 'Timestamp is outside JavaScript Date range (±275,760 years).':
      return t('timestamp.error.jsDateRange');
    case 'Choose or enter a date and time.':
      return t('timestamp.error.enterDate');
    case 'Could not parse that date/time string.':
      return t('timestamp.error.parseDate');
    case 'Use format YYYY-MM-DD HH:mm:ss (or pick from the date control).':
      return t('timestamp.error.dateFormat');
    case 'Date or time values are out of range.':
      return t('timestamp.error.dateValuesRange');
    case 'That calendar date does not exist.':
      return t('timestamp.error.dateNotExist');
    case 'Could not convert that date to a timestamp.':
      return t('timestamp.error.convertDate');
    default:
      return message;
  }
}
