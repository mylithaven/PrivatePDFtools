import {
  clampFilenameBase,
  MAX_OUTPUT_FILENAME_BASE_LENGTH,
} from '../../../lib/fileNames';

export type BarcodeFormat = 'CODE128' | 'EAN13';

export interface ValidationState {
  valid: boolean;
  normalizedValue: string;
  error: string | null;
  statusNote: string | null;
  suggestedValue: string | null;
}

export function computeEan13CheckDigit(first12: string): number {
  let sum = 0;
  for (let i = 0; i < 12; i += 1) {
    const digit = Number(first12[i]);
    sum += i % 2 === 0 ? digit : digit * 3;
  }
  return (10 - (sum % 10)) % 10;
}

export function sanitizeFilenamePart(value: string): string {
  const cleaned = value.trim().replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '');
  const clamped = clampFilenameBase(cleaned, MAX_OUTPUT_FILENAME_BASE_LENGTH).replace(/-+$/, '');
  return clamped || 'barcode';
}

export function getBarcodeBaseFilename(format: BarcodeFormat, rawValue: string): string {
  return `${format.toLowerCase()}-${sanitizeFilenamePart(rawValue)}`;
}

export function validateBarcodeInput(format: BarcodeFormat, raw: string): ValidationState {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      normalizedValue: '',
      error: null,
      statusNote: null,
      suggestedValue: null,
    };
  }

  if (format === 'CODE128') {
    for (let i = 0; i < trimmed.length; i += 1) {
      if (trimmed.charCodeAt(i) > 127) {
        return {
          valid: false,
          normalizedValue: '',
          error: 'Code 128 supports standard ASCII characters (letters, numbers, and basic symbols) only.',
          statusNote: null,
          suggestedValue: null,
        };
      }
    }
    return {
      valid: true,
      normalizedValue: trimmed,
      error: null,
      statusNote: null,
      suggestedValue: null,
    };
  }

  // EAN-13 validation
  const compact = trimmed.replace(/\s+/g, '');
  if (!/^\d+$/.test(compact)) {
    return {
      valid: false,
      normalizedValue: '',
      error: 'EAN-13 accepts digits (0–9) only.',
      statusNote: null,
      suggestedValue: null,
    };
  }

  if (compact.length === 12) {
    const expected = computeEan13CheckDigit(compact);
    return {
      valid: false,
      normalizedValue: '',
      error: `Enter all 13 digits (check digit for these 12 digits is ${expected}).`,
      statusNote: null,
      suggestedValue: `${compact}${expected}`,
    };
  }

  if (compact.length !== 13) {
    return {
      valid: false,
      normalizedValue: '',
      error: `EAN-13 requires exactly 13 digits (currently ${compact.length}).`,
      statusNote: null,
      suggestedValue: null,
    };
  }

  const expected = computeEan13CheckDigit(compact.slice(0, 12));
  const actual = Number(compact[12]);
  if (actual !== expected) {
    return {
      valid: false,
      normalizedValue: '',
      error: `Invalid EAN-13 check digit. Expected ${expected}, got ${actual}.`,
      statusNote: null,
      suggestedValue: `${compact.slice(0, 12)}${expected}`,
    };
  }

  return {
    valid: true,
    normalizedValue: compact,
    error: null,
    statusNote: `Valid EAN-13 check digit (${expected}).`,
    suggestedValue: null,
  };
}
