import type { FileKind } from './fileKinds';
import { TOOL_ROUTE_META, type ToolInputMode, type ToolRouteMeta } from '../routeMeta';

export type SmartMatchGroupName = 'Popular' | 'Edit' | 'Convert' | 'Secure' | 'Other';
export type SmartToolBucket = Exclude<SmartMatchGroupName, 'Popular'>;

export const SMART_MATCH_GROUPS_ORDER: readonly SmartMatchGroupName[] = [
  'Popular',
  'Edit',
  'Convert',
  'Secure',
  'Other',
];

export const DEFAULT_POPULAR_LIMIT = 6;

export interface SmartMatchedTool {
  tool: ToolRouteMeta;
  group: SmartToolBucket;
  /** True when the tool accepts only one file at a time (inputMode === 'single'). */
  singleFileOnly: boolean;
  /** Kinds from the dropped files that this tool supports. */
  matchedKinds: FileKind[];
  /** True when the tool supports every unique kind in the input batch. */
  acceptsAllKinds: boolean;
}

export interface SmartMatchGroup {
  name: SmartMatchGroupName;
  tools: SmartMatchedTool[];
}

export interface SmartMatchResult {
  kinds: FileKind[];
  count: number;
  totalMatches: number;
  groups: SmartMatchGroup[];
  byGroup: Record<SmartMatchGroupName, SmartMatchedTool[]>;
}

export interface MatchToolsOptions {
  tools?: readonly ToolRouteMeta[];
  popularLimit?: number;
}

function classifyToolBucket(tool: ToolRouteMeta): SmartToolBucket {
  if (tool.path === '/utilities/zip-editor') {
    return 'Edit';
  }
  switch (tool.group) {
    case 'Organize':
    case 'Edit':
    case 'Optimize':
    case 'Compress & Resize':
      return 'Edit';
    case 'Convert':
    case 'To PDF':
    case 'From PDF':
      return 'Convert';
    case 'Secure':
    case 'Privacy':
    case 'Privacy Tools':
      return 'Secure';
    case 'Utilities':
    case 'Developer Tools':
    case 'QR Tools':
    default:
      return 'Other';
  }
}

function inputModeScore(mode: ToolInputMode, count: number): number {
  if (count >= 3) {
    if (mode === 'multiple') return 3;
    if (mode === 'two') return 2;
    return 1;
  }
  if (count === 2) {
    if (mode === 'two') return 3;
    if (mode === 'multiple') return 2;
    return 1;
  }
  if (mode === 'single') return 3;
  if (mode === 'multiple') return 2;
  return 1;
}

function createEmptyResult(kinds: FileKind[], count: number): SmartMatchResult {
  const byGroup: Record<SmartMatchGroupName, SmartMatchedTool[]> = {
    Popular: [],
    Edit: [],
    Convert: [],
    Secure: [],
    Other: [],
  };
  return {
    kinds,
    count,
    totalMatches: 0,
    groups: SMART_MATCH_GROUPS_ORDER.map((name) => ({ name, tools: byGroup[name] })),
    byGroup,
  };
}

interface RankedCandidate {
  entry: SmartMatchedTool;
  rank: number;
  index: number;
  specificAcceptCount: number;
}

function compareCandidates(a: RankedCandidate, b: RankedCandidate, count: number): number {
  if (a.rank !== b.rank) {
    return a.rank - b.rank;
  }
  if (a.entry.matchedKinds.length !== b.entry.matchedKinds.length) {
    return b.entry.matchedKinds.length - a.entry.matchedKinds.length;
  }
  if (a.specificAcceptCount !== b.specificAcceptCount) {
    return a.specificAcceptCount - b.specificAcceptCount;
  }
  const modeDiff =
    inputModeScore(b.entry.tool.inputMode, count) -
    inputModeScore(a.entry.tool.inputMode, count);
  if (modeDiff !== 0) {
    return modeDiff;
  }
  return a.index - b.index;
}

/**
 * Matches tools from route metadata for the detected file kinds and file count,
 * grouping results into Popular, Edit, Convert, Secure, and Other.
 */
export function matchTools(
  kinds: readonly FileKind[],
  count: number,
  options: MatchToolsOptions = {}
): SmartMatchResult {
  const safeCount = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
  const uniqueKinds: FileKind[] = [];
  const kindSet = new Set<FileKind>();
  for (const kind of kinds) {
    if (!kindSet.has(kind)) {
      kindSet.add(kind);
      uniqueKinds.push(kind);
    }
  }

  if (safeCount === 0 || uniqueKinds.length === 0) {
    return createEmptyResult(uniqueKinds, safeCount);
  }

  const sourceTools = options.tools ?? TOOL_ROUTE_META;
  const popularLimit = Math.max(
    0,
    Math.floor(options.popularLimit ?? DEFAULT_POPULAR_LIMIT)
  );

  const candidates: RankedCandidate[] = [];

  for (let index = 0; index < sourceTools.length; index += 1) {
    const tool = sourceTools[index];
    if (tool.accepts.length === 0 || tool.inputMode === 'text') {
      continue;
    }
    if (tool.minFiles !== undefined && safeCount < tool.minFiles) {
      continue;
    }

    const matchedKinds = uniqueKinds.filter((kind) => tool.accepts.includes(kind));
    if (matchedKinds.length === 0) {
      continue;
    }

    const entry: SmartMatchedTool = {
      tool,
      group: classifyToolBucket(tool),
      singleFileOnly: tool.inputMode === 'single',
      matchedKinds,
      acceptsAllKinds: matchedKinds.length === uniqueKinds.length,
    };

    candidates.push({
      entry,
      rank: tool.smartDropRank ?? Number.POSITIVE_INFINITY,
      index,
      specificAcceptCount: tool.accepts.length,
    });
  }

  const sorted = [...candidates].sort((a, b) => compareCandidates(a, b, safeCount));

  const byGroup: Record<SmartMatchGroupName, SmartMatchedTool[]> = {
    Popular: [],
    Edit: [],
    Convert: [],
    Secure: [],
    Other: [],
  };

  for (const candidate of sorted) {
    if (candidate.entry.tool.smartDropRank !== undefined && byGroup.Popular.length < popularLimit) {
      byGroup.Popular.push(candidate.entry);
    }
    byGroup[candidate.entry.group].push(candidate.entry);
  }

  return {
    kinds: uniqueKinds,
    count: safeCount,
    totalMatches: sorted.length,
    groups: SMART_MATCH_GROUPS_ORDER.map((name) => ({ name, tools: byGroup[name] })),
    byGroup,
  };
}
