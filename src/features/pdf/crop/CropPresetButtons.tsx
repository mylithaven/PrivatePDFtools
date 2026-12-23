import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import type { NormalizedCropBox } from '../../../services/cropPdfService';
import { DEFAULT_CROP, PRESETS } from './cropBoxGeometry';

export interface CropPresetButtonsProps {
  isProcessing: boolean;
  pageLoading: boolean;
  currentPage: number;
  totalPages: number;
  onSelectCropBox: (box: NormalizedCropBox) => void;
  onPageChange: (nextPage: number) => void;
}

export function CropPresetButtons({
  isProcessing,
  pageLoading,
  currentPage,
  totalPages,
  onSelectCropBox,
  onPageChange,
}: CropPresetButtonsProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-[var(--space-3)]">
      <div className="flex flex-wrap items-center gap-1.5">
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            disabled={isProcessing}
            onClick={() => onSelectCropBox(preset.box)}
            className="min-h-[34px] rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {preset.label}
          </button>
        ))}
        <button
          type="button"
          disabled={isProcessing}
          onClick={() => onSelectCropBox(DEFAULT_CROP)}
          aria-label="Reset crop box"
          className="inline-flex min-h-[34px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium disabled:opacity-50"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text-muted)',
          }}
        >
          <RotateCcw size={12} strokeWidth={1.75} aria-hidden="true" />
          <span>Reset box</span>
        </button>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Previous page"
            disabled={currentPage <= 1 || pageLoading}
            onClick={() => onPageChange(currentPage - 1)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-40"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <ChevronLeft size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
          <span
            className="min-w-[78px] text-center tabular-nums text-[var(--text-xs)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            Page {currentPage} / {totalPages}
          </span>
          <button
            type="button"
            aria-label="Next page"
            disabled={currentPage >= totalPages || pageLoading}
            onClick={() => onPageChange(currentPage + 1)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-40"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <ChevronRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
