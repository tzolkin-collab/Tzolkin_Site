export const THEME_KEY = "tz-theme";
export const THEME_COLOR = { dark: "#000000", light: "#ffffff" } as const;

/** Runs in <head> before the first paint, so a saved light theme never flashes black. Dark is the default. */
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="light"){document.documentElement.dataset.theme="light";var m=document.querySelector('meta[name="theme-color"]');m&&m.setAttribute("content","${THEME_COLOR.light}")}}catch(e){}`;
