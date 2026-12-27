import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { Eraser, PenTool, Plus, Undo2 } from 'lucide-react';
import { useI18n } from '../../../i18n';
import { SIGN_INK_HEX, type SignInkColor } from '../../../services/signPdfService';
import {
  INK_OPTIONS,
  STROKE_WIDTHS,
  exportTrimmedSignature,
  renderStrokesToCanvas,
  type SignatureStroke,
  type StrokePoint,
} from './signatureStrokes';

export interface SignaturePadProps {
  disabled: boolean;
  hasDocument: boolean;
  currentPage: number;
  totalPages: number;
  resetCount: number;
  onPlaceSignature: (exported: { dataUrl: string; aspectRatio: number }) => void;
}

export function SignaturePad({
  disabled,
  hasDocument,
  currentPage,
  totalPages,
  resetCount,
  onPlaceSignature,
}: SignaturePadProps) {
  const { t } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeStrokeRef = useRef<SignatureStroke | null>(null);
  const [strokes, setStrokes] = useState<SignatureStroke[]>([]);
  const [padColor, setPadColor] = useState<SignInkColor>('black');
  const [padStrokeWidth, setPadStrokeWidth] = useState(3.5);
  const [padHint, setPadHint] = useState<string | null>(null);

  useEffect(() => {
    setStrokes([]);
    setPadHint(null);
    activeStrokeRef.current = null;
  }, [resetCount]);

  // Repaint signature canvas on stroke change or resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    renderStrokesToCanvas(canvas, strokes, activeStrokeRef.current);

    const onResize = () => {
      if (canvasRef.current) {
        renderStrokesToCanvas(canvasRef.current, strokes, activeStrokeRef.current);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [strokes]);

  const getPadPoint = (e: ReactPointerEvent<HTMLCanvasElement>): StrokePoint => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width))),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height))),
    };
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    setPadHint(null);
    e.currentTarget.setPointerCapture(e.pointerId);
    const point = getPadPoint(e);
    activeStrokeRef.current = {
      points: [point],
      color: SIGN_INK_HEX[padColor],
      width: padStrokeWidth,
    };
    renderStrokesToCanvas(e.currentTarget, strokes, activeStrokeRef.current);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!activeStrokeRef.current) return;
    e.preventDefault();
    activeStrokeRef.current.points.push(getPadPoint(e));
    renderStrokesToCanvas(e.currentTarget, strokes, activeStrokeRef.current);
  };

  const finishStroke = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const finished = activeStrokeRef.current;
    if (!finished) return;
    activeStrokeRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setStrokes((prev) => [...prev, finished]);
  };

  const handlePlace = () => {
    if (!hasDocument) {
      setPadHint(t('signPdf.hintChoosePdfFirst'));
      return;
    }
    const rect = canvasRef.current?.getBoundingClientRect();
    const exported = exportTrimmedSignature(strokes, rect?.width ?? 360, rect?.height ?? 140);
    if (!exported) {
      setPadHint(t('signPdf.hintDrawFirst'));
      return;
    }
    setPadHint(null);
    onPlaceSignature(exported);
  };

  return (
    <div className="space-y-[var(--space-3)]">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <PenTool size={16} strokeWidth={1.75} style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
          <h2
            className="font-semibold"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('signPdf.drawTitle')}
          </h2>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={strokes.length === 0 || disabled}
            onClick={() => setStrokes((prev) => prev.slice(0, -1))}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium disabled:opacity-40"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <Undo2 size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('signPdf.undo')}</span>
          </button>
          <button
            type="button"
            disabled={strokes.length === 0 || disabled}
            onClick={() => {
              setStrokes([]);
              setPadHint(null);
            }}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium disabled:opacity-40"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <Eraser size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('signPdf.clear')}</span>
          </button>
        </div>
      </div>

      <div
        className="relative overflow-hidden rounded-[var(--radius-md)] border"
        style={{
          backgroundColor: '#ffffff',
          borderColor: 'var(--color-border)',
        }}
      >
        <canvas
          ref={canvasRef}
          aria-label={t('signPdf.padAriaLabel')}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
          className="block h-36 w-full cursor-crosshair touch-none select-none sm:h-40"
        />
        {strokes.length === 0 && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="text-[var(--text-xs)] text-slate-400">
              {t('signPdf.padEmptyHint')}
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-6 bottom-6 left-6 border-b border-dashed border-slate-300"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-[var(--space-3)]">
        <div className="flex flex-wrap items-center gap-[var(--space-3)]">
          <div className="flex items-center gap-1.5" role="group" aria-label={t('signPdf.inkColorAria')}>
            {INK_OPTIONS.map((opt) => {
              const active = padColor === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-label={t('signPdf.inkSuffix').replace('{color}', t(opt.labelKey))}
                  aria-pressed={active}
                  onClick={() => setPadColor(opt.id)}
                  className="flex h-7 w-7 items-center justify-center rounded-full border-2 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  <span
                    className="block h-4 w-4 rounded-full"
                    style={{ backgroundColor: SIGN_INK_HEX[opt.id] }}
                  />
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label={t('signPdf.penThicknessAria')}
            className="inline-flex rounded-[var(--radius-sm)] border p-0.5"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
            }}
          >
            {STROKE_WIDTHS.map((sw) => {
              const active = padStrokeWidth === sw.value;
              return (
                <button
                  key={sw.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPadStrokeWidth(sw.value)}
                  className="rounded-[calc(var(--radius-sm)-2px)] px-2.5 py-1 text-[var(--text-xs)] font-medium"
                  style={{
                    backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                    color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                  }}
                >
                  {t(sw.labelKey)}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={handlePlace}
          disabled={disabled}
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-4)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
          style={{
            backgroundColor: 'var(--color-accent-soft)',
            borderColor: 'var(--color-accent)',
            color: 'var(--color-accent)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <Plus size={15} strokeWidth={2} aria-hidden="true" />
          <span>
            {totalPages > 0
              ? t('signPdf.placeOnPageNum').replace('{page}', String(currentPage))
              : t('signPdf.placeOnPage')}
          </span>
        </button>
      </div>

      {padHint && (
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-warning)' }}>
          {padHint}
        </p>
      )}
    </div>
  );
}
