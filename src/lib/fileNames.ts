export interface GetBaseNameOptions {
  /** Fallback name returned when the stripped name is empty. Defaults to `'file'`. */
  fallback?: string;
  /** Strip a specific extension (e.g. `'.pdf'` or `'.docx'`, case-insensitive) instead of the last `.*`. */
  extension?: string;
  /** Remove characters invalid in filenames (`<>:"/\|?*` and control characters). Defaults to `false`. */
  sanitize?: boolean;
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
    base = base.replace(/[<>:"/\\|?*\x00-\x1f]/g, '').trim();
  }

  return base || fallback;
}
