import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { CompareTwoFilesPanel } from './sha256/CompareTwoFilesPanel';
import { Sha256FileInputPanel } from './sha256/Sha256FileInputPanel';
import { Sha256MultiFilePanel } from './sha256/Sha256MultiFilePanel';
import { Sha256OutputCard } from './sha256/Sha256OutputCard';
import { Sha256VerifyCard } from './sha256/Sha256VerifyCard';
import { useSha256State } from './sha256/useSha256State';

export interface Sha256ToolProps {
  onBack: () => void;
}

export function Sha256Tool({ onBack }: Sha256ToolProps) {
  const { t } = useI18n();
  const state = useSha256State();

  return (
    <ToolLayout
      title={t('sha256.title')}
      description={t('sha256.description')}
      onBack={onBack}
      backLabel={t('private.backLabel')}
      onReset={state.canReset ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          {/* Mode tabs */}
          <div
            role="tablist"
            aria-label={t('sha256.modeAriaLabel')}
            className="grid max-w-2xl grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1 sm:grid-cols-4"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
            }}
          >
            {(
              [
                { id: 'file', label: t('sha256.mode.file') },
                { id: 'multi', label: t('sha256.mode.multi') },
                { id: 'text', label: t('sha256.mode.text') },
                { id: 'compare', label: t('sha256.mode.compare') },
              ] as const
            ).map((opt) => {
              const active = state.mode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => state.handleModeChange(opt.id)}
                  className="min-h-[40px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium transition-colors sm:px-3 sm:text-[var(--text-sm)]"
                  style={{
                    backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                    color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                    boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {state.mode === 'compare' ? (
            <CompareTwoFilesPanel
              uppercase={state.uppercase}
              onUppercaseChange={state.setUppercase}
              onHasFilesChange={state.setCompareHasFiles}
              resetSignal={state.compareResetSignal}
            />
          ) : state.mode === 'multi' ? (
            <Sha256MultiFilePanel
              uppercase={state.uppercase}
              onUppercaseChange={state.setUppercase}
              onHasFilesChange={state.setMultiHasFiles}
              resetSignal={state.multiResetSignal}
            />
          ) : state.mode === 'file' ? (
            <Sha256FileInputPanel
              files={state.files}
              selectedFile={state.selectedFile}
              awaitingLargeFileConfirm={state.awaitingLargeFileConfirm}
              onFilesChange={state.handleFilesChange}
              onConfirmLargeFile={() => state.setConfirmedLargeFile(true)}
            />
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="sha256-text-input"
                  className="block text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t('sha256.textLabel')}
                </label>
                {state.text && (
                  <span
                    className="text-[var(--text-xs)] tabular-nums"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {t('sha256.textBytes').replace('{count}', String(state.textByteCount))}
                  </span>
                )}
              </div>
              <textarea
                id="sha256-text-input"
                rows={6}
                value={state.text}
                onChange={(e) => state.setText(e.target.value)}
                placeholder={t('sha256.textPlaceholder')}
                className="w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-4)] font-mono leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  fontSize: 'var(--text-sm)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
            </div>
          )}

          {state.mode !== 'compare' && state.mode !== 'multi' && (
            <>
              <Sha256OutputCard
                mode={state.mode}
                selectedFile={state.selectedFile}
                displayedHash={state.displayedHash}
                uppercase={state.uppercase}
                onUppercaseChange={state.setUppercase}
                computing={state.computing}
                error={state.error}
                awaitingLargeFileConfirm={state.awaitingLargeFileConfirm}
                copied={state.copied}
                onCopy={() => void state.handleCopy()}
              />
              <Sha256VerifyCard
                expectedHash={state.expectedHash}
                onExpectedHashChange={state.setExpectedHash}
                comparison={state.comparison}
              />
            </>
          )}
        </div>
      }
    />
  );
}

export default Sha256Tool;
