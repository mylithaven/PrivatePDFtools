import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib/format';

import {
  CompareTwoFilesPanel,
  LARGE_FILE_THRESHOLD_BYTES,
  bufferToHex,
  formatHashError,
} from './sha256/CompareTwoFilesPanel';

export interface Sha256ToolProps {
  onBack: () => void;
}

type HashInputMode = 'file' | 'text' | 'compare';

const HEX_64_REGEX = /^[0-9a-f]{64}$/;

export function Sha256Tool({ onBack }: Sha256ToolProps) {
  const { locale, t } = useI18n();
  const [mode, setMode] = useState<HashInputMode>('file');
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

  const selectedFile = files[0] ?? null;
  const isLargeFile =
    selectedFile !== null && selectedFile.size > LARGE_FILE_THRESHOLD_BYTES;
  const awaitingLargeFileConfirm =
    mode === 'file' && isLargeFile && !confirmedLargeFile;

  const textByteCount = useMemo(() => {
    if (!text) return 0;
    return new TextEncoder().encode(text).length;
  }, [text]);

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

      if (mode === 'compare') {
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

  const expectedNormalized = expectedHash.trim().toLowerCase();
  const hasComparison = Boolean(hash && expectedNormalized);
  const isMatch = hasComparison && hash.toLowerCase() === expectedNormalized;
  const isValidHex64 = !expectedNormalized || HEX_64_REGEX.test(expectedNormalized);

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
  };

  const canReset =
    mode === 'compare'
      ? compareHasFiles
      : Boolean(selectedFile || text || expectedHash);

  return (
    <ToolLayout
      title={t('sha256.title')}
      description={t('sha256.description')}
      onBack={onBack}
      backLabel={t('private.backLabel')}
      onReset={canReset ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          {/* Mode tabs */}
          <div
            role="tablist"
            aria-label={t('sha256.modeAriaLabel')}
            className="grid max-w-md grid-cols-3 gap-1 rounded-[var(--radius-md)] border p-1"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
            }}
          >
            {(
              [
                { id: 'file', label: t('sha256.mode.file') },
                { id: 'text', label: t('sha256.mode.text') },
                { id: 'compare', label: t('sha256.mode.compare') },
              ] as const
            ).map((opt) => {
              const active = mode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setMode(opt.id);
                    setCopied(false);
                  }}
                  className="min-h-[40px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium transition-colors sm:px-3 sm:text-[var(--text-sm)]"
                  style={{
                    backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                    color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                    boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {mode === 'compare' ? (
            <CompareTwoFilesPanel
              uppercase={uppercase}
              onUppercaseChange={setUppercase}
              onHasFilesChange={setCompareHasFiles}
              resetSignal={compareResetSignal}
            />
          ) : mode === 'file' ? (
            <div className="space-y-[var(--space-3)]">
              <div
                role="note"
                className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
                style={{
                  backgroundColor: 'var(--color-warning-soft)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-warning)',
                }}
              >
                <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                <p className="leading-snug">{t('sha256.largeMemoryNote')}</p>
              </div>

              <FileDropzone
                files={files}
                onFilesChange={handleFilesChange}
                multiple={false}
                label={t('sha256.dropzone.choose')}
                hint={t('sha256.dropzone.hint')}
              />

              {awaitingLargeFileConfirm && selectedFile && (
                <div
                  role="alert"
                  className="space-y-3 rounded-[var(--radius-lg)] border p-[var(--space-4)]"
                  style={{
                    backgroundColor: 'var(--color-warning-soft)',
                    borderColor: 'var(--color-warning)',
                    color: 'var(--color-text)',
                  }}
                >
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle
                      size={18}
                      className="mt-0.5 shrink-0"
                      style={{ color: 'var(--color-warning)' }}
                      aria-hidden="true"
                    />
                    <div className="space-y-1 text-[var(--text-sm)]">
                      <p className="font-semibold">
                        {t('sha256.largeFileHeading').replace('{size}', formatFileSize(selectedFile.size))}
                      </p>
                      <p
                        className="text-[var(--text-xs)] leading-relaxed"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        {t('sha256.largeFileWarning')}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmedLargeFile(true)}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-[var(--radius-md)] px-4 text-[var(--text-sm)] font-semibold text-white"
                      style={{ backgroundColor: 'var(--color-accent)' }}
                    >
                      {t('sha256.continueAnyway')}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleFilesChange([])}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-[var(--radius-md)] border px-4 text-[var(--text-sm)] font-medium"
                      style={{
                        backgroundColor: 'var(--color-surface)',
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-text)',
                      }}
                    >
                      {t('sha256.removeFile')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="sha256-text-input"
                  className="block text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t('sha256.textLabel')}
                </label>
                {text && (
                  <span
                    className="text-[var(--text-xs)] tabular-nums"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {t('sha256.textBytes').replace('{count}', String(textByteCount))}
                  </span>
                )}
              </div>
              <textarea
                id="sha256-text-input"
                rows={6}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={t('sha256.textPlaceholder')}
                className="w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-4)] font-mono leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  fontSize: 'var(--text-sm)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
            </div>
          )}

          {mode !== 'compare' && (
            <>
              {/* Computed SHA-256 output */}
              <div
                className="space-y-3 rounded-[var(--radius-lg)] border p-[var(--space-5)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="text-[var(--text-sm)] font-semibold"
                style={{ color: 'var(--color-text)' }}
              >
                {t('sha256.outputLabel')}
              </span>
              <label
                className="flex cursor-pointer items-center gap-2 text-[var(--text-xs)]"
                style={{ color: 'var(--color-text-muted)' }}
              >
                <input
                  type="checkbox"
                  checked={uppercase}
                  onChange={(e) => setUppercase(e.target.checked)}
                  className="h-3.5 w-3.5 accent-[var(--color-accent)]"
                />
                <span>{t('sha256.uppercase')}</span>
              </label>
            </div>

            {error ? (
              <p
                role="alert"
                className="rounded-[var(--radius-md)] px-3 py-2 text-[var(--text-xs)] font-medium"
                style={{
                  backgroundColor: 'var(--color-error-soft)',
                  color: 'var(--color-error)',
                }}
              >
                {error}
              </p>
            ) : (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <output
                  aria-label={t('sha256.outputAriaLabel')}
                  className="min-h-[48px] flex-1 break-all rounded-[var(--radius-md)] border px-[var(--space-3)] py-2.5 font-mono text-[var(--text-xs)] leading-relaxed sm:text-[var(--text-sm)]"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: displayedHash ? 'var(--color-text)' : 'var(--color-text-muted)',
                  }}
                >
                  {computing
                    ? t('sha256.computing')
                    : displayedHash ||
                      (awaitingLargeFileConfirm
                        ? t('sha256.emptyLargeFile')
                        : mode === 'file'
                          ? t('sha256.emptyFile')
                          : t('sha256.emptyText'))}
                </output>

                <button
                  type="button"
                  disabled={!displayedHash || computing}
                  onClick={() => void handleCopy()}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-md)] px-4 text-[var(--text-sm)] font-semibold text-white transition-opacity disabled:opacity-45"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                >
                  {copied ? (
                    <Check size={15} aria-hidden="true" />
                  ) : (
                    <Copy size={15} aria-hidden="true" />
                  )}
                  <span>{copied ? t('sha256.copied') : t('sha256.copy')}</span>
                </button>
              </div>
            )}

            {mode === 'file' && selectedFile && !error && (
              <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                {selectedFile.name} · {formatFileSize(selectedFile.size)}
              </p>
            )}
          </div>

          {/* Expected hash verification */}
          <div
            className="space-y-3 rounded-[var(--radius-lg)] border p-[var(--space-5)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <label
              htmlFor="expected-sha256"
              className="block text-[var(--text-sm)] font-semibold"
              style={{ color: 'var(--color-text)' }}
            >
              {t('sha256.verifyLabel')}
            </label>
            <input
              id="expected-sha256"
              type="text"
              value={expectedHash}
              onChange={(e) => setExpectedHash(e.target.value)}
              autoComplete="off"
              spellCheck={false}
              placeholder={t('sha256.verifyPlaceholder')}
              className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] font-mono text-[var(--text-xs)] focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: hasComparison
                  ? isMatch
                    ? '#15803d'
                    : 'var(--color-error)'
                  : 'var(--color-border)',
                color: 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
              }}
            />

            {hasComparison && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-center gap-2 rounded-[var(--radius-md)] px-3 py-2 text-[var(--text-sm)] font-semibold"
                style={{
                  backgroundColor: isMatch
                    ? 'rgba(21, 128, 61, 0.12)'
                    : 'var(--color-error-soft)',
                  color: isMatch ? '#15803d' : 'var(--color-error)',
                }}
              >
                {isMatch ? (
                  <CheckCircle2 size={18} className="shrink-0" aria-hidden="true" />
                ) : (
                  <XCircle size={18} className="shrink-0" aria-hidden="true" />
                )}
                <span>{isMatch ? t('sha256.match') : t('sha256.noMatch')}</span>
              </div>
            )}

            {expectedNormalized && !isValidHex64 && (
              <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-warning)' }}>
                {t('sha256.invalidHex')}
              </p>
            )}

            <div
              role="note"
              className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-accent-soft)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <ShieldAlert
                size={15}
                className="mt-0.5 shrink-0"
                style={{ color: 'var(--color-accent)' }}
                aria-hidden="true"
              />
              <p className="leading-snug">{t('sha256.trustNote')}</p>
            </div>
          </div>
            </>
          )}
        </div>
      }
    />
  );
}

export default Sha256Tool;
