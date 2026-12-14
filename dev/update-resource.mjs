// Points the Lovelace resource for the card at ?v=<content hash>, so browsers
// fetch the new build instead of a cached copy. Run by `npm run deploy`.
//
// Needs HA_TOKEN (a long-lived access token) in .env or the environment.
// Optional: HA_URL (default http://localhost:8123), HA_RESOURCE (default /local/frostline-card.js).
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const envFile = `${root}.env`;
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*"?([^"]*)"?\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2];
  }
}

const url = (process.env.HA_URL ?? "http://localhost:8123").replace(/\/$/, "");
const token = process.env.HA_TOKEN;
const resourcePath = process.env.HA_RESOURCE ?? "/local/frostline-card.js";

if (!token) {
  console.warn("update-resource: HA_TOKEN not set (see .env.example); skipping. Hard-refresh the browser instead.");
  process.exit(0);
}

const hash = createHash("sha1").update(readFileSync(`${root}dist/frostline-card.js`)).digest("hex").slice(0, 8);
const newUrl = `${resourcePath}?v=${hash}`;

const ws = new WebSocket(url.replace(/^http/, "ws") + "/api/websocket");
let nextId = 1;
const pending = new Map();
const call = (msg) =>
  new Promise((resolve, reject) => {
    const id = nextId++;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, ...msg }));
  });

const fail = (msg) => {
  console.error(`update-resource: ${msg}`);
  ws.close();
  process.exit(1);
};

ws.onerror = () => fail(`could not connect to ${url}`);
ws.onmessage = async (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.type === "auth_required") {
    ws.send(JSON.stringify({ type: "auth", access_token: token }));
  } else if (msg.type === "auth_invalid") {
    fail("authentication failed, check HA_TOKEN");
  } else if (msg.type === "auth_ok") {
    try {
      const resources = await call({ type: "lovelace/resources" });
      const existing = resources.find((r) => r.url.split("?")[0] === resourcePath);
      if (existing?.url === newUrl) {
        console.log(`update-resource: already at ${newUrl}`);
      } else if (existing) {
        await call({ type: "lovelace/resources/update", resource_id: existing.id, url: newUrl, res_type: "module" });
        console.log(`update-resource: ${existing.url} -> ${newUrl}`);
      } else {
        await call({ type: "lovelace/resources/create", url: newUrl, res_type: "module" });
        console.log(`update-resource: registered ${newUrl}`);
      }
      ws.close();
    } catch (err) {
      fail(err.message ?? String(err));
    }
  } else if (msg.type === "result") {
    const p = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.success) p?.resolve(msg.result);
    else p?.reject(new Error(msg.error?.message ?? "request failed"));
  }
};
