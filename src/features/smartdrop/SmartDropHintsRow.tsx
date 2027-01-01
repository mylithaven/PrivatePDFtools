import {
  AlertTriangle,
  Copy,
  FileCode2,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Lock,
  MailCheck,
  MapPinOff,
  Maximize2,
  Minimize2,
  QrCode,
  ScanText,
  Scissors,
  Shield,
} from 'lucide-react';
import { useI18n, type TranslationKey } from '../../i18n';
import { MAX_HINT_INSPECTION_FILES, type SmartDropHint, type SmartDropHintKind } from './smartDropHints';
import type { OcrHintLanguage } from './smartDropStructuredHints';
import { getFileKindLabel } from './smartDropUtils';

export interface SmartDropHintsRowProps {
  hints: SmartDropHint[];
  filenameCues?: SmartDropHint[];
  detectingHints?: boolean;
  totalFilesCount?: number;
  onHintClick?: (hint: SmartDropHint, targetPathOverride?: string) => void;
}

const OCR_LANGUAGE_OPTIONS: ReadonlyArray<{ lang: OcrHintLanguage; label: string }> = [
  { lang: 'en', label: 'English' },
  { lang: 'hi', label: 'हिन्दी' },
  { lang: 'mr', label: 'मराठी' },
];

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

  if (hint.id === 'invalid-json') {
    if (
      hint.count === 1 &&
      typeof hint.jsonErrorLine === 'number' &&
      typeof hint.jsonErrorColumn === 'number'
    ) {
      return {
        label: t('smartDrop.hints.invalidJsonWithLoc')
          .replace('{line}', String(hint.jsonErrorLine))
          .replace('{col}', String(hint.jsonErrorColumn)),
        Icon: FileCode2,
      };
    }
    return {
      label: t('smartDrop.hints.invalidJsonGeneric').replace('{count}', countStr),
      Icon: FileCode2,
    };
  }

  if (hint.id === 'csv-table') {
    if (hint.count === 1 && typeof hint.csvRows === 'number' && typeof hint.csvCols === 'number') {
      return {
        label: t('smartDrop.hints.csvTableSingle')
          .replace('{rows}', String(hint.csvRows))
          .replace('{cols}', String(hint.csvCols)),
        Icon: FileSpreadsheet,
      };
    }
    return {
      label: t('smartDrop.hints.csvTableMany')
        .replace('{count}', countStr)
        .replace('{rows}', String(hint.csvRows ?? hint.count)),
      Icon: FileSpreadsheet,
    };
  }

  if (hint.id === 'eml-auth') {
    return {
      label: t('smartDrop.hints.emlAuthBadge').replace(
        '{summary}',
        hint.emlAuthSummary ?? ''
      ),
      Icon: MailCheck,
    };
  }

  const meta: Record<
    Exclude<
      SmartDropHintKind,
      'extension-mismatch' | 'multipage-pdf' | 'invalid-json' | 'csv-table' | 'eml-auth'
    >,
    { key: TranslationKey; Icon: typeof Lock }
  > = {
    'locked-file': { key: 'smartDrop.hints.lockedFile', Icon: Lock },
    'locked-pdf': { key: 'smartDrop.hints.lockedPdf', Icon: Lock },
    'encrypted-zip': { key: 'smartDrop.hints.encryptedZip', Icon: Lock },
    'scanned-pdf': { key: 'smartDrop.hints.scannedPdf', Icon: ScanText },
    'image-ocr': { key: 'smartDrop.hints.imageOcr', Icon: ScanText },
    'gps-photo': { key: 'smartDrop.hints.gpsPhoto', Icon: MapPinOff },
    'heic-image': { key: 'smartDrop.hints.heicImage', Icon: ImageIcon },
    'tall-screenshot': { key: 'smartDrop.hints.tallScreenshot', Icon: Scissors },
    'small-square-icon': { key: 'smartDrop.hints.smallSquareIcon', Icon: ImageIcon },
    'large-dimensions': { key: 'smartDrop.hints.largeDimensions', Icon: Maximize2 },
    'qr-image': { key: 'smartDrop.hints.qrImage', Icon: QrCode },
    'large-pdf': { key: 'smartDrop.hints.largeFile', Icon: Minimize2 },
    'large-image': { key: 'smartDrop.hints.largeFile', Icon: Minimize2 },
    'large-other': { key: 'smartDrop.hints.largeOther', Icon: AlertTriangle },
    'duplicate-files': { key: 'smartDrop.hints.duplicateFiles', Icon: Copy },
    'cue-id-redact': { key: 'smartDrop.cues.idRedact', Icon: Shield },
    'cue-id-card-merge': { key: 'smartDrop.cues.idCardMerge', Icon: ImageIcon },
    'cue-id-blur': { key: 'smartDrop.cues.idBlur', Icon: Shield },
    'cue-passport-sheet': { key: 'smartDrop.cues.passportSheet', Icon: ImageIcon },
    'cue-form-image-50kb': { key: 'smartDrop.cues.formImage50Kb', Icon: Minimize2 },
    'cue-doc-pdf-200kb': { key: 'smartDrop.cues.docPdf200Kb', Icon: Minimize2 },
    'cue-doc-image-200kb': { key: 'smartDrop.cues.docImage200Kb', Icon: Minimize2 },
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
  filenameCues = [],
  detectingHints = false,
  totalFilesCount,
  onHintClick,
}: SmartDropHintsRowProps) {
  const { locale, t } = useI18n();
  const showCapNote =
    typeof totalFilesCount === 'number' && totalFilesCount > MAX_HINT_INSPECTION_FILES;
  const allHints = filenameCues.length > 0 ? [...hints, ...filenameCues] : hints;

  if (allHints.length === 0 && !detectingHints && !showCapNote) {
    return null;
  }

  const fallbackPreferredLang: OcrHintLanguage =
    locale === 'hi' || locale === 'mr' ? locale : 'en';

  return (
    <div
      aria-label={t('smartDrop.hints.ariaLabel')}
      className="space-y-[var(--space-2)]"
    >
      {(allHints.length > 0 || detectingHints) && (
        <div className="flex flex-wrap items-center gap-[var(--space-2)]">
          {allHints.map((hint) => {
            const { label, Icon } = getHintDisplayMeta(hint, t);

            if (hint.ocrLanguagePaths) {
              const langPaths = hint.ocrLanguagePaths;
              const preferredLang = hint.suggestedOcrLang ?? fallbackPreferredLang;
              return (
                <div
                  key={hint.id}
                  className="flex flex-wrap items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-2)] py-1"
                  style={{
                    backgroundColor: 'var(--color-accent-soft)',
                    borderColor: 'var(--color-accent)',
                  }}
                >
                  <span
                    className="inline-flex items-center gap-1.5 px-1 text-[var(--text-xs)] font-medium"
                    style={{ color: 'var(--color-accent)' }}
                  >
                    <Icon size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </span>
                  <div className="flex flex-wrap items-center gap-1">
                    {OCR_LANGUAGE_OPTIONS.map((opt) => {
                      const isPreferred = opt.lang === preferredLang;
                      return (
                        <button
                          key={opt.lang}
                          type="button"
                          onClick={() => onHintClick?.(hint, langPaths[opt.lang])}
                          aria-label={t('smartDrop.hints.ocrLangAriaSuffix').replace('{lang}', opt.label)}
                          className="inline-flex min-h-[44px] items-center rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-semibold transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none sm:min-h-[36px]"
                          style={{
                            backgroundColor: isPreferred ? 'var(--color-accent)' : 'var(--color-surface)',
                            borderColor: isPreferred ? 'var(--color-accent)' : 'var(--color-border)',
                            color: isPreferred ? '#ffffff' : 'var(--color-text)',
                            outlineColor: 'var(--color-accent)',
                          }}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            }

            const isActionable = Boolean(hint.targetPath || hint.id === 'duplicate-files');
            const isFilenameCue = hint.id.startsWith('cue-');
            const isWarningHint =
              hint.id === 'locked-file' ||
              hint.id === 'locked-pdf' ||
              hint.id === 'encrypted-zip' ||
              hint.id === 'invalid-json' ||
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
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-left text-[var(--text-xs)] font-medium transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
                style={
                  isFilenameCue
                    ? {
                        backgroundColor: 'var(--color-bg)',
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-text)',
                        outlineColor: 'var(--color-accent)',
                      }
                    : {
                        backgroundColor: isWarningHint
                          ? 'var(--color-warning-soft)'
                          : 'var(--color-accent-soft)',
                        borderColor: isWarningHint ? 'var(--color-border)' : 'var(--color-accent)',
                        color: isWarningHint ? 'var(--color-warning)' : 'var(--color-accent)',
                        outlineColor: 'var(--color-accent)',
                      }
                }
              >
                <Icon
                  size={14}
                  strokeWidth={1.75}
                  className="shrink-0"
                  style={isFilenameCue ? { color: 'var(--color-accent)' } : undefined}
                  aria-hidden="true"
                />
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
