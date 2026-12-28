import { FileDropzone } from '../../../components/FileDropzone';
import { useI18n } from '../../../i18n';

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
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-3)]">
      <FileDropzone
        files={logoFiles}
        onFilesChange={onLogoChange}
        accept="image/png,image/webp,image/jpeg,image/svg+xml,.png,.webp,.jpg,.jpeg,.svg"
        multiple={false}
        receivesIncoming={false}
        disabled={disabled}
        label={
          logoFiles.length > 0 ? t('imageWatermark.logoReplace') : t('imageWatermark.logoChoose')
        }
        hint={t('imageWatermark.logoHint')}
        showFileList={false}
      />
      {logoPreviewUrl && logoFiles[0] && (
        <div
          className="flex items-center gap-[var(--space-3)] rounded-[var(--radius-md)] border p-[var(--space-2)]"
          style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
        >
          <img
            src={logoPreviewUrl}
            alt={t('imageWatermark.logoAlt')}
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
