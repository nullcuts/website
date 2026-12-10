# nullcuts/website

Minimal single-file placeholder site for **nullcuts.com**.

## Deploy Live on `nullcuts.com` (Organization Repo)

### Option 1: Cloudflare Pages (Recommended — Free for Orgs, Built-in Private Analytics)
1. Log into [Cloudflare](https://dash.cloudflare.com/) → **Workers & Pages → Create → Pages → Connect to Git** → select **`nullcuts/website`**.
2. Leave **Build command** empty and **Build output directory** as `/` (production branch: `main`), then deploy.
3. Under **Custom domains**, add `nullcuts.com` and `www.nullcuts.com`.
4. Under **Metrics**, enable **Cloudflare Web Analytics** to view private traffic counts in your Cloudflare dashboard without adding tracking UI to the page.

### Option 2: GitHub Pages (Free for Public Org Repos)
1. Make `nullcuts/website` **Public** under **Settings → General → Danger Zone** (or use GitHub Team/Enterprise for private Pages).
2. Open **Settings → Pages → Build and deployment → Deploy from a branch** → select `main` and `/ (root)`.
3. Add `nullcuts.com` under **Custom domain** and point your DNS `A` records (`185.199.108.153`–`185.199.111.153`) and `www` `CNAME` (`nullcuts.github.io`).

*(Note: Vercel Hobby does not allow deploying repositories owned by a GitHub Organization without a Pro team plan, so Cloudflare Pages or GitHub Pages is the fastest `$0` org option.)*
