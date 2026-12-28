import type { TranslationKey } from '../../i18n';
import type { Locale } from '../../i18n/seo';
import type { FileKind } from '../../lib/fileKinds';
import { getLocalizedToolSummary } from '../../lib/hubSeo';
import type { SmartMatchGroup, SmartMatchGroupName } from '../../lib/smartMatch';
import { EXTRA_TOOL_KEYWORDS } from '../../lib/toolSearchKeywords';
import { LOCALIZED_EXTRA_TOOL_KEYWORDS } from '../../lib/toolSearchLocalizedKeywords';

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

export function filterMatchGroupsByQuery(
  groups: readonly SmartMatchGroup[],
  query: string,
  locale: Locale
): SmartMatchGroup[] {
  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  if (tokens.length === 0) {
    return groups.filter((group) => group.tools.length > 0);
  }

  return groups
    .map((group) => {
      const filteredTools = group.tools.filter((entry) => {
        const { tool } = entry;
        const localized = getLocalizedToolSummary(tool, locale);
        const haystack = [
          localized.title,
          localized.description,
          tool.title,
          tool.description,
          tool.group,
          ...tool.keywords,
          ...(EXTRA_TOOL_KEYWORDS[tool.path] ?? []),
          ...(LOCALIZED_EXTRA_TOOL_KEYWORDS[tool.path] ?? []),
        ]
          .join(' ')
          .toLowerCase();

        return tokens.every((token) => haystack.includes(token));
      });

      return {
        name: group.name,
        tools: filteredTools,
      };
    })
    .filter((group) => group.tools.length > 0);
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
