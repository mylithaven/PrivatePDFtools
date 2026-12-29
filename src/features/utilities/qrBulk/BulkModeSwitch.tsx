import { useI18n } from '../../../i18n';

export type GeneratorMode = 'single' | 'bulk';

export interface BulkModeSwitchProps {
  mode: GeneratorMode;
  onChange: (mode: GeneratorMode) => void;
  disabled?: boolean;
}

export function BulkModeSwitch({ mode, onChange, disabled = false }: BulkModeSwitchProps) {
  const { t } = useI18n();

  return (
    <div
      role="tablist"
      aria-label={t('qrBulk.modeAriaLabel')}
      className="grid max-w-xs grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
      style={{
        backgroundColor: 'var(--color-bg)',
        borderColor: 'var(--color-border)',
      }}
    >
      {(
        [
          { id: 'single', label: t('qrBulk.modeSingle') },
          { id: 'bulk', label: t('qrBulk.modeBulk') },
        ] as const
      ).map((option) => {
        const active = mode === option.id;
        return (
          <button
            key={option.id}
            type="button"
            role="tab"
            aria-selected={active}
            disabled={disabled}
            onClick={() => onChange(option.id)}
            className="min-h-[40px] rounded-[var(--radius-sm)] px-3 text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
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
  );
}
