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
        Permissions &amp; owner password (optional)
      </summary>

      <div className="mt-[var(--space-3)] space-y-[var(--space-3)]">
        <div className="space-y-1.5">
          <label
            htmlFor="lock-owner-password"
            className="block text-[var(--text-xs)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            Owner / permissions password (optional)
          </label>
          <input
            id="lock-owner-password"
            type={showPasswords ? 'text' : 'password'}
            value={ownerPassword}
            disabled={disabled}
            autoComplete="new-password"
            spellCheck={false}
            onChange={(e) => onOwnerPasswordChange(e.target.value)}
            placeholder="Separate password to change restrictions"
            className="min-h-[40px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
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
            <span className="block">Printing</span>
            <select
              id="lock-print-perm"
              value={printPermission}
              disabled={disabled}
              onChange={(e) => onPrintPermissionChange(e.target.value as PdfPrintPermission)}
              className="min-h-[40px] w-full rounded-[var(--radius-md)] border px-2.5 text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <option value="full">Allow full printing</option>
              <option value="low">Low resolution only</option>
              <option value="none">Disallow printing</option>
            </select>
          </label>

          <label
            htmlFor="lock-modify-perm"
            className="space-y-1 text-[var(--text-xs)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            <span className="block">Editing</span>
            <select
              id="lock-modify-perm"
              value={modifyPermission}
              disabled={disabled}
              onChange={(e) => onModifyPermissionChange(e.target.value as PdfModifyPermission)}
              className="min-h-[40px] w-full rounded-[var(--radius-md)] border px-2.5 text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <option value="all">Allow all changes</option>
              <option value="annotate">Comments &amp; form filling</option>
              <option value="form">Form filling &amp; signing only</option>
              <option value="assembly">Page assembly only</option>
              <option value="none">Disallow edits</option>
            </select>
          </label>
        </div>

        <label
          className="flex min-h-[36px] cursor-pointer items-center gap-2 text-[var(--text-xs)] font-medium"
          style={{ color: 'var(--color-text)' }}
        >
          <input
            type="checkbox"
            checked={allowExtract}
            disabled={disabled}
            onChange={(e) => onAllowExtractChange(e.target.checked)}
            className="h-4 w-4 accent-[var(--color-accent)]"
          />
          <span>Allow copying text &amp; images</span>
        </label>

        <p className="text-[var(--text-xs)] leading-snug" style={{ color: 'var(--color-text-muted)' }}>
          Viewer restrictions depend on each PDF reader. Setting an open password encrypts the file contents with 256-bit AES.
        </p>
      </div>
    </details>
  );
}
