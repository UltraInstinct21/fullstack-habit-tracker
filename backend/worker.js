import { httpServerHandler } from "cloudflare:node";
import app from "./server.js";
import db from "./config/db.js";
import envConfig from "./config/env.js";

const { disconnectDB } = db;
const { getAllowedOrigins } = envConfig;

app.listen(3000);
const handler = httpServerHandler({ port: 3000 });

// Serialize requests per isolate so Mongoose sockets created inside one
// request's I/O context are cleanly closed before another request runs.
let isolateQueue = Promise.resolve();

function runSerialized(fn) {
  const run = isolateQueue.then(fn, fn);
  isolateQueue = run.catch(() => {});
  return run;
}

export default {
  fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS" || url.pathname === "/health") {
      return handler.fetch(request, env, ctx);
    }

    return runSerialized(async () => {
      try {
        return await handler.fetch(request, env, ctx);
      } catch (err) {
        console.error(JSON.stringify({
          message: "Unhandled Worker exception",
          path: url.pathname,
          error: err?.message || String(err),
          stack: err?.stack
        }));
        const headers = new Headers({ "Content-Type": "application/json" });
        const origin = request.headers.get("Origin")?.replace(/\/+$/, "");
        if (origin && getAllowedOrigins().includes(origin)) {
          headers.set("Access-Control-Allow-Origin", origin);
          headers.set("Access-Control-Allow-Credentials", "true");
          headers.set("Vary", "Origin");
        }
        return new Response(
          JSON.stringify({ message: "Internal Server Error" }),
          { status: 500, headers }
        );
      } finally {
        try {
          await disconnectDB();
        } catch (disconnectErr) {
          console.error(JSON.stringify({
            message: "Mongoose disconnect error",
            error: disconnectErr?.message || String(disconnectErr)
          }));
        }
      }
    });
  }
};
