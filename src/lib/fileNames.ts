export interface GetBaseNameOptions {
  /** Fallback name returned when the stripped name is empty. Defaults to `'file'`. */
  fallback?: string;
  /** Strip a specific extension (e.g. `'.pdf'` or `'.docx'`, case-insensitive) instead of the last `.*`. */
  extension?: string;
  /** Remove characters invalid in filenames (`<>:"/\|?*` and control characters). Defaults to `false`. */
  sanitize?: boolean;
}

const INVALID_FILENAME_CHARS_RE = /[<>:"/\\|?*\x00-\x1f]/g;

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
 * Builds a safe download filename from a user-edited base name while keeping the
 * automatic filename's extension fixed. Falls back to `automaticFilename` if the
 * sanitised base name is empty or reserved (`.` / `..`).
 */
export function buildEditableDownloadFilename(
  editedBase: string,
  automaticFilename: string
): string {
  const { extension } = splitFilenameParts(automaticFilename);
  const cleaned = editedBase.replace(INVALID_FILENAME_CHARS_RE, '').trim();
  const base = extension
    ? getBaseName(cleaned, { extension, sanitize: true, fallback: '' })
    : cleaned;

  if (!base || base === '.' || base === '..') {
    return automaticFilename;
  }

  return `${base}${extension}`;
}
