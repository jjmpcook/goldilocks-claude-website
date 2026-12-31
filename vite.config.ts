import { corridorRoom, hasListingAccess } from "./src/data/corridor-rooms.ts";
import { mappedCities, neighborhoodPaths } from "./src/content/city-maps.ts";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { nitro } from "nitro/vite";
import { defineConfig, loadEnv, type PluginOption } from "vite";

function journalPrerenderRoutes() {
  const journalDirectory = join(process.cwd(), "content/journal");
  if (!existsSync(journalDirectory)) return ["/journal"];

  const publishedPostRoutes = readdirSync(journalDirectory)
    .filter((fileName) => fileName.endsWith(".md"))
    .flatMap((fileName) => {
      const source = readFileSync(join(journalDirectory, fileName), "utf8");
      const frontmatter = source.match(/^---\s*\n([\s\S]*?)\n---/)?.[1] ?? "";
      if (/^draft:\s*true\s*$/im.test(frontmatter)) return [];
      return [`/journal/${fileName.replace(/\.md$/, "")}`];
    });

  return ["/journal", ...publishedPostRoutes];
}

function guidePrerenderRoutes() {
  const directory = join(process.cwd(), "content/guides");
  if (!existsSync(directory)) return [];
  const published = readdirSync(directory)
    .filter((file) => file.endsWith(".md"))
    .filter((file) => {
      const frontmatter =
        readFileSync(join(directory, file), "utf8").match(/^---\s*\n([\s\S]*?)\n---/)?.[1] ?? "";
      return /^status:\s*published\s*$/im.test(frontmatter);
    })
    .map((file) => `/guides/${file.replace(/\.md$/, "")}`);
  return published.length ? ["/guides", ...published] : [];
}

const staticPrerenderRoutes = ["/", "/plan", "/about", "/book", "/faq", "/portal", "/privacy"];
const fallbackDestinationRoutes = [
  "/destinations/paris",
  "/destinations/london",
  "/destinations/tokyo",
  "/destinations/san-francisco",
  "/destinations/new-york",
];

async function publishedListingPrerenderRoutes(env: Record<string, string>) {
  const supabaseUrl = env["VITE_SUPABASE_URL"];
  const publishableKey = env["VITE_SUPABASE_PUBLISHABLE_KEY"];
  if (!supabaseUrl || !publishableKey) return fallbackDestinationRoutes;

  const headers = {
    apikey: publishableKey,
    Authorization: `Bearer ${publishableKey}`,
  };
  const query = async <T>(table: string, select: string) => {
    const url = new URL(`/rest/v1/${table}`, supabaseUrl);
    url.searchParams.set("select", select);
    url.searchParams.set("status", "eq.published");
    const response = await fetch(url, { headers });
    if (!response.ok) {
      throw new Error(`Supabase prerender query for ${table} failed with ${response.status}`);
    }
    return (await response.json()) as T;
  };

  try {
    const [destinations, hotels, rooms, media] = await Promise.all([
      query<Array<{ destination_id: string; slug: string }>>("destinations", "destination_id,slug"),
      query<Array<{ id: string; slug: string; destination_id: string }>>(
        "hotels",
        "id,slug,destination_id",
      ),
      query<
        Array<{
          hotel_id: string;
          slug: string;
          room_type: string;
          beds: string;
          max_occupancy: number;
          connecting_status: string;
        }>
      >("room_options", "hotel_id,slug,room_type,beds,max_occupancy,connecting_status"),
      query<Array<{ hotel_id: string; media_kind: string }>>("hotel_media", "hotel_id,media_kind"),
    ]);

    const destinationById = new Map(
      destinations.map((destination) => [destination.destination_id, destination.slug]),
    );
    const roomByHotel = new Map(rooms.map((room) => [room.hotel_id, room]));
    const hotelsWithPhotos = new Set(
      media
        .filter((item) => ["hotel_photo", "room_photo"].includes(item.media_kind))
        .map((item) => item.hotel_id),
    );
    const hotelRoutes = hotels.flatMap((hotel) => {
      const destinationSlug = destinationById.get(hotel.destination_id);
      const room = roomByHotel.get(hotel.id);
      if (
        !destinationSlug ||
        !room ||
        !room.room_type.trim() ||
        !room.beds.trim() ||
        room.max_occupancy < 1 ||
        !hasListingAccess(
          room.connecting_status,
          corridorRoom(destinationSlug, hotel.slug, room.slug),
        ) ||
        !hotelsWithPhotos.has(hotel.id)
      ) {
        return [];
      }
      return [
        `/destinations/${encodeURIComponent(destinationSlug)}/${encodeURIComponent(hotel.slug)}`,
      ];
    });

    return [
      ...destinations.map((destination) => `/destinations/${encodeURIComponent(destination.slug)}`),
      ...hotelRoutes,
    ];
  } catch (error) {
    console.warn(
      "Could not discover published listing routes for prerendering; using the known destination routes.",
      error,
    );
    return fallbackDestinationRoutes;
  }
}

// Plain Vite config. This used to be @lovable.dev/vite-tanstack-config, which
// bundled these same plugins plus editor-only ones (devtools, sandbox host/port
// pinning, dev error-reporting bridges, a CDN asset proxy). Those are gone; the
// plugin list and order below match what that wrapper produced outside the
// Lovable sandbox, so the build output is unchanged.
export default defineConfig(async ({ command, mode, isPreview }) => {
  // Vite inlines import.meta.env.VITE_* into the client bundle on its own, but
  // the SSR bundle needs them defined explicitly — the Supabase client reads
  // them on both sides.
  const clientEnv = loadEnv(mode, process.cwd(), "VITE_");
  const define = Object.fromEntries(
    Object.entries(clientEnv).map(([key, value]) => [
      `import.meta.env.${key}`,
      JSON.stringify(value),
    ]),
  );

  // `npm run build:dev` — a production build that keeps dev-mode React, used
  // for debugging the built output. (The old wrapper also set
  // `esbuild.keepNames` here; Vite 8 is rolldown/oxc-based and has no such
  // option, so it was a no-op and is not carried over.)
  const isDevBuild = command === "build" && mode === "development";
  const prerenderRoutes = [
    ...new Set([
      ...staticPrerenderRoutes,
      ...journalPrerenderRoutes(),
      ...guidePrerenderRoutes(),
      ...mappedCities.flatMap(neighborhoodPaths),
      ...(await publishedListingPrerenderRoutes(clientEnv)),
    ]),
  ];

  const plugins: PluginOption[] = [
    tailwindcss(),
    tanstackStart({
      pages: prerenderRoutes.map((path) => ({ path })),
      prerender: {
        enabled: true,
        autoStaticPathsDiscovery: false,
        crawlLinks: false,
        failOnError: true,
        concurrency: 1,
      },
      importProtection: {
        behavior: "error",
        client: { files: ["**/server/**"], specifiers: ["server-only"] },
      },
      // Redirect TanStack Start's bundled server entry to src/server.ts (our
      // SSR error wrapper). nitro/vite builds from this.
      server: { entry: "server" },
    }),
  ];

  if (command === "build" || isPreview) {
    plugins.push(
      nitro({
        preset: "cloudflare-module",
        compatibilityDate: "2026-09-28",
        cloudflare: { nodeCompat: true, deployConfig: true },
        commands: { preview: "node ./scripts/prerender-preview.mjs" },
      }),
    );
  }

  plugins.push(viteReact());

  return {
    define,
    ...(isDevBuild
      ? {
          environments: {
            client: {
              define: { "process.env.NODE_ENV": JSON.stringify("development") },
            },
          },
        }
      : {}),
    css: { transformer: "lightningcss" as const },
    resolve: {
      // Replaces the vite-tsconfig-paths plugin, which Vite 8 made redundant.
      tsconfigPaths: true,
      alias: { "@": `${process.cwd()}/src` },
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react-dom/client",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
      ],
    },
    server: { host: "::", port: 8080 },
    plugins,
  };
});
