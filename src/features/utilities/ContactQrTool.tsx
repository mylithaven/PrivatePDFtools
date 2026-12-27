import { useMemo, useState } from 'react';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { QrCodeCanvasPanel } from './QrCodeCanvasPanel';
import { buildContactPayload } from './qrPayloads';

export interface ContactQrToolProps {
  onBack: () => void;
}

export function ContactQrTool({ onBack }: ContactQrToolProps) {
  const { t } = useI18n();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [resetToken, setResetToken] = useState(0);

  const { payload, error } = useMemo(
    () => buildContactPayload({ name, phone, email, address }),
    [name, phone, email, address]
  );

  const localizedError =
    error === 'Enter a full name for the contact card.'
      ? t('contactQr.error.missingName')
      : error;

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
      title={t('contactQr.title')}
      description={t('contactQr.description')}
      onBack={onBack}
      backLabel={t('nav.qr')}
      onReset={hasInput ? handleReset : undefined}
      dropzone={
        <QrCodeCanvasPanel
          payload={payload}
          validationError={localizedError}
          emptyMessage={t('contactQr.emptyMessage')}
          defaultFilename="contact-qr-code"
          idPrefix="contact-qr"
          resetToken={resetToken}
          showEncodedPreview
          previewNote={
            <p
              className="max-w-[260px] text-center text-[var(--text-xs)] leading-snug"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {t('contactQr.previewNote')}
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
                {t('contactQr.nameLabel')}
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('contactQr.namePlaceholder')}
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
                  {t('contactQr.phoneLabel')}
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t('contactQr.phonePlaceholder')}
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
                  {t('contactQr.emailLabel')}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('contactQr.emailPlaceholder')}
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
                {t('contactQr.addressLabel')}
              </label>
              <textarea
                id="contact-address"
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={t('contactQr.addressPlaceholder')}
                className="w-full resize-y rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-sm)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
            </div>

            {localizedError && (
              <p className="text-[var(--text-xs)]" style={{ color: '#b45309' }}>
                {localizedError}
              </p>
            )}

            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('contactQr.privacyNote')}
            </p>
          </div>
        </QrCodeCanvasPanel>
      }
    />
  );
}

export default ContactQrTool;
