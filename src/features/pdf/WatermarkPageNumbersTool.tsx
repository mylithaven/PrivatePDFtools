import { useMemo, useState } from 'react';
import { AlertCircle, FileText, Loader2 } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { formatFileSize, getFriendlyErrorMessage, isPasswordRequiredError } from '../../lib';
import {
  applyWatermarkAndPageNumbers,
  parsePageRanges,
  renderPdfFirstPageThumbnail,
  type PageNumberFormat,
  type PageNumberPosition,
  type WatermarkPosition,
} from '../../services/pdfService';

const WATERMARK_POSITIONS: Array<{ id: WatermarkPosition; label: string }> = [
  { id: 'top-left', label: 'Top left' },
  { id: 'top-right', label: 'Top right' },
  { id: 'center', label: 'Center' },
  { id: 'bottom-left', label: 'Bottom left' },
  { id: 'bottom-right', label: 'Bottom right' },
];

const PAGE_NUMBER_POSITIONS: Array<{ id: PageNumberPosition; label: string }> = [
  { id: 'top-left', label: 'Top left' },
  { id: 'top-center', label: 'Top center' },
  { id: 'top-right', label: 'Top right' },
  { id: 'bottom-left', label: 'Bottom left' },
  { id: 'bottom-center', label: 'Bottom center' },
  { id: 'bottom-right', label: 'Bottom right' },
];

const PAGE_NUMBER_FORMATS: Array<{ id: PageNumberFormat; label: string }> = [
  { id: 'number', label: '1' },
  { id: 'page-x', label: 'Page 1' },
  { id: 'x-of-y', label: '1 / N' },
  { id: 'page-x-of-y', label: 'Page 1 of N' },
];

export interface WatermarkPageNumbersToolProps {
  onBack: () => void;
}

export function WatermarkPageNumbersTool({ onBack }: WatermarkPageNumbersToolProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [metaLoading, setMetaLoading] = useState(false);
  const [metaError, setMetaError] = useState<string | null>(null);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);

  // Range selector
  const [rangeMode, setRangeMode] = useState<'all' | 'custom'>('all');
  const [rangeInput, setRangeInput] = useState('');

  // Watermark options
  const [wmEnabled, setWmEnabled] = useState(true);
  const [wmText, setWmText] = useState('CONFIDENTIAL');
  const [wmOpacity, setWmOpacity] = useState(25);
  const [wmSize, setWmSize] = useState(48);
  const [wmRotation, setWmRotation] = useState(-35);
  const [wmPosition, setWmPosition] = useState<WatermarkPosition>('center');

  // Page number options
  const [pnEnabled, setPnEnabled] = useState(false);
  const [pnPosition, setPnPosition] = useState<PageNumberPosition>('bottom-center');
  const [pnStart, setPnStart] = useState('1');
  const [pnFormat, setPnFormat] = useState<PageNumberFormat>('x-of-y');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');

  const file = files[0] ?? null;

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setDownloadBlob(null);
    setDownloadName('');
  };

  const loadPdfMeta = (target: File, password?: string) => {
    setMetaLoading(true);
    setMetaError(null);
    setPasswordError(null);

    void renderPdfFirstPageThumbnail(target, 120, password)
      .then((res) => {
        setThumbnailUrl(res.thumbnailUrl);
        setPageCount(res.pageCount);
        setRangeInput(res.pageCount > 1 ? `1-${res.pageCount}` : '1');
        setNeedsPassword(false);
        setPasswordError(null);
        setPdfPassword(password);
        setMetaLoading(false);
      })
      .catch((err) => {
        const message = getFriendlyErrorMessage(err);
        if (isPasswordRequiredError(err)) {
          setNeedsPassword(true);
          setPasswordError(password ? message : null);
          setPdfPassword(undefined);
        } else {
          setNeedsPassword(false);
          setMetaError(message);
        }
        setMetaLoading(false);
      });
  };

  const handleFilesChange = (nextFiles: File[]) => {
    clearResult();
    setMetaError(null);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);
    setThumbnailUrl(null);
    setPageCount(null);
    setRangeInput('');

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setMetaLoading(false);
      return;
    }

    loadPdfMeta(selected[0]);
  };

  const parsedRange = useMemo(() => {
    if (rangeMode !== 'custom' || !pageCount) {
      return { pages: undefined as number[] | undefined, error: null as string | null };
    }
    if (!rangeInput.trim()) {
      return { pages: null as number[] | null, error: 'Enter a page range (e.g. 1-3, 5).' };
    }
    try {
      const groups = parsePageRanges(rangeInput, pageCount);
      const flat = Array.from(new Set(groups.flat())).sort((a, b) => a - b);
      return { pages: flat, error: null as string | null };
    } catch (err) {
      return { pages: null as number[] | null, error: getFriendlyErrorMessage(err) };
    }
  }, [rangeMode, rangeInput, pageCount]);

  const handleApply = async () => {
    if (!file || !pageCount || status === 'processing') return;

    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage('Preparing PDF…');

    try {
      const output = await applyWatermarkAndPageNumbers(
        file,
        {
          watermark: {
            enabled: wmEnabled,
            text: wmText,
            opacity: wmOpacity / 100,
            fontSize: wmSize,
            rotation: wmRotation,
            position: wmPosition,
          },
          pageNumbers: {
            enabled: pnEnabled,
            position: pnPosition,
            startNumber: Math.max(0, Number(pnStart) || 1),
            format: pnFormat,
          },
          pageNumbersToApply:
            rangeMode === 'custom' && parsedRange.pages ? parsedRange.pages : undefined,
          password: pdfPassword,
        },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );

      setDownloadBlob(output.blob);
      setDownloadName(output.name);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    }
  };

  const handleReset = () => {
    setFiles([]);
    setPageCount(null);
    setThumbnailUrl(null);
    setMetaLoading(false);
    setMetaError(null);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);
    setRangeMode('all');
    setRangeInput('');
    clearResult();
  };

  const isProcessing = status === 'processing';
  const hasValidStamp = (wmEnabled && wmText.trim().length > 0) || pnEnabled;
  const hasValidRange = rangeMode === 'all' || (!parsedRange.error && !!parsedRange.pages?.length);
  const canApply = !!file && !!pageCount && !metaError && !isProcessing && hasValidStamp && hasValidRange;

  return (
    <ToolLayout
      title="Watermark & Page Numbers"
      description="Stamp a text watermark, page numbers, or both onto selected pages of a PDF."
      onBack={onBack}
      backLabel="PDF Tools"
      onReset={file || downloadBlob ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? 'Replace PDF file' : 'Choose a PDF file'}
            hint="Tap to browse or drag and drop a single PDF"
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
                className="flex h-16 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-sm)] border"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {metaLoading && (
                  <Loader2
                    size={16}
                    strokeWidth={2}
                    className="animate-spin"
                    style={{ color: 'var(--color-text-muted)' }}
                    aria-hidden="true"
                  />
                )}
                {!metaLoading && thumbnailUrl && (
                  <img
                    src={thumbnailUrl}
                    alt={`First page preview of ${file.name}`}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}
                {!metaLoading && !thumbnailUrl && (
                  metaError ? (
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
                  )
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
                  {pageCount !== null && (
                    <>
                      {' · '}
                      {pageCount} page{pageCount === 1 ? '' : 's'}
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
              busy={metaLoading}
              note="Used only in memory to unlock this file. Unlocked PDF pages are rebuilt from rendered images when saving."
              onSubmit={(pwd) => loadPdfMeta(file, pwd)}
            />
          )}
        </div>
      }
      settings={
        file && pageCount && !metaError ? (
          <div className="space-y-[var(--space-6)]">
            {/* Page Range Selector */}
            <div className="space-y-[var(--space-2)]">
              <span
                className="block font-semibold"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                Pages to update
              </span>
              <div
                role="group"
                aria-label="Pages to update"
                className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
                style={{ backgroundColor: 'var(--color-bg)' }}
              >
                {([
                  { id: 'all', label: `All pages (${pageCount})` },
                  { id: 'custom', label: 'Custom range' },
                ] as const).map((option) => {
                  const active = rangeMode === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      disabled={isProcessing}
                      onClick={() => {
                        setRangeMode(option.id);
                        clearResult();
                      }}
                      className="min-h-[40px] rounded-[var(--radius-sm)] px-2 text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                      style={{
                        backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                        color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                        boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                        outlineColor: 'var(--color-accent)',
                      }}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              {rangeMode === 'custom' && (
                <div className="space-y-1 pt-1">
                  <input
                    type="text"
                    value={rangeInput}
                    onChange={(e) => {
                      setRangeInput(e.target.value);
                      clearResult();
                    }}
                    disabled={isProcessing}
                    placeholder="e.g. 1-3, 5"
                    aria-label="Custom page range"
                    className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: parsedRange.error ? 'var(--color-error)' : 'var(--color-border)',
                      color: 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  />
                  {parsedRange.error ? (
                    <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                      {parsedRange.error}
                    </p>
                  ) : (
                    parsedRange.pages && (
                      <p
                        className="tabular-nums text-[var(--text-xs)]"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        Applies to {parsedRange.pages.length} page
                        {parsedRange.pages.length === 1 ? '' : 's'}
                      </p>
                    )
                  )}
                </div>
              )}
            </div>

            {/* Watermark Section */}
            <div
              className="space-y-[var(--space-3)] border-t pt-[var(--space-5)]"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <div className="flex items-center justify-between gap-[var(--space-3)]">
                <span
                  className="font-semibold"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  Text watermark
                </span>
                <button
                  type="button"
                  aria-pressed={wmEnabled}
                  disabled={isProcessing}
                  onClick={() => {
                    setWmEnabled((v) => !v);
                    clearResult();
                  }}
                  className="min-h-[36px] rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: wmEnabled ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                    borderColor: wmEnabled ? 'var(--color-accent)' : 'var(--color-border)',
                    color: wmEnabled ? 'var(--color-accent)' : 'var(--color-text-muted)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  {wmEnabled ? 'On' : 'Off'}
                </button>
              </div>

              {wmEnabled && (
                <div className="space-y-[var(--space-3)]">
                  <div className="space-y-1">
                    <label
                      htmlFor="wm-text"
                      className="block text-[var(--text-xs)] font-medium"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      Watermark text
                    </label>
                    <input
                      id="wm-text"
                      type="text"
                      value={wmText}
                      onChange={(e) => {
                        setWmText(e.target.value);
                        clearResult();
                      }}
                      disabled={isProcessing}
                      placeholder="CONFIDENTIAL"
                      className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                      style={{
                        backgroundColor: 'var(--color-bg)',
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-text)',
                        outlineColor: 'var(--color-accent)',
                      }}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-3">
                    <div className="space-y-1">
                      <div className="flex justify-between text-[var(--text-xs)]">
                        <label htmlFor="wm-opacity" style={{ color: 'var(--color-text)' }}>
                          Opacity
                        </label>
                        <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                          {wmOpacity}%
                        </span>
                      </div>
                      <input
                        id="wm-opacity"
                        type="range"
                        min={5}
                        max={100}
                        step={5}
                        value={wmOpacity}
                        disabled={isProcessing}
                        onChange={(e) => {
                          setWmOpacity(Number(e.target.value));
                          clearResult();
                        }}
                        className="w-full accent-[var(--color-accent)]"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[var(--text-xs)]">
                        <label htmlFor="wm-size" style={{ color: 'var(--color-text)' }}>
                          Size
                        </label>
                        <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                          {wmSize} pt
                        </span>
                      </div>
                      <input
                        id="wm-size"
                        type="range"
                        min={12}
                        max={120}
                        step={2}
                        value={wmSize}
                        disabled={isProcessing}
                        onChange={(e) => {
                          setWmSize(Number(e.target.value));
                          clearResult();
                        }}
                        className="w-full accent-[var(--color-accent)]"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[var(--text-xs)]">
                        <label htmlFor="wm-rotation" style={{ color: 'var(--color-text)' }}>
                          Rotation
                        </label>
                        <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                          {wmRotation}°
                        </span>
                      </div>
                      <input
                        id="wm-rotation"
                        type="range"
                        min={-90}
                        max={90}
                        step={5}
                        value={wmRotation}
                        disabled={isProcessing}
                        onChange={(e) => {
                          setWmRotation(Number(e.target.value));
                          clearResult();
                        }}
                        className="w-full accent-[var(--color-accent)]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span
                      className="block text-[var(--text-xs)] font-medium"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      Position
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                      {WATERMARK_POSITIONS.map((option) => {
                        const active = wmPosition === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            aria-pressed={active}
                            disabled={isProcessing}
                            onClick={() => {
                              setWmPosition(option.id);
                              clearResult();
                            }}
                            className="min-h-[40px] rounded-[var(--radius-sm)] border px-2 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                            style={{
                              backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                              borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                              color: active ? 'var(--color-accent)' : 'var(--color-text)',
                              outlineColor: 'var(--color-accent)',
                            }}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Page Numbers Section */}
            <div
              className="space-y-[var(--space-3)] border-t pt-[var(--space-5)]"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <div className="flex items-center justify-between gap-[var(--space-3)]">
                <span
                  className="font-semibold"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  Page numbers
                </span>
                <button
                  type="button"
                  aria-pressed={pnEnabled}
                  disabled={isProcessing}
                  onClick={() => {
                    setPnEnabled((v) => !v);
                    clearResult();
                  }}
                  className="min-h-[36px] rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: pnEnabled ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                    borderColor: pnEnabled ? 'var(--color-accent)' : 'var(--color-border)',
                    color: pnEnabled ? 'var(--color-accent)' : 'var(--color-text-muted)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  {pnEnabled ? 'On' : 'Off'}
                </button>
              </div>

              {pnEnabled && (
                <div className="space-y-[var(--space-3)]">
                  <div className="space-y-1">
                    <span
                      className="block text-[var(--text-xs)] font-medium"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      Position
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {PAGE_NUMBER_POSITIONS.map((option) => {
                        const active = pnPosition === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            aria-pressed={active}
                            disabled={isProcessing}
                            onClick={() => {
                              setPnPosition(option.id);
                              clearResult();
                            }}
                            className="min-h-[40px] rounded-[var(--radius-sm)] border px-2 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                            style={{
                              backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                              borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                              color: active ? 'var(--color-accent)' : 'var(--color-text)',
                              outlineColor: 'var(--color-accent)',
                            }}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2">
                    <div className="space-y-1">
                      <label
                        htmlFor="pn-start"
                        className="block text-[var(--text-xs)] font-medium"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        Start number
                      </label>
                      <input
                        id="pn-start"
                        type="number"
                        min={0}
                        inputMode="numeric"
                        value={pnStart}
                        onChange={(e) => {
                          setPnStart(e.target.value);
                          clearResult();
                        }}
                        disabled={isProcessing}
                        className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                        style={{
                          backgroundColor: 'var(--color-bg)',
                          borderColor: 'var(--color-border)',
                          color: 'var(--color-text)',
                          outlineColor: 'var(--color-accent)',
                        }}
                      />
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="pn-format"
                        className="block text-[var(--text-xs)] font-medium"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        Format
                      </label>
                      <select
                        id="pn-format"
                        value={pnFormat}
                        onChange={(e) => {
                          setPnFormat(e.target.value as PageNumberFormat);
                          clearResult();
                        }}
                        disabled={isProcessing}
                        className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                        style={{
                          backgroundColor: 'var(--color-bg)',
                          borderColor: 'var(--color-border)',
                          color: 'var(--color-text)',
                          outlineColor: 'var(--color-accent)',
                        }}
                      >
                        {PAGE_NUMBER_FORMATS.map((fmt) => (
                          <option key={fmt.id} value={fmt.id}>
                            {fmt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : undefined
      }
      actions={
        file && pageCount && !metaError ? (
          <button
            type="button"
            onClick={handleApply}
            disabled={!canApply}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {isProcessing ? 'Applying…' : 'Apply & build PDF'}
          </button>
        ) : undefined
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
                </p>
                <DownloadButton blob={downloadBlob} filename={downloadName} label="Download PDF" />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default WatermarkPageNumbersTool;
