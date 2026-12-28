import { useCallback, useEffect, useMemo, useState } from 'react';
import { useI18n } from '../../../i18n';
import {
  calculateEntropyBits,
  generatePassphrase,
  generatePassword,
  getStrengthMeta,
  type GeneratorMode,
  type PassphraseSeparator,
} from './passwordGeneratorHelpers';

export function usePasswordGeneratorState() {
  const { t } = useI18n();
  const [mode, setMode] = useState<GeneratorMode>('password');

  // Password options
  const [length, setLength] = useState(16);
  const [includeUpper, setIncludeUpper] = useState(true);
  const [includeLower, setIncludeLower] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [avoidAmbiguous, setAvoidAmbiguous] = useState(false);

  // Passphrase options
  const [wordCount, setWordCount] = useState(5);
  const [separator, setSeparator] = useState<PassphraseSeparator>('-');
  const [capitalizeWords, setCapitalizeWords] = useState(true);
  const [appendNumber, setAppendNumber] = useState(true);

  const [generated, setGenerated] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const regenerate = useCallback(() => {
    const messages = {
      invalidRange: t('passwordGen.error.invalidRange'),
      cryptoUnavailable: t('passwordGen.error.cryptoUnavailable'),
      selectCharType: t('passwordGen.error.selectCharType'),
    };
    try {
      const next =
        mode === 'password'
          ? generatePassword(
              {
                length,
                includeUpper,
                includeLower,
                includeNumbers,
                includeSymbols,
                avoidAmbiguous,
              },
              messages
            )
          : generatePassphrase(
              {
                wordCount,
                separator,
                capitalizeWords,
                appendNumber,
              },
              messages
            );
      setGenerated(next);
      setError(null);
      setCopied(false);
    } catch (err) {
      setGenerated('');
      setError(err instanceof Error ? err.message : t('passwordGen.error.fallback'));
    }
  }, [
    mode,
    length,
    includeUpper,
    includeLower,
    includeNumbers,
    includeSymbols,
    avoidAmbiguous,
    wordCount,
    separator,
    capitalizeWords,
    appendNumber,
    t,
  ]);

  useEffect(() => {
    regenerate();
  }, [regenerate]);

  const entropyBits = useMemo(
    () =>
      calculateEntropyBits(
        mode,
        { length, includeUpper, includeLower, includeNumbers, includeSymbols, avoidAmbiguous },
        { wordCount, separator, capitalizeWords, appendNumber }
      ),
    [
      mode,
      wordCount,
      separator,
      capitalizeWords,
      appendNumber,
      length,
      includeUpper,
      includeLower,
      includeNumbers,
      includeSymbols,
      avoidAmbiguous,
    ]
  );

  const strengthMeta = getStrengthMeta(entropyBits);
  const strength = { label: t(strengthMeta.key), color: strengthMeta.color };

  const handleCopy = async () => {
    if (!generated) return;
    try {
      await navigator.clipboard.writeText(generated);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return {
    mode,
    setMode,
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
    wordCount,
    setWordCount,
    separator,
    setSeparator,
    capitalizeWords,
    setCapitalizeWords,
    appendNumber,
    setAppendNumber,
    generated,
    error,
    copied,
    entropyBits,
    strength,
    regenerate,
    handleCopy,
  };
}
