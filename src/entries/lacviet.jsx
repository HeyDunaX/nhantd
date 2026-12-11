import React from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/lacviet.css';
import { ThemeProvider } from '../components/ThemeProvider';
import { LacVietPage } from '../pages/LacVietPage';

createRoot(document.getElementById('root')).render(
  <ThemeProvider>
    <LacVietPage />
  </ThemeProvider>
);
