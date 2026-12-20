"use client";

import { useEffect, useState } from "react";
import type { ComponentPropsWithoutRef } from "react";

export default function LegalLink({ href, ...props }: ComponentPropsWithoutRef<"a"> & { href: string }) {
  const [theme, setTheme] = useState<"light" | "dark">();

  useEffect(() => {
    const selected = document.documentElement.dataset.legalTheme;
    if (selected === "light" || selected === "dark") setTheme(selected);
  }, []);

  return <a {...props} href={theme ? href + "?theme=" + theme : href} />;
}
