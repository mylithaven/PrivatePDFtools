import { useI18n } from '../../../i18n';

export interface PageEditorFilenameFieldProps {
  outputName: string;
  isProcessing: boolean;
  onChange: (value: string) => void;
}

export function PageEditorFilenameField({
  outputName,
  isProcessing,
  onChange,
}: PageEditorFilenameFieldProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-2)]">
      <label
        htmlFor="edited-filename"
        className="block font-medium"
        style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
      >
        {t('pageEditor.outputFilenameLabel')}
      </label>
      <div className="flex items-center gap-[var(--space-2)]">
        <input
          id="edited-filename"
          type="text"
          value={outputName}
          onChange={(e) => onChange(e.target.value)}
          disabled={isProcessing}
          placeholder={t('pageEditor.outputFilenamePlaceholder')}
          className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        />
        <span
          className="shrink-0 font-medium"
          style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
        >
          .pdf
        </span>
      </div>
    </div>
  );
}
