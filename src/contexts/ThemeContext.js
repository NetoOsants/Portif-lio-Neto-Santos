import {createContext,createElement as h,useLayoutEffect,useState} from 'react';
export const ThemeContext = createContext(null);

export function ThemeProvider({children}) {
  const [theme,setTheme] = useState(() => {
    try { return localStorage.getItem('tema') === 'claro' ? 'claro' : 'escuro'; }
    catch { return 'escuro'; }
  });
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('tema',theme); } catch { /* A preferência continua válida nesta sessão. */ }
  },[theme]);
  function toggleTheme() { setTheme(current => current === 'escuro' ? 'claro' : 'escuro'); }
  return h(ThemeContext.Provider,{value:{theme,toggleTheme}},children);
}