import { useRef, useState, type DragEvent } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  FileText,
  GripVertical,
  Loader2,
  X,
} from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import {
  formatFileSize,
  getFriendlyErrorMessage,
  isPasswordRequiredError,
} from '../../lib';
import { mergePdfFiles, renderPdfFirstPageThumbnail } from '../../services/pdfService';

interface PdfItem {
  id: string;
  file: File;
  pageCount: number | null;
  thumbnailUrl: string | null;
  thumbnailLoading: boolean;
  thumbnailError: string | null;
  needsPassword: boolean;
  passwordError: string | null;
  password?: string;
}

export interface MergePdfToolProps {
  onBack: () => void;
}

function sanitizePdfFilename(raw: string): string {
  const trimmed = raw.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
  if (!trimmed) return 'merged.pdf';
  return trimmed.toLowerCase().endsWith('.pdf') ? trimmed : `${trimmed}.pdf`;
}

export function MergePdfTool({ onBack }: MergePdfToolProps) {
  const { t } = useI18n();
  const [items, setItems] = useState<PdfItem[]>([]);
  const [outputName, setOutputName] = useState('merged');
  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState<number>(0);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultPages, setResultPages] = useState<number>(0);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const idCounter = useRef(0);

  const clearResult = () => {
    setResultBlob(null);
    setResultPages(0);
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
  };

  const loadThumbnailForItem = (id: string, file: File, password?: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, thumbnailLoading: true, passwordError: null, thumbnailError: null }
          : item
      )
    );

    void renderPdfFirstPageThumbnail(file, 112, password)
      .then(({ thumbnailUrl, pageCount }) => {
        setItems((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  thumbnailUrl,
                  pageCount,
                  thumbnailLoading: false,
                  thumbnailError: null,
                  needsPassword: false,
                  passwordError: null,
                  password,
                }
              : item
          )
        );
      })
      .catch((err) => {
        const message = getFriendlyErrorMessage(err);
        const locked = isPasswordRequiredError(err);
        setItems((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  thumbnailLoading: false,
                  thumbnailError: locked ? null : message,
                  needsPassword: locked,
                  passwordError: locked && password ? message : null,
                  password: locked ? undefined : item.password,
                }
              : item
          )
        );
      });
  };

  const handleFilesChange = (nextFiles: File[]) => {
    // FileDropzone with multiple appends to current files array
    const existingFiles = new Set(items.map((item) => item.file));
    const added = nextFiles.filter((file) => !existingFiles.has(file));
    if (added.length === 0) return;

    clearResult();

    const newItems: PdfItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `pdf-${idCounter.current}`,
        file,
        pageCount: null,
        thumbnailUrl: null,
        thumbnailLoading: true,
        thumbnailError: null,
        needsPassword: false,
        passwordError: null,
      };
    });

    setItems((prev) => [...prev, ...newItems]);

    for (const item of newItems) {
      loadThumbnailForItem(item.id, item.file);
    }
  };

  const handleRemove = (id: string) => {
    clearResult();
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const moveItem = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= items.length || fromIndex === toIndex) return;
    clearResult();
    setItems((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  };

  const handleDragStart = (index: number) => {
    setDragIndex(index);
  };

  const handleDragOver = (e: DragEvent<HTMLLIElement>, index: number) => {
    e.preventDefault();
    if (dragIndex === null || dragIndex === index) return;
    setDragOverIndex(index);
  };

  const handleDrop = (e: DragEvent<HTMLLIElement>, targetIndex: number) => {
    e.preventDefault();
    if (dragIndex !== null && dragIndex !== targetIndex) {
      moveItem(dragIndex, targetIndex);
    }
    setDragIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDragIndex(null);
    setDragOverIndex(null);
  };

  const handleMerge = async () => {
    if (items.length < 2 || status === 'processing') return;

    setResultBlob(null);
    setResultPages(0);
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('mergePdf.statusPreparing'));

    try {
      const { blob, pageCount } = await mergePdfFiles(
        items.map((item) => item.file),
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        },
        items.map((item) => item.password)
      );
      setResultBlob(blob);
      setResultPages(pageCount);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    }
  };

  const handleReset = () => {
    setItems([]);
    setOutputName('merged');
    clearResult();
  };

  const isProcessing = status === 'processing';
  const hasLockedItems = items.some((item) => item.needsPassword);
  const totalSelectedPages = items.reduce((sum, item) => sum + (item.pageCount ?? 0), 0);
  const allPagesKnown = items.length > 0 && items.every((item) => item.pageCount !== null);
  const downloadFilename = sanitizePdfFilename(outputName);

  return (
    <ToolLayout
      title={t('mergePdf.title')}
      description={t('mergePdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={items.length > 0 || resultBlob ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={items.map((item) => item.file)}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple
            disabled={isProcessing}
            showFileList={false}
            label={t('mergePdf.dropzone.label')}
            hint={t('mergePdf.dropzone.hint')}
          />

          {items.length > 0 && (
            <div className="space-y-[var(--space-2)]">
              <div
                className="flex items-center justify-between px-1"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
              >
                <span className="tabular-nums">
                  {items.length} {items.length === 1 ? t('mergePdf.fileSingular') : t('mergePdf.filePlural')}
                  {allPagesKnown && (
                    <>
                      {' · '}
                      {totalSelectedPages}{' '}
                      {totalSelectedPages === 1 ? t('mergePdf.pageSingular') : t('mergePdf.pagePlural')}
                    </>
                  )}
                </span>
                <span>{t('mergePdf.reorderHint')}</span>
              </div>

              <ul
                className="divide-y overflow-hidden rounded-[var(--radius-lg)] border"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {items.map((item, index) => {
                  const isDropTarget = dragOverIndex === index;
                  return (
                    <li
                      key={item.id}
                      draggable={!isProcessing && items.length > 1 && !item.needsPassword}
                      onDragStart={() => handleDragStart(index)}
                      onDragOver={(e) => handleDragOver(e, index)}
                      onDrop={(e) => handleDrop(e, index)}
                      onDragEnd={handleDragEnd}
                      className="space-y-[var(--space-2)] p-[var(--space-3)] transition-colors duration-150"
                      style={{
                        borderColor: 'var(--color-border)',
                        backgroundColor: isDropTarget ? 'var(--color-accent-soft)' : 'transparent',
                        opacity: dragIndex === index ? 0.55 : 1,
                      }}
                    >
                      <div className="flex items-center gap-[var(--space-3)]">
                        <span
                          className="hidden sm:flex shrink-0 cursor-grab items-center justify-center active:cursor-grabbing"
                          style={{ color: 'var(--color-text-muted)' }}
                          aria-hidden="true"
                        >
                          <GripVertical size={16} strokeWidth={1.75} />
                        </span>

                        <div
                          className="relative flex h-16 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-sm)] border"
                          style={{
                            backgroundColor: 'var(--color-bg)',
                            borderColor: 'var(--color-border)',
                          }}
                        >
                          {item.thumbnailLoading && (
                            <Loader2
                              size={16}
                              strokeWidth={2}
                              className="animate-spin"
                              style={{ color: 'var(--color-text-muted)' }}
                              aria-hidden="true"
                            />
                          )}
                          {!item.thumbnailLoading && item.thumbnailUrl && (
                            <img
                              src={item.thumbnailUrl}
                              alt={`${t('mergePdf.previewAltPrefix')} ${item.file.name}`}
                              className="h-full w-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          )}
                          {!item.thumbnailLoading && !item.thumbnailUrl && (
                            item.thumbnailError ? (
                              <AlertCircle
                                size={18}
                                strokeWidth={1.75}
                                style={{ color: 'var(--color-error)' }}
                                aria-hidden="true"
                              />
                            ) : (
                              <FileText
                                size={18}
                                strokeWidth={1.75}
                                style={{ color: 'var(--color-text-muted)' }}
                                aria-hidden="true"
                              />
                            )
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <p
                            className="truncate font-medium"
                            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                          >
                            {item.file.name}
                          </p>
                          <p
                            className="mt-0.5 tabular-nums"
                            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                          >
                            {index + 1} · {formatFileSize(item.file.size)}
                            {item.pageCount !== null && (
                              <>
                                {' · '}
                                {item.pageCount}{' '}
                                {item.pageCount === 1 ? t('mergePdf.pageSingular') : t('mergePdf.pagePlural')}
                              </>
                            )}
                            {item.needsPassword && ` · ${t('mergePdf.passwordRequired')}`}
                          </p>
                          {item.thumbnailError && (
                            <p
                              className="mt-1 text-[var(--text-xs)]"
                              style={{ color: 'var(--color-error)' }}
                            >
                              {item.thumbnailError}
                            </p>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center">
                          <button
                            type="button"
                            onClick={() => moveItem(index, index - 1)}
                            disabled={isProcessing || index === 0}
                            aria-label={`${t('mergePdf.moveUpPrefix')} ${item.file.name} ${t('mergePdf.moveUpSuffix')}`}
                            className="flex h-11 w-10 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-30"
                            style={{
                              color: 'var(--color-text-muted)',
                              outlineColor: 'var(--color-accent)',
                            }}
                          >
                            <ArrowUp size={16} strokeWidth={1.75} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveItem(index, index + 1)}
                            disabled={isProcessing || index === items.length - 1}
                            aria-label={`${t('mergePdf.moveDownPrefix')} ${item.file.name} ${t('mergePdf.moveDownSuffix')}`}
                            className="flex h-11 w-10 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-30"
                            style={{
                              color: 'var(--color-text-muted)',
                              outlineColor: 'var(--color-accent)',
                            }}
                          >
                            <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemove(item.id)}
                            disabled={isProcessing}
                            aria-label={`${t('mergePdf.removePrefix')} ${item.file.name}`}
                            className="flex h-11 w-10 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-30"
                            style={{
                              color: 'var(--color-text-muted)',
                              outlineColor: 'var(--color-accent)',
                            }}
                          >
                            <X size={17} strokeWidth={1.75} aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      {item.needsPassword && (
                        <PdfPasswordPrompt
                          error={item.passwordError}
                          busy={item.thumbnailLoading}
                          note={t('mergePdf.passwordNote')}
                          onSubmit={(pwd) => loadThumbnailForItem(item.id, item.file, pwd)}
                        />
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      }
      settings={
        items.length > 0 ? (
          <div className="space-y-[var(--space-2)]">
            <label
              htmlFor="merged-filename"
              className="block font-medium"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
            >
              {t('mergePdf.outputFilenameLabel')}
            </label>
            <div className="flex items-center gap-[var(--space-2)]">
              <input
                id="merged-filename"
                type="text"
                value={outputName}
                onChange={(e) => setOutputName(e.target.value)}
                disabled={isProcessing}
                placeholder="merged"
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
        items.length > 0 ? (
          <button
            type="button"
            onClick={handleMerge}
            disabled={items.length < 2 || isProcessing || hasLockedItems}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {isProcessing
              ? t('mergePdf.actionMerging')
              : hasLockedItems
                ? t('mergePdf.actionUnlockFirst')
                : items.length < 2
                  ? t('mergePdf.actionNeedTwo')
                  : t('mergePdf.actionMerge')}
          </button>
        ) : undefined
      }
      result={
        status !== 'idle' || resultBlob ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {resultBlob && status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {downloadFilename} · {resultPages}{' '}
                  {resultPages === 1 ? t('mergePdf.pageSingular') : t('mergePdf.pagePlural')} ·{' '}
                  {formatFileSize(resultBlob.size)}
                </p>
                <DownloadButton blob={resultBlob} filename={downloadFilename} label={t('mergePdf.downloadPdf')} />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default MergePdfTool;
