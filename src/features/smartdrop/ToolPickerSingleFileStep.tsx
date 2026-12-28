import { ArrowLeft, ChevronRight, File as FileIcon } from 'lucide-react';
import { getToolCardIcon } from '../../components/toolIcons';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib/format';
import { getLocalizedToolSummary } from '../../lib/hubSeo';
import type { SmartMatchedTool } from '../../lib/smartMatch';

export interface ToolPickerSingleFileStepProps {
  selectedTool: SmartMatchedTool;
  files: readonly File[];
  onBack: () => void;
  onSelectFile: (file: File) => void;
}

export function ToolPickerSingleFileStep({
  selectedTool,
  files,
  onBack,
  onSelectFile,
}: ToolPickerSingleFileStepProps) {
  const { locale, t } = useI18n();
  const { tool } = selectedTool;
  const summary = getLocalizedToolSummary(tool, locale);
  const Icon = getToolCardIcon(tool.path, tool.group);

  return (
    <div className="space-y-[var(--space-3)]">
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-opacity duration-150 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
          <span>{t('toolPicker.backToTools')}</span>
        </button>
      </div>

      <div
        className="flex items-center gap-[var(--space-3)] rounded-[var(--radius-md)] border p-[var(--space-3)]"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
        }}
      >
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)]"
          style={{
            backgroundColor: 'var(--color-accent-soft)',
            color: 'var(--color-accent)',
          }}
          aria-hidden="true"
        >
          <Icon size={18} strokeWidth={1.75} />
        </span>
        <div className="min-w-0">
          <p
            className="truncate font-semibold"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {summary.title}
          </p>
          <p
            className="mt-0.5 leading-snug"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
          >
            {t('toolPicker.pickFileHint')}
          </p>
        </div>
      </div>

      <ul className="space-y-[var(--space-2)]">
        {files.map((file, index) => (
          <li key={`${file.name}-${file.size}-${file.lastModified}-${index}`}>
            <button
              type="button"
              onClick={() => onSelectFile(file)}
              className="flex min-h-[52px] w-full items-center justify-between gap-[var(--space-3)] rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-left transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              <span className="flex min-w-0 items-center gap-[var(--space-3)]">
                <FileIcon
                  size={18}
                  strokeWidth={1.75}
                  className="shrink-0"
                  style={{ color: 'var(--color-text-muted)' }}
                  aria-hidden="true"
                />
                <span className="min-w-0">
                  <span
                    className="block truncate font-medium"
                    style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                  >
                    {file.name}
                  </span>
                  <span
                    className="block tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    {formatFileSize(file.size)}
                  </span>
                </span>
              </span>
              <ChevronRight
                size={18}
                strokeWidth={1.75}
                className="shrink-0"
                style={{ color: 'var(--color-text-muted)' }}
                aria-hidden="true"
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
