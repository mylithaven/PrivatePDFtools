import { AlertTriangle, Info } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import { ComparePdfsDiffPanel } from './compare/ComparePdfsDiffPanel';
import { ComparePdfsPreviewGrid } from './compare/ComparePdfsPreviewGrid';
import { ComparePdfsSummaryBar } from './compare/ComparePdfsSummaryBar';
import { useComparePdfsState } from './compare/useComparePdfsState';

export interface ComparePdfsToolProps {
  onBack: () => void;
}

export function ComparePdfsTool({ onBack }: ComparePdfsToolProps) {
  const { t } = useI18n();
  const state = useComparePdfsState();

  return (
    <ToolLayout
      title={t('comparePdfs.title')}
      description={t('comparePdfs.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={state.leftFile || state.rightFile || state.comparison ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2">
            <div className="space-y-1.5">
              <p className="text-[var(--text-xs)] font-semibold" style={{ color: 'var(--color-text)' }}>
                {t('comparePdfs.pdfALabel')}
              </p>
              <FileDropzone
                files={state.leftFiles}
                onFilesChange={state.handleLeftFilesChange}
                accept="application/pdf,.pdf"
                multiple={false}
                disabled={state.isProcessing}
                showFileList={false}
                label={state.leftFile ? state.leftFile.name : t('comparePdfs.chooseOriginal')}
                hint={state.leftFile ? formatFileSize(state.leftFile.size) : t('comparePdfs.hintOriginal')}
              />
            </div>

            <div className="space-y-1.5">
              <p className="text-[var(--text-xs)] font-semibold" style={{ color: 'var(--color-text)' }}>
                {t('comparePdfs.pdfBLabel')}
              </p>
              <FileDropzone
                files={state.rightFiles}
                onFilesChange={state.handleRightFilesChange}
                accept="application/pdf,.pdf"
                multiple={false}
                disabled={state.isProcessing}
                showFileList={false}
                label={state.rightFile ? state.rightFile.name : t('comparePdfs.chooseUpdated')}
                hint={state.rightFile ? formatFileSize(state.rightFile.size) : t('comparePdfs.hintUpdated')}
              />
            </div>
          </div>

          <div
            className="flex items-start gap-2 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
          >
            <Info size={14} className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
            <span>{t('comparePdfs.scannedInfo')}</span>
          </div>

          {state.sizeWarning && (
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
              <span>{state.sizeWarning.message}</span>
            </div>
          )}

          {state.passwordTarget && (
            <div className="max-w-xl">
              <PdfPasswordPrompt
                fileName={state.passwordTarget === 'left' ? state.leftFile?.name : state.rightFile?.name}
                error={state.passwordError}
                busy={state.isProcessing}
                onSubmit={state.handlePasswordSubmit}
              />
            </div>
          )}
        </div>
      }
      settings={
        <div
          className="flex flex-wrap items-center gap-4 rounded-[var(--radius-lg)] border p-[var(--space-4)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
          }}
        >
          <label className="inline-flex cursor-pointer items-center gap-2">
            <input type="checkbox" checked={state.ignoreCase} onChange={(e) => state.setIgnoreCase(e.target.checked)} />
            <span>{t('comparePdfs.ignoreCase')}</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={state.ignoreWhitespace}
              onChange={(e) => state.setIgnoreWhitespace(e.target.checked)}
            />
            <span>{t('comparePdfs.ignoreWhitespace')}</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2">
            <input type="checkbox" checked={state.changedOnly} onChange={(e) => state.setChangedOnly(e.target.checked)} />
            <span>{t('comparePdfs.changedOnly')}</span>
          </label>
        </div>
      }
      actions={
        <div className="space-y-[var(--space-3)]">
          <button
            type="button"
            disabled={!state.leftFile || !state.rightFile || state.isProcessing}
            onClick={() => void state.runCompare()}
            className="inline-flex min-h-[48px] w-full max-w-xl items-center justify-center rounded-[var(--radius-md)] px-5 text-[var(--text-sm)] font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            {state.isProcessing ? t('comparePdfs.actionComparing') : t('comparePdfs.actionCompare')}
          </button>
          <ProcessingStatus state={state.status} progress={state.progress} message={state.statusMessage} />
        </div>
      }
      result={
        state.comparison && state.currentPageDiff ? (
          <div className="space-y-[var(--space-4)]">
            <ComparePdfsSummaryBar
              comparison={state.comparison}
              visiblePages={state.visiblePages}
              currentPageDiff={state.currentPageDiff}
              currentIdx={state.currentIdx}
              onSelectPage={state.setActivePage}
            />
            <ComparePdfsPreviewGrid
              currentPageDiff={state.currentPageDiff}
              leftPreviewUrl={state.leftPreviewUrl}
              rightPreviewUrl={state.rightPreviewUrl}
              previewBusy={state.previewBusy}
            />
            <ComparePdfsDiffPanel currentPageDiff={state.currentPageDiff} />
          </div>
        ) : undefined
      }
      privacyNote={t('comparePdfs.privacyNote')}
    />
  );
}

export default ComparePdfsTool;
