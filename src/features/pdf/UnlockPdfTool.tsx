import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Info,
  LockOpen,
} from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { formatFileSize, getFriendlyErrorMessage } from '../../lib';
import { checkPdfIsEncrypted, unlockPdfWithQpdf } from '../../services/unlockPdfService';

export interface UnlockPdfToolProps {
  onBack: () => void;
}

export function UnlockPdfTool({ onBack }: UnlockPdfToolProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [encryptedState, setEncryptedState] = useState<'unknown' | 'checking' | 'yes' | 'no'>('unknown');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [outputFilename, setOutputFilename] = useState('');
  const [fileError, setFileError] = useState<string | null>(null);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [hadWarnings, setHadWarnings] = useState(false);

  const file = files[0] ?? null;
  const isProcessing = status === 'processing';

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setDownloadBlob(null);
    setDownloadName('');
    setPageCount(null);
    setHadWarnings(false);
  };

  const handleFilesChange = (nextFiles: File[]) => {
    clearResult();
    setPassword('');
    setShowPassword(false);
    setFileError(null);
    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setEncryptedState('unknown');
      setOutputFilename('');
      return;
    }

    const pdfFile = selected[0];
    const base = pdfFile.name.replace(/\.pdf$/i, '').trim() || 'document';
    setOutputFilename(`${base}-unlocked`);
    setEncryptedState('checking');

    void checkPdfIsEncrypted(pdfFile)
      .then((info) => {
        setEncryptedState(info.encrypted ? 'yes' : 'no');
        if (!info.encrypted && typeof info.pageCount === 'number') {
          setPageCount(info.pageCount);
        }
      })
      .catch((err) => {
        setEncryptedState('unknown');
        setFileError(getFriendlyErrorMessage(err));
      });
  };

  const handleUnlock = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!file || isProcessing) return;

    const currentPassword = password;
    clearResult();
    setStatus('processing');
    setProgress(5);
    setStatusMessage('Preparing to unlock…');

    try {
      const output = await unlockPdfWithQpdf(
        file,
        currentPassword,
        { outputFilename },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );

      // Clear password from memory/UI state immediately after success
      setPassword('');
      setShowPassword(false);
      setDownloadBlob(output.blob);
      setDownloadName(output.name);
      setPageCount(output.pageCount > 0 ? output.pageCount : null);
      setHadWarnings(output.hadWarnings);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    }
  };

  const handleReset = () => {
    setFiles([]);
    setEncryptedState('unknown');
    setPassword('');
    setShowPassword(false);
    setOutputFilename('');
    setFileError(null);
    clearResult();
  };

  return (
    <ToolLayout
      title="Unlock PDF"
      description="Remove password protection from a PDF you own and know the password for—losslessly in your browser with selectable text preserved."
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
              For PDFs you own and have the password for. Decryption runs locally via <code>qpdf-wasm</code> (~1.3 MB)—passwords are never stored or logged, and text stays selectable. Connect to the internet the first time you use this tool. Your files are not uploaded.
            </p>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? 'Replace PDF file' : 'Choose a password-protected PDF'}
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
                {fileError ? (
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
                  {encryptedState === 'checking' && ' · Checking encryption…'}
                  {encryptedState === 'yes' && ' · Password-protected'}
                  {encryptedState === 'no' && ' · No open password required'}
                </p>
                {fileError && (
                  <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {fileError}
                  </p>
                )}
              </div>
            </div>
          )}

          {encryptedState === 'no' && status === 'idle' && (
            <div
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              <CheckCircle2
                size={15}
                strokeWidth={1.75}
                className="mt-0.5 shrink-0"
                style={{ color: 'var(--color-success)' }}
                aria-hidden="true"
              />
              <p className="leading-snug">
                This PDF opens without a password. If it has print or edit restrictions (an owner password), enter that password below to remove them.
              </p>
            </div>
          )}
        </div>
      }
      settings={
        file && !fileError ? (
          <form onSubmit={(e) => void handleUnlock(e)} className="space-y-[var(--space-4)]">
            <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="unlock-pdf-password"
                  className="block text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  PDF password
                </label>
                <div className="relative flex items-center">
                  <input
                    id="unlock-pdf-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    disabled={isProcessing}
                    autoComplete="off"
                    spellCheck={false}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (status === 'error') clearResult();
                    }}
                    placeholder="Enter the PDF password"
                    className="min-h-[44px] w-full rounded-[var(--radius-md)] border py-2 pr-11 pl-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-1.5 flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      color: 'var(--color-text-muted)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    {showPassword ? (
                      <EyeOff size={16} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>
                </div>
                <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  Used only in browser memory and cleared automatically after unlocking.
                </p>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="unlock-pdf-filename"
                  className="block text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  Output filename
                </label>
                <input
                  id="unlock-pdf-filename"
                  type="text"
                  value={outputFilename}
                  disabled={isProcessing}
                  onChange={(e) => {
                    setOutputFilename(e.target.value);
                    if (status === 'success') clearResult();
                  }}
                  placeholder="unlocked-document"
                  className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                />
              </div>
            </div>
          </form>
        ) : undefined
      }
      actions={
        <button
          type="button"
          onClick={() => void handleUnlock()}
          disabled={!file || Boolean(fileError) || isProcessing}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <LockOpen size={16} strokeWidth={1.75} aria-hidden="true" />
          <span>{isProcessing ? 'Unlocking PDF…' : 'Unlock PDF'}</span>
        </button>
      }
      result={
        status !== 'idle' || downloadBlob ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {downloadBlob && status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-0.5">
                  <p
                    className="tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                  >
                    {downloadName} · {formatFileSize(downloadBlob.size)}
                    {pageCount !== null && (
                      <>
                        {' · '}
                        {pageCount} page{pageCount === 1 ? '' : 's'}
                      </>
                    )}
                  </p>
                  <p
                    className="text-[var(--text-xs)]"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    Decrypted losslessly—original text and vector quality are preserved.
                    {hadWarnings ? ' (Completed with minor PDF structure warnings.)' : ''}
                  </p>
                </div>
                <DownloadButton blob={downloadBlob} filename={downloadName} label="Download unlocked PDF" />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default UnlockPdfTool;
