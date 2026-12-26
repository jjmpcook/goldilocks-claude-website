// Run from the website root. Coordinates and neighborhood must be verified first.
// Only map data is changed. The site builds links from the published hotel slug.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { createJiti } from "jiti";
import prettier from "prettier";
import ts from "typescript";

const read = (file) => readFileSync(file, "utf8");
const string = { type: "string" };
// Node treats a separated negative longitude as an option by default.
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  if (["--lat", "--lon"].includes(argv[i]) && /^-(?:\d|\.)/.test(argv[i + 1]))
    argv.splice(i, 2, argv[i] + "=" + argv[i + 1]);
}
const { values: args } = parseArgs({
  args: argv,
  options: {
    file: string,
    area: string,
    lat: string,
    lon: string,
    label: string,
    street: string,
    side: string,
    "group-side": string,
    write: { type: "boolean" },
  },
});
function check(condition, message) {
  if (!condition) throw new Error(message);
}
for (const field of ["file", "area", "lat", "lon", "label", "street"]) {
  check(args[field]?.trim(), "Missing --" + field);
}
const listing = JSON.parse(read(args.file));
check(!listing.keepDraft && !listing.onHold, "Skip draft and on-hold listings.");
const hotel = listing.hotel;
const { destinationSlug: city, slug, neighborhood } = hotel;
const { area } = args;
check(
  [city, slug, area].every((s) => typeof s === "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s)),
  "Check the destination, listing slug and map ID.",
);
check(
  neighborhood?.trim() && hotel.address?.trim(),
  "Verify the listing's neighborhood and full address first.",
);
const lat = Number(args.lat),
  lon = Number(args.lon);
check(Math.abs(lat) <= 85.051129 && Math.abs(lon) <= 180, "Invalid latitude or longitude.");
const jiti = createJiti(import.meta.url, { alias: { "@": resolve("src") }, fsCache: false });
const { groupHotelsByArea } = await jiti.import(resolve("src/data/city-areas.ts"));
const group = groupHotelsByArea(city, city, [hotel])?.[0]?.id;
check(group !== "more", "The site would group this hotel under More. Resolve the area first.");
if (city === "london")
  check(
    group === area,
    `London assigns this listing to ${group}, not ${area}. Verify the neighborhood.`,
  );

// Same north-up Web Mercator projection as the map renderer. London sheets
// use the default height. Wider area sheets can specify a different height.
function project(file, preferredSide) {
  const svg = read("src/assets/" + file + ".svg");
  const meta =
    /Web Mercator, center ([-\d.]+), ([-\d.]+), local width ([\d.]+) m(?:, height ([\d.]+) m)?\./.exec(
      svg,
    );
  check(meta && svg.includes('viewBox="0 0 1000 840"'), "Missing map projection for " + file);
  const [, lat0, lon0, width, h] = meta.map(Number);
  const rad = (deg) => (deg * Math.PI) / 180;
  const north = (deg) => Math.asinh(Math.tan(rad(deg))) / (2 * Math.PI);
  const scale = 40075017 * Math.cos(rad(lat0));
  const x = Math.round(500 + (((lon - lon0) / 360) * scale * 1000) / width);
  const y = Math.round(420 + ((north(lat0) - north(lat)) * scale * 840) / (h || width * 0.84));
  check(
    x > 0 && x < 1000 && y > 0 && y < 840,
    `${file}: outside the map at (${x}, ${y}). Check the address and map bounds.`,
  );
  const side = preferredSide ?? (x < 500 ? "right" : "left");
  check(["left", "right", "below"].includes(side), "Use left, right or below for label placement.");
  if (x < 55 || x > 945 || y < 130 || y > 810)
    console.warn(file, "Check the edge of the map for clipping.");
  return { x, y, side };
}

// Inspect the actual object literals so a slug cannot silently acquire a
// second neighborhood or overwrite a hand-positioned pin.
function source(name, variable) {
  const path = "src/content/" + name;
  const text = read(path);
  const ast = variable
    ? ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true)
    : ts.parseJsonText(path, text);
  check(!ast.parseDiagnostics.length, "Resolve syntax errors in " + path);
  const root = variable
    ? ast.statements
        .filter(ts.isVariableStatement)
        .flatMap((s) => s.declarationList.declarations)
        .find((d) => d.name.getText() === variable)?.initializer
    : ast.statements[0].expression;
  check(root && ts.isObjectLiteralExpression(root), "Check map registry structure in " + path);
  return { path, text, root, ast };
}
const field = (obj, key) => obj?.properties?.find((p) => p.name?.text === key)?.initializer;
const objects = (root) => new Map(root.properties.map((p) => [p.name.text, p.initializer]));
const changes = [];
async function insert(file, maps, id, point) {
  const target = maps.get(id);
  check(
    target && ts.isObjectLiteralExpression(target),
    "No map data for " + id + ". Add the missing map first.",
  );
  for (const [other, pins] of maps) {
    const existing = field(pins, slug);
    if (!existing) continue;
    check(id === other, `${slug} already appears in ${other}. Resolve conflicting assignments.`);
    const coords = ts.isArrayLiteralExpression(existing)
      ? existing.elements
      : [field(existing, "x"), field(existing, "y")];
    const same =
      Number(coords[0]?.text) === (point.x ?? point[0]) &&
      Number(coords[1]?.text) === (point.y ?? point[1]);
    check(
      same,
      `${slug} has different coordinates on ${id}. Verify before changing the existing pin.`,
    );
  }
  const present = field(target, slug);
  if (present) {
    console.log(id, "Verified existing position", present.getText(file.ast));
    return;
  }
  console.log(id, "New pin", JSON.stringify(point));
  const pos = target.getStart(file.ast) + 1;
  const member =
    JSON.stringify(slug) + ":" + JSON.stringify(point) + (target.properties.length ? "," : "");
  const options = { ...(await prettier.resolveConfig(file.path)), filepath: file.path };
  check(
    (await prettier.format(file.text, options)) === file.text,
    "Existing formatting differs in " +
      file.path +
      ". Preserve local changes and insert the reported pin manually.",
  );
  const next = await prettier.format(
    file.text.slice(0, pos) + member + file.text.slice(pos),
    options,
  );
  changes.push({ ...file, next });
}

const london = city === "london";
const file = london ? source("london-hotel-pins.json") : source("city-maps.ts", "cityMaps");
const areas = field(field(file.root, city), "areas");
check(
  london || areas?.elements,
  "No neighborhood maps for " + city + ". Use goldilocks-destination-maps first.",
);
const maps = london
  ? objects(file.root)
  : new Map(areas.elements.map((a) => [field(a, "id").text, field(a, "pins")]));
check(maps.has(area), "Unknown neighborhood map " + area);
const point = project(london ? "london-streets/" + area : `city-maps/${city}/${area}`, args.side);
await insert(file, maps, area, { ...point, label: args.label.trim(), street: args.street.trim() });

if (city === "tokyo") {
  const grouped = source("tokyo-area-maps.ts", "tokyoAreaMaps");
  const groups = new Map([...objects(grouped.root)].map(([id, g]) => [id, field(g, "points")]));
  // The inline renderer reuses the Akasaka neighborhood sheet for this group.
  if (group === "akasaka-roppongi") {
    check(
      area === "akasaka" && ![...groups.values()].some((points) => field(points, slug)),
      "Check Akasaka's shared sheet and group membership.",
    );
  } else {
    check(groups.has(group), "No Tokyo area sheet for " + group);
    // Existing hotels can reveal a conflicting group. A newly drawn
    // neighborhood may not have any other hotels to compare against yet.
    const conflicting = [...groups].some(
      ([id, points]) =>
        id !== group && [...objects(points).keys()].some((s) => field(maps.get(area), s)),
    );
    check(
      area !== "akasaka" && !conflicting,
      `Verify that ${area} belongs in ${group} before extending this group.`,
    );
    const { x, y, side } = project("tokyo-areas/" + group, args["group-side"]);
    await insert(grouped, groups, group, [x, y, side]);
  }
}

// Finish all checks first, including both projections on multi-sheet listings.
if (args.write) {
  for (const f of changes)
    check(read(f.path) === f.text, "File changed during placement: " + f.path);
  for (const f of changes) writeFileSync(f.path, f.next);
}
console.log(
  args.write ? "Updated" : "Dry run",
  changes.length,
  "map files for",
  `/destinations/${city}/${slug}`,
);
