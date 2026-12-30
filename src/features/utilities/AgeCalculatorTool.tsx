import { AlertCircle, Info } from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { AgeDateInputs } from './ageCalculator/AgeDateInputs';
import { AgeResultCard } from './ageCalculator/AgeResultCard';
import { useAgeCalculatorState } from './ageCalculator/useAgeCalculatorState';

export {
  calculateAge,
  daysInMonth,
  isLeapYear,
  parseIsoDate,
  type AgeResult,
  type CalendarDate,
} from './ageCalculator/ageCalculatorLogic';

export interface AgeCalculatorToolProps {
  onBack: () => void;
}

export function AgeCalculatorTool({ onBack }: AgeCalculatorToolProps) {
  const { t } = useI18n();
  const {
    dobInput,
    setDobInput,
    asOnInput,
    setAsOnInput,
    minAgeInput,
    setMinAgeInput,
    maxAgeInput,
    setMaxAgeInput,
    error,
    result,
    eligibility,
    handleSetToday,
    handleReset,
  } = useAgeCalculatorState();

  return (
    <ToolLayout
      title={t('ageCalc.title')}
      description={t('ageCalc.description')}
      onBack={onBack}
      backLabel={t('nav.more')}
      onReset={dobInput || minAgeInput || maxAgeInput ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          <AgeDateInputs
            dobInput={dobInput}
            asOnInput={asOnInput}
            minAgeInput={minAgeInput}
            maxAgeInput={maxAgeInput}
            onDobChange={setDobInput}
            onAsOnChange={setAsOnInput}
            onSetToday={handleSetToday}
            onMinAgeChange={setMinAgeInput}
            onMaxAgeChange={setMaxAgeInput}
          />

          {/* Error state */}
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-[var(--radius-md)] px-3 py-2.5 text-[var(--text-xs)] font-medium"
              style={{
                backgroundColor: 'var(--color-error-soft)',
                color: 'var(--color-error)',
              }}
            >
              <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {result && <AgeResultCard result={result} eligibility={eligibility} />}

          {/* Mandatory disclaimer */}
          <div
            role="note"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-accent-soft)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <Info
              size={15}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <p className="leading-snug">
              <strong>{t('ageCalc.disclaimerTitle')}</strong> {t('ageCalc.disclaimerBody')}
            </p>
          </div>
        </div>
      }
    />
  );
}

export default AgeCalculatorTool;
