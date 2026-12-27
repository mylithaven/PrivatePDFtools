import { useCallback, useState } from 'react';
import { useI18n } from '../../../i18n';
import {
  loadSavedRemovalPatterns,
  saveRemovalPatterns,
  validateNewRemovalPattern,
} from './zipAddAndPatterns';

export function useSavedPatterns() {
  const { t } = useI18n();
  const [savedPatterns, setSavedPatterns] = useState<string[]>(() =>
    loadSavedRemovalPatterns()
  );
  const [patternInput, setPatternInput] = useState('');
  const [patternStatus, setPatternStatus] = useState<{
    kind: 'info' | 'error';
    text: string;
  } | null>(null);

  const addSavedPattern = useCallback(() => {
    const validated = validateNewRemovalPattern(patternInput);
    if (validated.error || !validated.pattern) {
      setPatternStatus({
        kind: 'error',
        text: patternInput.trim()
          ? t('zipEditor.invalidPatternError')
          : t('zipEditor.enterPatternError'),
      });
      return;
    }

    const exists = savedPatterns.some(
      (p) => p.toLowerCase() === validated.pattern!.toLowerCase()
    );
    if (exists) {
      setPatternStatus({
        kind: 'info',
        text: t('zipEditor.patternDuplicateNote'),
      });
      return;
    }

    const next = saveRemovalPatterns([...savedPatterns, validated.pattern]);
    setSavedPatterns(next);
    setPatternInput('');
    setPatternStatus({ kind: 'info', text: t('zipEditor.patternSavedNote') });
  }, [patternInput, savedPatterns, t]);

  const removeSavedPattern = useCallback(
    (target: string) => {
      const next = saveRemovalPatterns(
        savedPatterns.filter((item) => item !== target)
      );
      setSavedPatterns(next);
      setPatternStatus(null);
    },
    [savedPatterns]
  );

  return {
    savedPatterns,
    patternInput,
    setPatternInput,
    patternStatus,
    setPatternStatus,
    addSavedPattern,
    removeSavedPattern,
  };
}
