import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertTriangle, Camera, CameraOff, Info } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { QrCameraResults } from './qrReader/QrCameraResults';
import { QrImageResultsList } from './qrReader/QrImageResultsList';
import { getBarcodeDetectorCtor, useQrBatchScanner } from './qrReader/useQrBatchScanner';

export interface QrReaderToolProps {
  onBack: () => void;
}

export function QrReaderTool({ onBack }: QrReaderToolProps) {
  const { t, locale } = useI18n();
  const [detectorSupported, setDetectorSupported] = useState<boolean | null>(null);
  const [scanError, setScanError] = useState<string | null>(null);
  const [scanStatus, setScanStatus] = useState<string | null>(null);
  const [cameraResults, setCameraResults] = useState<string[]>([]);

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

  const handleBeforeImageScan = useCallback(() => {
    stopCamera();
    setCameraResults([]);
    setScanError(null);
    setScanStatus(null);
  }, [stopCamera]);

  const batch = useQrBatchScanner(handleBeforeImageScan);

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

    batch.cancelScan();
    setScanError(null);
    setCameraResults([]);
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
              setCameraResults(values);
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

  const handleReset = () => {
    stopCamera();
    batch.resetBatch();
    setScanError(null);
    setScanStatus(null);
    setCameraResults([]);
  };

  const activeError = scanError ?? batch.unsupportedError;
  const hasResettableState = Boolean(
    batch.scanFiles.length > 0 || cameraResults.length > 0 || cameraActive || activeError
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
                <a href={generatorHref} className="font-medium underline underline-offset-2">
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
                  files={batch.scanFiles}
                  onFilesChange={batch.startBatchScan}
                  accept="image/*"
                  multiple
                  showFileList={false}
                  label={t('qrReader.dropzone.chooseMultiple')}
                  hint={t('qrReader.dropzone.hintMultiple')}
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
                      cameraActive
                        ? 'max-h-56 w-full rounded-[var(--radius-md)] bg-black object-cover'
                        : 'hidden'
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

          {activeError && (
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
              <p className="leading-snug">{activeError}</p>
            </div>
          )}

          <QrImageResultsList
            rows={batch.rows}
            foundCount={batch.foundCount}
            hasFinishedRows={batch.exportRows.length > 0}
            isScanning={batch.isScanning}
            cancelled={batch.cancelled}
            progressDone={batch.progressDone}
            progressTotal={batch.progressTotal}
            txtContent={batch.txtContent}
            txtBlob={batch.txtBlob}
            csvBlob={batch.csvBlob}
            onCancel={batch.cancelScan}
            onRemoveAt={batch.removeRowAt}
          />

          <QrCameraResults values={cameraResults} />
        </div>
      }
    />
  );
}

export default QrReaderTool;
