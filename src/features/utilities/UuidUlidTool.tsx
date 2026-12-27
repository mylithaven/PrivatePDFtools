import { useCallback, useMemo, useState } from 'react';
import { Check, Copy, RefreshCw } from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { generateIdBatch, type IdType } from './idGenerator/idGenerators';

export interface UuidUlidToolProps {
  onBack: () => void;
}

const COUNT_PRESETS = [1, 5, 10, 25, 50, 100] as const;

export function UuidUlidTool({ onBack }: UuidUlidToolProps) {
  const { t } = useI18n();
  const [idType, setIdType] = useState<IdType>('uuid-v4');
  const [count, setCount] = useState<number>(5);
  const [uppercase, setUppercase] = useState<boolean>(false);
  const [noHyphens, setNoHyphens] = useState<boolean>(false);
  const [copiedAll, setCopiedAll] = useState<boolean>(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [ids, setIds] = useState<string[]>(() =>
    generateIdBatch({ type: 'uuid-v4', count: 5, uppercase: false, noHyphens: false })
  );

  const regenerate = useCallback(
    (next: { type: IdType; count: number; uppercase: boolean; noHyphens: boolean }) => {
      setIds(generateIdBatch(next));
      setCopiedAll(false);
      setCopiedIndex(null);
    },
    []
  );

  const handleTypeChange = (nextType: IdType) => {
    const nextUppercase = nextType === 'ulid' ? true : false;
    setIdType(nextType);
    setUppercase(nextUppercase);
    regenerate({ type: nextType, count, uppercase: nextUppercase, noHyphens });
  };

  const handleCountChange = (rawCount: number) => {
    const clamped = Number.isFinite(rawCount) ? Math.max(1, Math.min(500, Math.floor(rawCount))) : 1;
    setCount(clamped);
    regenerate({ type: idType, count: clamped, uppercase, noHyphens });
  };

  const handleUppercaseToggle = (checked: boolean) => {
    setUppercase(checked);
    regenerate({ type: idType, count, uppercase: checked, noHyphens });
  };

  const handleNoHyphensToggle = (checked: boolean) => {
    setNoHyphens(checked);
    regenerate({ type: idType, count, uppercase, noHyphens: checked });
  };

  const allText = useMemo(() => ids.join('\n'), [ids]);

  const handleCopyAll = async () => {
    try {
      await navigator.clipboard.writeText(allText);
      setCopiedAll(true);
      window.setTimeout(() => setCopiedAll(false), 1600);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCopyOne = async (value: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedIndex(idx);
      window.setTimeout(() => {
        setCopiedIndex((prev) => (prev === idx ? null : prev));
      }, 1400);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <ToolLayout
      title={t('uuidUlid.title')}
      description={t('uuidUlid.description')}
      onBack={onBack}
      backLabel={t('nav.more')}
      privacyNote={t('uuidUlid.privacyNote')}
      dropzone={
        <div
          className="space-y-[var(--space-5)] rounded-[var(--radius-lg)] border p-[var(--space-4)] md:p-[var(--space-5)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          {/* Format switch */}
          <fieldset className="space-y-[var(--space-2)]">
            <legend className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
              {t('uuidUlid.typeLegend')}
            </legend>
            <div className="grid grid-cols-2 gap-[var(--space-2)]">
              {(
                [
                  { id: 'uuid-v4', label: 'UUID v4', hint: t('uuidUlid.type.uuidHint') },
                  { id: 'ulid', label: 'ULID', hint: t('uuidUlid.type.ulidHint') },
                ] as const
              ).map((option) => {
                const active = idType === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleTypeChange(option.id)}
                    className="flex min-h-[48px] flex-col items-start justify-center rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                      borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                      color: 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    <span className="text-[var(--text-sm)] font-semibold">{option.label}</span>
                    <span className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                      {option.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Count controls */}
          <div className="space-y-[var(--space-2)]">
            <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
              <label htmlFor="id-count" className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                {t('uuidUlid.countLabel')}
              </label>
              <input
                id="id-count"
                type="number"
                min={1}
                max={500}
                value={count}
                onChange={(e) => handleCountChange(Number(e.target.value))}
                className="min-h-[38px] w-24 rounded-[var(--radius-md)] border px-[var(--space-3)] text-right font-mono text-[var(--text-sm)] tabular-nums"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              />
            </div>

            <div className="flex flex-wrap gap-[var(--space-2)]">
              {COUNT_PRESETS.map((preset) => {
                const active = count === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleCountChange(preset)}
                    className="min-h-[36px] rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium tabular-nums transition-colors hover:border-[var(--color-accent)]"
                    style={{
                      backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                      borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                      color: active ? 'var(--color-accent)' : 'var(--color-text)',
                    }}
                  >
                    {preset}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Formatting toggles */}
          <div className="flex flex-wrap items-center gap-[var(--space-5)]">
            <label className="inline-flex cursor-pointer items-center gap-2 text-[var(--text-sm)]" style={{ color: 'var(--color-text)' }}>
              <input
                type="checkbox"
                checked={uppercase}
                onChange={(e) => handleUppercaseToggle(e.target.checked)}
                className="h-4 w-4 accent-[var(--color-accent)]"
              />
              <span>{t('uuidUlid.uppercase')}</span>
            </label>

            {idType === 'uuid-v4' && (
              <label className="inline-flex cursor-pointer items-center gap-2 text-[var(--text-sm)]" style={{ color: 'var(--color-text)' }}>
                <input
                  type="checkbox"
                  checked={noHyphens}
                  onChange={(e) => handleNoHyphensToggle(e.target.checked)}
                  className="h-4 w-4 accent-[var(--color-accent)]"
                />
                <span>{t('uuidUlid.noHyphens')}</span>
              </label>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-[var(--space-3)]">
            <button
              type="button"
              onClick={() => regenerate({ type: idType, count, uppercase, noHyphens })}
              className="inline-flex min-h-[44px] items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-5)] font-medium text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-accent)',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              <RefreshCw size={16} aria-hidden="true" />
              <span>
                {count === 1
                  ? t('uuidUlid.generateOne')
                  : t('uuidUlid.generateMany').replace('{count}', String(count))}
              </span>
            </button>

            <button
              type="button"
              onClick={() => void handleCopyAll()}
              className="inline-flex min-h-[44px] items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] font-medium transition-colors hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {copiedAll ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              <span>{copiedAll ? t('uuidUlid.copiedAll') : t('uuidUlid.copyAll')}</span>
            </button>
          </div>
        </div>
      }
      settings={
        <div className="space-y-[var(--space-3)]">
          <div className="flex items-center justify-between gap-[var(--space-2)]">
            <p className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
              {t('uuidUlid.listHeading')
                .replace('{type}', idType === 'uuid-v4' ? 'UUID v4' : 'ULID')
                .replace('{count}', String(ids.length))}
            </p>
            {idType === 'ulid' && (
              <span className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                {t('uuidUlid.monotonicHint')}
              </span>
            )}
          </div>

          {ids.length <= 25 ? (
            <ul
              className="divide-y overflow-hidden rounded-[var(--radius-md)] border"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
              }}
            >
              {ids.map((id, idx) => (
                <li
                  key={`${id}-${idx}`}
                  className="flex items-center justify-between gap-[var(--space-2)] px-[var(--space-3)] py-2"
                  style={{ borderColor: 'var(--color-border)' }}
                >
                  <code
                    className="min-w-0 flex-1 select-all break-all font-mono text-[var(--text-sm)]"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {id}
                  </code>
                  <button
                    type="button"
                    onClick={() => void handleCopyOne(id, idx)}
                    aria-label={t('uuidUlid.copyOneAria').replace('{id}', id)}
                    className="inline-flex h-8 shrink-0 items-center gap-1 rounded-[var(--radius-sm)] border px-2 text-[var(--text-xs)] transition-colors hover:border-[var(--color-accent)]"
                    style={{
                      backgroundColor: 'var(--color-surface)',
                      borderColor: 'var(--color-border)',
                      color: copiedIndex === idx ? 'var(--color-accent)' : 'var(--color-text-muted)',
                    }}
                  >
                    {copiedIndex === idx ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                    <span>{copiedIndex === idx ? t('uuidUlid.copied') : t('uuidUlid.copy')}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <textarea
              readOnly
              rows={12}
              value={allText}
              aria-label={t('uuidUlid.textareaAria')}
              className="w-full rounded-[var(--radius-md)] border p-[var(--space-3)] font-mono text-[var(--text-xs)] leading-relaxed"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            />
          )}
        </div>
      }
    />
  );
}

export default UuidUlidTool;
