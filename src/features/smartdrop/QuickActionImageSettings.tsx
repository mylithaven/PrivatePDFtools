import { useId } from 'react';
import { useI18n } from '../../i18n';
import type {
  QuickActionImageFormat,
  QuickActionSettings,
  QuickActionStripFormat,
} from './quickActionConfig';
import type { QuickActionId } from './quickActionNaming';

const IMAGE_TARGET_PRESETS = [50, 100, 200] as const;
const RESIZE_WIDTH_PRESETS = [800, 1280, 1920] as const;

export interface QuickActionImageSettingsProps {
  actionId: QuickActionId;
  running: boolean;
  settings: QuickActionSettings;
  targetMode: '50' | '100' | '200' | 'custom';
  resizePreset: '800' | '1280' | '1920' | 'custom';
  onChangeSettings: (updater: (prev: QuickActionSettings) => QuickActionSettings) => void;
  onChangeTargetMode: (mode: '50' | '100' | '200' | 'custom') => void;
  onChangeResizePreset: (preset: '800' | '1280' | '1920' | 'custom') => void;
}

export function QuickActionImageSettings({
  actionId,
  running,
  settings,
  targetMode,
  resizePreset,
  onChangeSettings,
  onChangeTargetMode,
  onChangeResizePreset,
}: QuickActionImageSettingsProps) {
  const { t } = useI18n();
  const customKbId = useId();
  const widthInputId = useId();
  const heightInputId = useId();

  const renderFormatToggle = (
    value: QuickActionImageFormat | QuickActionStripFormat,
    options: ReadonlyArray<{
      value: QuickActionImageFormat | QuickActionStripFormat;
      label: string;
    }>,
    onSelect: (next: QuickActionImageFormat | QuickActionStripFormat) => void
  ) => (
    <div className="flex flex-wrap gap-[var(--space-2)]">
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            disabled={running}
            aria-pressed={active}
            onClick={() => onSelect(opt.value)}
            className="min-h-[44px] rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
              borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
              color: active ? 'var(--color-accent)' : 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );

  if (actionId === 'compress-target') {
    return (
      <>
        <div className="space-y-[var(--space-2)]">
          <p className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('quickActions.targetSizeLabel')}
          </p>
          <div className="flex flex-wrap gap-[var(--space-2)]">
            {IMAGE_TARGET_PRESETS.map((kb) => {
              const key = String(kb) as '50' | '100' | '200';
              const active = targetMode === key;
              return (
                <button
                  key={kb}
                  type="button"
                  disabled={running}
                  aria-pressed={active}
                  onClick={() => {
                    onChangeTargetMode(key);
                    onChangeSettings((s) => ({ ...s, targetKb: kb }));
                  }}
                  className="min-h-[44px] rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-semibold tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                    borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                    color: active ? 'var(--color-accent)' : 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  {kb} KB
                </button>
              );
            })}
            <button
              type="button"
              disabled={running}
              aria-pressed={targetMode === 'custom'}
              onClick={() => onChangeTargetMode('custom')}
              className="min-h-[44px] rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor:
                  targetMode === 'custom' ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                borderColor:
                  targetMode === 'custom' ? 'var(--color-accent)' : 'var(--color-border)',
                color: targetMode === 'custom' ? 'var(--color-accent)' : 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {t('quickActions.resizePresetCustom')}
            </button>
          </div>

          {targetMode === 'custom' && (
            <div className="pt-1">
              <label
                htmlFor={customKbId}
                className="mb-1 block text-[var(--text-xs)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                {t('quickActions.customKbLabel')}
              </label>
              <input
                id={customKbId}
                type="number"
                min={10}
                max={10240}
                disabled={running}
                value={settings.targetKb}
                onChange={(e) =>
                  onChangeSettings((s) => ({
                    ...s,
                    targetKb: Math.max(10, Number(e.target.value) || 100),
                  }))
                }
                className="min-h-[44px] w-40 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              />
            </div>
          )}
        </div>

        <div className="space-y-[var(--space-2)]">
          <p className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('quickActions.outputFormatLabel')}
          </p>
          {renderFormatToggle(
            settings.compressFormat,
            [
              { value: 'image/jpeg', label: 'JPG' },
              { value: 'image/webp', label: 'WebP' },
            ],
            (next) =>
              onChangeSettings((s) => ({
                ...s,
                compressFormat: next === 'image/webp' ? 'image/webp' : 'image/jpeg',
              }))
          )}
        </div>
      </>
    );
  }

  if (actionId === 'convert') {
    return (
      <div className="space-y-[var(--space-2)]">
        <p className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
          {t('quickActions.outputFormatLabel')}
        </p>
        {renderFormatToggle(
          settings.convertFormat,
          [
            { value: 'image/jpeg', label: 'JPG' },
            { value: 'image/png', label: 'PNG' },
            { value: 'image/webp', label: 'WebP' },
          ],
          (next) =>
            onChangeSettings((s) => ({
              ...s,
              convertFormat: next as QuickActionImageFormat,
            }))
        )}
      </div>
    );
  }

  if (actionId === 'resize') {
    return (
      <div className="space-y-[var(--space-3)]">
        <div className="space-y-[var(--space-2)]">
          <p className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('quickActions.resizeModeLabel')}
          </p>
          <div className="flex flex-wrap gap-[var(--space-2)]">
            {RESIZE_WIDTH_PRESETS.map((w) => {
              const key = String(w) as '800' | '1280' | '1920';
              const active = resizePreset === key;
              return (
                <button
                  key={w}
                  type="button"
                  disabled={running}
                  aria-pressed={active}
                  onClick={() => {
                    onChangeResizePreset(key);
                    onChangeSettings((s) => ({ ...s, resizeWidth: w, resizeHeight: 0 }));
                  }}
                  className="min-h-[44px] rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-semibold tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                    borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                    color: active ? 'var(--color-accent)' : 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  {w} px
                </button>
              );
            })}
            <button
              type="button"
              disabled={running}
              aria-pressed={resizePreset === 'custom'}
              onClick={() => onChangeResizePreset('custom')}
              className="min-h-[44px] rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor:
                  resizePreset === 'custom' ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                borderColor:
                  resizePreset === 'custom' ? 'var(--color-accent)' : 'var(--color-border)',
                color: resizePreset === 'custom' ? 'var(--color-accent)' : 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {t('quickActions.resizePresetCustom')}
            </button>
          </div>
        </div>

        {resizePreset === 'custom' && (
          <div className="space-y-1.5">
            <div className="grid grid-cols-2 gap-[var(--space-2)] sm:max-w-xs">
              <div>
                <label
                  htmlFor={widthInputId}
                  className="mb-1 block text-[var(--text-xs)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t('quickActions.widthPx')}
                </label>
                <input
                  id={widthInputId}
                  type="number"
                  min={16}
                  max={8000}
                  disabled={running}
                  value={settings.resizeWidth}
                  onChange={(e) =>
                    onChangeSettings((s) => ({
                      ...s,
                      resizeWidth: Math.max(16, Number(e.target.value) || 800),
                    }))
                  }
                  className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                />
              </div>
              <div>
                <label
                  htmlFor={heightInputId}
                  className="mb-1 block text-[var(--text-xs)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t('quickActions.heightPx')}
                </label>
                <input
                  id={heightInputId}
                  type="number"
                  min={0}
                  max={8000}
                  disabled={running}
                  value={settings.resizeHeight || ''}
                  placeholder="0"
                  onChange={(e) =>
                    onChangeSettings((s) => ({
                      ...s,
                      resizeHeight: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                />
              </div>
            </div>
            <p className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
              {t('quickActions.keepAspectHint')}
            </p>
          </div>
        )}

        <div className="space-y-[var(--space-2)]">
          <p className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('quickActions.outputFormatLabel')}
          </p>
          {renderFormatToggle(
            settings.resizeFormat,
            [
              { value: 'image/jpeg', label: 'JPG' },
              { value: 'image/png', label: 'PNG' },
              { value: 'image/webp', label: 'WebP' },
            ],
            (next) =>
              onChangeSettings((s) => ({
                ...s,
                resizeFormat: next as QuickActionImageFormat,
              }))
          )}
        </div>
      </div>
    );
  }

  if (actionId === 'strip-location') {
    return (
      <div className="space-y-[var(--space-2)]">
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('quickActions.stripNote')}
        </p>
        <p className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
          {t('quickActions.outputFormatLabel')}
        </p>
        {renderFormatToggle(
          settings.stripFormat,
          [
            { value: 'keep', label: t('quickActions.formatKeep') },
            { value: 'image/jpeg', label: 'JPG' },
            { value: 'image/png', label: 'PNG' },
            { value: 'image/webp', label: 'WebP' },
          ],
          (next) =>
            onChangeSettings((s) => ({
              ...s,
              stripFormat: next as QuickActionStripFormat,
            }))
        )}
      </div>
    );
  }

  return null;
}
