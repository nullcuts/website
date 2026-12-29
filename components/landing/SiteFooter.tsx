import MarketingFooter from "@/components/MarketingFooter";
import { studioUrl } from "@/lib/studio-url";

export default function SiteFooter() {
  return (
    <footer className="footer" aria-labelledby="footer-title">
      <div className="wrap footer-top">
        <div>
          <div className="kicker"><span className="index-line" />nullcuts</div>
          <h2 id="footer-title">
            Where will your
            <br />
            story go<span className="orange">?</span>
          </h2>
        </div>
        <div className="footer-action">
          <a className="button" href={studioUrl("/auth/sign-up/")}>Get started</a>
          <a className="text-action" href="/preview/showcase/">Watch the films</a>
        </div>
      </div>
      <div className="end-frame" aria-hidden="true">
        <span>nullcuts</span>
        <img src="/assets/image-12.svg" alt="" />
        <canvas className="footer-film" />
      </div>
      <div className="footer-base"><MarketingFooter /></div>
    </footer>
  );
}
