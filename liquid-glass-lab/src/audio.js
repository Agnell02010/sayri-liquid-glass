/* ------------------------------------------------------------------ audio
   Motore di riproduzione reale: sintesi procedurale Web Audio.
   Ogni brano ha tonalità, tempo e giro armonico propri, quindi suona
   diverso e la posizione/seek/durata sono reali. Nessun file esterno. */

const Audio_ = (() => {
  let ctx = null, master = null, comp = null, analyser = null, verb = null, verbGain = null;
  let noise = null;
  let trackIdx = 0, playing = false, offset = 0, baseTime = 0, volume = 0.85;
  let timer = null, nextStep = 0, nextTime = 0, active = [];
  let onEnd = null;

  const stepDur = () => 60 / TRACKS[trackIdx].bpm / 2;   /* ottavi */
  const MINOR = [0, 2, 3, 5, 7, 8, 10];

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC();
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.knee.value = 12; comp.ratio.value = 5;
    comp.attack.value = 0.004; comp.release.value = 0.22;
    master = ctx.createGain(); master.gain.value = volume;
    analyser = ctx.createAnalyser(); analyser.fftSize = 512; analyser.smoothingTimeConstant = 0.72;
    /* riverbero a convoluzione con impulsione sintetica */
    verb = ctx.createConvolver();
    const len = Math.floor(ctx.sampleRate * 2.4);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
    }
    verb.buffer = buf;
    verbGain = ctx.createGain(); verbGain.gain.value = 0.34;
    master.connect(comp); comp.connect(analyser); analyser.connect(ctx.destination);
    verb.connect(verbGain); verbGain.connect(comp);
    /* rumore per charleston e rullante */
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const nd = noise.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    return ctx;
  }

  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

  function env(node, t, a, d, peak, sus) {
    const g = node.gain;
    g.cancelScheduledValues(t);
    g.setValueAtTime(0.0001, t);
    g.linearRampToValueAtTime(peak, t + a);
    g.exponentialRampToValueAtTime(Math.max(0.0001, sus), t + a + d);
    return node;
  }
  function out(node, pan, wet) {
    let n = node;
    if (pan) { const p = ctx.createStereoPanner(); p.pan.value = pan; n.connect(p); n = p; }
    n.connect(master);
    if (wet) { const s = ctx.createGain(); s.gain.value = wet; n.connect(s); s.connect(verb); }
    return n;
  }
  function now() { return ctx ? ctx.currentTime : 0; }

  /* ------------------------------------------------------------- voci */
  function kick(t, vel) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(46, t + 0.11);
    env(g, t, 0.002, 0.24, vel, 0.0001);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + 0.3);
  }
  function snare(t, vel) {
    const s = ctx.createBufferSource(); s.buffer = noise;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = 0.7;
    const g = ctx.createGain(); env(g, t, 0.001, 0.16, vel * 0.5, 0.0001);
    s.connect(f); f.connect(g); out(g, 0.05, 0.28);
    s.start(t); s.stop(t + 0.2);
    const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = 190;
    const g2 = ctx.createGain(); env(g2, t, 0.001, 0.09, vel * 0.16, 0.0001);
    o.connect(g2); g2.connect(master); o.start(t); o.stop(t + 0.15);
  }
  function hat(t, vel, open) {
    const s = ctx.createBufferSource(); s.buffer = noise;
    const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7200;
    const g = ctx.createGain(); env(g, t, 0.001, open ? 0.22 : 0.045, vel * 0.14, 0.0001);
    s.connect(f); f.connect(g); out(g, -0.22, 0.1);
    s.start(t); s.stop(t + 0.3);
  }
  function bass(t, midi, dur, vel) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = 'triangle'; o.frequency.value = mtof(midi);
    o2.type = 'sine'; o2.frequency.value = mtof(midi - 12);
    f.type = 'lowpass'; f.frequency.value = 340; f.Q.value = 1.1;
    env(g, t, 0.008, dur * 0.55, vel, 0.0001);
    o.connect(f); o2.connect(f); f.connect(g); g.connect(master);
    o.start(t); o2.start(t); o.stop(t + dur + 0.1); o2.stop(t + dur + 0.1);
  }
  function pad(t, midis, dur, vel, hue) {
    midis.forEach((m, i) => {
      for (let k = 0; k < 2; k++) {
        const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
        o.type = k ? 'sawtooth' : 'triangle';
        o.frequency.value = mtof(m) * (k ? 1.003 : 0.997);
        f.type = 'lowpass'; f.frequency.value = 900 + hue * 1.4; f.Q.value = 0.6;
        const gg = g.gain;
        gg.setValueAtTime(0.0001, t);
        gg.linearRampToValueAtTime(vel, t + dur * 0.35);
        gg.exponentialRampToValueAtTime(0.0001, t + dur * 1.05);
        o.connect(f); f.connect(g); out(g, (i - 1) * 0.45, 0.5);
        o.start(t); o.stop(t + dur * 1.1);
      }
    });
  }
  function pluck(t, midi, vel, pan) {
    const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = 'square'; o.frequency.value = mtof(midi);
    f.type = 'lowpass'; f.frequency.setValueAtTime(3200, t);
    f.frequency.exponentialRampToValueAtTime(700, t + 0.24);
    f.Q.value = 3;
    env(g, t, 0.004, 0.3, vel, 0.0001);
    o.connect(f); f.connect(g); out(g, pan, 0.42);
    o.start(t); o.stop(t + 0.4);
  }

  /* --------------------------------------------------------- partitura */
  function chordAt(prog, bar) {
    const tr = TRACKS[trackIdx];
    const deg = prog[bar % prog.length];
    const root = tr.root + deg;
    const third = deg === 2 || deg === 5 || deg === 3 ? 3 : 4;
    return [root, root + third, root + 7, root + 12];
  }

  function playStep(i, t) {
    const tr = TRACKS[trackIdx];
    const bar = Math.floor(i / 8) % tr.prog.length;
    const s = i % 8;
    const ch = chordAt(tr.prog, bar);
    const seed = (tr.root * 7 + tr.bpm + i * 13) % 97;

    if (s === 0) {
      pad(t, [ch[0], ch[1], ch[2]], stepDur() * 8, 0.055, tr.hue);
      const notes = [];
      for (let k = 0; k < 4; k++) {
        const cand = MINOR[(seed + k * 3) % 7] + tr.root + 12;
        notes.push(cand);
      }
      notes.forEach((n, k) => pluck(t + k * stepDur() * 2, n, 0.055, k % 2 ? 0.35 : -0.35));
    }
    if (s === 0 || s === 3 || s === 6) bass(t, ch[0] - 12, stepDur() * (s === 6 ? 1.8 : 1.4), s === 0 ? 0.26 : 0.18);
    if (s === 0 || s === 6) kick(t, 0.9);
    if (s === 3 && (i / 8) % 2 === 1) kick(t, 0.55);
    if (s === 4 || s === 7) snare(t, 0.75);
    if (s % 2 === 1) hat(t, s === 7 ? 0.5 : 0.32, s === 3);
    if (s === 5 && seed % 3 === 0) pluck(t, ch[2] + 12, 0.05, 0.3);
  }

  function scheduler() {
    const look = 0.28;
    while (nextTime < now() + look) {
      const tr = TRACKS[trackIdx];
      const pos = (nextTime - baseTime);
      if (pos > tr.dur) { stopVoices(); playing = false; offset = 0; if (onEnd) onEnd(); return; }
      if (nextTime >= now() - 0.02) playStep(nextStep, nextTime);
      nextStep++;
      nextTime += stepDur();
    }
  }
  function stopVoices() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  function start() {
    ensure();
    if (ctx.state === 'suspended') ctx.resume();
    playing = true;
    /* baseTime = istante del contesto in cui la posizione vale 0 */
    baseTime = now() - offset;
    nextStep = Math.max(0, Math.floor(offset / stepDur()));
    nextTime = baseTime + nextStep * stepDur();
    stopVoices();
    timer = setInterval(scheduler, 45);
    scheduler();
  }

  return {
    get playing() { return playing; },
    get index() { return trackIdx; },
    get ctx() { return ctx; },
    get analyser() { return analyser; },
    set onEnd(fn) { onEnd = fn; },
    ready() { ensure(); return ctx.state; },

    load(i, autoplay) {
      trackIdx = (i + TRACKS.length) % TRACKS.length;
      offset = 0; baseTime = now();
      if (playing) { stopVoices(); playing = false; }
      if (autoplay !== false) this.play();
      return TRACKS[trackIdx];
    },
    play() { if (!playing) start(); },
    pause() {
      if (!playing) return;
      offset = Math.min(this.position(), TRACKS[trackIdx].dur);
      playing = false; stopVoices();
    },
    toggle() { playing ? this.pause() : this.play(); return playing; },
    seek(sec) {
      const d = TRACKS[trackIdx].dur;
      offset = Math.max(0, Math.min(d - 0.4, sec));
      if (playing) { stopVoices(); playing = false; start(); }
    },
    next() { this.load(trackIdx + 1, true); },
    prev() { this.seek(0); },
    position() {
      if (!playing) return Math.max(0, Math.min(TRACKS[trackIdx].dur, offset));
      return Math.max(0, Math.min(TRACKS[trackIdx].dur, now() - baseTime));
    },
    duration() { return TRACKS[trackIdx].dur; },
    setVolume(v) { volume = Math.max(0, Math.min(1, v)); if (master) master.gain.value = volume; },
    getVolume() { return volume; },
    spectrum(buf) {
      if (!analyser) return false;
      analyser.getByteFrequencyData(buf);
      return true;
    }
  };
})();
