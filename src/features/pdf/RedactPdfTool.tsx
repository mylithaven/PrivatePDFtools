import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Eraser,
  FileText,
  Loader2,
  Trash2,
  Undo2,
} from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { formatFileSize, getFriendlyErrorMessage, isPasswordRequiredError } from '../../lib';
import {
  exportRedactedPdf,
  renderPdfPageForRedaction,
  type RedactDpi,
  type RedactPdfResult,
  type RedactionBox,
  type RenderedRedactPage,
} from '../../services/redactPdfService';

export interface RedactPdfToolProps {
  onBack: () => void;
}

const DPI_OPTIONS: RedactDpi[] = [150, 200, 300];
const MIN_BOX_FRAC = 0.012;

interface DraftBox {
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
}

interface MoveState {
  boxId: string;
  startClientX: number;
  startClientY: number;
  originX: number;
  originY: number;
}

function createBoxId(): string {
  return `redact-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function RedactPdfTool({ onBack }: RedactPdfToolProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [metaError, setMetaError] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [pagePreview, setPagePreview] = useState<RenderedRedactPage | null>(null);
  const [pageLoading, setPageLoading] = useState(false);

  const [boxes, setBoxes] = useState<RedactionBox[]>([]);
  const [selectedBoxId, setSelectedBoxId] = useState<string | null>(null);
  const [draftBox, setDraftBox] = useState<DraftBox | null>(null);
  const [dpi, setDpi] = useState<RedactDpi>(200);
  const [outputFilename, setOutputFilename] = useState('');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [result, setResult] = useState<RedactPdfResult | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const drawPointerIdRef = useRef<number | null>(null);
  const moveRef = useRef<MoveState | null>(null);

  const file = files[0] ?? null;
  const totalPages = pagePreview?.pageCount ?? 0;
  const isProcessing = status === 'processing';

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResult(null);
  };

  const loadPage = useCallback(
    async (targetFile: File, pageNumber: number, password?: string) => {
      setPageLoading(true);
      setMetaError(null);
      setPasswordError(null);
      try {
        const rendered = await renderPdfPageForRedaction(targetFile, pageNumber, password, 960);
        setPagePreview(rendered);
        setCurrentPage(rendered.pageNumber);
        setNeedsPassword(false);
        setPasswordError(null);
        setPdfPassword(password);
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

  // Allow deleting selected redaction box with Backspace/Delete
  useEffect(() => {
    if (!selectedBoxId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        setBoxes((prev) => prev.filter((b) => b.id !== selectedBoxId));
        setSelectedBoxId(null);
        clearResult();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedBoxId]);

  const handleFilesChange = (nextFiles: File[]) => {
    clearResult();
    const selected = nextFiles.slice(0, 1);
    setFiles(selected);
    setBoxes([]);
    setSelectedBoxId(null);
    setDraftBox(null);
    setPagePreview(null);
    setCurrentPage(1);
    setMetaError(null);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);

    if (selected.length === 0) {
      setOutputFilename('');
      return;
    }

    const base = selected[0].name.replace(/\.pdf$/i, '').trim() || 'document';
    setOutputFilename(`${base}-redacted`);
    void loadPage(selected[0], 1);
  };

  const handlePageChange = (nextPage: number) => {
    if (!file || totalPages === 0 || pageLoading) return;
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    if (clamped === currentPage && pagePreview?.pageNumber === clamped) return;
    setSelectedBoxId(null);
    setDraftBox(null);
    void loadPage(file, clamped, pdfPassword);
  };

  const getStageFrac = (e: ReactPointerEvent<HTMLElement>): { x: number; y: number } => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width))),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height))),
    };
  };

  // Drawing a new redaction box on the page background
  const handleStagePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!pagePreview || isProcessing) return;
    e.preventDefault();
    setSelectedBoxId(null);
    const pt = getStageFrac(e);
    drawPointerIdRef.current = e.pointerId;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDraftBox({ startX: pt.x, startY: pt.y, currentX: pt.x, currentY: pt.y });
  };

  const handleStagePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (drawPointerIdRef.current !== e.pointerId) return;
    e.preventDefault();
    const pt = getStageFrac(e);
    setDraftBox((prev) => (prev ? { ...prev, currentX: pt.x, currentY: pt.y } : null));
  };

  const handleStagePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (drawPointerIdRef.current !== e.pointerId) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    drawPointerIdRef.current = null;

    setDraftBox((current) => {
      if (!current) return null;
      const x = Math.min(current.startX, current.currentX);
      const y = Math.min(current.startY, current.currentY);
      const width = Math.abs(current.currentX - current.startX);
      const height = Math.abs(current.currentY - current.startY);
      if (width >= MIN_BOX_FRAC && height >= MIN_BOX_FRAC) {
        const id = createBoxId();
        setBoxes((prev) => [...prev, { id, pageNumber: currentPage, x, y, width, height }]);
        setSelectedBoxId(id);
        clearResult();
      }
      return null;
    });
  };

  // Moving an existing box
  const handleBoxPointerDown = (e: ReactPointerEvent<HTMLDivElement>, box: RedactionBox) => {
    e.stopPropagation();
    e.preventDefault();
    setSelectedBoxId(box.id);
    moveRef.current = {
      boxId: box.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX: box.x,
      originY: box.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleBoxPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const move = moveRef.current;
    const stage = stageRef.current;
    if (!move || !stage) return;
    e.preventDefault();
    e.stopPropagation();

    const rect = stage.getBoundingClientRect();
    const dx = (e.clientX - move.startClientX) / Math.max(1, rect.width);
    const dy = (e.clientY - move.startClientY) / Math.max(1, rect.height);

    setBoxes((prev) =>
      prev.map((box) => {
        if (box.id !== move.boxId) return box;
        return {
          ...box,
          x: Math.max(0, Math.min(1 - box.width, move.originX + dx)),
          y: Math.max(0, Math.min(1 - box.height, move.originY + dy)),
        };
      })
    );
    clearResult();
  };

  const handleBoxPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!moveRef.current) return;
    e.stopPropagation();
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    moveRef.current = null;
  };

  const handleExport = async () => {
    if (!file || boxes.length === 0 || isProcessing) return;
    clearResult();
    setStatus('processing');
    setProgress(4);
    setStatusMessage('Preparing redaction…');

    try {
      const output = await exportRedactedPdf(
        file,
        boxes,
        { dpi, password: pdfPassword, outputFilename },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );
      setResult(output);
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
    setBoxes([]);
    setSelectedBoxId(null);
    setDraftBox(null);
    setDpi(200);
    setOutputFilename('');
    clearResult();
  };

  const currentPageBoxes = useMemo(
    () => boxes.filter((b) => b.pageNumber === currentPage),
    [boxes, currentPage]
  );

  const pageSummaries = useMemo(() => {
    const counts = new Map<number, number>();
    for (const box of boxes) {
      counts.set(box.pageNumber, (counts.get(box.pageNumber) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([pageNumber, count]) => ({ pageNumber, count }));
  }, [boxes]);

  const draftRect = draftBox
    ? {
        x: Math.min(draftBox.startX, draftBox.currentX),
        y: Math.min(draftBox.startY, draftBox.currentY),
        width: Math.abs(draftBox.currentX - draftBox.startX),
        height: Math.abs(draftBox.currentY - draftBox.startY),
      }
    : null;

  return (
    <ToolLayout
      title="Redact PDF"
      description="Draw solid black boxes over sensitive details. Redacted pages are permanently flattened to images so hidden text is really gone."
      onBack={onBack}
      backLabel="PDF Tools"
      onReset={file || boxes.length > 0 || result ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <div
            role="alert"
            className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-warning-soft)',
              borderColor: 'var(--color-warning)',
              color: 'var(--color-warning)',
            }}
          >
            <AlertTriangle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
            <p className="leading-snug">
              <strong>Redacted pages become images (text is not selectable).</strong> Each page with black boxes is re-rendered locally with the boxes burned into the pixels so hidden text is permanently removed. On other copied pages, links, comments, and unflattened form fields will be removed for privacy (pages with filled form values are rendered as images so those values are preserved).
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
            hint="Tap to browse or drag and drop a PDF (processed locally, one page at a time)"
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
              note="Used only in memory to open and redact this PDF."
              onSubmit={(pwd) => void loadPage(file, 1, pwd)}
            />
          )}
        </div>
      }
      settings={
        pageLoading || pagePreview ? (
          <div className="space-y-[var(--space-5)]">
            {/* Toolbar: instructions, undo/clear, page navigation */}
            <div className="flex flex-wrap items-center justify-between gap-[var(--space-3)]">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  disabled={currentPageBoxes.length === 0 || isProcessing}
                  onClick={() => {
                    const last = currentPageBoxes[currentPageBoxes.length - 1];
                    if (last) {
                      setBoxes((prev) => prev.filter((b) => b.id !== last.id));
                      if (selectedBoxId === last.id) setSelectedBoxId(null);
                      clearResult();
                    }
                  }}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium disabled:opacity-40"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  <Undo2 size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>Undo box</span>
                </button>

                <button
                  type="button"
                  disabled={!selectedBoxId || isProcessing}
                  onClick={() => {
                    if (!selectedBoxId) return;
                    setBoxes((prev) => prev.filter((b) => b.id !== selectedBoxId));
                    setSelectedBoxId(null);
                    clearResult();
                  }}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium disabled:opacity-40"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-error)',
                  }}
                >
                  <Trash2 size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>Remove selected</span>
                </button>

                <button
                  type="button"
                  disabled={currentPageBoxes.length === 0 || isProcessing}
                  onClick={() => {
                    setBoxes((prev) => prev.filter((b) => b.pageNumber !== currentPage));
                    setSelectedBoxId(null);
                    clearResult();
                  }}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium disabled:opacity-40"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  <Eraser size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>Clear page</span>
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
                    className="min-w-[82px] text-center tabular-nums text-[var(--text-xs)] font-medium"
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

            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              Drag on the page to draw a solid black redaction box. Drag an existing box to move it.
            </p>

            {/* Interactive page stage */}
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
                  <span>Rendering page…</span>
                </div>
              ) : pagePreview ? (
                <div
                  ref={stageRef}
                  role="application"
                  aria-label={`Draw redaction boxes on page ${currentPage}`}
                  onPointerDown={handleStagePointerDown}
                  onPointerMove={handleStagePointerMove}
                  onPointerUp={handleStagePointerUp}
                  onPointerCancel={handleStagePointerUp}
                  className="relative mx-auto w-full max-w-[680px] cursor-crosshair touch-none select-none overflow-hidden rounded-[var(--radius-sm)] bg-white shadow-sm ring-1 ring-black/10"
                >
                  <img
                    src={pagePreview.dataUrl}
                    alt={`PDF page ${currentPage} preview`}
                    draggable={false}
                    className="pointer-events-none block h-auto w-full select-none"
                  />

                  {currentPageBoxes.map((box) => {
                    const isSelected = box.id === selectedBoxId;
                    return (
                      <div
                        key={box.id}
                        role="group"
                        aria-label="Redaction box"
                        onPointerDown={(e) => handleBoxPointerDown(e, box)}
                        onPointerMove={handleBoxPointerMove}
                        onPointerUp={handleBoxPointerUp}
                        onPointerCancel={handleBoxPointerUp}
                        className="absolute cursor-move touch-none bg-black"
                        style={{
                          left: `${box.x * 100}%`,
                          top: `${box.y * 100}%`,
                          width: `${box.width * 100}%`,
                          height: `${box.height * 100}%`,
                          outline: isSelected ? '2px solid var(--color-accent)' : 'none',
                          outlineOffset: isSelected ? '1px' : '0',
                        }}
                      />
                    );
                  })}

                  {draftRect && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bg-black/85 ring-2 ring-[var(--color-accent)]"
                      style={{
                        left: `${draftRect.x * 100}%`,
                        top: `${draftRect.y * 100}%`,
                        width: `${draftRect.width * 100}%`,
                        height: `${draftRect.height * 100}%`,
                      }}
                    />
                  )}

                  {pageLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-white/70">
                      <Loader2 size={20} className="animate-spin" style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
                    </div>
                  )}
                </div>
              ) : null}
            </div>

            {/* Marked pages chips */}
            {pageSummaries.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text-muted)' }}>
                  Pages to redact (will become images):
                </span>
                {pageSummaries.map((entry) => {
                  const active = entry.pageNumber === currentPage;
                  return (
                    <button
                      key={entry.pageNumber}
                      type="button"
                      onClick={() => handlePageChange(entry.pageNumber)}
                      className="inline-flex min-h-[30px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium tabular-nums"
                      style={{
                        backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-surface)',
                        borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                        color: active ? 'var(--color-accent)' : 'var(--color-text)',
                      }}
                    >
                      <span>Page {entry.pageNumber}</span>
                      <span style={{ color: 'var(--color-text-muted)' }}>({entry.count})</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* DPI & filename */}
            <div className="grid grid-cols-1 gap-[var(--space-4)] border-t pt-[var(--space-4)] sm:grid-cols-2" style={{ borderColor: 'var(--color-border)' }}>
              <div className="space-y-1.5">
                <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                  Redacted page resolution
                </span>
                <div
                  role="group"
                  aria-label="Redacted page DPI"
                  className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] p-1"
                  style={{ backgroundColor: 'var(--color-bg)' }}
                >
                  {DPI_OPTIONS.map((opt) => {
                    const active = dpi === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        aria-pressed={active}
                        disabled={isProcessing}
                        onClick={() => {
                          setDpi(opt);
                          clearResult();
                        }}
                        className="min-h-[38px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium tabular-nums"
                        style={{
                          backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                          color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                          boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                        }}
                      >
                        {opt} DPI
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="redact-pdf-filename"
                  className="block text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  Output filename
                </label>
                <input
                  id="redact-pdf-filename"
                  type="text"
                  value={outputFilename}
                  disabled={isProcessing}
                  onChange={(e) => {
                    setOutputFilename(e.target.value);
                    clearResult();
                  }}
                  placeholder="redacted-document"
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
          onClick={() => void handleExport()}
          disabled={!file || boxes.length === 0 || isProcessing}
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          {isProcessing ? 'Redacting PDF…' : 'Export redacted PDF'}
        </button>
      }
      result={
        status !== 'idle' || result ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {result && status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-0.5">
                  <p
                    className="tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                  >
                    {result.name} · {formatFileSize(result.blob.size)}
                  </p>
                  <p
                    className="tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    {result.redactedPageCount} redacted page{result.redactedPageCount === 1 ? '' : 's'} flattened to image
                    {result.flattenedFormPageCount > 0 &&
                      ` · ${result.flattenedFormPageCount} form page${result.flattenedFormPageCount === 1 ? '' : 's'} flattened to keep values`}
                    {result.untouchedPageCount > 0 &&
                      ` · ${result.untouchedPageCount} copied page${result.untouchedPageCount === 1 ? '' : 's'} (links, comments & unflattened form fields removed)`}
                  </p>
                </div>
                <DownloadButton blob={result.blob} filename={result.name} label="Download redacted PDF" />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default RedactPdfTool;
