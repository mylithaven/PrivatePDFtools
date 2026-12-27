import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';

export interface BarcodeGeneratorToolProps {
  onBack: () => void;
}

export type BarcodeFormat = 'CODE128' | 'EAN13';

export function computeEan13CheckDigit(first12: string): number {
  let sum = 0;
  for (let i = 0; i < 12; i += 1) {
    const digit = Number(first12[i]);
    sum += i % 2 === 0 ? digit : digit * 3;
  }
  return (10 - (sum % 10)) % 10;
}

function sanitizeFilenamePart(value: string): string {
  const cleaned = value.trim().replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '');
  return cleaned.slice(0, 40) || 'barcode';
}

export interface ValidationState {
  valid: boolean;
  normalizedValue: string;
  error: string | null;
  statusNote: string | null;
  suggestedValue: string | null;
}

export function validateBarcodeInput(format: BarcodeFormat, raw: string): ValidationState {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      normalizedValue: '',
      error: null,
      statusNote: null,
      suggestedValue: null,
    };
  }

  if (format === 'CODE128') {
    for (let i = 0; i < trimmed.length; i += 1) {
      if (trimmed.charCodeAt(i) > 127) {
        return {
          valid: false,
          normalizedValue: '',
          error: 'Code 128 supports standard ASCII characters (letters, numbers, and basic symbols) only.',
          statusNote: null,
          suggestedValue: null,
        };
      }
    }
    return {
      valid: true,
      normalizedValue: trimmed,
      error: null,
      statusNote: null,
      suggestedValue: null,
    };
  }

  // EAN-13 validation
  const compact = trimmed.replace(/\s+/g, '');
  if (!/^\d+$/.test(compact)) {
    return {
      valid: false,
      normalizedValue: '',
      error: 'EAN-13 accepts digits (0–9) only.',
      statusNote: null,
      suggestedValue: null,
    };
  }

  if (compact.length === 12) {
    const expected = computeEan13CheckDigit(compact);
    return {
      valid: false,
      normalizedValue: '',
      error: `Enter all 13 digits (check digit for these 12 digits is ${expected}).`,
      statusNote: null,
      suggestedValue: `${compact}${expected}`,
    };
  }

  if (compact.length !== 13) {
    return {
      valid: false,
      normalizedValue: '',
      error: `EAN-13 requires exactly 13 digits (currently ${compact.length}).`,
      statusNote: null,
      suggestedValue: null,
    };
  }

  const expected = computeEan13CheckDigit(compact.slice(0, 12));
  const actual = Number(compact[12]);
  if (actual !== expected) {
    return {
      valid: false,
      normalizedValue: '',
      error: `Invalid EAN-13 check digit. Expected ${expected}, got ${actual}.`,
      statusNote: null,
      suggestedValue: `${compact.slice(0, 12)}${expected}`,
    };
  }

  return {
    valid: true,
    normalizedValue: compact,
    error: null,
    statusNote: `Valid EAN-13 check digit (${expected}).`,
    suggestedValue: null,
  };
}

export function BarcodeGeneratorTool({ onBack }: BarcodeGeneratorToolProps) {
  const { t } = useI18n();
  const [format, setFormat] = useState<BarcodeFormat>('CODE128');
  const [value, setValue] = useState('PRIV-2026-001');
  const [barWidth, setBarWidth] = useState(2);
  const [barHeight, setBarHeight] = useState(90);
  const [margin, setMargin] = useState(12);
  const [displayValue, setDisplayValue] = useState(true);
  const [lineColor, setLineColor] = useState('#000000');
  const [background, setBackground] = useState('#ffffff');

  const svgRef = useRef<SVGSVGElement | null>(null);
  const [svgBlob, setSvgBlob] = useState<Blob | null>(null);
  const [pngBlob, setPngBlob] = useState<Blob | null>(null);
  const [hasRenderError, setHasRenderError] = useState(false);
  const [loadingLib, setLoadingLib] = useState(false);

  const validation = useMemo(() => validateBarcodeInput(format, value), [format, value]);

  const localizedError = useMemo(() => {
    if (!validation.error) return null;
    if (format === 'CODE128') return t('barcode.error.asciiOnly');
    const compact = value.trim().replace(/\s+/g, '');
    if (!/^\d+$/.test(compact)) return t('barcode.error.digitsOnly');
    if (compact.length === 12) {
      return t('barcode.error.ean12Digits').replace(
        '{expected}',
        String(computeEan13CheckDigit(compact))
      );
    }
    if (compact.length !== 13) {
      return t('barcode.error.eanWrongLength').replace('{count}', String(compact.length));
    }
    const expected = computeEan13CheckDigit(compact.slice(0, 12));
    const actual = Number(compact[12]);
    return t('barcode.error.eanInvalidCheck')
      .replace('{expected}', String(expected))
      .replace('{actual}', String(actual));
  }, [validation.error, format, value, t]);

  const localizedStatusNote = useMemo(() => {
    if (!validation.statusNote || !validation.normalizedValue) return null;
    const expected = computeEan13CheckDigit(validation.normalizedValue.slice(0, 12));
    return t('barcode.status.validCheckDigit').replace('{expected}', String(expected));
  }, [validation.statusNote, validation.normalizedValue, t]);

  useEffect(() => {
    let cancelled = false;

    async function renderBarcode() {
      const svgEl = svgRef.current;
      if (!validation.valid || !validation.normalizedValue || !svgEl) {
        if (svgEl) {
          svgEl.innerHTML = '';
        }
        setSvgBlob(null);
        setPngBlob(null);
        setHasRenderError(false);
        setLoadingLib(false);
        return;
      }

      setLoadingLib(true);
      setHasRenderError(false);

      try {
        const mod = await import('jsbarcode');
        const JsBarcode = (mod.default ?? mod) as unknown as (
          element: Element | HTMLCanvasElement,
          data: string,
          options?: Record<string, unknown>
        ) => void;

        if (cancelled) return;

        // Render SVG preview and downloadable SVG blob
        svgEl.innerHTML = '';
        JsBarcode(svgEl, validation.normalizedValue, {
          format,
          width: barWidth,
          height: barHeight,
          margin,
          displayValue,
          lineColor,
          background,
          fontSize: 16,
          textMargin: 6,
          flat: false,
        });

        const serializer = new XMLSerializer();
        const svgString = serializer.serializeToString(svgEl);
        const nextSvgBlob = new Blob([svgString], {
          type: 'image/svg+xml;charset=utf-8',
        });

        // Render crisp 2x PNG blob on an offscreen canvas
        const canvas = document.createElement('canvas');
        JsBarcode(canvas, validation.normalizedValue, {
          format,
          width: barWidth * 2,
          height: barHeight * 2,
          margin: margin * 2,
          displayValue,
          lineColor,
          background,
          fontSize: 32,
          textMargin: 12,
          flat: false,
        });

        const nextPngBlob = await new Promise<Blob | null>((resolve) => {
          canvas.toBlob((blob) => resolve(blob), 'image/png');
        });

        if (!cancelled) {
          setSvgBlob(nextSvgBlob);
          setPngBlob(nextPngBlob);
          setHasRenderError(false);
        }
      } catch {
        if (!cancelled) {
          setSvgBlob(null);
          setPngBlob(null);
          setHasRenderError(true);
        }
      } finally {
        if (!cancelled) setLoadingLib(false);
      }
    }

    void renderBarcode();
    return () => {
      cancelled = true;
    };
  }, [validation, format, barWidth, barHeight, margin, displayValue, lineColor, background]);

  const handleFormatChange = (nextFormat: BarcodeFormat) => {
    setFormat(nextFormat);
    setHasRenderError(false);
    if (nextFormat === 'EAN13' && !/^\d+$/.test(value.trim())) {
      setValue('8901234567890');
    } else if (nextFormat === 'CODE128' && value === '8901234567890') {
      setValue('PRIV-2026-001');
    }
  };

  const handleReset = () => {
    setValue('');
    setSvgBlob(null);
    setPngBlob(null);
    setHasRenderError(false);
  };

  const baseFilename = `${format.toLowerCase()}-${sanitizeFilenamePart(validation.normalizedValue || value)}`;
  const formatLabel = format === 'CODE128' ? t('barcode.format.code128') : t('barcode.format.ean13');

  return (
    <ToolLayout
      title={t('barcode.title')}
      description={t('barcode.description')}
      onBack={onBack}
      backLabel={t('nav.qr')}
      onReset={value ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          {/* Mandatory GS1 & print-quality note */}
          <div
            role="note"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-accent-soft)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <Info
              size={16}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <p className="leading-snug">
              <strong>
                {t('barcode.gs1Note')}
              </strong>
            </p>
          </div>

          {/* Format switcher */}
          <div
            role="tablist"
            aria-label={t('barcode.formatAriaLabel')}
            className="grid max-w-xs grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
            }}
          >
            {(
              [
                { id: 'CODE128', label: t('barcode.format.code128') },
                { id: 'EAN13', label: t('barcode.format.ean13') },
              ] as const
            ).map((opt) => {
              const active = format === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFormatChange(opt.id)}
                  className="min-h-[40px] rounded-[var(--radius-sm)] px-3 text-[var(--text-sm)] font-medium transition-colors"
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

          {/* Value input */}
          <div className="space-y-2">
            <label
              htmlFor="barcode-value"
              className="block text-[var(--text-sm)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              {format === 'CODE128'
                ? t('barcode.label.code128')
                : t('barcode.label.ean13')}
            </label>
            <input
              id="barcode-value"
              type="text"
              inputMode={format === 'EAN13' ? 'numeric' : 'text'}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              autoComplete="off"
              spellCheck={false}
              placeholder={
                format === 'CODE128'
                  ? t('barcode.placeholder.code128')
                  : t('barcode.placeholder.ean13')
              }
              className="min-h-[46px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] font-mono text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: localizedError ? 'var(--color-error)' : 'var(--color-border)',
                color: 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
              }}
            />

            {localizedError && (
              <div
                role="alert"
                className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-md)] px-3 py-2 text-[var(--text-xs)] font-medium"
                style={{
                  backgroundColor: 'var(--color-error-soft)',
                  color: 'var(--color-error)',
                }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <AlertCircle size={14} className="shrink-0" aria-hidden="true" />
                  <span>{localizedError}</span>
                </span>
                {validation.suggestedValue && (
                  <button
                    type="button"
                    onClick={() => setValue(validation.suggestedValue!)}
                    className="rounded px-2 py-1 font-semibold underline underline-offset-2"
                    style={{ color: 'var(--color-error)' }}
                  >
                    {t('barcode.useSuggested').replace('{value}', validation.suggestedValue)}
                  </button>
                )}
              </div>
            )}

            {localizedStatusNote && (
              <p
                className="inline-flex items-center gap-1.5 text-[var(--text-xs)] font-medium"
                style={{ color: '#15803d' }}
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>{localizedStatusNote}</span>
              </p>
            )}

            {hasRenderError && (
              <p
                role="alert"
                className="rounded-[var(--radius-md)] px-3 py-2 text-[var(--text-xs)] font-medium"
                style={{
                  backgroundColor: 'var(--color-error-soft)',
                  color: 'var(--color-error)',
                }}
              >
                {t('barcode.renderError')}
              </p>
            )}
          </div>

          {/* Live SVG preview */}
          <div
            className="flex min-h-[160px] flex-col items-center justify-center overflow-x-auto rounded-[var(--radius-lg)] border p-[var(--space-5)]"
            style={{
              backgroundColor: validation.valid ? background : 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <svg
              ref={svgRef}
              role="img"
              aria-label={
                validation.valid
                  ? t('barcode.previewAria')
                      .replace('{format}', formatLabel)
                      .replace('{value}', validation.normalizedValue)
                  : t('barcode.previewFallbackAria')
              }
              className="max-w-full"
              style={{ display: validation.valid ? 'block' : 'none' }}
            />
            {!validation.valid && (
              <p className="text-center text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                {loadingLib
                  ? t('barcode.loading')
                  : format === 'EAN13'
                    ? t('barcode.emptyEan13')
                    : t('barcode.emptyCode128')}
              </p>
            )}
          </div>

          {/* Download actions */}
          <div className="flex flex-wrap items-center gap-2">
            <DownloadButton
              blob={pngBlob}
              filename={`${baseFilename}.png`}
              label={t('barcode.downloadPng')}
              disabled={!validation.valid || loadingLib}
              showSize
            />
            <DownloadButton
              blob={svgBlob}
              filename={`${baseFilename}.svg`}
              label={t('barcode.downloadSvg')}
              variant="secondary"
              disabled={!validation.valid || loadingLib}
              showSize
            />
          </div>

          {/* Appearance options */}
          <div
            className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-5)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-3">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[var(--text-xs)]">
                  <label htmlFor="bc-width" className="font-medium" style={{ color: 'var(--color-text)' }}>
                    {t('barcode.barWidth')}
                  </label>
                  <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                    {barWidth} px
                  </span>
                </div>
                <input
                  id="bc-width"
                  type="range"
                  min={1}
                  max={4}
                  step={1}
                  value={barWidth}
                  onChange={(e) => setBarWidth(Number(e.target.value))}
                  className="w-full accent-[var(--color-accent)]"
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-[var(--text-xs)]">
                  <label htmlFor="bc-height" className="font-medium" style={{ color: 'var(--color-text)' }}>
                    {t('barcode.barHeight')}
                  </label>
                  <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                    {barHeight} px
                  </span>
                </div>
                <input
                  id="bc-height"
                  type="range"
                  min={40}
                  max={180}
                  step={10}
                  value={barHeight}
                  onChange={(e) => setBarHeight(Number(e.target.value))}
                  className="w-full accent-[var(--color-accent)]"
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-[var(--text-xs)]">
                  <label htmlFor="bc-margin" className="font-medium" style={{ color: 'var(--color-text)' }}>
                    {t('barcode.quietMargin')}
                  </label>
                  <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                    {margin} px
                  </span>
                </div>
                <input
                  id="bc-margin"
                  type="range"
                  min={4}
                  max={24}
                  step={2}
                  value={margin}
                  onChange={(e) => setMargin(Number(e.target.value))}
                  className="w-full accent-[var(--color-accent)]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <label
                className="flex cursor-pointer items-center gap-2 text-[var(--text-xs)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                <input
                  type="checkbox"
                  checked={displayValue}
                  onChange={(e) => setDisplayValue(e.target.checked)}
                  className="h-4 w-4 accent-[var(--color-accent)]"
                />
                <span>{t('barcode.showValue')}</span>
              </label>

              <label className="flex items-center gap-2 text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
                <span>{t('barcode.barsColor')}</span>
                <input
                  type="color"
                  value={lineColor}
                  onChange={(e) => setLineColor(e.target.value)}
                  className="h-7 w-9 cursor-pointer rounded border"
                  style={{ borderColor: 'var(--color-border)' }}
                />
              </label>

              <label className="flex items-center gap-2 text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
                <span>{t('barcode.backgroundColor')}</span>
                <input
                  type="color"
                  value={background}
                  onChange={(e) => setBackground(e.target.value)}
                  className="h-7 w-9 cursor-pointer rounded border"
                  style={{ borderColor: 'var(--color-border)' }}
                />
              </label>
            </div>
          </div>
        </div>
      }
    />
  );
}

export default BarcodeGeneratorTool;
