export const metadata = { robots: { index: false, follow: false } };
import "./landing.css";
import "./showcase.css";
export default function Layout({ children }: { children: React.ReactNode }) {
  // Browser extensions can add attributes to <html> before hydration.
  return (
    <html lang="en" suppressHydrationWarning={process.env.NODE_ENV === "development"}>
      <body>{children}</body>
    </html>
  );
}
