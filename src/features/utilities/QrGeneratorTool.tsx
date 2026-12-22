import { useEffect, useMemo, useRef, useState } from 'react';
import { QrCode } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { ToolLayout } from '../../components/ToolLayout';

export interface QrGeneratorToolProps {
  onBack: () => void;
}

type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

const SIZE_OPTIONS = [256, 512, 768, 1024] as const;
const EC_LEVELS: Array<{ id: ErrorCorrectionLevel; label: string }> = [
  { id: 'L', label: 'L (7%)' },
  { id: 'M', label: 'M (15%)' },
  { id: 'Q', label: 'Q (25%)' },
  { id: 'H', label: 'H (30%)' },
];

let qrcodePromise: Promise<typeof import('qrcode')> | null = null;

function loadQrCode(): Promise<typeof import('qrcode')> {
  if (!qrcodePromise) {
    qrcodePromise = import('qrcode');
  }
  return qrcodePromise;
}

export function QrGeneratorTool({ onBack }: QrGeneratorToolProps) {
  const [inputText, setInputText] = useState('');
  const [size, setSize] = useState<(typeof SIZE_OPTIONS)[number]>(512);
  const [ecLevel, setEcLevel] = useState<ErrorCorrectionLevel>('M');
  const [marginModules, setMarginModules] = useState(2);
  const [fgColor, setFgColor] = useState('#111827');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [qrBlob, setQrBlob] = useState<Blob | null>(null);
  const [qrError, setQrError] = useState<string | null>(null);
  const [filename, setFilename] = useState('qr-code');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const trimmed = inputText.trim();
    if (!trimmed) {
      setQrBlob(null);
      setQrError(null);
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx?.clearRect(0, 0, canvas.width, canvas.height);
      }
      return;
    }

    let cancelled = false;
    const timer = window.setTimeout(() => {
      void (async () => {
        try {
          const QRCode = await loadQrCode();
          if (cancelled || !canvasRef.current) return;
          await QRCode.toCanvas(canvasRef.current, trimmed, {
            width: size,
            margin: marginModules,
            errorCorrectionLevel: ecLevel,
            color: {
              dark: fgColor,
              light: bgColor,
            },
          });
          if (cancelled) return;
          const blob = await new Promise<Blob | null>((resolve) => {
            canvasRef.current?.toBlob((b) => resolve(b), 'image/png');
          });
          if (!cancelled) {
            setQrBlob(blob);
            setQrError(null);
          }
        } catch (err) {
          if (!cancelled) {
            setQrBlob(null);
            setQrError(
              err instanceof Error && /too big/i.test(err.message)
                ? 'This text is too long for a QR code at the selected error correction level. Shorten the text or pick L (7%).'
                : 'Could not generate QR code for this input.'
            );
          }
        }
      })();
    }, 100);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [inputText, size, ecLevel, marginModules, fgColor, bgColor]);

  const downloadFilename = useMemo(() => {
    const clean = filename.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
    if (!clean) return 'qr-code.png';
    return clean.toLowerCase().endsWith('.png') ? clean : `${clean}.png`;
  }, [filename]);

  const handleReset = () => {
    setInputText('');
    setSize(512);
    setEcLevel('M');
    setMarginModules(2);
    setFgColor('#111827');
    setBgColor('#ffffff');
    setFilename('qr-code');
    setQrBlob(null);
    setQrError(null);
  };

  return (
    <ToolLayout
      title="QR Code Generator"
      description="Create downloadable PNG QR codes from any text or URL locally in your browser—no uploads, no tracking redirects."
      onBack={onBack}
      backLabel="QR Tools"
      onReset={inputText || qrBlob ? handleReset : undefined}
      dropzone={
        <div className="grid grid-cols-1 gap-[var(--space-6)] md:grid-cols-12">
          <div className="space-y-[var(--space-4)] md:col-span-7">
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

            <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
              <div className="space-y-1.5">
                <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                  PNG size
                </span>
                <div
                  role="group"
                  aria-label="QR code size"
                  className="grid grid-cols-4 gap-1 rounded-[var(--radius-md)] border p-1"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  {SIZE_OPTIONS.map((opt) => {
                    const active = size === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSize(opt)}
                        className="min-h-[34px] rounded-[var(--radius-sm)] text-[var(--text-xs)] font-medium tabular-nums"
                        style={{
                          backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                          color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                          boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                        }}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                  Error correction
                </span>
                <div
                  role="group"
                  aria-label="Error correction level"
                  className="grid grid-cols-4 gap-1 rounded-[var(--radius-md)] border p-1"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  {EC_LEVELS.map((opt) => {
                    const active = ecLevel === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={active}
                        title={`Error correction ${opt.label}`}
                        onClick={() => setEcLevel(opt.id)}
                        className="min-h-[34px] rounded-[var(--radius-sm)] text-[var(--text-xs)] font-medium"
                        style={{
                          backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                          color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                          boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                        }}
                      >
                        {opt.id}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-3">
              <div className="space-y-1.5">
                <div className="flex justify-between text-[var(--text-xs)]">
                  <label htmlFor="qr-margin" className="font-medium" style={{ color: 'var(--color-text)' }}>
                    Quiet margin
                  </label>
                  <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                    {marginModules}
                  </span>
                </div>
                <input
                  id="qr-margin"
                  type="range"
                  min={1}
                  max={6}
                  step={1}
                  value={marginModules}
                  onChange={(e) => setMarginModules(Number(e.target.value))}
                  className="w-full accent-[var(--color-accent)]"
                />
              </div>

              <label
                className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2"
                style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
              >
                <span className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
                  Foreground
                </span>
                <input
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="h-6 w-8 cursor-pointer rounded border-0 bg-transparent p-0"
                  aria-label="QR foreground color"
                />
              </label>

              <label
                className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2"
                style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
              >
                <span className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
                  Background
                </span>
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="h-6 w-8 cursor-pointer rounded border-0 bg-transparent p-0"
                  aria-label="QR background color"
                />
              </label>
            </div>

            <div className="max-w-xs space-y-1.5">
              <label
                htmlFor="qr-filename"
                className="block text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                Output filename
              </label>
              <input
                id="qr-filename"
                type="text"
                value={filename}
                onChange={(e) => setFilename(e.target.value)}
                placeholder="qr-code"
                className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
            </div>
          </div>

          <div
            className="flex flex-col items-center justify-center gap-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-5)] md:col-span-5"
            style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
          >
            <div
              className="flex aspect-square w-full max-w-[260px] items-center justify-center overflow-hidden rounded-[var(--radius-md)] border p-2"
              style={{ backgroundColor: bgColor, borderColor: 'var(--color-border)' }}
            >
              <canvas
                ref={canvasRef}
                aria-label="Generated QR code preview"
                className={inputText.trim() && !qrError ? 'block h-auto w-full' : 'hidden'}
              />
              {(!inputText.trim() || qrError) && (
                <div
                  className="flex flex-col items-center gap-2 p-4 text-center text-[var(--text-xs)]"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  <QrCode size={40} strokeWidth={1.25} aria-hidden="true" />
                  <span>{qrError ?? 'Enter text or a URL to preview your QR code.'}</span>
                </div>
              )}
            </div>

            {qrBlob && !qrError && (
              <DownloadButton
                blob={qrBlob}
                filename={downloadFilename}
                label={`Download PNG (${size}×${size})`}
              />
            )}
          </div>
        </div>
      }
    />
  );
}

export default QrGeneratorTool;
