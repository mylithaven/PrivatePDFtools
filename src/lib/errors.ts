import type { TranslationKey } from '../i18n/en';
import { t } from '../i18n/runtime.ts';
import type { Locale } from '../i18n/seo';

export type ToolkitErrorCode =
  | 'INVALID_FILE'
  | 'CORRUPTED_PDF'
  | 'ENCRYPTED_PDF'
  | 'WRONG_PASSWORD'
  | 'FILE_TOO_LARGE'
  | 'UNSUPPORTED_FORMAT'
  | 'UNKNOWN';

const ERROR_MESSAGE_KEYS: Record<ToolkitErrorCode, TranslationKey> = {
  INVALID_FILE: 'error.invalidFile',
  CORRUPTED_PDF: 'error.corruptedPdf',
  ENCRYPTED_PDF: 'error.encryptedPdf',
  WRONG_PASSWORD: 'error.wrongPassword',
  FILE_TOO_LARGE: 'error.fileTooLarge',
  UNSUPPORTED_FORMAT: 'error.unsupportedFormat',
  UNKNOWN: 'error.unknown',
};

export class ToolkitError extends Error {
  readonly code: ToolkitErrorCode;
  readonly friendlyMessage: string;
  readonly hasCustomMessage: boolean;
  readonly cause?: unknown;

  constructor(code: ToolkitErrorCode, customMessage?: string, cause?: unknown) {
    const friendlyMessage = customMessage ?? t(ERROR_MESSAGE_KEYS[code]);
    super(friendlyMessage);
    this.name = 'ToolkitError';
    this.code = code;
    this.friendlyMessage = friendlyMessage;
    this.hasCustomMessage = customMessage !== undefined;
    this.cause = cause;
  }
}

export function normalizeError(error: unknown): ToolkitError {
  if (error instanceof ToolkitError) {
    return error;
  }

  const rawName =
    error && typeof error === 'object' && 'name' in error
      ? String((error as { name: unknown }).name)
      : '';
  const rawCode =
    error && typeof error === 'object' && 'code' in error
      ? Number((error as { code: unknown }).code)
      : NaN;
  const rawMessage =
    error instanceof Error
      ? error.message
      : typeof error === 'string'
        ? error
        : '';

  const haystack = `${rawName} ${rawMessage}`.toLowerCase();

  if (rawName === 'PasswordException' || haystack.includes('incorrect password')) {
    if (rawCode === 2 || haystack.includes('incorrect password') || haystack.includes('wrong password')) {
      return new ToolkitError('WRONG_PASSWORD', undefined, error);
    }
    return new ToolkitError('ENCRYPTED_PDF', undefined, error);
  }

  if (
    haystack.includes('password') ||
    haystack.includes('encrypted') ||
    rawName === 'EncryptedPDFError'
  ) {
    return new ToolkitError('ENCRYPTED_PDF', undefined, error);
  }

  if (
    haystack.includes('invalidpdf') ||
    haystack.includes('invalid pdf') ||
    haystack.includes('no pdf header') ||
    haystack.includes('failed to parse pdf') ||
    haystack.includes('bad xref') ||
    haystack.includes('formaterror')
  ) {
    return new ToolkitError('CORRUPTED_PDF', undefined, error);
  }

  if (
    haystack.includes('too large') ||
    haystack.includes('out of memory') ||
    haystack.includes('allocation failed') ||
    haystack.includes('array buffer allocation') ||
    haystack.includes('rangeerror')
  ) {
    return new ToolkitError('FILE_TOO_LARGE', undefined, error);
  }

  if (
    haystack.includes('unsupported') ||
    haystack.includes('not supported') ||
    haystack.includes('mime') ||
    haystack.includes('invalid image') ||
    haystack.includes('could not decode')
  ) {
    return new ToolkitError('UNSUPPORTED_FORMAT', undefined, error);
  }

  if (
    haystack.includes('not readable') ||
    haystack.includes('invalid file') ||
    haystack.includes('empty file') ||
    haystack.includes('no file')
  ) {
    return new ToolkitError('INVALID_FILE', undefined, error);
  }

  return new ToolkitError('UNKNOWN', undefined, error);
}

export function getFriendlyErrorMessage(error: unknown, locale?: Locale): string {
  const normalized = normalizeError(error);
  if (normalized.hasCustomMessage) {
    return normalized.friendlyMessage;
  }
  return t(ERROR_MESSAGE_KEYS[normalized.code], locale);
}

export function isPasswordRequiredError(error: unknown): boolean {
  const code = normalizeError(error).code;
  return code === 'ENCRYPTED_PDF' || code === 'WRONG_PASSWORD';
}

export function isWrongPasswordError(error: unknown): boolean {
  return normalizeError(error).code === 'WRONG_PASSWORD';
}
