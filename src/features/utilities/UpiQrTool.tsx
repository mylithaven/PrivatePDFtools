import { useMemo, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';
import { QrCodeCanvasPanel } from './QrCodeCanvasPanel';
import { buildUpiPayload } from './qrPayloads';

export interface UpiQrToolProps {
  onBack: () => void;
}

export function UpiQrTool({ onBack }: UpiQrToolProps) {
  const [upiId, setUpiId] = useState('');
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [resetToken, setResetToken] = useState(0);

  const { payload, error } = useMemo(
    () => buildUpiPayload({ upiId, name, amount, note }),
    [upiId, name, amount, note]
  );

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
      title="UPI QR Code Generator"
      description="Create a scannable UPI payment QR code from your UPI ID, payee name, and optional amount directly in your browser—no uploads, no redirects."
      onBack={onBack}
      backLabel="QR Tools"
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
              <strong>Check the UPI ID carefully before printing or sharing. We do not process payments.</strong>{' '}
              Test with a ₹1 payment before printing.
            </p>
          </div>

          <QrCodeCanvasPanel
            payload={payload}
            validationError={error}
            emptyMessage="Enter a UPI ID and payee name to preview your UPI QR code."
            defaultFilename="upi-qr-code"
            idPrefix="upi-qr"
            resetToken={resetToken}
            showEncodedPreview
            previewNote={
              <p
                className="max-w-[260px] text-center text-[var(--text-xs)] leading-snug"
                style={{ color: 'var(--color-text-muted)' }}
              >
                Scan with your UPI app once to confirm the payee name before printing or sharing.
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
                  UPI ID <span style={{ color: '#b45309' }}>*</span>
                </label>
                <input
                  id="upi-id"
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="yourname@okaxis"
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
                  Payee name <span style={{ color: '#b45309' }}>*</span>
                </label>
                <input
                  id="upi-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name or shop name"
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
                    Amount in INR (optional)
                  </label>
                  <input
                    id="upi-amount"
                    type="text"
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="e.g. 250 or 99.50"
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
                    Note (optional)
                  </label>
                  <input
                    id="upi-note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Invoice or order note"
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
