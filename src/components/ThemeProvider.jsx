import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';

const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
});

function readClientTheme() {
  if (typeof window === 'undefined') return 'light';
  const stored =
    localStorage.getItem('theme') ||
    localStorage.getItem('profile-theme') ||
    localStorage.getItem('paper-theme');
  if (stored === 'dark' || stored === 'light') return stored;
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export function ThemeProvider({ children }) {
  // Always start with 'light' so SSR HTML and initial client hydration match cleanly.
  // The inline <head> script handles dark data-theme before first paint (zero FOUC).
  const [theme, setTheme] = useState('light');
  const hydratedRef = useRef(false);

  useEffect(() => {
    const initial = readClientTheme();
    hydratedRef.current = true;
    setTheme(initial);
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    const root = document.documentElement;
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#1b1a18' : '#fbfaf7');
    }
    try {
      localStorage.setItem('theme', theme);
      localStorage.setItem('profile-theme', theme);
      localStorage.setItem('paper-theme', theme);
    } catch (_) {}
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    root.classList.add('theme-anim');
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    window.setTimeout(() => root.classList.remove('theme-anim'), 240);
  }, []);

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
