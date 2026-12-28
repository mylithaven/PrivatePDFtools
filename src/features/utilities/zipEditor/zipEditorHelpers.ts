import { ToolkitError } from '../../../lib/errors';
import type { ZipEditSession, ZipEntryInfo } from '../../../services/zipEditService';
import type { ZipTreeNode } from './zipTree';

export interface RemovedSnapshotItem {
  entry: ZipEntryInfo;
  data?: Uint8Array;
}

export type CompressionChoice = 0 | 3 | 6 | 9;

export const COMPRESSION_OPTIONS: ReadonlyArray<{
  value: CompressionChoice;
  labelKey:
    | 'zipEditor.compStore'
    | 'zipEditor.compFast'
    | 'zipEditor.compBalanced'
    | 'zipEditor.compSmallest';
}> = [
  { value: 0, labelKey: 'zipEditor.compStore' },
  { value: 3, labelKey: 'zipEditor.compFast' },
  { value: 6, labelKey: 'zipEditor.compBalanced' },
  { value: 9, labelKey: 'zipEditor.compSmallest' },
];

export function mapOpenArchiveErrorKey(
  err: unknown
): 'zipEditor.encryptedError' | 'zipEditor.unsafeArchivePathError' | 'zipEditor.openError' {
  const rawMsg = err instanceof Error ? err.message : '';
  const lower = rawMsg.toLowerCase();
  if (
    (err instanceof ToolkitError && err.code === 'UNSUPPORTED_FORMAT') ||
    lower.includes('encrypted') ||
    lower.includes('password')
  ) {
    return 'zipEditor.encryptedError';
  }
  if (lower.includes('unsafe file path')) {
    return 'zipEditor.unsafeArchivePathError';
  }
  return 'zipEditor.openError';
}

export function mapExportProgressKey(
  message: string
): 'zipEditor.progressCreating' | 'zipEditor.progressReady' | 'zipEditor.progressPreparing' {
  if (message.includes('Creating')) return 'zipEditor.progressCreating';
  if (message.includes('ready')) return 'zipEditor.progressReady';
  return 'zipEditor.progressPreparing';
}

export function toggleKeyInSet(prev: Set<string>, key: string): Set<string> {
  const next = new Set(prev);
  if (next.has(key)) {
    next.delete(key);
  } else {
    next.add(key);
  }
  return next;
}

export function toggleFolderSelectionInSet(prev: Set<string>, node: ZipTreeNode): Set<string> {
  const next = new Set(prev);
  const targets = node.allFilePaths;
  if (targets.length === 0) {
    if (next.has(node.path)) next.delete(node.path);
    else next.add(node.path);
    return next;
  }
  const allSelected = targets.every((p) => next.has(p));
  for (const path of targets) {
    if (allSelected) next.delete(path);
    else next.add(path);
  }
  return next;
}

export function expandParentFoldersInSet(prev: Set<string>, paths: readonly string[]): Set<string> {
  const next = new Set(prev);
  for (const path of paths) {
    const parts = path.split('/').filter(Boolean);
    let prefix = '';
    for (let i = 0; i < parts.length - 1; i += 1) {
      prefix = `${prefix}${parts[i]}/`;
      next.add(prefix);
    }
  }
  return next;
}

export async function captureRemovedSnapshot(
  session: ZipEditSession,
  targets: readonly string[]
): Promise<RemovedSnapshotItem[]> {
  const snapshot: RemovedSnapshotItem[] = [];
  for (const path of targets) {
    const entry = session.entriesByPath.get(path);
    if (!entry) continue;
    if (entry.isFolder) {
      snapshot.push({ entry: { ...entry } });
    } else {
      const zipObj = session.zip.file(path);
      const data = zipObj ? await zipObj.async('uint8array') : undefined;
      snapshot.push({ entry: { ...entry }, data });
    }
  }
  return snapshot;
}

export function restoreRemovedSnapshot(
  session: ZipEditSession,
  batch: readonly RemovedSnapshotItem[]
): void {
  for (const item of batch) {
    if (item.entry.isFolder) {
      session.zip.folder(item.entry.path);
    } else if (item.data) {
      session.zip.file(item.entry.path, item.data, { date: item.entry.date });
    }
    session.entriesByPath.set(item.entry.path, item.entry);
  }
}
