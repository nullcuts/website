"use client";

import { useEffect, useRef, useState } from "react";
import { studioUrl } from "@/lib/studio-url";
import styles from "./marketing-chrome.module.css";

const primaryLinks = [
  ["Cutroom", "/preview/cutroom/"],
  ["Showcase", "/preview/showcase/"],
  ["Pricing", "/preview/pricing/"],
  ["Developers", "/preview/developers/"],
] as const;

export default function MarketingHeader({ resource = false }: { resource?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function onPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setMenuOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    }
    const desktop = matchMedia("(min-width: 761px)");
    function resetMenu() {
      setMenuOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", resetMenu);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", resetMenu);
    };
  }, [menuOpen]);

  return (
    <header ref={header} className={styles.header} data-resource={resource || undefined} data-marketing-header id="top">
      <div className={styles.bar}>
        <a className={styles.brand} href="/preview/" aria-label="nullcuts home">
          <img src="/assets/image-09.svg" width="30" height="27" alt="" />
          <span>nullcuts</span>
        </a>
        <nav ref={navigation} id="marketing-navigation" aria-label="Main navigation" className={styles.nav} data-open={menuOpen}>
          {primaryLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          <a className={styles.mobileSignIn} href={studioUrl("/auth/sign-in/")}>Sign in</a>
        </nav>
        <div className={styles.actions}>
          <a className={styles.desktopSignIn} href={studioUrl("/auth/sign-in/")}>Sign in</a>
          <a className={styles.cta} href={studioUrl("/auth/sign-up/")}>Get started</a>
          <button ref={menuButton} type="button" className={styles.menu}
            aria-expanded={menuOpen} aria-controls="marketing-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={event => {
              setMenuOpen(open => !open);
              if (!menuOpen && event.detail === 0) requestAnimationFrame(() => navigation.current?.querySelector("a")?.focus());
            }}>
            <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
