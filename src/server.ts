import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { allowsAnalyticsRequest, allowsWebAnalyticsCountry } from "./lib/analytics-policy";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

function canonicalRedirect(request: Request): Response | null {
  const url = new URL(request.url);
  const hostname = url.hostname.toLowerCase();
  const isPublicHostname =
    hostname === "goldilockslist.com" || hostname === "www.goldilockslist.com";

  if (!isPublicHostname || (url.protocol === "https:" && hostname === "goldilockslist.com")) {
    return null;
  }

  url.protocol = "https:";
  url.hostname = "goldilockslist.com";
  url.port = "";

  return new Response(null, {
    status: 308,
    headers: {
      location: url.toString(),
      "cache-control": "public, max-age=3600",
    },
  });
}

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const redirect = canonicalRedirect(request);
      if (redirect) return redirect;

      if (new URL(request.url).pathname === "/api/analytics-config") {
        const country = (request as Request & { cf?: { country?: string } }).cf?.country;
        const token = import.meta.env["VITE_CLOUDFLARE_WEB_ANALYTICS_TOKEN"];
        return Response.json(
          import.meta.env.PROD &&
            token &&
            allowsAnalyticsRequest(request) &&
            allowsWebAnalyticsCountry(country)
            ? { token }
            : {},
          { headers: { "cache-control": "private, no-store" } },
        );
      }

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
