/**
 * Shaz Agency panel bridge client (CommonJS / Node 18+). Zero dependencies.
 * Same API as shaz-bridge.ts — see that file for documentation.
 *
 *   const { startShazBridge, shazEvent, shazError } = require("./shaz-bridge.cjs");
 *
 * Env: SHAZ_BRIDGE_KEY (required to enable), SHAZ_PANEL_URL (default http://localhost:3003)
 * Canonical copy lives in Shaz-Agency-Admin-Paneli/sdk — keep project copies in sync.
 */
"use strict";

const HEARTBEAT_MS = 60000;
const TIMEOUT_MS = 3000;
const ERROR_THROTTLE_MS = 60000;

const state = { slug: "", version: undefined, started: false, warned: false, recentErrors: new Map() };

// Picks up SHAZ_* keys from ./.env when the app doesn't load .env into process.env itself.
(function loadDotenvFallback() {
  try {
    const text = require("fs").readFileSync(require("path").join(process.cwd(), ".env"), "utf8");
    for (const raw of text.split(/\r?\n/)) {
      const line = raw.trim();
      if (!line.startsWith("SHAZ_") || !line.includes("=")) continue;
      const i = line.indexOf("=");
      const k = line.slice(0, i).trim();
      const v = line.slice(i + 1).split(" #")[0].trim().replace(/^["']|["']$/g, "");
      if (process.env[k] === undefined) process.env[k] = v;
    }
  } catch (_) {
    /* no .env — fine */
  }
})();

function config() {
  const key = (process.env.SHAZ_BRIDGE_KEY || "").trim();
  const url = ((process.env.SHAZ_PANEL_URL || "").trim() || "http://localhost:3003").replace(/\/+$/, "");
  return { key, url };
}

async function post(event, payload, status) {
  const { key, url } = config();
  if (!key) return false;
  try {
    const res = await fetch(url + "/api/v1/bridge", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer " + key },
      body: JSON.stringify({ projectSlug: state.slug || undefined, event, status: status || "SUCCESS", payload }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok && !state.warned) {
      state.warned = true;
      console.warn("[shaz-bridge] Panel " + res.status + " döndü: " + (await res.text()).slice(0, 200));
    }
    return res.ok;
  } catch (err) {
    if (!state.warned) {
      state.warned = true;
      console.warn("[shaz-bridge] Panele ulaşılamadı (" + url + "): " + err.message);
    }
    return false;
  }
}

function shazEvent(event, payload, status) {
  void post(event, payload, status || "SUCCESS");
}

function shazError(error, context) {
  const err = error instanceof Error ? error : new Error(String(error));
  const sig = String(err.message).slice(0, 200);
  const now = Date.now();
  if ((state.recentErrors.get(sig) || 0) > now - ERROR_THROTTLE_MS) return;
  state.recentErrors.set(sig, now);
  if (state.recentErrors.size > 200) state.recentErrors.clear();
  const stack = err.stack ? err.stack.split("\n").slice(0, 12).join("\n") : undefined;
  void post("error", Object.assign({ message: sig, name: err.name, stack }, context), "ERROR");
}

function startShazBridge(opts) {
  if (state.started) return;
  state.started = true;
  state.slug = opts.projectSlug;
  state.version = opts.version;

  if (!config().key) {
    console.info("[shaz-bridge] SHAZ_BRIDGE_KEY tanımlı değil; panel bağlantısı kapalı.");
    return;
  }

  const beat = () => void post("heartbeat", { version: state.version, pid: process.pid, uptimeSec: Math.round(process.uptime()) });
  beat();
  const timer = setInterval(beat, opts.intervalMs || HEARTBEAT_MS);
  if (timer.unref) timer.unref();

  process.on("uncaughtExceptionMonitor", (err) => shazError(err, { fatal: true }));
}

module.exports = { startShazBridge, shazEvent, shazError };
