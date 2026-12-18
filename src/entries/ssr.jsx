import React from 'react';
import { renderToString } from 'react-dom/server';
import { ThemeProvider } from '../components/ThemeProvider';
import { PortfolioPage } from '../pages/PortfolioPage';
import { LacVietPage } from '../pages/LacVietPage';
import cmsData from '../generated/cmsData.json';
import { ACKNOWLEDGEMENTS, HF_URL, LACVIET_I18N, LACVIET_STATS } from '../data/lacvietData';

export function renderPortfolio() {
  return renderToString(
    <ThemeProvider>
      <PortfolioPage />
    </ThemeProvider>
  );
}

export function renderLacViet() {
  return renderToString(<LacVietPage />);
}

export function getSiteSummaryData() {
  return {
    cmsData,
    lacviet: {
      hfUrl: HF_URL,
      stats: LACVIET_STATS,
      story: LACVIET_I18N.en,
      acknowledgements: ACKNOWLEDGEMENTS,
    },
  };
}
