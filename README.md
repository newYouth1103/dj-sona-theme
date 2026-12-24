# dj-sona-theme

DJ Sona inspired three-form UI theme suite for Antigravity, with matched acoustic SVG backgrounds and optional reactive companion FX scripts.

## Included Forms

- **Kinetic** (`themes/dj-sona-kinetic.json`) — Electric cyan / blue palette with crisp agile motion
- **Concussive** (`themes/dj-sona-concussive.json`) — Warm crimson / amber bassline palette with deep resonance
- **Ethereal** (`themes/dj-sona-ethereal.json`) — Twilight violet / rose ambient palette with drifting swell

## Repository Structure

```text
dj-sona-theme/
├── plugin.json                # Antigravity theme plugin manifest
├── themes/                    # Three DJ Sona theme definitions
│   ├── dj-sona-kinetic.json
│   ├── dj-sona-concussive.json
│   └── dj-sona-ethereal.json
├── assets/                    # Matched Home & Chat SVG wallpapers
└── companion/                 # Optional reactive UI FX & auto-injector
    ├── dj-sona-fx.js          # Reactive ambient canvas, form switcher, sound & HUD
    ├── dj-sona-watcher.mjs    # DevToolsActivePort watcher & auto-injector
    ├── start-dj-sona.vbs      # Silent Windows background launcher
    └── enable-debug-port.ps1  # Adds --remote-debugging-port=0 to Antigravity shortcuts
```

## Installation

### 1. Theme Plugin

Copy this directory (or clone it) into your Antigravity plugins folder:

- Windows: `%USERPROFILE%\.gemini\config\plugins\dj-sona-theme`
- macOS / Linux: `~/.gemini/config/plugins/dj-sona-theme`

Restart or reload Antigravity and select one of the **DJ Sona** themes.

### 2. Optional Reactive Companion FX (Windows)

The `companion/` scripts provide live ambient aura waves, a bottom-right 3-form quick switcher, optional Web Audio synth chimes (off by default), and a floating HUD.

1. Enable remote debugging on your Antigravity shortcut (one-time):
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\companion\enable-debug-port.ps1
   ```
2. Restart Antigravity.
3. Launch the background watcher:
   - Double-click `companion/start-dj-sona.vbs` (runs silently with `node` from `PATH`), or
   - Run directly in a terminal: `node .\companion\dj-sona-watcher.mjs`
