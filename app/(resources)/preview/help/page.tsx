import { studioHelpUrl } from "@/lib/studio-url";

export const metadata = {
  title: "Help center · nullcuts",
  alternates: { canonical: "https://app.nullcuts.com/help" },
};

export default function Page() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${studioHelpUrl}`} />
      <main id="main" className="page-content">
        <h1>Help center</h1>
        <p><a href={studioHelpUrl}>Continue to the Help center</a></p>
      </main>
    </>
  );
}
