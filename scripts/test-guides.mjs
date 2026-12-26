import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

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

const neighborhoodRoot = "/destinations/london/neighborhoods/";
const neighborhoodLinks = (html) => [
  ...new Set(
    [...html.matchAll(/href="(\/destinations\/london\/neighborhoods\/[a-z-]+)"/g)].map((m) => m[1]),
  ),
];
const listedHotels = (html, city = "london") =>
  [...html.matchAll(/<a\b[^>]+>/g)]
    .map(([tag]) => attributes(tag))
    .filter(
      (link) =>
        link["aria-label"]?.startsWith("View ") && link.href?.startsWith(`/destinations/${city}/`),
    )
    .map((link) => link.href);
const pins = [...london.matchAll(/<a\b[^>]*class="london-map-pin"[^>]*>/g)].map(
  ([tag]) => attributes(tag).href,
);
const guideBases = neighborhoodLinks((await get(stayPath)).html);
assert.equal(guideBases.length, 4);
for (const base of guideBases) {
  assert.ok(pins.includes(base));
  assert.ok(neighborhoodLinks(itinerary).includes(base));
}
assert.equal(pins.length, 9);
assert.equal(new Set(pins).size, pins.length, "One map link per neighborhood");
assert.ok(!london.includes("Pause animation"));
const allAreas = neighborhoodLinks(london);
assert.deepEqual(new Set(pins), new Set(allAreas), "Every area has a map link");
const plans = JSON.parse(
  readFileSync(new URL("../src/content/london-hotel-pins.json", import.meta.url), "utf8"),
);
assert.deepEqual(
  new Set(Object.keys(plans)),
  new Set(allAreas.map((path) => path.slice(neighborhoodRoot.length))),
);
const fromAreas = [];
for (const path of allAreas) {
  const { response, html } = await get(path);
  assert.equal(response.status, 200, path);
  assert.ok(sitemap.includes(`<loc>${publicOrigin}${path}</loc>`));
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  assert.deepEqual(
    [...html.matchAll(/<link\b[^>]*>/g)]
      .map(([tag]) => attributes(tag))
      .filter((link) => link.rel === "canonical")
      .map((link) => link.href),
    [publicOrigin + path],
  );
  assert.ok(html.includes('href="/destinations/london#neighborhoods"'));
  const area = path.slice(neighborhoodRoot.length);
  const plan = plans[area];
  const hotels = listedHotels(html);
  assert.ok(html.includes(`id="map-${area}"`), `Street map for ${area}`);
  assert.ok(html.includes(`href="#map-${area}"`), `Jump link for ${area}`);
  assert.ok(!neighborhoodLinks(html).includes(path), `No guide self-link for ${area}`);
  const hotelPins = [...html.matchAll(/<a\b[^>]*class="london-hotel-pin"[^>]*>/g)].map(
    ([tag]) => attributes(tag).href,
  );
  assert.deepEqual(hotelPins, hotels, `Pins link to the listed hotels in ${area} in order`);
  const streetMap = readFileSync(
    new URL(`../src/assets/london-streets/${area}.svg`, import.meta.url),
    "utf8",
  );
  assert.ok(streetMap.includes('viewBox="0 0 1000 840"'));
  assert.deepEqual(
    Object.keys(plan)
      .map((slug) => `/destinations/london/${slug}`)
      .sort(),
    hotels.sort(),
    `Every hotel in ${area} has a matching pin`,
  );
  for (const [slug, point] of Object.entries(plan)) {
    assert.ok(point.x > 0 && point.x < 1000 && point.y > 0 && point.y < 840, slug);
    assert.ok(point.label && point.street && ["below", "left", "right"].includes(point.side), slug);
  }
  fromAreas.push(...hotels);
}
assert.equal(
  new Set(fromAreas).size,
  fromAreas.length,
  "Each listing belongs to only one neighborhood",
);
assert.ok(fromAreas.length > 0);
assert.deepEqual(
  fromAreas.sort(),
  listedHotels(london).sort(),
  "All London listings have a neighborhood page",
);
assert.equal((await get(neighborhoodRoot + "missing-area")).response.status, 404);
assert.equal((await get("/destinations/paris/neighborhoods/mayfair")).response.status, 404);
console.log(
  `PASS London map, ${allAreas.length} neighborhood guides and ${fromAreas.length} hotels`,
);

const cityAssets = new URL("../src/assets/city-maps/", import.meta.url);
const art = readFileSync(new URL("../src/assets/city-landmarks.svg", import.meta.url), "utf8");
const linksByClass = (html, name) =>
  [...html.matchAll(/<a\b[^>]+>/g)]
    .map(([tag]) => attributes(tag))
    .filter((link) => link.class === name)
    .map((link) => link.href);

for (const folder of readdirSync(cityAssets, { withFileTypes: true })) {
  if (!folder.isDirectory()) continue;
  const city = folder.name;
  const root = `/destinations/${city}`;
  const { html: overview } = await get(root);
  const sheets = readdirSync(new URL(city + "/", cityAssets)).filter((file) =>
    file.endsWith(".svg"),
  );
  assert.ok(sheets.includes("overview.svg"));
  const areaLinks = linksByClass(overview, "london-map-pin");
  assert.deepEqual(
    areaLinks.slice().sort(),
    sheets
      .filter((file) => file !== "overview.svg")
      .map((file) => `${root}/neighborhoods/${file.slice(0, -4)}`)
      .sort(),
    city,
  );
  const mapped = [];
  for (const path of areaLinks) {
    const id = path.split("/").at(-1);
    const { response, html } = await get(path);
    assert.equal(response.status, 200, path);
    assert.ok(art.includes(`id="${id}"`), path);
    assert.ok(sitemap.includes(`<loc>${publicOrigin}${path}</loc>`), path);
    assert.ok(html.includes(`rel="canonical" href="${publicOrigin}${path}"`), path);
    assert.ok(html.includes(`href="${root}#neighborhoods"`), path);
    assert.ok(html.includes(`id="map-${id}"`), path);
    assert.ok(html.includes("https://www.openstreetmap.org/copyright"), path);
    const links = linksByClass(html, "london-hotel-pin");
    assert.ok(links.length, path);
    assert.deepEqual(links, listedHotels(html, city), path);
    mapped.push(...links);
  }
  assert.equal(new Set(mapped).size, mapped.length, city);
  assert.deepEqual(mapped.sort(), listedHotels(overview, city).sort(), city);
  console.log(
    `PASS ${city} map, ${areaLinks.length} neighborhood guides and ${mapped.length} hotels`,
  );
}

// Verify the area navigation is usable directly from the server-rendered page.
const tokyoRoot = "/destinations/tokyo";
const { html: tokyo } = await get(tokyoRoot);
assert.equal((tokyo.match(/<h1\b/g) ?? []).length, 1);
assert.ok(tokyo.includes(`rel="canonical" href="${publicOrigin}${tokyoRoot}"`));
assert.ok(!/name="robots" content="[^"]*noindex/i.test(tokyo));
const tokyoGroups = [...tokyo.matchAll(/<section id="area-([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)];
assert.equal(tokyoGroups.length, 4);
const linkedMaps = [];
for (const [, id, body] of tokyoGroups) {
  assert.ok(tokyo.includes(`href="#area-${id}"`));
  assert.ok(body.includes(`<h3 id="area-${id}-title"`));
  assert.ok(body.indexOf("</h3>") < body.indexOf('<figure class="tokyo-area-map'));
  const pins = linksByClass(body, "london-hotel-pin");
  assert.ok(pins.length);
  assert.deepEqual(pins, listedHotels(body, "tokyo"), id);
  const closeups = [
    ...body.matchAll(/href="(\/destinations\/tokyo\/neighborhoods\/([a-z-]+))#map-\2"/g),
  ];
  assert.ok(closeups.length, id);
  linkedMaps.push(...closeups.map(([, link]) => link));
}
assert.deepEqual(linkedMaps.sort(), linksByClass(tokyo, "london-map-pin").sort());
console.log("PASS Tokyo section headings, map links, matching hotel pins and canonical URL");
