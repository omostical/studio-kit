/** Where the docs site keeps the chosen theme (SiteShell's toggle uses the same key). */
export const THEME_KEY = "sk-site-theme";

/**
 * Runs in the document's head before the first paint, so a saved dark theme doesn't flash light. Home page only:
 * the docs restore the theme themselves, and prototypes choose their own.
 */
export const themeScript = `try{if(location.pathname==="/"&&localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.setAttribute("data-theme","dark")}catch(e){}`;
