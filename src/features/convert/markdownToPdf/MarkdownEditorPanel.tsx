import { Eye, FileText, PenLine } from 'lucide-react';
import { useI18n } from '../../../i18n';
import { MarkdownPreview } from './MarkdownPreview';

interface MarkdownEditorPanelProps {
  markdown: string;
  onMarkdownChange: (next: string) => void;
  mobileTab: 'write' | 'preview';
  onMobileTabChange: (tab: 'write' | 'preview') => void;
  onLoadSample: () => void;
  isProcessing: boolean;
}

export function MarkdownEditorPanel({
  markdown,
  onMarkdownChange,
  mobileTab,
  onMobileTabChange,
  onLoadSample,
  isProcessing,
}: MarkdownEditorPanelProps) {
  const { t } = useI18n();

  return (
    <div
      className="space-y-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 sm:hidden">
          <button
            type="button"
            onClick={() => onMobileTabChange('write')}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-xs)] font-medium"
            style={{
              backgroundColor: mobileTab === 'write' ? 'var(--color-accent)' : 'var(--color-bg)',
              borderColor: mobileTab === 'write' ? 'var(--color-accent)' : 'var(--color-border)',
              color: mobileTab === 'write' ? '#ffffff' : 'var(--color-text)',
            }}
          >
            <PenLine size={13} aria-hidden="true" />
            <span>{t('markdownToPdf.tabWrite')}</span>
          </button>
          <button
            type="button"
            onClick={() => onMobileTabChange('preview')}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-xs)] font-medium"
            style={{
              backgroundColor: mobileTab === 'preview' ? 'var(--color-accent)' : 'var(--color-bg)',
              borderColor: mobileTab === 'preview' ? 'var(--color-accent)' : 'var(--color-border)',
              color: mobileTab === 'preview' ? '#ffffff' : 'var(--color-text)',
            }}
          >
            <Eye size={13} aria-hidden="true" />
            <span>{t('markdownToPdf.tabPreview')}</span>
          </button>
        </div>
        <span
          className="hidden text-[var(--text-sm)] font-medium sm:inline"
          style={{ color: 'var(--color-text)' }}
        >
          {t('markdownToPdf.editorTitle')}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onLoadSample}
            disabled={isProcessing}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <FileText size={13} aria-hidden="true" />
            <span>{t('markdownToPdf.loadSample')}</span>
          </button>
        </div>
      </div>

      <div className="grid min-w-0 gap-[var(--space-4)] sm:grid-cols-2">
        <div className={`min-w-0 ${mobileTab === 'preview' ? 'hidden sm:block' : 'block'}`}>
          <label htmlFor="md-input" className="sr-only">
            {t('markdownToPdf.inputLabel')}
          </label>
          <textarea
            id="md-input"
            value={markdown}
            onChange={(e) => onMarkdownChange(e.target.value)}
            disabled={isProcessing}
            placeholder={t('markdownToPdf.inputPlaceholder')}
            className="min-h-[300px] w-full resize-y rounded-[var(--radius-md)] border p-3 font-mono text-[var(--text-xs)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
        </div>

        <div
          className={`${mobileTab === 'write' ? 'hidden sm:block' : 'block'} min-w-0 min-h-[300px] max-h-[460px] overflow-y-auto rounded-[var(--radius-md)] border p-3`}
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
          }}
          aria-label={t('markdownToPdf.previewAria')}
        >
          <MarkdownPreview markdown={markdown} emptyLabel={t('markdownToPdf.previewEmpty')} />
        </div>
      </div>
    </div>
  );
}
