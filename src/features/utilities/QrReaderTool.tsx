import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Camera,
  CameraOff,
  Check,
  Copy,
  ExternalLink,
  Info,
} from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';

export interface QrReaderToolProps {
  onBack: () => void;
}

interface BarcodeResult {
  rawValue: string;
}

interface BarcodeDetectorInstance {
  detect(source: ImageBitmap | HTMLVideoElement | HTMLCanvasElement): Promise<BarcodeResult[]>;
}

interface BarcodeDetectorConstructor {
  new (options?: { formats?: string[] }): BarcodeDetectorInstance;
  getSupportedFormats?: () => Promise<string[]>;
}

function getBarcodeDetectorCtor(): BarcodeDetectorConstructor | null {
  if (typeof window === 'undefined') return null;
  const ctor = (window as unknown as { BarcodeDetector?: BarcodeDetectorConstructor }).BarcodeDetector;
  return typeof ctor === 'function' ? ctor : null;
}

function getSafeHttpUrl(raw: string): string | null {
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

export function QrReaderTool({ onBack }: QrReaderToolProps) {
  const { t, locale } = useI18n();
  const [detectorSupported, setDetectorSupported] = useState<boolean | null>(null);
  const [scanFiles, setScanFiles] = useState<File[]>([]);
  const [scanError, setScanError] = useState<string | null>(null);
  const [scanStatus, setScanStatus] = useState<string | null>(null);
  const [decodedResults, setDecodedResults] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastScanRef = useRef(0);

  useEffect(() => {
    let cancelled = false;
    const ctor = getBarcodeDetectorCtor();
    if (!ctor) {
      setDetectorSupported(false);
      return;
    }
    if (typeof ctor.getSupportedFormats !== 'function') {
      setDetectorSupported(true);
      return;
    }
    void ctor
      .getSupportedFormats()
      .then((formats) => {
        if (!cancelled) {
          setDetectorSupported(formats.includes('qr_code'));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setDetectorSupported(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const stopCamera = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  }, []);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  const handleScanFilesChange = async (nextFiles: File[]) => {
    stopCamera();
    const selected = nextFiles.slice(0, 1);
    setScanFiles(selected);
    setDecodedResults([]);
    setScanError(null);
    setScanStatus(null);
    setCopiedIndex(null);

    if (selected.length === 0) return;
    const ctor = getBarcodeDetectorCtor();
    if (!ctor) {
      setScanError(t('qrReader.error.unsupported'));
      return;
    }

    setScanStatus(t('qrReader.image.scanning'));
    try {
      const bitmap = await createImageBitmap(selected[0]);
      try {
        const detector = new ctor({ formats: ['qr_code'] });
        const found = await detector.detect(bitmap);
        const values = Array.from(
          new Set(found.map((item) => item.rawValue.trim()).filter(Boolean))
        );
        if (values.length === 0) {
          setScanError(t('qrReader.error.noQrFound'));
        } else {
          setDecodedResults(values);
        }
      } finally {
        bitmap.close();
      }
    } catch {
      setScanError(t('qrReader.error.imageScanFailed'));
    } finally {
      setScanStatus(null);
    }
  };

  const startCamera = async () => {
    const ctor = getBarcodeDetectorCtor();
    if (!ctor) {
      setScanError(t('qrReader.error.unsupported'));
      return;
    }
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
      setScanError(t('qrReader.error.cameraUnavailable'));
      return;
    }

    setScanError(null);
    setDecodedResults([]);
    setCopiedIndex(null);
    setScanStatus(t('qrReader.camera.starting'));

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      setScanStatus(t('qrReader.camera.point'));

      const video = videoRef.current;
      if (video) {
        video.srcObject = stream;
        await video.play();
      }

      const detector = new ctor({ formats: ['qr_code'] });
      const scanFrame = async (ts: number) => {
        if (!streamRef.current) return;
        if (ts - lastScanRef.current >= 220 && videoRef.current && videoRef.current.readyState >= 2) {
          lastScanRef.current = ts;
          try {
            const found = await detector.detect(videoRef.current);
            const values = Array.from(
              new Set(found.map((item) => item.rawValue.trim()).filter(Boolean))
            );
            if (values.length > 0) {
              setDecodedResults(values);
              setScanStatus(t('qrReader.camera.detected'));
              stopCamera();
              return;
            }
          } catch {
            // Continue scanning next frame
          }
        }
        rafRef.current = requestAnimationFrame((nextTs) => {
          void scanFrame(nextTs);
        });
      };

      rafRef.current = requestAnimationFrame((ts) => {
        void scanFrame(ts);
      });
    } catch {
      stopCamera();
      setScanStatus(null);
      setScanError(t('qrReader.error.cameraDenied'));
    }
  };

  const handleCopy = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedIndex(idx);
    window.setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleReset = () => {
    stopCamera();
    setScanFiles([]);
    setScanError(null);
    setScanStatus(null);
    setDecodedResults([]);
    setCopiedIndex(null);
  };

  const hasResettableState = Boolean(
    scanFiles.length > 0 || decodedResults.length > 0 || cameraActive || scanError
  );

  const generatorHref = locale === 'en' ? '/qr/qr-generator' : `/${locale}/qr/qr-generator`;

  return (
    <ToolLayout
      title={t('qrReader.title')}
      description={t('qrReader.description')}
      onBack={onBack}
      backLabel={t('nav.qr')}
      onReset={hasResettableState ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          {detectorSupported === false ? (
            <div
              role="note"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-warning)',
                color: 'var(--color-warning)',
              }}
            >
              <AlertTriangle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p className="leading-snug">
                {t('qrReader.unsupportedBeforeCode')} <strong>BarcodeDetector</strong>{' '}
                {t('qrReader.unsupportedAfterCode')}{' '}
                <a
                  href={generatorHref}
                  className="font-medium underline underline-offset-2"
                >
                  {t('qrReader.generatorLink')}
                </a>
                .
              </p>
            </div>
          ) : (
            <>
              <div
                role="note"
                className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-muted)',
                }}
              >
                <Info
                  size={15}
                  strokeWidth={1.75}
                  className="mt-0.5 shrink-0"
                  style={{ color: 'var(--color-accent)' }}
                  aria-hidden="true"
                />
                <p className="leading-snug">
                  {t('qrReader.infoNote')}{' '}
                  <a
                    href={generatorHref}
                    className="font-medium underline underline-offset-2"
                    style={{ color: 'var(--color-accent)' }}
                  >
                    {t('qrReader.generatorLink')}
                  </a>
                  .
                </p>
              </div>

              <div className="grid grid-cols-1 gap-[var(--space-4)] md:grid-cols-2">
                <FileDropzone
                  files={scanFiles}
                  onFilesChange={(files) => void handleScanFilesChange(files)}
                  accept="image/*"
                  multiple={false}
                  showFileList={false}
                  label={
                    scanFiles.length > 0
                      ? t('qrReader.dropzone.replace')
                      : t('qrReader.dropzone.choose')
                  }
                  hint={t('qrReader.dropzone.hint')}
                />

                <div
                  className="flex flex-col items-center justify-center gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)] text-center"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <video
                    ref={videoRef}
                    muted
                    playsInline
                    className={
                      cameraActive ? 'max-h-56 w-full rounded-[var(--radius-md)] bg-black object-cover' : 'hidden'
                    }
                  />
                  {!cameraActive && (
                    <Camera size={28} strokeWidth={1.5} style={{ color: 'var(--color-text-muted)' }} aria-hidden="true" />
                  )}
                  <button
                    type="button"
                    onClick={() => (cameraActive ? stopCamera() : void startCamera())}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[var(--radius-md)] border px-[var(--space-5)] text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      backgroundColor: cameraActive ? 'var(--color-bg)' : 'var(--color-accent)',
                      borderColor: cameraActive ? 'var(--color-border)' : 'var(--color-accent)',
                      color: cameraActive ? 'var(--color-text)' : '#ffffff',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    {cameraActive ? (
                      <>
                        <CameraOff size={16} strokeWidth={1.75} aria-hidden="true" />
                        <span>{t('qrReader.camera.stop')}</span>
                      </>
                    ) : (
                      <>
                        <Camera size={16} strokeWidth={1.75} aria-hidden="true" />
                        <span>{t('qrReader.camera.scan')}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </>
          )}

          {scanStatus && (
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {scanStatus}
            </p>
          )}

          {scanError && (
            <div
              role="alert"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-warning)',
                color: 'var(--color-warning)',
              }}
            >
              <AlertTriangle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p className="leading-snug">{scanError}</p>
            </div>
          )}

          {decodedResults.length > 0 && (
            <div className="space-y-[var(--space-2)]">
              <p className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
                {t('qrReader.resultsHeading')}
              </p>
              {decodedResults.map((value, idx) => {
                const safeUrl = getSafeHttpUrl(value);
                const isCopied = copiedIndex === idx;
                return (
                  <div
                    key={`${idx}-${value}`}
                    className="flex flex-col gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:flex-row sm:items-center sm:justify-between"
                    style={{
                      backgroundColor: 'var(--color-surface)',
                      borderColor: 'var(--color-border)',
                    }}
                  >
                    <p
                      className="min-w-0 flex-1 break-all font-mono text-[var(--text-sm)]"
                      style={{ color: 'var(--color-text)' }}
                    >
                      {value}
                    </p>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void handleCopy(value, idx)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium"
                        style={{
                          backgroundColor: 'var(--color-bg)',
                          borderColor: isCopied ? 'var(--color-success)' : 'var(--color-border)',
                          color: isCopied ? 'var(--color-success)' : 'var(--color-text)',
                        }}
                      >
                        {isCopied ? (
                          <>
                            <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                            <span>{t('qrReader.copied')}</span>
                          </>
                        ) : (
                          <>
                            <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                            <span>{t('qrReader.copy')}</span>
                          </>
                        )}
                      </button>
                      {safeUrl && (
                        <a
                          href={safeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-sm)] px-3 text-[var(--text-xs)] font-medium"
                          style={{
                            backgroundColor: 'var(--color-accent)',
                            color: '#ffffff',
                          }}
                        >
                          <span>{t('qrReader.openLink')}</span>
                          <ExternalLink size={13} strokeWidth={1.75} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      }
    />
  );
}

export default QrReaderTool;
