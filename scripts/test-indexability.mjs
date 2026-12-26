import assert from "node:assert/strict";
import fs from "node:fs/promises";

const origin = process.argv[2] ?? "http://127.0.0.1:4191";
// The local Cloudflare emulator redirects dynamic Worker requests to themselves.
// The build's Node bridge exercises the same SSR Worker entry without that emulator issue.
const serverOrigin = process.argv[3] ?? origin;
const publicOrigin = "https://goldilockslist.com";
const affected = JSON.parse(
  await fs.readFile(new URL("../docs/seo-indexing-affected-urls.json", import.meta.url), "utf8"),
);
const attributes = (tag) =>
  Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map((match) => [
      match[1].toLowerCase(),
      match[2] ?? match[3],
    ]),
  );
const get = async (path) => {
  const dynamic = [
    "/sitemap.xml",
    "/guides",
    "/journal/seo-indexability-nonexistent-page",
  ].includes(path);
  const response = await fetch(new URL(path, dynamic ? serverOrigin : origin), {
    redirect: "manual",
    signal: AbortSignal.timeout(30000),
  });
  return { response, html: await response.text() };
};

const { response: sitemapResponse, html: sitemap } = await get("/sitemap.xml");
assert.equal(sitemapResponse.status, 200, "Sitemap must be accessible");
assert.match(sitemapResponse.headers.get("content-type"), /xml/);
const hasPublishedGuides = sitemap.includes(`<loc>${publicOrigin}/guides/`);
assert.equal(
  sitemap.includes(`<loc>${publicOrigin}/guides</loc>`),
  hasPublishedGuides,
  "Only a guide hub with published content belongs in the sitemap",
);

for (const url of affected) {
  const path = new URL(url).pathname;
  const { response, html } = await get(path);
  assert.equal(response.status, 200, `${path}: canonical must return 200 directly`);
  const meta = [...html.matchAll(/<meta\b[^>]*>/gi)].map((match) => attributes(match[0]));
  const canonical = [...html.matchAll(/<link\b[^>]*>/gi)]
    .map((match) => attributes(match[0]))
    .filter((link) => link.rel === "canonical");
  assert.deepEqual(
    canonical.map((link) => link.href),
    [url],
    `${path}: one matching canonical`,
  );
  const robots = meta.filter((tag) => /^(robots|googlebot)$/i.test(tag.name ?? ""));
  assert.equal((html.match(/<h1\b/gi) ?? []).length, 1, `${path}: one H1`);
  if (path === "/guides") {
    assert.ok(
      robots.some((tag) => /noindex/i.test(tag.content)) === !hasPublishedGuides,
      "Guide hub indexability must follow its published content",
    );
    assert.ok(
      !/nofollow/i.test(robots.map((tag) => tag.content).join(" ")),
      "Keep guide hub links followable",
    );
  } else {
    assert.ok(
      !robots.some((tag) => /noindex/i.test(tag.content)),
      `${path}: hotel must remain indexable`,
    );
    assert.ok(!/noindex/i.test(response.headers.get("x-robots-tag") ?? ""));
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), `${path}: hotel must remain submitted`);
    assert.match(html, /At a glance/, `${path}: server-rendered room cards`);
    assert.match(html, /Where everyone sleeps/, `${path}: sleeping arrangement content`);
  }
  if (path !== "/guides") {
    const { response: alternate } = await get(`${path}/`);
    assert.ok([301, 307, 308].includes(alternate.status), `${path}/: alternate must redirect`);
    assert.equal(new URL(alternate.headers.get("location"), origin).pathname, path);
  }
  console.log(`PASS ${path}`);
}

for (const path of [
  "/",
  "/destinations/london",
  "/journal/connecting-rooms-explained",
  "/portal",
  "/book",
]) {
  const { response, html } = await get(path);
  assert.equal(response.status, 200, `${path}: existing page remains available without redirect`);
  const css = html.match(/href="([^"\s]+\.css)"/)?.[1];
  if (css) {
    const { response: asset } = await get(css);
    assert.equal(asset.status, 200, "Stylesheet remains accessible");
    assert.match(asset.headers.get("content-type"), /text\/css/);
  }
}
const { response: missing } = await get("/journal/seo-indexability-nonexistent-page");
assert.equal(missing.status, 404, "Unknown pages must not become soft 404s");
console.log("Indexability and routing regression checks passed.");
