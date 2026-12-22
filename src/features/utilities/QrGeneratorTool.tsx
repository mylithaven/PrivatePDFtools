import { useState } from 'react';
import { ToolLayout } from '../../components/ToolLayout';
import { QrCodeCanvasPanel } from './QrCodeCanvasPanel';

export interface QrGeneratorToolProps {
  onBack: () => void;
}

export function QrGeneratorTool({ onBack }: QrGeneratorToolProps) {
  const [inputText, setInputText] = useState('');
  const [resetToken, setResetToken] = useState(0);

  const handleReset = () => {
    setInputText('');
    setResetToken((prev) => prev + 1);
  };

  return (
    <ToolLayout
      title="QR Code Generator"
      description="Create downloadable PNG QR codes from any text or URL locally in your browser—no uploads, no tracking redirects."
      onBack={onBack}
      backLabel="QR Tools"
      onReset={inputText ? handleReset : undefined}
      dropzone={
        <QrCodeCanvasPanel
          payload={inputText.trim() ? inputText : null}
          emptyMessage="Enter text or a URL to preview your QR code."
          defaultFilename="qr-code"
          idPrefix="qr"
          resetToken={resetToken}
        >
          <div className="space-y-1.5">
            <label
              htmlFor="qr-input"
              className="block font-medium"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
            >
              Text or URL
            </label>
            <textarea
              id="qr-input"
              rows={4}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="https://example.com or any text…"
              className="w-full resize-y rounded-[var(--radius-md)] border p-[var(--space-3)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            />
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              Generated locally in your browser using the <code>qrcode</code> library. Quick presets:{' '}
              <a
                href="/qr/upi-qr"
                className="font-medium underline underline-offset-2"
                style={{ color: 'var(--color-accent)' }}
              >
                UPI QR
              </a>
              ,{' '}
              <a
                href="/qr/wifi-qr"
                className="font-medium underline underline-offset-2"
                style={{ color: 'var(--color-accent)' }}
              >
                Wi-Fi QR
              </a>
              ,{' '}
              <a
                href="/qr/contact-qr"
                className="font-medium underline underline-offset-2"
                style={{ color: 'var(--color-accent)' }}
              >
                Contact QR
              </a>
              , or{' '}
              <a
                href="/qr/qr-reader"
                className="font-medium underline underline-offset-2"
                style={{ color: 'var(--color-accent)' }}
              >
                QR Code Reader
              </a>
              .
            </p>
          </div>
        </QrCodeCanvasPanel>
      }
    />
  );
}

export default QrGeneratorTool;
