import { useI18n } from '../../../i18n';
import { SEPARATOR_OPTIONS, type PassphraseSeparator } from './passwordGeneratorHelpers';

export interface PassphraseOptionsPanelProps {
  wordCount: number;
  setWordCount: (value: number) => void;
  separator: PassphraseSeparator;
  setSeparator: (value: PassphraseSeparator) => void;
  capitalizeWords: boolean;
  setCapitalizeWords: (value: boolean) => void;
  appendNumber: boolean;
  setAppendNumber: (value: boolean) => void;
}

export function PassphraseOptionsPanel({
  wordCount,
  setWordCount,
  separator,
  setSeparator,
  capitalizeWords,
  setCapitalizeWords,
  appendNumber,
  setAppendNumber,
}: PassphraseOptionsPanelProps) {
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
          <label htmlFor="pp-words" className="font-medium" style={{ color: 'var(--color-text)' }}>
            {t('passwordGen.wordCountLabel')}
          </label>
          <span className="font-semibold tabular-nums" style={{ color: 'var(--color-text)' }}>
            {t('passwordGen.wordCountValue').replace('{count}', String(wordCount))}
          </span>
        </div>
        <input
          id="pp-words"
          type="range"
          min={4}
          max={10}
          step={1}
          value={wordCount}
          onChange={(e) => setWordCount(Number(e.target.value))}
          className="w-full accent-[var(--color-accent)]"
        />
      </div>

      <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="pp-separator"
            className="block text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('passwordGen.separatorLabel')}
          </label>
          <select
            id="pp-separator"
            value={separator}
            onChange={(e) => setSeparator(e.target.value as PassphraseSeparator)}
            className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)]"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            {SEPARATOR_OPTIONS.map((opt) => (
              <option key={opt.key} value={opt.value}>
                {t(opt.key)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col justify-end gap-2">
          <label
            className="flex cursor-pointer items-center gap-2 text-[var(--text-sm)]"
            style={{ color: 'var(--color-text)' }}
          >
            <input
              type="checkbox"
              checked={capitalizeWords}
              onChange={(e) => setCapitalizeWords(e.target.checked)}
              className="h-4 w-4 accent-[var(--color-accent)]"
            />
            <span>{t('passwordGen.capitalizeWords')}</span>
          </label>
          <label
            className="flex cursor-pointer items-center gap-2 text-[var(--text-sm)]"
            style={{ color: 'var(--color-text)' }}
          >
            <input
              type="checkbox"
              checked={appendNumber}
              onChange={(e) => setAppendNumber(e.target.checked)}
              className="h-4 w-4 accent-[var(--color-accent)]"
            />
            <span>{t('passwordGen.appendNumber')}</span>
          </label>
        </div>
      </div>
    </div>
  );
}
