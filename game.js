/**
 * CRUCIBLE AUTOCLAVE
 * 2D HTML5 Canvas Industrial Foundry Survival Game
 * Vanilla JavaScript — Modular Architecture
 */

(() => {
  'use strict';

  // ============================================================================
  // 1. CONSTANTS & LEVEL DEFINITIONS (Expandable Level Architecture)
  // ============================================================================

  const LOGICAL_WIDTH = 1280;
  const LOGICAL_HEIGHT = 720;

  const ARENA = Object.freeze({
    x: 56,
    y: 86,
    w: 1168,
    h: 572,
    wallThickness: 18
  });

  const GAME_STATES = Object.freeze({
    TITLE: 'TITLE',
    PLAYING: 'PLAYING',
    PAUSED: 'PAUSED',
    LEVEL_COMPLETE: 'LEVEL_COMPLETE',
    GAME_OVER: 'GAME_OVER',
    VICTORY: 'VICTORY'
  });

  /**
   * Expandable Level Configuration Array (3 Complete Sectors)
   * Additional levels can be appended following the same schema.
   */
  const LEVELS = [
    {
      id: 1,
      code: 'SECTOR 01',
      name: 'GUIDED STARTER',
      subtitle: 'Calm foundry hall — learn valves, safe pressure & sterilize 1 tray',
      isTutorial: true,
      simpleValves: true,
      duration: 75,
      targetTrays: 1,
      safeBand: { low: 20, high: 85 },
      pressureRate: 2.2,
      slagInterval: 11.0,
      maxSlagHazards: 1,
      allowCriticalSlag: false,
      spawnIntervalStart: 6.5,
      spawnIntervalEnd: 5.5,
      maxEnemies: 3,
      ventInterval: 12.0,
      ventBatchCount: 1,
      pickupInterval: 9.0,
      sweepers: [],
      enemyWeights: {
        skitter: 1.0,
        armored: 0.0,
        canister: 0.0,
        mortar: 0.0
      },
      palette: {
        floorBase: '#171d24',
        floorPlate: '#1e2630',
        floorSeam: '#10151b',
        accentGlow: '#f59e0b',
        moltenTrim: '#d97706'
      },
      obstacles: [
        { x: 568, y: 304, w: 144, h: 136, label: 'MAIN-AC', isMainAutoclave: true }
      ],
      lavaGrates: [
        { x: 470, y: 516, w: 340, h: 52 }
      ],
      conveyors: [
        { id: 'S1-CONV-N', x: 390, y: 162, w: 500, h: 32, dirX: 1, dirY: 0, speed: 24, lanes: 1, spawnInterval: 4.5 }
      ],
      coolingPlatforms: [
        { x: 112, y: 320, w: 92, h: 104, label: 'QUENCH-W' },
        { x: 1076, y: 320, w: 92, h: 104, label: 'QUENCH-E' }
      ]
    },
    {
      id: 2,
      code: 'SECTOR 02',
      name: 'DUAL TARGET CHALLENGE',
      subtitle: 'Split conveyor bays — balance 2 autoclaves, 6 valves & sterilize 2 trays',
      dualTargets: true,
      duration: 70,
      targetTrays: 2,
      safeBand: { low: 34, high: 68 },
      pressureRate: 3.6,
      slagInterval: 5.2,
      maxSlagHazards: 4,
      allowCriticalSlag: true,
      spawnIntervalStart: 1.85,
      spawnIntervalEnd: 0.95,
      maxEnemies: 14,
      ventInterval: 5.5,
      ventBatchCount: 3,
      pickupInterval: 6.4,
      sweepers: [
        {
          cx: LOGICAL_WIDTH / 2,
          cy: ARENA.y + ARENA.h / 2,
          length: 175,
          angle: 0,
          speed: 0.55,
          blades: 2,
          warnTime: 2.0,
          activeTime: 5.2,
          restTime: 3.2
        }
      ],
      enemyWeights: {
        skitter: 0.48,
        armored: 0.28,
        canister: 0.16,
        mortar: 0.08
      },
      palette: {
        floorBase: '#1a1b21',
        floorPlate: '#22252e',
        floorSeam: '#111217',
        accentGlow: '#ff5514',
        moltenTrim: '#f28705'
      },
      obstacles: [
        { x: 310, y: 294, w: 144, h: 136, label: 'AC-WEST', isMainAutoclave: true, targetIndex: 0 },
        { x: 826, y: 294, w: 144, h: 136, label: 'AC-EAST', isMainAutoclave: true, targetIndex: 1 },
        { x: 604, y: 326, w: 72, h: 82, label: 'MANIFOLD', isManifold: true }
      ],
      lavaGrates: [
        { x: 240, y: 192, w: 160, h: 44 },
        { x: 880, y: 192, w: 160, h: 44 },
        { x: 240, y: 498, w: 160, h: 44 },
        { x: 880, y: 498, w: 160, h: 44 }
      ],
      conveyors: [
        { id: 'S2-CONV-N', x: 110, y: 106, w: 1060, h: 44, dirX: 1, dirY: 0, speed: 56, lanes: 2, spawnInterval: 2.5 },
        { id: 'S2-CONV-S', x: 110, y: 596, w: 1060, h: 44, dirX: -1, dirY: 0, speed: 56, lanes: 2, spawnInterval: 2.5 }
      ],
      coolingPlatforms: [
        { x: 586, y: 182, w: 108, h: 62, label: 'QUENCH-N' },
        { x: 586, y: 476, w: 108, h: 62, label: 'QUENCH-S' }
      ]
    },
    {
      id: 3,
      code: 'SECTOR 03',
      name: 'MASTER FOUNDRY',
      subtitle: 'Underground molten facility — 3 chambers, 3 conveyors, strict timer & 40-64% SAFE',
      multiTarget: true,
      strictTimeLimit: true,
      duration: 75,
      targetTrays: 3,
      safeBand: { low: 40, high: 64 },
      pressureRate: 4.1,
      slagInterval: 3.4,
      maxSlagHazards: 6,
      allowCriticalSlag: true,
      spawnIntervalStart: 1.45,
      spawnIntervalEnd: 0.72,
      maxEnemies: 20,
      ventInterval: 3.8,
      ventBatchCount: 4,
      pickupInterval: 5.8,
      sweepers: [
        {
          cx: 410,
          cy: 365,
          length: 165,
          angle: 0,
          speed: 0.74,
          blades: 2,
          warnTime: 1.8,
          activeTime: 5.6,
          restTime: 2.6
        },
        {
          cx: 870,
          cy: 365,
          length: 165,
          angle: Math.PI / 2,
          speed: -0.74,
          blades: 2,
          warnTime: 1.8,
          activeTime: 5.6,
          restTime: 2.6
        }
      ],
      enemyWeights: {
        skitter: 0.36,
        armored: 0.28,
        canister: 0.20,
        mortar: 0.16
      },
      palette: {
        floorBase: '#1e1416',
        floorPlate: '#281b1e',
        floorSeam: '#120b0c',
        accentGlow: '#ff3024',
        moltenTrim: '#ff6a00'
      },
      obstacles: [
        { x: 256, y: 224, w: 136, h: 116, label: 'AC-ALPHA', isMainAutoclave: true, targetIndex: 0 },
        { x: 888, y: 224, w: 136, h: 116, label: 'AC-BETA', isMainAutoclave: true, targetIndex: 1 },
        { x: 572, y: 432, w: 136, h: 116, label: 'AC-OMEGA', isMainAutoclave: true, targetIndex: 2 },
        { x: 604, y: 242, w: 72, h: 74, label: 'MANIFOLD', isManifold: true }
      ],
      lavaGrates: [
        { x: 146, y: 382, w: 150, h: 160 },
        { x: 984, y: 382, w: 150, h: 160 },
        { x: 520, y: 342, w: 240, h: 64 }
      ],
      conveyors: [
        { id: 'S3-CONV-N', x: 150, y: 134, w: 980, h: 34, dirX: 1, dirY: 0, speed: 74, lanes: 2, spawnInterval: 1.9 },
        { id: 'S3-CONV-W', x: 80, y: 184, w: 36, h: 420, dirX: 0, dirY: 1, speed: 74, lanes: 1, spawnInterval: 2.0 },
        { id: 'S3-CONV-E', x: 1164, y: 184, w: 36, h: 420, dirX: 0, dirY: -1, speed: 74, lanes: 1, spawnInterval: 2.0 }
      ],
      coolingPlatforms: [
        { x: 344, y: 556, w: 96, h: 66, label: 'COOL-W' },
        { x: 840, y: 556, w: 96, h: 66, label: 'COOL-E' }
      ]
    }
  ];

  // ============================================================================
  // 2. SHARED RUNTIME STATE & INPUT MODEL
  // ============================================================================

  let canvas = null;
  let ctx = null;
  let floorBuffer = null;
  let vignetteBuffer = null;
  let lastTimestamp = 0;

  const renderCache = {
    glowSprites: {},
    subfloorLavaGrad: null,
    hudTopGrad: null,
    initialized: false
  };

  const buttonAnim = Object.create(null);

  const input = {
    keys: new Set(),
    mouseX: LOGICAL_WIDTH * 0.65,
    mouseY: LOGICAL_HEIGHT * 0.5,
    mouseLeftDown: false,
    mouseRightPressed: false,
    mouseClicked: false,
    dashBuffered: false,
    interactBuffered: false,
    hoveredButtonId: null,
    lastHoveredId: null,
    hoverSfxTime: 0,
    touchActive: false,
    touchMoveX: 0,
    touchMoveY: 0,
    touchFiring: false
  };

  function loadAudioVolume() {
    try {
      const saved = localStorage.getItem('crucible_autoclave_volume');
      const v = saved !== null ? parseFloat(saved) : 0.75;
      return Number.isFinite(v) ? clamp(v, 0, 1) : 0.75;
    } catch {
      return 0.75;
    }
  }

  function loadAudioMuted() {
    try {
      return localStorage.getItem('crucible_autoclave_muted') === '1';
    } catch {
      return false;
    }
  }

  const audio = {
    ctx: null,
    masterGain: null,
    noiseBuffer: null,
    muted: loadAudioMuted(),
    volume: loadAudioVolume(),
    initialized: false,
    conveyorSfxTimer: 0,
    alarmSfxTimer: 0
  };

  let state = createInitialState();

  function createInitialState() {
    return {
      gameState: GAME_STATES.TITLE,
      menuView: 'main',
      menuSteamPlumes: [],
      menuLavaBubbles: [],
      menuSteamTimer: 0.4,
      menuBubbleTimer: 0.2,
      levelIndex: 0,
      timeElapsed: 0,
      levelTimeRemaining: LEVELS[0].duration,
      score: 0,
      highScore: loadHighScore(),
      unlockedLevel: loadUnlockedLevel(),
      levelCompletionTime: 0,
      kills: 0,
      totalTraysCompleted: 0,
      valvesActivated: 0,
      levelValveActivations: 0,
      conveyorReversalBannerTimer: 0,
      survivalTime: 0,
      lastDamageCause: '',
      combo: 1,
      comboTimer: 0,
      spawnTimer: 0.6,
      ventTimer: 3.5,
      slagTimer: 4.5,
      pickupTimer: 4.5,
      failureReason: '',
      shakeMagnitude: 0,
      flashAlpha: 0,
      flashColor: '#ff3b2f',
      uiButtons: [],
      player: createPlayer(),
      projectiles: [],
      enemies: [],
      hazards: [],
      sweepers: [],
      pickups: [],
      machinery: [],
      valves: [],
      conveyors: [],
      beltTrays: [],
      autoclaves: [],
      manifoldSyncTimer: 0,
      mainAutoclave: {
        id: 0,
        label: 'MAIN-AC',
        machineIndex: 0,
        pressure: 48,
        displayPressure: 48,
        doorOpen: 0,
        ventTimer: 0,
        surgeFlash: 0,
        traysSterilized: 0,
        trayProgress: 0,
        trayCompleted: false,
        activeTray: null,
        driftBias: 0
      },
      traySystem: {
        activeTray: null,
        exitingTrays: [],
        completedCount: 0,
        failedCount: 0,
        completionDelayTimer: 0
      },
      tutorial: {
        active: false,
        step: 1,
        distanceMoved: 0,
        safeHoldTimer: 0,
        slagSpawned: false,
        skipped: false
      },
      particles: [],
      scorchMarks: [],
      floatingTexts: []
    };
  }

  function createPlayer() {
    return {
      x: LOGICAL_WIDTH / 2,
      y: ARENA.y + ARENA.h / 2 + 120,
      vx: 0,
      vy: 0,
      radius: 17,
      angle: 0,
      hp: 100,
      maxHp: 100,
      heat: 0,
      maxHeat: 100,
      overheated: false,
      overheatTimer: 0,
      fireCooldown: 0,
      overclockTimer: 0,
      dashCooldown: 0,
      dashMaxCooldown: 2.2,
      dashActiveTimer: 0,
      dashDirX: 0,
      dashDirY: 0,
      invulnTimer: 0,
      invulnMax: 0.85,
      conveyorBumpCooldown: 0,
      safeZoneActive: false,
      dangerZoneActive: false,
      walkCycle: 0,
      recoil: 0,
      animState: 'idle',
      workTimer: 0,
      moveIntensity: 0
    };
  }

  function loadHighScore() {
    try {
      const saved = localStorage.getItem('crucible_autoclave_highscore');
      return saved ? parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  }

  function saveHighScore(score) {
    try {
      localStorage.setItem('crucible_autoclave_highscore', String(score));
    } catch {
      // Ignore storage access restrictions
    }
  }

  function loadUnlockedLevel() {
    try {
      const saved = localStorage.getItem('crucible_autoclave_unlocked');
      const v = saved ? parseInt(saved, 10) : 1;
      return clamp(Number.isFinite(v) ? v : 1, 1, LEVELS.length);
    } catch {
      return 1;
    }
  }

  function unlockLevelProgress(levelId) {
    state.unlockedLevel = clamp(Math.max(state.unlockedLevel || 1, levelId), 1, LEVELS.length);
    try {
      localStorage.setItem('crucible_autoclave_unlocked', String(state.unlockedLevel));
    } catch {
      // Ignore storage access restrictions
    }
  }

  // ============================================================================
  // 3. INITIALIZATION
  // ============================================================================

  function createGlowSprite(rgbString) {
    const size = 128;
    const off = document.createElement('canvas');
    off.width = size;
    off.height = size;
    const gctx = off.getContext('2d');
    const c = size / 2;
    const grad = gctx.createRadialGradient(c, c, 2, c, c, c);
    grad.addColorStop(0, `rgba(${rgbString}, 0.85)`);
    grad.addColorStop(0.4, `rgba(${rgbString}, 0.35)`);
    grad.addColorStop(1, `rgba(${rgbString}, 0)`);
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, size, size);
    return off;
  }

  function ensureRenderCache() {
    if (renderCache.initialized || !ctx) return;
    renderCache.glowSprites = {
      amber: createGlowSprite('255, 130, 28'),
      cyan: createGlowSprite('34, 211, 238'),
      red: createGlowSprite('255, 48, 36'),
      emerald: createGlowSprite('16, 185, 129')
    };
    const lGrad = ctx.createLinearGradient(0, 68, 0, LOGICAL_HEIGHT - 44);
    lGrad.addColorStop(0, '#5a1306');
    lGrad.addColorStop(0.5, '#c2360a');
    lGrad.addColorStop(1, '#6b1407');
    renderCache.subfloorLavaGrad = lGrad;

    const hGrad = ctx.createLinearGradient(0, 0, 0, 70);
    hGrad.addColorStop(0, '#0f141a');
    hGrad.addColorStop(1, '#141a22');
    renderCache.hudTopGrad = hGrad;

    const vig = document.createElement('canvas');
    vig.width = ARENA.w;
    vig.height = ARENA.h;
    const vctx = vig.getContext('2d');
    const rGrad = vctx.createRadialGradient(ARENA.w / 2, ARENA.h / 2, 260, ARENA.w / 2, ARENA.h / 2, 740);
    rGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    rGrad.addColorStop(1, 'rgba(5, 7, 10, 0.5)');
    vctx.fillStyle = rGrad;
    vctx.fillRect(0, 0, ARENA.w, ARENA.h);
    vignetteBuffer = vig;

    renderCache.initialized = true;
  }

  function initGame() {
    canvas = document.getElementById('gameCanvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');

    initCanvas();
    ensureRenderCache();
    bindInputEvents();
    bindTouchControls();
    loadLevel(0, false);
    setGameState(GAME_STATES.TITLE);

    const hashMatch = /^#sector([1-3])$/.exec(window.location.hash);
    if (hashMatch) {
      startRunAtLevel(parseInt(hashMatch[1], 10) - 1);
    }

    lastTimestamp = performance.now();
    requestAnimationFrame(gameLoop);
  }

  function initCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.max(1, Math.round(rect.width * dpr));
    const targetH = Math.max(1, Math.round(rect.height * dpr));

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
  }

  function updateAudioMasterGain() {
    if (audio.masterGain && audio.ctx) {
      audio.masterGain.gain.setTargetAtTime(audio.muted ? 0 : audio.volume, audio.ctx.currentTime, 0.015);
    }
  }

  function setAudioVolume(nextVol) {
    audio.volume = clamp(Math.round(nextVol * 20) / 20, 0, 1);
    if (audio.volume > 0 && audio.muted) {
      audio.muted = false;
    }
    try {
      localStorage.setItem('crucible_autoclave_volume', String(audio.volume));
      localStorage.setItem('crucible_autoclave_muted', audio.muted ? '1' : '0');
    } catch {
      // Ignore storage restrictions
    }
    updateAudioMasterGain();
  }

  function toggleAudioMute() {
    audio.muted = !audio.muted;
    try {
      localStorage.setItem('crucible_autoclave_muted', audio.muted ? '1' : '0');
    } catch {
      // Ignore storage restrictions
    }
    updateAudioMasterGain();
  }

  function initAudio() {
    if (audio.initialized) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      audio.ctx = new AudioCtx();
      audio.masterGain = audio.ctx.createGain();
      audio.masterGain.gain.value = audio.muted ? 0 : audio.volume;
      audio.masterGain.connect(audio.ctx.destination);

      // Pre-bake white noise buffer for realistic steam hiss & mechanical air release
      const len = Math.floor(audio.ctx.sampleRate * 0.5);
      const buf = audio.ctx.createBuffer(1, len, audio.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      audio.noiseBuffer = buf;
      audio.initialized = true;
    } catch {
      audio.initialized = false;
    }
  }

  function playSteamNoise(duration, centerFreq, peakGain) {
    if (!audio.ctx || !audio.noiseBuffer || !audio.masterGain) return;
    const now = audio.ctx.currentTime;
    const src = audio.ctx.createBufferSource();
    src.buffer = audio.noiseBuffer;

    const filter = audio.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(centerFreq || 1450, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + duration);
    filter.Q.value = 1.4;

    const ng = audio.ctx.createGain();
    ng.gain.setValueAtTime(0.001, now);
    ng.gain.linearRampToValueAtTime(peakGain || 0.14, now + 0.03);
    ng.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter);
    filter.connect(ng);
    ng.connect(audio.masterGain);
    src.start(now);
    src.stop(now + duration + 0.02);
  }

  function playSfx(type) {
    if (audio.muted || audio.volume <= 0 || !audio.ctx) return;
    if (audio.ctx.state === 'suspended') {
      audio.ctx.resume().catch(() => {});
    }

    const out = audio.masterGain || audio.ctx.destination;
    const now = audio.ctx.currentTime;
    const osc = audio.ctx.createOscillator();
    const gain = audio.ctx.createGain();
    osc.connect(gain);
    gain.connect(out);

    switch (type) {
      case 'shoot': {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.08);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
        osc.start(now);
        osc.stop(now + 0.09);
        break;
      }
      case 'dash': {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(65, now + 0.18);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
        osc.start(now);
        osc.stop(now + 0.2);
        break;
      }
      case 'hit': {
        osc.type = 'square';
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.exponentialRampToValueAtTime(75, now + 0.07);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
        osc.start(now);
        osc.stop(now + 0.08);
        break;
      }
      case 'explode': {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(135, now);
        osc.frequency.exponentialRampToValueAtTime(34, now + 0.28);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.31);
        break;
      }
      case 'damage': {
        osc.type = 'square';
        osc.frequency.setValueAtTime(110, now);
        osc.frequency.linearRampToValueAtTime(55, now + 0.22);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
        break;
      }
      case 'pickup': {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(540, now);
        osc.frequency.exponentialRampToValueAtTime(980, now + 0.14);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.16);
        break;
      }
      case 'clear': {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(392, now);
        osc.frequency.setValueAtTime(523.25, now + 0.09);
        osc.frequency.setValueAtTime(659.25, now + 0.18);
        osc.frequency.setValueAtTime(783.99, now + 0.28);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.54);
        osc.start(now);
        osc.stop(now + 0.55);
        playSteamNoise(0.28, 1200, 0.08);
        break;
      }
      case 'ui': {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.exponentialRampToValueAtTime(640, now + 0.055);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.start(now);
        osc.stop(now + 0.065);
        break;
      }
      case 'steam':
      case 'vent': {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(360, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.24);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        osc.start(now);
        osc.stop(now + 0.27);
        playSteamNoise(0.36, 1700, 0.16);
        break;
      }
      case 'valve': {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.setValueAtTime(360, now + 0.05);
        osc.frequency.exponentialRampToValueAtTime(780, now + 0.17);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.23);
        playSteamNoise(0.22, 1950, 0.12);
        break;
      }
      case 'conveyor': {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(92, now);
        osc.frequency.exponentialRampToValueAtTime(62, now + 0.06);
        gain.gain.setValueAtTime(0.032, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
        osc.start(now);
        osc.stop(now + 0.07);
        break;
      }
      case 'alarm': {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.setValueAtTime(480, now + 0.11);
        osc.frequency.setValueAtTime(640, now + 0.22);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        osc.start(now);
        osc.stop(now + 0.35);
        break;
      }
      case 'sterilized': {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
        osc.start(now);
        osc.stop(now + 0.39);
        playSteamNoise(0.24, 1500, 0.09);
        break;
      }
      case 'fail': {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.linearRampToValueAtTime(85, now + 0.28);
        gain.gain.setValueAtTime(0.13, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.31);
        break;
      }
      case 'crack': {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(52, now + 0.16);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
        break;
      }
      case 'reverse': {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(480, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.16);
        osc.frequency.setValueAtTime(150, now + 0.17);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.34);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        osc.start(now);
        osc.stop(now + 0.37);
        playSteamNoise(0.28, 920, 0.12);
        break;
      }
      case 'sizzle': {
        osc.type = 'square';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(95, now + 0.18);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.21);
        playSteamNoise(0.14, 2400, 0.08);
        break;
      }
      case 'hover': {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(620, now);
        osc.frequency.exponentialRampToValueAtTime(840, now + 0.032);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
        osc.start(now);
        osc.stop(now + 0.04);
        break;
      }
      default: {
        osc.stop(now);
      }
    }
  }

  // ============================================================================
  // 4. INPUT HANDLING (Keyboard + Mouse + Responsive Touch)
  // ============================================================================

  function bindInputEvents() {
    window.addEventListener('resize', initCanvas);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleWindowBlur);

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    canvas.addEventListener('contextmenu', handleContextMenu);
    canvas.addEventListener('touchstart', handleCanvasTouchStart, { passive: false });
    canvas.addEventListener('touchmove', handleCanvasTouchMove, { passive: false });
    canvas.addEventListener('touchend', handleCanvasTouchEnd, { passive: false });
  }

  function enableTouchMode() {
    if (!input.touchActive) {
      input.touchActive = true;
      if (document.body) {
        document.body.classList.add('touch-active');
      }
    }
  }

  function handleCanvasTouchStart(e) {
    initAudio();
    enableTouchMode();
    if (!e.touches || e.touches.length === 0) return;
    const t = e.touches[0];
    const pos = screenToWorld(t.clientX, t.clientY);
    input.mouseX = clamp(pos.x, 0, LOGICAL_WIDTH);
    input.mouseY = clamp(pos.y, 0, LOGICAL_HEIGHT);
    updateHoveredButton();
    if (handleOverlayPointerAction(input.mouseX, input.mouseY)) {
      e.preventDefault();
      return;
    }
    if (state.gameState === GAME_STATES.PLAYING) {
      e.preventDefault();
      input.mouseLeftDown = true;
      input.mouseClicked = true;
    }
  }

  function handleCanvasTouchMove(e) {
    if (!e.touches || e.touches.length === 0) return;
    const t = e.touches[0];
    const pos = screenToWorld(t.clientX, t.clientY);
    input.mouseX = clamp(pos.x, 0, LOGICAL_WIDTH);
    input.mouseY = clamp(pos.y, 0, LOGICAL_HEIGHT);
    if (state.gameState === GAME_STATES.PLAYING) {
      e.preventDefault();
    }
  }

  function handleCanvasTouchEnd() {
    input.mouseLeftDown = false;
  }

  function bindTouchControls() {
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
      enableTouchMode();
    }
    const joy = document.getElementById('touchJoystick');
    const knob = document.getElementById('touchJoystickKnob');
    const btnUse = document.getElementById('touchBtnUse');
    const btnDash = document.getElementById('touchBtnDash');
    const btnFire = document.getElementById('touchBtnFire');
    if (!joy || !knob) return;

    let activeTouchId = null;

    const resetKnob = () => {
      activeTouchId = null;
      input.touchMoveX = 0;
      input.touchMoveY = 0;
      knob.style.transform = 'translate(-50%, -50%)';
    };

    const updateStick = (clientX, clientY) => {
      const rect = joy.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const maxR = rect.width * 0.36;
      const dx = clientX - cx;
      const dy = clientY - cy;
      const d = Math.hypot(dx, dy) || 1;
      const clampedD = Math.min(d, maxR);
      const nx = (dx / d) * (clampedD / maxR);
      const ny = (dy / d) * (clampedD / maxR);
      input.touchMoveX = Math.abs(nx) < 0.14 ? 0 : nx;
      input.touchMoveY = Math.abs(ny) < 0.14 ? 0 : ny;
      knob.style.transform = `translate(calc(-50% + ${(dx / d) * clampedD}px), calc(-50% + ${(dy / d) * clampedD}px))`;
    };

    joy.addEventListener('touchstart', (e) => {
      e.preventDefault();
      initAudio();
      enableTouchMode();
      if (activeTouchId === null && e.changedTouches.length > 0) {
        const t = e.changedTouches[0];
        activeTouchId = t.identifier;
        updateStick(t.clientX, t.clientY);
      }
    }, { passive: false });

    joy.addEventListener('touchmove', (e) => {
      e.preventDefault();
      for (const t of e.changedTouches) {
        if (t.identifier === activeTouchId) {
          updateStick(t.clientX, t.clientY);
          break;
        }
      }
    }, { passive: false });

    const endStick = (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === activeTouchId) {
          resetKnob();
          break;
        }
      }
    };
    joy.addEventListener('touchend', endStick);
    joy.addEventListener('touchcancel', endStick);

    if (btnUse) {
      btnUse.addEventListener('touchstart', (e) => {
        e.preventDefault();
        initAudio();
        btnUse.classList.add('pressed');
        if (state.gameState === GAME_STATES.PLAYING) {
          input.interactBuffered = true;
        }
      }, { passive: false });
      btnUse.addEventListener('touchend', () => btnUse.classList.remove('pressed'));
    }

    if (btnDash) {
      btnDash.addEventListener('touchstart', (e) => {
        e.preventDefault();
        initAudio();
        btnDash.classList.add('pressed');
        if (state.gameState === GAME_STATES.PLAYING) {
          input.dashBuffered = true;
        }
      }, { passive: false });
      btnDash.addEventListener('touchend', () => btnDash.classList.remove('pressed'));
    }

    if (btnFire) {
      btnFire.addEventListener('touchstart', (e) => {
        e.preventDefault();
        initAudio();
        btnFire.classList.add('pressed');
        input.touchFiring = true;
        if (state.gameState === GAME_STATES.PLAYING && state.enemies.length > 0) {
          const p = state.player;
          const ne = [...state.enemies].sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))[0];
          if (ne) {
            input.mouseX = ne.x;
            input.mouseY = ne.y;
          }
        }
      }, { passive: false });
      const stopFire = () => {
        btnFire.classList.remove('pressed');
        input.touchFiring = false;
      };
      btnFire.addEventListener('touchend', stopFire);
      btnFire.addEventListener('touchcancel', stopFire);
    }
  }

  function handleWindowBlur() {
    input.keys.clear();
    input.mouseLeftDown = false;
    if (state.gameState === GAME_STATES.PLAYING) {
      setGameState(GAME_STATES.PAUSED);
    }
  }

  function screenToWorld(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = LOGICAL_WIDTH / Math.max(1, rect.width);
    const scaleY = LOGICAL_HEIGHT / Math.max(1, rect.height);
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  }

  function handleKeyDown(e) {
    initAudio();
    const code = e.code;

    if (
      code === 'Space' ||
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'ArrowLeft' ||
      code === 'ArrowRight'
    ) {
      e.preventDefault();
    }

    input.keys.add(code);

    if (code === 'KeyM') {
      toggleAudioMute();
      return;
    }

    if (code === 'Minus' || code === 'BracketLeft') {
      setAudioVolume(audio.volume - 0.1);
      playSfx('ui');
      return;
    }

    if (code === 'Equal' || code === 'BracketRight') {
      setAudioVolume(audio.volume + 0.1);
      playSfx('ui');
      return;
    }

    if (code === 'Escape' || code === 'KeyP') {
      if (state.gameState === GAME_STATES.TITLE && state.menuView !== 'main') {
        state.menuView = 'main';
        playSfx('ui');
        return;
      }
      if (state.gameState === GAME_STATES.PLAYING) {
        setGameState(GAME_STATES.PAUSED);
      } else if (state.gameState === GAME_STATES.PAUSED) {
        setGameState(GAME_STATES.PLAYING);
      }
      return;
    }

    if (code === 'Backspace' && state.gameState === GAME_STATES.TITLE && state.menuView !== 'main') {
      state.menuView = 'main';
      playSfx('ui');
      return;
    }

    if (code === 'Space' && state.gameState === GAME_STATES.PLAYING) {
      input.dashBuffered = true;
      return;
    }

    if (code === 'KeyE' && state.gameState === GAME_STATES.PLAYING && !e.repeat) {
      input.interactBuffered = true;
      return;
    }

    if (code === 'Enter' || code === 'Space') {
      if (state.gameState === GAME_STATES.TITLE && state.menuView === 'main') {
        startNewRun();
      } else if (state.gameState === GAME_STATES.LEVEL_COMPLETE) {
        advanceLevel();
      } else if (state.gameState === GAME_STATES.GAME_OVER || state.gameState === GAME_STATES.VICTORY) {
        startNewRun();
      }
      return;
    }

    if (code === 'KeyR') {
      if (state.gameState === GAME_STATES.PLAYING || state.gameState === GAME_STATES.PAUSED || state.gameState === GAME_STATES.GAME_OVER) {
        restartCurrentLevel();
      }
    }
  }

  function handleKeyUp(e) {
    input.keys.delete(e.code);
  }

  function handleMouseMove(e) {
    const pos = screenToWorld(e.clientX, e.clientY);
    input.mouseX = clamp(pos.x, 0, LOGICAL_WIDTH);
    input.mouseY = clamp(pos.y, 0, LOGICAL_HEIGHT);
    updateHoveredButton();
  }

  function handleMouseDown(e) {
    initAudio();
    const pos = screenToWorld(e.clientX, e.clientY);
    input.mouseX = pos.x;
    input.mouseY = pos.y;

    if (e.button === 0) {
      if (handleOverlayPointerAction(pos.x, pos.y)) {
        return;
      }
      input.mouseLeftDown = true;
      input.mouseClicked = true;
    } else if (e.button === 2) {
      if (state.gameState === GAME_STATES.PLAYING) {
        input.dashBuffered = true;
      }
    }
  }

  function handleMouseUp(e) {
    if (e.button === 0) {
      input.mouseLeftDown = false;
    }
  }

  function handleContextMenu(e) {
    e.preventDefault();
  }

  function updateHoveredButton() {
    const prevId = input.hoveredButtonId;
    input.hoveredButtonId = null;
    for (let i = state.uiButtons.length - 1; i >= 0; i--) {
      const btn = state.uiButtons[i];
      if (
        input.mouseX >= btn.x &&
        input.mouseX <= btn.x + btn.w &&
        input.mouseY >= btn.y &&
        input.mouseY <= btn.y + btn.h
      ) {
        input.hoveredButtonId = btn.id;
        break;
      }
    }
    if (input.hoveredButtonId && input.hoveredButtonId !== prevId) {
      const now = performance.now();
      if (now - input.hoverSfxTime > 70) {
        input.hoverSfxTime = now;
        playSfx('hover');
      }
    }
    updateCanvasCursor();
  }

  function handleOverlayPointerAction(x, y) {
    for (let i = state.uiButtons.length - 1; i >= 0; i--) {
      const btn = state.uiButtons[i];
      if (x >= btn.x && x <= btn.x + btn.w && y >= btn.y && y <= btn.y + btn.h) {
        const anim = buttonAnim[btn.id] || (buttonAnim[btn.id] = { hover: 0, press: 0 });
        anim.press = 1;
        btn.onClick(x, y);
        return true;
      }
    }
    return false;
  }

  function getMovementVector() {
    let dx = 0;
    let dy = 0;
    if (input.keys.has('KeyW') || input.keys.has('ArrowUp')) dy -= 1;
    if (input.keys.has('KeyS') || input.keys.has('ArrowDown')) dy += 1;
    if (input.keys.has('KeyA') || input.keys.has('ArrowLeft')) dx -= 1;
    if (input.keys.has('KeyD') || input.keys.has('ArrowRight')) dx += 1;

    if (dx === 0 && dy === 0 && (input.touchMoveX !== 0 || input.touchMoveY !== 0)) {
      dx = input.touchMoveX;
      dy = input.touchMoveY;
    }

    const len = Math.hypot(dx, dy);
    if (len > 1) {
      dx /= len;
      dy /= len;
    } else if (len > 0 && (input.keys.size > 0)) {
      dx /= len;
      dy /= len;
    }
    return { dx, dy };
  }

  // ============================================================================
  // 5. GAME STATE & LEVEL MANAGEMENT
  // ============================================================================

  function setGameState(nextState) {
    state.gameState = nextState;
    if (document.body) {
      document.body.classList.toggle('is-playing', nextState === GAME_STATES.PLAYING);
    }
    if (nextState !== GAME_STATES.PLAYING) {
      input.mouseLeftDown = false;
      input.touchFiring = false;
      input.dashBuffered = false;
      input.interactBuffered = false;
    }
    updateCanvasCursor();
  }

  function updateCanvasCursor() {
    if (!canvas) return;
    if (input.hoveredButtonId) {
      canvas.style.cursor = 'pointer';
    } else if (state.gameState === GAME_STATES.PLAYING) {
      canvas.style.cursor = 'none';
    } else {
      canvas.style.cursor = 'default';
    }
  }

  function getCurrentLevelConfig() {
    return LEVELS[state.levelIndex] || LEVELS[0];
  }

  function startNewRun() {
    startRunAtLevel(0);
  }

  function startRunAtLevel(levelIndex) {
    const high = state.highScore;
    const unlocked = state.unlockedLevel || loadUnlockedLevel();
    state = createInitialState();
    state.highScore = high;
    state.unlockedLevel = unlocked;
    loadLevel(levelIndex, true);
    setGameState(GAME_STATES.PLAYING);
    playSfx('ui');
  }

  function returnToMainMenu() {
    state.menuView = 'main';
    setGameState(GAME_STATES.TITLE);
    playSfx('ui');
  }

  function restartCurrentLevel() {
    const idx = state.levelIndex;
    loadLevel(idx, true);
    setGameState(GAME_STATES.PLAYING);
  }

  function advanceLevel() {
    if (state.levelIndex + 1 < LEVELS.length) {
      loadLevel(state.levelIndex + 1, false);
      setGameState(GAME_STATES.PLAYING);
    } else {
      setGameState(GAME_STATES.VICTORY);
    }
  }

  function loadLevel(levelIndex, resetPlayerStats) {
    state.levelIndex = clamp(levelIndex, 0, LEVELS.length - 1);
    const level = getCurrentLevelConfig();

    state.levelTimeRemaining = level.duration;
    state.levelValveActivations = 0;
    state.conveyorReversalBannerTimer = 0;
    state.survivalTime = 0;
    state.lastDamageCause = '';
    state.spawnTimer = 0.7;
    state.ventTimer = 2.6;
    state.slagTimer = 4.2;
    state.pickupTimer = 4.2;
    state.failureReason = '';
    state.projectiles = [];
    state.enemies = [];
    state.hazards = [];
    state.pickups = [];
    state.machinery = level.obstacles.map((ob, idx) => ({
      ...ob,
      index: idx,
      cooldown: 0,
      maxCooldown: ob.isMainAutoclave ? 8 : ob.isManifold ? 9 : 12,
      activeFlash: 0
    }));
    initConveyorsForLevel(level);
    state.manifoldSyncTimer = 0;
    state.objectiveBannerHidden = false;

    const acMachines = state.machinery.filter((m) => m.isMainAutoclave);
    const multiTarget = Boolean(level.dualTargets || level.multiTarget || acMachines.length > 1);

    if (level.multiTarget) {
      state.valves = [
        { id: 'V-1', label: 'A-VLV 1', targetIndex: 0, x: 214, y: 318, radius: 16, angle: 0, spinVel: 0, openTimer: 0, cooldown: 0, maxCooldown: 7.5, flash: 0, dirX: -1, dirY: 0 },
        { id: 'V-2', label: 'A-VLV 2', targetIndex: 0, x: 324, y: 192, radius: 16, angle: 0, spinVel: 0, openTimer: 0, cooldown: 0, maxCooldown: 7.5, flash: 0, dirX: 0, dirY: -1 },
        { id: 'V-3', label: 'A-VLV 3', targetIndex: 0, x: 428, y: 318, radius: 16, angle: 0, spinVel: 0, openTimer: 0, cooldown: 0, maxCooldown: 7.5, flash: 0, dirX: 1, dirY: 0 },
        { id: 'V-4', label: 'B-VLV 1', targetIndex: 1, x: 852, y: 318, radius: 16, angle: 0, spinVel: 0, openTimer: 0, cooldown: 0, maxCooldown: 7.5, flash: 0, dirX: -1, dirY: 0 },
        { id: 'V-5', label: 'B-VLV 2', targetIndex: 1, x: 956, y: 192, radius: 16, angle: 0, spinVel: 0, openTimer: 0, cooldown: 0, maxCooldown: 7.5, flash: 0, dirX: 0, dirY: -1 },
        { id: 'V-6', label: 'B-VLV 3', targetIndex: 1, x: 1066, y: 318, radius: 16, angle: 0, spinVel: 0, openTimer: 0, cooldown: 0, maxCooldown: 7.5, flash: 0, dirX: 1, dirY: 0 },
        { id: 'V-7', label: 'C-VLV 1', targetIndex: 2, x: 530, y: 522, radius: 16, angle: 0, spinVel: 0, openTimer: 0, cooldown: 0, maxCooldown: 7.5, flash: 0, dirX: -1, dirY: 0 },
        { id: 'V-8', label: 'C-VLV 2', targetIndex: 2, x: 640, y: 398, radius: 16, angle: 0, spinVel: 0, openTimer: 0, cooldown: 0, maxCooldown: 7.5, flash: 0, dirX: 0, dirY: -1 },
        { id: 'V-9', label: 'C-VLV 3', targetIndex: 2, x: 750, y: 522, radius: 16, angle: 0, spinVel: 0, openTimer: 0, cooldown: 0, maxCooldown: 7.5, flash: 0, dirX: 1, dirY: 0 }
      ];
    } else if (level.dualTargets) {
      state.valves = [
        { id: 'V-1', label: 'W-VALVE 1', targetIndex: 0, x: 256, y: 400, radius: 16, angle: 0, spinVel: 0, openTimer: 0, cooldown: 0, maxCooldown: 8, flash: 0, dirX: -1, dirY: 0 },
        { id: 'V-2', label: 'W-VALVE 2', targetIndex: 0, x: 382, y: 254, radius: 16, angle: 0, spinVel: 0, openTimer: 0, cooldown: 0, maxCooldown: 8, flash: 0, dirX: 0, dirY: -1 },
        { id: 'V-3', label: 'W-VALVE 3', targetIndex: 0, x: 508, y: 400, radius: 16, angle: 0, spinVel: 0, openTimer: 0, cooldown: 0, maxCooldown: 8, flash: 0, dirX: 1, dirY: 0 },
        { id: 'V-4', label: 'E-VALVE 1', targetIndex: 1, x: 772, y: 400, radius: 16, angle: 0, spinVel: 0, openTimer: 0, cooldown: 0, maxCooldown: 8, flash: 0, dirX: -1, dirY: 0 },
        { id: 'V-5', label: 'E-VALVE 2', targetIndex: 1, x: 898, y: 254, radius: 16, angle: 0, spinVel: 0, openTimer: 0, cooldown: 0, maxCooldown: 8, flash: 0, dirX: 0, dirY: -1 },
        { id: 'V-6', label: 'E-VALVE 3', targetIndex: 1, x: 1024, y: 400, radius: 16, angle: 0, spinVel: 0, openTimer: 0, cooldown: 0, maxCooldown: 8, flash: 0, dirX: 1, dirY: 0 }
      ];
    } else {
      const baseValves = [
        { id: 'V-1', label: 'VALVE W', targetIndex: 0, x: 508, y: 412, radius: 16, angle: 0, spinVel: 0, openTimer: 0, cooldown: 0, maxCooldown: 9, flash: 0, dirX: -1, dirY: 0 },
        { id: 'V-2', label: 'VALVE E', targetIndex: 0, x: 772, y: 412, radius: 16, angle: 0, spinVel: 0, openTimer: 0, cooldown: 0, maxCooldown: 9, flash: 0, dirX: 1, dirY: 0 }
      ];
      if (!level.simpleValves) {
        baseValves.push(
          { id: 'V-3', label: 'VALVE N', targetIndex: 0, x: 640, y: 268, radius: 16, angle: 0, spinVel: 0, openTimer: 0, cooldown: 0, maxCooldown: 9, flash: 0, dirX: 0, dirY: -1 },
          { id: 'V-4', label: 'VALVE S', targetIndex: 0, x: 640, y: 476, radius: 16, angle: 0, spinVel: 0, openTimer: 0, cooldown: 0, maxCooldown: 9, flash: 0, dirX: 0, dirY: 1 }
        );
      }
      state.valves = baseValves;
    }

    const trayDuration = level.isTutorial ? 5.5 : level.multiTarget ? 6.5 : level.dualTargets ? 6.5 : 6.0;
    state.autoclaves = acMachines.map((m, idx) => {
      const startPressure = level.multiTarget
        ? [56, 42, 61][idx % 3]
        : level.dualTargets
        ? (idx === 0 ? 55 : 36)
        : 48;
      const driftBias = level.multiTarget
        ? [0.65, -0.45, 0.25][idx % 3]
        : level.dualTargets
        ? (idx === 0 ? 0.55 : -0.35)
        : 0;
      return {
        id: idx,
        label: m.label,
        machineIndex: m.index,
        pressure: startPressure,
        displayPressure: startPressure,
        doorOpen: 0,
        ventTimer: 0,
        surgeFlash: 0,
        traysSterilized: 0,
        trayProgress: 0,
        trayCompleted: false,
        driftBias,
        activeTray: multiTarget ? createSealedTray(idx + 1, trayDuration, m) : null
      };
    });
    state.mainAutoclave = state.autoclaves[0] || {
      id: 0,
      label: 'MAIN-AC',
      machineIndex: 0,
      pressure: 48,
      displayPressure: 48,
      doorOpen: 0,
      ventTimer: 0,
      surgeFlash: 0,
      traysSterilized: 0,
      trayProgress: 0,
      trayCompleted: false,
      driftBias: 0,
      activeTray: null
    };
    const firstAcMachine = acMachines[0] || null;
    if (!multiTarget && state.autoclaves[0]) {
      state.autoclaves[0].activeTray = createSealedTray(1, trayDuration, firstAcMachine);
    }
    state.traySystem = {
      activeTray: state.autoclaves[0] ? state.autoclaves[0].activeTray : createSealedTray(1, trayDuration, firstAcMachine),
      exitingTrays: [],
      completedCount: 0,
      failedCount: 0,
      completionDelayTimer: 0
    };
    state.tutorial = {
      active: Boolean(level.isTutorial),
      step: 1,
      distanceMoved: 0,
      safeHoldTimer: 0,
      slagSpawned: false,
      skipped: false
    };
    state.particles = [];
    state.scorchMarks = [];
    state.floatingTexts = [];

    if (resetPlayerStats || !state.player) {
      state.player = createPlayer();
    } else {
      // Carry score forward and restore partial hull on new sector entry
      state.player.hp = Math.min(state.player.maxHp, state.player.hp + 35);
      state.player.heat = 0;
      state.player.overheated = false;
      state.player.overheatTimer = 0;
      state.player.dashCooldown = 0;
      state.player.dashActiveTimer = 0;
      state.player.invulnTimer = 1.4;
      state.player.invulnMax = 1.4;
      state.player.vx = 0;
      state.player.vy = 0;
    }
    if (resetPlayerStats && state.player) {
      state.player.invulnTimer = 1.4;
      state.player.invulnMax = 1.4;
    }

    // Place player safely in bottom-center entry bay
    const spawnPos = findSafePlayerSpawn(level);
    state.player.x = spawnPos.x;
    state.player.y = spawnPos.y;

    // Initialize rotating thermal sweepers for this level
    state.sweepers = level.sweepers.map((cfg) => ({
      ...cfg,
      phase: 'rest',
      phaseTimer: 1.5
    }));

    // Seed initial cooling slag crust formations on sector entry (Level 1 spawns slag in Tutorial Step 5)
    if (!level.isTutorial) {
      spawnCoolingSlagCrust(level, false, true);
      if (level.id >= 2) {
        spawnCoolingSlagCrust(level, true, true);
      }
      if (level.id >= 3) {
        spawnCoolingSlagCrust(level, true, true);
      }
    }

    buildArenaFloorBuffer(level);
    spawnFloatingText(state.player.x, state.player.y - 38, `${level.code}: ${level.name}`, '#22d3ee');
  }

  function findSafePlayerSpawn(level) {
    const candidates = [
      { x: LOGICAL_WIDTH / 2, y: ARENA.y + ARENA.h - 92 },
      { x: LOGICAL_WIDTH / 2, y: ARENA.y + ARENA.h - 52 },
      { x: LOGICAL_WIDTH / 2, y: ARENA.y + 78 },
      { x: ARENA.x + 90, y: ARENA.y + ARENA.h / 2 }
    ];
    for (const c of candidates) {
      const blocked = level.obstacles.some((ob) => circleVsRect(c.x, c.y, 26, ob));
      const onConveyor = (level.conveyors || []).some((cv) => circleVsRect(c.x, c.y, 22, cv));
      const onGrate = (level.lavaGrates || []).some((gr) => circleVsRect(c.x, c.y, 24, gr));
      if (!blocked && !onConveyor && !onGrate) return c;
    }
    return { x: ARENA.x + 80, y: ARENA.y + ARENA.h - 80 };
  }

  // ============================================================================
  // 6. MAIN LOOP & UPDATE PIPELINE
  // ============================================================================

  function gameLoop(timestamp) {
    const rawDt = (timestamp - lastTimestamp) / 1000;
    lastTimestamp = timestamp;
    const dt = Math.min(rawDt, 0.05);

    update(dt);
    render();

    input.mouseClicked = false;
    requestAnimationFrame(gameLoop);
  }

  function updateButtonAnimations(dt) {
    const k = Math.min(1, dt * 14);
    for (const id of Object.keys(buttonAnim)) {
      const a = buttonAnim[id];
      const targetHover = input.hoveredButtonId === id ? 1 : 0;
      a.hover = lerp(a.hover || 0, targetHover, k);
      a.press = Math.max(0, (a.press || 0) - dt * 5.2);
    }
  }

  function getButtonAnimState(id, hovered) {
    const a = buttonAnim[id] || (buttonAnim[id] = { hover: hovered ? 1 : 0, press: 0 });
    return { hover: hovered ? Math.max(a.hover, 0.25) : a.hover, press: a.press };
  }

  function update(dt) {
    state.timeElapsed += dt;
    updateButtonAnimations(dt);
    updateCameraShake(dt);

    if (state.flashAlpha > 0) {
      state.flashAlpha = Math.max(0, state.flashAlpha - dt * 2.4);
    }

    if (state.gameState !== GAME_STATES.PLAYING) {
      if (state.gameState === GAME_STATES.TITLE) {
        updateMainMenuBackdrop(dt);
      }
      updateParticles(dt * 0.6);
      return;
    }

    const level = getCurrentLevelConfig();
    state.survivalTime += dt;

    updateLevelProgression(dt, level);
    updatePlayer(dt, level);
    updateMachinery(dt, level);
    updateTutorial(dt, level);
    updateConveyorSystem(dt, level);
    updateProjectiles(dt);
    updateEnemies(dt, level);
    updateHazards(dt, level);
    updatePickups(dt);
    checkCollisions(level);
    updateFoundryAtmosphere(dt, level);
    updateParticles(dt);

    // Combo decay
    if (state.comboTimer > 0) {
      state.comboTimer -= dt;
      if (state.comboTimer <= 0) {
        state.combo = 1;
      }
    }

    if (state.score > state.highScore) {
      state.highScore = state.score;
      saveHighScore(state.highScore);
    }
  }

  function getPressureBand(level) {
    return (level && level.safeBand) ? level.safeBand : { low: 35, high: 75 };
  }

  function getPressureZone(pressure, level) {
    const band = getPressureBand(level || getCurrentLevelConfig());
    if (pressure < band.low) return 'LOW';
    if (pressure < band.high) return 'SAFE';
    return 'DANGER';
  }

  function updateTutorial(dt, level) {
    const tut = state.tutorial;
    if (!level.isTutorial || !tut || !tut.active || tut.skipped) return;
    const ac = state.mainAutoclave;
    const ts = state.traySystem;

    if (tut.step === 1 && tut.distanceMoved >= 88) {
      tut.step = 2;
      playSfx('ui');
      spawnFloatingText(state.player.x, state.player.y - 34, 'MOVEMENT READY! NOW TURN A VALVE [E]', '#34d399');
    } else if (tut.step === 2 && state.valvesActivated >= 1) {
      tut.step = 3;
      playSfx('ui');
      spawnFloatingText(state.player.x, state.player.y - 34, 'VALVE OPENED! HOLD GREEN SAFE PRESSURE', '#34d399');
    } else if (tut.step === 3 && ac) {
      if (getPressureZone(ac.pressure, level) === 'SAFE') {
        tut.safeHoldTimer += dt;
        if (tut.safeHoldTimer >= 2.0) {
          tut.step = 4;
          playSfx('ui');
          spawnFloatingText(LOGICAL_WIDTH / 2, ARENA.y + 72, 'PRESSURE CONTROLLED! STERILIZING TRAY...', '#34d399');
        }
      }
    } else if (tut.step === 4 && ts) {
      const tray = ts.activeTray;
      if (tray && tray.stage === 'IN_CHAMBER' && tray.elapsed >= tray.requiredDuration * 0.45) {
        tut.step = 5;
        if (!tut.slagSpawned) {
          tut.slagSpawned = true;
          spawnCoolingSlagCrust(level, false, true);
          playSfx('ui');
          spawnFloatingText(LOGICAL_WIDTH / 2, ARENA.y + 72, 'WARNING: COOLING SLAG CRUST! STAY CLEAR!', '#fbbf24');
        }
      }
    } else if (tut.step === 5 && ts && ts.completedCount >= (level.targetTrays || 1)) {
      tut.active = false;
    }
  }

  function updateLevelProgression(dt, level) {
    if (state.levelTimeRemaining > 0) {
      state.levelTimeRemaining = Math.max(0, state.levelTimeRemaining - dt);
    }

    if (
      level.strictTimeLimit &&
      state.levelTimeRemaining <= 0 &&
      state.traySystem &&
      state.traySystem.completionDelayTimer <= 0 &&
      state.traySystem.completedCount < (level.targetTrays || 3)
    ) {
      state.failureReason = `TIME EXPIRED — ONLY ${state.traySystem.completedCount}/${level.targetTrays || 3} TRAYS STERILIZED!`;
      playSfx('gameover');
      setGameState(GAME_STATES.GAME_OVER);
      return;
    }

    const tut = state.tutorial;
    const tutBusy = !!(level.isTutorial && tut && tut.active && !tut.skipped);
    const progress = clamp(1 - state.levelTimeRemaining / Math.max(1, level.duration), 0, 1);

    // Enemy wave spawning (paused during Steps 1-3 of Level 1 Guided Starter)
    if (!tutBusy || tut.step >= 4) {
      state.spawnTimer -= dt;
      if (state.spawnTimer <= 0) {
        const interval = lerp(level.spawnIntervalStart, level.spawnIntervalEnd, progress);
        state.spawnTimer = state.levelTimeRemaining <= 0 ? interval * 0.85 : interval;
        if (state.enemies.length < level.maxEnemies) {
          spawnEnemyForLevel(level);
        }
      }
    }

    // Floor steam/molten grate vents (gentle, paused during initial Guided Starter steps)
    if (!tutBusy || tut.step >= 3) {
      state.ventTimer -= dt;
      if (state.ventTimer <= 0) {
        state.ventTimer = level.ventInterval;
        spawnFloorVents(level.ventBatchCount, level);
      }
    }

    // Periodic Dangerous Cooling Slag Crust Hazards
    if (!tutBusy || tut.step >= 5) {
      state.slagTimer -= dt;
      if (state.slagTimer <= 0) {
        state.slagTimer = level.slagInterval || Math.max(3.6, 6.2 - level.id * 0.7);
        const maxSlag = level.maxSlagHazards !== undefined ? level.maxSlagHazards : 99;
        const activeSlagCount = state.hazards.filter((h) => h.kind === 'slagCrust').length;
        if (activeSlagCount < maxSlag) {
          const allowCrit = level.allowCriticalSlag !== false && level.id >= 2;
          const isCritical = allowCrit && Math.random() < 0.38;
          spawnCoolingSlagCrust(level, isCritical, tutBusy);
        }
      }
    }

    // Cryo / Scrap pickups
    state.pickupTimer -= dt;
    if (state.pickupTimer <= 0) {
      state.pickupTimer = level.pickupInterval;
      if (state.pickups.length < 4) {
        spawnPickup(level, Math.random() < 0.62 ? 'cryo' : 'scrap');
      }
    }
  }

  function updatePlayer(dt, level) {
    const p = state.player;
    p.angle = Math.atan2(input.mouseY - p.y, input.mouseX - p.x);

    if (p.invulnTimer > 0) p.invulnTimer = Math.max(0, p.invulnTimer - dt);
    if (p.conveyorBumpCooldown > 0) p.conveyorBumpCooldown = Math.max(0, p.conveyorBumpCooldown - dt);
    if (p.fireCooldown > 0) p.fireCooldown = Math.max(0, p.fireCooldown - dt);
    if (p.dashCooldown > 0) p.dashCooldown = Math.max(0, p.dashCooldown - dt);
    if (p.overclockTimer > 0) p.overclockTimer = Math.max(0, p.overclockTimer - dt);
    if (p.recoil > 0) p.recoil = Math.max(0, p.recoil - dt * 28);
    if (p.workTimer > 0) p.workTimer = Math.max(0, p.workTimer - dt);

    // Overheat recovery
    if (p.overheated) {
      p.overheatTimer -= dt;
      p.heat = Math.max(0, p.heat - dt * 55);
      if (p.overheatTimer <= 0) {
        p.overheated = false;
        p.heat = 15;
        spawnFloatingText(p.x, p.y - 28, 'NOZZLE COOLED', '#22d3ee');
      }
    } else {
      // Passive radiator cooling (paused while standing directly over open molten grates)
      const onMoltenGrate = Boolean(level.lavaGrates && level.lavaGrates.some((gr) => pointInRect(p.x, p.y, gr)));
      if (!onMoltenGrate) {
        const coolingRate = input.mouseLeftDown ? 10 : 28;
        p.heat = Math.max(0, p.heat - dt * coolingRate);
      }
    }

    // Trigger Vent Dash (Space or Right Click)
    if (input.dashBuffered) {
      input.dashBuffered = false;
      if (p.dashCooldown <= 0 && p.dashActiveTimer <= 0) {
        triggerVentDash(p);
      }
    }

    // Movement integration (responsive acceleration + smooth exponential damping)
    if (p.dashActiveTimer > 0) {
      p.dashActiveTimer -= dt;
      const dashSpeed = 680;
      p.vx = p.dashDirX * dashSpeed;
      p.vy = p.dashDirY * dashSpeed;
      if (Math.random() < 0.85) {
        spawnParticle(p.x, p.y, -p.vx * 0.15, -p.vy * 0.15, 0.25, 6, '#22d3ee');
      }
    } else {
      const move = getMovementVector();
      const maxSpeed = p.overclockTimer > 0 ? 320 : 280;

      if (move.dx !== 0 || move.dy !== 0) {
        // Snappier acceleration when changing direction or accelerating from rest
        const dotDir = p.vx * move.dx + p.vy * move.dy;
        const accel = dotDir < 0 ? 3600 : 2550;
        p.vx += move.dx * accel * dt;
        p.vy += move.dy * accel * dt;
      } else {
        const damping = Math.exp(-14 * dt);
        p.vx *= damping;
        p.vy *= damping;
        if (Math.hypot(p.vx, p.vy) < 4) {
          p.vx = 0;
          p.vy = 0;
        }
      }

      const speed = Math.hypot(p.vx, p.vy);
      if (speed > maxSpeed) {
        p.vx = (p.vx / speed) * maxSpeed;
        p.vy = (p.vy / speed) * maxSpeed;
      }
    }

    const prevX = p.x;
    const prevY = p.y;
    p.x += p.vx * dt;
    p.y += p.vy * dt;

    // Conveyor belt gentle transport drift + Safe Cooling Zones + Dangerous Molten Grates
    p.safeZoneActive = false;
    p.dangerZoneActive = false;
    if (p.dashActiveTimer <= 0) {
      if (level.conveyors) {
        for (const cv of level.conveyors) {
          if (pointInRect(p.x, p.y, cv)) {
            p.x += cv.dirX * cv.speed * dt;
            p.y += cv.dirY * cv.speed * dt;
            break;
          }
        }
      }
      if (level.coolingPlatforms) {
        for (const cp of level.coolingPlatforms) {
          if (pointInRect(p.x, p.y, cp)) {
            p.safeZoneActive = true;
            p.heat = Math.max(0, p.heat - dt * 26);
            if (p.hp < p.maxHp) {
              p.hp = Math.min(p.maxHp, p.hp + dt * 2.2);
            }
            if (Math.random() < dt * 8) {
              spawnParticle(p.x + (Math.random() - 0.5) * 18, p.y + (Math.random() - 0.5) * 18, 0, -24, 0.4, 2.2, '#6ee7b7');
            }
            break;
          }
        }
      }
      if (!p.safeZoneActive && level.lavaGrates) {
        for (const gr of level.lavaGrates) {
          if (pointInRect(p.x, p.y, gr)) {
            p.dangerZoneActive = true;
            p.heat = Math.min(p.maxHeat, p.heat + dt * 13);
            if (p.heat >= p.maxHeat && !p.overheated) {
              p.overheated = true;
              p.overheatTimer = 1.5;
              spawnFloatingText(p.x, p.y - 24, 'GRATE OVERHEAT!', '#ff7b1c');
            }
            if (Math.random() < dt * 9) {
              spawnParticle(p.x + (Math.random() - 0.5) * 18, p.y + (Math.random() - 0.5) * 18, (Math.random() - 0.5) * 20, -30, 0.35, 2.2, '#ff7b1c');
            }
            break;
          }
        }
      }
    }

    // Enforce movement boundaries and stop inward velocity on solid obstacles
    constrainCircleToArena(p, true);
    for (const ob of level.obstacles) {
      resolveCircleRect(p, ob, true);
    }

    // Derive actual post-collision speed so worker stops walking animation against walls
    const movedDist = Math.hypot(p.x - prevX, p.y - prevY);
    if (state.tutorial && state.tutorial.active && !state.tutorial.skipped) {
      state.tutorial.distanceMoved += movedDist;
    }
    const actualSpeed = dt > 0 ? movedDist / dt : 0;
    const refMax = p.overclockTimer > 0 ? 320 : 280;
    const targetIntensity = clamp(actualSpeed / refMax, 0, 1);
    p.moveIntensity = lerp(p.moveIntensity, targetIntensity, Math.min(1, dt * 14));
    if (p.moveIntensity > 0.08 && p.dashActiveTimer <= 0) {
      p.walkCycle += dt * (6 + 6.5 * p.moveIntensity);
    }

    // Weapon firing (Left Mouse Button, KeyJ, or Mobile Touch Fire)
    if (input.touchFiring && state.enemies.length > 0) {
      const ne = [...state.enemies].sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))[0];
      if (ne) {
        input.mouseX = ne.x;
        input.mouseY = ne.y;
        p.angle = Math.atan2(ne.y - p.y, ne.x - p.x);
      }
    }
    const wantsFire = input.mouseLeftDown || input.touchFiring || input.keys.has('KeyJ');
    if (wantsFire && p.fireCooldown <= 0 && !p.overheated && p.dashActiveTimer <= 0) {
      fireCryoBolt(p);
    }

    // Determine worker animation state: working > walking > idle
    if (p.workTimer > 0 || p.dashActiveTimer > 0 || wantsFire) {
      p.animState = 'working';
    } else if (p.moveIntensity > 0.12) {
      p.animState = 'walking';
    } else {
      p.animState = 'idle';
    }
  }

  function updateMachinery(dt, level) {
    if (state.manifoldSyncTimer > 0) {
      state.manifoldSyncTimer = Math.max(0, state.manifoldSyncTimer - dt);
    }

    for (const m of state.machinery) {
      if (m.cooldown > 0) m.cooldown = Math.max(0, m.cooldown - dt);
      if (m.activeFlash > 0) m.activeFlash = Math.max(0, m.activeFlash - dt * 2.2);
    }

    // Update interactive steam valves around each autoclave target
    const openCounts = [0, 0, 0];
    for (const v of state.valves) {
      if (v.cooldown > 0) v.cooldown = Math.max(0, v.cooldown - dt);
      if (v.flash > 0) v.flash = Math.max(0, v.flash - dt * 2.4);
      if (v.spinVel > 0.05) {
        v.angle += v.spinVel * dt;
        v.spinVel *= Math.exp(-3.4 * dt);
      } else {
        v.spinVel = 0;
      }

      if (v.openTimer > 0) {
        v.openTimer = Math.max(0, v.openTimer - dt);
        const tIdx = v.targetIndex || 0;
        openCounts[tIdx] = (openCounts[tIdx] || 0) + 1;
        // Continuous steam release particles while valve is open
        if (Math.random() < dt * 26) {
          const sx = v.x + v.dirX * 10 + (Math.random() - 0.5) * 8;
          const sy = v.y + v.dirY * 10 + (Math.random() - 0.5) * 8;
          const svx = v.dirX * (58 + Math.random() * 40) + (Math.random() - 0.5) * 26;
          const svy = v.dirY * (58 + Math.random() * 40) - 22 - Math.random() * 18;
          spawnSmokePuff(sx, sy, svx, svy, 6, 26, 0.85, 'rgba(226, 232, 240, 0.34)');
          if (Math.random() < 0.35) {
            spawnParticle(sx, sy, svx * 1.1, svy * 1.1, 0.35, 2.5, '#67e8f9');
          }
        }
      }
    }

    // Simulate all target autoclaves (1 in Sectors 1 & 3, 2 split targets in Sector 2)
    const acList = state.autoclaves && state.autoclaves.length > 0 ? state.autoclaves : [state.mainAutoclave];
    const avgPressure =
      acList.length > 1 ? acList.reduce((acc, item) => acc + item.pressure, 0) / acList.length : acList[0].pressure;

    for (let idx = 0; idx < acList.length; idx++) {
      const ac = acList[idx];
      const mainMachine = state.machinery[ac.machineIndex] || state.machinery.find((m) => m.isMainAutoclave);
      if (!ac || !mainMachine) continue;

      if (ac.surgeFlash > 0) ac.surgeFlash = Math.max(0, ac.surgeFlash - dt * 2.0);
      ac.displayPressure = lerp(ac.displayPressure, ac.pressure, Math.min(1, dt * 8));

      if (ac.ventTimer > 0) {
        ac.ventTimer -= dt;
        ac.doorOpen = lerp(ac.doorOpen, 1, Math.min(1, dt * 8));
        // Blast steam from the 4 side pipes while doors are open
        if (Math.random() < dt * 28) {
          const pipeOffsets = [
            { dx: -mainMachine.w / 2 - 12, dy: -28, vx: -75, vy: -18 },
            { dx: mainMachine.w / 2 + 12, dy: -28, vx: 75, vy: -18 },
            { dx: -mainMachine.w / 2 - 12, dy: 24, vx: -75, vy: 18 },
            { dx: mainMachine.w / 2 + 12, dy: 24, vx: 75, vy: 18 }
          ];
          const po = pipeOffsets[Math.floor(Math.random() * pipeOffsets.length)];
          spawnSmokePuff(
            mainMachine.x + mainMachine.w / 2 + po.dx,
            mainMachine.y + mainMachine.h / 2 + po.dy,
            po.vx,
            po.vy,
            8,
            30,
            0.75,
            'rgba(226, 232, 240, 0.34)'
          );
        }
      } else {
        ac.doorOpen = lerp(ac.doorOpen, 0, Math.min(1, dt * 6));
        const openForThis = openCounts[idx] || 0;
        let baseRate = (level.pressureRate !== undefined ? level.pressureRate : (3.2 + level.id * 0.7)) + (ac.driftBias || 0);
        // Remaining targets face escalating thermal backpressure as partner chambers finish
        const multiTarget = Boolean(level.dualTargets || level.multiTarget || acList.length > 1);
        if (multiTarget && state.traySystem.completedCount >= 1 && !ac.trayCompleted) {
          baseRate += state.traySystem.completedCount * 0.75;
        }
        if (state.manifoldSyncTimer > 0) {
          baseRate *= 0.45;
          ac.pressure = lerp(ac.pressure, avgPressure, Math.min(1, dt * 1.8));
        }
        const effectiveRate = Math.max(-2.8, baseRate - openForThis * 2.8);
        ac.pressure = clamp(ac.pressure + effectiveRate * dt, 0, 100);

        if (ac.pressure >= 100) {
          triggerAutoclaveOverpressure(mainMachine, ac);
        }
      }

      updateTrayForAutoclave(dt, level, mainMachine, ac);
    }

    updateTraySystemGlobal(dt, level);

    // Warning Alarm SFX when any active chamber hits critical pressure danger
    if (audio.alarmSfxTimer > 0) {
      audio.alarmSfxTimer = Math.max(0, audio.alarmSfxTimer - dt);
    }
    const band = getPressureBand(level);
    const anyAlarm = acList.some(
      (a) => !a.trayCompleted && (a.pressure >= band.high || a.pressure < Math.min(20, band.low))
    );
    if (anyAlarm && audio.alarmSfxTimer <= 0) {
      audio.alarmSfxTimer = 2.0;
      playSfx('alarm');
    }

    if (input.interactBuffered) {
      input.interactBuffered = false;
      const p = state.player;
      const nearestValve = findNearestInteractableValve(p.x, p.y);
      const nearestMachine = findNearestInteractableMachine(p.x, p.y);

      if (nearestValve && (!nearestMachine || Math.hypot(p.x - nearestValve.x, p.y - nearestValve.y) <= 44)) {
        activateSteamValve(nearestValve);
      } else if (nearestMachine) {
        interactWithMachinery(nearestMachine);
      }
    }
  }

  function createSealedTray(trayNum, duration, machine) {
    const cx = machine ? machine.x + machine.w / 2 : 640;
    const cy = machine ? machine.y + machine.h / 2 : ARENA.y + ARENA.h / 2;
    const compactRail = Boolean(state.autoclaves && state.autoclaves.length >= 3);
    const railLen = compactRail ? 96 : 118;
    const startX = machine ? machine.x - railLen + 12 : 462;
    const exitEndX = machine ? machine.x + machine.w + railLen - 2 : 828;
    return {
      number: trayNum,
      targetId: machine ? (machine.targetIndex || 0) : 0,
      stage: 'ENTERING',
      status: 'ENTERING',
      x: startX,
      y: cy,
      centerX: cx,
      exitEndX,
      elapsed: 0,
      requiredDuration: duration || 6.0,
      outOfBandTimer: 0,
      stampScale: 0,
      flash: 0,
      alpha: 1
    };
  }

  function updateTraySystemGlobal(dt, level) {
    const ts = state.traySystem;
    if (!ts) return;

    // Update exiting trays along their respective discharge rails
    for (let i = ts.exitingTrays.length - 1; i >= 0; i--) {
      const et = ts.exitingTrays[i];
      et.x += 135 * dt;
      if (et.flash > 0) et.flash = Math.max(0, et.flash - dt * 1.8);
      if (et.stampScale < 1) et.stampScale = Math.min(1, et.stampScale + dt * 5);
      const limitX = et.exitEndX || 828;
      if (et.x > limitX - 33) {
        et.alpha = Math.max(0, et.alpha - dt * 2.5);
      }
      if (et.alpha <= 0 || et.x > limitX) {
        ts.exitingTrays.splice(i, 1);
      }
    }

    // Sync activeTray summary pointer for legacy/HUD helpers
    const firstActive = state.autoclaves.find((a) => a.activeTray);
    ts.activeTray = firstActive ? firstActive.activeTray : null;

    // Handle sector completion celebration delay
    if (ts.completionDelayTimer > 0) {
      ts.completionDelayTimer -= dt;
      if (ts.completionDelayTimer <= 0) {
        const timeBonus = Math.ceil(state.levelTimeRemaining) * 10;
        state.score += 500 * level.id + timeBonus;
        state.levelCompletionTime = state.survivalTime;
        playSfx('clear');
        if (state.levelIndex + 1 >= LEVELS.length) {
          unlockLevelProgress(LEVELS.length);
          setGameState(GAME_STATES.VICTORY);
        } else {
          unlockLevelProgress(level.id + 1);
          setGameState(GAME_STATES.LEVEL_COMPLETE);
        }
      }
    }
  }

  function updateTrayForAutoclave(dt, level, mainMachine, ac) {
    const ts = state.traySystem;
    if (!ts || ac.trayCompleted) return;
    const targetTrays = level.targetTrays || 3;
    const centerX = mainMachine.x + mainMachine.w / 2;
    const centerY = mainMachine.y + mainMachine.h / 2;

    const tray = ac.activeTray;
    if (!tray) return;

    if (tray.flash > 0) tray.flash = Math.max(0, tray.flash - dt * 2.4);

    if (tray.stage === 'ENTERING') {
      tray.status = 'ENTERING';
      tray.x = Math.min(centerX, tray.x + 175 * dt);
      ac.trayProgress = 0;
      if (tray.x >= centerX - 2) {
        tray.x = centerX;
        tray.stage = 'IN_CHAMBER';
        tray.status = 'STERILIZING';
      }
      return;
    }

    // Inside chamber: strictly require SAFE PRESSURE BAND for required duration
    const zone = getPressureZone(ac.pressure, level);
    if (zone === 'SAFE') {
      tray.status = 'STERILIZING';
      tray.outOfBandTimer = Math.max(0, tray.outOfBandTimer - dt * 1.4);
      tray.elapsed += dt;
      if (level.isTutorial && state.tutorial && state.tutorial.active && !state.tutorial.skipped && state.tutorial.step < 5) {
        tray.elapsed = Math.min(tray.elapsed, tray.requiredDuration * 0.72);
      }
      ac.trayProgress = clamp(tray.elapsed / tray.requiredDuration, 0, 1);

      if (Math.random() < dt * 10) {
        spawnSmokePuff(
          mainMachine.x + (Math.random() < 0.5 ? 36 : mainMachine.w - 36),
          mainMachine.y - 10,
          (Math.random() - 0.5) * 20,
          -34 - Math.random() * 20,
          5,
          20,
          0.75,
          'rgba(167, 243, 208, 0.25)'
        );
      }

      if (tray.elapsed >= tray.requiredDuration) {
        tray.status = 'STERILIZED';
        tray.stage = 'EXITING';
        tray.flash = 1.0;
        tray.stampScale = 0.2;

        ts.completedCount += 1;
        state.totalTraysCompleted += 1;
        const multiTarget = Boolean(level.dualTargets || level.multiTarget);
        ac.traysSterilized += 1;
        ac.trayProgress = multiTarget ? 1 : 0;
        ac.ventTimer = Math.max(ac.ventTimer, 1.35);

        state.score += 250;
        state.player.hp = Math.min(state.player.maxHp, state.player.hp + 8);
        playSfx('sterilized');
        spawnShockwave(centerX, centerY, 130, '#10b981');
        spawnBurst(centerX, centerY, 16, '#34d399', 180);
        spawnFloatingText(
          centerX,
          mainMachine.y - 26,
          `TRAY #${tray.number} STERILIZED! (${ts.completedCount}/${targetTrays}) +250`,
          '#34d399'
        );

        ts.exitingTrays.push(tray);

        if (ts.completedCount >= targetTrays) {
          ac.activeTray = null;
          ac.trayCompleted = true;
          ts.completionDelayTimer = 0.95;
        } else if (multiTarget) {
          // Multi-target challenge: this chamber's tray is finished; keep remaining chambers active
          ac.activeTray = null;
          ac.trayCompleted = true;
        } else {
          ac.activeTray = createSealedTray(ts.completedCount + 1, tray.requiredDuration, mainMachine);
        }
      }
    } else {
      const graceTime = level.multiTarget ? 1.55 : level.dualTargets ? 1.55 : 1.15;
      tray.status = 'UNSTABLE';
      tray.outOfBandTimer += dt;
      ac.trayProgress = clamp(tray.elapsed / tray.requiredDuration, 0, 1);

      if (tray.outOfBandTimer >= graceTime) {
        tray.status = 'FAILED';
        tray.stage = 'EXITING';
        tray.flash = 1.0;
        tray.stampScale = 0.2;
        ts.failedCount += 1;
        ac.trayProgress = 0;

        playSfx('fail');
        addCameraShake(4.5);
        spawnShockwave(centerX, centerY, 105, '#ff3b2f');
        spawnBurst(centerX, centerY, 12, '#ff4d2e', 150);
        spawnFloatingText(
          centerX,
          mainMachine.y - 26,
          `TRAY #${tray.number} FAILED! KEEP SAFE PRESSURE`,
          '#ff3b2f'
        );

        ts.exitingTrays.push(tray);
        ac.activeTray = createSealedTray(tray.number, tray.requiredDuration, mainMachine);
      }
    }
  }

  function findNearestInteractableValve(px, py) {
    let best = null;
    let bestDist = 44;
    for (const v of state.valves) {
      const dist = Math.hypot(px - v.x, py - v.y);
      if (dist <= bestDist) {
        bestDist = dist;
        best = v;
      }
    }
    return best;
  }

  function activateSteamValve(valve) {
    const p = state.player;
    if (valve.cooldown > 0) {
      spawnFloatingText(valve.x, valve.y - 18, `RESETTING ${Math.ceil(valve.cooldown)}s`, '#94a3b8');
      playSfx('ui');
      return;
    }

    valve.cooldown = valve.maxCooldown;
    valve.openTimer = 3.6;
    valve.spinVel = 15.0;
    valve.flash = 1.0;

    state.valvesActivated += 1;
    state.levelValveActivations += 1;
    state.score += 120;

    // Directly relieve linked target autoclave pressure & trigger header backpressure
    const tIdx = valve.targetIndex || 0;
    const targetAc = (state.autoclaves && state.autoclaves[tIdx]) || state.mainAutoclave;
    const dropAmt = state.autoclaves.length >= 3 ? 16 : 15;
    if (targetAc) {
      targetAc.pressure = Math.max(5, targetAc.pressure - dropAmt);
    }
    if (state.autoclaves && state.autoclaves.length > 1 && state.manifoldSyncTimer <= 0) {
      if (state.autoclaves.length >= 3) {
        const nextIdx = (tIdx + 1) % state.autoclaves.length;
        state.autoclaves[nextIdx].pressure = Math.min(96, state.autoclaves[nextIdx].pressure + 4);
      } else {
        for (let i = 0; i < state.autoclaves.length; i++) {
          if (i !== tIdx) {
            state.autoclaves[i].pressure = Math.min(96, state.autoclaves[i].pressure + 6);
          }
        }
      }
    }
    p.workTimer = 0.38;
    p.heat = Math.max(0, p.heat - 25);
    if (p.overheated && p.heat < 40) {
      p.overheated = false;
      p.overheatTimer = 0;
    }

    playSfx('valve');
    addCameraShake(3.5);
    spawnShockwave(valve.x, valve.y, 72, '#22d3ee');
    spawnBurst(valve.x, valve.y, 12, '#a5f3fc', 145);
    const linkGain = state.autoclaves.length >= 3 ? 4 : 6;
    const labelSuffix = state.autoclaves.length > 1 && state.manifoldSyncTimer <= 0 ? ` (-${dropAmt}% / +${linkGain}% LINK)` : ' -15% PRESS';
    spawnFloatingText(valve.x, valve.y - 22, `VALVE #${state.levelValveActivations} OPEN!${labelSuffix}`, '#22d3ee');

    // Special Conveyor Reversal Mechanic (Every 3rd activation reverses adjacent conveyors; next activation restores normal)
    applyConveyorReversalCycle(valve);
  }

  function findAdjacentConveyors(valve) {
    if (!state.conveyors || state.conveyors.length === 0) return [];
    const ranked = state.conveyors
      .map((cv) => {
        const cx = clamp(valve.x, cv.x, cv.x + cv.w);
        const cy = clamp(valve.y, cv.y, cv.y + cv.h);
        return { cv, dist: Math.hypot(valve.x - cx, valve.y - cy) };
      })
      .sort((a, b) => a.dist - b.dist);
    const nearby = ranked.filter((item) => item.dist <= 235).map((item) => item.cv);
    return nearby.length > 0 ? nearby : [ranked[0].cv];
  }

  function applyConveyorReversalCycle(valve) {
    if (!state.conveyors || state.conveyors.length === 0) return;
    const count = state.levelValveActivations;
    const mod = count % 3;

    if (count > 0 && mod === 0) {
      // Activations 3, 6, 9...: Reverse adjacent conveyor lanes!
      const targets = findAdjacentConveyors(valve);
      for (const cv of targets) {
        cv.reversed = true;
        cv.dirX = -cv.baseDirX;
        cv.dirY = -cv.baseDirY;
        cv.reverseFlash = 1.0;
        spawnShockwave(cv.x + cv.w / 2, cv.y + cv.h / 2, 110, '#ff4d2e');
        spawnBurst(cv.x + cv.w / 2, cv.y + cv.h / 2, 14, '#22d3ee', 165);
      }
      state.conveyorReversalBannerTimer = 3.2;
      playSfx('reverse');
      addCameraShake(4.8);
      spawnFloatingText(
        LOGICAL_WIDTH / 2,
        ARENA.y + 84,
        `! ACTIVATION #${count}: ADJACENT CONVEYORS REVERSED !`,
        '#ff4d2e'
      );
    } else if (mod === 1 && count > 1) {
      // Activations 4, 7, 10...: Restore normal conveyor direction after reversal
      let restoredAny = false;
      for (const cv of state.conveyors) {
        if (cv.reversed) {
          cv.reversed = false;
          cv.dirX = cv.baseDirX;
          cv.dirY = cv.baseDirY;
          cv.reverseFlash = 0.85;
          restoredAny = true;
        }
      }
      if (restoredAny) {
        playSfx('ui');
        spawnFloatingText(
          LOGICAL_WIDTH / 2,
          ARENA.y + 84,
          `ACTIVATION #${count}: CONVEYOR LANES RESTORED (NORMAL)`,
          '#34d399'
        );
      }
    } else if (mod === 2) {
      // Activations 2, 5, 8...: Clear pre-reversal warning before the 3rd activation!
      for (const cv of state.conveyors) {
        cv.reversed = false;
        cv.dirX = cv.baseDirX;
        cv.dirY = cv.baseDirY;
      }
      playSfx('ui');
      spawnFloatingText(
        LOGICAL_WIDTH / 2,
        ARENA.y + 84,
        '! WARNING: NEXT VALVE ACTIVATION REVERSES CONVEYORS !',
        '#fbbf24'
      );
    }
  }

  function triggerAutoclaveOverpressure(machine, ac) {
    ac.pressure = 72;
    ac.surgeFlash = 1.0;
    const cx = machine.x + machine.w / 2;
    const cy = machine.y + machine.h / 2;

    addCameraShake(7);
    playSfx('explode');
    spawnShockwave(cx, cy, 150, '#ff4d2e');
    spawnBurst(cx, cy, 18, '#ff7b1c', 210);
    spawnFloatingText(cx, machine.y - 24, 'AUTOCLAVE SURGE!', '#ff3b2f');

    // Spawn 3 telegraphed slag eruptions around the central chamber
    for (let k = 0; k < 3; k++) {
      const a = Math.random() * Math.PI * 2 + (k * Math.PI * 2) / 3;
      const dist = 128 + Math.random() * 50;
      spawnMortarZone(cx + Math.cos(a) * dist, cy + Math.sin(a) * dist);
    }
  }

  function findNearestInteractableMachine(px, py) {
    let best = null;
    let bestDist = 52;
    for (const m of state.machinery) {
      const closestX = clamp(px, m.x, m.x + m.w);
      const closestY = clamp(py, m.y, m.y + m.h);
      const dist = Math.hypot(px - closestX, py - closestY);
      if (dist <= bestDist) {
        bestDist = dist;
        best = m;
      }
    }
    return best;
  }

  function interactWithMachinery(machine) {
    const p = state.player;
    if (machine.cooldown > 0) {
      spawnFloatingText(machine.x + machine.w / 2, machine.y - 14, `RECHARGING ${Math.ceil(machine.cooldown)}s`, '#94a3b8');
      playSfx('ui');
      return;
    }

    machine.cooldown = machine.maxCooldown;
    machine.activeFlash = 1.0;

    const cx = machine.x + machine.w / 2;
    const cy = machine.y + machine.h / 2;

    if (machine.isManifold) {
      const band = getPressureBand(getCurrentLevelConfig());
      const acList = state.autoclaves && state.autoclaves.length > 0 ? state.autoclaves : [state.mainAutoclave];
      const avg = acList.reduce((acc, item) => acc + item.pressure, 0) / Math.max(1, acList.length);
      const targetAvg = clamp(avg, band.low + 5, band.high - 5);
      for (const a of acList) {
        a.pressure = targetAvg;
        a.ventTimer = Math.max(a.ventTimer, 0.85);
      }
      state.manifoldSyncTimer = 4.0;
      p.workTimer = 0.45;
      p.heat = 0;
      p.overheated = false;
      p.overheatTimer = 0;
      p.hp = Math.min(p.maxHp, p.hp + 10);
      state.score += 220;
      playSfx('vent');
      addCameraShake(4.5);
      spawnShockwave(cx, cy, 150, '#22d3ee');
      spawnBurst(cx, cy, 18, '#67e8f9', 180);
      spawnFloatingText(cx, machine.y - 22, `MANIFOLD SYNCED (${Math.round(targetAvg)}%) +4s LOCK`, '#22d3ee');
      return;
    }

    if (machine.isMainAutoclave) {
      const ac = (state.autoclaves && state.autoclaves[machine.targetIndex || 0]) || state.mainAutoclave;
      const band = getPressureBand(getCurrentLevelConfig());
      const isLow = ac.pressure < band.low;

      if (isLow) {
        ac.pressure = clamp(ac.pressure + 26, band.low + 4, band.high - 4);
        p.workTimer = 0.45;
        state.score += 180;
        playSfx('vent');
        addCameraShake(4);
        spawnShockwave(cx, cy, 130, '#f59e0b');
        spawnBurst(cx, cy, 16, '#fbbf24', 170);
        spawnFloatingText(cx, machine.y - 22, `${machine.label} PRESSURIZED! +26%`, '#fbbf24');
      } else {
        ac.pressure = clamp(ac.pressure - 28, band.low + 4, band.high - 6);
        ac.ventTimer = 1.65;

        p.workTimer = 0.48;
        p.heat = 0;
        p.overheated = false;
        p.overheatTimer = 0;
        p.hp = Math.min(p.maxHp, p.hp + 12);
        state.score += 240;

        playSfx('vent');
        addCameraShake(6);
        spawnShockwave(cx, cy, 155, '#22d3ee');
        spawnBurst(cx, cy, 20, '#67e8f9', 200);
        spawnFloatingText(cx, machine.y - 22, `${machine.label} BALANCED! +12 HULL`, '#22d3ee');

        for (const e of state.enemies) {
          const dist = Math.hypot(e.x - cx, e.y - cy);
          if (dist < 155 && dist > 0.01) {
            const push = (1 - dist / 155) * 420;
            e.vx += ((e.x - cx) / dist) * push;
            e.vy += ((e.y - cy) / dist) * push;
            e.hp -= 28;
          }
        }
      }
      return;
    }

    p.workTimer = 0.42;
    p.heat = 0;
    p.overheated = false;
    p.overheatTimer = 0;
    p.hp = Math.min(p.maxHp, p.hp + 10);
    state.score += 150;
    if (state.levelTimeRemaining > 1.0) {
      state.levelTimeRemaining = Math.max(0.5, state.levelTimeRemaining - 2.0);
    }

    playSfx('vent');
    addCameraShake(4);
    spawnShockwave(cx, cy, 110, '#22d3ee');
    spawnBurst(cx, cy, 14, '#67e8f9', 160);
    spawnFloatingText(cx, machine.y - 16, 'VALVE VENTED! +10 HULL / -2s', '#22d3ee');

    // Push back nearby enemies when autoclave vents steam
    for (const e of state.enemies) {
      const dist = Math.hypot(e.x - cx, e.y - cy);
      if (dist < 115 && dist > 0.01) {
        const push = (1 - dist / 115) * 340;
        e.vx += ((e.x - cx) / dist) * push;
        e.vy += ((e.y - cy) / dist) * push;
        e.hp -= 15;
      }
    }
  }

  // ============================================================================
  // 8B. REUSABLE MULTI-LANE INDUSTRIAL CONVEYOR BELT SYSTEM
  // ============================================================================

  function initConveyorsForLevel(level) {
    state.beltTrays = [];
    const cfgs = level.conveyors || [];
    state.conveyors = cfgs.map((cfg, idx) => {
      const lanes = Math.max(1, cfg.lanes || 1);
      const interval = cfg.spawnInterval || 3.2;
      const laneTimers = [];
      for (let l = 0; l < lanes; l++) {
        laneTimers.push(0.4 + l * (interval * 0.45));
      }
      return {
        ...cfg,
        id: cfg.id || `CONV-${idx + 1}`,
        baseDirX: cfg.dirX,
        baseDirY: cfg.dirY,
        reversed: false,
        reverseFlash: 0,
        beltOffset: 0,
        lanes,
        spawnInterval: interval,
        laneTimers,
        rollerPhase: 0,
        nextTraySeq: 1
      };
    });

    // Seed initial trays so belts look active on level entry
    for (const cv of state.conveyors) {
      for (let l = 0; l < cv.lanes; l++) {
        spawnBeltTray(cv, l, 0.28 + l * 0.34);
      }
    }
  }

  function getConveyorLaneBounds(cv, laneIdx) {
    const lanes = Math.max(1, cv.lanes || 1);
    if (cv.dirX !== 0) {
      const laneH = cv.h / lanes;
      return {
        x: cv.x,
        y: cv.y + laneIdx * laneH,
        w: cv.w,
        h: laneH,
        center: cv.y + (laneIdx + 0.5) * laneH
      };
    }
    const laneW = cv.w / lanes;
    return {
      x: cv.x + laneIdx * laneW,
      y: cv.y,
      w: laneW,
      h: cv.h,
      center: cv.x + (laneIdx + 0.5) * laneW
    };
  }

  function spawnBeltTray(cv, laneIdx, progressRatio) {
    const lane = getConveyorLaneBounds(cv, laneIdx);
    const tProg = clamp(progressRatio || 0, 0, 0.85);
    const margin = 18;
    let x = lane.center;
    let y = lane.center;

    if (cv.dirX !== 0) {
      const startX = cv.dirX > 0 ? cv.x + margin : cv.x + cv.w - margin;
      const endX = cv.dirX > 0 ? cv.x + cv.w - margin : cv.x + margin;
      x = lerp(startX, endX, tProg);
    } else {
      const startY = cv.dirY > 0 ? cv.y + margin : cv.y + cv.h - margin;
      const endY = cv.dirY > 0 ? cv.y + cv.h - margin : cv.y + margin;
      y = lerp(startY, endY, tProg);
    }

    state.beltTrays.push({
      conveyorId: cv.id,
      laneIndex: laneIdx,
      seq: cv.nextTraySeq++,
      x,
      y,
      vx: 0,
      vy: 0,
      radius: 10,
      blocked: false,
      stallTimer: 0,
      alpha: 1
    });
  }

  function updateConveyorSystem(dt, level) {
    if (state.conveyorReversalBannerTimer > 0) {
      state.conveyorReversalBannerTimer = Math.max(0, state.conveyorReversalBannerTimer - dt);
    }

    // Subtle rhythmic industrial belt roller pulse while conveyors operate
    if (state.conveyors.length > 0 && state.gameState === GAME_STATES.PLAYING) {
      audio.conveyorSfxTimer -= dt;
      if (audio.conveyorSfxTimer <= 0) {
        const avgSpeed = state.conveyors.reduce((acc, c) => acc + c.speed, 0) / state.conveyors.length;
        audio.conveyorSfxTimer = clamp(42 / Math.max(20, avgSpeed), 0.45, 0.85);
        playSfx('conveyor');
      }
    }

    for (const cv of state.conveyors) {
      const dirSign = cv.reversed ? -1 : 1;
      cv.beltOffset += dirSign * cv.speed * dt;
      cv.rollerPhase += dirSign * cv.speed * dt * 0.08;
      if (cv.reverseFlash > 0) {
        cv.reverseFlash = Math.max(0, cv.reverseFlash - dt * 1.4);
      }

      for (let l = 0; l < cv.lanes; l++) {
        cv.laneTimers[l] -= dt;
        if (cv.laneTimers[l] <= 0) {
          cv.laneTimers[l] = cv.spawnInterval;
          // Avoid spawning on top of an occupied entry zone
          const entryBlocked = state.beltTrays.some((tr) => {
            if (tr.conveyorId !== cv.id || tr.laneIndex !== l) return false;
            if (cv.dirX !== 0) {
              const entryX = cv.dirX > 0 ? cv.x + 18 : cv.x + cv.w - 18;
              return Math.abs(tr.x - entryX) < 34;
            }
            const entryY = cv.dirY > 0 ? cv.y + 18 : cv.y + cv.h - 18;
            return Math.abs(tr.y - entryY) < 34;
          });
          if (!entryBlocked && state.beltTrays.length < 28) {
            spawnBeltTray(cv, l, 0);
          }
        }
      }
    }

    for (let i = state.beltTrays.length - 1; i >= 0; i--) {
      const tray = state.beltTrays[i];
      const cv = state.conveyors.find((c) => c.id === tray.conveyorId);
      if (!cv) {
        state.beltTrays.splice(i, 1);
        continue;
      }

      tray.vx = cv.dirX * cv.speed;
      tray.vy = cv.dirY * cv.speed;
      tray.x += tray.vx * dt;
      tray.y += tray.vy * dt;
      tray.blocked = false;

      resolveBeltTrayCollisions(tray, cv, level);

      if (tray.blocked) {
        tray.stallTimer += dt;
        if (Math.random() < dt * 3.5) {
          spawnParticle(tray.x, tray.y, -tray.vx * 0.3, -tray.vy * 0.3, 0.22, 2, '#fbbf24');
        }
      } else {
        tray.stallTimer = 0;
      }

      // Fade and recycle tray cleanly at exit roller
      const pastExit =
        (cv.dirX > 0 && tray.x > cv.x + cv.w - 12) ||
        (cv.dirX < 0 && tray.x < cv.x + 12) ||
        (cv.dirY > 0 && tray.y > cv.y + cv.h - 12) ||
        (cv.dirY < 0 && tray.y < cv.y + 12);

      if (pastExit) {
        tray.alpha -= dt * 4.5;
        if (tray.alpha <= 0) {
          state.beltTrays.splice(i, 1);
        }
      }
    }
  }

  function resolveBeltTrayCollisions(tray, cv, level) {
    // 1. Collision detection between belt trays and solid obstacles
    for (const ob of level.obstacles) {
      if (resolveCircleRect(tray, ob, false)) {
        tray.blocked = true;
      }
    }

    // 2. Prevent trays in the same conveyor lane from overlapping a stopped/leading tray
    for (const other of state.beltTrays) {
      if (other === tray || other.conveyorId !== tray.conveyorId || other.laneIndex !== tray.laneIndex) {
        continue;
      }
      const dx = other.x - tray.x;
      const dy = other.y - tray.y;
      const ahead = dx * cv.dirX + dy * cv.dirY;
      if (ahead > 0 && ahead < 26) {
        const pushBack = 26 - ahead;
        tray.x -= cv.dirX * pushBack;
        tray.y -= cv.dirY * pushBack;
        tray.blocked = true;
      }
    }

    // 3. Keep trays smoothly clear of arena bounds
    constrainCircleToArena(tray, false);
  }

  function triggerVentDash(p) {
    const move = getMovementVector();
    let dx = move.dx;
    let dy = move.dy;
    if (dx === 0 && dy === 0) {
      dx = Math.cos(p.angle);
      dy = Math.sin(p.angle);
    }

    p.dashDirX = dx;
    p.dashDirY = dy;
    p.dashActiveTimer = 0.17;
    p.dashCooldown = p.dashMaxCooldown;
    p.workTimer = 0.28;
    p.invulnTimer = Math.max(p.invulnTimer, 0.28);
    p.heat = Math.max(0, p.heat - 35);
    if (p.overheated && p.heat < 40) {
      p.overheated = false;
      p.overheatTimer = 0;
    }

    playSfx('dash');
    addCameraShake(5);

    // Cryo Purge Ring: knocks back enemies and extinguishes enemy sparks nearby
    const purgeRadius = 118;
    spawnShockwave(p.x, p.y, purgeRadius, '#22d3ee');
    for (const enemy of state.enemies) {
      const dist = Math.hypot(enemy.x - p.x, enemy.y - p.y);
      if (dist < purgeRadius && dist > 0.01) {
        const push = (1 - dist / purgeRadius) * 420;
        enemy.vx += ((enemy.x - p.x) / dist) * push;
        enemy.vy += ((enemy.y - p.y) / dist) * push;
        enemy.hp -= 12;
      }
    }
    state.projectiles = state.projectiles.filter((proj) => {
      if (proj.fromPlayer) return true;
      return Math.hypot(proj.x - p.x, proj.y - p.y) > purgeRadius;
    });
  }

  function fireCryoBolt(p) {
    const overclock = p.overclockTimer > 0;
    p.fireCooldown = overclock ? 0.085 : 0.135;
    p.recoil = 5;
    p.workTimer = 0.22;
    p.heat = Math.min(p.maxHeat, p.heat + (overclock ? 2.5 : 5.2));

    if (p.heat >= p.maxHeat) {
      p.overheated = true;
      p.overheatTimer = 1.05;
      spawnFloatingText(p.x, p.y - 30, 'OVERHEATED!', '#ff5a36');
    }

    const muzzleDist = p.radius + 10;
    const bx = p.x + Math.cos(p.angle) * muzzleDist;
    const by = p.y + Math.sin(p.angle) * muzzleDist;
    const spread = (Math.random() - 0.5) * (overclock ? 0.08 : 0.045);
    const shotAngle = p.angle + spread;
    const speed = 780;

    state.projectiles.push({
      fromPlayer: true,
      x: bx,
      y: by,
      vx: Math.cos(shotAngle) * speed,
      vy: Math.sin(shotAngle) * speed,
      radius: overclock ? 6 : 5,
      damage: overclock ? 28 : 22,
      life: 1.4,
      color: overclock ? '#67e8f9' : '#22d3ee'
    });

    if (overclock) {
      // Twin side cryo needles during Overclock
      for (const offset of [-0.14, 0.14]) {
        const a = p.angle + offset;
        state.projectiles.push({
          fromPlayer: true,
          x: bx,
          y: by,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed,
          radius: 4,
          damage: 14,
          life: 1.1,
          color: '#a5f3fc'
        });
      }
    }

    for (let i = 0; i < 3; i++) {
      const sa = p.angle + (Math.random() - 0.5) * 0.7;
      const sp = 90 + Math.random() * 140;
      spawnParticle(bx, by, Math.cos(sa) * sp, Math.sin(sa) * sp, 0.16, 3, '#67e8f9');
    }

    playSfx('shoot');
  }

  function updateProjectiles(dt) {
    for (let i = state.projectiles.length - 1; i >= 0; i--) {
      const proj = state.projectiles[i];
      proj.x += proj.vx * dt;
      proj.y += proj.vy * dt;
      proj.life -= dt;

      if (proj.fromPlayer && Math.random() < 0.45) {
        spawnParticle(proj.x, proj.y, -proj.vx * 0.04, -proj.vy * 0.04, 0.14, 2.5, proj.color);
      }

      if (
        proj.life <= 0 ||
        proj.x < ARENA.x ||
        proj.x > ARENA.x + ARENA.w ||
        proj.y < ARENA.y ||
        proj.y > ARENA.y + ARENA.h
      ) {
        spawnBurst(proj.x, proj.y, 4, proj.color, 90);
        state.projectiles.splice(i, 1);
      }
    }
  }

  // ============================================================================
  // 7. ENEMY SPAWNING & AI BEHAVIORS
  // ============================================================================

  function spawnEnemyForLevel(level) {
    const type = pickWeightedEnemy(level.enemyWeights);
    const spawn = pickPerimeterSpawn();

    const baseStats = {
      skitter: { radius: 14, hp: 34, speed: 158, damage: 14, score: 60, color: '#ff7b1c' },
      armored: { radius: 21, hp: 96, speed: 92, damage: 20, score: 140, color: '#d97706' },
      canister: { radius: 18, hp: 52, speed: 78, damage: 24, score: 120, color: '#ef4444' },
      mortar: { radius: 19, hp: 72, speed: 84, damage: 18, score: 160, color: '#f59e0b' }
    };

    const cfg = baseStats[type];
    state.enemies.push({
      type,
      x: spawn.x,
      y: spawn.y,
      vx: 0,
      vy: 0,
      radius: cfg.radius,
      hp: cfg.hp,
      maxHp: cfg.hp,
      speed: cfg.speed,
      damage: cfg.damage,
      scoreValue: cfg.score,
      color: cfg.color,
      angle: 0,
      actionTimer: 1.2 + Math.random() * 1.4,
      hitFlash: 0,
      fuseTimer: type === 'canister' ? 11.0 : 0
    });
  }

  function pickWeightedEnemy(weights) {
    const r = Math.random();
    let acc = 0;
    for (const [key, w] of Object.entries(weights)) {
      acc += w;
      if (r <= acc) return key;
    }
    return 'skitter';
  }

  function pickPerimeterSpawn() {
    const margin = 26;
    const edge = Math.floor(Math.random() * 4);
    if (edge === 0) return { x: ARENA.x + margin + Math.random() * (ARENA.w - margin * 2), y: ARENA.y + margin };
    if (edge === 1) return { x: ARENA.x + ARENA.w - margin, y: ARENA.y + margin + Math.random() * (ARENA.h - margin * 2) };
    if (edge === 2) return { x: ARENA.x + margin + Math.random() * (ARENA.w - margin * 2), y: ARENA.y + ARENA.h - margin };
    return { x: ARENA.x + margin, y: ARENA.y + margin + Math.random() * (ARENA.h - margin * 2) };
  }

  function updateEnemies(dt, level) {
    const p = state.player;

    for (let i = state.enemies.length - 1; i >= 0; i--) {
      const e = state.enemies[i];
      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt * 6);

      const dx = p.x - e.x;
      const dy = p.y - e.y;
      const dist = Math.hypot(dx, dy) || 1;
      const nx = dx / dist;
      const ny = dy / dist;
      e.angle = Math.atan2(dy, dx);

      if (e.type === 'skitter') {
        const weave = Math.sin(state.timeElapsed * 5 + i) * 0.42;
        const wx = nx * Math.cos(weave) - ny * Math.sin(weave);
        const wy = nx * Math.sin(weave) + ny * Math.cos(weave);
        e.vx = lerp(e.vx, wx * e.speed, dt * 6);
        e.vy = lerp(e.vy, wy * e.speed, dt * 6);
      } else if (e.type === 'armored') {
        e.vx = lerp(e.vx, nx * e.speed, dt * 4);
        e.vy = lerp(e.vy, ny * e.speed, dt * 4);
        e.actionTimer -= dt;
        if (e.actionTimer <= 0 && dist < 440) {
          e.actionTimer = 2.6;
          fireEnemySpread(e, e.angle, 3, 0.22, 270, 12);
        }
      } else if (e.type === 'canister') {
        e.vx = lerp(e.vx, nx * e.speed, dt * 3);
        e.vy = lerp(e.vy, ny * e.speed, dt * 3);
        e.fuseTimer -= dt;
        if (e.fuseTimer <= 0 || (dist < 62 && e.fuseTimer < 8.5)) {
          detonateCanister(e);
          state.enemies.splice(i, 1);
          continue;
        }
      } else if (e.type === 'mortar') {
        // Maintain mid-range distance and spawn telegraphed molten splash zones
        const targetDir = dist < 240 ? -1 : dist > 360 ? 1 : 0;
        e.vx = lerp(e.vx, nx * e.speed * targetDir, dt * 4);
        e.vy = lerp(e.vy, ny * e.speed * targetDir, dt * 4);
        e.actionTimer -= dt;
        if (e.actionTimer <= 0) {
          e.actionTimer = 3.2;
          spawnMortarZone(p.x + (Math.random() - 0.5) * 60, p.y + (Math.random() - 0.5) * 60);
        }
      }

      e.x += e.vx * dt;
      e.y += e.vy * dt;

      constrainCircleToArena(e);
      for (const ob of level.obstacles) {
        resolveCircleRect(e, ob);
      }

      if (e.hp <= 0) {
        handleEnemyDestroyed(e);
        state.enemies.splice(i, 1);
      }
    }

    // Soft enemy-enemy separation
    for (let i = 0; i < state.enemies.length; i++) {
      for (let j = i + 1; j < state.enemies.length; j++) {
        const a = state.enemies[i];
        const b = state.enemies[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.hypot(dx, dy);
        const minD = a.radius + b.radius + 2;
        if (d > 0 && d < minD) {
          const overlap = (minD - d) * 0.5;
          const ux = dx / d;
          const uy = dy / d;
          a.x -= ux * overlap;
          a.y -= uy * overlap;
          b.x += ux * overlap;
          b.y += uy * overlap;
        }
      }
    }
  }

  function fireEnemySpread(enemy, baseAngle, count, stepAngle, speed, damage) {
    const start = baseAngle - ((count - 1) * stepAngle) / 2;
    for (let i = 0; i < count; i++) {
      const a = start + i * stepAngle;
      state.projectiles.push({
        fromPlayer: false,
        x: enemy.x + Math.cos(a) * (enemy.radius + 4),
        y: enemy.y + Math.sin(a) * (enemy.radius + 4),
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed,
        radius: 5,
        damage,
        life: 2.6,
        color: '#ff6a00'
      });
    }
  }

  function detonateCanister(canister) {
    playSfx('explode');
    addCameraShake(7);
    spawnShockwave(canister.x, canister.y, 120, '#ff4d2e');
    spawnBurst(canister.x, canister.y, 20, '#ff7b1c', 220);
    state.scorchMarks.push({ x: canister.x, y: canister.y, radius: 34, alpha: 0.55 });

    // Radial slag burst (8 projectiles)
    fireEnemySpread(canister, 0, 8, Math.PI / 4, 240, 14);

    // Friendly-fire blast damages nearby enemies too (tactical chain reaction!)
    for (const other of state.enemies) {
      if (other === canister) continue;
      if (Math.hypot(other.x - canister.x, other.y - canister.y) < 120) {
        other.hp -= 55;
        other.hitFlash = 1;
      }
    }
  }

  function handleEnemyDestroyed(e) {
    if (e.type === 'canister') {
      detonateCanister(e);
    } else {
      playSfx('explode');
      spawnBurst(e.x, e.y, 14, e.color, 180);
    }

    state.kills += 1;
    state.combo = Math.min(8, state.combo + 1);
    state.comboTimer = 3.2;
    const pts = e.scoreValue * state.combo;
    state.score += pts;
    spawnFloatingText(e.x, e.y - 12, `+${pts}`, '#fbbf24');

    // Occasional drop from defeated armored/mortar units
    if ((e.type === 'armored' || e.type === 'mortar') && Math.random() < 0.35) {
      state.pickups.push({
        type: Math.random() < 0.7 ? 'cryo' : 'scrap',
        x: e.x,
        y: e.y,
        radius: 13,
        life: 11.0,
        bobPhase: Math.random() * Math.PI * 2
      });
    }
  }

  // ============================================================================
  // 8. HAZARDS (Floor Thermal Vents, Mortar Zones & Rotating Sweepers)
  // ============================================================================

  function spawnFloorVents(count, level) {
    for (let i = 0; i < count; i++) {
      const pos = findOpenFloorPoint(52, level);
      state.hazards.push({
        kind: 'vent',
        x: pos.x,
        y: pos.y,
        radius: 48,
        state: 'warning',
        timer: 1.55,
        damageTick: 0
      });
    }
  }

  function spawnMortarZone(tx, ty) {
    const x = clamp(tx, ARENA.x + 48, ARENA.x + ARENA.w - 48);
    const y = clamp(ty, ARENA.y + 48, ARENA.y + ARENA.h - 48);
    state.hazards.push({
      kind: 'mortar',
      x,
      y,
      radius: 54,
      state: 'warning',
      timer: 1.35,
      damageTick: 0
    });
  }

  function findOpenFloorPoint(radius, level) {
    for (let attempt = 0; attempt < 20; attempt++) {
      const x = ARENA.x + radius + 16 + Math.random() * (ARENA.w - (radius + 16) * 2);
      const y = ARENA.y + radius + 16 + Math.random() * (ARENA.h - (radius + 16) * 2);
      const hitsObstacle = level.obstacles.some((ob) => circleVsRect(x, y, radius + 8, ob));
      const hitsSafeZone = (level.coolingPlatforms || []).some((cp) => circleVsRect(x, y, radius + 4, cp));
      if (!hitsObstacle && !hitsSafeZone) return { x, y };
    }
    return { x: LOGICAL_WIDTH / 2, y: ARENA.y + ARENA.h / 2 };
  }

  function spawnCoolingSlagCrust(level, isCritical, keepAwayFromPlayer) {
    const radius = isCritical ? 60 : 52;
    let pos = findOpenFloorPoint(radius + 14, level);

    if (keepAwayFromPlayer && state.player) {
      for (let attempt = 0; attempt < 15; attempt++) {
        const candidate = findOpenFloorPoint(radius + 14, level);
        const distPlayer = Math.hypot(candidate.x - state.player.x, candidate.y - state.player.y);
        const distCenter = Math.hypot(candidate.x - LOGICAL_WIDTH / 2, candidate.y - (ARENA.y + ARENA.h / 2));
        if (distPlayer > 140 && distCenter > 135) {
          pos = candidate;
          break;
        }
      }
    }

    // Generate organic jagged polygon vertices for the cooling crust formation
    const vertexCount = 10;
    const vertices = [];
    for (let i = 0; i < vertexCount; i++) {
      const angle = (i / vertexCount) * Math.PI * 2;
      const rScale = 0.8 + Math.random() * 0.28;
      vertices.push({
        cos: Math.cos(angle),
        sin: Math.sin(angle),
        scale: rScale
      });
    }

    // Generate branching fracture crack paths radiating from core
    const crackCount = 5;
    const cracks = [];
    for (let c = 0; c < crackCount; c++) {
      const baseA = (c / crackCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const midA = baseA + (Math.random() - 0.5) * 0.45;
      const endA = midA + (Math.random() - 0.5) * 0.45;
      cracks.push([
        { x: Math.cos(baseA) * radius * 0.14, y: Math.sin(baseA) * radius * 0.14 },
        { x: Math.cos(midA) * radius * 0.52, y: Math.sin(midA) * radius * 0.52 },
        { x: Math.cos(endA) * radius * 0.92, y: Math.sin(endA) * radius * 0.92 }
      ]);
    }

    state.hazards.push({
      kind: 'slagCrust',
      isCritical: Boolean(isCritical),
      x: pos.x,
      y: pos.y,
      radius,
      vertices,
      cracks,
      phase: 'forming',
      timer: keepAwayFromPlayer ? 0.35 : 1.5,
      phaseDuration: keepAwayFromPlayer ? 0.35 : 1.5,
      crackProgress: 0,
      damageTick: 0
    });
  }

  function updateHazards(dt) {
    for (let i = state.hazards.length - 1; i >= 0; i--) {
      const h = state.hazards[i];
      h.timer -= dt;

      if (h.kind === 'slagCrust') {
        if (h.damageTick > 0) h.damageTick -= dt;

        if (h.phase === 'forming') {
          // Gentle steam wisps as molten slag forms crust
          if (Math.random() < dt * 7) {
            spawnSmokePuff(
              h.x + (Math.random() - 0.5) * h.radius * 0.8,
              h.y + (Math.random() - 0.5) * h.radius * 0.8,
              (Math.random() - 0.5) * 18,
              -20 - Math.random() * 18,
              5,
              18,
              0.8,
              'rgba(148, 163, 184, 0.2)'
            );
          }
          if (h.timer <= 0) {
            h.phase = 'cracking';
            h.phaseDuration = h.isCritical ? 1.85 : 1.5;
            h.timer = h.phaseDuration;
            playSfx('crack');
          }
        } else if (h.phase === 'cracking') {
          h.crackProgress = clamp(1 - h.timer / h.phaseDuration, 0, 1);
          // Rising steam & smoke as crust fractures open
          if (Math.random() < dt * 16) {
            spawnSmokePuff(
              h.x + (Math.random() - 0.5) * h.radius * 0.9,
              h.y + (Math.random() - 0.5) * h.radius * 0.9,
              (Math.random() - 0.5) * 24,
              -28 - Math.random() * 24,
              6,
              24,
              0.9,
              Math.random() < 0.5 ? 'rgba(71, 85, 105, 0.28)' : 'rgba(226, 232, 240, 0.24)'
            );
          }
          if (Math.random() < dt * 12) {
            spawnParticle(
              h.x + (Math.random() - 0.5) * h.radius * 0.7,
              h.y + (Math.random() - 0.5) * h.radius * 0.7,
              (Math.random() - 0.5) * 50,
              -35 - Math.random() * 50,
              0.45,
              2.5,
              '#fbbf24'
            );
          }
          if (h.timer <= 0) {
            h.phase = 'breached';
            h.phaseDuration = h.isCritical ? 2.8 : 2.5;
            h.timer = h.phaseDuration;
            h.crackProgress = 1;
            addCameraShake(3.5);
            playSfx('crack');
            spawnBurst(h.x, h.y, 12, h.isCritical ? '#ff3b2f' : '#ff7b1c', 155);
          }
        } else if (h.phase === 'breached') {
          if (Math.random() < dt * 22) {
            spawnSmokePuff(
              h.x + (Math.random() - 0.5) * h.radius * 0.9,
              h.y + (Math.random() - 0.5) * h.radius * 0.9,
              (Math.random() - 0.5) * 22,
              -34 - Math.random() * 28,
              7,
              28,
              0.95,
              Math.random() < 0.45 ? 'rgba(51, 65, 85, 0.32)' : 'rgba(226, 232, 240, 0.24)'
            );
          }
          if (Math.random() < dt * 18) {
            spawnParticle(
              h.x + (Math.random() - 0.5) * h.radius,
              h.y + (Math.random() - 0.5) * h.radius,
              (Math.random() - 0.5) * 45,
              -45 - Math.random() * 65,
              0.4,
              3,
              h.isCritical ? '#fef08a' : '#ff9e2c'
            );
          }
          if (h.timer <= 0) {
            h.phase = 'cooling';
            h.phaseDuration = 1.0;
            h.timer = h.phaseDuration;
          }
        } else if (h.phase === 'cooling') {
          if (h.timer <= 0) {
            state.scorchMarks.push({ x: h.x, y: h.y, radius: h.radius * 0.85, alpha: 0.45 });
            if (state.scorchMarks.length > 24) state.scorchMarks.shift();
            state.hazards.splice(i, 1);
          }
        }
        continue;
      }

      if (h.state === 'warning' && h.timer <= 0) {
        h.state = 'active';
        h.timer = h.kind === 'mortar' ? 0.9 : 1.75;
        h.damageTick = 0;
        addCameraShake(3.5);
        spawnBurst(h.x, h.y, 12, '#ff6a00', 140);
      } else if (h.state === 'active') {
        h.damageTick -= dt;
        if (Math.random() < dt * 24) {
          spawnParticle(
            h.x + (Math.random() - 0.5) * h.radius * 1.2,
            h.y + (Math.random() - 0.5) * h.radius * 1.2,
            (Math.random() - 0.5) * 40,
            -40 - Math.random() * 70,
            0.35,
            4,
            '#ff9e2c'
          );
        }
        if (h.timer <= 0) {
          state.scorchMarks.push({ x: h.x, y: h.y, radius: h.radius * 0.78, alpha: 0.4 });
          if (state.scorchMarks.length > 24) state.scorchMarks.shift();
          state.hazards.splice(i, 1);
        }
      }
    }

    // Update rotating thermal sweepers
    for (const sw of state.sweepers) {
      sw.phaseTimer -= dt;
      if (sw.phase === 'rest' && sw.phaseTimer <= 0) {
        sw.phase = 'warn';
        sw.phaseTimer = sw.warnTime;
      } else if (sw.phase === 'warn' && sw.phaseTimer <= 0) {
        sw.phase = 'active';
        sw.phaseTimer = sw.activeTime;
      } else if (sw.phase === 'active') {
        sw.angle += sw.speed * dt;
        if (sw.phaseTimer <= 0) {
          sw.phase = 'rest';
          sw.phaseTimer = sw.restTime;
        }
      }
    }
  }

  // ============================================================================
  // 9. PICKUPS & PARTICLES
  // ============================================================================

  function spawnPickup(level, type) {
    const pos = findOpenFloorPoint(24, level);
    state.pickups.push({
      type,
      x: pos.x,
      y: pos.y,
      radius: 13,
      life: 12.0,
      bobPhase: Math.random() * Math.PI * 2
    });
  }

  function updatePickups(dt) {
    for (let i = state.pickups.length - 1; i >= 0; i--) {
      const pk = state.pickups[i];
      pk.life -= dt;
      pk.bobPhase += dt * 4;
      if (pk.life <= 0) {
        state.pickups.splice(i, 1);
      }
    }
  }

  function spawnAmbientEmber() {
    spawnParticle(
      80 + Math.random() * (LOGICAL_WIDTH - 160),
      LOGICAL_HEIGHT - 120 + Math.random() * 60,
      (Math.random() - 0.5) * 45,
      -50 - Math.random() * 90,
      1.5 + Math.random() * 1.4,
      2 + Math.random() * 2.5,
      Math.random() < 0.55 ? '#ff7b1c' : '#fde047'
    );
  }

  function updateMainMenuBackdrop(dt) {
    // Rising molten lava embers
    if (Math.random() < dt * 22) {
      spawnAmbientEmber();
    }

    // Molten lava surface bubbles
    state.menuBubbleTimer -= dt;
    if (state.menuBubbleTimer <= 0) {
      state.menuBubbleTimer = 0.22 + Math.random() * 0.35;
      state.menuLavaBubbles.push({
        x: 110 + Math.random() * (LOGICAL_WIDTH - 220),
        y: 560 + Math.random() * 130,
        radius: 4,
        maxRadius: 14 + Math.random() * 22,
        life: 0.75 + Math.random() * 0.55,
        maxLife: 1.3
      });
    }

    for (let i = state.menuLavaBubbles.length - 1; i >= 0; i--) {
      const b = state.menuLavaBubbles[i];
      b.life -= dt;
      if (b.life <= 0) {
        state.menuLavaBubbles.splice(i, 1);
      } else {
        const progress = 1 - b.life / b.maxLife;
        b.radius = lerp(4, b.maxRadius, progress);
      }
    }

    // Pressurized steam puffs from left and right industrial pipe nozzles
    state.menuSteamTimer -= dt;
    if (state.menuSteamTimer <= 0) {
      state.menuSteamTimer = 0.08;
      const pipeEmitters = [
        { x: 118, y: 205, vx: 65, vy: -35 },
        { x: 1162, y: 205, vx: -65, vy: -35 },
        { x: 138, y: 420, vx: 55, vy: -45 },
        { x: 1142, y: 420, vx: -55, vy: -45 }
      ];
      for (const em of pipeEmitters) {
        // Pulsed venting burst cycle per pipe
        const cycle = Math.sin(state.timeElapsed * 1.4 + em.x * 0.01 + em.y * 0.02);
        if (cycle > 0.15 && state.menuSteamPlumes.length < 90) {
          state.menuSteamPlumes.push({
            x: em.x + (Math.random() - 0.5) * 8,
            y: em.y + (Math.random() - 0.5) * 8,
            vx: em.vx * (0.65 + Math.random() * 0.65),
            vy: em.vy - Math.random() * 30,
            radius: 8 + Math.random() * 8,
            maxRadius: 34 + Math.random() * 24,
            life: 1.1 + Math.random() * 0.7,
            maxLife: 1.8
          });
        }
      }
    }

    for (let i = state.menuSteamPlumes.length - 1; i >= 0; i--) {
      const st = state.menuSteamPlumes[i];
      st.life -= dt;
      if (st.life <= 0) {
        state.menuSteamPlumes.splice(i, 1);
        continue;
      }
      st.x += st.vx * dt;
      st.y += st.vy * dt;
      st.vx *= 0.96;
      st.vy -= 14 * dt;
      const t = 1 - st.life / st.maxLife;
      st.radius = lerp(10, st.maxRadius, t);
    }
  }

  function spawnParticle(x, y, vx, vy, life, size, color) {
    if (state.particles.length > 220) return;
    state.particles.push({
      kind: 'spark',
      x,
      y,
      vx,
      vy,
      life,
      maxLife: life,
      size,
      color
    });
  }

  function spawnSmokePuff(x, y, vx, vy, radius, maxRadius, life, tint) {
    if (state.particles.length > 220) return;
    state.particles.push({
      kind: 'smoke',
      x,
      y,
      vx,
      vy,
      radius,
      startRadius: radius,
      maxRadius,
      life,
      maxLife: life,
      color: tint || 'rgba(203, 213, 225, 0.22)'
    });
  }

  function updateFoundryAtmosphere(dt, level) {
    // Sparks rising from molten lava grates & perimeter moat
    if (level.lavaGrates && Math.random() < dt * 11) {
      const g = level.lavaGrates[Math.floor(Math.random() * level.lavaGrates.length)];
      spawnParticle(
        g.x + Math.random() * g.w,
        g.y + Math.random() * g.h,
        (Math.random() - 0.5) * 30,
        -25 - Math.random() * 55,
        0.7 + Math.random() * 0.6,
        2 + Math.random() * 1.5,
        Math.random() < 0.5 ? '#ff8c24' : '#fde047'
      );
    }

    // Soft rising smoke from large autoclave machines & cooling slag pads
    if (Math.random() < dt * 9) {
      if (level.obstacles.length > 0 && Math.random() < 0.6) {
        const ob = level.obstacles[Math.floor(Math.random() * level.obstacles.length)];
        spawnSmokePuff(
          ob.x + ob.w * (0.25 + Math.random() * 0.5),
          ob.y + 8,
          (Math.random() - 0.5) * 16,
          -24 - Math.random() * 22,
          6,
          22,
          1.1 + Math.random() * 0.5,
          'rgba(148, 163, 184, 0.16)'
        );
      } else if (level.coolingPlatforms && level.coolingPlatforms.length > 0) {
        const cp = level.coolingPlatforms[Math.floor(Math.random() * level.coolingPlatforms.length)];
        spawnSmokePuff(
          cp.x + 14 + Math.random() * (cp.w - 28),
          cp.y + 14 + Math.random() * (cp.h - 28),
          (Math.random() - 0.5) * 14,
          -18 - Math.random() * 18,
          5,
          18,
          0.95,
          'rgba(165, 243, 252, 0.14)'
        );
      }
    }

    // Periodic wall steam pipe vent jets
    if (Math.random() < dt * 7) {
      const fromLeft = Math.random() < 0.5;
      const vy = ARENA.y + 120 + Math.random() * (ARENA.h - 240);
      spawnSmokePuff(
        fromLeft ? ARENA.x - 4 : ARENA.x + ARENA.w + 4,
        vy,
        fromLeft ? 48 + Math.random() * 26 : -48 - Math.random() * 26,
        -12 - Math.random() * 16,
        7,
        26,
        0.85,
        'rgba(226, 232, 240, 0.22)'
      );
    }
  }

  function spawnShockwave(x, y, maxRadius, color) {
    state.particles.push({
      kind: 'ring',
      x,
      y,
      radius: 12,
      maxRadius,
      life: 0.28,
      maxLife: 0.28,
      color
    });
  }

  function spawnBurst(x, y, count, color, speedMax) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 40 + Math.random() * speedMax;
      spawnParticle(x, y, Math.cos(a) * sp, Math.sin(a) * sp, 0.25 + Math.random() * 0.25, 2.5 + Math.random() * 2.5, color);
    }
  }

  function spawnFloatingText(x, y, text, color) {
    state.floatingTexts.push({
      x,
      y,
      text,
      color,
      life: 1.0,
      maxLife: 1.0
    });
  }

  function updateParticles(dt) {
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        state.particles.splice(i, 1);
        continue;
      }
      if (pt.kind === 'ring') {
        const t = 1 - pt.life / pt.maxLife;
        pt.radius = lerp(12, pt.maxRadius, t);
      } else if (pt.kind === 'smoke') {
        const t = 1 - pt.life / pt.maxLife;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vx *= 0.96;
        pt.radius = lerp(pt.startRadius, pt.maxRadius, t);
      } else {
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vx *= 0.95;
        pt.vy *= 0.95;
      }
    }

    for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
      const ft = state.floatingTexts[i];
      ft.life -= dt;
      ft.y -= 28 * dt;
      if (ft.life <= 0) state.floatingTexts.splice(i, 1);
    }
  }

  function addCameraShake(amount) {
    state.shakeMagnitude = Math.min(14, state.shakeMagnitude + amount);
  }

  function updateCameraShake(dt) {
    if (state.shakeMagnitude > 0) {
      state.shakeMagnitude = Math.max(0, state.shakeMagnitude - dt * 28);
    }
  }

  // ============================================================================
  // 10. COLLISION DETECTION
  // ============================================================================

  function checkCollisions(level) {
    const p = state.player;

    // 1. Projectiles vs Obstacles, Enemies, and Player
    for (let i = state.projectiles.length - 1; i >= 0; i--) {
      const proj = state.projectiles[i];

      let hitWall = false;
      for (const ob of level.obstacles) {
        if (circleVsRect(proj.x, proj.y, proj.radius, ob)) {
          hitWall = true;
          break;
        }
      }
      if (hitWall) {
        spawnBurst(proj.x, proj.y, 5, proj.color, 110);
        state.projectiles.splice(i, 1);
        continue;
      }

      if (proj.fromPlayer) {
        let consumed = false;
        for (const e of state.enemies) {
          if (circleVsCircle(proj, e)) {
            e.hp -= proj.damage;
            e.hitFlash = 1;
            e.vx += proj.vx * 0.06;
            e.vy += proj.vy * 0.06;
            playSfx('hit');
            spawnBurst(proj.x, proj.y, 5, '#67e8f9', 120);
            consumed = true;
            break;
          }
        }
        if (consumed) {
          state.projectiles.splice(i, 1);
        }
      } else {
        if (circleVsCircle(proj, p)) {
          damagePlayer(proj.damage, 'ENEMY PROJECTILE');
          spawnBurst(proj.x, proj.y, 6, '#ff6a00', 130);
          state.projectiles.splice(i, 1);
        }
      }
    }

    // 2. Enemies vs Player
    for (let i = state.enemies.length - 1; i >= 0; i--) {
      const e = state.enemies[i];
      if (circleVsCircle(p, e)) {
        damagePlayer(e.damage, e.type === 'canister' ? 'VOLATILE CANISTER' : 'FOUNDRY SWARM');
        const dx = e.x - p.x;
        const dy = e.y - p.y;
        const d = Math.hypot(dx, dy) || 1;
        e.vx = (dx / d) * 260;
        e.vy = (dy / d) * 260;
      }
    }

    // 2B. Conveyor Sealed Belt Trays vs Player (physical separation + belt push without unfair damage)
    for (const tray of state.beltTrays) {
      if (tray.alpha < 0.45) continue;
      const dx = p.x - tray.x;
      const dy = p.y - tray.y;
      const minD = p.radius + tray.radius;
      const d = Math.hypot(dx, dy);
      if (d < minD && d > 0.001) {
        const nx = dx / d;
        const ny = dy / d;
        const push = minD - d;
        p.x += nx * push;
        p.y += ny * push;
        p.vx += nx * 85 + tray.vx * 0.35;
        p.vy += ny * 85 + tray.vy * 0.35;
        tray.blocked = true;
        if (p.conveyorBumpCooldown <= 0) {
          p.conveyorBumpCooldown = 0.42;
          playSfx('hit');
          spawnBurst(tray.x, tray.y, 4, '#38bdf8', 95);
        }
      }
    }
    // Re-clamp player after conveyor tray push so worker never clips into obstacles or walls
    constrainCircleToArena(p, true);
    for (const ob of level.obstacles) {
      resolveCircleRect(p, ob, true);
    }

    // 3. Active Floor Vents, Mortar Zones & Cooling Slag Crust Hazards vs Player
    for (const h of state.hazards) {
      if (h.kind === 'slagCrust') {
        if (h.phase !== 'cracking' && h.phase !== 'breached') continue;
        const d = Math.hypot(p.x - h.x, p.y - h.y);
        if (h.phase === 'breached' && h.isCritical && d < h.radius * 0.54 + p.radius * 0.3 && p.invulnTimer <= 0 && p.dashActiveTimer <= 0) {
          triggerCriticalSlagImpact(h, d);
          continue;
        }
        const hitDist = h.phase === 'breached' ? h.radius * 0.86 + p.radius * 0.35 : h.radius * 0.78 + p.radius * 0.3;
        if (d < hitDist && h.damageTick <= 0 && p.invulnTimer <= 0 && p.dashActiveTimer <= 0) {
          const dmg = h.phase === 'breached' ? (h.isCritical ? 24 : 18) : 12;
          h.damageTick = 0.65;
          p.heat = Math.min(p.maxHeat, p.heat + (h.phase === 'breached' ? 20 : 12));
          playSfx('sizzle');
          damagePlayer(dmg, 'COOLING SLAG CRUST', 0.85);
          if (d > 0.01) {
            p.vx += ((p.x - h.x) / d) * 210;
            p.vy += ((p.y - h.y) / d) * 210;
          }
        }
        continue;
      }

      if (h.state === 'active' && h.damageTick <= 0 && p.invulnTimer <= 0 && p.dashActiveTimer <= 0) {
        const d = Math.hypot(p.x - h.x, p.y - h.y);
        if (d < h.radius * 0.92 + p.radius * 0.45) {
          damagePlayer(14, h.kind === 'mortar' ? 'MOLTEN MORTAR ZONE' : 'THERMAL GRATE VENT', 0.85);
          p.heat = Math.min(p.maxHeat, p.heat + 16);
          h.damageTick = 0.5;
        }
      }
    }

    // 4. Rotating Thermal Sweepers vs Player
    for (const sw of state.sweepers) {
      if (sw.phase !== 'active') continue;
      for (let b = 0; b < sw.blades; b++) {
        const bladeAngle = sw.angle + (b * (Math.PI * 2)) / sw.blades;
        const x2 = sw.cx + Math.cos(bladeAngle) * sw.length;
        const y2 = sw.cy + Math.sin(bladeAngle) * sw.length;
        const dist = pointToSegmentDistance(p.x, p.y, sw.cx, sw.cy, x2, y2);
        if (dist < p.radius + 4) {
          damagePlayer(18, 'THERMAL SWEEPER BEAM', 0.9);
          p.heat = Math.min(p.maxHeat, p.heat + 20);
        }
      }
    }

    // 5. Pickups vs Player
    for (let i = state.pickups.length - 1; i >= 0; i--) {
      const pk = state.pickups[i];
      if (circleVsCircle(p, pk)) {
        playSfx('pickup');
        if (pk.type === 'cryo') {
          p.hp = Math.min(p.maxHp, p.hp + 20);
          p.heat = 0;
          p.overheated = false;
          p.overclockTimer = 5.0;
          state.score += 100;
          spawnFloatingText(pk.x, pk.y - 14, '+20 HULL / OVERCLOCK', '#22d3ee');
          spawnBurst(pk.x, pk.y, 12, '#22d3ee', 140);
        } else {
          state.score += 250;
          spawnFloatingText(pk.x, pk.y - 14, '+250 SCRAP', '#fbbf24');
          spawnBurst(pk.x, pk.y, 12, '#fbbf24', 140);
        }
        state.pickups.splice(i, 1);
      }
    }
  }

  function triggerCriticalSlagImpact(hazard, dist) {
    const p = state.player;
    if (p.invulnTimer > 0 || p.dashActiveTimer > 0 || state.gameState !== GAME_STATES.PLAYING) return;

    // Balanced heavy molten core impact (prevents unfair instant 100-to-0 failure from full HP)
    hazard.damageTick = 0.85;
    p.heat = Math.min(p.maxHeat, p.heat + 24);
    playSfx('sizzle');
    spawnShockwave(hazard.x, hazard.y, 125, '#ff3b2f');
    damagePlayer(30, 'CRITICAL MOLTEN SLAG CORE', 1.15);
    if (dist > 0.01 && p.hp > 0) {
      p.vx += ((p.x - hazard.x) / dist) * 260;
      p.vy += ((p.y - hazard.y) / dist) * 260;
    }
  }

  function damagePlayer(amount, causeLabel, customInvuln) {
    const p = state.player;
    if (p.invulnTimer > 0 || p.dashActiveTimer > 0 || state.gameState !== GAME_STATES.PLAYING) return;

    const invulnDuration = customInvuln || 0.85;
    p.hp = Math.max(0, p.hp - amount);
    p.invulnTimer = invulnDuration;
    p.invulnMax = invulnDuration;
    state.combo = 1;
    state.lastDamageCause = causeLabel || 'HAZARD IMPACT';
    state.flashAlpha = 0.38;
    state.flashColor = '#ff2a3a';
    addCameraShake(Math.min(11, 5 + amount * 0.16));
    playSfx('damage');
    spawnBurst(p.x, p.y, 12, '#ff4d2e', 165);
    spawnFloatingText(p.x, p.y - 28, `-${amount} HULL`, '#ff4d2e');

    if (p.hp <= 0) {
      state.failureReason = state.lastDamageCause || 'SUIT INTEGRITY LOST';
      state.flashAlpha = 0.55;
      addCameraShake(13);
      playSfx('explode');
      spawnShockwave(p.x, p.y, 120, '#ff3b2f');
      spawnBurst(p.x, p.y, 26, '#ff7b1c', 230);
      state.scorchMarks.push({ x: p.x, y: p.y, radius: 34, alpha: 0.5 });
      spawnFloatingText(p.x, p.y - 34, 'WORKER DOWN!', '#ff2a3a');
      setGameState(GAME_STATES.GAME_OVER);
    }
  }

  function circleVsCircle(a, b) {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const r = a.radius + b.radius;
    return dx * dx + dy * dy <= r * r;
  }

  function circleVsRect(cx, cy, r, rect) {
    const closestX = clamp(cx, rect.x, rect.x + rect.w);
    const closestY = clamp(cy, rect.y, rect.y + rect.h);
    const dx = cx - closestX;
    const dy = cy - closestY;
    return dx * dx + dy * dy < r * r;
  }

  function resolveCircleRect(entity, rect, stopInwardVelocity) {
    const closestX = clamp(entity.x, rect.x, rect.x + rect.w);
    const closestY = clamp(entity.y, rect.y, rect.y + rect.h);
    const dx = entity.x - closestX;
    const dy = entity.y - closestY;
    const distSq = dx * dx + dy * dy;

    if (distSq >= entity.radius * entity.radius) return false;

    const dist = Math.sqrt(distSq);
    let nx = 0;
    let ny = 0;
    if (dist > 0.0001) {
      nx = dx / dist;
      ny = dy / dist;
      const overlap = entity.radius - dist;
      entity.x += nx * overlap;
      entity.y += ny * overlap;
    } else {
      // Center inside rect fallback: push out along nearest edge
      const leftPen = entity.x - rect.x;
      const rightPen = rect.x + rect.w - entity.x;
      const topPen = entity.y - rect.y;
      const bottomPen = rect.y + rect.h - entity.y;
      const minPen = Math.min(leftPen, rightPen, topPen, bottomPen);
      if (minPen === leftPen) {
        entity.x = rect.x - entity.radius;
        nx = -1;
      } else if (minPen === rightPen) {
        entity.x = rect.x + rect.w + entity.radius;
        nx = 1;
      } else if (minPen === topPen) {
        entity.y = rect.y - entity.radius;
        ny = -1;
      } else {
        entity.y = rect.y + rect.h + entity.radius;
        ny = 1;
      }
    }

    if (stopInwardVelocity) {
      const inward = entity.vx * nx + entity.vy * ny;
      if (inward < 0) {
        entity.vx -= inward * nx;
        entity.vy -= inward * ny;
      }
    }
    return true;
  }

  function constrainCircleToArena(entity, stopInwardVelocity) {
    const minX = ARENA.x + entity.radius;
    const maxX = ARENA.x + ARENA.w - entity.radius;
    const minY = ARENA.y + entity.radius;
    const maxY = ARENA.y + ARENA.h - entity.radius;

    if (entity.x < minX) {
      entity.x = minX;
      if (stopInwardVelocity && entity.vx < 0) entity.vx = 0;
    } else if (entity.x > maxX) {
      entity.x = maxX;
      if (stopInwardVelocity && entity.vx > 0) entity.vx = 0;
    }

    if (entity.y < minY) {
      entity.y = minY;
      if (stopInwardVelocity && entity.vy < 0) entity.vy = 0;
    } else if (entity.y > maxY) {
      entity.y = maxY;
      if (stopInwardVelocity && entity.vy > 0) entity.vy = 0;
    }
  }

  function pointToSegmentDistance(px, py, x1, y1, x2, y2) {
    const l2 = (x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1);
    if (l2 === 0) return Math.hypot(px - x1, py - y1);
    const t = clamp(((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / l2, 0, 1);
    const projX = x1 + t * (x2 - x1);
    const projY = y1 + t * (y2 - y1);
    return Math.hypot(px - projX, py - projY);
  }

  // ============================================================================
  // 11. RENDERING (Industrial Foundry Theme)
  // ============================================================================

  function buildArenaFloorBuffer(level) {
    floorBuffer = document.createElement('canvas');
    floorBuffer.width = LOGICAL_WIDTH;
    floorBuffer.height = LOGICAL_HEIGHT;
    const fctx = floorBuffer.getContext('2d');

    // Start transparent so Layer 0 parallax molten lava pools glow through moat & grates
    fctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    // Industrial side bulkheads flanking outer molten lava moat (keeps moat strips visible!)
    fctx.fillStyle = '#12161c';
    fctx.fillRect(0, 68, 18, LOGICAL_HEIGHT - 112);
    fctx.fillRect(LOGICAL_WIDTH - 18, 68, 18, LOGICAL_HEIGHT - 112);

    // Hazard stripe border around autoclave chamber wall
    fctx.save();
    fctx.beginPath();
    fctx.rect(ARENA.x - 14, ARENA.y - 14, ARENA.w + 28, ARENA.h + 28);
    fctx.clip();
    fctx.fillStyle = '#191e26';
    fctx.fillRect(ARENA.x - 14, ARENA.y - 14, ARENA.w + 28, ARENA.h + 28);
    fctx.strokeStyle = 'rgba(242, 183, 5, 0.58)';
    fctx.lineWidth = 10;
    for (let sx = ARENA.x - ARENA.h; sx < ARENA.x + ARENA.w + ARENA.h; sx += 34) {
      fctx.beginPath();
      fctx.moveTo(sx, ARENA.y - 16);
      fctx.lineTo(sx + ARENA.h + 32, ARENA.y + ARENA.h + 16);
      fctx.stroke();
    }
    fctx.restore();

    // Inner steel arena floor
    fctx.fillStyle = level.palette.floorBase;
    fctx.fillRect(ARENA.x, ARENA.y, ARENA.w, ARENA.h);

    // Steel floor plate tiles + diamond-plate accents + corner rivets
    const tileW = 73;
    const tileH = 71.5;
    for (let gx = ARENA.x; gx < ARENA.x + ARENA.w - 4; gx += tileW) {
      for (let gy = ARENA.y; gy < ARENA.y + ARENA.h - 4; gy += tileH) {
        fctx.fillStyle = level.palette.floorPlate;
        fctx.fillRect(gx + 2, gy + 2, tileW - 4, tileH - 4);
        fctx.strokeStyle = level.palette.floorSeam;
        fctx.lineWidth = 1;
        fctx.strokeRect(gx + 2, gy + 2, tileW - 4, tileH - 4);

        // Subtle steel plate cross-grip & rivets
        fctx.fillStyle = 'rgba(255,255,255,0.065)';
        fctx.fillRect(gx + 6, gy + 6, 2, 2);
        fctx.fillRect(gx + tileW - 9, gy + 6, 2, 2);
        fctx.fillRect(gx + 6, gy + tileH - 9, 2, 2);
        fctx.fillRect(gx + tileW - 9, gy + tileH - 9, 2, 2);
        fctx.fillStyle = 'rgba(255,255,255,0.025)';
        fctx.fillRect(gx + tileW * 0.5 - 6, gy + tileH * 0.5 - 1, 12, 2);
      }
    }

    // Center crucible insignia ring & floor stencil
    const cx = LOGICAL_WIDTH / 2;
    const cy = ARENA.y + ARENA.h / 2;
    fctx.strokeStyle = 'rgba(255, 123, 28, 0.14)';
    fctx.lineWidth = 3;
    fctx.beginPath();
    fctx.arc(cx, cy, 130, 0, Math.PI * 2);
    fctx.stroke();

    fctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    fctx.lineWidth = 1.5;
    fctx.beginPath();
    fctx.arc(cx, cy, 165, 0, Math.PI * 2);
    fctx.stroke();

    // Open grated floor lava trenches (cut transparent windows into floorBuffer so Layer 0 lava glows through!)
    if (level.lavaGrates) {
      for (const g of level.lavaGrates) {
        fctx.clearRect(g.x, g.y, g.w, g.h);

        // Iron grate crossbars over transparent lava opening
        fctx.fillStyle = '#1b212a';
        for (let bx = g.x + 12; bx < g.x + g.w; bx += 18) {
          fctx.fillRect(bx, g.y, 4, g.h);
        }
        for (let by = g.y + 12; by < g.y + g.h; by += 18) {
          fctx.fillRect(g.x, by, g.w, 4);
        }

        // Heavy beveled steel curb around grate
        fctx.strokeStyle = '#475569';
        fctx.lineWidth = 3;
        fctx.strokeRect(g.x, g.y, g.w, g.h);
        fctx.strokeStyle = 'rgba(255, 123, 28, 0.35)';
        fctx.lineWidth = 1.5;
        fctx.strokeRect(g.x - 2, g.y - 2, g.w + 4, g.h + 4);
      }
    }

    // Cooling Slag Platforms (static raised basalt/steel pad base)
    if (level.coolingPlatforms) {
      for (const cp of level.coolingPlatforms) {
        fctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
        fctx.fillRect(cp.x + 4, cp.y + 4, cp.w, cp.h);

        const cpGrad = fctx.createLinearGradient(cp.x, cp.y, cp.x + cp.w, cp.y + cp.h);
        cpGrad.addColorStop(0, '#2a3542');
        cpGrad.addColorStop(1, '#1a222b');
        fctx.fillStyle = cpGrad;
        fctx.fillRect(cp.x, cp.y, cp.w, cp.h);

        fctx.strokeStyle = '#526377';
        fctx.lineWidth = 2;
        fctx.strokeRect(cp.x, cp.y, cp.w, cp.h);
        fctx.strokeStyle = 'rgba(16, 185, 129, 0.45)';
        fctx.lineWidth = 1.5;
        fctx.strokeRect(cp.x + 5, cp.y + 5, cp.w - 10, cp.h - 10);

        fctx.fillStyle = 'rgba(110, 231, 183, 0.72)';
        fctx.font = 'bold 9.5px Consolas, monospace';
        fctx.textAlign = 'center';
        fctx.fillText('SAFE ZONE', cp.x + cp.w / 2, cp.y + 16);
        fctx.fillStyle = 'rgba(165, 243, 252, 0.45)';
        fctx.font = 'bold 10px Consolas, monospace';
        fctx.fillText(cp.label, cp.x + cp.w / 2, cp.y + cp.h - 10);
      }
    }

    // Perimeter industrial steel wall & steam pipe conduits
    fctx.strokeStyle = '#526173';
    fctx.lineWidth = 3;
    fctx.strokeRect(ARENA.x, ARENA.y, ARENA.w, ARENA.h);

    // Wall-mounted steam pipe runs (Left, Right, Top)
    fctx.fillStyle = '#334155';
    fctx.fillRect(ARENA.x - 10, ARENA.y + 44, 8, ARENA.h - 88);
    fctx.fillRect(ARENA.x + ARENA.w + 2, ARENA.y + 44, 8, ARENA.h - 88);
    fctx.fillRect(ARENA.x + 80, ARENA.y - 10, ARENA.w - 160, 8);

    // Pipe flange collars & brass valve mounts
    fctx.fillStyle = '#d97706';
    for (const fy of [ARENA.y + 130, ARENA.y + ARENA.h / 2, ARENA.y + ARENA.h - 130]) {
      fctx.fillRect(ARENA.x - 12, fy - 4, 12, 8);
      fctx.fillRect(ARENA.x + ARENA.w, fy - 4, 12, 8);
    }
    for (const fx of [ARENA.x + 260, LOGICAL_WIDTH / 2, ARENA.x + ARENA.w - 260]) {
      fctx.fillRect(fx - 4, ARENA.y - 12, 8, 12);
    }
  }

  function getFoundryParallax() {
    const p = state.player;
    const cx = LOGICAL_WIDTH / 2;
    const cy = ARENA.y + ARENA.h / 2;
    return {
      x: clamp((p.x - cx) * 0.045, -24, 24),
      y: clamp((p.y - cy) * 0.045, -16, 16)
    };
  }

  function render() {
    ctx.save();
    const scaleX = canvas.width / LOGICAL_WIDTH;
    const scaleY = canvas.height / LOGICAL_HEIGHT;
    ctx.scale(scaleX, scaleY);

    // Camera shake offset
    if (state.shakeMagnitude > 0) {
      const sx = (Math.random() - 0.5) * state.shakeMagnitude * 2;
      const sy = (Math.random() - 0.5) * state.shakeMagnitude * 2;
      ctx.translate(sx, sy);
    }

    const level = getCurrentLevelConfig();
    state.uiButtons = [];

    if (state.gameState === GAME_STATES.TITLE) {
      renderMainMenu(ctx);
      ctx.restore();
      return;
    }

    const parallax = getFoundryParallax();

    // Layered Canvas Rendering Pipeline
    renderFoundrySubfloorParallax(ctx, level, parallax); // Layer 0: Parallax molten lava pools & deep beams
    renderArena(ctx, level);                            // Layer 1: Pre-baked steel floor, walls, grates & cooling pads
    renderFoundryAnimatedDetails(ctx, level);           // Layer 2: Conveyors, cooling veins, gauges, warning lights
    renderScorchMarks(ctx);
    renderHazards(ctx);
    renderValves(ctx);                                  // Pipe-linked interactive steam valves around autoclave
    renderSealedTrays(ctx, level);                      // Sealed industrial trays moving through autoclave rails
    renderPickups(ctx);
    renderObstacles(ctx, level);                        // Layer 3: Large Autoclave Machines & Gameplay Entities
    renderEnemies(ctx);
    renderPlayer(ctx);
    renderProjectiles(ctx);
    renderParticles(ctx);                               // Animated sparks, smoke & shockwaves
    renderSweepers(ctx);
    renderForegroundParallax(ctx, parallax);            // Layer 4: Overhead gantry parallax trusses
    renderLightingVignette(ctx, level);

    // Damage flash
    if (state.flashAlpha > 0) {
      ctx.fillStyle = state.flashColor;
      ctx.globalAlpha = state.flashAlpha;
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
      ctx.globalAlpha = 1;
    }

    renderHUD(ctx, level);
    renderTutorialOverlay(ctx, level);
    renderPressureWarningFeedback(ctx, level);
    renderOverlays(ctx, level);
    renderCrosshair(ctx);

    ctx.restore();
  }

  function renderFoundrySubfloorParallax(ctx, level, parallax) {
    const t = state.timeElapsed;

    // Deep molten cavern sub-floor beneath grates and outer moat (cached gradient)
    ctx.fillStyle = renderCache.subfloorLavaGrad || '#7c1e09';
    ctx.fillRect(0, 68, LOGICAL_WIDTH, LOGICAL_HEIGHT - 112);

    ctx.save();
    ctx.translate(-parallax.x, -parallax.y);

    // Flowing molten magma ribbons + glowing convection pockets visible through grates and moat
    for (let row = 0; row < 6; row++) {
      const baseY = 120 + row * 105;
      ctx.fillStyle = row % 2 === 0 ? 'rgba(255, 138, 28, 0.54)' : 'rgba(251, 191, 36, 0.36)';
      ctx.beginPath();
      for (let x = -40; x <= LOGICAL_WIDTH + 40; x += 64) {
        const wy = baseY + Math.sin(x * 0.015 + t * 1.6 + row) * 14;
        if (x === -40) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      for (let x = LOGICAL_WIDTH + 40; x >= -40; x -= 64) {
        const wy = baseY + 34 + Math.cos(x * 0.015 - t * 1.2 + row) * 10;
        ctx.lineTo(x, wy);
      }
      ctx.closePath();
      ctx.fill();
    }

    // Incandescent magma hotspots drifting below floor grates
    const amberGlow = renderCache.glowSprites.amber;
    if (amberGlow) {
      ctx.globalAlpha = 0.28 + 0.1 * Math.sin(t * 2.4);
      for (let k = 0; k < 5; k++) {
        const gx = ((k * 290 + t * (26 + k * 5)) % (LOGICAL_WIDTH + 160)) - 80;
        const gy = 140 + ((k * 137) % 440);
        ctx.drawImage(amberGlow, gx - 95, gy - 95, 190, 190);
      }
      ctx.globalAlpha = 1;
    }

    // Deep sub-floor steel support girders (parallax depth)
    ctx.fillStyle = 'rgba(12, 14, 18, 0.65)';
    for (const bx of [220, 480, 790, 1060]) {
      ctx.fillRect(bx, 50, 22, LOGICAL_HEIGHT);
    }

    ctx.restore();
  }

  function renderArena(ctx, level) {
    if (floorBuffer) {
      ctx.drawImage(floorBuffer, 0, 0);
    } else {
      ctx.fillStyle = level.palette.floorBase;
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    }

    // Subtle molten channel pulse around arena border
    const pulse = 0.25 + 0.15 * Math.sin(state.timeElapsed * 3);
    ctx.strokeStyle = level.palette.accentGlow;
    ctx.globalAlpha = pulse;
    ctx.lineWidth = 4;
    ctx.strokeRect(ARENA.x - 13, ARENA.y - 13, ARENA.w + 26, ARENA.h + 26);
    ctx.globalAlpha = 1;
  }

  function renderFoundryAnimatedDetails(ctx, level) {
    const t = state.timeElapsed;

    // 1. Animated Multi-Lane Industrial Conveyor Belts, Rollers, Motors & Belt Trays
    renderConveyorSystem(ctx, level, t);

    // 1B. Animated Steam Pressure Pulse Nodes flowing from Open Valves into Chambers
    const cyanGlow = renderCache.glowSprites.cyan;
    for (const v of state.valves) {
      const ob = level.obstacles.find((o) => o.isMainAutoclave && (o.targetIndex || 0) === (v.targetIndex || 0));
      if (!ob) continue;
      const ox = ob.x + ob.w / 2;
      const oy = ob.y + ob.h / 2;
      const pulsePhase = (t * (v.openTimer > 0 ? 1.8 : 0.65) + (v.x * 0.01)) % 1;
      const px = lerp(v.x, ox, pulsePhase);
      const py = lerp(v.y, oy, pulsePhase);
      ctx.fillStyle = v.openTimer > 0 ? '#67e8f9' : 'rgba(245, 158, 11, 0.55)';
      ctx.beginPath();
      ctx.arc(px, py, v.openTimer > 0 ? 4.2 : 2.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Cooling Slag Platforms glowing thermal vents + cryo mist halo
    if (level.coolingPlatforms) {
      const coolPulse = 0.45 + 0.25 * Math.sin(t * 2.8);
      for (const cp of level.coolingPlatforms) {
        if (cyanGlow) {
          ctx.globalAlpha = 0.16 + 0.08 * Math.sin(t * 2.5);
          ctx.drawImage(cyanGlow, cp.x - 16, cp.y - 16, cp.w + 32, cp.h + 32);
          ctx.globalAlpha = 1;
        }
        ctx.strokeStyle = `rgba(34, 211, 238, ${coolPulse})`;
        ctx.lineWidth = 2;
        for (let vx = cp.x + 18; vx < cp.x + cp.w - 14; vx += 18) {
          ctx.beginPath();
          ctx.moveTo(vx, cp.y + 14);
          ctx.lineTo(vx, cp.y + cp.h - 22);
          ctx.stroke();
        }
      }
    }

    // 3. Wall-Mounted Pressure Gauges (3-zone arcs + animated pressure needle)
    const acList = state.autoclaves && state.autoclaves.length > 0 ? state.autoclaves : [state.mainAutoclave];
    const leftAc = acList[0];
    const rightAc = acList[acList.length - 1];
    const gaugeCoords = [
      { x: ARENA.x + 180, y: ARENA.y - 6, ac: leftAc },
      { x: ARENA.x + ARENA.w - 180, y: ARENA.y - 6, ac: rightAc },
      { x: ARENA.x - 6, y: ARENA.y + 180, ac: leftAc },
      { x: ARENA.x + ARENA.w + 6, y: ARENA.y + 180, ac: rightAc }
    ];
    for (const g of gaugeCoords) {
      drawCircularPressureGauge(ctx, g.x, g.y, 11, g.ac ? g.ac.displayPressure : 48, g.x);
    }

    // 4. Corner Warning Lights & Light Cones (react to 3-zone pressure + cycle end)
    const corners = [
      { x: ARENA.x + 6, y: ARENA.y + 6 },
      { x: ARENA.x + ARENA.w - 6, y: ARENA.y + 6 },
      { x: ARENA.x + 6, y: ARENA.y + ARENA.h - 6 },
      { x: ARENA.x + ARENA.w - 6, y: ARENA.y + ARENA.h - 6 }
    ];
    const zones = acList.map((a) => getPressureZone(a ? a.pressure : 48, level));
    const dangerHigh = zones.includes('DANGER');
    const dangerLow = zones.includes('LOW');
    const allSafe = zones.every((z) => z === 'SAFE');
    const alertFast = dangerHigh || state.levelTimeRemaining <= 10;
    const beaconSpeed = alertFast ? 8.5 : dangerLow ? 4.8 : 2.2;
    const lightColor = dangerHigh ? '255, 42, 58' : dangerLow ? '56, 189, 248' : allSafe ? '16, 185, 129' : '245, 158, 11';

    for (let i = 0; i < corners.length; i++) {
      const c = corners[i];
      const glowAlpha = 0.28 + 0.24 * Math.sin(t * beaconSpeed + i * 1.5);
      const spriteKey = dangerHigh ? 'red' : dangerLow ? 'cyan' : allSafe ? 'emerald' : 'amber';
      const beaconSprite = renderCache.glowSprites[spriteKey];
      if (beaconSprite) {
        ctx.globalAlpha = glowAlpha;
        ctx.drawImage(beaconSprite, c.x - 92, c.y - 92, 184, 184);
        ctx.globalAlpha = 1;
      }

      // Beacon dome
      ctx.fillStyle = `rgb(${lightColor})`;
      ctx.beginPath();
      ctx.arc(c.x, c.y, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawCircularPressureGauge(ctx, gx, gy, radius, pressure, seed) {
    const t = state.timeElapsed;
    const ratio = clamp(pressure / 100, 0, 1);
    const level = getCurrentLevelConfig();
    const band = getPressureBand(level);
    const lowEnd = band.low / 100;
    const highEnd = band.high / 100;
    const zone = getPressureZone(pressure, level);
    const startA = Math.PI * 0.75;
    const sweepA = Math.PI * 1.5;

    ctx.fillStyle = '#090d12';
    ctx.strokeStyle = zone === 'DANGER' ? '#ef4444' : zone === 'SAFE' ? '#10b981' : '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(gx, gy, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 3 colored pressure zone arcs using active sector band
    const arcR = radius - 3.2;
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(gx, gy, arcR, startA, startA + sweepA * lowEnd);
    ctx.stroke();

    ctx.strokeStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(gx, gy, arcR, startA + sweepA * lowEnd, startA + sweepA * highEnd);
    ctx.stroke();

    ctx.strokeStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(gx, gy, arcR, startA + sweepA * highEnd, startA + sweepA);
    ctx.stroke();

    // Animated pressure gauge needle with subtle mechanical flutter
    const flutter = Math.sin(t * 16 + seed) * 0.045;
    const needleAngle = startA + ratio * sweepA + flutter;
    ctx.strokeStyle = zone === 'DANGER' ? '#ff3b2f' : zone === 'SAFE' ? '#34d399' : '#fbbf24';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + Math.cos(needleAngle) * (radius - 2.8), gy + Math.sin(needleAngle) * (radius - 2.8));
    ctx.stroke();

    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.arc(gx, gy, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }

  function renderConveyorSystem(ctx, level, t) {
    const conveyors = state.conveyors.length > 0 ? state.conveyors : level.conveyors || [];
    for (const cv of conveyors) {
      drawConveyorBelt(ctx, cv, t);
      drawConveyorMotor(ctx, cv, t);
    }

    // Sealed Trays riding automatically along their assigned conveyor lanes
    for (const tray of state.beltTrays) {
      drawBeltSealedTray(ctx, tray);
    }
  }

  function drawConveyorBelt(ctx, cv, t) {
    const lanes = Math.max(1, cv.lanes || 1);
    const isHoriz = (cv.baseDirX !== undefined ? cv.baseDirX : cv.dirX) !== 0;
    const baseDx = cv.baseDirX !== undefined ? cv.baseDirX : cv.dirX;
    const baseDy = cv.baseDirY !== undefined ? cv.baseDirY : cv.dirY;
    const isRev = Boolean(cv.reversed);
    const preRevWarn = state.gameState === GAME_STATES.PLAYING && (state.levelValveActivations % 3) === 2;
    const offsetRaw = cv.beltOffset !== undefined ? cv.beltOffset : t * cv.speed;

    // Outer steel conveyor chassis (glows during pre-reversal warning or active reversal)
    ctx.fillStyle = '#11151b';
    ctx.fillRect(cv.x, cv.y, cv.w, cv.h);

    if (isRev || (cv.reverseFlash || 0) > 0) {
      const flashA = Math.max(0.28, cv.reverseFlash || 0);
      ctx.fillStyle = `rgba(255, 77, 46, ${flashA * 0.22})`;
      ctx.fillRect(cv.x - 4, cv.y - 4, cv.w + 8, cv.h + 8);
    } else if (preRevWarn) {
      const warnPulse = 0.35 + 0.35 * Math.sin(t * 9);
      ctx.fillStyle = `rgba(251, 191, 36, ${warnPulse * 0.16})`;
      ctx.fillRect(cv.x - 3, cv.y - 3, cv.w + 6, cv.h + 6);
    }

    // Draw each conveyor lane independently (supports 1..N lanes)
    for (let l = 0; l < lanes; l++) {
      const lane = getConveyorLaneBounds(cv, l);

      ctx.save();
      ctx.beginPath();
      ctx.rect(lane.x + 2, lane.y + 2, lane.w - 4, lane.h - 4);
      ctx.clip();

      // Moving segmented metal belt slats (smooth signed reversal via beltOffset)
      const slatStep = 14;
      const slatMod = slatStep * 2;
      const slatOffset = ((offsetRaw % slatMod) + slatMod) % slatMod;
      const chevColor = isRev ? 'rgba(34, 211, 238, 0.88)' : preRevWarn ? 'rgba(251, 191, 36, 0.82)' : 'rgba(242, 183, 5, 0.5)';

      if (isHoriz) {
        const startX = lane.x - slatMod + (baseDx > 0 ? slatOffset : -slatOffset);
        let idx = 0;
        for (let sx = startX; sx < lane.x + lane.w + slatMod; sx += slatStep) {
          ctx.fillStyle = idx % 2 === 0 ? (isRev ? '#1c2633' : '#212832') : (isRev ? '#243242' : '#2a3340');
          ctx.fillRect(sx, lane.y + 2, slatStep - 1, lane.h - 4);
          ctx.fillStyle = '#0c1015';
          ctx.fillRect(sx + slatStep - 1, lane.y + 2, 1.5, lane.h - 4);
          idx++;
        }

        // Illuminated direction indicator chevrons (flip tip on reversal)
        const chevStep = 36;
        const chevOff = ((offsetRaw % chevStep) + chevStep) % chevStep;
        ctx.strokeStyle = chevColor;
        ctx.lineWidth = isRev ? 2.2 : 1.8;
        const cStart = lane.x - chevStep + (baseDx > 0 ? chevOff : -chevOff);
        for (let cx = cStart; cx < lane.x + lane.w + chevStep; cx += chevStep) {
          const tip = cv.dirX > 0 ? 5.5 : -5.5;
          ctx.beginPath();
          ctx.moveTo(cx - tip, lane.y + 5);
          ctx.lineTo(cx + tip, lane.center);
          ctx.lineTo(cx - tip, lane.y + lane.h - 5);
          ctx.stroke();
        }
      } else {
        const startY = lane.y - slatMod + (baseDy > 0 ? slatOffset : -slatOffset);
        let idx = 0;
        for (let sy = startY; sy < lane.y + lane.h + slatMod; sy += slatStep) {
          ctx.fillStyle = idx % 2 === 0 ? (isRev ? '#1c2633' : '#212832') : (isRev ? '#243242' : '#2a3340');
          ctx.fillRect(lane.x + 2, sy, lane.w - 4, slatStep - 1);
          ctx.fillStyle = '#0c1015';
          ctx.fillRect(lane.x + 2, sy + slatStep - 1, lane.w - 4, 1.5);
          idx++;
        }

        // Illuminated direction indicator chevrons (flip tip on reversal)
        const chevStep = 36;
        const chevOff = ((offsetRaw % chevStep) + chevStep) % chevStep;
        ctx.strokeStyle = chevColor;
        ctx.lineWidth = isRev ? 2.2 : 1.8;
        const cStart = lane.y - chevStep + (baseDy > 0 ? chevOff : -chevOff);
        for (let cy = cStart; cy < lane.y + lane.h + chevStep; cy += chevStep) {
          const tip = cv.dirY > 0 ? 5.5 : -5.5;
          ctx.beginPath();
          ctx.moveTo(lane.x + 5, cy - tip);
          ctx.lineTo(lane.center, cy + tip);
          ctx.lineTo(lane.x + lane.w - 5, cy - tip);
          ctx.stroke();
        }
      }
      ctx.restore();

      // Lane divider steel rail between parallel lanes
      if (l > 0) {
        ctx.fillStyle = '#64748b';
        if (isHoriz) {
          ctx.fillRect(cv.x, lane.y - 1.5, cv.w, 3);
        } else {
          ctx.fillRect(lane.x - 1.5, cv.y, 3, cv.h);
        }
      }
    }

    // Outer steel side rails (amber during pre-reversal warning, cyan/crimson when reversed)
    ctx.strokeStyle = isRev ? '#ff4d2e' : preRevWarn ? '#fbbf24' : '#64748b';
    ctx.lineWidth = isRev || preRevWarn ? 2.4 : 2;
    ctx.strokeRect(cv.x, cv.y, cv.w, cv.h);

    // Conveyor End-Cap Warning Lights (blink before reversal & while reversed)
    const beaconPositions = isHoriz
      ? [
          { x: cv.x + 7, y: cv.y - 4 },
          { x: cv.x + cv.w - 7, y: cv.y - 4 },
          { x: cv.x + 7, y: cv.y + cv.h + 4 },
          { x: cv.x + cv.w - 7, y: cv.y + cv.h + 4 }
        ]
      : [
          { x: cv.x - 4, y: cv.y + 7 },
          { x: cv.x + cv.w + 4, y: cv.y + 7 },
          { x: cv.x - 4, y: cv.y + cv.h - 7 },
          { x: cv.x + cv.w + 4, y: cv.y + cv.h - 7 }
        ];
    for (let bi = 0; bi < beaconPositions.length; bi++) {
      const bp = beaconPositions[bi];
      const blink = isRev
        ? Math.sin(t * 11 + bi * Math.PI) > -0.2
        : preRevWarn
        ? Math.sin(t * 8 + bi * Math.PI) > 0
        : false;
      const bColor = isRev ? (bi % 2 === 0 ? '#ff4d2e' : '#22d3ee') : preRevWarn ? '#fbbf24' : '#334155';
      if (blink) {
        ctx.fillStyle = isRev ? 'rgba(255, 77, 46, 0.35)' : 'rgba(251, 191, 36, 0.35)';
        ctx.beginPath();
        ctx.arc(bp.x, bp.y, 9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = blink ? bColor : '#1e293b';
      ctx.beginPath();
      ctx.arc(bp.x, bp.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crisp status tag on conveyor when reversed or pre-reversal warned
    if (isRev || preRevWarn) {
      const tagText = isRev
        ? `REVERSED ${isHoriz ? (cv.dirX > 0 ? '>>' : '<<') : cv.dirY > 0 ? 'v' : '^'}`
        : 'REV NEXT VALVE!';
      const tagColor = isRev ? '#ff4d2e' : '#fbbf24';
      const tx = cv.x + cv.w / 2;
      const ty = isHoriz ? (cv.y < LOGICAL_HEIGHT / 2 ? cv.y + cv.h + 11 : cv.y - 10) : cv.y - 12;
      ctx.fillStyle = 'rgba(9, 12, 16, 0.88)';
      ctx.strokeStyle = tagColor;
      ctx.lineWidth = 1.2;
      ctx.fillRect(tx - 54, ty - 7, 108, 14);
      ctx.strokeRect(tx - 54, ty - 7, 108, 14);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = tagColor;
      ctx.font = 'bold 9.5px Consolas, monospace';
      ctx.fillText(tagText, tx, ty + 0.5);
      ctx.textBaseline = 'alphabetic';
    }

    // Animated rotating steel rollers at both ends & mid-span bearings
    const rPhase = cv.rollerPhase || t * 3.5;
    if (isHoriz) {
      drawConveyorRoller(ctx, cv.x - 4, cv.y + 2, 8, cv.h - 4, true, rPhase);
      drawConveyorRoller(ctx, cv.x + cv.w - 4, cv.y + 2, 8, cv.h - 4, true, rPhase);
      ctx.fillStyle = '#94a3b8';
      for (let rx = cv.x + 64; rx < cv.x + cv.w - 32; rx += 64) {
        ctx.fillRect(rx - 2, cv.y - 2, 4, 3);
        ctx.fillRect(rx - 2, cv.y + cv.h - 1, 4, 3);
      }
    } else {
      drawConveyorRoller(ctx, cv.x + 2, cv.y - 4, cv.w - 4, 8, false, rPhase);
      drawConveyorRoller(ctx, cv.x + 2, cv.y + cv.h - 4, cv.w - 4, 8, false, rPhase);
      ctx.fillStyle = '#94a3b8';
      for (let ry = cv.y + 64; ry < cv.y + cv.h - 32; ry += 64) {
        ctx.fillRect(cv.x - 2, ry - 2, 3, 4);
        ctx.fillRect(cv.x + cv.w - 1, ry - 2, 3, 4);
      }
    }
  }

  function drawConveyorRoller(ctx, x, y, w, h, vertical, phase) {
    ctx.fillStyle = '#475569';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 3);
    ctx.fill();
    ctx.stroke();

    // Animated roller tread stripes showing cylinder spin
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.4;
    const span = vertical ? h : w;
    const step = 8;
    const off = ((phase * 4) % step + step) % step;
    for (let pos = off; pos < span - 2; pos += step) {
      ctx.beginPath();
      if (vertical) {
        ctx.moveTo(x + 1.5, y + pos);
        ctx.lineTo(x + w - 1.5, y + pos);
      } else {
        ctx.moveTo(x + pos, y + 1.5);
        ctx.lineTo(x + pos, y + h - 1.5);
      }
      ctx.stroke();
    }
  }

  function drawConveyorMotor(ctx, cv, t) {
    const baseDx = cv.baseDirX !== undefined ? cv.baseDirX : cv.dirX;
    const baseDy = cv.baseDirY !== undefined ? cv.baseDirY : cv.dirY;
    const isHoriz = baseDx !== 0;
    const isRev = Boolean(cv.reversed);
    const mw = 22;
    const mh = 22;
    let mx = 0;
    let my = 0;

    if (isHoriz) {
      // Mount motor housing on fixed outer drive end
      mx = baseDx > 0 ? cv.x + cv.w - 28 : cv.x + 6;
      my = cv.y < LOGICAL_HEIGHT / 2 ? cv.y - mh - 2 : cv.y + cv.h + 2;
    } else {
      mx = cv.x < LOGICAL_WIDTH / 2 ? cv.x - mw - 2 : cv.x + cv.w + 2;
      my = baseDy > 0 ? cv.y + cv.h - 28 : cv.y + 6;
    }

    // Drive coupling shaft
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(mx + mw / 2 - 3, my + mh / 2 - 3, 6, 6);

    // Motor casing with cooling fins
    ctx.fillStyle = '#252f3d';
    ctx.strokeStyle = isRev ? '#ff4d2e' : '#64748b';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(mx, my, mw, mh, 3);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    for (let f = 4; f < mw - 4; f += 4) {
      ctx.fillRect(mx + f, my + 2, 2, 4);
    }

    // Spinning rotor fan hub & copper coil rim (spins backwards when reversed)
    const rcx = mx + mw / 2;
    const rcy = my + mh / 2 + 2;
    ctx.strokeStyle = isRev ? '#22d3ee' : '#d97706';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(rcx, rcy, 5.5, 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.translate(rcx, rcy);
    ctx.rotate((cv.rollerPhase || t * 3.5) * 1.8);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-4, 0);
    ctx.lineTo(4, 0);
    ctx.moveTo(0, -4);
    ctx.lineTo(0, 4);
    ctx.stroke();
    ctx.restore();

    // Active drive motor indicator LED
    ctx.fillStyle = isRev
      ? (Math.sin(t * 11 + mx) > 0 ? '#ff4d2e' : '#22d3ee')
      : Math.sin(t * 6 + mx) > -0.3
      ? '#10b981'
      : '#065f46';
    ctx.beginPath();
    ctx.arc(mx + mw - 4, my + 4, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawBeltSealedTray(ctx, tray) {
    ctx.save();
    ctx.globalAlpha = tray.alpha;
    ctx.translate(tray.x, tray.y);

    // Drop shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
    ctx.fillRect(-9, -6, 20, 15);

    // Sealed metallic tray shell
    ctx.fillStyle = tray.blocked ? '#451a03' : '#334155';
    ctx.strokeStyle = tray.blocked ? '#f59e0b' : '#38bdf8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(-10, -7.5, 20, 15, 2.5);
    ctx.fill();
    ctx.stroke();

    // Locking seal clasps
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-6, -9, 3, 2);
    ctx.fillRect(3, -9, 3, 2);
    ctx.fillRect(-6, 7, 3, 2);
    ctx.fillRect(3, 7, 3, 2);

    // Center seal status stripe
    ctx.fillStyle = tray.blocked ? '#ef4444' : '#22d3ee';
    ctx.fillRect(-5, -2, 10, 4);

    ctx.restore();
  }

  function renderScorchMarks(ctx) {
    for (const s of state.scorchMarks) {
      const grad = ctx.createRadialGradient(s.x, s.y, 2, s.x, s.y, s.radius);
      grad.addColorStop(0, `rgba(10, 8, 8, ${s.alpha})`);
      grad.addColorStop(1, 'rgba(10, 8, 8, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function renderObstacles(ctx, level) {
    const t = state.timeElapsed;
    const p = state.player;
    const nearest = state.gameState === GAME_STATES.PLAYING ? findNearestInteractableMachine(p.x, p.y) : null;
    const machines = state.machinery.length === level.obstacles.length ? state.machinery : level.obstacles;

    for (const ob of machines) {
      const cx = ob.x + ob.w / 2;
      const cy = ob.y + ob.h / 2;
      const isNearest = nearest && nearest.index === ob.index;
      const isReady = (ob.cooldown || 0) <= 0;

      if (ob.isMainAutoclave) {
        renderMainAutoclave(ctx, ob, isNearest, isReady);
        continue;
      }

      if (ob.isManifold) {
        // Cross-Manifold Pressure Equalizer linking West & East autoclave targets
        const synced = state.manifoldSyncTimer > 0;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.58)';
        ctx.fillRect(ob.x + 6, ob.y + 7, ob.w, ob.h);

        // Pressure conduit pipes linking connected autoclave chambers
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(ob.x - 18, cy);
        ctx.lineTo(ob.x + ob.w + 18, cy);
        if (state.autoclaves.length >= 3) {
          ctx.moveTo(cx, ob.y + ob.h);
          ctx.lineTo(cx, ob.y + ob.h + 22);
        }
        ctx.stroke();
        ctx.strokeStyle = synced ? 'rgba(34, 211, 238, 0.85)' : 'rgba(245, 158, 11, 0.45)';
        ctx.lineWidth = 3;
        ctx.stroke();

        const mGrad = ctx.createLinearGradient(ob.x, ob.y, ob.x + ob.w, ob.y + ob.h);
        mGrad.addColorStop(0, '#334155');
        mGrad.addColorStop(1, '#111827');
        ctx.fillStyle = mGrad;
        ctx.fillRect(ob.x, ob.y, ob.w, ob.h);

        ctx.strokeStyle = synced ? '#22d3ee' : isNearest ? '#facc15' : '#64748b';
        ctx.lineWidth = synced || isNearest ? 2.8 : 2;
        ctx.strokeRect(ob.x, ob.y, ob.w, ob.h);

        // Live chamber pressure bars (2 or 3 chambers)
        const count = Math.max(2, state.autoclaves.length);
        const slotW = Math.floor((ob.w - 20 - (count - 1) * 5) / count);
        for (let b = 0; b < count; b++) {
          const bxBar = ob.x + 10 + b * (slotW + 5);
          const ratioBar = state.autoclaves[b] ? clamp(state.autoclaves[b].displayPressure / 100, 0, 1) : 0.5;
          const barZone = state.autoclaves[b] ? getPressureZone(state.autoclaves[b].pressure, level) : 'SAFE';
          ctx.fillStyle = '#090c10';
          ctx.fillRect(bxBar, ob.y + 14, slotW, 36);
          ctx.fillStyle = synced ? '#22d3ee' : barZone === 'SAFE' ? '#10b981' : barZone === 'DANGER' ? '#ef4444' : '#38bdf8';
          ctx.fillRect(bxBar + 2, ob.y + 48 - 32 * ratioBar, slotW - 4, 32 * ratioBar);
        }

        ctx.fillStyle = synced ? '#67e8f9' : 'rgba(241, 245, 249, 0.85)';
        ctx.font = 'bold 9.5px Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(synced ? `SYNC ${state.manifoldSyncTimer.toFixed(1)}s` : 'MANIFOLD', cx, ob.y + ob.h - 11);
        ctx.textBaseline = 'alphabetic';

        if (isNearest) {
          const badgeW = isReady ? 148 : 104;
          const badgeH = 22;
          const bx = cx - badgeW / 2;
          const by = ob.y - 28;
          const label = isReady ? '[E] EQUALIZE SYNC' : `SYNC ${Math.ceil(ob.cooldown)}s`;
          const accent = isReady ? '#22d3ee' : '#94a3b8';
          state.uiButtons.push({ id: `machinery_btn_${ob.index}`, x: bx, y: by, w: badgeW, h: badgeH, onClick: () => interactWithMachinery(ob) });
          const hovered = input.hoveredButtonId === `machinery_btn_${ob.index}`;
          ctx.fillStyle = hovered ? '#1e293b' : 'rgba(9, 12, 16, 0.94)';
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.roundRect(bx, by, badgeW, badgeH, 4);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = accent;
          ctx.font = 'bold 11px Consolas, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(label, cx, by + badgeH / 2 + 0.5);
          ctx.textBaseline = 'alphabetic';
        }
        continue;
      }

      // Drop shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.58)';
      ctx.fillRect(ob.x + 6, ob.y + 7, ob.w, ob.h);

      // Large Autoclave Machine chassis base
      const grad = ctx.createLinearGradient(ob.x, ob.y, ob.x + ob.w, ob.y + ob.h);
      grad.addColorStop(0, '#3b4756');
      grad.addColorStop(1, '#181e26');
      ctx.fillStyle = grad;
      ctx.fillRect(ob.x, ob.y, ob.w, ob.h);

      // Top/bottom cooling radiator fins
      ctx.fillStyle = '#0f141a';
      for (let fx = ob.x + 10; fx < ob.x + ob.w - 10; fx += 10) {
        ctx.fillRect(fx, ob.y + 3, 5, 6);
        ctx.fillRect(fx, ob.y + ob.h - 9, 5, 6);
      }

      // Outer steel bevel & interaction highlight border
      ctx.strokeStyle = isNearest ? (isReady ? '#22d3ee' : '#f59e0b') : '#64748b';
      ctx.lineWidth = isNearest ? 2.8 : 2;
      ctx.strokeRect(ob.x, ob.y, ob.w, ob.h);

      // Side exhaust manifold pipes
      ctx.fillStyle = '#475569';
      ctx.fillRect(ob.x - 4, cy - 10, 5, 20);
      ctx.fillRect(ob.x + ob.w - 1, cy - 10, 5, 20);

      // Pressurized cylindrical autoclave hatch & bolted ring
      const hatchR = Math.min(ob.w, ob.h) * 0.26;
      ctx.fillStyle = '#1e2530';
      ctx.strokeStyle = isReady ? '#94a3b8' : '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, hatchR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Animated magma/plasma core sight-glass (shifts cool cyan while venting/recharging)
      const corePulse = 0.65 + 0.35 * Math.sin(t * 3.8 + ob.x);
      const coreGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, hatchR * 0.58);
      if (!isReady || (ob.activeFlash || 0) > 0) {
        coreGrad.addColorStop(0, '#cffafe');
        coreGrad.addColorStop(0.55, 'rgba(34, 211, 238, 0.8)');
        coreGrad.addColorStop(1, 'rgba(14, 116, 144, 0.9)');
      } else {
        coreGrad.addColorStop(0, '#fef08a');
        coreGrad.addColorStop(0.55, `rgba(255, 110, 20, ${corePulse})`);
        coreGrad.addColorStop(1, 'rgba(153, 27, 27, 0.85)');
      }
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, hatchR * 0.56, 0, Math.PI * 2);
      ctx.fill();

      // Industrial stencil nameplate
      ctx.fillStyle = 'rgba(241, 245, 249, 0.78)';
      ctx.font = 'bold 9.5px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(ob.label, cx, ob.y + ob.h - 11);
      ctx.textBaseline = 'alphabetic';

      // Interactive [E] prompt badge when player is within reach (supports both E key & mouse click)
      if (isNearest) {
        const badgeW = isReady ? 102 : 98;
        const badgeH = 22;
        const bx = cx - badgeW / 2;
        const by = ob.y - 28;
        const label = isReady ? '[E] VENT STEAM' : `WAIT ${Math.ceil(ob.cooldown)}s`;
        const accent = isReady ? '#22d3ee' : '#94a3b8';

        state.uiButtons.push({
          id: `machinery_btn_${ob.index}`,
          x: bx,
          y: by,
          w: badgeW,
          h: badgeH,
          onClick: () => interactWithMachinery(ob)
        });

        const hovered = input.hoveredButtonId === `machinery_btn_${ob.index}`;
        ctx.fillStyle = hovered ? '#1e293b' : 'rgba(9, 12, 16, 0.92)';
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(bx, by, badgeW, badgeH, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = accent;
        ctx.font = 'bold 11px Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, cx, by + badgeH / 2 + 0.5);
        ctx.textBaseline = 'alphabetic';
      }
    }
  }

  function renderMainAutoclave(ctx, ob, isNearest, isReady) {
    const t = state.timeElapsed;
    const ac = (state.autoclaves && state.autoclaves[ob.targetIndex || 0]) || state.mainAutoclave;
    const level = getCurrentLevelConfig();
    const band = getPressureBand(level);
    const pressureRatio = clamp(ac.pressure / 100, 0, 1);
    const critical = ac.pressure >= band.high;

    // Subtle mechanical vibration when pressure is high
    const jitterAmp = critical ? ((ac.pressure - band.high + 5) / 100) * 5 : 0;
    const jx = jitterAmp > 0 ? (Math.random() - 0.5) * jitterAmp : 0;
    const jy = jitterAmp > 0 ? (Math.random() - 0.5) * jitterAmp : 0;

    const x = ob.x + jx;
    const y = ob.y + jy;
    const w = ob.w;
    const h = ob.h;
    const cx = x + w / 2;
    const cy = y + h / 2;

    // 1. Ground shadow & molten under-glow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    ctx.beginPath();
    ctx.roundRect(x + 7, y + 9, w, h, 10);
    ctx.fill();

    const aura = ctx.createRadialGradient(cx, cy, 32, cx, cy, 120);
    aura.addColorStop(0, critical ? 'rgba(255, 59, 47, 0.34)' : 'rgba(255, 123, 28, 0.24)');
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy, 120, 0, Math.PI * 2);
    ctx.fill();

    // 2. Steam Pipes (4 flanged industrial conduits extending from sides)
    for (const py of [y + 32, y + h - 42]) {
      // Left & right pipes
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.5;
      ctx.fillRect(x - 16, py, 18, 12);
      ctx.strokeRect(x - 16, py, 18, 12);
      ctx.fillRect(x + w - 2, py, 18, 12);
      ctx.strokeRect(x + w - 2, py, 18, 12);

      // Brass pressure flange collars
      ctx.fillStyle = '#d97706';
      ctx.fillRect(x - 12, py - 2, 5, 16);
      ctx.fillRect(x + w + 7, py - 2, 5, 16);
    }

    // Top vertical exhaust stacks
    ctx.fillStyle = '#334155';
    ctx.fillRect(x + 30, y - 10, 14, 12);
    ctx.fillRect(x + w - 44, y - 10, 14, 12);
    ctx.fillStyle = '#d97706';
    ctx.fillRect(x + 28, y - 10, 18, 4);
    ctx.fillRect(x + w - 46, y - 10, 18, 4);

    // 3. Large Industrial Pressure Chamber Hull
    const hullGrad = ctx.createLinearGradient(x, y, x + w, y + h);
    hullGrad.addColorStop(0, '#3e4a59');
    hullGrad.addColorStop(0.55, '#222a35');
    hullGrad.addColorStop(1, '#12171e');
    ctx.fillStyle = hullGrad;
    ctx.strokeStyle = isNearest ? (isReady ? '#22d3ee' : '#f59e0b') : '#64748b';
    ctx.lineWidth = isNearest ? 3 : 2.5;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.fill();
    ctx.stroke();

    // Inner bolted bezel
    ctx.strokeStyle = 'rgba(242, 183, 5, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(x + 6, y + 6, w - 12, h - 12, 7);
    ctx.stroke();

    // 4. Glowing Molten-Slag Interior Cavity
    const bayX = x + 22;
    const bayY = y + 26;
    const bayW = w - 44;
    const bayH = h - 62;

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(bayX, bayY, bayW, bayH, 6);
    ctx.clip();

    const slagGrad = ctx.createRadialGradient(cx, bayY + bayH / 2, 4, cx, bayY + bayH / 2, bayW * 0.68);
    slagGrad.addColorStop(0, '#fef08a');
    slagGrad.addColorStop(0.42, '#ff7b1c');
    slagGrad.addColorStop(0.82, '#c2410c');
    slagGrad.addColorStop(1, '#450a0a');
    ctx.fillStyle = slagGrad;
    ctx.fillRect(bayX, bayY, bayW, bayH);

    // Churning animated molten-slag ripples inside chamber
    ctx.strokeStyle = 'rgba(254, 249, 195, 0.72)';
    ctx.lineWidth = 2;
    for (let row = 0; row < 3; row++) {
      const ry = bayY + 18 + row * 19;
      ctx.beginPath();
      for (let lx = bayX; lx <= bayX + bayW; lx += 8) {
        const wy = ry + Math.sin(lx * 0.14 + t * 4.5 + row * 1.7) * 3.5;
        if (lx === bayX) ctx.moveTo(lx, wy);
        else ctx.lineTo(lx, wy);
      }
      ctx.stroke();
    }

    // 5. Sealed Metal Doors (slide left/right open during venting!)
    const slide = ac.doorOpen * (bayW * 0.44);
    const doorW = bayW / 2 + 1;

    // Left sealed blast door
    ctx.fillStyle = '#2b3441';
    ctx.fillRect(bayX - slide, bayY, doorW, bayH);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.strokeRect(bayX - slide, bayY, doorW, bayH);

    // Right sealed blast door
    ctx.fillStyle = '#262e3a';
    ctx.fillRect(cx + slide - 1, bayY, doorW, bayH);
    ctx.strokeRect(cx + slide - 1, bayY, doorW, bayH);

    // Door reinforcement ribs & center magma seam glow
    ctx.fillStyle = '#141920';
    ctx.fillRect(bayX + 8 - slide, bayY + 12, doorW - 18, 6);
    ctx.fillRect(bayX + 8 - slide, bayY + bayH - 18, doorW - 18, 6);
    ctx.fillRect(cx + 10 + slide, bayY + 12, doorW - 18, 6);
    ctx.fillRect(cx + 10 + slide, bayY + bayH - 18, doorW - 18, 6);

    if (ac.doorOpen < 0.08) {
      // Glowing molten seam between sealed metal doors
      ctx.strokeStyle = critical ? '#ff4d2e' : '#ff9e2c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, bayY + 4);
      ctx.lineTo(cx, bayY + bayH - 4);
      ctx.stroke();
    }

    ctx.restore();

    // Armored sight-glass aperture over sealed doors so molten interior always glows visibly
    if (ac.doorOpen < 0.35) {
      const glassAlpha = 1 - ac.doorOpen * 2.8;
      ctx.save();
      ctx.globalAlpha = clamp(glassAlpha, 0, 1);
      ctx.fillStyle = '#11161d';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, bayY + bayH / 2, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      const innerGlow = ctx.createRadialGradient(cx, bayY + bayH / 2, 2, cx, bayY + bayH / 2, 12);
      innerGlow.addColorStop(0, '#fef08a');
      innerGlow.addColorStop(0.6, '#ff6a00');
      innerGlow.addColorStop(1, '#7f1d1d');
      ctx.fillStyle = innerGlow;
      ctx.beginPath();
      ctx.arc(cx, bayY + bayH / 2, 11.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Chamber viewport frame
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bayX, bayY, bayW, bayH, 6);
    ctx.stroke();

    // 6. Analog 3-Zone Pressure Gauge (Upper-Left of Chamber)
    drawCircularPressureGauge(ctx, x + 22, y + 18, 12.5, ac.displayPressure, x);

    // 7. Warning Lights (Top Corners — Emerald Safe / Amber-Blue Low / Crimson Danger)
    const pZone = getPressureZone(ac.pressure, level);
    const lowCrit = ac.pressure < band.low;
    const strobeSpeed = critical ? 11 : lowCrit ? 6 : 2.5;
    const lightRgb = critical ? '255, 42, 58' : pZone === 'LOW' ? '56, 189, 248' : '16, 185, 129';
    for (let li = 0; li < 2; li++) {
      const lx = li === 0 ? x + w - 26 : x + w - 12;
      const ly = y + 15;
      const on = Math.sin(t * strobeSpeed + li * Math.PI) > (pZone === 'SAFE' ? -0.5 : 0);

      if (on) {
        const lGlow = ctx.createRadialGradient(lx, ly, 1, lx, ly, 16);
        lGlow.addColorStop(0, `rgba(${lightRgb}, 0.85)`);
        lGlow.addColorStop(1, `rgba(${lightRgb}, 0)`);
        ctx.fillStyle = lGlow;
        ctx.beginPath();
        ctx.arc(lx, ly, 16, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = on ? `rgb(${lightRgb})` : '#1e293b';
      ctx.beginPath();
      ctx.arc(lx, ly, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // 8. Interactive Control Panel (Front Apron Console: 3-zone pressure + tray sterilization LED)
    const cpX = x + 16;
    const cpY = y + h - 30;
    const cpW = w - 32;
    const cpH = 22;

    ctx.fillStyle = '#0c1118';
    ctx.strokeStyle = isNearest ? '#22d3ee' : pZone === 'SAFE' ? '#10b981' : '#475569';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(cpX, cpY, cpW, cpH, 4);
    ctx.fill();
    ctx.stroke();

    // Sealed Tray Sterilization progress bar on control panel
    const barW = cpW - 44;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(cpX + 8, cpY + 7, barW, 8);
    ctx.fillStyle = pZone === 'SAFE' ? '#10b981' : critical ? '#ff3b2f' : '#38bdf8';
    ctx.fillRect(cpX + 8, cpY + 7, barW * clamp(ac.trayProgress, 0, 1), 8);

    // Control panel readiness LED buttons
    ctx.fillStyle = isReady ? '#22d3ee' : '#64748b';
    ctx.fillRect(cpX + cpW - 28, cpY + 6, 8, 10);
    ctx.fillStyle = pZone === 'SAFE' ? '#10b981' : critical ? '#ff3b2f' : '#facc15';
    ctx.fillRect(cpX + cpW - 16, cpY + 6, 8, 10);

    // Interactive [E] prompt above Main Autoclave
    if (isNearest) {
      const isLow = ac.pressure < band.low;
      const badgeW = isReady ? 162 : 112;
      const badgeH = 24;
      const bx = cx - badgeW / 2;
      const by = y - 34;
      const label = isReady ? (isLow ? '[E] BOOST PRESSURE' : '[E] STABILIZE CORE') : `VENTING ${Math.ceil(ob.cooldown)}s`;
      const accent = isReady ? (isLow ? '#fbbf24' : '#22d3ee') : '#94a3b8';

      state.uiButtons.push({
        id: `machinery_btn_${ob.index}`,
        x: bx,
        y: by,
        w: badgeW,
        h: badgeH,
        onClick: () => interactWithMachinery(ob)
      });

      const hovered = input.hoveredButtonId === `machinery_btn_${ob.index}`;
      ctx.fillStyle = hovered ? '#1e293b' : 'rgba(9, 12, 16, 0.94)';
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(bx, by, badgeW, badgeH, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.font = 'bold 11px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, cx, by + badgeH / 2 + 0.5);
      ctx.textBaseline = 'alphabetic';
    }

    // Chamber unit stencil nameplate (AC-WEST / AC-EAST / AC-ALPHA..OMEGA / DONE badge)
    if (level.dualTargets || level.multiTarget || ac.trayCompleted) {
      ctx.fillStyle = ac.trayCompleted ? '#6ee7b7' : '#cbd5e1';
      ctx.font = 'bold 9.5px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(ac.trayCompleted ? `${ob.label} [OK]` : ob.label, cx, y + 14);
      ctx.textBaseline = 'alphabetic';
    }
  }

  function renderForegroundParallax(ctx, parallax) {
    // Subtle high-altitude overhead steel gantry beams along outer margins
    ctx.save();
    ctx.translate(parallax.x * 1.45, parallax.y * 1.45);
    ctx.fillStyle = 'rgba(8, 11, 15, 0.32)';
    ctx.fillRect(-30, 68, 52, LOGICAL_HEIGHT - 112);
    ctx.fillRect(LOGICAL_WIDTH - 22, 68, 52, LOGICAL_HEIGHT - 112);
    ctx.restore();
  }

  function renderHazards(ctx) {
    for (const h of state.hazards) {
      if (h.kind === 'slagCrust') {
        renderSlagCrustHazard(ctx, h);
        continue;
      }

      if (h.state === 'warning') {
        const blink = 0.35 + 0.35 * Math.sin(state.timeElapsed * 18);
        ctx.fillStyle = `rgba(255, 106, 0, ${blink * 0.35})`;
        ctx.beginPath();
        ctx.arc(h.x, h.y, h.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = h.kind === 'mortar' ? '#f59e0b' : '#ff4d2e';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.arc(h.x, h.y, h.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Closing telegraph ring
        const maxWarn = h.kind === 'mortar' ? 1.35 : 1.55;
        const t = clamp(1 - h.timer / maxWarn, 0, 1);
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(h.x, h.y, h.radius * t, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        const grad = ctx.createRadialGradient(h.x, h.y, 4, h.x, h.y, h.radius);
        grad.addColorStop(0, 'rgba(255, 240, 180, 0.92)');
        grad.addColorStop(0.45, 'rgba(255, 98, 20, 0.78)');
        grad.addColorStop(1, 'rgba(180, 20, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(h.x, h.y, h.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function renderSlagCrustHazard(ctx, h) {
    const t = state.timeElapsed;
    const isBreached = h.phase === 'breached';
    const isCracking = h.phase === 'cracking';
    const isCooling = h.phase === 'cooling';
    const alpha = isCooling ? clamp(h.timer / h.phaseDuration, 0, 1) : 1;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(h.x, h.y);

    // 1. Hazard Warning Indicator Ring (pulsing dashed ring before & during breach)
    if (h.phase === 'forming' || isCracking || h.isCritical) {
      const blink = 0.45 + 0.4 * Math.sin(t * (h.isCritical ? 14 : 9));
      ctx.strokeStyle = h.isCritical ? `rgba(255, 42, 58, ${blink})` : `rgba(251, 191, 36, ${blink})`;
      ctx.lineWidth = h.isCritical ? 2.6 : 2;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.arc(0, 0, h.radius + 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 2. Build organic cooling slag crust polygon path
    ctx.beginPath();
    for (let i = 0; i < h.vertices.length; i++) {
      const v = h.vertices[i];
      const rx = v.cos * h.radius * v.scale;
      const ry = v.sin * h.radius * v.scale;
      if (i === 0) ctx.moveTo(rx, ry);
      else ctx.lineTo(rx, ry);
    }
    ctx.closePath();

    // 3. Glowing Molten Slag underlayer
    const glowGrad = ctx.createRadialGradient(0, 0, 4, 0, 0, h.radius);
    if (isBreached) {
      glowGrad.addColorStop(0, h.isCritical ? '#ffffff' : '#fef08a');
      glowGrad.addColorStop(0.48, h.isCritical ? '#ff3b2f' : '#ff6a00');
      glowGrad.addColorStop(1, '#7f1d1d');
    } else {
      glowGrad.addColorStop(0, '#ff7b1c');
      glowGrad.addColorStop(0.65, '#9a3412');
      glowGrad.addColorStop(1, '#292524');
    }
    ctx.fillStyle = glowGrad;
    ctx.fill();

    // 4. Cooling Crust Formations (dark volcanic basalt plates over magma)
    ctx.save();
    ctx.clip();

    if (!isBreached) {
      ctx.fillStyle = h.phase === 'forming' ? 'rgba(28, 25, 23, 0.86)' : 'rgba(24, 22, 21, 0.78)';
      ctx.fillRect(-h.radius, -h.radius, h.radius * 2, h.radius * 2);
    } else {
      // Breached: dark jagged outer cooling crust rim, exposed glowing molten core
      ctx.strokeStyle = '#1c1917';
      ctx.lineWidth = 18;
      ctx.stroke();

      // Churning molten surface ripples inside exposed core
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.65)';
      ctx.lineWidth = 2;
      const ripR = h.radius * (0.28 + 0.14 * Math.sin(t * 5 + h.x));
      ctx.beginPath();
      ctx.arc(0, 0, ripR, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 5. Cracking Animations (bright widening magma veins splitting the crust; faint embers while forming)
    if (h.phase === 'forming' || isCracking || isBreached) {
      const prog = isBreached ? 1 : isCracking ? h.crackProgress : 0.25;
      const veinAlpha = h.phase === 'forming' ? 0.32 : 1;
      ctx.save();
      ctx.globalAlpha *= veinAlpha;
      ctx.lineCap = 'round';
      for (const path of h.cracks) {
        ctx.strokeStyle = h.isCritical ? '#ff3b2f' : '#ff7b1c';
        ctx.lineWidth = (h.phase === 'forming' ? 1.5 : 2.5) + prog * 4.5;
        ctx.beginPath();
        ctx.moveTo(path[0].x, path[0].y);
        ctx.lineTo(lerp(path[0].x, path[1].x, prog), lerp(path[0].y, path[1].y, prog));
        if (prog > 0.45) {
          const p2 = clamp((prog - 0.45) / 0.55, 0, 1);
          ctx.lineTo(lerp(path[1].x, path[2].x, p2), lerp(path[1].y, path[2].y, p2));
        }
        ctx.stroke();

        if (h.phase !== 'forming') {
          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 1 + prog * 1.8;
          ctx.stroke();
        }
      }
      ctx.lineCap = 'butt';
      ctx.restore();
    }
    ctx.restore();

    // Crust rim outline
    ctx.strokeStyle = isBreached ? (h.isCritical ? '#ff3b2f' : '#ff7b1c') : '#57534e';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // 6. Hazard Warning Indicator Badge
    if (h.phase === 'forming' || isCracking || (isBreached && h.isCritical)) {
      const tagText = h.isCritical
        ? (isBreached ? '! LETHAL SLAG !' : '! CRITICAL CRUST !')
        : (isCracking ? '! CRACKING !' : 'SLAG FORMING');
      const tagColor = h.isCritical ? '#ff3b2f' : isCracking ? '#fbbf24' : '#f59e0b';
      const by = -h.radius - 16;

      ctx.fillStyle = 'rgba(9, 12, 16, 0.88)';
      ctx.strokeStyle = tagColor;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-54, by - 9, 108, 17, 3);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = tagColor;
      ctx.font = 'bold 9.5px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tagText, 0, by);
      ctx.textBaseline = 'alphabetic';
    }

    ctx.restore();
  }

  function renderSweepers(ctx) {
    for (const sw of state.sweepers) {
      // Sweeper emitter hub ring (keeps autoclave core visible underneath)
      ctx.strokeStyle = sw.phase === 'active' ? '#ff3b2f' : '#94a3b8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(sw.cx, sw.cy, 15, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = sw.phase === 'active' ? '#ffedd5' : '#ff7b1c';
      ctx.beginPath();
      ctx.arc(sw.cx, sw.cy, 5, 0, Math.PI * 2);
      ctx.fill();

      if (sw.phase === 'rest') continue;

      for (let b = 0; b < sw.blades; b++) {
        const a = sw.angle + (b * (Math.PI * 2)) / sw.blades;
        const x2 = sw.cx + Math.cos(a) * sw.length;
        const y2 = sw.cy + Math.sin(a) * sw.length;

        if (sw.phase === 'warn') {
          ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
          ctx.lineWidth = 2;
          ctx.setLineDash([8, 8]);
          ctx.beginPath();
          ctx.moveTo(sw.cx, sw.cy);
          ctx.lineTo(x2, y2);
          ctx.stroke();
          ctx.setLineDash([]);
        } else {
          // Outer heat glow + white-hot core beam
          ctx.strokeStyle = 'rgba(255, 59, 47, 0.38)';
          ctx.lineWidth = 14;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(sw.cx, sw.cy);
          ctx.lineTo(x2, y2);
          ctx.stroke();

          ctx.strokeStyle = '#ffedd5';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(sw.cx, sw.cy);
          ctx.lineTo(x2, y2);
          ctx.stroke();
          ctx.lineCap = 'butt';
        }
      }
    }
  }

  function renderValves(ctx) {
    const t = state.timeElapsed;
    const p = state.player;
    const nearestValve = state.gameState === GAME_STATES.PLAYING ? findNearestInteractableValve(p.x, p.y) : null;
    const acMachines = state.machinery.filter((m) => m.isMainAutoclave);

    for (const v of state.valves) {
      const isOpen = v.openTimer > 0;
      const isReady = v.cooldown <= 0;
      const isNearest = nearestValve && nearestValve.id === v.id;
      const targetMachine = acMachines.find((m) => (m.targetIndex || 0) === (v.targetIndex || 0)) || acMachines[0];

      // Steel feeder pipe linking valve directly to its assigned Autoclave Target
      const tx = targetMachine ? (v.dirX !== 0 ? (v.dirX < 0 ? targetMachine.x : targetMachine.x + targetMachine.w) : v.x) : v.x;
      const ty = targetMachine ? (v.dirY !== 0 ? (v.dirY < 0 ? targetMachine.y : targetMachine.y + targetMachine.h) : v.y) : v.y;
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(v.x, v.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();

      ctx.strokeStyle = isOpen ? 'rgba(34, 211, 238, 0.7)' : 'rgba(255, 123, 28, 0.38)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(v.x, v.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();

      // Ground interaction indicator pulse ring
      const preRevWarn = state.gameState === GAME_STATES.PLAYING && (state.levelValveActivations % 3) === 2 && isReady;
      const tutValveGuide = !!(
        state.tutorial &&
        state.tutorial.active &&
        !state.tutorial.skipped &&
        state.tutorial.step === 2 &&
        isReady
      );
      if (isReady || isOpen) {
        const ringAlpha = isOpen ? 0.65 : preRevWarn ? 0.5 + 0.4 * Math.sin(t * 8) : tutValveGuide ? 0.55 + 0.35 * Math.sin(t * 7) : 0.25 + 0.2 * Math.sin(t * 4 + v.x);
        ctx.strokeStyle = isOpen ? `rgba(34, 211, 238, ${ringAlpha})` : preRevWarn ? `rgba(255, 77, 46, ${ringAlpha})` : tutValveGuide ? `rgba(52, 211, 153, ${ringAlpha})` : `rgba(251, 191, 36, ${ringAlpha})`;
        ctx.lineWidth = isNearest || tutValveGuide || preRevWarn ? 2.6 : 1.6;
        ctx.beginPath();
        ctx.arc(v.x, v.y, v.radius + (isNearest ? 9 : preRevWarn || tutValveGuide ? 10 : 6), 0, Math.PI * 2);
        ctx.stroke();
      }

      // Valve manifold housing base
      ctx.fillStyle = '#1e2530';
      ctx.strokeStyle = isOpen ? '#22d3ee' : isReady ? '#f59e0b' : '#475569';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(v.x, v.y, v.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Rotating 4-spoke industrial valve handwheel
      ctx.save();
      ctx.translate(v.x, v.y);
      ctx.rotate(v.angle);

      // Spokes
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2.6;
      for (let s = 0; s < 4; s++) {
        const a = (s * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * 12, Math.sin(a) * 12);
        ctx.stroke();
      }

      // Outer handwheel rim (crimson/orange when closed, bright cyan when open/venting)
      ctx.strokeStyle = isOpen ? '#22d3ee' : isReady ? '#ef4444' : '#64748b';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.stroke();

      // Center brass hub nut
      ctx.fillStyle = v.flash > 0 ? '#ffffff' : '#fbbf24';
      ctx.beginPath();
      ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Interaction indicator badge ([E] TURN VALVE / REV WARNING / OPEN / RESET)
      if (isNearest) {
        const preRev = (state.levelValveActivations % 3) === 2;
        const badgeW = isReady ? (preRev ? 156 : 112) : 96;
        const badgeH = 22;
        const bx = v.x - badgeW / 2;
        const by = v.y - 36;
        const label = isReady ? (preRev ? '[E] TURN (REVERSES!)' : '[E] TURN VALVE') : isOpen ? `OPEN ${Math.ceil(v.openTimer)}s` : `RESET ${Math.ceil(v.cooldown)}s`;
        const accent = isReady ? (preRev ? '#ff4d2e' : '#facc15') : isOpen ? '#22d3ee' : '#94a3b8';

        state.uiButtons.push({
          id: `valve_btn_${v.id}`,
          x: bx,
          y: by,
          w: badgeW,
          h: badgeH,
          onClick: () => activateSteamValve(v)
        });

        const hovered = input.hoveredButtonId === `valve_btn_${v.id}`;
        ctx.fillStyle = hovered ? '#1e293b' : 'rgba(9, 12, 16, 0.94)';
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(bx, by, badgeW, badgeH, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = accent;
        ctx.font = 'bold 11px Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, v.x, by + badgeH / 2 + 0.5);
        ctx.textBaseline = 'alphabetic';
      }
    }
  }

  function renderSealedTrays(ctx) {
    const ts = state.traySystem;
    if (!ts) return;
    const acMachines = state.machinery.filter((m) => m.isMainAutoclave);
    const railLen = acMachines.length >= 3 ? 96 : 118;

    for (const m of acMachines) {
      const cy = m.y + m.h / 2;
      const inX = m.x - railLen;
      const outX = m.x + m.w;

      // Intake & Discharge Steel Tray Conveyor Rails flanking this Autoclave
      ctx.fillStyle = '#151a22';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.fillRect(inX, cy - 14, railLen, 28);
      ctx.strokeRect(inX, cy - 14, railLen, 28);
      ctx.fillRect(outX, cy - 14, railLen, 28);
      ctx.strokeRect(outX, cy - 14, railLen, 28);

      // Rail direction arrows
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.35)';
      ctx.lineWidth = 1.8;
      const arrowOffsets = railLen < 105 ? [20, 48, 76] : [24, 56, 88];
      for (const offset of arrowOffsets) {
        for (const rx of [inX + offset, outX + offset]) {
          ctx.beginPath();
          ctx.moveTo(rx - 5, cy - 6);
          ctx.lineTo(rx + 5, cy);
          ctx.lineTo(rx - 5, cy + 6);
          ctx.stroke();
        }
      }
    }

    // Draw moving trays entering each autoclave + exiting on discharge rails
    for (const ac of state.autoclaves || []) {
      if (ac.activeTray && ac.activeTray.stage === 'ENTERING') {
        drawSealedTraySprite(ctx, ac.activeTray);
      }
    }
    for (const et of ts.exitingTrays) {
      drawSealedTraySprite(ctx, et);
    }
  }

  function drawSealedTraySprite(ctx, tray) {
    ctx.save();
    ctx.globalAlpha = tray.alpha;
    ctx.translate(tray.x, tray.y);

    const isSuccess = tray.status === 'STERILIZED';
    const isFailed = tray.status === 'FAILED';
    const rimColor = isSuccess ? '#10b981' : isFailed ? '#ef4444' : '#38bdf8';

    // Glow aura on completion / failure
    if (isSuccess || isFailed) {
      const aura = ctx.createRadialGradient(0, 0, 4, 0, 0, 28);
      aura.addColorStop(0, isSuccess ? 'rgba(16, 185, 129, 0.55)' : 'rgba(239, 68, 68, 0.55)');
      aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, 28, 0, Math.PI * 2);
      ctx.fill();
    }

    // Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.fillRect(-15, -9, 32, 22);

    // Sealed metallic tray case
    ctx.fillStyle = isSuccess ? '#064e3b' : isFailed ? '#450a0a' : '#334155';
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-16, -11, 32, 22, 3);
    ctx.fill();
    ctx.stroke();

    // Twin locking clasps on top & bottom edges
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-10, -13, 5, 3);
    ctx.fillRect(5, -13, 5, 3);
    ctx.fillRect(-10, 10, 5, 3);
    ctx.fillRect(5, 10, 5, 3);

    // Batch label or status stamp
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (isSuccess) {
      ctx.scale(0.8 + 0.3 * tray.stampScale, 0.8 + 0.3 * tray.stampScale);
      ctx.fillStyle = '#6ee7b7';
      ctx.font = 'bold 10px Consolas, monospace';
      ctx.fillText('OK', 0, 0.5);
    } else if (isFailed) {
      ctx.fillStyle = '#fca5a5';
      ctx.font = 'bold 10px Consolas, monospace';
      ctx.fillText('FAIL', 0, 0.5);
    } else {
      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 9.5px Consolas, monospace';
      ctx.fillText(`T${tray.number}`, 0, 0.5);
    }
    ctx.restore();
  }

  function renderPickups(ctx) {
    for (const pk of state.pickups) {
      const bob = Math.sin(pk.bobPhase) * 3;
      const py = pk.y + bob;
      const isCryo = pk.type === 'cryo';
      const glowColor = isCryo ? '#22d3ee' : '#fbbf24';

      // Glow aura
      const grad = ctx.createRadialGradient(pk.x, py, 2, pk.x, py, 22);
      grad.addColorStop(0, isCryo ? 'rgba(34, 211, 238, 0.55)' : 'rgba(251, 191, 36, 0.55)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pk.x, py, 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(pk.x, py);
      if (isCryo) {
        // Cryo coolant capsule
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = glowColor;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(-8, -11, 16, 22, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = glowColor;
        ctx.fillRect(-4, -5, 8, 10);
      } else {
        // Hexagonal scrap core
        ctx.rotate(state.timeElapsed * 2);
        ctx.fillStyle = '#451a03';
        ctx.strokeStyle = glowColor;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (k * Math.PI) / 3;
          const rx = Math.cos(a) * 11;
          const ry = Math.sin(a) * 11;
          if (k === 0) ctx.moveTo(rx, ry);
          else ctx.lineTo(rx, ry);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function renderEnemies(ctx) {
    for (const e of state.enemies) {
      ctx.save();
      ctx.translate(e.x, e.y);

      // Shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.beginPath();
      ctx.arc(3, 4, e.radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(e.angle);

      if (e.type === 'skitter') {
        ctx.fillStyle = e.hitFlash > 0 ? '#ffffff' : '#2a1610';
        ctx.strokeStyle = e.color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(e.radius, 0);
        ctx.lineTo(-e.radius * 0.8, -e.radius * 0.85);
        ctx.lineTo(-e.radius * 0.4, 0);
        ctx.lineTo(-e.radius * 0.8, e.radius * 0.85);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Ember core
        ctx.fillStyle = '#ffb000';
        ctx.beginPath();
        ctx.arc(-1, 0, 4.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (e.type === 'armored') {
        ctx.fillStyle = e.hitFlash > 0 ? '#ffffff' : '#262b33';
        ctx.strokeStyle = e.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-e.radius, -e.radius * 0.85, e.radius * 2, e.radius * 1.7, 5);
        ctx.fill();
        ctx.stroke();

        // Twin slag barrels
        ctx.fillStyle = '#9ca3af';
        ctx.fillRect(e.radius * 0.4, -8, 12, 5);
        ctx.fillRect(e.radius * 0.4, 3, 12, 5);
      } else if (e.type === 'canister') {
        const critical = e.fuseTimer < 3.0 ? 0.5 + 0.5 * Math.sin(state.timeElapsed * 22) : 0;
        ctx.fillStyle = e.hitFlash > 0 ? '#ffffff' : critical > 0.5 ? '#991b1b' : '#3b1515';
        ctx.strokeStyle = '#ff4d2e';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, e.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fca5a5';
        ctx.beginPath();
        ctx.arc(0, 0, 6 + critical * 3, 0, Math.PI * 2);
        ctx.fill();
      } else if (e.type === 'mortar') {
        ctx.fillStyle = e.hitFlash > 0 ? '#ffffff' : '#292218';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, e.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      // Mini HP bar if damaged
      if (e.hp < e.maxHp) {
        const barW = e.radius * 2;
        const ratio = clamp(e.hp / e.maxHp, 0, 1);
        ctx.fillStyle = 'rgba(0,0,0,0.7)';
        ctx.fillRect(e.x - barW / 2, e.y - e.radius - 10, barW, 4);
        ctx.fillStyle = '#ff7b1c';
        ctx.fillRect(e.x - barW / 2, e.y - e.radius - 10, barW * ratio, 4);
      }
    }
  }

  function renderPlayer(ctx) {
    const p = state.player;
    const t = state.timeElapsed;
    if (p.hp <= 0 || state.gameState === GAME_STATES.GAME_OVER) {
      // Fallen worker suit wreckage marker in Death State
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
      ctx.beginPath();
      ctx.ellipse(0, 3, 18, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = '#ff3b2f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-12, -9, 24, 18, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ca8a04';
      ctx.beginPath();
      ctx.arc(4, -2, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    if (p.invulnTimer > 0 && Math.floor(t * 22) % 2 === 0 && p.dashActiveTimer <= 0) {
      ctx.globalAlpha = 0.52;
    }

    const isWorking = p.animState === 'working';
    const isWalking = p.animState === 'walking';
    const idleBreath = Math.sin(t * 3.4) * (isWalking ? 0.4 : 1.15);
    const stride = isWalking ? Math.sin(p.walkCycle) * 7.5 * p.moveIntensity : isWorking ? 2.5 : 0;
    const bodyTwist = isWalking ? Math.sin(p.walkCycle) * 0.08 * p.moveIntensity : 0;
    const workLean = isWorking ? 2.2 - p.recoil * 0.45 : 0;

    ctx.save();
    ctx.translate(p.x, p.y);

    // High-visibility ground clarity & zone status ring
    const auraColor = p.dangerZoneActive
      ? 'rgba(255, 123, 28, 0.58)'
      : p.safeZoneActive
      ? 'rgba(16, 185, 129, 0.65)'
      : p.overheated
      ? 'rgba(255, 59, 47, 0.42)'
      : p.overclockTimer > 0
      ? 'rgba(103, 232, 249, 0.55)'
      : 'rgba(56, 189, 248, 0.28)';
    ctx.strokeStyle = auraColor;
    ctx.lineWidth = p.safeZoneActive || p.dangerZoneActive || p.overclockTimer > 0 ? 2.5 : 1.8;
    ctx.beginPath();
    ctx.arc(0, 0, p.radius + 5, 0, Math.PI * 2);
    ctx.stroke();

    // Visible Temporary Damage Protection Shield & remaining countdown arc
    if (p.invulnTimer > 0) {
      const shieldRatio = clamp(p.invulnTimer / Math.max(0.28, p.invulnMax || 0.85), 0, 1);
      ctx.fillStyle = 'rgba(34, 211, 238, 0.14)';
      ctx.beginPath();
      ctx.arc(0, 0, p.radius + 10, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, p.radius + 10, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * shieldRatio);
      ctx.stroke();
    }

    // Ground contact shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.58)';
    ctx.beginPath();
    ctx.ellipse(2, 5, p.radius + 1, p.radius - 2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rotate worker cleanly toward aim direction
    ctx.rotate(p.angle);

    // 1. HEAVY BOOTS (steel-toed industrial boots alternating during walk stride)
    drawWorkerBoot(ctx, -3 + stride, -9, isWorking ? -0.1 : 0);
    drawWorkerBoot(ctx, -3 - stride, 9, isWorking ? 0.1 : 0);

    ctx.save();
    ctx.translate(workLean, 0);
    ctx.rotate(bodyTwist);

    // 2. CRYO PACK & TANK (worn behind industrial uniform)
    ctx.fillStyle = '#0e7490';
    ctx.strokeStyle = '#090c10';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-16, -9, 9, 18, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = p.overheated ? '#ff4d2e' : '#67e8f9';
    ctx.fillRect(-13, -5, 3, 10);

    // 3. INDUSTRIAL UNIFORM (high-contrast cobalt-blue insulated suit + yellow safety stripes)
    ctx.fillStyle = '#1d4ed8';
    ctx.strokeStyle = '#090c10';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(-10, -13 - idleBreath * 0.4, 18, 26 + idleBreath * 0.8, 7);
    ctx.fill();
    ctx.stroke();

    // High-visibility safety vest / shoulder reflective stripes
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-5, -11, 5, 6);
    ctx.fillRect(-5, 5, 5, 6);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-7, -11, 2, 22);

    // 4. ARMS, CRYO-SUPPRESSOR LANCE & SAFETY GLOVES
    const toolRecoil = p.recoil;
    const armPump = isWorking ? Math.sin(t * 24) * 1.2 : isWalking ? Math.sin(p.walkCycle) * 1.6 : Math.sin(t * 3.4) * 0.6;

    // Uniform sleeves reaching forward
    ctx.fillStyle = '#2563eb';
    ctx.strokeStyle = '#090c10';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(0, -13, 12 - toolRecoil * 0.3, 6, 2.5);
    ctx.roundRect(2, 7, 13 - toolRecoil * 0.4, 6, 2.5);
    ctx.fill();
    ctx.stroke();

    // Cryo-Suppressor industrial tool (held across front/right side)
    const gunX = 8 - toolRecoil + armPump * 0.35;
    ctx.fillStyle = '#334155';
    ctx.strokeStyle = '#090c10';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(gunX, -4, 19, 8, 2);
    ctx.fill();
    ctx.stroke();

    // Cryo coil & glowing nozzle tip when working
    ctx.fillStyle = p.overheated ? '#ff3b2f' : '#22d3ee';
    ctx.fillRect(gunX + 7, -2.5, 8, 5);
    if (isWorking && !p.overheated) {
      ctx.fillStyle = 'rgba(103, 232, 249, 0.78)';
      ctx.beginPath();
      ctx.arc(gunX + 20, 0, 4.5 + Math.sin(t * 40) * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Safety Gloves (bright orange/amber insulated gauntlets gripping barrel & stock)
    drawWorkerGlove(ctx, gunX + 1, 7.5);
    drawWorkerGlove(ctx, gunX + 7, -5.5);

    // 5. PROTECTIVE HELMET (high-visibility safety yellow hard hat + brim + glowing cyan visor)
    const headBob = isWalking ? Math.cos(p.walkCycle * 2) * 0.8 : idleBreath * 0.5;
    ctx.save();
    ctx.translate(headBob, 0);

    // Helmet brim (faces forward along +X)
    ctx.fillStyle = '#eab308';
    ctx.strokeStyle = '#090c10';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(3.5, 0, 10.5, 9.5, 0, -Math.PI * 0.55, Math.PI * 0.55);
    ctx.fill();
    ctx.stroke();

    // Protective visor / safety goggles peeking under helmet brim
    ctx.fillStyle = p.overheated ? '#ff4d2e' : '#22d3ee';
    ctx.strokeStyle = '#090c10';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(4.5, -5.5, 5.5, 11, 2.5);
    ctx.fill();
    ctx.stroke();

    // Hard hat main dome
    const helmGrad = ctx.createRadialGradient(-1, -2, 1, 0, 0, 10);
    helmGrad.addColorStop(0, '#fef08a');
    helmGrad.addColorStop(0.65, '#facc15');
    helmGrad.addColorStop(1, '#ca8a04');
    ctx.fillStyle = helmGrad;
    ctx.strokeStyle = '#090c10';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-1, 0, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Helmet top reinforcement ridge
    ctx.fillStyle = '#fef9c3';
    ctx.beginPath();
    ctx.roundRect(-7, -2, 12, 4, 2);
    ctx.fill();

    ctx.restore();
    ctx.restore();
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function drawWorkerBoot(ctx, x, y, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    // Heavy dark boot body
    ctx.fillStyle = '#111827';
    ctx.strokeStyle = '#05070a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(-6, -3.5, 13, 7, 2.5);
    ctx.fill();
    ctx.stroke();
    // Steel toe cap
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(3, -2.5, 3.5, 5);
    ctx.restore();
  }

  function drawWorkerGlove(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);
    // Cuff + insulated safety glove
    ctx.fillStyle = '#f59e0b';
    ctx.strokeStyle = '#090c10';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-3.5, -3, 7, 6, 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fde68a';
    ctx.fillRect(0.5, -1.5, 2, 3);
    ctx.restore();
  }

  function renderProjectiles(ctx) {
    const cyanGlow = renderCache.glowSprites.cyan;
    const amberGlow = renderCache.glowSprites.amber;
    for (const proj of state.projectiles) {
      const halo = proj.fromPlayer ? cyanGlow : amberGlow;
      if (halo) {
        ctx.globalAlpha = 0.42;
        const rGlow = proj.radius * 3.1;
        ctx.drawImage(halo, proj.x - rGlow, proj.y - rGlow, rGlow * 2, rGlow * 2);
        ctx.globalAlpha = 1;
      }

      ctx.fillStyle = proj.color;
      ctx.beginPath();
      ctx.arc(proj.x, proj.y, proj.radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(proj.x, proj.y, proj.radius * 0.45, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function renderParticles(ctx) {
    for (const pt of state.particles) {
      const alpha = clamp(pt.life / pt.maxLife, 0, 1);
      ctx.globalAlpha = alpha;
      if (pt.kind === 'ring') {
        ctx.strokeStyle = pt.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
        ctx.stroke();
      } else if (pt.kind === 'smoke') {
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    // Floating combat & status text
    ctx.font = 'bold 13px Consolas, monospace';
    ctx.textAlign = 'center';
    for (const ft of state.floatingTexts) {
      ctx.globalAlpha = clamp(ft.life / ft.maxLife, 0, 1);
      ctx.fillStyle = '#000000';
      ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.globalAlpha = 1;
  }

  function renderLightingVignette(ctx, level) {
    const t = state.timeElapsed;

    // Warm industrial glow pools over molten grates & active chambers (fast cached glow sprites)
    const amberGlow = renderCache.glowSprites.amber;
    if (amberGlow && level) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      if (level.lavaGrates) {
        ctx.globalAlpha = 0.14 + 0.05 * Math.sin(t * 3.4);
        for (const gr of level.lavaGrates) {
          const cx = gr.x + gr.w / 2;
          const cy = gr.y + gr.h / 2;
          const rw = Math.max(gr.w, 120) * 0.72;
          const rh = Math.max(gr.h, 80) * 1.15;
          ctx.drawImage(amberGlow, cx - rw, cy - rh, rw * 2, rh * 2);
        }
      }
      ctx.globalAlpha = 0.12 + 0.04 * Math.sin(t * 2.2);
      for (const ob of level.obstacles) {
        if (!ob.isMainAutoclave) continue;
        ctx.drawImage(amberGlow, ob.x - 36, ob.y - 36, ob.w + 72, ob.h + 72);
      }
      ctx.restore();
    }

    if (vignetteBuffer) {
      ctx.drawImage(vignetteBuffer, ARENA.x, ARENA.y);
    }

    // Low-Hull Survival Danger Vignette when player HP <= 30%
    if (state.gameState === GAME_STATES.PLAYING && state.player.hp <= 30) {
      const lowPulse = 0.16 + 0.12 * Math.sin(state.timeElapsed * 7);
      ctx.strokeStyle = `rgba(255, 42, 58, ${lowPulse})`;
      ctx.lineWidth = 14;
      ctx.strokeRect(ARENA.x + 7, ARENA.y + 7, ARENA.w - 14, ARENA.h - 14);
    }
  }

  // ============================================================================
  // 12. HUD & OVERLAY UI RENDERING
  // ============================================================================

  function drawHudModuleFrame(ctx, x, y, w, h, accent) {
    ctx.fillStyle = '#151b23';
    ctx.strokeStyle = accent || '#334155';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 4);
    ctx.fill();
    ctx.stroke();

    // Subtle top metallic edge highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.fillRect(x + 4, y + 1, w - 8, 1.5);
  }

  function renderHUD(ctx, level) {
    // Top Steel Control Console Strip (70px height, cached gradient)
    ctx.fillStyle = renderCache.hudTopGrad || '#11161d';
    ctx.fillRect(0, 0, LOGICAL_WIDTH, 70);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 70);
    ctx.lineTo(LOGICAL_WIDTH, 70);
    ctx.stroke();

    const p = state.player;
    const band = getPressureBand(level);

    // MODULE 1: Operator Health & Thermal Load (x: 16..238)
    drawHudModuleFrame(ctx, 16, 5, 222, 60, p.hp <= 30 ? '#ef4444' : '#334155');
    drawGauge(ctx, 24, 12, 206, 21, p.hp / p.maxHp, p.hp > 30 ? '#22d3ee' : '#ff3b2f', `PLAYER HEALTH  ${Math.ceil(p.hp)}%`);
    const heatColor = p.overheated ? '#ff2a3a' : p.heat > 70 ? '#f59e0b' : '#ff7b1c';
    drawGauge(ctx, 24, 39, 206, 18, p.heat / p.maxHeat, heatColor, p.overheated ? 'SUIT OVERHEATED!' : `HEAT LOAD  ${Math.round(p.heat)}%`);

    // MODULE 2: Pressure Level, Safe Band Range & Tray Sterilization Progress (x: 246..500)
    const acList = state.autoclaves && state.autoclaves.length > 0 ? state.autoclaves : [state.mainAutoclave];
    const ts = state.traySystem;
    const targetTrays = level.targetTrays || 3;
    const completed = ts ? ts.completedCount : 0;
    const anyDanger = acList.some((a) => !a.trayCompleted && getPressureZone(a.pressure, level) === 'DANGER');
    drawHudModuleFrame(ctx, 246, 5, 254, 60, anyDanger ? '#ef4444' : '#334155');

    ctx.textAlign = 'left';
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 9.5px Consolas, monospace';
    ctx.fillText('PRESSURE', 254, 15);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#34d399';
    ctx.fillText(`SAFE BAND: ${band.low}-${band.high}%`, 492, 15);

    const avgProg = acList.reduce((acc, item) => acc + (item.trayCompleted ? 1 : item.trayProgress), 0) / Math.max(1, acList.length);
    const pctText = `${Math.round(avgProg * 100)}%`;

    if (acList.length >= 3) {
      drawThreeZonePressureMeter(ctx, 254, 19, 238, 10, acList[0].displayPressure, acList[0].pressure, 'A');
      drawThreeZonePressureMeter(ctx, 254, 30, 238, 10, acList[1].displayPressure, acList[1].pressure, 'B');
      drawThreeZonePressureMeter(ctx, 254, 41, 238, 10, acList[2].displayPressure, acList[2].pressure, 'C');

      const anyUnstable = acList.some((a) => a.activeTray && a.activeTray.status === 'UNSTABLE');
      const trayColor = anyUnstable ? '#ef4444' : completed >= targetTrays ? '#34d399' : '#10b981';
      const trayText = anyUnstable
        ? `UNSTABLE! (${pctText})`
        : completed >= targetTrays
        ? `STERILIZED ${completed}/${targetTrays} (100%)`
        : `STERILIZATION ${pctText}`;
      drawGauge(ctx, 254, 52, 238, 11, avgProg, trayColor, trayText);
    } else if (acList.length === 2) {
      drawThreeZonePressureMeter(ctx, 254, 19, 238, 13, acList[0].displayPressure, acList[0].pressure, 'W');
      drawThreeZonePressureMeter(ctx, 254, 33, 238, 13, acList[1].displayPressure, acList[1].pressure, 'E');

      const anyUnstable = acList.some((a) => a.activeTray && a.activeTray.status === 'UNSTABLE');
      const trayColor = anyUnstable ? '#ef4444' : completed >= targetTrays ? '#34d399' : '#10b981';
      const trayText = anyUnstable
        ? `UNSTABLE! (${pctText})`
        : completed >= targetTrays
        ? `STERILIZED ${completed}/${targetTrays} (100%)`
        : `STERILIZATION ${pctText}`;
      drawGauge(ctx, 254, 48, 238, 14, avgProg, trayColor, trayText);
    } else if (acList[0]) {
      const ac = acList[0];
      drawThreeZonePressureMeter(ctx, 254, 20, 238, 21, ac.displayPressure, ac.pressure);

      const tray = ts ? ts.activeTray : null;
      const status = tray ? tray.status : 'COMPLETE';
      const trayColor =
        status === 'STERILIZING'
          ? '#10b981'
          : status === 'UNSTABLE'
          ? '#ef4444'
          : status === 'ENTERING'
          ? '#38bdf8'
          : '#34d399';
      const trayText =
        status === 'UNSTABLE'
          ? `UNSTABLE! (${pctText})`
          : status === 'ENTERING'
          ? `LOADING TRAY...`
          : status === 'COMPLETE'
          ? `COMPLETE! (100%)`
          : `STERILIZING  ${pctText}`;
      drawGauge(ctx, 254, 44, 238, 17, ac.trayProgress, trayColor, trayText);
    }

    // MODULE 3: Current Level, Remaining Time & Completed Trays (x: 508..776)
    drawHudModuleFrame(ctx, 508, 5, 268, 60, '#475569');
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f2b705';
    ctx.font = 'bold 11.5px Consolas, monospace';
    ctx.fillText(`${level.code} // ${level.name}`, 642, 19);

    const isOvertime = state.levelTimeRemaining <= 0;
    ctx.fillStyle = isOvertime || state.levelTimeRemaining <= 12 ? '#ff4d2e' : '#f8fafc';
    ctx.font = 'bold 17px Consolas, monospace';
    ctx.fillText(
      isOvertime ? 'OVERTIME — FINISH TRAYS' : `${level.strictTimeLimit ? 'TIME LIMIT ' : 'TIME LEFT '}${formatTimer(state.levelTimeRemaining)}`,
      642,
      38
    );

    // Completed Trays count + illuminated Tray Status Pips
    const totalSlots = level.targetTrays || 3;
    const completedSlots = ts ? ts.completedCount : 0;
    const multiSlot = Boolean(level.dualTargets || level.multiTarget);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 10.5px Consolas, monospace';
    ctx.fillText(`TRAYS ${completedSlots}/${totalSlots}`, 522, 56);

    const pipW = 18;
    const gap = 5;
    const pipStartX = 626;
    for (let s = 0; s < totalSlots; s++) {
      const px = pipStartX + s * (pipW + gap);
      const isDone = multiSlot ? Boolean(acList[s] && acList[s].trayCompleted) : s < completedSlots;
      const isActive = multiSlot ? Boolean(acList[s] && acList[s].activeTray) : (s === completedSlots && ts && ts.activeTray);
      ctx.fillStyle = isDone ? '#10b981' : isActive ? '#0ea5e9' : '#0f172a';
      ctx.strokeStyle = isDone ? '#6ee7b7' : isActive ? '#7dd3fc' : '#475569';
      ctx.lineWidth = 1.2;
      ctx.fillRect(px, 47, pipW, 9);
      ctx.strokeRect(px, 47, pipW, 9);
    }

    // MODULE 4: Valve Counter, Conveyor Direction & Score (x: 784..1028)
    const revMod = state.levelValveActivations % 3;
    const anyReversed = state.conveyors && state.conveyors.some((c) => c.reversed);
    const valveColor = anyReversed ? '#ff4d2e' : revMod === 2 ? '#fbbf24' : '#22d3ee';
    const revSuffix = anyReversed ? ' [REV ACTIVE]' : revMod === 2 ? ' [2/3 NEXT REV!]' : ` [${revMod}/3]`;

    drawHudModuleFrame(ctx, 784, 5, 244, 60, anyReversed ? '#ff4d2e' : revMod === 2 ? '#fbbf24' : '#334155');
    ctx.textAlign = 'left';
    ctx.fillStyle = valveColor;
    ctx.font = 'bold 11px Consolas, monospace';
    ctx.fillText(`VALVES: ${state.levelValveActivations}${revSuffix}`, 794, 20);

    // Explicit Conveyor Direction Telemetry Pill
    const beltLabel = anyReversed
      ? 'CONVEYOR: REVERSED <<'
      : revMod === 2
      ? 'CONVEYOR: WARN NEXT REV!'
      : 'CONVEYOR: NORMAL >>';
    const beltBg = anyReversed ? 'rgba(239, 68, 68, 0.2)' : revMod === 2 ? 'rgba(251, 191, 36, 0.16)' : 'rgba(14, 165, 233, 0.14)';
    const beltCol = anyReversed ? '#fca5a5' : revMod === 2 ? '#fde68a' : '#7dd3fc';
    ctx.fillStyle = beltBg;
    ctx.fillRect(794, 26, 224, 15);
    ctx.fillStyle = beltCol;
    ctx.font = 'bold 10.5px Consolas, monospace';
    ctx.fillText(beltLabel, 799, 37);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 12px Consolas, monospace';
    ctx.fillText(`SCORE ${state.score}`, 794, 56);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 10.5px Consolas, monospace';
    ctx.fillText(`BEST ${state.highScore}`, 1018, 56);

    // MODULE 5: Sound Mute, Volume Controls & Pause (x: 1036..1264)
    drawHudModuleFrame(ctx, 1036, 5, 228, 60, '#334155');
    drawHudPill(
      ctx,
      'mute_btn',
      1042,
      10,
      92,
      23,
      audio.muted ? 'MUTE: ON' : 'SFX: ON',
      audio.muted ? '#ef4444' : '#22d3ee',
      () => {
        toggleAudioMute();
        if (!audio.muted) playSfx('ui');
      }
    );

    if (state.gameState === GAME_STATES.PLAYING || state.gameState === GAME_STATES.PAUSED) {
      drawHudPill(
        ctx,
        'pause_btn',
        1140,
        10,
        118,
        23,
        state.gameState === GAME_STATES.PAUSED ? 'RESUME [P]' : 'PAUSE [P]',
        '#f2b705',
        () => {
          setGameState(state.gameState === GAME_STATES.PAUSED ? GAME_STATES.PLAYING : GAME_STATES.PAUSED);
        }
      );
    }

    // Volume Controls Row (-, clickable Volume Bar, +)
    drawHudPill(ctx, 'vol_down_btn', 1042, 38, 28, 21, '-', '#cbd5e1', () => {
      setAudioVolume(audio.volume - 0.1);
      playSfx('ui');
    });

    const vBarX = 1074;
    const vBarY = 38;
    const vBarW = 152;
    const vBarH = 21;
    state.uiButtons.push({
      id: 'vol_bar_btn',
      x: vBarX,
      y: vBarY,
      w: vBarW,
      h: vBarH,
      onClick: (clickX) => {
        const ratio = clamp((clickX - vBarX) / vBarW, 0, 1);
        setAudioVolume(ratio);
        playSfx('ui');
      }
    });
    const volHovered = input.hoveredButtonId === 'vol_bar_btn';
    ctx.fillStyle = '#090c10';
    ctx.fillRect(vBarX, vBarY, vBarW, vBarH);
    const fillRatio = audio.muted ? 0 : audio.volume;
    ctx.fillStyle = audio.muted ? '#475569' : '#0ea5e9';
    ctx.fillRect(vBarX + 2, vBarY + 2, (vBarW - 4) * fillRatio, vBarH - 4);
    ctx.strokeStyle = volHovered ? '#22d3ee' : '#475569';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(vBarX, vBarY, vBarW, vBarH);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 10.5px Consolas, monospace';
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(audio.muted ? 'AUDIO MUTED' : `VOL ${Math.round(audio.volume * 100)}%`, vBarX + vBarW / 2, vBarY + vBarH / 2 + 0.5);
    ctx.textBaseline = 'alphabetic';

    drawHudPill(ctx, 'vol_up_btn', 1230, 38, 28, 21, '+', '#cbd5e1', () => {
      setAudioVolume(audio.volume + 0.1);
      playSfx('ui');
    });

    // Bottom Status Bar
    ctx.fillStyle = '#11151a';
    ctx.fillRect(0, LOGICAL_HEIGHT - 44, LOGICAL_WIDTH, 44);
    ctx.strokeStyle = '#334155';
    ctx.beginPath();
    ctx.moveTo(0, LOGICAL_HEIGHT - 44);
    ctx.lineTo(LOGICAL_WIDTH, LOGICAL_HEIGHT - 44);
    ctx.stroke();

    // Vent Dash Status + Live Zone / Protection Readout
    const dashReady = p.dashCooldown <= 0;
    const dashRatio = dashReady ? 1 : 1 - p.dashCooldown / p.dashMaxCooldown;
    drawGauge(
      ctx,
      24,
      LOGICAL_HEIGHT - 31,
      210,
      18,
      dashRatio,
      dashReady ? '#22d3ee' : '#64748b',
      dashReady ? 'VENT DASH READY [SPACE/RMB]' : 'VENT RECHARGING'
    );

    const statusBadge = p.invulnTimer > 0
      ? { txt: `SHIELD ${p.invulnTimer.toFixed(1)}s`, col: '#67e8f9' }
      : p.safeZoneActive
      ? { txt: 'SAFE ZONE (+HULL / COOLING)', col: '#34d399' }
      : p.dangerZoneActive
      ? { txt: 'DANGER ZONE: HOT GRATE (+HEAT)', col: '#ff7b1c' }
      : null;
    if (statusBadge) {
      ctx.textAlign = 'left';
      ctx.fillStyle = statusBadge.col;
      ctx.font = 'bold 11.5px Consolas, monospace';
      ctx.fillText(statusBadge.txt, 248, LOGICAL_HEIGHT - 18);
    }

    // Controls legend
    ctx.textAlign = 'right';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px Consolas, monospace';
    ctx.fillText('WASD: MOVE | LMB: FIRE | E: ACTIVATE | SPACE: DASH | P: PAUSE | M/[-/+]: AUDIO', LOGICAL_WIDTH - 24, LOGICAL_HEIGHT - 18);
  }

  function drawThreeZonePressureMeter(ctx, x, y, w, h, displayPressure, actualPressure, prefix) {
    const level = getCurrentLevelConfig();
    const band = getPressureBand(level);
    const zone = getPressureZone(actualPressure, level);
    const ratio = clamp(displayPressure / 100, 0, 1);

    ctx.fillStyle = '#090c10';
    ctx.fillRect(x, y, w, h);

    // Three Pressure Zones: Low, Safe, Danger (scales per sector band)
    const lowW = (w - 4) * (band.low / 100);
    const safeW = (w - 4) * ((band.high - band.low) / 100);
    const dangerW = (w - 4) * ((100 - band.high) / 100);

    ctx.fillStyle = zone === 'LOW' ? 'rgba(56, 189, 248, 0.55)' : 'rgba(56, 189, 248, 0.22)';
    ctx.fillRect(x + 2, y + 2, lowW, h - 4);

    ctx.fillStyle = zone === 'SAFE' ? 'rgba(16, 185, 129, 0.62)' : 'rgba(16, 185, 129, 0.24)';
    ctx.fillRect(x + 2 + lowW, y + 2, safeW, h - 4);

    ctx.fillStyle = zone === 'DANGER' ? 'rgba(239, 68, 68, 0.68)' : 'rgba(239, 68, 68, 0.24)';
    ctx.fillRect(x + 2 + lowW + safeW, y + 2, dangerW, h - 4);

    // Zone divider ticks
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(x + 2 + lowW - 0.5, y + 2, 1.5, h - 4);
    ctx.fillRect(x + 2 + lowW + safeW - 0.5, y + 2, 1.5, h - 4);

    // Animated pressure meter needle
    const needleX = x + 2 + (w - 4) * ratio;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(needleX - 1.5, y, 3, h);
    ctx.beginPath();
    ctx.moveTo(needleX - 4, y - 2);
    ctx.lineTo(needleX + 4, y - 2);
    ctx.lineTo(needleX, y + 4);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = zone === 'DANGER' ? '#ef4444' : zone === 'SAFE' ? '#10b981' : '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y, w, h);

    // Crisp label
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = h < 15 ? 'bold 9px Consolas, monospace' : h < 18 ? 'bold 9.5px Consolas, monospace' : 'bold 10.5px Consolas, monospace';
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(6, 10, 14, 0.9)';
    const label = `${prefix || 'PRESSURE'} ${Math.round(actualPressure)}% [${zone}]`;
    ctx.strokeText(label, x + 7, y + h / 2 + 0.5);
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(label, x + 7, y + h / 2 + 0.5);
    ctx.textBaseline = 'alphabetic';
  }

  function renderTutorialOverlay(ctx, level) {
    if (state.gameState !== GAME_STATES.PLAYING) return;

    // Master Foundry Objectives & Instructions Strip (Sector 03)
    if (!level.isTutorial && level.multiTarget && !state.objectiveBannerHidden) {
      const band = getPressureBand(level);
      const w = 850;
      const h = 36;
      const x = LOGICAL_WIDTH / 2 - w / 2;
      const y = ARENA.y + 5;

      ctx.fillStyle = 'rgba(12, 10, 14, 0.9)';
      ctx.strokeStyle = '#ff6a00';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 5);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#ff7b1c';
      ctx.font = 'bold 11px Consolas, monospace';
      ctx.fillText(
        `OBJECTIVES: STERILIZE 3 CHAMBERS BEFORE TIMER ENDS  |  SAFE BAND: ${band.low}-${band.high}%  |  9 VALVES & MANIFOLD [E]`,
        x + 14,
        y + 14
      );

      // Chamber target progress tags
      let cxTag = x + 14;
      const acList = state.autoclaves || [];
      for (let i = 0; i < acList.length; i++) {
        const ac = acList[i];
        const done = ac.trayCompleted;
        const z = getPressureZone(ac.pressure, level);
        const tagCol = done ? '#34d399' : z === 'SAFE' ? '#10b981' : z === 'DANGER' ? '#ef4444' : '#38bdf8';
        ctx.fillStyle = tagCol;
        ctx.font = 'bold 10.5px Consolas, monospace';
        const txt = `[${ac.label}: ${done ? 'DONE' : `${Math.round(ac.pressure)}% ${z}`}]`;
        ctx.fillText(txt, cxTag, y + 29);
        cxTag += 172;
      }

      drawHudPill(ctx, 'hide_obj_btn', x + w - 68, y + 6, 56, 24, 'HIDE', '#94a3b8', () => {
        state.objectiveBannerHidden = true;
        playSfx('ui');
      });
      return;
    }

    if (!level.isTutorial) return;
    const tut = state.tutorial;
    if (!tut || !tut.active || tut.skipped) return;

    const steps = [
      {
        title: 'STEP 1/5 // MOVE WORKER',
        text: 'Use WASD or Arrow Keys to walk around the autoclave bay.',
        accent: '#38bdf8'
      },
      {
        title: 'STEP 2/5 // OPERATE STEAM VALVES',
        text: 'Walk beside a glowing Steam Valve and press [E] (or click it) to vent.',
        accent: '#facc15'
      },
      {
        title: 'STEP 3/5 // CONTROL PRESSURE',
        text: 'Keep Autoclave Pressure inside the wide green SAFE band (20–85%).',
        accent: '#10b981'
      },
      {
        title: 'STEP 4/5 // STERILIZE SEALED TRAY',
        text: 'Hold SAFE pressure while Tray #1 moves through the chamber to sterilize it.',
        accent: '#34d399'
      },
      {
        title: 'STEP 5/5 // AVOID SLAG HAZARDS',
        text: 'Stay clear of cracking Cooling Slag Crusts until Tray #1 completes!',
        accent: '#ff7b1c'
      }
    ];
    const idx = clamp(tut.step - 1, 0, steps.length - 1);
    const info = steps[idx];

    const w = 680;
    const h = 46;
    const x = LOGICAL_WIDTH / 2 - w / 2;
    const y = ARENA.y + 6;

    // Backdrop plaque
    ctx.fillStyle = 'rgba(10, 15, 22, 0.9)';
    ctx.strokeStyle = info.accent;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 6);
    ctx.fill();
    ctx.stroke();

    // Step indicator pips on left
    for (let i = 0; i < steps.length; i++) {
      const px = x + 16 + i * 16;
      const py = y + 14;
      const done = i < idx;
      const curr = i === idx;
      ctx.fillStyle = done ? '#10b981' : curr ? info.accent : '#1e293b';
      ctx.strokeStyle = done ? '#6ee7b7' : curr ? '#ffffff' : '#475569';
      ctx.lineWidth = 1.2;
      ctx.fillRect(px, py - 4, 11, 8);
      ctx.strokeRect(px, py - 4, 11, 8);
    }

    // Step title & instruction line
    ctx.textAlign = 'left';
    ctx.fillStyle = info.accent;
    ctx.font = 'bold 11.5px Consolas, monospace';
    ctx.fillText(`GUIDED STARTER  |  ${info.title}`, x + 104, y + 18);

    ctx.fillStyle = '#f1f5f9';
    ctx.font = 'bold 12px Consolas, monospace';
    ctx.fillText(info.text, x + 16, y + 36);

    // Optional Skip Tutorial pill on top-right of card
    drawHudPill(ctx, 'skip_tut_btn', x + w - 74, y + 10, 62, 26, 'SKIP', '#94a3b8', () => {
      tut.skipped = true;
      tut.active = false;
      playSfx('ui');
    });
  }

  function renderPressureWarningFeedback(ctx, level) {
    const acList = state.autoclaves && state.autoclaves.length > 0 ? state.autoclaves : [state.mainAutoclave];
    if (state.gameState !== GAME_STATES.PLAYING || !acList[0]) return;
    const t = state.timeElapsed;
    const band = getPressureBand(level || getCurrentLevelConfig());

    const activeTargets = acList.filter((a) => !a.trayCompleted);
    const checkList = activeTargets.length > 0 ? activeTargets : acList;
    const highAc = checkList.find((a) => a.pressure >= band.high);
    const lowAc = checkList.find((a) => a.pressure < (level && (level.dualTargets || level.multiTarget) ? band.low - 3 : Math.min(20, band.low)));
    const isHighDanger = Boolean(highAc);
    const isLowDanger = !isHighDanger && Boolean(lowAc);
    const preRevWarning = (state.levelValveActivations % 3) === 2;
    const anyRevActive = state.conveyors && state.conveyors.some((c) => c.reversed);

    if (!isHighDanger && !isLowDanger) {
      if (!preRevWarning && !anyRevActive) return;
      const tutShowing = !!(level && level.isTutorial && state.tutorial && state.tutorial.active && !state.tutorial.skipped);
      const objShowing = !!(level && !level.isTutorial && level.multiTarget && !state.objectiveBannerHidden);
      const bw = 540;
      const bh = 24;
      const bx = LOGICAL_WIDTH / 2 - bw / 2;
      const by = tutShowing ? ARENA.y + 56 : objShowing ? ARENA.y + 44 : ARENA.y + 8;
      const pulseR = 0.35 + 0.35 * Math.sin(t * (anyRevActive ? 9 : 7));
      const strokeCol = anyRevActive ? '#ff4d2e' : '#fbbf24';
      const bannerTxt = anyRevActive
        ? `<< CONVEYOR LANES REVERSED (VALVE #${state.levelValveActivations}) — NEXT VALVE RESTORES NORMAL >>`
        : `! WARNING (VALVE #${state.levelValveActivations}): NEXT VALVE ACTIVATION REVERSES CONVEYOR LANES !`;

      ctx.fillStyle = `rgba(9, 12, 16, ${0.76 + pulseR * 0.18})`;
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 4);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = anyRevActive ? '#fca5a5' : '#fde68a';
      ctx.font = 'bold 11.5px Consolas, monospace';
      ctx.fillText(bannerTxt, LOGICAL_WIDTH / 2, by + bh / 2 + 0.5);
      ctx.textBaseline = 'alphabetic';
      return;
    }

    const warnAc = highAc || lowAc;
    const pulse = 0.35 + 0.35 * Math.sin(t * (isHighDanger ? 10 : 6));
    const colorRgb = isHighDanger ? '239, 68, 68' : '56, 189, 248';
    const msg = isHighDanger
      ? `! DANGER (${warnAc.label}): OVERPRESSURE — VALVES [E] !`
      : `! LOW PRESSURE (${warnAc.label}) — BOOST [E] !`;

    // Subtle pulsing arena edge warning border
    ctx.strokeStyle = `rgba(${colorRgb}, ${pulse * 0.75})`;
    ctx.lineWidth = 6;
    ctx.strokeRect(ARENA.x + 3, ARENA.y + 3, ARENA.w - 6, ARENA.h - 6);

    // Top-center warning banner (shifts below tutorial / objective plaque if active)
    const tutShowing = !!(level && level.isTutorial && state.tutorial && state.tutorial.active && !state.tutorial.skipped);
    const objShowing = !!(level && !level.isTutorial && level.multiTarget && !state.objectiveBannerHidden);
    const bw = 460;
    const bh = 26;
    const bx = LOGICAL_WIDTH / 2 - bw / 2;
    const by = tutShowing ? ARENA.y + 56 : objShowing ? ARENA.y + 44 : ARENA.y + 8;

    ctx.fillStyle = `rgba(9, 12, 16, ${0.72 + pulse * 0.2})`;
    ctx.strokeStyle = `rgb(${colorRgb})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 4);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = isHighDanger ? '#fca5a5' : '#bae6fd';
    ctx.font = 'bold 12px Consolas, monospace';
    ctx.fillText(msg, LOGICAL_WIDTH / 2, by + bh / 2 + 0.5);
    ctx.textBaseline = 'alphabetic';
  }

  function drawGauge(ctx, x, y, w, h, ratio, color, label) {
    const r = clamp(ratio, 0, 1);
    ctx.fillStyle = '#090c10';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = color;
    ctx.fillRect(x + 2, y + 2, (w - 4) * r, h - 4);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y, w, h);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = h <= 14 ? 'bold 9.5px Consolas, monospace' : 'bold 11px Consolas, monospace';
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(6, 10, 14, 0.88)';
    ctx.strokeText(label, x + 7, y + h / 2 + 0.5);
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(label, x + 7, y + h / 2 + 0.5);
    ctx.textBaseline = 'alphabetic';
  }

  function drawHudPill(ctx, id, x, y, w, h, label, accent, onClick) {
    state.uiButtons.push({ id, x, y, w, h, onClick });
    const hovered = input.hoveredButtonId === id;
    const anim = getButtonAnimState(id, hovered);
    const dy = anim.press * 1.5 - anim.hover * 0.8;

    ctx.fillStyle = hovered ? '#283240' : '#192029';
    ctx.strokeStyle = anim.hover > 0.1 ? accent : '#475569';
    ctx.lineWidth = 1.5 + anim.hover * 0.5;
    ctx.beginPath();
    ctx.roundRect(x, y + dy, w, h, 4);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = hovered ? '#ffffff' : accent;
    ctx.font = 'bold 12px Consolas, monospace';
    ctx.fillText(label, x + w / 2, y + dy + h / 2 + 1);
    ctx.textBaseline = 'alphabetic';
  }

  // ============================================================================
  // 12B. INDUSTRIAL MAIN MENU (Lava, Steam, Gear Decor, Sub-Views, Credits)
  // ============================================================================

  function renderMainMenu(ctx) {
    const t = state.timeElapsed;

    // 1. Deep dark foundry cavern sky/wall gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
    bgGrad.addColorStop(0, '#090b0f');
    bgGrad.addColorStop(0.55, '#14171d');
    bgGrad.addColorStop(0.82, '#28130b');
    bgGrad.addColorStop(1, '#4a1807');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    // 2. Distant rotating industrial gears & structural girders
    drawMenuGear(ctx, 210, 260, 118, 12, t * 0.22, 'rgba(56, 68, 84, 0.24)');
    drawMenuGear(ctx, 1070, 260, 118, 12, -t * 0.22 + 0.2, 'rgba(56, 68, 84, 0.24)');
    drawMenuGear(ctx, 355, 130, 68, 9, -t * 0.38, 'rgba(71, 85, 105, 0.2)');
    drawMenuGear(ctx, 925, 130, 68, 9, t * 0.38, 'rgba(71, 85, 105, 0.2)');

    // Vertical foundry support columns
    ctx.fillStyle = '#0e1217';
    for (const gx of [150, 1110]) {
      ctx.fillRect(gx - 18, 0, 36, LOGICAL_HEIGHT - 165);
      ctx.strokeStyle = '#28313d';
      ctx.lineWidth = 2;
      ctx.strokeRect(gx - 18, 0, 36, LOGICAL_HEIGHT - 165);
    }

    // 3. Animated Molten Lava Pit (Lower Foundry Crucible)
    renderMenuLava(ctx, t);

    // 4. Rising hot embers
    renderParticles(ctx);

    // 5. Industrial side blast walls, pipes, gauges & steam animations
    renderMenuIndustrialDecor(ctx, t);
    renderMenuSteam(ctx);

    // 6. Top & bottom hazard deck headers
    drawHazardStripeBand(ctx, 0, 0, LOGICAL_WIDTH, 18);
    drawHazardStripeBand(ctx, 0, LOGICAL_HEIGHT - 18, LOGICAL_WIDTH, 18);

    // 7. Game Title Plaque (Industrial Typography)
    renderMenuTitleHeader(ctx, t);

    // 8. Active Menu Console View (Main / Level Selection / Instructions)
    if (state.menuView === 'levels') {
      renderMenuLevelSelect(ctx);
    } else if (state.menuView === 'instructions') {
      renderMenuInstructions(ctx);
    } else {
      renderMenuHomePanel(ctx);
    }
  }

  function renderMenuLava(ctx, t) {
    const lavaTop = 532;

    // Warm lava under-glow radiating upward onto steel girders
    const glowGrad = ctx.createRadialGradient(LOGICAL_WIDTH / 2, 680, 70, LOGICAL_WIDTH / 2, 620, 620);
    glowGrad.addColorStop(0, 'rgba(255, 115, 24, 0.44)');
    glowGrad.addColorStop(0.55, 'rgba(255, 72, 12, 0.16)');
    glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    // Back magma wave layer
    ctx.fillStyle = '#b91c1c';
    ctx.beginPath();
    ctx.moveTo(0, LOGICAL_HEIGHT);
    for (let x = 0; x <= LOGICAL_WIDTH; x += 24) {
      const y = lavaTop + Math.sin(x * 0.012 + t * 1.9) * 8 + Math.cos(x * 0.028 - t * 1.3) * 4;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(LOGICAL_WIDTH, LOGICAL_HEIGHT);
    ctx.closePath();
    ctx.fill();

    // Main flowing molten lava gradient body
    const magmaGrad = ctx.createLinearGradient(0, lavaTop, 0, LOGICAL_HEIGHT);
    magmaGrad.addColorStop(0, '#ffae19');
    magmaGrad.addColorStop(0.24, '#ff5e0e');
    magmaGrad.addColorStop(0.65, '#b91c1c');
    magmaGrad.addColorStop(1, '#5c0d07');
    ctx.fillStyle = magmaGrad;
    ctx.beginPath();
    ctx.moveTo(0, LOGICAL_HEIGHT);
    for (let x = 0; x <= LOGICAL_WIDTH; x += 20) {
      const y = lavaTop + 10 + Math.sin(x * 0.016 - t * 2.4) * 7 + Math.sin(x * 0.04 + t * 3.1) * 3;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(LOGICAL_WIDTH, LOGICAL_HEIGHT);
    ctx.closePath();
    ctx.fill();

    // Glowing white-yellow molten surface highlight ribbon
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.85)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 0; x <= LOGICAL_WIDTH; x += 20) {
      const y = lavaTop + 10 + Math.sin(x * 0.016 - t * 2.4) * 7 + Math.sin(x * 0.04 + t * 3.1) * 3;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Drifting dark cooled slag crust islands
    ctx.fillStyle = 'rgba(32, 14, 12, 0.72)';
    for (let k = 0; k < 7; k++) {
      const cx = ((k * 210 + t * (18 + (k % 3) * 8)) % (LOGICAL_WIDTH + 160)) - 80;
      const cy = lavaTop + 42 + (k % 3) * 34;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 42 + (k % 2) * 20, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Animated lava blisters / bubbles
    for (const b of state.menuLavaBubbles) {
      const alpha = clamp(b.life / b.maxLife, 0, 1);
      ctx.strokeStyle = `rgba(254, 240, 138, ${alpha * 0.8})`;
      ctx.fillStyle = `rgba(255, 138, 28, ${alpha * 0.35})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Foreground steel crucible lip framing the lava pit
    ctx.fillStyle = '#181d24';
    ctx.fillRect(0, lavaTop - 4, 86, LOGICAL_HEIGHT - lavaTop + 4);
    ctx.fillRect(LOGICAL_WIDTH - 86, lavaTop - 4, 86, LOGICAL_HEIGHT - lavaTop + 4);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, lavaTop - 4, 86, LOGICAL_HEIGHT - lavaTop + 4);
    ctx.strokeRect(LOGICAL_WIDTH - 86, lavaTop - 4, 86, LOGICAL_HEIGHT - lavaTop + 4);
  }

  function renderMenuIndustrialDecor(ctx, t) {
    // Left & right armored pipe manifolds + analog pressure gauges
    const sides = [
      { wallX: 0, pipeX: 78, dir: 1, gaugeX: 52 },
      { wallX: LOGICAL_WIDTH - 88, pipeX: LOGICAL_WIDTH - 118, dir: -1, gaugeX: LOGICAL_WIDTH - 52 }
    ];

    for (const s of sides) {
      // Heavy steel wall bulkhead
      const wallGrad = ctx.createLinearGradient(s.wallX, 0, s.wallX + 88, 0);
      wallGrad.addColorStop(0, '#161b22');
      wallGrad.addColorStop(1, '#262f3b');
      ctx.fillStyle = wallGrad;
      ctx.fillRect(s.wallX, 18, 88, LOGICAL_HEIGHT - 36);
      ctx.strokeStyle = '#3f4b5b';
      ctx.lineWidth = 2;
      ctx.strokeRect(s.wallX, 18, 88, LOGICAL_HEIGHT - 36);

      // Horizontal steam pipes & brass/steel nozzles
      for (const py of [195, 410]) {
        ctx.fillStyle = '#334155';
        ctx.fillRect(s.pipeX, py, 40, 20);
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(s.pipeX, py, 40, 20);

        // Nozzle collar
        const collarX = s.dir > 0 ? s.pipeX + 32 : s.pipeX;
        ctx.fillStyle = '#d97706';
        ctx.fillRect(collarX, py - 3, 8, 26);
      }

      // Analog pressure dial
      const gy = 305;
      ctx.fillStyle = '#0b0e13';
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(s.gaugeX, gy, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Red overpressure arc
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(s.gaugeX, gy, 19, -0.35, 0.85);
      ctx.stroke();

      // Fluttering needle
      const needleAngle = -0.6 + Math.sin(t * 4.5 + s.gaugeX) * 0.55 + Math.sin(t * 17) * 0.08;
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(s.gaugeX, gy);
      ctx.lineTo(s.gaugeX + Math.cos(needleAngle) * 18, gy + Math.sin(needleAngle) * 18);
      ctx.stroke();

      // Blinking amber warning beacon
      const beaconOn = Math.sin(t * 5 + s.wallX) > 0;
      ctx.fillStyle = beaconOn ? '#ff6a00' : '#431407';
      ctx.beginPath();
      ctx.arc(s.gaugeX, 74, 8, 0, Math.PI * 2);
      ctx.fill();
      if (beaconOn) {
        const bGlow = ctx.createRadialGradient(s.gaugeX, 74, 2, s.gaugeX, 74, 28);
        bGlow.addColorStop(0, 'rgba(255, 123, 28, 0.55)');
        bGlow.addColorStop(1, 'rgba(255, 123, 28, 0)');
        ctx.fillStyle = bGlow;
        ctx.beginPath();
        ctx.arc(s.gaugeX, 74, 28, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function renderMenuSteam(ctx) {
    const amber = renderCache.glowSprites.amber;
    for (const st of state.menuSteamPlumes) {
      const alpha = clamp(st.life / st.maxLife, 0, 1) * 0.28;
      ctx.fillStyle = `rgba(226, 232, 240, ${alpha})`;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.radius, 0, Math.PI * 2);
      ctx.fill();
      if (amber && st.y > 390) {
        ctx.globalAlpha = alpha * 0.45;
        ctx.drawImage(amber, st.x - st.radius, st.y - st.radius, st.radius * 2, st.radius * 2);
        ctx.globalAlpha = 1;
      }
    }
  }

  function drawMenuGear(ctx, cx, cy, radius, teeth, angle, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.fillStyle = color;

    ctx.beginPath();
    const step = (Math.PI * 2) / teeth;
    for (let i = 0; i < teeth; i++) {
      const a0 = i * step;
      const a1 = a0 + step * 0.25;
      const a2 = a0 + step * 0.5;
      const a3 = a0 + step * 0.75;
      const rIn = radius - 14;
      const rOut = radius;
      if (i === 0) ctx.moveTo(Math.cos(a0) * rIn, Math.sin(a0) * rIn);
      else ctx.lineTo(Math.cos(a0) * rIn, Math.sin(a0) * rIn);
      ctx.lineTo(Math.cos(a1) * rOut, Math.sin(a1) * rOut);
      ctx.lineTo(Math.cos(a2) * rOut, Math.sin(a2) * rOut);
      ctx.lineTo(Math.cos(a3) * rIn, Math.sin(a3) * rIn);
    }
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#0e1116';
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawHazardStripeBand(ctx, x, y, w, h) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.fillStyle = '#12151a';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(242, 183, 5, 0.75)';
    ctx.lineWidth = 10;
    for (let sx = x - h; sx < x + w + h; sx += 28) {
      ctx.beginPath();
      ctx.moveTo(sx, y);
      ctx.lineTo(sx + h, y + h);
      ctx.stroke();
    }
    ctx.restore();
  }

  function renderMenuTitleHeader(ctx, t) {
    ctx.textAlign = 'center';

    // Top serial classification plate
    ctx.fillStyle = '#f2b705';
    ctx.font = 'bold 12px Consolas, monospace';
    ctx.fillText('// FOUNDRY CONTAINMENT PROTOCOL  •  PRESSURIZED SURVIVAL //', LOGICAL_WIDTH / 2, 52);

    // Metallic industrial title typography with molten glow
    const pulseGlow = 14 + Math.sin(t * 2.5) * 4;
    ctx.save();
    ctx.font = '900 62px Bahnschrift, Impact, "Arial Black", sans-serif';
    ctx.shadowColor = 'rgba(255, 102, 16, 0.65)';
    ctx.shadowBlur = pulseGlow;

    const titleGrad = ctx.createLinearGradient(0, 62, 0, 122);
    titleGrad.addColorStop(0, '#f8fafc');
    titleGrad.addColorStop(0.52, '#cbd5e1');
    titleGrad.addColorStop(0.55, '#94a3b8');
    titleGrad.addColorStop(1, '#ffb347');

    ctx.lineWidth = 5;
    ctx.strokeStyle = '#090b0f';
    ctx.strokeText('CRUCIBLE AUTOCLAVE', LOGICAL_WIDTH / 2, 112);
    ctx.fillStyle = titleGrad;
    ctx.fillText('CRUCIBLE AUTOCLAVE', LOGICAL_WIDTH / 2, 112);
    ctx.restore();

    // Accent bar & best score readout
    ctx.fillStyle = '#ff7b1c';
    ctx.fillRect(LOGICAL_WIDTH / 2 - 210, 124, 420, 3);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 13px Consolas, monospace';
    ctx.fillText(`BEST CONTAINMENT SCORE: ${state.highScore}`, LOGICAL_WIDTH / 2, 146);
  }

  function drawMenuConsoleFrame(ctx, x, y, w, h) {
    // Outer drop shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.beginPath();
    ctx.roundRect(x + 6, y + 8, w, h, 8);
    ctx.fill();

    // Dark metallic chassis panel
    const panelGrad = ctx.createLinearGradient(x, y, x, y + h);
    panelGrad.addColorStop(0, 'rgba(24, 29, 36, 0.96)');
    panelGrad.addColorStop(1, 'rgba(13, 17, 22, 0.97)');
    ctx.fillStyle = panelGrad;
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 8);
    ctx.fill();
    ctx.stroke();

    // Top orange lava rim highlight
    ctx.fillStyle = '#ff7b1c';
    ctx.fillRect(x + 24, y + 2, w - 48, 3);

    // Corner rivets
    ctx.fillStyle = '#64748b';
    for (const [rx, ry] of [
      [x + 14, y + 14],
      [x + w - 14, y + 14],
      [x + 14, y + h - 14],
      [x + w - 14, y + h - 14]
    ]) {
      ctx.beginPath();
      ctx.arc(rx, ry, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawMenuActionButton(ctx, id, x, y, w, h, label, accent, sublabel, onClick) {
    state.uiButtons.push({ id, x, y, w, h, onClick });
    const hovered = input.hoveredButtonId === id;
    const anim = getButtonAnimState(id, hovered);
    const lift = anim.press * 2 - anim.hover * 2.2;
    const bx = x;
    const by = y + lift;

    ctx.save();
    if (anim.hover > 0.05) {
      ctx.shadowColor = accent;
      ctx.shadowBlur = 12 * anim.hover;
    }
    ctx.fillStyle = hovered ? '#283240' : '#161c24';
    ctx.strokeStyle = anim.hover > 0.12 ? accent : '#3b4758';
    ctx.lineWidth = 1.8 + anim.hover * 0.9;
    ctx.beginPath();
    ctx.roundRect(bx, by, w, h, 5);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Animated diagonal light sweep on hover
    if (anim.hover > 0.08) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(bx, by, w, h, 5);
      ctx.clip();
      const sweepPos = ((state.timeElapsed * 220) % (w + 180)) - 90;
      ctx.fillStyle = `rgba(255, 255, 255, ${0.06 * anim.hover})`;
      ctx.fillRect(bx + sweepPos, by, 54, h);
      ctx.restore();
    }

    // Left accent status bar (widens slightly on hover)
    ctx.fillStyle = accent;
    ctx.fillRect(bx + 4, by + 6, 5 + anim.hover * 2.5, h - 12);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = hovered ? '#ffffff' : '#f1f5f9';
    ctx.font = 'bold 18px Consolas, monospace';
    ctx.fillText(label, bx + 22 + anim.hover * 3, sublabel ? by + h * 0.42 : by + h / 2 + 1);

    if (sublabel) {
      ctx.fillStyle = hovered ? accent : '#94a3b8';
      ctx.font = '12px Consolas, monospace';
      ctx.fillText(sublabel, bx + 22 + anim.hover * 3, by + h * 0.72);
    }

    ctx.textAlign = 'right';
    ctx.fillStyle = accent;
    ctx.font = 'bold 16px Consolas, monospace';
    const pulseX = anim.hover * Math.sin(state.timeElapsed * 8) * 2.5;
    ctx.fillText(hovered ? '>>' : '>', bx + w - 18 + pulseX, by + h / 2 + 1);
    ctx.textBaseline = 'alphabetic';
  }

  function renderMenuHomePanel(ctx) {
    const panelW = 580;
    const panelH = 474;
    const px = (LOGICAL_WIDTH - panelW) / 2;
    const py = 166;

    drawMenuConsoleFrame(ctx, px, py, panelW, panelH);

    const bx = px + 44;
    const bw = panelW - 88;

    drawMenuActionButton(
      ctx,
      'menu_start_btn',
      bx,
      py + 28,
      bw,
      62,
      'START GAME',
      '#ff7b1c',
      'Start Sector 01 // Guided Starter (Beginner Tutorial)',
      startNewRun
    );

    drawMenuActionButton(
      ctx,
      'menu_levels_btn',
      bx,
      py + 104,
      bw,
      60,
      'LEVEL SELECTION',
      '#f2b705',
      'Choose Sector 01, Sector 02, or Sector 03 directly',
      () => {
        state.menuView = 'levels';
        playSfx('ui');
      }
    );

    drawMenuActionButton(
      ctx,
      'menu_instructions_btn',
      bx,
      py + 178,
      bw,
      60,
      'INSTRUCTIONS',
      '#22d3ee',
      'Controls, thermal management & hazard containment guide',
      () => {
        state.menuView = 'instructions';
        playSfx('ui');
      }
    );

    drawMenuActionButton(
      ctx,
      'menu_sound_btn',
      bx,
      py + 252,
      bw,
      54,
      audio.muted ? `SOUND: OFF (${Math.round(audio.volume * 100)}%)` : `SOUND: ON (${Math.round(audio.volume * 100)}%)`,
      audio.muted ? '#64748b' : '#34d399',
      audio.muted ? 'Audio muted — click to unmute (use -/+ keys for volume)' : 'Web Audio industrial SFX active — click to mute',
      () => {
        toggleAudioMute();
        if (!audio.muted) playSfx('ui');
      }
    );

    // Dedicated Credits Section Plaque
    const credY = py + 324;
    ctx.fillStyle = '#0c1015';
    ctx.strokeStyle = '#2d3748';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(bx, credY, bw, 122, 5);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#f2b705';
    ctx.font = 'bold 12px Consolas, monospace';
    ctx.fillText('CREDITS // FOUNDRY ENGINEERING', LOGICAL_WIDTH / 2, credY + 24);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 13px Consolas, monospace';
    ctx.fillText('CRUCIBLE AUTOCLAVE  —  Built with HTML5 Canvas & Vanilla JS', LOGICAL_WIDTH / 2, credY + 52);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '12px Consolas, monospace';
    ctx.fillText('Game Design, Industrial UI & Physics: Crucible Foundry Ops', LOGICAL_WIDTH / 2, credY + 76);
    ctx.fillText('Procedural Sound Effects: Built-in Web Audio API Synthesizer', LOGICAL_WIDTH / 2, credY + 98);
  }

  function renderMenuLevelSelect(ctx) {
    const panelW = 680;
    const panelH = 474;
    const px = (LOGICAL_WIDTH - panelW) / 2;
    const py = 166;

    drawMenuConsoleFrame(ctx, px, py, panelW, panelH);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#f2b705';
    ctx.font = 'bold 18px Consolas, monospace';
    ctx.fillText('SECTOR SELECTION // DEPLOY TO CHAMBER', LOGICAL_WIDTH / 2, py + 40);

    const cardX = px + 36;
    const cardW = panelW - 72;
    const accents = ['#34d399', '#f59e0b', '#ff3b2f'];

    LEVELS.forEach((lvl, idx) => {
      const cy = py + 62 + idx * 108;
      const unlocked = lvl.id <= (state.unlockedLevel || 1);
      const accent = unlocked ? accents[idx % accents.length] : '#475569';
      const label = unlocked ? `${lvl.code}: ${lvl.name}  (${lvl.duration}s)` : `[LOCKED] ${lvl.code}: ${lvl.name}`;
      const details = unlocked ? lvl.subtitle : `Complete ${LEVELS[idx - 1].code} to unlock this chamber`;
      drawMenuActionButton(ctx, `select_lvl_${idx}`, cardX, cy, cardW, 90, label, accent, details, () => {
        if (!unlocked) {
          playSfx('fail');
          return;
        }
        startRunAtLevel(idx);
      });
    });

    drawModalButton(ctx, 'levels_back_btn', LOGICAL_WIDTH / 2 - 115, py + 402, 230, 46, 'BACK TO MENU', '#94a3b8', () => {
      state.menuView = 'main';
      playSfx('ui');
    });
  }

  function renderMenuInstructions(ctx) {
    const panelW = 860;
    const panelH = 496;
    const px = (LOGICAL_WIDTH - panelW) / 2;
    const py = 158;

    drawMenuConsoleFrame(ctx, px, py, panelW, panelH);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#22d3ee';
    ctx.font = 'bold 18px Consolas, monospace';
    ctx.fillText('OPERATOR MANUAL // COMPLETE CONTAINMENT BRIEFING', LOGICAL_WIDTH / 2, py + 34);

    // Column 1: Rig & Mobile Touch Controls
    const colW = (panelW - 72) / 2;
    const c1X = px + 28;
    const c2X = px + 44 + colW;
    const row1Y = py + 52;
    const row1H = 198;

    ctx.fillStyle = '#0c1015';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(c1X, row1Y, colW, row1H, 5);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#f2b705';
    ctx.font = 'bold 12.5px Consolas, monospace';
    ctx.fillText('1. RIG & MOBILE CONTROLS', c1X + 16, row1Y + 22);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '11.5px Consolas, monospace';
    ctx.fillText('WASD / Arrows  : Move worker around cover', c1X + 16, row1Y + 48);
    ctx.fillText('Mouse + LMB/J  : Aim & fire Cryo-Suppressor', c1X + 16, row1Y + 70);
    ctx.fillText('E / Click Badge: Turn Valve / Vent / Manifold', c1X + 16, row1Y + 92);
    ctx.fillText('Space / RMB    : Vent Dash (short invuln)', c1X + 16, row1Y + 114);
    ctx.fillText('P / Esc | R    : Pause / Quick Restart Level', c1X + 16, row1Y + 136);
    ctx.fillText('M / [- or +]   : Mute Audio / Volume Control', c1X + 16, row1Y + 158);
    ctx.fillStyle = '#67e8f9';
    ctx.fillText('Touchscreens   : Virtual Joystick + USE/DASH/FIRE', c1X + 16, row1Y + 180);

    // Column 2: Pressure, Trays & Conveyor Reversal Mechanic
    ctx.fillStyle = '#0c1015';
    ctx.strokeStyle = '#334155';
    ctx.beginPath();
    ctx.roundRect(c2X, row1Y, colW, row1H, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 12.5px Consolas, monospace';
    ctx.fillText('2. PRESSURE, TRAYS & REVERSALS', c2X + 16, row1Y + 22);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '11.5px Consolas, monospace';
    ctx.fillText('• Hold SAFE Pressure to sterilize sealed trays:', c2X + 16, row1Y + 48);
    ctx.fillStyle = '#34d399';
    ctx.fillText('  S1: 20-85% | S2: 34-68% | S3: 40-64% (Strict 75s)', c2X + 16, row1Y + 70);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText('• Valves [E] vent steam & relieve high pressure.', c2X + 16, row1Y + 92);
    ctx.fillText('• Autoclaves [E] stabilize Low or Danger pressure.', c2X + 16, row1Y + 114);
    ctx.fillText('• Central MANIFOLD [E] syncs multi-chamber pressure.', c2X + 16, row1Y + 136);
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('• CONVEYOR REVERSAL: Every 3rd valve activation', c2X + 16, row1Y + 158);
    ctx.fillText('  (3, 6, 9...) reverses adjacent lanes (warns on #2)!', c2X + 16, row1Y + 180);

    // Bottom Full-Width Panel: Zones, Hazards & Survival
    const row2Y = py + 262;
    const row2H = 158;
    ctx.fillStyle = '#0c1015';
    ctx.strokeStyle = '#334155';
    ctx.beginPath();
    ctx.roundRect(c1X, row2Y, panelW - 56, row2H, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ff7b1c';
    ctx.font = 'bold 12.5px Consolas, monospace';
    ctx.fillText('3. HAZARDS, SAFE QUENCH ZONES & PICKUPS', c1X + 16, row2Y + 22);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '11.5px Consolas, monospace';
    ctx.fillText('• SAFE QUENCH PADS (Cyan): Cool suit heat load rapidly (-26/s) and slowly repair Hull (+2.2 HP/s).', c1X + 16, row2Y + 48);
    ctx.fillText('• DANGEROUS HOT GRATES (Orange): Disable passive radiator cooling and rapidly build nozzle heat.', c1X + 16, row2Y + 72);
    ctx.fillText('• COOLING SLAG CRUSTS: Evacuate flashing amber/red fracture rings before breach; hits grant temp Shield.', c1X + 16, row2Y + 96);
    ctx.fillText('• CONVEYOR BELTS & TRAYS: Moving trays carry & nudge the worker; avoid getting pinned into hazards.', c1X + 16, row2Y + 120);
    ctx.fillText('• ENEMIES & PICKUPS: Blast bots for score; grab Cyan Cryo Cells (+20 HP / Overclock) & Gold Scrap.', c1X + 16, row2Y + 144);

    drawModalButton(ctx, 'inst_back_btn', LOGICAL_WIDTH / 2 - 115, py + 434, 230, 44, 'BACK TO MENU', '#22d3ee', () => {
      state.menuView = 'main';
      playSfx('ui');
    });
  }

  function renderOverlays(ctx, level) {
    if (state.gameState === GAME_STATES.PLAYING) return;

    ctx.fillStyle = 'rgba(7, 9, 12, 0.78)';
    ctx.fillRect(0, 68, LOGICAL_WIDTH, LOGICAL_HEIGHT - 112);

    const panelW = 580;
    const panelH = state.gameState === GAME_STATES.TITLE ? 390 : 320;
    const px = (LOGICAL_WIDTH - panelW) / 2;
    const py = (LOGICAL_HEIGHT - panelH) / 2;

    // Industrial steel modal panel
    ctx.fillStyle = '#151a21';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(px, py, panelW, panelH, 6);
    ctx.fill();
    ctx.stroke();

    // Accent top stripe
    const topColor =
      state.gameState === GAME_STATES.GAME_OVER
        ? '#ff3b2f'
        : state.gameState === GAME_STATES.VICTORY || state.gameState === GAME_STATES.LEVEL_COMPLETE
        ? '#22d3ee'
        : '#ff7b1c';
    ctx.fillStyle = topColor;
    ctx.fillRect(px + 2, py + 2, panelW - 4, 5);

    ctx.textAlign = 'center';

    if (state.gameState === GAME_STATES.TITLE) {
      ctx.fillStyle = '#f2b705';
      ctx.font = 'bold 13px Consolas, monospace';
      ctx.fillText('FOUNDRY CONTAINMENT PROTOCOL // 3 SECTORS', LOGICAL_WIDTH / 2, py + 44);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 42px Bahnschrift, Impact, sans-serif';
      ctx.fillText('CRUCIBLE AUTOCLAVE', LOGICAL_WIDTH / 2, py + 95);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '15px Consolas, monospace';
      ctx.fillText('Survive the pressurized slag chambers until each cycle vents.', LOGICAL_WIDTH / 2, py + 132);

      // Control summary box
      ctx.fillStyle = '#0e1217';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(px + 38, py + 158, panelW - 76, 114, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 13px Consolas, monospace';
      ctx.fillText('WASD / ARROWS  —  Move Coolant Rig', LOGICAL_WIDTH / 2, py + 188);
      ctx.fillText('MOUSE + LMB    —  Aim & Fire Cryo-Suppressor', LOGICAL_WIDTH / 2, py + 216);
      ctx.fillText('SPACE / RMB    —  Vent Dash (Purge Heat & Knockback)', LOGICAL_WIDTH / 2, py + 244);

      drawModalButton(ctx, 'start_btn', LOGICAL_WIDTH / 2 - 125, py + 298, 250, 52, 'INITIATE CYCLE', '#ff7b1c', startNewRun);
    } else if (state.gameState === GAME_STATES.PAUSED) {
      ctx.fillStyle = '#f2b705';
      ctx.font = 'bold 14px Consolas, monospace';
      ctx.fillText(`${level.code} // ${level.name}`, LOGICAL_WIDTH / 2, py + 52);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 36px Bahnschrift, sans-serif';
      ctx.fillText('AUTOCLAVE PAUSED', LOGICAL_WIDTH / 2, py + 104);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '15px Consolas, monospace';
      ctx.fillText(`Remaining Cycle: ${formatTimer(state.levelTimeRemaining)}   |   Score: ${state.score}`, LOGICAL_WIDTH / 2, py + 148);

      drawModalButton(ctx, 'resume_btn', LOGICAL_WIDTH / 2 - 235, py + 194, 150, 46, 'RESUME [P]', '#22d3ee', () => setGameState(GAME_STATES.PLAYING));
      drawModalButton(ctx, 'restart_lvl_btn', LOGICAL_WIDTH / 2 - 75, py + 194, 150, 46, 'RESTART [R]', '#ff7b1c', restartCurrentLevel);
      drawModalButton(ctx, 'pause_menu_btn', LOGICAL_WIDTH / 2 + 85, py + 194, 150, 46, 'MAIN MENU', '#94a3b8', returnToMainMenu);
    } else if (state.gameState === GAME_STATES.LEVEL_COMPLETE) {
      const nextLevel = LEVELS[state.levelIndex + 1];
      const lvlTrays = state.traySystem ? state.traySystem.completedCount : level.targetTrays;

      ctx.fillStyle = '#22d3ee';
      ctx.font = 'bold 14px Consolas, monospace';
      ctx.fillText(`${level.code} // ${level.name} COMPLETED!`, LOGICAL_WIDTH / 2, py + 46);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 34px Bahnschrift, sans-serif';
      ctx.fillText('LEVEL COMPLETED', LOGICAL_WIDTH / 2, py + 90);

      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 14px Consolas, monospace';
      ctx.fillText(`${nextLevel.code} UNLOCKED!`, LOGICAL_WIDTH / 2, py + 122);

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '14px Consolas, monospace';
      ctx.fillText(
        `Sterilized Trays: ${lvlTrays}/${level.targetTrays}   |   Completion Time: ${formatTimer(state.levelCompletionTime)}`,
        LOGICAL_WIDTH / 2,
        py + 154
      );
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 18px Consolas, monospace';
      ctx.fillText(`SCORE: ${state.score}`, LOGICAL_WIDTH / 2, py + 186);

      drawModalButton(ctx, 'next_btn', LOGICAL_WIDTH / 2 - 205, py + 224, 195, 50, 'NEXT LEVEL', '#22d3ee', advanceLevel);
      drawModalButton(ctx, 'win_menu_btn', LOGICAL_WIDTH / 2 + 10, py + 224, 195, 50, 'MAIN MENU', '#94a3b8', returnToMainMenu);
    } else if (state.gameState === GAME_STATES.GAME_OVER) {
      ctx.fillStyle = '#ff3b2f';
      ctx.font = 'bold 14px Consolas, monospace';
      ctx.fillText(`${level.code} // CONTAINMENT BREACH`, LOGICAL_WIDTH / 2, py + 48);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 38px Bahnschrift, sans-serif';
      ctx.fillText('GAME OVER', LOGICAL_WIDTH / 2, py + 94);

      ctx.fillStyle = '#fca5a5';
      ctx.font = 'bold 14px Consolas, monospace';
      ctx.fillText(`Reason: ${state.failureReason || 'HULL INTEGRITY DEPLETED'}`, LOGICAL_WIDTH / 2, py + 134);

      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 19px Consolas, monospace';
      ctx.fillText(`FINAL SCORE: ${state.score}`, LOGICAL_WIDTH / 2, py + 168);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '13px Consolas, monospace';
      ctx.fillText(
        `Survived: ${formatTimer(state.survivalTime)}  |  Trays: ${state.totalTraysCompleted || 0}  |  Best: ${state.highScore}`,
        LOGICAL_WIDTH / 2,
        py + 196
      );

      drawModalButton(ctx, 'restart_btn', LOGICAL_WIDTH / 2 - 205, py + 228, 195, 50, 'RESTART [R]', '#ff7b1c', restartCurrentLevel);
      drawModalButton(ctx, 'gameover_menu_btn', LOGICAL_WIDTH / 2 + 10, py + 228, 195, 50, 'MAIN MENU', '#94a3b8', returnToMainMenu);
    } else if (state.gameState === GAME_STATES.VICTORY) {
      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 14px Consolas, monospace';
      ctx.fillText('ALL 3 LEVELS COMPLETED // MASTER FOUNDRY CONQUERED', LOGICAL_WIDTH / 2, py + 48);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 36px Bahnschrift, sans-serif';
      ctx.fillText('FINAL VICTORY', LOGICAL_WIDTH / 2, py + 96);

      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 21px Consolas, monospace';
      ctx.fillText(`FINAL SCORE: ${state.score}`, LOGICAL_WIDTH / 2, py + 140);

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '14px Consolas, monospace';
      ctx.fillText(
        `Sterilized Trays: ${state.totalTraysCompleted || 0}   |   Completion Time: ${formatTimer(state.levelCompletionTime)}`,
        LOGICAL_WIDTH / 2,
        py + 174
      );
      ctx.fillStyle = '#94a3b8';
      ctx.font = '13px Consolas, monospace';
      ctx.fillText(`Best Score: ${state.highScore}   |   Valves Activated: ${state.valvesActivated}`, LOGICAL_WIDTH / 2, py + 198);

      drawModalButton(ctx, 'play_again_btn', LOGICAL_WIDTH / 2 - 205, py + 228, 195, 50, 'PLAY AGAIN', '#22d3ee', startNewRun);
      drawModalButton(ctx, 'victory_menu_btn', LOGICAL_WIDTH / 2 + 10, py + 228, 195, 50, 'MAIN MENU', '#94a3b8', returnToMainMenu);
    }
  }

  function drawModalButton(ctx, id, x, y, w, h, label, accent, onClick) {
    state.uiButtons.push({ id, x, y, w, h, onClick });
    const hovered = input.hoveredButtonId === id;
    const anim = getButtonAnimState(id, hovered);
    const lift = anim.press * 2 - anim.hover * 2;
    const by = y + lift;

    ctx.save();
    if (anim.hover > 0.05) {
      ctx.shadowColor = accent;
      ctx.shadowBlur = 10 * anim.hover;
    }
    ctx.fillStyle = hovered ? accent : '#1f2937';
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2 + anim.hover * 0.7;
    ctx.beginPath();
    ctx.roundRect(x, by, w, h, 4);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = hovered ? '#090c10' : '#f8fafc';
    ctx.font = 'bold 15px Consolas, monospace';
    ctx.fillText(label, x + w / 2, by + h / 2 + 1);
    ctx.textBaseline = 'alphabetic';
  }

  function renderCrosshair(ctx) {
    if (state.gameState !== GAME_STATES.PLAYING) return;
    const x = input.mouseX;
    const y = input.mouseY;
    const p = state.player;
    const spread = p.overheated ? 14 : input.mouseLeftDown ? 10 : 7;

    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = state.gameState === GAME_STATES.PLAYING ? (p.overheated ? '#ff3b2f' : '#22d3ee') : '#f2b705';
    ctx.lineWidth = 1.8;

    ctx.beginPath();
    ctx.arc(0, 0, spread, 0, Math.PI * 2);
    ctx.stroke();

    const tick = 5;
    ctx.beginPath();
    ctx.moveTo(-spread - tick, 0);
    ctx.lineTo(-spread + 2, 0);
    ctx.moveTo(spread - 2, 0);
    ctx.lineTo(spread + tick, 0);
    ctx.moveTo(0, -spread - tick);
    ctx.lineTo(0, -spread + 2);
    ctx.moveTo(0, spread - 2);
    ctx.lineTo(0, spread + tick);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }

  // ============================================================================
  // 13. UTILITIES & BOOTSTRAP
  // ============================================================================

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function pointInRect(px, py, rect) {
    return px >= rect.x && px <= rect.x + rect.w && py >= rect.y && py <= rect.y + rect.h;
  }

  function lerp(a, b, t) {
    return a + (b - a) * clamp(t, 0, 1);
  }

  function formatTimer(seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  window.addEventListener('DOMContentLoaded', initGame);
})();
