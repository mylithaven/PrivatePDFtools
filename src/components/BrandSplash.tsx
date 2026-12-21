import { useEffect, useState } from 'react';
import { useI18n } from '../i18n';

const SPLASH_SESSION_KEY = 'private-toolkit-splash-shown';
const SHOW_DURATION_MS = 700;
const FADE_DURATION_MS = 300;

let shownInMemory = false;

function shouldShowSplash(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  if (shownInMemory) {
    return false;
  }
  if (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return false;
  }
  try {
    return window.sessionStorage.getItem(SPLASH_SESSION_KEY) !== '1';
  } catch {
    return true;
  }
}

export function BrandSplash() {
  const { t } = useI18n();
  const [visible, setVisible] = useState<boolean>(() => shouldShowSplash());
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    if (!visible) {
      return;
    }

    shownInMemory = true;
    try {
      window.sessionStorage.setItem(SPLASH_SESSION_KEY, '1');
    } catch {
      // Ignore storage restrictions; in-memory flag still prevents repeat display.
    }

    let removeTimer: number | undefined;
    const fadeTimer = window.setTimeout(() => {
      setHiding(true);
      removeTimer = window.setTimeout(() => {
        setVisible(false);
      }, FADE_DURATION_MS);
    }, SHOW_DURATION_MS);

    return () => {
      window.clearTimeout(fadeTimer);
      if (removeTimer !== undefined) {
        window.clearTimeout(removeTimer);
      }
    };
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <div
      className={hiding ? 'brand-splash brand-splash--hiding' : 'brand-splash'}
      aria-hidden="true"
    >
      <div className="brand-splash__content">
        <img
          src="/favicon.ico"
          alt=""
          width={56}
          height={56}
          className="brand-splash__logo"
        />
        <p className="brand-splash__title">{t('brand.name')}</p>
        <p className="brand-splash__tagline">{t('splash.tagline')}</p>
      </div>
    </div>
  );
}

export default BrandSplash;
