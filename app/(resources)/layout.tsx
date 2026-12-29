export const metadata = { robots: { index: false, follow: false } };
import ResourceFrame from "@/components/ResourceFrame";
import { legalThemeCookie } from "@/lib/legal-theme";
import "./resources.css";

const legalThemeBootstrap = `if (location.pathname.startsWith("/preview/legal/")) {
  const theme = new URLSearchParams(location.search).get("theme");
  if (theme === "light" || theme === "dark") {
    let shared;
    try {
      const prefix = ${JSON.stringify(legalThemeCookie)};
      shared = document.cookie.split("; ").find(cookie => cookie.startsWith(prefix))?.slice(prefix.length);
    } catch {}
    document.documentElement.dataset.legalTheme = (shared === "light" || shared === "dark") ? shared : theme;
  }
}`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: legalThemeBootstrap }} /></head>
      <body className="public">
        <ResourceFrame>{children}</ResourceFrame>
      </body>
    </html>
  );
}
