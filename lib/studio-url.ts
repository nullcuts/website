const studioOrigin =
  process.env.NEXT_PUBLIC_STUDIO_ORIGIN || "https://app.nullcuts.com";
export function studioUrl(path: string) {
  return new URL(path, studioOrigin).href;
}

export const studioHelpUrl = studioUrl("/app/help");
