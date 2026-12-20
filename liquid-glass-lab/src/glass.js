/* ---------------------------------------------------------------- viewport
   L'app è disegnata su una griglia logica di 411.4 dp (larghezza misurata sul
   telefono con `wm size` 1080px / density 420). Su desktop la colonna resta
   centrata, così il confronto 1:1 col telefono è possibile. */
let VW = 411.4, VH = 911, S = 1, DPR = Math.min(window.devicePixelRatio || 1, 3), APPX = 0;
const px = (v) => APPX + v * S;
const dp = (v) => (v - APPX) / S;

/* ------------------------------------------------------------------- glass
   Pipeline identica a quella già verificata: pass geometria in una texture
   (normale + spessore + copertura), poi lo shader XAPK verbatim campiona il
   fondale e rifrange. La copia a schermo avviene con blitFramebuffer. */

const Glass = (() => {
  const errors = [];
  const RENDER_FRAG = `__RENDER_FRAG__`;

  const GEOM_FRAG = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec4 uCap;
uniform float uCapR;
uniform float uRadius;
uniform float uThickness;
uniform float uEdgeAA;
uniform float uKind;
in highp vec2 _fragCoord;
layout(location = 0) out highp vec4 fragColor;

float sdRR(vec2 p, vec2 h, float r) {
  vec2 q = abs(p) - h + vec2(r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
float sdCap(vec2 p) {
  vec2 pa = p - uCap.xy;
  vec2 ba = uCap.zw - uCap.xy;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h) - uCapR;
}
float field(vec2 p) {
  return uKind > 0.5 ? sdCap(p + uSize * 0.5) : sdRR(p, uSize * 0.5 - vec2(1.0), uRadius);
}
void main() {
  vec2 pc = _fragCoord - uSize * 0.5;
  float d = field(pc);
  vec2 g = vec2(field(pc + vec2(1.0, 0.0)) - d, field(pc + vec2(0.0, 1.0)) - d);
  vec2 nxy = normalize(g + vec2(1e-5));
  float hn = clamp((uThickness + d) / max(uThickness, 1e-3), 0.0, 1.0);
  vec3 n = normalize(vec3(nxy * hn, sqrt(max(0.0, 1.0 - hn * hn))));
  float cov = smoothstep(uEdgeAA * 0.5, -uEdgeAA * 0.5, d);
  if (_fragCoord.x < 1.0 || _fragCoord.y < 1.0 ||
      _fragCoord.x > uSize.x - 1.0 || _fragCoord.y > uSize.y - 1.0) cov = 0.0;
  float h = uThickness > 0.0 ? clamp(clamp(-d, 0.0, uThickness) / uThickness, 0.0, 1.0) : 0.0;
  fragColor = vec4(clamp(n.xy * 0.5 + 0.5, 0.0, 1.0), h, cov);
}`;

  const VS_GLASS = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec4 uRect;
out highp vec2 _fragCoord;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 px = uRect.xy + c * uRect.zw;
  _fragCoord = px;
  gl_Position = vec4(px.x / uSize.x * 2.0 - 1.0, 1.0 - px.y / uSize.y * 2.0, 0.0, 1.0);
}`;

  const VS_GEOM = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec4 uRect;
out highp vec2 _fragCoord;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 px = uRect.xy + c * uRect.zw;
  _fragCoord = px;
  gl_Position = vec4(px.x / uSize.x * 2.0 - 1.0, px.y / uSize.y * 2.0 - 1.0, 0.0, 1.0);
}`;

  const bgCanvas = document.getElementById('bg');
  const can = document.getElementById('gl');
  /* preserveDrawingBuffer: permette di catturare il canvas (screenshot/debug) */
  const gl = can.getContext('webgl2', {
    alpha: true, antialias: false, premultipliedAlpha: true, depth: false, preserveDrawingBuffer: true
  });

  function shader(type, src, tag) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      errors.push(tag + ': ' + (gl.getShaderInfoLog(s) || '').slice(0, 400));
      return null;
    }
    return s;
  }
  function build(vs, fs, tag) {
    const v = shader(gl.VERTEX_SHADER, vs, tag + '.vert');
    const f = shader(gl.FRAGMENT_SHADER, fs, tag + '.frag');
    if (!v || !f) return null;
    const p = gl.createProgram();
    gl.attachShader(p, v); gl.attachShader(p, f); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      errors.push(tag + ': ' + (gl.getProgramInfoLog(p) || '').slice(0, 400));
      return null;
    }
    const u = {};
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i); u[info.name] = gl.getUniformLocation(p, info.name); }
    return { p, u };
  }

  const glassProg = build(VS_GLASS, RENDER_FRAG, 'liquid_glass_render');
  const geomProg = build(VS_GEOM, GEOM_FRAG, 'geom');
  const vao = gl.createVertexArray();

  const capTex = gl.createTexture();
  const outTex = gl.createTexture();
  const outFbo = gl.createFramebuffer();
  const geomFbo = gl.createFramebuffer();
  const geoms = new Map();   /* key -> { tex, w, h } */

  function texSetup(t) {
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  function texSize(t, w, h) {
    texSetup(t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  }
  texSetup(capTex);

  function resize() {
    const cw = window.innerWidth, chh = window.innerHeight;
    S = Math.max(0.5, Math.min(cw / 411.4, chh / 860));
    APPX = Math.max(0, (cw - 411.4 * S) / 2);
    VW = 411.4;
    VH = chh / S;
    DPR = Math.min(window.devicePixelRatio || 1, 3);
    const w = Math.round(cw * DPR), h = Math.round(chh * DPR);
    const fg = document.getElementById('fg');
    for (const c of [bgCanvas, fg, can]) { c.width = w; c.height = h; }
    texSetup(capTex);
    gl.bindFramebuffer(gl.FRAMEBUFFER, outFbo);
    texSize(outTex, w, h);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, outTex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    geoms.clear();
  }

  function drawGeom(key, rect, opt) {
    const w = Math.max(2, Math.round(rect[2] * DPR)), h = Math.max(2, Math.round(rect[3] * DPR));
    let g = geoms.get(key);
    if (!g) { g = { tex: gl.createTexture(), w: 0, h: 0 }; texSetup(g.tex); geoms.set(key, g); }
    if (g.w !== w || g.h !== h) { g.w = w; g.h = h; texSize(g.tex, w, h); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, geomFbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, g.tex, 0);
    gl.viewport(0, 0, w, h);
    gl.useProgram(geomProg.p);
    gl.uniform2f(geomProg.u.uSize, w, h);
    gl.uniform4f(geomProg.u.uRect, 0, 0, w, h);
    gl.uniform1f(geomProg.u.uKind, opt.kind || 0);
    gl.uniform1f(geomProg.u.uRadius, (opt.radius || 0) * DPR);
    gl.uniform1f(geomProg.u.uThickness, Math.max(2, (opt.thickness || 20) * DPR));
    gl.uniform1f(geomProg.u.uEdgeAA, Math.max(1, DPR));
    if (opt.kind === 1) {
      const r = (opt.capR || rect[3] / 2) * DPR;
      gl.uniform4f(geomProg.u.uCap, r, h / 2, w - r, h / 2);
      gl.uniform1f(geomProg.u.uCapR, r);
    } else {
      gl.uniform4f(geomProg.u.uCap, 0, 0, 0, 0);
      gl.uniform1f(geomProg.u.uCapR, 0);
    }
    gl.bindVertexArray(vao);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function drawGlass(rect, key, opt) {
    const u = glassProg.u, g = geoms.get(key);
    gl.useProgram(glassProg.p);
    gl.viewport(0, 0, can.width, can.height);
    gl.uniform2f(u.uSize, can.width, can.height);
    gl.uniform4f(u.uRect, px(rect[0]) * DPR, rect[1] * S * DPR, rect[2] * S * DPR, rect[3] * S * DPR);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, capTex);
    gl.uniform1i(u.uBackgroundTexture, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, g.tex);
    gl.uniform1i(u.uGeometryTexture, 1);
    gl.uniform4f(u.uBackgroundFallback, 0, 0, 0, 0);
    gl.uniform2f(u.uCaptureOffset, 0, 0);
    gl.uniform2f(u.uGeometryOffset, px(rect[0]) * DPR, rect[1] * S * DPR);
    gl.uniform2f(u.uGeometrySize, g.w, g.h);
    gl.uniform4f(u.uFrost, opt.frost, 0.0, 5.0 * DPR, 1.0);
    gl.uniform4f(u.uOpticalProps, 1.2, 0.01, 20.0 * DPR, 1.0);
    gl.uniform1f(u.uLensModel, opt.lens ? 1 : 0);
    gl.uniform4f(u.uEdgeConfig, 0.0, 1.0, DPR / 3.0, 0.0);
    const rim = opt.rim || [0.5, 0.5, 0.035];
    gl.uniform3f(u.uRimConfig, rim[0], rim[1], rim[2]);
    gl.uniform3f(u.uLightConfig, 0.5, 0.0, 1.5);
    const col = opt.col || [0.115, 0.115, 0.125];
    gl.uniform4f(u.uGlassColor, col[0], col[1], col[2], opt.tint);
    gl.uniform1f(u.uBodyMode, 0);
    gl.uniform1f(u.uWhiten, 0.0);
    gl.uniform1f(u.uWhitenGated, 1);
    gl.uniform1f(u.uBodyShade, 0.0);
    gl.uniform2f(u.uLightDirection, 0.0, -1.0);
    gl.uniform1f(u.uTouchIntensity, opt.touch || 0);
    gl.uniform2f(u.uTouchPosition, (Touch.x) * DPR, (Touch.y) * DPR);
    gl.uniform1f(u.uPinchStrength, opt.pinch || 0);
    gl.uniform1f(u.uPlatformViewMode, 0);
    gl.bindVertexArray(vao);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  /* items: [{ key, rect, geom:{...}, opt:{...} }] */
  function render(items) {
    if (!glassProg || !geomProg) return;

    gl.bindTexture(gl.TEXTURE_2D, capTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bgCanvas);

    gl.bindFramebuffer(gl.FRAMEBUFFER, outFbo);
    gl.viewport(0, 0, can.width, can.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    for (const it of items) drawGeom(it.key, it.rect, it.geom || {});

    /* drawGeom lascia agganciato geomFbo: torniamo su outFbo prima del vetro */
    gl.bindFramebuffer(gl.FRAMEBUFFER, outFbo);
    gl.viewport(0, 0, can.width, can.height);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    for (const it of items) drawGlass(it.rect, it.key, it.opt);
    gl.disable(gl.BLEND);

    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, outFbo);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null);
    gl.blitFramebuffer(0, 0, can.width, can.height, 0, 0, can.width, can.height, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  return {
    errors, gl, can, bgCanvas, resize, render,
    get ready() { return !!glassProg && !!geomProg; },
    probeTex(tex, x, y) {
      const fb = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      const st = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
      const px = new Uint8Array(4);
      gl.readPixels(Math.round(x), Math.round(y), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      return { complete: st === gl.FRAMEBUFFER_COMPLETE, v: Array.from(px).join('/') };
    },
    probe(x, y) {
      const fb = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, outTex, 0);
      const px = new Uint8Array(4);
      gl.readPixels(Math.round(x * DPR), Math.round(can.height - y * DPR), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      return Array.from(px).join('/');
    },
    outTex, capTex, outFbo, geomFbo, geoms
  };
})();

const Touch = { x: 0, y: 0 };
