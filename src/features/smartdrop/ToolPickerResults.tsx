import type { CSSProperties, MouseEvent } from 'react';
import { ArrowLeft, ChevronRight, Info, Zap } from 'lucide-react';
import { getToolCardIcon } from '../../components/toolIcons';
import { localizePath, useI18n } from '../../i18n';
import type { FileKind, FileSubtype } from '../../lib/fileKinds';
import { getLocalizedToolSummary } from '../../lib/hubSeo';
import type { SmartMatchGroup, SmartMatchedTool } from '../../lib/smartMatch';
import {
  getQuickActionsForKind,
  getQuickActionsForKinds,
  type QuickActionDefinition,
} from './quickActionConfig';
import {
  getSmartMatchGroupLabel,
  getUnsupportedKindMessageKey,
} from './toolPickerUtils';

export interface ToolPickerResultsProps {
  activeKind: FileKind;
  activeFilesCount: number;
  activeSubtypes?: readonly FileSubtype[];
  searchKinds?: readonly FileKind[];
  countByKind?: ReadonlyMap<FileKind, number>;
  totalFilesCount?: number;
  canSearchAllKinds?: boolean;
  searchAllKinds?: boolean;
  onEnableSearchAllKinds?: () => void;
  visibleGroups: readonly SmartMatchGroup[];
  query: string;
  isChainedResult?: boolean;
  onBackToOriginal?: () => void;
  onClearSearch: () => void;
  onToolClick: (e: MouseEvent<HTMLAnchorElement>, item: SmartMatchedTool) => void;
  onSelectQuickAction: (action: QuickActionDefinition) => void;
}

export function ToolPickerResults({
  activeKind,
  activeFilesCount,
  activeSubtypes,
  searchKinds,
  countByKind,
  totalFilesCount,
  canSearchAllKinds = false,
  searchAllKinds = false,
  onEnableSearchAllKinds,
  visibleGroups,
  query,
  isChainedResult = false,
  onBackToOriginal,
  onClearSearch,
  onToolClick,
  onSelectQuickAction,
}: ToolPickerResultsProps) {
  const { locale, t } = useI18n();
  const isOnlyPtlock =
    activeKind === 'unknown' &&
    activeSubtypes?.length === 1 &&
    activeSubtypes[0] === 'ptlock';
  const unsupportedKey =
    searchAllKinds || isOnlyPtlock ? null : getUnsupportedKindMessageKey(activeKind);
  const quickActions =
    searchAllKinds && searchKinds && searchKinds.length > 1
      ? getQuickActionsForKinds(searchKinds, query, t)
      : getQuickActionsForKind(activeKind, query, t);
  const hasAnyResults = quickActions.length > 0 || visibleGroups.length > 0;

  return (
    <div className="space-y-[var(--space-5)]">
      {isChainedResult && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)]"
          style={{
            backgroundColor: 'var(--color-accent-soft)',
            borderColor: 'var(--color-accent)',
          }}
        >
          <p className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
            {activeFilesCount === 1
              ? t('quickActions.chainedNoticeOne')
              : t('quickActions.chainedNoticeMany').replace('{count}', String(activeFilesCount))}
          </p>
          {onBackToOriginal && (
            <button
              type="button"
              onClick={onBackToOriginal}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-sm)] px-[var(--space-2)] text-[var(--text-xs)] font-semibold transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                color: 'var(--color-accent)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>{t('quickActions.backToDropped')}</span>
            </button>
          )}
        </div>
      )}

      {unsupportedKey && (
        <div
          role="status"
          className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-3)] text-[var(--text-xs)] leading-relaxed"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-warning)',
          }}
        >
          <Info size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p>{t(unsupportedKey)}</p>
        </div>
      )}

      {quickActions.length > 0 && (
        <section aria-label={t('quickActions.sectionTitle')}>
          <div className="mb-[var(--space-2)] flex flex-wrap items-baseline justify-between gap-2">
            <h3
              className="font-semibold"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-xs)' }}
            >
              {t('quickActions.sectionTitle')}
            </h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '11px' }}>
              {t('quickActions.sectionHint')}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-[var(--space-2)] sm:grid-cols-2">
            {quickActions.map((action) => {
              const relevantCount =
                action.kind === 'all'
                  ? (totalFilesCount ?? activeFilesCount)
                  : (countByKind?.get(action.kind) ?? activeFilesCount);
              const disabled = Boolean(action.minFiles && relevantCount < action.minFiles);
              return (
                <button
                  key={action.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => onSelectQuickAction(action)}
                  className="group flex min-h-[68px] items-center justify-between gap-[var(--space-3)] rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-left transition-colors duration-150 hover:border-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
                  style={{
                    backgroundColor: 'var(--color-accent-soft)',
                    borderColor: 'var(--color-border)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-[var(--space-3)]">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)]"
                      style={{
                        backgroundColor: 'var(--color-surface)',
                        color: 'var(--color-accent)',
                      }}
                      aria-hidden="true"
                    >
                      <Zap size={17} strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <p
                        className="truncate font-semibold"
                        style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                      >
                        {t(action.titleKey)}
                      </p>
                      <p
                        className="truncate leading-snug"
                        style={{
                          color: 'var(--color-text-muted)',
                          fontSize: 'var(--text-xs)',
                        }}
                      >
                        {disabled ? t('quickActions.needsTwoPdfs') : t(action.descriptionKey)}
                      </p>
                    </div>
                  </div>
                  <ChevronRight
                    size={16}
                    strokeWidth={1.75}
                    className="shrink-0 text-[var(--color-text-muted)] transition-colors duration-150 group-hover:text-[var(--color-accent)] motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </section>
      )}

      {!hasAnyResults ? (
        <div className="py-[var(--space-6)] text-center">
          <p
            className="font-medium"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('toolPicker.noSearchResults').replace('{query}', query.trim())}
          </p>
          {query.trim() && (
            <div className="mt-[var(--space-3)] flex flex-wrap items-center justify-center gap-[var(--space-2)]">
              {canSearchAllKinds && !searchAllKinds && onEnableSearchAllKinds && (
                <button
                  type="button"
                  onClick={onEnableSearchAllKinds}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: 'var(--color-accent-soft)',
                    borderColor: 'var(--color-accent)',
                    color: 'var(--color-accent)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  {t('toolPicker.searchAllKinds')}
                </button>
              )}
              <button
                type="button"
                onClick={onClearSearch}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {t('toolPicker.clearSearch')}
              </button>
            </div>
          )}
        </div>
      ) : (
        visibleGroups.map((group, groupIndex) => {
          const shouldReveal = groupIndex < 4;
          return (
          <section
            key={group.name}
            aria-label={getSmartMatchGroupLabel(group.name, t)}
            className={shouldReveal ? 'sd-group-pop' : undefined}
            style={
              shouldReveal ? ({ '--d': `${groupIndex * 45}ms` } as CSSProperties) : undefined
            }
          >
            <h3
              className="mb-[var(--space-2)] font-semibold"
              style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
            >
              {getSmartMatchGroupLabel(group.name, t)}
            </h3>
            <div className="grid grid-cols-1 gap-[var(--space-2)] sm:grid-cols-2">
              {group.tools.map((item, toolIndex) => {
                const summary = getLocalizedToolSummary(item.tool, locale);
                const Icon = getToolCardIcon(item.tool.path, item.tool.group);
                const matchingCount = searchAllKinds && countByKind
                  ? item.matchedKinds.reduce((sum, kind) => sum + (countByKind.get(kind) ?? 0), 0)
                  : activeFilesCount;
                const showUsesNote = item.singleFileOnly && matchingCount > 1;
                const isBestMatch = groupIndex === 0 && toolIndex === 0;
                return (
                  <a
                    key={`${group.name}-${item.tool.path}`}
                    href={localizePath(item.tool.path, locale)}
                    onClick={(e) => onToolClick(e, item)}
                    className={`group flex min-h-[68px] items-center justify-between gap-[var(--space-3)] rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none${isBestMatch ? ' sd-best-match' : ''}`}
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-[var(--space-3)]">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)]"
                        style={{
                          backgroundColor: 'var(--color-accent-soft)',
                          color: 'var(--color-accent)',
                        }}
                        aria-hidden="true"
                      >
                        <Icon size={17} strokeWidth={1.75} />
                      </span>
                      <div className="min-w-0">
                        <p
                          className="truncate font-semibold"
                          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                        >
                          {summary.title}
                        </p>
                        <p
                          className="truncate leading-snug"
                          style={{
                            color: 'var(--color-text-muted)',
                            fontSize: 'var(--text-xs)',
                          }}
                        >
                          {summary.description}
                        </p>
                        {showUsesNote && (
                          <p
                            className="mt-0.5 font-medium"
                            style={{
                              color: 'var(--color-accent)',
                              fontSize: '11px',
                            }}
                          >
                            {t('toolPicker.usesOneOf').replace(
                              '{total}',
                              String(matchingCount)
                            )}
                          </p>
                        )}
                      </div>
                    </div>
                    <ChevronRight
                      size={16}
                      strokeWidth={1.75}
                      className="shrink-0 text-[var(--color-text-muted)] transition-colors duration-150 group-hover:text-[var(--color-accent)] motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </section>
          );
        })
      )}
    </div>
  );
}
