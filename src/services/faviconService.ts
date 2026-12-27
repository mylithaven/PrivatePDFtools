import { t } from '../i18n/runtime';
import { ToolkitError } from '../lib/errors';
import { createZipBlob, type ZipEntry } from './zipService';

export type FaviconFitMode = 'contain' | 'cover';

export interface FaviconOptions {
  fit: FaviconFitMode;
  /** Solid hex color or 'transparent' */
  background: string;
  /** Padding percentage (0..25) applied in contain mode */
  paddingPercent: number;
  /** Corner radius percentage (0..50) */
  borderRadiusPercent: number;
}

export interface FaviconSpec {
  size: number;
  filename: string;
  label: string;
}

export const FAVICON_SPECS: readonly FaviconSpec[] = [
  { size: 16, filename: 'favicon-16x16.png', label: 'Browser tab (16×16)' },
  { size: 32, filename: 'favicon-32x32.png', label: 'Browser tab HiDPI (32×32)' },
  { size: 180, filename: 'apple-touch-icon.png', label: 'Apple touch icon (180×180)' },
  { size: 192, filename: 'icon-192.png', label: 'Android / PWA (192×192)' },
  { size: 512, filename: 'icon-512.png', label: 'App splash / PWA (512×512)' },
];

export const FAVICON_HTML_SNIPPET = `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
<link rel="icon" type="image/png" sizes="512x512" href="/icon-512.png" />`;

export interface GeneratedFaviconItem {
  size: number;
  filename: string;
  label: string;
  blob: Blob;
  previewUrl: string;
}

export interface FaviconPackResult {
  icons: GeneratedFaviconItem[];
  zipBlob: Blob;
  zipName: string;
  htmlSnippet: string;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  radius: number
): void {
  const r = Math.max(0, Math.min(radius, width / 2, height / 2));
  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.lineTo(width - r, 0);
  ctx.quadraticCurveTo(width, 0, width, r);
  ctx.lineTo(width, height - r);
  ctx.quadraticCurveTo(width, height, width - r, height);
  ctx.lineTo(r, height);
  ctx.quadraticCurveTo(0, height, 0, height - r);
  ctx.lineTo(0, r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.closePath();
}

/**
 * Step-down resize preserves sharpness for tiny 16x16 and 32x32 icons.
 */
function createResizedSquareSource(
  sourceImage: HTMLImageElement,
  targetSize: number,
  options: FaviconOptions
): HTMLCanvasElement {
  const srcW = sourceImage.naturalWidth;
  const srcH = sourceImage.naturalHeight;
  if (srcW < 1 || srcH < 1) {
    throw new ToolkitError('INVALID_FILE', t('favicon.errorInvalidDimensions'));
  }

  // Render high-res master square first so rounding & cropping stay crisp
  const masterSize = Math.max(targetSize, Math.min(1024, Math.max(targetSize * 4, 512)));
  const master = document.createElement('canvas');
  master.width = masterSize;
  master.height = masterSize;
  const mctx = master.getContext('2d');
  if (!mctx) {
    master.width = 0;
    throw new ToolkitError('UNKNOWN', t('favicon.errorCanvasInit'));
  }

  mctx.clearRect(0, 0, masterSize, masterSize);

  const radiusPx = masterSize * (Math.max(0, Math.min(50, options.borderRadiusPercent)) / 100);
  if (radiusPx > 0) {
    drawRoundedRectPath(mctx, masterSize, masterSize, radiusPx);
    mctx.clip();
  }

  if (options.background && options.background !== 'transparent') {
    mctx.fillStyle = options.background;
    mctx.fillRect(0, 0, masterSize, masterSize);
  }

  mctx.imageSmoothingEnabled = true;
  mctx.imageSmoothingQuality = 'high';

  if (options.fit === 'cover') {
    const scale = Math.max(masterSize / srcW, masterSize / srcH);
    const drawW = srcW * scale;
    const drawH = srcH * scale;
    const dx = (masterSize - drawW) / 2;
    const dy = (masterSize - drawH) / 2;
    mctx.drawImage(sourceImage, dx, dy, drawW, drawH);
  } else {
    const padPx = masterSize * (Math.max(0, Math.min(25, options.paddingPercent)) / 100);
    const avail = Math.max(1, masterSize - padPx * 2);
    const scale = Math.min(avail / srcW, avail / srcH);
    const drawW = srcW * scale;
    const drawH = srcH * scale;
    const dx = (masterSize - drawW) / 2;
    const dy = (masterSize - drawH) / 2;
    mctx.drawImage(sourceImage, dx, dy, drawW, drawH);
  }

  // Halve step-by-step down to targetSize for sharper downsampling
  let current = master;
  let currentSize = masterSize;
  while (currentSize / 2 >= targetSize) {
    const nextSize = Math.max(targetSize, Math.round(currentSize / 2));
    const stepCanvas = document.createElement('canvas');
    stepCanvas.width = nextSize;
    stepCanvas.height = nextSize;
    const sctx = stepCanvas.getContext('2d');
    if (!sctx) {
      stepCanvas.width = 0;
      break;
    }
    sctx.imageSmoothingEnabled = true;
    sctx.imageSmoothingQuality = 'high';
    sctx.drawImage(current, 0, 0, currentSize, currentSize, 0, 0, nextSize, nextSize);
    current.width = 0;
    current = stepCanvas;
    currentSize = nextSize;
  }

  if (currentSize !== targetSize) {
    const finalCanvas = document.createElement('canvas');
    finalCanvas.width = targetSize;
    finalCanvas.height = targetSize;
    const fctx = finalCanvas.getContext('2d');
    if (!fctx) {
      finalCanvas.width = 0;
      current.width = 0;
      throw new ToolkitError('UNKNOWN', t('favicon.errorCanvasFinalize'));
    }
    fctx.imageSmoothingEnabled = true;
    fctx.imageSmoothingQuality = 'high';
    fctx.drawImage(current, 0, 0, currentSize, currentSize, 0, 0, targetSize, targetSize);
    current.width = 0;
    return finalCanvas;
  }

  return current;
}

export function renderFaviconPreview(
  targetCanvas: HTMLCanvasElement,
  sourceImage: HTMLImageElement,
  size: number,
  options: FaviconOptions
): void {
  const rendered = createResizedSquareSource(sourceImage, size, options);
  try {
    if (targetCanvas.width !== size) targetCanvas.width = size;
    if (targetCanvas.height !== size) targetCanvas.height = size;
    const ctx = targetCanvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(rendered, 0, 0);
  } finally {
    rendered.width = 0;
  }
}

export async function generateFaviconPack(
  sourceImage: HTMLImageElement,
  options: FaviconOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<FaviconPackResult> {
  const icons: GeneratedFaviconItem[] = [];
  const entries: ZipEntry[] = [];

  for (let i = 0; i < FAVICON_SPECS.length; i += 1) {
    const spec = FAVICON_SPECS[i];
    const pct = Math.round(((i + 0.5) / FAVICON_SPECS.length) * 80);
    onProgress?.(pct, t('favicon.statusRendering').replace('{filename}', spec.filename));

    const canvas = createResizedSquareSource(sourceImage, spec.size, options);
    try {
      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) =>
            b
              ? resolve(b)
              : reject(
                  new ToolkitError(
                    'UNKNOWN',
                    t('favicon.errorEncode').replace('{filename}', spec.filename)
                  )
                ),
          'image/png'
        );
      });
      entries.push({ name: spec.filename, blob });
      icons.push({
        size: spec.size,
        filename: spec.filename,
        label: spec.label,
        blob,
        previewUrl: URL.createObjectURL(blob),
      });
    } finally {
      canvas.width = 0;
    }
  }

  const zipBlob = await createZipBlob(entries, (pct) => {
    onProgress?.(pct, t('favicon.statusCreatingZip'));
  });
  onProgress?.(100, t('favicon.statusReady'));

  return {
    icons,
    zipBlob,
    zipName: 'favicons.zip',
    htmlSnippet: FAVICON_HTML_SNIPPET,
  };
}
