import { studioHelpUrl, studioUrl } from "@/lib/studio-url";
import LegalLink from "./LegalLink";
import styles from "./marketing-chrome.module.css";

export default function MarketingFooter({ resource = false }: { resource?: boolean }) {
  return (
    <nav className={styles.footer} data-resource={resource || undefined} aria-label="Footer navigation">
      <div className={styles.footerGrid}>
        <div>
          <h2>Product</h2>
          <ul>
            <li><a href="/preview/cutroom/">Cutroom</a></li>
            <li><a href="/preview/showcase/">Showcase</a></li>
            <li><a href="/preview/pricing/">Pricing</a></li>
            <li><a href={studioUrl("/auth/sign-in/")}>Sign in</a></li>
          </ul>
        </div>
        <div>
          <h2>Resources</h2>
          <ul>
            <li><a href={studioHelpUrl}>Help center</a></li>
            <li><a href="/preview/developers/">Developers</a></li>
            <li><a href="https://github.com/nullcuts" target="_blank" rel="noopener noreferrer">GitHub</a></li>
          </ul>
        </div>
        <div>
          <h2>Connect</h2>
          <ul>
            <li><a href="mailto:hello@nullcuts.com">hello@nullcuts.com</a></li>
            <li><a href="https://x.com/usenullcuts" target="_blank" rel="noopener noreferrer">X</a></li>
            <li><a href="https://www.youtube.com/@nullcuts" target="_blank" rel="noopener noreferrer">YouTube</a></li>
            <li><a href="https://www.linkedin.com/company/nullcuts" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href="https://www.instagram.com/usenullcuts" target="_blank" rel="noopener noreferrer">Instagram</a></li>
          </ul>
        </div>
        <div>
          <h2>Legal</h2>
          <ul>
            <li><LegalLink href="/preview/legal/terms/">Terms</LegalLink></li>
            <li><LegalLink href="/preview/legal/privacy/">Privacy</LegalLink></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
