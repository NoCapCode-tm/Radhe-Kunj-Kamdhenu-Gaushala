import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from './components/SEO/SEOHead.jsx';
import './styles/fonts.js';
import './styles/tokens.css';
import './styles/global.css';
import { App } from './App.jsx';

const rootElement = document.getElementById('root');

const appTree = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);

function normalizeRoute(path) {
  if (!path) return '/';
  let clean = path.replace(/\/+$/, '') || '/';
  clean = clean.replace(/\.html$/i, '') || '/';
  if (clean === '/index') clean = '/';
  return clean;
}

if (rootElement) {
  const hasPrerenderedMarkup = rootElement.firstElementChild !== null;
  const prerenderedRoute = rootElement.getAttribute('data-route');
  const currentPath = normalizeRoute(window.location.pathname);
  const normalizedPrerendered = prerenderedRoute ? normalizeRoute(prerenderedRoute) : null;

  const matchesPrerenderedRoute =
    normalizedPrerendered === currentPath || normalizedPrerendered === '/404';

  if (hasPrerenderedMarkup && matchesPrerenderedRoute) {
    hydrateRoot(rootElement, appTree);
  } else {
    createRoot(rootElement).render(appTree);
  }
}
