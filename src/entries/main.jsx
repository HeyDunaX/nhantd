import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '../styles/portfolio.css';
import { ThemeProvider } from '../components/ThemeProvider';
import { PortfolioPage } from '../pages/PortfolioPage';

const rootEl = document.getElementById('root');
const app = (
  <ThemeProvider>
    <PortfolioPage />
  </ThemeProvider>
);

if (rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
