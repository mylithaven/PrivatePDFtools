import {
  FileArchive,
  File as FileIcon,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import { useI18n } from '../../i18n';
import type { FileKind } from '../../lib/fileKinds';
import { formatFileSize } from '../../lib/format';

export interface SmartDropQueueListItem {
  file: File;
  index: number;
  kind: FileKind | undefined;
  removable: boolean;
}

export interface SmartDropQueueFileListProps {
  items: readonly SmartDropQueueListItem[];
  onRemoveFile: (index: number) => void;
}

function getKindIcon(kind: FileKind | undefined) {
  switch (kind) {
    case 'image': return ImageIcon;
    case 'zip': return FileArchive;
    case 'xlsx': return FileSpreadsheet;
    case 'pdf':
    case 'docx':
    case 'pptx':
    case 'text':
      return FileText;
    default: return FileIcon;
  }
}

export function SmartDropQueueFileList({ items, onRemoveFile }: SmartDropQueueFileListProps) {
  const { t } = useI18n();

  return (
    <ul
      className="mt-[var(--space-3)] flex flex-nowrap gap-[var(--space-2)] overflow-x-auto pb-1 md:max-h-[160px] md:flex-wrap md:overflow-y-auto md:pb-0 lg:max-h-[340px] lg:flex-col lg:flex-nowrap lg:gap-0 lg:divide-y lg:overflow-x-hidden lg:pr-0.5"
      style={{ borderColor: 'var(--color-border)' }}
    >
      {items.map(({ file, index, kind, removable }) => {
        const Icon = getKindIcon(kind);
        return (
          <li
            key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
            className={`flex min-w-0 shrink-0 items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border pl-[var(--space-2)] ${
              removable ? 'pr-0.5' : 'pr-[var(--space-2)] py-2'
            } md:max-w-full lg:w-full lg:rounded-none lg:border-0 lg:bg-transparent lg:py-1.5 lg:pl-0 lg:pr-0`}
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
            }}
          >
            <Icon size={15} strokeWidth={1.75} className="shrink-0" style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
            <span
              className="max-w-[140px] truncate text-[var(--text-xs)] font-medium sm:max-w-[180px] lg:max-w-none lg:flex-1"
              style={{ color: 'var(--color-text)' }}
              title={file.name}
            >
              {file.name}
            </span>
            <span className="shrink-0 tabular-nums text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
              {formatFileSize(file.size)}
            </span>
            {removable && (
              <button
                type="button"
                onClick={() => onRemoveFile(index)}
                aria-label={`${t('smartDrop.removeFilePrefix')}${file.name}`}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 lg:h-9 lg:w-9"
                style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
              >
                <X size={15} strokeWidth={1.75} aria-hidden="true" />
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
