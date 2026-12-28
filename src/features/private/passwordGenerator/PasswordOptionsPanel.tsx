import { useI18n } from '../../../i18n';

export interface PasswordOptionsPanelProps {
  length: number;
  setLength: (value: number) => void;
  includeUpper: boolean;
  setIncludeUpper: (value: boolean) => void;
  includeLower: boolean;
  setIncludeLower: (value: boolean) => void;
  includeNumbers: boolean;
  setIncludeNumbers: (value: boolean) => void;
  includeSymbols: boolean;
  setIncludeSymbols: (value: boolean) => void;
  avoidAmbiguous: boolean;
  setAvoidAmbiguous: (value: boolean) => void;
}

export function PasswordOptionsPanel({
  length,
  setLength,
  includeUpper,
  setIncludeUpper,
  includeLower,
  setIncludeLower,
  includeNumbers,
  setIncludeNumbers,
  includeSymbols,
  setIncludeSymbols,
  avoidAmbiguous,
  setAvoidAmbiguous,
}: PasswordOptionsPanelProps) {
  const { t } = useI18n();

  return (
    <div
      className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-5)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[var(--text-sm)]">
          <label htmlFor="pw-length" className="font-medium" style={{ color: 'var(--color-text)' }}>
            {t('passwordGen.lengthLabel')}
          </label>
          <span className="font-semibold tabular-nums" style={{ color: 'var(--color-text)' }}>
            {t('passwordGen.lengthValue').replace('{count}', String(length))}
          </span>
        </div>
        <input
          id="pw-length"
          type="range"
          min={8}
          max={64}
          step={1}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full accent-[var(--color-accent)]"
        />
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { id: 'upper', label: t('passwordGen.opt.uppercase'), checked: includeUpper, onChange: setIncludeUpper },
          { id: 'lower', label: t('passwordGen.opt.lowercase'), checked: includeLower, onChange: setIncludeLower },
          { id: 'numbers', label: t('passwordGen.opt.numbers'), checked: includeNumbers, onChange: setIncludeNumbers },
          { id: 'symbols', label: t('passwordGen.opt.symbols'), checked: includeSymbols, onChange: setIncludeSymbols },
          { id: 'ambiguous', label: t('passwordGen.opt.avoidAmbiguous'), checked: avoidAmbiguous, onChange: setAvoidAmbiguous },
        ].map((opt) => (
          <label
            key={opt.id}
            className="flex cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border px-3 py-2.5 text-[var(--text-sm)]"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <input
              type="checkbox"
              checked={opt.checked}
              onChange={(e) => opt.onChange(e.target.checked)}
              className="h-4 w-4 accent-[var(--color-accent)]"
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
