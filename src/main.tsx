import {createRoot} from 'react-dom/client';
import '@fontsource/noto-sans-devanagari/devanagari-400.css';
import '@fontsource/noto-sans-devanagari/devanagari-600.css';
import App from './App.tsx';
import {reloadOnceForChunkError} from './lib/chunkReload';
import './index.css';

window.addEventListener('vite:preloadError', (event) => {
  if (reloadOnceForChunkError()) {
    event.preventDefault();
  }
});

createRoot(document.getElementById('root')!).render(<App />);

if ('serviceWorker' in navigator) {
  if (import.meta.env.PROD) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Ignore registration failures in restricted preview contexts
      });
    });
  } else {
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) =>
        Promise.all(registrations.map((registration) => registration.unregister()))
      )
      .catch(() => {
        // Ignore cleanup failures in restricted preview contexts
      });

    if ('caches' in window) {
      caches
        .keys()
        .then((keys) =>
          Promise.all(
            keys
              .filter((key) => key.startsWith('private-toolkit-'))
              .map((key) => caches.delete(key))
          )
        )
        .catch(() => {
          // Ignore cache cleanup failures
        });
    }
  }
}

