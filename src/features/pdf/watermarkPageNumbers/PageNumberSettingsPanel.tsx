import type { PageNumberFormat, PageNumberPosition } from '../../../services/pdfService';
import { PAGE_NUMBER_FORMATS, PAGE_NUMBER_POSITIONS } from './constants';

interface PageNumberSettingsPanelProps {
  enabled: boolean;
  onToggle: () => void;
  position: PageNumberPosition;
  onPositionChange: (position: PageNumberPosition) => void;
  startNumber: string;
  onStartNumberChange: (value: string) => void;
  format: PageNumberFormat;
  onFormatChange: (format: PageNumberFormat) => void;
  disabled: boolean;
}

export function PageNumberSettingsPanel({
  enabled,
  onToggle,
  position,
  onPositionChange,
  startNumber,
  onStartNumberChange,
  format,
  onFormatChange,
  disabled,
}: PageNumberSettingsPanelProps) {
  return (
    <div
      className="space-y-[var(--space-3)] border-t pt-[var(--space-5)]"
      style={{ borderColor: 'var(--color-border)' }}
    >
      <div className="flex items-center justify-between gap-[var(--space-3)]">
        <span
          className="font-semibold"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          Page numbers
        </span>
        <button
          type="button"
          aria-pressed={enabled}
          disabled={disabled}
          onClick={onToggle}
          className="min-h-[36px] rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: enabled ? 'var(--color-accent-soft)' : 'var(--color-bg)',
            borderColor: enabled ? 'var(--color-accent)' : 'var(--color-border)',
            color: enabled ? 'var(--color-accent)' : 'var(--color-text-muted)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          {enabled ? 'On' : 'Off'}
        </button>
      </div>

      {enabled && (
        <div className="space-y-[var(--space-3)]">
          <div className="space-y-1">
            <span
              className="block text-[var(--text-xs)] font-medium"
              style={{ color: 'var(--color-text-muted)' }}
            >
              Position
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {PAGE_NUMBER_POSITIONS.map((option) => {
                const active = position === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    disabled={disabled}
                    onClick={() => onPositionChange(option.id)}
                    className="min-h-[40px] rounded-[var(--radius-sm)] border px-2 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                    style={{
                      backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                      borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                      color: active ? 'var(--color-accent)' : 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2">
            <div className="space-y-1">
              <label
                htmlFor="pn-start"
                className="block text-[var(--text-xs)] font-medium"
                style={{ color: 'var(--color-text-muted)' }}
              >
                Start number
              </label>
              <input
                id="pn-start"
                type="number"
                min={0}
                inputMode="numeric"
                value={startNumber}
                onChange={(e) => onStartNumberChange(e.target.value)}
                disabled={disabled}
                className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="pn-format"
                className="block text-[var(--text-xs)] font-medium"
                style={{ color: 'var(--color-text-muted)' }}
              >
                Format
              </label>
              <select
                id="pn-format"
                value={format}
                onChange={(e) => onFormatChange(e.target.value as PageNumberFormat)}
                disabled={disabled}
                className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {PAGE_NUMBER_FORMATS.map((fmt) => (
                  <option key={fmt.id} value={fmt.id}>
                    {fmt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
