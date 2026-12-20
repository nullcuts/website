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
| /preview/examples/, /preview/pricing/, /preview/help/, /preview/legal/* | app/(resources)/preview                               |

Each route group owns its styles. The landing sections render as React server components. LandingMotion loads the existing player, canvas showcase and WebGL filmstrip in the browser. The filmstrip depends on the player. Media and font licenses live in public/assets.

## Production build

```sh
pnpm typecheck
pnpm build
```

Publish the contents of `out/` with a static host. A host configured to serve the repository root directly must be switched to the build output before releasing this migration. The export includes the custom domain file and .nojekyll. Preview routes are publicly accessible to anyone with their URL when deployed and request exclusion from search indexing.
