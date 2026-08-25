import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, loadEnv, type PluginOption } from "vite";

// Plain Vite config. This used to be @lovable.dev/vite-tanstack-config, which
// bundled these same plugins plus editor-only ones (devtools, sandbox host/port
// pinning, dev error-reporting bridges, a CDN asset proxy). Those are gone; the
// plugin list and order below match what that wrapper produced outside the
// Lovable sandbox, so the build output is unchanged.
export default defineConfig(({ command, mode }) => {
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

  const plugins: PluginOption[] = [
    tailwindcss(),
    tanstackStart({
      importProtection: {
        behavior: "error",
        client: { files: ["**/server/**"], specifiers: ["server-only"] },
      },
      // Redirect TanStack Start's bundled server entry to src/server.ts (our
      // SSR error wrapper). nitro/vite builds from this.
      server: { entry: "server" },
    }),
  ];

  if (command === "build") {
    plugins.push(
      nitro({
        preset: "cloudflare-module",
        cloudflare: { nodeCompat: true, deployConfig: true },
      }),
    );
  }

  plugins.push(viteReact());

  return {
    define,
    ...(isDevBuild
      ? {
          environments: {
            client: { define: { "process.env.NODE_ENV": JSON.stringify("development") } },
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
