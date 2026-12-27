import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { ItemLanguageProvider } from './lib/itemLanguage.tsx';
import './index.css';

declare global {
  interface Window {
    __obRecoverApp?: () => void;
  }
}

window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  if (typeof window.__obRecoverApp === 'function') {
    window.__obRecoverApp();
  } else {
    window.location.reload();
  }
});

if ('serviceWorker' in navigator) {
  let refreshing = false;
  const hadController = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || refreshing) return;
    refreshing = true;
    window.location.reload();
  });
}

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <ItemLanguageProvider>
      <App />
    </ItemLanguageProvider>
  </ErrorBoundary>
);
