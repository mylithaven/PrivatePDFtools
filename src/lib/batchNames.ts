import { getBaseName, splitFilenameParts } from './fileNames';

export type OutputFilenameBuilder = (inputName: string, index: number) => string;

/**
 * Builds an output filename by keeping the safe base name, appending `suffix`,
 * and applying either an explicit extension or the input's existing extension.
 */
export function buildSuffixedFilename(
  inputName: string,
  suffix: string,
  extension?: string,
  fallback = 'file'
): string {
  const safeExt = extension ? (extension.startsWith('.') ? extension : `.${extension}`) : '';
  const base = getBaseName(inputName, {
    fallback,
    sanitize: true,
  });
  const resolvedExt = safeExt || splitFilenameParts(inputName.trim()).extension;
  return `${base}${suffix}${resolvedExt}`;
}

/**
 * Ensures every generated output filename in a batch is unique (case-insensitively),
 * appending `-2`, `-3`, ... before the extension when collisions occur.
 */
export function dedupeOutputFilenames(
  inputNames: readonly string[],
  buildName: OutputFilenameBuilder
): string[] {
  const used = new Map<string, number>();

  return inputNames.map((rawName, idx) => {
    const candidate = buildName(rawName, idx).trim() || `file-${idx + 1}`;
    const key = candidate.toLowerCase();
    const seen = used.get(key) ?? 0;

    if (seen === 0) {
      used.set(key, 1);
      return candidate;
    }

    const { base, extension } = splitFilenameParts(candidate);
    let suffix = seen + 1;
    let unique = `${base}-${suffix}${extension}`;
    while (used.has(unique.toLowerCase())) {
      suffix += 1;
      unique = `${base}-${suffix}${extension}`;
    }
    used.set(key, suffix);
    used.set(unique.toLowerCase(), 1);
    return unique;
  });
}
