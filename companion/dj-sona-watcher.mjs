// DJ Sona FX Auto-Start Watcher
// Quietly monitors Antigravity's DevToolsActivePort and injects dj-sona-fx.js
// whenever Antigravity starts, reloads, or opens a new window.
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FX_PATH = path.join(__dirname, 'dj-sona-fx.js');
const APP_DATA = process.env.APPDATA || path.join(process.env.USERPROFILE || '', 'AppData', 'Roaming');
const PORT_FILE = path.join(APP_DATA, 'Antigravity', 'DevToolsActivePort');
const PRISM_PLUGIN_DIR = path.join(process.env.USERPROFILE || '', '.gemini', 'config', 'plugins', 'obsidian-prism');
const PRISM_REPO_DIR = path.join(process.env.USERPROFILE || '', 'obsidian-prism');
const PRISM_BOOT = path.join(PRISM_PLUGIN_DIR, 'sidecars', 'daemon', 'boot.mjs');
const PRISM_PID_FILE = path.join(PRISM_PLUGIN_DIR, '.daemon.pid');

let lastPort = null;
let cachedMtime = 0;
let cachedCode = '';
let lastPrismBootAt = 0;

function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try { process.kill(pid, 0); return true; } catch { return false; }
}

function readPidFromFile(pidFile) {
  try {
    if (!fs.existsSync(pidFile)) return 0;
    const raw = fs.readFileSync(pidFile, 'utf8').trim();
    if (!raw) return 0;
    if (raw.startsWith('{')) {
      const obj = JSON.parse(raw);
      return Number(obj && obj.pid) || 0;
    }
    return Number(raw) || 0;
  } catch {
    return 0;
  }
}

function ensurePrismDaemon() {
  if (!fs.existsSync(PRISM_BOOT)) return;
  const pid = readPidFromFile(PRISM_PID_FILE);
  if (isPidAlive(pid)) return;
  const now = Date.now();
  if (now - lastPrismBootAt < 15000) return;
  lastPrismBootAt = now;
  try {
    const child = spawn(
      process.execPath,
      ['--max-old-space-size=768', PRISM_BOOT, '--root', PRISM_PLUGIN_DIR, '--repo', PRISM_REPO_DIR],
      { detached: true, stdio: 'ignore', windowsHide: true }
    );
    child.unref();
  } catch {}
}

function readFxCode() {
  const st = fs.statSync(FX_PATH);
  if (st.mtimeMs !== cachedMtime || !cachedCode) {
    cachedCode = fs.readFileSync(FX_PATH, 'utf8');
    cachedMtime = st.mtimeMs;
    return { code: cachedCode, changed: true };
  }
  return { code: cachedCode, changed: false };
}

function readPort() {
  if (!fs.existsSync(PORT_FILE)) return null;
  const first = fs.readFileSync(PORT_FILE, 'utf8').split(/\r?\n/)[0].trim();
  const port = Number(first);
  return Number.isInteger(port) && port > 0 && port < 65536 ? port : null;
}

function cdpEval(wsUrl, expression) {
  return new Promise((resolve) => {
    let ws;
    try { ws = new WebSocket(wsUrl); } catch { resolve(null); return; }
    const timer = setTimeout(() => { try { ws.close(); } catch {} resolve(null); }, 3500);
    ws.addEventListener('open', () => {
      ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression, returnByValue: true } }));
    });
    ws.addEventListener('message', (ev) => {
      try {
        const msg = JSON.parse(String(ev.data));
        if (msg.id === 1) {
          clearTimeout(timer);
          ws.close();
          resolve(msg.result?.result?.value);
        }
      } catch {}
    });
    ws.addEventListener('error', () => { clearTimeout(timer); resolve(null); });
  });
}

async function tick() {
  try {
    ensurePrismDaemon();
    const port = readPort();
    if (!port) { lastPort = null; return; }
    const { code, changed } = readFxCode();
    const res = await fetch(`http://127.0.0.1:${port}/json/list`, { signal: AbortSignal.timeout(2000) });
    if (!res.ok) return;
    const targets = await res.json();
    const pages = (Array.isArray(targets) ? targets : []).filter(
      (t) => t && t.type === 'page' && t.webSocketDebuggerUrl && !String(t.url || '').startsWith('devtools://')
    );

    const force = changed || port !== lastPort;
    lastPort = port;
    for (const p of pages) {
      if (force) {
        await cdpEval(p.webSocketDebuggerUrl, code);
      } else {
        const alive = await cdpEval(p.webSocketDebuggerUrl, 'Boolean(window.__slateMistTypingAura && document.getElementById("sm-dj-sona-dock"))');
        if (!alive) await cdpEval(p.webSocketDebuggerUrl, code);
      }
    }
  } catch {}
}

// Run immediately, then quietly poll every 4 seconds
tick();
setInterval(tick, 4000);
