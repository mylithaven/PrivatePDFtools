import { AlertCircle, Info } from 'lucide-react';
import { BatchDownloadControls } from '../../../components/BatchDownloadControls';
import { ProcessingStatus } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { MAX_BULK_LINES } from './bulkCodeHelpers';
import { BulkFailureList } from './BulkFailureList';
import { QR_BULK_EC_LEVELS, QR_BULK_SIZES, useBulkQrGenerator } from './useBulkQrGenerator';

export interface BulkQrPanelProps {
  rawText: string;
  onRawTextChange: (next: string) => void;
}

export function BulkQrPanel({ rawText, onRawTextChange }: BulkQrPanelProps) {
  const { t } = useI18n();
  const s = useBulkQrGenerator(rawText, onRawTextChange);

  return (
    <div className="space-y-[var(--space-4)]">
      <div
        role="note"
        className="flex items-start gap-2 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
        style={{
          backgroundColor: 'var(--color-accent-soft)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-text)',
        }}
      >
        <Info size={15} className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
        <p className="leading-snug">{t('qrBulk.upiSingleNote')}</p>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="qr-bulk-input" className="font-medium" style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}>
            {t('qrBulk.qrInputLabel').replace('{max}', String(MAX_BULK_LINES))}
          </label>
          <span
            className="tabular-nums text-[var(--text-xs)]"
            style={{ color: s.parsed.exceedsLimit ? 'var(--color-error)' : 'var(--color-text-muted)' }}
          >
            {t('qrBulk.lineCount')
              .replace('{count}', String(s.parsed.totalNonEmpty))
              .replace('{max}', String(MAX_BULK_LINES))}
          </span>
        </div>
        <textarea
          id="qr-bulk-input"
          rows={7}
          value={rawText}
          disabled={s.isGenerating}
          onChange={(e) => s.handleTextChange(e.target.value)}
          placeholder={t('qrBulk.qrInputPlaceholder')}
          spellCheck={false}
          className="w-full resize-y rounded-[var(--radius-md)] border p-[var(--space-3)] font-mono leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: s.parsed.exceedsLimit ? 'var(--color-error)' : 'var(--color-border)',
            color: 'var(--color-text)',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        />
        {s.parsed.exceedsLimit && (
          <p role="alert" className="flex items-center gap-1.5 text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-error)' }}>
            <AlertCircle size={14} className="shrink-0" aria-hidden="true" />
            <span>
              {t('qrBulk.limitExceeded')
                .replace('{max}', String(MAX_BULK_LINES))
                .replace('{count}', String(s.parsed.totalNonEmpty))}
            </span>
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
        <div className="space-y-1.5">
          <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('qrPanel.pngSizeLabel')}
          </span>
          <div role="group" aria-label={t('qrPanel.sizeAriaLabel')} className="grid grid-cols-4 gap-1 rounded-[var(--radius-md)] border p-1" style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}>
            {QR_BULK_SIZES.map((opt) => {
              const active = s.size === opt;
              return (
                <button key={opt} type="button" aria-pressed={active} disabled={s.isGenerating} onClick={() => s.setSize(opt)} className="min-h-[36px] rounded-[var(--radius-sm)] text-[var(--text-xs)] font-medium tabular-nums" style={{ backgroundColor: active ? 'var(--color-surface)' : 'transparent', color: active ? 'var(--color-text)' : 'var(--color-text-muted)' }}>
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
        <div className="space-y-1.5">
          <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('qrPanel.ecLabel')}
          </span>
          <div role="group" aria-label={t('qrPanel.ecAriaLabel')} className="grid grid-cols-4 gap-1 rounded-[var(--radius-md)] border p-1" style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}>
            {QR_BULK_EC_LEVELS.map((opt) => {
              const active = s.ecLevel === opt.id;
              return (
                <button key={opt.id} type="button" aria-pressed={active} disabled={s.isGenerating} title={`${t('qrPanel.ecTitlePrefix')} ${opt.label}`} onClick={() => s.setEcLevel(opt.id)} className="min-h-[36px] rounded-[var(--radius-sm)] text-[var(--text-xs)] font-medium" style={{ backgroundColor: active ? 'var(--color-surface)' : 'transparent', color: active ? 'var(--color-text)' : 'var(--color-text-muted)' }}>
                  {opt.id}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-3">
        <div className="space-y-1">
          <div className="flex justify-between text-[var(--text-xs)]">
            <label htmlFor="qr-bulk-margin" className="font-medium" style={{ color: 'var(--color-text)' }}>{t('qrPanel.quietMarginLabel')}</label>
            <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>{s.marginModules}</span>
          </div>
          <input id="qr-bulk-margin" type="range" min={1} max={6} step={1} value={s.marginModules} disabled={s.isGenerating} onChange={(e) => s.setMarginModules(Number(e.target.value))} className="w-full accent-[var(--color-accent)]" />
        </div>
        <label className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
          <span className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>{t('qrPanel.foregroundLabel')}</span>
          <input type="color" value={s.fgColor} disabled={s.isGenerating} onChange={(e) => s.setFgColor(e.target.value)} className="h-6 w-8 cursor-pointer rounded border-0 bg-transparent p-0" aria-label={t('qrPanel.foregroundAriaLabel')} />
        </label>
        <label className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
          <span className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>{t('qrPanel.backgroundLabel')}</span>
          <input type="color" value={s.bgColor} disabled={s.isGenerating} onChange={(e) => s.setBgColor(e.target.value)} className="h-6 w-8 cursor-pointer rounded border-0 bg-transparent p-0" aria-label={t('qrPanel.backgroundAriaLabel')} />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-[var(--space-2)]">
        <button type="button" onClick={s.handleGenerate} disabled={!s.canGenerate} className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] text-[var(--text-sm)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-45" style={{ backgroundColor: 'var(--color-accent)', color: '#ffffff', outlineColor: 'var(--color-accent)' }}>
          {t('qrBulk.generateQr').replace('{count}', String(s.parsed.lines.length))}
        </button>
        {s.isGenerating && (
          <button type="button" onClick={s.handleCancel} className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-2)] text-[var(--text-sm)] font-medium" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)', color: 'var(--color-text)' }}>
            {t('qrBulk.cancel')}
          </button>
        )}
      </div>

      {(s.status !== 'idle' || s.statusMessage) && (
        <ProcessingStatus state={s.status} progress={s.progress} message={s.statusMessage} />
      )}

      <BulkFailureList failures={s.failures} />

      {s.generated.length > 0 && s.status === 'success' && (
        <BatchDownloadControls
          items={s.generated.map((item) => ({ name: item.name, blob: item.blob }))}
          zipBlob={s.generated.length > 1 ? s.zipBlob : null}
          zipFilename="qr-codes.zip"
          downloadMode={s.downloadMode}
          onDownloadModeChange={s.setDownloadMode}
          editableName
          zipDownloadLabel={t('qrBulk.downloadZip')}
          singleDownloadLabel={t('qrPanel.downloadPng')}
        />
      )}
    </div>
  );
}
