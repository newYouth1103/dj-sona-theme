# dj-sona-theme

DJ Sona inspired four-form UI theme suite for Antigravity, with matched acoustic SVG backgrounds and optional reactive companion FX scripts.

## Included Forms

- **Kinetic** (`themes/dj-sona-kinetic.json`) — Electric cyan / blue palette with crisp agile motion
- **Concussive** (`themes/dj-sona-concussive.json`) — Warm crimson / amber bassline palette with deep resonance
- **Ethereal** (`themes/dj-sona-ethereal.json`) — Twilight violet / rose ambient palette with drifting swell
- **Prism** (`themes/dj-sona-prism.json`) — Velvet rose-magenta / indigo / frost-cyan palette with undulating vertical wave light curtains and 3-level rhythm intensity (Focus / Office [default] / Stage)

## Repository Structure

```text
dj-sona-theme/
├── plugin.json                # Antigravity theme plugin manifest
├── themes/                    # Four DJ Sona theme definitions
│   ├── dj-sona-kinetic.json
│   ├── dj-sona-concussive.json
│   ├── dj-sona-ethereal.json
│   └── dj-sona-prism.json
├── assets/                    # Matched Home & Chat SVG wallpapers
└── companion/                 # Optional reactive UI FX & auto-injector
    ├── dj-sona-fx.js          # Reactive ambient canvas, 4-form switcher, 3-level intensity gear, sound & HUD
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

The `companion/` scripts provide live ambient aura waves (with 3-gear vertical curtains across all 4 forms), **4-genre DJ Sona acoustic arched send waves** (Kinetic crisp micro-EQ electro strings, Concussive sub-bass oscilloscope push, Ethereal 3-strand braided harp-synth chords, Prism vertical light-curtain equalizer wave — with SVG `feDisplacementMap` spatial refraction, dark/light adaptive palettes, and continuous multi-wave stacking), a bottom-right 4-form quick switcher, a **3-level ambient intensity gear** (`极简专注 Focus` / `办公低调 Office [default]` / `舞台模式 Stage`), optional Web Audio synth chimes (off by default), and a floating HUD with a live **Send Wave parameter tuner** (speed multiplier, wave width, spatial refraction, opacity, preview trigger, and reset).

1. Enable remote debugging on your Antigravity shortcut (one-time):
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\companion\enable-debug-port.ps1
   ```
2. Restart Antigravity.
3. Launch the background watcher:
   - Double-click `companion/start-dj-sona.vbs` (runs silently with `node` from `PATH`), or
   - Run directly in a terminal: `node .\companion\dj-sona-watcher.mjs`
