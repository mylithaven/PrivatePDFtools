import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { checkMegapixelLimit, formatFileSize, getFriendlyErrorMessage } from '../../lib';
import {
  getImageDimensions,
  type CompressImageFormat,
  type CompressedImageResult,
} from '../../services/imageService';
import { runCompressInWorker } from '../../services/imageWorkerClient';
import { createZipBlob } from '../../services/zipService';

interface CompressItem {
  id: string;
  file: File;
  previewUrl: string;
  width: number | null;
  height: number | null;
  result: CompressedImageResult | null;
}

export interface ImageCompressToolProps {
  onBack: () => void;
}

export function ImageCompressTool({ onBack }: ImageCompressToolProps) {
  const { t } = useI18n();
  const [items, setItems] = useState<CompressItem[]>([]);
  const [format, setFormat] = useState<CompressImageFormat>('image/jpeg');
  const [mode, setMode] = useState<'quality' | 'target'>('quality');
  const [quality, setQuality] = useState<number>(78);
  const [targetValue, setTargetValue] = useState<string>('200');
  const [targetUnit, setTargetUnit] = useState<'kb' | 'mb'>('kb');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');
  const [isZipOutput, setIsZipOutput] = useState(false);

  const idCounter = useRef(0);
  const itemsRef = useRef<CompressItem[]>([]);
  itemsRef.current = items;

  useEffect(() => {
    return () => {
      for (const item of itemsRef.current) {
        URL.revokeObjectURL(item.previewUrl);
      }
    };
  }, []);

  const clearResults = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setDownloadBlob(null);
    setDownloadName('');
    setIsZipOutput(false);
    setItems((prev) => prev.map((item) => (item.result ? { ...item, result: null } : item)));
  };

  const handleFilesChange = (nextFiles: File[]) => {
    const existing = new Set(items.map((i) => i.file));
    const added = nextFiles.filter((f) => !existing.has(f));
    if (added.length === 0) return;

    clearResults();

    const newItems: CompressItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `cmp-${idCounter.current}`,
        file,
        previewUrl: URL.createObjectURL(file),
        width: null,
        height: null,
        result: null,
      };
    });

    setItems((prev) => [...prev, ...newItems]);

    for (const item of newItems) {
      void getImageDimensions(item.file)
        .then(({ width, height }) => {
          setItems((prev) =>
            prev.map((curr) => (curr.id === item.id ? { ...curr, width, height } : curr))
          );
        })
        .catch(() => {
          // Dimensions remain null if preview decode fails
        });
    }
  };

  const removeItem = (id: string) => {
    clearResults();
    setItems((prev) => {
      const target = prev.find((i) => i.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((i) => i.id !== id);
    });
  };

  const handleCompress = async () => {
    if (items.length === 0 || status === 'processing') return;

    clearResults();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('imageCompress.statusPreparing'));

    try {
      const numericTarget = Number(targetValue);
      const targetSizeBytes =
        mode === 'target' && Number.isFinite(numericTarget) && numericTarget > 0
          ? Math.round(numericTarget * (targetUnit === 'mb' ? 1024 * 1024 : 1024))
          : undefined;

      const results = await runCompressInWorker(
        items.map((i) => i.file),
        { format, quality: quality / 100, targetSizeBytes },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );

      setItems((prev) =>
        prev.map((item, idx) => ({
          ...item,
          width: results[idx]?.width ?? item.width,
          height: results[idx]?.height ?? item.height,
          result: results[idx] ?? null,
        }))
      );

      if (results.length === 1) {
        setDownloadBlob(results[0].blob);
        setDownloadName(results[0].name);
        setIsZipOutput(false);
        setProgress(100);
        setStatusMessage(t('imageCompress.statusReady'));
      } else {
        const zipBlob = await createZipBlob(
          results.map((r) => ({ name: r.name, blob: r.blob })),
          (pct, msg) => {
            setProgress(pct);
            setStatusMessage(msg);
          }
        );
        const extLabel = format === 'image/webp' ? 'webp' : 'jpg';
        setDownloadBlob(zipBlob);
        setDownloadName(`compressed-images-${extLabel}.zip`);
        setIsZipOutput(true);
        setProgress(100);
        setStatusMessage(
          `${t('imageCompress.statusZipPrefix')} ${results.length} ${t('imageCompress.statusZipSuffix')}`
        );
      }

      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    }
  };

  const handleReset = () => {
    for (const item of items) {
      URL.revokeObjectURL(item.previewUrl);
    }
    setItems([]);
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setDownloadBlob(null);
    setDownloadName('');
    setIsZipOutput(false);
  };

  const isProcessing = status === 'processing';
  const hasAllResults = items.length > 0 && items.every((i) => i.result !== null);
  const totalOriginal = items.reduce((sum, i) => sum + i.file.size, 0);
  const totalCompressed = items.reduce((sum, i) => sum + (i.result?.newSize ?? 0), 0);
  const totalSavedPercent =
    hasAllResults && totalOriginal > 0
      ? Math.round(((totalOriginal - totalCompressed) / totalOriginal) * 100)
      : 0;

  return (
    <ToolLayout
      title={t('imageCompress.title')}
      description={t('imageCompress.description')}
      onBack={onBack}
      backLabel={t('nav.image')}
      onReset={items.length > 0 || downloadBlob ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={items.map((i) => i.file)}
            onFilesChange={handleFilesChange}
            accept="image/*"
            multiple
            disabled={isProcessing}
            showFileList={false}
            label={t('imageCompress.dropzone.label')}
            hint={t('imageCompress.dropzone.hint')}
          />

          {items.length > 0 && (
            <ul
              className="divide-y overflow-hidden rounded-[var(--radius-lg)] border"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              {items.map((item) => {
                const res = item.result;
                return (
                  <li
                    key={item.id}
                    className="flex items-center gap-[var(--space-3)] p-[var(--space-3)]"
                    style={{ borderColor: 'var(--color-border)' }}
                  >
                    <div
                      className="h-14 w-14 shrink-0 overflow-hidden rounded-[var(--radius-sm)] border"
                      style={{
                        backgroundColor: 'var(--color-bg)',
                        borderColor: 'var(--color-border)',
                      }}
                    >
                      <img
                        src={item.previewUrl}
                        alt={item.file.name}
                        className="h-full w-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p
                        className="truncate font-medium"
                        style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                      >
                        {item.file.name}
                      </p>

                      {res ? (
                        <>
                        <p
                          className="mt-0.5 tabular-nums leading-snug"
                          style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                        >
                          {formatFileSize(res.originalSize)} → {formatFileSize(res.newSize)}
                          {' · '}
                          <span
                            className="font-medium"
                            style={{
                              color: res.savedPercent >= 0 ? 'var(--color-success)' : 'var(--color-error)',
                            }}
                          >
                            {res.savedPercent >= 0
                              ? `${res.savedPercent}% ${t('imageCompress.savedSuffix')}`
                              : `${Math.abs(res.savedPercent)}% ${t('imageCompress.largerSuffix')}`}
                          </span>
                          {' · '}
                          {res.width}×{res.height}
                          {res.usedQuality !== undefined && mode === 'target' && (
                            <>
                              {' · '}
                              q={Math.round(res.usedQuality * 100)}%
                            </>
                          )}
                        </p>
                        {res.targetMet === false && (
                          <p
                            className="mt-1 flex items-center gap-1 text-[var(--text-xs)]"
                            style={{ color: 'var(--color-warning)' }}
                          >
                            <AlertTriangle size={13} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                            <span>
                              {t('imageCompress.targetNotMetPrefix')} ({formatFileSize(res.newSize)}).{' '}
                              {t('imageCompress.targetNotMetSuffix')}
                            </span>
                          </p>
                        )}
                      </>
                      ) : (
                        <p
                          className="mt-0.5 tabular-nums"
                          style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                        >
                          {formatFileSize(item.file.size)}
                          {item.width && item.height && (
                            <>
                              {' · '}
                              {item.width}×{item.height}
                            </>
                          )}
                        </p>
                      )}
                      {item.width && item.height && checkMegapixelLimit(item.width, item.height) && (
                        <p
                          className="mt-1 flex items-center gap-1 text-[var(--text-xs)]"
                          style={{ color: 'var(--color-warning)' }}
                        >
                          <AlertTriangle size={13} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                          <span>{checkMegapixelLimit(item.width, item.height)?.message}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      disabled={isProcessing}
                      aria-label={`${t('imageCompress.removePrefix')} ${item.file.name}`}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-30"
                      style={{
                        color: 'var(--color-text-muted)',
                        outlineColor: 'var(--color-accent)',
                      }}
                    >
                      <X size={17} strokeWidth={1.75} aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      }
      settings={
        items.length > 0 ? (
          <div className="space-y-[var(--space-4)]">
            <div className="space-y-[var(--space-2)]">
              <span
                className="block font-medium"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                {t('imageCompress.outputFormatLabel')}
              </span>
              <div
                role="group"
                aria-label={t('imageCompress.outputFormatLabel')}
                className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
                style={{ backgroundColor: 'var(--color-bg)' }}
              >
                {([
                  { id: 'image/jpeg', label: 'JPG' },
                  { id: 'image/webp', label: 'WebP' },
                ] as const).map((option) => {
                  const active = format === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      disabled={isProcessing}
                      onClick={() => {
                        setFormat(option.id);
                        clearResults();
                      }}
                      className="min-h-[40px] rounded-[var(--radius-sm)] px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                      style={{
                        backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                        color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                        boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                        outlineColor: 'var(--color-accent)',
                      }}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-[var(--space-2)]">
              <span
                className="block font-medium"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                {t('imageCompress.compressionModeLabel')}
              </span>
              <div
                role="group"
                aria-label={t('imageCompress.compressionModeLabel')}
                className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
                style={{ backgroundColor: 'var(--color-bg)' }}
              >
                {([
                  { id: 'quality', label: t('imageCompress.modeQuality') },
                  { id: 'target', label: t('imageCompress.modeTarget') },
                ] as const).map((option) => {
                  const active = mode === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      disabled={isProcessing}
                      onClick={() => {
                        setMode(option.id);
                        clearResults();
                      }}
                      className="min-h-[40px] rounded-[var(--radius-sm)] px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                      style={{
                        backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                        color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                        boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                        outlineColor: 'var(--color-accent)',
                      }}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {mode === 'quality' ? (
              <div className="space-y-[var(--space-2)]">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="compress-quality"
                    className="font-medium"
                    style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                  >
                    {t('imageCompress.qualityLabel')}
                  </label>
                  <span
                    className="font-medium tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    {quality}%
                  </span>
                </div>
                <input
                  id="compress-quality"
                  type="range"
                  min={10}
                  max={100}
                  step={2}
                  value={quality}
                  disabled={isProcessing}
                  onChange={(e) => {
                    setQuality(Number(e.target.value));
                    clearResults();
                  }}
                  className="w-full accent-[var(--color-accent)]"
                />
                <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  {t('imageCompress.qualityHint')}
                </p>
              </div>
            ) : (
              <div className="space-y-[var(--space-2)]">
                <label
                  htmlFor="compress-target"
                  className="block font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {t('imageCompress.targetLabel')}
                </label>
                <div className="flex gap-[var(--space-2)]">
                  <input
                    id="compress-target"
                    type="number"
                    min={1}
                    step="any"
                    inputMode="decimal"
                    value={targetValue}
                    disabled={isProcessing}
                    onChange={(e) => {
                      setTargetValue(e.target.value);
                      clearResults();
                    }}
                    placeholder="200"
                    className="min-h-[44px] min-w-0 flex-1 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  />
                  <div
                    role="group"
                    aria-label={t('imageCompress.sizeUnitAriaLabel')}
                    className="grid shrink-0 grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
                    style={{ backgroundColor: 'var(--color-bg)' }}
                  >
                    {(['kb', 'mb'] as const).map((unit) => {
                      const active = targetUnit === unit;
                      return (
                        <button
                          key={unit}
                          type="button"
                          aria-pressed={active}
                          disabled={isProcessing}
                          onClick={() => {
                            setTargetUnit(unit);
                            clearResults();
                          }}
                          className="min-h-[36px] rounded-[var(--radius-sm)] px-3 text-[var(--text-xs)] font-semibold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                          style={{
                            backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                            color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                            boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                            outlineColor: 'var(--color-accent)',
                          }}
                        >
                          {unit}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  {t('imageCompress.targetHint')}
                </p>
              </div>
            )}
          </div>
        ) : undefined
      }
      actions={
        items.length > 0 ? (
          <button
            type="button"
            onClick={handleCompress}
            disabled={
              isProcessing ||
              (mode === 'target' && (!Number.isFinite(Number(targetValue)) || Number(targetValue) <= 0))
            }
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {isProcessing
              ? t('imageCompress.actionCompressing')
              : items.length === 1
                ? t('imageCompress.actionCompressOne')
                : `${t('imageCompress.actionCompressManyPrefix')} ${items.length} ${t('imageCompress.actionCompressManySuffix')}`}
          </button>
        ) : undefined
      }
      result={
        status !== 'idle' || downloadBlob ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {downloadBlob && status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {formatFileSize(totalOriginal)} → {formatFileSize(totalCompressed)}
                  {' · '}
                  <span
                    className="font-medium"
                    style={{
                      color: totalSavedPercent >= 0 ? 'var(--color-success)' : 'var(--color-error)',
                    }}
                  >
                    {totalSavedPercent >= 0
                      ? `${totalSavedPercent}% ${t('imageCompress.savedSuffix')}`
                      : `${Math.abs(totalSavedPercent)}% ${t('imageCompress.largerSuffix')}`}
                  </span>
                </p>
                <DownloadButton
                  blob={downloadBlob}
                  filename={downloadName}
                  label={isZipOutput ? t('imageCompress.downloadZip') : t('imageCompress.downloadImage')}
                />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default ImageCompressTool;
