import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/global.css';
import { App } from './App';

const rootEl = document.getElementById('root');

if (rootEl) {
  const hasPrerenderedHtml =
    rootEl.innerHTML.trim().length > 0 && !rootEl.innerHTML.includes('<!--app-html-->');

  if (hasPrerenderedHtml) {
    hydrateRoot(
      rootEl,
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  } else {
    createRoot(rootEl).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  }
}
