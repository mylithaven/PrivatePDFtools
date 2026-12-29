import { useI18n } from '../../i18n';
import type { PdfModifyPermission, PdfPrintPermission } from '../../services/lockPdfService';

export interface LockPdfPermissionsProps {
  ownerPassword: string;
  onOwnerPasswordChange: (val: string) => void;
  showPasswords: boolean;
  printPermission: PdfPrintPermission;
  onPrintPermissionChange: (val: PdfPrintPermission) => void;
  allowExtract: boolean;
  onAllowExtractChange: (val: boolean) => void;
  modifyPermission: PdfModifyPermission;
  onModifyPermissionChange: (val: PdfModifyPermission) => void;
  disabled: boolean;
}

export function LockPdfPermissions({
  ownerPassword,
  onOwnerPasswordChange,
  showPasswords,
  printPermission,
  onPrintPermissionChange,
  allowExtract,
  onAllowExtractChange,
  modifyPermission,
  onModifyPermissionChange,
  disabled,
}: LockPdfPermissionsProps) {
  const { t } = useI18n();

  return (
    <details
      className="rounded-[var(--radius-md)] border p-[var(--space-3)]"
      style={{
        backgroundColor: 'var(--color-bg)',
        borderColor: 'var(--color-border)',
      }}
    >
      <summary
        className="cursor-pointer select-none text-[var(--text-xs)] font-semibold"
        style={{ color: 'var(--color-text)' }}
      >
        {t('lockPdf.permissionsSummary')}
      </summary>

      <div className="mt-[var(--space-3)] space-y-[var(--space-3)]">
        <div className="space-y-1.5">
          <label
            htmlFor="lock-owner-password"
            className="block text-[var(--text-xs)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('lockPdf.ownerPasswordLabel')}
          </label>
          <input
            id="lock-owner-password"
            type={showPasswords ? 'text' : 'password'}
            value={ownerPassword}
            disabled={disabled}
            autoComplete="new-password"
            spellCheck={false}
            onChange={(e) => onOwnerPasswordChange(e.target.value)}
            placeholder={t('lockPdf.ownerPasswordPlaceholder')}
            className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
        </div>

        <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2">
          <label
            htmlFor="lock-print-perm"
            className="space-y-1 text-[var(--text-xs)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            <span className="block">{t('lockPdf.printingLabel')}</span>
            <select
              id="lock-print-perm"
              value={printPermission}
              disabled={disabled}
              onChange={(e) => onPrintPermissionChange(e.target.value as PdfPrintPermission)}
              className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-2.5 text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <option value="full">{t('lockPdf.print.full')}</option>
              <option value="low">{t('lockPdf.print.low')}</option>
              <option value="none">{t('lockPdf.print.none')}</option>
            </select>
          </label>

          <label
            htmlFor="lock-modify-perm"
            className="space-y-1 text-[var(--text-xs)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            <span className="block">{t('lockPdf.editingLabel')}</span>
            <select
              id="lock-modify-perm"
              value={modifyPermission}
              disabled={disabled}
              onChange={(e) => onModifyPermissionChange(e.target.value as PdfModifyPermission)}
              className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-2.5 text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <option value="all">{t('lockPdf.modify.all')}</option>
              <option value="annotate">{t('lockPdf.modify.annotate')}</option>
              <option value="form">{t('lockPdf.modify.form')}</option>
              <option value="assembly">{t('lockPdf.modify.assembly')}</option>
              <option value="none">{t('lockPdf.modify.none')}</option>
            </select>
          </label>
        </div>

        <label
          className="flex min-h-[44px] cursor-pointer items-center gap-2 text-[var(--text-xs)] font-medium"
          style={{ color: 'var(--color-text)' }}
        >
          <input
            type="checkbox"
            checked={allowExtract}
            disabled={disabled}
            onChange={(e) => onAllowExtractChange(e.target.checked)}
            className="h-4 w-4 accent-[var(--color-accent)]"
          />
          <span>{t('lockPdf.allowExtract')}</span>
        </label>

        <p className="text-[var(--text-xs)] leading-snug" style={{ color: 'var(--color-text-muted)' }}>
          {t('lockPdf.permissionsHint')}
        </p>
      </div>
    </details>
  );
}
