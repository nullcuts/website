# nullcuts website

The marketing site for nullcuts.com, built with Next.js App Router, React, TypeScript and CSS. It builds to static files.

## Local development

Use Node.js 22.12 or newer and pnpm 10.20.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000 for the release page or http://localhost:3000/preview/ for the full landing page. To point sign-in, sign-up and editor links at a local studio, set `NEXT_PUBLIC_STUDIO_ORIGIN=http://127.0.0.1:4173` in `.env.local` before starting or building. The default is https://app.nullcuts.com.

## Editing

| Route                                                                   | Source                                                |
| ----------------------------------------------------------------------- | ----------------------------------------------------- |
| /                                                                       | app/(release)                                         |
| /preview/                                                               | app/(landing)/preview/page.tsx and components/landing |
| /preview/cutroom/, /preview/showcase/, /preview/pricing/, /preview/developers/, /preview/legal/* | app/(resources)/preview |
| /preview/examples/, /preview/help/ | Redirect to Showcase and Studio Help |

Each route group owns its styles. The landing sections render as React server components. LandingMotion loads the existing player, canvas showcase and WebGL filmstrip in the browser. The filmstrip depends on the player. Media and font licenses live in public/assets.

## Production build

```sh
pnpm typecheck
pnpm build
```

The build checks the designed routes, redirects, and local links. To rerun the checks against an existing export, use `pnpm check:pages`.

GitHub Pages currently serves the root of `main`. Before merging this migration, prepare a Pages deployment that publishes the contents of `out/`, which includes the custom domain file and `.nojekyll`. The Next.js source tree no longer provides the root `index.html` used by branch-based publishing. Deployed preview routes are accessible to anyone with their URL and request exclusion from search indexing.
