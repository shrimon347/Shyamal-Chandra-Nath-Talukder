/**
 * Light / dark / system theme. The choice is stored in localStorage and
 * applied as a `.dark` class on <html>. `themeInitScript` runs before first
 * paint (see app/layout.tsx) so there is no flash of the wrong theme.
 */

export type ThemePreference = "light" | "dark" | "system";

export const THEME_STORAGE_KEY = "theme";

export const themeInitScript = `(function(){try{var p=localStorage.getItem("${THEME_STORAGE_KEY}");var d=p==="dark"||(p!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light";}catch(e){}})();`;
