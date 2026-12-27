import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, Check, Copy, Loader2 } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n, type TranslationKey } from '../../i18n';
import { formatFileSize, getFriendlyErrorMessage } from '../../lib';
import {
  FAVICON_HTML_SNIPPET,
  FAVICON_SPECS,
  generateFaviconPack,
  renderFaviconPreview,
  type FaviconFitMode,
  type FaviconOptions,
  type FaviconPackResult,
} from '../../services/faviconService';
import { decodeImageFile } from '../../services/imageService';

export interface ImageFaviconToolProps {
  onBack: () => void;
}

const BG_SWATCHES: Array<{ id: string; labelKey: TranslationKey }> = [
  { id: 'transparent', labelKey: 'favicon.bg.transparent' },
  { id: '#ffffff', labelKey: 'favicon.bg.white' },
  { id: '#0f172a', labelKey: 'favicon.bg.darkSlate' },
  { id: '#000000', labelKey: 'favicon.bg.black' },
];

const FAVICON_SPEC_LABEL_KEYS: Record<number, TranslationKey> = {
  16: 'favicon.spec.16',
  32: 'favicon.spec.32',
  180: 'favicon.spec.180',
  192: 'favicon.spec.192',
  512: 'favicon.spec.512',
};

const CHECKER_BG_STYLE = {
  backgroundImage:
    'linear-gradient(45deg, rgba(148,163,184,0.22) 25%, transparent 25%), linear-gradient(-45deg, rgba(148,163,184,0.22) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(148,163,184,0.22) 75%), linear-gradient(-45deg, transparent 75%, rgba(148,163,184,0.22) 75%)',
  backgroundSize: '12px 12px',
  backgroundPosition: '0 0, 0 6px, 6px -6px, -6px 0',
};

function FaviconPreviewCanvas({
  sourceImage,
  size,
  displaySize,
  options,
  ariaLabel,
}: {
  sourceImage: HTMLImageElement;
  size: number;
  displaySize: number;
  options: FaviconOptions;
  ariaLabel: string;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    renderFaviconPreview(ref.current, sourceImage, size, options);
  }, [sourceImage, size, options]);

  return (
    <canvas
      ref={ref}
      style={{ width: displaySize, height: displaySize }}
      className="block"
      aria-label={ariaLabel}
    />
  );
}

export function ImageFaviconTool({ onBack }: ImageFaviconToolProps) {
  const { locale, t } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [loadedImage, setLoadedImage] = useState<{
    img: HTMLImageElement;
    width: number;
    height: number;
    name: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [fit, setFit] = useState<FaviconFitMode>('contain');
  const [background, setBackground] = useState<string>('transparent');
  const [customColor, setCustomColor] = useState<string>('#ffffff');
  const [paddingPercent, setPaddingPercent] = useState(8);
  const [borderRadiusPercent, setBorderRadiusPercent] = useState(0);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [packResult, setPackResult] = useState<FaviconPackResult | null>(null);
  const [copied, setCopied] = useState(false);

  const cleanupImageRef = useRef<(() => void) | null>(null);
  const resultUrlsRef = useRef<string[]>([]);

  const isProcessing = status === 'processing';

  const options = useMemo<FaviconOptions>(
    () => ({
      fit,
      background,
      paddingPercent: fit === 'contain' ? paddingPercent : 0,
      borderRadiusPercent,
    }),
    [fit, background, paddingPercent, borderRadiusPercent]
  );

  const revokeResultUrls = () => {
    for (const url of resultUrlsRef.current) {
      URL.revokeObjectURL(url);
    }
    resultUrlsRef.current = [];
  };

  useEffect(() => {
    return () => {
      cleanupImageRef.current?.();
      revokeResultUrls();
    };
  }, []);

  const clearResult = () => {
    revokeResultUrls();
    setPackResult(null);
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
  };

  const handleFilesChange = (nextFiles: File[]) => {
    cleanupImageRef.current?.();
    cleanupImageRef.current = null;
    clearResult();
    setLoadedImage(null);
    setLoadError(null);

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setLoading(false);
      return;
    }

    const target = selected[0];
    setLoading(true);
    void decodeImageFile(target)
      .then(({ img, cleanup }) => {
        cleanupImageRef.current = cleanup;
        setLoadedImage({
          img,
          width: img.naturalWidth,
          height: img.naturalHeight,
          name: target.name,
        });
        setLoading(false);
      })
      .catch((err) => {
        setLoadError(getFriendlyErrorMessage(err, locale));
        setLoading(false);
      });
  };

  const handleGenerate = async () => {
    if (!loadedImage || isProcessing) return;
    clearResult();
    setStatus('processing');
    setProgress(10);
    setStatusMessage(t('favicon.statusGenerating'));

    try {
      const output = await generateFaviconPack(loadedImage.img, options, (pct, msg) => {
        setProgress(pct);
        setStatusMessage(msg);
      });
      resultUrlsRef.current = output.icons.map((i) => i.previewUrl);
      setPackResult(output);
      setProgress(100);
      setStatusMessage(t('favicon.statusDone'));
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  const handleCopySnippet = async () => {
    const snippet = packResult?.htmlSnippet ?? FAVICON_HTML_SNIPPET;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback copy for restricted contexts
      const textarea = document.createElement('textarea');
      textarea.value = snippet;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleReset = () => {
    cleanupImageRef.current?.();
    cleanupImageRef.current = null;
    clearResult();
    setFiles([]);
    setLoadedImage(null);
    setLoading(false);
    setLoadError(null);
    setCopied(false);
  };

  return (
    <ToolLayout
      title={t('favicon.title')}
      description={t('favicon.description')}
      onBack={onBack}
      backLabel={t('nav.image')}
      onReset={files.length > 0 || packResult ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="image/png,image/jpeg,image/webp,image/svg+xml,.png,.jpg,.jpeg,.webp,.svg"
            multiple={false}
            disabled={isProcessing}
            label={t('favicon.dropzone.label')}
            hint={t('favicon.dropzone.hint')}
            showFileList={true}
          />

          {loading && (
            <div
              className="flex items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              <Loader2 size={16} className="animate-spin shrink-0" aria-hidden="true" />
              <span>{t('favicon.loadingImage')}</span>
            </div>
          )}

          {loadError && (
            <div
              role="alert"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-error-soft)',
                borderColor: 'var(--color-error)',
                color: 'var(--color-error)',
              }}
            >
              <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{loadError}</span>
            </div>
          )}
        </div>
      }
      settings={
        loadedImage ? (
          <div className="space-y-[var(--space-5)]">
            {/* Options */}
            <div
              className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="grid gap-[var(--space-4)] sm:grid-cols-2">
                <div className="space-y-1.5">
                  <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                    {t('favicon.fitModeLabel')}
                  </span>
                  <div className="flex flex-wrap gap-[var(--space-2)]">
                    {(['contain', 'cover'] as const).map((modeOption) => {
                      const active = fit === modeOption;
                      return (
                        <button
                          key={modeOption}
                          type="button"
                          onClick={() => {
                            setFit(modeOption);
                            clearResult();
                          }}
                          disabled={isProcessing}
                          aria-pressed={active}
                          className="inline-flex min-h-[38px] items-center rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium"
                          style={{
                            backgroundColor: active ? 'var(--color-accent)' : 'var(--color-bg)',
                            borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                            color: active ? '#ffffff' : 'var(--color-text)',
                          }}
                        >
                          {modeOption === 'contain' ? t('favicon.fit.contain') : t('favicon.fit.cover')}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                    {t('favicon.backgroundLabel')}
                  </span>
                  <div className="flex flex-wrap items-center gap-[var(--space-2)]">
                    {BG_SWATCHES.map((swatch) => {
                      const active = background === swatch.id;
                      const swatchLabel = t(swatch.labelKey);
                      return (
                        <button
                          key={swatch.id}
                          type="button"
                          title={swatchLabel}
                          aria-label={swatchLabel}
                          aria-pressed={active}
                          onClick={() => {
                            setBackground(swatch.id);
                            clearResult();
                          }}
                          disabled={isProcessing}
                          className="h-8 w-8 rounded-[var(--radius-sm)] border"
                          style={{
                            ...(swatch.id === 'transparent'
                              ? CHECKER_BG_STYLE
                              : { backgroundColor: swatch.id }),
                            borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                            boxShadow: active ? '0 0 0 2px var(--color-accent)' : undefined,
                          }}
                        />
                      );
                    })}
                    <input
                      type="color"
                      aria-label={t('favicon.bg.customAria')}
                      value={customColor}
                      onChange={(e) => {
                        setCustomColor(e.target.value);
                        setBackground(e.target.value);
                        clearResult();
                      }}
                      disabled={isProcessing}
                      className="h-8 w-10 cursor-pointer rounded-[var(--radius-sm)] border p-0.5"
                      style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-bg)' }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-[var(--space-4)] sm:grid-cols-2">
                {fit === 'contain' && (
                  <div className="space-y-1">
                    <label
                      htmlFor="fav-padding"
                      className="block text-[var(--text-sm)] font-medium"
                      style={{ color: 'var(--color-text)' }}
                    >
                      {t('favicon.paddingLabel')}: <span className="tabular-nums">{paddingPercent}%</span>
                    </label>
                    <input
                      id="fav-padding"
                      type="range"
                      min={0}
                      max={25}
                      step={1}
                      value={paddingPercent}
                      onChange={(e) => {
                        setPaddingPercent(Number(e.target.value));
                        clearResult();
                      }}
                      disabled={isProcessing}
                      className="h-2 w-full cursor-pointer accent-[var(--color-accent)]"
                    />
                  </div>
                )}

                <div className="space-y-1">
                  <label
                    htmlFor="fav-radius"
                    className="block text-[var(--text-sm)] font-medium"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {t('favicon.radiusLabel')}: <span className="tabular-nums">{borderRadiusPercent}%</span>
                  </label>
                  <input
                    id="fav-radius"
                    type="range"
                    min={0}
                    max={50}
                    step={1}
                    value={borderRadiusPercent}
                    onChange={(e) => {
                      setBorderRadiusPercent(Number(e.target.value));
                      clearResult();
                    }}
                    disabled={isProcessing}
                    className="h-2 w-full cursor-pointer accent-[var(--color-accent)]"
                  />
                </div>
              </div>
            </div>

            {/* Live size preview */}
            <div
              className="space-y-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                  {t('favicon.previewTitle')}
                </h2>
                <span className="text-[var(--text-xs)] tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                  {t('favicon.previewSource')
                    .replace('{width}', String(loadedImage.width))
                    .replace('{height}', String(loadedImage.height))}
                </span>
              </div>

              <div className="flex flex-wrap items-end gap-[var(--space-4)]">
                {FAVICON_SPECS.map((spec) => {
                  const displaySize = spec.size >= 180 ? (spec.size === 512 ? 96 : spec.size === 192 ? 72 : 64) : spec.size === 32 ? 32 : 16;
                  return (
                    <div key={spec.filename} className="flex flex-col items-center gap-1.5">
                      <div
                        className="flex items-center justify-center overflow-hidden rounded-[var(--radius-sm)] border p-1.5"
                        style={{
                          ...CHECKER_BG_STYLE,
                          borderColor: 'var(--color-border)',
                        }}
                      >
                        <FaviconPreviewCanvas
                          sourceImage={loadedImage.img}
                          size={spec.size}
                          displaySize={displaySize}
                          options={options}
                          ariaLabel={t('favicon.previewCanvasAria').replaceAll('{size}', String(spec.size))}
                        />
                      </div>
                      <span className="text-[var(--text-xs)] tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                        {spec.size}×{spec.size}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Tiny browser tab preview */}
              <div className="pt-1">
                <span className="mb-1.5 block text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  {t('favicon.tabPreviewLabel')}
                </span>
                <div
                  className="inline-flex items-center gap-2 rounded-t-[var(--radius-md)] border border-b-0 px-3 py-2 text-[var(--text-xs)]"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  <FaviconPreviewCanvas
                    sourceImage={loadedImage.img}
                    size={16}
                    displaySize={16}
                    options={options}
                    ariaLabel={t('favicon.previewCanvasAria').replaceAll('{size}', '16')}
                  />
                  <span className="max-w-[160px] truncate font-medium">{t('favicon.tabSampleTitle')}</span>
                </div>
              </div>
            </div>

            {/* HTML snippet */}
            <div
              className="space-y-[var(--space-2)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                  {t('favicon.htmlSnippetTitle')}
                </span>
                <button
                  type="button"
                  onClick={() => void handleCopySnippet()}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-medium"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: copied ? 'var(--color-success)' : 'var(--color-text)',
                  }}
                >
                  {copied ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>{t('favicon.copied')}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>{t('favicon.copyHtml')}</span>
                    </>
                  )}
                </button>
              </div>
              <pre
                className="overflow-x-auto rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)] leading-relaxed"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              >
                <code>{FAVICON_HTML_SNIPPET}</code>
              </pre>
            </div>
          </div>
        ) : null
      }
      actions={
        loadedImage ? (
          <button
            type="button"
            onClick={() => void handleGenerate()}
            disabled={isProcessing}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-5)] py-[var(--space-2)] font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              fontSize: 'var(--text-sm)',
            }}
          >
            {isProcessing ? (
              <>
                <Loader2 size={18} className="animate-spin shrink-0" aria-hidden="true" />
                <span>{t('favicon.actionGenerating')}</span>
              </>
            ) : (
              <span>{t('favicon.actionGenerate')}</span>
            )}
          </button>
        ) : null
      }
      result={
        <>
          <ProcessingStatus state={status} progress={progress} message={statusMessage} />
          {packResult && status === 'success' && (
            <div className="mt-[var(--space-4)] space-y-[var(--space-3)]">
              <div
                className="flex flex-col gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:flex-row sm:items-center sm:justify-between"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <div className="text-[var(--text-sm)]">
                  <p className="font-medium" style={{ color: 'var(--color-text)' }}>
                    {packResult.zipName}
                  </p>
                  <p className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                    {t('favicon.zipSubtitle')} · {formatFileSize(packResult.zipBlob.size)}
                  </p>
                </div>
                <DownloadButton
                  blob={packResult.zipBlob}
                  filename={packResult.zipName}
                  label={t('favicon.downloadZip')}
                  showSize={true}
                />
              </div>

              <ul className="space-y-[var(--space-2)]">
                {packResult.icons.map((icon) => {
                  const specLabelKey = FAVICON_SPEC_LABEL_KEYS[icon.size];
                  const localizedLabel = specLabelKey ? t(specLabelKey) : icon.label;
                  return (
                    <li
                      key={icon.filename}
                      className="flex flex-col gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between"
                      style={{
                        backgroundColor: 'var(--color-surface)',
                        borderColor: 'var(--color-border)',
                      }}
                    >
                      <div className="flex items-center gap-[var(--space-3)] min-w-0">
                        <img
                          src={icon.previewUrl}
                          alt={localizedLabel}
                          className="h-9 w-9 shrink-0 rounded-[var(--radius-sm)] border object-contain p-0.5"
                          style={{
                            ...CHECKER_BG_STYLE,
                            borderColor: 'var(--color-border)',
                          }}
                        />
                        <div className="min-w-0 text-[var(--text-sm)]">
                          <p className="truncate font-medium" style={{ color: 'var(--color-text)' }}>
                            {icon.filename}
                          </p>
                          <p className="tabular-nums text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                            {localizedLabel} · {formatFileSize(icon.blob.size)}
                          </p>
                        </div>
                      </div>
                      <DownloadButton
                        blob={icon.blob}
                        filename={icon.filename}
                        label={t('favicon.downloadIcon')}
                        variant="secondary"
                      />
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </>
      }
    />
  );
}

export default ImageFaviconTool;
