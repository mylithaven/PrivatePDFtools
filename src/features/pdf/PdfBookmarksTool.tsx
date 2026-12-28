import { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Plus,
  Trash2,
} from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import {
  ToolkitError,
  formatFileSize,
  getFriendlyErrorMessage,
} from '../../lib';
import {
  normalizeBookmarkLevels,
  readPdfBookmarks,
  savePdfWithBookmarks,
  type PdfBookmarkItem,
  type SavePdfBookmarksResult,
} from '../../services/pdf/bookmarks';

export interface PdfBookmarksToolProps {
  onBack: () => void;
}

function buildOutputFilename(originalName: string): string {
  const base = originalName.replace(/\.pdf$/i, '').trim() || 'document';
  return `${base}-bookmarked.pdf`;
}

export function PdfBookmarksTool({ onBack }: PdfBookmarksToolProps) {
  const { t, locale } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const [pageCount, setPageCount] = useState<number | null>(null);
  const [existingBookmarks, setExistingBookmarks] = useState<PdfBookmarkItem[]>([]);
  const [editableBookmarks, setEditableBookmarks] = useState<PdfBookmarkItem[]>([]);
  const [hasLoadedPdf, setHasLoadedPdf] = useState(false);

  const [readStatus, setReadStatus] = useState<ProcessingState>('idle');
  const [readMessage, setReadMessage] = useState('');
  const [saveStatus, setSaveStatus] = useState<ProcessingState>('idle');
  const [saveProgress, setSaveProgress] = useState(0);
  const [saveMessage, setSaveMessage] = useState('');
  const [savedResult, setSavedResult] = useState<SavePdfBookmarksResult | null>(null);

  const idCounter = useRef(0);
  const file = files[0] ?? null;

  const nextId = () => {
    idCounter.current += 1;
    return `bm-edit-${idCounter.current}`;
  };

  const clearSaved = () => {
    setSaveStatus('idle');
    setSaveProgress(0);
    setSaveMessage('');
    setSavedResult(null);
  };

  const loadBookmarks = async (target: File, password?: string) => {
    clearSaved();
    setReadStatus('processing');
    setReadMessage(t('pdfBookmarks.statusReading'));
    setPasswordError(null);

    try {
      const res = await readPdfBookmarks(target, password);
      setPageCount(res.pageCount);
      setExistingBookmarks(res.bookmarks);
      setEditableBookmarks(
        res.bookmarks.map((item) => ({
          id: nextId(),
          title: item.title,
          pageNumber: item.pageNumber,
          level: item.level,
        }))
      );
      setHasLoadedPdf(true);
      setNeedsPassword(false);
      setPdfPassword(password);
      setReadStatus('success');
      setReadMessage(
        res.bookmarks.length === 0
          ? t('pdfBookmarks.statusReadNone').replace('{pages}', String(res.pageCount))
          : t(res.bookmarks.length === 1 ? 'pdfBookmarks.statusReadOne' : 'pdfBookmarks.statusReadMany')
              .replace('{count}', String(res.bookmarks.length))
              .replace('{pages}', String(res.pageCount))
      );
    } catch (err) {
      if (err instanceof ToolkitError && (err.code === 'ENCRYPTED_PDF' || err.code === 'WRONG_PASSWORD')) {
        setNeedsPassword(true);
        setPasswordError(err.code === 'WRONG_PASSWORD' ? t('error.wrongPassword') : null);
        setPdfPassword(undefined);
        setReadStatus('idle');
        setReadMessage('');
        return;
      }
      setNeedsPassword(false);
      setHasLoadedPdf(false);
      setReadStatus('error');
      setReadMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  const handleFilesChange = (nextFiles: File[]) => {
    const picked = nextFiles.slice(0, 1);
    setFiles(picked);
    setPdfPassword(undefined);
    setNeedsPassword(false);
    setPasswordError(null);
    setPageCount(null);
    setExistingBookmarks([]);
    setEditableBookmarks([]);
    setHasLoadedPdf(false);
    clearSaved();

    if (picked[0]) {
      void loadBookmarks(picked[0]);
    } else {
      setReadStatus('idle');
      setReadMessage('');
    }
  };

  const handleImportExisting = () => {
    clearSaved();
    setEditableBookmarks(
      existingBookmarks.map((item) => ({
        id: nextId(),
        title: item.title,
        pageNumber: item.pageNumber,
        level: item.level,
      }))
    );
  };

  const handleAddRow = () => {
    clearSaved();
    const last = editableBookmarks[editableBookmarks.length - 1];
    setEditableBookmarks((prev) => [
      ...prev,
      {
        id: nextId(),
        title: '',
        pageNumber: last ? Math.min(pageCount ?? last.pageNumber, last.pageNumber) : 1,
        level: last ? last.level : 0,
      },
    ]);
  };

  const updateRow = (id: string, patch: Partial<Pick<PdfBookmarkItem, 'title' | 'pageNumber' | 'level'>>) => {
    clearSaved();
    setEditableBookmarks((prev) =>
      normalizeBookmarkLevels(
        prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
      )
    );
  };

  const moveRow = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= editableBookmarks.length) return;
    clearSaved();
    setEditableBookmarks((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return normalizeBookmarkLevels(next);
    });
  };

  const removeRow = (id: string) => {
    clearSaved();
    setEditableBookmarks((prev) => normalizeBookmarkLevels(prev.filter((item) => item.id !== id)));
  };

  const handleSave = async () => {
    if (!file || !hasLoadedPdf || saveStatus === 'processing') return;
    clearSaved();
    setSaveStatus('processing');
    setSaveProgress(5);
    setSaveMessage(t('pdfBookmarks.statusPreparing'));

    try {
      const res = await savePdfWithBookmarks(file, editableBookmarks, {
        password: pdfPassword,
        onProgress: (pct, msg) => {
          setSaveProgress(pct);
          setSaveMessage(msg);
        },
      });
      setSavedResult(res);
      setSaveStatus('success');
      setSaveMessage(
        res.bookmarkCount === 0
          ? t('pdfBookmarks.statusSavedCleared')
          : t(res.bookmarkCount === 1 ? 'pdfBookmarks.statusSavedOne' : 'pdfBookmarks.statusSavedMany').replace(
              '{count}',
              String(res.bookmarkCount)
            )
      );
    } catch (err) {
      setSaveStatus('error');
      setSaveProgress(0);
      setSaveMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  const handleReset = () => {
    setFiles([]);
    setPdfPassword(undefined);
    setNeedsPassword(false);
    setPasswordError(null);
    setPageCount(null);
    setExistingBookmarks([]);
    setEditableBookmarks([]);
    setHasLoadedPdf(false);
    setReadStatus('idle');
    setReadMessage('');
    clearSaved();
  };

  const isBusy = readStatus === 'processing' || saveStatus === 'processing';
  const nonEmptyCount = editableBookmarks.filter((item) => item.title.trim().length > 0).length;

  return (
    <ToolLayout
      title={t('pdfBookmarks.title')}
      description={t('pdfBookmarks.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={file || hasLoadedPdf ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <div
            role="note"
            className="flex items-start gap-2 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-warning-soft)',
              borderColor: 'var(--color-warning)',
              color: 'var(--color-warning)',
            }}
          >
            <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              <strong>{t('pdfBookmarks.honestLimitsLead')}</strong>
              {t('pdfBookmarks.honestLimitsBody')}
            </span>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={isBusy}
            showFileList={false}
            label={file ? file.name : t('pdfBookmarks.dropzone.choose')}
            hint={
              file
                ? `${formatFileSize(file.size)}${
                    pageCount
                      ? ` · ${pageCount} ${t(pageCount === 1 ? 'pdfBookmarks.pageSingular' : 'pdfBookmarks.pagePlural')}`
                      : ''
                  }`
                : t('pdfBookmarks.dropzone.hint')
            }
          />

          {needsPassword && file && (
            <PdfPasswordPrompt
              fileName={file.name}
              error={passwordError}
              busy={readStatus === 'processing'}
              note={t('pdfBookmarks.passwordNote')}
              onSubmit={(pw) => void loadBookmarks(file, pw)}
            />
          )}

          {readStatus !== 'idle' && (
            <ProcessingStatus state={readStatus} progress={readStatus === 'success' ? 100 : 40} message={readMessage} />
          )}
        </div>
      }
      settings={
        hasLoadedPdf && pageCount !== null ? (
          <div className="space-y-[var(--space-4)]">
            {/* Existing bookmarks read-only view */}
            <section
              className="rounded-[var(--radius-lg)] border p-[var(--space-4)]"
              style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
                  {t('pdfBookmarks.existingHeading').replace('{count}', String(existingBookmarks.length))}
                </h2>
                {existingBookmarks.length > 0 && (
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={handleImportExisting}
                    className="rounded-[var(--radius-sm)] border px-3 py-1.5 text-[var(--text-xs)] font-medium transition-opacity hover:opacity-80 disabled:opacity-50"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                    }}
                  >
                    {t('pdfBookmarks.importExisting')}
                  </button>
                )}
              </div>

              {existingBookmarks.length === 0 ? (
                <p className="mt-2 text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  {t('pdfBookmarks.noExisting')}
                </p>
              ) : (
                <ul className="mt-3 max-h-[200px] space-y-1 overflow-auto text-[var(--text-xs)]">
                  {existingBookmarks.map((bm) => (
                    <li
                      key={bm.id}
                      className="flex items-center justify-between gap-2 rounded-[var(--radius-sm)] px-2 py-1"
                      style={{
                        backgroundColor: 'var(--color-bg)',
                        paddingLeft: `${8 + Math.min(bm.level, 5) * 16}px`,
                        color: 'var(--color-text)',
                      }}
                    >
                      <span className="truncate">{bm.title}</span>
                      <span className="shrink-0 tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                        {t('pdfBookmarks.pageShort')
                          .replace('{page}', String(bm.pageNumber))
                          .replace('{level}', String(bm.level))}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* Editable bookmark list */}
            <section
              className="space-y-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
              style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
                    {t('pdfBookmarks.newTreeHeading').replace('{count}', String(nonEmptyCount))}
                  </h2>
                  <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    {t('pdfBookmarks.newTreeHint').replace('{total}', String(pageCount))}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={handleAddRow}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-xs)] font-semibold transition-opacity hover:opacity-85 disabled:opacity-50"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  <Plus size={14} aria-hidden="true" />
                  <span>{t('pdfBookmarks.addBookmark')}</span>
                </button>
              </div>

              {editableBookmarks.length === 0 ? (
                <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  {t('pdfBookmarks.emptyEditable')}
                </p>
              ) : (
                <ul className="space-y-2">
                  {editableBookmarks.map((bm, index) => (
                    <li
                      key={bm.id}
                      className="flex flex-wrap items-center gap-2 rounded-[var(--radius-md)] border p-2 sm:flex-nowrap"
                      style={{
                        backgroundColor: 'var(--color-bg)',
                        borderColor: 'var(--color-border)',
                        marginLeft: `${Math.min(bm.level, 4) * 14}px`,
                      }}
                    >
                      <input
                        type="text"
                        value={bm.title}
                        disabled={isBusy}
                        aria-label={t('pdfBookmarks.titleAria').replace('{index}', String(index + 1))}
                        placeholder={t('pdfBookmarks.titlePlaceholder')}
                        onChange={(e) => updateRow(bm.id, { title: e.target.value })}
                        className="min-h-[38px] min-w-[160px] flex-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)]"
                        style={{
                          backgroundColor: 'var(--color-surface)',
                          borderColor: 'var(--color-border)',
                          color: 'var(--color-text)',
                        }}
                      />
                      <label className="flex shrink-0 items-center gap-1 text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                        <span>{t('pdfBookmarks.pageLabel')}</span>
                        <input
                          type="number"
                          min={1}
                          max={pageCount}
                          value={bm.pageNumber}
                          disabled={isBusy}
                          aria-label={t('pdfBookmarks.pageAria').replace('{index}', String(index + 1))}
                          onChange={(e) =>
                            updateRow(bm.id, {
                              pageNumber: Math.max(1, Math.min(pageCount, Number(e.target.value) || 1)),
                            })
                          }
                          className="min-h-[38px] w-16 rounded-[var(--radius-sm)] border px-2 text-center tabular-nums"
                          style={{
                            backgroundColor: 'var(--color-surface)',
                            borderColor: 'var(--color-border)',
                            color: 'var(--color-text)',
                          }}
                        />
                      </label>
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          disabled={isBusy || bm.level <= 0}
                          aria-label={t('pdfBookmarks.outdentAria')}
                          title={t('pdfBookmarks.outdentTitle')}
                          onClick={() => updateRow(bm.id, { level: bm.level - 1 })}
                          className="inline-flex h-9 w-8 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-35"
                          style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
                        >
                          <ArrowLeft size={14} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          disabled={isBusy || index === 0 || bm.level > editableBookmarks[index - 1].level}
                          aria-label={t('pdfBookmarks.indentAria')}
                          title={t('pdfBookmarks.indentTitle')}
                          onClick={() => updateRow(bm.id, { level: bm.level + 1 })}
                          className="inline-flex h-9 w-8 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-35"
                          style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
                        >
                          <ArrowRight size={14} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          disabled={isBusy || index === 0}
                          aria-label={t('pdfBookmarks.moveUpAria')}
                          onClick={() => moveRow(index, -1)}
                          className="inline-flex h-9 w-8 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-35"
                          style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
                        >
                          <ArrowUp size={14} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          disabled={isBusy || index === editableBookmarks.length - 1}
                          aria-label={t('pdfBookmarks.moveDownAria')}
                          onClick={() => moveRow(index, 1)}
                          className="inline-flex h-9 w-8 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-35"
                          style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
                        >
                          <ArrowDown size={14} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          aria-label={t('pdfBookmarks.removeAria')}
                          onClick={() => removeRow(bm.id)}
                          className="inline-flex h-9 w-8 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-35"
                          style={{ borderColor: 'var(--color-border)', color: 'var(--color-error)' }}
                        >
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        ) : undefined
      }
      actions={
        hasLoadedPdf ? (
          <button
            type="button"
            disabled={isBusy}
            onClick={() => void handleSave()}
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[var(--radius-md)] px-5 text-[var(--text-sm)] font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            {saveStatus === 'processing'
              ? t('pdfBookmarks.actionSaving')
              : nonEmptyCount === 0
                ? t('pdfBookmarks.actionSaveRemove')
                : t(nonEmptyCount === 1 ? 'pdfBookmarks.actionSaveOne' : 'pdfBookmarks.actionSaveMany').replace(
                    '{count}',
                    String(nonEmptyCount)
                  )}
          </button>
        ) : undefined
      }
      result={
        saveStatus !== 'idle' || savedResult ? (
          <div className="space-y-[var(--space-3)]">
            <ProcessingStatus state={saveStatus} progress={saveProgress} message={saveMessage} />
            {savedResult && file && saveStatus === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] lg:flex-row lg:items-end lg:justify-between">
                <p className="min-w-0 text-[var(--text-xs)] tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                  {buildOutputFilename(file.name)} · {formatFileSize(savedResult.blob.size)} · {savedResult.pageCount}{' '}
                  {t(savedResult.pageCount === 1 ? 'pdfBookmarks.pageSingular' : 'pdfBookmarks.pagePlural')}
                </p>
                <DownloadButton
                  blob={savedResult.blob}
                  filename={buildOutputFilename(file.name)}
                  label={t('pdfBookmarks.downloadPdf')}
                  editableName
                />
              </div>
            )}
          </div>
        ) : undefined
      }
      privacyNote={t('pdfBookmarks.privacyNote')}
    />
  );
}

export default PdfBookmarksTool;
