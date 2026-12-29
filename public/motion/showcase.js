(() => {
const showcase = document.querySelector('.studio-showcase');
if (!showcase) return;

const scrollTrack = showcase.querySelector('.showcase-scroll');
const pin = showcase.querySelector('.showcase-pin');
const stage = showcase.querySelector('.showcase-stage');
const theater = showcase.querySelector('.showcase-theater');
const wakeCanvas = showcase.querySelector('.showcase-wake');
const cameraRig = showcase.querySelector('.studio-camera-rig');
const stageFrame = showcase.querySelector('.sa-stage-frame');
const studioApp = showcase.querySelector('.studio-app');
const chaptersList = showcase.querySelector('.showcase-chapters');
const stepItems = [...showcase.querySelectorAll('[data-step-item]')];
const chapterButtons = [...showcase.querySelectorAll('[data-chapter]')];
const swatchButtons = [...showcase.querySelectorAll('[data-backdrop-btn]')];
const swatchRing = showcase.querySelector('.swatch-ring');
const swatchesWrap = showcase.querySelector('.chapter-swatches');
const aspectButtons = [...showcase.querySelectorAll('[data-aspect-btn]')];
const presetButtons = [...showcase.querySelectorAll('[data-preset]')];
const shotButtons = [...showcase.querySelectorAll('[data-shot]')];
const playButton = showcase.querySelector('[data-studio-play]');
const previewVideo = showcase.querySelector('.sa-video');
const previewTime = showcase.querySelector('[data-preview-time]');
const previewTotal = showcase.querySelector('[data-preview-total]');
const projectNameEls = [...showcase.querySelectorAll('[data-project-name]')];
const headlineLight = showcase.querySelector('[data-film-headline="light"]');
const headlineDark = showcase.querySelector('[data-film-headline="dark"]');
const titleStack = showcase.querySelector('.sa-type-title-stack');
const inspTitle = showcase.querySelector('[data-insp-title]');
const inspSub = showcase.querySelector('[data-insp-sub]');
const inspAspect = showcase.querySelector('[data-insp-aspect]');
const inspMode = showcase.querySelector('[data-insp-mode]');
const inspTitleState = showcase.querySelector('[data-insp-title-state]');
const cardEls = [...showcase.querySelectorAll('.sa-card')];
const cardImages = [...showcase.querySelectorAll('[data-card-img]')];
const shotStripSets = shotButtons.map(btn => [...btn.querySelectorAll('.sa-shot-strips i')]);
const shotTitleEls = shotButtons.map(btn => btn.querySelector('.sa-shot-meta strong'));
const shotTimeEls = shotButtons.map(btn => btn.querySelector('.sa-shot-meta small'));
const rulerSpans = [...showcase.querySelectorAll('.sa-ruler span')];
const rulerWrap = showcase.querySelector('.showcase-ruler');
const rulerCanvas = showcase.querySelector('.showcase-ruler-canvas');
const edgeRulerWrap = showcase.querySelector('.showcase-edge-ruler');
const edgeCanvas = showcase.querySelector('.showcase-edge-canvas');

const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const narrowQuery = matchMedia('(max-width: 820px)');

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smootherstep = t => {
  const x = clamp(t);
  return x * x * x * (x * (x * 6 - 15) + 10);
};
const range = (start, end, value) => smootherstep((value - start) / (end - start));

function formatClock(sec) {
  const s = Math.max(0, Math.round(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

// Presets
const presets = [
  {
    name: 'City after dark',
    totalSeconds: 240,
    totalLabel: '04:00',
    video: '/assets/video-02.mp4',
    poster: '/assets/image-02.jpg',
    cards: [
      '/assets/image-02.jpg',
      '/assets/image-10.jpg',
      '/assets/image-08.webp',
      '/assets/image-01.jpg',
      '/assets/image-03.jpg',
      '/assets/image-05.jpg',
    ],
    scenes: [
      { title: 'The last light', caption: 'Evening light cuts through a canyon of towers.', img: '/assets/image-02.jpg', dur: '1:20' },
      { title: 'Night takes over', caption: 'Avenue lamps wake up as glass towers dim.', img: '/assets/image-10.jpg', dur: '1:20' },
      { title: 'Horizon glow', caption: 'Last amber light holds along the skyline.', img: '/assets/image-08.webp', dur: '1:20' },
    ],
  },
  {
    name: 'Above the blue',
    totalSeconds: 200,
    totalLabel: '03:20',
    video: '/assets/video-01.mp4',
    poster: '/assets/image-01.jpg',
    cards: [
      '/assets/image-01.jpg',
      '/assets/image-03.jpg',
      '/assets/image-10.jpg',
      '/assets/image-04.jpg',
      '/assets/image-06.webp',
      '/assets/image-08.webp',
    ],
    scenes: [
      { title: 'Orbital dawn', caption: 'Earth’s cloud cover curves toward the edge of space.', img: '/assets/image-01.jpg', dur: '1:10' },
      { title: 'High peaks', caption: 'Thin blue atmosphere above snow-dusted ranges.', img: '/assets/image-03.jpg', dur: '1:05' },
      { title: 'Glass & cloud', caption: 'Reflective towers mirroring the drifting sky.', img: '/assets/image-10.jpg', dur: '1:05' },
    ],
  },
  {
    name: 'Into the alpine',
    totalSeconds: 225,
    totalLabel: '03:45',
    video: '/assets/video-03.mp4',
    poster: '/assets/image-03.jpg',
    cards: [
      '/assets/image-03.jpg',
      '/assets/image-07.webp',
      '/assets/image-06.webp',
      '/assets/image-05.jpg',
      '/assets/image-11.jpg',
      '/assets/image-04.jpg',
    ],
    scenes: [
      { title: 'River valley', caption: 'Follow the thaw from pine forest to snowfields.', img: '/assets/image-03.jpg', dur: '1:15' },
      { title: 'Stone bridge', caption: 'Morning mist lifts off mossy granite walls.', img: '/assets/image-07.webp', dur: '1:15' },
      { title: 'Pine trail', caption: 'Quiet light threading through tall timber.', img: '/assets/image-06.webp', dur: '1:15' },
    ],
  },
  {
    name: 'Beneath canopy',
    totalSeconds: 190,
    totalLabel: '03:10',
    video: '/assets/video-03.mp4',
    poster: '/assets/image-05.jpg',
    cards: [
      '/assets/image-05.jpg',
      '/assets/image-06.webp',
      '/assets/image-07.webp',
      '/assets/image-08.webp',
      '/assets/image-04.jpg',
      '/assets/image-03.jpg',
    ],
    scenes: [
      { title: 'Forest floor', caption: 'Sunbeams slice through tall cedar branches.', img: '/assets/image-05.jpg', dur: '1:05' },
      { title: 'Cascade', caption: 'Cold water threads through moss and dark slate.', img: '/assets/image-07.webp', dur: '1:00' },
      { title: 'Warm mesa', caption: 'Amber dusk settles across the open plateau.', img: '/assets/image-08.webp', dur: '1:05' },
    ],
  },
];

// SplitText character builder for the dual-layer headline
let headlineCharsLight = [];
let headlineCharsDark = [];
function buildHeadlineChars(text) {
  const makeChars = el => {
    el.textContent = '';
    const spans = [];
    for (const ch of text) {
      const span = document.createElement('span');
      span.className = 'sa-char';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      el.append(span);
      spans.push(span);
    }
    return spans;
  };
  headlineCharsLight = headlineLight ? makeChars(headlineLight) : [];
  headlineCharsDark = headlineDark ? makeChars(headlineDark) : [];
}

// State
let activeChapter = 0;
let activePreset = 0;
let activeShot = 0;
let userPickedBackdrop = false;
let isPlaying = false;
let playbackClock = 0;
let scheduled = false;
let visible = false;
let previousFrame = 0;

// Scroll spring state (critically damped, omega = 16)
let scrollTarget = 0;
let scrollShown = null;
let scrollVel = 0;
let stepOffsets = [0, 150, 310, 520, 700];

// Step anchors mapped onto virtual step timeline [0 .. 4.4]
// Normalized p in [0, 1] maps to step = p * 4.4
const MAX_STEP = 4.4;
const stopSteps = [0.5, 1.05, 2.04, 3.35, 4.35];
const stopPositions = stopSteps.map(s => s / MAX_STEP);

const backdropNames = ['noir', 'paper', 'slate', 'terracotta'];
const backdropRGB = {
  noir: [20 / 255, 19 / 255, 18 / 255],
  paper: [236 / 255, 230 / 255, 218 / 255],
  slate: [44 / 255, 56 / 255, 75 / 255],
  terracotta: [185 / 255, 59 / 255, 26 / 255],
};
let activeStageRGB = [...backdropRGB.noir];

function stepSpring(val, vel, target, omega, dt) {
  const f = Math.exp(-omega * dt);
  const diff = val - target;
  const a = vel + omega * diff;
  const nextVel = (vel - a * omega * dt) * f;
  const nextVal = target + (diff + a * dt) * f;
  return [nextVal, nextVel];
}

let titleBand = { bottom: 0.15, top: 0.30 };

function measureTitleBand() {
  if (!stageFrame || !titleStack) return;
  const fRect = stageFrame.getBoundingClientRect();
  const tRect = titleStack.getBoundingClientRect();
  if (fRect.height < 1 || tRect.height < 1) return;
  const risePx = parseFloat(showcase.style.getPropertyValue('--type-rise')) || 0;
  titleBand = {
    bottom: (fRect.bottom - (tRect.bottom - risePx)) / fRect.height,
    top: (fRect.bottom - (tRect.top - risePx)) / fRect.height,
  };
}

function measureRail() {
  if (!stepItems.length) return;
  const baseTop = stepItems[0].offsetTop;
  stepOffsets = stepItems.map(el => Math.max(0, el.offsetTop - baseTop));
  measureTitleBand();
}

function setBackdrop(name, isUser = false) {
  if (isUser) {
    userPickedBackdrop = true;
    showcase.dataset.userBackdrop = 'true';
  }
  showcase.dataset.backdrop = name;
  swatchButtons.forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.backdropBtn === name));
  });
  const idx = Math.max(0, backdropNames.indexOf(name));
  if (isUser && swatchRing) {
    swatchRing.style.setProperty('--ring-pos', String(idx));
  }
  activeStageRGB = [...(backdropRGB[name] || backdropRGB.noir)];
}

function setAspect(ratio) {
  showcase.dataset.aspect = ratio;
  aspectButtons.forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.aspectBtn === ratio));
  });
  if (inspAspect) inspAspect.textContent = ratio;
  requestAnimationFrame(measureTitleBand);
}

function setShot(index) {
  const clamped = Math.max(0, Math.min(2, index));
  if (clamped === activeShot) return;
  activeShot = clamped;
  const preset = presets[activePreset];
  const scene = preset.scenes[activeShot];

  shotButtons.forEach((btn, i) => {
    const on = i === activeShot;
    btn.classList.toggle('is-active', on);
    btn.setAttribute('aria-pressed', String(on));
  });
  if (inspTitle) inspTitle.textContent = `Scene 0${activeShot + 1}`;
  if (inspSub) inspSub.textContent = scene.title;
}

function applyPreset(index) {
  activePreset = index;
  const preset = presets[index];
  presetButtons.forEach((btn, i) => {
    btn.setAttribute('aria-pressed', String(i === index));
  });

  projectNameEls.forEach(el => { el.textContent = preset.name; });
  buildHeadlineChars(preset.name);
  if (previewTotal) previewTotal.textContent = preset.totalLabel;
  if (rulerSpans.length === 5) {
    rulerSpans.forEach((span, idx) => {
      span.textContent = formatClock((preset.totalSeconds * idx) / 4);
    });
  }

  preset.cards.forEach((src, i) => {
    if (cardImages[i]) cardImages[i].src = src;
  });

  preset.scenes.forEach((scene, i) => {
    if (shotTitleEls[i]) shotTitleEls[i].textContent = scene.title;
    if (shotTimeEls[i]) shotTimeEls[i].textContent = scene.dur;
    if (shotStripSets[i]) {
      shotStripSets[i].forEach(strip => {
        strip.style.backgroundImage = `url('${scene.img}')`;
      });
    }
  });

  previewVideo.poster = preset.poster;
  if (isPlaying) {
    previewVideo.src = preset.video;
    previewVideo.play().catch(() => {});
  } else {
    previewVideo.removeAttribute('src');
    previewVideo.load();
  }

  const prev = activeShot;
  activeShot = -1;
  setShot(prev < 0 ? 0 : prev);
}

function togglePlayback(forceState) {
  const next = typeof forceState === 'boolean' ? forceState : !isPlaying;
  if (next === isPlaying) return;
  isPlaying = next;
  playButton.setAttribute('aria-pressed', String(isPlaying));
  playButton.setAttribute('aria-label', isPlaying ? 'Pause preview' : 'Play preview');

  const preset = presets[activePreset];
  if (isPlaying) {
    if (!previewVideo.getAttribute('src')) previewVideo.src = preset.video;
    previewVideo.play().catch(() => {});
    previewVideo.classList.add('is-playing');
  } else {
    previewVideo.pause();
    previewVideo.classList.remove('is-playing');
  }
  schedule();
}

function activateChapter(step) {
  // Hysteresis back = 0.1 so active chapter never flickers at boundaries
  let next = activeChapter;
  for (let i = 0; i < stopSteps.length; i++) {
    const target = stopSteps[i];
    if (i > activeChapter && step >= target - 0.35) next = i;
  }
  for (let i = activeChapter - 1; i >= 0; i--) {
    if (step < stopSteps[i + 1] - 0.45) next = i;
  }
  if (next === activeChapter) return;
  activeChapter = next;
  chapterButtons.forEach((btn, i) => {
    btn.setAttribute('aria-pressed', String(i === activeChapter));
  });
}

// Stepped horizontal marquee curve like Premotio's Ir(step)
function marqueeStepOffset(step) {
  const t = clamp((step - 0.15) / 2.65);
  const beats = 5;
  const scaled = t * beats;
  const idx = Math.floor(scaled);
  const frac = scaled - idx;
  const hold = 0.25;
  const move = frac <= hold ? 0 : smootherstep((frac - hold) / (1 - hold));
  return idx + move;
}

function sampleCamera(step) {
  if (narrowQuery.matches) {
    return { scale: 1, x: 0, y: 0 };
  }
  const zoomScale = 2.06;
  const midScale = 1.56;
  const stackScale = 1.48;
  const zoomY = 10.6;
  const midY = 1.4;
  const stackY = -6.2;
  const zoomX = 0.75;

  const inZoom = range(0.62, 1.05, step);
  const toBackdrop = range(1.68, 2.05, step);
  const toStack = range(2.75, 3.18, step);
  const toFinale = range(3.85, 4.35, step);

  let scale = lerp(1.0, zoomScale, inZoom);
  scale = lerp(scale, midScale, toBackdrop);
  scale = lerp(scale, stackScale, toStack);
  scale = lerp(scale, 1.0, toFinale);

  let x = lerp(0, zoomX, inZoom);
  x = lerp(x, 0, toFinale);

  let y = lerp(0, zoomY, inZoom);
  y = lerp(y, midY, toBackdrop);
  y = lerp(y, stackY, toStack);
  y = lerp(y, 0, toFinale);

  return { scale, x, y };
}

function sampleRailOffset(step) {
  const railTargets = [
    0,
    0,
    Math.max(0, stepOffsets[1] * 0.92),
    Math.max(0, stepOffsets[3] - 36),
    stepOffsets[4],
  ];
  if (step <= stopSteps[0]) return railTargets[0];
  if (step >= stopSteps[stopSteps.length - 1]) return railTargets[railTargets.length - 1];
  for (let i = 0; i < stopSteps.length - 1; i++) {
    const a = stopSteps[i];
    const b = stopSteps[i + 1];
    if (step >= a && step <= b) {
      return lerp(railTargets[i], railTargets[i + 1], smootherstep((step - a) / (b - a)));
    }
  }
  return railTargets[0];
}

// 2D Canvas Tick Ruler Renderer (Cosine-bell swell matching AppRuler)
function drawRuler(canvas, wrap, focusNorm, opacity, alignRight, pitch) {
  if (!canvas || !wrap) return;
  const rect = wrap.getBoundingClientRect();
  if (rect.width < 1 || rect.height < 1) return;
  const dpr = Math.min(2, devicePixelRatio || 1);
  const w = Math.round(rect.width * dpr);
  const h = Math.round(rect.height * dpr);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  if (opacity <= 0.01) return;

  const stepPx = pitch * dpr;
  const middle = focusNorm * h;
  const ramp = 55 * dpr;
  const halfLeast = 30 * dpr;
  const restLen = (alignRight ? 6 : 7) * dpr;
  const fullLen = (alignRight ? 15 : 21) * dpr;

  ctx.lineWidth = Math.max(1, Math.round(dpr));
  for (let y = stepPx * 0.5; y < h; y += stepPx) {
    const r = Math.max(0, Math.abs(y - middle) - halfLeast);
    const swell = 0.5 + 0.5 * Math.cos(Math.PI * clamp(r / ramp));
    const len = lerp(restLen, fullLen, swell) * opacity;
    const red = Math.round(lerp(196, 200, swell));
    const green = Math.round(lerp(187, 75, swell));
    const blue = Math.round(lerp(174, 36, swell));
    const alpha = lerp(0.5, 0.96, swell) * opacity;

    ctx.strokeStyle = `rgba(${red},${green},${blue},${alpha.toFixed(3)})`;
    const py = Math.round(y) + 0.5;
    ctx.beginPath();
    if (alignRight) {
      ctx.moveTo(w, py);
      ctx.lineTo(w - len, py);
    } else {
      ctx.moveTo(0, py);
      ctx.lineTo(len, py);
    }
    ctx.stroke();
  }
}

let liveRenderState = {
  cards: cardEls.map(() => ({ cx: 0, cy: 0, rot: 0, scale: 1, op: 0, z: 1 })),
  wipePaper: 0,
  wipeSlate: 0,
  wipeTerra: 0,
  wipeFinal: 0,
  darkTop: 100,
  darkBottom: 0,
  titleVis: 0,
  titleRise: 10,
  playhead: 0.08,
  clipGrow: [1, 0, 0],
  clipOp: [1, 0, 0],
};

function updateCardsAndStage(step, animated, now) {
  // 1. Multi-mode 6-card layout choreography:
  //    Stack (step < 0.1) -> Horizontal Marquee (0.1..3.0) -> Exit & Bloom Rosette (2.9..3.9) -> Wall Grid (3.9..4.4)
  const unpack = animated ? range(0.04, 0.42, step) : 1;
  const laneBeat = animated ? marqueeStepOffset(step) : 0;
  const liveGlide = animated && isPlaying ? Math.sin(now * 0.0014) * 14 : 0;
  const laneExit = animated ? range(2.88, 3.22, step) : 0;
  const bloomIn = animated ? range(2.96, 3.36, step) : 0;
  const bloomSpin = animated ? range(3.15, 3.92, step) : 0;
  const wallIn = animated ? range(3.92, 4.34, step) : 0;

  const spacing = 112; // % of card width
  const mode = wallIn > 0.35 ? 'Wall' : bloomIn > 0.35 ? 'Bloom' : unpack > 0.4 ? 'Marquee' : 'Stack';
  if (inspMode) inspMode.textContent = mode;

  // Stack transforms for 6 cards
  const stackX = [0, 14, -14, 7, -8, 4];
  const stackY = [0, 3, 4, -5, -4, 6];
  const stackRot = [-2, 5, -7, 8, -9, 3];
  const stackZ = [6, 5, 4, 3, 2, 1];

  // Bloom rosette (5-6 cards cleanly spaced)
  const rosetteSpin = bloomSpin * 60;

  // Wall 3x2 grid with counter-scrolling columns
  const wallCols = [-108, 0, 108, -108, 0, 108];
  const wallRowsBase = [-54, -54, -54, 54, 54, 54];

  cardEls.forEach((el, i) => {
    // Marquee position (6-card infinite wraparound lane)
    const wrapped = (((i - laneBeat * 0.55) % 6) + 6) % 6;
    const centeredIdx = wrapped > 3 ? wrapped - 6 : wrapped;
    const marqueeX = centeredIdx * spacing + liveGlide - laneExit * 260;
    const marqueeY = 2;
    const marqueeScale = 1.06 - Math.min(0.12, Math.abs(centeredIdx) * 0.03);

    // Blend Stack -> Marquee
    let cx = lerp(stackX[i], marqueeX, unpack);
    let cy = lerp(stackY[i], marqueeY, unpack);
    let crot = lerp(stackRot[i], 0, unpack);
    let cscale = lerp(i === 0 ? 1.1 : 0.94, marqueeScale, unpack);
    let cop = unpack > 0.3 ? (Math.abs(centeredIdx) > 2.3 ? 0 : 1) : (i < 3 ? 1 : 0);
    let cz = unpack > 0.3 ? Math.round(10 - Math.abs(centeredIdx)) : stackZ[i];

    // Blend into Bloom Rosette (Step 04)
    if (bloomIn > 0.001 && wallIn < 0.999) {
      const angle = ((i * (360 / 6)) + rosetteSpin) * (Math.PI / 180);
      const bx = Math.cos(angle) * 70;
      const by = Math.sin(angle) * 38;
      const brot = ((i * 60 + rosetteSpin) % 360) * 0.12 - 12;
      cx = lerp(cx, bx, bloomIn);
      cy = lerp(cy, by, bloomIn);
      crot = lerp(crot, brot, bloomIn);
      cscale = lerp(cscale, 0.72, bloomIn);
      cop = lerp(cop, 1, bloomIn);
      cz = 6 - i;
    }

    // Blend into Wall Grid (Closing beat)
    if (wallIn > 0.001) {
      const col = i % 3;
      const colShift = (col % 2 === 0 ? -1 : 1) * (step - 3.92) * 26;
      const wx = wallCols[i];
      const wy = wallRowsBase[i] + colShift;
      cx = lerp(cx, wx, wallIn);
      cy = lerp(cy, wy, wallIn);
      crot = lerp(crot, 0, wallIn);
      cscale = lerp(cscale, 0.86, wallIn);
      cop = lerp(cop, 1, wallIn);
    }

    el.style.setProperty('--cx', `${cx.toFixed(2)}%`);
    el.style.setProperty('--cy', `${cy.toFixed(2)}%`);
    el.style.setProperty('--crot', `${crot.toFixed(2)}deg`);
    el.style.setProperty('--cscale', cscale.toFixed(3));
    el.style.setProperty('--cop', cop.toFixed(3));
    el.style.setProperty('--cz', String(cz));
    liveRenderState.cards[i] = { cx, cy, rot: crot, scale: cscale, op: cop, z: cz };
  });

  // 2. SplitText Headline Reveal (Step 02 -> Step 04)
  const titleIn = animated ? range(0.75, 1.02, step) : (activeChapter >= 1 ? 1 : 0);
  const titleOut = animated ? range(3.75, 4.12, step) : 0;
  const titleVis = clamp(titleIn * (1 - titleOut));
  const titleRise = (1 - titleVis) * 10;

  showcase.style.setProperty('--type-opacity', titleVis.toFixed(3));
  showcase.style.setProperty('--type-rise', `${titleRise.toFixed(2)}px`);
  liveRenderState.titleVis = titleVis;
  liveRenderState.titleRise = titleRise;

  // Character-by-character stagger (SplitText style)
  const len = Math.max(1, headlineCharsLight.length);
  for (let i = 0; i < len; i++) {
    const start = 0.76 + (i / len) * 0.16;
    const end = start + 0.14;
    const chProg = animated ? range(start, end, step) * (1 - titleOut) : (activeChapter >= 1 ? 1 : 0);
    const y = (1 - chProg) * 48;
    const sy = lerp(1.38, 1.0, chProg);
    for (const arr of [headlineCharsLight, headlineCharsDark]) {
      const span = arr[i];
      if (!span) continue;
      span.style.setProperty('--char-op', chProg.toFixed(3));
      span.style.setProperty('--char-y', `${y.toFixed(1)}%`);
      span.style.setProperty('--char-sy', sy.toFixed(3));
    }
  }

  if (inspTitleState) {
    inspTitleState.textContent = titleVis > 0.35 ? 'Animated in' : 'Ready';
  }

  // 3. Sequential Bottom-to-Top Backdrop Wipes (Step 03)
  if (!userPickedBackdrop && animated) {
    const paperWipe = range(1.86, 2.08, step);
    const slateWipe = range(2.22, 2.44, step);
    const terraWipe = range(2.56, 2.78, step);
    const finalWipe = range(3.92, 4.28, step);

    showcase.style.setProperty('--wipe-paper', paperWipe.toFixed(3));
    showcase.style.setProperty('--wipe-slate', slateWipe.toFixed(3));
    showcase.style.setProperty('--wipe-terracotta', terraWipe.toFixed(3));
    showcase.style.setProperty('--wipe-final', finalWipe.toFixed(3));

    // Dual-layer light/dark title mask synchronized to the wipe edge across the measured title band
    measureTitleBand();
    const span = Math.max(0.01, titleBand.top - titleBand.bottom);
    const paperCover = clamp((paperWipe - titleBand.bottom) / span);
    const slateCover = clamp((slateWipe - titleBand.bottom) / span);
    const darkTop = (1 - paperCover) * 100;
    const darkBottom = slateCover * 100;
    showcase.style.setProperty('--dark-top', `${darkTop.toFixed(2)}%`);
    showcase.style.setProperty('--dark-bottom', `${darkBottom.toFixed(2)}%`);

    liveRenderState.wipePaper = paperWipe;
    liveRenderState.wipeSlate = slateWipe;
    liveRenderState.wipeTerra = terraWipe;
    liveRenderState.wipeFinal = finalWipe;
    liveRenderState.darkTop = darkTop;
    liveRenderState.darkBottom = darkBottom;

    // Smoothly slide swatch ring & compute live backdrop RGB for fluid wake
    const ringPos = paperWipe + slateWipe + terraWipe;
    if (swatchRing) swatchRing.style.setProperty('--ring-pos', ringPos.toFixed(3));

    const currentBackdrop = finalWipe > 0.5 ? 'noir'
      : terraWipe > 0.5 ? 'terracotta'
      : slateWipe > 0.5 ? 'slate'
      : paperWipe > 0.5 ? 'paper'
      : 'noir';
    setBackdrop(currentBackdrop, false);
  } else if (userPickedBackdrop) {
    const isPaper = showcase.dataset.backdrop === 'paper';
    liveRenderState.wipePaper = 0;
    liveRenderState.wipeSlate = 0;
    liveRenderState.wipeTerra = 0;
    liveRenderState.wipeFinal = 0;
    liveRenderState.darkTop = isPaper ? 0 : 100;
    liveRenderState.darkBottom = 0;
  }

  // 4. Dynamic Stacked Timeline Clips & Playhead (Step 04 -> Finale)
  const clip2In = animated ? range(2.92, 3.24, step) : (activeChapter >= 3 ? 1 : 0);
  const clip3In = animated ? range(3.96, 4.28, step) : (activeChapter >= 4 ? 1 : 0);
  showcase.style.setProperty('--clip-0-grow', '1');
  showcase.style.setProperty('--clip-1-grow', Math.max(0.0001, clip2In).toFixed(4));
  showcase.style.setProperty('--clip-1-op', clip2In.toFixed(3));
  showcase.style.setProperty('--clip-2-grow', Math.max(0.0001, clip3In).toFixed(4));
  showcase.style.setProperty('--clip-2-op', clip3In.toFixed(3));
  liveRenderState.clipGrow = [1, clip2In, clip3In];
  liveRenderState.clipOp = [1, clip2In, clip3In];

  const timelineProgress = isPlaying
    ? (playbackClock % 12) / 12
    : clamp(lerp(0.08, 0.92, clamp((step - 2.4) / 1.95)));
  const clampedPlayhead = clamp(timelineProgress, 0.04, 0.96);
  showcase.style.setProperty('--playhead', clampedPlayhead.toFixed(4));
  liveRenderState.playhead = clampedPlayhead;

  const targetShot = clip3In > 0.5 && timelineProgress >= 0.66 ? 2
    : clip2In > 0.5 && timelineProgress >= 0.33 ? 1
    : 0;
  if (animated) {
    setShot(targetShot);
  }

  const preset = presets[activePreset];
  if (previewTime) {
    previewTime.textContent = formatClock(timelineProgress * preset.totalSeconds);
  }

  // Swatches fade cleanly before Step 04 rises into view
  if (swatchesWrap) {
    const swatchVis = animated ? 1 - range(2.78, 3.12, step) : 1;
    swatchesWrap.style.setProperty('--swatch-opacity', swatchVis.toFixed(3));
    swatchesWrap.style.pointerEvents = swatchVis > 0.15 ? 'auto' : 'none';
  }
}

function paint(step, animated, now) {
  activateChapter(step);

  // Camera Rig
  if (animated) {
    const cam = sampleCamera(step);
    cameraRig.style.setProperty('--cam-scale', cam.scale.toFixed(4));
    cameraRig.style.setProperty('--cam-x', `${cam.x.toFixed(2)}%`);
    cameraRig.style.setProperty('--cam-y', `${cam.y.toFixed(2)}%`);
  } else {
    cameraRig.style.setProperty('--cam-scale', '1');
    cameraRig.style.setProperty('--cam-x', '0%');
    cameraRig.style.setProperty('--cam-y', '0%');
  }

  // Right Rail Translation & Emphasis
  const railY = animated ? sampleRailOffset(step) : 0;
  chaptersList.style.setProperty('--rail-y', `${railY.toFixed(1)}px`);

  chapterButtons.forEach((btn, i) => {
    const dist = Math.abs(step - stopSteps[i]);
    const emphasis = animated ? 0.56 + 0.44 * smootherstep(1 - dist / 1.05) : (i === activeChapter ? 1 : 0.72);
    btn.style.setProperty('--chapter-emphasis', emphasis.toFixed(3));
  });

  // Closing arrow slide-in from left
  const finaleSlide = animated ? range(3.9, 4.35, step) : (activeChapter === 4 ? 1 : 0);
  showcase.style.setProperty('--finale-arrow-x', `${((1 - finaleSlide) * -28).toFixed(2)}px`);
  showcase.style.setProperty('--finale-arrow-op', finaleSlide.toFixed(3));

  // Center & Edge Canvas Tick Rulers (fade center ruler smoothly at closing beat)
  const pNorm = clamp(step / MAX_STEP);
  const rulerOp = animated ? 1 - range(3.85, 4.32, step) : 1;
  if (rulerWrap) rulerWrap.style.setProperty('--ruler-opacity', rulerOp.toFixed(3));
  drawRuler(rulerCanvas, rulerWrap, pNorm, rulerOp, false, 11);
  drawRuler(edgeCanvas, edgeRulerWrap, pNorm, 1, true, 12);

  updateCardsAndStage(step, animated, now);
}

// =========================================================================
// Premotio-Grade WebGL2 Cursor Fluid Wake + Real-Pixel Chromatic Refraction
// =========================================================================
function createFluidWake() {
  if (!wakeCanvas || !theater || reduce.matches) return null;
  const gl = wakeCanvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
  });
  if (!gl) return null;

  const floatExt = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
  gl.getExtension('OES_texture_float_linear');
  if (!floatExt) return null;

  const quadVS = `#version 300 es
    out vec2 vUv;
    void main() {
      vec2 p = vec2((gl_VertexID == 1) ? 3.0 : -1.0, (gl_VertexID == 2) ? 3.0 : -1.0);
      vUv = p * 0.5 + 0.5;
      gl_Position = vec4(p, 0.0, 1.0);
    }`;

  // Pass 1: Premotio fluid sim (curl-preserving gathers Laplacian + 0.35s exponential decay)
  const simFS = `#version 300 es
    precision highp float;
    in vec2 vUv;
    out vec4 outWake;
    uniform sampler2D uPrev;
    uniform vec2 uTexel;
    uniform vec2 uFrame;
    uniform vec2 uTheater;
    uniform float uDt;
    uniform vec2 uFrom;
    uniform vec2 uTo;
    uniform vec2 uForce;
    uniform float uRadius;
    uniform float uTake;
    uniform float uDecay;

    vec2 at(vec2 uv) {
      return texture(uPrev, clamp(uv, 0.0, 1.0)).xy;
    }

    void main() {
      vec2 uv = vUv - at(vUv) * uDt / max(uTheater, vec2(1.0));
      vec2 e = vec2(uTexel.x, 0.0);
      vec2 n = vec2(0.0, uTexel.y);
      vec2 c = at(uv);
      vec2 E = at(uv + e);
      vec2 W = at(uv - e);
      vec2 N = at(uv + n);
      vec2 S = at(uv - n);
      vec2 NE = at(uv + e + n);
      vec2 NW = at(uv - e + n);
      vec2 SE = at(uv + e - n);
      vec2 SW = at(uv - e - n);

      vec2 gathers = vec2(
        E.x - 2.0 * c.x + W.x + 0.25 * (NE.y - NW.y - SE.y + SW.y),
        N.y - 2.0 * c.y + S.y + 0.25 * (NE.x - NW.x - SE.x + SW.x)
      );
      c = clamp((c + 0.2 * gathers) * uDecay, -2200.0, 2200.0);

      vec2 p = vUv * uFrame;
      vec2 stroke = uTo - uFrom;
      float along = clamp(dot(p - uFrom, stroke) / max(dot(stroke, stroke), 1e-6), 0.0, 1.0);
      float d = length(p - uFrom - stroke * along);
      c += (uForce - c) * uTake * exp(-(d * d) / max(uRadius * uRadius, 1.0)) * step(1e-3, dot(uForce, uForce));

      float curl = (E.y - W.y) - (N.x - S.x);
      outWake = vec4(c, curl, 1.0);
    }`;

  // Pass 2: Premotio real-pixel directional chromatic prism smear + curl glint + cursor-nose RGB split
  const compFS = `#version 300 es
    precision highp float;
    in vec2 vUv;
    out vec4 fragColor;
    uniform sampler2D uWake;
    uniform sampler2D uSheets;
    uniform vec2 uSize;
    uniform vec2 uNose;
    uniform float uPixel;
    uniform float uLive;

    vec3 spectrum(float t) {
      vec3 c = clamp(abs(mod(t * 4.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
      return mix(vec3(1.0), c, 0.85);
    }

    vec4 tap(vec2 p) {
      return texture(uSheets, clamp(p / max(uSize, vec2(1.0)), 0.0, 1.0));
    }

    vec3 rays(vec2 p, vec2 dir, float reach) {
      if (reach < 0.75 * uPixel) {
        return tap(p).rgb;
      }
      float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      const int most = 24;
      float apart = 2.0;
      float taps = clamp(ceil(reach / (apart * uPixel)), 6.0, float(most));
      vec3 colour = vec3(0.0);
      vec3 weights = vec3(0.0);
      for (int i = 0; i < most; i++) {
        if (float(i) >= taps) break;
        float t = (float(i) + grain) / taps;
        vec3 c = tap(p + dir * reach * (t - 0.5)).rgb;
        vec3 k = spectrum(t);
        colour += c * k;
        weights += k;
      }
      return colour / max(weights, vec3(0.001));
    }

    void main() {
      if (uLive <= 0.001) {
        fragColor = vec4(0.0);
        return;
      }
      vec4 w = texture(uWake, vUv);
      vec2 flow = w.xy;
      float curl = w.z;
      float speed = length(flow);
      float shorter = min(uSize.x, uSize.y);
      vec2 posPx = vUv * uSize;
      vec2 seenAt = posPx - flow * 0.017 * uPixel;
      vec2 way = speed > 1.0 ? flow / speed : vec2(1.0, 0.0);
      float drawnOut = speed > 1.0 ? min(speed * 0.045, (shorter / uPixel) * 0.048) * uPixel : 0.0;

      float wakeEnergy = max(speed, abs(curl) * 0.65);
      float wakeAlpha = smoothstep(2.0, 26.0, wakeEnergy) * uLive;
      if (wakeAlpha <= 0.002) {
        fragColor = vec4(0.0);
        return;
      }

      vec3 colour = rays(seenAt, way, drawnOut);
      colour *= 1.0 + 0.0350 * clamp(curl / 500.0, -1.0, 1.0);

      if (speed > 1.0) {
        vec2 apart = way * 20.0 * uPixel / max(uSize, vec2(1.0));
        vec3 parted = vec3(
          length(texture(uWake, clamp(vUv + apart, 0.0, 1.0)).xy),
          speed,
          length(texture(uWake, clamp(vUv - apart, 0.0, 1.0)).xy)
        );
        vec2 roundVec = (posPx - uNose) / max(0.080 * shorter, 1.0);
        colour += 0.250 * exp(-dot(roundVec, roundVec)) * (parted - dot(parted, vec3(1.0 / 3.0))) / 1700.0;
      }

      float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 17.0, vec2(0.06711056, 0.00583715))));
      colour = clamp(colour + (noise - 0.5) / 255.0, 0.0, 1.0);
      fragColor = vec4(colour * wakeAlpha, wakeAlpha);
    }`;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return null;
    return sh;
  }

  function link(vsSrc, fsSrc) {
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    return prog;
  }

  const simProg = link(quadVS, simFS);
  const compProg = link(quadVS, compFS);
  if (!simProg || !compProg) return null;

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);

  function makeFbo(w, h) {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    return { tex, fbo, w, h };
  }

  // Offscreen Studio UI proxy texture matching .showcase-theater pixels
  const sheetsTex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, sheetsTex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const sheetsCanvas = document.createElement('canvas');
  const sheetsCtx = sheetsCanvas.getContext('2d', { alpha: false });
  const chromeCanvas = document.createElement('canvas');
  const chromeCtx = chromeCanvas.getContext('2d', { alpha: false });
  let chromeSig = '';
  let chromeDirty = true;

  const imgCache = new Map();
  function getImg(src) {
    if (!src) return null;
    if (imgCache.has(src)) return imgCache.get(src);
    const im = new Image();
    im.decoding = 'async';
    im.addEventListener('load', () => {
      chromeDirty = true;
      schedule();
    });
    im.src = src;
    imgCache.set(src, im);
    return im;
  }

  // Prime image cache for all preset & logo assets
  getImg('/assets/image-09.svg');
  presets.forEach(p => {
    p.cards.forEach(getImg);
    p.scenes.forEach(s => getImg(s.img));
  });
  document.fonts?.ready?.then(() => {
    chromeDirty = true;
    schedule();
  });

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.max(0, Math.min(r, w * 0.5, h * 0.5));
    ctx.beginPath();
    if (rad <= 0.1) {
      ctx.rect(x, y, w, h);
    } else {
      ctx.roundRect(x, y, w, h, rad);
    }
  }

  function coverImage(ctx, img, x, y, w, h, rad) {
    if (!img || !img.complete || img.naturalWidth < 1 || w < 1 || h < 1) return;
    ctx.save();
    roundRectPath(ctx, x, y, w, h, rad);
    ctx.clip();
    const ir = img.naturalWidth / img.naturalHeight;
    const br = w / h;
    let dw = w;
    let dh = h;
    if (ir > br) {
      dw = h * ir;
    } else {
      dh = w / ir;
    }
    ctx.drawImage(img, x + (w - dw) * 0.5, y + (h - dh) * 0.5, dw, dh);
    ctx.restore();
  }

  function drawElText(ctx, el, box, scaleX, colorOverride) {
    if (!el || !box || box.w < 1) return;
    const cs = getComputedStyle(el);
    const text = (el.textContent || '').trim();
    if (!text) return;
    const fs = (parseFloat(cs.fontSize) || 12) / scaleX;
    const weight = cs.fontWeight || '400';
    const fontStyle = cs.fontStyle === 'italic' ? 'italic ' : '';
    const family = cs.fontFamily || 'Manrope, sans-serif';
    ctx.save();
    ctx.font = `${fontStyle}${weight} ${fs.toFixed(2)}px ${family}`;
    ctx.fillStyle = colorOverride || cs.color || '#1c1916';
    ctx.textBaseline = 'middle';
    const align = cs.textAlign;
    const padL = (parseFloat(cs.paddingLeft) || 0) / scaleX;
    const padR = (parseFloat(cs.paddingRight) || 0) / scaleX;
    let tx = box.x + padL;
    ctx.textAlign = 'left';
    if (align === 'center') {
      ctx.textAlign = 'center';
      tx = box.x + box.w * 0.5;
    } else if (align === 'right' || align === 'end') {
      ctx.textAlign = 'right';
      tx = box.x + box.w - padR;
    }
    const maxW = Math.max(4, box.w - padL - padR);
    ctx.fillText(text, tx, box.y + box.h * 0.54, maxW);
    ctx.restore();
  }

  function paintChrome(appW, appH, appRect, sx, sy) {
    const cDpr = Math.min(2, devicePixelRatio || 1);
    chromeCanvas.width = Math.max(2, Math.round(appW * cDpr));
    chromeCanvas.height = Math.max(2, Math.round(appH * cDpr));
    const ctx = chromeCtx;
    ctx.setTransform(cDpr, 0, 0, cDpr, 0, 0);

    const rel = el => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        x: (r.left - appRect.left) / sx,
        y: (r.top - appRect.top) / sy,
        w: r.width / sx,
        h: r.height / sy,
        rad: (parseFloat(getComputedStyle(el).borderRadius) || 0) / sx,
      };
    };

    const appRad = parseFloat(getComputedStyle(studioApp).borderRadius) / sx || 12;
    ctx.fillStyle = '#1a1917';
    ctx.fillRect(0, 0, appW, appH);

    ctx.save();
    roundRectPath(ctx, 0, 0, appW, appH, appRad);
    ctx.clip();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, appW, appH);

    // 1. Topbar
    const topbar = studioApp.querySelector('.sa-topbar');
    const tb = rel(topbar);
    if (tb) {
      ctx.fillStyle = '#fcfbf9';
      ctx.fillRect(tb.x, tb.y, tb.w, tb.h);
      ctx.fillStyle = '#e7e3dc';
      ctx.fillRect(tb.x, tb.y + tb.h - 1, tb.w, 1);

      const brandImg = studioApp.querySelector('.sa-brand img');
      const biBox = rel(brandImg);
      const brandLogo = getImg(brandImg?.getAttribute('src'));
      if (biBox && brandLogo?.complete && brandLogo.naturalWidth > 0) {
        ctx.drawImage(brandLogo, biBox.x, biBox.y, biBox.w, biBox.h);
      }
      drawElText(ctx, studioApp.querySelector('.sa-brand strong'), rel(studioApp.querySelector('.sa-brand strong')), sx);

      const projEl = studioApp.querySelector('.sa-project-pill');
      const pb = rel(projEl);
      if (pb) {
        roundRectPath(ctx, pb.x, pb.y, pb.w, pb.h, 999);
        ctx.fillStyle = '#f3efe7';
        ctx.fill();
        drawElText(ctx, projEl, pb, sx);
      }

      const tc = rel(studioApp.querySelector('.sa-top-center'));
      if (tc) {
        roundRectPath(ctx, tc.x, tc.y, tc.w, tc.h, 999);
        ctx.fillStyle = '#f2efe9';
        ctx.fill();
        aspectButtons.forEach(btn => {
          const ab = rel(btn);
          if (!ab) return;
          const active = btn.getAttribute('aria-pressed') === 'true';
          if (active) {
            roundRectPath(ctx, ab.x, ab.y, ab.w, ab.h, 999);
            ctx.fillStyle = '#221e1a';
            ctx.fill();
          }
          drawElText(ctx, btn, ab, sx, active ? '#faf7f2' : null);
        });
        drawElText(ctx, studioApp.querySelector('.sa-fps'), rel(studioApp.querySelector('.sa-fps')), sx);
      }

      const dot = rel(studioApp.querySelector('.sa-status-dot'));
      if (dot) {
        ctx.fillStyle = '#2f9e59';
        ctx.beginPath();
        ctx.arc(dot.x + dot.w * 0.5, dot.y + dot.h * 0.5, dot.w * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      drawElText(ctx, studioApp.querySelector('.sa-draft-tag'), rel(studioApp.querySelector('.sa-draft-tag')), sx);
      const expEl = studioApp.querySelector('.sa-export-btn');
      const eb = rel(expEl);
      if (eb) {
        roundRectPath(ctx, eb.x, eb.y, eb.w, eb.h, 999);
        ctx.fillStyle = '#1c1916';
        ctx.fill();
        drawElText(ctx, expEl, eb, sx, '#faf7f2');
      }
    }

    // 2. Left Sidebar & Preset Thumbnails
    const sidebar = studioApp.querySelector('.sa-sidebar');
    const sb = rel(sidebar);
    if (sb) {
      ctx.fillStyle = '#fcfbf9';
      ctx.fillRect(sb.x, sb.y, sb.w, sb.h);
      ctx.fillStyle = '#ebe6de';
      ctx.fillRect(sb.x + sb.w - 1, sb.y, 1, sb.h);

      sidebar.querySelectorAll('.sa-tab').forEach(tab => {
        const tb2 = rel(tab);
        drawElText(ctx, tab, tb2, sx);
        if (tab.classList.contains('is-active') && tb2) {
          ctx.fillStyle = '#24201b';
          ctx.fillRect(tb2.x, tb2.y + tb2.h - 1.5, tb2.w, 1.5);
        }
      });

      drawElText(ctx, sidebar.querySelector('.sa-lib-head strong'), rel(sidebar.querySelector('.sa-lib-head strong')), sx);
      drawElText(ctx, sidebar.querySelector('.sa-lib-head span'), rel(sidebar.querySelector('.sa-lib-head span')), sx);

      const srch = rel(sidebar.querySelector('.sa-search'));
      if (srch) {
        roundRectPath(ctx, srch.x, srch.y, srch.w, srch.h, srch.rad || 6);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.strokeStyle = '#e5e0d7';
        ctx.lineWidth = 1;
        ctx.stroke();
        drawElText(ctx, sidebar.querySelector('.sa-search span'), rel(sidebar.querySelector('.sa-search span')), sx);
      }

      sidebar.querySelectorAll('.sa-chips span').forEach(ch => {
        const cb = rel(ch);
        if (!cb) return;
        const on = ch.classList.contains('is-active');
        roundRectPath(ctx, cb.x, cb.y, cb.w, cb.h, 999);
        ctx.fillStyle = on ? '#221e1a' : '#f3f0ea';
        ctx.fill();
        drawElText(ctx, ch, cb, sx, on ? '#faf7f2' : null);
      });

      presetButtons.forEach((btn, i) => {
        const thumbEl = btn.querySelector('.sa-preset-thumb');
        const tb2 = rel(thumbEl);
        if (tb2) {
          const active = btn.getAttribute('aria-pressed') === 'true';
          ctx.fillStyle = '#1f1c19';
          roundRectPath(ctx, tb2.x, tb2.y, tb2.w, tb2.h, tb2.rad || 6);
          ctx.fill();
          coverImage(ctx, getImg(presets[i]?.poster), tb2.x, tb2.y, tb2.w, tb2.h, tb2.rad || 6);
          roundRectPath(ctx, tb2.x, tb2.y, tb2.w, tb2.h, tb2.rad || 6);
          ctx.strokeStyle = active ? '#c84b24' : '#e1dcd2';
          ctx.lineWidth = active ? 1.5 : 1;
          ctx.stroke();
          const badge = btn.querySelector('.sa-preset-badge');
          if (badge && !badge.hidden && active) {
            const bb = rel(badge);
            if (bb) {
              roundRectPath(ctx, bb.x, bb.y, bb.w, bb.h, 999);
              ctx.fillStyle = 'rgba(24,20,17,0.84)';
              ctx.fill();
              drawElText(ctx, badge, bb, sx, '#fff6ec');
            }
          }
        }
        drawElText(ctx, btn.querySelector('strong'), rel(btn.querySelector('strong')), sx);
        drawElText(ctx, btn.querySelector('small'), rel(btn.querySelector('small')), sx);
      });
    }

    // 3. Center Canvas Well + Transport + Static Timeline Chrome
    const centerBox = rel(studioApp.querySelector('.sa-center'));
    if (centerBox) {
      ctx.fillStyle = '#efede7';
      ctx.fillRect(centerBox.x, centerBox.y, centerBox.w, centerBox.h);
    }

    const trBox = rel(studioApp.querySelector('.sa-transport'));
    if (trBox) {
      ctx.fillStyle = '#f8f6f2';
      ctx.fillRect(trBox.x, trBox.y, trBox.w, trBox.h);
      ctx.fillStyle = '#e7e2d9';
      ctx.fillRect(trBox.x, trBox.y, trBox.w, 1);

      const pb = rel(playButton);
      if (pb) {
        ctx.fillStyle = '#1c1916';
        ctx.beginPath();
        ctx.arc(pb.x + pb.w * 0.5, pb.y + pb.h * 0.5, pb.w * 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#faf7f2';
        const cx = pb.x + pb.w * 0.5;
        const cy = pb.y + pb.h * 0.5;
        const r = pb.w * 0.22;
        if (isPlaying) {
          ctx.fillRect(cx - r * 0.85, cy - r, r * 0.55, r * 2);
          ctx.fillRect(cx + r * 0.3, cy - r, r * 0.55, r * 2);
        } else {
          ctx.beginPath();
          ctx.moveTo(cx - r * 0.65, cy - r);
          ctx.lineTo(cx + r * 0.95, cy);
          ctx.lineTo(cx - r * 0.65, cy + r);
          ctx.closePath();
          ctx.fill();
        }
      }

      drawElText(ctx, studioApp.querySelector('.sa-timecode'), rel(studioApp.querySelector('.sa-timecode')), sx);
      studioApp.querySelectorAll('.sa-mini-pill').forEach(pill => {
        const pl = rel(pill);
        if (!pl) return;
        roundRectPath(ctx, pl.x, pl.y, pl.w, pl.h, 999);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.strokeStyle = '#e5dfd5';
        ctx.lineWidth = 1;
        ctx.stroke();
        drawElText(ctx, pill, pl, sx);
      });
    }

    const tlBox = rel(studioApp.querySelector('.sa-timeline'));
    if (tlBox) {
      ctx.fillStyle = '#fbfaf7';
      ctx.fillRect(tlBox.x, tlBox.y, tlBox.w, tlBox.h);
      ctx.fillStyle = '#e7e2d9';
      ctx.fillRect(tlBox.x, tlBox.y, tlBox.w, 1);
      rulerSpans.forEach(sp => drawElText(ctx, sp, rel(sp), sx));

      studioApp.querySelectorAll('.sa-audio-row span').forEach(sp => {
        const ab = rel(sp);
        if (!ab) return;
        roundRectPath(ctx, ab.x, ab.y, ab.w, ab.h, ab.rad || 4);
        ctx.fillStyle = '#efeadd';
        ctx.fill();
        drawElText(ctx, sp, ab, sx);
      });
    }

    // 4. Right Inspector Sidebar
    const insp = studioApp.querySelector('.sa-inspector');
    const ib = rel(insp);
    if (ib) {
      ctx.fillStyle = '#fcfbf9';
      ctx.fillRect(ib.x, ib.y, ib.w, ib.h);
      ctx.fillStyle = '#ebe6de';
      ctx.fillRect(ib.x, ib.y, 1, ib.h);

      drawElText(ctx, inspTitle, rel(inspTitle), sx);
      drawElText(ctx, inspSub, rel(inspSub), sx);
      insp.querySelectorAll('.sa-insp-label').forEach(lb => drawElText(ctx, lb, rel(lb), sx));
      insp.querySelectorAll('.sa-insp-row').forEach(row => {
        const rb = rel(row);
        if (rb) {
          ctx.fillStyle = '#f2efe9';
          ctx.fillRect(rb.x, rb.y + rb.h - 0.5, rb.w, 0.5);
        }
        const firstSpan = row.children[0];
        const secondSpan = row.children[1];
        if (firstSpan) drawElText(ctx, firstSpan, rel(firstSpan), sx);
        if (secondSpan && secondSpan.classList.contains('sa-insp-val')) {
          const vb = rel(secondSpan);
          if (vb) {
            roundRectPath(ctx, vb.x, vb.y, vb.w, vb.h, vb.rad || 4);
            ctx.fillStyle = '#f3f0ea';
            ctx.fill();
            drawElText(ctx, secondSpan, vb, sx);
          }
        } else if (secondSpan && secondSpan.classList.contains('sa-toggle')) {
          const tb2 = rel(secondSpan);
          if (tb2) {
            roundRectPath(ctx, tb2.x, tb2.y, tb2.w, tb2.h, 999);
            ctx.fillStyle = '#221e1a';
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(tb2.x + tb2.w - tb2.h * 0.5, tb2.y + tb2.h * 0.5, tb2.h * 0.36, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      const swColors = { noir: '#1d1c1a', paper: '#ece6da', slate: '#445778', terracotta: '#c84b24' };
      insp.querySelectorAll('[data-insp-swatch]').forEach(dot => {
        const db = rel(dot);
        if (!db) return;
        const key = dot.dataset.inspSwatch;
        ctx.fillStyle = swColors[key] || '#1d1c1a';
        ctx.beginPath();
        ctx.arc(db.x + db.w * 0.5, db.y + db.h * 0.5, db.w * 0.5, 0, Math.PI * 2);
        ctx.fill();
        if (showcase.dataset.backdrop === key) {
          ctx.strokeStyle = '#c84b24';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      });
    }

    ctx.restore();
    chromeDirty = false;
  }

  function renderSheetsTexture() {
    if (!wakeCanvas.width || !wakeCanvas.height) return;
    if (sheetsCanvas.width !== wakeCanvas.width || sheetsCanvas.height !== wakeCanvas.height) {
      sheetsCanvas.width = wakeCanvas.width;
      sheetsCanvas.height = wakeCanvas.height;
    }

    const theaterRect = theater.getBoundingClientRect();
    const appRect = studioApp.getBoundingClientRect();
    if (theaterRect.width < 2 || appRect.width < 2) return;

    const appW = studioApp.offsetWidth;
    const appH = studioApp.offsetHeight;
    const dpr = wakeCanvas.width / Math.max(1, theaterRect.width);
    const sx = appRect.width / Math.max(1, appW);
    const sy = appRect.height / Math.max(1, appH);

    const nextSig = `${appW}x${appH}|${activePreset}|${activeShot}|${showcase.dataset.aspect}|${showcase.dataset.backdrop}|${inspMode?.textContent || ''}|${inspTitleState?.textContent || ''}|${isPlaying}`;
    if (chromeDirty || chromeSig !== nextSig) {
      chromeSig = nextSig;
      paintChrome(appW, appH, appRect, sx, sy);
    }

    const ctx = sheetsCtx;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#1a1917';
    ctx.fillRect(0, 0, sheetsCanvas.width, sheetsCanvas.height);

    // Transform into studioApp's local unscaled pixel space (matching camera zoom/pan!)
    const tx = (appRect.left - theaterRect.left) * dpr;
    const ty = (appRect.top - theaterRect.top) * dpr;
    ctx.save();
    ctx.translate(tx, ty);
    ctx.scale(sx * dpr, sy * dpr);

    const appRad = parseFloat(getComputedStyle(studioApp).borderRadius) / sx || 12;
    roundRectPath(ctx, 0, 0, appW, appH, appRad);
    ctx.clip();
    ctx.drawImage(chromeCanvas, 0, 0, appW, appH);

    const rel = el => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        x: (r.left - appRect.left) / sx,
        y: (r.top - appRect.top) / sy,
        w: r.width / sx,
        h: r.height / sy,
        rad: (parseFloat(getComputedStyle(el).borderRadius) || 0) / sx,
      };
    };

    // Dynamic Timeline Shot Strips & Playhead
    const preset = presets[activePreset];
    shotButtons.forEach((btn, i) => {
      const op = liveRenderState.clipOp[i] ?? 1;
      if (op <= 0.02) return;
      const sb = rel(btn);
      if (!sb || sb.w < 2) return;
      ctx.save();
      ctx.globalAlpha = op;
      roundRectPath(ctx, sb.x, sb.y, sb.w, sb.h, sb.rad || 5);
      ctx.fillStyle = '#1f1c19';
      ctx.fill();
      const sImg = getImg(preset.scenes[i]?.img);
      coverImage(ctx, sImg, sb.x, sb.y, sb.w, sb.h, sb.rad || 5);
      roundRectPath(ctx, sb.x, sb.y, sb.w, sb.h, sb.rad || 5);
      ctx.strokeStyle = btn.classList.contains('is-active') ? '#c84b24' : 'rgba(255,255,255,0.22)';
      ctx.lineWidth = btn.classList.contains('is-active') ? 1.5 : 1;
      ctx.stroke();
      const meta = btn.querySelector('.sa-shot-meta');
      const mb = rel(meta);
      if (mb && mb.w > 10) {
        roundRectPath(ctx, mb.x, mb.y, mb.w, mb.h, mb.rad || 999);
        ctx.fillStyle = 'rgba(20,17,15,0.82)';
        ctx.fill();
        drawElText(ctx, meta.querySelector('strong'), rel(meta.querySelector('strong')), sx, '#faf6ee');
      }
      ctx.restore();
    });

    const trackArea = rel(studioApp.querySelector('.sa-track-area'));
    const phBox = rel(studioApp.querySelector('.sa-playhead'));
    if (trackArea && phBox) {
      ctx.fillStyle = '#c84b24';
      ctx.fillRect(phBox.x, phBox.y, Math.max(1.5, phBox.w), phBox.h);
      ctx.beginPath();
      ctx.arc(phBox.x + phBox.w * 0.5, phBox.y + 1, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Dynamic Center Stage Frame (Backdrops, Wipes, 6 Kinetic Cards, Video, SplitText)
    const sf = rel(stageFrame);
    if (sf && sf.w > 2 && sf.h > 2) {
      ctx.save();
      roundRectPath(ctx, sf.x, sf.y, sf.w, sf.h, sf.rad || 6);
      ctx.clip();

      const bdColors = {
        noir: '#141312',
        paper: '#ece6da',
        slate: '#2c384b',
        terracotta: '#b93b1a',
      };
      ctx.fillStyle = bdColors[showcase.dataset.backdrop] || '#141312';
      ctx.fillRect(sf.x, sf.y, sf.w, sf.h);

      if (!userPickedBackdrop) {
        const wipes = [
          [liveRenderState.wipePaper, '#ece6da'],
          [liveRenderState.wipeSlate, '#2c384b'],
          [liveRenderState.wipeTerra, '#b93b1a'],
          [liveRenderState.wipeFinal, '#141312'],
        ];
        wipes.forEach(([prog, col]) => {
          if (prog > 0.002) {
            const h = sf.h * prog;
            ctx.fillStyle = col;
            ctx.fillRect(sf.x, sf.y + sf.h - h, sf.w, h);
          }
        });
      }

      // Draw 6 animated cards sorted by z
      const cardsWrap = stageFrame.querySelector('.sa-cards');
      const cw = rel(cardsWrap);
      if (cw && cardEls[0]) {
        const cardW = cardEls[0].offsetWidth;
        const cardH = cardEls[0].offsetHeight;
        const cardRad = parseFloat(getComputedStyle(cardEls[0]).borderRadius) / sx || 5;
        const order = [0, 1, 2, 3, 4, 5].sort(
          (a, b) => (liveRenderState.cards[a]?.z || 0) - (liveRenderState.cards[b]?.z || 0)
        );
        order.forEach(idx => {
          const st = liveRenderState.cards[idx];
          if (!st || st.op <= 0.02) return;
          const img = getImg(preset.cards[idx]);
          ctx.save();
          ctx.globalAlpha = st.op;
          const cx = cw.x + cw.w * 0.5 + (st.cx / 100) * cardW;
          const cy = cw.y + cw.h * 0.5 + (st.cy / 100) * cardH;
          ctx.translate(cx, cy);
          ctx.rotate((st.rot * Math.PI) / 180);
          ctx.scale(st.scale, st.scale);
          roundRectPath(ctx, -cardW * 0.5, -cardH * 0.5, cardW, cardH, cardRad);
          ctx.fillStyle = '#211d1a';
          ctx.fill();
          coverImage(ctx, img, -cardW * 0.5, -cardH * 0.5, cardW, cardH, cardRad);
          roundRectPath(ctx, -cardW * 0.5, -cardH * 0.5, cardW, cardH, cardRad);
          ctx.strokeStyle = 'rgba(255,255,255,0.25)';
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.restore();
        });
      }

      if (isPlaying && previewVideo && previewVideo.readyState >= 2) {
        ctx.drawImage(previewVideo, sf.x, sf.y, sf.w, sf.h);
      }

      // Dynamic Dual-Layer Headline & Caption Overlay
      if (liveRenderState.titleVis > 0.02) {
        ctx.save();
        ctx.globalAlpha = liveRenderState.titleVis;
        const kickerEl = stageFrame.querySelector('.sa-type-kicker');
        const kb = rel(kickerEl);
        if (kb) {
          roundRectPath(ctx, kb.x, kb.y, kb.w, kb.h, 999);
          ctx.fillStyle = 'rgba(20, 19, 18, 0.58)';
          ctx.fill();
          const lineEl = kickerEl.querySelector('.sa-type-line');
          const lb = rel(lineEl);
          if (lb) {
            ctx.fillStyle = '#c84b24';
            ctx.fillRect(lb.x, lb.y, lb.w, lb.h);
          }
          drawElText(ctx, kickerEl.querySelector('[data-scene-label]'), rel(kickerEl.querySelector('[data-scene-label]')), sx, '#f7f3eb');
        }

        const tsBox = rel(titleStack);
        if (tsBox && headlineLight && headlineCharsLight.length) {
          const cs = getComputedStyle(headlineLight);
          const fs = (parseFloat(cs.fontSize) || 24) / sx;
          ctx.font = `400 ${fs.toFixed(2)}px ${cs.fontFamily || 'Georgia, serif'}`;
          ctx.textBaseline = 'middle';
          ctx.textAlign = 'center';

          const darkTopPx = (liveRenderState.darkTop / 100) * tsBox.h;
          const darkBotPx = ((100 - liveRenderState.darkBottom) / 100) * tsBox.h;

          const drawChars = color => {
            ctx.fillStyle = color;
            headlineCharsLight.forEach(span => {
              const op = parseFloat(span.style.getPropertyValue('--char-op'));
              const alpha = Number.isFinite(op) ? op : 1;
              if (alpha <= 0.02) return;
              const sb = rel(span);
              if (!sb) return;
              ctx.save();
              ctx.globalAlpha = liveRenderState.titleVis * alpha;
              ctx.fillText(span.textContent || '', sb.x + sb.w * 0.5, sb.y + sb.h * 0.52);
              ctx.restore();
            });
          };

          drawChars('#faf6ee');

          // Dark clipped layer synchronized to wipe edge
          if (darkBotPx > darkTopPx + 0.5) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(tsBox.x - 2, tsBox.y + darkTopPx, tsBox.w + 4, darkBotPx - darkTopPx);
            ctx.clip();
            drawChars('#1d1a17');
            ctx.restore();
          }
        }

        const capEl = stageFrame.querySelector('.sa-caption-pill');
        const cb = rel(capEl);
        if (cb) {
          roundRectPath(ctx, cb.x, cb.y, cb.w, cb.h, cb.rad || 4);
          ctx.fillStyle = 'rgba(20, 19, 18, 0.58)';
          ctx.fill();
          drawElText(ctx, capEl, cb, sx, '#f7f3eb');
        }
        ctx.restore();
      }

      ctx.restore();
    }

    ctx.restore();

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, sheetsTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheetsCanvas);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  }

  let simW = 160;
  let simH = 128;
  let fbos = [makeFbo(simW, simH), makeFbo(simW, simH)];
  let readIdx = 0;

  const pointerState = {
    x: 0.5,
    y: 0.5,
    prevX: 0.5,
    prevY: 0.5,
    vx: 0,
    vy: 0,
    active: false,
    hasLast: false,
    lastEventMs: 0,
    liveTimer: 0,
  };

  function resize() {
    const rect = theater.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    const cw = Math.round(rect.width * dpr);
    const ch = Math.round(rect.height * dpr);
    if (wakeCanvas.width !== cw || wakeCanvas.height !== ch) {
      wakeCanvas.width = cw;
      wakeCanvas.height = ch;
    }
    const maxDim = Math.max(rect.width, rect.height);
    const nextW = Math.max(48, Math.round((rect.width / maxDim) * 160));
    const nextH = Math.max(48, Math.round((rect.height / maxDim) * 160));
    if (nextW !== simW || nextH !== simH) {
      simW = nextW;
      simH = nextH;
      fbos.forEach(f => {
        gl.deleteFramebuffer(f.fbo);
        gl.deleteTexture(f.tex);
      });
      fbos = [makeFbo(simW, simH), makeFbo(simW, simH)];
      readIdx = 0;
    }
    chromeDirty = true;
  }

  function onPointer(e) {
    if (reduce.matches) return;
    const isMouseOrDown = e.pointerType === 'mouse' || e.buttons > 0 || e.type === 'pointerdown';
    if (!isMouseOrDown) return;
    const rect = theater.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = 1 - (e.clientY - rect.top) / rect.height;
    const inside = nx >= -0.05 && nx <= 1.05 && ny >= -0.05 && ny <= 1.05;
    if (!inside) {
      pointerState.hasLast = false;
      pointerState.active = false;
      return;
    }
    if (!pointerState.hasLast) {
      pointerState.prevX = nx;
      pointerState.prevY = ny;
      pointerState.hasLast = true;
    }
    pointerState.x = nx;
    pointerState.y = ny;
    pointerState.active = true;
    pointerState.lastEventMs = performance.now();
    pointerState.liveTimer = 2.45;
    schedule();
  }

  function clearPointer() {
    pointerState.active = false;
    pointerState.hasLast = false;
  }

  addEventListener('pointermove', onPointer, { passive: true });
  addEventListener('pointerdown', onPointer, { passive: true });
  addEventListener('pointerup', clearPointer, { passive: true });
  addEventListener('pointercancel', clearPointer, { passive: true });
  document.documentElement.addEventListener('pointerleave', clearPointer, { passive: true });

  const uSim = {
    prev: gl.getUniformLocation(simProg, 'uPrev'),
    texel: gl.getUniformLocation(simProg, 'uTexel'),
    frame: gl.getUniformLocation(simProg, 'uFrame'),
    theater: gl.getUniformLocation(simProg, 'uTheater'),
    from: gl.getUniformLocation(simProg, 'uFrom'),
    to: gl.getUniformLocation(simProg, 'uTo'),
    force: gl.getUniformLocation(simProg, 'uForce'),
    radius: gl.getUniformLocation(simProg, 'uRadius'),
    take: gl.getUniformLocation(simProg, 'uTake'),
    decay: gl.getUniformLocation(simProg, 'uDecay'),
    dt: gl.getUniformLocation(simProg, 'uDt'),
  };

  const uComp = {
    wake: gl.getUniformLocation(compProg, 'uWake'),
    sheets: gl.getUniformLocation(compProg, 'uSheets'),
    size: gl.getUniformLocation(compProg, 'uSize'),
    nose: gl.getUniformLocation(compProg, 'uNose'),
    pixel: gl.getUniformLocation(compProg, 'uPixel'),
    live: gl.getUniformLocation(compProg, 'uLive'),
  };

  function step(dtSec) {
    if (pointerState.liveTimer <= 0 && !pointerState.active) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, wakeCanvas.width, wakeCanvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return false;
    }

    resize();
    const dt = Math.min(0.05, Math.max(0.004, dtSec));
    const theaterRect = theater.getBoundingClientRect();
    const moved = Math.hypot(pointerState.x - pointerState.prevX, pointerState.y - pointerState.prevY);
    const sinceEvent = performance.now() - pointerState.lastEventMs;

    if (moved > 1e-6) {
      const rawVx = ((pointerState.x - pointerState.prevX) * theaterRect.width) / dt;
      const rawVy = ((pointerState.y - pointerState.prevY) * theaterRect.height) / dt;
      pointerState.vx += (rawVx - pointerState.vx) * 0.35;
      pointerState.vy += (rawVy - pointerState.vy) * 0.35;
    } else if (sinceEvent > 28) {
      pointerState.vx += (0 - pointerState.vx) * 0.35;
      pointerState.vy += (0 - pointerState.vy) * 0.35;
    }

    const speed = Math.hypot(pointerState.vx, pointerState.vy);
    const activeForce = pointerState.active && speed >= 12;
    let fx = 0;
    let fy = 0;
    if (activeForce) {
      const clampMul = Math.min(1, 1700 / speed);
      fx = pointerState.vx * clampMul;
      fy = pointerState.vy * clampMul;
      pointerState.liveTimer = 2.45;
    } else {
      pointerState.liveTimer = Math.max(0, pointerState.liveTimer - dt);
    }

    // Pass 1: Premotio Curl-Preserving Fluid Simulation
    const src = fbos[readIdx];
    const dst = fbos[1 - readIdx];
    gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fbo);
    gl.viewport(0, 0, simW, simH);
    gl.useProgram(simProg);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, src.tex);
    gl.uniform1i(uSim.prev, 0);
    gl.uniform2f(uSim.texel, 1 / simW, 1 / simH);
    gl.uniform2f(uSim.frame, simW, simH);
    gl.uniform2f(uSim.theater, theaterRect.width, theaterRect.height);
    gl.uniform2f(uSim.from, pointerState.prevX * simW, pointerState.prevY * simH);
    gl.uniform2f(uSim.to, pointerState.x * simW, pointerState.y * simH);
    gl.uniform2f(uSim.force, fx, fy);
    gl.uniform1f(uSim.radius, 0.05 * Math.min(simW, simH));
    gl.uniform1f(uSim.take, activeForce ? 1 - Math.exp(-dt * 22) : 0);
    gl.uniform1f(uSim.decay, Math.exp(-dt / 0.35));
    gl.uniform1f(uSim.dt, dt);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    readIdx = 1 - readIdx;

    pointerState.prevX = pointerState.x;
    pointerState.prevY = pointerState.y;

    // Upload current Studio proxy texture & Pass 2: Chromatic Prism Refraction
    renderSheetsTexture();
    const dpr = wakeCanvas.width / Math.max(1, theaterRect.width);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, wakeCanvas.width, wakeCanvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(compProg);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, dst.tex);
    gl.uniform1i(uComp.wake, 0);
    gl.uniform1i(uComp.sheets, 1);
    gl.uniform2f(uComp.size, wakeCanvas.width, wakeCanvas.height);
    gl.uniform2f(uComp.nose, pointerState.x * wakeCanvas.width, pointerState.y * wakeCanvas.height);
    gl.uniform1f(uComp.pixel, dpr);
    gl.uniform1f(uComp.live, clamp(pointerState.liveTimer / 0.4));
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    return pointerState.liveTimer > 0 || pointerState.active;
  }

  return {
    step,
    resize,
    markDirty() {
      chromeDirty = true;
    },
  };
}

const fluidWake = createFluidWake();

// Main rAF loop
function update(now) {
  scheduled = false;
  const elapsedMs = Math.min(48, Math.max(4, now - previousFrame));
  const dt = elapsedMs / 1000;
  previousFrame = now;

  if (isPlaying && !reduce.matches) {
    playbackClock += dt;
  }

  const distance = scrollTrack.offsetHeight - pin.offsetHeight;
  let keepRunning = false;

  if (distance < 1 || reduce.matches) {
    const staticStep = stopSteps[activeChapter] ?? 0;
    paint(staticStep, false, now);
    if (isPlaying && !reduce.matches) keepRunning = true;
  } else {
    const top = scrollTrack.getBoundingClientRect().top;
    scrollTarget = clamp(-top / distance) * MAX_STEP;

    if (scrollShown === null) {
      scrollShown = scrollTarget;
      scrollVel = 0;
    } else {
      [scrollShown, scrollVel] = stepSpring(scrollShown, scrollVel, scrollTarget, 16, dt);
      if (Math.abs(scrollTarget - scrollShown) < 0.0004 && Math.abs(scrollVel) < 0.001) {
        scrollShown = scrollTarget;
        scrollVel = 0;
      } else {
        keepRunning = true;
      }
    }

    paint(scrollShown, true, now);
    if (isPlaying) keepRunning = true;
  }

  if (fluidWake && fluidWake.step(dt)) {
    keepRunning = true;
  }

  if (keepRunning) schedule();
}

function schedule() {
  if (!scheduled && visible) {
    scheduled = true;
    requestAnimationFrame(update);
  }
}

function jumpTo(index, behavior) {
  const distance = scrollTrack.offsetHeight - pin.offsetHeight;
  const pos = stopPositions[index] ?? 0;
  if (distance < 1 || reduce.matches) {
    activeChapter = index;
    chapterButtons.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === index)));
    if (index === 2 && !userPickedBackdrop) setBackdrop('paper', false);
    if (index === 3) setShot(1);
    paint(stopSteps[index] ?? 0, false, performance.now());
    return;
  }
  const start = scrollTrack.getBoundingClientRect().top + scrollY;
  scrollTo({ top: start + distance * pos, behavior });
}

// Event Listeners
chapterButtons.forEach((btn, i) => {
  btn.addEventListener('click', () => jumpTo(i, reduce.matches ? 'instant' : 'smooth'));
  btn.addEventListener('focus', () => {
    if (i !== activeChapter && btn.matches(':focus-visible')) jumpTo(i, 'instant');
  });
});

swatchButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    setBackdrop(btn.dataset.backdropBtn, true);
    schedule();
  });
});

aspectButtons.forEach(btn => {
  btn.addEventListener('click', () => setAspect(btn.dataset.aspectBtn));
});

presetButtons.forEach((btn, i) => {
  btn.addEventListener('click', () => applyPreset(i));
});

shotButtons.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    setShot(i);
    const p = (i + 0.5) / 3;
    showcase.style.setProperty('--playhead', p.toFixed(3));
    if (previewTime) {
      previewTime.textContent = formatClock(p * presets[activePreset].totalSeconds);
    }
  });
});

playButton.addEventListener('click', () => togglePlayback());

new ResizeObserver(() => {
  measureRail();
  fluidWake?.resize();
  schedule();
}).observe(chaptersList);

new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  if (!visible) {
    scrollShown = null;
    scrollVel = 0;
    if (isPlaying) previewVideo.pause();
  } else if (isPlaying) {
    previewVideo.play().catch(() => {});
  }
  schedule();
}).observe(scrollTrack);

addEventListener('scroll', schedule, { passive: true });
addEventListener('resize', () => {
  measureRail();
  fluidWake?.resize();
  schedule();
}, { passive: true });
reduce.addEventListener('change', () => {
  if (reduce.matches && isPlaying) togglePlayback(false);
  schedule();
});
finePointer.addEventListener('change', schedule);

// Initialize
measureRail();
applyPreset(0);
paint(0, !reduce.matches, performance.now());
})();
