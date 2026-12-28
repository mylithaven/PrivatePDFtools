import { useId, type ReactNode } from 'react';
import { useI18n } from '../i18n';
import { parseTargetSizeBytes, type TargetSizeMode, type TargetUnit } from '../lib/targetSize';

export interface TargetSizeControlProps {
  mode: TargetSizeMode;
  targetValue: string;
  targetUnit: TargetUnit;
  disabled?: boolean;
  qualityControls?: ReactNode;
  modeLabel?: string;
  qualityModeLabel?: string;
  targetModeLabel?: string;
  targetLabel?: string;
  targetHint?: string;
  placeholder?: string;
  onModeChange: (mode: TargetSizeMode) => void;
  onTargetValueChange: (value: string) => void;
  onTargetUnitChange: (unit: TargetUnit) => void;
}

export function TargetSizeControl({
  mode,
  targetValue,
  targetUnit,
  disabled = false,
  qualityControls,
  modeLabel,
  qualityModeLabel,
  targetModeLabel,
  targetLabel,
  targetHint,
  placeholder = '500',
  onModeChange,
  onTargetValueChange,
  onTargetUnitChange,
}: TargetSizeControlProps) {
  const { t } = useI18n();
  const targetInputId = useId();
  const parsedBytes = parseTargetSizeBytes(targetValue, targetUnit);
  const showInvalid = mode === 'target' && parsedBytes === undefined;

  const resolvedModeLabel = modeLabel ?? t('targetSize.modeLabel');

  return (
    <div className="space-y-[var(--space-4)]">
      <div className="space-y-[var(--space-2)]">
        <span
          className="block font-semibold"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {resolvedModeLabel}
        </span>
        <div
          role="group"
          aria-label={resolvedModeLabel}
          className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
          style={{ backgroundColor: 'var(--color-bg)' }}
        >
          {(
            [
              { id: 'quality', label: qualityModeLabel ?? t('targetSize.modeQuality') },
              { id: 'target', label: targetModeLabel ?? t('targetSize.modeTarget') },
            ] as const
          ).map((option) => {
            const active = mode === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                disabled={disabled}
                onClick={() => onModeChange(option.id)}
                className="min-h-[44px] rounded-[var(--radius-sm)] px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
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
      </div>

      {mode === 'quality' ? (
        qualityControls ?? null
      ) : (
        <div className="space-y-[var(--space-2)]">
          <label
            htmlFor={targetInputId}
            className="block font-semibold"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {targetLabel ?? t('targetSize.targetLabel')}
          </label>
          <div className="flex items-stretch gap-[var(--space-2)]">
            <input
              id={targetInputId}
              type="number"
              min={1}
              step="any"
              inputMode="decimal"
              value={targetValue}
              disabled={disabled}
              aria-invalid={showInvalid}
              onChange={(e) => onTargetValueChange(e.target.value)}
              placeholder={placeholder}
              className="min-h-[44px] min-w-0 flex-1 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: showInvalid ? 'var(--color-warning)' : 'var(--color-border)',
                color: 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
              }}
            />
            <div
              role="group"
              aria-label={t('targetSize.unitAriaLabel')}
              className="grid shrink-0 grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
              style={{ backgroundColor: 'var(--color-bg)' }}
            >
              {(['kb', 'mb'] as const).map((unit) => {
                const active = targetUnit === unit;
                return (
                  <button
                    key={unit}
                    type="button"
                    aria-pressed={active}
                    disabled={disabled}
                    onClick={() => onTargetUnitChange(unit)}
                    className="min-h-[44px] rounded-[var(--radius-sm)] px-3 text-[var(--text-xs)] font-semibold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                    style={{
                      backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                      color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                      boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    {unit}
                  </button>
                );
              })}
            </div>
          </div>
          <p
            className="text-[var(--text-xs)]"
            style={{ color: showInvalid ? 'var(--color-warning)' : 'var(--color-text-muted)' }}
          >
            {showInvalid ? t('targetSize.invalid') : targetHint ?? t('targetSize.hint')}
          </p>
        </div>
      )}
    </div>
  );
}
