export interface GetBaseNameOptions {
  /** Fallback name returned when the stripped name is empty. Defaults to `'file'`. */
  fallback?: string;
  /** Strip a specific extension (e.g. `'.pdf'` or `'.docx'`, case-insensitive) instead of the last `.*`. */
  extension?: string;
  /** Remove characters invalid in filenames (`<>:"/\|?*` and control characters). Defaults to `false`. */
  sanitize?: boolean;
}

export const MAX_OUTPUT_FILENAME_BASE_LENGTH = 60;

export const INVALID_FILENAME_CHARS_RE = /[<>:"/\\|?*\x00-\x1f]/g;

export interface FilenameParts {
  base: string;
  extension: string;
}

export function getBaseName(filename: string, options: GetBaseNameOptions = {}): string {
  const { fallback = 'file', extension, sanitize = false } = options;

  let base: string;
  if (extension) {
    const escaped = extension.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`${escaped}$`, 'i');
    base = filename.replace(regex, '').trim();
  } else {
    const dotIndex = filename.lastIndexOf('.');
    base = (dotIndex > 0 ? filename.slice(0, dotIndex) : filename).trim();
  }

  if (sanitize) {
    base = base.replace(INVALID_FILENAME_CHARS_RE, '').trim();
  }

  return base || fallback;
}

/**
 * Splits a filename into its editable base name and fixed extension (including the leading dot).
 * Dotfiles without another extension (e.g. `.gitignore`) keep an empty extension.
 */
export function splitFilenameParts(filename: string): FilenameParts {
  const trimmed = filename.trim();
  const dotIndex = trimmed.lastIndexOf('.');
  if (dotIndex > 0 && dotIndex < trimmed.length - 1) {
    const extension = trimmed.slice(dotIndex);
    return {
      base: getBaseName(trimmed, { extension, fallback: '' }),
      extension,
    };
  }
  return {
    base: trimmed,
    extension: '',
  };
}

/**
 * Sanitises a filename base name, clamps it to `maxLength` characters (by Unicode
 * code point so surrogate pairs are never split), and trims trailing dots/spaces.
 */
export function clampFilenameBase(
  base: string,
  maxLength = MAX_OUTPUT_FILENAME_BASE_LENGTH
): string {
  const safeMax = Math.max(0, Math.floor(maxLength));
  const cleaned = base.replace(INVALID_FILENAME_CHARS_RE, '').trim();
  const clamped =
    safeMax === 0 ? '' : Array.from(cleaned).slice(0, safeMax).join('');
  return clamped.replace(/[. ]+$/, '');
}

/**
 * Builds a safe download filename from a user-edited base name while keeping the
 * automatic filename's extension fixed and clamping the base to 60 characters.
 * Falls back to `automaticFilename` if the sanitised base name is empty or reserved (`.` / `..`).
 */
export function buildEditableDownloadFilename(
  editedBase: string,
  automaticFilename: string
): string {
  const { extension } = splitFilenameParts(automaticFilename);
  const cleaned = editedBase.replace(INVALID_FILENAME_CHARS_RE, '').trim();
  const withoutExt = extension
    ? getBaseName(cleaned, { extension, sanitize: true, fallback: '' })
    : cleaned;
  const base = clampFilenameBase(withoutExt, MAX_OUTPUT_FILENAME_BASE_LENGTH);

  if (!base || base === '.' || base === '..') {
    return automaticFilename;
  }

  return `${base}${extension}`;
}
