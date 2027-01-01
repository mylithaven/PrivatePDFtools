import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { QrCode } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { useI18n } from '../../i18n';
import {
  buildEditableDownloadFilename,
  MAX_OUTPUT_FILENAME_BASE_LENGTH,
} from '../../lib/fileNames';

export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

const SIZE_OPTIONS = [256, 512, 768, 1024] as const;
const EC_LEVELS: Array<{ id: ErrorCorrectionLevel; label: string }> = [
  { id: 'L', label: 'L (7%)' },
  { id: 'M', label: 'M (15%)' },
  { id: 'Q', label: 'Q (25%)' },
  { id: 'H', label: 'H (30%)' },
];

type QrCodeApi = typeof import('qrcode');
type QrCodeModule = QrCodeApi & { default?: QrCodeApi };

let qrcodePromise: Promise<QrCodeApi> | null = null;

export function loadQrCode(): Promise<QrCodeApi> {
  if (!qrcodePromise) {
    qrcodePromise = import('qrcode').then((raw) => {
      const mod = raw as QrCodeModule;
      return typeof mod.toCanvas === 'function' ? mod : mod.default ?? mod;
    });
  }
  return qrcodePromise;
}

function getShortErrorDetail(err: unknown, unknownFallback: string): string {
  const raw = err instanceof Error ? err.message : String(err);
  const clean = raw.replace(/\s+/g, ' ').trim();
  if (!clean) return unknownFallback;
  return clean.length > 120 ? `${clean.slice(0, 117)}…` : clean;
}

export interface QrCodeCanvasPanelProps {
  payload: string | null;
  validationError?: string | null;
  emptyMessage: string;
  defaultFilename: string;
  defaultEcLevel?: ErrorCorrectionLevel;
  idPrefix: string;
  children: ReactNode;
  resetToken?: number;
  showEncodedPreview?: boolean;
  previewNote?: ReactNode;
}

export function QrCodeCanvasPanel({
  payload,
  validationError = null,
  emptyMessage,
  defaultFilename,
  defaultEcLevel = 'M',
  idPrefix,
  children,
  resetToken = 0,
  showEncodedPreview = false,
  previewNote,
}: QrCodeCanvasPanelProps) {
  const { t } = useI18n();
  const [size, setSize] = useState<(typeof SIZE_OPTIONS)[number]>(512);
  const [ecLevel, setEcLevel] = useState<ErrorCorrectionLevel>(defaultEcLevel);
  const [marginModules, setMarginModules] = useState(2);
  const [fgColor, setFgColor] = useState('#111827');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [filename, setFilename] = useState(defaultFilename);
  const [qrBlob, setQrBlob] = useState<Blob | null>(null);
  const [qrError, setQrError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (resetToken === 0) return;
    setSize(512);
    setEcLevel(defaultEcLevel);
    setMarginModules(2);
    setFgColor('#111827');
    setBgColor('#ffffff');
    setFilename(defaultFilename);
    setQrBlob(null);
    setQrError(null);
  }, [resetToken, defaultEcLevel, defaultFilename]);

  useEffect(() => {
    const trimmed = payload?.trim() ?? '';
    if (!trimmed || validationError) {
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
          const canvas = canvasRef.current;
          if (cancelled || !canvas) return;
          await QRCode.toCanvas(canvas, trimmed, {
            width: size,
            margin: marginModules,
            errorCorrectionLevel: ecLevel,
            color: {
              dark: fgColor,
              light: bgColor,
            },
          });
          // qrcode sets inline pixel dimensions (e.g. 512px/1024px) that override Tailwind sizing
          // and clip the preview. Clear them so CSS scales the entire QR code inside the preview box
          // while preserving the full backing canvas resolution for PNG downloads.
          canvas.style.width = '';
          canvas.style.height = '';
          if (cancelled) return;
          const blob = await new Promise<Blob | null>((resolve) => {
            canvas.toBlob((b) => resolve(b), 'image/png');
          });
          if (!cancelled) {
            setQrBlob(blob);
            setQrError(null);
          }
        } catch (err) {
          console.error('QR code generation failed:', err);
          if (!cancelled) {
            setQrBlob(null);
            setQrError(
              err instanceof Error && /too big/i.test(err.message)
                ? t('qrPanel.tooLongError')
                : `${t('qrPanel.errorPrefix')} (${t('qrPanel.detailLabel')}: ${getShortErrorDetail(err, t('qrPanel.unknownError'))})`
            );
          }
        }
      })();
    }, 100);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [payload, validationError, size, ecLevel, marginModules, fgColor, bgColor]);

  const downloadFilename = useMemo(
    () => buildEditableDownloadFilename(filename, `${defaultFilename}.png`),
    [filename, defaultFilename]
  );

  const activeError = validationError ?? qrError;
  const hasValidPayload = Boolean(payload?.trim()) && !activeError;

  return (
    <div className="grid min-w-0 grid-cols-1 gap-[var(--space-6)] md:grid-cols-12 lg:items-start">
      <div className="min-w-0 space-y-[var(--space-4)] md:col-span-7">
        {children}

        <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
          <div className="space-y-1.5">
            <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
              {t('qrPanel.pngSizeLabel')}
            </span>
            <div
              role="group"
              aria-label={t('qrPanel.sizeAriaLabel')}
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
              {t('qrPanel.ecLabel')}
            </span>
            <div
              role="group"
              aria-label={t('qrPanel.ecAriaLabel')}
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
                    title={`${t('qrPanel.ecTitlePrefix')} ${opt.label}`}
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
              <label htmlFor={`${idPrefix}-margin`} className="font-medium" style={{ color: 'var(--color-text)' }}>
                {t('qrPanel.quietMarginLabel')}
              </label>
              <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                {marginModules}
              </span>
            </div>
            <input
              id={`${idPrefix}-margin`}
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
              {t('qrPanel.foregroundLabel')}
            </span>
            <input
              type="color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              className="h-6 w-8 cursor-pointer rounded border-0 bg-transparent p-0"
              aria-label={t('qrPanel.foregroundAriaLabel')}
            />
          </label>

          <label
            className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2"
            style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
          >
            <span className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
              {t('qrPanel.backgroundLabel')}
            </span>
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="h-6 w-8 cursor-pointer rounded border-0 bg-transparent p-0"
              aria-label={t('qrPanel.backgroundAriaLabel')}
            />
          </label>
        </div>

        <div className="max-w-xs space-y-1.5">
          <label
            htmlFor={`${idPrefix}-filename`}
            className="block text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('qrPanel.outputFilenameLabel')}
          </label>
          <input
            id={`${idPrefix}-filename`}
            type="text"
            value={filename}
            maxLength={MAX_OUTPUT_FILENAME_BASE_LENGTH}
            onChange={(e) => setFilename(e.target.value)}
            placeholder={defaultFilename}
            className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
        </div>

        {showEncodedPreview && payload && !validationError && (
          <details
            className="rounded-[var(--radius-md)] border px-[var(--space-3)] py-2"
            style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
          >
            <summary
              className="cursor-pointer select-none text-[var(--text-xs)] font-medium"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {t('qrPanel.encodedPreviewSummary')}
            </summary>
            <pre
              className="mt-2 overflow-x-auto whitespace-pre-wrap break-all font-mono text-[var(--text-xs)]"
              style={{ color: 'var(--color-text)' }}
            >
              {payload}
            </pre>
          </details>
        )}
      </div>

      <div
        className="flex min-w-0 flex-col items-center justify-center gap-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-5)] md:col-span-5 lg:sticky lg:top-[calc(var(--nav-height)+var(--space-4))]"
        style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
      >
        <div
          className="flex aspect-square w-full max-w-[320px] items-center justify-center rounded-[var(--radius-md)] border p-3"
          style={{ backgroundColor: bgColor, borderColor: 'var(--color-border)' }}
        >
          <canvas
            ref={canvasRef}
            aria-label={t('qrPanel.canvasAriaLabel')}
            className={hasValidPayload ? 'block h-full w-full max-h-full max-w-full object-contain' : 'hidden'}
            style={{ imageRendering: 'pixelated' }}
          />
          {!hasValidPayload && (
            <div
              className="flex flex-col items-center gap-2 p-4 text-center text-[var(--text-xs)]"
              style={{ color: activeError ? '#b45309' : 'var(--color-text-muted)' }}
            >
              <QrCode size={40} strokeWidth={1.25} aria-hidden="true" />
              <span className="break-words">{activeError ?? emptyMessage}</span>
            </div>
          )}
        </div>

        {qrBlob && hasValidPayload && (
          <DownloadButton
            blob={qrBlob}
            filename={downloadFilename}
            label={`${t('qrPanel.downloadPng')} (${size}×${size})`}
            editableName
            className="sm:w-full sm:flex-wrap sm:justify-center"
          />
        )}

        {previewNote}
      </div>
    </div>
  );
}
