import { useState } from 'react';
import { AlertTriangle, Check } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { formatFileSize, getFriendlyErrorMessage, isPasswordRequiredError } from '../../lib';
import {
  clearPdfMetadata,
  readPdfMetadata,
  type ClearableMetadataField,
  type PdfMetadataInfo,
} from '../../services/pdfService';

const METADATA_FIELDS: Array<{ id: ClearableMetadataField; label: string }> = [
  { id: 'title', label: 'Title' },
  { id: 'author', label: 'Author' },
  { id: 'subject', label: 'Subject' },
  { id: 'creator', label: 'Creator' },
  { id: 'producer', label: 'Producer' },
  { id: 'creationDate', label: 'Created date' },
  { id: 'modificationDate', label: 'Modified date' },
];

export interface PdfMetadataToolProps {
  onBack: () => void;
}

export function PdfMetadataTool({ onBack }: PdfMetadataToolProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [metadata, setMetadata] = useState<PdfMetadataInfo | null>(null);
  const [metaLoading, setMetaLoading] = useState(false);
  const [metaError, setMetaError] = useState<string | null>(null);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);

  const [selectedFields, setSelectedFields] = useState<Set<ClearableMetadataField>>(new Set());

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

  const loadMetadata = (target: File, password?: string) => {
    setMetaLoading(true);
    setMetaError(null);
    setPasswordError(null);

    void readPdfMetadata(target, password)
      .then((info) => {
        setMetadata(info);
        setNeedsPassword(false);
        setPasswordError(null);
        setPdfPassword(password);
        const populated = METADATA_FIELDS.filter((f) => Boolean(info[f.id])).map((f) => f.id);
        setSelectedFields(new Set(populated));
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
    setMetadata(null);
    setMetaError(null);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);
    setSelectedFields(new Set());

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setMetaLoading(false);
      return;
    }

    loadMetadata(selected[0]);
  };

  const toggleField = (field: ClearableMetadataField) => {
    clearResult();
    setSelectedFields((prev) => {
      const next = new Set(prev);
      if (next.has(field)) {
        next.delete(field);
      } else {
        next.add(field);
      }
      return next;
    });
  };

  const selectAllFields = () => {
    if (!metadata) return;
    clearResult();
    setSelectedFields(new Set(METADATA_FIELDS.map((f) => f.id)));
  };

  const clearSelection = () => {
    clearResult();
    setSelectedFields(new Set());
  };

  const handleClear = async () => {
    if (!file || !metadata || selectedFields.size === 0 || status === 'processing') return;

    clearResult();
    setStatus('processing');
    setProgress(5);
    setStatusMessage('Preparing PDF…');

    try {
      const output = await clearPdfMetadata(
        file,
        Array.from(selectedFields),
        pdfPassword,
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
    setMetadata(null);
    setMetaLoading(false);
    setMetaError(null);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);
    setSelectedFields(new Set());
    clearResult();
  };

  const isProcessing = status === 'processing';

  return (
    <ToolLayout
      title="PDF Metadata"
      description="Inspect document info fields in a PDF, clear the ones you select, and download a cleaned copy."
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

          {metaLoading && !needsPassword && (
            <ProcessingStatus state="processing" message="Reading PDF metadata…" />
          )}

          {metaError && <ProcessingStatus state="error" message={metaError} />}

          {file && needsPassword && (
            <PdfPasswordPrompt
              fileName={file.name}
              error={passwordError}
              busy={metaLoading}
              note="Used only in memory to unlock this file. Unlocked PDF pages are rebuilt from rendered images when saving."
              onSubmit={(pwd) => loadMetadata(file, pwd)}
            />
          )}
        </div>
      }
      settings={
        metadata && file ? (
          <div className="space-y-[var(--space-4)]">
            <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
              <div className="min-w-0">
                <p
                  className="truncate font-semibold"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {file.name}
                </p>
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {formatFileSize(file.size)} · {metadata.pageCount} page
                  {metadata.pageCount === 1 ? '' : 's'}
                </p>
              </div>
              <div className="flex items-center gap-[var(--space-2)]">
                <button
                  type="button"
                  onClick={selectAllFields}
                  disabled={isProcessing}
                  className="min-h-[36px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                  style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
                >
                  Select all
                </button>
                <button
                  type="button"
                  onClick={clearSelection}
                  disabled={isProcessing || selectedFields.size === 0}
                  className="min-h-[36px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                  style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
                >
                  None
                </button>
              </div>
            </div>

            <ul
              className="divide-y overflow-hidden rounded-[var(--radius-md)] border"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
              }}
            >
              {METADATA_FIELDS.map((field) => {
                const value = metadata[field.id];
                const checked = selectedFields.has(field.id);
                return (
                  <li key={field.id} style={{ borderColor: 'var(--color-border)' }}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      disabled={isProcessing}
                      onClick={() => toggleField(field.id)}
                      className="flex min-h-[48px] w-full items-center gap-[var(--space-3)] px-[var(--space-3)] py-[var(--space-2)] text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-60"
                      style={{
                        backgroundColor: checked ? 'var(--color-accent-soft)' : 'transparent',
                        outlineColor: 'var(--color-accent)',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] border"
                        style={{
                          backgroundColor: checked ? 'var(--color-accent)' : 'var(--color-surface)',
                          borderColor: checked ? 'var(--color-accent)' : 'var(--color-border)',
                          color: '#ffffff',
                        }}
                      >
                        {checked && <Check size={13} strokeWidth={2.5} />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className="font-medium"
                          style={{ color: 'var(--color-text)', fontSize: 'var(--text-xs)' }}
                        >
                          {field.label}
                        </p>
                        <p
                          className="truncate tabular-nums"
                          style={{
                            color: value ? 'var(--color-text-muted)' : 'rgba(110, 110, 115, 0.7)',
                            fontSize: 'var(--text-sm)',
                          }}
                        >
                          {value ?? 'Not set'}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div
              role="note"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-3)] py-[var(--space-2)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                color: 'var(--color-warning)',
                fontSize: 'var(--text-xs)',
              }}
            >
              <AlertTriangle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p className="leading-snug">
                Clearing fields removes standard document info entries, but some metadata can remain in the PDF file structure (such as embedded XMP streams, incremental updates, or page content).
              </p>
            </div>
          </div>
        ) : undefined
      }
      actions={
        metadata ? (
          <button
            type="button"
            onClick={handleClear}
            disabled={selectedFields.size === 0 || isProcessing}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {isProcessing
              ? 'Clearing…'
              : selectedFields.size === 0
                ? 'Select fields to clear'
                : `Clear ${selectedFields.size} field${selectedFields.size === 1 ? '' : 's'}`}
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

export default PdfMetadataTool;
