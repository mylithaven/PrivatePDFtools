import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  XCircle,
} from 'lucide-react';
import { FileDropzone } from '../../../components/FileDropzone';
import { useI18n, type Locale } from '../../../i18n';
import { t as translateRuntime } from '../../../i18n/runtime';
import { formatFileSize } from '../../../lib/format';

export const LARGE_FILE_THRESHOLD_BYTES = 250 * 1024 * 1024;

export function bufferToHex(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const parts = new Array<string>(bytes.length);
  for (let i = 0; i < bytes.length; i += 1) {
    parts[i] = bytes[i].toString(16).padStart(2, '0');
  }
  return parts.join('');
}

export function isMemoryError(err: unknown): boolean {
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

export function formatHashError(err: unknown, isFile: boolean, locale?: Locale): string {
  if (isMemoryError(err)) {
    return isFile
      ? translateRuntime('sha256.error.fileMemory', locale)
      : translateRuntime('sha256.error.textMemory', locale);
  }
  return isFile
    ? translateRuntime('sha256.error.fileFailed', locale)
    : translateRuntime('sha256.error.textFailed', locale);
}

interface SlotState {
  files: File[];
  hash: string;
  computing: boolean;
  error: string | null;
  confirmedLarge: boolean;
}

const EMPTY_SLOT: SlotState = {
  files: [],
  hash: '',
  computing: false,
  error: null,
  confirmedLarge: false,
};

function useFileSha256Slot(locale: Locale) {
  const [slot, setSlot] = useState<SlotState>(EMPTY_SLOT);
  const file = slot.files[0] ?? null;

  useEffect(() => {
    let cancelled = false;
    async function run() {
      if (!file) {
        setSlot((prev) =>
          prev.hash || prev.computing || prev.error
            ? { ...prev, hash: '', computing: false, error: null }
            : prev
        );
        return;
      }
      if (file.size > LARGE_FILE_THRESHOLD_BYTES && !slot.confirmedLarge) {
        setSlot((prev) => ({ ...prev, hash: '', computing: false, error: null }));
        return;
      }
      if (typeof window === 'undefined' || !window.crypto?.subtle) {
        setSlot((prev) => ({
          ...prev,
          hash: '',
          computing: false,
          error: translateRuntime('sha256.error.webCryptoUnavailable', locale),
        }));
        return;
      }

      setSlot((prev) => ({ ...prev, computing: true, error: null }));
      try {
        const buffer = await file.arrayBuffer();
        const digest = await window.crypto.subtle.digest('SHA-256', buffer);
        if (!cancelled) {
          setSlot((prev) => ({
            ...prev,
            hash: bufferToHex(digest),
            computing: false,
            error: null,
          }));
        }
      } catch (err) {
        if (!cancelled) {
          setSlot((prev) => ({
            ...prev,
            hash: '',
            computing: false,
            error: formatHashError(err, true, locale),
          }));
        }
      }
    }
    void run();
    return () => {
      cancelled = true;
    };
  }, [file, slot.confirmedLarge, locale]);

  const setFiles = (files: File[]) => {
    setSlot({
      files,
      hash: '',
      computing: false,
      error: null,
      confirmedLarge: false,
    });
  };

  const confirmLarge = () => {
    setSlot((prev) => ({ ...prev, confirmedLarge: true }));
  };

  const reset = () => {
    setSlot(EMPTY_SLOT);
  };

  return { slot, file, setFiles, confirmLarge, reset };
}

export interface CompareTwoFilesPanelProps {
  uppercase: boolean;
  onUppercaseChange: (value: boolean) => void;
  onHasFilesChange?: (hasAny: boolean) => void;
  resetSignal?: number;
}

export function CompareTwoFilesPanel({
  uppercase,
  onUppercaseChange,
  onHasFilesChange,
  resetSignal = 0,
}: CompareTwoFilesPanelProps) {
  const { locale, t } = useI18n();
  const slotA = useFileSha256Slot(locale);
  const slotB = useFileSha256Slot(locale);
  const [copiedSide, setCopiedSide] = useState<'a' | 'b' | null>(null);

  useEffect(() => {
    if (resetSignal > 0) {
      slotA.reset();
      slotB.reset();
      setCopiedSide(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetSignal]);

  useEffect(() => {
    onHasFilesChange?.(Boolean(slotA.file || slotB.file));
  }, [onHasFilesChange, slotA.file, slotB.file]);

  const hashA = slotA.slot.hash;
  const hashB = slotB.slot.hash;
  const bothReady = Boolean(hashA && hashB && !slotA.slot.computing && !slotB.slot.computing);
  const areIdentical =
    bothReady &&
    hashA.toLowerCase() === hashB.toLowerCase() &&
    slotA.file?.size === slotB.file?.size;

  const handleCopy = async (side: 'a' | 'b', rawHash: string) => {
    if (!rawHash) return;
    const text = uppercase ? rawHash.toUpperCase() : rawHash;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSide(side);
      window.setTimeout(() => {
        setCopiedSide((prev) => (prev === side ? null : prev));
      }, 1600);
    } catch {
      setCopiedSide(null);
    }
  };

  const renderSlotCard = (
    side: 'a' | 'b',
    label: string,
    file: File | null,
    state: SlotState,
    onFiles: (files: File[]) => void,
    onConfirm: () => void
  ) => {
    const displayed = uppercase ? state.hash.toUpperCase() : state.hash;
    const awaitingLarge = Boolean(file && file.size > LARGE_FILE_THRESHOLD_BYTES && !state.confirmedLarge);

    return (
      <div className="space-y-[var(--space-3)]">
        <p className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
          {label}
        </p>

        <FileDropzone
          files={state.files}
          onFilesChange={onFiles}
          multiple={false}
          label={
            file
              ? t('sha256.compare.replaceSlot').replace('{label}', label)
              : t('sha256.compare.chooseSlot').replace('{label}', label)
          }
          hint={t('sha256.compare.dropHint')}
        />

        {awaitingLarge && file && (
          <div
            role="alert"
            className="space-y-2 rounded-[var(--radius-md)] border p-3 text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-warning-soft)',
              borderColor: 'var(--color-warning)',
              color: 'var(--color-text)',
            }}
          >
            <p className="font-medium">
              {t('sha256.compare.largeWarning').replace('{size}', formatFileSize(file.size))}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onConfirm}
                className="min-h-[34px] rounded-[var(--radius-sm)] px-3 font-medium text-white"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                {t('sha256.continueAnyway')}
              </button>
              <button
                type="button"
                onClick={() => onFiles([])}
                className="min-h-[34px] rounded-[var(--radius-sm)] border px-3 font-medium"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              >
                {t('sha256.compare.remove')}
              </button>
            </div>
          </div>
        )}

        {file && (
          <div
            className="space-y-2 rounded-[var(--radius-md)] border p-[var(--space-3)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-[var(--text-xs)]">
              <span className="truncate font-medium" style={{ color: 'var(--color-text)' }}>
                {file.name}
              </span>
              <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                {t('sha256.compare.sizeBytes')
                  .replace('{size}', formatFileSize(file.size))
                  .replace('{bytes}', file.size.toLocaleString())}
              </span>
            </div>

            {state.error ? (
              <p
                role="alert"
                className="rounded px-2.5 py-1.5 text-[var(--text-xs)]"
                style={{ backgroundColor: 'var(--color-error-soft)', color: 'var(--color-error)' }}
              >
                {state.error}
              </p>
            ) : (
              <div className="flex items-start gap-2">
                <output
                  aria-label={t('sha256.compare.slotHashAria').replace('{label}', label)}
                  className="min-w-0 flex-1 break-all rounded border px-2.5 py-1.5 font-mono text-[var(--text-xs)]"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: displayed ? 'var(--color-text)' : 'var(--color-text-muted)',
                  }}
                >
                  {state.computing
                    ? t('sha256.computing')
                    : displayed || t('sha256.compare.confirmAbove')}
                </output>
                <button
                  type="button"
                  disabled={!displayed || state.computing}
                  onClick={() => void handleCopy(side, state.hash)}
                  aria-label={t('sha256.compare.copySlotAria').replace('{label}', label)}
                  className="inline-flex h-8 shrink-0 items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium disabled:opacity-45"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: copiedSide === side ? 'var(--color-accent)' : 'var(--color-text)',
                  }}
                >
                  {copiedSide === side ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                  <span>{copiedSide === side ? t('sha256.copied') : t('sha256.copy')}</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-[var(--space-4)]">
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
        <p className="leading-snug">{t('sha256.compare.note')}</p>
      </div>

      <div className="grid gap-[var(--space-4)] md:grid-cols-2">
        {renderSlotCard('a', t('sha256.compare.fileA'), slotA.file, slotA.slot, slotA.setFiles, slotA.confirmLarge)}
        {renderSlotCard('b', t('sha256.compare.fileB'), slotB.file, slotB.slot, slotB.setFiles, slotB.confirmLarge)}
      </div>

      <div className="flex items-center justify-end">
        <label
          className="flex cursor-pointer items-center gap-2 text-[var(--text-xs)]"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <input
            type="checkbox"
            checked={uppercase}
            onChange={(e) => onUppercaseChange(e.target.checked)}
            className="h-3.5 w-3.5 accent-[var(--color-accent)]"
          />
          <span>{t('sha256.uppercase')}</span>
        </label>
      </div>

      {bothReady && slotA.file && slotB.file && (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col gap-2 rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:flex-row sm:items-center sm:justify-between"
          style={{
            backgroundColor: areIdentical
              ? 'rgba(21, 128, 61, 0.12)'
              : 'var(--color-error-soft)',
            borderColor: areIdentical ? '#15803d' : 'var(--color-error)',
            color: areIdentical ? '#15803d' : 'var(--color-error)',
          }}
        >
          <div className="flex items-start gap-2.5">
            {areIdentical ? (
              <CheckCircle2 size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
            ) : (
              <XCircle size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
            )}
            <div>
              <p className="text-[var(--text-base)] font-semibold">
                {areIdentical ? t('sha256.compare.identical') : t('sha256.compare.different')}
              </p>
              <p className="text-[var(--text-xs)] opacity-90">
                {areIdentical
                  ? t('sha256.compare.identicalDetail').replace('{bytes}', slotA.file.size.toLocaleString())
                  : slotA.file.size !== slotB.file.size
                    ? t('sha256.compare.sizeDifferDetail')
                        .replace('{bytesA}', slotA.file.size.toLocaleString())
                        .replace('{bytesB}', slotB.file.size.toLocaleString())
                    : t('sha256.compare.hashDifferDetail').replace('{bytes}', slotA.file.size.toLocaleString())}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
