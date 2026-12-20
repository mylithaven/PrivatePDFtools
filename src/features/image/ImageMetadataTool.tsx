import { useEffect, useRef, useState } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Image as ImageIcon, Loader2 } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { checkMegapixelLimit, formatFileSize, getFriendlyErrorMessage } from '../../lib';
import {
  readImageMetadata,
  stripImageMetadata,
  type ImageMetadataReport,
  type StripMetadataFormat,
  type StripMetadataResult,
} from '../../services/exifService';

export interface ImageMetadataToolProps {
  onBack: () => void;
}

const FORMAT_OPTIONS: Array<{ id: StripMetadataFormat; label: string }> = [
  { id: 'image/jpeg', label: 'JPG' },
  { id: 'image/png', label: 'PNG' },
  { id: 'image/webp', label: 'WebP' },
];

function inferDefaultOutputFormat(file: File): StripMetadataFormat {
  const mime = file.type.toLowerCase();
  if (mime === 'image/png') return 'image/png';
  if (mime === 'image/webp') return 'image/webp';
  return 'image/jpeg';
}

export function ImageMetadataTool({ onBack }: ImageMetadataToolProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [report, setReport] = useState<ImageMetadataReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [outputFormat, setOutputFormat] = useState<StripMetadataFormat>('image/jpeg');
  const [quality, setQuality] = useState(92);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [result, setResult] = useState<StripMetadataResult | null>(null);

  const previewUrlRef = useRef<string | null>(null);
  const file = files[0] ?? null;
  const isProcessing = status === 'processing';

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResult(null);
  };

  const handleFilesChange = (nextFiles: File[]) => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }

    clearResult();
    setReport(null);
    setLoadError(null);

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setPreviewUrl(null);
      setLoading(false);
      return;
    }

    const target = selected[0];
    const url = URL.createObjectURL(target);
    previewUrlRef.current = url;
    setPreviewUrl(url);
    setOutputFormat(inferDefaultOutputFormat(target));
    setLoading(true);

    void readImageMetadata(target)
      .then((info) => {
        setReport(info);
        setLoading(false);
      })
      .catch((err) => {
        setLoadError(getFriendlyErrorMessage(err));
        setLoading(false);
      });
  };

  const handleStrip = async () => {
    if (!file || !report || isProcessing) return;

    clearResult();
    setStatus('processing');
    setProgress(35);
    setStatusMessage('Re-encoding image through canvas…');

    try {
      const output = await stripImageMetadata(file, {
        format: outputFormat,
        quality: quality / 100,
      });
      setResult(output);
      setProgress(100);
      setStatusMessage('Metadata removed');
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    }
  };

  const handleReset = () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setFiles([]);
    setPreviewUrl(null);
    setReport(null);
    setLoading(false);
    setLoadError(null);
    clearResult();
  };

  const mpWarning =
    report && report.width > 0 && report.height > 0
      ? checkMegapixelLimit(report.width, report.height)
      : null;

  const hasMetadata =
    report !== null && (report.hasExif || report.hasGps || report.metadataChunks.length > 0);

  return (
    <ToolLayout
      title="Image Metadata"
      description="Inspect EXIF, camera, and GPS tags stored inside an image, then strip metadata by re-encoding through canvas."
      onBack={onBack}
      backLabel="Image Tools"
      onReset={file || result ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="image/*"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? 'Replace image' : 'Choose an image'}
            hint="Supports EXIF inspection for JPG, PNG, and WebP"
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
                className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-sm)] border"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt={file.name}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : loading ? (
                  <Loader2
                    size={16}
                    strokeWidth={2}
                    className="animate-spin"
                    style={{ color: 'var(--color-text-muted)' }}
                    aria-hidden="true"
                  />
                ) : loadError ? (
                  <AlertCircle
                    size={18}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-error)' }}
                    aria-hidden="true"
                  />
                ) : (
                  <ImageIcon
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
                  {report && (
                    <>
                      {' · '}
                      {report.width}×{report.height}
                    </>
                  )}
                </p>
                {mpWarning && (
                  <p
                    className="mt-1 flex items-center gap-1 text-[var(--text-xs)]"
                    style={{ color: 'var(--color-warning)' }}
                  >
                    <AlertTriangle size={13} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                    <span>{mpWarning.message}</span>
                  </p>
                )}
                {loadError && (
                  <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {loadError}
                  </p>
                )}
              </div>
            </div>
          )}

          {loading && (
            <div
              className="flex items-center gap-[var(--space-2)] rounded-[var(--radius-lg)] border p-[var(--space-4)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              <Loader2 size={16} strokeWidth={2} className="animate-spin" aria-hidden="true" />
              <span>Reading image metadata…</span>
            </div>
          )}

          {report && !loading && (
            <div
              className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
                <h2
                  className="font-semibold"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  Detected metadata
                </h2>
                <span
                  className="text-[var(--text-xs)] font-medium"
                  style={{
                    color: report.hasGps
                      ? 'var(--color-warning)'
                      : hasMetadata
                        ? 'var(--color-text)'
                        : 'var(--color-success)',
                  }}
                >
                  {report.hasGps
                    ? 'Location (GPS) found'
                    : hasMetadata
                      ? `${report.metadataChunks.length} metadata block${report.metadataChunks.length === 1 ? '' : 's'} found`
                      : 'No EXIF or text chunks found'}
                </span>
              </div>

              {report.metadataChunks.length > 0 && (
                <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  Sections: {report.metadataChunks.join(' · ')}
                </p>
              )}

              {report.entries.length > 0 ? (
                <dl
                  className="divide-y overflow-hidden rounded-[var(--radius-md)] border"
                  style={{ borderColor: 'var(--color-border)' }}
                >
                  {report.entries.map((entry, idx) => (
                    <div
                      key={`${entry.label}-${idx}`}
                      className="flex flex-col gap-0.5 px-[var(--space-3)] py-[var(--space-2)] sm:flex-row sm:items-baseline sm:justify-between sm:gap-[var(--space-4)]"
                      style={{
                        borderColor: 'var(--color-border)',
                        backgroundColor:
                          entry.category === 'Location'
                            ? 'var(--color-warning-soft)'
                            : 'transparent',
                      }}
                    >
                      <dt
                        className="shrink-0 text-[var(--text-xs)] font-medium"
                        style={{
                          color:
                            entry.category === 'Location'
                              ? 'var(--color-warning)'
                              : 'var(--color-text-muted)',
                        }}
                      >
                        {entry.label}
                      </dt>
                      <dd
                        className="break-words text-[var(--text-xs)] tabular-nums sm:text-right"
                        style={{ color: 'var(--color-text)' }}
                      >
                        {entry.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  No readable EXIF tags were found in this file. You can still re-encode it to strip any remaining hidden chunks.
                </p>
              )}

              {report.lastModified && (
                <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  File system modified date: {report.lastModified} (not embedded in the image).
                </p>
              )}
            </div>
          )}
        </div>
      }
      settings={
        file && report && !loadError ? (
          <div className="space-y-[var(--space-4)]">
            <div className="space-y-[var(--space-2)]">
              <span
                className="block font-medium"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                Output format for clean copy
              </span>
              <div
                role="group"
                aria-label="Output format"
                className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] p-1"
                style={{ backgroundColor: 'var(--color-bg)' }}
              >
                {FORMAT_OPTIONS.map((option) => {
                  const active = outputFormat === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      disabled={isProcessing}
                      onClick={() => {
                        setOutputFormat(option.id);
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
            </div>

            {outputFormat !== 'image/png' && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[var(--text-sm)]">
                  <label htmlFor="meta-quality" className="font-medium" style={{ color: 'var(--color-text)' }}>
                    Quality
                  </label>
                  <span className="tabular-nums text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    {quality}%
                  </span>
                </div>
                <input
                  id="meta-quality"
                  type="range"
                  min={60}
                  max={100}
                  step={2}
                  value={quality}
                  disabled={isProcessing}
                  onChange={(e) => {
                    setQuality(Number(e.target.value));
                    clearResult();
                  }}
                  className="w-full accent-[var(--color-accent)]"
                />
              </div>
            )}

            <p className="text-[var(--text-xs)] leading-snug" style={{ color: 'var(--color-text-muted)' }}>
              Removal works by drawing the image onto a browser canvas and re-encoding it. This strips EXIF, GPS, XMP, IPTC, and text chunks. Orientation is baked into the pixels, and lossy formats (JPG/WebP) re-compress slightly.
            </p>
          </div>
        ) : undefined
      }
      actions={
        file && report && !loadError ? (
          <button
            type="button"
            onClick={() => void handleStrip()}
            disabled={isProcessing}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {isProcessing ? 'Removing metadata…' : 'Remove metadata & build copy'}
          </button>
        ) : undefined
      }
      result={
        status !== 'idle' || result ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {result && status === 'success' && (
              <div className="space-y-[var(--space-3)]">
                <div
                  className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
                  style={{
                    backgroundColor: 'var(--color-success-soft)',
                    borderColor: 'var(--color-success)',
                    color: 'var(--color-success)',
                  }}
                >
                  <CheckCircle2 size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="leading-snug">
                    {result.remainingReport.metadataChunks.length === 0
                      ? 'No EXIF, GPS, or text metadata blocks detected in the re-encoded copy.'
                      : `Re-encoded copy still contains: ${result.remainingReport.metadataChunks.join(', ')}.`}
                  </p>
                </div>

                <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                  <p
                    className="tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                  >
                    {formatFileSize(result.originalSize)} → {formatFileSize(result.newSize)}
                    {' · '}
                    {result.width}×{result.height}
                  </p>
                  <DownloadButton blob={result.blob} filename={result.name} label="Download clean image" />
                </div>
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default ImageMetadataTool;
