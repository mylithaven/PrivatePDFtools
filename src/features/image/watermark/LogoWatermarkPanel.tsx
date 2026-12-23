import { FileDropzone } from '../../../components/FileDropzone';

export interface LogoWatermarkPanelProps {
  logoFiles: File[];
  logoPreviewUrl: string | null;
  logoError: string | null;
  disabled: boolean;
  onLogoChange: (files: File[]) => void;
}

export function LogoWatermarkPanel({
  logoFiles,
  logoPreviewUrl,
  logoError,
  disabled,
  onLogoChange,
}: LogoWatermarkPanelProps) {
  return (
    <div className="space-y-[var(--space-3)]">
      <FileDropzone
        files={logoFiles}
        onFilesChange={onLogoChange}
        accept="image/png,image/webp,image/jpeg,image/svg+xml,.png,.webp,.jpg,.jpeg,.svg"
        multiple={false}
        disabled={disabled}
        label={logoFiles.length > 0 ? 'Replace logo image' : 'Choose a logo image'}
        hint="Transparent PNG or WebP works best."
        showFileList={false}
      />
      {logoPreviewUrl && logoFiles[0] && (
        <div
          className="flex items-center gap-[var(--space-3)] rounded-[var(--radius-md)] border p-[var(--space-2)]"
          style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
        >
          <img
            src={logoPreviewUrl}
            alt="Watermark logo preview"
            className="h-12 w-12 rounded-[var(--radius-sm)] object-contain"
          />
          <span className="truncate text-[var(--text-sm)]" style={{ color: 'var(--color-text)' }}>
            {logoFiles[0].name}
          </span>
        </div>
      )}
      {logoError && (
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
          {logoError}
        </p>
      )}
    </div>
  );
}
