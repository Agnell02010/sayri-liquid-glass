/* ------------------------------------------------------------------ app */

const App = {
  view: 'home',          /* home | explore | library | search | settings | player */
  tab: 0,
  chip: 0,
  scroll: { home: 0, explore: 0, library: 0, search: 0, settings: 0 },
  search: '',
  likes: new Set(['t1', 't3', 't6']),
  queue: TRACKS.slice(),
  qi: 0,
  shuffle: false,
  repeat: false,
  toggles: { wifi: true, autoplay: true, saver: false, glass: true, motion: true },
  flash: 0
};

/* ------------------------------------------------------- layout (telefono) */
/* misure dall'albero di semantica (reference/MISURE.md) */
const L = {
  mini: { x: 14.9, w: 381.7, h: 53.7, yBot: 85.7, r: 26.85 },
  bar: { x: 15, w: 309, h: 69, yBot: 14.2 },
  circle: { x: 332.6, d: 64, yBot: 16 }
};
const TAB_PITCH = 100.6, TAB_X0 = 19;
const LABELS = ['Pagina principale', 'Biblioteca', 'Impostazioni'];

function layoutNow() {
  const B = VH;
  const mini = [L.mini.x, B - (L.mini.yBot + L.mini.h), L.mini.w, L.mini.h];
  const bar = [L.bar.x, B - (L.bar.yBot + L.bar.h), L.bar.w, L.bar.h];
  const circle = [L.circle.x, B - (L.circle.yBot + L.circle.d), L.circle.d, L.circle.d];
  return { mini, bar, circle };
}

/* ------------------------------------------------------------------ molle */
class Spring {
  constructor(duration, bounce = 0) {
    const zeta = Math.max(0.05, Math.min(1, 1 - bounce));
    const w = (2 * Math.PI) / Math.max(0.05, duration);
    this.k = w * w; this.damp = 2 * zeta * w;
    this.value = 0; this.target = 0; this.velocity = 0;
  }
  snap(v) { this.value = this.target = v; this.velocity = 0; return this; }
  advance(dt) {
    const steps = Math.max(1, Math.ceil(dt / 0.004)), h = dt / steps;
    for (let i = 0; i < steps; i++) {
      const a = this.k * (this.target - this.value) - this.damp * this.velocity;
      this.velocity += a * h; this.value += this.velocity * h;
    }
  }
}
const lensX = new Spring(0.34, 0.34);
const pressure = new Spring(0.22, 0);
const sway = new Spring(0.34, 0.36);
let box = { mini: [0, 0, 0, 0], bar: [0, 0, 0, 0], circle: [0, 0, 0, 0], lens: [0, 0, 0, 0] };
let inited = false;

const tabCenter = (i) => TAB_X0 + TAB_PITCH * (i + 0.5);

function computeBox() {
  const b = layoutNow();
  box.mini = b.mini; box.bar = b.bar; box.circle = b.circle;
  if (!inited) { lensX.snap(tabCenter(App.tab)); inited = true; }
  /* la capsula è larga quanto l'etichetta della tab, come nell'app */
  const tw = UI.measure(LABELS[App.tab], 11, 600);
  const lw = Math.min(120, Math.max(96, tw + 32)) * (1 + pressure.value * 0.04);
  const lh = 60 * (1 + pressure.value * 0.1);
  const c = Math.max(TAB_X0 + lw / 2,
    Math.min(TAB_X0 + TAB_PITCH * 3 - lw / 2, lensX.value + sway.value));
  box.lens = [c - lw / 2, box.bar[1] + (box.bar[3] - lh) / 2, lw, lh];
}

/* ------------------------------------------------------------ riproduzione */
function setQueue(list, i) {
  App.queue = list.slice();
  App.qi = i;
  Audio_.load(TRACKS.indexOf(App.queue[i]), true);
  App.flash = 1;
}
function playTrack(track) {
  const i = TRACKS.indexOf(track);
  App.queue = TRACKS.slice();
  App.qi = App.queue.indexOf(track);
  Audio_.load(i, true);
  App.flash = 1;
}
Audio_.onEnd = () => {
  if (App.repeat) { Audio_.load(TRACKS.indexOf(App.queue[App.qi]), true); return; }
  const ni = (App.qi + 1) % App.queue.length;
  App.qi = ni;
  Audio_.load(TRACKS.indexOf(App.queue[ni]), true);
};

/* --------------------------------------------------------------- viste */
function go(view) {
  if (view === 'back') { App.view = 'home'; App.tab = 0; lensX.target = tabCenter(0); return; }
  if (view === 'player') { App.view = 'player'; return; }
  if (view === 'search') {
    App.view = 'search';
    /* focus sincrono: siamo dentro il gesto dell'utente, il browser lo accetta */
    const kb = document.getElementById('kb');
    kb.value = App.search;
    try { kb.focus(); } catch (e) {}
    return;
  }
  App.view = view;
  const i = ['home', 'library', 'settings'].indexOf(view);
  if (i >= 0) { App.tab = i; lensX.target = tabCenter(i); }
}
function selectTab(i) {
  App.tab = i;
  App.view = ['home', 'library', 'settings'][i];
  App.scroll[App.view] = App.scroll[App.view] || 0;
  lensX.target = tabCenter(i);
}

/* ------------------------------------------------------------- interazione */
const inside = (r, x, y) => x >= r[0] && y >= r[1] && x <= r[0] + r[2] && y <= r[1] + r[3];

let down = null, dragBar = false, dragSeek = false, scrollBase = 0;

function evPos(e) {
  return { x: dp(e.clientX), y: dp(e.clientY), cx: e.clientX, cy: e.clientY };
}

function hitAt(x, y) {
  const hs = UI.hits();
  for (let i = hs.length - 1; i >= 0; i--) {
    const h = hs[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

function handleHit(h) {
  if (!h) return;
  switch (h.kind) {
    case 'nav': {
      const x = down ? down.x : (h.x + h.w / 2);
      let i = 0, best = 1e9;
      for (let k = 0; k < 3; k++) { const d = Math.abs(tabCenter(k) - x); if (d < best) { best = d; i = k; } }
      selectTab(i);
      break;
    }
    case 'open':
      if (h.payload === 'player') { go('player'); break; }
      break;
    case 'go': go(h.payload); break;
    case 'audioToggle': Audio_.toggle(); break;
    case 'toggle': {
      const k = h.payload;
      if (k && k in App.toggles) App.toggles[k] = !App.toggles[k];
      break;
    }
    case 'next': App.qi = (App.qi + 1) % App.queue.length; Audio_.load(TRACKS.indexOf(App.queue[App.qi]), true); break;
    case 'prev': Audio_.seek(0); break;
    case 'shuffle': App.shuffle = !App.shuffle; break;
    case 'repeat': App.repeat = !App.repeat; break;
    case 'like': {
      const id = h.payload;
      App.likes.has(id) ? App.likes.delete(id) : App.likes.add(id);
      break;
    }
    case 'play':
      playTrack(h.payload);
      go('player');
      break;
    case 'album': {
      const t = h.payload.tracks.map(id => TRACKS.find(x => x.id === id));
      setQueue(t, 0); go('player');
      break;
    }
    case 'playlist': {
      const t = h.payload.tracks.map(id => TRACKS.find(x => x.id === id));
      setQueue(t, 0); go('player');
      break;
    }
    case 'back': go('back'); break;
    case 'chip': if (h.payload >= 0) App.chip = h.payload; else go('explore'); break;
    case 'query': {
      App.search = h.payload;
      const kb = document.getElementById('kb');
      kb.value = h.payload;
      if (App.view !== 'search') go('search');
      break;
    }
    case 'focus': {
      const kb = document.getElementById('kb');
      kb.value = App.search;
      kb.focus();
      break;
    }
    default: break;
    case 'noop': break;
  }
}

function tapAt(x, y) {
  /* barra vetro: priorità massima */
  if (inside(box.bar, x, y)) {
    let i = 0, best = 1e9;
    for (let k = 0; k < 3; k++) { const d = Math.abs(tabCenter(k) - x); if (d < best) { best = d; i = k; } }
    selectTab(i);
    return;
  }
  if (inside(box.circle, x, y)) { go(App.view === 'search' ? 'home' : 'search'); return; }
  if (App.view !== 'player' && inside(box.mini, x, y)) {
    if (x > 333.3) { handleHit({ kind: 'next' }); return; }
    if (x > 285.3) { handleHit({ kind: 'audioToggle' }); return; }
    go('player');
    return;
  }
  handleHit(hitAt(x, y));
}

const fg = document.getElementById('fg');
fg.addEventListener('pointerdown', (e) => {
  const p = evPos(e);
  Touch.x = p.cx; Touch.y = p.cy;
  down = { x: p.x, y: p.y, cx: p.cx, cy: p.cy, moved: 0, t: performance.now() };
  dragBar = inside(box.bar, p.x, p.y) || inside(box.lens, p.x, p.y);
  scrollBase = App.scroll[App.view] || 0;
  const h = hitAt(p.x, p.y);
  dragSeek = !!(h && h.kind === 'seek');
  if (dragBar) pressure.target = 0.85;
  if (dragSeek) {
    const r = h;
    Audio_.seek(((p.x - r.x) / r.w) * Audio_.duration());
  }
  try { fg.setPointerCapture(e.pointerId); } catch (err) {}
});

fg.addEventListener('pointermove', (e) => {
  if (!down) return;
  const p = evPos(e);
  Touch.x = p.cx; Touch.y = p.cy;
  const d = Math.hypot(p.x - down.x, p.y - down.y);
  down.moved = Math.max(down.moved, d);

  if (dragBar) {
    const now = performance.now();
    const v = (p.x - down.x) / Math.max(0.008, (now - down.t) / 1000);
    down.t = now; down.x = p.x;
    let want = p.x;
    const lo = tabCenter(0), hi = tabCenter(2);
    if (want < lo) want = lo - (lo - want) / (1 + (lo - want) * 0.0004) * 0.9;
    if (want > hi) want = hi + (want - hi) / (1 + (want - hi) * 0.0004) * 0.9;
    let i = 0, best = 1e9;
    for (let k = 0; k < 3; k++) { const dd = Math.abs(tabCenter(k) - want); if (dd < best) { best = dd; i = k; } }
    selectTab(i);
    lensX.target = want;
    sway.target = Math.max(-5, Math.min(5, v * 0.0108));
    return;
  }
  if (dragSeek) {
    const hs = UI.hits();
    const r = hs.find(h => h.kind === 'seek');
    if (r) Audio_.seek(((p.x - r.x) / r.w) * Audio_.duration());
    return;
  }
  if (App.view === 'player') {
    return;
  }
  if (d > 6) {
    const sc = App.scroll[App.view] || 0;
    const maxSc = Math.max(0, UI.contentH() - (box.mini[1] - 6));
    App.scroll[App.view] = Math.max(0, Math.min(maxSc, scrollBase - (p.y - down.y) * 1.1));
    void sc;
  }
});

function release() {
  if (!down) return;
  const was = down;
  down = null;
  const touched = was.moved < 8;
  dragSeek = false;
  if (dragBar) {
    /* la tab si sceglie dal dito, non da dove è arrivata la molla */
    let i = 0, best = 1e9;
    for (let k = 0; k < 3; k++) { const d = Math.abs(tabCenter(k) - was.x); if (d < best) { best = d; i = k; } }
    selectTab(i);
    lensX.target = tabCenter(i);
    pressure.target = 0;
    sway.target = 0;
    dragBar = false;
    if (touched) {  /* tap sopra la barra: gestisce comunque la posizione */
      let j = 0, bb = 1e9;
      for (let k = 0; k < 3; k++) { const d = Math.abs(tabCenter(k) - was.x); if (d < bb) { bb = d; j = k; } }
      selectTab(j);
    }
    return;
  }
  if (touched) tapAt(was.x, was.y);
}
fg.addEventListener('pointerup', release);
fg.addEventListener('pointercancel', () => { down = null; dragBar = false; dragSeek = false; pressure.target = 0; sway.target = 0; });

window.addEventListener('wheel', (e) => {
  if (App.view === 'player') return;
  const maxSc = Math.max(0, UI.contentH() - (box.mini[1] - 6));
  App.scroll[App.view] = Math.max(0, Math.min(maxSc, (App.scroll[App.view] || 0) + e.deltaY * 0.6));
}, { passive: true });

/* ------------------------------------------------------- tastiera ricerca */
const kb = document.getElementById('kb');
kb.addEventListener('input', () => { App.search = kb.value; App.scroll.search = 0; });
kb.addEventListener('blur', () => {});
document.addEventListener('keydown', (e) => {
  if (document.activeElement === kb) {
    if (e.key === 'Escape') kb.blur();
    return;
  }
  if (e.code === 'Space') { e.preventDefault(); Audio_.toggle(); }
  if (e.key === 'ArrowRight') Audio_.seek(Audio_.position() + 5);
  if (e.key === 'ArrowLeft') Audio_.seek(Audio_.position() - 5);
});
window.addEventListener('resize', () => { Glass.resize(); inited = false; });

/* ------------------------------------------------------------------ frame */
let last = performance.now();

function frame(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
  last = now;
  lensX.advance(dt); pressure.advance(dt); sway.advance(dt);

  computeBox();
  UI.draw();
  UI.drawOverlay(document.getElementById('fg').getContext('2d'), box);

  const items = [];
  const pinch = Math.max(0, Math.min(1, pressure.value));
  /* nel player l'app nasconde la barra: solo copertina e controlli */
  if (App.view !== 'player') {
    items.push({ key: 'mini', rect: box.mini, geom: { radius: 25, thickness: 20 },
      opt: { frost: 0.12, tint: 0.45, col: [0.055, 0.055, 0.065] } });
    items.push({ key: 'bar', rect: box.bar, geom: { radius: box.bar[3] / 2, thickness: 20 },
      opt: { frost: 0.12, tint: 0.45, pinch, col: [0.055, 0.055, 0.065] } });
    items.push({ key: 'circle', rect: box.circle, geom: { kind: 1, capR: box.circle[2] / 2, thickness: 20 },
      opt: { frost: 0.12, tint: 0.45, pinch, col: [0.055, 0.055, 0.065] } });
    /* capsula blu della tab attiva */
    items.push({ key: 'lens', rect: box.lens, geom: { kind: 1, capR: box.lens[3] / 2, thickness: 16 },
      opt: { frost: 0.14, tint: 0.52, lens: true, col: [0.09, 0.25, 0.62], pinch } });
  }

  Glass.render(items);
}

function loop(t) { frame(t); requestAnimationFrame(loop); }

/* ------------------------------------------------------------------- boot */
Glass.resize();
inited = false;
document.getElementById('fg').getContext('2d');

window.__lg = {
  state: App,
  get errors() { return Glass.errors; },
  get ready() { return Glass.ready; },
  frame, resize: () => { Glass.resize(); inited = false; },
  box: () => box,
  hits: () => UI.hits(),
  tap: tapAt,
  setView: go,
  play: (i) => playTrack(TRACKS[i]),
  seek: (s) => Audio_.seek(s),
  audio: Audio_,
  UI,
  glass: Glass,
  probe: (x, y) => Glass.probe(px(x), y * S),
  springs: () => ({ lens: lensX.value, lensTarget: lensX.target, pressure: pressure.value, pressureTarget: pressure.target, sway: sway.value }),
  toPx: px, toDp: dp,
  get S() { return S; },
  get APPX() { return APPX; },
  get VW() { return VW; },
  get VH() { return VH; }
};

requestAnimationFrame((t) => { last = t; loop(t); });

/* PWA: installabile come app (solo su https / localhost) */
if ('serviceWorker' in navigator &&
    (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
