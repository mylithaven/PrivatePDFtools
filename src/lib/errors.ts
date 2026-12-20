export type ToolkitErrorCode =
  | 'INVALID_FILE'
  | 'CORRUPTED_PDF'
  | 'ENCRYPTED_PDF'
  | 'WRONG_PASSWORD'
  | 'FILE_TOO_LARGE'
  | 'UNSUPPORTED_FORMAT'
  | 'UNKNOWN';

const FRIENDLY_MESSAGES: Record<ToolkitErrorCode, string> = {
  INVALID_FILE: 'This file could not be read. Please choose a valid file and try again.',
  CORRUPTED_PDF: 'This PDF appears to be damaged or unreadable. Try another copy of the file.',
  ENCRYPTED_PDF: 'This PDF is password-protected. Enter the password to unlock it.',
  WRONG_PASSWORD: 'Incorrect password. Please try again.',
  FILE_TOO_LARGE: 'This file is too large to process safely in your browser. Try a smaller file.',
  UNSUPPORTED_FORMAT: 'This file format is not supported by this tool.',
  UNKNOWN: 'Something went wrong while processing your file. Please try again.',
};

export class ToolkitError extends Error {
  readonly code: ToolkitErrorCode;
  readonly friendlyMessage: string;
  readonly cause?: unknown;

  constructor(code: ToolkitErrorCode, customMessage?: string, cause?: unknown) {
    const friendlyMessage = customMessage ?? FRIENDLY_MESSAGES[code];
    super(friendlyMessage);
    this.name = 'ToolkitError';
    this.code = code;
    this.friendlyMessage = friendlyMessage;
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

export function getFriendlyErrorMessage(error: unknown): string {
  return normalizeError(error).friendlyMessage;
}

export function isPasswordRequiredError(error: unknown): boolean {
  const code = normalizeError(error).code;
  return code === 'ENCRYPTED_PDF' || code === 'WRONG_PASSWORD';
}

export function isWrongPasswordError(error: unknown): boolean {
  return normalizeError(error).code === 'WRONG_PASSWORD';
}
