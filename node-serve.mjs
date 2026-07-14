// Production server for the built site using Node.js instead of Bun
import handler from "./dist/server/server.js";
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";

const PORT = 3000;
const HOST = "0.0.0.0";
const CLIENT_DIR = new URL("./dist/client", import.meta.url).pathname;

const MIME_TYPES = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".map": "application/json",
};

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || HOST}`);
  const filePath = join(CLIENT_DIR, url.pathname === "/" ? "/index.html" : url.pathname);

  // Try to serve static file first
  if (existsSync(filePath) && url.pathname !== "/") {
    const ext = extname(filePath);
    const mime = MIME_TYPES[ext] || "application/octet-stream";
    try {
      const content = readFileSync(filePath);
      res.writeHead(200, { "Content-Type": mime });
      res.end(content);
      return;
    } catch {}
  }

  // SSR fallback via TanStack handler
  try {
    const nodeReq = req;
    const request = new Request(`http://${HOST}:${PORT}${url.pathname}${url.search}`, {
      method: req.method,
      headers: req.headers,
    });

    const response = await handler.fetch(request);
    res.writeHead(response.status, Object.fromEntries(response.headers.entries()));
    const body = await response.text();
    res.end(body);
  } catch (err) {
    console.error("SSR error:", err);
    res.writeHead(500);
    res.end("Internal Server Error");
  }
});

server.listen(PORT, HOST, () => {
  console.log(`team-site serving on http://${HOST}:${PORT}`);
});