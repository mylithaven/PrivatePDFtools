import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Download, Loader2, X } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import {
  checkFileSizeLimits,
  checkMegapixelLimit,
  formatFileSize,
  getFriendlyErrorMessage,
} from '../../lib';
import { downloadBlob } from '../../lib/download';
import {
  HEIC_ACCEPTED_TYPES,
  convertWithHeicSupport,
  createConvertedZip,
  detectInputKind,
  type HeicConvertResult,
  type HeicOutputFormat,
} from '../../services/heicConverterService';

interface ConvertedItem extends HeicConvertResult {
  id: string;
  originalName: string;
  originalSize: number;
  previewUrl: string;
  mpWarning: string | null;
}

interface FailedItem {
  id: string;
  originalName: string;
  message: string;
}

export interface HeicConverterToolProps {
  onBack: () => void;
}

const FORMAT_OPTIONS: Array<{ id: HeicOutputFormat; label: string }> = [
  { id: 'image/jpeg', label: 'JPG' },
  { id: 'image/png', label: 'PNG' },
];

export function HeicConverterTool({ onBack }: HeicConverterToolProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [format, setFormat] = useState<HeicOutputFormat>('image/jpeg');
  const [quality, setQuality] = useState<number>(90);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [results, setResults] = useState<ConvertedItem[]>([]);
  const [failures, setFailures] = useState<FailedItem[]>([]);
  const [zipLoading, setZipLoading] = useState(false);

  const previewUrlsRef = useRef<string[]>([]);

  const revokeAllPreviews = () => {
    for (const url of previewUrlsRef.current) {
      URL.revokeObjectURL(url);
    }
    previewUrlsRef.current = [];
  };

  useEffect(() => {
    return () => {
      revokeAllPreviews();
    };
  }, []);

  const clearResults = () => {
    revokeAllPreviews();
    setResults([]);
    setFailures([]);
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
  };

  const handleFilesChange = (nextFiles: File[]) => {
    clearResults();
    setFiles(nextFiles);
  };

  const handleRemoveFile = (index: number) => {
    clearResults();
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleConvert = async () => {
    if (files.length === 0 || status === 'processing') return;

    clearResults();
    setStatus('processing');
    setProgress(5);
    setStatusMessage(`Converting ${files.length} file${files.length === 1 ? '' : 's'}…`);

    const converted: ConvertedItem[] = [];
    const failed: FailedItem[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const basePercent = Math.round((i / files.length) * 90);
      setProgress(Math.max(5, basePercent));
      setStatusMessage(`Converting ${i + 1} of ${files.length}: ${file.name}`);

      try {
        const output = await convertWithHeicSupport(file, {
          format,
          quality: quality / 100,
          onStatus: (msg) => setStatusMessage(msg),
        });
        const previewUrl = URL.createObjectURL(output.blob);
        previewUrlsRef.current.push(previewUrl);
        const mp = checkMegapixelLimit(output.width, output.height, file.name);
        converted.push({
          ...output,
          id: `${file.name}-${i}-${Date.now()}`,
          originalName: file.name,
          originalSize: file.size,
          previewUrl,
          mpWarning: mp ? mp.message : null,
        });
      } catch (err) {
        failed.push({
          id: `${file.name}-${i}-err`,
          originalName: file.name,
          message: getFriendlyErrorMessage(err),
        });
      }
    }

    setResults(converted);
    setFailures(failed);
    setProgress(100);

    if (converted.length === 0) {
      setStatus('error');
      setStatusMessage(
        failed[0]?.message ?? 'Could not convert the selected file(s). Try another image.'
      );
      return;
    }

    setStatus('success');
    const targetLabel = format === 'image/jpeg' ? 'JPG' : 'PNG';
    setStatusMessage(
      failed.length > 0
        ? `Converted ${converted.length} of ${files.length} to ${targetLabel} (${failed.length} failed)`
        : `Converted ${converted.length} file${converted.length === 1 ? '' : 's'} to ${targetLabel}`
    );
  };

  const handleDownloadZip = async () => {
    if (results.length === 0 || zipLoading) return;
    setZipLoading(true);
    try {
      const zipBlob = await createConvertedZip(
        results.map((item) => ({ filename: item.filename, blob: item.blob }))
      );
      downloadBlob(zipBlob, `converted-${format === 'image/jpeg' ? 'jpg' : 'png'}.zip`);
    } catch (err) {
      setStatus('error');
      setStatusMessage(getFriendlyErrorMessage(err));
    } finally {
      setZipLoading(false);
    }
  };

  const handleReset = () => {
    clearResults();
    setFiles([]);
  };

  const isProcessing = status === 'processing';
  const sizeWarning = checkFileSizeLimits(files);
  const mpWarnings = results.filter((item) => item.mpWarning);
  const hasAnyHeic = files.some((f) => detectInputKind(f) === 'heic');

  return (
    <ToolLayout
      title="HEIC, AVIF & SVG to JPG/PNG"
      description="Convert iPhone HEIC/HEIF photos, AVIF pictures, and SVG graphics to JPG or PNG locally in your browser."
      onBack={onBack}
      backLabel="Image Tools"
      onReset={files.length > 0 || results.length > 0 ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept={HEIC_ACCEPTED_TYPES}
            multiple
            disabled={isProcessing}
            showFileList={false}
            label={files.length > 0 ? 'Add or replace files' : 'Choose HEIC, AVIF, or SVG files'}
            hint="Select one or more .heic, .heif, .avif, or .svg files"
          />

          {sizeWarning && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-warning)',
                color: 'var(--color-warning)',
              }}
            >
              <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{sizeWarning.message}</span>
            </div>
          )}

          {files.length > 0 && (
            <ul
              className="divide-y rounded-[var(--radius-lg)] border"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              {files.map((file, idx) => (
                <li
                  key={`${file.name}-${idx}`}
                  className="flex items-center justify-between gap-3 px-[var(--space-3)] py-2.5 text-[var(--text-xs)]"
                  style={{ borderColor: 'var(--color-border)' }}
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium" style={{ color: 'var(--color-text)' }}>
                      {file.name}
                    </p>
                    <p style={{ color: 'var(--color-text-muted)' }}>
                      {formatFileSize(file.size)} · {detectInputKind(file).toUpperCase()}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => handleRemoveFile(idx)}
                    aria-label={`Remove ${file.name}`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] transition-colors hover:opacity-80 disabled:opacity-40"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      }
      settings={
        <div
          className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <fieldset>
            <legend
              className="mb-2 text-[var(--text-xs)] font-semibold uppercase tracking-wide"
              style={{ color: 'var(--color-text-muted)' }}
            >
              Output format
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {FORMAT_OPTIONS.map((opt) => {
                const active = format === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={isProcessing}
                    aria-pressed={active}
                    onClick={() => {
                      setFormat(opt.id);
                      if (results.length > 0) clearResults();
                    }}
                    className="min-h-[44px] rounded-[var(--radius-md)] border px-4 text-[var(--text-sm)] font-medium transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--color-accent)' : 'var(--color-bg)',
                      borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                      color: active ? '#ffffff' : 'var(--color-text)',
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {format === 'image/jpeg' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[var(--text-xs)]">
                <label htmlFor="heic-quality" className="font-medium" style={{ color: 'var(--color-text)' }}>
                  JPG quality
                </label>
                <span className="tabular-nums font-semibold" style={{ color: 'var(--color-accent)' }}>
                  {quality}%
                </span>
              </div>
              <input
                id="heic-quality"
                type="range"
                min={10}
                max={100}
                step={5}
                value={quality}
                disabled={isProcessing}
                onChange={(e) => {
                  setQuality(Number(e.target.value));
                  if (results.length > 0) clearResults();
                }}
                className="w-full accent-[var(--color-accent)]"
              />
              <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                Transparent areas in SVG, AVIF, or HEIC images are placed on a solid white background when saved as JPG.
              </p>
            </div>
          )}

          {hasAnyHeic && (
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              Tries your browser’s built-in decoder first (0 KB on Safari). If unsupported, loads a local 1.4 MB libheif WebAssembly decoder from this site—never a CDN.
            </p>
          )}

          <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            Limits: Primary still image only for Live Photos or multi-image HEIC files. Images above 50 MP show a warning and may use significant memory. EXIF/GPS metadata is stripped on export.
          </p>
        </div>
      }
      actions={
        <div className="space-y-[var(--space-3)]">
          <button
            type="button"
            disabled={files.length === 0 || isProcessing}
            onClick={() => void handleConvert()}
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[var(--radius-md)] px-5 text-[var(--text-sm)] font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            {isProcessing
              ? 'Converting…'
              : `Convert ${files.length > 1 ? `${files.length} files ` : ''}to ${format === 'image/jpeg' ? 'JPG' : 'PNG'}`}
          </button>

          <ProcessingStatus state={status} progress={progress} message={statusMessage} />
        </div>
      }
      result={
        results.length > 0 || failures.length > 0 ? (
          <div className="space-y-[var(--space-4)]">
            {mpWarnings.length > 0 && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
                style={{
                  backgroundColor: 'var(--color-warning-soft)',
                  borderColor: 'var(--color-warning)',
                  color: 'var(--color-warning)',
                }}
              >
                <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                <div className="space-y-1">
                  {mpWarnings.map((item) => (
                    <p key={item.id}>{item.mpWarning}</p>
                  ))}
                </div>
              </div>
            )}

            {results.length === 1 && (
              <DownloadButton
                blob={results[0].blob}
                filename={results[0].filename}
                label={`Download ${results[0].filename}`}
              />
            )}

            {results.length > 1 && (
              <button
                type="button"
                disabled={zipLoading}
                onClick={() => void handleDownloadZip()}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] px-5 text-[var(--text-sm)] font-semibold text-white transition-opacity disabled:opacity-60"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                {zipLoading ? (
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                ) : (
                  <Download size={16} aria-hidden="true" />
                )}
                <span>{zipLoading ? 'Building ZIP…' : `Download all ${results.length} files (ZIP)`}</span>
              </button>
            )}

            {results.length > 0 && (
              <ul className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2">
                {results.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-col gap-2 rounded-[var(--radius-lg)] border p-[var(--space-3)]"
                    style={{
                      backgroundColor: 'var(--color-surface)',
                      borderColor: 'var(--color-border)',
                    }}
                  >
                    <div
                      className="flex h-36 items-center justify-center overflow-hidden rounded-[var(--radius-md)] border"
                      style={{
                        backgroundColor: 'var(--color-bg)',
                        borderColor: 'var(--color-border)',
                      }}
                    >
                      <img
                        src={item.previewUrl}
                        alt={`Preview of ${item.filename}`}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 text-[var(--text-xs)]">
                      <p className="truncate font-semibold" style={{ color: 'var(--color-text)' }}>
                        {item.filename}
                      </p>
                      <p className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                        {item.width}×{item.height} · {formatFileSize(item.blob.size)} ·{' '}
                        {item.decoderUsed === 'libheif-wasm'
                          ? 'libheif WASM'
                          : item.decoderUsed === 'img-element'
                            ? 'Browser image'
                            : 'Native decoder'}
                      </p>
                    </div>
                    {results.length > 1 && (
                      <button
                        type="button"
                        onClick={() => downloadBlob(item.blob, item.filename)}
                        className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-xs)] font-medium"
                        style={{
                          backgroundColor: 'var(--color-bg)',
                          borderColor: 'var(--color-border)',
                          color: 'var(--color-text)',
                        }}
                      >
                        <Download size={13} aria-hidden="true" />
                        <span>Download</span>
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {failures.length > 0 && (
              <ul
                className="space-y-1.5 rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
                style={{
                  backgroundColor: 'var(--color-error-soft)',
                  borderColor: 'var(--color-error)',
                  color: 'var(--color-error)',
                }}
              >
                {failures.map((f) => (
                  <li key={f.id}>
                    <strong>{f.originalName}:</strong> {f.message}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : undefined
      }
      privacyNote="All decoding and conversion runs strictly in your browser memory. SVGs load only inside a detached <img> element (never inserted into the page), and the optional HEIC decoder loads from this site—never a CDN."
    />
  );
}

export default HeicConverterTool;
