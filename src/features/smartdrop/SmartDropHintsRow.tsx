import {
  AlertTriangle,
  Copy,
  FileText,
  Image as ImageIcon,
  Lock,
  MapPinOff,
  Minimize2,
  ScanText,
} from 'lucide-react';
import { useI18n, type TranslationKey } from '../../i18n';
import { MAX_HINT_INSPECTION_FILES, type SmartDropHint, type SmartDropHintKind } from './smartDropHints';
import { getFileKindLabel } from './smartDropUtils';

export interface SmartDropHintsRowProps {
  hints: SmartDropHint[];
  detectingHints?: boolean;
  totalFilesCount?: number;
  onHintClick?: (hint: SmartDropHint) => void;
}

function getHintDisplayMeta(
  hint: SmartDropHint,
  t: (key: TranslationKey) => string
): { label: string; Icon: typeof Lock } {
  const countStr = String(hint.count);

  if (hint.id === 'extension-mismatch') {
    const knownKinds = (hint.detectedKinds ?? []).filter((kind) => kind !== 'unknown');
    if (knownKinds.length > 0) {
      const kindNames = knownKinds.map((kind) => getFileKindLabel(kind, t)).join(', ');
      return {
        label: t('smartDrop.hints.extensionMismatch')
          .replace('{kind}', kindNames)
          .replace('{count}', countStr),
        Icon: AlertTriangle,
      };
    }
    return {
      label: t('smartDrop.hints.extensionMismatchGeneric').replace('{count}', countStr),
      Icon: AlertTriangle,
    };
  }

  if (hint.id === 'multipage-pdf') {
    return {
      label: t('smartDrop.hints.multiPagePdf').replace(
        '{pages}',
        String(hint.totalPages ?? hint.count)
      ),
      Icon: FileText,
    };
  }

  const meta: Record<
    Exclude<SmartDropHintKind, 'extension-mismatch' | 'multipage-pdf'>,
    { key: TranslationKey; Icon: typeof Lock }
  > = {
    'locked-file': { key: 'smartDrop.hints.lockedFile', Icon: Lock },
    'locked-pdf': { key: 'smartDrop.hints.lockedPdf', Icon: Lock },
    'scanned-pdf': { key: 'smartDrop.hints.scannedPdf', Icon: ScanText },
    'gps-photo': { key: 'smartDrop.hints.gpsPhoto', Icon: MapPinOff },
    'heic-image': { key: 'smartDrop.hints.heicImage', Icon: ImageIcon },
    'large-pdf': { key: 'smartDrop.hints.largeFile', Icon: Minimize2 },
    'large-image': { key: 'smartDrop.hints.largeFile', Icon: Minimize2 },
    'large-other': { key: 'smartDrop.hints.largeOther', Icon: AlertTriangle },
    'duplicate-files': { key: 'smartDrop.hints.duplicateFiles', Icon: Copy },
  };
  const { key, Icon } = meta[hint.id];
  return {
    label: t(key).replace('{count}', countStr),
    Icon,
  };
}

/**
 * Shared local hint chips for both SmartDropFileList (homepage) and
 * SmartDropQueuePanel (/smartdrop).
 */
export function SmartDropHintsRow({
  hints,
  detectingHints = false,
  totalFilesCount,
  onHintClick,
}: SmartDropHintsRowProps) {
  const { t } = useI18n();
  const showCapNote =
    typeof totalFilesCount === 'number' && totalFilesCount > MAX_HINT_INSPECTION_FILES;

  if (hints.length === 0 && !detectingHints && !showCapNote) {
    return null;
  }

  return (
    <div
      aria-label={t('smartDrop.hints.ariaLabel')}
      className="space-y-[var(--space-2)]"
    >
      {(hints.length > 0 || detectingHints) && (
        <div className="flex flex-wrap items-center gap-[var(--space-2)]">
          {hints.map((hint) => {
            const { label, Icon } = getHintDisplayMeta(hint, t);
            const isActionable = Boolean(hint.targetPath || hint.id === 'duplicate-files');
            const isWarningHint =
              hint.id === 'locked-file' ||
              hint.id === 'locked-pdf' ||
              hint.id === 'gps-photo' ||
              hint.id === 'extension-mismatch' ||
              hint.id === 'large-other' ||
              hint.id === 'duplicate-files';

            if (!isActionable) {
              return (
                <span
                  key={hint.id}
                  role="status"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-medium"
                  style={{
                    backgroundColor: 'var(--color-warning-soft)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-warning)',
                  }}
                >
                  <Icon size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </span>
              );
            }

            return (
              <button
                key={hint.id}
                type="button"
                onClick={() => onHintClick?.(hint)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-left text-[var(--text-xs)] font-medium transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
                style={{
                  backgroundColor: isWarningHint
                    ? 'var(--color-warning-soft)'
                    : 'var(--color-accent-soft)',
                  borderColor: isWarningHint ? 'var(--color-border)' : 'var(--color-accent)',
                  color: isWarningHint ? 'var(--color-warning)' : 'var(--color-accent)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                <Icon size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}

          {detectingHints && (
            <span className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
              {t('smartDrop.hints.checking')}
            </span>
          )}
        </div>
      )}

      {showCapNote && (
        <p className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
          {t('smartDrop.hints.scanLimitNote')
            .replace('{limit}', String(MAX_HINT_INSPECTION_FILES))
            .replace('{total}', String(totalFilesCount))}
        </p>
      )}
    </div>
  );
}
