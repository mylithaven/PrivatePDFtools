import { DownloadButton } from '../../../components/DownloadButton';
import type { RemoveBackgroundResult } from '../../../services/removeBgService';

const CHECKER_BG_STYLE = {
  backgroundImage:
    'linear-gradient(45deg, rgba(148,163,184,0.28) 25%, transparent 25%), linear-gradient(-45deg, rgba(148,163,184,0.28) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(148,163,184,0.28) 75%), linear-gradient(-45deg, transparent 75%, rgba(148,163,184,0.28) 75%)',
  backgroundSize: '16px 16px',
  backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0',
};

export interface RemoveBgPreviewProps {
  inputPreviewUrl: string | null;
  result: RemoveBackgroundResult | null;
  originalFileName: string;
}

export function RemoveBgPreview({ inputPreviewUrl, result, originalFileName }: RemoveBgPreviewProps) {
  if (!inputPreviewUrl) return null;

  const baseName = originalFileName.replace(/\.[^/.]+$/, '');
  const outputName = `${baseName}-transparent.png`;

  return (
    <div className="mt-[var(--space-6)] grid grid-cols-1 gap-[var(--space-5)] md:grid-cols-2">
      <div className="rounded-[var(--radius-lg)] border p-[var(--space-4)]" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
          Original Photo
        </h3>
        <div className="relative flex aspect-4/3 items-center justify-center overflow-hidden rounded-[var(--radius-md)] bg-black/5 dark:bg-white/5">
          <img src={inputPreviewUrl} alt="Original" className="max-h-full max-w-full object-contain" />
        </div>
      </div>

      <div className="rounded-[var(--radius-lg)] border p-[var(--space-4)]" style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
          Transparent Result (PNG)
        </h3>
        <div className="relative flex aspect-4/3 items-center justify-center overflow-hidden rounded-[var(--radius-md)]" style={CHECKER_BG_STYLE}>
          {result ? (
            <img src={result.previewUrl} alt="Background Removed" className="max-h-full max-w-full object-contain" />
          ) : (
            <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Processing result will appear here…</div>
          )}
        </div>
        {result && (
          <div className="mt-4 flex justify-end">
            <DownloadButton blob={result.blob} filename={outputName} label="Download Transparent PNG" />
          </div>
        )}
      </div>
    </div>
  );
}
