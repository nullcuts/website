"use client";

import { useSyncExternalStore } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { legalThemeChange, readLegalTheme } from "@/lib/legal-theme";

function subscribe(callback: () => void) {
  window.addEventListener(legalThemeChange, callback);
  return () => window.removeEventListener(legalThemeChange, callback);
}

export default function LegalLink({ href, ...props }: ComponentPropsWithoutRef<"a"> & { href: string }) {
  const theme = useSyncExternalStore(subscribe, readLegalTheme, () => undefined);
  return <a {...props} href={theme ? href + "?theme=" + theme : href} />;
}
