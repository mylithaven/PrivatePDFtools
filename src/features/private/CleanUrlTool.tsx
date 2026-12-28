import { AlertCircle, Info, ShieldCheck } from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { CleanUrlOutputPanel } from './cleanUrl/CleanUrlOutputPanel';
import { CleanUrlParamsGrid } from './cleanUrl/CleanUrlParamsGrid';
import { useCleanUrlState } from './cleanUrl/useCleanUrlState';

export {
  parseAndCleanUrl,
  type ParsedParam,
  type ParseResult,
} from './cleanUrl/cleanUrlLogic';

export interface CleanUrlToolProps {
  onBack: () => void;
}

export function CleanUrlTool({ onBack }: CleanUrlToolProps) {
  const { t } = useI18n();
  const state = useCleanUrlState();

  return (
    <ToolLayout
      title={t('cleanUrl.title')}
      description={t('cleanUrl.description')}
      onBack={onBack}
      backLabel={t('private.backLabel')}
      onReset={state.input ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          {/* Text-only & shortener note */}
          <div
            role="note"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-accent-soft)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <ShieldCheck
              size={16}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <div className="space-y-1 leading-snug">
              <p>
                <strong>{t('cleanUrl.textOnlyLead')}</strong> {t('cleanUrl.textOnlyTail')}
              </p>
              <p style={{ color: 'var(--color-text-muted)' }}>
                {t('cleanUrl.shortenerNote')}
              </p>
            </div>
          </div>

          {/* Input */}
          <div className="space-y-2">
            <label
              htmlFor="clean-url-input"
              className="block text-[var(--text-sm)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              {t('cleanUrl.inputLabel')}
            </label>
            <textarea
              id="clean-url-input"
              rows={4}
              value={state.input}
              onChange={(e) => state.handleInputChange(e.target.value)}
              spellCheck={false}
              autoComplete="off"
              placeholder={t('cleanUrl.inputPlaceholder')}
              className="w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-4)] font-mono text-[var(--text-xs)] leading-relaxed break-all focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
              }}
            />
          </div>

          {/* Error state */}
          {state.localizedError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-[var(--radius-md)] px-3 py-2.5 text-[var(--text-xs)] font-medium"
              style={{
                backgroundColor: 'var(--color-error-soft)',
                color: 'var(--color-error)',
              }}
            >
              <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{state.localizedError}</span>
            </div>
          )}

          {/* Shortened link notice */}
          {state.result.isShortener && !state.localizedError && (
            <div
              role="note"
              className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2.5 text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-warning)',
              }}
            >
              <Info size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p className="leading-snug">
                <strong>{state.result.hostname}</strong> {t('cleanUrl.shortenerWarnAfterHost')}
              </p>
            </div>
          )}

          {/* Cleaned output */}
          {state.result.cleanedUrl && !state.localizedError && (
            <CleanUrlOutputPanel
              cleanedUrl={state.result.cleanedUrl}
              removedSummary={state.removedSummary}
              copied={state.copied}
              copyError={state.copyError}
              onCopy={() => void state.handleCopy()}
            />
          )}

          {/* Removed & kept parameters with keep toggle */}
          {state.result.params.length > 0 && !state.localizedError && (
            <CleanUrlParamsGrid
              removedParams={state.result.removedParams}
              keptParams={state.result.keptParams}
              hasTrackingParams={state.hasTrackingParams}
              onToggleKeepParam={state.toggleKeepParam}
            />
          )}
        </div>
      }
    />
  );
}

export default CleanUrlTool;
