import { useI18n } from '../../../i18n';

export interface AgeDateInputsProps {
  dobInput: string;
  asOnInput: string;
  minAgeInput: string;
  maxAgeInput: string;
  onDobChange: (value: string) => void;
  onAsOnChange: (value: string) => void;
  onSetToday: () => void;
  onMinAgeChange: (value: string) => void;
  onMaxAgeChange: (value: string) => void;
}

export function AgeDateInputs({
  dobInput,
  asOnInput,
  minAgeInput,
  maxAgeInput,
  onDobChange,
  onAsOnChange,
  onSetToday,
  onMinAgeChange,
  onMaxAgeChange,
}: AgeDateInputsProps) {
  const { t } = useI18n();

  return (
    <>
      {/* Date inputs */}
      <div
        className="grid grid-cols-1 gap-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-5)] sm:grid-cols-2"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="space-y-1.5">
          <label
            htmlFor="age-dob"
            className="block text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('ageCalc.dobLabel')}
          </label>
          <input
            id="age-dob"
            type="date"
            value={dobInput}
            onChange={(e) => onDobChange(e.target.value)}
            className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="age-as-on"
              className="block text-[var(--text-sm)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              {t('ageCalc.asOnLabel')}
            </label>
            <button
              type="button"
              onClick={onSetToday}
              className="text-[var(--text-xs)] font-medium underline underline-offset-2"
              style={{ color: 'var(--color-accent)' }}
            >
              {t('ageCalc.today')}
            </button>
          </div>
          <input
            id="age-as-on"
            type="date"
            value={asOnInput}
            onChange={(e) => onAsOnChange(e.target.value)}
            className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
        </div>
      </div>

      {/* Optional eligibility check */}
      <div
        className="space-y-3 rounded-[var(--radius-lg)] border p-[var(--space-5)]"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <h2
          className="text-[var(--text-sm)] font-semibold"
          style={{ color: 'var(--color-text)' }}
        >
          {t('ageCalc.eligibilityHeading')}
        </h2>
        <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
          <div className="space-y-1">
            <label
              htmlFor="age-min"
              className="block text-[var(--text-xs)] font-medium"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {t('ageCalc.minAgeLabel')}
            </label>
            <input
              id="age-min"
              type="number"
              min={0}
              max={150}
              step={1}
              inputMode="numeric"
              value={minAgeInput}
              onChange={(e) => onMinAgeChange(e.target.value)}
              placeholder={t('ageCalc.minAgePlaceholder')}
              className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] tabular-nums"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            />
          </div>
          <div className="space-y-1">
            <label
              htmlFor="age-max"
              className="block text-[var(--text-xs)] font-medium"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {t('ageCalc.maxAgeLabel')}
            </label>
            <input
              id="age-max"
              type="number"
              min={0}
              max={150}
              step={1}
              inputMode="numeric"
              value={maxAgeInput}
              onChange={(e) => onMaxAgeChange(e.target.value)}
              placeholder={t('ageCalc.maxAgePlaceholder')}
              className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] tabular-nums"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
