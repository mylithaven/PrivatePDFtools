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
import { useI18n } from '../../i18n';
import { formatFileSize, getFriendlyErrorMessage } from '../../lib';
import { checkPdfIsEncrypted, unlockPdfWithQpdf } from '../../services/unlockPdfService';

export interface UnlockPdfToolProps {
  onBack: () => void;
}

export function UnlockPdfTool({ onBack }: UnlockPdfToolProps) {
  const { t } = useI18n();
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
    setStatusMessage(t('unlockPdf.statusPreparing'));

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
      title={t('unlockPdf.title')}
      description={t('unlockPdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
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
              {t('unlockPdf.noticeBeforeCode')} <code>qpdf-wasm</code> {t('unlockPdf.noticeAfterCode')}
            </p>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? t('unlockPdf.dropzone.replace') : t('unlockPdf.dropzone.choose')}
            hint={t('unlockPdf.dropzone.hint')}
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
                  {encryptedState === 'checking' && ` · ${t('unlockPdf.statusChecking')}`}
                  {encryptedState === 'yes' && ` · ${t('unlockPdf.statusEncrypted')}`}
                  {encryptedState === 'no' && ` · ${t('unlockPdf.statusNoOpenPassword')}`}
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
              <p className="leading-snug">{t('unlockPdf.noOpenPasswordNote')}</p>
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
                  {t('unlockPdf.passwordLabel')}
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
                    placeholder={t('unlockPdf.passwordPlaceholder')}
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
                    aria-label={showPassword ? t('unlockPdf.hidePassword') : t('unlockPdf.showPassword')}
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
                  {t('unlockPdf.passwordHint')}
                </p>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="unlock-pdf-filename"
                  className="block text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t('unlockPdf.outputFilenameLabel')}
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
          <span>{isProcessing ? t('unlockPdf.actionUnlocking') : t('unlockPdf.actionUnlock')}</span>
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
                        {pageCount}{' '}
                        {pageCount === 1
                          ? t('unlockPdf.pageSingular')
                          : t('unlockPdf.pagePlural')}
                      </>
                    )}
                  </p>
                  <p
                    className="text-[var(--text-xs)]"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {t('unlockPdf.successSummary')}
                    {hadWarnings ? t('unlockPdf.warningsSuffix') : ''}
                  </p>
                </div>
                <DownloadButton
                  blob={downloadBlob}
                  filename={downloadName}
                  label={t('unlockPdf.downloadPdf')}
                />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default UnlockPdfTool;
