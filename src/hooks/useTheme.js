import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'theme';
const THEME_EVENT = 'portfolio-theme-change';

function getSystemTheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
  } catch {
    // Ignorar errores de acceso a storage
  }
  return getSystemTheme();
}

function applyThemeToDocument(theme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.style.colorScheme = theme;
}

export function useTheme() {
  const [theme, setThemeState] = useState(getInitialTheme);

  useEffect(() => {
    applyThemeToDocument(theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignorar errores de escritura
    }
  }, [theme]);

  // Sincroniza otros ThemeToggle (desktop/móvil) y cambios en otras pestañas
  useEffect(() => {
    const handleThemeChange = (event) => {
      const next = event?.detail;
      if (next === 'dark' || next === 'light') {
        setThemeState((prev) => (prev === next ? prev : next));
      }
    };

    const handleStorage = (event) => {
      if (event.key === STORAGE_KEY && (event.newValue === 'dark' || event.newValue === 'light')) {
        applyThemeToDocument(event.newValue);
        setThemeState(event.newValue);
      }
    };

    window.addEventListener(THEME_EVENT, handleThemeChange);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(THEME_EVENT, handleThemeChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  // Solo sigue cambios del SO si el usuario no fijó preferencia manual
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleSystemChange = (event) => {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored === 'dark' || stored === 'light') return;
      } catch {
        // Continuar con preferencia del sistema
      }
      const next = event.matches ? 'dark' : 'light';
      applyThemeToDocument(next);
      setThemeState(next);
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, []);

  const setTheme = useCallback((nextTheme) => {
    const normalized = nextTheme === 'dark' ? 'dark' : 'light';
    applyThemeToDocument(normalized);
    try {
      window.localStorage.setItem(STORAGE_KEY, normalized);
    } catch {
      // Ignorar errores de escritura
    }
    setThemeState(normalized);
    window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: normalized }));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  return {
    theme,
    isDark: theme === 'dark',
    setTheme,
    toggleTheme,
  };
}
