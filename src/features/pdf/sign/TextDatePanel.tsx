import { useEffect, useState } from 'react';
import { Calendar, Plus, Type } from 'lucide-react';
import { useI18n } from '../../../i18n';
import { SIGN_INK_HEX, type SignInkColor } from '../../../services/signPdfService';
import { INK_OPTIONS, formatTodayDate } from './signatureStrokes';

export interface TextDatePanelProps {
  disabled: boolean;
  hasDocument: boolean;
  resetCount: number;
  onAdd: (kind: 'text' | 'date', value: string, fontSizePt: number, color: SignInkColor) => void;
}

export function TextDatePanel({
  disabled,
  hasDocument,
  resetCount,
  onAdd,
}: TextDatePanelProps) {
  const { t } = useI18n();
  const [textInput, setTextInput] = useState('');
  const [textColor, setTextColor] = useState<SignInkColor>('black');
  const [textFontSize, setTextFontSize] = useState(14);

  useEffect(() => {
    setTextInput('');
  }, [resetCount]);

  const handleAddText = () => {
    if (!hasDocument || !textInput.trim()) return;
    onAdd('text', textInput, textFontSize, textColor);
    setTextInput('');
  };

  return (
    <div
      className="space-y-[var(--space-3)] border-t pt-[var(--space-5)]"
      style={{ borderColor: 'var(--color-border)' }}
    >
      <div className="flex items-center gap-2">
        <Type size={16} strokeWidth={1.75} style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
        <h2
          className="font-semibold"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {t('signPdf.textPanelTitle')}
        </h2>
      </div>

      <div className="space-y-[var(--space-2)]">
        <input
          type="text"
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && textInput.trim() && hasDocument) {
              e.preventDefault();
              handleAddText();
            }
          }}
          placeholder={t('signPdf.textPlaceholder')}
          aria-label={t('signPdf.textInputAria')}
          disabled={disabled}
          className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        />
        <div className="grid grid-cols-2 gap-[var(--space-2)]">
          <button
            type="button"
            disabled={!hasDocument || !textInput.trim() || disabled}
            onClick={handleAddText}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium disabled:opacity-45"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <Plus size={15} strokeWidth={1.75} aria-hidden="true" />
            <span className="truncate">{t('signPdf.addText')}</span>
          </button>
          <button
            type="button"
            disabled={!hasDocument || disabled}
            onClick={() => onAdd('date', formatTodayDate(), textFontSize, textColor)}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium disabled:opacity-45"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <Calendar size={15} strokeWidth={1.75} aria-hidden="true" />
            <span className="truncate">{t('signPdf.addDate')}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-[var(--space-4)]">
        <div className="flex items-center gap-2">
          <span className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            {t('signPdf.colorLabel')}
          </span>
          <div className="flex items-center gap-1" role="group" aria-label={t('signPdf.textColorAria')}>
            {INK_OPTIONS.map((opt) => {
              const active = textColor === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-label={t('signPdf.textColorBtnAria').replace('{color}', t(opt.labelKey))}
                  aria-pressed={active}
                  onClick={() => setTextColor(opt.id)}
                  className="flex h-6 w-6 items-center justify-center rounded-full border-2"
                  style={{
                    borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                  }}
                >
                  <span
                    className="block h-3.5 w-3.5 rounded-full"
                    style={{ backgroundColor: SIGN_INK_HEX[opt.id] }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="sign-text-size"
            className="text-[var(--text-xs)]"
            style={{ color: 'var(--color-text-muted)' }}
          >
            {t('signPdf.sizeLabel')}
          </label>
          <input
            id="sign-text-size"
            type="range"
            min={10}
            max={36}
            step={1}
            value={textFontSize}
            onChange={(e) => setTextFontSize(Number(e.target.value))}
            className="w-28 accent-[var(--color-accent)]"
          />
          <span
            className="tabular-nums text-[var(--text-xs)]"
            style={{ color: 'var(--color-text-muted)' }}
          >
            {textFontSize} pt
          </span>
        </div>
      </div>
    </div>
  );
}
