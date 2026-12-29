export const legalThemeCookie = "nullcuts-legal-theme=";
export const legalThemeChange = "nullcuts:legal-theme-change";

export function isLegalTheme(value: unknown): value is "light" | "dark" {
  return value === "light" || value === "dark";
}

export function readLegalTheme() {
  const theme = document.documentElement.dataset.legalTheme;
  return isLegalTheme(theme) ? theme : undefined;
}

export function readSharedLegalTheme() {
  try {
    const theme = document.cookie.split("; ").find((cookie) => cookie.startsWith(legalThemeCookie))?.slice(legalThemeCookie.length);
    return isLegalTheme(theme) ? theme : undefined;
  } catch {
    return undefined;
  }
}
