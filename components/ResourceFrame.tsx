import { studioHelpUrl, studioUrl } from "@/lib/studio-url";
import LegalLink from "./LegalLink";
export default function ResourceFrame({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header className="top">
        <a className="brand" href="/preview/">
          <img src="/assets/image-09.svg" alt="" width="28" height="25" />
          nullcuts
        </a>
        <nav aria-label="Main">
          <a className="" href="/preview/#studio">
            How it works
          </a>
          <a className="" href="/preview/examples/">
            Examples
          </a>
          <a className="" href="/preview/pricing/">
            Pricing
          </a>
          <a className="" href={studioUrl("/auth/sign-in/")}>
            Sign in
          </a>
          <a className="button" href={studioUrl("/auth/sign-up/")}>
            Get started
          </a>
        </nav>
      </header>
      <div className="page-layout">{children}</div>
      <footer>
        <a href={studioHelpUrl}>
          Help center
        </a>{" "}
        <LegalLink href="/preview/legal/terms/">
          Terms
        </LegalLink>{" "}
        <LegalLink href="/preview/legal/privacy/">
          Privacy
        </LegalLink>
      </footer>
    </>
  );
}
