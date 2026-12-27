import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize, getFriendlyErrorMessage, isPasswordRequiredError } from '../../lib';
import { getBaseName } from '../../lib/fileNames';
import {
  extractPdfPages,
  renderPdfPageThumbnails,
  splitPdfByGroups,
  type PdfPageThumbnail,
} from '../../services/pdfService';
import { createZipBlob } from '../../services/zipService';

type OutputMode = 'single' | 'zip';

export interface ExtractPagesToolProps {
  onBack: () => void;
}


export function ExtractPagesTool({ onBack }: ExtractPagesToolProps) {
  const { t, locale } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [thumbnails, setThumbnails] = useState<PdfPageThumbnail[]>([]);
  const [thumbStatus, setThumbStatus] = useState<ProcessingState>('idle');
  const [thumbProgress, setThumbProgress] = useState(0);
  const [thumbMessage, setThumbMessage] = useState('');
  const [selectedPages, setSelectedPages] = useState<Set<number>>(new Set());
  const [outputMode, setOutputMode] = useState<OutputMode>('single');
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');
  const abortRef = useRef<AbortController | null>(null);

  const file = files[0] ?? null;

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setDownloadBlob(null);
    setDownloadName('');
  };

  const loadThumbnails = (target: File, password?: string) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setThumbStatus('processing');
    setThumbProgress(5);
    setThumbMessage(t('extractPages.statusRendering'));
    setPasswordError(null);

    void renderPdfPageThumbnails(target, {
      targetWidth: 220,
      signal: controller.signal,
      password,
      onProgress: (done, total) => {
        const pct = Math.round((done / total) * 100);
        setThumbProgress(pct);
        setThumbMessage(
          t('extractPages.statusRenderingPage')
            .replace('{done}', String(done))
            .replace('{total}', String(total))
        );
      },
    })
      .then((rendered) => {
        if (controller.signal.aborted) return;
        setThumbnails(rendered);
        setNeedsPassword(false);
        setPasswordError(null);
        setPdfPassword(password);
        setThumbStatus('idle');
        setThumbProgress(100);
        setThumbMessage('');
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        const message = getFriendlyErrorMessage(err, locale);
        if (isPasswordRequiredError(err)) {
          setNeedsPassword(true);
          setPasswordError(password ? message : null);
          setPdfPassword(undefined);
          setThumbStatus('idle');
          setThumbProgress(0);
          setThumbMessage('');
        } else {
          setNeedsPassword(false);
          setThumbStatus('error');
          setThumbProgress(0);
          setThumbMessage(message);
        }
      });
  };

  const handleFilesChange = (nextFiles: File[]) => {
    abortRef.current?.abort();
    clearResult();
    setThumbnails([]);
    setSelectedPages(new Set());
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setThumbStatus('idle');
      setThumbProgress(0);
      setThumbMessage('');
      return;
    }

    loadThumbnails(selected[0]);
  };

  const togglePage = (pageNumber: number) => {
    clearResult();
    setSelectedPages((prev) => {
      const next = new Set(prev);
      if (next.has(pageNumber)) {
        next.delete(pageNumber);
      } else {
        next.add(pageNumber);
      }
      return next;
    });
  };

  const selectAll = () => {
    clearResult();
    setSelectedPages(new Set(thumbnails.map((t) => t.pageNumber)));
  };

  const clearSelection = () => {
    clearResult();
    setSelectedPages(new Set());
  };

  const handleExtract = async () => {
    if (!file || selectedPages.size === 0 || status === 'processing') return;

    const sortedPages = Array.from(selectedPages).sort((a, b) => a - b);
    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('extractPages.statusPreparing'));

    try {
      if (outputMode === 'zip' && sortedPages.length > 1) {
        const outputs = await splitPdfByGroups(
          file,
          sortedPages.map((p) => [p]),
          (pct, msg) => {
            setProgress(pct);
            setStatusMessage(msg);
          },
          pdfPassword
        );
        const zipBlob = await createZipBlob(
          outputs.map((entry) => ({ name: entry.name, blob: entry.blob })),
          (pct, msg) => {
            setProgress(pct);
            setStatusMessage(msg);
          }
        );
        setDownloadBlob(zipBlob);
        setDownloadName(`${getBaseName(file.name, { extension: '.pdf', fallback: 'document' })}-pages.zip`);
        setProgress(100);
        setStatusMessage(
          t('extractPages.statusExtractedZip').replace('{count}', String(sortedPages.length))
        );
      } else {
        const output = await extractPdfPages(
          file,
          sortedPages,
          undefined,
          (pct, msg) => {
            setProgress(pct);
            setStatusMessage(msg);
          },
          pdfPassword
        );
        setDownloadBlob(output.blob);
        setDownloadName(output.name);
        setProgress(100);
        setStatusMessage(
          t(
            output.pageCount === 1
              ? 'extractPages.statusExtractedOne'
              : 'extractPages.statusExtractedMany'
          ).replace('{count}', String(output.pageCount))
        );
      }

      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  const handleReset = () => {
    abortRef.current?.abort();
    setFiles([]);
    setThumbnails([]);
    setThumbStatus('idle');
    setThumbProgress(0);
    setThumbMessage('');
    setSelectedPages(new Set());
    setOutputMode('single');
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);
    clearResult();
  };

  const isProcessing = status === 'processing';
  const showZipOutput = outputMode === 'zip' && selectedPages.size > 1;

  return (
    <ToolLayout
      title={t('extractPages.title')}
      description={t('extractPages.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={file || downloadBlob ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? t('extractPages.dropzone.replace') : t('extractPages.dropzone.choose')}
            hint={t('extractPages.dropzone.hint')}
          />

          {thumbStatus !== 'idle' && (
            <ProcessingStatus
              state={thumbStatus}
              progress={thumbStatus === 'processing' ? thumbProgress : undefined}
              message={thumbMessage}
            />
          )}

          {file && needsPassword && (
            <PdfPasswordPrompt
              fileName={file.name}
              error={passwordError}
              busy={thumbStatus === 'processing'}
              note={t('extractPages.passwordNote')}
              onSubmit={(pwd) => loadThumbnails(file, pwd)}
            />
          )}

          {thumbnails.length > 0 && (
            <div className="space-y-[var(--space-3)]">
              <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {t('extractPages.selectedCount')
                    .replace('{selected}', String(selectedPages.size))
                    .replace('{total}', String(thumbnails.length))}
                </p>
                <div className="flex items-center gap-[var(--space-2)]">
                  <button
                    type="button"
                    onClick={selectAll}
                    disabled={isProcessing || selectedPages.size === thumbnails.length}
                    className="min-h-[36px] rounded-[var(--radius-sm)] px-[var(--space-2)] text-[var(--text-xs)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                    style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
                  >
                    {t('extractPages.selectAll')}
                  </button>
                  <button
                    type="button"
                    onClick={clearSelection}
                    disabled={isProcessing || selectedPages.size === 0}
                    className="min-h-[36px] rounded-[var(--radius-sm)] px-[var(--space-2)] text-[var(--text-xs)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                    style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
                  >
                    {t('extractPages.clear')}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-[var(--space-3)] sm:grid-cols-3 md:grid-cols-4">
                {thumbnails.map((thumb) => {
                  const isSelected = selectedPages.has(thumb.pageNumber);
                  return (
                    <button
                      key={thumb.pageNumber}
                      type="button"
                      aria-pressed={isSelected}
                      aria-label={t(
                        isSelected ? 'extractPages.pageAriaSelected' : 'extractPages.pageAria'
                      ).replace('{page}', String(thumb.pageNumber))}
                      disabled={isProcessing}
                      onClick={() => togglePage(thumb.pageNumber)}
                      className="group relative flex flex-col overflow-hidden rounded-[var(--radius-md)] border p-1.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                      style={{
                        backgroundColor: isSelected
                          ? 'var(--color-accent-soft)'
                          : 'var(--color-surface)',
                        borderColor: isSelected ? 'var(--color-accent)' : 'var(--color-border)',
                        outlineColor: 'var(--color-accent)',
                      }}
                    >
                      <div
                        className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-sm)]"
                        style={{ backgroundColor: 'var(--color-bg)' }}
                      >
                        <img
                          src={thumb.thumbnailUrl}
                          alt={t('extractPages.pageLabel').replace('{page}', String(thumb.pageNumber))}
                          className="h-full w-full object-contain"
                          referrerPolicy="no-referrer"
                        />
                        {isSelected && (
                          <span
                            className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full"
                            style={{ backgroundColor: 'var(--color-accent)', color: '#ffffff' }}
                            aria-hidden="true"
                          >
                            <Check size={14} strokeWidth={2.5} />
                          </span>
                        )}
                      </div>
                      <span
                        className="mt-1.5 text-center text-[var(--text-xs)] font-medium tabular-nums"
                        style={{
                          color: isSelected ? 'var(--color-accent)' : 'var(--color-text-muted)',
                        }}
                      >
                        {t('extractPages.pageLabel').replace('{page}', String(thumb.pageNumber))}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      }
      settings={
        thumbnails.length > 0 ? (
          <div className="space-y-[var(--space-2)]">
            <span
              className="block font-medium"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
            >
              {t('extractPages.outputFormatLabel')}
            </span>
            <div
              role="group"
              aria-label={t('extractPages.outputFormatLabel')}
              className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
              style={{ backgroundColor: 'var(--color-bg)' }}
            >
              {([
                { id: 'single', label: t('extractPages.modeSingle') },
                { id: 'zip', label: t('extractPages.modeZip') },
              ] as const).map((option) => {
                const active = outputMode === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    disabled={isProcessing}
                    onClick={() => {
                      setOutputMode(option.id);
                      clearResult();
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
        ) : undefined
      }
      actions={
        thumbnails.length > 0 ? (
          <button
            type="button"
            onClick={handleExtract}
            disabled={selectedPages.size === 0 || isProcessing}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {isProcessing
              ? t('extractPages.actionExtracting')
              : selectedPages.size === 0
                ? t('extractPages.actionSelectFirst')
                : t(
                    selectedPages.size === 1
                      ? 'extractPages.actionExtractOne'
                      : 'extractPages.actionExtractMany'
                  ).replace('{count}', String(selectedPages.size))}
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
                  {downloadName} · {formatFileSize(downloadBlob.size)}
                </p>
                <DownloadButton
                  blob={downloadBlob}
                  filename={downloadName}
                  label={showZipOutput ? t('extractPages.downloadZip') : t('extractPages.downloadPdf')}
                />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default ExtractPagesTool;
