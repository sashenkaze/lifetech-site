import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';

// Pisah context menjadi dua:
// - AppStateContext: hanya data (lang, theme) — subscribe untuk read
// - AppActionsContext: hanya functions (toggle) — tidak berubah, tidak trigger re-render
const AppStateContext = createContext(null);
const AppActionsContext = createContext(null);

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('lt-lang') || 'id'; } catch { return 'id'; }
  });
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('lt-theme') || 'light'; } catch { return 'light'; }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('lt-theme', theme); } catch {}
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('lt-lang', lang); } catch {}
  }, [lang]);

  // useCallback: fungsi tidak dibuat ulang setiap render
  const toggleTheme = useCallback(() => setTheme(t => t === 'dark' ? 'light' : 'dark'), []);
  const toggleLang  = useCallback(() => setLang(l => l === 'en' ? 'id' : 'en'), []);

  // useMemo: object actions stabil, tidak trigger re-render consumer actions
  const actions = useMemo(() => ({ toggleTheme, toggleLang }), [toggleTheme, toggleLang]);
  const state   = useMemo(() => ({ lang, theme }), [lang, theme]);

  return (
    <AppStateContext.Provider value={state}>
      <AppActionsContext.Provider value={actions}>
        {children}
      </AppActionsContext.Provider>
    </AppStateContext.Provider>
  );
}

// useApp tetap ada untuk backward compatibility — komponen lama tidak perlu diubah
export function useApp() {
  const state   = useContext(AppStateContext);
  const actions = useContext(AppActionsContext);
  return { ...state, ...actions };
}

// Opsional: hook terpisah jika component hanya butuh satu bagian
export function useAppState()   { return useContext(AppStateContext); }
export function useAppActions() { return useContext(AppActionsContext); }
