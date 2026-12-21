import { studioUrl } from "@/lib/studio-url";
export default function SiteHeader() {
  return (
    <>
      <header className="site-header" id="top">
        <div className="wrap header-inner">
          <a className="brand" href="#top" aria-label="nullcuts home">
            <img src="/assets/image-09.svg" width="32" height="29" alt="" />
            <span>nullcuts</span>
          </a>
          <nav className="nav" id="main-nav" aria-label="Main navigation">
            <a href="#how-it-works">How it works</a>
            <a href="/preview/examples/">Examples</a>
            <a href="/preview/pricing/">Pricing</a>
            <a href="#faq">FAQ</a>
            <a href={studioUrl("/auth/sign-in/")}>Sign in</a>
          </nav>
          <a
            className="button button-small header-cta"
            href={studioUrl("/auth/sign-up/")}
          >
            Get started
          </a>
          <button
            className="menu-button"
            type="button"
            aria-label="Open navigation"
            aria-expanded="false"
            aria-controls="main-nav"
          >
            <svg>
              <use href="#i-menu" />
            </svg>
          </button>
        </div>
      </header>
    </>
  );
}
