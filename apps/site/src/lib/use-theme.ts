import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
};
const read = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

/** The theme on <html>, for what CSS cannot reach (WebGL). Everything else should use the tokens. */
export const useTheme = (): Theme => useSyncExternalStore(subscribe, read, () => "light");
