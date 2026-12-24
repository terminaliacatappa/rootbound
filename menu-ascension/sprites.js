/* Sprites for the Ketapang ascension menu (mockup).
   makeLiving: the living Apotheotic Ketapang, turned by yaw, plus a soft glow mask.
   makeHusk:   a dead Apotheotic Ketapang: most leaves gone, the rest dry, bleached
               to ash; some are split halves (the Ketapang splits in two when it dies).
   Works in a page, a worker (OffscreenCanvas) or Node, given make(w, h). */
(function (root) {
'use strict';
const KETA = root.KETA || (typeof require !== 'undefined' && require('./ketapang_real.js'));
const yawScene = root.yawScene || (typeof require !== 'undefined' && require('./xform.js'));
function rng(seed) { let a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }


/* box blur of a small canvas, alpha and colour together */
function blurAlpha(cv, rad) {
  const w = cv.width, h = cv.height, c = cv.getContext('2d'), img = c.getImageData(0, 0, w, h), d = img.data, t = new Float32Array(w * h * 4);
  for (let pass = 0; pass < 2; pass++) {
    const src = pass ? t : d, dst = pass ? d : t;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let r = 0, g = 0, b = 0, a = 0, n = 0;
      for (let k = -rad; k <= rad; k++) { const xx = pass ? x : x + k, yy = pass ? y + k : y; if (xx < 0 || yy < 0 || xx >= w || yy >= h) { n++; continue; } const i = (yy * w + xx) * 4; r += src[i]; g += src[i + 1]; b += src[i + 2]; a += src[i + 3]; n++; }
      const o = (y * w + x) * 4; dst[o] = r / n; dst[o + 1] = g / n; dst[o + 2] = b / n; dst[o + 3] = a / n;
    }
  }
  c.putImageData(img, 0, 0);
}
/* a thin white edge around the painted shape, brightest toward the light above */
function rim(cv, make, k, oy) {
  const w = cv.width, h = cv.height, d = cv.getContext('2d').getImageData(0, 0, w, h).data;
  const out = make(w, h), oc = out.getContext('2d'), img = oc.createImageData(w, h), o = img.data;
  const A = (x, y) => (x < 0 || y < 0 || x >= w || y >= h) ? 0 : d[(y * w + x) * 4 + 3];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const a = A(x, y); if (a < 40) continue;
    const m = Math.min(A(x - k, y - k), A(x, y - k), A(x + k, y - k), A(x - k, y), A(x + k, y)) / 255;
    const e = (1 - m) * a / 255; if (e < .05) continue;
    const i = (y * w + x) * 4, top = y < oy ? 1 - y / oy * .45 : Math.max(0, 1 - (y - oy) / (k * 4)) * .3;
    o[i] = 240; o[i + 1] = 246; o[i + 2] = 255; o[i + 3] = 255 * e * top;
  }
  oc.putImageData(img, 0, 0); return out;
}

/* trim to painted pixels so sprites stay small; returns {canvas, ox, oy} with the
   same anchor (trunk base) in the trimmed canvas */
function trim(r, make) {
  const cv = r.canvas, w = cv.width, h = cv.height, d = cv.getContext('2d').getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (d[(y * w + x) * 4 + 3] > 6) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < 0) return r;
  x0 = Math.max(0, x0 - 3); y0 = Math.max(0, y0 - 3); x1 = Math.min(w - 1, x1 + 3); y1 = Math.min(h - 1, y1 + 3);
  const out = make(x1 - x0 + 1, y1 - y0 + 1); out.getContext('2d').drawImage(cv, -x0, -y0);
  return { canvas: out, ox: r.ox - x0, oy: r.oy - y0 };
}

function makeLiving(p, make) {
  const r = trim(KETA.render({ S: p.S, variant: p.variant || 0, seed: p.seed || 11, roots: true, paper: false, pad: 24, xform: yawScene(p.yaw || 0), makeCanvas: make }), make);
  const out = { canvas: r.canvas, ox: r.ox, oy: r.oy, w: r.canvas.width, h: r.canvas.height };
  out.rim = rim(r.canvas, make, Math.max(2, Math.round(p.S * .7)), r.oy);
  if (p.glow) { // small white silhouette, drawn big and soft as the tree's own light
    const k = 10, gw = Math.max(8, Math.ceil(out.w / k)), gh = Math.max(8, Math.ceil(out.h / k));
    const g = make(gw, gh), c = g.getContext('2d');
    c.drawImage(r.canvas, 0, 0, gw, gh);
    c.globalCompositeOperation = 'source-in'; c.fillStyle = '#fff'; c.fillRect(0, 0, gw, gh);
    blurAlpha(g, 3); blurAlpha(g, 3);
    out.glow = g;
  }
  return out;
}

/* take leaves (and fruit) away: a dead tree keeps only a few dry leaves */
function strip(keep, seed, chunks) {
  return (scene) => {
    const R = rng(seed * 97 + 13), holes = [];
    for (let i = 0; i < chunks; i++) holes.push({ x: (R() - .5) * 110, y: 50 + R() * 70, z: (R() - .5) * 110, r: 18 + R() * 22 });
    const inHole = q => holes.some(h => (q.x - h.x) ** 2 + (q.y - h.y) ** 2 + (q.z - h.z) ** 2 < h.r * h.r);
    scene.items = scene.items.filter(it => {
      if (it.t === 'lf') return R() < keep && !inHole(it.base);
      if (it.t === 'fr' || it.t === 'fl') return R() < keep * .5;
      if (it.t === 'fine') return R() < .55;           // fine roots crumble
      if (it.t === 'br' && !it.rt && it.depth >= 2) return !inHole(it.p2) && R() < .8; // twigs snap
      return true;
    });
  };
}

function makeHusk(p, make) {
  const tw = yawScene(p.yaw || 0), st = strip(p.keep, p.seed, p.chunks || 2);
  const r0 = KETA.render({ S: p.S, variant: p.variant || 0, seed: p.seed, dmg: 1, roots: true, paper: false, pad: 24, makeCanvas: make,
    xform: (scene, k) => { st(scene); tw(scene, k); } });
  let r = trim(r0, make);
  const w = r.canvas.width, h = r.canvas.height;
  // split halves: cut along a jagged crack through the trunk
  if (p.split) {
    const c = r.canvas.getContext('2d'), R = rng(p.seed * 5 + 1);
    c.save(); c.globalCompositeOperation = 'destination-in'; c.beginPath();
    const side = p.split > 0 ? w : 0, n = 26;
    c.moveTo(side, 0);
    let jx = 0; for (let i = 0; i <= n; i++) { const y = i / n * h; jx = jx * .5 + (R() - .5) * w * .09; c.lineTo(r.ox + jx + (i % 2 ? w * .018 : -w * .018) + (p.split > 0 ? 2 : -2), y); }
    c.lineTo(side, h); c.closePath(); c.fillStyle = '#000'; c.fill(); c.restore();
  }
  // ash: dark (in shadow) and lit (bleached, cool white) versions
  const src = r.canvas.getContext('2d').getImageData(0, 0, w, h), dark = make(w, h), lit = make(w, h);
  const dd = dark.getContext('2d').createImageData(w, h), ld = lit.getContext('2d').createImageData(w, h);
  const s = src.data, a = dd.data, b = ld.data, R2 = rng(p.seed * 3 + 9);
  for (let i = 0; i < s.length; i += 4) {
    const L = (s[i] * .3 + s[i + 1] * .55 + s[i + 2] * .15) / 255, n = (R2() - .5) * .05;
    const warm = (s[i] - s[i + 2]) / 255 * .12; // a trace of the old wood colour
    a[i] = 255 * Math.min(1, L * .48 + warm + .025 + n); a[i + 1] = 255 * Math.min(1, L * .48 + .03 + n); a[i + 2] = 255 * Math.min(1, L * .56 + .05 + n); a[i + 3] = s[i + 3];
    const l2 = Math.min(1, .3 + L * 1.25 + n);
    b[i] = 255 * Math.min(1, l2 * .95 + warm * .5); b[i + 1] = 255 * Math.min(1, l2 * .97); b[i + 2] = 255 * Math.min(1, l2 * 1.02 + .04); b[i + 3] = s[i + 3];
  }
  dark.getContext('2d').putImageData(dd, 0, 0); lit.getContext('2d').putImageData(ld, 0, 0);
  // small, soft copy for husks that pass close to the camera (out of focus)
  const k = 3, lw = Math.max(4, Math.ceil(w / k)), lh = Math.max(4, Math.ceil(h / k)), low = make(lw, lh);
  low.getContext('2d').drawImage(dark, 0, 0, lw, lh);
  const lowLit = make(lw, lh); lowLit.getContext('2d').drawImage(lit, 0, 0, lw, lh);
  blurAlpha(low, 1); blurAlpha(lowLit, 1);
  // tiny copy for the endless field far away
  const tw2 = Math.max(3, Math.ceil(w / 8)), th2 = Math.max(3, Math.ceil(h / 8)), tiny = make(tw2, th2);
  { const tc = tiny.getContext('2d'); tc.drawImage(dark, 0, 0, tw2, th2); tc.globalCompositeOperation = 'source-atop'; tc.fillStyle = 'rgba(150,158,178,.5)'; tc.fillRect(0, 0, tw2, th2); }
  // a few points where the old white shimmer still clings (crown area)
  const glints = [], R3 = rng(p.seed * 11 + 4), d2 = s;
  for (let tries = 0; glints.length < 4 && tries < 400; tries++) {
    const x = Math.floor(R3() * w), y = Math.floor(R3() * r.oy * .9);
    if (d2[(y * w + x) * 4 + 3] > 200) glints.push({ x, y, ph: R3() * 6.28, sp: .4 + R3() * .9 });
  }
  return { dark, lit, low, lowLit, tiny, ox: r.ox, oy: r.oy, w, h, glints };
}

const SPR = { makeLiving, makeHusk };
if (typeof module !== 'undefined' && module.exports) module.exports = SPR; else root.SPR = SPR;
})(typeof self !== 'undefined' ? self : this);
