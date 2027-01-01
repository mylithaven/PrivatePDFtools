import { useEffect, useMemo, useState } from 'react';
import { useI18n } from '../../../i18n';
import { getIncomingCount } from '../../../services/handoffStore';
import {
  LARGE_FILE_THRESHOLD_BYTES,
  bufferToHex,
  formatHashError,
} from './CompareTwoFilesPanel';
import {
  getSha256ComparisonState,
  getUtf8ByteCount,
  type HashInputMode,
} from './sha256Helpers';

export function useSha256State() {
  const { locale, t } = useI18n();
  const [mode, setMode] = useState<HashInputMode>(() =>
    getIncomingCount() > 1 ? 'multi' : 'file'
  );
  const [files, setFiles] = useState<File[]>([]);
  const [text, setText] = useState('');
  const [expectedHash, setExpectedHash] = useState('');
  const [uppercase, setUppercase] = useState(false);

  const [hash, setHash] = useState('');
  const [computing, setComputing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [confirmedLargeFile, setConfirmedLargeFile] = useState(false);
  const [compareHasFiles, setCompareHasFiles] = useState(false);
  const [compareResetSignal, setCompareResetSignal] = useState(0);
  const [multiHasFiles, setMultiHasFiles] = useState(false);
  const [multiResetSignal, setMultiResetSignal] = useState(0);

  const selectedFile = files[0] ?? null;
  const isLargeFile =
    selectedFile !== null && selectedFile.size > LARGE_FILE_THRESHOLD_BYTES;
  const awaitingLargeFileConfirm =
    mode === 'file' && isLargeFile && !confirmedLargeFile;

  const textByteCount = useMemo(() => getUtf8ByteCount(text), [text]);

  useEffect(() => {
    let cancelled = false;

    async function computeHash() {
      if (typeof window === 'undefined' || !window.crypto?.subtle) {
        if (!cancelled) {
          setHash('');
          setError(t('sha256.error.webCryptoUnavailable'));
          setComputing(false);
        }
        return;
      }

      if (mode === 'file') {
        if (!selectedFile) {
          setHash('');
          setError(null);
          setComputing(false);
          return;
        }

        if (selectedFile.size > LARGE_FILE_THRESHOLD_BYTES && !confirmedLargeFile) {
          setHash('');
          setError(null);
          setComputing(false);
          return;
        }

        setComputing(true);
        setError(null);
        try {
          const buffer = await selectedFile.arrayBuffer();
          const digest = await window.crypto.subtle.digest('SHA-256', buffer);
          if (!cancelled) {
            setHash(bufferToHex(digest));
            setCopied(false);
          }
        } catch (err) {
          if (!cancelled) {
            setHash('');
            setError(formatHashError(err, true, locale));
          }
        } finally {
          if (!cancelled) setComputing(false);
        }
        return;
      }

      if (mode === 'compare' || mode === 'multi') {
        setComputing(false);
        return;
      }

      // Text mode
      if (!text) {
        setHash('');
        setError(null);
        setComputing(false);
        return;
      }

      setComputing(true);
      setError(null);
      try {
        const bytes = new TextEncoder().encode(text);
        const digest = await window.crypto.subtle.digest('SHA-256', bytes);
        if (!cancelled) {
          setHash(bufferToHex(digest));
          setCopied(false);
        }
      } catch (err) {
        if (!cancelled) {
          setHash('');
          setError(formatHashError(err, false, locale));
        }
      } finally {
        if (!cancelled) setComputing(false);
      }
    }

    void computeHash();

    return () => {
      cancelled = true;
    };
  }, [mode, selectedFile, text, confirmedLargeFile, locale, t]);

  const displayedHash = uppercase ? hash.toUpperCase() : hash;
  const comparison = getSha256ComparisonState(hash, expectedHash);

  const handleCopy = async () => {
    if (!displayedHash) return;
    try {
      await navigator.clipboard.writeText(displayedHash);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleModeChange = (nextMode: HashInputMode) => {
    setMode(nextMode);
    setCopied(false);
  };

  const handleFilesChange = (nextFiles: File[]) => {
    setFiles(nextFiles);
    setConfirmedLargeFile(false);
    setHash('');
    setError(null);
    setCopied(false);
  };

  const handleReset = () => {
    setFiles([]);
    setText('');
    setExpectedHash('');
    setHash('');
    setError(null);
    setCopied(false);
    setConfirmedLargeFile(false);
    setCompareResetSignal((n) => n + 1);
    setMultiResetSignal((n) => n + 1);
  };

  const canReset =
    mode === 'compare'
      ? compareHasFiles
      : mode === 'multi'
        ? multiHasFiles
        : Boolean(selectedFile || text || expectedHash);

  return {
    mode,
    files,
    selectedFile,
    text,
    setText,
    textByteCount,
    expectedHash,
    setExpectedHash,
    uppercase,
    setUppercase,
    displayedHash,
    computing,
    error,
    copied,
    awaitingLargeFileConfirm,
    setConfirmedLargeFile,
    setCompareHasFiles,
    compareResetSignal,
    setMultiHasFiles,
    multiResetSignal,
    comparison,
    canReset,
    handleCopy,
    handleModeChange,
    handleFilesChange,
    handleReset,
  };
}
