import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '../styles/lacviet.css';
import { LacVietPage } from '../pages/LacVietPage';

const rootEl = document.getElementById('root');
const app = <LacVietPage />;

if (rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
