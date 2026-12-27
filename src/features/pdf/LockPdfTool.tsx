import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  FileText,
  Info,
  Lock,
} from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize, getFriendlyErrorMessage } from '../../lib';
import {
  lockPdfWithQpdf,
  type PdfModifyPermission,
  type PdfPrintPermission,
} from '../../services/lockPdfService';
import { checkPdfIsEncrypted } from '../../services/unlockPdfService';
import { LockPdfPasswordFields } from './LockPdfPasswordFields';
import { LockPdfPermissions } from './LockPdfPermissions';

export interface LockPdfToolProps {
  onBack: () => void;
}

export function LockPdfTool({ onBack }: LockPdfToolProps) {
  const { t } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [encryptedState, setEncryptedState] = useState<'unknown' | 'checking' | 'yes' | 'no'>('unknown');
  const [inputPages, setInputPages] = useState<number | null>(null);
  const [currentPassword, setCurrentPassword] = useState('');
  const [openPassword, setOpenPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [ownerPassword, setOwnerPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [printPermission, setPrintPermission] = useState<PdfPrintPermission>('full');
  const [allowExtract, setAllowExtract] = useState(true);
  const [modifyPermission, setModifyPermission] = useState<PdfModifyPermission>('all');
  const [outputFilename, setOutputFilename] = useState('');
  const [fileError, setFileError] = useState<string | null>(null);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');
  const [hadWarnings, setHadWarnings] = useState(false);

  const file = files[0] ?? null;
  const isProcessing = status === 'processing';
  const passwordMismatch =
    openPassword.length > 0 && confirmPassword.length > 0 && openPassword !== confirmPassword;
  const hasAnyPassword = openPassword.length > 0 || ownerPassword.length > 0;
  const missingConfirm = openPassword.length > 0 && confirmPassword.length === 0;

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setDownloadBlob(null);
    setDownloadName('');
    setHadWarnings(false);
  };

  const handleFilesChange = (nextFiles: File[]) => {
    clearResult();
    setCurrentPassword('');
    setFileError(null);
    setInputPages(null);
    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setEncryptedState('unknown');
      setOutputFilename('');
      return;
    }

    const pdfFile = selected[0];
    const base = pdfFile.name.replace(/\.pdf$/i, '').trim() || 'document';
    setOutputFilename(`${base}-locked`);
    setEncryptedState('checking');

    void checkPdfIsEncrypted(pdfFile)
      .then((info) => {
        setEncryptedState(info.encrypted ? 'yes' : 'no');
        if (!info.encrypted && typeof info.pageCount === 'number') {
          setInputPages(info.pageCount);
        }
      })
      .catch((err) => {
        setEncryptedState('unknown');
        setFileError(getFriendlyErrorMessage(err));
      });
  };

  const handleLock = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!file || Boolean(fileError) || isProcessing) return;

    if (!hasAnyPassword) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(t('lockPdf.errNeedPassword'));
      return;
    }
    if (openPassword.length > 0 && openPassword !== confirmPassword) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(t('lockPdf.errMismatchSubmit'));
      return;
    }

    const nextOpen = openPassword;
    const nextOwner = ownerPassword;
    const nextCurrent = currentPassword;

    clearResult();
    setStatus('processing');
    setProgress(5);
    setStatusMessage(t('lockPdf.statusPreparing'));

    try {
      const output = await lockPdfWithQpdf(
        file,
        {
          openPassword: nextOpen,
          ownerPassword: nextOwner,
          currentPassword: nextCurrent,
          print: printPermission,
          allowExtract,
          modify: modifyPermission,
          outputFilename,
        },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );

      setCurrentPassword('');
      setOpenPassword('');
      setConfirmPassword('');
      setOwnerPassword('');
      setShowPasswords(false);
      setDownloadBlob(output.blob);
      setDownloadName(output.name);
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
    setInputPages(null);
    setCurrentPassword('');
    setOpenPassword('');
    setConfirmPassword('');
    setOwnerPassword('');
    setShowPasswords(false);
    setPrintPermission('full');
    setAllowExtract(true);
    setModifyPermission('all');
    setOutputFilename('');
    setFileError(null);
    clearResult();
  };

  return (
    <ToolLayout
      title={t('lockPdf.title')}
      description={t('lockPdf.description')}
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
              {t('lockPdf.noticeBeforeCode')} <code>qpdf-wasm</code> {t('lockPdf.noticeAfterCode')}
            </p>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? t('lockPdf.dropzone.replace') : t('lockPdf.dropzone.choose')}
            hint={t('lockPdf.dropzone.hint')}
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
                  <AlertCircle size={18} strokeWidth={1.75} style={{ color: 'var(--color-error)' }} aria-hidden="true" />
                ) : (
                  <FileText size={18} strokeWidth={1.75} style={{ color: 'var(--color-text-muted)' }} aria-hidden="true" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium" style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}>
                  {file.name}
                </p>
                <p className="mt-0.5 tabular-nums" style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}>
                  {formatFileSize(file.size)}
                  {encryptedState === 'checking' && ` · ${t('lockPdf.statusChecking')}`}
                  {encryptedState === 'yes' && ` · ${t('lockPdf.statusEncrypted')}`}
                  {encryptedState === 'no' &&
                    inputPages !== null &&
                    ` · ${inputPages} ${
                      inputPages === 1 ? t('lockPdf.pageSingular') : t('lockPdf.pagePlural')
                    }`}
                </p>
                {fileError && (
                  <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {fileError}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      }
      settings={
        file && !fileError ? (
          <form onSubmit={(e) => void handleLock(e)} className="space-y-[var(--space-4)]">
            <LockPdfPasswordFields
              encryptedState={encryptedState}
              currentPassword={currentPassword}
              onCurrentPasswordChange={(val) => {
                setCurrentPassword(val);
                if (status === 'error') clearResult();
              }}
              openPassword={openPassword}
              onOpenPasswordChange={(val) => {
                setOpenPassword(val);
                if (status === 'error') clearResult();
              }}
              confirmPassword={confirmPassword}
              onConfirmPasswordChange={(val) => {
                setConfirmPassword(val);
                if (status === 'error') clearResult();
              }}
              showPasswords={showPasswords}
              onToggleShowPasswords={() => setShowPasswords((prev) => !prev)}
              passwordMismatch={passwordMismatch}
              outputFilename={outputFilename}
              onOutputFilenameChange={(val) => {
                setOutputFilename(val);
                if (status === 'success') clearResult();
              }}
              disabled={isProcessing}
            />

            <LockPdfPermissions
              ownerPassword={ownerPassword}
              onOwnerPasswordChange={(val) => {
                setOwnerPassword(val);
                if (status === 'error') clearResult();
              }}
              showPasswords={showPasswords}
              printPermission={printPermission}
              onPrintPermissionChange={setPrintPermission}
              allowExtract={allowExtract}
              onAllowExtractChange={setAllowExtract}
              modifyPermission={modifyPermission}
              onModifyPermissionChange={setModifyPermission}
              disabled={isProcessing}
            />
          </form>
        ) : undefined
      }
      actions={
        <button
          type="button"
          onClick={() => void handleLock()}
          disabled={!file || Boolean(fileError) || !hasAnyPassword || passwordMismatch || missingConfirm || isProcessing}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <Lock size={16} strokeWidth={1.75} aria-hidden="true" />
          <span>{isProcessing ? t('lockPdf.actionLocking') : t('lockPdf.actionLock')}</span>
        </button>
      }
      result={
        status !== 'idle' || downloadBlob ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {downloadBlob && status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-0.5">
                  <p className="tabular-nums" style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
                    {downloadName} · {formatFileSize(downloadBlob.size)}
                    {inputPages !== null &&
                      ` · ${inputPages} ${
                        inputPages === 1 ? t('lockPdf.pageSingular') : t('lockPdf.pagePlural')
                      }`}
                  </p>
                  <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    {t('lockPdf.successSummary')}
                    {hadWarnings ? t('lockPdf.warningsSuffix') : ''}
                  </p>
                </div>
                <DownloadButton
                  blob={downloadBlob}
                  filename={downloadName}
                  label={t('lockPdf.downloadPdf')}
                />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default LockPdfTool;
