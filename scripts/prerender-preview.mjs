import { createServer } from "node:http";
import { Readable } from "node:stream";

import worker from "../.output/server/index.mjs";

function argumentValue(name, fallback) {
  const index = process.argv.indexOf(name);
  return index >= 0 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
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
      new URL(incoming.url ?? "/", `http://${incoming.headers.host ?? `${host}:${port}`}`),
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

// Vite's preview server can probe its upstream with a WebSocket upgrade while
// TanStack is prerendering. This bridge only serves HTTP, but Nitro's proxy
// treats a normal rejection as a fatal preview error. Complete the handshake
// and close it immediately so the probe cannot interrupt page generation.
server.on("upgrade", (incoming, socket) => {
  if (incoming.headers.upgrade?.toLowerCase() !== "websocket") {
    socket.destroy();
    return;
  }

  socket.write(
    "HTTP/1.1 101 Switching Protocols\r\n" +
      "Connection: Upgrade\r\n" +
      "Upgrade: websocket\r\n\r\n",
  );
  socket.end();
});

server.listen(port, host);

for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
  process.once(signal, () => server.close(() => process.exit(0)));
}
