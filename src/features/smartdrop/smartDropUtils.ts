import type { TranslationKey } from '../../i18n';
import { FILE_KINDS_ORDER, type FileKind, type GroupedFileKinds } from '../../lib/fileKinds';
import { formatFileSize } from '../../lib/format';
import { checkFileSizeLimits, type FileSizeWarning } from '../../lib/limits';

export const MAX_SMART_DROP_FILES = 100;

export interface WebkitEntryLike {
  isFile: boolean;
  isDirectory: boolean;
  name?: string;
}

export interface WebkitFileEntryLike extends WebkitEntryLike {
  isFile: true;
  file: (success: (file: File) => void, error?: (err: unknown) => void) => void;
}

export interface WebkitDirectoryReaderLike {
  readEntries: (
    success: (entries: WebkitEntryLike[]) => void,
    error?: (err: unknown) => void
  ) => void;
}

export interface WebkitDirectoryEntryLike extends WebkitEntryLike {
  isDirectory: true;
  createReader: () => WebkitDirectoryReaderLike;
}

export interface DataTransferItemWithEntry {
  kind?: string;
  getAsFile?: () => File | null;
  webkitGetAsEntry?: () => WebkitEntryLike | null;
}

export interface DataTransferLike {
  files?: FileList | readonly File[] | null;
  items?: ArrayLike<DataTransferItemWithEntry> | null;
  types?: ArrayLike<string> | null;
}

export interface FileCapResult {
  nextFiles: File[];
  skippedCount: number;
}

export function applyFileCountCap(
  existing: readonly File[],
  incoming: readonly File[],
  maxFiles: number = MAX_SMART_DROP_FILES
): FileCapResult {
  if (incoming.length === 0) {
    return { nextFiles: existing.slice(0, maxFiles), skippedCount: 0 };
  }

  const remaining = Math.max(0, maxFiles - existing.length);
  const accepted = incoming.slice(0, remaining);
  const skippedCount = incoming.length - accepted.length;

  return {
    nextFiles: [...existing.slice(0, maxFiles), ...accepted],
    skippedCount,
  };
}

function readFileEntry(entry: WebkitFileEntryLike): Promise<File | null> {
  return new Promise((resolve) => {
    entry.file(
      (file) => resolve(file),
      () => resolve(null)
    );
  });
}

function readDirectoryBatch(reader: WebkitDirectoryReaderLike): Promise<WebkitEntryLike[]> {
  return new Promise((resolve, reject) => {
    reader.readEntries(
      (entries) => resolve(entries),
      (err) => reject(err)
    );
  });
}

async function readAllDirectoryEntries(
  dirEntry: WebkitDirectoryEntryLike
): Promise<WebkitEntryLike[]> {
  const reader = dirEntry.createReader();
  const collected: WebkitEntryLike[] = [];

  // Chromium returns at most 100 entries per readEntries() call until an empty array.
  while (true) {
    const batch = await readDirectoryBatch(reader);
    if (batch.length === 0) break;
    collected.push(...batch);
  }

  return collected;
}

async function collectFilesFromEntry(entry: WebkitEntryLike): Promise<File[]> {
  if (entry.isFile) {
    const file = await readFileEntry(entry as WebkitFileEntryLike);
    return file ? [file] : [];
  }

  if (entry.isDirectory) {
    const children = await readAllDirectoryEntries(entry as WebkitDirectoryEntryLike);
    const nested = await Promise.all(children.map((child) => collectFilesFromEntry(child)));
    return nested.flat();
  }

  return [];
}

export async function readDroppedDataTransferFiles(
  dataTransfer: DataTransferLike | null | undefined
): Promise<File[]> {
  if (!dataTransfer) return [];

  // Extract synchronous entry handles before yielding to microtasks because browsers
  // clear DataTransferItemList once the synchronous event handler returns.
  const entries: WebkitEntryLike[] = [];
  if (dataTransfer.items) {
    for (let i = 0; i < dataTransfer.items.length; i += 1) {
      const item = dataTransfer.items[i];
      if (!item || (item.kind && item.kind !== 'file')) continue;
      const entry = item.webkitGetAsEntry?.() ?? null;
      if (entry) {
        entries.push(entry);
      }
    }
  }

  if (entries.length > 0) {
    const results = await Promise.all(entries.map((entry) => collectFilesFromEntry(entry)));
    return results.flat();
  }

  return dataTransfer.files ? Array.from(dataTransfer.files) : [];
}

export function readClipboardFiles(
  clipboardData: Pick<DataTransferLike, 'files' | 'items'> | null | undefined
): File[] {
  if (!clipboardData) return [];

  if (clipboardData.files && clipboardData.files.length > 0) {
    return Array.from(clipboardData.files);
  }

  if (!clipboardData.items) return [];

  const pasted: File[] = [];
  for (let i = 0; i < clipboardData.items.length; i += 1) {
    const item = clipboardData.items[i];
    if (item && item.kind === 'file' && typeof item.getAsFile === 'function') {
      const file = item.getAsFile();
      if (file) pasted.push(file);
    }
  }
  return pasted;
}

export function hasDraggedFiles(
  dataTransfer: Pick<DataTransferLike, 'types' | 'items'> | null | undefined
): boolean {
  if (!dataTransfer) return false;
  if (dataTransfer.types) {
    for (let i = 0; i < dataTransfer.types.length; i += 1) {
      if (dataTransfer.types[i] === 'Files') {
        return true;
      }
    }
  }
  if (dataTransfer.items) {
    for (let i = 0; i < dataTransfer.items.length; i += 1) {
      if (dataTransfer.items[i]?.kind === 'file') {
        return true;
      }
    }
  }
  return false;
}

export interface TextInputTargetLike {
  tagName?: string;
  isContentEditable?: boolean;
  getAttribute?: (name: string) => string | null;
}

export function isTextInputFocused(target: EventTarget | TextInputTargetLike | null): boolean {
  if (!target || typeof target !== 'object') return false;
  const el = target as TextInputTargetLike;
  if (el.isContentEditable) return true;
  const tag = typeof el.tagName === 'string' ? el.tagName.toUpperCase() : '';
  if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (tag === 'INPUT') {
    const inputType = (el.getAttribute?.('type') ?? 'text').toLowerCase();
    return inputType !== 'file' && inputType !== 'button' && inputType !== 'submit';
  }
  return false;
}

const KIND_CHIP_KEY_MAP: Record<FileKind, TranslationKey> = {
  pdf: 'smartDrop.kind.pdf',
  image: 'smartDrop.kind.image',
  zip: 'smartDrop.kind.zip',
  docx: 'smartDrop.kind.docx',
  xlsx: 'smartDrop.kind.xlsx',
  pptx: 'smartDrop.kind.pptx',
  text: 'smartDrop.kind.text',
  audio: 'smartDrop.kind.audio',
  video: 'smartDrop.kind.video',
  unknown: 'smartDrop.kind.unknown',
};

const KIND_SUMMARY_KEY_MAP: Record<
  FileKind,
  { one: TranslationKey; many: TranslationKey }
> = {
  pdf: { one: 'smartDrop.summary.pdf.one', many: 'smartDrop.summary.pdf.many' },
  image: { one: 'smartDrop.summary.image.one', many: 'smartDrop.summary.image.many' },
  zip: { one: 'smartDrop.summary.zip.one', many: 'smartDrop.summary.zip.many' },
  docx: { one: 'smartDrop.summary.docx.one', many: 'smartDrop.summary.docx.many' },
  xlsx: { one: 'smartDrop.summary.xlsx.one', many: 'smartDrop.summary.xlsx.many' },
  pptx: { one: 'smartDrop.summary.pptx.one', many: 'smartDrop.summary.pptx.many' },
  text: { one: 'smartDrop.summary.text.one', many: 'smartDrop.summary.text.many' },
  audio: { one: 'smartDrop.summary.audio.one', many: 'smartDrop.summary.audio.many' },
  video: { one: 'smartDrop.summary.video.one', many: 'smartDrop.summary.video.many' },
  unknown: { one: 'smartDrop.summary.unknown.one', many: 'smartDrop.summary.unknown.many' },
};

export function getFileKindLabel(
  kind: FileKind,
  t: (key: TranslationKey) => string
): string {
  return t(KIND_CHIP_KEY_MAP[kind]);
}

export function formatKindSummary(
  grouped: GroupedFileKinds<File>,
  t: (key: TranslationKey) => string
): string {
  if (grouped.groups.length === 0) return '';

  return grouped.groups
    .map((group) => {
      const keys = KIND_SUMMARY_KEY_MAP[group.kind];
      const noun = t(group.count === 1 ? keys.one : keys.many);
      return `${group.count} ${noun}`;
    })
    .join(', ');
}

export function formatKindCounts(
  countsByKind: Readonly<Record<FileKind, number>>,
  t: (key: TranslationKey) => string
): string {
  const parts: string[] = [];
  for (const kind of FILE_KINDS_ORDER) {
    const count = countsByKind[kind];
    if (!count || count <= 0) continue;
    const keys = KIND_SUMMARY_KEY_MAP[kind];
    const noun = t(count === 1 ? keys.one : keys.many);
    parts.push(`${count} ${noun}`);
  }
  return parts.join(', ');
}

export function formatSmartDropSizeWarning(
  files: File[],
  t: (key: TranslationKey) => string
): { warning: FileSizeWarning; message: string } | null {
  const warning = checkFileSizeLimits(files);
  if (!warning) return null;

  const parts: string[] = [];
  if (warning.oversizedFiles.length === 1) {
    const file = warning.oversizedFiles[0];
    parts.push(
      t('smartDrop.warning.largeSingleFile')
        .replace('{name}', file.name)
        .replace('{size}', formatFileSize(file.size))
    );
  } else if (warning.oversizedFiles.length > 1) {
    parts.push(
      t('smartDrop.warning.largeMultipleFiles').replace(
        '{count}',
        String(warning.oversizedFiles.length)
      )
    );
  }

  if (warning.exceedsTotal) {
    parts.push(
      t('smartDrop.warning.largeTotal').replace('{size}', formatFileSize(warning.totalBytes))
    );
  }

  parts.push(t('smartDrop.warning.largeMemoryNote'));

  return {
    warning,
    message: parts.join(' '),
  };
}
