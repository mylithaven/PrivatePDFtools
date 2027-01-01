import type { FileLikeInput } from '../../lib/fileKinds';
import type { ImageDimensions } from '../../lib/imageDimensions';
import {
  DEFAULT_POPULAR_LIMIT,
  type SmartMatchResult,
  type SmartMatchedTool,
} from '../../lib/smartMatch';
import type { SmartDropHint, SmartDropHintKind } from './smartDropHints';

export const DEFAULT_HINT_PROMOTION_LIMIT = 2;

const HINT_PROMOTION_PRIORITY: readonly SmartDropHintKind[] = [
  'locked-file',
  'locked-pdf',
  'scanned-pdf',
  'gps-photo',
  'heic-image',
  'invalid-json',
  'eml-auth',
  'csv-table',
  'qr-image',
  'tall-screenshot',
  'small-square-icon',
  'large-dimensions',
  'image-ocr',
  'large-pdf',
  'large-image',
];

export interface PromoteHintMatchedToolsOptions {
  promotionLimit?: number;
  popularLimit?: number;
}

/**
 * Promotes up to 2 tools targeted by active hints affecting `displayedFiles`
 * to the front of `Popular` (even if those tools have no static smartDropRank).
 * Returns `matchResult` unchanged when no promotion applies.
 */
export function promoteHintMatchedTools<T extends FileLikeInput = File>(
  matchResult: SmartMatchResult,
  hints: ReadonlyArray<SmartDropHint<T>>,
  displayedFiles: readonly T[],
  options: PromoteHintMatchedToolsOptions = {}
): SmartMatchResult {
  if (hints.length === 0 || displayedFiles.length === 0 || matchResult.totalMatches === 0) {
    return matchResult;
  }

  const promotionLimit = Math.max(
    0,
    Math.floor(options.promotionLimit ?? DEFAULT_HINT_PROMOTION_LIMIT)
  );
  const popularLimit = Math.max(
    0,
    Math.floor(options.popularLimit ?? DEFAULT_POPULAR_LIMIT)
  );
  if (promotionLimit === 0 || popularLimit === 0) {
    return matchResult;
  }

  const displayedSet = new Set<T>(displayedFiles);
  const byPath = new Map<string, SmartMatchedTool>();
  for (const group of matchResult.groups) {
    if (group.name === 'Popular') continue;
    for (const entry of group.tools) {
      if (!byPath.has(entry.tool.path)) {
        byPath.set(entry.tool.path, entry);
      }
    }
  }

  const hintsById = new Map<SmartDropHintKind, SmartDropHint<T>>();
  for (const hint of hints) {
    hintsById.set(hint.id, hint);
  }

  const promoted: SmartMatchedTool[] = [];
  const promotedPaths = new Set<string>();

  for (const hintId of HINT_PROMOTION_PRIORITY) {
    if (promoted.length >= promotionLimit || promoted.length >= popularLimit) break;
    const hint = hintsById.get(hintId);
    if (!hint || !hint.targetPath) continue;
    if (promotedPaths.has(hint.targetPath)) continue;

    const affectsDisplayed = hint.matchedFiles.some((file) => displayedSet.has(file));
    if (!affectsDisplayed) continue;

    const candidate = byPath.get(hint.targetPath);
    if (!candidate) continue;

    promoted.push(candidate);
    promotedPaths.add(hint.targetPath);
  }

  if (promoted.length === 0) {
    return matchResult;
  }

  const existingPopular = matchResult.byGroup.Popular;
  const alreadyTopMatch =
    promoted.length <= existingPopular.length &&
    promoted.every((item, idx) => existingPopular[idx]?.tool.path === item.tool.path);
  if (alreadyTopMatch) {
    return matchResult;
  }

  const nextPopular: SmartMatchedTool[] = [...promoted];
  for (const item of existingPopular) {
    if (nextPopular.length >= popularLimit) break;
    if (!promotedPaths.has(item.tool.path)) {
      nextPopular.push(item);
    }
  }

  const nextByGroup = {
    ...matchResult.byGroup,
    Popular: nextPopular,
  };

  return {
    ...matchResult,
    byGroup: nextByGroup,
    groups: matchResult.groups.map((group) =>
      group.name === 'Popular' ? { name: 'Popular', tools: nextPopular } : group
    ),
  };
}

const MULTI_PAGE_HIGHLIGHT_PATHS = ['/pdf/watermark', '/pdf/bookmarks'] as const;

/**
 * Adjusts PDF `Popular` and `Edit` rankings using inspected PDF page counts:
 * - Demotes `/pdf/split` out of `Popular` (to end of `Edit`) when every displayed PDF is 1 page.
 * - Highlights Page Numbers (`/pdf/watermark`) and PDF Bookmarks (`/pdf/bookmarks`) inside
 *   `Popular` for multi-page PDF batches while preserving `/pdf/merge` / top 2 positions.
 */
export function applyPdfPageCountRanking<T extends FileLikeInput = File>(
  matchResult: SmartMatchResult,
  displayedFiles: readonly T[],
  pdfPageCounts: ReadonlyMap<T, number>,
  options: { popularLimit?: number } = {}
): SmartMatchResult {
  if (
    displayedFiles.length === 0 ||
    pdfPageCounts.size === 0 ||
    !matchResult.kinds.includes('pdf') ||
    matchResult.totalMatches === 0
  ) {
    return matchResult;
  }

  const popularLimit = Math.max(
    0,
    Math.floor(options.popularLimit ?? DEFAULT_POPULAR_LIMIT)
  );
  if (popularLimit === 0) return matchResult;

  const knownCounts: number[] = [];
  for (const file of displayedFiles) {
    const count = pdfPageCounts.get(file);
    if (typeof count === 'number' && Number.isFinite(count) && count > 0) {
      knownCounts.push(count);
    }
  }
  if (knownCounts.length === 0) return matchResult;

  const allSinglePage =
    knownCounts.length === displayedFiles.length && knownCounts.every((c) => c === 1);
  const maxPages = Math.max(...knownCounts);
  const hasMultiPagePdf = maxPages >= 2;

  if (!allSinglePage && !hasMultiPagePdf) {
    return matchResult;
  }

  const byPath = new Map<string, SmartMatchedTool>();
  for (const group of matchResult.groups) {
    if (group.name === 'Popular') continue;
    for (const item of group.tools) {
      if (!byPath.has(item.tool.path)) {
        byPath.set(item.tool.path, item);
      }
    }
  }

  let nextPopular = [...matchResult.byGroup.Popular];
  let nextEdit = matchResult.byGroup.Edit;
  let changed = false;

  if (allSinglePage) {
    const filtered = nextPopular.filter((item) => item.tool.path !== '/pdf/split');
    if (filtered.length !== nextPopular.length) {
      changed = true;
      nextPopular = filtered;
      // Backfill the vacated Popular slot with the next highest-ranked eligible PDF tool
      const inPopular = new Set(nextPopular.map((item) => item.tool.path));
      const replacement = Array.from(byPath.values())
        .filter(
          (item) =>
            item.tool.path !== '/pdf/split' &&
            typeof item.tool.smartDropRank === 'number' &&
            !inPopular.has(item.tool.path)
        )
        .sort((a, b) => (a.tool.smartDropRank ?? Infinity) - (b.tool.smartDropRank ?? Infinity))[0];
      if (replacement && nextPopular.length < popularLimit) {
        nextPopular.push(replacement);
      }
    }
    const splitIdx = nextEdit.findIndex((item) => item.tool.path === '/pdf/split');
    if (splitIdx !== -1 && splitIdx !== nextEdit.length - 1) {
      changed = true;
      const splitEntry = nextEdit[splitIdx];
      nextEdit = [...nextEdit.slice(0, splitIdx), ...nextEdit.slice(splitIdx + 1), splitEntry];
    }
  }

  if (hasMultiPagePdf) {
    const highlightEntries = MULTI_PAGE_HIGHLIGHT_PATHS.map((path) => byPath.get(path)).filter(
      (item): item is SmartMatchedTool => Boolean(item)
    );
    if (highlightEntries.length > 0) {
      const highlightPaths = new Set(highlightEntries.map((item) => item.tool.path));
      const remaining = nextPopular.filter((item) => !highlightPaths.has(item.tool.path));
      const headCount = Math.min(2, remaining.length);
      const merged = [
        ...remaining.slice(0, headCount),
        ...highlightEntries,
        ...remaining.slice(headCount),
      ].slice(0, popularLimit);
      const isDifferent =
        merged.length !== nextPopular.length ||
        merged.some((item, idx) => item.tool.path !== nextPopular[idx]?.tool.path);
      if (isDifferent) {
        changed = true;
        nextPopular = merged;
      }
    }
  }

  if (!changed) {
    return matchResult;
  }

  const nextByGroup = {
    ...matchResult.byGroup,
    Popular: nextPopular,
    Edit: nextEdit,
  };

  return {
    ...matchResult,
    byGroup: nextByGroup,
    groups: matchResult.groups.map((group) => {
      if (group.name === 'Popular') return { name: 'Popular', tools: nextPopular };
      if (group.name === 'Edit') return { name: 'Edit', tools: nextEdit };
      return group;
    }),
  };
}

const MATCHING_RATIO_TOLERANCE = 0.15;

function haveMatchingAspectRatio(a: ImageDimensions, b: ImageDimensions): boolean {
  if (a.width <= 0 || a.height <= 0 || b.width <= 0 || b.height <= 0) return false;
  const r1 = a.width / a.height;
  const r2 = b.width / b.height;
  const diff = Math.abs(r1 - r2) / Math.max(r1, r2);
  return diff <= MATCHING_RATIO_TOLERANCE;
}

/**
 * Boosts `/image/id-card-merger` to `Popular` #1 when exactly 2 images are shown
 * and their aspect ratios match within 15% (e.g., front and back photos of an ID card),
 * skipping square icon pairs (`<= 512 px`). Urgent hints promoted afterward still take #1-#2.
 */
export function applyImageGeometryRanking<T extends FileLikeInput = File>(
  matchResult: SmartMatchResult,
  displayedFiles: readonly T[],
  imageDimensions: ReadonlyMap<T, ImageDimensions>,
  options: { popularLimit?: number } = {}
): SmartMatchResult {
  if (
    displayedFiles.length !== 2 ||
    imageDimensions.size < 2 ||
    !matchResult.kinds.includes('image') ||
    matchResult.totalMatches === 0
  ) {
    return matchResult;
  }

  const d1 = imageDimensions.get(displayedFiles[0]);
  const d2 = imageDimensions.get(displayedFiles[1]);
  if (!d1 || !d2 || !haveMatchingAspectRatio(d1, d2)) {
    return matchResult;
  }

  // Two tiny square icons (<= 512px) belong with Favicon Generator rather than ID Card Merger
  const bothSmallSquares =
    Math.max(d1.width, d1.height) <= 512 &&
    Math.max(d2.width, d2.height) <= 512 &&
    Math.min(d1.width, d1.height) / Math.max(d1.width, d1.height) >= 0.85 &&
    Math.min(d2.width, d2.height) / Math.max(d2.width, d2.height) >= 0.85;
  if (bothSmallSquares) {
    return matchResult;
  }

  const popularLimit = Math.max(
    0,
    Math.floor(options.popularLimit ?? DEFAULT_POPULAR_LIMIT)
  );
  if (popularLimit === 0) return matchResult;

  const currentPopular = matchResult.byGroup.Popular;
  if (currentPopular[0]?.tool.path === '/image/id-card-merger') {
    return matchResult;
  }

  let mergerEntry = currentPopular.find((item) => item.tool.path === '/image/id-card-merger');
  if (!mergerEntry) {
    for (const group of matchResult.groups) {
      if (group.name === 'Popular') continue;
      mergerEntry = group.tools.find((item) => item.tool.path === '/image/id-card-merger');
      if (mergerEntry) break;
    }
  }
  if (!mergerEntry) return matchResult;

  const nextPopular = [
    mergerEntry,
    ...currentPopular.filter((item) => item.tool.path !== '/image/id-card-merger'),
  ].slice(0, popularLimit);

  const nextByGroup = {
    ...matchResult.byGroup,
    Popular: nextPopular,
  };

  return {
    ...matchResult,
    byGroup: nextByGroup,
    groups: matchResult.groups.map((group) =>
      group.name === 'Popular' ? { name: 'Popular', tools: nextPopular } : group
    ),
  };
}
