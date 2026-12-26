export const THEME_KEY = "tz-theme";
export const THEME_COLOR = { dark: "#000000", light: "#ffffff" } as const;

/** Light is the default and comes in the HTML. This runs in <head> before the first paint, so a saved dark theme never flashes white. */
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="dark"){document.documentElement.dataset.theme="dark";var m=document.querySelector('meta[name="theme-color"]');m&&m.setAttribute("content","${THEME_COLOR.dark}")}}catch(e){}`;
