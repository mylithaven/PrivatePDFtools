import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Camera,
  CameraOff,
  Check,
  Copy,
  ExternalLink,
  Info,
  QrCode,
  ScanLine,
} from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';

export interface QrCodeToolProps {
  onBack: () => void;
}

type ToolMode = 'generate' | 'read';
type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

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

export function QrCodeTool({ onBack }: QrCodeToolProps) {
  const [mode, setMode] = useState<ToolMode>('generate');

  // Generator state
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

  // Reader state
  const [detectorSupported, setDetectorSupported] = useState<boolean | null>(null);
  const [scanFiles, setScanFiles] = useState<File[]>([]);
  const [scanError, setScanError] = useState<string | null>(null);
  const [scanStatus, setScanStatus] = useState<string | null>(null);
  const [decodedResults, setDecodedResults] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Camera scanner state
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastScanRef = useRef(0);

  // Check BarcodeDetector support once on mount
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

  // Stop camera cleanly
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

  useEffect(() => {
    if (mode !== 'read' && cameraActive) {
      stopCamera();
    }
  }, [mode, cameraActive, stopCamera]);

  // Generate QR code locally when input/options change
  useEffect(() => {
    if (mode !== 'generate') return;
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
          const opts = {
            width: size,
            margin: marginModules,
            errorCorrectionLevel: ecLevel,
            color: {
              dark: fgColor,
              light: bgColor,
            },
          };
          await QRCode.toCanvas(canvasRef.current, trimmed, opts);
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
  }, [mode, inputText, size, ecLevel, marginModules, fgColor, bgColor]);

  const downloadFilename = useMemo(() => {
    const clean = filename.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
    if (!clean) return 'qr-code.png';
    return clean.toLowerCase().endsWith('.png') ? clean : `${clean}.png`;
  }, [filename]);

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
      setScanError('Your browser does not support built-in QR code detection (BarcodeDetector).');
      return;
    }

    setScanStatus('Scanning image…');
    try {
      const bitmap = await createImageBitmap(selected[0]);
      try {
        const detector = new ctor({ formats: ['qr_code'] });
        const found = await detector.detect(bitmap);
        const values = Array.from(
          new Set(found.map((item) => item.rawValue.trim()).filter(Boolean))
        );
        if (values.length === 0) {
          setScanError('No QR code was found in this image. Try a clearer, well-lit image.');
        } else {
          setDecodedResults(values);
        }
      } finally {
        bitmap.close();
      }
    } catch {
      setScanError('Could not scan this image. Please try a JPG, PNG, or WebP photo.');
    } finally {
      setScanStatus(null);
    }
  };

  const startCamera = async () => {
    const ctor = getBarcodeDetectorCtor();
    if (!ctor) {
      setScanError('Your browser does not support built-in QR code detection (BarcodeDetector).');
      return;
    }
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
      setScanError('Camera access is not available in this browser or context.');
      return;
    }

    setScanError(null);
    setDecodedResults([]);
    setCopiedIndex(null);
    setScanStatus('Starting camera…');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      setScanStatus('Point your camera at a QR code…');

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
              setScanStatus('QR code detected.');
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
      setScanError('Could not access the camera. Allow camera permission or upload an image instead.');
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
    if (mode === 'generate') {
      setInputText('');
      setSize(512);
      setEcLevel('M');
      setMarginModules(2);
      setFgColor('#111827');
      setBgColor('#ffffff');
      setFilename('qr-code');
      setQrBlob(null);
      setQrError(null);
    } else {
      setScanFiles([]);
      setScanError(null);
      setScanStatus(null);
      setDecodedResults([]);
      setCopiedIndex(null);
    }
  };

  const hasResettableState =
    mode === 'generate'
      ? Boolean(inputText || qrBlob)
      : Boolean(scanFiles.length > 0 || decodedResults.length > 0 || cameraActive || scanError);

  return (
    <ToolLayout
      title="QR Code Generator & Reader"
      description="Create downloadable PNG QR codes from any text or URL, or read QR codes from an image or your camera—all locally in your browser."
      onBack={onBack}
      backLabel="Utilities"
      onReset={hasResettableState ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          {/* Mode toggle */}
          <div
            role="tablist"
            aria-label="QR code tool mode"
            className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1 sm:max-w-sm"
            style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'generate'}
              onClick={() => setMode('generate')}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[var(--radius-sm)] px-3 text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: mode === 'generate' ? 'var(--color-accent-soft)' : 'transparent',
                color: mode === 'generate' ? 'var(--color-accent)' : 'var(--color-text-muted)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              <QrCode size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Generate</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'read'}
              onClick={() => setMode('read')}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[var(--radius-sm)] px-3 text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: mode === 'read' ? 'var(--color-accent-soft)' : 'transparent',
                color: mode === 'read' ? 'var(--color-accent)' : 'var(--color-text-muted)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              <ScanLine size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Read / Scan</span>
            </button>
          </div>

          {mode === 'generate' ? (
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
                    Generated right inside your browser—nothing is sent to any server.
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

                  <label className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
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

                  <label className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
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

              <div className="flex flex-col items-center justify-center gap-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-5)] md:col-span-5" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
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
                    <div className="flex flex-col items-center gap-2 p-4 text-center text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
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
          ) : (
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
                    This browser does not support the built-in <strong>BarcodeDetector</strong> API for local QR scanning. Try Chrome, Edge, or a supported mobile browser—or use the Generate tab here, which works everywhere.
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
                      Scans QR codes locally using your browser’s built-in BarcodeDetector. Camera frames and uploaded images never leave your device.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-[var(--space-4)] md:grid-cols-2">
                    <FileDropzone
                      files={scanFiles}
                      onFilesChange={(files) => void handleScanFilesChange(files)}
                      accept="image/*"
                      multiple={false}
                      showFileList={false}
                      label={scanFiles.length > 0 ? 'Scan another image' : 'Upload an image with a QR code'}
                      hint="Tap to browse or drop a JPG, PNG, or WebP screenshot"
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
                        className={cameraActive ? 'max-h-56 w-full rounded-[var(--radius-md)] bg-black object-cover' : 'hidden'}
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
                            <span>Stop camera</span>
                          </>
                        ) : (
                          <>
                            <Camera size={16} strokeWidth={1.75} aria-hidden="true" />
                            <span>Scan with camera</span>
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
                    Decoded QR content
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
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                                <span>Copy</span>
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
                              <span>Open link</span>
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
          )}
        </div>
      }
    />
  );
}

export default QrCodeTool;
