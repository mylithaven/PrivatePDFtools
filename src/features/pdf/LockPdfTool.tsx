import { Info, Lock } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { LockPdfPasswordFields } from './LockPdfPasswordFields';
import { LockPdfPermissions } from './LockPdfPermissions';
import { LockPdfFileList } from './lock/LockPdfFileList';
import { LockPdfResultPanel } from './lock/LockPdfResultPanel';
import { useLockPdfState } from './lock/useLockPdfState';

export interface LockPdfToolProps {
  onBack: () => void;
}

export function LockPdfTool({ onBack }: LockPdfToolProps) {
  const { locale, t } = useI18n();
  const {
    items,
    openPassword,
    setOpenPassword,
    confirmPassword,
    setConfirmPassword,
    ownerPassword,
    setOwnerPassword,
    showPasswords,
    setShowPasswords,
    printPermission,
    setPrintPermission,
    allowExtract,
    setAllowExtract,
    modifyPermission,
    setModifyPermission,
    outputFilename,
    setOutputFilename,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    results,
    zipBlob,
    isProcessing,
    passwordMismatch,
    canLock,
    clearResults,
    verifyCurrentPassword,
    handleFilesChange,
    handleRemoveItem,
    handleLock,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  } = useLockPdfState();

  const hasReadyFiles = items.some((item) => !item.metaError);
  const singlePageCount = items.length === 1 ? items[0].pageCount : null;

  return (
    <ToolLayout
      title={t('lockPdf.title')}
      description={t('lockPdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={items.length > 0 || results.length > 0 ? handleReset : undefined}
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
              {t('lockPdf.noticeBeforeCode')}{' '}
              {locale === 'en'
                ? 'a small local file'
                : locale === 'hi'
                  ? 'एक छोटी लोकल फ़ाइल'
                  : 'एक छोटी लोकल फाइल'}{' '}
              {t('lockPdf.noticeAfterCode')}
            </p>
          </div>

          <FileDropzone
            files={items.map((item) => item.file)}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple
            disabled={isProcessing}
            showFileList={false}
            label={
              items.length > 0 ? t('lockPdf.dropzone.addMore') : t('lockPdf.dropzone.choose')
            }
            hint={t('lockPdf.dropzone.hint')}
          />

          <LockPdfFileList
            items={items}
            disabled={isProcessing}
            onVerifyCurrentPassword={verifyCurrentPassword}
            onRemove={handleRemoveItem}
          />
        </div>
      }
      settings={
        hasReadyFiles ? (
          <form onSubmit={(e) => void handleLock(e)} className="space-y-[var(--space-4)]">
            <LockPdfPasswordFields
              openPassword={openPassword}
              onOpenPasswordChange={(val) => {
                setOpenPassword(val);
                if (status === 'error') clearResults();
              }}
              confirmPassword={confirmPassword}
              onConfirmPasswordChange={(val) => {
                setConfirmPassword(val);
                if (status === 'error') clearResults();
              }}
              showPasswords={showPasswords}
              onToggleShowPasswords={() => setShowPasswords((prev) => !prev)}
              passwordMismatch={passwordMismatch}
              showOutputFilename={items.length === 1}
              outputFilename={outputFilename}
              onOutputFilenameChange={(val) => {
                setOutputFilename(val);
                if (status === 'success') clearResults();
              }}
              disabled={isProcessing}
            />

            <LockPdfPermissions
              ownerPassword={ownerPassword}
              onOwnerPasswordChange={(val) => {
                setOwnerPassword(val);
                if (status === 'error') clearResults();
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
        items.length > 0 ? (
          <>
            <button
              type="button"
              onClick={() => void handleLock()}
              disabled={!canLock}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              <Lock size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>
                {isProcessing
                  ? t('lockPdf.actionLocking')
                  : items.length === 1
                    ? t('lockPdf.actionLock')
                    : t('lockPdf.actionLockMany').replace('{count}', String(items.length))}
              </span>
            </button>
            {isProcessing && (
              <button
                type="button"
                onClick={handleCancel}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  fontSize: 'var(--text-sm)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {t('dropzone.cancel')}
              </button>
            )}
          </>
        ) : undefined
      }
      result={
        status !== 'idle' || results.length > 0 ? (
          <LockPdfResultPanel
            status={status}
            progress={progress}
            statusMessage={statusMessage}
            results={results}
            pageCount={singlePageCount}
            zipBlob={zipBlob}
            downloadMode={downloadMode}
            onDownloadModeChange={setDownloadMode}
            onDownloadAllSeparately={handleDownloadAllSeparately}
          />
        ) : undefined
      }
    />
  );
}

export default LockPdfTool;
