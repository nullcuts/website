import type { ReactNode } from "react";
import LegalLink from "@/components/LegalLink";
import LegalThemeSync from "@/components/LegalThemeSync";
import styles from "./legal.module.css";

export const privacyPath = "/preview/legal/privacy/";
export const termsPath = "/preview/legal/terms/";
export const supportEmail = "hello@nullcuts.com";

type Section = { id: string; title: string; body: ReactNode };
type Shortcut = { id: string; title: string; summary: string };

function Contents({ sections }: { sections: readonly Section[] }) {
  return <ol className={styles.contentsList}>
    {sections.map((section) => <li key={section.id}><a href={"#" + section.id}>{section.title}</a></li>)}
  </ol>;
}

export function LegalDocument({ kind, intro, shortcuts, sections }: {
  kind: "privacy" | "terms";
  intro: string;
  shortcuts: readonly Shortcut[];
  sections: readonly Section[];
}) {
  const isPrivacy = kind === "privacy";
  const title = isPrivacy ? "Privacy Policy" : "Terms of Service";

  return <main id="main" tabIndex={-1} className={styles.page}>
    <LegalThemeSync />
    <header className={styles.hero}>
      <div className={styles.heroMeta}>
        <nav className={styles.documents} aria-label="Legal documents">
          <LegalLink href={privacyPath} aria-current={isPrivacy ? "page" : undefined}>Privacy</LegalLink>
          <LegalLink href={termsPath} aria-current={isPrivacy ? undefined : "page"}>Terms</LegalLink>
        </nav>
        <p className={styles.draft}><span aria-hidden="true" /> Studio preview draft</p>
      </div>
      <h1>{title}</h1>
      <p className={styles.intro}>{intro}</p>
    </header>
    <nav className={styles.shortcuts} aria-label="Key topics">
      {shortcuts.map(({ id, title, summary }) => <a href={"#" + id} key={id}>
        <span className={styles.shortcutTitle}>{title}<span aria-hidden="true">↓</span></span>
        <span className={styles.shortcutSummary}>{summary}</span>
      </a>)}
    </nav>

    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <nav className={styles.desktopContents} aria-label="On this page">
          <p className={styles.contentsLabel}>On this page</p>
          <Contents sections={sections} />
        </nav>
        <details className={styles.mobileContents}>
          <summary>On this page</summary>
          <nav aria-label="On this page"><Contents sections={sections} /></nav>
        </details>
      </aside>

      <article className={styles.document} aria-label={title}>
        {sections.map((section) => <section className={styles.section} id={section.id}
          key={section.id} aria-labelledby={section.id + "-title"} tabIndex={-1}>
          <h2 id={section.id + "-title"}>{section.title}</h2>
          <div className={styles.prose}>{section.body}</div>
        </section>)}

        <div className={styles.related}>
          <p>Related document</p>
          <LegalLink href={isPrivacy ? termsPath : privacyPath}>
            {isPrivacy ? "Terms of Service" : "Privacy Policy"} <span aria-hidden="true">→</span>
          </LegalLink>
        </div>
      </article>
    </div>
  </main>;
}
