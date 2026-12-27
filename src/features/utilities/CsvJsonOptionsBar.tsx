import { useI18n } from '../../i18n';
import type {
  CsvDelimiter,
  DelimiterOption,
  JsonIndentOption,
} from '../../lib/csvJson';

export interface CsvJsonOptionsBarProps {
  direction: 'csv-to-json' | 'json-to-csv';
  csvDelimiter: DelimiterOption;
  onCsvDelimiterChange: (val: DelimiterOption) => void;
  hasHeader: boolean;
  onHasHeaderChange: (val: boolean) => void;
  inferTypes: boolean;
  onInferTypesChange: (val: boolean) => void;
  jsonIndent: JsonIndentOption;
  onJsonIndentChange: (val: JsonIndentOption) => void;
  jsonCsvDelimiter: CsvDelimiter;
  onJsonCsvDelimiterChange: (val: CsvDelimiter) => void;
  flattenNested: boolean;
  onFlattenNestedChange: (val: boolean) => void;
  includeHeader: boolean;
  onIncludeHeaderChange: (val: boolean) => void;
}

export function CsvJsonOptionsBar({
  direction,
  csvDelimiter,
  onCsvDelimiterChange,
  hasHeader,
  onHasHeaderChange,
  inferTypes,
  onInferTypesChange,
  jsonIndent,
  onJsonIndentChange,
  jsonCsvDelimiter,
  onJsonCsvDelimiterChange,
  flattenNested,
  onFlattenNestedChange,
  includeHeader,
  onIncludeHeaderChange,
}: CsvJsonOptionsBarProps) {
  const { t } = useI18n();
  return (
    <div
      className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-[var(--radius-lg)] border p-[var(--space-4)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      {direction === 'csv-to-json' ? (
        <>
          <label
            htmlFor="csv-delim"
            className="flex items-center gap-2 text-[var(--text-xs)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            <span>{t('csvJson.opt.delimiter')}</span>
            <select
              id="csv-delim"
              value={csvDelimiter}
              onChange={(e) => onCsvDelimiterChange(e.target.value as DelimiterOption)}
              className="min-h-[36px] rounded-[var(--radius-sm)] border px-2 text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <option value="auto">{t('csvJson.opt.delimAuto')}</option>
              <option value=",">{t('csvJson.opt.delimComma')}</option>
              <option value=";">{t('csvJson.opt.delimSemicolon')}</option>
              <option value={'\t'}>{t('csvJson.opt.delimTab')}</option>
              <option value="|">{t('csvJson.opt.delimPipe')}</option>
            </select>
          </label>

          <label
            htmlFor="json-indent-opt"
            className="flex items-center gap-2 text-[var(--text-xs)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            <span>{t('csvJson.opt.format')}</span>
            <select
              id="json-indent-opt"
              value={jsonIndent}
              onChange={(e) => onJsonIndentChange(e.target.value as JsonIndentOption)}
              className="min-h-[36px] rounded-[var(--radius-sm)] border px-2 text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <option value="2">{t('csvJson.opt.indent2')}</option>
              <option value="4">{t('csvJson.opt.indent4')}</option>
              <option value="compact">{t('csvJson.opt.indentCompact')}</option>
            </select>
          </label>

          <label
            className="flex min-h-[36px] cursor-pointer items-center gap-2 text-[var(--text-xs)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            <input
              type="checkbox"
              checked={hasHeader}
              onChange={(e) => onHasHeaderChange(e.target.checked)}
              className="h-4 w-4 accent-[var(--color-accent)]"
            />
            <span>{t('csvJson.opt.firstRowHeaders')}</span>
          </label>

          <label
            className="flex min-h-[36px] cursor-pointer items-center gap-2 text-[var(--text-xs)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            <input
              type="checkbox"
              checked={inferTypes}
              onChange={(e) => onInferTypesChange(e.target.checked)}
              className="h-4 w-4 accent-[var(--color-accent)]"
            />
            <span>{t('csvJson.opt.inferTypes')}</span>
          </label>
        </>
      ) : (
        <>
          <label
            htmlFor="out-delim"
            className="flex items-center gap-2 text-[var(--text-xs)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            <span>{t('csvJson.opt.delimiter')}</span>
            <select
              id="out-delim"
              value={jsonCsvDelimiter}
              onChange={(e) => onJsonCsvDelimiterChange(e.target.value as CsvDelimiter)}
              className="min-h-[36px] rounded-[var(--radius-sm)] border px-2 text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <option value=",">{t('csvJson.opt.delimComma')}</option>
              <option value=";">{t('csvJson.opt.delimSemicolon')}</option>
              <option value={'\t'}>{t('csvJson.opt.delimTab')}</option>
              <option value="|">{t('csvJson.opt.delimPipe')}</option>
            </select>
          </label>

          <label
            className="flex min-h-[36px] cursor-pointer items-center gap-2 text-[var(--text-xs)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            <input
              type="checkbox"
              checked={flattenNested}
              onChange={(e) => onFlattenNestedChange(e.target.checked)}
              className="h-4 w-4 accent-[var(--color-accent)]"
            />
            <span>{t('csvJson.opt.flattenNested')}</span>
          </label>

          <label
            className="flex min-h-[36px] cursor-pointer items-center gap-2 text-[var(--text-xs)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            <input
              type="checkbox"
              checked={includeHeader}
              onChange={(e) => onIncludeHeaderChange(e.target.checked)}
              className="h-4 w-4 accent-[var(--color-accent)]"
            />
            <span>{t('csvJson.opt.includeHeader')}</span>
          </label>
        </>
      )}
    </div>
  );
}
