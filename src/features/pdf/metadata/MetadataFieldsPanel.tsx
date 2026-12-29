import { AlertTriangle, Check } from 'lucide-react';
import { useI18n } from '../../../i18n';
import type { ClearableMetadataField, PdfMetadataInfo } from '../../../services/pdfService';

export const METADATA_FIELDS: Array<{
  id: ClearableMetadataField;
  labelKey:
    | 'pdfMetadata.field.title'
    | 'pdfMetadata.field.author'
    | 'pdfMetadata.field.subject'
    | 'pdfMetadata.field.creator'
    | 'pdfMetadata.field.producer'
    | 'pdfMetadata.field.creationDate'
    | 'pdfMetadata.field.modificationDate';
}> = [
  { id: 'title', labelKey: 'pdfMetadata.field.title' },
  { id: 'author', labelKey: 'pdfMetadata.field.author' },
  { id: 'subject', labelKey: 'pdfMetadata.field.subject' },
  { id: 'creator', labelKey: 'pdfMetadata.field.creator' },
  { id: 'producer', labelKey: 'pdfMetadata.field.producer' },
  { id: 'creationDate', labelKey: 'pdfMetadata.field.creationDate' },
  { id: 'modificationDate', labelKey: 'pdfMetadata.field.modificationDate' },
];

export interface MetadataFieldsPanelProps {
  readyMetas: readonly PdfMetadataInfo[];
  selectedFields: ReadonlySet<ClearableMetadataField>;
  disabled: boolean;
  onToggleField: (field: ClearableMetadataField) => void;
  onSelectAll: () => void;
  onClearSelection: () => void;
}

export function MetadataFieldsPanel({
  readyMetas,
  selectedFields,
  disabled,
  onToggleField,
  onSelectAll,
  onClearSelection,
}: MetadataFieldsPanelProps) {
  const { t } = useI18n();
  const isSingle = readyMetas.length === 1;
  const singleMeta = isSingle ? readyMetas[0] : null;

  return (
    <div className="space-y-[var(--space-4)]">
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
        <span
          className="font-semibold"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {t('pdfMetadata.fieldsToRemoveTitle')}
        </span>
        <div className="flex items-center gap-[var(--space-2)]">
          <button
            type="button"
            onClick={onSelectAll}
            disabled={disabled}
            className="min-h-[44px] rounded-[var(--radius-sm)] px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
            style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
          >
            {t('pdfMetadata.selectAll')}
          </button>
          <button
            type="button"
            onClick={onClearSelection}
            disabled={disabled || selectedFields.size === 0}
            className="min-h-[44px] rounded-[var(--radius-sm)] px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
            style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
          >
            {t('pdfMetadata.none')}
          </button>
        </div>
      </div>

      <ul
        className="divide-y overflow-hidden rounded-[var(--radius-md)] border"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
        }}
      >
        {METADATA_FIELDS.map((field) => {
          const checked = selectedFields.has(field.id);
          const matchCount = readyMetas.filter((meta) => Boolean(meta[field.id])).length;
          const displayValue = singleMeta
            ? singleMeta[field.id] ?? t('pdfMetadata.notSet')
            : matchCount > 0
              ? t('pdfMetadata.foundInFiles')
                  .replace('{count}', String(matchCount))
                  .replace('{total}', String(readyMetas.length))
              : t('pdfMetadata.notSetInAny');
          const hasValue = singleMeta ? Boolean(singleMeta[field.id]) : matchCount > 0;

          return (
            <li key={field.id} style={{ borderColor: 'var(--color-border)' }}>
              <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                disabled={disabled}
                onClick={() => onToggleField(field.id)}
                className="flex min-h-[48px] w-full items-center gap-[var(--space-3)] px-[var(--space-3)] py-[var(--space-2)] text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-60"
                style={{
                  backgroundColor: checked ? 'var(--color-accent-soft)' : 'transparent',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                <span
                  aria-hidden="true"
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] border"
                  style={{
                    backgroundColor: checked ? 'var(--color-accent)' : 'var(--color-surface)',
                    borderColor: checked ? 'var(--color-accent)' : 'var(--color-border)',
                    color: '#ffffff',
                  }}
                >
                  {checked && <Check size={13} strokeWidth={2.5} />}
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className="font-medium"
                    style={{ color: 'var(--color-text)', fontSize: 'var(--text-xs)' }}
                  >
                    {t(field.labelKey)}
                  </p>
                  <p
                    className="truncate tabular-nums"
                    style={{
                      color: hasValue ? 'var(--color-text-muted)' : 'rgba(110, 110, 115, 0.7)',
                      fontSize: 'var(--text-sm)',
                    }}
                  >
                    {displayValue}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <div
        role="note"
        className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-3)] py-[var(--space-2)]"
        style={{
          backgroundColor: 'var(--color-warning-soft)',
          color: 'var(--color-warning)',
          fontSize: 'var(--text-xs)',
        }}
      >
        <AlertTriangle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
        <p className="leading-snug">{t('pdfMetadata.warning')}</p>
      </div>
    </div>
  );
}
