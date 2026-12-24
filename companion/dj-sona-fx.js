// DJ Sona Reactive Theme FX — Complete edition:
// 1. Distinct physics feel per form (Kinetic / Concussive / Ethereal / Prism)
// 2. Live output-state breathing beat lamp inside the 4-dot switcher
// 3. 3-level intensity gear (Focus / Office [default] / Stage) with Prism vertical wave curtains
// 4. Optional zero-asset Web Audio synth chimes (default OFF; toggle in bottom-right dock)
// 5. Ultra-clean ambient mist + damped native 3D particle dot-wave sync
// Privacy-first: ONLY reacts to keystroke timing; NEVER reads or logs any typed characters.
(() => {
  'use strict';
  const FLAG = '__slateMistTypingAura';
  if (window[FLAG] && typeof window[FLAG].destroy === 'function') {
    try { window[FLAG].destroy(); } catch {}
  }

  const STORAGE_KEY = 'djSonaWave.form.v1';
  const SOUND_KEY = 'djSonaWave.sound.v1';
  const INTENSITY_KEY = 'djSonaWave.intensity.v1';
  const DOCK_ID = 'sm-dj-sona-dock';
  const BG_ID = 'sm-dj-sona-bg';
  const STYLE_ID = 'sm-dj-sona-composer-style';
  const SWEEP_ID = 'sm-dj-sona-sweep';
  const SIRI_ID = 'sm-dj-sona-siri-edge';
  const RISER_ID = 'sm-dj-sona-think-riser';

  const FORMS = {
    kinetic: {
      title: 'Kinetic (动能 · 蓝青)',
      dot: '#38BDF8',
      c1: [0, 212, 255],
      c2: [41, 121, 255],
      c3: [125, 211, 252],
      compBg: 'rgba(9, 16, 28, 0.74)',
      compBgFocus: 'rgba(10, 20, 36, 0.84)',
      compBorder: 'rgba(56, 189, 248, 0.22)',
      compBorderFocus: 'rgba(56, 189, 248, 0.46)',
      compGlow: 'rgba(56, 189, 248, 0.14)',
      baseHue: 0,
      hueSwing: 10,
      satBoost: 0.22,
      brightBoost: 0.26,
      liftPx: 8,
      waveColors: [
        [0, 212, 255],
        [56, 152, 255],
        [124, 232, 255],
        [108, 140, 255],
        [184, 232, 255]
      ],
      // Crisp, agile electronic feel
      stiffness: 0.056,
      damping: 0.87,
      decay: 0.962,
      beatSec: '1.35s'
    },
    concussive: {
      title: 'Concussive (震荡 · 暖琥珀)',
      dot: '#C9956C',
      c1: [204, 152, 112],   // Soft muted amber
      c2: [176, 126, 118],   // Warm dusty terracotta rose
      c3: [216, 178, 138],   // Gentle champagne sand
      compBg: 'rgba(18, 16, 16, 0.78)',
      compBgFocus: 'rgba(23, 20, 20, 0.88)',
      compBorder: 'rgba(204, 152, 112, 0.22)',
      compBorderFocus: 'rgba(204, 152, 112, 0.40)',
      compGlow: 'rgba(204, 152, 112, 0.11)',
      baseHue: 165,
      hueSwing: 8,
      satBoost: 0.12,
      brightBoost: 0.18,
      liftPx: 9,
      waveColors: [
        [226, 180, 132],
        [204, 146, 102],
        [184, 125, 114],
        [230, 201, 162],
        [194, 132, 104]
      ],
      // Deep bassline settle with longer resonance
      stiffness: 0.036,
      damping: 0.91,
      decay: 0.974,
      beatSec: '1.95s'
    },
    ethereal: {
      title: 'Ethereal (空灵 · 暮灰紫)',
      dot: '#9E96CC',
      c1: [158, 150, 206],   // Muted twilight lavender
      c2: [134, 154, 198],   // Calm slate periwinkle
      c3: [186, 178, 218],   // Soft silver lilac
      compBg: 'rgba(14, 14, 22, 0.78)',
      compBgFocus: 'rgba(18, 18, 28, 0.88)',
      compBorder: 'rgba(158, 150, 206, 0.22)',
      compBorderFocus: 'rgba(158, 150, 206, 0.40)',
      compGlow: 'rgba(158, 150, 206, 0.11)',
      baseHue: 46,
      hueSwing: 8,
      satBoost: 0.12,
      brightBoost: 0.18,
      liftPx: 8,
      waveColors: [
        [166, 156, 214],
        [134, 158, 201],
        [198, 188, 224],
        [148, 137, 190],
        [168, 194, 223]
      ],
      // Weightless, drifting ambient swell
      stiffness: 0.028,
      damping: 0.93,
      decay: 0.978,
      beatSec: '2.7s'
    },
    prism: {
      title: 'Prism (幻彩 · 竖型波纹)',
      dot: '#D278BA',
      c1: [210, 120, 186],   // Dusty velvet rose-magenta
      c2: [122, 108, 214],   // Twilight orchid-indigo
      c3: [124, 212, 232],   // Soft frost cyan accent
      compBg: 'rgba(13, 10, 22, 0.78)',
      compBgFocus: 'rgba(18, 13, 30, 0.88)',
      compBorder: 'rgba(210, 120, 186, 0.24)',
      compBorderFocus: 'rgba(210, 120, 186, 0.44)',
      compGlow: 'rgba(210, 120, 186, 0.13)',
      baseHue: 108,
      hueSwing: 12,
      satBoost: 0.18,
      brightBoost: 0.20,
      liftPx: 8,
      waveColors: [
        [216, 124, 190],
        [138, 118, 224],
        [120, 216, 236],
        [196, 108, 168],
        [172, 166, 234]
      ],
      // Elastic rhythmic bounce with smooth musical sustain
      stiffness: 0.044,
      damping: 0.89,
      decay: 0.968,
      beatSec: '1.60s'
    }
  };

  // 3-level intensity gear (default: office low-key mode)
  const INTENSITY_ORDER = ['focus', 'office', 'stage'];
  const INTENSITY_PRESETS = {
    focus: {
      level: 1,
      label: '极简专注',
      shortLabel: 'FOCUS',
      bpm: 102,
      auraScale: 0.68,
      curtainAlpha: 0.34,
      satScale: 0.56,
      lightBoost: -10,
      coreAlpha: 0.26,
      floorAlpha: 0.18,
      beamAlpha: 0.0,
      particleAlpha: 0.28,
      beatAmp: 0.30,
      speedScale: 0.65,
      coreFilament: 0.16
    },
    office: {
      level: 2,
      label: '办公低调',
      shortLabel: 'OFFICE',
      bpm: 112,
      auraScale: 1.0,
      curtainAlpha: 0.54,
      satScale: 0.72,
      lightBoost: -4,
      coreAlpha: 0.52,
      floorAlpha: 0.40,
      beamAlpha: 0.08,
      particleAlpha: 0.48,
      beatAmp: 0.55,
      speedScale: 0.82,
      coreFilament: 0.34
    },
    stage: {
      level: 3,
      label: '舞台模式',
      shortLabel: 'STAGE',
      bpm: 128,
      auraScale: 1.28,
      curtainAlpha: 0.92,
      satScale: 1.0,
      lightBoost: 5,
      coreAlpha: 0.92,
      floorAlpha: 0.86,
      beamAlpha: 0.65,
      particleAlpha: 0.86,
      beatAmp: 1.0,
      speedScale: 1.08,
      coreFilament: 0.76
    }
  };

  let currentForm = 'kinetic';
  let currentIntensity = 'office';
  let soundOn = false;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && FORMS[saved]) currentForm = saved;
    const savedInt = localStorage.getItem(INTENSITY_KEY);
    if (savedInt && INTENSITY_PRESETS[savedInt]) currentIntensity = savedInt;
    soundOn = localStorage.getItem(SOUND_KEY) === 'on';
  } catch {}

  const getHost = () => document.querySelector('.ag-cs-conv-aura-host');
  const rgba = (rgb, a) => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a.toFixed(4)})`;

  // ── 4. Zero-asset Web Audio synth (subtle chimes per form; default OFF) ──
  let audioCtx = null;
  const ensureAudio = () => {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  };

  const playTone = (freq, type, startDelay, dur, vol, filterFreq = 0) => {
    const ac = ensureAudio();
    if (!ac) return;
    const now = ac.currentTime + startDelay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    if (filterFreq > 0) {
      const filt = ac.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(filterFreq, now);
      osc.connect(filt);
      filt.connect(gain);
    } else {
      osc.connect(gain);
    }
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  };

  const playFormChime = (formKey, isSend = false) => {
    if (!soundOn) return;
    if (formKey === 'kinetic') {
      if (isSend) {
        playTone(784, 'sine', 0, 0.28, 0.14);
        playTone(1174, 'sine', 0.045, 0.34, 0.09);
      } else {
        playTone(587.3, 'sine', 0, 0.26, 0.16);
        playTone(880, 'sine', 0.07, 0.34, 0.12);
      }
    } else if (formKey === 'concussive') {
      if (isSend) {
        playTone(196, 'triangle', 0, 0.30, 0.18, 760);
        playTone(293.6, 'sine', 0.04, 0.26, 0.10);
      } else {
        playTone(146.8, 'triangle', 0, 0.38, 0.22, 680);
        playTone(220, 'sine', 0.06, 0.34, 0.14);
      }
    } else if (formKey === 'prism') {
      if (isSend) {
        playTone(493.88, 'triangle', 0, 0.34, 0.13, 1800);
        playTone(659.25, 'sine', 0.045, 0.38, 0.11);
        playTone(987.77, 'sine', 0.09, 0.42, 0.07);
      } else {
        playTone(369.99, 'triangle', 0, 0.42, 0.13, 1600);
        playTone(493.88, 'sine', 0.055, 0.44, 0.12);
        playTone(659.25, 'sine', 0.11, 0.48, 0.10);
        playTone(739.99, 'sine', 0.165, 0.52, 0.08);
      }
    } else {
      if (isSend) {
        playTone(523.3, 'sine', 0, 0.42, 0.12);
        playTone(659.3, 'sine', 0.055, 0.46, 0.10);
      } else {
        playTone(349.2, 'sine', 0, 0.56, 0.12);
        playTone(440, 'sine', 0.07, 0.58, 0.11);
        playTone(523.3, 'sine', 0.14, 0.62, 0.09);
      }
    }
  };

  // ── Full-viewport ultra-clean ambient mist background ──
  const bgCanvas = document.createElement('canvas');
  bgCanvas.id = BG_ID;
  Object.assign(bgCanvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100vw',
    height: '100vh',
    pointerEvents: 'none',
    zIndex: '2',
    opacity: '0.92'
  });
  document.body.appendChild(bgCanvas);
  const ctx = bgCanvas.getContext('2d');

  // ── 3. Full-viewport expanding acoustic shockwave from composer center (drawn on bgCanvas) ──
  const shockwaves = [];
  const sweepEl = document.createElement('div');
  sweepEl.id = SWEEP_ID;
  sweepEl.style.display = 'none';

  const triggerStringSweep = () => {
    // Expanding color ring disabled per user preference
    shockwaves.length = 0;
  };

  let w = 0, h = 0, dpr = 1;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    bgCanvas.width = Math.max(1, Math.floor(w * dpr));
    bgCanvas.height = Math.max(1, Math.floor(h * dpr));
    bgCanvas.style.width = w + 'px';
    bgCanvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── 2. Bottom-right 3-dot form switcher + live beat lamp + sound toggle ──
  const dock = document.createElement('div');
  dock.id = DOCK_ID;
  Object.assign(dock.style, {
    position: 'fixed',
    right: '16px',
    bottom: '14px',
    zIndex: '9998',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    padding: '4px 7px',
    borderRadius: '999px',
    background: 'rgba(10, 14, 24, 0.60)',
    border: '1px solid rgba(160, 185, 220, 0.18)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
  });

  const styleEl = document.createElement('style');
  styleEl.id = STYLE_ID;
  document.head.appendChild(styleEl);

  const applyComposerInline = () => {
    const cfg = FORMS[currentForm];
    document.querySelectorAll('.surface-composer-card').forEach((card) => {
      const focused = card.matches(':focus-within');
      card.style.setProperty('border-radius', '24px', 'important');
      card.style.setProperty('background', focused ? cfg.compBgFocus : cfg.compBg, 'important');
      card.style.setProperty('border', `1px solid ${focused ? cfg.compBorderFocus : cfg.compBorder}`, 'important');
      card.style.setProperty('backdrop-filter', 'blur(22px) saturate(140%)', 'important');
      card.style.setProperty('-webkit-backdrop-filter', 'blur(22px) saturate(140%)', 'important');
      card.style.setProperty(
        'box-shadow',
        `inset 0 1px 0 rgba(255, 255, 255, ${focused ? '0.13' : '0.08'}), 0 16px 40px -14px rgba(0, 0, 0, 0.54), 0 0 ${focused ? '32' : '22'}px -8px ${cfg.compGlow}`,
        'important'
      );
      card.style.setProperty('transition', 'background 760ms cubic-bezier(0.22, 1, 0.36, 1), border-color 760ms cubic-bezier(0.22, 1, 0.36, 1)', 'important');
      card.querySelectorAll('.ag-cs-prism-rim-cv').forEach((cv) => {
        cv.style.setProperty('display', 'none', 'important');
      });
    });
    // Also strip rainbow reflection sheen directly off file-change / mirror buttons
    document.querySelectorAll('[data-ag-cs-prism-reflect], [data-ag-cs-prism-mirror]').forEach((el) => {
      el.style.setProperty('background-image', 'none', 'important');
      el.style.setProperty('box-shadow', 'none', 'important');
      el.querySelectorAll('.ag-cs-prism-rim-cv').forEach((cv) => cv.style.setProperty('display', 'none', 'important'));
    });
  };

  // ── 5. Sona R-style rising energy wave (with trailing embers) + Particle Perimeter Marquee ──
  const fxCanvas = document.createElement('canvas');
  fxCanvas.id = SIRI_ID;
  Object.assign(fxCanvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100vw',
    height: '100vh',
    pointerEvents: 'none',
    zIndex: '9995'
  });
  document.body.appendChild(fxCanvas);
  const fxCtx = fxCanvas.getContext('2d');

  // Keep dummy refs unused? No — keep resize synced cleanly in resize()
  const resizeFx = () => {
    const fd = Math.min(window.devicePixelRatio || 1, 2);
    const fw = window.innerWidth;
    const fh = window.innerHeight;
    fxCanvas.width = Math.max(1, Math.floor(fw * fd));
    fxCanvas.height = Math.max(1, Math.floor(fh * fd));
    fxCanvas.style.width = fw + 'px';
    fxCanvas.style.height = fh + 'px';
    fxCtx.setTransform(fd, 0, 0, fd, 0, 0);
  };
  resizeFx();

  let wasThinking = false;
  let ultActive = false;
  let ultProg = 0;         // 0..1 rising wave progress from bottom to top
  const trailEmbers = [];

  const triggerThinkingRiser = () => {
    ultActive = false;
    ultProg = 0;
    trailEmbers.length = 0;
  };

  const syncThinkingVisuals = (isThinking) => {
    wasThinking = !!isThinking;
  };

  const drawSonaUltAndMarquee = () => {
    // Rising banner removed per preference; keep fxCanvas clear
    fxCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  };

  const paintComposerTheme = () => {
    const cfg = FORMS[currentForm];
    styleEl.textContent = `
      @keyframes smDjBeat {
        0%, 100% { transform: scale(1); opacity: 0.72; }
        50%      { transform: scale(1.38); opacity: 1; }
      }
      #${DOCK_ID}[data-running="true"] button[data-active="true"] > span {
        animation: smDjBeat ${cfg.beatSec} ease-in-out infinite;
      }
      html[data-ag-cs-style][data-ag-cs-style][data-ag-cs-composer] .surface-composer-card,
      html .surface-composer-card {
        border-radius: 24px !important;
        background: ${cfg.compBg} !important;
        border: 1px solid ${cfg.compBorder} !important;
        backdrop-filter: blur(22px) saturate(140%) !important;
        -webkit-backdrop-filter: blur(22px) saturate(140%) !important;
      }
      html[data-ag-cs-style][data-ag-cs-style][data-ag-cs-composer] .surface-composer-card:focus-within,
      html .surface-composer-card:focus-within {
        background: ${cfg.compBgFocus} !important;
        border-color: ${cfg.compBorderFocus} !important;
      }
      html .surface-composer-card [data-testid="send-button"],
      html .surface-composer-card [data-testid="stop-button"] {
        border-radius: 999px !important;
      }
      /* Hide obsidian-prism liftoff rainbow ring, rim canvases & session-switch ripple rings */
      html .ag-cs-liftoff-veil,
      html .ag-cs-liftoff-ring,
      html .ag-cs-ripple-canvas,
      html .ag-cs-brand-glow,
      html .ag-cs-ripple-host,
      html .ag-cs-prism-rim-cv,
      html .surface-composer-card > .ag-cs-prism-rim-cv,
      html [data-ag-cs-prism-reflect] > .ag-cs-prism-rim-cv,
      html [data-ag-cs-prism-mirror] > .ag-cs-prism-rim-cv,
      html canvas[class*="prism-rim"] {
        opacity: 0 !important;
        visibility: hidden !important;
        display: none !important;
        width: 0 !important;
        height: 0 !important;
        pointer-events: none !important;
      }
      html [data-ag-cs-prism-reflect],
      html [data-ag-cs-prism-mirror] {
        background-image: none !important;
        box-shadow: none !important;
      }
      html [data-ag-cs-prism-reflect]::before,
      html [data-ag-cs-prism-reflect]::after,
      html [data-ag-cs-prism-mirror]::before,
      html [data-ag-cs-prism-mirror]::after,
      html .surface-composer-card::before,
      html .surface-composer-card::after,
      html [data-testid="turn-cards-container"] *::before,
      html [data-testid="turn-cards-container"] *::after,
      html [class*="ag-cs-"][class*="sheen"],
      html [class*="ag-cs-"][class*="sweep"],
      html [class*="ag-cs-"][class*="shimmer"] {
        opacity: 0 !important;
        visibility: hidden !important;
        display: none !important;
        content: none !important;
        animation: none !important;
        background-image: none !important;
      }
      /* Ensure model selector popup stays solid, crisp, well-spaced DJ Sona frosted glass */
      html[data-ag-cs-style][data-ag-cs-style] [data-testid="model-selector-panel"],
      html[data-ag-cs-style][data-ag-cs-style] .agy-overlay[data-ag-cs-model-overlay="1"],
      html [data-testid="model-selector-panel"],
      html .agy-overlay[data-ag-cs-model-overlay="1"] {
        background: ${cfg.compBgFocus} !important;
        background-color: rgba(11, 16, 28, 0.95) !important;
        backdrop-filter: blur(26px) saturate(145%) !important;
        -webkit-backdrop-filter: blur(26px) saturate(145%) !important;
        border: 1px solid ${cfg.compBorder} !important;
        border-radius: 18px !important;
        padding: 10px 10px 12px !important;
        box-sizing: border-box !important;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.08), 0 24px 56px -12px rgba(0,0,0,0.72) !important;
      }
      html [data-testid="model-selector-panel"] > [role="separator"] {
        margin: 8px 4px !important;
        background: rgba(${cfg.c1.join(',')}, 0.14) !important;
      }
      html [data-testid="model-selector-panel"] :is(.agy-overlay-item, [role="menuitem"]) {
        padding: 7px 11px !important;
        margin: 2px 0 !important;
        border-radius: 11px !important;
        min-height: 34px !important;
        gap: 8px !important;
        transition: background 180ms ease, border-color 180ms ease !important;
      }
      html [data-testid="model-selector-panel"] :is(.agy-overlay-item, [role="menuitem"]):hover {
        background: rgba(${cfg.c1.join(',')}, 0.11) !important;
      }
      html [data-testid="model-selector-panel"] :is([role="menuitem"], [data-ces-orch-row="1"])[data-ces-model-selected="true"] {
        background: rgba(${cfg.c1.join(',')}, 0.16) !important;
        box-shadow: inset 0 0 0 1px rgba(${cfg.c1.join(',')}, 0.34) !important;
      }
      html [data-testid="model-selector-panel"] [data-testid="orchestrator-effort-bar"],
      html [data-testid="model-selector-panel"] .ces-ag-effort-row {
        margin-top: 8px !important;
        padding: 10px 12px !important;
        border-radius: 13px !important;
        border: 1px solid rgba(${cfg.c1.join(',')}, 0.16) !important;
        background: rgba(${cfg.c1.join(',')}, 0.06) !important;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.05) !important;
      }
      html .ag-cs-conv-aura-host[data-aura-phase="start"] {
        opacity: 0.62 !important;
        transition: opacity 560ms cubic-bezier(0.22, 1, 0.36, 1) !important;
      }
      html .ag-cs-conv-aura-host[data-aura-phase="complete"] {
        opacity: 0.72 !important;
        transition: opacity 640ms cubic-bezier(0.22, 1, 0.36, 1) !important;
      }
    `;
    applyComposerInline();
  };

  // Hide obsidian-prism's native vial/context popover inside Shadow DOM so it never clashes or stretches the composer
  // Disable obsidian-prism's "ultra" liftoff rainbow burst ring from the root (keeps 3D particle wave intact)
  if (document.documentElement.getAttribute('data-ag-cs-motion') === 'ultra') {
    document.documentElement.setAttribute('data-ag-cs-motion', 'standard');
  }
  const cleanupLegacyPulse = () => {
    const host = document.querySelector('#ag-prism-pulse-bar, [data-ag-prism-pulse-bar]');
    if (!host || !host.shadowRoot) return;
    const pst = host.shadowRoot.getElementById('sm-dj-sona-pulse-style');
    if (pst) pst.remove();
    host.shadowRoot.querySelectorAll('.card, .context-card').forEach((cc) => {
      ['border-radius', 'background', 'border', 'backdrop-filter', '-webkit-backdrop-filter', 'box-shadow'].forEach((k) => cc.style.removeProperty(k));
    });
  };
  const installPulsePopoverBlocker = () => {
    const host = document.querySelector('#ag-prism-pulse-bar, [data-ag-prism-pulse-bar]');
    if (!host || !host.shadowRoot) return;
    const sr = host.shadowRoot;
    let blk = sr.getElementById('sm-dj-sona-block-native-card');
    if (!blk) {
      blk = document.createElement('style');
      blk.id = 'sm-dj-sona-block-native-card';
      sr.appendChild(blk);
    }
    // Keep the native popover hidden (we read its hidden DOM metrics into our clean standalone DJ Sona HUD!)
    blk.textContent = `
      .context-card, .card {
        display: none !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }
    `;
    // Intercept clicks on the compact bar inside Shadow DOM to toggle our standalone DJ Sona HUD instead
    const bar = sr.querySelector('.bar');
    if (bar && !bar.dataset.smHudWired) {
      bar.dataset.smHudWired = '1';
      bar.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        setHudOpen(!hudOpen);
      }, true);
    }
  };
  cleanupLegacyPulse();
  installPulsePopoverBlocker();

  // ── Standalone DJ Sona Acoustic HUD (position: fixed — ZERO impact on composer layout!) ──
  const HUD_ID = 'sm-dj-sona-hud';
  const hud = document.createElement('div');
  hud.id = HUD_ID;
  Object.assign(hud.style, {
    position: 'fixed',
    right: '16px',
    bottom: '48px',
    width: '324px',
    zIndex: '9999',
    borderRadius: '22px',
    padding: '16px 18px',
    display: 'none',
    flexDirection: 'column',
    gap: '14px',
    boxSizing: 'border-box',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", system-ui, sans-serif',
    color: '#eef4ff',
    backdropFilter: 'blur(28px) saturate(155%)',
    WebkitBackdropFilter: 'blur(28px) saturate(155%)',
    transition: 'background 760ms cubic-bezier(0.22,1,0.36,1), border-color 760ms cubic-bezier(0.22,1,0.36,1), box-shadow 760ms cubic-bezier(0.22,1,0.36,1), opacity 220ms ease, transform 220ms ease',
    opacity: '0',
    transform: 'translateY(8px)'
  });
  let hudOpen = false;
  document.body.appendChild(hud);

  const readLiveMetrics = () => {
    const out = { pct: 0, tok: '—', model: '—', tps: '—', ttft: '—', cache: '—', cacheAvg: '', fivePct: 0, fiveEta: '—', weekPct: 0, weekEta: '—', status: '' };
    const host = document.querySelector('#ag-prism-pulse-bar, [data-ag-prism-pulse-bar]');
    const sr = host && host.shadowRoot;
    if (!sr) return out;
    const txt = (sel) => (sr.querySelector(sel)?.textContent || '').trim();
    const rawPct = txt('.pvl-pct') || txt('[class*="context-percent"]');
    const pm = rawPct.match(/(\d+(?:\.\d+)?)/);
    if (pm) out.pct = Math.max(0, Math.min(100, Number(pm[1])));
    out.tok = txt('.pvl-tok') || '—';
    out.model = txt('.pvl-mtxt') || txt('.pvl-model') || '—';
    const kpis = Array.from(sr.querySelectorAll('.pvl-kpi'));
    if (kpis[0]) out.tps = (kpis[0].querySelector('.pvl-kv')?.textContent || '').trim() || '—';
    if (kpis[1]) out.ttft = (kpis[1].querySelector('.pvl-kv')?.textContent || '').trim() || '—';
    if (kpis[2]) out.cache = (kpis[2].querySelector('.pvl-kv')?.textContent || '').trim() || '—';
    out.status = txt('.pv-pace');
    const qRows = Array.from(sr.querySelectorAll('.pv-qrow'));
    const parseRow = (el) => {
      if (!el) return { p: 0, eta: '—' };
      const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      const m = t.match(/(\d+)%/);
      const em = t.match(/(\d+h\s*\d*m|\d+d\s*\d*h|\d+m)/i);
      return { p: m ? Number(m[1]) : 0, eta: em ? em[1] : '—' };
    };
    const r0 = parseRow(qRows[0]);
    const r1 = parseRow(qRows[1]);
    out.fivePct = r0.p; out.fiveEta = r0.eta;
    out.weekPct = r1.p; out.weekEta = r1.eta;
    return out;
  };

  const renderHud = () => {
    const cfg = FORMS[currentForm];
    const c1 = cfg.c1.join(',');
    const c2 = cfg.c2.join(',');
    const m = readLiveMetrics();
    const formName = currentForm.toUpperCase();
    const R = 32;
    const C = 2 * Math.PI * R;
    const dash = ((m.pct / 100) * C).toFixed(2);
    const isRun = dock.dataset.running === 'true';

    hud.style.background = `linear-gradient(160deg, ${cfg.compBgFocus}, ${cfg.compBg})`;
    hud.style.border = `1px solid ${cfg.compBorder}`;
    hud.style.boxShadow = `inset 0 1px 0 rgba(255,255,255,0.10), 0 24px 60px -12px rgba(0,0,0,0.68), 0 0 38px -12px ${cfg.compGlow}`;

    hud.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div style="display:flex;align-items:center;gap:9px;">
          <div style="display:inline-flex;align-items:flex-end;gap:2px;height:14px;">
            <span style="width:2.5px;height:${isRun ? '12px' : '6px'};border-radius:2px;background:rgb(${c1});transition:height 300ms;${isRun ? 'animation:smDjBeat 1.1s ease-in-out infinite;' : ''}"></span>
            <span style="width:2.5px;height:${isRun ? '14px' : '11px'};border-radius:2px;background:rgb(${c2});transition:height 300ms;${isRun ? 'animation:smDjBeat 0.85s ease-in-out infinite -0.2s;' : ''}"></span>
            <span style="width:2.5px;height:${isRun ? '9px' : '7px'};border-radius:2px;background:rgb(${c1});transition:height 300ms;${isRun ? 'animation:smDjBeat 1.3s ease-in-out infinite -0.4s;' : ''}"></span>
          </div>
          <div>
            <div style="font-size:12px;font-weight:600;letter-spacing:0.06em;color:#f4f8ff;">DJ SONA · ${formName}</div>
            <div style="font-size:10px;color:rgba(210,224,245,0.58);">${m.model}</div>
          </div>
        </div>
        <button type="button" data-hud-close style="border:1px solid rgba(${c1},0.22);background:rgba(${c1},0.08);color:#c8d8ee;border-radius:999px;padding:2px 9px;font-size:10.5px;cursor:pointer;">收起</button>
      </div>

      <div style="display:flex;align-items:center;gap:16px;padding:12px 14px;border-radius:16px;background:linear-gradient(155deg,rgba(${c1},0.08),rgba(255,255,255,0.02));border:1px solid rgba(${c1},0.16);">
        <div style="position:relative;width:76px;height:76px;flex-shrink:0;">
          <svg viewBox="0 0 76 76" style="width:100%;height:100%;transform:rotate(-90deg);">
            <defs>
              <linearGradient id="smRingG" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="rgb(${c2})"/>
                <stop offset="100%" stop-color="rgb(${c1})"/>
              </linearGradient>
            </defs>
            <circle cx="38" cy="38" r="${R}" fill="none" stroke="rgba(${c1},0.14)" stroke-width="5.5"/>
            <circle cx="38" cy="38" r="${R}" fill="none" stroke="url(#smRingG)" stroke-width="5.5" stroke-linecap="round"
              stroke-dasharray="${dash} ${C.toFixed(2)}" style="filter:drop-shadow(0 0 6px rgba(${c1},0.55));"/>
          </svg>
          <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;">
            <div style="font-size:17px;font-weight:700;font-variant-numeric:tabular-nums;color:#f6faff;line-height:1;">${m.pct}%</div>
            <div style="font-size:9px;color:rgba(210,224,245,0.58);margin-top:2px;">上下文</div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;flex:1;min-width:0;">
          <div style="display:flex;justify-content:space-between;align-items:baseline;">
            <span style="font-size:11px;color:rgba(210,224,245,0.68);">容量</span>
            <span style="font-size:12px;font-weight:600;font-variant-numeric:tabular-nums;">${m.tok}</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:baseline;">
            <span style="font-size:11px;color:rgba(210,224,245,0.68);">速率</span>
            <span style="font-size:12px;font-weight:600;font-variant-numeric:tabular-nums;color:rgb(${c1});">${m.tps}</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:baseline;">
            <span style="font-size:11px;color:rgba(210,224,245,0.68);">首字 / 缓存</span>
            <span style="font-size:11.5px;font-variant-numeric:tabular-nums;">${m.ttft} · ${m.cache}</span>
          </div>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:9px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:11px;font-weight:600;letter-spacing:0.04em;color:rgba(230,240,255,0.86);">QUOTA DECK</span>
          ${m.status ? `<span style="font-size:10px;padding:1px 8px;border-radius:999px;border:1px solid rgba(${c2},0.35);background:rgba(${c2},0.12);color:#f4f8ff;">${m.status}</span>` : ''}
        </div>
        <div style="display:flex;flex-direction:column;gap:4px;">
          <div style="display:flex;justify-content:space-between;font-size:10.5px;color:rgba(210,224,245,0.72);font-variant-numeric:tabular-nums;">
            <span>5h 窗口</span><span>${m.fivePct}% · ${m.fiveEta}</span>
          </div>
          <div style="height:5px;border-radius:999px;background:rgba(${c1},0.12);overflow:hidden;">
            <div style="height:100%;width:${Math.min(100, m.fivePct)}%;border-radius:999px;background:linear-gradient(90deg,rgb(${c2}),rgb(${c1}));box-shadow:0 0 10px rgba(${c1},0.45);"></div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:4px;">
          <div style="display:flex;justify-content:space-between;font-size:10.5px;color:rgba(210,224,245,0.72);font-variant-numeric:tabular-nums;">
            <span>周额度</span><span>${m.weekPct}% · ${m.weekEta}</span>
          </div>
          <div style="height:5px;border-radius:999px;background:rgba(${c1},0.12);overflow:hidden;">
            <div style="height:100%;width:${Math.min(100, m.weekPct)}%;border-radius:999px;background:linear-gradient(90deg,rgb(${c2}),rgb(${c1}));box-shadow:0 0 10px rgba(${c1},0.45);"></div>
          </div>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:7px;padding-top:4px;border-top:1px solid rgba(${c1},0.12);">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:10.5px;font-weight:600;letter-spacing:0.04em;color:rgba(230,240,255,0.82);">AMBIENT GEAR · 氛围档位</span>
          <span style="font-size:10px;color:rgb(${c1});font-weight:500;">${INTENSITY_PRESETS[currentIntensity].label}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;">
          ${INTENSITY_ORDER.map((lvlKey) => {
            const p = INTENSITY_PRESETS[lvlKey];
            const active = lvlKey === currentIntensity;
            return `<button type="button" data-hud-intensity="${lvlKey}" style="border:1px solid ${active ? `rgba(${c1},0.52)` : `rgba(${c1},0.16)`};background:${active ? `rgba(${c1},0.20)` : `rgba(${c1},0.05)`};color:${active ? '#f6faff' : 'rgba(210,224,245,0.72)'};border-radius:10px;padding:5px 4px;font-size:10.5px;font-weight:${active ? '600' : '500'};cursor:pointer;transition:all 160ms ease;">${p.label}</button>`;
          }).join('')}
        </div>
      </div>
    `;

    const closeBtn = hud.querySelector('[data-hud-close]');
    if (closeBtn) closeBtn.addEventListener('click', () => setHudOpen(false));
    hud.querySelectorAll('[data-hud-intensity]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lvl = btn.getAttribute('data-hud-intensity');
        if (lvl && INTENSITY_PRESETS[lvl]) setIntensityLevel(lvl);
      });
    });
  };

  const setHudOpen = (open) => {
    hudOpen = !!open;
    if (hudOpen) {
      renderHud();
      hud.style.display = 'flex';
      requestAnimationFrame(() => {
        hud.style.opacity = '1';
        hud.style.transform = 'translateY(0)';
      });
    } else {
      hud.style.opacity = '0';
      hud.style.transform = 'translateY(8px)';
      setTimeout(() => { if (!hudOpen) hud.style.display = 'none'; }, 220);
    }
  };

  const hudTimer = setInterval(() => { if (hudOpen && !destroyed) renderHud(); }, 2500);
  const paintPulseShadow = () => { if (hudOpen) renderHud(); };

  const setIntensityLevel = (lvl) => {
    if (!INTENSITY_PRESETS[lvl]) return;
    currentIntensity = lvl;
    try { localStorage.setItem(INTENSITY_KEY, lvl); } catch {}
    paintDock();
    impulse(lvl === 'stage' ? 0.22 : (lvl === 'office' ? 0.14 : 0.08), 0, true);
  };

  const paintDock = () => {
    dock.querySelectorAll('button[data-form]').forEach((btn) => {
      const active = btn.dataset.form === currentForm;
      btn.dataset.active = String(active);
      const dot = btn.firstChild;
      const c = FORMS[btn.dataset.form].dot;
      btn.style.borderColor = active ? c : 'transparent';
      btn.style.transform = active ? 'scale(1.08)' : 'scale(1)';
      dot.style.opacity = active ? '1' : '0.42';
      dot.style.boxShadow = active ? `0 0 8px ${c}` : 'none';
    });
    const intBtn = dock.querySelector('button[data-intensity]');
    if (intBtn) {
      const preset = INTENSITY_PRESETS[currentIntensity];
      const activeColor = FORMS[currentForm].dot;
      intBtn.title = `氛围档位：${preset.label}（点击切换：极简专注 / 办公低调 / 舞台模式）`;
      intBtn.querySelectorAll('span[data-bar]').forEach((bar) => {
        const barLvl = Number(bar.dataset.bar);
        const lit = barLvl <= preset.level;
        bar.style.background = lit ? activeColor : 'rgba(168, 184, 208, 0.28)';
        bar.style.boxShadow = lit ? `0 0 5px ${activeColor}` : 'none';
      });
    }
    const sndBtn = dock.querySelector('button[data-sound]');
    if (sndBtn) {
      sndBtn.title = soundOn ? '音效：已开启（点击静音）' : '音效：已关闭（点击开启）';
      sndBtn.style.opacity = soundOn ? '0.95' : '0.42';
      sndBtn.textContent = soundOn ? '♪' : '♪';
      sndBtn.style.color = soundOn ? FORMS[currentForm].dot : '#a8b8d0';
    }
    paintComposerTheme();
    paintPulseShadow();
  };

  let energy = 0;
  let smooth = 0;
  let vel = 0;
  let hueDrift = 0;
  let hueDir = 1;
  let rafId = 0;
  let destroyed = false;

  // Smoothed display colors & hue for silky crossfade on form switching (no sudden color snap)
  let dispC1 = [...FORMS[currentForm].c1];
  let dispC2 = [...FORMS[currentForm].c2];
  let dispC3 = [...FORMS[currentForm].c3];
  let dispWave = FORMS[currentForm].waveColors.map((c) => [...c]);
  let dispHue = FORMS[currentForm].baseHue;
  const lerpHue = (curr, target, k) => {
    let d = ((target - curr + 540) % 360) - 180;
    return curr + d * k;
  };
  const lerpRgbFloat = (curr, target, k) => [
    curr[0] + (target[0] - curr[0]) * k,
    curr[1] + (target[1] - curr[1]) * k,
    curr[2] + (target[2] - curr[2]) * k
  ];

  // Smooth blend between idle form wash and iOS Gemini flowing multi-color aurora while thinking/running
  let thinkBlend = 0;
  let flowPhase = 0;
  let lastFrameTs = 0;
  let prismBlend = currentForm === 'prism' ? 1 : 0;
  let prismBeatPhase = 0;
  let prismLastBeat = -1;
  let prismBeatRaw = 0;
  let prismBeatSmooth = 0;
  const dispInt = { ...INTENSITY_PRESETS[currentIntensity] };
  const prismRipples = [];    // { u, age, power, hueShift }
  const prismFloorWaves = []; // { age, strength, hue }
  const prismParticles = Array.from({ length: 46 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.7 + Math.random() * 1.6,
    speedY: 0.010 + Math.random() * 0.032,
    driftX: (Math.random() - 0.5) * 0.012,
    phase: Math.random() * Math.PI * 2,
    kind: Math.random() < 0.30 ? 'cyan' : (Math.random() < 0.72 ? 'rose' : 'silver'),
    bokeh: Math.random() < 0.14
  }));

  const GEMINI_FLOW = [
    [66, 133, 244],   // Gemini Blue
    [146, 114, 255],  // Iris Violet
    [58, 200, 232],   // Liquid Cyan
    [222, 116, 224]   // Soft Nebula Orchid
  ];
  const lerpRgb = (a, b, k) => [
    Math.round(a[0] + (b[0] - a[0]) * k),
    Math.round(a[1] + (b[1] - a[1]) * k),
    Math.round(a[2] + (b[2] - a[2]) * k)
  ];
  const cycleGemini = (phase, offset = 0) => {
    const pos = ((phase * 0.055 + offset) % GEMINI_FLOW.length + GEMINI_FLOW.length) % GEMINI_FLOW.length;
    const i0 = Math.floor(pos);
    const i1 = (i0 + 1) % GEMINI_FLOW.length;
    return lerpRgb(GEMINI_FLOW[i0], GEMINI_FLOW[i1], pos - i0);
  };

  const getMainPaneBounds = () => {
    const conv = document.querySelector('[data-testid="conversation-view"]') ||
                 document.querySelector('main');
    const card = document.querySelector('.surface-composer-card');
    let paneL = 0, paneR = w;
    if (conv) {
      const cr = conv.getBoundingClientRect();
      if (cr.width > 240) { paneL = Math.max(0, cr.left); paneR = Math.min(w, cr.right); }
    } else if (card) {
      const br = card.getBoundingClientRect();
      if (br.width > 200) {
        const half = Math.max(br.width * 0.62, 360);
        const ccx = br.left + br.width * 0.5;
        paneL = Math.max(0, ccx - half);
        paneR = Math.min(w, ccx + half);
      }
    }
    return { paneL, paneR, paneW: Math.max(240, paneR - paneL) };
  };

  const prismHsla = (hue, s, l, a) => {
    const ss = Math.max(8, Math.min(100, s * dispInt.satScale));
    const ll = Math.max(10, Math.min(92, l + dispInt.lightBoost));
    return `hsla(${hue}, ${ss.toFixed(1)}%, ${ll.toFixed(1)}%, ${Math.max(0, Math.min(1, a)).toFixed(4)})`;
  };

  // Signature Prism 4th form renderer: 3-layer vertical wave light curtains + rhythmic DJ Sona dynamics
  const drawPrismStage = (dt, t, e, blend, pane) => {
    const { paneL, paneW } = pane;
    const cx = paneL + paneW * 0.5;
    const ts = t * dispInt.speedScale;

    // Continuous smooth BPM rhythm engine (boosted gently by typing/thinking)
    const activeBpm = dispInt.bpm + thinkBlend * 8;
    prismBeatPhase += dt * (activeBpm / 60);
    const beatIdx = Math.floor(prismBeatPhase);
    if (beatIdx !== prismLastBeat) {
      prismLastBeat = beatIdx;
      prismBeatRaw = 1.0;
      if (beatIdx % (dispInt.floorAlpha > 0.6 ? 2 : 4) === 0) {
        prismFloorWaves.push({
          age: 0,
          strength: (0.45 + thinkBlend * 0.35) * dispInt.floorAlpha,
          hue: beatIdx % 4 === 0 ? 320 : 194
        });
      }
    }
    prismBeatRaw *= Math.pow(0.075, dt);
    prismBeatSmooth += (prismBeatRaw - prismBeatSmooth) * (1 - Math.pow(0.001, dt));
    const beat = Math.min(1.25, prismBeatSmooth + e * 0.55 + thinkBlend * 0.25);

    // Advance interactive/keystroke ripples & floor shockwaves
    for (let i = prismRipples.length - 1; i >= 0; i--) {
      prismRipples[i].age += dt * (0.78 + dispInt.speedScale * 0.25);
      if (prismRipples[i].age > 1.25) prismRipples.splice(i, 1);
    }
    for (let i = prismFloorWaves.length - 1; i >= 0; i--) {
      prismFloorWaves[i].age += dt * (0.48 + dispInt.speedScale * 0.22);
      if (prismFloorWaves[i].age >= 1) prismFloorWaves.splice(i, 1);
    }

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // 1. Subtle sweeping stage spotlight beams (visible primarily in Stage mode, whisper-faint in Office)
    if (dispInt.beamAlpha > 0.015) {
      for (let i = 0; i < 4; i++) {
        const ox = paneL + paneW * (i < 2 ? (0.08 + i * 0.14) : (0.78 + (i - 2) * 0.14));
        const sway = Math.sin(ts * (0.48 + i * 0.11) + i * 1.7) * 0.24;
        const tx = cx + sway * paneW;
        const grad = ctx.createLinearGradient(ox, 0, tx, h * 0.78);
        const hue = i % 2 === 0 ? 274 : 322;
        const ba = (0.042 + beat * 0.032 * dispInt.beatAmp) * dispInt.beamAlpha * blend;
        grad.addColorStop(0, prismHsla(hue, 88, 60, ba * 1.25));
        grad.addColorStop(0.58, prismHsla(hue + 14, 82, 52, ba * 0.42));
        grad.addColorStop(1, prismHsla(hue, 82, 48, 0));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(ox - 10, 0);
        ctx.lineTo(ox + 10, 0);
        ctx.lineTo(tx + paneW * 0.13, h * 0.80);
        ctx.lineTo(tx - paneW * 0.13, h * 0.80);
        ctx.closePath();
        ctx.fill();
      }
    }

    // 2. Signature 3-Layer Vertical Wave Light Curtains (竖型波纹幕布)
    const cols = Math.min(116, Math.max(64, Math.floor(paneW / 9.5)));
    const stepX = paneW / cols;
    const barW = Math.max(1.5, stepX * 0.36);
    const stageH = Math.min(h * 0.72, 620);

    const curtains = [
      {
        baseY: stageH * 0.34,
        ampY: stageH * 0.13,
        baseSpan: stageH * 0.42,
        freq1: 4.9, speed1: 0.56,
        freq2: 10.4, speed2: -0.90,
        hueBase: 256, hueRange: 30,
        alphaScale: 0.28,
        foldFreq: 2.9
      },
      {
        baseY: stageH * 0.38,
        ampY: stageH * 0.15,
        baseSpan: stageH * 0.45,
        freq1: 6.5, speed1: -0.84,
        freq2: 12.8, speed2: 1.16,
        hueBase: 315, hueRange: 30,
        alphaScale: 0.46,
        foldFreq: 4.1
      },
      {
        baseY: stageH * 0.41,
        ampY: stageH * 0.10,
        baseSpan: stageH * 0.28,
        freq1: 8.8, speed1: 1.06,
        freq2: 16.4, speed2: -1.52,
        hueBase: 204, hueRange: 42,
        alphaScale: 0.24,
        foldFreq: 5.1
      }
    ];

    for (let c = 0; c < curtains.length; c++) {
      const cur = curtains[c];
      for (let i = 0; i <= cols; i++) {
        const u = i / cols;
        const x = paneL + i * stepX;
        const distC = Math.abs(u - 0.5) * 2;
        const edgeFade = Math.pow(Math.max(0, 1 - Math.pow(distC, 2.2)), 0.78);
        if (edgeFade < 0.02) continue;

        const radialWave = Math.sin(distC * 9.2 - ts * (activeBpm / 22));
        const beatBoost = (0.5 + 0.5 * radialWave) * (0.18 + beat * 0.44 * dispInt.beatAmp);

        let rippleBoost = 0;
        let rippleHue = 0;
        for (let r = 0; r < prismRipples.length; r++) {
          const rp = prismRipples[r];
          const d = Math.abs(Math.abs(u - rp.u) - rp.age * 0.68);
          if (d < 0.12) {
            const env = (1 - d / 0.12) * Math.max(0, 1 - rp.age * 0.88) * rp.power;
            rippleBoost += env * 0.66;
            rippleHue += env * 44 * rp.hueShift;
          }
        }

        const foldWave =
          0.54 +
          0.46 * Math.sin(u * Math.PI * cur.foldFreq + ts * cur.speed1 * 0.6 + c * 1.5) *
          Math.cos(u * Math.PI * (cur.foldFreq * 0.62) - ts * 0.38);
        const foldHighlight = Math.pow(Math.max(0.1, foldWave), 1.45);

        const waveY =
          Math.sin(u * cur.freq1 + ts * cur.speed1) * cur.ampY * 0.65 +
          Math.cos(u * cur.freq2 + ts * cur.speed2) * cur.ampY * 0.35 +
          Math.sin(distC * 4.6 - ts * 1.6) * (5 + beat * 10 * dispInt.beatAmp);

        const centerArch = -Math.exp(-Math.pow((u - 0.5) / 0.24, 2)) * (stageH * 0.06 + beat * 8 * dispInt.beatAmp);
        const cy = cur.baseY + waveY + centerArch;
        const span = cur.baseSpan * (0.58 + foldHighlight * 0.52 + beatBoost * 0.24 + rippleBoost * 0.34);
        const yTop = cy - span * 0.56;
        const yBot = cy + span * 0.44;

        const hue = cur.hueBase + Math.sin(u * 4.6 - ts * 0.62 + c) * cur.hueRange + rippleHue;
        const intensity = Math.min(0.76,
          blend *
          edgeFade *
          cur.alphaScale *
          dispInt.curtainAlpha *
          (0.34 + foldHighlight * 0.78 + beatBoost * 0.32 + rippleBoost * 0.55)
        );
        if (intensity < 0.008) continue;

        const g = ctx.createLinearGradient(0, yTop, 0, yBot);
        g.addColorStop(0, prismHsla(hue - 18, 76, 48, 0));
        g.addColorStop(0.26, prismHsla(hue - 6, 82, 54, intensity * 0.44));
        g.addColorStop(0.52, prismHsla(hue + 6, 88, 64 + beat * 6 * dispInt.beatAmp, intensity * 0.90));
        g.addColorStop(0.68, prismHsla(hue + 10, 82, 72, intensity * (0.45 + foldHighlight * 0.32)));
        g.addColorStop(0.86, prismHsla(hue - 14, 74, 46, intensity * 0.26));
        g.addColorStop(1, prismHsla(hue - 24, 70, 40, 0));

        ctx.fillStyle = g;
        ctx.fillRect(x - barW * 0.5, yTop, barW, yBot - yTop);

        if (foldHighlight > 0.62 || rippleBoost > 0.20) {
          const coreAlpha = Math.min(0.52, intensity * dispInt.coreFilament * (0.55 + beat * 0.25 + rippleBoost * 0.35));
          ctx.fillStyle = prismHsla(hue + 12, 74, 84, coreAlpha);
          ctx.fillRect(x - 0.45, cy - span * 0.22, 0.9, span * 0.42);
        }
      }
    }

    // 3. Subtle DJ Sona Holographic Acoustic Crest & Twin Equalizer Ribbons (scaled cleanly by intensity gear)
    const ca = dispInt.coreAlpha * blend * (0.52 + thinkBlend * 0.48 + e * 0.25);
    if (ca > 0.02) {
      const coreY = stageH * 0.56 + Math.sin(ts * 1.55) * 4.5;
      const sc = Math.min(1.15, Math.max(0.75, paneW / 920));

      // Tilted holographic Ethwahl turntable rings
      const rx = (118 + beat * 6 * dispInt.beatAmp) * sc;
      const ry = (30 + beat * 2 * dispInt.beatAmp) * sc;
      ctx.save();
      ctx.translate(cx, coreY + 12 * sc);

      ctx.strokeStyle = prismHsla(194, 78, 64, (0.28 + beat * 0.14 * dispInt.beatAmp) * ca);
      ctx.lineWidth = 1.2 * sc;
      ctx.setLineDash([16 * sc, 11 * sc]);
      ctx.lineDashOffset = -ts * 34;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = prismHsla(320, 76, 64, (0.32 + beat * 0.14 * dispInt.beatAmp) * ca);
      ctx.lineWidth = 1.3 * sc;
      ctx.setLineDash([10 * sc, 13 * sc]);
      ctx.lineDashOffset = ts * 44;
      ctx.beginPath();
      ctx.ellipse(0, 4 * sc, rx * 0.72, ry * 0.72, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Twin cyan & rose dancing equalizer curves
      const waveW = 220 * sc;
      const pts = 44;
      for (let layer = 0; layer < 2; layer++) {
        const isCyan = layer === 0;
        ctx.beginPath();
        for (let i = 0; i <= pts; i++) {
          const p = i / pts;
          const env = Math.pow(Math.sin(p * Math.PI), 1.3);
          const wx = cx - waveW * 0.5 + p * waveW;
          const amp =
            Math.sin(p * 15 + ts * (isCyan ? 4.8 : -4.0)) * 0.55 +
            Math.sin(p * 27 - ts * (isCyan ? 7.2 : 6.1)) * 0.30 +
            Math.cos(p * 7 + ts * 2.4) * 0.15;
          const spike = Math.abs(amp) * (14 + beat * 18 * dispInt.beatAmp) * env * sc;
          const wy = coreY + 6 * sc - spike - (isCyan ? 3 : 0) * sc;
          if (i === 0) ctx.moveTo(wx, wy);
          else ctx.lineTo(wx, wy);
        }
        ctx.strokeStyle = prismHsla(isCyan ? 194 : 320, 82, 68, (isCyan ? 0.52 : 0.46) * ca);
        ctx.lineWidth = (isCyan ? 1.5 : 1.25) * sc;
        ctx.stroke();
      }

      // Expanding subtle stage floor pulse rings (most pronounced in Stage mode)
      const floorY = Math.min(h - 70, stageH * 0.92);
      const maxRx = paneW * 0.42;
      const maxRy = 64 * sc;
      for (let i = 0; i < prismFloorWaves.length; i++) {
        const fw = prismFloorWaves[i];
        const frx = maxRx * (0.15 + fw.age * 0.90);
        const fry = maxRy * (0.15 + fw.age * 0.90);
        ctx.strokeStyle = prismHsla(fw.hue, 80, 66, (1 - fw.age) * 0.34 * fw.strength * blend);
        ctx.lineWidth = 1.4 * (1 - fw.age) + 0.5;
        ctx.beginPath();
        ctx.ellipse(cx, floorY, frx, fry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // 4. Rising ambient prism dust motes
    const pa = dispInt.particleAlpha * blend;
    if (pa > 0.02) {
      for (let i = 0; i < prismParticles.length; i++) {
        const p = prismParticles[i];
        p.y -= p.speedY * dt * (1 + beat * 1.1 * dispInt.beatAmp);
        p.x += (p.driftX + Math.sin(ts * 1.1 + p.phase) * 0.005) * dt;
        if (p.y < -0.05) { p.y = 0.85; p.x = Math.random(); }
        if (p.x < -0.04) p.x = 1.04;
        if (p.x > 1.04) p.x = -0.04;

        const px = paneL + p.x * paneW;
        const py = p.y * stageH;
        const twinkle = 0.4 + 0.6 * Math.sin(ts * 2.8 + p.phase);
        const alpha = twinkle * (p.bokeh ? 0.14 : 0.42) * pa;
        const rad = p.bokeh ? p.r * 3.4 : p.r;
        const hue = p.kind === 'cyan' ? 195 : (p.kind === 'rose' ? 318 : 265);
        const pg = ctx.createRadialGradient(px, py, 0, px, py, rad * 2.1);
        pg.addColorStop(0, prismHsla(hue, p.kind === 'silver' ? 28 : 72, 76, alpha));
        pg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(px, py, rad * 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  };

  const drawBackground = (t, e) => {
    ctx.clearRect(0, 0, w, h);
    const cfg = FORMS[currentForm];
    const hEl = getHost();
    const phase = hEl ? (hEl.getAttribute('data-aura-phase') || 'idle') : 'idle';
    const isThinking = phase === 'running' || phase === 'start';
    thinkBlend += ((isThinking ? 1 : 0) - thinkBlend) * 0.018;

    // Accumulate continuous phase (never multiply large timestamp by changing speed!)
    const dt = lastFrameTs ? Math.min(0.05, Math.max(0, t - lastFrameTs)) : 0.016;
    lastFrameTs = t;
    flowPhase += dt * (1 + thinkBlend * 0.35);

    // Smoothly crossfade base form colors, hue, prism stage blend & 3-level intensity params
    const fadeK = Math.min(1, dt * 2.6);
    dispC1 = lerpRgbFloat(dispC1, cfg.c1, fadeK);
    dispC2 = lerpRgbFloat(dispC2, cfg.c2, fadeK);
    dispC3 = lerpRgbFloat(dispC3, cfg.c3, fadeK);
    dispWave = dispWave.map((c, idx) => lerpRgbFloat(c, cfg.waveColors[idx], fadeK));
    dispHue = lerpHue(dispHue, cfg.baseHue, fadeK);
    prismBlend += ((currentForm === 'prism' ? 1 : 0) - prismBlend) * Math.min(1, dt * 3.2);

    const targetInt = INTENSITY_PRESETS[currentIntensity];
    const intLerp = Math.min(1, dt * 4.5);
    for (const k in targetInt) {
      if (typeof targetInt[k] === 'number') {
        dispInt[k] += (targetInt[k] - dispInt[k]) * intLerp;
      }
    }

    const pane = getMainPaneBounds();

    // Comfortable sweet-spot visibility while thinking/responding (scaled smoothly by active intensity gear)
    const auraScale = dispInt.auraScale;
    const pulse = (1 + e * 0.22 + thinkBlend * 0.48) * auraScale;
    const colA = lerpRgb(dispC1, cycleGemini(flowPhase, 0.0), thinkBlend * 0.88);
    const colB = lerpRgb(dispC2, cycleGemini(flowPhase, 1.1), thinkBlend * 0.88);
    const colC = lerpRgb(dispC3, cycleGemini(flowPhase, 2.2), thinkBlend * 0.88);

    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    const x1 = w * (0.28 + 0.07 * Math.sin(flowPhase * 0.14));
    const y1 = h * (0.06 + 0.025 * Math.cos(flowPhase * 0.11));
    const r1 = Math.max(w * (0.44 + thinkBlend * 0.08), 440);
    const g1 = ctx.createRadialGradient(x1, y1, 0, x1, y1, r1);
    g1.addColorStop(0, rgba(colA, Math.min(0.24, 0.082 * pulse)));
    g1.addColorStop(0.52, rgba(colA, Math.min(0.10, 0.028 * pulse)));
    g1.addColorStop(1, rgba(colA, 0));
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, w, h * 0.78);

    const x2 = w * (0.74 + 0.07 * Math.cos(flowPhase * 0.12));
    const y2 = h * (0.07 + 0.025 * Math.sin(flowPhase * 0.12));
    const r2 = Math.max(w * (0.42 + thinkBlend * 0.08), 420);
    const g2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, r2);
    g2.addColorStop(0, rgba(colB, Math.min(0.22, 0.072 * pulse)));
    g2.addColorStop(0.52, rgba(colB, Math.min(0.09, 0.025 * pulse)));
    g2.addColorStop(1, rgba(colB, 0));
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, w, h * 0.78);

    if (thinkBlend > 0.02) {
      const x3 = w * (0.50 + 0.09 * Math.sin(flowPhase * 0.11 + 1.1));
      const y3 = h * (0.12 + 0.03 * Math.cos(flowPhase * 0.09));
      const r3 = Math.max(w * 0.40, 400);
      const g3 = ctx.createRadialGradient(x3, y3, 0, x3, y3, r3);
      g3.addColorStop(0, rgba(colC, Math.min(0.14, 0.095 * thinkBlend * auraScale)));
      g3.addColorStop(0.5, rgba(colC, Math.min(0.05, 0.035 * thinkBlend * auraScale)));
      g3.addColorStop(1, rgba(colC, 0));
      ctx.fillStyle = g3;
      ctx.fillRect(0, 0, w, h * 0.74);
    }

    const sheen = ctx.createLinearGradient(0, 0, w, 0);
    const lineA = Math.min(0.42, (0.12 + e * 0.08 + thinkBlend * 0.22) * auraScale);
    sheen.addColorStop(0, rgba(colA, 0));
    sheen.addColorStop(0.30, rgba(colA, lineA));
    sheen.addColorStop(0.50, rgba(colC, lineA * 1.12));
    sheen.addColorStop(0.70, rgba(colB, lineA));
    sheen.addColorStop(1, rgba(colB, 0));
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, thinkBlend > 0.1 ? 1.8 : 1.4);

    // Render Prism vertical wave light curtains & rhythmic stage when Prism form is active or crossfading
    if (prismBlend > 0.01) {
      drawPrismStage(dt, t, e, prismBlend, pane);
    }

    // Centered multi-strand harmonic wave ribbons while thinking:
    // anchored strictly to the visible main chat pane (never clipped behind sidebar or right panels!)
    if (thinkBlend > 0.01) {
      const { paneL, paneR, paneW } = pane;
      const cy = h * 0.5;
      const steps = Math.max(64, Math.floor(paneW / 12));
      const waves = [
        { amp: 44, freq: 2.3, sp: 1.55,  ph: 0.0, col: dispWave[0], mid: dispWave[2], a: 0.30, lw: 1.4 },
        { amp: 32, freq: 3.1, sp: -1.25, ph: 1.1, col: dispWave[1], mid: dispWave[4], a: 0.26, lw: 1.2 },
        { amp: 52, freq: 1.8, sp: 0.95,  ph: 2.3, col: dispWave[2], mid: dispWave[0], a: 0.22, lw: 1.3 },
        { amp: 22, freq: 4.0, sp: -1.85, ph: 3.6, col: dispWave[3], mid: dispWave[1], a: 0.18, lw: 1.0 },
        { amp: 36, freq: 2.6, sp: 1.18,  ph: 4.8, col: dispWave[4], mid: dispWave[2], a: 0.20, lw: 1.05 }
      ];
      for (const wv of waves) {
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const x = paneL + u * paneW;
          // Smooth bell envelope: 0 at both pane edges (converged into one line), full bloom at pane center
          const env = Math.pow(Math.sin(u * Math.PI), 2.6);
          const y = cy + env * wv.amp * thinkBlend * (
            0.70 * Math.sin(u * Math.PI * 2 * wv.freq - flowPhase * wv.sp + wv.ph) +
            0.30 * Math.cos(u * Math.PI * 2 * (wv.freq * 1.45) + flowPhase * wv.sp * 0.72)
          );
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const wg = ctx.createLinearGradient(paneL, cy, paneR, cy);
        const wa = wv.a * thinkBlend;
        wg.addColorStop(0.0, rgba(wv.col, 0));
        wg.addColorStop(0.14, rgba(wv.col, wa * 0.32));
        wg.addColorStop(0.36, rgba(wv.col, wa * 0.85));
        wg.addColorStop(0.50, rgba(wv.mid, wa * 1.05));
        wg.addColorStop(0.64, rgba(wv.col, wa * 0.85));
        wg.addColorStop(0.86, rgba(wv.col, wa * 0.32));
        wg.addColorStop(1.0, rgba(wv.col, 0));
        ctx.strokeStyle = wg;
        ctx.lineWidth = wv.lw;
        ctx.stroke();
      }
    }

    // DJ Sona centered form-shift resonance: fast-to-slow, appear-to-vanish dual soft wash
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.progress += dt / sw.dur;
      if (sw.progress >= 1) { shockwaves.splice(i, 1); continue; }

      const drawWave = (prog, scale, peakAlpha, cOuter, cInner) => {
        if (prog <= 0 || prog >= 1) return;
        const ease = 1 - Math.pow(1 - prog, 2.4);
        const outerR = 160 + ease * (sw.maxR * scale - 160);
        // Smooth rise-and-dissolve bell envelope (eliminates abrupt initial flash)
        const env = Math.sin(prog * Math.PI);
        const fade = env * (1 - prog * 0.35);
        const alpha = fade * peakAlpha;

        const rg = ctx.createRadialGradient(sw.cx, sw.cy, 0, sw.cx, sw.cy, outerR);
        rg.addColorStop(0.0, rgba(cInner, alpha * 0.10));
        rg.addColorStop(0.36, rgba(cInner, alpha * 0.40));
        rg.addColorStop(0.64, rgba(cOuter, alpha));
        rg.addColorStop(0.84, rgba(cOuter, alpha * 0.34));
        rg.addColorStop(1.0, rgba(cOuter, 0));
        ctx.fillStyle = rg;
        ctx.fillRect(0, 0, w, h);
      };

      drawWave(sw.progress, 1.0, 0.115, sw.c1, sw.c2);
      drawWave((sw.progress - 0.18) / 0.82, 0.84, 0.06, sw.c2, sw.c1);
    }

    ctx.restore();
  };

  let lastRunningState = '';
  const applyHostWave = (e) => {
    const hEl = getHost();
    if (!hEl) return;
    const cfg = FORMS[currentForm];
    const phase = hEl.getAttribute('data-aura-phase') || 'idle';
    const isRunning = phase === 'running' || phase === 'start';
    syncThinkingVisuals(isRunning);
    const rStr = String(isRunning);
    if (rStr !== lastRunningState) {
      lastRunningState = rStr;
      dock.dataset.running = rStr;
    }

    const phaseMul = phase === 'start' ? 0.72 : (phase === 'complete' ? 0.82 : 1.0);
    hEl.style.transformOrigin = '50% 100%';
    hEl.style.willChange = 'transform, filter, opacity';
    hEl.style.transition = 'opacity 520ms cubic-bezier(0.22, 1, 0.36, 1)';

    if (e < 0.002) {
      hEl.style.transform = '';
      hEl.style.filter = `hue-rotate(${dispHue.toFixed(1)}deg)`;
      hEl.style.opacity = phase === 'start' ? '0.68' : '';
      return;
    }

    const scaleY = 1 + e * 0.08;
    const scaleX = 1 + e * 0.01;
    const ty = -e * (cfg.liftPx * 0.65);
    const hue = (dispHue + hueDrift * Math.min(1, e)).toFixed(1);
    const bright = (1 + e * cfg.brightBoost * 0.75).toFixed(3);
    const sat = (1 + e * cfg.satBoost * 0.75).toFixed(3);
    const op = Math.min(0.92, ((cfg.baseHue === 0 ? 0.74 : 0.78) + e * 0.14) * phaseMul).toFixed(3);

    hEl.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0) scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`;
    hEl.style.filter = `hue-rotate(${hue}deg) brightness(${bright}) saturate(${sat})`;
    hEl.style.opacity = op;
  };

  const tick = (ts) => {
    if (destroyed) return;
    rafId = requestAnimationFrame(tick);
    if (document.hidden) return;

    const cfg = FORMS[currentForm];
    const t = ts * 0.001;
    // 1. Per-form physics response (Kinetic agile / Concussive bassy / Ethereal floaty)
    energy *= cfg.decay;
    if (energy < 0.003) energy = 0;

    vel = vel * cfg.damping + (energy - smooth) * cfg.stiffness;
    smooth += vel;
    if (Math.abs(smooth) < 0.002 && Math.abs(vel) < 0.002 && energy === 0) {
      smooth = 0;
      vel = 0;
    }

    const e = Math.max(0, Math.min(1.0, smooth));
    drawBackground(reduceMotion ? 0 : t, e);
    applyHostWave(e);
    if (!reduceMotion) {
      drawSonaUltAndMarquee(
        lastFrameTs ? Math.min(0.05, 0.016) : 0.016,
        flowPhase,
        lerpRgb(dispC1, cycleGemini(flowPhase, 0.0), thinkBlend * 0.65),
        lerpRgb(dispC2, cycleGemini(flowPhase, 1.1), thinkBlend * 0.65),
        lerpRgb(dispC3, cycleGemini(flowPhase, 2.2), thinkBlend * 0.65)
      );
    }
  };
  rafId = requestAnimationFrame(tick);

  const impulse = (amount, driftStep = 1, isSend = false) => {
    const cfg = FORMS[currentForm];
    energy = isSend
      ? Math.min(0.65, Math.max(energy + 0.08, amount))
      : Math.min(0.75, energy + amount);
    hueDrift += hueDir * driftStep * (cfg.hueSwing * 0.14);
    if (hueDrift > cfg.hueSwing || hueDrift < -cfg.hueSwing) hueDir *= -1;
    if (currentForm === 'prism' && !reduceMotion) {
      prismRipples.push({
        u: isSend ? 0.5 : (0.28 + Math.random() * 0.44),
        age: 0,
        power: (isSend ? 0.92 : 0.48) * (0.55 + dispInt.beatAmp * 0.55),
        hueShift: Math.random() > 0.5 ? 1 : -1
      });
      if (prismRipples.length > 6) prismRipples.shift();
      if (isSend && dispInt.floorAlpha > 0.12) {
        prismFloorWaves.push({
          age: 0,
          strength: 0.65 * dispInt.floorAlpha,
          hue: Math.random() > 0.45 ? 194 : 322
        });
      }
    }
  };

  for (const [key, cfg] of Object.entries(FORMS)) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.form = key;
    btn.title = cfg.title;
    Object.assign(btn.style, {
      width: '16px',
      height: '16px',
      borderRadius: '50%',
      border: '1px solid transparent',
      background: 'transparent',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0',
      transition: 'transform 160ms ease, border-color 160ms ease'
    });
    const dot = document.createElement('span');
    Object.assign(dot.style, {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      background: cfg.dot,
      opacity: '0.65',
      transition: 'opacity 160ms ease, box-shadow 160ms ease'
    });
    btn.appendChild(dot);
    btn.addEventListener('click', () => {
      currentForm = key;
      try { localStorage.setItem(STORAGE_KEY, key); } catch {}
      paintDock();
      hueDrift = 0;
      impulse(0.16, 0, true);
      triggerStringSweep();
      playFormChime(key, false);
    });
    dock.appendChild(btn);
  }

  // Minimal hairline separator before utility controls
  const sep = document.createElement('span');
  Object.assign(sep.style, {
    width: '1px',
    height: '10px',
    background: 'rgba(160, 185, 220, 0.22)',
    margin: '0 2px'
  });
  dock.appendChild(sep);

  // 3-bar equalizer intensity gear button (Focus / Office [default] / Stage)
  const intBtn = document.createElement('button');
  intBtn.type = 'button';
  intBtn.dataset.intensity = '1';
  Object.assign(intBtn.style, {
    width: '18px',
    height: '16px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    padding: '0',
    display: 'inline-flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: '2px',
    paddingBottom: '3px',
    transition: 'opacity 160ms ease'
  });
  [4, 7, 10].forEach((barH, idx) => {
    const bar = document.createElement('span');
    bar.dataset.bar = String(idx + 1);
    Object.assign(bar.style, {
      width: '2.2px',
      height: `${barH}px`,
      borderRadius: '1.5px',
      background: 'rgba(168, 184, 208, 0.28)',
      transition: 'background 180ms ease, box-shadow 180ms ease'
    });
    intBtn.appendChild(bar);
  });
  intBtn.addEventListener('click', () => {
    const nextIdx = (INTENSITY_ORDER.indexOf(currentIntensity) + 1) % INTENSITY_ORDER.length;
    setIntensityLevel(INTENSITY_ORDER[nextIdx]);
  });
  dock.appendChild(intBtn);

  const sndBtn = document.createElement('button');
  sndBtn.type = 'button';
  sndBtn.dataset.sound = '1';
  Object.assign(sndBtn.style, {
    width: '16px',
    height: '16px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    fontSize: '11px',
    lineHeight: '1',
    padding: '0',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'opacity 160ms ease, color 160ms ease'
  });
  sndBtn.addEventListener('click', () => {
    soundOn = !soundOn;
    try { localStorage.setItem(SOUND_KEY, soundOn ? 'on' : 'off'); } catch {}
    paintDock();
    if (soundOn) playFormChime(currentForm, false);
  });
  dock.appendChild(sndBtn);

  // Minimal HUD toggle button inside the same bottom-right dock
  const hudBtn = document.createElement('button');
  hudBtn.type = 'button';
  hudBtn.dataset.hudToggle = '1';
  hudBtn.title = '打开 / 收起 DJ Sona 控制台';
  hudBtn.textContent = '◈';
  Object.assign(hudBtn.style, {
    width: '16px',
    height: '16px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    fontSize: '12px',
    lineHeight: '1',
    padding: '0',
    color: '#c8d8ee',
    opacity: '0.78',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'opacity 160ms ease, color 160ms ease'
  });
  hudBtn.addEventListener('click', () => setHudOpen(!hudOpen));
  dock.appendChild(hudBtn);

  paintDock();
  document.body.appendChild(dock);

  const isInputTarget = (t) => !!(
    t && (t.tagName === 'TEXTAREA' || t.isContentEditable || t.getAttribute?.('role') === 'textbox')
  );

  let lastAt = 0;
  const triggerTyping = () => {
    const now = performance.now();
    if (now - lastAt < 260) return;
    lastAt = now;
    impulse(0.16, 0.7, false);
  };

  const onInput = (e) => { if (isInputTarget(e.target)) triggerTyping(); };
  const onKeyDown = (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (!isInputTarget(e.target)) return;
    if (e.key === 'Enter' && !e.shiftKey) {
      lastAt = performance.now();
      impulse(0.14, 0.4, true);
      playFormChime(currentForm, true);
      return;
    }
    if (e.key === 'Backspace' || e.key === 'Delete') return;
    triggerTyping();
  };

  const onFocusOut = () => setTimeout(applyComposerInline, 0);
  const onSendClick = (e) => {
    const btn = e.target && e.target.closest && e.target.closest('[data-testid="send-button"]');
    if (btn) {
      impulse(0.14, 0.4, true);
      playFormChime(currentForm, true);
    }
  };
  document.addEventListener('pointerdown', onSendClick, { passive: true, capture: true });
  document.addEventListener('focusin', applyComposerInline, { passive: true, capture: true });
  document.addEventListener('focusout', onFocusOut, { passive: true, capture: true });
  const applyModelPopupGlass = () => {
    const cfg = FORMS[currentForm];
    document.querySelectorAll('[data-testid="model-selector-panel"], .agy-overlay[data-ag-cs-model-overlay="1"]').forEach((el) => {
      el.style.setProperty('background', cfg.compBgFocus.replace(/0\.\d+\)/, '0.94)'), 'important');
      el.style.setProperty('backdrop-filter', 'blur(26px) saturate(145%)', 'important');
      el.style.setProperty('-webkit-backdrop-filter', 'blur(26px) saturate(145%)', 'important');
      el.style.setProperty('border', `1px solid ${cfg.compBorder}`, 'important');
      el.style.setProperty('border-radius', '18px', 'important');
      el.style.setProperty('padding', '10px 10px 12px', 'important');
      el.style.setProperty('box-sizing', 'border-box', 'important');
      el.style.setProperty('box-shadow', 'inset 0 1px 0 rgba(255,255,255,0.09), 0 24px 56px -12px rgba(0,0,0,0.72)', 'important');
    });
  };

  const mo = new MutationObserver(() => {
    const card = document.querySelector('.surface-composer-card');
    if (card && card.style.borderRadius !== '24px') applyComposerInline();
    applyModelPopupGlass();
    document.querySelectorAll('.ag-cs-liftoff-veil, .ag-cs-liftoff-ring').forEach((el) => el.remove());
    document.querySelectorAll('.ag-cs-prism-rim-cv, canvas[class*="prism-rim"]').forEach((cv) => {
      if (cv.style.display !== 'none') cv.style.setProperty('display', 'none', 'important');
    });
    document.querySelectorAll('[data-ag-cs-prism-reflect], [data-ag-cs-prism-mirror]').forEach((el) => {
      if (el.style.backgroundImage !== 'none') {
        el.style.setProperty('background-image', 'none', 'important');
        el.style.setProperty('box-shadow', 'none', 'important');
      }
    });
    installPulsePopoverBlocker();
  });
  mo.observe(document.documentElement, { childList: true, subtree: true });

  const onResizeAll = () => { resize(); resizeFx(); };
  window.addEventListener('resize', onResizeAll);
  document.addEventListener('input', onInput, { passive: true, capture: true });
  document.addEventListener('keydown', onKeyDown, { passive: true, capture: true });

  window[FLAG] = {
    setForm(f) {
      if (FORMS[f]) {
        currentForm = f;
        try { localStorage.setItem(STORAGE_KEY, f); } catch {}
        paintDock();
        hueDrift = 0;
        impulse(0.16, 0, true);
        triggerStringSweep();
      }
    },
    setIntensity(lvl) {
      if (INTENSITY_PRESETS[lvl]) setIntensityLevel(lvl);
    },
    getState() {
      return { form: currentForm, intensity: currentIntensity, soundOn };
    },
    destroy() {
      destroyed = true;
      clearInterval(hudTimer);
      if (rafId) cancelAnimationFrame(rafId);
      mo.disconnect();
      window.removeEventListener('resize', onResizeAll);
      document.removeEventListener('input', onInput, { capture: true });
      document.removeEventListener('keydown', onKeyDown, { capture: true });
      document.removeEventListener('pointerdown', onSendClick, { capture: true });
      document.removeEventListener('focusin', applyComposerInline, { capture: true });
      document.removeEventListener('focusout', onFocusOut, { capture: true });
      document.querySelectorAll('.surface-composer-card').forEach((card) => {
        ['border-radius', 'background', 'border', 'backdrop-filter', '-webkit-backdrop-filter', 'box-shadow', 'transition'].forEach((k) => card.style.removeProperty(k));
        card.querySelectorAll('.ag-cs-prism-rim-cv').forEach((cv) => cv.style.removeProperty('display'));
      });
      const hEl = getHost();
      if (hEl) {
        hEl.style.transform = '';
        hEl.style.transformOrigin = '';
        hEl.style.filter = '';
        hEl.style.opacity = '';
        hEl.style.willChange = '';
        hEl.style.transition = '';
      }
      cleanupLegacyPulse();
      const ph2 = document.querySelector('#ag-prism-pulse-bar, [data-ag-prism-pulse-bar]');
      if (ph2 && ph2.shadowRoot) {
        const blk = ph2.shadowRoot.getElementById('sm-dj-sona-block-native-card');
        if (blk) blk.remove();
      }
      hud.remove();
      fxCanvas.remove();
      bgCanvas.remove();
      sweepEl.remove();
      dock.remove();
      styleEl.remove();
      if (audioCtx) { try { audioCtx.close(); } catch {} }
      delete window[FLAG];
    }
  };
})();
