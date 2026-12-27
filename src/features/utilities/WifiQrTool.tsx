import { useMemo, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n, type TranslationKey } from '../../i18n';
import { QrCodeCanvasPanel } from './QrCodeCanvasPanel';
import { buildWifiPayload, type WifiSecurityType } from './qrPayloads';

export interface WifiQrToolProps {
  onBack: () => void;
}

const SECURITY_OPTIONS: Array<{ id: WifiSecurityType; labelKey: TranslationKey }> = [
  { id: 'WPA', labelKey: 'wifiQr.security.wpa' },
  { id: 'WEP', labelKey: 'wifiQr.security.wep' },
  { id: 'nopass', labelKey: 'wifiQr.security.none' },
];

export function WifiQrTool({ onBack }: WifiQrToolProps) {
  const { t } = useI18n();
  const [ssid, setSsid] = useState('');
  const [password, setPassword] = useState('');
  const [security, setSecurity] = useState<WifiSecurityType>('WPA');
  const [hidden, setHidden] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [resetToken, setResetToken] = useState(0);

  const { payload, error } = useMemo(
    () => buildWifiPayload({ ssid, password, security, hidden }),
    [ssid, password, security, hidden]
  );

  const localizedError =
    error === 'Enter the Wi-Fi password, or choose None for an open network.'
      ? t('wifiQr.error.missingPassword')
      : error;

  const hasInput = Boolean(ssid || password || security !== 'WPA' || hidden);

  const handleReset = () => {
    setSsid('');
    setPassword('');
    setSecurity('WPA');
    setHidden(false);
    setShowPassword(false);
    setResetToken((n) => n + 1);
  };

  return (
    <ToolLayout
      title={t('wifiQr.title')}
      description={t('wifiQr.description')}
      onBack={onBack}
      backLabel={t('nav.qr')}
      onReset={hasInput ? handleReset : undefined}
      dropzone={
        <QrCodeCanvasPanel
          payload={payload}
          validationError={localizedError}
          emptyMessage={t('wifiQr.emptyMessage')}
          defaultFilename="wifi-qr-code"
          idPrefix="wifi-qr"
          resetToken={resetToken}
          previewNote={
            <p
              className="max-w-[260px] text-center text-[var(--text-xs)] leading-snug"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {t('wifiQr.previewNote')}
            </p>
          }
        >
          <div className="space-y-[var(--space-3)]">
            <div className="space-y-1.5">
              <label
                htmlFor="wifi-ssid"
                className="block text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                {t('wifiQr.ssidLabel')}
              </label>
              <input
                id="wifi-ssid"
                type="text"
                autoComplete="off"
                value={ssid}
                onChange={(e) => setSsid(e.target.value)}
                placeholder={t('wifiQr.ssidPlaceholder')}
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
              <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                {t('wifiQr.securityLabel')}
              </span>
              <div
                role="group"
                aria-label={t('wifiQr.securityAriaLabel')}
                className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] border p-1"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {SECURITY_OPTIONS.map((opt) => {
                  const active = security === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSecurity(opt.id)}
                      className="min-h-[36px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium"
                      style={{
                        backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                        color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                        boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                      }}
                    >
                      {t(opt.labelKey)}
                    </button>
                  );
                })}
              </div>
            </div>

            {security !== 'nopass' && (
              <div className="space-y-1.5">
                <label
                  htmlFor="wifi-password"
                  className="block text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t('wifiQr.passwordLabel')}
                </label>
                <div className="relative">
                  <input
                    id="wifi-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="off"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t('wifiQr.passwordPlaceholder')}
                    className="min-h-[42px] w-full rounded-[var(--radius-md)] border py-2 pl-[var(--space-3)] pr-10 text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      backgroundColor: 'var(--color-surface)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? t('wifiQr.hidePassword') : t('wifiQr.showPassword')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1.5 transition-opacity hover:opacity-75"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {showPassword ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
                  </button>
                </div>
              </div>
            )}

            <label
              className="flex cursor-pointer items-center gap-2 text-[var(--text-sm)]"
              style={{ color: 'var(--color-text)' }}
            >
              <input
                type="checkbox"
                checked={hidden}
                onChange={(e) => setHidden(e.target.checked)}
                className="h-4 w-4 accent-[var(--color-accent)]"
              />
              <span>{t('wifiQr.hiddenNetwork')}</span>
            </label>

            {localizedError && (
              <p className="text-[var(--text-xs)]" style={{ color: '#b45309' }}>
                {localizedError}
              </p>
            )}

            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('wifiQr.privacyNote')}
            </p>
          </div>
        </QrCodeCanvasPanel>
      }
    />
  );
}

export default WifiQrTool;
