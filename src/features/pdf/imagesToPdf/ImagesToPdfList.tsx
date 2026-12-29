import { ArrowDown, ArrowUp, X } from 'lucide-react';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { ImagesToPdfItem } from './useImagesToPdfState';

export interface ImagesToPdfListProps {
  items: readonly ImagesToPdfItem[];
  disabled: boolean;
  onMove: (fromIndex: number, toIndex: number) => void;
  onRemove: (id: string) => void;
}

export function ImagesToPdfList({
  items,
  disabled,
  onMove,
  onRemove,
}: ImagesToPdfListProps) {
  const { t } = useI18n();

  if (items.length === 0) return null;

  return (
    <div className="space-y-[var(--space-2)]">
      <p
        className="px-1 tabular-nums"
        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
      >
        {items.length}{' '}
        {items.length === 1
          ? t('imagesToPdf.imageSingular')
          : t('imagesToPdf.imagePlural')}
      </p>

      <ul
        className="divide-y overflow-hidden rounded-[var(--radius-lg)] border"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        {items.map((item, index) => (
          <li
            key={item.id}
            className="flex items-center gap-[var(--space-3)] p-[var(--space-3)]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div
              className="h-14 w-14 shrink-0 overflow-hidden rounded-[var(--radius-sm)] border"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
              }}
            >
              <img
                src={item.previewUrl}
                alt={item.file.name}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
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
              </p>
            </div>

            <div className="flex shrink-0 items-center">
              <button
                type="button"
                onClick={() => onMove(index, index - 1)}
                disabled={disabled || index === 0}
                aria-label={t('imagesToPdf.moveUpAria').replace('{name}', item.file.name)}
                className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-30"
                style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
              >
                <ArrowUp size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onMove(index, index + 1)}
                disabled={disabled || index === items.length - 1}
                aria-label={t('imagesToPdf.moveDownAria').replace('{name}', item.file.name)}
                className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-30"
                style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
              >
                <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                disabled={disabled}
                aria-label={t('imagesToPdf.removeAria').replace('{name}', item.file.name)}
                className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-30"
                style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
              >
                <X size={17} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
