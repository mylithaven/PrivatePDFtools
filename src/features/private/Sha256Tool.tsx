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
import { formatFileSize } from '../../lib/format';

export interface Sha256ToolProps {
  onBack: () => void;
}

type HashInputMode = 'file' | 'text';

const HEX_64_REGEX = /^[0-9a-f]{64}$/;
const LARGE_FILE_THRESHOLD_BYTES = 250 * 1024 * 1024;

function isMemoryError(err: unknown): boolean {
  if (err instanceof RangeError) return true;
  if (err && typeof err === 'object') {
    const name = 'name' in err ? String(err.name) : '';
    const message = 'message' in err ? String(err.message) : '';
    return /rangeerror|quotaexceeded|memory|alloc|array\s*buffer|out of memory|oom/i.test(
      `${name} ${message}`
    );
  }
  return false;
}

function formatHashError(err: unknown, isFile: boolean): string {
  if (isMemoryError(err)) {
    return isFile
      ? 'Your device ran out of memory while hashing this file. Try again on a computer or use a smaller file.'
      : 'Your device ran out of memory while hashing this text. Try shorter text or a computer.';
  }
  return isFile
    ? 'Could not hash this file. It may be too large for your device memory — try a computer.'
    : 'Could not compute the SHA-256 hash for this text.';
}

function bufferToHex(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const parts = new Array<string>(bytes.length);
  for (let i = 0; i < bytes.length; i += 1) {
    parts[i] = bytes[i].toString(16).padStart(2, '0');
  }
  return parts.join('');
}

export function Sha256Tool({ onBack }: Sha256ToolProps) {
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
          setError('Web Crypto (crypto.subtle.digest) is unavailable in this browser.');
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
            setError(formatHashError(err, true));
          }
        } finally {
          if (!cancelled) setComputing(false);
        }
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
          setError(formatHashError(err, false));
        }
      } finally {
        if (!cancelled) setComputing(false);
      }
    }

    void computeHash();

    return () => {
      cancelled = true;
    };
  }, [mode, selectedFile, text, confirmedLargeFile]);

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
  };

  return (
    <ToolLayout
      title="SHA-256 Hash Generator & Verifier"
      description="Pick a file or paste text to compute its SHA-256 checksum locally with Web Crypto (crypto.subtle.digest) and verify it against an expected hash."
      onBack={onBack}
      backLabel="Privacy Tools"
      onReset={selectedFile || text || expectedHash ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          {/* Mode tabs */}
          <div
            role="tablist"
            aria-label="Hash input type"
            className="grid max-w-xs grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
            }}
          >
            {(
              [
                { id: 'file', label: 'File' },
                { id: 'text', label: 'Text' },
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
                  className="min-h-[40px] rounded-[var(--radius-sm)] px-3 text-[var(--text-sm)] font-medium transition-colors"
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

          {mode === 'file' ? (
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
                <p className="leading-snug">
                  Very large files are loaded into device memory at once and may be slow or fail on phones.
                </p>
              </div>

              <FileDropzone
                files={files}
                onFilesChange={handleFilesChange}
                multiple={false}
                label="Choose a file to hash"
                hint="Any file type · Hashed locally with crypto.subtle.digest"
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
                        Large file ({formatFileSize(selectedFile.size)})
                      </p>
                      <p
                        className="text-[var(--text-xs)] leading-relaxed"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        This file is over 250 MB. Hashing it loads the entire file into browser memory — it may fail on phones, try a computer.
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
                      Continue anyway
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
                      Remove file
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
                  Paste or type text (UTF-8)
                </label>
                {text && (
                  <span
                    className="text-[var(--text-xs)] tabular-nums"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {textByteCount} bytes
                  </span>
                )}
              </div>
              <textarea
                id="sha256-text-input"
                rows={6}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste text to calculate its SHA-256 hash…"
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
                SHA-256 hash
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
                <span>Uppercase</span>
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
                  aria-label="Computed SHA-256 hash"
                  className="min-h-[48px] flex-1 break-all rounded-[var(--radius-md)] border px-[var(--space-3)] py-2.5 font-mono text-[var(--text-xs)] leading-relaxed sm:text-[var(--text-sm)]"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: displayedHash ? 'var(--color-text)' : 'var(--color-text-muted)',
                  }}
                >
                  {computing
                    ? 'Computing SHA-256…'
                    : displayedHash ||
                      (awaitingLargeFileConfirm
                        ? 'Confirm the large-file warning above to start hashing.'
                        : mode === 'file'
                          ? 'Choose a file above to compute its SHA-256 hash.'
                          : 'Paste or type text above to compute its SHA-256 hash.')}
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
                  <span>{copied ? 'Copied' : 'Copy'}</span>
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
              Verify against expected hash (optional)
            </label>
            <input
              id="expected-sha256"
              type="text"
              value={expectedHash}
              onChange={(e) => setExpectedHash(e.target.value)}
              autoComplete="off"
              spellCheck={false}
              placeholder="Paste expected 64-character SHA-256 hash…"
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
                <span>{isMatch ? 'Match' : 'Does not match'}</span>
              </div>
            )}

            {expectedNormalized && !isValidHex64 && (
              <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-warning)' }}>
                Expected a 64-character hexadecimal SHA-256 hash.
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
              <p className="leading-snug">
                A match is meaningful only if the expected hash came from a trusted source.
              </p>
            </div>
          </div>
        </div>
      }
    />
  );
}

export default Sha256Tool;
