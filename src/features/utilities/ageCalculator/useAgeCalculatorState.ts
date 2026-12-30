import { useMemo, useState } from 'react';
import { useI18n } from '../../../i18n';
import {
  calculateAge,
  evaluateAgeEligibility,
  getTodayIso,
  parseIsoDate,
  validateAgeDates,
} from './ageCalculatorLogic';

export function useAgeCalculatorState() {
  const { t } = useI18n();
  const [dobInput, setDobInput] = useState('');
  const [asOnInput, setAsOnInput] = useState(() => getTodayIso());
  const [minAgeInput, setMinAgeInput] = useState('');
  const [maxAgeInput, setMaxAgeInput] = useState('');

  const dobDate = useMemo(() => parseIsoDate(dobInput), [dobInput]);
  const asOnDate = useMemo(() => parseIsoDate(asOnInput), [asOnInput]);

  const error = useMemo(() => {
    const code = validateAgeDates(dobInput, asOnInput, dobDate, asOnDate);
    if (code === 'invalidDob') return t('ageCalc.error.invalidDob');
    if (code === 'invalidAsOn') return t('ageCalc.error.invalidAsOn');
    if (code === 'asOnBeforeDob') return t('ageCalc.error.asOnBeforeDob');
    return null;
  }, [dobInput, asOnInput, dobDate, asOnDate, t]);

  const result = useMemo(() => {
    if (!dobDate || !asOnDate || error) return null;
    return calculateAge(dobDate, asOnDate);
  }, [dobDate, asOnDate, error]);

  const eligibility = useMemo(() => {
    const evaluation = evaluateAgeEligibility(result, minAgeInput, maxAgeInput);
    if (!evaluation) return null;
    if (evaluation.status === 'invalid') {
      return {
        status: 'invalid' as const,
        message:
          evaluation.reason === 'invalidYears'
            ? t('ageCalc.eligibility.invalidYears')
            : t('ageCalc.eligibility.minGreaterThanMax'),
      };
    }
    if (evaluation.status === 'fail') {
      return {
        status: 'fail' as const,
        message: (
          evaluation.reason === 'belowMin'
            ? t('ageCalc.eligibility.belowMin')
            : t('ageCalc.eligibility.aboveMax')
        ).replace('{years}', String(evaluation.threshold)),
      };
    }
    return {
      status: 'pass' as const,
      message: t('ageCalc.eligibility.pass'),
    };
  }, [result, minAgeInput, maxAgeInput, t]);

  const handleSetToday = () => {
    setAsOnInput(getTodayIso());
  };

  const handleReset = () => {
    setDobInput('');
    setAsOnInput(getTodayIso());
    setMinAgeInput('');
    setMaxAgeInput('');
  };

  return {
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
  };
}
