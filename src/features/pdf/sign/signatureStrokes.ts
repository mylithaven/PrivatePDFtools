import type { TranslationKey } from '../../../i18n';
import { randomIdSuffix } from '../../../lib/random';
import type { SignInkColor } from '../../../services/signPdfService';

export interface StrokePoint {
  x: number;
  y: number;
}

export interface SignatureStroke {
  points: StrokePoint[];
  color: string;
  width: number;
}

export const INK_OPTIONS: Array<{ id: SignInkColor; labelKey: TranslationKey }> = [
  { id: 'black', labelKey: 'signPdf.ink.black' },
  { id: 'blue', labelKey: 'signPdf.ink.blue' },
  { id: 'red', labelKey: 'signPdf.ink.red' },
  { id: 'gray', labelKey: 'signPdf.ink.gray' },
];

export const STROKE_WIDTHS: Array<{ value: number; labelKey: TranslationKey }> = [
  { value: 2, labelKey: 'signPdf.stroke.thin' },
  { value: 3.5, labelKey: 'signPdf.stroke.medium' },
  { value: 5.5, labelKey: 'signPdf.stroke.bold' },
];

export function createSignItemId(prefix: string): string {
  return `${prefix}-${Date.now()}-${randomIdSuffix(6)}`;
}

export function formatTodayDate(): string {
  const now = new Date();
  return now.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function renderStrokesToCanvas(
  canvas: HTMLCanvasElement,
  strokes: SignatureStroke[],
  activeStroke: SignatureStroke | null
) {
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  const rect = canvas.getBoundingClientRect();
  const cssW = Math.max(1, Math.round(rect.width));
  const cssH = Math.max(1, Math.round(rect.height));

  if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, cssW, cssH);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const drawOne = (stroke: SignatureStroke) => {
    if (stroke.points.length === 0) return;
    ctx.strokeStyle = stroke.color;
    ctx.fillStyle = stroke.color;
    ctx.lineWidth = stroke.width;

    if (stroke.points.length === 1) {
      const p = stroke.points[0];
      ctx.beginPath();
      ctx.arc(p.x * cssW, p.y * cssH, stroke.width / 2, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    ctx.beginPath();
    ctx.moveTo(stroke.points[0].x * cssW, stroke.points[0].y * cssH);
    for (let i = 1; i < stroke.points.length - 1; i++) {
      const p = stroke.points[i];
      const next = stroke.points[i + 1];
      const midX = ((p.x + next.x) / 2) * cssW;
      const midY = ((p.y + next.y) / 2) * cssH;
      ctx.quadraticCurveTo(p.x * cssW, p.y * cssH, midX, midY);
    }
    const last = stroke.points[stroke.points.length - 1];
    ctx.lineTo(last.x * cssW, last.y * cssH);
    ctx.stroke();
  };

  for (const stroke of strokes) drawOne(stroke);
  if (activeStroke) drawOne(activeStroke);
}

export function exportTrimmedSignature(
  strokes: SignatureStroke[],
  refWidth: number,
  refHeight: number
): { dataUrl: string; aspectRatio: number } | null {
  if (strokes.length === 0) return null;

  const scale = 2;
  const fullW = Math.max(300, Math.round(refWidth * scale));
  const fullH = Math.max(120, Math.round(refHeight * scale));
  const off = document.createElement('canvas');
  off.width = fullW;
  off.height = fullH;
  const ctx = off.getContext('2d');
  if (!ctx) return null;

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (const stroke of strokes) {
    if (stroke.points.length === 0) continue;
    ctx.strokeStyle = stroke.color;
    ctx.fillStyle = stroke.color;
    ctx.lineWidth = stroke.width * scale;
    if (stroke.points.length === 1) {
      const p = stroke.points[0];
      ctx.beginPath();
      ctx.arc(p.x * fullW, p.y * fullH, (stroke.width * scale) / 2, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }
    ctx.beginPath();
    ctx.moveTo(stroke.points[0].x * fullW, stroke.points[0].y * fullH);
    for (let i = 1; i < stroke.points.length - 1; i++) {
      const p = stroke.points[i];
      const next = stroke.points[i + 1];
      ctx.quadraticCurveTo(
        p.x * fullW,
        p.y * fullH,
        ((p.x + next.x) / 2) * fullW,
        ((p.y + next.y) / 2) * fullH
      );
    }
    const last = stroke.points[stroke.points.length - 1];
    ctx.lineTo(last.x * fullW, last.y * fullH);
    ctx.stroke();
  }

  const imgData = ctx.getImageData(0, 0, fullW, fullH).data;
  let minX = fullW;
  let minY = fullH;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < fullH; y++) {
    for (let x = 0; x < fullW; x++) {
      if (imgData[(y * fullW + x) * 4 + 3] > 8) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) return null;

  const pad = 12;
  const sx = Math.max(0, minX - pad);
  const sy = Math.max(0, minY - pad);
  const sw = Math.min(fullW - sx, maxX - minX + 1 + pad * 2);
  const sh = Math.min(fullH - sy, maxY - minY + 1 + pad * 2);

  const trimmed = document.createElement('canvas');
  trimmed.width = Math.max(1, sw);
  trimmed.height = Math.max(1, sh);
  const tctx = trimmed.getContext('2d');
  if (!tctx) return null;
  tctx.drawImage(off, sx, sy, sw, sh, 0, 0, sw, sh);

  const dataUrl = trimmed.toDataURL('image/png');
  return {
    dataUrl,
    aspectRatio: Math.max(0.15, sw / Math.max(1, sh)),
  };
}

export function computePlacedSignatureBounds(
  pageWidthPt: number,
  pageHeightPt: number,
  signatureAspectRatio: number
): { x: number; y: number; width: number; height: number } {
  const pageAspect = pageWidthPt / Math.max(1, pageHeightPt);
  let normW = 0.28;
  let normH = (normW * pageAspect) / signatureAspectRatio;
  if (normH > 0.24) {
    normH = 0.24;
    normW = (normH * signatureAspectRatio) / pageAspect;
  }

  return {
    x: Math.max(0.05, Math.min(0.95 - normW, 0.5 - normW / 2)),
    y: Math.max(0.05, Math.min(0.95 - normH, 0.72 - normH / 2)),
    width: normW,
    height: normH,
  };
}
