/* -------------------------------------------------------------------- UI
   Geometria presa dall'albero di semantica dell'app reale (vedi reference/MISURE.md).
   Coordinate in dp su una griglia di 411.4 x 911.2. */

const M = {
  screen: [411.4, 911.2],
  title: 120,            /* i titoli di schermata stanno a 120..160 */
  bar: { x: 15, w: 309, y: 828, h: 69, content: [19, 320.4], cy: 863.2 },
  search: { x: 332.6, y: 831.2, d: 64 },
  mini: { x: 14.9, y: 771.8, w: 381.7, h: 53.7, play: 285.3, next: 333.3 },
  card: 137.133,          /* 411.4 / 3, slot senza gutter */
  avatar: [346.3, 57.9, 50, 50],
  home: {
    title: 96,
    sessions: [[160, 100, 162], [322, 140, 214], [536, 140, 226], [762, 140, 0]]
  }
};

const UI = (() => {
  const g = document.getElementById('bg').getContext('2d');
  const FONT = '-apple-system, "Segoe UI", Roboto, "Helvetica Neue", system-ui, sans-serif';
  const ACCENT = '#2d80fa';
  const COL = { text: '#ffffff', dim: '#a0a0a6', faint: '#8a8a8e', surface: '#1c1c1e', line: '#2a2a2c' };
  const SP = 14.9;
  let hits = [];
  let contentH = 0;
  const spectrum = new Uint8Array(256);

  /* ------------------------------------------------------------ primitive */
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function tx(c, s, x, y, size, weight, color, align, maxW) {
    c.font = `${weight} ${size}px ${FONT}`;
    c.fillStyle = color;
    c.textBaseline = 'alphabetic';
    c.textAlign = align || 'left';
    if (maxW) c.fillText(s, x, y, maxW); else c.fillText(s, x, y);
    c.textAlign = 'left';
  }
  function clipText(c, s, size, weight, maxW) {
    c.font = `${weight} ${size}px ${FONT}`;
    if (c.measureText(s).width <= maxW) return s;
    let lo = 0, hi = s.length;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (c.measureText(s.slice(0, mid) + '\u2026').width <= maxW) lo = mid; else hi = mid - 1;
    }
    return s.slice(0, lo) + '\u2026';
  }
  const hsl = (h, s, l, a) => `hsla(${((h % 360) + 360) % 360}, ${s}%, ${l}%, ${a === undefined ? 1 : a})`;
  function hash(s) { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function hit(kind, x, y, w, h, payload) { hits.push({ kind, x, y, w, h, payload }); }
  function measure(s, size, weight) {
    g.font = `${weight || 600} ${size}px ${FONT}`;
    return g.measureText(s).width;
  }

  /* --------------------------------------------------------- copertine */
  function coverArt(c, x, y, w, h, r, hue, seed) {
    c.save();
    rr(c, x, y, w, h, r);
    c.clip();
    const grd = c.createLinearGradient(x, y, x + w, y + h);
    grd.addColorStop(0, hsl(hue, 58, 54));
    grd.addColorStop(0.55, hsl(hue + 34, 54, 34));
    grd.addColorStop(1, hsl(hue + 92, 44, 16));
    c.fillStyle = grd;
    c.fillRect(x, y, w, h);

    const style = Math.abs(seed || 0) % 5;
    if (style === 0) {
      c.strokeStyle = 'rgba(255,255,255,0.22)';
      c.lineWidth = Math.max(1, w * 0.012);
      for (let i = 1; i < 7; i++) {
        c.beginPath();
        c.arc(x + w * 0.72, y + h * 0.28, w * 0.085 * i, 0, Math.PI * 2);
        c.stroke();
      }
    } else if (style === 1) {
      c.fillStyle = 'rgba(255,255,255,0.14)';
      for (let i = -2; i < 8; i++) {
        c.save(); c.translate(x + i * w * 0.19, y); c.rotate(-0.42);
        c.fillRect(0, -h, w * 0.055, h * 2.6); c.restore();
      }
    } else if (style === 2) {
      for (let i = 0; i < 3; i++) {
        const px2 = x + w * ((i * 0.37 + 0.22) % 1), py2 = y + h * ((i * 0.53 + 0.3) % 1);
        const rad = w * (0.18 + 0.1 * (i % 3));
        const bg2 = c.createRadialGradient(px2, py2, 0, px2, py2, rad);
        bg2.addColorStop(0, hsl(hue + 40 + i * 24, 70, 62, 0.55));
        bg2.addColorStop(1, hsl(hue + 40 + i * 24, 70, 62, 0));
        c.fillStyle = bg2;
        c.beginPath(); c.arc(px2, py2, rad, 0, Math.PI * 2); c.fill();
      }
    } else if (style === 3) {
      c.fillStyle = 'rgba(255,255,255,0.5)';
      c.beginPath(); c.arc(x + w * 0.38, y + h * 0.42, w * 0.15, 0, Math.PI * 2); c.fill();
      c.fillStyle = hsl(hue + 60, 40, 10, 0.45);
      for (let i = 0; i < 5; i++) c.fillRect(0, y + h * (0.66 + i * 0.07), w, h * 0.022);
      c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = Math.max(1, w * 0.01);
      c.beginPath(); c.arc(x + w * 0.78, y + h * 0.24, w * 0.16, 0, Math.PI * 2); c.stroke();
    } else {
      c.fillStyle = 'rgba(0,0,0,0.35)';
      c.beginPath(); c.moveTo(x, y + h); c.lineTo(x + w * 0.55, y + h * 0.2); c.lineTo(x + w, y + h); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = Math.max(1, w * 0.014);
      c.beginPath(); c.moveTo(x + w * 0.12, y + h * 0.8); c.lineTo(x + w * 0.88, y + h * 0.2); c.stroke();
    }
    c.restore();
  }

  function collageCover(c, x, y, w, h, r, hue) {
    c.save(); rr(c, x, y, w, h, r); c.clip();
    const hw = w / 2, hh = h / 2;
    coverArt(c, x, y, hw, hh, 0, hue, 1);
    coverArt(c, x + hw, y, hw, hh, 0, hue + 60, 2);
    coverArt(c, x, y + hh, hw, hh, 0, hue + 130, 3);
    coverArt(c, x + hw, y + hh, hw, hh, 0, hue + 200, 4);
    c.restore();
  }

  function artwork(c, x, y, w, h, r, item) {
    if (item && item.kind === 'playlist') collageCover(c, x, y, w, h, r, item.hue);
    else if (item && item.kind === 'liked') {
      c.save(); rr(c, x, y, w, h, r); c.clip();
      const grd = c.createLinearGradient(x, y, x + w, y + h);
      grd.addColorStop(0, '#7a5cff'); grd.addColorStop(0.6, '#c04aa8'); grd.addColorStop(1, '#f0556b');
      c.fillStyle = grd; c.fillRect(x, y, w, h);
      icon(c, 'heart', x + w / 2, y + h / 2, w * 0.42, '#fff', true);
      c.restore();
    } else coverArt(c, x, y, w, h, r, item ? item.hue : 200,
      item ? hash((item.title || '') + (item.artist || '')) : 0);
  }

  /* --------------------------------------------------------------- icone */
  function icon(c, name, cx, cy, size, color, filled) {
    const k = size / 24;
    c.save();
    c.translate(cx - 12 * k, cy - 12 * k);
    c.scale(k, k);
    c.fillStyle = color;
    c.strokeStyle = color;
    c.lineWidth = 1.9;
    c.lineJoin = 'round';
    c.lineCap = 'round';
    const P = new Path2D();
    switch (name) {
      case 'home':
        P.moveTo(3.2, 11.2); P.lineTo(12, 3.4); P.lineTo(20.8, 11.2); P.lineTo(20.8, 20.4);
        P.lineTo(14.4, 20.4); P.lineTo(14.4, 14.2); P.lineTo(9.6, 14.2); P.lineTo(9.6, 20.4);
        P.lineTo(3.2, 20.4); P.closePath();
        c.fill(P); break;
      case 'bookmark':
        P.moveTo(6, 3.4); P.lineTo(18, 3.4); P.lineTo(18, 20.6); P.lineTo(12, 16.2); P.lineTo(6, 20.6);
        P.closePath();
        c.lineWidth = 2; c.stroke(P);
        c.beginPath(); c.arc(10.6, 11.6, 1.7, 0, Math.PI * 2); c.fill();
        P.moveTo(12.3, 11.6); P.lineTo(12.3, 6.6); P.lineTo(15, 7.4);
        c.lineWidth = 1.7; c.stroke(P);
        break;
      case 'settings':
        c.beginPath(); c.arc(12, 12, 3.2, 0, Math.PI * 2); c.lineWidth = 2; c.stroke();
        c.beginPath();
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4;
          c.moveTo(12 + Math.cos(a) * 6.3, 12 + Math.sin(a) * 6.3);
          c.lineTo(12 + Math.cos(a) * 9.2, 12 + Math.sin(a) * 9.2);
        }
        c.lineWidth = 2.7; c.stroke(); break;
      case 'search':
        c.beginPath(); c.arc(10.8, 10.8, 6.4, 0, Math.PI * 2); c.lineWidth = 2.2; c.stroke();
        P.moveTo(15.6, 15.6); P.lineTo(20.6, 20.6);
        c.lineWidth = 2.6; c.stroke(P); break;
      case 'play':
        P.moveTo(7, 4.6); P.lineTo(19.4, 12); P.lineTo(7, 19.4); P.closePath();
        c.fill(P); break;
      case 'pause':
        rr(c, 7, 4.8, 3.6, 14.4, 1.4); c.fill();
        rr(c, 13.4, 4.8, 3.6, 14.4, 1.4); c.fill(); break;
      case 'next':
        P.moveTo(6.4, 4.8); P.lineTo(16.2, 12); P.lineTo(6.4, 19.2); P.closePath(); c.fill(P);
        rr(c, 17.2, 4.8, 2.6, 14.4, 1.2); c.fill(); break;
      case 'skipNext':
        P.moveTo(5.6, 5.2); P.lineTo(14.6, 12); P.lineTo(5.6, 18.8); P.closePath(); c.fill(P);
        P.moveTo(14.6, 5.2); P.lineTo(21.4, 12); P.lineTo(14.6, 18.8); P.closePath(); c.fill(P); break;
      case 'skipPrev':
        P.moveTo(18.4, 5.2); P.lineTo(9.4, 12); P.lineTo(18.4, 18.8); P.closePath(); c.fill(P);
        P.moveTo(9.4, 5.2); P.lineTo(2.6, 12); P.lineTo(9.4, 18.8); P.closePath(); c.fill(P); break;
      case 'sparkle':
        P.moveTo(9.6, 2.6); P.lineTo(11.2, 7.6); P.lineTo(16.2, 9.2); P.lineTo(11.2, 10.8);
        P.lineTo(9.6, 15.8); P.lineTo(8, 10.8); P.lineTo(3, 9.2); P.lineTo(8, 7.6); P.closePath(); c.fill(P);
        P.moveTo(17.4, 12.4); P.lineTo(18.4, 15.4); P.lineTo(21.4, 16.4); P.lineTo(18.4, 17.4);
        P.lineTo(17.4, 20.4); P.lineTo(16.4, 17.4); P.lineTo(13.4, 16.4); P.lineTo(16.4, 15.4); P.closePath();
        c.fill(P); break;
      case 'star':
        P.moveTo(12, 2.8); P.lineTo(14.9, 9); P.lineTo(21.6, 9.8); P.lineTo(16.7, 14.4);
        P.lineTo(18, 21); P.lineTo(12, 17.7); P.lineTo(6, 21); P.lineTo(7.3, 14.4);
        P.lineTo(2.4, 9.8); P.lineTo(9.1, 9); P.closePath();
        c.lineWidth = 2; c.stroke(P); break;
      case 'heart':
        P.moveTo(12, 20.2);
        P.bezierCurveTo(4.6, 15.4, 2.4, 12.2, 2.4, 9.1);
        P.bezierCurveTo(2.4, 6.2, 4.6, 4, 7.3, 4);
        P.bezierCurveTo(9.3, 4, 11, 5.2, 12, 7);
        P.bezierCurveTo(13, 5.2, 14.7, 4, 16.7, 4);
        P.bezierCurveTo(19.4, 4, 21.6, 6.2, 21.6, 9.1);
        P.bezierCurveTo(21.6, 12.2, 19.4, 15.4, 12, 20.2);
        P.closePath();
        if (filled) c.fill(P); else { c.lineWidth = 2; c.stroke(P); }
        break;
      case 'more':
        for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(5.6 + i * 6.4, 12, 1.7, 0, Math.PI * 2); c.fill(); }
        break;
      case 'chevronRight':
        c.lineWidth = 2.1; P.moveTo(9.6, 5.4); P.lineTo(16.2, 12); P.lineTo(9.6, 18.6); c.stroke(P); break;
      case 'chevronLeft':
        c.lineWidth = 2.1; P.moveTo(14.4, 5.4); P.lineTo(7.8, 12); P.lineTo(14.4, 18.6); c.stroke(P); break;
      case 'chevronDown':
        c.lineWidth = 2.1; P.moveTo(5.4, 9.6); P.lineTo(12, 16.2); P.lineTo(18.6, 9.6); c.stroke(P); break;
      case 'comment':
        P.moveTo(3.4, 5.6); P.lineTo(20.6, 5.6); P.lineTo(20.6, 15.8); P.lineTo(12.6, 15.8);
        P.lineTo(8.4, 20); P.lineTo(8.4, 15.8); P.lineTo(3.4, 15.8); P.closePath();
        c.lineWidth = 1.9; c.stroke(P); break;
      case 'radio':
        c.beginPath(); c.arc(12, 14, 2.2, 0, Math.PI * 2); c.fill();
        c.lineWidth = 1.9;
        c.beginPath(); c.arc(12, 14, 5.4, -Math.PI * 0.82, -Math.PI * 0.18); c.stroke();
        c.beginPath(); c.arc(12, 14, 5.4, Math.PI * 0.18, Math.PI * 0.82); c.stroke();
        c.beginPath(); c.arc(12, 14, 8.8, -Math.PI * 0.88, -Math.PI * 0.12); c.stroke();
        c.beginPath(); c.arc(12, 14, 8.8, Math.PI * 0.12, Math.PI * 0.88); c.stroke();
        break;
      case 'queue':
        c.lineWidth = 2;
        P.moveTo(3.4, 6.4); P.lineTo(20.6, 6.4); P.moveTo(3.4, 12); P.lineTo(14.6, 12);
        P.moveTo(3.4, 17.6); P.lineTo(14.6, 17.6); c.stroke(P);
        P.moveTo(17.4, 14.4); P.lineTo(21.4, 17.6); P.lineTo(17.4, 20.8); P.closePath(); c.fill(P); break;
      case 'infinity':
        c.lineWidth = 2; c.beginPath();
        c.moveTo(6.2, 12);
        c.bezierCurveTo(6.2, 5.6, 12.8, 6.4, 12, 12);
        c.bezierCurveTo(11.2, 17.6, 17.8, 18.4, 17.8, 12);
        c.bezierCurveTo(17.8, 5.6, 11.2, 6.4, 12, 12);
        c.bezierCurveTo(12.8, 17.6, 6.2, 18.4, 6.2, 12);
        c.stroke(); break;
      case 'volume':
        P.moveTo(4, 9.4); P.lineTo(8, 9.4); P.lineTo(13, 5); P.lineTo(13, 19); P.lineTo(8, 14.6); P.lineTo(4, 14.6);
        P.closePath(); c.fill(P);
        c.lineWidth = 1.9;
        c.beginPath(); c.arc(13, 12, 3.4, -0.9, 0.9); c.stroke();
        c.beginPath(); c.arc(13, 12, 6, -0.9, 0.9); c.stroke(); break;
      case 'download':
        c.lineWidth = 2; P.moveTo(12, 3.8); P.lineTo(12, 14.6); P.moveTo(7.6, 10.4); P.lineTo(12, 14.8); P.lineTo(16.4, 10.4);
        P.moveTo(4.4, 20.2); P.lineTo(19.6, 20.2); c.stroke(P); break;
      case 'mic':
        rr(c, 9.2, 2.6, 5.6, 11, 2.8); c.fill();
        c.lineWidth = 1.9; c.beginPath(); c.arc(12, 13.4, 5.6, 0.12 * Math.PI, 0.88 * Math.PI); c.stroke();
        P.moveTo(12, 18.4); P.lineTo(12, 21); c.stroke(P); break;
      case 'plus':
        c.lineWidth = 2.2; P.moveTo(12, 5); P.lineTo(12, 19); P.moveTo(5, 12); P.lineTo(19, 12); c.stroke(P); break;
      case 'clock':
        c.beginPath(); c.arc(12, 12, 8.6, 0, Math.PI * 2); c.lineWidth = 1.9; c.stroke();
        P.moveTo(12, 7); P.lineTo(12, 12.6); P.lineTo(16, 14.6); c.stroke(P); break;
      case 'equalizer':
        for (let i = 0; i < 4; i++) {
          const hh = [8, 14, 6, 11][i];
          rr(c, 3.4 + i * 4.8, 18 - hh, 2.8, hh, 1.4); c.fill();
        }
        break;
    }
    c.restore();
  }

  /* ------------------------------------------------------------- header */
  function drawAvatar(c, x, y, d) {
    c.save();
    c.beginPath(); c.arc(x + d / 2, y + d / 2, d / 2, 0, Math.PI * 2);
    c.fillStyle = '#2b2b2e'; c.fill();
    c.clip();
    const grd = c.createLinearGradient(x, y, x + d, y + d);
    grd.addColorStop(0, '#8f7bff'); grd.addColorStop(1, '#ff77a8');
    c.globalAlpha = 0.35; c.fillStyle = grd; c.fillRect(x, y, d, d);
    c.globalAlpha = 1;
    c.fillStyle = 'rgba(255,255,255,0.9)';
    c.beginPath(); c.arc(x + d / 2, y + d * 0.37, d * 0.17, 0, Math.PI * 2); c.fill();
    c.beginPath();
    c.ellipse(x + d / 2, y + d * 0.93, d * 0.29, d * 0.30, 0, Math.PI, Math.PI * 2);
    c.closePath(); c.fill();
    c.restore();
    hit('go', x - 4, y - 4, d + 8, d + 8, 'settings');
  }

  /* --------------------------------------------------------- sezione card */
  /* header 42 dp (55 con eyebrow), poi le card; ritorna la fine della sezione */
  function cardShelf(c, yTop, title, items, eyebrow, coverH, opener) {
    const headH = eyebrow ? 55 : 42;
    if (eyebrow) {
      tx(c, eyebrow, SP, yTop + 15, 11, 700, COL.dim);
      tx(c, title, SP, yTop + 41, 24, 800, COL.text);
      icon(c, 'chevronRight', SP + measure(title, 24, 800) + 12, yTop + 33, 20, COL.text);
    } else {
      tx(c, title, SP, yTop + 30, 24, 800, COL.text);
      icon(c, 'chevronRight', SP + measure(title, 24, 800) + 12, yTop + 23, 20, COL.text);
    }
    hit('noop', 0, yTop, VW, headH, title);

    const slot = M.card, coverW = slot - 6;
    const cy = yTop + headH;
    let x = SP;
    for (const it of items) {
      if (x < VW) {
        artwork(c, x, cy, coverW, coverH, 3, it);
        const lw = coverW;
        tx(c, clipText(c, it.title, 13, 700, lw), x, cy + coverH + 18, 13, 700, COL.text);
        tx(c, clipText(c, it.sub || it.artist || '', 11.5, 400, lw), x, cy + coverH + 33, 11.5, 400, COL.dim);
        hit(opener || 'open', x, cy, coverW, coverH + 34, it);
      }
      x += slot;
    }
    /* aree testo misurate: 20 dp sotto le card basse, 32 sotto quelle alte */
    return cy + coverH + (coverH > 120 ? 32 : 20);
  }

  function trackRow(c, y, tr, opts) {
    opts = opts || {};
    const h = 57.1;
    artwork(c, SP, y + 4, 49, 49, 3, tr);
    tx(c, clipText(c, tr.title, 15, 600, VW - SP * 2 - 50 - 70), SP + 62, y + 26, 15, 600, COL.text);
    tx(c, clipText(c, tr.artist, 12, 400, VW - SP * 2 - 50 - 70), SP + 62, y + 43, 12, 400, COL.dim);
    if (opts.like) icon(c, 'heart', VW - 42, y + 28, 20, App.likes.has(tr.id) ? ACCENT : COL.faint, App.likes.has(tr.id));
    else icon(c, 'more', VW - 34, y + 28, 20, COL.faint);
    hit('play', SP, y, VW - SP * 2 - 40, h, tr);
    if (opts.like) hit('like', VW - 56, y + 6, 44, 44, tr.id);
    return y + h;
  }

  /* --------------------------------------------------------------- home */
  function drawHome(c) {
    tx(c, 'Ascolta ora', SP, M.home.title, 34, 800, COL.text);
    let y = 160;
    const albums = ALBUMS.map(a => Object.assign({ kind: 'album' }, a));
    y = cardShelf(c, y, 'Ultima sessione', albums.slice(0, 3), null, 100, 'album');
    y = cardShelf(c, y, 'New releases', albums.slice(0, 6), null, 140, 'album');
    y = cardShelf(c, y, 'Christmas hits', albums.slice(2, 8), '\u2019TIS THE SEASON', 140, 'album');
    const mixes = PLAYLISTS.map(p => Object.assign({ kind: p.kind === 'liked' ? 'liked' : 'playlist' }, p));
    y = cardShelf(c, y, 'Speed dial', mixes, null, 140, 'playlist');

    tx(c, 'Quick picks', SP, y + 26, 24, 800, COL.text);
    y += 40;
    for (const id of CHART) {
      const tr = TRACKS.find(t => t.id === id);
      y = trackRow(c, y, tr, {});
    }
    return y + 20;
  }

  /* ------------------------------------------------------------ library */
  const LIB_ROWS = [
    ['In riproduzione', 'clock'], ['Ultima sessione', 'clock'], ['Preferiti', 'heart'],
    ['Album', 'download'], ['Playlist', 'queue'], ['Momenti', 'sparkle'],
    ['Artisti', 'star'], ['Canzoni', 'play'], ['LocaleCanzoni', 'plus']
  ];
  function drawLibrary(c) {
    tx(c, 'Angelo Mario\u2019s Biblioteca', SP, 150, 28, 800, COL.text);
    icon(c, 'plus', VW - 30, 140, 24, COL.text);
    hit('noop', VW - 52, 118, 48, 44);
    let y = 180.2;
    for (const [label, ic] of LIB_ROWS) {
      icon(c, ic, SP + 14, y + 24, 21, COL.dim);
      tx(c, label, SP + 44, y + 30, 15.5, 500, COL.text);
      icon(c, 'chevronRight', VW - 26, y + 24, 18, '#4a4a4e');
      hit('noop', 0, y, VW, 48, label);
      c.fillStyle = 'rgba(255,255,255,0.06)';
      c.fillRect(SP + 44, y + 47.5, VW - SP - 44, 0.5);
      y += 48;
    }
    return y + 16;
  }

  /* ---------------------------------------------------------- settings */
  const SET_GROUPS = [
    ['Tema', 'Colori, modalit\u00e0 scura, sfumature, AMOLED'],
    ['Interfaccia utente', 'Sezioni della home, schede'],
    null,
    ['Musica e riproduzione', 'Qualit\u00e0 dello streaming, download'],
    null,
    ['Altri', 'Lingua, cartelle locali, testi, equalizzatore'],
    ['Backup e ripristino', 'Esporta e importa i tuoi dati'],
    null,
    ['Informazioni', 'DrizL Music 2.0.0']
  ];
  function drawSettings(c) {
    tx(c, 'Impostazioni', SP, 150, 28, 800, COL.text);
    /* tab strip: una sola voce reale ("Generale") */
    rr(c, 158, 246, 96, 36, 10);
    c.fillStyle = 'rgba(255,255,255,0.10)'; c.fill();
    tx(c, 'Generale', 169.5, 270, 13, 600, COL.text);
    tx(c, 'Gestisci la configurazione generale e le preferenze', SP, 316, 13.5, 400, COL.dim,
      'left', VW - SP * 2);

    let y = 374.1;
    for (const row of SET_GROUPS) {
      if (!row) { y += 25; continue; }
      const [title, desc] = row;
      rr(c, SP, y, VW - SP * 2, 89.9, 14);
      c.fillStyle = 'rgba(255,255,255,0.055)'; c.fill();
      tx(c, title, SP + 16, y + 34, 16, 700, COL.text);
      tx(c, clipText(c, desc, 12.5, 400, VW - SP * 2 - 70), SP + 16, y + 57, 12.5, 400, COL.dim);
      icon(c, 'chevronRight', VW - SP - 22, y + 45, 18, COL.faint);
      hit('noop', SP, y, VW - SP * 2, 89.9, title);
      y += 89.9;
    }
    return y + 24;
  }

  /* ------------------------------------------------------------ search */
  function drawSearch(c) {
    tx(c, 'Ricerca', SP, 150, 28, 800, COL.text);
    const y = 160;
    /* campo di ricerca in cima alla sezione */
    rr(c, SP, y + 6, VW - SP * 2, 46, 12);
    c.fillStyle = COL.surface; c.fill();
    icon(c, 'search', SP + 22, y + 29, 19, COL.dim);
    if (App.search) tx(c, clipText(c, App.search, 15, 500, VW - 140), SP + 42, y + 35, 15, 500, '#fff');
    else tx(c, 'Canzoni, album o artisti', SP + 42, y + 35, 15, 500, COL.faint);
    hit('focus', SP, y + 2, VW - SP * 2 - 44, 54);
    icon(c, 'mic', VW - SP - 20, y + 29, 20, COL.dim);

    const qq = App.search.trim().toLowerCase();
    if (qq) {
      let yy = y + 64;
      const res = TRACKS.filter(t => (t.title + ' ' + t.artist + ' ' + t.album).toLowerCase().includes(qq));
      if (!res.length) {
        tx(c, 'Nessun risultato per \u201c' + App.search + '\u201d', SP, yy + 26, 14, 500, COL.dim);
        return yy + 80;
      }
      for (const tr of res) yy = trackRow(c, yy, tr, { like: true });
      return yy + 10;
    }

    tx(c, 'Nuovi album e singoli', SP, y + 90, 24, 800, COL.text);
    let cy = 224;
    const slot = M.card, coverW = slot - 6, coverH = 140;
    const items = ALBUMS.concat(ALBUMS).slice(0, 6);
    items.forEach((it, i) => {
      const col = i % 3, row = Math.floor(i / 3);
      const x = SP + col * slot, yy = cy + row * 171.4;
      artwork(c, x, yy, coverW, coverH, 3, Object.assign({ kind: 'album' }, it));
      tx(c, clipText(c, it.title, 13, 700, coverW), x, yy + coverH + 18, 13, 700, COL.text);
      tx(c, it.artist, x, yy + coverH + 33, 11.5, 400, COL.dim);
      hit('play', x, yy, coverW, coverH + 30, TRACKS.find(t => t.id === it.tracks[0]));
    });
    return 224 + 2 * 171.4 + 10;
  }

  /* ------------------------------------------------------------ player */
  const fmt = (s) => {
    s = Math.max(0, Math.floor(s || 0));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  };
  const cur = () => App.queue[App.qi] || TRACKS[0];

  function drawPlayer(c) {
    const tr = cur();
    const H = VH;

    const artH = Math.min(VH * 0.66, VW * 1.1);
    coverArt(c, 0, 0, VW, artH, 0, tr.hue, tr.hue + 2);
    const fade = c.createLinearGradient(0, artH * 0.35, 0, artH);
    fade.addColorStop(0, hsl(tr.hue + 20, 45, 12, 0));
    fade.addColorStop(0.6, hsl(tr.hue + 20, 42, 12, 0.85));
    fade.addColorStop(1, hsl(tr.hue + 24, 40, 10, 1));
    c.fillStyle = fade; c.fillRect(0, 0, VW, artH);
    c.fillStyle = hsl(tr.hue + 24, 40, 10, 1);
    c.fillRect(0, artH - 1, VW, H - artH + 1);

    /* maniglia + chiudi (y 54..98, centrata) */
    rr(c, VW / 2 - 18, 70, 36, 4, 2);
    c.fillStyle = 'rgba(255,255,255,0.32)'; c.fill();
    icon(c, 'chevronDown', VW / 2, 90, 22, 'rgba(255,255,255,0.75)');
    hit('go', VW / 2 - 60, 48, 120, 56, 'back');

    /* titolo / artista (blocco 478..572) */
    tx(c, clipText(c, tr.title, 25, 800, VW - SP * 2 - 130), SP, 505, 25, 800, '#fff');
    tx(c, clipText(c, tr.artist + ' \u00b7 ' + tr.album, 13.5, 400, VW - SP - 240), SP, 549, 13.5, 400, 'rgba(255,255,255,0.7)');
    icon(c, 'sparkle', 262, 546, 24, '#fff');
    icon(c, 'star', 312, 546, 24, App.likes.has(tr.id) ? ACCENT : '#fff');
    icon(c, 'more', 360, 546, 22, '#fff');
    hit('like', 290, 516, 44, 52, tr.id);
    hit('noop', 338, 516, 44, 52);

    /* avanzamento (~611..630) */
    const pos = Audio_.position(), dur = Audio_.duration();
    const p01 = Math.max(0, Math.min(1, pos / dur));
    const sw = VW - SP * 2;
    rr(c, SP, 616, sw, 4, 2); c.fillStyle = 'rgba(255,255,255,0.26)'; c.fill();
    rr(c, SP, 616, Math.max(4, sw * p01), 4, 2); c.fillStyle = '#fff'; c.fill();
    hit('seek', SP - 12, 600, sw + 24, 40);
    tx(c, fmt(pos), SP, 638, 11.5, 500, 'rgba(255,255,255,0.7)');
    tx(c, fmt(dur - pos), VW - SP, 638, 11.5, 500, 'rgba(255,255,255,0.7)', 'right');
    tx(c, 'Opus \u00b7 High', VW / 2, 638, 11.5, 500, 'rgba(255,255,255,0.55)', 'center');

    /* trasporto (prev 182..230, play 263..311, next 329..377 a y 687..735) */
    icon(c, 'skipPrev', 206, 711, 34, '#fff');
    hit('prev', 182, 687, 48, 48);
    icon(c, Audio_.playing ? 'pause' : 'play', 287, 711, 36, '#fff');
    hit('audioToggle', 263, 687, 48, 48);
    icon(c, 'skipNext', 353, 711, 34, '#fff');
    hit('next', 329, 687, 48, 48);

    /* volume */
    icon(c, 'volume', 22, 806, 18, 'rgba(255,255,255,0.45)');
    rr(c, 44, 804, VW - 88, 3, 1.5);
    c.fillStyle = 'rgba(255,255,255,0.28)'; c.fill();
    rr(c, 44, 804, (VW - 88) * Audio_.getVolume(), 3, 1.5);
    c.fillStyle = 'rgba(255,255,255,0.85)'; c.fill();
    hit('volume', 44, 790, VW - 88, 32);
    c.save(); c.translate(VW - 22, 806); c.scale(-1, 1);
    icon(c, 'volume', 0, 0, 18, 'rgba(255,255,255,0.45)');
    c.restore();

    /* riga inferiore: 69..109 / 186..226 / 303..343 a y 851..891 */
    icon(c, 'comment', 89, 871, 22, 'rgba(255,255,255,0.6)');
    icon(c, 'radio', 206, 871, 22, 'rgba(255,255,255,0.6)');
    icon(c, 'queue', 323, 871, 22, 'rgba(255,255,255,0.6)');
    c.beginPath(); c.arc(VW - 30, 871, 15, 0, Math.PI * 2);
    c.fillStyle = 'rgba(255,255,255,0.16)'; c.fill();
    icon(c, 'infinity', VW - 30, 871, 15, 'rgba(255,255,255,0.85)');

    const has = Audio_.spectrum(spectrum);
    const bars = 30, bw = (VW * 0.46) / bars;
    for (let i = 0; i < bars; i++) {
      const v = has ? spectrum[i + 2] / 255 : 0.1;
      const hh = Math.max(1.5, v * 22);
      rr(c, VW * 0.27 + i * bw, 820 - hh, Math.max(1.4, bw - 1.6), hh, 1);
      c.fillStyle = i % 4 === 0 ? ACCENT : 'rgba(255,255,255,0.35)'; c.fill();
    }
    return 900;
  }

  function drawBackdrop(c) {
    c.fillStyle = '#000000';
    c.fillRect(0, 0, VW, VH);
  }

  /* --------------------------------------------------------------- draw */
  function draw() {
    const c = g;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, Glass.bgCanvas.width, Glass.bgCanvas.height);
    c.setTransform(DPR * S, 0, 0, DPR * S, DPR * APPX, 0);
    hits = [];
    drawBackdrop(c);

    if (App.view === 'player') { contentH = drawPlayer(c); return; }

    const sc = App.scroll[App.view] || 0;
    c.save();
    c.translate(0, -sc);
    let end = 0;
    if (App.view === 'home') end = drawHome(c);
    else if (App.view === 'library') end = drawLibrary(c);
    else if (App.view === 'settings') end = drawSettings(c);
    else end = drawSearch(c);
    c.restore();
    contentH = end;

    if (sc > 1) {
      const grd = c.createLinearGradient(0, 0, 0, 96);
      grd.addColorStop(0, 'rgba(0,0,0,0.98)');
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = grd; c.fillRect(0, 0, VW, 96);
    }

    if (App.view === 'home') {
      drawAvatar(c, M.avatar[0], M.avatar[1], M.avatar[2]);
    } else if (App.view === 'library') {
      /* titolo incluso nel contenuto */
    } else if (App.view === 'settings') {
      /* titolo incluso nel contenuto */
    } else if (App.view === 'search') {
      /* titolo incluso nel contenuto */
    }
  }

  /* ---------------------------------------------------- barra + mini */
  function drawOverlay(c, box) {
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, c.canvas.width, c.canvas.height);
    c.setTransform(DPR * S, 0, 0, DPR * S, DPR * APPX, 0);

    if (App.view === 'player') return;

    const tr = cur();

    /* mini player: 14.9..396.6 x 771.8..825.5 */
    const [mx, my, mw, mh] = box.mini;
    artwork(c, mx + 8, my + 7, mh - 14, mh - 14, 3, tr);
    tx(c, clipText(c, tr.title, 15, 700, mx + mw - 200), mx + 60, my + mh / 2 - 3, 15, 700, '#fff');
    tx(c, clipText(c, tr.artist, 12.5, 400, mx + mw - 200), mx + 60, my + mh / 2 + 15, 12.5, 400, 'rgba(235,235,245,0.66)');

    const cy = my + mh / 2;
    icon(c, Audio_.playing ? 'pause' : 'play', 309, cy, 26, '#fff');
    hit('audioToggle', 285.3, cy - 26, 48, 52);
    icon(c, 'next', 357, cy, 24, '#fff');
    hit('next', 333.3, cy - 26, 48, 52);
    hit('open', mx, my, 270 - mx, mh, 'player');

    /* barra: tre tab da 100.5 a partire da 19, capsula blu sulla attiva */
    const labels = ['Pagina principale', 'Biblioteca', 'Impostazioni'];
    for (let i = 0; i < 3; i++) {
      const cx2 = 19 + 100.6 * (i + 0.5);
      const sel = App.tab === i;
      const col = sel ? ACCENT : '#ffffff';
      icon(c, ['home', 'bookmark', 'settings'][i], cx2, 855, 22, col);
      c.font = `${sel ? 600 : 500} 11px ${FONT}`;
      c.fillStyle = col;
      c.textAlign = 'center';
      c.fillText(labels[i], cx2, 889);
      c.textAlign = 'left';
    }
    hit('nav', box.bar[0], box.bar[1], box.bar[2], box.bar[3]);

    /* cerchio ricerca: 332.6..396.6 */
    icon(c, 'search', 364.6, 863.2, 26, App.view === 'search' ? ACCENT : '#fff');
    hit('go', 332.6, 831.2, 64, 64, 'search');
  }

  return {
    draw, drawOverlay, hits: () => hits, contentH: () => contentH,
    icon, artwork, fmt, measure, M
  };
})();
