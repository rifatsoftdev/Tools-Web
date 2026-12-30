export type ThemeMode = 'system' | 'dark' | 'light';

const STORAGE_KEY = 'dting-tools-theme-mode';

function getSystemTheme(): 'dark' | 'light' {
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export function applyTheme(mode: ThemeMode) {
  const root = document.documentElement;
  const effective = mode === 'system' ? getSystemTheme() : mode;
  root.dataset.theme = effective;
}

export function readThemeMode(): ThemeMode {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === 'system' || v === 'dark' || v === 'light') return v;
  } catch {
    // ignore
  }
  return 'system';
}

export function writeThemeMode(mode: ThemeMode) {
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // ignore
  }
}

