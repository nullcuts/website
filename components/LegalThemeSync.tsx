"use client";

import { useEffect } from "react";
import { legalThemeChange, readLegalTheme, readSharedLegalTheme } from "@/lib/legal-theme";

export default function LegalThemeSync() {
  useEffect(() => {
    if (!readLegalTheme()) return;

    function syncTheme() {
      const theme = readSharedLegalTheme();
      if (!theme) return;
      const url = new URL(location.href);
      if (url.searchParams.get("theme") !== theme) {
        url.searchParams.set("theme", theme);
        history.replaceState(history.state, "", url);
      }
      if (readLegalTheme() !== theme) {
        document.documentElement.dataset.legalTheme = theme;
        window.dispatchEvent(new Event(legalThemeChange));
      }
    }

    document.addEventListener("visibilitychange", syncTheme);
    const timer = window.setInterval(syncTheme, 350);
    syncTheme();
    return () => {
      document.removeEventListener("visibilitychange", syncTheme);
      window.clearInterval(timer);
    };
  }, []);

  return null;
}
