import { createServer } from "node:http";
import { Readable } from "node:stream";

import worker from "../.output/server/index.mjs";

function argumentValue(name, fallback) {
  const index = process.argv.indexOf(name);
  return index >= 0 && process.argv[index + 1]
    ? process.argv[index + 1]
    : fallback;
}

const port = Number(argumentValue("--port", process.env.PORT ?? "3000"));
const host = argumentValue("--host", "localhost");

const server = createServer(async (incoming, outgoing) => {
  try {
    const headers = new Headers();
    for (const [name, value] of Object.entries(incoming.headers)) {
      if (Array.isArray(value)) {
        value.forEach((entry) => headers.append(name, entry));
      } else if (value !== undefined) {
        headers.set(name, value);
      }
    }

    const method = incoming.method ?? "GET";
    const request = new Request(
      new URL(
        incoming.url ?? "/",
        `http://${incoming.headers.host ?? `${host}:${port}`}`,
      ),
      {
        method,
        headers,
        ...(method === "GET" || method === "HEAD"
          ? {}
          : { body: Readable.toWeb(incoming), duplex: "half" }),
      },
    );

    const response = await worker.fetch(request, process.env, {
      waitUntil() {},
      passThroughOnException() {},
    });

    outgoing.statusCode = response.status;
    outgoing.statusMessage = response.statusText;
    response.headers.forEach((value, name) => outgoing.setHeader(name, value));

    if (!response.body || method === "HEAD") {
      outgoing.end();
      return;
    }

    Readable.fromWeb(response.body).pipe(outgoing);
  } catch (error) {
    console.error("Prerender preview request failed", error);
    if (!outgoing.headersSent) outgoing.statusCode = 500;
    outgoing.end("Internal Server Error");
  }
});

server.listen(port, host);

for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
  process.once(signal, () => server.close(() => process.exit(0)));
}
