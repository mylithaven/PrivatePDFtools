import { FileArchive, FileText } from 'lucide-react';
import { useI18n } from '../../../i18n';
import {
  MAX_SPLIT_PARTS,
  MIN_SPLIT_PARTS,
  MIN_TILE_SIZE_PX,
  type PdfOrientationMode,
  type SplitDirection,
  type SplitMode,
  type SplitOutputFormat,
  type TileImageFormat,
} from '../../../services/screenshotSplitterService';

export interface ScreenshotSplitterSettingsPanelProps {
  direction: SplitDirection;
  onDirectionChange: (next: SplitDirection) => void;
  splitMode: SplitMode;
  onSplitModeChange: (next: SplitMode) => void;
  parts: number;
  onPartsChange: (next: number) => void;
  tileSizePx: number;
  onTileSizePxChange: (next: number) => void;
  primaryMaxPx: number;
  axisLabel: string;
  outputFormat: SplitOutputFormat;
  onOutputFormatChange: (next: SplitOutputFormat) => void;
  imageFormat: TileImageFormat;
  onImageFormatChange: (next: TileImageFormat) => void;
  pdfOrientation: PdfOrientationMode;
  onPdfOrientationChange: (next: PdfOrientationMode) => void;
  pdfMarginMm: number;
  onPdfMarginMmChange: (next: number) => void;
  isProcessing: boolean;
}

export function ScreenshotSplitterSettingsPanel({
  direction,
  onDirectionChange,
  splitMode,
  onSplitModeChange,
  parts,
  onPartsChange,
  tileSizePx,
  onTileSizePxChange,
  primaryMaxPx,
  axisLabel,
  outputFormat,
  onOutputFormatChange,
  imageFormat,
  onImageFormatChange,
  pdfOrientation,
  onPdfOrientationChange,
  pdfMarginMm,
  onPdfMarginMmChange,
  isProcessing,
}: ScreenshotSplitterSettingsPanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-4)]">
      <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2 lg:grid-cols-1">
        <div className="space-y-1.5">
          <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('screenshotSplitter.directionLabel')}
          </span>
          <div
            role="tablist"
            aria-label={t('screenshotSplitter.directionAria')}
            className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
            style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
          >
            {(
              [
                { id: 'vertical', label: t('screenshotSplitter.dir.vertical') },
                { id: 'horizontal', label: t('screenshotSplitter.dir.horizontal') },
              ] as const
            ).map((opt) => {
              const active = direction === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  disabled={isProcessing}
                  onClick={() => onDirectionChange(opt.id)}
                  className="min-h-[44px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium transition-colors sm:text-[var(--text-sm)]"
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
        </div>

        <div className="space-y-1.5">
          <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('screenshotSplitter.methodLabel')}
          </span>
          <div
            role="tablist"
            aria-label={t('screenshotSplitter.methodAria')}
            className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
            style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
          >
            {(
              [
                { id: 'parts', label: t('screenshotSplitter.method.parts') },
                {
                  id: 'size',
                  label: t('screenshotSplitter.method.tileSize').replace('{axis}', axisLabel),
                },
              ] as const
            ).map((opt) => {
              const active = splitMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  disabled={isProcessing}
                  onClick={() => onSplitModeChange(opt.id)}
                  className="min-h-[44px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium transition-colors sm:text-[var(--text-sm)]"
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
        </div>
      </div>

      {splitMode === 'parts' ? (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="splitter-parts-input"
              className="text-[var(--text-sm)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              {t('screenshotSplitter.partsCountLabel')}
            </label>
            <input
              id="splitter-parts-input"
              type="number"
              min={MIN_SPLIT_PARTS}
              max={MAX_SPLIT_PARTS}
              value={parts}
              disabled={isProcessing}
              onChange={(e) => {
                const val = Number.parseInt(e.target.value, 10);
                if (Number.isFinite(val)) {
                  onPartsChange(Math.max(MIN_SPLIT_PARTS, Math.min(MAX_SPLIT_PARTS, val)));
                }
              }}
              className="min-h-[44px] w-20 rounded-[var(--radius-sm)] border px-2 text-right text-[var(--text-sm)] tabular-nums"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            />
          </div>
          <input
            type="range"
            aria-label={t('screenshotSplitter.partsSliderAria')}
            min={MIN_SPLIT_PARTS}
            max={20}
            value={Math.min(20, parts)}
            disabled={isProcessing}
            onChange={(e) => onPartsChange(Number(e.target.value))}
            className="w-full accent-[var(--color-accent)]"
          />
        </div>
      ) : (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="splitter-size-input"
              className="text-[var(--text-sm)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              {t('screenshotSplitter.tileSizeLabel').replace('{axis}', axisLabel)}
            </label>
            <input
              id="splitter-size-input"
              type="number"
              min={MIN_TILE_SIZE_PX}
              max={primaryMaxPx}
              step={10}
              value={tileSizePx}
              disabled={isProcessing}
              onChange={(e) => {
                const val = Number.parseInt(e.target.value, 10);
                if (Number.isFinite(val)) {
                  onTileSizePxChange(Math.max(MIN_TILE_SIZE_PX, Math.min(primaryMaxPx, val)));
                }
              }}
              className="min-h-[44px] w-24 rounded-[var(--radius-sm)] border px-2 text-right text-[var(--text-sm)] tabular-nums"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            />
          </div>
          <input
            type="range"
            aria-label={t('screenshotSplitter.tileSizeSliderAria').replace('{axis}', axisLabel)}
            min={Math.max(MIN_TILE_SIZE_PX, Math.ceil(primaryMaxPx / MAX_SPLIT_PARTS))}
            max={primaryMaxPx}
            step={10}
            value={Math.min(primaryMaxPx, Math.max(MIN_TILE_SIZE_PX, tileSizePx))}
            disabled={isProcessing}
            onChange={(e) => onTileSizePxChange(Number(e.target.value))}
            className="w-full accent-[var(--color-accent)]"
          />
          <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            {t('screenshotSplitter.remainderHint').replace('{axis}', axisLabel)}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2 lg:grid-cols-1">
        <div className="space-y-1.5">
          <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('screenshotSplitter.downloadAsLabel')}
          </span>
          <div
            role="tablist"
            aria-label={t('screenshotSplitter.outputFormatAria')}
            className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
            style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
          >
            {(
              [
                { id: 'zip', label: t('screenshotSplitter.output.zip'), Icon: FileArchive },
                { id: 'pdf', label: t('screenshotSplitter.output.pdf'), Icon: FileText },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = outputFormat === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  disabled={isProcessing}
                  onClick={() => onOutputFormatChange(id)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium transition-colors sm:text-[var(--text-sm)]"
                  style={{
                    backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                    color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                    boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                  }}
                >
                  <Icon size={14} aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('screenshotSplitter.tileQualityLabel')}
          </span>
          <div
            role="tablist"
            aria-label={t('screenshotSplitter.tileFormatAria')}
            className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
            style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
          >
            {(
              [
                { id: 'png', label: t('screenshotSplitter.tileFormat.png') },
                { id: 'jpeg', label: t('screenshotSplitter.tileFormat.jpg') },
              ] as const
            ).map((opt) => {
              const active = imageFormat === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  disabled={isProcessing}
                  onClick={() => onImageFormatChange(opt.id)}
                  className="min-h-[44px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium transition-colors sm:text-[var(--text-sm)]"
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
        </div>
      </div>

      {outputFormat === 'pdf' && (
        <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2 lg:grid-cols-1">
          <div className="space-y-1.5">
            <label
              htmlFor="splitter-pdf-orientation"
              className="block text-[var(--text-sm)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              {t('screenshotSplitter.pdfOrientationLabel')}
            </label>
            <select
              id="splitter-pdf-orientation"
              value={pdfOrientation}
              disabled={isProcessing}
              onChange={(e) => onPdfOrientationChange(e.target.value as PdfOrientationMode)}
              className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <option value="auto">{t('screenshotSplitter.orientation.auto')}</option>
              <option value="portrait">{t('screenshotSplitter.orientation.portrait')}</option>
              <option value="landscape">{t('screenshotSplitter.orientation.landscape')}</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="splitter-pdf-margin"
                className="text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                {t('screenshotSplitter.pdfMarginLabel')}
              </label>
              <span className="text-[var(--text-xs)] tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                {pdfMarginMm} mm
              </span>
            </div>
            <input
              id="splitter-pdf-margin"
              type="range"
              min={0}
              max={25}
              value={pdfMarginMm}
              disabled={isProcessing}
              onChange={(e) => onPdfMarginMmChange(Number(e.target.value))}
              className="w-full accent-[var(--color-accent)]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
