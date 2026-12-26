import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { ItemLanguageProvider } from './lib/itemLanguage.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <ItemLanguageProvider>
      <App />
    </ItemLanguageProvider>
  </ErrorBoundary>
);
