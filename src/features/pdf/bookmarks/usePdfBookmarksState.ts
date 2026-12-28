import { useRef, useState } from 'react';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { ToolkitError, getFriendlyErrorMessage } from '../../../lib';
import {
  readPdfBookmarks,
  savePdfWithBookmarks,
  type PdfBookmarkItem,
  type SavePdfBookmarksResult,
} from '../../../services/pdf/bookmarks';
import {
  cloneBookmarkItems,
  moveBookmarkRow,
  removeBookmarkRow,
  updateBookmarkRow,
} from './bookmarksHelpers';

export function usePdfBookmarksState() {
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
      setEditableBookmarks(cloneBookmarkItems(res.bookmarks, nextId));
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
    setEditableBookmarks(cloneBookmarkItems(existingBookmarks, nextId));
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
    setEditableBookmarks((prev) => updateBookmarkRow(prev, id, patch));
  };

  const moveRow = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= editableBookmarks.length) return;
    clearSaved();
    setEditableBookmarks((prev) => moveBookmarkRow(prev, index, delta));
  };

  const removeRow = (id: string) => {
    clearSaved();
    setEditableBookmarks((prev) => removeBookmarkRow(prev, id));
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

  return {
    files,
    file,
    needsPassword,
    passwordError,
    pageCount,
    existingBookmarks,
    editableBookmarks,
    hasLoadedPdf,
    readStatus,
    readMessage,
    saveStatus,
    saveProgress,
    saveMessage,
    savedResult,
    isBusy,
    nonEmptyCount,
    loadBookmarks,
    handleFilesChange,
    handleImportExisting,
    handleAddRow,
    updateRow,
    moveRow,
    removeRow,
    handleSave,
    handleReset,
  };
}
