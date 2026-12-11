import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/tokens.css';
import '../styles/portfolio.css';
import '../styles/lacviet.css';
import { ThemeProvider } from '../components/ThemeProvider';
import { LacVietPage } from '../pages/LacVietPage';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <ThemeProvider>
      <LacVietPage />
    </ThemeProvider>
  );
}

createRoot(document.getElementById('root')).render(<App />);
