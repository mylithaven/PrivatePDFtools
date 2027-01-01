import type { TranslationKey } from '../../i18n';
import type { Locale } from '../../i18n/seo';
import type { FileKind, FileLikeInput, FileSubtype, GroupedFileKinds } from '../../lib/fileKinds';
import { getLocalizedToolSummary } from '../../lib/hubSeo';
import {
  matchTools,
  type SmartMatchGroup,
  type SmartMatchGroupName,
  type SmartMatchResult,
  type SmartMatchedTool,
} from '../../lib/smartMatch';
import {
  expandTokenWithSynonyms,
  getFuzzyBestDistance,
  getTokens,
  normalizeText,
  splitWords,
  withUnitSpacingVariants,
} from '../../lib/toolSearchHelpers';
import { EXTRA_TOOL_KEYWORDS } from '../../lib/toolSearchKeywords';
import { LOCALIZED_EXTRA_TOOL_KEYWORDS } from '../../lib/toolSearchLocalizedKeywords';
import { TOOL_ROUTE_META } from '../../routeMeta';

const GROUP_TRANSLATION_KEYS: Record<SmartMatchGroupName, TranslationKey> = {
  Popular: 'toolPicker.group.Popular',
  Edit: 'toolPicker.group.Edit',
  Convert: 'toolPicker.group.Convert',
  Secure: 'toolPicker.group.Secure',
  Other: 'toolPicker.group.Other',
};

const UNSUPPORTED_KIND_MESSAGE_KEYS: Partial<Record<FileKind, TranslationKey>> = {
  pptx: 'toolPicker.unsupported.pptx',
  video: 'toolPicker.unsupported.video',
  audio: 'toolPicker.unsupported.audio',
  xlsx: 'toolPicker.unsupported.xlsx',
  unknown: 'toolPicker.unsupported.unknown',
};

const EDIT_DISTANCE_MIN_TOKEN_LEN = 5;

export function getSmartMatchGroupLabel(
  group: SmartMatchGroupName,
  t: (key: TranslationKey) => string
): string {
  return t(GROUP_TRANSLATION_KEYS[group]);
}

export function getUnsupportedKindMessageKey(kind: FileKind): TranslationKey | null {
  return UNSUPPORTED_KIND_MESSAGE_KEYS[kind] ?? null;
}

export function getKindTabLabel(
  kind: FileKind,
  count: number,
  t: (key: TranslationKey) => string
): string {
  switch (kind) {
    case 'pdf':
      return t('toolPicker.tab.pdf');
    case 'image':
      return t(count === 1 ? 'toolPicker.tab.image.one' : 'toolPicker.tab.image.many');
    case 'zip':
      return t('toolPicker.tab.zip');
    case 'docx':
      return t('toolPicker.tab.docx');
    case 'xlsx':
      return t('toolPicker.tab.xlsx');
    case 'pptx':
      return t('toolPicker.tab.pptx');
    case 'text':
      return t('toolPicker.tab.text');
    case 'audio':
      return t('toolPicker.tab.audio');
    case 'video':
      return t('toolPicker.tab.video');
    case 'unknown':
    default:
      return t('toolPicker.tab.unknown');
  }
}

/**
 * Matches a search query against tool or quick-action terms using:
 * 1) Localized + everyday synonym expansion (`shrink` -> `compress`, `append` -> `merge`)
 * 2) Normalized substring matching
 * 3) Edit-distance-1 fallback for tokens of 5+ characters (`comprss`, `roate`, `encrpt`)
 */
export function doesQueryMatchTerms(query: string, parts: readonly string[]): boolean {
  const tokens = getTokens(query);
  if (tokens.length === 0) return true;

  const rawJoined = parts.join(' ').toLowerCase();
  const normalizedHaystack = withUnitSpacingVariants(rawJoined);
  const haystackWords = splitWords(normalizedHaystack);

  return tokens.every((token) => {
    const variants = expandTokenWithSynonyms(token);
    for (const variant of variants) {
      if (rawJoined.includes(variant) || normalizedHaystack.includes(normalizeText(variant))) {
        return true;
      }
    }
    if (token.length >= EDIT_DISTANCE_MIN_TOKEN_LEN) {
      return getFuzzyBestDistance(token, haystackWords, 1) !== null;
    }
    return false;
  });
}

export function filterMatchGroupsByQuery(
  groups: readonly SmartMatchGroup[],
  query: string,
  locale: Locale
): SmartMatchGroup[] {
  const tokens = getTokens(query);

  if (tokens.length === 0) {
    return groups.filter((group) => group.tools.length > 0);
  }

  return groups
    .map((group) => {
      const filteredTools = group.tools.filter((entry) => {
        const { tool } = entry;
        const localized = getLocalizedToolSummary(tool, locale);
        return doesQueryMatchTerms(query, [
          localized.title,
          localized.description,
          tool.title,
          tool.description,
          tool.group,
          ...tool.keywords,
          ...(EXTRA_TOOL_KEYWORDS[tool.path] ?? []),
          ...(LOCALIZED_EXTRA_TOOL_KEYWORDS[tool.path] ?? []),
        ]);
      });

      return {
        name: group.name,
        tools: filteredTools,
      };
    })
    .filter((group) => group.tools.length > 0);
}

/**
 * Matches tools across all dropped file kinds while checking `minFiles` per
 * supported kind so multi-type batches don't surface 2-PDF tools for 1 PDF + 2 images.
 */
export function buildCrossKindMatchResult<T extends FileLikeInput>(
  grouped: GroupedFileKinds<T>,
  options: { popularLimit?: number } = {}
): SmartMatchResult {
  const kinds = grouped.groups.map((g) => g.kind);
  const countByKind = new Map<FileKind, number>(grouped.groups.map((g) => [g.kind, g.count]));
  const totalFiles = grouped.groups.reduce((sum, g) => sum + g.count, 0);

  const subtypeSet = new Set<FileSubtype>();
  for (const group of grouped.groups) {
    for (const entry of group.files) {
      if (entry.result.subtype) subtypeSet.add(entry.result.subtype);
    }
  }

  const eligibleTools = TOOL_ROUTE_META.filter((tool) => {
    if (tool.minFiles === undefined) return true;
    const eligibleCount = tool.accepts.reduce(
      (sum, kind) => sum + (countByKind.get(kind) ?? 0),
      0
    );
    return eligibleCount >= tool.minFiles;
  });

  return matchTools(kinds, totalFiles, {
    tools: eligibleTools,
    popularLimit: options.popularLimit,
    subtypes: Array.from(subtypeSet),
  });
}

/**
 * Resolves the exact dropped files compatible with `item` (used when
 * cross-type search opens a tool for a kind outside the active tab).
 */
export function getMatchingFilesForTool(
  item: SmartMatchedTool,
  grouped: GroupedFileKinds<File> | null,
  fallbackFiles: readonly File[]
): File[] {
  if (!grouped) return [...fallbackFiles];
  const accepted = new Set<FileKind>(item.matchedKinds);
  const matched: File[] = [];
  for (const group of grouped.groups) {
    if (!accepted.has(group.kind)) continue;
    for (const entry of group.files) {
      matched.push(entry.file);
    }
  }
  return matched.length > 0 ? matched : [...fallbackFiles];
}

export function buildHandoffFilesForTool(
  filesOfKind: readonly File[],
  singleFileOnly: boolean,
  chosenFile?: File
): File[] {
  if (filesOfKind.length === 0) return [];
  if (singleFileOnly && filesOfKind.length > 1) {
    return chosenFile ? [chosenFile] : [filesOfKind[0]];
  }
  return [...filesOfKind];
}
