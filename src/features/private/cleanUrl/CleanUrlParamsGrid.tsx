import { Trash2 } from 'lucide-react';
import { useI18n } from '../../../i18n';
import type { ParsedParam } from './cleanUrlLogic';

export interface CleanUrlParamsGridProps {
  removedParams: ParsedParam[];
  keptParams: ParsedParam[];
  hasTrackingParams: boolean;
  onToggleKeepParam: (paramId: string) => void;
}

export function CleanUrlParamsGrid({
  removedParams,
  keptParams,
  hasTrackingParams,
  onToggleKeepParam,
}: CleanUrlParamsGridProps) {
  const { t } = useI18n();

  return (
    <div className="grid grid-cols-1 gap-[var(--space-4)] md:grid-cols-2">
      <div
        className="space-y-2.5 rounded-[var(--radius-lg)] border p-[var(--space-4)]"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="flex items-center gap-2">
          <Trash2
            size={15}
            style={{ color: 'var(--color-error)' }}
            aria-hidden="true"
          />
          <h2
            className="text-[var(--text-sm)] font-semibold"
            style={{ color: 'var(--color-text)' }}
          >
            {t('cleanUrl.removedHeading').replace('{count}', String(removedParams.length))}
          </h2>
        </div>
        {removedParams.length === 0 ? (
          <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            {hasTrackingParams
              ? t('cleanUrl.allKept')
              : t('cleanUrl.noneFound')}
          </p>
        ) : (
          <ul className="space-y-2">
            {removedParams.map((p) => (
              <li
                key={p.id}
                className="flex items-start justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)]"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <div className="min-w-0 break-all font-mono">
                  <span className="font-semibold" style={{ color: 'var(--color-error)' }}>
                    {p.key}
                  </span>
                  {p.hasEquals && (
                    <span style={{ color: 'var(--color-text-muted)' }}>={p.value}</span>
                  )}
                </div>
                <label
                  className="flex shrink-0 cursor-pointer items-center gap-1.5 font-sans text-[var(--text-xs)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  <input
                    type="checkbox"
                    checked={false}
                    onChange={() => onToggleKeepParam(p.id)}
                    className="h-3.5 w-3.5 accent-[var(--color-accent)]"
                  />
                  <span>{t('cleanUrl.keep')}</span>
                </label>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div
        className="space-y-2.5 rounded-[var(--radius-lg)] border p-[var(--space-4)]"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <h2
          className="text-[var(--text-sm)] font-semibold"
          style={{ color: 'var(--color-text)' }}
        >
          {t('cleanUrl.keptHeading').replace('{count}', String(keptParams.length))}
        </h2>
        {keptParams.length === 0 ? (
          <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            {t('cleanUrl.noneRemain')}
          </p>
        ) : (
          <ul className="space-y-2">
            {keptParams.map((p) => (
              <li
                key={p.id}
                className="flex items-start justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)]"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <div className="min-w-0 break-all font-mono">
                  <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                    {p.key}
                  </span>
                  {p.hasEquals && (
                    <span style={{ color: 'var(--color-text-muted)' }}>={p.value}</span>
                  )}
                </div>
                {p.isTracking && (
                  <label
                    className="flex shrink-0 cursor-pointer items-center gap-1.5 font-sans text-[var(--text-xs)] font-medium"
                    style={{ color: 'var(--color-accent)' }}
                  >
                    <input
                      type="checkbox"
                      checked
                      onChange={() => onToggleKeepParam(p.id)}
                      className="h-3.5 w-3.5 accent-[var(--color-accent)]"
                    />
                    <span>{t('cleanUrl.keep')}</span>
                  </label>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
