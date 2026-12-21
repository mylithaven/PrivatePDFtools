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
  Calendar,
  ChevronLeft,
  ChevronRight,
  Eraser,
  FileText,
  Info,
  Loader2,
  PenTool,
  Plus,
  Trash2,
  Type,
  Undo2,
} from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { formatFileSize, getFriendlyErrorMessage, isPasswordRequiredError } from '../../lib';
import {
  SIGN_INK_HEX,
  applySignatureToPdf,
  renderPdfPageForSigning,
  type RenderedSignPage,
  type SignInkColor,
  type SignOverlayItem,
} from '../../services/signPdfService';

export interface SignPdfToolProps {
  onBack: () => void;
}

interface StrokePoint {
  x: number;
  y: number;
}

interface SignatureStroke {
  points: StrokePoint[];
  color: string;
  width: number;
}

const INK_OPTIONS: Array<{ id: SignInkColor; label: string }> = [
  { id: 'black', label: 'Black' },
  { id: 'blue', label: 'Blue' },
  { id: 'red', label: 'Red' },
  { id: 'gray', label: 'Gray' },
];

const STROKE_WIDTHS: Array<{ value: number; label: string }> = [
  { value: 2, label: 'Thin' },
  { value: 3.5, label: 'Medium' },
  { value: 5.5, label: 'Bold' },
];

function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function formatTodayDate(): string {
  const now = new Date();
  return now.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function renderStrokesToCanvas(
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

function exportTrimmedSignature(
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
      ctx.quadraticCurveTo(p.x * fullW, p.y * fullH, ((p.x + next.x) / 2) * fullW, ((p.y + next.y) / 2) * fullH);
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

export function SignPdfTool({ onBack }: SignPdfToolProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [metaError, setMetaError] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [pagePreview, setPagePreview] = useState<RenderedSignPage | null>(null);
  const [pageLoading, setPageLoading] = useState(false);
  const [pageRenderSize, setPageRenderSize] = useState({ width: 0, height: 0 });

  // Signature pad state
  const padCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [strokes, setStrokes] = useState<SignatureStroke[]>([]);
  const activeStrokeRef = useRef<SignatureStroke | null>(null);
  const [padColor, setPadColor] = useState<SignInkColor>('black');
  const [padStrokeWidth, setPadStrokeWidth] = useState(3.5);
  const [padHint, setPadHint] = useState<string | null>(null);

  // Text / date composer state
  const [textInput, setTextInput] = useState('');
  const [textColor, setTextColor] = useState<SignInkColor>('black');
  const [textFontSize, setTextFontSize] = useState(14);

  // Placed overlays across pages
  const [items, setItems] = useState<SignOverlayItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<DragState | null>(null);

  // Output state
  const [outputFilename, setOutputFilename] = useState('');
  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');
  const [replacedChars, setReplacedChars] = useState(0);

  const file = files[0] ?? null;
  const isSaving = status === 'processing';
  const totalPages = pagePreview?.pageCount ?? 0;

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setDownloadBlob(null);
    setDownloadName('');
    setReplacedChars(0);
  };

  const loadPage = useCallback(
    async (targetFile: File, pageNumber: number, password?: string) => {
      setPageLoading(true);
      setMetaError(null);
      setPasswordError(null);
      try {
        const rendered = await renderPdfPageForSigning(targetFile, pageNumber, password, 960);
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

  // Repaint signature canvas on stroke change or resize
  useEffect(() => {
    const canvas = padCanvasRef.current;
    if (!canvas) return;
    renderStrokesToCanvas(canvas, strokes, activeStrokeRef.current);

    const onResize = () => {
      if (padCanvasRef.current) {
        renderStrokesToCanvas(padCanvasRef.current, strokes, activeStrokeRef.current);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [strokes]);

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

  const handleFilesChange = (nextFiles: File[]) => {
    clearResult();
    const selected = nextFiles.slice(0, 1);
    setFiles(selected);
    setItems([]);
    setSelectedId(null);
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
    setOutputFilename(`${base}-signed`);
    void loadPage(selected[0], 1);
  };

  const handlePageChange = (nextPage: number) => {
    if (!file || totalPages === 0 || pageLoading) return;
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    if (clamped === currentPage && pagePreview?.pageNumber === clamped) return;
    setSelectedId(null);
    void loadPage(file, clamped, pdfPassword);
  };

  // Signature pad pointer handlers
  const getPadPoint = (e: ReactPointerEvent<HTMLCanvasElement>): StrokePoint => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width))),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height))),
    };
  };

  const handlePadPointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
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

  const handlePadPointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!activeStrokeRef.current) return;
    e.preventDefault();
    activeStrokeRef.current.points.push(getPadPoint(e));
    renderStrokesToCanvas(e.currentTarget, strokes, activeStrokeRef.current);
  };

  const finishPadStroke = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const finished = activeStrokeRef.current;
    if (!finished) return;
    activeStrokeRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setStrokes((prev) => [...prev, finished]);
  };

  const handlePlaceSignature = () => {
    if (!pagePreview) {
      setPadHint('Choose a PDF first, then place your signature.');
      return;
    }
    const canvas = padCanvasRef.current;
    const rect = canvas?.getBoundingClientRect();
    const exported = exportTrimmedSignature(strokes, rect?.width ?? 360, rect?.height ?? 140);
    if (!exported) {
      setPadHint('Draw your signature in the box above first.');
      return;
    }

    const pageAspect = pagePreview.pageWidthPt / Math.max(1, pagePreview.pageHeightPt);
    let normW = 0.28;
    let normH = (normW * pageAspect) / exported.aspectRatio;
    if (normH > 0.24) {
      normH = 0.24;
      normW = (normH * exported.aspectRatio) / pageAspect;
    }

    const id = createId('sig');
    const newItem: SignOverlayItem = {
      id,
      kind: 'signature',
      pageNumber: currentPage,
      dataUrl: exported.dataUrl,
      x: Math.max(0.05, Math.min(0.95 - normW, 0.5 - normW / 2)),
      y: Math.max(0.05, Math.min(0.95 - normH, 0.72 - normH / 2)),
      width: normW,
      height: normH,
    };

    setItems((prev) => [...prev, newItem]);
    setSelectedId(id);
    setPadHint(null);
    clearResult();
  };

  const handleAddTextOrDate = (kind: 'text' | 'date', value: string) => {
    if (!pagePreview) return;
    const clean = value.trim();
    if (!clean) return;
    const id = createId(kind);
    const newItem: SignOverlayItem = {
      id,
      kind,
      pageNumber: currentPage,
      text: clean,
      x: 0.12,
      y: kind === 'date' ? 0.8 : 0.62,
      fontSizePt: textFontSize,
      color: textColor,
    };
    setItems((prev) => [...prev, newItem]);
    setSelectedId(id);
    if (kind === 'text') setTextInput('');
    clearResult();
  };

  // Overlay drag/resize on the page preview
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
    clearResult();
  };

  const endOverlayDrag = (e: ReactPointerEvent<HTMLElement>) => {
    if (!dragRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
  };

  const handleSave = async () => {
    if (!file || items.length === 0 || isSaving) return;
    clearResult();
    setStatus('processing');
    setProgress(5);
    setStatusMessage('Preparing signed PDF…');

    try {
      const output = await applySignatureToPdf(
        file,
        items,
        { password: pdfPassword, outputFilename },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );
      setDownloadBlob(output.blob);
      setDownloadName(output.name);
      setReplacedChars(output.replacedCharacters);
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
    setItems([]);
    setSelectedId(null);
    setStrokes([]);
    setTextInput('');
    setOutputFilename('');
    setPadHint(null);
    clearResult();
  };

  const currentPageItems = useMemo(
    () => items.filter((it) => it.pageNumber === currentPage),
    [items, currentPage]
  );

  const selectedItem = useMemo(
    () => items.find((it) => it.id === selectedId) ?? null,
    [items, selectedId]
  );

  const fontScalePxPerPt =
    pagePreview && pageRenderSize.width > 0
      ? pageRenderSize.width / Math.max(1, pagePreview.pageWidthPt)
      : 1;

  return (
    <ToolLayout
      title="Sign PDF"
      description="Draw a signature, add typed text or today’s date, place and resize it on any page, and save locally."
      onBack={onBack}
      backLabel="PDF Tools"
      onReset={file || items.length > 0 || downloadBlob ? handleReset : undefined}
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
              Adds a visual signature, text, or date image to your PDF directly in your browser (not a cryptographic certificate signature).
            </p>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={isSaving}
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
              note="Used only in memory to open and sign this PDF."
              onSubmit={(pwd) => void loadPage(file, 1, pwd)}
            />
          )}
        </div>
      }
      settings={
        <div className="space-y-[var(--space-6)]">
          {/* Signature drawing pad */}
          <div className="space-y-[var(--space-3)]">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <PenTool size={16} strokeWidth={1.75} style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
                <h2
                  className="font-semibold"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  Draw signature
                </h2>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={strokes.length === 0 || isSaving}
                  onClick={() => setStrokes((prev) => prev.slice(0, -1))}
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium disabled:opacity-40"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  <Undo2 size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>Undo</span>
                </button>
                <button
                  type="button"
                  disabled={strokes.length === 0 || isSaving}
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
                  <span>Clear</span>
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
                ref={padCanvasRef}
                aria-label="Signature drawing pad"
                onPointerDown={handlePadPointerDown}
                onPointerMove={handlePadPointerMove}
                onPointerUp={finishPadStroke}
                onPointerCancel={finishPadStroke}
                className="block h-36 w-full cursor-crosshair touch-none select-none sm:h-40"
              />
              {strokes.length === 0 && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="text-[var(--text-xs)] text-slate-400">
                    Sign here with mouse, finger, or stylus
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
                <div className="flex items-center gap-1.5" role="group" aria-label="Signature ink color">
                  {INK_OPTIONS.map((opt) => {
                    const active = padColor === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-label={`${opt.label} ink`}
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
                  aria-label="Pen thickness"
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
                        {sw.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={handlePlaceSignature}
                disabled={isSaving}
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-4)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                style={{
                  backgroundColor: 'var(--color-accent-soft)',
                  borderColor: 'var(--color-accent)',
                  color: 'var(--color-accent)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                <Plus size={15} strokeWidth={2} aria-hidden="true" />
                <span>Place signature on page{totalPages > 0 ? ` ${currentPage}` : ''}</span>
              </button>
            </div>

            {padHint && (
              <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-warning)' }}>
                {padHint}
              </p>
            )}
          </div>

          {/* Text / Date adder */}
          <div
            className="space-y-[var(--space-3)] border-t pt-[var(--space-5)]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div className="flex items-center gap-2">
              <Type size={16} strokeWidth={1.75} style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
              <h2
                className="font-semibold"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                Add typed text or date
              </h2>
            </div>

            <div className="flex flex-col gap-[var(--space-2)] sm:flex-row">
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && textInput.trim() && pagePreview) {
                    e.preventDefault();
                    handleAddTextOrDate('text', textInput);
                  }
                }}
                placeholder="Type your name, initials, or note…"
                aria-label="Text to add to PDF"
                disabled={isSaving}
                className="min-h-[42px] flex-1 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
              <button
                type="button"
                disabled={!pagePreview || !textInput.trim() || isSaving}
                onClick={() => handleAddTextOrDate('text', textInput)}
                className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-4)] text-[var(--text-sm)] font-medium disabled:opacity-45"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              >
                <Plus size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>Add text</span>
              </button>
              <button
                type="button"
                disabled={!pagePreview || isSaving}
                onClick={() => handleAddTextOrDate('date', formatTodayDate())}
                className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-4)] text-[var(--text-sm)] font-medium disabled:opacity-45"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              >
                <Calendar size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>Add today’s date</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-[var(--space-4)]">
              <div className="flex items-center gap-2">
                <span className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  Color
                </span>
                <div className="flex items-center gap-1" role="group" aria-label="Text color">
                  {INK_OPTIONS.map((opt) => {
                    const active = textColor === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-label={`${opt.label} text`}
                        aria-pressed={active}
                        onClick={() => setTextColor(opt.id)}
                        className="flex h-6 w-6 items-center justify-center rounded-full border-2"
                        style={{
                          borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                        }}
                      >
                        <span
                          className="block h-3.5 w-3.5 rounded-full"
                          style={{ backgroundColor: SIGN_INK_HEX[opt.id] }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="sign-text-size"
                  className="text-[var(--text-xs)]"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  Size
                </label>
                <input
                  id="sign-text-size"
                  type="range"
                  min={10}
                  max={36}
                  step={1}
                  value={textFontSize}
                  onChange={(e) => setTextFontSize(Number(e.target.value))}
                  className="w-28 accent-[var(--color-accent)]"
                />
                <span
                  className="tabular-nums text-[var(--text-xs)]"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {textFontSize} pt
                </span>
              </div>
            </div>
          </div>

          {/* Interactive PDF page placement preview */}
          {(pageLoading || pagePreview) && (
            <div
              className="space-y-[var(--space-3)] border-t pt-[var(--space-5)]"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
                <div>
                  <h2
                    className="font-semibold"
                    style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                  >
                    Place &amp; resize on page
                  </h2>
                  <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    Drag an item to move it. Drag its bottom-right corner to resize.
                  </p>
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
                    onClick={() => setSelectedId(null)}
                    className="relative mx-auto w-full max-w-[680px] select-none overflow-hidden rounded-[var(--radius-sm)] bg-white shadow-sm ring-1 ring-black/10"
                  >
                    <img
                      src={pagePreview.dataUrl}
                      alt={`PDF page ${currentPage} preview`}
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
                            aria-label="Signature placement"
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
                              alt="Placed signature"
                              draggable={false}
                              className="pointer-events-none block h-full w-full select-none object-fill"
                            />
                            {isSelected && (
                              <button
                                type="button"
                                aria-label="Resize signature"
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
                          aria-label={`${item.kind === 'date' ? 'Date' : 'Text'} placement`}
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
                              aria-label="Resize text"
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

              {/* Selected item quick controls */}
              {selectedItem && (
                <div
                  className="flex flex-wrap items-center justify-between gap-[var(--space-3)] rounded-[var(--radius-md)] border p-[var(--space-3)]"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <div className="flex flex-wrap items-center gap-[var(--space-3)]">
                    <span className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
                      Selected: {selectedItem.kind === 'signature' ? 'Signature' : selectedItem.kind === 'date' ? 'Date' : 'Text'} (p. {selectedItem.pageNumber})
                    </span>
                    {selectedItem.kind === 'signature' ? (
                      <label className="flex items-center gap-2 text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                        <span>Width</span>
                        <input
                          type="range"
                          min={8}
                          max={80}
                          step={1}
                          value={Math.round(selectedItem.width * 100)}
                          onChange={(e) => {
                            const nextW = Number(e.target.value) / 100;
                            setItems((prev) =>
                              prev.map((it) => {
                                if (it.id !== selectedItem.id || it.kind !== 'signature') return it;
                                const ratio = it.width / Math.max(0.01, it.height);
                                const clampedW = Math.min(1 - it.x, nextW);
                                const nextH = Math.min(1 - it.y, clampedW / ratio);
                                return { ...it, width: nextH * ratio, height: nextH };
                              })
                            );
                            clearResult();
                          }}
                          className="w-28 accent-[var(--color-accent)]"
                        />
                        <span className="tabular-nums">{Math.round(selectedItem.width * 100)}%</span>
                      </label>
                    ) : (
                      <label className="flex items-center gap-2 text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                        <span>Size</span>
                        <input
                          type="range"
                          min={8}
                          max={48}
                          step={1}
                          value={selectedItem.fontSizePt}
                          onChange={(e) => {
                            const nextSize = Number(e.target.value);
                            setItems((prev) =>
                              prev.map((it) =>
                                it.id === selectedItem.id && it.kind !== 'signature'
                                  ? { ...it, fontSizePt: nextSize }
                                  : it
                              )
                            );
                            clearResult();
                          }}
                          className="w-28 accent-[var(--color-accent)]"
                        />
                        <span className="tabular-nums">{selectedItem.fontSizePt} pt</span>
                      </label>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setItems((prev) => prev.filter((it) => it.id !== selectedItem.id));
                      setSelectedId(null);
                      clearResult();
                    }}
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium"
                    style={{
                      backgroundColor: 'var(--color-surface)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-error)',
                    }}
                  >
                    <Trash2 size={13} strokeWidth={1.75} aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                </div>
              )}

              {/* All placed items list */}
              {items.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {items.map((it) => {
                    const active = it.id === selectedId;
                    const label =
                      it.kind === 'signature'
                        ? 'Signature'
                        : it.text.length > 18
                          ? `${it.text.slice(0, 18)}…`
                          : it.text;
                    return (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(it.id);
                          if (it.pageNumber !== currentPage) {
                            handlePageChange(it.pageNumber);
                          }
                        }}
                        className="inline-flex min-h-[32px] items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium"
                        style={{
                          backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-surface)',
                          borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                          color: active ? 'var(--color-accent)' : 'var(--color-text)',
                        }}
                      >
                        <span>{label}</span>
                        <span style={{ color: 'var(--color-text-muted)' }}>p.{it.pageNumber}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="max-w-sm space-y-1.5 pt-1">
                <label
                  htmlFor="sign-pdf-filename"
                  className="block text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  Output filename
                </label>
                <input
                  id="sign-pdf-filename"
                  type="text"
                  value={outputFilename}
                  disabled={isSaving}
                  onChange={(e) => {
                    setOutputFilename(e.target.value);
                    clearResult();
                  }}
                  placeholder="signed-document"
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
          )}
        </div>
      }
      actions={
        <button
          type="button"
          onClick={() => void handleSave()}
          disabled={!file || items.length === 0 || isSaving}
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          {isSaving ? 'Saving signed PDF…' : 'Save signed PDF'}
        </button>
      }
      result={
        status !== 'idle' || downloadBlob ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {replacedChars > 0 && status === 'success' && (
              <div
                className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
                style={{
                  backgroundColor: 'var(--color-warning-soft)',
                  borderColor: 'var(--color-warning)',
                  color: 'var(--color-warning)',
                }}
              >
                <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                <p className="leading-snug">
                  {replacedChars} character{replacedChars === 1 ? ' was' : 's were'} not supported by the built-in Helvetica font and replaced with &ldquo;?&rdquo;.
                </p>
              </div>
            )}
            {downloadBlob && status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {downloadName} · {formatFileSize(downloadBlob.size)}
                </p>
                <DownloadButton blob={downloadBlob} filename={downloadName} label="Download signed PDF" />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default SignPdfTool;
