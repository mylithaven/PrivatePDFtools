import type { DragEvent } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  FileText,
  GripVertical,
  Loader2,
  X,
} from 'lucide-react';
import { PdfPasswordPrompt } from '../../../components/PdfPasswordPrompt';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { PdfItem } from './mergePdfHelpers';

export interface MergePdfFileListProps {
  items: PdfItem[];
  allPagesKnown: boolean;
  totalSelectedPages: number;
  isProcessing: boolean;
  dragIndex: number | null;
  dragOverIndex: number | null;
  onDragStart: (index: number) => void;
  onDragOver: (e: DragEvent<HTMLLIElement>, index: number) => void;
  onDrop: (e: DragEvent<HTMLLIElement>, targetIndex: number) => void;
  onDragEnd: () => void;
  onMoveItem: (fromIndex: number, toIndex: number) => void;
  onRemoveItem: (id: string) => void;
  onSubmitPassword: (id: string, file: File, password: string) => void;
}

export function MergePdfFileList({
  items,
  allPagesKnown,
  totalSelectedPages,
  isProcessing,
  dragIndex,
  dragOverIndex,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  onMoveItem,
  onRemoveItem,
  onSubmitPassword,
}: MergePdfFileListProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-2)]">
      <div
        className="flex items-center justify-between px-1"
        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
      >
        <span className="tabular-nums">
          {items.length} {items.length === 1 ? t('mergePdf.fileSingular') : t('mergePdf.filePlural')}
          {allPagesKnown && (
            <>
              {' · '}
              {totalSelectedPages}{' '}
              {totalSelectedPages === 1 ? t('mergePdf.pageSingular') : t('mergePdf.pagePlural')}
            </>
          )}
        </span>
        <span>{t('mergePdf.reorderHint')}</span>
      </div>

      <ul
        className="divide-y overflow-hidden rounded-[var(--radius-lg)] border"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        {items.map((item, index) => {
          const isDropTarget = dragOverIndex === index;
          return (
            <li
              key={item.id}
              draggable={!isProcessing && items.length > 1 && !item.needsPassword}
              onDragStart={() => onDragStart(index)}
              onDragOver={(e) => onDragOver(e, index)}
              onDrop={(e) => onDrop(e, index)}
              onDragEnd={onDragEnd}
              className="space-y-[var(--space-2)] p-[var(--space-3)] transition-colors duration-150"
              style={{
                borderColor: 'var(--color-border)',
                backgroundColor: isDropTarget ? 'var(--color-accent-soft)' : 'transparent',
                opacity: dragIndex === index ? 0.55 : 1,
              }}
            >
              <div className="flex items-center gap-[var(--space-3)]">
                <span
                  className="hidden shrink-0 cursor-grab items-center justify-center active:cursor-grabbing sm:flex"
                  style={{ color: 'var(--color-text-muted)' }}
                  aria-hidden="true"
                >
                  <GripVertical size={16} strokeWidth={1.75} />
                </span>

                <div
                  className="relative flex h-16 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-sm)] border"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  {item.thumbnailLoading && (
                    <Loader2
                      size={16}
                      strokeWidth={2}
                      className="animate-spin"
                      style={{ color: 'var(--color-text-muted)' }}
                      aria-hidden="true"
                    />
                  )}
                  {!item.thumbnailLoading && item.thumbnailUrl && (
                    <img
                      src={item.thumbnailUrl}
                      alt={`${t('mergePdf.previewAltPrefix')} ${item.file.name}`}
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  {!item.thumbnailLoading && !item.thumbnailUrl && (
                    item.thumbnailError ? (
                      <AlertCircle
                        size={18}
                        strokeWidth={1.75}
                        style={{ color: 'var(--color-error)' }}
                        aria-hidden="true"
                      />
                    ) : (
                      <FileText
                        size={18}
                        strokeWidth={1.75}
                        style={{ color: 'var(--color-text-muted)' }}
                        aria-hidden="true"
                      />
                    )
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className="truncate font-medium"
                    style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                  >
                    {item.file.name}
                  </p>
                  <p
                    className="mt-0.5 tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    {index + 1} · {formatFileSize(item.file.size)}
                    {item.pageCount !== null && (
                      <>
                        {' · '}
                        {item.pageCount}{' '}
                        {item.pageCount === 1 ? t('mergePdf.pageSingular') : t('mergePdf.pagePlural')}
                      </>
                    )}
                    {item.needsPassword && ` · ${t('mergePdf.passwordRequired')}`}
                  </p>
                  {item.thumbnailError && (
                    <p
                      className="mt-1 text-[var(--text-xs)]"
                      style={{ color: 'var(--color-error)' }}
                    >
                      {item.thumbnailError}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center">
                  <button
                    type="button"
                    onClick={() => onMoveItem(index, index - 1)}
                    disabled={isProcessing || index === 0}
                    aria-label={`${t('mergePdf.moveUpPrefix')} ${item.file.name} ${t('mergePdf.moveUpSuffix')}`}
                    className="flex h-11 w-10 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-30"
                    style={{
                      color: 'var(--color-text-muted)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    <ArrowUp size={16} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onMoveItem(index, index + 1)}
                    disabled={isProcessing || index === items.length - 1}
                    aria-label={`${t('mergePdf.moveDownPrefix')} ${item.file.name} ${t('mergePdf.moveDownSuffix')}`}
                    className="flex h-11 w-10 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-30"
                    style={{
                      color: 'var(--color-text-muted)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    disabled={isProcessing}
                    aria-label={`${t('mergePdf.removePrefix')} ${item.file.name}`}
                    className="flex h-11 w-10 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-30"
                    style={{
                      color: 'var(--color-text-muted)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    <X size={17} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>

              {item.needsPassword && (
                <PdfPasswordPrompt
                  error={item.passwordError}
                  busy={item.thumbnailLoading}
                  note={t('mergePdf.passwordNote')}
                  onSubmit={(pwd) => onSubmitPassword(item.id, item.file, pwd)}
                />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
