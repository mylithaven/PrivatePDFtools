import { ShieldCheck } from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { PassphraseOptionsPanel } from './passwordGenerator/PassphraseOptionsPanel';
import { PasswordOptionsPanel } from './passwordGenerator/PasswordOptionsPanel';
import { PasswordOutputCard } from './passwordGenerator/PasswordOutputCard';
import { usePasswordGeneratorState } from './passwordGenerator/usePasswordGeneratorState';

export interface PasswordGeneratorToolProps {
  onBack: () => void;
}

export function PasswordGeneratorTool({ onBack }: PasswordGeneratorToolProps) {
  const { t } = useI18n();
  const state = usePasswordGeneratorState();

  return (
    <ToolLayout
      title={t('passwordGen.title')}
      description={t('passwordGen.description')}
      onBack={onBack}
      backLabel={t('private.backLabel')}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          {/* Explicit memory-only privacy statement */}
          <div
            role="note"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
            style={{
              backgroundColor: 'var(--color-accent-soft)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <ShieldCheck
              size={18}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <p className="leading-snug">
              <strong>{t('passwordGen.privacyNote')}</strong>
            </p>
          </div>

          {/* Mode tabs */}
          <div
            role="tablist"
            aria-label={t('passwordGen.modeAriaLabel')}
            className="grid max-w-sm grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
            }}
          >
            {(
              [
                { id: 'password', label: t('passwordGen.mode.password') },
                { id: 'passphrase', label: t('passwordGen.mode.passphrase') },
              ] as const
            ).map((opt) => {
              const active = state.mode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => state.setMode(opt.id)}
                  className="min-h-[40px] rounded-[var(--radius-sm)] px-3 text-[var(--text-sm)] font-medium transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                    color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                    boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <PasswordOutputCard
            generated={state.generated}
            error={state.error}
            copied={state.copied}
            entropyBits={state.entropyBits}
            strength={state.strength}
            onRegenerate={state.regenerate}
            onCopy={() => void state.handleCopy()}
          />

          {state.mode === 'password' ? (
            <PasswordOptionsPanel
              length={state.length}
              setLength={state.setLength}
              includeUpper={state.includeUpper}
              setIncludeUpper={state.setIncludeUpper}
              includeLower={state.includeLower}
              setIncludeLower={state.setIncludeLower}
              includeNumbers={state.includeNumbers}
              setIncludeNumbers={state.setIncludeNumbers}
              includeSymbols={state.includeSymbols}
              setIncludeSymbols={state.setIncludeSymbols}
              avoidAmbiguous={state.avoidAmbiguous}
              setAvoidAmbiguous={state.setAvoidAmbiguous}
            />
          ) : (
            <PassphraseOptionsPanel
              wordCount={state.wordCount}
              setWordCount={state.setWordCount}
              separator={state.separator}
              setSeparator={state.setSeparator}
              capitalizeWords={state.capitalizeWords}
              setCapitalizeWords={state.setCapitalizeWords}
              appendNumber={state.appendNumber}
              setAppendNumber={state.setAppendNumber}
            />
          )}
        </div>
      }
    />
  );
}

export default PasswordGeneratorTool;
