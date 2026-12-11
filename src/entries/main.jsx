import React from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/portfolio.css';
import { ThemeProvider } from '../components/ThemeProvider';
import { PortfolioPage } from '../pages/PortfolioPage';

createRoot(document.getElementById('root')).render(
  <ThemeProvider>
    <PortfolioPage />
  </ThemeProvider>
);
