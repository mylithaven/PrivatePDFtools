import { useMemo, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';
import { QrCodeCanvasPanel } from './QrCodeCanvasPanel';
import { buildWifiPayload, type WifiSecurityType } from './qrPayloads';

export interface WifiQrToolProps {
  onBack: () => void;
}

const SECURITY_OPTIONS: Array<{ id: WifiSecurityType; label: string }> = [
  { id: 'WPA', label: 'WPA/WPA2/WPA3' },
  { id: 'WEP', label: 'WEP' },
  { id: 'nopass', label: 'None' },
];

export function WifiQrTool({ onBack }: WifiQrToolProps) {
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
      title="Wi-Fi QR Code Generator"
      description="Create a scannable Wi-Fi QR code so guests can join your network without typing the password. Generated locally in your browser."
      onBack={onBack}
      backLabel="QR Tools"
      onReset={hasInput ? handleReset : undefined}
      dropzone={
        <QrCodeCanvasPanel
          payload={payload}
          validationError={error}
          emptyMessage="Enter your Wi-Fi network name and password to preview the QR code."
          defaultFilename="wifi-qr-code"
          idPrefix="wifi-qr"
          resetToken={resetToken}
          previewNote={
            <p
              className="max-w-[260px] text-center text-[var(--text-xs)] leading-snug"
              style={{ color: 'var(--color-text-muted)' }}
            >
              Anyone who scans this QR code can read the Wi-Fi password. Share it only with trusted guests.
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
                Network name (SSID)
              </label>
              <input
                id="wifi-ssid"
                type="text"
                autoComplete="off"
                value={ssid}
                onChange={(e) => setSsid(e.target.value)}
                placeholder="Home-WiFi"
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
                Security type
              </span>
              <div
                role="group"
                aria-label="Wi-Fi security type"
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
                      {opt.label}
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
                  Password
                </label>
                <div className="relative">
                  <input
                    id="wifi-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="off"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter Wi-Fi password"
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
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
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
              <span>Hidden network (SSID not broadcast)</span>
            </label>

            {error && (
              <p className="text-[var(--text-xs)]" style={{ color: '#b45309' }}>
                {error}
              </p>
            )}

            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              Your Wi-Fi password stays in browser memory and is never uploaded to any server.
            </p>
          </div>
        </QrCodeCanvasPanel>
      }
    />
  );
}

export default WifiQrTool;
