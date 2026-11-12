import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import ts from "typescript";

function loadModule(path, context, imports = {}) {
  const exports = {};
  const code = ts.transpileModule(readFileSync(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  runInContext(`(function(exports, require) { ${code}\n})`, context)(exports, (id) => {
    assert.ok(id in imports, `Unexpected import: ${id}`);
    return imports[id];
  });
  return exports;
}

function browser({
  hostname = "goldilockslist.com",
  search = "",
  webdriver = false,
  brokenStorage = false,
} = {}) {
  const values = new Map();
  const cookies = new Map();
  const scripts = [];
  let requests = 0;
  let respond = async () => ({ ok: true, json: async () => ({ token: "public-test-token" }) });
  const window = {
    location: { hostname, search, protocol: "https:" },
    navigator: { webdriver },
    localStorage: {
      getItem: (key) => {
        if (brokenStorage) throw Error("Unavailable");
        return values.get(key) ?? null;
      },
      setItem: (key, value) => {
        if (brokenStorage) throw Error("Unavailable");
        values.set(key, value);
      },
      removeItem: (key) => {
        if (brokenStorage) throw Error("Unavailable");
        values.delete(key);
      },
    },
  };
  const document = {
    get cookie() {
      return [...cookies].map(([k, v]) => `${k}=${v}`).join("; ");
    },
    set cookie(value) {
      const [pair] = value.split(";");
      const [key, content] = pair.split("=");
      if (value.includes("Max-Age=0;")) cookies.delete(key);
      else cookies.set(key, content);
    },
    createElement: () => ({ dataset: {} }),
    head: { appendChild: (script) => scripts.push(script) },
  };
  const context = createContext({
    URL,
    URLSearchParams,
    Request,
    window,
    document,
    fetch: (...args) => {
      requests++;
      return respond(...args);
    },
  });
  const policy = loadModule("src/lib/analytics-policy.ts", context);
  const client = () =>
    loadModule("src/lib/analytics-client.ts", context, { "./analytics-policy": policy });
  return {
    window,
    document,
    scripts,
    policy,
    client,
    requests: () => requests,
    setResponse: (fn) => {
      respond = fn;
    },
  };
}

const normal = browser();
assert.equal(normal.client().shouldTrackAnalytics(true), true);
await normal.client().startWebAnalytics(true);
assert.equal(normal.scripts.length, 1, "Normal production visitors receive the beacon");
assert.equal(JSON.parse(normal.scripts[0].dataset.cfBeacon).token, "public-test-token");

for (const brokenStorage of [false, true]) {
  const excluded = browser({ search: "?analytics=off", brokenStorage });
  assert.equal(excluded.client().shouldTrackAnalytics(true), false);
  excluded.window.location.search = "";
  assert.equal(
    excluded.client().shouldTrackAnalytics(true),
    false,
    "Exclusion survives navigation/module reload",
  );
  await excluded.client().startWebAnalytics(true);
  assert.equal(excluded.requests(), 0, "Excluded browsers do not request config or load a beacon");
  assert.equal(
    excluded.policy.allowsAnalyticsRequest(
      new Request("https://goldilockslist.com/api/event", {
        headers: { cookie: excluded.document.cookie },
      }),
    ),
    false,
  );
  excluded.window.location.search = "?analytics=on";
  assert.equal(
    excluded.client().shouldTrackAnalytics(true),
    true,
    "Explicit opt-in restores collection",
  );
}

for (const options of [
  { hostname: "localhost" },
  { hostname: "preview.workers.dev" },
  { hostname: "goldilockslist.com.evil.test" },
  { webdriver: true },
]) {
  const test = browser(options);
  await test.client().startWebAnalytics(true);
  assert.equal(test.requests(), 0, `No collection: ${JSON.stringify(options)}`);
}
const dev = browser();
await dev.client().startWebAnalytics(false);
assert.equal(dev.requests(), 0, "Development builds never collect");

const race = browser();
let release;
race.setResponse(
  () =>
    new Promise((resolve) => {
      release = resolve;
    }),
);
const client = race.client();
const pending = client.startWebAnalytics(true);
client.setAnalyticsExcluded(true);
release({ ok: true, json: async () => ({ token: "test" }) });
await pending;
assert.equal(race.scripts.length, 0, "Opting out during config loading prevents the beacon");

const blockedGeo = browser();
blockedGeo.setResponse(async () => ({ ok: true, json: async () => ({}) }));
await blockedGeo.client().startWebAnalytics(true);
assert.equal(blockedGeo.scripts.length, 0, "Disallowed geolocation never loads a beacon");
assert.equal(normal.policy.allowsWebAnalyticsCountry("US"), true);
for (const country of ["FR", "DE", "IE", "XX", "T1", undefined]) {
  assert.equal(normal.policy.allowsWebAnalyticsCountry(country), false);
}
assert.equal(
  normal.policy.allowsAnalyticsRequest(new Request("https://preview.workers.dev/api/event")),
  false,
);
assert.equal(
  normal.policy.allowsAnalyticsRequest(new Request("https://goldilockslist.com/?analytics=off")),
  false,
);
console.log(
  "Analytics checks passed: persistence, cookies, restore, development/preview hosts, automation, loading race, geography and server exclusions.",
);
