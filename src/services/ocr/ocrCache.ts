import { ToolkitError } from '../../lib/errors';
import {
  getOcrOfflineAssets,
  OCR_CACHE_NAME,
  type OcrCacheProgressMeta,
  type OcrLanguage,
} from './ocrConfig';

export async function areOcrAssetsCached(language: OcrLanguage = 'eng'): Promise<boolean> {
  if (typeof window === 'undefined' || !('caches' in window)) {
    return false;
  }
  try {
    const hasCache = await caches.has(OCR_CACHE_NAME);
    if (!hasCache) return false;
    const cache = await caches.open(OCR_CACHE_NAME);
    for (const url of getOcrOfflineAssets(language)) {
      const match = await cache.match(url);
      if (!match) return false;
    }
    return true;
  } catch {
    return false;
  }
}

export async function cacheOcrAssetsOffline(
  languageOrProgress?:
    | OcrLanguage
    | ((progress: number, message: string, meta?: OcrCacheProgressMeta) => void),
  maybeProgress?: (progress: number, message: string, meta?: OcrCacheProgressMeta) => void
): Promise<void> {
  const language: OcrLanguage =
    typeof languageOrProgress === 'string' ? languageOrProgress : 'eng';
  const onProgress =
    typeof languageOrProgress === 'function' ? languageOrProgress : maybeProgress;

  if (typeof window === 'undefined' || !('caches' in window)) {
    throw new ToolkitError('UNKNOWN', 'Cache API is not available in this browser context.');
  }

  const cache = await caches.open(OCR_CACHE_NAME);
  const assets = getOcrOfflineAssets(language);
  const total = assets.length;

  for (let i = 0; i < total; i++) {
    const url = assets[i];
    const filename = url.split('/').pop() ?? url;
    const basePct = Math.round((i / total) * 100);
    onProgress?.(basePct, `Caching ${filename} (${i + 1}/${total})…`, {
      phase: 'caching',
      filename,
      index: i + 1,
      total,
    });

    const existing = await cache.match(url);
    if (existing) {
      continue;
    }

    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) {
      throw new ToolkitError(
        'UNKNOWN',
        `Failed to download ${filename} (HTTP ${response.status}).`
      );
    }

    await cache.put(url, response.clone());
    onProgress?.(Math.round(((i + 1) / total) * 100), `Cached ${filename} (${i + 1}/${total})`, {
      phase: 'cached',
      filename,
      index: i + 1,
      total,
    });
  }

  onProgress?.(100, 'Ready offline', {
    phase: 'ready',
    index: total,
    total,
  });
}
