// Theme constants shared by the server layout (the before-paint script) and the client toggle.

export type Theme = "light" | "dark";

export const THEME_KEY = "cr-theme";
export const DARK_QUERY = "(prefers-color-scheme: dark)";
// Browser chrome (address bar) follows the page background of each theme.
export const THEME_CHROME: Record<Theme, string> = { light: "#F7F3EC", dark: "#0F1115" };

/**
 * Runs before first paint, so the page never flashes the wrong theme. The visitor's own choice
 * wins; otherwise the device setting decides. Dependency-free and wrapped in try/catch: storage
 * can be blocked (private windows, strict cookie settings) and must not break the page.
 */
export const themeInitScript = `(function(){try{var s=null;try{s=localStorage.getItem("${THEME_KEY}")}catch(e){}var t=s==="dark"||s==="light"?s:(window.matchMedia&&matchMedia("${DARK_QUERY}").matches?"dark":"light");document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
