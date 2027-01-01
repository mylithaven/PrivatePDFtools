import type { Dispatch, SetStateAction } from 'react';
import { Trash2 } from 'lucide-react';
import { useI18n } from '../../../i18n';
import type { SignOverlayItem } from '../../../services/signPdfService';

export interface PlacementSettingsPanelProps {
  items: SignOverlayItem[];
  selectedId: string | null;
  selectedItem: SignOverlayItem | null;
  currentPage: number;
  outputFilename: string;
  isSaving: boolean;
  setItems: Dispatch<SetStateAction<SignOverlayItem[]>>;
  setSelectedId: (id: string | null) => void;
  onPageChange: (page: number) => void;
  onOutputFilenameChange: (name: string) => void;
  onMutate: () => void;
  showFilename?: boolean;
}

export function PlacementSettingsPanel({
  items,
  selectedId,
  selectedItem,
  currentPage,
  outputFilename,
  isSaving,
  setItems,
  setSelectedId,
  onPageChange,
  onOutputFilenameChange,
  onMutate,
  showFilename = true,
}: PlacementSettingsPanelProps) {
  const { t } = useI18n();

  return (
    <>
      {/* Selected item quick controls */}
      {selectedItem && (
        <div
          className="flex flex-wrap items-center justify-between gap-[var(--space-3)] rounded-[var(--radius-md)] border p-[var(--space-3)]"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div className="flex flex-wrap items-center gap-[var(--space-3)]">
            <span className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
              {t('signPdf.selectedPrefix')}{' '}
              {selectedItem.kind === 'signature'
                ? t('signPdf.kindSignature')
                : selectedItem.kind === 'date'
                  ? t('signPdf.kindDate')
                  : t('signPdf.kindText')}{' '}
              ({t('signPdf.pageShort')} {selectedItem.pageNumber})
            </span>
            {selectedItem.kind === 'signature' ? (
              <label className="flex items-center gap-2 text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                <span>{t('signPdf.widthLabel')}</span>
                <input
                  type="range"
                  min={8}
                  max={80}
                  step={1}
                  value={Math.round(selectedItem.width * 100)}
                  onChange={(e) => {
                    const nextW = Number(e.target.value) / 100;
                    setItems((prev) =>
                      prev.map((it) => {
                        if (it.id !== selectedItem.id || it.kind !== 'signature') return it;
                        const ratio = it.width / Math.max(0.01, it.height);
                        const clampedW = Math.min(1 - it.x, nextW);
                        const nextH = Math.min(1 - it.y, clampedW / ratio);
                        return { ...it, width: nextH * ratio, height: nextH };
                      })
                    );
                    onMutate();
                  }}
                  className="w-28 accent-[var(--color-accent)]"
                />
                <span className="tabular-nums">{Math.round(selectedItem.width * 100)}%</span>
              </label>
            ) : (
              <label className="flex items-center gap-2 text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                <span>{t('signPdf.sizeLabel')}</span>
                <input
                  type="range"
                  min={8}
                  max={48}
                  step={1}
                  value={selectedItem.fontSizePt}
                  onChange={(e) => {
                    const nextSize = Number(e.target.value);
                    setItems((prev) =>
                      prev.map((it) =>
                        it.id === selectedItem.id && it.kind !== 'signature'
                          ? { ...it, fontSizePt: nextSize }
                          : it
                      )
                    );
                    onMutate();
                  }}
                  className="w-28 accent-[var(--color-accent)]"
                />
                <span className="tabular-nums">{selectedItem.fontSizePt} pt</span>
              </label>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setItems((prev) => prev.filter((it) => it.id !== selectedItem.id));
              setSelectedId(null);
              onMutate();
            }}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-error)',
            }}
          >
            <Trash2 size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('signPdf.remove')}</span>
          </button>
        </div>
      )}

      {/* All placed items list */}
      {items.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {items.map((it) => {
            const active = it.id === selectedId;
            const label =
              it.kind === 'signature'
                ? t('signPdf.kindSignature')
                : it.text.length > 18
                  ? `${it.text.slice(0, 18)}…`
                  : it.text;
            return (
              <button
                key={it.id}
                type="button"
                onClick={() => {
                  setSelectedId(it.id);
                  if (it.pageNumber !== currentPage) {
                    onPageChange(it.pageNumber);
                  }
                }}
                className="inline-flex min-h-[32px] items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium"
                style={{
                  backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-surface)',
                  borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                  color: active ? 'var(--color-accent)' : 'var(--color-text)',
                }}
              >
                <span>{label}</span>
                <span style={{ color: 'var(--color-text-muted)' }}>
                  {t('signPdf.pageShort')}
                  {it.pageNumber}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {showFilename && (
        <div className="max-w-sm space-y-1.5 pt-1">
          <label
            htmlFor="sign-pdf-filename"
            className="block text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('signPdf.outputFilenameLabel')}
          </label>
          <input
            id="sign-pdf-filename"
            type="text"
            value={outputFilename}
            disabled={isSaving}
            onChange={(e) => {
              onOutputFilenameChange(e.target.value);
              onMutate();
            }}
            placeholder="signed-document"
            className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
        </div>
      )}
    </>
  );
}
