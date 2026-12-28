import { useEffect, useMemo, useRef, useState } from 'react';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { ToolkitError, checkFileSizeLimits, getFriendlyErrorMessage } from '../../../lib';
import {
  PdfCompareSideError,
  comparePdfPageTexts,
  extractAndComparePdfs,
  renderSinglePdfPagePreview,
} from '../../../services/pdf/compare';
import type { PdfTextPage } from '../../../services/pdf/text';
import { getInitialActivePage } from './comparePdfsHelpers';

export function useComparePdfsState() {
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
      setActivePage(getInitialActivePage(result.comparison.pages));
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

  const handleLeftFilesChange = (next: File[]) => {
    clearComparison();
    setLeftPassword(undefined);
    setLeftFiles(next.slice(0, 1));
  };

  const handleRightFilesChange = (next: File[]) => {
    clearComparison();
    setRightPassword(undefined);
    setRightFiles(next.slice(0, 1));
  };

  const handlePasswordSubmit = (pw: string) => {
    if (passwordTarget === 'left') {
      setLeftPassword(pw);
      void runCompare(pw, rightPassword);
    } else {
      setRightPassword(pw);
      void runCompare(leftPassword, pw);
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

  return {
    leftFiles,
    rightFiles,
    leftFile,
    rightFile,
    passwordTarget,
    passwordError,
    ignoreCase,
    setIgnoreCase,
    ignoreWhitespace,
    setIgnoreWhitespace,
    changedOnly,
    setChangedOnly,
    status,
    progress,
    statusMessage,
    comparison,
    visiblePages,
    currentPageDiff,
    currentIdx,
    activePage,
    setActivePage,
    leftPreviewUrl,
    rightPreviewUrl,
    previewBusy,
    sizeWarning,
    isProcessing,
    handleLeftFilesChange,
    handleRightFilesChange,
    handlePasswordSubmit,
    runCompare,
    handleReset,
  };
}
