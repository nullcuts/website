import { studioHelpUrl, studioUrl } from "@/lib/studio-url";

export default function SiteFooter() {
  return (
    <>
      <footer className="footer" aria-labelledby="footer-title">
        <div className="wrap footer-top">
          <div>
            <div className="kicker">
              <span className="index-line" />
              nullcuts
            </div>
            <h2 id="footer-title">
              Where will your
              <br />
              story go<span className="orange">?</span>
            </h2>
          </div>
          <div className="footer-action">
            <a className="button" href={studioUrl("/auth/sign-up/")}>
              Get started
            </a>
            <a className="text-action" href="/preview/examples/">
              Watch the films
            </a>
          </div>
        </div>
        <div className="end-frame" aria-hidden="true">
          <span>nullcuts</span>
          <img src="/assets/image-12.svg" alt="" />
          <canvas className="footer-film" />
        </div>
        <div className="footer-base">
          <div className="wrap">
            <a className="brand" href="#top" aria-label="nullcuts home">
              <img src="/assets/image-09.svg" width="27" height="24" alt="" />
              <span>nullcuts</span>
            </a>
            <div className="footer-connect">
              <a className="footer-email" href="mailto:hello@nullcuts.com">
                hello@nullcuts.com
              </a>
              <span className="footer-sep" aria-hidden="true">
                ·
              </span>
              <nav
                className="footer-socials"
                aria-label="nullcuts social links"
              >
                <a
                  href="https://x.com/usenullcuts"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="nullcuts on X"
                >
                  X
                </a>
                <a
                  href="https://www.youtube.com/@nullcuts"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="nullcuts on YouTube"
                >
                  YouTube
                </a>
                <a
                  href="https://www.linkedin.com/company/nullcuts"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="nullcuts on LinkedIn"
                >
                  LinkedIn
                </a>
                <a
                  href="https://www.instagram.com/usenullcuts"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="nullcuts on Instagram"
                >
                  Instagram
                </a>
                <a
                  href="https://github.com/nullcuts"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="nullcuts on GitHub"
                >
                  GitHub
                </a>
              </nav>
              <span className="footer-sep" aria-hidden="true">
                ·
              </span>
              <nav
                className="footer-note footer-page-links"
                aria-label="Support and legal"
              >
                <a href={studioHelpUrl}>Help</a>
                <a href="/preview/legal/terms/">Terms</a>
                <a href="/preview/legal/privacy/">Privacy</a>
              </nav>
            </div>
            <a className="back-top" href="#top">
              Back to top{" "}
              <svg>
                <use href="#i-up" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
