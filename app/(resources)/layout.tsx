export const metadata = { robots: { index: false, follow: false } };
import ResourceFrame from "@/components/ResourceFrame";
import "./resources.css";

const legalThemeBootstrap = `if (location.pathname.startsWith("/preview/legal/")) {
  const theme = new URLSearchParams(location.search).get("theme");
  if (theme === "light" || theme === "dark") document.documentElement.dataset.legalTheme = theme;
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
