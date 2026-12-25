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
  const SEND_WAVE_CFG_KEY = 'djSonaWave.sendCfg.v1';
  const DOCK_ID = 'sm-dj-sona-dock';
  const BG_ID = 'sm-dj-sona-bg';
  const STYLE_ID = 'sm-dj-sona-composer-style';
  const SWEEP_ID = 'sm-dj-sona-sweep';
  const SIRI_ID = 'sm-dj-sona-siri-edge';
  const RISER_ID = 'sm-dj-sona-think-riser';
  const LENS_SVG_ID = 'sm-dj-sona-lens-svg';
  const LENS_FILTER_ID = 'sm-dj-sona-lens-filter';

  const FORMS = {
    kinetic: {
      title: 'Kinetic (动能 · 蓝青)',
      dot: '#38BDF8',
      c1: [0, 212, 255],
      c2: [41, 121, 255],
      c3: [125, 211, 252],
      compBg: 'rgba(9, 16, 28, 0.74)',
      compBgFocus: 'rgba(10, 20, 36, 0.84)',
      compBorder: 'rgba(180, 215, 240, 0.14)',
      compBorderFocus: 'rgba(125, 211, 252, 0.26)',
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
      // 4-band smooth send-ring palette (outer lead -> inner trail)
      sendRingColors: [
        [122, 244, 255],
        [38, 192, 255],
        [64, 124, 255],
        [146, 140, 255]
      ],
      // Rich 5-tone bottom 3D particle palette: cobalt -> electric cyan -> mint-aqua -> indigo accent -> ice crest
      particleColors: [
        [44, 118, 255],
        [0, 214, 255],
        [52, 242, 212],
        [136, 146, 255],
        [218, 248, 255]
      ],
      // Crisp, agile electronic feel
      glassRgb: '8, 15, 28',
      // Deep midnight sapphire anchor -> glacier cyan body -> pale platinum-aqua sheen
      stageHues: [230, 198, 174],
      stageRanges: [15, 17, 13],
      beamHues: [228, 196],
      moteHues: [198, 174, 224],
      ui: {
        tag: 'KINETIC // TELEMETRY',
        compRadius: '16px',
        compSurface: 'linear-gradient(135deg, rgba(14, 28, 48, 0.10), rgba(8, 15, 27, 0.14) 55%, rgba(10, 22, 38, 0.10))',
        compSurfaceFocus: 'linear-gradient(135deg, rgba(18, 36, 60, 0.16), rgba(10, 19, 34, 0.22) 55%, rgba(12, 26, 46, 0.16))',
        compBlur: 'blur(5px) saturate(140%)',
        compShadow: 'inset 0 1px 0 rgba(125, 211, 252, 0.24), 0 14px 36px -14px rgba(0, 0, 0, 0.58), 0 0 22px -10px rgba(56, 189, 248, 0.16)',
        compShadowFocus: 'inset 0 1px 0 rgba(125, 211, 252, 0.38), 0 16px 40px -12px rgba(0, 0, 0, 0.62), 0 0 30px -8px rgba(56, 189, 248, 0.24)',
        hudRadius: '14px',
        cardRadius: '10px',
        btnRadius: '8px',
        closeRadius: '7px',
        hudBg: 'linear-gradient(155deg, rgba(16, 30, 52, 0.22), rgba(8, 15, 28, 0.16))',
        hudCardBg: 'linear-gradient(145deg, rgba(56, 189, 248, 0.08), rgba(7, 13, 24, 0.14))',
        hudShadow: 'inset 0 1px 0 rgba(185, 232, 255, 0.20), inset 0 0 0 1px rgba(255, 255, 255, 0.09), 0 24px 56px -12px rgba(0, 0, 0, 0.52)',
        ringStyle: 'precision',
        barHeight: '5px',
        barRadius: '2px',
        barGrad: 'linear-gradient(90deg, rgb(41, 121, 255), rgb(0, 212, 255))',
        barMask: 'repeating-linear-gradient(90deg, transparent 0 10px, rgba(7, 13, 24, 0.52) 10px 11.5px)',
        activeBtnBg: 'rgba(56, 189, 248, 0.18)'
      },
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
      compBorder: 'rgba(220, 186, 158, 0.14)',
      compBorderFocus: 'rgba(216, 178, 138, 0.26)',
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
      sendRingColors: [
        [248, 210, 146],
        [232, 152, 92],
        [216, 98, 102],
        [166, 86, 122]
      ],
      // Rich 5-tone bottom 3D particle palette: ruby crimson -> molten orange -> amber gold -> warm rose-magenta -> champagne crest
      particleColors: [
        [218, 64, 92],
        [246, 128, 64],
        [255, 194, 82],
        [232, 96, 162],
        [255, 240, 202]
      ],
      // Deep bassline settle with longer resonance
      glassRgb: '20, 14, 15',
      stageHues: [352, 24, 38],
      stageRanges: [18, 20, 16],
      beamHues: [356, 26],
      moteHues: [26, 354, 38],
      ui: {
        tag: 'CONCUSSIVE · ANALOG',
        compRadius: '18px',
        compSurface: 'linear-gradient(180deg, rgba(28, 22, 21, 0.11), rgba(16, 13, 13, 0.15))',
        compSurfaceFocus: 'linear-gradient(180deg, rgba(34, 26, 24, 0.18), rgba(20, 16, 16, 0.22))',
        compBlur: 'blur(5px) saturate(135%)',
        compShadow: 'inset 0 1px 0 rgba(236, 196, 154, 0.18), inset 0 -1px 0 rgba(204, 152, 112, 0.10), 0 18px 42px -12px rgba(0, 0, 0, 0.62)',
        compShadowFocus: 'inset 0 1px 0 rgba(236, 196, 154, 0.28), inset 0 -1px 0 rgba(204, 152, 112, 0.16), 0 20px 46px -12px rgba(0, 0, 0, 0.68), 0 0 24px -10px rgba(204, 152, 112, 0.16)',
        hudRadius: '18px',
        cardRadius: '12px',
        btnRadius: '9px',
        closeRadius: '8px',
        hudBg: 'linear-gradient(180deg, rgba(36, 26, 24, 0.24), rgba(18, 14, 15, 0.18))',
        hudCardBg: 'linear-gradient(180deg, rgba(204, 152, 112, 0.08), rgba(14, 11, 11, 0.14))',
        hudShadow: 'inset 0 1px 0 rgba(255, 222, 186, 0.18), inset 0 0 0 1px rgba(255, 255, 255, 0.09), 0 24px 56px -12px rgba(0, 0, 0, 0.54)',
        ringStyle: 'analog',
        barHeight: '6px',
        barRadius: '4px',
        barGrad: 'linear-gradient(90deg, rgb(176, 126, 118), rgb(216, 178, 138))',
        barMask: '',
        activeBtnBg: 'linear-gradient(180deg, rgba(216, 178, 138, 0.22), rgba(176, 126, 118, 0.14))'
      },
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
      compBorder: 'rgba(198, 192, 232, 0.14)',
      compBorderFocus: 'rgba(186, 178, 224, 0.26)',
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
      sendRingColors: [
        [162, 210, 248],
        [168, 148, 234],
        [222, 146, 212],
        [236, 182, 210]
      ],
      // Rich 5-tone bottom 3D particle palette: twilight indigo -> lavender violet -> celestial aqua -> soft orchid rose -> moonlight pearl
      particleColors: [
        [118, 116, 248],
        [178, 136, 252],
        [104, 216, 244],
        [238, 142, 218],
        [242, 236, 255]
      ],
      // Weightless, drifting ambient swell
      glassRgb: '14, 13, 24',
      // Deep twilight indigo anchor -> mist lavender body -> pale moonlight rose-pearl sheen
      stageHues: [244, 268, 318],
      stageRanges: [15, 17, 14],
      beamHues: [248, 276],
      moteHues: [270, 318, 222],
      ui: {
        tag: 'ETHEREAL · AMBIENT',
        compRadius: '28px',
        compSurface: 'linear-gradient(155deg, rgba(24, 22, 38, 0.10), rgba(14, 14, 24, 0.14))',
        compSurfaceFocus: 'linear-gradient(155deg, rgba(28, 26, 46, 0.17), rgba(17, 17, 29, 0.22))',
        compBlur: 'blur(6px) saturate(142%)',
        compShadow: 'inset 0 1px 0 rgba(226, 220, 255, 0.15), 0 20px 46px -14px rgba(6, 5, 16, 0.52), 0 0 26px -10px rgba(158, 150, 206, 0.14)',
        compShadowFocus: 'inset 0 1px 0 rgba(226, 220, 255, 0.24), 0 22px 50px -12px rgba(6, 5, 16, 0.58), 0 0 34px -8px rgba(158, 150, 206, 0.22)',
        hudRadius: '26px',
        cardRadius: '18px',
        btnRadius: '999px',
        closeRadius: '999px',
        hudBg: 'linear-gradient(155deg, rgba(28, 26, 46, 0.22), rgba(15, 14, 28, 0.16))',
        hudCardBg: 'linear-gradient(155deg, rgba(186, 178, 218, 0.08), rgba(134, 154, 198, 0.03))',
        hudShadow: 'inset 0 1px 0 rgba(232, 226, 255, 0.18), inset 0 0 0 1px rgba(255, 255, 255, 0.09), 0 24px 58px -14px rgba(5, 5, 16, 0.52)',
        ringStyle: 'halo',
        barHeight: '4px',
        barRadius: '999px',
        barGrad: 'linear-gradient(90deg, rgb(134, 154, 198), rgb(186, 178, 218))',
        barMask: '',
        activeBtnBg: 'rgba(186, 178, 218, 0.18)'
      },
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
      compBorder: 'rgba(222, 176, 212, 0.14)',
      compBorderFocus: 'rgba(210, 120, 186, 0.28)',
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
      sendRingColors: [
        [116, 232, 248],
        [144, 114, 242],
        [232, 112, 196],
        [242, 138, 174]
      ],
      // Rich 5-tone bottom 3D particle palette: ultraviolet -> velvet magenta -> prism cyan -> coral-peach dispersion -> diamond white
      particleColors: [
        [136, 98, 252],
        [238, 98, 198],
        [72, 234, 248],
        [255, 166, 132],
        [244, 248, 255]
      ],
      // Elastic rhythmic bounce with smooth musical sustain
      glassRgb: '11, 9, 20',
      // Deep velvet plum-violet anchor -> dusty velvet rose body -> pale frost-ice cyan sheen (tight ranges avoid muddy drift)
      stageHues: [264, 322, 196],
      stageRanges: [16, 18, 14],
      beamHues: [268, 322],
      moteHues: [196, 322, 266],
      ui: {
        tag: 'PRISM · VELVET',
        compRadius: '22px',
        compSurface: 'linear-gradient(135deg, rgba(24, 15, 36, 0.10), rgba(13, 10, 22, 0.14) 54%, rgba(12, 20, 32, 0.10))',
        compSurfaceFocus: 'linear-gradient(135deg, rgba(30, 18, 44, 0.17), rgba(16, 12, 28, 0.22) 54%, rgba(15, 25, 40, 0.17))',
        compBlur: 'blur(5px) saturate(145%)',
        compShadow: 'inset 0 1px 0 rgba(235, 175, 224, 0.18), inset 0 -1px 0 rgba(124, 212, 232, 0.11), 0 16px 42px -14px rgba(0, 0, 0, 0.56), 0 0 26px -10px rgba(210, 120, 186, 0.14)',
        compShadowFocus: 'inset 0 1px 0 rgba(235, 175, 224, 0.28), inset 0 -1px 0 rgba(124, 212, 232, 0.18), 0 18px 46px -12px rgba(0, 0, 0, 0.62), 0 0 34px -8px rgba(210, 120, 186, 0.22)',
        hudRadius: '22px',
        cardRadius: '15px',
        btnRadius: '11px',
        closeRadius: '999px',
        hudBg: 'linear-gradient(145deg, rgba(30, 18, 44, 0.22), rgba(14, 11, 24, 0.17) 55%, rgba(14, 24, 38, 0.17))',
        hudCardBg: 'linear-gradient(135deg, rgba(210, 120, 186, 0.08), rgba(122, 108, 214, 0.04) 55%, rgba(124, 212, 232, 0.06))',
        hudShadow: 'inset 0 1px 0 rgba(242, 196, 234, 0.20), inset 0 0 0 1px rgba(255, 255, 255, 0.09), 0 24px 56px -12px rgba(0, 0, 0, 0.52)',
        ringStyle: 'prism',
        barHeight: '5px',
        barRadius: '999px',
        barGrad: 'linear-gradient(90deg, rgb(122, 108, 214), rgb(210, 120, 186) 58%, rgb(124, 212, 232))',
        barMask: '',
        activeBtnBg: 'linear-gradient(135deg, rgba(210, 120, 186, 0.22), rgba(124, 212, 232, 0.16))'
      },
      stiffness: 0.044,
      damping: 0.89,
      decay: 0.968,
      beatSec: '1.60s'
    }
  };

  // Unified 3-level intensity gear across ALL 4 forms:
  // 1 (focus)  = pure minimal ambient mist (no curtains, no beams, no dust motes)
  // 2 (office) = subdued vertical wave curtains + gentle dust motes
  // 3 (stage)  = full Prism-grade vertical wave curtains + stage beams + luminous motes
  const INTENSITY_ORDER = ['focus', 'office', 'stage'];
  const INTENSITY_PRESETS = {
    focus: {
      level: 1,
      label: '低频',
      shortLabel: 'LOW',
      bpm: 102,
      auraScale: 0.88,
      curtainAlpha: 0.0,
      satScale: 0.62,
      lightBoost: -6,
      beamAlpha: 0.0,
      particleAlpha: 0.0,
      beatAmp: 0.25,
      speedScale: 0.65,
      coreFilament: 0.0
    },
    office: {
      level: 2,
      label: '均衡',
      shortLabel: 'BALANCED',
      bpm: 112,
      auraScale: 1.0,
      curtainAlpha: 0.54,
      satScale: 0.74,
      lightBoost: -4,
      beamAlpha: 0.12,
      particleAlpha: 0.48,
      beatAmp: 0.55,
      speedScale: 0.82,
      coreFilament: 0.34
    },
    stage: {
      level: 3,
      label: '满载',
      shortLabel: 'FULL',
      bpm: 128,
      auraScale: 1.28,
      curtainAlpha: 0.92,
      satScale: 1.0,
      lightBoost: 5,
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
  const dispInt = { ...INTENSITY_PRESETS[currentIntensity] };

  const rgba = (rgb, a) => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a.toFixed(4)})`;

  // Native Antigravity thinking/streaming state detector (throttled ~5 Hz; zero obsidian-prism dependency)
  let cachedThinking = false;
  let lastThinkCheckMs = 0;
  const detectThinkingState = () => {
    const now = performance.now();
    if (now - lastThinkCheckMs < 200) return cachedThinking;
    lastThinkCheckMs = now;
    try {
      const scope = document.querySelector('[data-testid="conversation-view"]') || document;
      cachedThinking = !!scope.querySelector(
        '[data-testid="input-cancel-button"], [data-testid="stop-button"], [data-testid="status-loading-spinner"], [data-testid="step-plan-item"][data-status="in_progress"], [aria-busy="true"]'
      );
    } catch {
      cachedThinking = false;
    }
    return cachedThinking;
  };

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
  // z-index: 11 places the subtle top ambient aura cleanly above the sidebar wrapper (z-index: 10)
  // while remaining below resize sashes (z-index: 30), titlebar controls (z-index: 50), and overlays.
  const bgCanvas = document.createElement('canvas');
  bgCanvas.id = BG_ID;
  Object.assign(bgCanvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100vw',
    height: '100vh',
    pointerEvents: 'none',
    zIndex: '11',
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

  // Companion layer mounted inside conversation-view (z-index: -5) in Prism mode so
  // curtains stay full-bleed across the top titlebar (y=0..46) while sitting strictly BEHIND text cards!
  const CONV_BG_ID = 'sm-dj-sona-conv-bg';
  const convCanvas = document.createElement('canvas');
  convCanvas.id = CONV_BG_ID;
  Object.assign(convCanvas.style, {
    position: 'absolute',
    inset: '0',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: '-5',
    opacity: '0.92'
  });
  const convCtx = convCanvas.getContext('2d');

  let w = 0, h = 0, dpr = 1;
  let cw = 0, ch = 0;
  let lastPrismGlass = false;
  const isPrismReadingActive = () => {
    if (currentIntensity !== 'focus') return true;
    try {
      const p = (document.documentElement.style.getPropertyValue('--primary') || '').trim().toUpperCase();
      if (p === '#D278BA') return true;
    } catch {}
    return false;
  };

  const hasVisibleContent = (el) => Array.from(el.children).some((ch) => {
    if (ch.classList && ch.classList.contains('sr-only')) return false;
    if ((ch.textContent || '').trim().length > 0) return true;
    return !!ch.querySelector('img, svg, pre, table, video, canvas, iframe');
  });

  const syncPrismReadingCards = () => {
    document.querySelectorAll('[data-testid="agent-response"]').forEach((el) => {
      const show = hasVisibleContent(el);
      if (show) {
        if (el.dataset.smPrismCard !== '1') el.dataset.smPrismCard = '1';
      } else if (el.dataset.smPrismCard) {
        delete el.dataset.smPrismCard;
      }
    });
    document.querySelectorAll('[data-testid="worked-for-collapsible"] + div, [data-testid="tool-group-collapsible"] + div').forEach((el) => {
      const show = (el.textContent || '').trim().length > 0 || !!el.querySelector('img, svg, pre, table');
      if (show) {
        if (el.dataset.smPrismDetail !== '1') el.dataset.smPrismDetail = '1';
      } else if (el.dataset.smPrismDetail) {
        delete el.dataset.smPrismDetail;
      }
    });
  };

  const syncGlassState = () => {
    const cfg = FORMS[currentForm];
    const active = isPrismReadingActive();
    document.documentElement.style.setProperty('--sm-glass-rgb', cfg.glassRgb);
    document.documentElement.style.setProperty('--sm-glass-accent', cfg.c1.join(','));
    document.documentElement.dataset.smGlass = active ? 'on' : 'off';
    lastPrismGlass = active;
    syncPrismReadingCards();
  };

  const syncConvCanvas = () => {
    const conv = document.querySelector('[data-testid="conversation-view"]');
    const mainBody = !conv ? document.querySelector('[data-main-content-body]:not([data-has-browser-hole="true"])') : null;
    const host = conv || mainBody;
    if (host) {
      const targetZ = conv ? '-5' : '0';
      if (convCanvas.style.zIndex !== targetZ) convCanvas.style.zIndex = targetZ;
      if (convCanvas.parentElement !== host) {
        if (conv) host.appendChild(convCanvas);
        else host.insertBefore(convCanvas, host.firstChild);
      }
      const nw = Math.max(1, host.clientWidth);
      const nh = Math.max(1, host.clientHeight);
      if (nw !== cw || nh !== ch || convCanvas.width !== Math.floor(nw * dpr) || convCanvas.height !== Math.floor(nh * dpr)) {
        cw = nw;
        ch = nh;
        convCanvas.width = Math.max(1, Math.floor(cw * dpr));
        convCanvas.height = Math.max(1, Math.floor(ch * dpr));
        convCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      return host;
    }
    if (convCanvas.parentElement) convCanvas.remove();
    return null;
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    bgCanvas.width = Math.max(1, Math.floor(w * dpr));
    bgCanvas.height = Math.max(1, Math.floor(h * dpr));
    bgCanvas.style.width = w + 'px';
    bgCanvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    syncConvCanvas();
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

  // Dedicated stable glass-veil stylesheet (never rewritten on gear switch so CSS transitions always run silky smooth!)
  const GLASS_STYLE_ID = 'sm-dj-sona-glass-style';
  const glassStyleEl = document.createElement('style');
  glassStyleEl.id = GLASS_STYLE_ID;
  glassStyleEl.textContent = `
    /* Soften heavy Antigravity strong-contrast theme borders (#38BDF866 etc.) globally to whisper-fine neutral glass hairlines */
    html,
    html body,
    html body[data-agy-theme] {
      --border: rgba(218, 228, 242, 0.10) !important;
      --color-border: rgba(218, 228, 242, 0.10) !important;
      --card-edge: rgba(218, 228, 242, 0.08) !important;
      --glass-border: rgba(218, 228, 242, 0.11) !important;
    }

    /* Remove native scroll-viewport backdrop-root barriers so backdrop-filter can blur curtains & wallpaper behind cards */
    html [data-testid="conversation-view"] [data-testid="autoscroll-viewport"] {
      -webkit-mask-image: none !important;
      mask-image: none !important;
      isolation: auto !important;
    }

    html [data-testid="conversation-view"] [data-testid="agent-response"][data-sm-prism-card="1"] {
      box-sizing: border-box !important;
      width: calc(100% + 32px) !important;
      margin-left: -16px !important;
      margin-right: -16px !important;
      margin-bottom: 10px !important;
      padding: 12px 16px !important;
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0) !important;
      backdrop-filter: blur(0px) saturate(100%) !important;
      -webkit-backdrop-filter: blur(0px) saturate(100%) !important;
      border: none !important;
      box-shadow: none !important;
      border-radius: 16px !important;
      text-shadow: 0 1px 3px rgba(4, 3, 10, 0);
      transition:
        background-color 560ms cubic-bezier(0.22, 1, 0.36, 1),
        backdrop-filter 560ms cubic-bezier(0.22, 1, 0.36, 1),
        -webkit-backdrop-filter 560ms cubic-bezier(0.22, 1, 0.36, 1),
        text-shadow 520ms ease !important;
    }
    html[data-sm-glass="on"] [data-testid="conversation-view"] [data-testid="agent-response"][data-sm-prism-card="1"] {
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0.20) !important;
      backdrop-filter: blur(4px) saturate(115%) !important;
      -webkit-backdrop-filter: blur(4px) saturate(115%) !important;
      text-shadow: 0 1px 3px rgba(4, 3, 10, 0.78);
    }

    html [data-testid="conversation-view"] [data-testid="worked-for-collapsible"],
    html [data-testid="conversation-view"] [data-testid="tool-group-collapsible"] {
      border: none !important;
      box-shadow: none !important;
      border-radius: 10px !important;
      backdrop-filter: blur(0px) saturate(100%) !important;
      -webkit-backdrop-filter: blur(0px) saturate(100%) !important;
      transition:
        background-color 520ms cubic-bezier(0.22, 1, 0.36, 1),
        backdrop-filter 520ms cubic-bezier(0.22, 1, 0.36, 1),
        -webkit-backdrop-filter 520ms cubic-bezier(0.22, 1, 0.36, 1) !important;
    }
    html[data-sm-glass="on"] [data-testid="conversation-view"] [data-testid="worked-for-collapsible"],
    html[data-sm-glass="on"] [data-testid="conversation-view"] [data-testid="tool-group-collapsible"] {
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0.16) !important;
      backdrop-filter: blur(3px) saturate(112%) !important;
      -webkit-backdrop-filter: blur(3px) saturate(112%) !important;
    }

    html [data-testid="conversation-view"] [data-testid="worked-for-collapsible"] + div[data-sm-prism-detail="1"],
    html [data-testid="conversation-view"] [data-testid="tool-group-collapsible"] + div[data-sm-prism-detail="1"] {
      box-sizing: border-box !important;
      width: calc(100% + 24px) !important;
      margin: 2px -12px 0 -12px !important;
      padding: 6px 12px !important;
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0) !important;
      border: none !important;
      box-shadow: none !important;
      border-radius: 12px !important;
      backdrop-filter: blur(0px) saturate(100%) !important;
      -webkit-backdrop-filter: blur(0px) saturate(100%) !important;
      transition:
        background-color 520ms cubic-bezier(0.22, 1, 0.36, 1),
        backdrop-filter 520ms cubic-bezier(0.22, 1, 0.36, 1),
        -webkit-backdrop-filter 520ms cubic-bezier(0.22, 1, 0.36, 1) !important;
    }
    html[data-sm-glass="on"] [data-testid="conversation-view"] [data-testid="worked-for-collapsible"] + div[data-sm-prism-detail="1"],
    html[data-sm-glass="on"] [data-testid="conversation-view"] [data-testid="tool-group-collapsible"] + div[data-sm-prism-detail="1"] {
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0.18) !important;
      backdrop-filter: blur(3px) saturate(112%) !important;
      -webkit-backdrop-filter: blur(3px) saturate(112%) !important;
    }

    /* Prevent nested double-frosted layering inside an already-frosted card or expanded detail */
    html[data-sm-glass="on"] [data-testid="conversation-view"] :is([data-sm-prism-card="1"], [data-sm-prism-detail="1"]) :is([data-testid="worked-for-collapsible"], [data-testid="tool-group-collapsible"], [data-sm-prism-detail="1"]) {
      background-color: transparent !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }

    html [data-testid="conversation-view"] [data-testid="user-message-bubble"],
    html [data-testid="conversation-view"] [data-testid="changed-files-card"] {
      transition:
        background-color 560ms cubic-bezier(0.22, 1, 0.36, 1),
        backdrop-filter 560ms cubic-bezier(0.22, 1, 0.36, 1),
        -webkit-backdrop-filter 560ms cubic-bezier(0.22, 1, 0.36, 1) !important;
    }
    html[data-sm-glass="on"] [data-testid="conversation-view"] [data-testid="user-message-bubble"] {
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0.34) !important;
      backdrop-filter: blur(5px) saturate(115%) !important;
      -webkit-backdrop-filter: blur(5px) saturate(115%) !important;
    }
    html[data-sm-glass="on"] [data-testid="conversation-view"] [data-testid="changed-files-card"] {
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0.24) !important;
      border-radius: 10px !important;
      backdrop-filter: blur(4px) saturate(112%) !important;
      -webkit-backdrop-filter: blur(4px) saturate(112%) !important;
    }
    html[data-sm-glass="on"] [data-testid="conversation-view"] [data-testid="agent-response"][data-sm-prism-card="1"] [data-testid="changed-files-card"] {
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0.14) !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }

    /* Translucent theme-tinted Markdown tables (removes double-stacked 65% opaque black wrapper & opaque header) */
    html [data-testid="conversation-view"] .md-table-scroll {
      background-color: transparent !important;
      border: none !important;
    }
    html [data-testid="conversation-view"] .md-table-frame,
    html [data-testid="conversation-view"] .agy-md-table {
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0.24) !important;
      border: 1px solid rgba(var(--sm-glass-accent, 210, 120, 186), 0.14) !important;
      border-radius: 12px !important;
      transition: background-color 480ms ease, border-color 480ms ease !important;
    }
    html [data-testid="conversation-view"] .md-table-el thead th {
      background-color: rgba(var(--sm-glass-accent, 210, 120, 186), 0.10) !important;
      border-color: rgba(var(--sm-glass-accent, 210, 120, 186), 0.14) !important;
    }
    html [data-testid="conversation-view"] .md-table-el tbody td {
      background-color: transparent !important;
      border-color: rgba(var(--sm-glass-accent, 210, 120, 186), 0.08) !important;
    }
    html [data-testid="conversation-view"] .md-table-el tbody tr:hover td {
      background-color: rgba(var(--sm-glass-accent, 210, 120, 186), 0.055) !important;
    }
    html [data-testid="conversation-view"] .md-table-el code {
      background-color: rgba(var(--sm-glass-accent, 210, 120, 186), 0.11) !important;
    }

    /* ── Full-App Adaptation: Settings, Plugins, Customizations, Automations, Home, Dialogs & Popovers ── */
    /* Keep non-chat page content strictly above convCanvas (z-index: 0) and let DJ Sona curtains & particles glow behind frosted cards */
    html [data-main-content-body]:not(:has([data-testid="conversation-view"])):not([data-has-browser-hole="true"]) {
      isolation: isolate !important;
    }
    html [data-main-content-body]:not(:has([data-testid="conversation-view"])):not([data-has-browser-hole="true"]) > :not(#sm-dj-sona-conv-bg) {
      position: relative;
      z-index: 1;
    }
    html [data-main-content-body]:not(:has([data-testid="conversation-view"])) :is(.bg-background, .agy-home, main) {
      background-color: transparent !important;
    }
    /* Non-chat page cards (Plugins, Marketplace, Automations, Settings sections, Home cards) */
    html [data-main-content-body]:not(:has([data-testid="conversation-view"])) :is(.agy-card, .agy-callout, .artifact-card, .surface-opaque, .surface-glass, .bg-card, [class*="bg-card/"]),
    html [data-side-panel-body]:not([data-has-browser-hole="true"]) :is(.agy-card, .agy-callout, .artifact-card, .surface-opaque) {
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0.34) !important;
      backdrop-filter: blur(14px) saturate(148%) !important;
      -webkit-backdrop-filter: blur(14px) saturate(148%) !important;
      border-color: rgba(255, 255, 255, 0.08) !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 10px 28px -14px rgba(0, 0, 0, 0.45) !important;
      transition: background-color 280ms ease, border-color 280ms ease, box-shadow 280ms ease !important;
    }
    html [data-main-content-body]:not(:has([data-testid="conversation-view"])) :is(a, button, [role="button"]):is(.agy-card, .surface-opaque, .bg-card, [class*="bg-card/"]):hover,
    html [data-main-content-body]:not(:has([data-testid="conversation-view"])) :is(.agy-card, .bg-card):hover {
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0.44) !important;
      border-color: rgba(255, 255, 255, 0.16) !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09), 0 12px 32px -12px rgba(0, 0, 0, 0.52) !important;
    }
    /* Sticky headers, tab rails, and standalone comboboxes (never style bare <input>/<textarea> inside pill search bars or composers!) */
    html [data-main-content-body]:not(:has([data-testid="conversation-view"])) :is(header, [role="tablist"]) {
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0.36) !important;
      backdrop-filter: blur(14px) saturate(150%) !important;
      -webkit-backdrop-filter: blur(14px) saturate(150%) !important;
      border-color: rgba(255, 255, 255, 0.07) !important;
    }
    html .surface-composer-card :is(input, textarea, [contenteditable]) {
      background: transparent !important;
      background-color: transparent !important;
      border: none !important;
      box-shadow: none !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }
    html :is(.agy-dialog, [role="dialog"]) [role="combobox"],
    html [data-main-content-body]:not(:has([data-testid="conversation-view"])) [role="combobox"] {
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0.36) !important;
      border-color: rgba(255, 255, 255, 0.10) !important;
      transition: background-color 220ms ease, border-color 220ms ease !important;
    }

    /* Neutral deep charcoal sidebar base (#0b0b0e) matching the exact dragged state, letting bgCanvas cast only its whisper-soft ambient tint */
    html [data-testid="sidebar-split"] .bg-sidebar {
      background-color: rgb(11, 11, 14) !important;
      background-image: none !important;
    }

    /* Settings modals, confirmation dialogs (e.g. Revert), & all Antigravity dialogs (.agy-dialog, [role="dialog"], [role="alertdialog"]) */
    html :is(.agy-dialog, [role="dialog"], [role="alertdialog"]):not(#sm-dj-sona-hud) {
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0.72) !important;
      backdrop-filter: blur(22px) saturate(155%) !important;
      -webkit-backdrop-filter: blur(22px) saturate(155%) !important;
      border: none !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), inset 0 0 0 1px rgba(255, 255, 255, 0.09), 0 28px 64px -14px rgba(0, 0, 0, 0.72) !important;
    }
    html :is(.agy-dialog, [role="dialog"], [role="alertdialog"]):not(#sm-dj-sona-hud) :is(.bg-background, .bg-sidebar, aside) {
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0.34) !important;
      border-color: rgba(255, 255, 255, 0.06) !important;
    }
    html :is(.agy-dialog, [role="dialog"], [role="alertdialog"]):not(#sm-dj-sona-hud) :is(.agy-card, .surface-opaque, .bg-card, [class*="bg-card/"]):not(input[type="checkbox"] + div) {
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0.44) !important;
      backdrop-filter: blur(10px) saturate(140%) !important;
      -webkit-backdrop-filter: blur(10px) saturate(140%) !important;
      border: none !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05) !important;
    }
    /* Keep checkboxes (both native/ARIA and Antigravity's sr-only input + div visual box) crisp and clearly visible */
    html :is([role="checkbox"], input[type="checkbox"]:not(.sr-only)):not([aria-checked="true"]):not([data-checked]):not(:checked),
    html input[type="checkbox"]:not(:checked) + div {
      border: 1.5px solid rgba(220, 232, 248, 0.46) !important;
      background-color: rgba(255, 255, 255, 0.06) !important;
    }
    html :is([role="checkbox"], input[type="checkbox"]:not(.sr-only)):not([aria-checked="true"]):not([data-checked]):not(:checked):hover,
    html label:hover input[type="checkbox"]:not(:checked) + div {
      border-color: rgba(220, 232, 248, 0.72) !important;
      background-color: rgba(255, 255, 255, 0.11) !important;
    }
    /* Pure Gaussian blur backdrop behind open modal dialogs (no dark scrim overlay) */
    html [data-backdrop],
    html [data-base-ui-backdrop],
    html .animate-backdropFadeIn {
      background-color: transparent !important;
      backdrop-filter: blur(8px) !important;
      -webkit-backdrop-filter: blur(8px) !important;
    }

    /* Dropdown menus, popovers, context menus, and model selector (using ::before so nested submenus like Thinking Effort ALSO get independent live Gaussian blur!) */
    html :is(.agy-overlay, [role="menu"], [role="listbox"]):not(#sm-dj-sona-hud) {
      position: relative !important;
      z-index: 0;
      background-color: transparent !important;
      background-image: none !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
      border: none !important;
      border-radius: 16px !important;
      box-shadow: none !important;
    }
    html :is(.agy-overlay, [role="menu"], [role="listbox"]):not(#sm-dj-sona-hud)::before {
      content: "" !important;
      position: absolute !important;
      inset: 0 !important;
      z-index: -1 !important;
      border-radius: inherit !important;
      pointer-events: none !important;
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0.18) !important;
      backdrop-filter: blur(14px) saturate(160%) !important;
      -webkit-backdrop-filter: blur(14px) saturate(160%) !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), inset 0 0 0 1px rgba(255, 255, 255, 0.09), 0 22px 52px -12px rgba(0, 0, 0, 0.56) !important;
    }
    /* Secondary nested submenus (e.g. Model Selector -> Thinking Effort): ensure crisp semi-transparent frosted glass */
    html :is(.agy-overlay, [role="menu"]) :is(.agy-overlay, [role="menu"])::before {
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0.34) !important;
      backdrop-filter: blur(16px) saturate(165%) !important;
      -webkit-backdrop-filter: blur(16px) saturate(165%) !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), inset 0 0 0 1px rgba(255, 255, 255, 0.10), 0 18px 44px -10px rgba(0, 0, 0, 0.62) !important;
    }
    html :is(.agy-fastpick.surface-glass, .quick-input-widget.surface-glass) {
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0.22) !important;
      backdrop-filter: blur(16px) saturate(165%) !important;
      -webkit-backdrop-filter: blur(16px) saturate(165%) !important;
      border: none !important;
      border-radius: 16px !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), inset 0 0 0 1px rgba(255, 255, 255, 0.09), 0 22px 52px -12px rgba(0, 0, 0, 0.56) !important;
    }
    html .agy-overlay .agy-overlay-item:hover,
    html [role="menu"] [role="menuitem"]:hover,
    html [role="listbox"] [role="option"]:hover {
      background-color: rgba(var(--sm-glass-accent, 56, 189, 248), 0.12) !important;
    }
    /* Floating Overview panel ([data-testid="overview-panel-host-sibling"]) frosted Gaussian glass */
    html [data-testid="overview-panel-host-sibling"] {
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0.24) !important;
      backdrop-filter: blur(18px) saturate(160%) !important;
      -webkit-backdrop-filter: blur(18px) saturate(160%) !important;
      border: none !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 22px 52px -12px rgba(0, 0, 0, 0.56) !important;
      transition: background-color 480ms ease !important;
    }
    html [data-testid="overview-panel-host-sibling"] [data-testid^="overview-panel-row-"]:hover {
      background-color: rgba(var(--sm-glass-accent, 56, 189, 248), 0.12) !important;
    }

    /* Prevent double-blur stacking inside nested cards */
    html [data-main-content-body]:not(:has([data-testid="conversation-view"])) :is(.agy-card, .bg-card) :is(.agy-card, .bg-card, .surface-opaque) {
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
      background-color: rgba(var(--sm-glass-rgb, 11, 9, 20), 0.22) !important;
    }

    /* ── Empty-State Stage Centering (Option 1: hero greeting + composer centered in spotlight focus, glides to bottom on first message) ── */
    html [data-sm-empty-dock="1"] {
      transform: translate3d(0, calc(-1 * var(--sm-empty-lift, 0px)), 0) !important;
      transition: transform 540ms cubic-bezier(0.22, 1, 0.36, 1) !important;
      will-change: transform;
    }
    html [data-sm-empty-dock="0"] {
      transform: translate3d(0, 0, 0) !important;
      transition: transform 540ms cubic-bezier(0.22, 1, 0.36, 1) !important;
    }
    html [data-sm-empty-greeting-shell="1"],
    html [data-sm-empty-greeting="1"] {
      background: transparent !important;
      background-color: transparent !important;
      background-image: none !important;
      border: none !important;
      box-shadow: none !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }
    html [data-sm-empty-greeting-anchor="1"] {
      transform: translate3d(0, var(--sm-greeting-shift, 0px), 0) !important;
      transition: transform 540ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease !important;
    }
    html [data-sm-empty-greeting="1"] {
      font-size: clamp(20px, 2.15vw, 27px) !important;
      font-weight: 500 !important;
      letter-spacing: 0.02em !important;
      line-height: 1.38 !important;
      text-shadow: 0 2px 18px rgba(var(--sm-glass-accent, 210, 120, 186), 0.24), 0 1px 4px rgba(0, 0, 0, 0.58) !important;
    }
  `;
  document.head.appendChild(glassStyleEl);

  const applyComposerInline = () => {
    const cfg = FORMS[currentForm];
    const ui = cfg.ui;
    const accentRgb = cfg.c1.join(',');
    document.querySelectorAll('.surface-composer-card').forEach((card) => {
      const focused = card.matches(':focus-within');
      const inEmptyStage = !!card.closest('[data-sm-empty-dock="1"]');
      const baseShadow = focused ? ui.compShadowFocus : ui.compShadow;
      const stageRim = inEmptyStage
        ? `inset 0 1px 0 rgba(255, 240, 220, ${focused ? '0.44' : '0.32'}), 0 -12px 30px -12px rgba(${accentRgb}, ${focused ? '0.30' : '0.20'}), ${baseShadow}`
        : baseShadow;
      card.style.setProperty('border-radius', ui.compRadius, 'important');
      card.style.setProperty('background', focused ? ui.compSurfaceFocus : ui.compSurface, 'important');
      card.style.setProperty('border', `1px solid ${focused ? cfg.compBorderFocus : cfg.compBorder}`, 'important');
      card.style.setProperty('backdrop-filter', ui.compBlur, 'important');
      card.style.setProperty('-webkit-backdrop-filter', ui.compBlur, 'important');
      card.style.setProperty('box-shadow', stageRim, 'important');
      card.style.setProperty(
        'transition',
        'border-radius 520ms cubic-bezier(0.22, 1, 0.36, 1), background 640ms cubic-bezier(0.22, 1, 0.36, 1), border-color 560ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 560ms cubic-bezier(0.22, 1, 0.36, 1)',
        'important'
      );
    });
  };

  let lastEmptyStageActive = false;
  const clearEmptyGreetingTags = () => {
    document.querySelectorAll('[data-sm-empty-greeting]').forEach((el) => delete el.dataset.smEmptyGreeting);
    document.querySelectorAll('[data-sm-empty-greeting-shell]').forEach((el) => delete el.dataset.smEmptyGreetingShell);
    document.querySelectorAll('[data-sm-empty-greeting-anchor]').forEach((el) => {
      delete el.dataset.smEmptyGreetingAnchor;
      delete el.dataset.smGreetingShift;
      el.style.removeProperty('--sm-greeting-shift');
    });
  };

  const resetEmptyDockState = (animateDown = true) => {
    document.querySelectorAll('[data-sm-empty-dock]').forEach((el) => {
      if (animateDown && el.dataset.smEmptyDock === '1') {
        el.dataset.smEmptyDock = '0';
        el.dataset.smEmptyLift = '0';
        el.style.setProperty('--sm-empty-lift', '0px');
      } else if (!animateDown) {
        delete el.dataset.smEmptyDock;
        delete el.dataset.smEmptyLift;
        el.style.removeProperty('--sm-empty-lift');
      }
    });
    clearEmptyGreetingTags();
    delete document.documentElement.dataset.smEmptyStage;
    if (lastEmptyStageActive) {
      lastEmptyStageActive = false;
      applyComposerInline();
    }
  };

  const findComposerDock = (pane, card, paneRect) => {
    const viewport = pane.querySelector('[data-testid="autoscroll-viewport"]');
    let best = card.closest('.surface-composer') || card.parentElement || card;
    let cur = card.parentElement;
    while (cur && cur !== pane) {
      if (viewport && (cur === viewport || cur.contains(viewport))) break;
      const r = cur.getBoundingClientRect();
      if (r.height > 0 && r.height < paneRect.height * 0.48) {
        best = cur;
      } else {
        break;
      }
      cur = cur.parentElement;
    }
    return best;
  };

  const findEmptyGreeting = (pane, dockEl, paneRect, naturalDockTop) => {
    const paneCenterX = paneRect.left + paneRect.width * 0.5;
    const candidates = [];
    const nodes = pane.querySelectorAll('h1, h2, h3, p, div, span');
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      if (dockEl.contains(el) || el.contains(dockEl)) continue;
      if (el.id === CONV_BG_ID) continue;
      if (el.closest('header, nav, button, a, input, textarea, [role="button"], [role="combobox"], [role="dialog"], [role="menu"], [role="listbox"], .agy-overlay')) continue;
      const text = (el.textContent || '').trim();
      if (text.length < 4 || text.length > 120) continue;
      // Prefer innermost text-bearing element so we don't match full-page wrappers
      const hasSameTextChild = Array.from(el.children).some((ch) => (ch.textContent || '').trim() === text);
      if (hasSameTextChild) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 60 || r.width > paneRect.width * 0.88) continue;
      if (r.height < 16 || r.height > 110) continue;
      if (r.top < paneRect.top + 48 || r.bottom > naturalDockTop + 24) continue;
      const cxDist = Math.abs((r.left + r.width * 0.5) - paneCenterX);
      if (cxDist > paneRect.width * 0.18) continue;
      const fs = parseFloat(getComputedStyle(el).fontSize) || 14;
      const tagBonus = /^H[1-3]$/.test(el.tagName) ? 10 : 0;
      candidates.push({ el, text, score: fs + tagBonus - cxDist * 0.05 });
    }
    if (!candidates.length) return null;
    candidates.sort((a, b) => b.score - a.score);
    return candidates[0];
  };

  const syncEmptyStageLayout = () => {
    const pane =
      document.querySelector('[data-testid="conversation-view"]') ||
      document.querySelector('[data-main-content-body]:not([data-has-browser-hole="true"])');
    const card = pane && pane.querySelector('.surface-composer-card');
    if (!pane || !card) {
      resetEmptyDockState(false);
      return;
    }

    const paneRect = pane.getBoundingClientRect();
    if (paneRect.height < 420 || paneRect.width < 320) {
      resetEmptyDockState(true);
      return;
    }

    const dockEl = findComposerDock(pane, card, paneRect);
    const hasMessages = !!pane.querySelector(
      '[data-testid="user-message-bubble"], [data-testid="agent-response"], [data-testid="worked-for-collapsible"], [data-testid="tool-group-collapsible"], [data-testid="changed-files-card"], [data-testid="step-plan-item"]'
    );
    let hasOtherContent = false;
    if (!hasMessages) {
      const others = pane.querySelectorAll('table, [role="table"], [role="listitem"], .artifact-card, iframe');
      for (let i = 0; i < others.length; i++) {
        if (!dockEl.contains(others[i])) {
          hasOtherContent = true;
          break;
        }
      }
    }

    if (hasMessages || hasOtherContent) {
      resetEmptyDockState(true);
      return;
    }

    const prevLift = Number(dockEl.dataset.smEmptyLift || 0);
    const dockRect = dockEl.getBoundingClientRect();
    const naturalDockTop = dockRect.top + prevLift;
    const targetDockTop = Math.max(paneRect.top + 140, paneRect.top + paneRect.height * 0.45);
    const lift = Math.max(0, Math.min(Math.round(paneRect.height * 0.38), Math.round(naturalDockTop - targetDockTop)));

    if (lift < 24) {
      resetEmptyDockState(true);
      return;
    }

    if (dockEl.dataset.smEmptyDock !== '1' || Math.abs(lift - prevLift) > 2) {
      dockEl.dataset.smEmptyDock = '1';
      dockEl.dataset.smEmptyLift = String(lift);
      dockEl.style.setProperty('--sm-empty-lift', `${lift}px`);
    }
    document.documentElement.dataset.smEmptyStage = '1';

    const visualDockTop = naturalDockTop - lift;
    const greetingHit = findEmptyGreeting(pane, dockEl, paneRect, naturalDockTop);
    if (greetingHit) {
      const { el: gEl, text: gText } = greetingHit;
      let anchorEl = gEl;
      const shells = [];
      let p = gEl.parentElement;
      for (let depth = 0; depth < 2 && p && p !== pane && !p.contains(dockEl); depth++) {
        if ((p.textContent || '').trim() !== gText) break;
        const pr = p.getBoundingClientRect();
        if (pr.height <= 120 && pr.width <= paneRect.width * 0.88) {
          shells.push(p);
          anchorEl = p;
          p = p.parentElement;
        } else {
          break;
        }
      }

      if (gEl.dataset.smEmptyGreeting !== '1') {
        clearEmptyGreetingTags();
        gEl.dataset.smEmptyGreeting = '1';
        shells.forEach((s) => { s.dataset.smEmptyGreetingShell = '1'; });
        anchorEl.dataset.smEmptyGreetingAnchor = '1';
      }

      const prevShift = Number(anchorEl.dataset.smGreetingShift || 0);
      const aRect = anchorEl.getBoundingClientRect();
      const naturalAnchorBottom = aRect.bottom - prevShift;
      const desiredAnchorBottom = visualDockTop - 22;
      const shift = Math.max(-180, Math.min(180, Math.round(desiredAnchorBottom - naturalAnchorBottom)));
      if (Math.abs(shift - prevShift) > 2 || !anchorEl.dataset.smGreetingShift) {
        anchorEl.dataset.smGreetingShift = String(shift);
        anchorEl.style.setProperty('--sm-greeting-shift', `${shift}px`);
      }
    } else {
      clearEmptyGreetingTags();
    }

    if (!lastEmptyStageActive) {
      lastEmptyStageActive = true;
      applyComposerInline();
    }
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
  const syncThinkingVisuals = (isThinking) => {
    wasThinking = !!isThinking;
  };

  // ── DJ Sona 4-Genre Acoustic Arched Send Wave + Spatial Refraction Engine ──
  // Sweeps organically upward from the composer across the message viewport with 4 genre-matched wave personalities:
  // - Kinetic (Electro House): crisp dual electro strings + micro-EQ crest ticks
  // - Concussive (Sub-Bass): deeper low-frequency pressure push + twin vibrating bassline scopes
  // - Ethereal (Ambient Trance): 3-strand braided Ethwahl harp-synth harmonic chords
  // - Prism (Remix Festival): dancing vertical light-curtain equalizer filaments + cyan/rose synth chords
  // Tunable via HUD panel or window.__slateMistTypingAura.setSendWaveConfig({...})
  const SEND_WAVE_DEFAULTS = {
    speedMul: 1.0,            // Speed multiplier (0.80–1.25; scales per-genre base duration)
    waveWidth: 52,            // Wave body thickness in px (28–80)
    refractionScale: 12,      // SVG feDisplacementMap spatial push strength in px (0–24; 0 disables)
    chromaticShift: 0.07,     // Subtle optical micro-dispersion inside passing wave band (±7%)
    opacity: 1.0,             // Overall visual presence multiplier (0.45–1.50)
    bodyPhaseLagMs: 24,       // Phase lag of refractive displacement & genre body behind leading hairline (ms)
    wakePhaseLagMs: 42,       // Phase lag of acoustic reverb mist & sparse sparks behind lead (ms)
    moteCount: 9,             // Sparse floating acoustic sparks per wave
    maxConcurrent: 4,         // Max overlapping waves on rapid consecutive sends
    reducedMotionPulse: false // Skip sweep when prefers-reduced-motion is enabled
  };

  const SEND_WAVE_CONFIG = { ...SEND_WAVE_DEFAULTS };
  const clampNum = (v, min, max, fallback) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
  };
  const saveSendWaveConfig = () => {
    try {
      localStorage.setItem(SEND_WAVE_CFG_KEY, JSON.stringify({
        speedMul: SEND_WAVE_CONFIG.speedMul,
        waveWidth: SEND_WAVE_CONFIG.waveWidth,
        refractionScale: SEND_WAVE_CONFIG.refractionScale,
        opacity: SEND_WAVE_CONFIG.opacity
      }));
    } catch {}
  };
  const applySendWavePatch = (patch, persist = true) => {
    if (!patch || typeof patch !== 'object') return { ...SEND_WAVE_CONFIG };
    if ('speedMul' in patch) SEND_WAVE_CONFIG.speedMul = clampNum(patch.speedMul, 0.80, 1.25, SEND_WAVE_DEFAULTS.speedMul);
    if ('durationMs' in patch && !('speedMul' in patch)) {
      const d = clampNum(patch.durationMs, 580, 1100, 750);
      SEND_WAVE_CONFIG.speedMul = clampNum(750 / d, 0.80, 1.25, SEND_WAVE_DEFAULTS.speedMul);
    }
    if ('waveWidth' in patch) SEND_WAVE_CONFIG.waveWidth = clampNum(patch.waveWidth, 24, 96, SEND_WAVE_DEFAULTS.waveWidth);
    if ('bandWidth' in patch && !('waveWidth' in patch)) {
      SEND_WAVE_CONFIG.waveWidth = clampNum(patch.bandWidth, 24, 96, SEND_WAVE_DEFAULTS.waveWidth);
    }
    if ('refractionScale' in patch) SEND_WAVE_CONFIG.refractionScale = clampNum(patch.refractionScale, 0, 24, SEND_WAVE_DEFAULTS.refractionScale);
    if ('chromaticShift' in patch) SEND_WAVE_CONFIG.chromaticShift = clampNum(patch.chromaticShift, 0, 0.10, SEND_WAVE_DEFAULTS.chromaticShift);
    if ('opacity' in patch) SEND_WAVE_CONFIG.opacity = clampNum(patch.opacity, 0.35, 1.55, SEND_WAVE_DEFAULTS.opacity);
    if ('bodyPhaseLagMs' in patch) SEND_WAVE_CONFIG.bodyPhaseLagMs = clampNum(patch.bodyPhaseLagMs, 0, 90, SEND_WAVE_DEFAULTS.bodyPhaseLagMs);
    if ('wakePhaseLagMs' in patch) SEND_WAVE_CONFIG.wakePhaseLagMs = clampNum(patch.wakePhaseLagMs, 0, 120, SEND_WAVE_DEFAULTS.wakePhaseLagMs);
    if ('moteCount' in patch) SEND_WAVE_CONFIG.moteCount = Math.round(clampNum(patch.moteCount, 0, 20, SEND_WAVE_DEFAULTS.moteCount));
    if ('maxConcurrent' in patch) SEND_WAVE_CONFIG.maxConcurrent = Math.round(clampNum(patch.maxConcurrent, 1, 6, SEND_WAVE_DEFAULTS.maxConcurrent));
    if ('reducedMotionPulse' in patch) SEND_WAVE_CONFIG.reducedMotionPulse = Boolean(patch.reducedMotionPulse);
    if (persist) saveSendWaveConfig();
    return { ...SEND_WAVE_CONFIG };
  };
  const resetSendWaveConfig = () => {
    Object.assign(SEND_WAVE_CONFIG, SEND_WAVE_DEFAULTS);
    saveSendWaveConfig();
    return { ...SEND_WAVE_CONFIG };
  };
  try {
    const savedCfg = localStorage.getItem(SEND_WAVE_CFG_KEY);
    if (savedCfg) applySendWavePatch(JSON.parse(savedCfg), false);
  } catch {}

  const SEND_WAVE_GENRES = {
    kinetic: {
      baseDurMs: 690,
      refractMul: 0.95,
      darkPal:  { primary: [0, 214, 255],   secondary: [56, 134, 255], accent: [74, 244, 226],  core: [224, 252, 255], counter: [132, 148, 255] },
      lightPal: { primary: [2, 158, 224],   secondary: [42, 108, 228], accent: [14, 178, 174],  core: [255, 255, 255], counter: [96, 102, 226] }
    },
    concussive: {
      baseDurMs: 780,
      refractMul: 1.25,
      darkPal:  { primary: [242, 156, 86],  secondary: [228, 92, 102], accent: [255, 212, 128], core: [255, 240, 214], counter: [212, 98, 142] },
      lightPal: { primary: [216, 124, 52],  secondary: [204, 74, 86],  accent: [226, 162, 54],  core: [255, 250, 242], counter: [184, 78, 120] }
    },
    ethereal: {
      baseDurMs: 840,
      refractMul: 0.78,
      darkPal:  { primary: [176, 146, 248], secondary: [128, 186, 250], accent: [236, 148, 218], core: [244, 238, 255], counter: [132, 226, 228] },
      lightPal: { primary: [134, 104, 218], secondary: [84, 142, 226],  accent: [198, 108, 186], core: [255, 255, 255], counter: [68, 176, 188] }
    },
    prism: {
      baseDurMs: 750,
      refractMul: 1.05,
      darkPal:  { primary: [236, 104, 204], secondary: [132, 112, 250], accent: [92, 238, 250],  core: [242, 246, 255], counter: [252, 142, 182] },
      lightPal: { primary: [204, 76, 174],  secondary: [108, 88, 218],  accent: [22, 178, 208],  core: [255, 255, 255], counter: [222, 98, 146] }
    }
  };

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const XLINK_NS = 'http://www.w3.org/1999/xlink';
  const MAP_W = 144;
  const MAP_H = 92;

  let lensSvg = null;
  let lensFeImg = null;
  let lensDispR = null;
  let lensDispG = null;
  let lensDispB = null;
  let lensMapCanvas = null;
  let lensMapCtx = null;
  let lensImgData = null;

  let activeLensTarget = null;
  let savedLensTargetFilter = '';
  const sendWaves = [];
  let waveClockSec = 0;

  // Exact cubic-bezier(0.16, 1, 0.3, 1): snappy initial release, silky damped settle
  const cubicBezier16 = (t) => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    const x1 = 0.16, y1 = 1.0, x2 = 0.3, y2 = 1.0;
    const sampleX = (u) => ((3 * (1 - u) * (1 - u) * x1 + 3 * (1 - u) * u * x2) * u) + u * u * u;
    const sampleDX = (u) => 3 * (1 - u) * (1 - u) * x1 + 6 * (1 - u) * u * (x2 - x1) + 3 * u * u * (1 - x2);
    const sampleY = (u) => ((3 * (1 - u) * (1 - u) * y1 + 3 * (1 - u) * u * y2) * u) + u * u * u;
    let u = t;
    for (let i = 0; i < 6; i++) {
      const err = sampleX(u) - t;
      const d = sampleDX(u);
      if (Math.abs(err) < 1e-4 || Math.abs(d) < 1e-5) break;
      u = Math.max(0, Math.min(1, u - err / d));
    }
    return sampleY(u);
  };

  const ensureLensFilter = () => {
    if (lensSvg && lensFeImg && lensDispR && lensDispG && lensDispB) return true;
    if (typeof document.createElementNS !== 'function') return false;
    try {
      const prev = document.getElementById(LENS_SVG_ID);
      if (prev) prev.remove();

      const svg = document.createElementNS(SVG_NS, 'svg');
      svg.id = LENS_SVG_ID;
      svg.setAttribute('width', '0');
      svg.setAttribute('height', '0');
      svg.setAttribute('aria-hidden', 'true');
      Object.assign(svg.style, {
        position: 'fixed',
        width: '0',
        height: '0',
        pointerEvents: 'none',
        overflow: 'hidden'
      });

      const defs = document.createElementNS(SVG_NS, 'defs');
      const filter = document.createElementNS(SVG_NS, 'filter');
      filter.id = LENS_FILTER_ID;
      filter.setAttribute('x', '0%');
      filter.setAttribute('y', '0%');
      filter.setAttribute('width', '100%');
      filter.setAttribute('height', '100%');
      filter.setAttribute('filterUnits', 'objectBoundingBox');
      filter.setAttribute('primitiveUnits', 'userSpaceOnUse');
      filter.setAttribute('color-interpolation-filters', 'sRGB');

      const mk = (tag, attrs) => {
        const el = document.createElementNS(SVG_NS, tag);
        for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
        return el;
      };

      const feImg = mk('feImage', {
        id: 'sm-dj-sona-lens-map',
        x: '0',
        y: '0',
        width: '100',
        height: '100',
        preserveAspectRatio: 'none',
        result: 'dispMap'
      });

      const dispG = mk('feDisplacementMap', {
        in: 'SourceGraphic',
        in2: 'dispMap',
        scale: '0',
        xChannelSelector: 'R',
        yChannelSelector: 'G',
        result: 'dispG'
      });
      const dispR = mk('feDisplacementMap', {
        in: 'SourceGraphic',
        in2: 'dispMap',
        scale: '0',
        xChannelSelector: 'R',
        yChannelSelector: 'G',
        result: 'dispR'
      });
      const dispB = mk('feDisplacementMap', {
        in: 'SourceGraphic',
        in2: 'dispMap',
        scale: '0',
        xChannelSelector: 'R',
        yChannelSelector: 'G',
        result: 'dispB'
      });

      const onlyR = mk('feColorMatrix', {
        in: 'dispR',
        type: 'matrix',
        values: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0',
        result: 'onlyR'
      });
      const onlyG = mk('feColorMatrix', {
        in: 'dispG',
        type: 'matrix',
        values: '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0',
        result: 'onlyG'
      });
      const onlyB = mk('feColorMatrix', {
        in: 'dispB',
        type: 'matrix',
        values: '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0',
        result: 'onlyB'
      });

      const blendRG = mk('feBlend', { in: 'onlyR', in2: 'onlyG', mode: 'screen', result: 'rg' });
      const blendRGB = mk('feBlend', { in: 'rg', in2: 'onlyB', mode: 'screen', result: 'rgb' });

      // Blue channel holds the narrow wave-band mask so outside-wave text stays 100% crisp
      const waveMask = mk('feColorMatrix', {
        in: 'dispMap',
        type: 'matrix',
        values: '0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0',
        result: 'waveMask'
      });
      const maskedRgb = mk('feComposite', {
        in: 'rgb',
        in2: 'waveMask',
        operator: 'in',
        result: 'maskedRgb'
      });
      const cleanBg = mk('feComposite', {
        in: 'SourceGraphic',
        in2: 'waveMask',
        operator: 'out',
        result: 'cleanBg'
      });
      const finalOut = mk('feComposite', {
        in: 'maskedRgb',
        in2: 'cleanBg',
        operator: 'arithmetic',
        k1: '0',
        k2: '1',
        k3: '1',
        k4: '0'
      });

      [feImg, dispG, dispR, dispB, onlyR, onlyG, onlyB, blendRG, blendRGB, waveMask, maskedRgb, cleanBg, finalOut]
        .forEach((n) => filter.appendChild(n));
      defs.appendChild(filter);
      svg.appendChild(defs);
      document.body.appendChild(svg);

      lensSvg = svg;
      lensFeImg = feImg;
      lensDispR = dispR;
      lensDispG = dispG;
      lensDispB = dispB;

      lensMapCanvas = document.createElement('canvas');
      lensMapCanvas.width = MAP_W;
      lensMapCanvas.height = MAP_H;
      lensMapCtx = lensMapCanvas.getContext('2d');
      if (lensMapCtx && typeof lensMapCtx.createImageData === 'function') {
        lensImgData = lensMapCtx.createImageData(MAP_W, MAP_H);
      }
      return true;
    } catch {
      return false;
    }
  };

  const detectLightMode = () => {
    try {
      const root = document.documentElement;
      if (root.classList && root.classList.contains('light')) return true;
      const dtAttr = (root.getAttribute('data-theme') || root.getAttribute('data-color-mode') || root.getAttribute('data-ag-cs-theme') || '').toLowerCase();
      if (dtAttr.includes('light')) return true;
      if (dtAttr.includes('dark')) return false;
      if (typeof window.getComputedStyle === 'function') {
        const bg = window.getComputedStyle(document.body).backgroundColor || '';
        const m = bg.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
        if (m) {
          const lum = 0.299 * Number(m[1]) + 0.587 * Number(m[2]) + 0.114 * Number(m[3]);
          return lum > 145;
        }
      }
    } catch {}
    return false;
  };

  const getContentPaneTarget = () => {
    const paneEl =
      document.querySelector('[data-testid="conversation-view"]') ||
      document.querySelector('main') ||
      null;
    let rect = { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
    if (paneEl && typeof paneEl.getBoundingClientRect === 'function') {
      const cr = paneEl.getBoundingClientRect();
      if (cr.width > 200 && cr.height > 160) {
        rect = {
          left: Math.max(0, cr.left),
          top: Math.max(0, cr.top),
          width: Math.min(window.innerWidth - Math.max(0, cr.left), cr.width),
          height: Math.min(window.innerHeight - Math.max(0, cr.top), cr.height)
        };
      }
    }
    return { paneEl, rect };
  };

  const clearLensFilter = () => {
    if (activeLensTarget) {
      try { activeLensTarget.style.filter = savedLensTargetFilter; } catch {}
      activeLensTarget = null;
      savedLensTargetFilter = '';
    }
    if (lensDispG) lensDispG.setAttribute('scale', '0');
    if (lensDispR) lensDispR.setAttribute('scale', '0');
    if (lensDispB) lensDispB.setAttribute('scale', '0');
  };

  // Grounded fast-out / smooth-decelerate launch curve so the wave visibly peels off the composer rim
  const easeWaveLaunch = (t) => {
    const c = Math.max(0, Math.min(1, t));
    return 1 - Math.pow(1 - c, 2.25);
  };

  // Jellyfish-inspired horizontal bell breathing, tuned distinctly per DJ Sona form:
  // starts flush at composer width, contracts cleanly on upward jet thrust, then flares gracefully
  const getWaveSpan = (wave, e) => {
    const { rect, formKey } = wave;
    const unfurl = 1 - Math.pow(1 - Math.min(1, e / 0.48), 2.15);
    const squeezeAmp = formKey === 'concussive' ? 0.135 : (formKey === 'kinetic' ? 0.12 : (formKey === 'prism' ? 0.105 : 0.088));
    const squeezeFreq = formKey === 'kinetic' ? 1.65 : (formKey === 'ethereal' ? 1.25 : 1.45);
    const bellBreath = 1 - squeezeAmp * Math.sin(Math.min(1, e * squeezeFreq) * Math.PI) * (1 - 0.35 * e);
    const baseL = wave.boxL + (rect.left - wave.boxL) * unfurl;
    const baseR = wave.boxR + ((rect.left + rect.width) - wave.boxR) * unfurl;
    const mid = (baseL + baseR) * 0.5;
    const halfW = Math.max(20, (baseR - baseL) * 0.5 * bellBreath);
    return { left: mid - halfW, width: halfW * 2 };
  };

  // Medusa bell-dome curve (in pane-local Y coordinates), differentiated per form:
  // Flush along the composer rim at e = 0, then blooms into a fluid jellyfish bell with form-tailored swimming cadence
  const evalWaveArchLocalY = (u, e, wave, nowSec) => {
    const { rect, formKey } = wave;
    const yStart = wave.localOriginY;
    const yEnd = -42;
    const surgeAmp = formKey === 'concussive' ? 0.036 : (formKey === 'kinetic' ? 0.032 : 0.024);
    const surge = surgeAmp * Math.sin(Math.min(1, e * 2.15) * Math.PI);
    const yCenter = yStart + (yEnd - yStart) * Math.min(1.06, e + surge);
    const wScale = rect.width < 460 ? 0.72 : 1.0;

    // Rhythmic bell contraction / flare pulse during the swim cycle
    const pulseRate = formKey === 'ethereal' ? 1.75 : (formKey === 'kinetic' ? 2.35 : 2.05);
    const pulse = 0.86 + 0.24 * Math.sin(e * Math.PI * pulseRate + wave.seed * 0.25);
    const archBloom = Math.min(1, e * 4.2) * (1 - 0.38 * e) * pulse;
    const rel = (u - wave.peakU) * 1.95;
    const dist = Math.min(1.28, Math.abs(rel));
    // Form-specific bell crown curvature: Kinetic sleek aero dome, Concussive heavy lush dome, Ethereal airy bell, Prism crisp facet dome
    const domeExp = formKey === 'kinetic' ? 1.72 : (formKey === 'concussive' ? 1.42 : (formKey === 'ethereal' ? 1.52 : 1.62));
    const bellDome = Math.pow(dist, domeExp) * 0.80 + Math.pow(dist, 3.0) * 0.20;
    const skirtAmp = formKey === 'ethereal' ? 4.4 : (formKey === 'prism' ? 3.2 : (formKey === 'concussive' ? 2.4 : 1.8));
    const skirtFlare = Math.sin(u * Math.PI * 5.0 + nowSec * wave.vibSpeed * 0.55 + wave.seed) * skirtAmp * Math.pow(dist, 1.3);
    const dome = (wave.archDepth * archBloom) * bellDome + (u - 0.5) * wave.tilt * archBloom;

    const sinF = Math.sin(u * Math.PI);
    const vibBloom = 0.18 + 0.82 * Math.min(1, e * 4.6);
    const harmonic = (
      Math.sin(u * Math.PI * wave.chordHarm + wave.seed + nowSec * wave.vibSpeed) * wave.vibAmp +
      Math.cos(u * Math.PI * (wave.chordHarm * 1.65) - wave.seed + nowSec * wave.vibSpeed * 0.85) * (wave.vibAmp * 0.42)
    ) * sinF * vibBloom;
    return yCenter + (dome + harmonic + skirtFlare * vibBloom) * wScale;
  };

  // Combined arched spatial displacement map (seamless multi-wave stacking)
  const updateArchedLensMap = (activeInfos, rect, maxRefract, nowSec) => {
    if (!lensImgData || !lensMapCtx || !lensFeImg || !lensMapCanvas || typeof lensMapCanvas.toDataURL !== 'function') {
      return;
    }
    const rw = Math.max(1, rect.width);
    const rh = Math.max(1, rect.height);
    const data = lensImgData.data;
    const invMax = 1 / Math.max(0.5, maxRefract);

    // Precompute arch Y, slope, and horizontal unfurl mask per column per active wave
    const colCache = activeInfos.map((info) => {
      const ys = new Float32Array(MAP_W);
      const slopes = new Float32Array(MAP_W);
      const xMasks = new Float32Array(MAP_W);
      const span = getWaveSpan(info.wave, info.eBody);
      const locL = span.left - rect.left;
      const locW = Math.max(1, span.width);
      for (let px = 0; px < MAP_W; px++) {
        const xPx = ((px + 0.5) / MAP_W) * rw;
        const rawU = (xPx - locL) / locW;
        const u = Math.max(0, Math.min(1, rawU));
        ys[px] = evalWaveArchLocalY(u, info.eBody, info.wave, nowSec);
        xMasks[px] = (rawU > 0 && rawU < 1) ? Math.pow(Math.sin(rawU * Math.PI), 0.55) : 0;
      }
      const dxPx = rw / MAP_W;
      for (let px = 0; px < MAP_W; px++) {
        const yL = ys[Math.max(0, px - 1)];
        const yR = ys[Math.min(MAP_W - 1, px + 1)];
        slopes[px] = (yR - yL) / (2 * dxPx);
      }
      return { info, ys, slopes, xMasks };
    });

    let idx = 0;
    for (let py = 0; py < MAP_H; py++) {
      const y = ((py + 0.5) / MAP_H) * rh;
      for (let px = 0; px < MAP_W; px++) {
        let sumX = 0;
        let sumY = 0;
        let mask = 0;
        for (let k = 0; k < colCache.length; k++) {
          const { info, ys, slopes, xMasks } = colCache[k];
          const xm = xMasks[px];
          if (xm <= 0.005) continue;
          const wy = ys[px];
          const bw = info.wave.width * 1.12;
          const sd = y - wy;
          if (sd > -bw && sd < bw) {
            const s = sd / bw;
            const bell = 0.5 * (1 + Math.cos(Math.PI * s)) * xm;
            const strength = bell * info.fade * info.wave.refract * invMax;
            const sl = slopes[px];
            const invLen = 1 / Math.hypot(sl, 1);
            sumX += sl * invLen * strength;
            sumY += -invLen * strength;
            mask = Math.max(mask, Math.min(1, Math.pow(bell, 0.55) * 1.15));
          }
        }
        data[idx++] = Math.round(128 + Math.max(-1, Math.min(1, sumX)) * 127);
        data[idx++] = Math.round(128 + Math.max(-1, Math.min(1, sumY)) * 127);
        data[idx++] = Math.round(Math.max(0, Math.min(1, mask)) * 255);
        data[idx++] = 255;
      }
    }

    lensMapCtx.putImageData(lensImgData, 0, 0);
    const dataUrl = lensMapCanvas.toDataURL('image/png');
    lensFeImg.setAttribute('width', String(Math.round(rw)));
    lensFeImg.setAttribute('height', String(Math.round(rh)));
    lensFeImg.setAttribute('href', dataUrl);
    try { lensFeImg.setAttributeNS(XLINK_NS, 'xlink:href', dataUrl); } catch {}

    const shift = Math.max(0, Math.min(0.10, SEND_WAVE_CONFIG.chromaticShift));
    lensDispG.setAttribute('scale', maxRefract.toFixed(2));
    lensDispR.setAttribute('scale', (maxRefract * (1 + shift)).toFixed(2));
    lensDispB.setAttribute('scale', (maxRefract * (1 - shift)).toFixed(2));
  };

  const makeGenreHorizGrad = (leftX, paneW, pal, alphaPeak, shift = 0) => {
    const g = fxCtx.createLinearGradient(leftX, 0, leftX + paneW, 0);
    const cLeft = shift > 0 ? pal.secondary : pal.counter;
    const cRight = shift > 0 ? pal.counter : pal.secondary;
    g.addColorStop(0.00, rgba(cLeft, 0));
    g.addColorStop(0.14, rgba(cLeft, alphaPeak * 0.55));
    g.addColorStop(0.32, rgba(pal.primary, alphaPeak * 0.92));
    g.addColorStop(0.50, rgba(pal.accent, alphaPeak * 1.05));
    g.addColorStop(0.68, rgba(pal.primary, alphaPeak * 0.92));
    g.addColorStop(0.86, rgba(cRight, alphaPeak * 0.55));
    g.addColorStop(1.00, rgba(cRight, 0));
    return g;
  };

  const triggerSendWave = (originEl = null) => {
    if (reduceMotion) return;
    const { paneEl, rect } = getContentPaneTarget();
    const card = document.querySelector('.surface-composer-card') || originEl;
    let boxL = rect.left + rect.width * 0.18;
    let boxR = rect.left + rect.width * 0.82;
    let boxTop = rect.top + rect.height - 24;
    let boxRadius = 16;

    if (card && typeof card.getBoundingClientRect === 'function') {
      const br = card.getBoundingClientRect();
      if (br.width > 40 && br.height > 20) {
        boxL = Math.max(rect.left, br.left);
        boxR = Math.min(rect.left + rect.width, br.right);
        boxTop = br.top + 1;
        try {
          const rVal = parseFloat(window.getComputedStyle(card).borderTopLeftRadius);
          if (Number.isFinite(rVal) && rVal > 0) boxRadius = Math.min(28, rVal);
        } catch {}
      }
    }
    const originX = (boxL + boxR) * 0.5;
    const originY = boxTop;

    const formKey = SEND_WAVE_GENRES[currentForm] ? currentForm : 'prism';
    const genre = SEND_WAVE_GENRES[formKey];
    const baseU = Math.max(0.20, Math.min(0.80, (originX - rect.left) / Math.max(1, rect.width)));
    const peakU = Math.max(0.32, Math.min(0.68, 0.5 + (Math.random() - 0.5) * 0.18));
    const dir = Math.random() > 0.5 ? 1 : -1;
    const dur = Math.max(0.54, Math.min(1.15, (genre.baseDurMs / Math.max(0.5, SEND_WAVE_CONFIG.speedMul)) / 1000));

    // Per-send randomized EQ spectrum heights (unique musical rhythm on each send)
    const eqCount = formKey === 'prism' ? 48 : 36;
    const eqPhase = Math.random() * Math.PI * 2;
    const eqBars = [];
    for (let i = 0; i < eqCount; i++) {
      const u = (i + 0.5) / eqCount;
      const env = Math.pow(Math.sin(u * Math.PI), 0.85);
      const peak = 0.28 + 0.72 * Math.abs(Math.sin(u * 11 + eqPhase) * Math.cos(u * 6.5 - eqPhase * 0.7));
      eqBars.push(env * (0.4 + 0.6 * peak) * (0.7 + Math.random() * 0.5));
    }

    const moteN = Math.max(0, Math.min(20, Math.round(SEND_WAVE_CONFIG.moteCount)));
    const motes = Array.from({ length: moteN }, (_, idx) => ({
      u: 0.14 + Math.random() * 0.72,
      lag: 0.02 + Math.random() * 0.14,
      offsetY: 16 + Math.random() * 78,
      driftX: (Math.random() - 0.5) * 28,
      r: 1.0 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      lifeScale: 0.62 + Math.random() * 0.36,
      colKind: idx % 3
    }));

    // Form-specific trailing veil ribbons (3 tapered 3D-twisting organza ribbons for Ethereal,
    // plus subtle curtain variance for Prism)
    const silkVeils = [
      { u: 0.34 + (Math.random() - 0.5) * 0.05, len: 138 + Math.random() * 26, baseW: 24, amp: 20, freq: 1.45, twist: 1.7, speed: 3.1, phase: Math.random() * Math.PI * 2, colKind: 1 },
      { u: 0.50 + (Math.random() - 0.5) * 0.04, len: 172 + Math.random() * 32, baseW: 30, amp: 24, freq: 1.30, twist: 1.5, speed: 2.7, phase: Math.random() * Math.PI * 2, colKind: 0 },
      { u: 0.66 + (Math.random() - 0.5) * 0.05, len: 132 + Math.random() * 26, baseW: 22, amp: 19, freq: 1.55, twist: 1.8, speed: 3.3, phase: Math.random() * Math.PI * 2, colKind: 2 }
    ];

    if (sendWaves.length >= SEND_WAVE_CONFIG.maxConcurrent) {
      sendWaves[0].elapsed = Math.max(sendWaves[0].elapsed, sendWaves[0].dur * 0.78);
    }

    const localOriginY = Math.min(rect.height - 6, Math.max(40, originY - rect.top));
    sendWaves.push({
      formKey,
      genre,
      paneEl,
      rect,
      boxL,
      boxR,
      boxTop,
      boxRadius,
      originU: baseU,
      peakU,
      localOriginY,
      dir,
      seed: Math.random() * Math.PI * 2,
      archDepth: (formKey === 'kinetic' ? 44 : (formKey === 'concussive' ? 54 : (formKey === 'ethereal' ? 62 : 52))) + Math.random() * 14,
      tilt: dir * (5 + Math.random() * 12),
      chordHarm: formKey === 'kinetic'
        ? (4 + Math.floor(Math.random() * 2))
        : (formKey === 'concussive' ? (2 + Math.random() * 1.2) : (3 + Math.random() * 1.6)),
      vibAmp: formKey === 'concussive' ? 4.2 : (formKey === 'ethereal' ? 4.8 : 2.9),
      vibSpeed: formKey === 'kinetic' ? 5.2 : (formKey === 'ethereal' ? 2.6 : 3.9),
      width: SEND_WAVE_CONFIG.waveWidth * (formKey === 'concussive' ? 1.15 : 1.0),
      refract: SEND_WAVE_CONFIG.refractionScale * genre.refractMul,
      eqBars,
      motes,
      silkVeils,
      elapsed: 0,
      dur,
      bodyLag: SEND_WAVE_CONFIG.bodyPhaseLagMs / 1000,
      wakeLag: SEND_WAVE_CONFIG.wakePhaseLagMs / 1000
    });

    if (paneEl && SEND_WAVE_CONFIG.refractionScale > 0.2 && ensureLensFilter()) {
      if (activeLensTarget !== paneEl) {
        clearLensFilter();
        activeLensTarget = paneEl;
        savedLensTargetFilter = paneEl.style.filter || '';
      }
      paneEl.style.filter = `url(#${LENS_FILTER_ID})`;
    }
  };

  const drawSonaUltAndMarquee = (dt = 0.016) => {
    const fw = window.innerWidth;
    const fh = window.innerHeight;
    fxCtx.clearRect(0, 0, fw, fh);
    if (!sendWaves.length) {
      if (activeLensTarget) clearLensFilter();
      return;
    }

    waveClockSec += dt;
    const nowSec = waveClockSec;
    const isLight = detectLightMode();
    const opMul = Math.max(0.25, Math.min(1.6, SEND_WAVE_CONFIG.opacity));
    const activeLensInfos = [];
    let lensRect = null;
    let maxRefract = 0;

    for (let i = sendWaves.length - 1; i >= 0; i--) {
      const wave = sendWaves[i];
      wave.elapsed += dt;
      const totalLife = wave.dur + wave.wakeLag + 0.072;
      if (wave.elapsed >= totalLife) {
        sendWaves.splice(i, 1);
        continue;
      }

      const pFront = Math.max(0, Math.min(1, wave.elapsed / wave.dur));
      const pBody  = Math.max(0, Math.min(1, (wave.elapsed - wave.bodyLag) / wave.dur));
      const pWake  = Math.max(0, Math.min(1, (wave.elapsed - wave.wakeLag) / wave.dur));

      const eFront = easeWaveLaunch(pFront);
      const eBody  = easeWaveLaunch(pBody);
      const eWake  = easeWaveLaunch(pWake);

      const frontEnv = pFront < 1
        ? Math.sin(Math.min(1, pFront * 22.0) * Math.PI * 0.5) * Math.pow(1 - pFront, 1.16) * opMul
        : 0;
      const bodyEnv  = (wave.elapsed > wave.bodyLag && pBody < 1)
        ? Math.sin(Math.min(1, pBody * 16.0) * Math.PI * 0.5) * Math.pow(1 - pBody, 1.24) * opMul
        : 0;
      const wakeEnv  = (wave.elapsed > wave.wakeLag && pWake < 1)
        ? Math.sin(Math.min(1, pWake * 12.0) * Math.PI * 0.5) * Math.pow(1 - pWake, 1.78) * opMul
        : 0;

      if (bodyEnv > 0.02 && wave.refract > 0.2 && SEND_WAVE_CONFIG.refractionScale > 0.2) {
        const effRefract = wave.refract * Math.min(1.25, bodyEnv / Math.max(0.35, opMul));
        maxRefract = Math.max(maxRefract, effRefract);
        activeLensInfos.push({ wave, eBody, fade: Math.min(1.15, bodyEnv / Math.max(0.35, opMul)) });
        if (!lensRect) lensRect = wave.rect;
      }

      const pal = isLight ? wave.genre.lightPal : wave.genre.darkPal;
      const { rect } = wave;
      const pL = rect.left;
      const pT = rect.top;
      const pW = rect.width;
      const pH = rect.height;
      const steps = 68;

      const buildPts = (e) => {
        const span = getWaveSpan(wave, e);
        const pts = [];
        for (let k = 0; k <= steps; k++) {
          const u = k / steps;
          pts.push([span.left + u * span.width, pT + evalWaveArchLocalY(u, e, wave, nowSec)]);
        }
        return { pts, spanL: span.left, spanW: span.width };
      };

      fxCtx.save();
      // Clip strictly inside the visible message viewport so sidebars & outer frame stay untouched
      fxCtx.beginPath();
      fxCtx.rect(pL, pT, pW, pH);
      fxCtx.clip();

      // ── Launch Anchor: brief composer top-rim release gleam (0..32%) so origin is unmistakably the input box ──
      if (pFront < 0.32 && wave.boxR - wave.boxL > 40) {
        const rimT = pFront / 0.32;
        const rimFade = Math.sin(Math.min(1, rimT * 6.0) * Math.PI * 0.5) * Math.pow(1 - rimT, 1.75) * opMul;
        if (rimFade > 0.012) {
          const bL = wave.boxL;
          const bW = wave.boxR - wave.boxL;
          const bY = wave.boxTop;
          const r = Math.min(wave.boxRadius || 16, bW * 0.12);
          fxCtx.save();
          fxCtx.globalCompositeOperation = isLight ? 'source-over' : 'lighter';
          fxCtx.lineCap = 'round';
          fxCtx.beginPath();
          fxCtx.moveTo(bL + 2, bY + r * 0.72);
          fxCtx.quadraticCurveTo(bL + 2, bY, bL + r, bY);
          fxCtx.lineTo(bL + bW - r, bY);
          fxCtx.quadraticCurveTo(bL + bW - 2, bY, bL + bW - 2, bY + r * 0.72);
          fxCtx.strokeStyle = makeGenreHorizGrad(bL, bW, pal, (isLight ? 0.28 : 0.34) * rimFade, wave.dir);
          fxCtx.lineWidth = 4.6;
          fxCtx.stroke();
          fxCtx.strokeStyle = makeGenreHorizGrad(bL, bW, pal, (isLight ? 0.68 : 0.78) * rimFade, wave.dir);
          fxCtx.lineWidth = 1.4;
          fxCtx.stroke();
          fxCtx.restore();
        }
      }

      // ── Layer 3: Theme-Bespoke Volumetric Optical Trail (4 distinct high-craft signatures) ──
      if (wakeEnv > 0.012) {
        const { pts: ptsWake, spanL: wakeL, spanW: wakeW } = buildPts(eWake);
        const wakeDepth = wave.width * 1.65;
        const midY = ptsWake[steps >> 1][1];
        const bellStretch = 0.58 + 0.56 * Math.sin(Math.min(1, pWake * 1.25) * Math.PI * 0.68);

        // Helper: render a crisp luminous diamond micro-spark (◆) matching DJ Sona's crystal aesthetic
        const drawDiamondGlint = (gx, gy, rx, ry, col, alpha) => {
          const halo = fxCtx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(rx, ry) * 2.1);
          halo.addColorStop(0, rgba(col, alpha * 0.55));
          halo.addColorStop(1, rgba(col, 0));
          fxCtx.fillStyle = halo;
          fxCtx.beginPath();
          fxCtx.arc(gx, gy, Math.max(rx, ry) * 2.1, 0, Math.PI * 2);
          fxCtx.fill();

          fxCtx.beginPath();
          fxCtx.moveTo(gx, gy - ry);
          fxCtx.lineTo(gx + rx, gy);
          fxCtx.lineTo(gx, gy + ry);
          fxCtx.lineTo(gx - rx, gy);
          fxCtx.closePath();
          fxCtx.fillStyle = rgba(isLight ? col : pal.core, Math.min(0.95, alpha * 1.15));
          fxCtx.fill();
        };

        // Helper: render a true closed double-edged variable-width translucent organza silk veil (never a raw line)
        const drawTaperedSilkVeil = (anchorX, anchorY, len, baseW, amp, freq, twist, speed, phase, colMain, colEdge, alphaPeak, pinchX) => {
          const segs = 22;
          const leftEdge = [];
          const rightEdge = [];
          for (let s = 0; s <= segs; s++) {
            const f = s / segs;
            const sway = Math.sin(f * Math.PI * freq - nowSec * speed + phase) * amp * Math.pow(f, 1.12);
            const subSway = Math.cos(f * Math.PI * (freq * 1.8) - nowSec * (speed * 0.7) + wave.seed) * (amp * 0.24) * f;
            const cx = anchorX + pinchX * f * f + sway + subSway;
            const cy = anchorY + len * f;
            // Ribbon twists smoothly in 3D perspective and tapers cleanly to a gossamer point
            const twistFactor = 0.32 + 0.68 * Math.abs(Math.cos(f * Math.PI * twist - nowSec * (speed * 0.55) + phase));
            const taper = Math.pow(1 - f, 1.18) * (0.35 + 0.65 * Math.sin(Math.min(1, f * 3.8) * Math.PI * 0.5));
            const hw = baseW * 0.5 * taper * twistFactor;
            leftEdge.push([cx - hw, cy]);
            rightEdge.push([cx + hw, cy]);
          }
          fxCtx.save();
          fxCtx.globalCompositeOperation = isLight ? 'multiply' : 'screen';
          fxCtx.beginPath();
          fxCtx.moveTo(leftEdge[0][0], leftEdge[0][1]);
          for (let s = 1; s <= segs; s++) fxCtx.lineTo(leftEdge[s][0], leftEdge[s][1]);
          for (let s = segs; s >= 0; s--) fxCtx.lineTo(rightEdge[s][0], rightEdge[s][1]);
          fxCtx.closePath();

          const vg = fxCtx.createLinearGradient(anchorX, anchorY, anchorX + pinchX, anchorY + len);
          vg.addColorStop(0.00, rgba(colMain, alphaPeak * 0.92));
          vg.addColorStop(0.32, rgba(colMain, alphaPeak * 0.64));
          vg.addColorStop(0.72, rgba(colEdge, alphaPeak * 0.24));
          vg.addColorStop(1.00, rgba(colEdge, 0));
          fxCtx.fillStyle = vg;
          fxCtx.fill();

          // Whisper-fine single specular caustic hem along one outer fold of the silk
          fxCtx.globalCompositeOperation = isLight ? 'source-over' : 'lighter';
          fxCtx.beginPath();
          for (let s = 0; s <= segs; s++) {
            if (s === 0) fxCtx.moveTo(leftEdge[s][0], leftEdge[s][1]);
            else fxCtx.lineTo(leftEdge[s][0], leftEdge[s][1]);
          }
          const eg = fxCtx.createLinearGradient(anchorX, anchorY, anchorX + pinchX, anchorY + len);
          eg.addColorStop(0.00, rgba(isLight ? colMain : pal.core, alphaPeak * 1.1));
          eg.addColorStop(0.45, rgba(colEdge, alphaPeak * 0.48));
          eg.addColorStop(1.00, rgba(colEdge, 0));
          fxCtx.strokeStyle = eg;
          fxCtx.lineWidth = 0.72;
          fxCtx.stroke();
          fxCtx.restore();
        };

        if (wave.formKey === 'kinetic') {
          // ── KINETIC: Aerodynamic Hydro-Jet Slipstream Cone + Precision Diamond Glints (◆) ──
          fxCtx.save();
          fxCtx.globalCompositeOperation = isLight ? 'multiply' : 'screen';
          const slipDepth = wakeDepth * 1.28 * bellStretch;
          fxCtx.beginPath();
          for (let k = 0; k <= steps; k++) {
            if (k === 0) fxCtx.moveTo(ptsWake[k][0], ptsWake[k][1]);
            else fxCtx.lineTo(ptsWake[k][0], ptsWake[k][1]);
          }
          for (let k = steps; k >= 0; k--) {
            const u = k / steps;
            // Converges inward into a crisp aerodynamic wake cone behind the jet bell
            const env = Math.pow(Math.sin(u * Math.PI), 1.35);
            const insetX = (u - 0.5) * -wakeW * 0.14 * env;
            fxCtx.lineTo(ptsWake[k][0] + insetX, ptsWake[k][1] + slipDepth * env);
          }
          fxCtx.closePath();
          const sg = fxCtx.createLinearGradient(0, midY - 4, 0, midY + slipDepth);
          const sa = (isLight ? 0.11 : 0.16) * wakeEnv;
          sg.addColorStop(0.00, rgba(pal.accent, sa));
          sg.addColorStop(0.38, rgba(pal.primary, sa * 0.58));
          sg.addColorStop(0.78, rgba(pal.secondary, sa * 0.18));
          sg.addColorStop(1.00, rgba(pal.counter, 0));
          fxCtx.fillStyle = sg;
          fxCtx.fill();

          // Two swept aerodynamic slipstream contours hugging the wake flanks (no vertical spaghetti)
          fxCtx.globalCompositeOperation = isLight ? 'source-over' : 'lighter';
          for (let layer = 0; layer < 2; layer++) {
            const lagF = layer === 0 ? 0.34 : 0.64;
            fxCtx.beginPath();
            for (let k = 4; k <= steps - 4; k++) {
              const u = k / steps;
              const env = Math.pow(Math.sin(u * Math.PI), 1.45);
              const inset = (u - 0.5) * -wakeW * (0.06 + layer * 0.05) * env;
              const x = ptsWake[k][0] + inset;
              const y = ptsWake[k][1] + slipDepth * lagF * env;
              if (k === 4) fxCtx.moveTo(x, y);
              else fxCtx.lineTo(x, y);
            }
            fxCtx.strokeStyle = makeGenreHorizGrad(wakeL, wakeW, pal, (layer === 0 ? 0.30 : 0.16) * wakeEnv, layer === 0 ? wave.dir : -wave.dir);
            fxCtx.lineWidth = layer === 0 ? 0.95 : 0.70;
            fxCtx.stroke();
          }
          fxCtx.restore();

          // Crisp elongated diamond jet glints trailing in the slipstream
          if (wave.motes.length) {
            fxCtx.save();
            fxCtx.globalCompositeOperation = isLight ? 'source-over' : 'lighter';
            const sparkCols = [pal.accent, pal.primary, pal.counter];
            for (let m = 0; m < wave.motes.length; m++) {
              const mt = wave.motes[m];
              const pm = Math.max(0, Math.min(1, (pWake - mt.lag) / Math.max(0.25, mt.lifeScale)));
              if (pm <= 0 || pm >= 1) continue;
              const inward = (mt.u - 0.5) * -42 * pm;
              const mx = wakeL + mt.u * wakeW + inward + mt.driftX * 0.4 * pm;
              const my = pT + evalWaveArchLocalY(mt.u, eWake, wave, nowSec) + mt.offsetY * (0.42 + pm * 1.15);
              const twinkle = 0.52 + 0.48 * Math.sin(nowSec * 12 + mt.phase);
              const ma = Math.sin(pm * Math.PI) * Math.pow(1 - pm, 1.15) * twinkle * (isLight ? 0.48 : 0.78) * opMul;
              if (ma < 0.02) continue;
              const rx = mt.r * 1.45;
              const ry = mt.r * 2.55;
              drawDiamondGlint(mx, my, rx, ry, sparkCols[mt.colKind], ma);
            }
            fxCtx.restore();
          }

        } else if (wave.formKey === 'concussive') {
          // ── CONCUSSIVE: Dual Sub-Bass Propulsion Vortex Echo Arcs + Warm Molten Embers ──
          fxCtx.save();
          const echoSpecs = [
            { lag: 0.048, alpha: 0.22, bandH: wave.width * 0.72, edgeA: 0.34, colA: pal.primary, colB: pal.secondary },
            { lag: 0.105, alpha: 0.13, bandH: wave.width * 0.96, edgeA: 0.18, colA: pal.secondary, colB: pal.counter }
          ];
          for (let ei = 0; ei < echoSpecs.length; ei++) {
            const es = echoSpecs[ei];
            const pEcho = Math.max(0, Math.min(1, (wave.elapsed - wave.wakeLag - es.lag) / wave.dur));
            if (pEcho <= 0.005 || pEcho >= 0.995) continue;
            const eEcho = easeWaveLaunch(pEcho);
            const echoEnv = Math.sin(Math.min(1, pEcho * 10) * Math.PI * 0.5) * Math.pow(1 - pEcho, 1.55) * opMul;
            if (echoEnv < 0.015) continue;

            const { pts: ptsEcho, spanL: echoL, spanW: echoW } = buildPts(eEcho);
            const eMidY = ptsEcho[steps >> 1][1];
            // Soft volumetric echo pressure ribbon
            fxCtx.globalCompositeOperation = isLight ? 'multiply' : 'screen';
            fxCtx.beginPath();
            for (let k = 0; k <= steps; k++) {
              const u = k / steps;
              const t = 0.35 + 0.65 * Math.sin(u * Math.PI);
              const yTop = ptsEcho[k][1] - es.bandH * 0.22 * t;
              if (k === 0) fxCtx.moveTo(ptsEcho[k][0], yTop);
              else fxCtx.lineTo(ptsEcho[k][0], yTop);
            }
            for (let k = steps; k >= 0; k--) {
              const u = k / steps;
              const t = 0.35 + 0.65 * Math.sin(u * Math.PI);
              fxCtx.lineTo(ptsEcho[k][0], ptsEcho[k][1] + es.bandH * 0.92 * t);
            }
            fxCtx.closePath();
            const eg = fxCtx.createLinearGradient(0, eMidY - es.bandH * 0.22, 0, eMidY + es.bandH * 0.95);
            const ea = es.alpha * (isLight ? 0.72 : 1.0) * echoEnv;
            eg.addColorStop(0.00, rgba(pal.accent, 0));
            eg.addColorStop(0.28, rgba(es.colA, ea));
            eg.addColorStop(0.68, rgba(es.colB, ea * 0.45));
            eg.addColorStop(1.00, rgba(es.colB, 0));
            fxCtx.fillStyle = eg;
            fxCtx.fill();

            // Subtle luminous acoustic rim on the echo vortex
            fxCtx.globalCompositeOperation = isLight ? 'source-over' : 'lighter';
            fxCtx.beginPath();
            for (let k = 0; k <= steps; k++) {
              if (k === 0) fxCtx.moveTo(ptsEcho[k][0], ptsEcho[k][1]);
              else fxCtx.lineTo(ptsEcho[k][0], ptsEcho[k][1]);
            }
            fxCtx.strokeStyle = makeGenreHorizGrad(echoL, echoW, pal, es.edgeA * echoEnv, ei === 0 ? 1 : -1);
            fxCtx.lineWidth = ei === 0 ? 1.15 : 0.80;
            fxCtx.stroke();
          }
          fxCtx.restore();

          // Sparse slow-breathing warm molten embers
          if (wave.motes.length) {
            fxCtx.save();
            fxCtx.globalCompositeOperation = isLight ? 'source-over' : 'lighter';
            const sparkCols = [pal.accent, pal.primary, pal.secondary];
            const limit = Math.min(wave.motes.length, 8);
            for (let m = 0; m < limit; m++) {
              const mt = wave.motes[m];
              const pm = Math.max(0, Math.min(1, (pWake - mt.lag) / Math.max(0.28, mt.lifeScale)));
              if (pm <= 0 || pm >= 1) continue;
              const mx = wakeL + mt.u * wakeW + mt.driftX * 0.7 * pm;
              const my = pT + evalWaveArchLocalY(mt.u, eWake, wave, nowSec) + mt.offsetY * (0.55 + pm * 0.95);
              const breathe = 0.55 + 0.45 * Math.sin(nowSec * 6.5 + mt.phase);
              const ma = Math.sin(pm * Math.PI) * Math.pow(1 - pm, 1.2) * breathe * (isLight ? 0.42 : 0.66) * opMul;
              if (ma < 0.02) continue;
              const col = sparkCols[mt.colKind];
              const rad = mt.r * 3.0;
              const mg = fxCtx.createRadialGradient(mx, my, 0, mx, my, rad);
              mg.addColorStop(0.0, rgba(pal.core, ma));
              mg.addColorStop(0.4, rgba(col, ma * 0.58));
              mg.addColorStop(1.0, rgba(col, 0));
              fxCtx.fillStyle = mg;
              fxCtx.beginPath();
              fxCtx.arc(mx, my, rad, 0, Math.PI * 2);
              fxCtx.fill();
            }
            fxCtx.restore();
          }

        } else if (wave.formKey === 'ethereal') {
          // ── ETHEREAL: Celestial Moon-Jelly Organza Silk Veil + 3 Volumetric Twisting Silk Ribbons ──
          fxCtx.save();
          fxCtx.globalCompositeOperation = isLight ? 'multiply' : 'screen';
          fxCtx.beginPath();
          for (let k = 0; k <= steps; k++) {
            if (k === 0) fxCtx.moveTo(ptsWake[k][0], ptsWake[k][1]);
            else fxCtx.lineTo(ptsWake[k][0], ptsWake[k][1]);
          }
          for (let k = steps; k >= 0; k--) {
            const u = k / steps;
            const silkHem = 0.45 + 0.55 * Math.sin(u * Math.PI) + 0.12 * Math.sin(u * Math.PI * 5.0 + nowSec * 3.4 + wave.seed);
            fxCtx.lineTo(ptsWake[k][0], ptsWake[k][1] + wakeDepth * 0.92 * silkHem);
          }
          fxCtx.closePath();
          const wg = fxCtx.createLinearGradient(0, midY - 4, 0, midY + wakeDepth);
          const wa = (isLight ? 0.09 : 0.13) * wakeEnv;
          wg.addColorStop(0.00, rgba(pal.accent, wa));
          wg.addColorStop(0.45, rgba(pal.primary, wa * 0.55));
          wg.addColorStop(1.00, rgba(pal.secondary, 0));
          fxCtx.fillStyle = wg;
          fxCtx.fill();
          fxCtx.restore();

          // 3 broad, gossamer 3D-twisting tapered silk ribbons (true translucent veils, zero thin spaghetti lines)
          const silkCols = [pal.primary, pal.accent, pal.counter];
          const edgeCols = [pal.accent, pal.counter, pal.secondary];
          for (let si = 0; si < wave.silkVeils.length; si++) {
            const sv = wave.silkVeils[si];
            const ax = wakeL + sv.u * wakeW;
            const ay = pT + evalWaveArchLocalY(sv.u, eWake, wave, nowSec) + 2;
            const curLen = sv.len * bellStretch * (0.68 + 0.32 * Math.min(1, pWake * 2.0));
            const pinchX = (sv.u - 0.5) * -36 * (1 - pWake * 0.35);
            const alphaPeak = (si === 1 ? 0.22 : 0.16) * (isLight ? 0.78 : 1.0) * wakeEnv;
            if (alphaPeak > 0.012 && curLen > 12) {
              drawTaperedSilkVeil(
                ax, ay, curLen, sv.baseW, sv.amp, sv.freq, sv.twist, sv.speed, sv.phase,
                silkCols[sv.colKind], edgeCols[sv.colKind], alphaPeak, pinchX
              );
            }
          }

          // Whisper-soft moonlight mist pearls floating among the silk veils
          if (wave.motes.length) {
            fxCtx.save();
            fxCtx.globalCompositeOperation = isLight ? 'source-over' : 'lighter';
            const sparkCols = [pal.accent, pal.primary, pal.counter];
            for (let m = 0; m < wave.motes.length; m++) {
              const mt = wave.motes[m];
              const pm = Math.max(0, Math.min(1, (pWake - mt.lag) / Math.max(0.28, mt.lifeScale)));
              if (pm <= 0 || pm >= 1) continue;
              const mx = wakeL + mt.u * wakeW + Math.sin(nowSec * 3.4 + mt.phase) * 12 * pm;
              const my = pT + evalWaveArchLocalY(mt.u, eWake, wave, nowSec) + mt.offsetY * (0.5 + pm * 1.15);
              const twinkle = 0.48 + 0.52 * Math.sin(nowSec * 7.5 + mt.phase);
              const ma = Math.sin(pm * Math.PI) * Math.pow(1 - pm, 1.25) * twinkle * (isLight ? 0.36 : 0.62) * opMul;
              if (ma < 0.018) continue;
              const col = sparkCols[mt.colKind];
              const rad = mt.r * 2.8;
              const mg = fxCtx.createRadialGradient(mx, my, 0, mx, my, rad);
              mg.addColorStop(0.0, rgba(pal.core, ma));
              mg.addColorStop(0.45, rgba(col, ma * 0.48));
              mg.addColorStop(1.0, rgba(col, 0));
              fxCtx.fillStyle = mg;
              fxCtx.beginPath();
              fxCtx.arc(mx, my, rad, 0, Math.PI * 2);
              fxCtx.fill();
            }
            fxCtx.restore();
          }

        } else {
          // ── PRISM: Soft Optical Caustic Dispersion Curtain + Crystalline Prism Star-Glints ──
          fxCtx.save();
          fxCtx.globalCompositeOperation = isLight ? 'multiply' : 'screen';
          const colCount = 30;
          const colW = Math.max(6, (wakeW / colCount) * 1.35);
          const prismCols = [pal.accent, pal.primary, pal.secondary, pal.counter];
          for (let ci = 1; ci < colCount; ci++) {
            const u = ci / colCount;
            const envX = Math.pow(Math.sin(u * Math.PI), 1.15);
            if (envX < 0.06) continue;
            const rx = wakeL + u * wakeW;
            const ry = pT + evalWaveArchLocalY(u, eWake, wave, nowSec);
            const fold = 0.55 + 0.45 * Math.sin(u * Math.PI * 4.2 + nowSec * 3.8 + wave.seed);
            const dropH = (44 + wakeDepth * 1.15 * envX * fold) * bellStretch;
            const col = prismCols[ci % prismCols.length];
            const ca = (isLight ? 0.075 : 0.115) * wakeEnv * envX * (0.65 + 0.35 * fold);
            if (ca < 0.008) continue;
            const cg = fxCtx.createLinearGradient(0, ry - 2, 0, ry + dropH);
            cg.addColorStop(0.00, rgba(col, ca));
            cg.addColorStop(0.38, rgba(col, ca * 0.58));
            cg.addColorStop(0.78, rgba(pal.secondary, ca * 0.16));
            cg.addColorStop(1.00, rgba(pal.counter, 0));
            fxCtx.fillStyle = cg;
            fxCtx.fillRect(rx - colW * 0.5, ry, colW, dropH);
          }
          fxCtx.restore();

          // Sparse crystalline prism diamond glints shimmering inside the caustic curtain
          if (wave.motes.length) {
            fxCtx.save();
            fxCtx.globalCompositeOperation = isLight ? 'source-over' : 'lighter';
            const sparkCols = [pal.accent, pal.primary, pal.counter];
            for (let m = 0; m < wave.motes.length; m++) {
              const mt = wave.motes[m];
              const pm = Math.max(0, Math.min(1, (pWake - mt.lag) / Math.max(0.25, mt.lifeScale)));
              if (pm <= 0 || pm >= 1) continue;
              const mx = wakeL + mt.u * wakeW + mt.driftX * 0.5 * pm;
              const my = pT + evalWaveArchLocalY(mt.u, eWake, wave, nowSec) + mt.offsetY * (0.45 + pm * 1.1);
              const twinkle = 0.45 + 0.55 * Math.sin(nowSec * 11 + mt.phase);
              const ma = Math.sin(pm * Math.PI) * Math.pow(1 - pm, 1.18) * twinkle * (isLight ? 0.46 : 0.76) * opMul;
              if (ma < 0.02) continue;
              drawDiamondGlint(mx, my, mt.r * 1.55, mt.r * 2.75, sparkCols[mt.colKind], ma);
            }
            fxCtx.restore();
          }
        }
      }

      // ── Layer 2: DJ Sona Genre-Specific Acoustic Body ──
      if (bodyEnv > 0.012) {
        const { pts: ptsBody, spanL: bodyL, spanW: bodyW } = buildPts(eBody);
        const halfB = wave.width * 0.66;
        const midY = ptsBody[steps >> 1][1];

        fxCtx.save();
        fxCtx.beginPath();
        for (let k = 0; k <= steps; k++) {
          const u = k / steps;
          const t = 0.45 + 0.55 * Math.sin(u * Math.PI);
          const yTop = ptsBody[k][1] - halfB * 0.36 * t;
          if (k === 0) fxCtx.moveTo(ptsBody[k][0], yTop);
          else fxCtx.lineTo(ptsBody[k][0], yTop);
        }
        for (let k = steps; k >= 0; k--) {
          const u = k / steps;
          const t = 0.45 + 0.55 * Math.sin(u * Math.PI);
          fxCtx.lineTo(ptsBody[k][0], ptsBody[k][1] + halfB * 1.15 * t);
        }
        fxCtx.closePath();

        fxCtx.save();
        fxCtx.clip();
        fxCtx.globalCompositeOperation = isLight ? 'multiply' : 'screen';
        const ba = (isLight ? 0.16 : 0.22) * bodyEnv;
        const vg = fxCtx.createLinearGradient(0, midY - halfB * 0.4, 0, midY + halfB * 1.2);
        vg.addColorStop(0.00, rgba(pal.accent, 0));
        vg.addColorStop(0.24, rgba(pal.primary, ba * 0.96));
        vg.addColorStop(0.58, rgba(pal.secondary, ba * 0.64));
        vg.addColorStop(1.00, rgba(pal.counter, 0));
        fxCtx.fillStyle = vg;
        fxCtx.fillRect(pL, pT, pW, pH);
        fxCtx.fillStyle = makeGenreHorizGrad(bodyL, bodyW, pal, (isLight ? 0.12 : 0.18) * bodyEnv, wave.dir);
        fxCtx.fillRect(pL, pT, pW, pH);
        fxCtx.restore();

        // Genre-specific DJ Sona acoustic geometry
        fxCtx.globalCompositeOperation = isLight ? 'source-over' : 'lighter';

        if (wave.formKey === 'kinetic') {
          // Kinetic (Electro House): crisp micro-EQ crest ticks + agile counter-string
          const n = wave.eqBars.length;
          for (let b = 1; b < n - 1; b++) {
            const u = (b + 0.5) / n;
            const bx = bodyL + u * bodyW;
            const by = pT + evalWaveArchLocalY(u, eBody, wave, nowSec);
            const pulse = 0.55 + 0.45 * Math.sin(u * 22 - nowSec * 14 + wave.seed);
            const barH = (5 + wave.eqBars[b] * 18 * pulse) * Math.sin(u * Math.PI);
            if (barH < 2.2) continue;
            const col = b % 4 === 0 ? pal.accent : pal.primary;
            const tg = fxCtx.createLinearGradient(0, by - barH * 0.55, 0, by + barH * 0.75);
            const ta = (isLight ? 0.42 : 0.52) * bodyEnv;
            tg.addColorStop(0, rgba(col, 0));
            tg.addColorStop(0.45, rgba(col, ta));
            tg.addColorStop(1, rgba(pal.secondary, 0));
            fxCtx.fillStyle = tg;
            fxCtx.fillRect(bx - 1.0, by - barH * 0.55, 2.0, barH * 1.3);
          }
          fxCtx.beginPath();
          for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            const osc = Math.sin(u * Math.PI * 10 - nowSec * 16 + wave.seed) * 2.4 * Math.sin(u * Math.PI);
            const x = ptsBody[k][0];
            const y = ptsBody[k][1] + 7 + osc;
            if (k === 0) fxCtx.moveTo(x, y);
            else fxCtx.lineTo(x, y);
          }
          fxCtx.strokeStyle = makeGenreHorizGrad(bodyL, bodyW, pal, (isLight ? 0.34 : 0.44) * bodyEnv, -wave.dir);
          fxCtx.lineWidth = 1.1;
          fxCtx.stroke();

        } else if (wave.formKey === 'concussive') {
          // Concussive (Sub-Bass): twin vibrating bassline oscilloscope waveforms
          for (let sIdx = 0; sIdx < 2; sIdx++) {
            fxCtx.beginPath();
            for (let k = 0; k <= steps; k++) {
              const u = k / steps;
              const envX = Math.pow(Math.sin(u * Math.PI), 1.2);
              const bassWave = (
                Math.sin(u * Math.PI * (sIdx === 0 ? 7.5 : 5.2) + nowSec * (sIdx === 0 ? 11 : -8.5) + wave.seed) * 0.65 +
                Math.sin(u * Math.PI * 15 - nowSec * 15 + sIdx) * 0.35
              ) * (sIdx === 0 ? 9.5 : 6.5) * envX * (1 - pBody * 0.45);
              const x = ptsBody[k][0];
              const y = ptsBody[k][1] + (sIdx === 0 ? 4 : 13) + bassWave;
              if (k === 0) fxCtx.moveTo(x, y);
              else fxCtx.lineTo(x, y);
            }
            fxCtx.strokeStyle = sIdx === 0
              ? makeGenreHorizGrad(bodyL, bodyW, pal, (isLight ? 0.48 : 0.56) * bodyEnv, 1)
              : rgba(pal.secondary, (isLight ? 0.30 : 0.38) * bodyEnv);
            fxCtx.lineWidth = sIdx === 0 ? 1.8 : 1.25;
            fxCtx.stroke();
          }

        } else if (wave.formKey === 'ethereal') {
          // Ethereal (Ambient Trance): 3-strand braided Ethwahl harp-synth harmonic chords
          const strands = [
            { freq: 3.2, sp: 3.6,  amp: 8.5,  yOff: 2,  col: pal.accent,  lw: 1.25, a: 0.52 },
            { freq: 4.4, sp: -2.8, amp: 6.5,  yOff: 8,  col: pal.primary, lw: 1.15, a: 0.46 },
            { freq: 2.5, sp: 2.2,  amp: 10.5, yOff: 14, col: pal.counter, lw: 1.00, a: 0.38 }
          ];
          for (let s = 0; s < strands.length; s++) {
            const st = strands[s];
            fxCtx.beginPath();
            for (let k = 0; k <= steps; k++) {
              const u = k / steps;
              const envX = Math.pow(Math.sin(u * Math.PI), 1.45);
              const dy = Math.sin(u * Math.PI * st.freq + nowSec * st.sp + wave.seed) * st.amp * envX;
              const x = ptsBody[k][0];
              const y = ptsBody[k][1] + st.yOff + dy;
              if (k === 0) fxCtx.moveTo(x, y);
              else fxCtx.lineTo(x, y);
            }
            const sg = fxCtx.createLinearGradient(bodyL, 0, bodyL + bodyW, 0);
            const sa = st.a * (isLight ? 0.85 : 1.0) * bodyEnv;
            sg.addColorStop(0.00, rgba(st.col, 0));
            sg.addColorStop(0.20, rgba(st.col, sa * 0.65));
            sg.addColorStop(0.50, rgba(isLight ? st.col : pal.core, sa));
            sg.addColorStop(0.80, rgba(st.col, sa * 0.65));
            sg.addColorStop(1.00, rgba(st.col, 0));
            fxCtx.strokeStyle = sg;
            fxCtx.lineWidth = st.lw;
            fxCtx.stroke();
          }

        } else {
          // Prism (Remix Festival): dancing vertical luminous light-curtain equalizer filaments + cyan/rose synth chords
          const n = wave.eqBars.length;
          for (let b = 1; b < n - 1; b++) {
            const u = (b + 0.5) / n;
            const bx = bodyL + u * bodyW;
            const by = pT + evalWaveArchLocalY(u, eBody, wave, nowSec);
            const fold = 0.45 + 0.55 * Math.sin(u * Math.PI * 4.5 + nowSec * 4.2 + wave.seed);
            const filH = (12 + wave.eqBars[b] * 34 * fold) * Math.sin(u * Math.PI);
            if (filH < 4) continue;
            const col = b % 3 === 0 ? pal.accent : (b % 3 === 1 ? pal.primary : pal.secondary);
            const fg = fxCtx.createLinearGradient(0, by - filH * 0.35, 0, by + filH * 0.85);
            const fa = (isLight ? 0.34 : 0.48) * bodyEnv * fold;
            fg.addColorStop(0.00, rgba(col, 0));
            fg.addColorStop(0.32, rgba(col, fa));
            fg.addColorStop(0.62, rgba(isLight ? col : pal.core, fa * 0.85));
            fg.addColorStop(1.00, rgba(pal.counter, 0));
            fxCtx.fillStyle = fg;
            fxCtx.fillRect(bx - 1.05, by - filH * 0.35, 2.1, filH * 1.2);
          }
          for (let s = 0; s < 2; s++) {
            fxCtx.beginPath();
            for (let k = 0; k <= steps; k++) {
              const u = k / steps;
              const envX = Math.pow(Math.sin(u * Math.PI), 1.25);
              const dy = Math.sin(u * Math.PI * (s === 0 ? 6 : 8.5) + nowSec * (s === 0 ? 6.5 : -5.5) + wave.seed) * 4.2 * envX;
              const x = ptsBody[k][0];
              const y = ptsBody[k][1] + (s === 0 ? -2.2 : 6.5) + dy;
              if (k === 0) fxCtx.moveTo(x, y);
              else fxCtx.lineTo(x, y);
            }
            const col = s === 0 ? pal.accent : pal.primary;
            const sg = fxCtx.createLinearGradient(bodyL, 0, bodyL + bodyW, 0);
            const sa = (isLight ? 0.34 : 0.44) * bodyEnv;
            sg.addColorStop(0, rgba(col, 0));
            sg.addColorStop(0.22, rgba(col, sa * 0.75));
            sg.addColorStop(0.50, rgba(col, sa));
            sg.addColorStop(0.78, rgba(col, sa * 0.75));
            sg.addColorStop(1, rgba(col, 0));
            fxCtx.strokeStyle = sg;
            fxCtx.lineWidth = s === 0 ? 1.35 : 1.15;
            fxCtx.stroke();
          }
        }
        fxCtx.restore();
      }

      // ── Layer 1: Leading Hairline Crescendo Crest (1.3px + flowing acoustic glints, 0ms) ──
      if (frontEnv > 0.012) {
        const { pts: ptsFront, spanL: frontL, spanW: frontW } = buildPts(eFront);
        fxCtx.save();
        fxCtx.globalCompositeOperation = isLight ? 'source-over' : 'lighter';
        fxCtx.lineCap = 'round';

        fxCtx.beginPath();
        for (let k = 0; k <= steps; k++) {
          if (k === 0) fxCtx.moveTo(ptsFront[k][0], ptsFront[k][1]);
          else fxCtx.lineTo(ptsFront[k][0], ptsFront[k][1]);
        }
        fxCtx.strokeStyle = makeGenreHorizGrad(frontL, frontW, pal, (isLight ? 0.26 : 0.28) * frontEnv, wave.dir);
        fxCtx.lineWidth = 4.4;
        fxCtx.stroke();

        const glint1 = Math.max(0.18, Math.min(0.82, wave.peakU + Math.sin(pFront * 4.0 + wave.seed) * 0.24));
        const glint2 = Math.max(0.18, Math.min(0.82, (1 - wave.peakU) - Math.cos(pFront * 3.1 - wave.seed) * 0.20));
        const ea = (isLight ? 0.76 : 0.78) * frontEnv;
        const edgeG = fxCtx.createLinearGradient(frontL, 0, frontL + frontW, 0);
        const stops = [
          [0.00, pal.secondary, 0],
          [0.14, pal.secondary, ea * 0.45],
          [0.34, pal.primary, ea * 0.88],
          [glint1, pal.core, Math.min(0.95, ea * 1.20)],
          [glint2, pal.accent, Math.min(0.92, ea * 1.02)],
          [0.66, pal.primary, ea * 0.88],
          [0.86, pal.counter, ea * 0.45],
          [1.00, pal.counter, 0]
        ].sort((a, b) => a[0] - b[0]);
        for (let s = 0; s < stops.length; s++) {
          edgeG.addColorStop(stops[s][0], rgba(stops[s][1], stops[s][2]));
        }
        fxCtx.strokeStyle = edgeG;
        fxCtx.lineWidth = 1.3;
        fxCtx.stroke();
        fxCtx.restore();
      }

      fxCtx.restore(); // end pane clip
    }

    if (activeLensInfos.length && activeLensTarget && lensRect && maxRefract >= 0.25) {
      updateArchedLensMap(activeLensInfos, lensRect, maxRefract, nowSec);
    } else if (activeLensTarget) {
      clearLensFilter();
    }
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
      html .surface-composer {
        background: transparent !important;
        background-color: transparent !important;
        border: none !important;
        box-shadow: none !important;
      }
      html .surface-composer-card {
        border-radius: ${cfg.ui.compRadius} !important;
        background: ${cfg.ui.compSurface} !important;
        border: 1px solid ${cfg.compBorder} !important;
        backdrop-filter: ${cfg.ui.compBlur} !important;
        -webkit-backdrop-filter: ${cfg.ui.compBlur} !important;
      }
      html .surface-composer-card:focus-within {
        background: ${cfg.ui.compSurfaceFocus} !important;
        border-color: ${cfg.compBorderFocus} !important;
      }
      html .surface-composer-card [data-testid="send-button"],
      html .surface-composer-card [data-testid="input-cancel-button"],
      html .surface-composer-card [data-testid="stop-button"] {
        border-radius: 999px !important;
      }
      /* Keep inner model-selector-panel transparent so the single outer .agy-overlay provides true Gaussian blur with zero double-box nesting */
      html [data-testid="model-selector-panel"] {
        background: transparent !important;
        background-color: transparent !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        border: none !important;
        outline: none !important;
        box-shadow: none !important;
        padding: 4px !important;
        box-sizing: border-box !important;
      }
      html [data-testid="model-selector-panel"] :is(.border, .border-t, .border-b, [class*="border-"]):not(.agy-overlay):not([role="menu"]) {
        border-color: transparent !important;
        box-shadow: none !important;
      }
      html [data-testid="model-selector-panel"] > [role="separator"],
      html [data-testid="model-selector-panel"] [role="separator"] {
        margin: 6px 6px !important;
        height: 1px !important;
        background: rgba(255, 255, 255, 0.07) !important;
      }
      html [data-testid="model-selector-panel"] :is(.agy-overlay-item, [role="menuitem"]) {
        padding: 7px 11px !important;
        margin: 2px 0 !important;
        border: none !important;
        border-radius: 11px !important;
        min-height: 34px !important;
        gap: 8px !important;
        background-color: transparent !important;
        transition: background 180ms ease !important;
      }
      html [data-testid="model-selector-panel"] :is(.agy-overlay-item, [role="menuitem"]):hover,
      html [data-testid="model-selector-panel"] :is(.agy-overlay-item, [role="menuitem"])[data-highlighted],
      html [data-testid="model-selector-panel"] :is(.agy-overlay-item, [role="menuitem"])[aria-selected="true"] {
        background: rgba(${cfg.c1.join(',')}, 0.16) !important;
      }
    `;
    syncGlassState();
    resize();
    syncEmptyStageLayout();
    applyComposerInline();
  };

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
    backdropFilter: 'blur(14px) saturate(160%)',
    WebkitBackdropFilter: 'blur(14px) saturate(160%)',
    transition: 'border-radius 520ms cubic-bezier(0.22,1,0.36,1), background 680ms cubic-bezier(0.22,1,0.36,1), border-color 560ms cubic-bezier(0.22,1,0.36,1), box-shadow 560ms cubic-bezier(0.22,1,0.36,1), opacity 220ms ease, transform 220ms ease',
    opacity: '0',
    transform: 'translateY(8px)'
  });
  let hudOpen = false;
  document.body.appendChild(hud);

  const readLiveMetrics = () => {
    const nativeModel = (document.querySelector('[data-testid="model-selector-trigger-label"]')?.textContent || '').trim();
    const out = {
      hasTelemetry: false,
      pct: 0,
      tok: '—',
      model: nativeModel || 'DJ Sona Deck',
      tps: '—',
      ttft: '—',
      cache: '—',
      cacheAvg: '',
      fivePct: 0,
      fiveEta: '—',
      weekPct: 0,
      weekEta: '—',
      status: ''
    };
    const host = document.querySelector('#ag-prism-pulse-bar, [data-ag-prism-pulse-bar]');
    const sr = host && host.shadowRoot;
    if (!sr) return out;
    out.hasTelemetry = true;
    const txt = (sel) => (sr.querySelector(sel)?.textContent || '').trim();
    const rawPct = txt('.pvl-pct') || txt('[class*="context-percent"]');
    const pm = rawPct.match(/(\d+(?:\.\d+)?)/);
    if (pm) out.pct = Math.max(0, Math.min(100, Number(pm[1])));
    out.tok = txt('.pvl-tok') || '—';
    out.model = txt('.pvl-mtxt') || txt('.pvl-model') || out.model;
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
    const ui = cfg.ui;
    const c1 = cfg.c1.join(',');
    const c2 = cfg.c2.join(',');
    const c3 = cfg.c3.join(',');
    const m = readLiveMetrics();
    const R = 31;
    const C = 2 * Math.PI * R;
    const dash = ((m.pct / 100) * C).toFixed(2);
    const isRun = dock.dataset.running === 'true';

    hud.style.borderRadius = ui.hudRadius;
    hud.style.background = ui.hudBg;
    hud.style.border = 'none';
    hud.style.boxShadow = ui.hudShadow;

    // Form-tailored SVG ring accents (restrained, tactile per theme)
    let ringDefs = `
      <linearGradient id="smRingG" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="rgb(${c2})"/>
        <stop offset="100%" stop-color="rgb(${c1})"/>
      </linearGradient>
    `;
    let ringStrokeW = '5.2';
    let ringExtra = '';
    if (ui.ringStyle === 'precision') {
      ringStrokeW = '4.8';
      ringExtra = `<circle cx="38" cy="38" r="36" fill="none" stroke="rgba(${c1},0.26)" stroke-width="1" stroke-dasharray="1.8 5.2"/>`;
    } else if (ui.ringStyle === 'analog') {
      ringStrokeW = '6.2';
      ringExtra = `<circle cx="38" cy="38" r="24.5" fill="none" stroke="rgba(${c3},0.22)" stroke-width="1"/>`;
    } else if (ui.ringStyle === 'halo') {
      ringStrokeW = '4.0';
      ringExtra = `<circle cx="38" cy="38" r="35.5" fill="none" stroke="rgba(${c3},0.22)" stroke-width="0.9"/>`;
    } else if (ui.ringStyle === 'prism') {
      ringStrokeW = '5.0';
      ringDefs = `
        <linearGradient id="smRingG" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="rgb(${c2})"/>
          <stop offset="55%" stop-color="rgb(${c1})"/>
          <stop offset="100%" stop-color="rgb(${c3})"/>
        </linearGradient>
      `;
      ringExtra = `<ellipse cx="38" cy="38" rx="35" ry="31" fill="none" stroke="rgba(${c3},0.18)" stroke-width="0.9" transform="rotate(-18 38 38)"/>`;
    }

    const renderQuotaBar = (pct) => `
      <div style="position:relative;height:${ui.barHeight};border-radius:${ui.barRadius};background:rgba(${c1},0.12);overflow:hidden;">
        <div style="height:100%;width:${Math.min(100, pct)}%;border-radius:${ui.barRadius};background:${ui.barGrad};box-shadow:0 0 10px rgba(${c1},0.38);transition:width 360ms ease;"></div>
        ${ui.barMask ? `<div style="position:absolute;inset:0;background:${ui.barMask};pointer-events:none;"></div>` : ''}
      </div>
    `;

    const isMono = ui.ringStyle === 'precision';
    const titleFont = isMono ? 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' : 'inherit';

    hud.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div style="display:flex;align-items:center;gap:9px;">
          <div style="display:inline-flex;align-items:flex-end;gap:2px;height:14px;">
            <span style="width:2.5px;height:${isRun ? '12px' : '6px'};border-radius:${isMono ? '1px' : '2px'};background:rgb(${c1});transition:height 300ms;${isRun ? 'animation:smDjBeat 1.1s ease-in-out infinite;' : ''}"></span>
            <span style="width:2.5px;height:${isRun ? '14px' : '11px'};border-radius:${isMono ? '1px' : '2px'};background:rgb(${c2});transition:height 300ms;${isRun ? 'animation:smDjBeat 0.85s ease-in-out infinite -0.2s;' : ''}"></span>
            <span style="width:2.5px;height:${isRun ? '9px' : '7px'};border-radius:${isMono ? '1px' : '2px'};background:rgb(${c3});transition:height 300ms;${isRun ? 'animation:smDjBeat 1.3s ease-in-out infinite -0.4s;' : ''}"></span>
          </div>
          <div>
            <div style="font-size:11.5px;font-weight:600;letter-spacing:${isMono ? '0.08em' : '0.05em'};font-family:${titleFont};color:#f4f8ff;">${ui.tag}</div>
            <div style="font-size:10px;color:rgba(218,230,248,0.62);">${m.model}</div>
          </div>
        </div>
        <button type="button" data-hud-close style="border:none;background:rgba(255,255,255,0.07);color:#d8e6f8;border-radius:${ui.closeRadius};padding:3px 10px;font-size:10.5px;cursor:pointer;">收起</button>
      </div>

      ${m.hasTelemetry ? `
      <div style="display:flex;align-items:center;gap:16px;padding:12px 14px;border-radius:${ui.cardRadius};background:${ui.hudCardBg};border:none;">
        <div style="position:relative;width:76px;height:76px;flex-shrink:0;">
          <svg viewBox="0 0 76 76" style="width:100%;height:100%;transform:rotate(-90deg);">
            <defs>${ringDefs}</defs>
            ${ringExtra}
            <circle cx="38" cy="38" r="${R}" fill="none" stroke="rgba(${c1},0.14)" stroke-width="${ringStrokeW}"/>
            <circle cx="38" cy="38" r="${R}" fill="none" stroke="url(#smRingG)" stroke-width="${ringStrokeW}" stroke-linecap="${isMono ? 'butt' : 'round'}"
              stroke-dasharray="${dash} ${C.toFixed(2)}" style="filter:drop-shadow(0 0 5px rgba(${c1},0.48));"/>
          </svg>
          <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;">
            <div style="font-size:16.5px;font-weight:700;font-family:${titleFont};font-variant-numeric:tabular-nums;color:#f6faff;line-height:1;">${m.pct}%</div>
            <div style="font-size:9px;color:rgba(218,230,248,0.68);margin-top:2px;">上下文</div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;flex:1;min-width:0;">
          <div style="display:flex;justify-content:space-between;align-items:baseline;">
            <span style="font-size:11px;color:rgba(218,230,248,0.72);">容量</span>
            <span style="font-size:12px;font-weight:600;font-family:${titleFont};font-variant-numeric:tabular-nums;">${m.tok}</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:baseline;">
            <span style="font-size:11px;color:rgba(218,230,248,0.72);">速率</span>
            <span style="font-size:12px;font-weight:600;font-family:${titleFont};font-variant-numeric:tabular-nums;color:rgb(${c1});">${m.tps}</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:baseline;">
            <span style="font-size:11px;color:rgba(218,230,248,0.72);">首字 / 缓存</span>
            <span style="font-size:11.5px;font-family:${titleFont};font-variant-numeric:tabular-nums;">${m.ttft} · ${m.cache}</span>
          </div>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:9px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:10.5px;font-weight:600;letter-spacing:0.06em;font-family:${titleFont};color:rgba(230,240,255,0.86);">QUOTA DECK</span>
          ${m.status ? `<span style="font-size:10px;padding:1px 8px;border-radius:${ui.closeRadius};border:1px solid rgba(${c2},0.35);background:rgba(${c2},0.12);color:#f4f8ff;">${m.status}</span>` : ''}
        </div>
        <div style="display:flex;flex-direction:column;gap:4px;">
          <div style="display:flex;justify-content:space-between;font-size:10.5px;color:rgba(218,230,248,0.76);font-variant-numeric:tabular-nums;">
            <span>5h 窗口</span><span style="font-family:${titleFont};">${m.fivePct}% · ${m.fiveEta}</span>
          </div>
          ${renderQuotaBar(m.fivePct)}
        </div>
        <div style="display:flex;flex-direction:column;gap:4px;">
          <div style="display:flex;justify-content:space-between;font-size:10.5px;color:rgba(218,230,248,0.76);font-variant-numeric:tabular-nums;">
            <span>周额度</span><span style="font-family:${titleFont};">${m.weekPct}% · ${m.weekEta}</span>
          </div>
          ${renderQuotaBar(m.weekPct)}
        </div>
      </div>
      ` : ''}

      <div style="display:flex;flex-direction:column;gap:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.06);">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:10.5px;font-weight:600;letter-spacing:0.05em;font-family:${titleFont};color:rgba(230,240,255,0.84);">MIX GAIN · 律动增益</span>
          <span style="font-size:10px;color:rgb(${c1});font-weight:500;">${INTENSITY_PRESETS[currentIntensity].label}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
          ${INTENSITY_ORDER.map((lvlKey) => {
            const p = INTENSITY_PRESETS[lvlKey];
            const active = lvlKey === currentIntensity;
            return `<button type="button" data-hud-intensity="${lvlKey}" style="border:none;background:${active ? ui.activeBtnBg : 'rgba(255,255,255,0.05)'};color:${active ? '#f6faff' : 'rgba(218,230,248,0.72)'};border-radius:${ui.btnRadius};padding:5px 4px;font-size:10.5px;font-weight:${active ? '600' : '500'};cursor:pointer;transition:all 200ms ease;">${p.label}</button>`;
          }).join('')}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.06);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <button type="button" data-wave-tuner-toggle style="display:inline-flex;align-items:center;gap:4px;border:none;background:transparent;padding:0;font-size:10.5px;font-weight:600;letter-spacing:0.05em;font-family:${titleFont};color:rgba(230,240,255,0.84);cursor:pointer;">
            <span>SEND WAVE · 声波调参</span>
            <span style="font-size:9px;opacity:0.72;">${waveTunerOpen ? '▾' : '▸'}</span>
          </button>
          <div style="display:inline-flex;align-items:center;gap:5px;">
            <button type="button" data-wave-preview style="border:none;background:${ui.activeBtnBg};color:#f4f8ff;border-radius:${ui.closeRadius};padding:2px 9px;font-size:10px;cursor:pointer;">试发</button>
            ${waveTunerOpen ? `<button type="button" data-wave-reset style="border:none;background:rgba(255,255,255,0.06);color:rgba(218,230,248,0.78);border-radius:${ui.closeRadius};padding:2px 8px;font-size:10px;cursor:pointer;">重置</button>` : ''}
          </div>
        </div>
        ${waveTunerOpen ? `
          <div style="display:flex;flex-direction:column;gap:7px;padding:9px 11px;border-radius:${ui.cardRadius};background:rgba(255,255,255,0.035);border:none;">
            <label style="display:flex;flex-direction:column;gap:2px;font-size:10.5px;">
              <div style="display:flex;justify-content:space-between;color:rgba(218,230,248,0.78);">
                <span>速度倍率</span>
                <span data-wv-val="speedMul" style="font-family:${titleFont};font-variant-numeric:tabular-nums;color:rgb(${c1});">${SEND_WAVE_CONFIG.speedMul.toFixed(2)}×</span>
              </div>
              <input data-wv-inp="speedMul" type="range" min="0.80" max="1.25" step="0.05" value="${SEND_WAVE_CONFIG.speedMul.toFixed(2)}" style="width:100%;height:14px;accent-color:rgb(${c1});cursor:pointer;margin:0;" />
            </label>
            <label style="display:flex;flex-direction:column;gap:2px;font-size:10.5px;">
              <div style="display:flex;justify-content:space-between;color:rgba(218,230,248,0.78);">
                <span>波体宽度</span>
                <span data-wv-val="waveWidth" style="font-family:${titleFont};font-variant-numeric:tabular-nums;color:rgb(${c1});">${Math.round(SEND_WAVE_CONFIG.waveWidth)}px</span>
              </div>
              <input data-wv-inp="waveWidth" type="range" min="28" max="80" step="2" value="${Math.round(SEND_WAVE_CONFIG.waveWidth)}" style="width:100%;height:14px;accent-color:rgb(${c1});cursor:pointer;margin:0;" />
            </label>
            <label style="display:flex;flex-direction:column;gap:2px;font-size:10.5px;">
              <div style="display:flex;justify-content:space-between;color:rgba(218,230,248,0.78);">
                <span>空间折射强度</span>
                <span data-wv-val="refractionScale" style="font-family:${titleFont};font-variant-numeric:tabular-nums;color:rgb(${c1});">${Math.round(SEND_WAVE_CONFIG.refractionScale)}px</span>
              </div>
              <input data-wv-inp="refractionScale" type="range" min="0" max="24" step="1" value="${Math.round(SEND_WAVE_CONFIG.refractionScale)}" style="width:100%;height:14px;accent-color:rgb(${c1});cursor:pointer;margin:0;" />
            </label>
            <label style="display:flex;flex-direction:column;gap:2px;font-size:10.5px;">
              <div style="display:flex;justify-content:space-between;color:rgba(218,230,248,0.78);">
                <span>整体存在感</span>
                <span data-wv-val="opacity" style="font-family:${titleFont};font-variant-numeric:tabular-nums;color:rgb(${c1});">${Math.round(SEND_WAVE_CONFIG.opacity * 100)}%</span>
              </div>
              <input data-wv-inp="opacity" type="range" min="45" max="150" step="5" value="${Math.round(SEND_WAVE_CONFIG.opacity * 100)}" style="width:100%;height:14px;accent-color:rgb(${c1});cursor:pointer;margin:0;" />
            </label>
          </div>
        ` : ''}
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

    const tunerToggle = hud.querySelector('[data-wave-tuner-toggle]');
    if (tunerToggle) {
      tunerToggle.addEventListener('click', () => {
        waveTunerOpen = !waveTunerOpen;
        renderHud();
      });
    }
    const previewBtn = hud.querySelector('[data-wave-preview]');
    if (previewBtn) {
      previewBtn.addEventListener('click', () => {
        triggerSendWave();
      });
    }
    const resetBtn = hud.querySelector('[data-wave-reset]');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        resetSendWaveConfig();
        renderHud();
        triggerSendWave();
      });
    }
    hud.querySelectorAll('[data-wv-inp]').forEach((inp) => {
      const key = inp.getAttribute('data-wv-inp');
      const readout = hud.querySelector(`[data-wv-val="${key}"]`);
      inp.addEventListener('pointerdown', () => { isTuningDrag = true; });
      const endDrag = () => { isTuningDrag = false; };
      inp.addEventListener('pointerup', endDrag);
      inp.addEventListener('pointercancel', endDrag);
      inp.addEventListener('blur', endDrag);
      inp.addEventListener('input', () => {
        const raw = Number(inp.value);
        if (key === 'speedMul') {
          applySendWavePatch({ speedMul: raw });
          if (readout) readout.textContent = `${SEND_WAVE_CONFIG.speedMul.toFixed(2)}×`;
        } else if (key === 'waveWidth') {
          applySendWavePatch({ waveWidth: raw });
          if (readout) readout.textContent = `${Math.round(SEND_WAVE_CONFIG.waveWidth)}px`;
        } else if (key === 'refractionScale') {
          applySendWavePatch({ refractionScale: raw });
          if (readout) readout.textContent = `${Math.round(SEND_WAVE_CONFIG.refractionScale)}px`;
        } else if (key === 'opacity') {
          applySendWavePatch({ opacity: raw / 100 });
          if (readout) readout.textContent = `${Math.round(SEND_WAVE_CONFIG.opacity * 100)}%`;
        }
      });
      inp.addEventListener('change', () => {
        isTuningDrag = false;
        triggerSendWave();
      });
    });
  };

  let waveTunerOpen = true;
  let isTuningDrag = false;

  const setHudOpen = (open) => {
    hudOpen = !!open;
    if (hudOpen) {
      hud.style.maxHeight = 'calc(100vh - 72px)';
      hud.style.overflowY = 'auto';
      renderHud();
      hud.style.display = 'flex';
      requestAnimationFrame(() => {
        hud.style.opacity = '1';
        hud.style.transform = 'translateY(0)';
      });
    } else {
      isTuningDrag = false;
      hud.style.opacity = '0';
      hud.style.transform = 'translateY(8px)';
      setTimeout(() => { if (!hudOpen) hud.style.display = 'none'; }, 220);
    }
  };

  const hudTimer = setInterval(() => {
    if (!hudOpen || destroyed || isTuningDrag) return;
    if (document.activeElement && hud.contains && hud.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') {
      return;
    }
    renderHud();
  }, 2500);
  const paintPulseShadow = () => { if (hudOpen && !isTuningDrag) renderHud(); };

  const setIntensityLevel = (lvl) => {
    if (!INTENSITY_PRESETS[lvl]) return;
    currentIntensity = lvl;
    try { localStorage.setItem(INTENSITY_KEY, lvl); } catch {}
    paintDock(true);
    syncGlassState();
  };

  const paintDock = (skipThemeRewrite = false) => {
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
      intBtn.title = `律动增益：${preset.label}（点击切换：低频 / 均衡 / 满载）`;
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
    if (!skipThemeRewrite) paintComposerTheme();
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
  let dispParticleColors = FORMS[currentForm].particleColors.map((c) => [...c]);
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
  let thinkScanPhase = 0;
  let thinkRippleCooldown = 0.45;
  let thinkRippleStep = 0;
  let flowPhase = 0;
  let lastFrameTs = 0;
  let prismTime = 0;
  let prismBeatPhase = 0;
  let prismLastBeat = -1;
  let prismBeatRaw = 0;
  let prismBeatSmooth = 0;
  let dispStageHues = [...FORMS[currentForm].stageHues];
  let dispStageRanges = [...FORMS[currentForm].stageRanges];
  let dispBeamHues = [...FORMS[currentForm].beamHues];
  let dispMoteHues = [...FORMS[currentForm].moteHues];
  const prismRipples = [];    // { u, age, power, hueShift }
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
                 document.querySelector('[data-main-content-body]') ||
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
    // Continuously integrate phase (accelerates smoothly while AI is thinking — never jumps!)
    prismTime += dt * dispInt.speedScale * (1 + thinkBlend * 0.38);
    const ts = prismTime;

    // Continuous smooth BPM rhythm engine (boosted gently by typing/thinking)
    const activeBpm = dispInt.bpm + thinkBlend * 12;
    prismBeatPhase += dt * (activeBpm / 60);
    const beatIdx = Math.floor(prismBeatPhase);
    if (beatIdx !== prismLastBeat) {
      prismLastBeat = beatIdx;
      prismBeatRaw = 1.0;
    }
    prismBeatRaw *= Math.pow(0.075, dt);
    prismBeatSmooth += (prismBeatRaw - prismBeatSmooth) * (1 - Math.pow(0.001, dt));
    const beat = Math.min(1.25, prismBeatSmooth + e * 0.55 + thinkBlend * 0.32);

    // Thinking resonance: smooth dual traveling light crests + periodic gentle outward ripples
    if (thinkBlend > 0.01 && !reduceMotion) {
      thinkScanPhase += dt * (0.72 + dispInt.speedScale * 0.45);
    }
    if (thinkBlend > 0.35 && dispInt.curtainAlpha > 0.05 && !reduceMotion) {
      thinkRippleCooldown -= dt;
      if (thinkRippleCooldown <= 0) {
        const anchors = [0.50, 0.34, 0.66, 0.44, 0.56];
        const anchorU = anchors[thinkRippleStep % anchors.length];
        thinkRippleStep++;
        thinkRippleCooldown = 1.25 + (thinkRippleStep % 3) * 0.18;
        prismRipples.push({
          u: anchorU,
          age: 0,
          power: (0.48 + dispInt.beatAmp * 0.24) * thinkBlend,
          hueShift: thinkRippleStep % 2 === 0 ? 1 : -1
        });
        if (prismRipples.length > 6) prismRipples.shift();
      }
    } else {
      thinkRippleCooldown = Math.min(thinkRippleCooldown, 0.35);
    }
    const scanU1 = 0.5 + 0.36 * Math.sin(thinkScanPhase);
    const scanU2 = 0.5 - 0.32 * Math.cos(thinkScanPhase * 0.76 + 0.95);

    // Advance interactive/keystroke & thinking ripples
    for (let i = prismRipples.length - 1; i >= 0; i--) {
      prismRipples[i].age += dt * (0.78 + dispInt.speedScale * 0.25);
      if (prismRipples[i].age > 1.25) prismRipples.splice(i, 1);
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
        const hue = i % 2 === 0 ? dispBeamHues[0] : dispBeamHues[1];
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
        hueBase: dispStageHues[0], hueRange: dispStageRanges[0],
        alphaScale: 0.30,
        satMul: 0.90,
        lightOff: -5,
        foldFreq: 2.9
      },
      {
        baseY: stageH * 0.38,
        ampY: stageH * 0.15,
        baseSpan: stageH * 0.45,
        freq1: 6.5, speed1: -0.84,
        freq2: 12.8, speed2: 1.16,
        hueBase: dispStageHues[1], hueRange: dispStageRanges[1],
        alphaScale: 0.45,
        satMul: 0.96,
        lightOff: 0,
        foldFreq: 4.1
      },
      {
        baseY: stageH * 0.41,
        ampY: stageH * 0.10,
        baseSpan: stageH * 0.28,
        freq1: 8.8, speed1: 1.06,
        freq2: 16.4, speed2: -1.52,
        hueBase: dispStageHues[2], hueRange: dispStageRanges[2],
        alphaScale: 0.25,
        satMul: 0.72,
        lightOff: 8,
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

        const radialWave = Math.sin(distC * 9.2 - prismBeatPhase * 2.7);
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

        // Smooth dual traveling thinking-resonance crests gliding across the vertical curtains
        let thinkBoost = 0;
        let thinkHue = 0;
        if (thinkBlend > 0.02) {
          const g1 = Math.exp(-Math.pow((u - scanU1) / 0.13, 2));
          const g2 = Math.exp(-Math.pow((u - scanU2) / 0.15, 2)) * 0.72;
          const scanEnv = Math.min(1.15, g1 + g2) * thinkBlend;
          thinkBoost = scanEnv * (0.44 + c * 0.10);
          thinkHue = (g1 - g2) * 18 * thinkBlend;
        }

        const foldWave =
          0.54 +
          0.46 * Math.sin(u * Math.PI * cur.foldFreq + ts * cur.speed1 * 0.6 + c * 1.5) *
          Math.cos(u * Math.PI * (cur.foldFreq * 0.62) - ts * 0.38);
        const foldHighlight = Math.pow(Math.max(0.1, foldWave), 1.45);

        const waveY =
          Math.sin(u * cur.freq1 + ts * cur.speed1) * cur.ampY * 0.65 +
          Math.cos(u * cur.freq2 + ts * cur.speed2) * cur.ampY * 0.35 +
          Math.sin(distC * 4.6 - ts * 1.6) * (5 + beat * 10 * dispInt.beatAmp) -
          thinkBoost * 16;

        const centerArch = -Math.exp(-Math.pow((u - 0.5) / 0.24, 2)) * (stageH * 0.06 + beat * 8 * dispInt.beatAmp);
        const cy = cur.baseY + waveY + centerArch;
        const span = cur.baseSpan * (0.58 + foldHighlight * 0.52 + beatBoost * 0.24 + rippleBoost * 0.34 + thinkBoost * 0.32);
        const yTop = cy - span * 0.56;
        const yBot = cy + span * 0.44;

        const hue = cur.hueBase + Math.sin(u * 4.6 - ts * 0.62 + c) * cur.hueRange + rippleHue + thinkHue;
        const intensity = Math.min(0.80,
          blend *
          edgeFade *
          cur.alphaScale *
          dispInt.curtainAlpha *
          (0.34 + foldHighlight * 0.78 + beatBoost * 0.32 + rippleBoost * 0.55 + thinkBoost * 0.48)
        );
        if (intensity < 0.008) continue;

        const g = ctx.createLinearGradient(0, yTop, 0, yBot);
        const sMul = cur.satMul;
        const lOff = cur.lightOff;
        g.addColorStop(0, prismHsla(hue - 14, 76 * sMul, 48 + lOff, 0));
        g.addColorStop(0.26, prismHsla(hue - 5, 82 * sMul, 54 + lOff, intensity * 0.44));
        g.addColorStop(0.52, prismHsla(hue + 5, 86 * sMul, 64 + lOff + beat * 5 * dispInt.beatAmp, intensity * 0.90));
        g.addColorStop(0.68, prismHsla(hue + 8, 80 * sMul, 72 + lOff, intensity * (0.45 + foldHighlight * 0.32)));
        g.addColorStop(0.86, prismHsla(hue - 10, 74 * sMul, 46 + lOff, intensity * 0.26));
        g.addColorStop(1, prismHsla(hue - 18, 70 * sMul, 40 + lOff, 0));

        ctx.fillStyle = g;
        ctx.fillRect(x - barW * 0.5, yTop, barW, yBot - yTop);

        if (foldHighlight > 0.62 || rippleBoost > 0.20 || thinkBoost > 0.22) {
          const coreAlpha = Math.min(0.58, intensity * dispInt.coreFilament * (0.55 + beat * 0.25 + rippleBoost * 0.35 + thinkBoost * 0.42));
          ctx.fillStyle = prismHsla(hue + 12, 74, 84, coreAlpha);
          ctx.fillRect(x - 0.45, cy - span * 0.22, 0.9, span * 0.42);
        }
      }
    }

    // 3. Rising ambient prism dust motes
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
        const hue = p.kind === 'cyan' ? dispMoteHues[0] : (p.kind === 'rose' ? dispMoteHues[1] : dispMoteHues[2]);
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

  // Pre-allocated bottom ambient wave sparks (zero per-frame allocations)
  // Pre-allocated compact 3D perspective diamond particle ribbon & cached sprites (zero per-frame GC)
  const PW_ROWS = 14;
  const PW_COLS = 58;
  const PW_COUNT = PW_ROWS * PW_COLS;
  const pwU = new Float32Array(PW_COUNT);
  const pwRz = new Float32Array(PW_COUNT);
  const pwSize = new Float32Array(PW_COUNT);
  const pwPhase = new Float32Array(PW_COUNT);
  const pwColorOff = new Float32Array(PW_COUNT);
  for (let r = 0; r < PW_ROWS; r++) {
    const rzBase = r / (PW_ROWS - 1);
    const stagger = (r % 2) * 0.5;
    for (let c = 0; c < PW_COLS; c++) {
      const idx = r * PW_COLS + c;
      const uRaw = (c + 0.5 + stagger + (Math.random() - 0.5) * 0.18) / PW_COLS;
      pwU[idx] = Math.max(0.01, Math.min(0.99, uRaw));
      pwRz[idx] = Math.max(0, Math.min(1, rzBase + (Math.random() - 0.5) * 0.018));
      pwSize[idx] = 0.78 + Math.random() * 0.44;
      pwPhase[idx] = Math.random() * Math.PI * 2;
      pwColorOff[idx] = (Math.random() - 0.5) * 0.28;
    }
  }

  const PW_SPRITE_SZ = 28;
  const pwSprites = [0, 1, 2, 3, 4].map(() => {
    const cv = document.createElement('canvas');
    cv.width = PW_SPRITE_SZ;
    cv.height = PW_SPRITE_SZ;
    return { cv, ctx: cv.getContext('2d'), rgb: [-99, -99, -99] };
  });
  const traceDiamond = (c, cx, cy, rx, ry) => {
    c.beginPath();
    c.moveTo(cx, cy - ry);
    c.lineTo(cx + rx, cy);
    c.lineTo(cx, cy + ry);
    c.lineTo(cx - rx, cy);
    c.closePath();
  };
  const syncParticleSprite = (slot, rgb) => {
    const r0 = Math.round(rgb[0]);
    const g0 = Math.round(rgb[1]);
    const b0 = Math.round(rgb[2]);
    const dr = Math.abs(r0 - slot.rgb[0]) + Math.abs(g0 - slot.rgb[1]) + Math.abs(b0 - slot.rgb[2]);
    if (dr < 3) return;
    slot.rgb[0] = r0;
    slot.rgb[1] = g0;
    slot.rgb[2] = b0;
    const sctx = slot.ctx;
    const half = PW_SPRITE_SZ * 0.5;
    sctx.clearRect(0, 0, PW_SPRITE_SZ, PW_SPRITE_SZ);
    const core = [
      Math.min(255, Math.round(r0 + (255 - r0) * 0.62)),
      Math.min(255, Math.round(g0 + (255 - g0) * 0.62)),
      Math.min(255, Math.round(b0 + (255 - b0) * 0.62))
    ];
    // Soft diamond ambient bloom behind the crisp facet core
    const g = sctx.createRadialGradient(half, half, 0, half, half, half * 0.92);
    g.addColorStop(0.00, `rgba(${r0},${g0},${b0},0.46)`);
    g.addColorStop(0.42, `rgba(${r0},${g0},${b0},0.20)`);
    g.addColorStop(1.00, `rgba(${r0},${g0},${b0},0)`);
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, PW_SPRITE_SZ, PW_SPRITE_SZ);
    // Outer tinted diamond facet
    traceDiamond(sctx, half, half, half * 0.54, half * 0.68);
    sctx.fillStyle = `rgba(${r0},${g0},${b0},0.72)`;
    sctx.fill();
    // Crisp luminous inner diamond core
    traceDiamond(sctx, half, half, half * 0.30, half * 0.40);
    sctx.fillStyle = `rgba(${core[0]},${core[1]},${core[2]},0.98)`;
    sctx.fill();
  };

  let bottomWavePhase = 0;
  const bottomSparks = Array.from({ length: 18 }, (_, idx) => ({
    u: 0.14 + (idx / 17) * 0.72 + (Math.random() - 0.5) * 0.04,
    yNorm: Math.random(),
    speed: 0.10 + Math.random() * 0.15,
    drift: (Math.random() - 0.5) * 0.018,
    r: 2.2 + Math.random() * 2.4,
    phase: Math.random() * Math.PI * 2,
    kind: idx % 5
  }));

  // Clean-room standalone DJ Sona Compact Bottom Diamond Particle Ribbon (single RAF, zero extra canvas)
  const drawBottomAuraWave = (dt, e, pane, colA, colB, colC, auraScale) => {
    const { paneL, paneW } = pane;
    if (paneW < 120 || h < 200) return;

    const activity = Math.min(1.45, e * 1.05 + thinkBlend * 0.90);
    // Compact static band height hugging the composer bottom edge so typing never shifts a boundary line
    const auraH = Math.min(126, Math.max(92, h * 0.135));
    const cx = paneL + paneW * 0.5;
    const gearGain = Math.min(1.25, 0.72 + auraScale * 0.34);

    // Continuously integrate particle wave phase so speed transitions stay silky-smooth
    if (!reduceMotion) {
      bottomWavePhase += dt * (0.90 + e * 1.25 + thinkBlend * 0.92);
    }
    const wp = bottomWavePhase;

    // Sync 5-tone form-specific particle palette (preserving each form's identity while blending soft thinking iridescence)
    const thinkTint = thinkBlend * 0.28;
    const p0 = dispParticleColors[0];
    const p1 = dispParticleColors[1];
    const p2 = thinkTint > 0.01 ? lerpRgb(dispParticleColors[2], colA, thinkTint) : dispParticleColors[2];
    const p3 = thinkTint > 0.01 ? lerpRgb(dispParticleColors[3], colB, thinkTint) : dispParticleColors[3];
    const p4 = dispParticleColors[4];
    syncParticleSprite(pwSprites[0], p0);
    syncParticleSprite(pwSprites[1], p1);
    syncParticleSprite(pwSprites[2], p2);
    syncParticleSprite(pwSprites[3], p3);
    syncParticleSprite(pwSprites[4], p4);

    ctx.save();
    // Clip horizontally to the conversation pane only (full height) so radial glows & particles NEVER hit a horizontal cut line!
    ctx.beginPath();
    ctx.rect(paneL, 0, paneW, h);
    ctx.clip();

    // 1. Subtle multi-tone atmospheric horizon mist beneath the compact ribbon (fills full gradient radius to 0 alpha)
    ctx.globalCompositeOperation = 'screen';
    const mistGain = (0.44 + activity * 0.38) * gearGain;
    const sway1 = Math.sin(flowPhase * 0.40) * paneW * 0.07;
    const sway2 = Math.cos(flowPhase * 0.32 + 1.1) * paneW * 0.08;
    const mistColA = [Math.round(p1[0]), Math.round(p1[1]), Math.round(p1[2])];
    const mistColB = [Math.round(p3[0]), Math.round(p3[1]), Math.round(p3[2])];
    const radA = Math.min(230, Math.max(paneW * 0.22, 165));
    const gxA = cx - paneW * 0.13 + sway1;
    const gyA = h + 28;
    const gA = ctx.createRadialGradient(gxA, gyA, 0, gxA, gyA, radA);
    gA.addColorStop(0.00, rgba(mistColA, Math.min(0.20, 0.105 * mistGain)));
    gA.addColorStop(0.45, rgba(mistColA, Math.min(0.08, 0.040 * mistGain)));
    gA.addColorStop(0.78, rgba(mistColA, Math.min(0.025, 0.012 * mistGain)));
    gA.addColorStop(1.00, rgba(mistColA, 0));
    ctx.fillStyle = gA;
    ctx.fillRect(paneL, Math.max(0, gyA - radA - 4), paneW, radA + 8);

    const radB = Math.min(215, Math.max(paneW * 0.20, 155));
    const gxB = cx + paneW * 0.14 + sway2;
    const gyB = h + 32;
    const gB = ctx.createRadialGradient(gxB, gyB, 0, gxB, gyB, radB);
    gB.addColorStop(0.00, rgba(mistColB, Math.min(0.18, 0.092 * mistGain)));
    gB.addColorStop(0.48, rgba(mistColB, Math.min(0.07, 0.034 * mistGain)));
    gB.addColorStop(0.80, rgba(mistColB, Math.min(0.02, 0.010 * mistGain)));
    gB.addColorStop(1.00, rgba(mistColB, 0));
    ctx.fillStyle = gB;
    ctx.fillRect(paneL, Math.max(0, gyB - radB - 4), paneW, radB + 8);

    // 2. Compact 3D Perspective Diamond Particle Wave Ribbon (14 depth rows × 58 columns, 5-tone woven flow)
    ctx.globalCompositeOperation = 'lighter';
    const baseAmp = (6.5 + activity * 11.5) * Math.min(1.22, 0.78 + auraScale * 0.28);
    const alphaGain = (0.72 + activity * 0.30) * gearGain;
    const rippleMix = 0.26 + e * 0.85 + thinkBlend * 0.55;

    for (let i = 0; i < PW_COUNT; i++) {
      const u = pwU[i];
      const rz = pwRz[i];
      const edgeX = Math.pow(Math.sin(u * Math.PI), 0.90);
      if (edgeX < 0.04) continue;

      const persp = 1 / (1 + rz * 1.15);
      const sx = cx + (u - 0.5) * paneW * (0.44 + 0.58 * persp);

      // Multi-harmonic 3D traveling wave + center-outward typing/thinking ripple
      const distC = Math.abs(u - 0.5);
      const w1 = Math.sin(u * 9.2 + rz * 4.8 - wp * 1.32);
      const w2 = Math.cos(u * 15.0 - rz * 5.6 + wp * 0.94) * 0.48;
      const w3 = Math.sin(distC * 15.5 + rz * 3.1 - wp * 2.25) * rippleMix;
      const waveVal = (w1 + w2 + w3) / (1.48 + rippleMix * 0.65);

      const baseY = h - 5 - Math.pow(rz, 0.88) * (auraH * 0.92);
      const lift = waveVal * baseAmp * (0.38 + 0.62 * persp) * edgeX;
      const sy = baseY - lift;

      const crest = Math.max(0, Math.min(1, waveVal * 0.52 + 0.5));
      // Smooth zero-to-zero depth feathering so the far horizon melts seamlessly with no visible line
      const depthFade = Math.pow(Math.sin(Math.min(1, rz * 0.96 + 0.04) * Math.PI), 0.62) * Math.pow(1 - rz, 1.25);
      const shimmer = 0.72 + 0.28 * Math.sin(wp * 2.6 + pwPhase[i]);
      const a = Math.min(0.95, edgeX * depthFade * (0.28 + crest * 0.68) * shimmer * alphaGain);
      if (a < 0.015) continue;

      const rad = (2.6 + persp * 3.0) * pwSize[i] * (0.76 + crest * 0.42 + activity * 0.10);
      // Organic 5-tone iridescent weave: peak crests glint in slot 4, wave body flows smoothly across slots 0..3
      let colSlot;
      if (crest > 0.78 && shimmer > 0.76) {
        colSlot = pwSprites[4];
      } else {
        const band = u * 2.2 + rz * 1.35 + waveVal * 0.42 + Math.sin(u * 5.0 - wp * 0.40 + rz * 2.2) * 0.34 + pwColorOff[i];
        const frac = ((band % 1) + 1) % 1;
        colSlot = pwSprites[frac < 0.24 ? 0 : (frac < 0.54 ? 1 : (frac < 0.80 ? 2 : 3))];
      }

      ctx.globalAlpha = a;
      ctx.drawImage(colSlot.cv, sx - rad, sy - rad, rad * 2, rad * 2);
    }

    // 3. Sparse luminous micro-embers lifting gently off the wave crests
    if (!reduceMotion) {
      const sparkAlphaBase = Math.min(0.92, (0.28 + activity * 0.50) * gearGain);
      if (sparkAlphaBase > 0.04) {
        for (let i = 0; i < bottomSparks.length; i++) {
          const sp = bottomSparks[i];
          sp.yNorm += sp.speed * dt * (0.58 + activity * 1.15);
          sp.u += (sp.drift + Math.sin(flowPhase * 1.15 + sp.phase) * 0.007) * dt;
          if (sp.yNorm > 1) {
            sp.yNorm = 0;
            sp.u = 0.14 + Math.random() * 0.72;
          }
          if (sp.u < 0.06) sp.u = 0.94;
          if (sp.u > 0.94) sp.u = 0.06;

          const sx = paneL + sp.u * paneW;
          const sy = h - 10 - sp.yNorm * (auraH * 0.96);
          const envY = Math.sin(sp.yNorm * Math.PI) * Math.pow(1 - sp.yNorm, 0.65);
          const envX = Math.sin(sp.u * Math.PI);
          const twinkle = 0.45 + 0.55 * Math.sin(flowPhase * 4.2 + sp.phase);
          const a = Math.min(0.92, envY * envX * twinkle * sparkAlphaBase);
          if (a < 0.02) continue;

          const rad = sp.r * (0.82 + activity * 0.22);
          ctx.globalAlpha = a;
          ctx.drawImage(pwSprites[sp.kind].cv, sx - rad, sy - rad, rad * 2, rad * 2);
        }
      }
    }

    ctx.globalAlpha = 1;
    ctx.restore();
  };

  const drawBackground = (t, e) => {
    if (isPrismReadingActive() !== lastPrismGlass) syncGlassState();
    if (window.innerWidth !== w || window.innerHeight !== h) resize();
    ctx.clearRect(0, 0, w, h);
    const cfg = FORMS[currentForm];
    const isThinking = detectThinkingState();
    thinkBlend += ((isThinking ? 1 : 0) - thinkBlend) * 0.028;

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
    dispParticleColors = dispParticleColors.map((c, idx) => lerpRgbFloat(c, cfg.particleColors[idx], fadeK));
    dispHue = lerpHue(dispHue, cfg.baseHue, fadeK);
    for (let i = 0; i < 3; i++) {
      dispStageHues[i] = lerpHue(dispStageHues[i], cfg.stageHues[i], fadeK);
      dispStageRanges[i] += (cfg.stageRanges[i] - dispStageRanges[i]) * fadeK;
      dispMoteHues[i] = lerpHue(dispMoteHues[i], cfg.moteHues[i], fadeK);
    }
    for (let i = 0; i < 2; i++) {
      dispBeamHues[i] = lerpHue(dispBeamHues[i], cfg.beamHues[i], fadeK);
    }

    const targetInt = INTENSITY_PRESETS[currentIntensity];
    const intLerp = Math.min(1, dt * 2.8);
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

    // Render unified 3-layer vertical wave curtains & stage motes across ALL 4 forms when gear > 1 (smoothly fading to 0 in Focus gear)
    if (dispInt.curtainAlpha > 0.012 || dispInt.particleAlpha > 0.012 || dispInt.beamAlpha > 0.012) {
      drawPrismStage(dt, t, e, 1, pane);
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

    // Render standalone DJ Sona Bottom Ambient Aura Wave (typing + thinking reactive)
    drawBottomAuraWave(dt, e, pane, colA, colB, colC, auraScale);

    ctx.restore();

    // Blit the conversation slice into convCanvas (z-index: -5, strictly behind composer & frosted text cards)
    // and clear that rect from bgCanvas so top titlebar & sidebar keep their seamless ambient tint!
    const conv = syncConvCanvas();
    if (conv && cw > 0 && ch > 0) {
      const cr = conv.getBoundingClientRect();
      const sx = Math.max(0, Math.round(cr.left * dpr));
      const sy = Math.max(0, Math.round(cr.top * dpr));
      const sw = Math.min(bgCanvas.width - sx, Math.round(cw * dpr));
      const sh = Math.min(bgCanvas.height - sy, Math.round(ch * dpr));
      convCtx.clearRect(0, 0, cw, ch);
      if (sw > 0 && sh > 0) {
        convCtx.drawImage(bgCanvas, sx, sy, sw, sh, 0, 0, sw / dpr, sh / dpr);
      }
      ctx.clearRect(cr.left, cr.top, cw, ch);
    }
  };

  let lastRunningState = '';
  const syncRunningDockState = () => {
    const isRunning = detectThinkingState();
    syncThinkingVisuals(isRunning);
    const rStr = String(isRunning);
    if (rStr !== lastRunningState) {
      lastRunningState = rStr;
      dock.dataset.running = rStr;
    }
  };

  let prevTickTs = 0;
  const tick = (ts) => {
    if (destroyed) return;
    rafId = requestAnimationFrame(tick);
    if (document.hidden) return;

    const cfg = FORMS[currentForm];
    const t = ts * 0.001;
    const frameDt = prevTickTs ? Math.min(0.05, Math.max(0.001, t - prevTickTs)) : 0.016;
    prevTickTs = t;

    // 1. Per-form physics response (Kinetic agile / Concussive bassy / Ethereal floaty / Prism elastic)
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
    syncRunningDockState();
    if (!reduceMotion) {
      drawSonaUltAndMarquee(frameDt);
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
    if (dispInt.curtainAlpha > 0.05 && !reduceMotion) {
      prismRipples.push({
        u: isSend ? 0.5 : (0.28 + Math.random() * 0.44),
        age: 0,
        power: (isSend ? 0.92 : 0.48) * (0.55 + dispInt.beatAmp * 0.55),
        hueShift: Math.random() > 0.5 ? 1 : -1
      });
      if (prismRipples.length > 6) prismRipples.shift();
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

  const onInput = (e) => {
    if (isInputTarget(e.target)) {
      triggerTyping();
      if (lastEmptyStageActive && !moRafId) moRafId = requestAnimationFrame(runCoalescedDomSync);
    }
  };
  const onKeyDown = (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (!isInputTarget(e.target)) return;
    if (e.key === 'Enter' && !e.shiftKey) {
      lastAt = performance.now();
      impulse(0.14, 0.4, true);
      triggerSendWave();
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
      triggerSendWave(btn);
      playFormChime(currentForm, true);
    }
  };
  document.addEventListener('pointerdown', onSendClick, { passive: true, capture: true });
  document.addEventListener('focusin', applyComposerInline, { passive: true, capture: true });
  document.addEventListener('focusout', onFocusOut, { passive: true, capture: true });
  const applyModelPopupGlass = () => {
    document.querySelectorAll('[data-testid="model-selector-panel"]').forEach((el) => {
      ['background', 'backdrop-filter', '-webkit-backdrop-filter', 'border', 'outline', 'border-radius', 'padding', 'box-shadow'].forEach((k) => el.style.removeProperty(k));
    });
  };

  // Coalesced DOM observer (runs at most once per animation frame; no characterData churn during token streaming)
  let moRafId = 0;
  const runCoalescedDomSync = () => {
    moRafId = 0;
    if (destroyed) return;
    if (isPrismReadingActive() !== lastPrismGlass) syncGlassState();
    else syncPrismReadingCards();
    syncEmptyStageLayout();
    const card = document.querySelector('.surface-composer-card');
    if (card && card.style.borderRadius !== FORMS[currentForm].ui.compRadius) applyComposerInline();
    applyModelPopupGlass();
  };
  const mo = new MutationObserver(() => {
    if (!moRafId) moRafId = requestAnimationFrame(runCoalescedDomSync);
  });
  mo.observe(document.documentElement, { childList: true, subtree: true });

  const onResizeAll = () => { resize(); resizeFx(); syncEmptyStageLayout(); };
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
    triggerSendWave(originEl) {
      triggerSendWave(originEl || null);
    },
    setSendWaveConfig(patch) {
      const next = applySendWavePatch(patch, true);
      if (hudOpen && !isTuningDrag) renderHud();
      return next;
    },
    resetSendWaveConfig() {
      const next = resetSendWaveConfig();
      if (hudOpen && !isTuningDrag) renderHud();
      return next;
    },
    getSendWaveConfig() {
      return { ...SEND_WAVE_CONFIG };
    },
    getState() {
      return { form: currentForm, intensity: currentIntensity, soundOn, sendWaveConfig: { ...SEND_WAVE_CONFIG } };
    },
    destroy() {
      destroyed = true;
      clearInterval(hudTimer);
      if (rafId) cancelAnimationFrame(rafId);
      if (moRafId) cancelAnimationFrame(moRafId);
      mo.disconnect();
      window.removeEventListener('resize', onResizeAll);
      document.removeEventListener('input', onInput, { capture: true });
      document.removeEventListener('keydown', onKeyDown, { capture: true });
      document.removeEventListener('pointerdown', onSendClick, { capture: true });
      document.removeEventListener('focusin', applyComposerInline, { capture: true });
      document.removeEventListener('focusout', onFocusOut, { capture: true });
      resetEmptyDockState(false);
      document.querySelectorAll('.surface-composer-card').forEach((card) => {
        ['border-radius', 'background', 'border', 'backdrop-filter', '-webkit-backdrop-filter', 'box-shadow', 'transition'].forEach((k) => card.style.removeProperty(k));
      });
      sendWaves.length = 0;
      clearLensFilter();
      if (lensSvg) { lensSvg.remove(); lensSvg = null; }
      document.querySelectorAll('[data-sm-prism-card]').forEach((el) => delete el.dataset.smPrismCard);
      document.querySelectorAll('[data-sm-prism-detail]').forEach((el) => delete el.dataset.smPrismDetail);
      delete document.documentElement.dataset.smGlass;
      document.documentElement.style.removeProperty('--sm-glass-rgb');
      document.documentElement.style.removeProperty('--sm-glass-accent');
      hud.remove();
      fxCanvas.remove();
      convCanvas.remove();
      bgCanvas.remove();
      sweepEl.remove();
      dock.remove();
      glassStyleEl.remove();
      styleEl.remove();
      if (audioCtx) { try { audioCtx.close(); } catch {} }
      delete window[FLAG];
    }
  };
})();
