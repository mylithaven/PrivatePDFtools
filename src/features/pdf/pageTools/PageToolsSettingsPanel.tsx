import { useI18n } from '../../../i18n';
import type {
  BlankPagePlacement,
  BlankPageSizeOption,
  StandardPdfPageSize,
} from '../../../services/pdfService';

const PLACEMENT_OPTIONS: Array<{
  id: BlankPagePlacement;
  labelKey: 'pageTools.pos.start' | 'pageTools.pos.before' | 'pageTools.pos.after' | 'pageTools.pos.end';
}> = [
  { id: 'start', labelKey: 'pageTools.pos.start' },
  { id: 'before', labelKey: 'pageTools.pos.before' },
  { id: 'after', labelKey: 'pageTools.pos.after' },
  { id: 'end', labelKey: 'pageTools.pos.end' },
];

const BLANK_SIZE_OPTIONS: Array<{
  id: BlankPageSizeOption;
  label: string;
  labelKey?: 'pageTools.size.match';
}> = [
  { id: 'match', label: 'Match document', labelKey: 'pageTools.size.match' },
  { id: 'a4', label: 'A4' },
  { id: 'letter', label: 'Letter' },
];

const RESIZE_TARGET_OPTIONS: Array<{
  id: StandardPdfPageSize;
  label: string;
  detail: string;
}> = [
  { id: 'a4', label: 'A4', detail: '210 × 297 mm' },
  { id: 'letter', label: 'Letter', detail: '8.5 × 11 in' },
];

interface PageToolsSettingsPanelProps {
  pageCount: number;
  batchMode?: boolean;
  isProcessing: boolean;
  insertEnabled: boolean;
  onToggleInsert: () => void;
  placement: BlankPagePlacement;
  onPlacementChange: (next: BlankPagePlacement) => void;
  targetPage: string;
  onTargetPageChange: (next: string) => void;
  blankCount: string;
  onBlankCountChange: (next: string) => void;
  blankSize: BlankPageSizeOption;
  onBlankSizeChange: (next: BlankPageSizeOption) => void;
  isBlankCountValid: boolean;
  isTargetPageValid: boolean;
  resizeEnabled: boolean;
  onToggleResize: () => void;
  resizeTarget: StandardPdfPageSize;
  onResizeTargetChange: (next: StandardPdfPageSize) => void;
  keepOrientation: boolean;
  onToggleKeepOrientation: () => void;
}

export function PageToolsSettingsPanel({
  pageCount,
  batchMode = false,
  isProcessing,
  insertEnabled,
  onToggleInsert,
  placement,
  onPlacementChange,
  targetPage,
  onTargetPageChange,
  blankCount,
  onBlankCountChange,
  blankSize,
  onBlankSizeChange,
  isBlankCountValid,
  isTargetPageValid,
  resizeEnabled,
  onToggleResize,
  resizeTarget,
  onResizeTargetChange,
  keepOrientation,
  onToggleKeepOrientation,
}: PageToolsSettingsPanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-6)]">
      {/* Insert blank pages (single PDF only) */}
      {batchMode ? (
        <p
          role="note"
          className="rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)] leading-snug"
          style={{
            backgroundColor: 'var(--color-accent-soft)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
          }}
        >
          {t('pageTools.batchResizeNote')}
        </p>
      ) : (
        <div className="space-y-[var(--space-3)]">
          <div className="flex items-center justify-between gap-[var(--space-3)]">
            <span
              className="font-semibold"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
            >
              {t('pageTools.insertTitle')}
            </span>
            <button
              type="button"
              aria-pressed={insertEnabled}
              disabled={isProcessing}
              onClick={onToggleInsert}
              className="min-h-[36px] rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: insertEnabled ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                borderColor: insertEnabled ? 'var(--color-accent)' : 'var(--color-border)',
                color: insertEnabled ? 'var(--color-accent)' : 'var(--color-text-muted)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {insertEnabled ? t('pageTools.toggleOn') : t('pageTools.toggleOff')}
            </button>
          </div>

          {insertEnabled && (
            <div className="space-y-[var(--space-3)]">
            <div className="space-y-1">
              <span
                className="block text-[var(--text-xs)] font-medium"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {t('pageTools.positionLabel')}
              </span>
              <div
                role="group"
                aria-label={t('pageTools.positionAria')}
                className="grid grid-cols-2 gap-1.5 sm:grid-cols-4"
              >
                {PLACEMENT_OPTIONS.map((option) => {
                  const active = placement === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      disabled={isProcessing}
                      onClick={() => onPlacementChange(option.id)}
                      className="min-h-[40px] rounded-[var(--radius-sm)] border px-2 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                      style={{
                        backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                        borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                        color: active ? 'var(--color-accent)' : 'var(--color-text)',
                        outlineColor: 'var(--color-accent)',
                      }}
                    >
                      {t(option.labelKey)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2">
              {(placement === 'before' || placement === 'after') && (
                <div className="space-y-1">
                  <label
                    htmlFor="pt-page-num"
                    className="block text-[var(--text-xs)] font-medium"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {t(placement === 'before' ? 'pageTools.beforePageLabel' : 'pageTools.afterPageLabel').replace(
                      '{total}',
                      String(pageCount)
                    )}
                  </label>
                  <input
                    id="pt-page-num"
                    type="number"
                    min={1}
                    max={pageCount}
                    inputMode="numeric"
                    value={targetPage}
                    disabled={isProcessing}
                    onChange={(e) => onTargetPageChange(e.target.value)}
                    className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: isTargetPageValid ? 'var(--color-border)' : 'var(--color-error)',
                      color: 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  />
                </div>
              )}

              <div className="space-y-1">
                <label
                  htmlFor="pt-blank-count"
                  className="block text-[var(--text-xs)] font-medium"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {t('pageTools.blankCountLabel')}
                </label>
                <input
                  id="pt-blank-count"
                  type="number"
                  min={1}
                  max={100}
                  inputMode="numeric"
                  value={blankCount}
                  disabled={isProcessing}
                  onChange={(e) => onBlankCountChange(e.target.value)}
                  className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: isBlankCountValid ? 'var(--color-border)' : 'var(--color-error)',
                    color: 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                />
              </div>
            </div>

            {!resizeEnabled && (
              <div className="space-y-1">
                <span
                  className="block text-[var(--text-xs)] font-medium"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {t('pageTools.blankSizeLabel')}
                </span>
                <div
                  role="group"
                  aria-label={t('pageTools.blankSizeAria')}
                  className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] p-1"
                  style={{ backgroundColor: 'var(--color-bg)' }}
                >
                  {BLANK_SIZE_OPTIONS.map((option) => {
                    const active = blankSize === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={active}
                        disabled={isProcessing}
                        onClick={() => onBlankSizeChange(option.id)}
                        className="min-h-[38px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                        style={{
                          backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                          color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                          boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                          outlineColor: 'var(--color-accent)',
                        }}
                      >
                        {option.labelKey ? t(option.labelKey) : option.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
        </div>
      )}

      {/* Resize pages */}
      <div
        className="space-y-[var(--space-3)] border-t pt-[var(--space-5)]"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <div className="flex items-center justify-between gap-[var(--space-3)]">
          <span
            className="font-semibold"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('pageTools.resizeTitle')}
          </span>
          {!batchMode && (
            <button
              type="button"
              aria-pressed={resizeEnabled}
              disabled={isProcessing}
              onClick={onToggleResize}
              className="min-h-[36px] rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: resizeEnabled ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                borderColor: resizeEnabled ? 'var(--color-accent)' : 'var(--color-border)',
                color: resizeEnabled ? 'var(--color-accent)' : 'var(--color-text-muted)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {resizeEnabled ? t('pageTools.toggleOn') : t('pageTools.toggleOff')}
            </button>
          )}
        </div>

        {resizeEnabled && (
          <div className="space-y-[var(--space-3)]">
            <div className="grid grid-cols-2 gap-2">
              {RESIZE_TARGET_OPTIONS.map((option) => {
                const active = resizeTarget === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    disabled={isProcessing}
                    onClick={() => onResizeTargetChange(option.id)}
                    className="flex min-h-[52px] flex-col items-center justify-center rounded-[var(--radius-md)] border px-3 py-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                    style={{
                      backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                      borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                      color: active ? 'var(--color-accent)' : 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    <span className="text-[var(--text-sm)] font-semibold">{option.label}</span>
                    <span
                      className="text-[11px] tabular-nums"
                      style={{
                        color: active ? 'var(--color-accent)' : 'var(--color-text-muted)',
                      }}
                    >
                      {option.detail}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-[var(--space-3)]">
              <div>
                <p
                  className="text-[var(--text-xs)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t('pageTools.preserveOrientationTitle')}
                </p>
                <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  {t('pageTools.preserveOrientationDesc').replace(
                    '{target}',
                    resizeTarget === 'a4' ? 'A4' : 'Letter'
                  )}
                </p>
              </div>
              <button
                type="button"
                aria-pressed={keepOrientation}
                disabled={isProcessing}
                onClick={onToggleKeepOrientation}
                className="min-h-[36px] shrink-0 rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: keepOrientation ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                  borderColor: keepOrientation ? 'var(--color-accent)' : 'var(--color-border)',
                  color: keepOrientation ? 'var(--color-accent)' : 'var(--color-text-muted)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {keepOrientation ? t('pageTools.toggleOn') : t('pageTools.toggleOff')}
              </button>
            </div>

            <p className="text-[var(--text-xs)] leading-snug" style={{ color: 'var(--color-text-muted)' }}>
              {t('pageTools.resizeHint')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
