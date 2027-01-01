import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type PointerEvent as ReactPointerEvent,
  type SetStateAction,
} from 'react';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { useI18n } from '../../../i18n';
import {
  SIGN_INK_HEX,
  type RenderedSignPage,
  type SignOverlayItem,
} from '../../../services/signPdfService';
import { PlacementSettingsPanel } from './PlacementSettingsPanel';

interface DragState {
  mode: 'move' | 'resize';
  itemId: string;
  startClientX: number;
  startClientY: number;
  originX: number;
  originY: number;
  originW: number;
  originH: number;
  originFontPt: number;
  aspectRatio: number;
}

export interface PlacementCanvasProps {
  pageLoading: boolean;
  pagePreview: RenderedSignPage | null;
  currentPage: number;
  totalPages: number;
  items: SignOverlayItem[];
  currentPageItems: SignOverlayItem[];
  selectedId: string | null;
  selectedItem: SignOverlayItem | null;
  outputFilename: string;
  isSaving: boolean;
  setItems: Dispatch<SetStateAction<SignOverlayItem[]>>;
  setSelectedId: (id: string | null) => void;
  onPageChange: (page: number) => void;
  onOutputFilenameChange: (name: string) => void;
  onMutate: () => void;
  showTopBorder?: boolean;
  showFilename?: boolean;
}

export function PlacementCanvas({
  pageLoading,
  pagePreview,
  currentPage,
  totalPages,
  items,
  currentPageItems,
  selectedId,
  selectedItem,
  outputFilename,
  isSaving,
  setItems,
  setSelectedId,
  onPageChange,
  onOutputFilenameChange,
  onMutate,
  showTopBorder = true,
  showFilename = true,
}: PlacementCanvasProps) {
  const { t } = useI18n();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const [pageRenderSize, setPageRenderSize] = useState({ width: 0, height: 0 });

  // Track displayed PDF page stage pixel dimensions for accurate font scaling
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      setPageRenderSize({ width: rect.width, height: rect.height });
    };
    updateSize();
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateSize);
      observer.observe(el);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [pagePreview]);

  const startOverlayDrag = (
    e: ReactPointerEvent<HTMLElement>,
    item: SignOverlayItem,
    mode: 'move' | 'resize'
  ) => {
    e.stopPropagation();
    e.preventDefault();
    setSelectedId(item.id);

    const w = item.kind === 'signature' ? item.width : 0.2;
    const h = item.kind === 'signature' ? item.height : 0.05;
    dragRef.current = {
      mode,
      itemId: item.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX: item.x,
      originY: item.y,
      originW: w,
      originH: h,
      originFontPt: item.kind === 'signature' ? 14 : item.fontSizePt,
      aspectRatio: h > 0 ? w / h : 2.5,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleOverlayPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    const drag = dragRef.current;
    const stage = stageRef.current;
    if (!drag || !stage || !pagePreview) return;
    e.preventDefault();

    const rect = stage.getBoundingClientRect();
    const dx = (e.clientX - drag.startClientX) / Math.max(1, rect.width);
    const dy = (e.clientY - drag.startClientY) / Math.max(1, rect.height);

    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== drag.itemId) return item;
        if (drag.mode === 'move') {
          const maxX = item.kind === 'signature' ? 1 - item.width : 0.94;
          const maxY = item.kind === 'signature' ? 1 - item.height : 0.95;
          return {
            ...item,
            x: Math.max(0, Math.min(maxX, drag.originX + dx)),
            y: Math.max(0, Math.min(maxY, drag.originY + dy)),
          };
        }

        if (item.kind === 'signature') {
          const minW = 0.06;
          const maxW = Math.min(0.95, 1 - item.x);
          const nextW = Math.max(minW, Math.min(maxW, drag.originW + dx));
          let nextH = nextW / Math.max(0.01, drag.aspectRatio);
          if (item.y + nextH > 1) {
            nextH = Math.max(0.02, 1 - item.y);
            return {
              ...item,
              width: Math.max(minW, nextH * drag.aspectRatio),
              height: nextH,
            };
          }
          return { ...item, width: nextW, height: nextH };
        }

        const nextFont = Math.max(8, Math.min(48, Math.round(drag.originFontPt + dx * 60)));
        return { ...item, fontSizePt: nextFont };
      })
    );
    onMutate();
  };

  const endOverlayDrag = (e: ReactPointerEvent<HTMLElement>) => {
    if (!dragRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
  };

  const fontScalePxPerPt =
    pagePreview && pageRenderSize.width > 0
      ? pageRenderSize.width / Math.max(1, pagePreview.pageWidthPt)
      : 1;

  return (
    <div
      className={
        showTopBorder
          ? 'space-y-[var(--space-3)] border-t pt-[var(--space-5)]'
          : 'space-y-[var(--space-3)]'
      }
      style={showTopBorder ? { borderColor: 'var(--color-border)' } : undefined}
    >
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
        <div>
          <h2
            className="font-semibold"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('signPdf.placeTitle')}
          </h2>
          <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            {t('signPdf.placeHint')}
          </p>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label={t('signPdf.prevPageAria')}
              disabled={currentPage <= 1 || pageLoading}
              onClick={() => onPageChange(currentPage - 1)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-40"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <ChevronLeft size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <span
              className="min-w-[78px] text-center tabular-nums text-[var(--text-xs)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              {t('signPdf.pageOfTotal')
                .replace('{current}', String(currentPage))
                .replace('{total}', String(totalPages))}
            </span>
            <button
              type="button"
              aria-label={t('signPdf.nextPageAria')}
              disabled={currentPage >= totalPages || pageLoading}
              onClick={() => onPageChange(currentPage + 1)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-40"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <ChevronRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <div
        className="flex justify-center overflow-hidden rounded-[var(--radius-lg)] border p-[var(--space-2)] sm:p-[var(--space-4)]"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
        }}
      >
        {pageLoading && !pagePreview ? (
          <div className="flex min-h-[280px] items-center justify-center gap-2 text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
            <Loader2 size={18} className="animate-spin" aria-hidden="true" />
            <span>{t('signPdf.renderingPage')}</span>
          </div>
        ) : pagePreview ? (
          <div
            ref={stageRef}
            onClick={() => setSelectedId(null)}
            className="relative mx-auto w-full max-w-[680px] select-none overflow-hidden rounded-[var(--radius-sm)] bg-white shadow-sm ring-1 ring-black/10"
          >
            <img
              src={pagePreview.dataUrl}
              alt={t('signPdf.pagePreviewAlt').replace('{page}', String(currentPage))}
              draggable={false}
              className="block h-auto w-full select-none"
            />

            {pageLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/70">
                <Loader2 size={20} className="animate-spin" style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
              </div>
            )}

            {currentPageItems.map((item) => {
              const isSelected = item.id === selectedId;
              if (item.kind === 'signature') {
                return (
                  <div
                    key={item.id}
                    role="group"
                    aria-label={t('signPdf.signaturePlacementAria')}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedId(item.id);
                    }}
                    onPointerDown={(e) => startOverlayDrag(e, item, 'move')}
                    onPointerMove={handleOverlayPointerMove}
                    onPointerUp={endOverlayDrag}
                    onPointerCancel={endOverlayDrag}
                    className="absolute cursor-move touch-none"
                    style={{
                      left: `${item.x * 100}%`,
                      top: `${item.y * 100}%`,
                      width: `${item.width * 100}%`,
                      height: `${item.height * 100}%`,
                      outline: isSelected
                        ? '2px solid var(--color-accent)'
                        : '1px dashed rgba(20, 134, 255, 0.55)',
                      backgroundColor: isSelected ? 'rgba(20, 134, 255, 0.06)' : 'transparent',
                    }}
                  >
                    <img
                      src={item.dataUrl}
                      alt={t('signPdf.placedSignatureAlt')}
                      draggable={false}
                      className="pointer-events-none block h-full w-full select-none object-fill"
                    />
                    {isSelected && (
                      <button
                        type="button"
                        aria-label={t('signPdf.resizeSignatureAria')}
                        onPointerDown={(e) => startOverlayDrag(e, item, 'resize')}
                        onPointerMove={handleOverlayPointerMove}
                        onPointerUp={endOverlayDrag}
                        onPointerCancel={endOverlayDrag}
                        className="absolute -right-2.5 -bottom-2.5 h-5 w-5 cursor-nwse-resize touch-none rounded-full border-2 border-white shadow"
                        style={{ backgroundColor: 'var(--color-accent)' }}
                      />
                    )}
                  </div>
                );
              }

              const displayedPx = Math.max(8, item.fontSizePt * fontScalePxPerPt);
              return (
                <div
                  key={item.id}
                  role="group"
                  aria-label={
                    item.kind === 'date'
                      ? t('signPdf.datePlacementAria')
                      : t('signPdf.textPlacementAria')
                  }
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedId(item.id);
                  }}
                  onPointerDown={(e) => startOverlayDrag(e, item, 'move')}
                  onPointerMove={handleOverlayPointerMove}
                  onPointerUp={endOverlayDrag}
                  onPointerCancel={endOverlayDrag}
                  className="absolute cursor-move touch-none whitespace-nowrap rounded-[2px] px-0.5 leading-none"
                  style={{
                    left: `${item.x * 100}%`,
                    top: `${item.y * 100}%`,
                    fontSize: `${displayedPx}px`,
                    color: SIGN_INK_HEX[item.color],
                    fontFamily: 'Helvetica, Arial, sans-serif',
                    outline: isSelected
                      ? '2px solid var(--color-accent)'
                      : '1px dashed rgba(20, 134, 255, 0.5)',
                    backgroundColor: isSelected ? 'rgba(20, 134, 255, 0.06)' : 'transparent',
                  }}
                >
                  {item.text}
                  {isSelected && (
                    <button
                      type="button"
                      aria-label={t('signPdf.resizeTextAria')}
                      onPointerDown={(e) => startOverlayDrag(e, item, 'resize')}
                      onPointerMove={handleOverlayPointerMove}
                      onPointerUp={endOverlayDrag}
                      onPointerCancel={endOverlayDrag}
                      className="absolute -right-2.5 -bottom-2.5 h-5 w-5 cursor-nwse-resize touch-none rounded-full border-2 border-white shadow"
                      style={{ backgroundColor: 'var(--color-accent)' }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        ) : null}
      </div>

      <PlacementSettingsPanel
        items={items}
        selectedId={selectedId}
        selectedItem={selectedItem}
        currentPage={currentPage}
        outputFilename={outputFilename}
        isSaving={isSaving}
        setItems={setItems}
        setSelectedId={setSelectedId}
        onPageChange={onPageChange}
        onOutputFilenameChange={onOutputFilenameChange}
        onMutate={onMutate}
        showFilename={showFilename}
      />
    </div>
  );
}
