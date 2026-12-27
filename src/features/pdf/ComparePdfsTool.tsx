import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AlertTriangle, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import {
  ToolkitError,
  checkFileSizeLimits,
  formatFileSize,
  getFriendlyErrorMessage,
} from '../../lib';
import type { DiffToken } from '../../lib/textDiff';
import {
  PDF_COMPARE_PAGE_WARNING,
  PdfCompareSideError,
  comparePdfPageTexts,
  extractAndComparePdfs,
  renderSinglePdfPagePreview,
} from '../../services/pdf/compare';
import type { PdfTextPage } from '../../services/pdf/text';

export interface ComparePdfsToolProps {
  onBack: () => void;
}

function renderTokens(tokens: DiffToken[], highlightColor: string): ReactNode {
  return tokens.map((token, i) =>
    token.kind === 'equal' ? (
      <span key={i}>{token.text}</span>
    ) : (
      <mark key={i} className="rounded-sm px-0.5 text-inherit" style={{ backgroundColor: highlightColor }}>
        {token.text}
      </mark>
    )
  );
}

export function ComparePdfsTool({ onBack }: ComparePdfsToolProps) {
  const { t, locale } = useI18n();
  const [leftFiles, setLeftFiles] = useState<File[]>([]);
  const [rightFiles, setRightFiles] = useState<File[]>([]);
  const [leftPassword, setLeftPassword] = useState<string | undefined>(undefined);
  const [rightPassword, setRightPassword] = useState<string | undefined>(undefined);
  const [passwordTarget, setPasswordTarget] = useState<'left' | 'right' | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const [ignoreCase, setIgnoreCase] = useState(false);
  const [ignoreWhitespace, setIgnoreWhitespace] = useState(false);
  const [changedOnly, setChangedOnly] = useState(false);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');

  const [extracted, setExtracted] = useState<{ left: PdfTextPage[]; right: PdfTextPage[] } | null>(null);
  const [activePage, setActivePage] = useState(1);

  const [leftPreviewUrl, setLeftPreviewUrl] = useState<string | null>(null);
  const [rightPreviewUrl, setRightPreviewUrl] = useState<string | null>(null);
  const [previewBusy, setPreviewBusy] = useState(false);
  const previewRefs = useRef<{ left: string | null; right: string | null }>({ left: null, right: null });

  const leftFile = leftFiles[0] ?? null;
  const rightFile = rightFiles[0] ?? null;

  const revokePreviews = () => {
    if (previewRefs.current.left) URL.revokeObjectURL(previewRefs.current.left);
    if (previewRefs.current.right) URL.revokeObjectURL(previewRefs.current.right);
    previewRefs.current = { left: null, right: null };
    setLeftPreviewUrl(null);
    setRightPreviewUrl(null);
  };

  useEffect(() => () => revokePreviews(), []);

  const comparison = useMemo(
    () =>
      extracted
        ? comparePdfPageTexts(extracted.left, extracted.right, { ignoreCase, ignoreWhitespace })
        : null,
    [extracted, ignoreCase, ignoreWhitespace]
  );

  const visiblePages = useMemo(() => {
    if (!comparison) return [];
    return changedOnly ? comparison.pages.filter((p) => p.hasChanges) : comparison.pages;
  }, [comparison, changedOnly]);

  const currentPageDiff = useMemo(() => {
    if (!comparison) return null;
    return comparison.pages.find((p) => p.pageNumber === activePage) ?? comparison.pages[0] ?? null;
  }, [comparison, activePage]);

  const previewPageNumber = currentPageDiff?.pageNumber ?? null;
  const previewHasLeft = currentPageDiff?.hasLeftPage ?? false;
  const previewHasRight = currentPageDiff?.hasRightPage ?? false;

  // Render side-by-side preview strictly one page at a time for the active page.
  useEffect(() => {
    if (!leftFile || !rightFile || previewPageNumber === null) return;
    let cancelled = false;
    setPreviewBusy(true);

    const run = async () => {
      try {
        const [leftBlob, rightBlob] = await Promise.all([
          previewHasLeft
            ? renderSinglePdfPagePreview(leftFile, previewPageNumber, { password: leftPassword })
            : Promise.resolve(null),
          previewHasRight
            ? renderSinglePdfPagePreview(rightFile, previewPageNumber, { password: rightPassword })
            : Promise.resolve(null),
        ]);
        if (cancelled) return;
        revokePreviews();
        if (leftBlob) {
          const url = URL.createObjectURL(leftBlob);
          previewRefs.current.left = url;
          setLeftPreviewUrl(url);
        }
        if (rightBlob) {
          const url = URL.createObjectURL(rightBlob);
          previewRefs.current.right = url;
          setRightPreviewUrl(url);
        }
      } catch {
        if (!cancelled) revokePreviews();
      } finally {
        if (!cancelled) setPreviewBusy(false);
      }
    };

    void run();
    return () => {
      cancelled = true;
    };
  }, [leftFile, rightFile, previewPageNumber, previewHasLeft, previewHasRight, leftPassword, rightPassword]);

  const clearComparison = () => {
    revokePreviews();
    setExtracted(null);
    setActivePage(1);
    setPasswordTarget(null);
    setPasswordError(null);
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
  };

  const runCompare = async (pwLeft = leftPassword, pwRight = rightPassword) => {
    if (!leftFile || !rightFile || status === 'processing') return;
    clearComparison();
    setStatus('processing');
    setProgress(4);
    setStatusMessage(t('comparePdfs.statusPreparing'));

    try {
      const result = await extractAndComparePdfs(leftFile, rightFile, {
        leftPassword: pwLeft,
        rightPassword: pwRight,
        diffOptions: { ignoreCase, ignoreWhitespace },
        onProgress: (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        },
      });
      setExtracted({ left: result.leftPages, right: result.rightPages });
      const firstChanged = result.comparison.pages.find((p) => p.hasChanges);
      setActivePage(firstChanged?.pageNumber ?? 1);
      setProgress(100);
      setStatus('success');
      setStatusMessage(
        t(
          result.comparison.maxPageCount === 1
            ? 'comparePdfs.statusComparedOne'
            : 'comparePdfs.statusComparedMany'
        )
          .replace('{total}', String(result.comparison.maxPageCount))
          .replace('{changed}', String(result.comparison.changedPages))
      );
    } catch (err) {
      if (err instanceof PdfCompareSideError) {
        setPasswordTarget(err.side);
        setPasswordError(
          err.toolkitError.code === 'WRONG_PASSWORD' ? t('error.wrongPassword') : null
        );
        setStatus('idle');
        setProgress(0);
        setStatusMessage('');
        return;
      }
      if (err instanceof ToolkitError && (err.code === 'ENCRYPTED_PDF' || err.code === 'WRONG_PASSWORD')) {
        setPasswordTarget(pwLeft && !pwRight ? 'right' : 'left');
        setPasswordError(err.code === 'WRONG_PASSWORD' ? t('error.wrongPassword') : null);
        setStatus('idle');
        setProgress(0);
        setStatusMessage('');
        return;
      }
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  const handleReset = () => {
    clearComparison();
    setLeftFiles([]);
    setRightFiles([]);
    setLeftPassword(undefined);
    setRightPassword(undefined);
  };

  const sizeWarning = checkFileSizeLimits([leftFile, rightFile].filter((f): f is File => Boolean(f)));
  const isProcessing = status === 'processing';
  const currentIdx = visiblePages.findIndex((p) => p.pageNumber === currentPageDiff?.pageNumber);

  return (
    <ToolLayout
      title={t('comparePdfs.title')}
      description={t('comparePdfs.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={leftFile || rightFile || comparison ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2">
            <div className="space-y-1.5">
              <p className="text-[var(--text-xs)] font-semibold" style={{ color: 'var(--color-text)' }}>
                {t('comparePdfs.pdfALabel')}
              </p>
              <FileDropzone
                files={leftFiles}
                onFilesChange={(next) => {
                  clearComparison();
                  setLeftPassword(undefined);
                  setLeftFiles(next.slice(0, 1));
                }}
                accept="application/pdf,.pdf"
                multiple={false}
                disabled={isProcessing}
                showFileList={false}
                label={leftFile ? leftFile.name : t('comparePdfs.chooseOriginal')}
                hint={leftFile ? formatFileSize(leftFile.size) : t('comparePdfs.hintOriginal')}
              />
            </div>

            <div className="space-y-1.5">
              <p className="text-[var(--text-xs)] font-semibold" style={{ color: 'var(--color-text)' }}>
                {t('comparePdfs.pdfBLabel')}
              </p>
              <FileDropzone
                files={rightFiles}
                onFilesChange={(next) => {
                  clearComparison();
                  setRightPassword(undefined);
                  setRightFiles(next.slice(0, 1));
                }}
                accept="application/pdf,.pdf"
                multiple={false}
                disabled={isProcessing}
                showFileList={false}
                label={rightFile ? rightFile.name : t('comparePdfs.chooseUpdated')}
                hint={rightFile ? formatFileSize(rightFile.size) : t('comparePdfs.hintUpdated')}
              />
            </div>
          </div>

          <div
            className="flex items-start gap-2 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
          >
            <Info size={14} className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
            <span>
              {t('comparePdfs.scannedInfo')}
            </span>
          </div>

          {sizeWarning && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-warning)',
                color: 'var(--color-warning)',
              }}
            >
              <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{sizeWarning.message}</span>
            </div>
          )}

          {passwordTarget && (
            <PdfPasswordPrompt
              fileName={passwordTarget === 'left' ? leftFile?.name : rightFile?.name}
              error={passwordError}
              busy={isProcessing}
              onSubmit={(pw) => {
                if (passwordTarget === 'left') {
                  setLeftPassword(pw);
                  void runCompare(pw, rightPassword);
                } else {
                  setRightPassword(pw);
                  void runCompare(leftPassword, pw);
                }
              }}
            />
          )}
        </div>
      }
      settings={
        <div
          className="flex flex-wrap items-center gap-4 rounded-[var(--radius-lg)] border p-[var(--space-4)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
          }}
        >
          <label className="inline-flex cursor-pointer items-center gap-2">
            <input type="checkbox" checked={ignoreCase} onChange={(e) => setIgnoreCase(e.target.checked)} />
            <span>{t('comparePdfs.ignoreCase')}</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={ignoreWhitespace}
              onChange={(e) => setIgnoreWhitespace(e.target.checked)}
            />
            <span>{t('comparePdfs.ignoreWhitespace')}</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2">
            <input type="checkbox" checked={changedOnly} onChange={(e) => setChangedOnly(e.target.checked)} />
            <span>{t('comparePdfs.changedOnly')}</span>
          </label>
        </div>
      }
      actions={
        <div className="space-y-[var(--space-3)]">
          <button
            type="button"
            disabled={!leftFile || !rightFile || isProcessing}
            onClick={() => void runCompare()}
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[var(--radius-md)] px-5 text-[var(--text-sm)] font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            {isProcessing ? t('comparePdfs.actionComparing') : t('comparePdfs.actionCompare')}
          </button>
          <ProcessingStatus state={status} progress={progress} message={statusMessage} />
        </div>
      }
      result={
        comparison && currentPageDiff ? (
          <div className="space-y-[var(--space-4)]">
            {comparison.exceedsPageWarning && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
                style={{
                  backgroundColor: 'var(--color-warning-soft)',
                  borderColor: 'var(--color-warning)',
                  color: 'var(--color-warning)',
                }}
              >
                <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  {t('comparePdfs.largeWarning')
                    .replace('{count}', String(comparison.maxPageCount))
                    .replace('{limit}', String(PDF_COMPARE_PAGE_WARNING))}
                </span>
              </div>
            )}

            {(!comparison.leftHasText || !comparison.rightHasText) && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
                style={{
                  backgroundColor: 'var(--color-warning-soft)',
                  borderColor: 'var(--color-warning)',
                  color: 'var(--color-warning)',
                }}
              >
                <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  {!comparison.leftHasText && !comparison.rightHasText
                    ? t('comparePdfs.noTextBothWarning')
                    : t('comparePdfs.noTextOneWarning')}
                </span>
              </div>
            )}

            {/* Summary & page switcher */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-lg)] border p-[var(--space-3)] text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="flex flex-wrap items-center gap-3 tabular-nums">
                <span style={{ color: 'var(--color-text)' }}>
                  {t('comparePdfs.summaryChanged')
                    .replace('{changed}', String(comparison.changedPages))
                    .replace('{total}', String(comparison.maxPageCount))}
                </span>
                <span style={{ color: 'var(--color-success)' }}>
                  {t('comparePdfs.summaryAdded').replace('{count}', String(comparison.totalAdded))}
                </span>
                <span style={{ color: 'var(--color-error)' }}>
                  {t('comparePdfs.summaryRemoved').replace('{count}', String(comparison.totalRemoved))}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label={t('comparePdfs.prevPageAria')}
                  disabled={currentIdx <= 0}
                  onClick={() => {
                    if (currentIdx > 0) setActivePage(visiblePages[currentIdx - 1].pageNumber);
                  }}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-40"
                  style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
                >
                  <ChevronLeft size={15} aria-hidden="true" />
                </button>
                <select
                  aria-label={t('comparePdfs.selectPageAria')}
                  value={currentPageDiff.pageNumber}
                  onChange={(e) => setActivePage(Number(e.target.value))}
                  className="h-8 rounded-[var(--radius-sm)] border px-2 text-[var(--text-xs)]"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  {(visiblePages.length > 0 ? visiblePages : comparison.pages).map((p) => (
                    <option key={p.pageNumber} value={p.pageNumber}>
                      {t(p.hasChanges ? 'comparePdfs.pageOptionChanged' : 'comparePdfs.pageOptionSame').replace(
                        '{page}',
                        String(p.pageNumber)
                      )}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  aria-label={t('comparePdfs.nextPageAria')}
                  disabled={currentIdx < 0 || currentIdx >= visiblePages.length - 1}
                  onClick={() => {
                    if (currentIdx >= 0 && currentIdx < visiblePages.length - 1) {
                      setActivePage(visiblePages[currentIdx + 1].pageNumber);
                    }
                  }}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-40"
                  style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
                >
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Side-by-side page preview */}
            <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2">
              {[
                {
                  label: t('comparePdfs.paneALabel').replace('{page}', String(currentPageDiff.pageNumber)),
                  url: leftPreviewUrl,
                  exists: currentPageDiff.hasLeftPage,
                },
                {
                  label: t('comparePdfs.paneBLabel').replace('{page}', String(currentPageDiff.pageNumber)),
                  url: rightPreviewUrl,
                  exists: currentPageDiff.hasRightPage,
                },
              ].map((pane) => (
                <div
                  key={pane.label}
                  className="space-y-2 rounded-[var(--radius-lg)] border p-[var(--space-3)]"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <p className="text-[var(--text-xs)] font-semibold" style={{ color: 'var(--color-text-muted)' }}>
                    {pane.label}
                  </p>
                  <div
                    className="flex min-h-[200px] items-center justify-center overflow-hidden rounded-[var(--radius-md)] border"
                    style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
                  >
                    {!pane.exists ? (
                      <span className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                        {t('comparePdfs.missingPage').replace('{page}', String(currentPageDiff.pageNumber))}
                      </span>
                    ) : pane.url ? (
                      <img
                        src={pane.url}
                        alt={pane.label}
                        className="max-h-[380px] w-full object-contain"
                      />
                    ) : (
                      <span className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                        {previewBusy ? t('comparePdfs.renderingPage') : t('comparePdfs.previewUnavailable')}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Line-by-line text diff for the selected page */}
            <div
              className="overflow-hidden rounded-[var(--radius-lg)] border"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div
                className="flex items-center justify-between border-b px-[var(--space-3)] py-2 text-[var(--text-xs)]"
                style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
              >
                <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                  {t('comparePdfs.diffHeading').replace('{page}', String(currentPageDiff.pageNumber))}
                </span>
                <span className="tabular-nums">
                  +{currentPageDiff.diff.added} / −{currentPageDiff.diff.removed}
                </span>
              </div>

              {!currentPageDiff.hasChanges ? (
                <p className="p-[var(--space-4)] text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  {t('comparePdfs.noDiff').replace('{page}', String(currentPageDiff.pageNumber))}
                </p>
              ) : (
                <div className="max-h-[420px] overflow-auto font-mono text-[12px] leading-relaxed">
                  {currentPageDiff.diff.lines.map((line, i) => {
                    const bg =
                      line.kind === 'add'
                        ? 'var(--color-success-soft)'
                        : line.kind === 'remove'
                          ? 'var(--color-error-soft)'
                          : 'transparent';
                    const markBg =
                      line.kind === 'add' ? 'rgba(21,128,61,0.28)' : 'rgba(185,28,28,0.24)';
                    const marker = line.kind === 'add' ? '+' : line.kind === 'remove' ? '−' : ' ';
                    const markerColor =
                      line.kind === 'add'
                        ? 'var(--color-success)'
                        : line.kind === 'remove'
                          ? 'var(--color-error)'
                          : 'var(--color-text-muted)';
                    return (
                      <div
                        key={i}
                        className="flex gap-2 whitespace-pre-wrap break-words px-3 py-0.5"
                        style={{ backgroundColor: bg, color: 'var(--color-text)' }}
                      >
                        <span className="w-4 shrink-0 select-none font-semibold" style={{ color: markerColor }}>
                          {marker}
                        </span>
                        <span className="min-w-0 flex-1">
                          {line.words ? renderTokens(line.words, markBg) : line.text || ' '}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        ) : undefined
      }
      privacyNote={t('comparePdfs.privacyNote')}
    />
  );
}

export default ComparePdfsTool;
