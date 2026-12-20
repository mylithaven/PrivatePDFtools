import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, X } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { formatFileSize, getFriendlyErrorMessage } from '../../lib';
import { imagesToPdf, type ImageToPdfPageSize } from '../../services/pdfService';

interface ImageItem {
  id: string;
  file: File;
  previewUrl: string;
}

export interface ImagesToPdfToolProps {
  onBack: () => void;
}

export function ImagesToPdfTool({ onBack }: ImagesToPdfToolProps) {
  const [items, setItems] = useState<ImageItem[]>([]);
  const [pageSize, setPageSize] = useState<ImageToPdfPageSize>('a4');
  const [marginPt, setMarginPt] = useState<number>(24);
  const [outputName, setOutputName] = useState('images');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultName, setResultName] = useState('');
  const [resultPages, setResultPages] = useState(0);

  const idCounter = useRef(0);
  const itemsRef = useRef<ImageItem[]>([]);
  itemsRef.current = items;

  useEffect(() => {
    return () => {
      for (const item of itemsRef.current) {
        URL.revokeObjectURL(item.previewUrl);
      }
    };
  }, []);

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResultBlob(null);
    setResultName('');
    setResultPages(0);
  };

  const handleFilesChange = (nextFiles: File[]) => {
    const existing = new Set(items.map((i) => i.file));
    const added = nextFiles.filter((f) => !existing.has(f));
    if (added.length === 0) return;

    clearResult();
    const newItems: ImageItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `img-${idCounter.current}`,
        file,
        previewUrl: URL.createObjectURL(file),
      };
    });
    setItems((prev) => [...prev, ...newItems]);
  };

  const removeItem = (id: string) => {
    clearResult();
    setItems((prev) => {
      const target = prev.find((i) => i.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((i) => i.id !== id);
    });
  };

  const moveItem = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= items.length || fromIndex === toIndex) return;
    clearResult();
    setItems((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  };

  const handleConvert = async () => {
    if (items.length === 0 || status === 'processing') return;

    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage('Preparing images…');

    try {
      const output = await imagesToPdf(
        items.map((i) => i.file),
        { pageSize, marginPt, outputFilename: outputName },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );
      setResultBlob(output.blob);
      setResultName(output.name);
      setResultPages(output.pageCount);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    }
  };

  const handleReset = () => {
    for (const item of items) {
      URL.revokeObjectURL(item.previewUrl);
    }
    setItems([]);
    setOutputName('images');
    clearResult();
  };

  const isProcessing = status === 'processing';

  return (
    <ToolLayout
      title="Images to PDF"
      description="Combine multiple JPG, PNG, or WebP images into a single PDF document."
      onBack={onBack}
      backLabel="PDF Tools"
      onReset={items.length > 0 || resultBlob ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={items.map((i) => i.file)}
            onFilesChange={handleFilesChange}
            accept="image/*"
            multiple
            disabled={isProcessing}
            showFileList={false}
            label="Add images"
            hint="Tap to browse or drag and drop JPG, PNG, or WebP images"
          />

          {items.length > 0 && (
            <div className="space-y-[var(--space-2)]">
              <p
                className="px-1 tabular-nums"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
              >
                {items.length} image{items.length === 1 ? '' : 's'}
              </p>

              <ul
                className="divide-y overflow-hidden rounded-[var(--radius-lg)] border"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {items.map((item, index) => (
                  <li
                    key={item.id}
                    className="flex items-center gap-[var(--space-3)] p-[var(--space-3)]"
                    style={{ borderColor: 'var(--color-border)' }}
                  >
                    <div
                      className="h-14 w-14 shrink-0 overflow-hidden rounded-[var(--radius-sm)] border"
                      style={{
                        backgroundColor: 'var(--color-bg)',
                        borderColor: 'var(--color-border)',
                      }}
                    >
                      <img
                        src={item.previewUrl}
                        alt={item.file.name}
                        className="h-full w-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p
                        className="truncate font-medium"
                        style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                      >
                        {item.file.name}
                      </p>
                      <p
                        className="mt-0.5 tabular-nums"
                        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                      >
                        {index + 1} · {formatFileSize(item.file.size)}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center">
                      <button
                        type="button"
                        onClick={() => moveItem(index, index - 1)}
                        disabled={isProcessing || index === 0}
                        aria-label={`Move ${item.file.name} up`}
                        className="flex h-11 w-10 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-30"
                        style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
                      >
                        <ArrowUp size={16} strokeWidth={1.75} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveItem(index, index + 1)}
                        disabled={isProcessing || index === items.length - 1}
                        aria-label={`Move ${item.file.name} down`}
                        className="flex h-11 w-10 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-30"
                        style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
                      >
                        <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        disabled={isProcessing}
                        aria-label={`Remove ${item.file.name}`}
                        className="flex h-11 w-10 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-30"
                        style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
                      >
                        <X size={17} strokeWidth={1.75} aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      }
      settings={
        items.length > 0 ? (
          <div className="space-y-[var(--space-4)]">
            <div className="space-y-[var(--space-2)]">
              <span
                className="block font-medium"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                Page size
              </span>
              <div
                role="group"
                aria-label="Page size"
                className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] p-1"
                style={{ backgroundColor: 'var(--color-bg)' }}
              >
                {([
                  { id: 'fit', label: 'Fit image' },
                  { id: 'a4', label: 'A4' },
                  { id: 'letter', label: 'Letter' },
                ] as const).map((option) => {
                  const active = pageSize === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      disabled={isProcessing}
                      onClick={() => {
                        setPageSize(option.id);
                        clearResult();
                      }}
                      className="min-h-[40px] rounded-[var(--radius-sm)] px-[var(--space-2)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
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
            </div>

            <div className="space-y-[var(--space-2)]">
              <span
                className="block font-medium"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                Margin
              </span>
              <div
                role="group"
                aria-label="Margin"
                className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] p-1"
                style={{ backgroundColor: 'var(--color-bg)' }}
              >
                {([
                  { value: 0, label: 'None' },
                  { value: 24, label: 'Small' },
                  { value: 48, label: 'Large' },
                ] as const).map((option) => {
                  const active = marginPt === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={active}
                      disabled={isProcessing}
                      onClick={() => {
                        setMarginPt(option.value);
                        clearResult();
                      }}
                      className="min-h-[40px] rounded-[var(--radius-sm)] px-[var(--space-2)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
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
            </div>

            <div className="space-y-[var(--space-2)]">
              <label
                htmlFor="images-pdf-filename"
                className="block font-medium"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                Output filename
              </label>
              <div className="flex items-center gap-[var(--space-2)]">
                <input
                  id="images-pdf-filename"
                  type="text"
                  value={outputName}
                  onChange={(e) => {
                    setOutputName(e.target.value);
                    clearResult();
                  }}
                  disabled={isProcessing}
                  placeholder="images"
                  className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                />
                <span
                  className="shrink-0 font-medium"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  .pdf
                </span>
              </div>
            </div>
          </div>
        ) : undefined
      }
      actions={
        items.length > 0 ? (
          <button
            type="button"
            onClick={handleConvert}
            disabled={isProcessing}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {isProcessing ? 'Creating PDF…' : 'Create PDF'}
          </button>
        ) : undefined
      }
      result={
        status !== 'idle' || resultBlob ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {resultBlob && status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {resultName} · {resultPages} page{resultPages === 1 ? '' : 's'} ·{' '}
                  {formatFileSize(resultBlob.size)}
                </p>
                <DownloadButton blob={resultBlob} filename={resultName} label="Download PDF" />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default ImagesToPdfTool;
