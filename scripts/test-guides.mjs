import assert from "node:assert/strict";

const origin = process.argv[2] ?? "http://127.0.0.1:4195";
const guides = [
  "how-to-book-connecting-rooms",
  "hotel-room-for-family-of-five",
  "where-to-stay-in-london-with-kids",
];
const publicOrigin = "https://goldilockslist.com";
const attributes = (tag) =>
  Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)\s*=\s*"([^"]*)"/g)].map((match) => [match[1], match[2]]),
  );
const get = async (path) => {
  const response = await fetch(new URL(path, origin), {
    redirect: "manual",
    headers: { Cookie: "gl_analytics=off" },
    signal: AbortSignal.timeout(30000),
  });
  return { response, html: await response.text() };
};
const { html: sitemap, response: sitemapResponse } = await get("/sitemap.xml");
assert.equal(sitemapResponse.status, 200);
const { html: hub, response: hubResponse } = await get("/guides");
assert.equal(hubResponse.status, 200);
assert.ok(sitemap.includes(`<loc>${publicOrigin}/guides</loc>`));
const allInternalLinks = new Set();
for (const slug of guides) {
  const path = `/guides/${slug}`;
  const { html, response } = await get(path);
  assert.equal(response.status, 200, `${path} must return 200 directly`);
  const meta = [...html.matchAll(/<meta\b[^>]*>/g)].map((match) => attributes(match[0]));
  const canonicals = [...html.matchAll(/<link\b[^>]*>/g)]
    .map((match) => attributes(match[0]))
    .filter((link) => link.rel === "canonical");
  assert.deepEqual(
    canonicals.map((link) => link.href),
    [`${publicOrigin}${path}`],
  );
  assert.ok(
    !meta.some((tag) => /robots|googlebot/i.test(tag.name ?? "") && /noindex/i.test(tag.content)),
  );
  assert.ok(!/noindex/i.test(response.headers.get("x-robots-tag") ?? ""));
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  assert.ok(
    meta.some(
      (tag) => tag.name === "description" && tag.content.length <= 160 && tag.content.length > 70,
    ),
  );
  assert.match(html, /<table\b/, `${path} includes the practical comparison`);
  assert.ok(hub.includes(`href="${path}"`), `${path} is linked from the hub`);
  assert.ok(sitemap.includes(`<loc>${publicOrigin}${path}</loc>`));
  assert.match(html, /href="\/portal"/);
  assert.match(html, /href="\/plan"/);
  const jsonld = [
    ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
  ].map((match) => JSON.parse(match[1]));
  assert.ok(
    jsonld.some(
      (entry) =>
        entry["@type"] === "Article" && entry.mainEntityOfPage === `${publicOrigin}${path}`,
    ),
  );
  for (const match of html.matchAll(/href="(\/(?!\/)[^"?]*)"/g)) {
    const linked = match[1].split("#")[0];
    if (!linked.startsWith("/assets/") && !linked.startsWith("/images/") && linked !== path)
      allInternalLinks.add(linked);
  }
  console.log(`PASS ${path}: SSR content, metadata, comparison, links and sitemap`);
}
for (const path of allInternalLinks) {
  const { response } = await get(path);
  assert.equal(response.status, 200, `${path}: internal link must resolve directly`);
}
const journal = (await get("/journal/connecting-rooms-explained")).html;
for (const slug of guides) assert.ok(journal.includes(`href="/guides/${slug}"`));
const london = (await get("/destinations/london")).html;
assert.ok(london.includes('href="/guides/where-to-stay-in-london-with-kids"'));
const ampersand = (await get("/destinations/london/the-ampersand-hotel")).html;
for (const slug of ["hotel-room-for-family-of-five", "where-to-stay-in-london-with-kids"]) {
  assert.ok(ampersand.includes(`href="/guides/${slug}"`), "Hotel links back to relevant guides");
}
assert.equal(
  (ampersand.match(/AT A GLANCE|At a glance/g) ?? []).length,
  2,
  "Both existing room cards remain",
);
for (const path of ["/guides/not-a-published-guide"]) {
  assert.equal(
    (await get(path)).response.status,
    404,
    "Nonexistent guides remain unavailable in production",
  );
  assert.ok(!sitemap.includes(`<loc>${publicOrigin}${path}</loc>`));
  assert.ok(!hub.includes(`href="${path}"`));
}
const hubMeta = [...hub.matchAll(/<meta\b[^>]*>/g)].map((match) => attributes(match[0]));
assert.ok(
  !hubMeta.some((tag) => tag.name === "robots" && /noindex/i.test(tag.content)),
  "Populated guide hub is indexable",
);
console.log(
  `Guide publication checks passed; ${allInternalLinks.size} internal destinations resolve.`,
);

const itineraryPath = "/guides/4-days-in-london-with-kids";
const stayPath = "/guides/where-to-stay-in-london-with-kids";
const itineraryTitle = "4 Days in London with Kids: A Family Itinerary";
const { html: itinerary, response: itineraryResponse } = await get(itineraryPath);
assert.equal(itineraryResponse.status, 200);
assert.ok(itinerary.includes(`<h1 class="gl-title mt-4">${itineraryTitle}</h1>`));
assert.ok(itinerary.includes(`href="${stayPath}"`));
assert.ok((await get(stayPath)).html.includes(`href="${itineraryPath}"`));
assert.ok(sitemap.includes(`<loc>${publicOrigin}${itineraryPath}</loc>`));
const guideCardLinks = [...hub.matchAll(/href="(\/guides\/[^"?#]+)"/g)].map((match) => match[1]);
assert.equal(guideCardLinks[0], itineraryPath, "Itinerary is the first guide card");
assert.ok(
  london.indexOf(`href="${itineraryPath}"`) < london.indexOf(`href="${stayPath}"`),
  "Itinerary is the first London guide link",
);
assert.equal((itinerary.replace(/<!--[\s\S]*?-->/g, "").match(/Day [1-4] ·/g) ?? []).length, 4);
assert.ok(itinerary.includes(`href="${publicOrigin}${itineraryPath}"`));
assert.ok(!/name="robots" content="[^"]*noindex/i.test(itinerary));
console.log(
  "PASS London itinerary: title, all four days, featured order, reciprocal links, canonical and sitemap",
);
