import { matchZipGlob, normalizeZipGlob } from '../../../lib/zipPaths';
import type { ZipEntryInfo } from '../../../services/zipEditService';

export const ZIP_EDITOR_WARNING_BYTES = 300 * 1024 * 1024;
export const TOP_LARGEST_COUNT = 10;

export interface ZipTreeNode {
  type: 'folder' | 'file';
  path: string;
  name: string;
  size: number;
  compressedSize: number;
  fileCount: number;
  allFilePaths: string[];
  children: ZipTreeNode[];
  entry?: ZipEntryInfo;
}

export interface SelectedSavings {
  selectedCount: number;
  selectedBytes: number;
  selectedCompressedBytes: number;
}

export interface PatternSelectResult {
  paths: string[];
  error: string | null;
}

export type FolderCheckState = 'checked' | 'indeterminate' | 'unchecked';

interface MutableFolder {
  path: string;
  name: string;
  folders: Map<string, MutableFolder>;
  files: ZipEntryInfo[];
}

function finalizeFolder(folder: MutableFolder): ZipTreeNode {
  const folderChildren = Array.from(folder.folders.values())
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(finalizeFolder);

  const fileChildren: ZipTreeNode[] = [...folder.files]
    .sort((a, b) => {
      const aName = a.path.split('/').pop() ?? a.path;
      const bName = b.path.split('/').pop() ?? b.path;
      return aName.localeCompare(bName);
    })
    .map((entry) => ({
      type: 'file',
      path: entry.path,
      name: entry.path.split('/').pop() ?? entry.path,
      size: entry.size,
      compressedSize: entry.compressedSize,
      fileCount: 1,
      allFilePaths: [entry.path],
      children: [],
      entry,
    }));

  const children = [...folderChildren, ...fileChildren];
  let size = 0;
  let compressedSize = 0;
  let fileCount = 0;
  const allFilePaths: string[] = [];

  for (const child of children) {
    size += child.size;
    compressedSize += child.compressedSize;
    fileCount += child.fileCount;
    for (const p of child.allFilePaths) {
      allFilePaths.push(p);
    }
  }

  return {
    type: 'folder',
    path: folder.path,
    name: folder.name,
    size,
    compressedSize,
    fileCount,
    allFilePaths,
    children,
  };
}

function ensureFolder(root: MutableFolder, segments: readonly string[]): MutableFolder {
  let current = root;
  let prefix = '';

  for (const segment of segments) {
    prefix = `${prefix}${segment}/`;
    let next = current.folders.get(segment);
    if (!next) {
      next = {
        path: prefix,
        name: segment,
        folders: new Map(),
        files: [],
      };
      current.folders.set(segment, next);
    }
    current = next;
  }

  return current;
}

/**
 * Builds a sorted folder tree (folders first, then files alphabetically) from flat ZIP entries.
 * Creates implicit ancestor folders even when the archive omits directory entries.
 */
export function buildZipTree(entries: readonly ZipEntryInfo[]): ZipTreeNode[] {
  const root: MutableFolder = {
    path: '',
    name: '',
    folders: new Map(),
    files: [],
  };

  for (const entry of entries) {
    if (entry.isFolder) {
      const segments = entry.path.replace(/\/+$/, '').split('/').filter(Boolean);
      if (segments.length > 0) {
        ensureFolder(root, segments);
      }
      continue;
    }

    const parts = entry.path.split('/').filter(Boolean);
    if (parts.length === 0) continue;
    const folderSegments = parts.slice(0, -1);
    const parent = folderSegments.length > 0 ? ensureFolder(root, folderSegments) : root;
    parent.files.push(entry);
  }

  return finalizeFolder(root).children;
}

/**
 * Filters a tree by case-insensitive substring match against file names or full paths,
 * preserving ancestor folders for every matched item.
 */
export function filterZipTree(
  nodes: readonly ZipTreeNode[],
  rawQuery: string
): ZipTreeNode[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [...nodes];

  const filtered: ZipTreeNode[] = [];

  for (const node of nodes) {
    if (node.type === 'file') {
      if (
        node.name.toLowerCase().includes(query) ||
        node.path.toLowerCase().includes(query)
      ) {
        filtered.push(node);
      }
      continue;
    }

    const matchedChildren = filterZipTree(node.children, query);
    const folderMatches =
      node.name.toLowerCase().includes(query) ||
      node.path.toLowerCase().includes(query);

    if (matchedChildren.length > 0) {
      filtered.push({ ...node, children: matchedChildren });
    } else if (folderMatches) {
      filtered.push(node);
    }
  }

  return filtered;
}

export function collectFolderPaths(nodes: readonly ZipTreeNode[]): string[] {
  const out: string[] = [];
  const visit = (list: readonly ZipTreeNode[]) => {
    for (const node of list) {
      if (node.type === 'folder') {
        out.push(node.path);
        visit(node.children);
      }
    }
  };
  visit(nodes);
  return out;
}

export function getFolderCheckState(
  node: ZipTreeNode,
  selectedPaths: ReadonlySet<string>
): FolderCheckState {
  if (node.allFilePaths.length === 0) {
    return selectedPaths.has(node.path) ? 'checked' : 'unchecked';
  }
  let selectedCount = 0;
  for (const path of node.allFilePaths) {
    if (selectedPaths.has(path)) selectedCount += 1;
  }
  if (selectedCount === 0) return 'unchecked';
  if (selectedCount === node.allFilePaths.length) return 'checked';
  return 'indeterminate';
}

export function selectLargerThanBytes(
  entries: readonly ZipEntryInfo[],
  thresholdBytes: number
): string[] {
  if (!Number.isFinite(thresholdBytes) || thresholdBytes < 0) return [];
  return entries
    .filter((entry) => !entry.isFolder && entry.size > thresholdBytes)
    .map((entry) => entry.path);
}

export function selectByPattern(
  entries: readonly ZipEntryInfo[],
  rawPattern: string
): PatternSelectResult {
  const trimmed = rawPattern.trim();
  if (!trimmed) {
    return { paths: [], error: 'Enter a pattern such as *.log or temp/.' };
  }

  let pattern: string;
  try {
    pattern = normalizeZipGlob(trimmed);
  } catch (err) {
    return {
      paths: [],
      error: err instanceof Error ? err.message : 'Pattern is not valid.',
    };
  }

  const paths = entries
    .filter(
      (entry) =>
        !entry.isFolder &&
        matchZipGlob(entry.path, pattern, { caseInsensitive: true })
    )
    .map((entry) => entry.path);

  return { paths, error: null };
}

export function selectTopNLargest(
  entries: readonly ZipEntryInfo[],
  count: number = TOP_LARGEST_COUNT
): string[] {
  if (count <= 0) return [];
  return entries
    .filter((entry) => !entry.isFolder)
    .sort((a, b) => b.size - a.size || a.path.localeCompare(b.path))
    .slice(0, count)
    .map((entry) => entry.path);
}

export function computeSelectedSavings(
  entries: readonly ZipEntryInfo[],
  selectedPaths: ReadonlySet<string>
): SelectedSavings {
  let selectedCount = 0;
  let selectedBytes = 0;
  let selectedCompressedBytes = 0;

  for (const entry of entries) {
    if (entry.isFolder || !selectedPaths.has(entry.path)) continue;
    selectedCount += 1;
    selectedBytes += entry.size;
    selectedCompressedBytes += entry.compressedSize;
  }

  return { selectedCount, selectedBytes, selectedCompressedBytes };
}
