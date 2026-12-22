import { Globe } from 'lucide-react';
import { LOCALES_PUBLISHED, LOCALE_LABELS, useI18n, type Locale } from '../i18n';

export interface LanguageSwitcherProps {
  onSelectLocale: (locale: Locale) => void;
  variant?: 'navbar' | 'footer' | 'drawer';
  className?: string;
}

export function LanguageSwitcher({
  onSelectLocale,
  variant = 'navbar',
  className = '',
}: LanguageSwitcherProps) {
  const { locale, t } = useI18n();
  if (LOCALES_PUBLISHED.length <= 1) {
    return null;
  }
  const isFooter = variant === 'footer';
  const isDrawer = variant === 'drawer';

  return (
    <label
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-[var(--radius-sm)] border transition-colors duration-150 focus-within:outline-2 focus-within:outline-offset-2 ${
        isDrawer ? 'min-h-[44px] w-full justify-between px-3' : isFooter ? 'min-h-[32px] px-2' : 'min-h-[40px] px-2.5'
      } ${className}`}
      style={{
        backgroundColor: isFooter ? 'transparent' : 'var(--color-surface)',
        borderColor: 'var(--color-border)',
        color: isFooter ? 'var(--color-text-muted)' : 'var(--color-text)',
        outlineColor: 'var(--color-accent)',
      }}
    >
      <span className="inline-flex items-center gap-1.5">
        <Globe size={isFooter ? 13 : 15} strokeWidth={1.75} aria-hidden="true" />
        {isDrawer && <span className="text-[var(--text-sm)] font-medium">{t('nav.language')}</span>}
      </span>
      <select
        aria-label={t('nav.language')}
        value={locale}
        onChange={(e) => onSelectLocale(e.target.value as Locale)}
        className={`cursor-pointer bg-transparent font-medium outline-none ${
          isDrawer ? 'text-[var(--text-sm)]' : 'text-[var(--text-xs)]'
        }`}
        style={{
          color: isFooter ? 'var(--color-text)' : 'inherit',
        }}
      >
        {LOCALES_PUBLISHED.map((loc) => (
          <option
            key={loc}
            value={loc}
            style={{
              backgroundColor: 'var(--color-surface)',
              color: 'var(--color-text)',
            }}
          >
            {LOCALE_LABELS[loc]}
          </option>
        ))}
      </select>
    </label>
  );
}

export default LanguageSwitcher;
