import { useMemo, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n, type TranslationKey } from '../../i18n';
import { QrCodeCanvasPanel } from './QrCodeCanvasPanel';
import { buildUpiPayload } from './qrPayloads';

const UPI_ERROR_KEYS: Record<string, TranslationKey> = {
  'Enter a UPI ID (for example, name@bank).': 'upiQr.error.missingUpiId',
  'Enter a valid UPI ID format like name@okaxis or shop@ybl.': 'upiQr.error.invalidUpiId',
  'Enter the payee name.': 'upiQr.error.missingName',
  'Enter a positive amount with up to 2 decimal places (or leave it blank).':
    'upiQr.error.invalidAmount',
};

export interface UpiQrToolProps {
  onBack: () => void;
}

export function UpiQrTool({ onBack }: UpiQrToolProps) {
  const { t } = useI18n();
  const [upiId, setUpiId] = useState('');
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [resetToken, setResetToken] = useState(0);

  const { payload, error: rawError } = useMemo(
    () => buildUpiPayload({ upiId, name, amount, note }),
    [upiId, name, amount, note]
  );

  const error = rawError ? (UPI_ERROR_KEYS[rawError] ? t(UPI_ERROR_KEYS[rawError]) : rawError) : null;
  const hasInput = Boolean(upiId || name || amount || note);

  const handleReset = () => {
    setUpiId('');
    setName('');
    setAmount('');
    setNote('');
    setResetToken((n) => n + 1);
  };

  return (
    <ToolLayout
      title={t('upiQr.title')}
      description={t('upiQr.description')}
      onBack={onBack}
      backLabel={t('nav.qr')}
      onReset={hasInput ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
            style={{
              backgroundColor: 'rgba(217, 119, 6, 0.08)',
              borderColor: 'rgba(217, 119, 6, 0.35)',
              color: 'var(--color-text)',
            }}
          >
            <AlertTriangle
              size={18}
              className="mt-0.5 shrink-0"
              style={{ color: '#b45309' }}
              aria-hidden="true"
            />
            <p className="leading-snug">
              <strong>{t('upiQr.warningTitle')}</strong> {t('upiQr.warningBody')}
            </p>
          </div>

          <QrCodeCanvasPanel
            payload={payload}
            validationError={error}
            emptyMessage={t('upiQr.emptyMessage')}
            defaultFilename="upi-qr-code"
            idPrefix="upi-qr"
            resetToken={resetToken}
            showEncodedPreview
            previewNote={
              <p
                className="max-w-[260px] text-center text-[var(--text-xs)] leading-snug"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {t('upiQr.previewNote')}
              </p>
            }
          >
            <div className="space-y-[var(--space-3)]">
              <div className="space-y-1.5">
                <label
                  htmlFor="upi-id"
                  className="block text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t('upiQr.upiIdLabel')} <span style={{ color: '#b45309' }}>*</span>
                </label>
                <input
                  id="upi-id"
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder={t('upiQr.upiIdPlaceholder')}
                  className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="upi-name"
                  className="block text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t('upiQr.nameLabel')} <span style={{ color: '#b45309' }}>*</span>
                </label>
                <input
                  id="upi-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('upiQr.namePlaceholder')}
                  className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                />
              </div>

              <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="upi-amount"
                    className="block text-[var(--text-sm)] font-medium"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {t('upiQr.amountLabel')}
                  </label>
                  <input
                    id="upi-amount"
                    type="text"
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder={t('upiQr.amountPlaceholder')}
                    className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      backgroundColor: 'var(--color-surface)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="upi-note"
                    className="block text-[var(--text-sm)] font-medium"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {t('upiQr.noteLabel')}
                  </label>
                  <input
                    id="upi-note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={t('upiQr.notePlaceholder')}
                    className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      backgroundColor: 'var(--color-surface)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  />
                </div>
              </div>

              {error && (
                <p className="text-[var(--text-xs)]" style={{ color: '#b45309' }}>
                  {error}
                </p>
              )}
            </div>
          </QrCodeCanvasPanel>
        </div>
      }
    />
  );
}

export default UpiQrTool;
