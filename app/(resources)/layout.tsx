export const metadata = { robots: { index: false, follow: false } };
import ResourceFrame from "@/components/ResourceFrame";
import "./resources.css";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="public">
        <ResourceFrame>{children}</ResourceFrame>
      </body>
    </html>
  );
}
