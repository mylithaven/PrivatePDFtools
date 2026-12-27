import { useState } from 'react';
import { AlertCircle, AlertTriangle, FileText } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize, getFriendlyErrorMessage } from '../../lib';
import { textToPdf, type TextToPdfPageSize } from '../../services/pdfService';

export interface TextToPdfToolProps {
  onBack: () => void;
}

const PAGE_SIZES: Array<{ id: TextToPdfPageSize; label: string }> = [
  { id: 'a4', label: 'A4' },
  { id: 'letter', label: 'Letter' },
];

export function TextToPdfTool({ onBack }: TextToPdfToolProps) {
  const { t, locale } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [text, setText] = useState('');
  const [fileError, setFileError] = useState<string | null>(null);
  const [fontSize, setFontSize] = useState(12);
  const [marginPt, setMarginPt] = useState(54);
  const [pageSize, setPageSize] = useState<TextToPdfPageSize>('a4');
  const [filename, setFilename] = useState('document');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [replacedChars, setReplacedChars] = useState(0);

  const file = files[0] ?? null;
  const isProcessing = status === 'processing';

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setDownloadBlob(null);
    setDownloadName('');
    setPageCount(null);
    setReplacedChars(0);
  };

  const handleFilesChange = (nextFiles: File[]) => {
    clearResult();
    setFileError(null);
    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      return;
    }

    const txtFile = selected[0];
    const baseName = txtFile.name.replace(/\.txt$/i, '').trim();
    if (baseName) {
      setFilename(baseName);
    }

    void txtFile
      .text()
      .then((content) => {
        setText(content);
      })
      .catch(() => {
        setFileError(t('textToPdf.fileReadError'));
      });
  };

  const handleBuildPdf = async () => {
    if (!text.trim() || isProcessing) return;

    clearResult();
    setStatus('processing');
    setProgress(4);
    setStatusMessage(t('textToPdf.statusPreparing'));

    try {
      const output = await textToPdf(
        text,
        {
          fontSize,
          marginPt,
          pageSize,
          outputFilename: filename,
        },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );

      setDownloadBlob(output.blob);
      setDownloadName(output.name);
      setPageCount(output.pageCount);
      setReplacedChars(output.replacedCharacters);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  const handleReset = () => {
    setFiles([]);
    setText('');
    setFileError(null);
    setFontSize(12);
    setMarginPt(54);
    setPageSize('a4');
    setFilename('document');
    clearResult();
  };

  const wordCount = text.trim() ? text.trim().split(/\s+/).filter(Boolean).length : 0;
  const canBuild = text.trim().length > 0 && !isProcessing;

  return (
    <ToolLayout
      title={t('textToPdf.title')}
      description={t('textToPdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={text || file || downloadBlob ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="text/plain,.txt"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? t('textToPdf.dropzone.replace') : t('textToPdf.dropzone.choose')}
            hint={t('textToPdf.dropzone.hint')}
          />

          {file && (
            <div
              className="flex items-center gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-3)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {fileError ? (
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
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p
                  className="truncate font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {file.name}
                </p>
                <p
                  className="mt-0.5 tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {formatFileSize(file.size)}
                </p>
                {fileError && (
                  <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {fileError}
                  </p>
                )}
              </div>
            </div>
          )}

          <div
            className="space-y-[var(--space-2)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <div className="flex items-baseline justify-between gap-[var(--space-2)]">
              <label
                htmlFor="text-to-pdf-input"
                className="font-semibold"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                {t('textToPdf.contentLabel')}
              </label>
              <span
                className="tabular-nums text-[var(--text-xs)]"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {wordCount.toLocaleString()} {t(wordCount === 1 ? 'textToPdf.wordSingular' : 'textToPdf.wordPlural')} ·{' '}
                {text.length.toLocaleString()} {t('textToPdf.charsLabel')}
              </span>
            </div>

            <textarea
              id="text-to-pdf-input"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                clearResult();
              }}
              disabled={isProcessing}
              rows={9}
              placeholder={t('textToPdf.placeholder')}
              className="w-full resize-y rounded-[var(--radius-md)] border p-[var(--space-3)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                fontSize: 'var(--text-sm)',
                fontFamily: 'var(--font-mono)',
                outlineColor: 'var(--color-accent)',
              }}
            />
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('textToPdf.fontNote')}
            </p>
          </div>
        </div>
      }
      settings={
        <div className="space-y-[var(--space-5)]">
          <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
            <div className="space-y-1.5">
              <div className="flex justify-between text-[var(--text-sm)]">
                <label htmlFor="txt-pdf-size" className="font-medium" style={{ color: 'var(--color-text)' }}>
                  {t('textToPdf.fontSizeLabel')}
                </label>
                <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                  {fontSize} pt
                </span>
              </div>
              <input
                id="txt-pdf-size"
                type="range"
                min={8}
                max={28}
                step={1}
                value={fontSize}
                disabled={isProcessing}
                onChange={(e) => {
                  setFontSize(Number(e.target.value));
                  clearResult();
                }}
                className="w-full accent-[var(--color-accent)]"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-[var(--text-sm)]">
                <label htmlFor="txt-pdf-margin" className="font-medium" style={{ color: 'var(--color-text)' }}>
                  {t('textToPdf.marginsLabel')}
                </label>
                <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                  {marginPt} pt
                </span>
              </div>
              <input
                id="txt-pdf-margin"
                type="range"
                min={18}
                max={108}
                step={6}
                value={marginPt}
                disabled={isProcessing}
                onChange={(e) => {
                  setMarginPt(Number(e.target.value));
                  clearResult();
                }}
                className="w-full accent-[var(--color-accent)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
            <div className="space-y-1.5">
              <span
                className="block text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                {t('textToPdf.pageSizeLabel')}
              </span>
              <div
                role="group"
                aria-label={t('textToPdf.pageSizeAria')}
                className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
                style={{ backgroundColor: 'var(--color-bg)' }}
              >
                {PAGE_SIZES.map((option) => {
                  const active = pageSize === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      disabled={isProcessing}
                      onClick={() => {
                        setPageSize(option.id);
                        clearResult();
                      }}
                      className="min-h-[40px] rounded-[var(--radius-sm)] px-2 text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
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

            <div className="space-y-1.5">
              <label
                htmlFor="txt-pdf-filename"
                className="block text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                {t('textToPdf.outputFilenameLabel')}
              </label>
              <input
                id="txt-pdf-filename"
                type="text"
                value={filename}
                disabled={isProcessing}
                onChange={(e) => {
                  setFilename(e.target.value);
                  clearResult();
                }}
                placeholder={t('textToPdf.outputFilenamePlaceholder')}
                className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
            </div>
          </div>
        </div>
      }
      actions={
        <button
          type="button"
          onClick={handleBuildPdf}
          disabled={!canBuild}
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          {isProcessing ? t('textToPdf.actionCreating') : t('textToPdf.actionCreate')}
        </button>
      }
      result={
        status !== 'idle' || downloadBlob ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {replacedChars > 0 && status === 'success' && (
              <div
                className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
                style={{
                  backgroundColor: 'var(--color-warning-soft)',
                  borderColor: 'var(--color-warning)',
                  color: 'var(--color-warning)',
                }}
              >
                <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                <p className="leading-snug">
                  {t(replacedChars === 1 ? 'textToPdf.replacedOne' : 'textToPdf.replacedMany').replace(
                    '{count}',
                    String(replacedChars)
                  )}
                </p>
              </div>
            )}
            {downloadBlob && status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {downloadName} · {formatFileSize(downloadBlob.size)}
                  {pageCount !== null && (
                    <>
                      {' · '}
                      {pageCount} {t(pageCount === 1 ? 'textToPdf.pageSingular' : 'textToPdf.pagePlural')}
                    </>
                  )}
                </p>
                <DownloadButton blob={downloadBlob} filename={downloadName} label={t('textToPdf.downloadPdf')} />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default TextToPdfTool;
