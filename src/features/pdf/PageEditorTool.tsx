import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowLeftRight,
  Copy,
  RotateCcw,
  RotateCw,
  Trash2,
} from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize, getFriendlyErrorMessage, isPasswordRequiredError } from '../../lib';
import { getBaseName } from '../../lib/fileNames';
import { applyPdfPageEdits, renderPdfPageThumbnails } from '../../services/pdfService';

interface EditablePage {
  id: string;
  sourcePageNumber: number;
  thumbnailUrl: string;
  rotation: number;
}

export interface PageEditorToolProps {
  onBack: () => void;
}

function normalizeRotation(angle: number): number {
  return ((angle % 360) + 360) % 360;
}


export function PageEditorTool({ onBack }: PageEditorToolProps) {
  const { t, locale } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [originalPages, setOriginalPages] = useState<EditablePage[]>([]);
  const [pages, setPages] = useState<EditablePage[]>([]);
  const [thumbStatus, setThumbStatus] = useState<ProcessingState>('idle');
  const [thumbProgress, setThumbProgress] = useState(0);
  const [thumbMessage, setThumbMessage] = useState('');
  const [outputName, setOutputName] = useState('');
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');
  const [resultPages, setResultPages] = useState(0);

  const idCounter = useRef(0);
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
    setResultPages(0);
  };

  const loadThumbnails = (target: File, password?: string) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setThumbStatus('processing');
    setThumbProgress(5);
    setThumbMessage(t('pageEditor.renderingThumbnails'));
    setPasswordError(null);

    void renderPdfPageThumbnails(target, {
      targetWidth: 220,
      signal: controller.signal,
      password,
      onProgress: (done, total) => {
        setThumbProgress(Math.round((done / total) * 100));
        setThumbMessage(
          t('pageEditor.renderingProgress')
            .replace('{done}', String(done))
            .replace('{total}', String(total))
        );
      },
    })
      .then((rendered) => {
        if (controller.signal.aborted) return;
        const editable: EditablePage[] = rendered.map((thumb) => {
          idCounter.current += 1;
          return {
            id: `page-${idCounter.current}`,
            sourcePageNumber: thumb.pageNumber,
            thumbnailUrl: thumb.thumbnailUrl,
            rotation: 0,
          };
        });
        setOriginalPages(editable);
        setPages(editable);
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
    setOriginalPages([]);
    setPages([]);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setOutputName('');
      setThumbStatus('idle');
      setThumbProgress(0);
      setThumbMessage('');
      return;
    }

    setOutputName(`${getBaseName(selected[0].name, { extension: '.pdf', fallback: 'document' })}-edited`);
    loadThumbnails(selected[0]);
  };

  const movePage = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= pages.length || fromIndex === toIndex) return;
    clearResult();
    setPages((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  };

  const rotatePage = (id: string, delta: number) => {
    clearResult();
    setPages((prev) =>
      prev.map((p) => (p.id === id ? { ...p, rotation: normalizeRotation(p.rotation + delta) } : p))
    );
  };

  const rotateAll = (delta: number) => {
    if (pages.length === 0) return;
    clearResult();
    setPages((prev) =>
      prev.map((p) => ({ ...p, rotation: normalizeRotation(p.rotation + delta) }))
    );
  };

  const duplicatePage = (index: number) => {
    clearResult();
    setPages((prev) => {
      const target = prev[index];
      if (!target) return prev;
      idCounter.current += 1;
      const copy: EditablePage = {
        ...target,
        id: `page-${idCounter.current}`,
      };
      const next = [...prev];
      next.splice(index + 1, 0, copy);
      return next;
    });
  };

  const deletePage = (id: string) => {
    clearResult();
    setPages((prev) => prev.filter((p) => p.id !== id));
  };

  const reverseOrder = () => {
    if (pages.length < 2) return;
    clearResult();
    setPages((prev) => [...prev].reverse());
  };

  const restoreOriginal = () => {
    clearResult();
    setPages(
      originalPages.map((p) => {
        idCounter.current += 1;
        return { ...p, id: `page-${idCounter.current}`, rotation: 0 };
      })
    );
  };

  const handleSave = async () => {
    if (!file || pages.length === 0 || status === 'processing') return;

    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('pageEditor.preparingPages'));

    try {
      const output = await applyPdfPageEdits(
        file,
        pages.map((p) => ({ sourcePageNumber: p.sourcePageNumber, rotation: p.rotation })),
        outputName,
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        },
        pdfPassword
      );
      setDownloadBlob(output.blob);
      setDownloadName(output.name);
      setResultPages(output.pageCount);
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
    setOriginalPages([]);
    setPages([]);
    setThumbStatus('idle');
    setThumbProgress(0);
    setThumbMessage('');
    setOutputName('');
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);
    clearResult();
  };

  const isProcessing = status === 'processing';
  const hasLoadedPages = originalPages.length > 0;

  return (
    <ToolLayout
      title={t('pageEditor.title')}
      description={t('pageEditor.description')}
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
            label={file ? t('pageEditor.dropzone.replace') : t('pageEditor.dropzone.choose')}
            hint={t('pageEditor.dropzone.hint')}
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
              note={t('pageEditor.passwordNote')}
              onSubmit={(pwd) => loadThumbnails(file, pwd)}
            />
          )}

          {hasLoadedPages && (
            <div className="space-y-[var(--space-3)]">
              {/* Bulk actions toolbar */}
              <div
                className="flex flex-wrap items-center justify-between gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-2)]"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <span
                  className="px-1.5 tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {(pages.length === 1
                    ? t('pageEditor.pageCountOne')
                    : t('pageEditor.pageCountMany')
                  ).replace('{count}', String(pages.length))}
                </span>
                <div className="flex flex-wrap items-center gap-1">
                  <button
                    type="button"
                    onClick={() => rotateAll(-90)}
                    disabled={isProcessing || pages.length === 0}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                    style={{ color: 'var(--color-text)', outlineColor: 'var(--color-accent)' }}
                  >
                    <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span className="whitespace-nowrap">{t('pageEditor.rotateAllLeft')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => rotateAll(90)}
                    disabled={isProcessing || pages.length === 0}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                    style={{ color: 'var(--color-text)', outlineColor: 'var(--color-accent)' }}
                  >
                    <RotateCw size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span className="whitespace-nowrap">{t('pageEditor.rotateAllRight')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={reverseOrder}
                    disabled={isProcessing || pages.length < 2}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                    style={{ color: 'var(--color-text)', outlineColor: 'var(--color-accent)' }}
                  >
                    <ArrowLeftRight size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span className="whitespace-nowrap">{t('pageEditor.reverse')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={restoreOriginal}
                    disabled={isProcessing}
                    className="inline-flex min-h-[40px] items-center rounded-[var(--radius-sm)] px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                    style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
                  >
                    <span className="whitespace-nowrap">{t('pageEditor.restore')}</span>
                  </button>
                </div>
              </div>

              {pages.length === 0 ? (
                <div
                  className="rounded-[var(--radius-lg)] border p-[var(--space-6)] text-center"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
                    {t('pageEditor.allDeleted')}
                  </p>
                  <button
                    type="button"
                    onClick={restoreOriginal}
                    className="mt-[var(--space-3)] inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] px-[var(--space-4)] text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      backgroundColor: 'var(--color-accent-soft)',
                      color: 'var(--color-accent)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    {t('pageEditor.restoreOriginal')}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2 md:grid-cols-3">
                  {pages.map((page, index) => (
                    <div
                      key={page.id}
                      className="flex flex-col overflow-hidden rounded-[var(--radius-lg)] border"
                      style={{
                        backgroundColor: 'var(--color-surface)',
                        borderColor: 'var(--color-border)',
                      }}
                    >
                      <div
                        className="flex aspect-[3/4] items-center justify-center overflow-hidden p-[var(--space-3)]"
                        style={{ backgroundColor: 'var(--color-bg)' }}
                      >
                        <img
                          src={page.thumbnailUrl}
                          alt={t('pageEditor.pageAlt')
                            .replace('{page}', String(index + 1))
                            .replace('{orig}', String(page.sourcePageNumber))}
                          className="max-h-full max-w-full rounded-[var(--radius-sm)] object-contain transition-transform duration-150 ease-out"
                          style={{ transform: `rotate(${page.rotation}deg)` }}
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="flex flex-col gap-1 p-[var(--space-2)]">
                        <p
                          className="px-1.5 text-center tabular-nums"
                          style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                        >
                          <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                            {index + 1}
                          </span>
                          {page.sourcePageNumber !== index + 1 && (
                            <>
                              {' '}
                              ·{' '}
                              {t('pageEditor.origSuffix').replace(
                                '{orig}',
                                String(page.sourcePageNumber)
                              )}
                            </>
                          )}
                          {page.rotation !== 0 && <> · {page.rotation}°</>}
                        </p>

                        <div
                          className="grid grid-cols-5 border-t pt-1"
                          style={{ borderColor: 'var(--color-border)' }}
                        >
                          <button
                            type="button"
                            onClick={() => movePage(index, index - 1)}
                            disabled={isProcessing || index === 0}
                            aria-label={t('pageEditor.moveEarlierAria').replace(
                              '{page}',
                              String(index + 1)
                            )}
                            className="flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30"
                            style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
                          >
                            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => movePage(index, index + 1)}
                            disabled={isProcessing || index === pages.length - 1}
                            aria-label={t('pageEditor.moveLaterAria').replace(
                              '{page}',
                              String(index + 1)
                            )}
                            className="flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30"
                            style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
                          >
                            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => rotatePage(page.id, 90)}
                            disabled={isProcessing}
                            aria-label={t('pageEditor.rotateClockwiseAria').replace(
                              '{page}',
                              String(index + 1)
                            )}
                            className="flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30"
                            style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
                          >
                            <RotateCw size={16} strokeWidth={1.75} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => duplicatePage(index)}
                            disabled={isProcessing}
                            aria-label={t('pageEditor.duplicateAria').replace(
                              '{page}',
                              String(index + 1)
                            )}
                            className="flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30"
                            style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
                          >
                            <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deletePage(page.id)}
                            disabled={isProcessing}
                            aria-label={t('pageEditor.deleteAria').replace(
                              '{page}',
                              String(index + 1)
                            )}
                            className="flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30"
                            style={{ color: 'var(--color-error)', outlineColor: 'var(--color-accent)' }}
                          >
                            <Trash2 size={16} strokeWidth={1.75} aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      }
      settings={
        hasLoadedPages && pages.length > 0 ? (
          <div className="space-y-[var(--space-2)]">
            <label
              htmlFor="edited-filename"
              className="block font-medium"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
            >
              {t('pageEditor.outputFilenameLabel')}
            </label>
            <div className="flex items-center gap-[var(--space-2)]">
              <input
                id="edited-filename"
                type="text"
                value={outputName}
                onChange={(e) => {
                  setOutputName(e.target.value);
                  clearResult();
                }}
                disabled={isProcessing}
                placeholder={t('pageEditor.outputFilenamePlaceholder')}
                className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
              <span
                className="shrink-0 font-medium"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
              >
                .pdf
              </span>
            </div>
          </div>
        ) : undefined
      }
      actions={
        hasLoadedPages ? (
          <button
            type="button"
            onClick={handleSave}
            disabled={pages.length === 0 || isProcessing}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {isProcessing ? t('pageEditor.saveBusy') : t('pageEditor.saveIdle')}
          </button>
        ) : undefined
      }
      result={
        status !== 'idle' || downloadBlob ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {downloadBlob && status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] lg:flex-row lg:items-end lg:justify-between">
                <p
                  className="min-w-0 tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {downloadName} ·{' '}
                  {(resultPages === 1
                    ? t('pageEditor.pageCountOne')
                    : t('pageEditor.pageCountMany')
                  ).replace('{count}', String(resultPages))}{' '}
                  · {formatFileSize(downloadBlob.size)}
                </p>
                <DownloadButton
                  blob={downloadBlob}
                  filename={downloadName}
                  label={t('pageEditor.download')}
                  editableName
                />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default PageEditorTool;
