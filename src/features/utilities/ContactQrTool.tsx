import { useMemo, useState } from 'react';
import { ToolLayout } from '../../components/ToolLayout';
import { QrCodeCanvasPanel } from './QrCodeCanvasPanel';
import { buildContactPayload } from './qrPayloads';

export interface ContactQrToolProps {
  onBack: () => void;
}

export function ContactQrTool({ onBack }: ContactQrToolProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [resetToken, setResetToken] = useState(0);

  const { payload, error } = useMemo(
    () => buildContactPayload({ name, phone, email, address }),
    [name, phone, email, address]
  );

  const hasInput = Boolean(name || phone || email || address);

  const handleReset = () => {
    setName('');
    setPhone('');
    setEmail('');
    setAddress('');
    setResetToken((n) => n + 1);
  };

  return (
    <ToolLayout
      title="Contact QR Code Generator (vCard)"
      description="Create a scannable vCard contact QR code with name, phone, email, and address—generated locally in your browser with no uploads."
      onBack={onBack}
      backLabel="QR Tools"
      onReset={hasInput ? handleReset : undefined}
      dropzone={
        <QrCodeCanvasPanel
          payload={payload}
          validationError={error}
          emptyMessage="Enter a full name and contact details to preview your vCard QR code."
          defaultFilename="contact-qr-code"
          idPrefix="contact-qr"
          resetToken={resetToken}
          showEncodedPreview
          previewNote={
            <p
              className="max-w-[260px] text-center text-[var(--text-xs)] leading-snug"
              style={{ color: 'var(--color-text-muted)' }}
            >
              Uses standard vCard 3.0 format supported by Android and iPhone camera apps.
            </p>
          }
        >
          <div className="space-y-[var(--space-3)]">
            <div className="space-y-1.5">
              <label
                htmlFor="contact-name"
                className="block text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                Full name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Sharma"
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
                  htmlFor="contact-phone"
                  className="block text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  Phone (optional)
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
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
                  htmlFor="contact-email"
                  className="block text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  Email (optional)
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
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

            <div className="space-y-1.5">
              <label
                htmlFor="contact-address"
                className="block text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                Address (optional)
              </label>
              <textarea
                id="contact-address"
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Street, city, state, PIN code"
                className="w-full resize-y rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-sm)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
            </div>

            {error && (
              <p className="text-[var(--text-xs)]" style={{ color: '#b45309' }}>
                {error}
              </p>
            )}

            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              Your contact details are encoded only in your browser and never sent anywhere.
            </p>
          </div>
        </QrCodeCanvasPanel>
      }
    />
  );
}

export default ContactQrTool;
