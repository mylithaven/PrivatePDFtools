import { useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '../../../i18n';
import {
  computeEan13CheckDigit,
  getBarcodeBaseFilename,
  validateBarcodeInput,
  type BarcodeFormat,
} from './barcodeLogic';

export function useBarcodeGeneratorState() {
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

  const baseFilename = getBarcodeBaseFilename(format, validation.normalizedValue || value);
  const formatLabel = format === 'CODE128' ? t('barcode.format.code128') : t('barcode.format.ean13');

  return {
    format,
    value,
    setValue,
    barWidth,
    setBarWidth,
    barHeight,
    setBarHeight,
    margin,
    setMargin,
    displayValue,
    setDisplayValue,
    lineColor,
    setLineColor,
    background,
    setBackground,
    svgRef,
    svgBlob,
    pngBlob,
    hasRenderError,
    loadingLib,
    validation,
    localizedError,
    localizedStatusNote,
    baseFilename,
    formatLabel,
    handleFormatChange,
    handleReset,
  };
}
