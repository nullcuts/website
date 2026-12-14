export const metadata = { robots: { index: false, follow: false } };
import "./landing.css";
import "./showcase.css";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
