import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  FileText,
  Info,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { formatFileSize, getFriendlyErrorMessage, isPasswordRequiredError } from '../../lib';
import {
  cropPdfPages,
  renderPdfPageForCrop,
  type NormalizedCropBox,
  type RenderedCropPage,
} from '../../services/cropPdfService';

export interface CropPdfToolProps {
  onBack: () => void;
}

type DragHandle = 'move' | 'n' | 's' | 'e' | 'w' | 'nw' | 'ne' | 'sw' | 'se';

interface DragState {
  handle: DragHandle;
  startClientX: number;
  startClientY: number;
  origin: NormalizedCropBox;
}

const DEFAULT_CROP: NormalizedCropBox = { left: 0.08, top: 0.08, right: 0.92, bottom: 0.92 };
const MIN_SPAN = 0.06;

const PRESETS: Array<{ label: string; box: NormalizedCropBox }> = [
  { label: 'Full page', box: { left: 0, top: 0, right: 1, bottom: 1 } },
  { label: '5% trim', box: { left: 0.05, top: 0.05, right: 0.95, bottom: 0.95 } },
  { label: '10% trim', box: { left: 0.1, top: 0.1, right: 0.9, bottom: 0.9 } },
  { label: '15% trim', box: { left: 0.15, top: 0.15, right: 0.85, bottom: 0.85 } },
];

export function CropPdfTool({ onBack }: CropPdfToolProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [metaError, setMetaError] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [pagePreview, setPagePreview] = useState<RenderedCropPage | null>(null);
  const [pageLoading, setPageLoading] = useState(false);

  const [cropBox, setCropBox] = useState<NormalizedCropBox>(DEFAULT_CROP);
  const [applyMode, setApplyMode] = useState<'all' | 'range'>('all');
  const [rangeInput, setRangeInput] = useState('');
  const [outputFilename, setOutputFilename] = useState('');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');
  const [croppedCount, setCroppedCount] = useState<number | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const afterCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const file = files[0] ?? null;
  const totalPages = pagePreview?.pageCount ?? 0;
  const isProcessing = status === 'processing';

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setDownloadBlob(null);
    setDownloadName('');
    setCroppedCount(null);
  };

  const loadPage = useCallback(
    async (targetFile: File, pageNumber: number, password?: string) => {
      setPageLoading(true);
      setMetaError(null);
      setPasswordError(null);
      try {
        const rendered = await renderPdfPageForCrop(targetFile, pageNumber, password, 820);
        setPagePreview(rendered);
        setCurrentPage(rendered.pageNumber);
        setNeedsPassword(false);
        setPasswordError(null);
        setPdfPassword(password);
        setRangeInput((prev) => prev || (rendered.pageCount > 1 ? `1-${rendered.pageCount}` : '1'));
      } catch (err) {
        const message = getFriendlyErrorMessage(err);
        if (isPasswordRequiredError(err)) {
          setNeedsPassword(true);
          setPasswordError(password ? message : null);
          setPdfPassword(undefined);
        } else {
          setNeedsPassword(false);
          setMetaError(message);
        }
      } finally {
        setPageLoading(false);
      }
    },
    []
  );

  // Render live "After" cropped preview onto canvas whenever page or cropBox updates
  useEffect(() => {
    const canvas = afterCanvasRef.current;
    if (!canvas || !pagePreview) return;

    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled || !afterCanvasRef.current) return;
      const sx = Math.round(cropBox.left * img.naturalWidth);
      const sy = Math.round(cropBox.top * img.naturalHeight);
      const sw = Math.max(1, Math.round((cropBox.right - cropBox.left) * img.naturalWidth));
      const sh = Math.max(1, Math.round((cropBox.bottom - cropBox.top) * img.naturalHeight));

      canvas.width = sw;
      canvas.height = sh;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, sw, sh);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
    };
    img.src = pagePreview.dataUrl;

    return () => {
      cancelled = true;
    };
  }, [pagePreview, cropBox]);

  const handleFilesChange = (nextFiles: File[]) => {
    clearResult();
    const selected = nextFiles.slice(0, 1);
    setFiles(selected);
    setPagePreview(null);
    setCurrentPage(1);
    setCropBox(DEFAULT_CROP);
    setApplyMode('all');
    setRangeInput('');
    setMetaError(null);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);

    if (selected.length === 0) {
      setOutputFilename('');
      return;
    }

    const base = selected[0].name.replace(/\.pdf$/i, '').trim() || 'document';
    setOutputFilename(`${base}-cropped`);
    void loadPage(selected[0], 1);
  };

  const handlePageChange = (nextPage: number) => {
    if (!file || totalPages === 0 || pageLoading) return;
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    if (clamped === currentPage && pagePreview?.pageNumber === clamped) return;
    void loadPage(file, clamped, pdfPassword);
  };

  const startDrag = (e: ReactPointerEvent<HTMLElement>, handle: DragHandle) => {
    e.stopPropagation();
    e.preventDefault();
    dragRef.current = {
      handle,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origin: { ...cropBox },
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    const drag = dragRef.current;
    const stage = stageRef.current;
    if (!drag || !stage) return;
    e.preventDefault();

    const rect = stage.getBoundingClientRect();
    const dx = (e.clientX - drag.startClientX) / Math.max(1, rect.width);
    const dy = (e.clientY - drag.startClientY) / Math.max(1, rect.height);
    const o = drag.origin;

    if (drag.handle === 'move') {
      const w = o.right - o.left;
      const h = o.bottom - o.top;
      const nextLeft = Math.max(0, Math.min(1 - w, o.left + dx));
      const nextTop = Math.max(0, Math.min(1 - h, o.top + dy));
      setCropBox({ left: nextLeft, top: nextTop, right: nextLeft + w, bottom: nextTop + h });
    } else {
      let { left, top, right, bottom } = o;
      if (drag.handle.includes('w')) {
        left = Math.max(0, Math.min(o.right - MIN_SPAN, o.left + dx));
      }
      if (drag.handle.includes('e')) {
        right = Math.min(1, Math.max(o.left + MIN_SPAN, o.right + dx));
      }
      if (drag.handle.includes('n')) {
        top = Math.max(0, Math.min(o.bottom - MIN_SPAN, o.top + dy));
      }
      if (drag.handle.includes('s')) {
        bottom = Math.min(1, Math.max(o.top + MIN_SPAN, o.bottom + dy));
      }
      setCropBox({ left, top, right, bottom });
    }
    clearResult();
  };

  const endDrag = (e: ReactPointerEvent<HTMLElement>) => {
    if (!dragRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
  };

  const handleCropPdf = async () => {
    if (!file || isProcessing) return;
    clearResult();
    setStatus('processing');
    setProgress(5);
    setStatusMessage('Preparing PDF…');

    try {
      const output = await cropPdfPages(
        file,
        cropBox,
        {
          applyMode,
          rangeInput,
          password: pdfPassword,
          outputFilename,
        },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );
      setDownloadBlob(output.blob);
      setDownloadName(output.name);
      setCroppedCount(output.croppedPageCount);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    }
  };

  const handleReset = () => {
    setFiles([]);
    setPdfPassword(undefined);
    setNeedsPassword(false);
    setPasswordError(null);
    setMetaError(null);
    setCurrentPage(1);
    setPagePreview(null);
    setCropBox(DEFAULT_CROP);
    setApplyMode('all');
    setRangeInput('');
    setOutputFilename('');
    clearResult();
  };

  const origW = pagePreview?.pageWidthPt ?? 0;
  const origH = pagePreview?.pageHeightPt ?? 0;
  const cropW = origW * (cropBox.right - cropBox.left);
  const cropH = origH * (cropBox.bottom - cropBox.top);

  return (
    <ToolLayout
      title="Crop PDF"
      description="Drag a crop box over a page thumbnail to trim margins on all pages or a chosen page range, with live before/after previews."
      onBack={onBack}
      backLabel="PDF Tools"
      onReset={file || downloadBlob ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <div
            role="note"
            className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
          >
            <Info
              size={15}
              strokeWidth={1.75}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <p className="leading-snug">
              Uses PDF <code>CropBox</code> directly in your browser to preserve crisp text and vector quality. Cropping hides content outside the box visually—it does not permanently redact hidden objects.
            </p>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? 'Replace PDF file' : 'Choose a PDF file'}
            hint="Tap to browse or drag and drop a PDF (no uploads)"
          />

          {file && (
            <div
              className="flex items-center gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-3)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {metaError ? (
                  <AlertCircle
                    size={18}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-error)' }}
                    aria-hidden="true"
                  />
                ) : (
                  <FileText
                    size={18}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-text-muted)' }}
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p
                  className="truncate font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {file.name}
                </p>
                <p
                  className="mt-0.5 tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {formatFileSize(file.size)}
                  {totalPages > 0 && (
                    <>
                      {' · '}
                      {totalPages} page{totalPages === 1 ? '' : 's'}
                    </>
                  )}
                </p>
                {metaError && (
                  <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {metaError}
                  </p>
                )}
              </div>
            </div>
          )}

          {file && needsPassword && (
            <PdfPasswordPrompt
              error={passwordError}
              busy={pageLoading}
              note="Used only in memory to open and crop this PDF."
              onSubmit={(pwd) => void loadPage(file, 1, pwd)}
            />
          )}
        </div>
      }
      settings={
        pageLoading || pagePreview ? (
          <div className="space-y-[var(--space-6)]">
            {/* Page selector & presets */}
            <div className="flex flex-wrap items-center justify-between gap-[var(--space-3)]">
              <div className="flex flex-wrap items-center gap-1.5">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    disabled={isProcessing}
                    onClick={() => {
                      setCropBox(preset.box);
                      clearResult();
                    }}
                    className="min-h-[34px] rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    {preset.label}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => {
                    setCropBox(DEFAULT_CROP);
                    clearResult();
                  }}
                  aria-label="Reset crop box"
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium disabled:opacity-50"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  <RotateCcw size={12} strokeWidth={1.75} aria-hidden="true" />
                  <span>Reset box</span>
                </button>
              </div>

              {totalPages > 1 && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous page"
                    disabled={currentPage <= 1 || pageLoading}
                    onClick={() => handlePageChange(currentPage - 1)}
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
                    Page {currentPage} / {totalPages}
                  </span>
                  <button
                    type="button"
                    aria-label="Next page"
                    disabled={currentPage >= totalPages || pageLoading}
                    onClick={() => handlePageChange(currentPage + 1)}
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

            {/* Interactive crop editor + Live Before/After preview */}
            <div className="grid grid-cols-1 gap-[var(--space-5)] lg:grid-cols-12">
              <div className="space-y-2 lg:col-span-7">
                <p className="text-[var(--text-xs)] font-semibold uppercase tracking-wide" style={{ color: 'var(--color-text-muted)' }}>
                  Drag crop box (Before · page {currentPage})
                </p>
                <div
                  className="flex justify-center overflow-hidden rounded-[var(--radius-lg)] border p-[var(--space-3)]"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  {pageLoading && !pagePreview ? (
                    <div className="flex min-h-[260px] items-center justify-center gap-2 text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
                      <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                      <span>Rendering page…</span>
                    </div>
                  ) : pagePreview ? (
                    <div
                      ref={stageRef}
                      className="relative mx-auto w-full max-w-[460px] select-none overflow-hidden rounded-[var(--radius-sm)] bg-white shadow-sm ring-1 ring-black/10"
                    >
                      <img
                        src={pagePreview.dataUrl}
                        alt={`Original PDF page ${currentPage}`}
                        draggable={false}
                        className="block h-auto w-full select-none"
                      />

                      {/* Darkened masks outside crop region */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 bg-slate-900/45"
                        style={{ height: `${cropBox.top * 100}%` }}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 bg-slate-900/45"
                        style={{ height: `${(1 - cropBox.bottom) * 100}%` }}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-0 bg-slate-900/45"
                        style={{
                          top: `${cropBox.top * 100}%`,
                          height: `${(cropBox.bottom - cropBox.top) * 100}%`,
                          width: `${cropBox.left * 100}%`,
                        }}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute right-0 bg-slate-900/45"
                        style={{
                          top: `${cropBox.top * 100}%`,
                          height: `${(cropBox.bottom - cropBox.top) * 100}%`,
                          width: `${(1 - cropBox.right) * 100}%`,
                        }}
                      />

                      {/* Interactive crop rectangle */}
                      <div
                        role="group"
                        aria-label="PDF crop area"
                        onPointerDown={(e) => startDrag(e, 'move')}
                        onPointerMove={handlePointerMove}
                        onPointerUp={endDrag}
                        onPointerCancel={endDrag}
                        className="absolute cursor-move touch-none border-2"
                        style={{
                          left: `${cropBox.left * 100}%`,
                          top: `${cropBox.top * 100}%`,
                          width: `${(cropBox.right - cropBox.left) * 100}%`,
                          height: `${(cropBox.bottom - cropBox.top) * 100}%`,
                          borderColor: 'var(--color-accent)',
                        }}
                      >
                        {/* Rule-of-thirds subtle guides */}
                        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/3 border-t border-white/60" />
                        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-2/3 border-t border-white/60" />
                        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/3 border-l border-white/60" />
                        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-2/3 border-l border-white/60" />

                        {/* 4 corner handles */}
                        {(['nw', 'ne', 'sw', 'se'] as const).map((corner) => (
                          <button
                            key={corner}
                            type="button"
                            aria-label={`Resize ${corner} corner`}
                            onPointerDown={(e) => startDrag(e, corner)}
                            onPointerMove={handlePointerMove}
                            onPointerUp={endDrag}
                            onPointerCancel={endDrag}
                            className={`absolute h-5 w-5 touch-none rounded-full border-2 border-white shadow ${
                              corner.includes('n') ? '-top-2.5' : '-bottom-2.5'
                            } ${corner.includes('w') ? '-left-2.5' : '-right-2.5'} ${
                              corner === 'nw' || corner === 'se' ? 'cursor-nwse-resize' : 'cursor-nesw-resize'
                            }`}
                            style={{ backgroundColor: 'var(--color-accent)' }}
                          />
                        ))}

                        {/* 4 edge handles */}
                        {(['n', 's', 'e', 'w'] as const).map((edge) => (
                          <button
                            key={edge}
                            type="button"
                            aria-label={`Resize ${edge} edge`}
                            onPointerDown={(e) => startDrag(e, edge)}
                            onPointerMove={handlePointerMove}
                            onPointerUp={endDrag}
                            onPointerCancel={endDrag}
                            className={`absolute touch-none rounded-full border border-white shadow ${
                              edge === 'n'
                                ? '-top-1.5 left-1/2 h-3 w-7 -translate-x-1/2 cursor-ns-resize'
                                : edge === 's'
                                  ? '-bottom-1.5 left-1/2 h-3 w-7 -translate-x-1/2 cursor-ns-resize'
                                  : edge === 'w'
                                    ? 'top-1/2 -left-1.5 h-7 w-3 -translate-y-1/2 cursor-ew-resize'
                                    : 'top-1/2 -right-1.5 h-7 w-3 -translate-y-1/2 cursor-ew-resize'
                            }`}
                            style={{ backgroundColor: 'var(--color-accent)' }}
                          />
                        ))}
                      </div>

                      {pageLoading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-white/70">
                          <Loader2 size={20} className="animate-spin" style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
                        </div>
                      )}
                    </div>
                  ) : null}
                </div>
                {pagePreview && (
                  <p className="tabular-nums text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    Trim: L {Math.round(cropBox.left * 100)}% · T {Math.round(cropBox.top * 100)}% · R {Math.round((1 - cropBox.right) * 100)}% · B {Math.round((1 - cropBox.bottom) * 100)}%
                  </p>
                )}
              </div>

              {/* After Preview */}
              <div className="space-y-2 lg:col-span-5">
                <p className="text-[var(--text-xs)] font-semibold uppercase tracking-wide" style={{ color: 'var(--color-text-muted)' }}>
                  After crop preview
                </p>
                <div
                  className="flex min-h-[240px] flex-col items-center justify-center gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-3)]"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <canvas
                    ref={afterCanvasRef}
                    aria-label={`Cropped PDF page ${currentPage} preview`}
                    className="block max-h-[380px] w-auto max-w-full rounded-[var(--radius-sm)] bg-white shadow-sm ring-1 ring-black/10"
                  />
                  {pagePreview && (
                    <div className="text-center tabular-nums text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                      <p>
                        Before: {Math.round(origW)} × {Math.round(origH)} pt
                      </p>
                      <p className="font-medium" style={{ color: 'var(--color-text)' }}>
                        After: {Math.round(cropW)} × {Math.round(cropH)} pt
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Apply range & output filename */}
            <div className="grid grid-cols-1 gap-[var(--space-4)] border-t pt-[var(--space-5)] sm:grid-cols-2" style={{ borderColor: 'var(--color-border)' }}>
              <div className="space-y-2">
                <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                  Apply crop to
                </span>
                <div
                  role="group"
                  aria-label="Pages to crop"
                  className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
                  style={{ backgroundColor: 'var(--color-bg)' }}
                >
                  {(
                    [
                      { id: 'all', label: `All pages${totalPages > 0 ? ` (${totalPages})` : ''}` },
                      { id: 'range', label: 'Page range' },
                    ] as const
                  ).map((opt) => {
                    const active = applyMode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={active}
                        disabled={isProcessing}
                        onClick={() => {
                          setApplyMode(opt.id);
                          clearResult();
                        }}
                        className="min-h-[38px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium"
                        style={{
                          backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                          color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                          boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                        }}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                {applyMode === 'range' && (
                  <input
                    type="text"
                    value={rangeInput}
                    disabled={isProcessing}
                    onChange={(e) => {
                      setRangeInput(e.target.value);
                      clearResult();
                    }}
                    placeholder={`e.g. 1-3, 5 (max ${totalPages})`}
                    aria-label="Page range to crop"
                    className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  />
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="crop-pdf-filename"
                  className="block text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  Output filename
                </label>
                <input
                  id="crop-pdf-filename"
                  type="text"
                  value={outputFilename}
                  disabled={isProcessing}
                  onChange={(e) => {
                    setOutputFilename(e.target.value);
                    clearResult();
                  }}
                  placeholder="cropped-document"
                  className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                />
              </div>
            </div>
          </div>
        ) : undefined
      }
      actions={
        <button
          type="button"
          onClick={() => void handleCropPdf()}
          disabled={!file || !pagePreview || isProcessing}
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          {isProcessing ? 'Cropping PDF…' : 'Crop PDF'}
        </button>
      }
      result={
        status !== 'idle' || downloadBlob ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {downloadBlob && status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {downloadName} · {formatFileSize(downloadBlob.size)}
                  {croppedCount !== null && (
                    <>
                      {' · '}
                      {croppedCount} page{croppedCount === 1 ? '' : 's'} cropped
                    </>
                  )}
                </p>
                <DownloadButton blob={downloadBlob} filename={downloadName} label="Download cropped PDF" />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default CropPdfTool;
