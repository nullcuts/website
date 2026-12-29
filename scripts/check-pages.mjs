import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const out = fileURLToPath(new URL("../out/", import.meta.url));
const origin = "https://nullcuts.com";
const pages = new Map();
for (const entry of readdirSync(out, { recursive: true })) {
  if (entry !== "index.html" && !entry.endsWith("/index.html")) continue;
  const route = "/" + entry.slice(0, -"index.html".length);
  pages.set(route, readFileSync(join(out, entry), "utf8"));
}

const designs = {
  "/": ["nullcuts-mark"],
  "/preview/": ["hero-title", "studio-showcase-title", "faq-title"],
  "/preview/cutroom/": ["cutroom-workflow", "open-cutroom"],
  "/preview/showcase/": ["showcase-films", "showcase-blueprints"],
  "/preview/pricing/": ["plans", "comparison"],
  "/preview/developers/": ["mcp", "cli", "sdk", "api", "blueprint"],
  "/preview/legal/privacy/": ["data", "processing", "choices"],
  "/preview/legal/terms/": ["account", "content", "publishing"],
};

function hasId(html, id) {
  return html.includes('id="' + id + '"');
}

for (const [route, ids] of Object.entries(designs)) {
  const html = pages.get(route);
  assert.ok(html, "Missing designed page " + route);
  assert.match(html, /<main\b/, route + " has no main landmark");
  assert.doesNotMatch(html, /<meta\s[^>]*http-equiv="refresh"/i, route + " is redirecting");
  for (const id of ids) assert.ok(hasId(html, id), route + " is missing #" + id);
}

assert.match(pages.get("/"), /<canvas[^>]*class="snowfall"[^>]*aria-hidden="true"/, "Release page is missing its decorative snowfall canvas");
assert.ok(!pages.get("/preview/").includes('class="snowfall"'), "Snowfall belongs on the release page only");

for (const [route, target] of [
  ["/preview/examples/", "/preview/showcase/"],
  ["/preview/help/", "/help"],
]) {
  const html = pages.get(route);
  assert.ok(html, "Missing entry link " + route);
  const refresh = html.match(/<meta\s[^>]*http-equiv="refresh"[^>]*content="0;url=([^"]+)"/i);
  assert.ok(refresh, route + " no longer redirects");
  assert.equal(new URL(refresh[1], origin).pathname, target, route);
}

for (const [route, html] of pages) {
  for (const [, rawUrl] of html.matchAll(/\b(?:href|src|poster)="([^"]+)"/g)) {
    const url = new URL(rawUrl.replaceAll("&amp;", "&"), origin + route);
    if (url.origin !== origin) continue;
    const directory = url.pathname.endsWith("/") ? url.pathname : url.pathname + "/";
    const target = pages.get(directory);
    if (!target) {
      assert.ok(existsSync(join(out, decodeURIComponent(url.pathname))), route + " links to missing " + rawUrl);
    } else if (url.hash) {
      assert.ok(hasId(target, decodeURIComponent(url.hash.slice(1))), route + " links to missing " + rawUrl);
    }
  }
}
console.log("Checked designs, redirects, and local links for " + pages.size + " website pages.");
