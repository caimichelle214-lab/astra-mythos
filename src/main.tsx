import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import App from './App';
import './styles/tokens.css';
import './styles/global.css';
import './styles/layout.css';
import './styles/home.css';
import './styles/home-landing.css';
import './styles/pages.css';
import './styles/map.css';
import './styles/detail.css';
import './styles/mythology.css';
import './styles/lab.css';
import './styles/cards.css';

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element not found');
}

createRoot(rootElement).render(
  <StrictMode>
    <LanguageProvider>
      <BrowserRouter basename={routerBasename}>
        <App />
      </BrowserRouter>
    </LanguageProvider>
  </StrictMode>,
);
