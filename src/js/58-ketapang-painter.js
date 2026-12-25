/*§§ =========================================================================
   58. The Ketapang painter (realistic tree renderer)    (src/js/58-ketapang-painter.js)
   KETA/APO: paints the floating Ketapang tree and its effects once into
   canvases (no paper look).
   ========================================================================= §§*/
(function (root) {
'use strict';
const TAU = Math.PI * 2, PHI = 2.39996323;
function rng(seed) { let a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const hsh = x => { const v = Math.sin(x * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
const V = (x, y, z) => ({ x, y, z });
const add = (a, b) => V(a.x + b.x, a.y + b.y, a.z + b.z);
const sub = (a, b) => V(a.x - b.x, a.y - b.y, a.z - b.z);
const sc = (a, s) => V(a.x * s, a.y * s, a.z * s);
const dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
const cross = (a, b) => V(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
const nrm = a => { const l = Math.hypot(a.x, a.y, a.z) || 1; return V(a.x / l, a.y / l, a.z / l); };
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const Y = V(0, 1, 0);
/* camera: side view, tilted a little down so the tiers read as thin layers */
const TILT = .21, CT = Math.cos(TILT), ST = Math.sin(TILT);
const VIEW = V(0, ST, CT);
const LIGHT = nrm(V(-.55, .78, .36));
const HALF = nrm(add(LIGHT, VIEW));
const PX = p => p.x, PY = p => -p.y * CT + p.z * ST;
const DEPTH = p => p.z * CT + p.y * ST;
/* colours are [r,g,b] 0..1 */
const mixc = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const mulc = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const addc = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const css = (c, al = 1) => 'rgba(' + Math.round(clamp(c[0]) * 255) + ',' + Math.round(clamp(c[1]) * 255) + ',' + Math.round(clamp(c[2]) * 255) + ',' + al + ')';
const TOP = [[.13, .31, .10], [.16, .35, .12], [.19, .40, .13], [.14, .33, .15], [.17, .38, .11], [.21, .41, .15]];
const YOUNG = [[.42, .57, .19], [.52, .60, .22], [.36, .52, .17]];
const UNDER = [.47, .55, .33];
const SEN = [[.80, .62, .16], [.80, .40, .12], [.66, .19, .09], [.52, .12, .09], [.74, .30, .11], [.60, .16, .11]];
const DRY = [.70, .55, .28], DEAD = [.50, .36, .20];
const HAZE = [.60, .70, .70];
const BARK_L = [.64, .62, .57], BARK_M = [.42, .39, .35], BARK_D = [.20, .185, .17];
const RT_L = [.72, .61, .48], RT_M = [.50, .40, .30], RT_D = [.27, .21, .16];
const FRUIT = [[.47, .63, .20], [.60, .66, .20], [.78, .66, .18], [.74, .30, .12], [.58, .17, .14], [.40, .14, .18]];

function build(o) {
  const seed = o.seed == null ? 11 : o.seed, v = o.variant || 0;
  const R = rng(seed), RC = rng(seed * 31 + 7); // RC: colours, fruit and flowers, so every form keeps the same tree
  const items = [], ground = [], ros = [];
  const H = 112;
  const tx = y => 1.8 * Math.sin(y / 46 + .5) - 1.8 * Math.sin(.5);
  const tiers = [[31, 60, 5], [44, 59, 5], [57, 55, 5], [69, 49, 4], [80, 41, 4], [90, 31, 4], [99, 19, 3]];
  const tierR = [];
  const redP = v === 2 ? .22 : .045, youngP = v === 2 ? .14 : .05;

  function aoAt(x, z, y, ti) {
    // shade from the tiers above (light comes from the upper left, so shift toward it)
    let occ = 0;
    for (let j = ti + 1; j < tierR.length; j++) {
      const r = Math.hypot(x - tx(tierR[j][0]) + (tierR[j][0] - y) * .35, z - (tierR[j][0] - y) * .18);
      occ = Math.max(occ, (1 - sstep(tierR[j][1] * .5, tierR[j][1] * 1.02, r)) * (1 - (j - ti - 1) * .18));
    }
    const far = clamp(-z / 60);
    const side = 1 + .16 * clamp(-(x - tx(y)) / 60, -1, 1) + .08 * clamp((y - 60) / 45, -1, 1);
    return (1 - .5 * occ) * (1 - .16 * far) * side;
  }

  function rosette(T, d, scale, ti, depth) {
    const N = Math.max(3, Math.round((13 + R() * 5) * scale));
    const aoT = aoAt(T.x, T.z, T.y, ti);
    if (scale > .7) ros.push({ T, d, ti, ao: aoT });
    items.push({ t: 'sh', c: T, r: 12 * scale + 3, z: DEPTH(T) - 2.2, al: .26 * scale + .06 });
    for (let i = 0; i < N; i++) {
      const k = N > 1 ? i / (N - 1) : 0;
      const ph = i * PHI + R() * .5;
      const e = lerp(.78, -.36, Math.pow(k, .8)) + (R() - .5) * .3;
      let a = V(Math.cos(ph) * Math.cos(e), Math.sin(e), Math.sin(ph) * Math.cos(e));
      a = nrm(add(a, sc(d, .32)));
      let b = cross(Y, a); b = Math.hypot(b.x, b.y, b.z) < .05 ? V(1, 0, 0) : nrm(b);
      let n = nrm(cross(a, b)); if (n.y < 0) n = sc(n, -1);
      const rho = (R() - .5) * 1.1, cr = Math.cos(rho), sr = Math.sin(rho);
      const b2 = add(sc(b, cr), sc(n, sr)), n2 = add(sc(n, cr), sc(b, -sr));
      const L = lerp(6, 10.6, k) * (.84 + R() * .32) * (scale < .7 ? .9 : 1);
      const base = add(add(T, sc(d, -k * 1.7)), sc(a, .6));
      const mid = add(base, sc(a, L * .5));
      let col, kind = 0;
      const rp = redP * (k > .6 ? 2.1 : .35);
      const r1 = RC(), r2 = RC(), r3 = RC();
      if (r1 < rp) { col = SEN[Math.floor(r2 * SEN.length)]; kind = 2; }
      else if (k < .3 && r1 < rp + youngP * 3) { col = YOUNG[Math.floor(r2 * 3)]; kind = 1; }
      else col = TOP[Math.floor(r3 * TOP.length)];
      const ao = aoAt(mid.x, mid.z, mid.y, ti) * (1 - .14 * k);
      items.push({ t: 'lf', base, a, b: b2, n: n2, L, W: L * .27, droop: .1 + k * .26, col, kind, ao, z: DEPTH(mid), id: items.length + i * .1 });
    }
  }

  function grow(p, az, pitch, L, w, depth, ti) {
    const h = V(Math.cos(az), 0, Math.sin(az));
    const rise = depth === 0 ? pitch : .2 + depth * .1;
    const end = add(add(p, sc(h, L)), sc(Y, L * rise));
    const side = V(-h.z, 0, h.x), sag = depth === 0 ? .03 + R() * .09 : .02 + R() * .05;
    const ctrl = add(add(add(p, sc(h, L * (.45 + R() * .2))), sc(Y, L * (rise * .2 - sag))), sc(side, (R() - .5) * L * .22));
    const mid = add(sc(add(p, end), .25), sc(ctrl, .5));
    items.push({ t: 'br', depth, p0: p, p1: ctrl, p2: end, w0: w, w1: w * .62, z: DEPTH(mid) - .3, ao: aoAt(mid.x, mid.z, mid.y, ti) });
    const tip = nrm(add(nrm(sub(end, ctrl)), sc(Y, .75)));
    if (depth >= 2) { rosette(end, tip, 1, ti, depth); return; }
    if (depth === 1 && R() < .5) rosette(end, tip, .5, ti, depth);
    const nk = R() < .35 ? 3 : 2, spread = .36 + R() * .22;
    for (let k = 0; k < nk; k++) {
      const da = nk === 2 ? (k ? 1 : -1) * spread : (k - 1) * spread * 1.15;
      grow(add(end, sc(Y, -.25)), az + da + (R() - .5) * .16, 0, L * (.6 + R() * .12), w * .68, depth + 1, ti);
    }
  }

  tiers.forEach(([ty, tr]) => tierR.push([ty + (R() - .5) * 3, tr * (.92 + R() * .16)]));
  tierR.forEach(([ty, tr], ti) => {
    const nb = tiers[ti][2], az0 = ti * PHI + R() * .6;
    for (let b = 0; b < nb; b++) {
      if (ti < 3 && R() < .1) continue; // a lost limb now and then
      const az = az0 + b * TAU / nb + (R() - .5) * .55;
      const s = V(tx(ty) + Math.cos(az) * 1.6, ty, Math.sin(az) * 1.6);
      grow(s, az, .03 + R() * .1, tr * (.42 + R() * .09), .9 + tr * .034, 0, ti);
    }
  });
  // leader: the trunk tip with a last small whorl
  const top = V(tx(H), H, 0);
  for (let b = 0; b < 3; b++) grow(add(top, V(0, -2, 0)), b * TAU / 3 + .4, .3, 5 + R() * 2, .8, 1, tiers.length - 1);
  rosette(top, Y, .9, tiers.length - 1, 2);

  // trunk and buttress roots
  items.push({ t: 'trunk', z: 0, H, tx, float: !!o.roots });
  // buttress roots run mostly sideways and back; one pointing at the camera reads as a tent
  if (!o.roots) [[Math.PI + .15, 1], [-.2, .9], [-Math.PI / 2 - .3, .8], [Math.PI - .7, .55], [.75, .5]].forEach(([az, f]) => {
    az += (R() - .5) * .25;
    items.push({ t: 'root', az, L: (5 + R() * 4) * f + 2, h0: (2 + R() * 1.6) * f + 1, z: -.5 - (Math.sin(az) > 0 ? 0 : .2), tx, float: !!o.roots });
  });

  /* the whole root system, for a floating, intact tree (roots: true).
     Terminalia catappa has a wide-spreading root system that binds sand and a
     buttressed base; laterals run shallow and far, with sinker roots dropping
     from them and a short heart root under the trunk. */
  if (o.roots) {
    const RR = rng(seed * 13 + 5);
    const fine = (e, d, n, depth) => {
      const segs = [];
      for (let i = 0; i < n; i++) {
        let q = e, dir = nrm(add(add(d, V((RR() - .5) * 1.4, -.3 - RR() * .5, (RR() - .5) * 1.4)), V(0, 0, 0)));
        const pts = [q]; const L = 1.2 + RR() * 1.8;
        for (let k = 0; k < 3; k++) { dir = nrm(add(dir, V((RR() - .5) * .8, -.15, (RR() - .5) * .8))); q = add(q, sc(dir, L / 3)); pts.push(q); }
        segs.push(pts);
      }
      items.push({ t: 'fine', segs, z: DEPTH(e) + .1, w: depth > 2 ? .13 : .18 });
    };
    const growRoot = (p, az, pitch, L, w, depth) => {
      const h = V(Math.cos(az), 0, Math.sin(az)), side = V(-h.z, 0, h.x);
      const dir = nrm(add(sc(h, Math.cos(pitch)), sc(Y, Math.sin(pitch))));
      const end = add(add(p, sc(dir, L)), sc(Y, -L * (.02 + RR() * .05)));
      const ctrl = add(add(add(p, sc(dir, L * (.35 + RR() * .3))), sc(side, (RR() - .5) * L * .5)), sc(Y, (RR() - .5) * L * .14));
      const mid = add(sc(add(p, end), .25), sc(ctrl, .5));
      items.push({ t: 'br', rt: 1, joint: 1, depth, p0: p, p1: ctrl, p2: end, w0: w, w1: w * .7, z: DEPTH(mid) - .3, ao: 1 - .18 * clamp(-mid.z / 60) });
      if (depth >= 3 || w < .2) { fine(end, dir, 2 + Math.floor(RR() * 3), depth); return; }
      const nb = depth === 0 ? 3 : 2;
      for (let k = 0; k < nb; k++) {
        const t = Math.min(.92, (depth ? .3 : .5) + k * .2 + RR() * .1), bp = bez(p, ctrl, end, t), sg = RR() < .5 ? -1 : 1;
        growRoot(bp, az + sg * (.5 + RR() * .6), pitch - .05 - RR() * .15, L * (.4 + RR() * .2), w * (.38 + RR() * .1) * (1 - t * .3), depth + 1);
      }
      if (depth <= 1 && RR() < .6) { // a sinker root drops from the lateral
        const t = .3 + RR() * .55, sp = bez(p, ctrl, end, t);
        growRoot(sp, az + (RR() - .5), -1.3 - RR() * .2, (7 + RR() * 7) * (depth ? .7 : 1), w * .36 * (1 - t * .4), depth + 2);
      }
      growRoot(end, az + (RR() - .5) * .45, pitch - .02 - RR() * .06, L * (.62 + RR() * .14), w * .7, depth + 1);
    };
    const nl = 9;
    for (let i = 0; i < nl; i++) {
      const az = i * TAU / nl + (RR() - .5) * .5;
      growRoot(V(tx(0) + Math.cos(az) * 4, 2.6, Math.sin(az) * 4), az, -(.12 + RR() * .12), 18 + RR() * 9, 4.6 + RR() * 2, 0);
    }
    growRoot(V(tx(0), -2, 0), .4, -1.38, 13, 4.4, 1); // heart root
  }

  // fruit and flowers hang from the full rosettes
  ros.forEach((r, i) => {
    if (v === 1 && RC() < .8) {
      const nf = 1 + Math.floor(RC() * 3);
      for (let j = 0; j < nf; j++) {
        const ph = RC() * TAU, off = V(Math.cos(ph) * 2, -3 - j * 1.3 - RC(), Math.sin(ph) * 2);
        const F = add(add(r.T, sc(r.d, -1.4)), off);
        items.push({ t: 'fr', F, T: add(r.T, sc(r.d, -1.2)), col: FRUIT[Math.floor(RC() * FRUIT.length)], rot: (RC() - .5) * .7, ao: r.ao, z: DEPTH(F) + .4, s: .9 + RC() * .25 });
      }
    }
    if (v === 2 && RC() < .8) {
      const ns = 1 + (RC() < .4 ? 1 : 0);
      for (let j = 0; j < ns; j++) {
        const ph = RC() * TAU, hdir = V(Math.cos(ph), 0, Math.sin(ph));
        const s = nrm(add(add(sc(r.d, .55), sc(hdir, .8)), sc(Y, .2)));
        const L = 7 + RC() * 4, S0 = add(r.T, sc(r.d, -.8));
        const mid = add(S0, sc(s, L * .5));
        items.push({ t: 'fl', S0, s, L, ao: r.ao, z: DEPTH(mid) + .2, seed: RC() * 99 });
      }
    }
  });

  // ground: soft shadow, fallen leaves (ketapang always drops a few red ones), fallen fruit
  if (o.shadow !== false && !o.roots) {
    const nl = v === 2 ? 46 : 30;
    for (let i = 0; i < nl; i++) {
      const ang = R() * TAU, rr = Math.sqrt(R()) * 52;
      const p = V(Math.cos(ang) * rr + 6, .05, Math.sin(ang) * rr * .9);
      const a = nrm(V(Math.cos(R() * TAU), 0, Math.sin(R() * TAU)));
      const b = nrm(cross(Y, a)), n = Y;
      const old = R();
      const col = old < .35 ? DEAD : old < .55 ? DRY : SEN[Math.floor(R() * SEN.length)];
      const L = 5 + R() * 3.5;
      ground.push({ t: 'lf', base: p, a, b, n, L, W: L * .27, droop: -.02, col, kind: 3, ao: .95 - .25 * (1 - sstep(10, 55, rr)), z: DEPTH(p), id: 9000 + i });
    }
    if (v === 1) for (let i = 0; i < 6; i++) {
      const ang = R() * TAU, rr = 8 + R() * 38;
      const F = V(Math.cos(ang) * rr, .9, Math.sin(ang) * rr * .9);
      ground.push({ t: 'fr', F, col: [DEAD, [.45, .22, .16], [.55, .36, .18]][i % 3], rot: Math.PI / 2 + (R() - .5), ao: .85, z: DEPTH(F), s: .9, lying: 1 });
    }
  }
  items.sort((p, q) => p.z - q.z);
  ground.sort((p, q) => p.z - q.z);
  return { items, ground, H, tx };
}

/* ---------- painting ---------- */
const PROF_MAX = Math.pow(.682, .9) * Math.pow(.318, .42);
const prof = u => Math.pow(u, .9) * Math.pow(1 - u, .42) / PROF_MAX;
function leafPt(it, u, v) {
  const { base, a, b, n, L, W, droop } = it;
  const q = v / W;
  const x = base.x + a.x * u * L + b.x * v + n.x * (-droop * L * u * u + .16 * W * q * q);
  const y = base.y + a.y * u * L + b.y * v + n.y * (-droop * L * u * u + .16 * W * q * q);
  const z = base.z + a.z * u * L + b.z * v + n.z * (-droop * L * u * u + .16 * W * q * q);
  return [x, -y * CT + z * ST];
}
const US = [0, .05, .12, .2, .3, .4, .5, .6, .7, .78, .86, .93, .975, 1];
function leafShape(c, it, half) {
  c.beginPath();
  if (!half) {
    for (let i = 0; i < US.length; i++) { const u = US[i], p = leafPt(it, u, it.W * prof(u)); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }
    for (let i = US.length - 2; i >= 0; i--) { const u = US[i], p = leafPt(it, u, -it.W * prof(u)); c.lineTo(p[0], p[1]); }
  } else { // glossy band on the half that faces the light
    const sg = half;
    for (let i = 2; i < US.length - 2; i++) { const u = US[i], p = leafPt(it, u, sg * it.W * prof(u) * .78); i > 2 ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }
    for (let i = US.length - 3; i >= 2; i--) { const u = US[i], p = leafPt(it, u, sg * it.W * .08); c.lineTo(p[0], p[1]); }
  }
  c.closePath();
}

function shadeLeaf(it, dmgMix) {
  const top = dot(it.n, VIEW) >= 0;
  const nn = top ? it.n : sc(it.n, -1);
  const diff = Math.max(0, dot(nn, LIGHT));
  let cb = it.col;
  if (dmgMix) cb = mixc(cb, dmgMix[0], dmgMix[1]);
  if (!top) cb = it.kind >= 2 ? mixc(cb, [.9, .78, .55], .25) : mixc(UNDER, cb, .25);
  const sky = Math.max(0, nn.y);
  let col = mulc(cb, (.27 + 1.0 * diff + .3 * sky) * it.ao);
  if (!top) { const tr = Math.max(0, dot(it.n, LIGHT)); col = addc(col, mulc(mixc(cb, [.75, .85, .3], .35), tr * .4 * it.ao)); }
  const spec = top ? Math.pow(Math.max(0, dot(it.n, HALF)), 14) * .5 * it.ao * (it.kind === 3 ? .3 : 1) : 0;
  return { col, spec, top };
}

function drawLeaf(c, it, S, dmgMix, hazeAmt) {
  const sh = shadeLeaf(it, dmgMix);
  let col = sh.col;
  if (hazeAmt) col = mixc(col, HAZE, hazeAmt);
  const p0 = leafPt(it, 0, 0), p1 = leafPt(it, 1, 0);
  const pxLen = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) * S;
  // petiole
  const pb = [it.base.x - it.a.x * .9, -(it.base.y - it.a.y * .9) * CT + (it.base.z - it.a.z * .9) * ST];
  c.beginPath(); c.moveTo(pb[0], pb[1]); c.lineTo(p0[0], p0[1]);
  c.strokeStyle = css(mulc(mixc(col, [.5, .42, .2], .4), .9)); c.lineWidth = Math.max(.14, .5 / S); c.stroke();
  // blade: darker at the base, lighter toward the tip
  leafShape(c, it, 0);
  if (pxLen > 3) {
    const g = c.createLinearGradient(p0[0], p0[1], p1[0], p1[1]);
    g.addColorStop(0, css(mulc(col, .72))); g.addColorStop(.55, css(col)); g.addColorStop(1, css(mulc(col, 1.08)));
    c.fillStyle = g;
  } else c.fillStyle = css(col);
  c.fill();
  // edge: a thin darker line keeps overlapping leaves apart
  const ea = .55 * clamp((pxLen - 3) / 12);
  if (ea > .02) { c.strokeStyle = css(mulc(col, .55), ea); c.lineWidth = Math.max(.07, .45 / S); c.stroke(); }
  // gloss
  if (sh.spec > .03 && pxLen > 4) {
    const sg = dot(it.b, LIGHT) > 0 ? 1 : -1;
    leafShape(c, it, sg);
    c.fillStyle = css([.82, .92, .9], Math.min(.55, sh.spec)); c.fill();
  }
  if (pxLen > 9) { // midrib and veins
    const mr = mixc(col, it.kind >= 2 ? [.95, .85, .5] : [.72, .80, .5], .5);
    c.beginPath(); c.moveTo(p0[0], p0[1]); const pm = leafPt(it, .92, 0); const pq = leafPt(it, .5, 0);
    c.quadraticCurveTo(pq[0] * 2 - (p0[0] + pm[0]) / 2, pq[1] * 2 - (p0[1] + pm[1]) / 2, pm[0], pm[1]);
    c.strokeStyle = css(mr, .75); c.lineWidth = Math.max(.12, .6 / S); c.stroke();
    if (pxLen > 18) {
      c.beginPath();
      for (let i = 0; i < 7; i++) {
        const u = .14 + i * .11;
        for (const sd of [1, -1]) { const a0 = leafPt(it, u, 0), a1 = leafPt(it, Math.min(.97, u + .13), sd * it.W * prof(u + .13) * .86); c.moveTo(a0[0], a0[1]); c.lineTo(a1[0], a1[1]); }
      }
      c.strokeStyle = css(mr, .28); c.lineWidth = Math.max(.06, .4 / S); c.stroke();
    }
  }
}

function bez(p0, p1, p2, t) { const u = 1 - t; return V(u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x, u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y, u * u * p0.z + 2 * u * t * p1.z + t * t * p2.z); }
function drawBranch(c, it, S, haze) {
  const n = 9, L = [], Rr = [], M = [];
  const pts = []; for (let i = 0; i <= n; i++) { const p = bez(it.p0, it.p1, it.p2, i / n); pts.push([PX(p), PY(p)]); }
  for (let i = 0; i <= n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    const minW = it.depth === 0 ? 1.15 / S : it.depth === 1 ? .7 / S : 0; // keep the tier limbs visible at game size
    const w = Math.max(minW, lerp(it.w0, it.w1, i / n)) / 2, nx = -dy, ny = dx;
    const sg = (nx * -.55 + ny * -.8) > 0 ? 1 : -1; // side toward the light
    L.push([pts[i][0] + nx * w, pts[i][1] + ny * w]); Rr.push([pts[i][0] - nx * w, pts[i][1] - ny * w]);
    M.push([pts[i][0] + sg * nx * w * .8, pts[i][1] + sg * ny * w * .8, pts[i][0] + sg * nx * w * .25, pts[i][1] + sg * ny * w * .25]);
  }
  const rb = it.rt ? (it.depth === 0 ? .45 : it.depth === 1 ? .18 : 0) : 0; // big laterals keep some trunk grey near the base
  let base = it.rt ? mulc(mixc(mixc(RT_M, RT_D, .4), mixc(BARK_M, BARK_D, .55), rb), it.ao) : mulc(mixc(BARK_M, BARK_D, .55), it.ao), lit = mulc(it.rt ? mixc(RT_L, BARK_L, rb) : BARK_L, it.ao * .9);
  if (haze) { base = mixc(base, HAZE, haze * .6); lit = mixc(lit, HAZE, haze * .6); }
  c.beginPath(); c.moveTo(L[0][0], L[0][1]); for (const p of L) c.lineTo(p[0], p[1]); for (let i = n; i >= 0; i--) c.lineTo(Rr[i][0], Rr[i][1]); c.closePath();
  c.fillStyle = css(base); c.fill();
  if (it.joint) { c.beginPath(); c.arc(pts[0][0], pts[0][1], it.w0 / 2, 0, TAU); c.fill(); }
  if (it.w0 * S > 1.6) {
    c.beginPath(); c.moveTo(M[0][0], M[0][1]); for (const m of M) c.lineTo(m[0], m[1]); for (let i = n; i >= 0; i--) c.lineTo(M[i][2], M[i][3]); c.closePath();
    c.fillStyle = css(lit, it.rt ? .45 : .32); c.fill();
  }
}

function trunkPath(c, it) {
  const H = it.H, tx = it.tx;
  const hw = y => 4.3 * (1 - .64 * y / H) + 4.8 * Math.exp(-y / 5) + 1.4 * Math.exp(-y / 16);
  c.beginPath();
  const n = 40;
  for (let i = 0; i <= n; i++) { const y = i / n * H; c[i ? 'lineTo' : 'moveTo'](tx(y) - hw(y), -y * CT); }
  for (let i = n; i >= 0; i--) { const y = i / n * H; c.lineTo(tx(y) + hw(y), -y * CT); }
  c.closePath();
  return hw;
}
function drawTrunk(c, it, S, R) {
  c.save();
  const hw = trunkPath(c, it);
  const g = c.createLinearGradient(-10, 0, 10, 0);
  g.addColorStop(0, css(mulc(BARK_M, .85))); g.addColorStop(.2, css(BARK_L)); g.addColorStop(.42, css(mixc(BARK_L, BARK_M, .5)));
  g.addColorStop(.7, css(BARK_M)); g.addColorStop(.9, css(BARK_D)); g.addColorStop(1, css(mulc(BARK_D, .8)));
  c.fillStyle = g; c.fill();
  if (it.float) { // root collar: the trunk swells and divides into the roots
    const w0 = hw(0), tx = it.tx;
    c.save(); c.beginPath(); c.moveTo(tx(0) - w0, -.2); c.bezierCurveTo(tx(0) - w0 * .8, 3.2, tx(0) - 3, 5.2, tx(0), 5.6); c.bezierCurveTo(tx(0) + 3, 5.2, tx(0) + w0 * .8, 3.2, tx(0) + w0, -.2); c.closePath();
    const cg = c.createLinearGradient(-10, 0, 10, 0); cg.addColorStop(0, css(mixc(BARK_D, RT_D, .5))); cg.addColorStop(.3, css(mixc(BARK_M, RT_M, .6))); cg.addColorStop(.7, css(mixc(BARK_D, RT_D, .6))); cg.addColorStop(1, css(mulc(RT_D, .8)));
    c.fillStyle = cg; c.fill(); c.restore();
    trunkPath(c, it);
  }
  c.clip();
  // bark: shallow vertical fissures with pale ridges, densest near the base
  const H = it.H, tx = it.tx;
  const nf = 420;
  for (let i = 0; i < nf; i++) {
    const y = Math.pow(R(), 1.5) * H, w = hw(y), x = tx(y) + (R() * 2 - 1) * w;
    const len = 2 + R() * 9, wob = (R() - .5) * .9;
    const edge = Math.abs(x - tx(y)) / w;
    c.beginPath(); c.moveTo(x, -y * CT); c.quadraticCurveTo(x + wob, -(y + len * .5) * CT, x + wob * .4, -(y + len) * CT);
    c.strokeStyle = 'rgba(28,22,16,' + (.25 + .3 * R()) * (1 - edge * .4) + ')'; c.lineWidth = .25 + R() * .55; c.stroke();
    if (x < tx(y) + w * .3) { c.beginPath(); c.moveTo(x + .45, -y * CT); c.quadraticCurveTo(x + .45 + wob, -(y + len * .5) * CT, x + .45 + wob * .4, -(y + len) * CT); c.strokeStyle = 'rgba(215,210,195,' + (.12 + .18 * R()) + ')'; c.lineWidth = .3; c.stroke(); }
  }
  for (let i = 0; i < 60; i++) { // lichen and mottling
    const y = R() * H * .8, x = tx(y) + (R() * 2 - 1) * hw(y);
    c.beginPath(); c.ellipse(x, -y * CT, .4 + R() * 1.4, .6 + R() * 2, 0, 0, TAU); c.fillStyle = R() < .6 ? 'rgba(190,198,170,.16)' : 'rgba(40,35,28,.12)'; c.fill();
  }
  // crown shade on the upper trunk
  const sg = c.createLinearGradient(0, -20 * CT, 0, -50 * CT);
  sg.addColorStop(0, 'rgba(12,18,8,0)'); sg.addColorStop(1, 'rgba(12,18,8,.42)');
  c.fillStyle = sg; c.fillRect(-20, -H * CT - 2, 40, H * CT + 2);
  // warm bounce light low on the dark side
  const bg = c.createLinearGradient(0, 0, 0, -14);
  bg.addColorStop(0, 'rgba(150,120,70,.18)'); bg.addColorStop(1, 'rgba(150,120,70,0)');
  c.fillStyle = bg; c.fillRect(-20, -14, 40, 14);
  c.restore();
}
function drawRoot(c, it, S, R) {
  const { az, L, h0, tx } = it;
  const ca = Math.cos(az), sa = Math.sin(az), x0 = tx(0);
  const P = (r, y) => [x0 + ca * r, -y * CT + sa * r * ST];
  const n = 12, top = [], bot = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, r = 2 + t * L, y = h0 * (1 - t) * (1 - t * .35) * (.9 + .1 * Math.cos(t * 9));
    top.push(P(r, y)); bot.push(P(r, 0));
  }
  c.beginPath(); c.moveTo(...P(0, h0 + 4)); for (const p of top) c.lineTo(p[0], p[1]);
  for (let i = n; i >= 0; i--) c.lineTo(bot[i][0], bot[i][1] + .3); c.lineTo(...P(0, 0)); c.closePath();
  const g = c.createLinearGradient(-16, 0, 16, 0);
  g.addColorStop(0, css(mulc(BARK_M, .9))); g.addColorStop(.3, css(BARK_L)); g.addColorStop(.55, css(BARK_M)); g.addColorStop(.85, css(BARK_D)); g.addColorStop(1, css(mulc(BARK_D, .85)));
  c.fillStyle = g; c.fill();
  const vg = c.createLinearGradient(0, -h0 * CT, 0, 1); // top of the flange catches light, the foot sits in shade
  vg.addColorStop(0, 'rgba(255,250,235,.10)'); vg.addColorStop(1, 'rgba(20,16,10,.35)');
  c.fillStyle = vg; c.fill();
  // fissures along the root
  c.beginPath();
  for (let k = 0; k < 3; k++) { const f = .3 + k * .22; for (let i = 0; i <= n; i += 2) { const p = top[i], q = bot[i]; const x = p[0] + (q[0] - p[0]) * f, y = p[1] + (q[1] - p[1]) * f; i ? c.lineTo(x, y) : c.moveTo(x, y); } }
  c.strokeStyle = 'rgba(25,20,15,.3)'; c.lineWidth = .3; c.stroke();
  if (!it.float) { c.beginPath(); for (let i = 0; i <= n; i++) c[i ? 'lineTo' : 'moveTo'](bot[i][0], bot[i][1] + .2);
  c.strokeStyle = 'rgba(25,20,12,.5)'; c.lineWidth = .55; c.stroke(); }
}
function drawFine(c, it, S) {
  c.beginPath();
  for (const pts of it.segs) { pts.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](PX(p), PY(p))); }
  c.strokeStyle = css(mixc(RT_M, RT_L, .3), .85); c.lineWidth = Math.max(it.w, .5 / S); c.stroke();
}
function drawFruit(c, it, S, dmg) {
  const F = it.F, x = PX(F), y = PY(F);
  if (!it.lying) { // stalk
    c.beginPath(); c.moveTo(PX(it.T), PY(it.T)); c.quadraticCurveTo(x + .3, (PY(it.T) + y) / 2, x, y - 2.2 * it.s);
    c.strokeStyle = css(mulc([.42, .42, .22], it.ao)); c.lineWidth = Math.max(.15, .45 / S); c.stroke();
  }
  let col = mulc(it.col, it.ao);
  if (dmg) col = mixc(col, DEAD, dmg * .5);
  c.save(); c.translate(x, y); c.rotate(it.rot);
  const rx = 1.6 * it.s, ry = 2.45 * it.s;
  if (it.lying) c.scale(1, .55);
  const g = c.createRadialGradient(-rx * .4, -ry * .45, ry * .1, 0, 0, ry * 1.1);
  g.addColorStop(0, css(mixc(col, [1, 1, .9], .45))); g.addColorStop(.4, css(col)); g.addColorStop(1, css(mulc(col, .5)));
  c.beginPath(); c.moveTo(0, -ry); c.bezierCurveTo(rx * 1.25, -ry * .7, rx * 1.15, ry * .75, 0, ry); c.bezierCurveTo(-rx * 1.15, ry * .75, -rx * 1.25, -ry * .7, 0, -ry); c.closePath();
  c.fillStyle = g; c.fill();
  c.strokeStyle = css(mulc(col, .45), .5); c.lineWidth = Math.max(.06, .4 / S); c.stroke();
  // keel ridge
  c.beginPath(); c.moveTo(rx * .25, -ry * .92); c.quadraticCurveTo(rx * .95, 0, rx * .25, ry * .92);
  c.strokeStyle = css(mixc(col, [1, 1, .85], .35), .55); c.lineWidth = Math.max(.1, .5 / S); c.stroke();
  c.restore();
}
function drawFlowers(c, it, S) {
  const R = rng(Math.floor(it.seed * 1000));
  const P = u => { const p = add(add(it.S0, sc(it.s, u * it.L)), sc(Y, -.12 * it.L * u * u)); return [PX(p), PY(p)]; };
  c.beginPath(); const a = P(0); c.moveTo(a[0], a[1]); for (let u = .1; u <= 1.001; u += .1) { const p = P(u); c.lineTo(p[0], p[1]); }
  c.strokeStyle = css(mulc([.60, .64, .42], it.ao)); c.lineWidth = Math.max(.12, .5 / S); c.stroke();
  for (let u = .22; u <= 1; u += .045) {
    const p = P(u), r = (.32 + R() * .14) * (1 - u * .35);
    c.beginPath(); c.arc(p[0] + (R() - .5) * .5, p[1] + (R() - .5) * .5, r, 0, TAU);
    c.fillStyle = css(mulc(mixc([.98, .97, .88], [.86, .9, .62], R() * .5), .75 + .3 * it.ao)); c.fill();
  }
}
function drawShadow(c, it) {
  const x = PX(it.c), y = PY(it.c) + 1.8;
  c.save(); c.globalCompositeOperation = 'source-atop';
  c.translate(x + 1.5, y); c.scale(1, .5);
  const g = c.createRadialGradient(0, 0, 0, 0, 0, it.r);
  g.addColorStop(0, 'rgba(6,16,6,' + it.al + ')'); g.addColorStop(1, 'rgba(6,16,6,0)');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, it.r, 0, TAU); c.fill(); c.restore();
}

function paint(c, scene, o) {
  const S = o.S, dmg = clamp(o.dmg || 0), R = rng((o.seed || 11) * 7 + 3);
  const lo = dmg < .34 ? dmg * .25 : dmg < .67 ? .085 + (dmg - .34) * 1.1 : .45 + (dmg - .67) * .9;
  // ground shadow
  if (o.shadow !== false && !o.roots) {
    c.save(); c.translate(7, 1.5); c.scale(1, .22);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 64);
    g.addColorStop(0, 'rgba(25,35,15,.42)'); g.addColorStop(.6, 'rgba(25,35,15,.22)'); g.addColorStop(1, 'rgba(25,35,15,0)');
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, 64, 0, TAU); c.fill(); c.restore();
    for (const it of scene.ground) { if (it.t === 'lf') drawLeaf(c, it, S, null, 0); else drawFruit(c, it, S, 0); }
    { const g2 = c.createRadialGradient(0, 0, 0, 0, 0, 16); g2.addColorStop(0, 'rgba(20,16,8,.55)'); g2.addColorStop(1, 'rgba(20,16,8,0)');
      c.save(); c.scale(1, .28); c.fillStyle = g2; c.beginPath(); c.arc(0, 0, 16, 0, TAU); c.fill(); c.restore(); }
    if (dmg > .3) { // leaves the tree has lost lie under it
      const RR = rng(77), n = Math.round(lo * 60);
      for (let i = 0; i < n; i++) {
        const ang = RR() * TAU, rr = Math.sqrt(RR()) * 50, a = nrm(V(Math.cos(RR() * 6), 0, Math.sin(RR() * 6)));
        drawLeaf(c, { base: V(Math.cos(ang) * rr + 5, .05, Math.sin(ang) * rr * .9), a, b: nrm(cross(Y, a)), n: Y, L: 6 + RR() * 3, W: 1.8, droop: 0, col: RR() < .5 ? DRY : DEAD, kind: 3, ao: .9 }, S, null, 0);
      }
    }
  }
  for (const it of scene.items) {
    const haze = clamp(-it.z / 70) * .22;
    switch (it.t) {
      case 'lf': {
        const h = hsh(it.id * 1.37 + .5);
        if (dmg > 0 && h < lo) break;
        let dm = null;
        if (dmg >= .34) { const yv = hsh(it.id * 2.71 + .3); if (dmg >= .67) dm = [yv < .5 ? DEAD : DRY, .25 + .4 * yv]; else if (yv < lo * 2.5) dm = [DRY, .5]; }
        drawLeaf(c, it, S, dm, haze); break;
      }
      case 'br': drawBranch(c, it, S, haze); break;
      case 'sh': drawShadow(c, it); break;
      case 'trunk': drawTrunk(c, it, S, R); break;
      case 'root': drawRoot(c, it, S, R); break;
      case 'fine': drawFine(c, it, S); break;
      case 'fr': if (!(dmg > .15 && hsh(it.z * 9.1) < dmg * 1.6)) drawFruit(c, it, S, dmg); break;
      case 'fl': if (!(dmg > .15 && hsh(it.z * 5.3) < dmg * 1.6)) drawFlowers(c, it, S); break;
    }
  }
}

let GRAIN = null;
function grain(make) {
  if (GRAIN) return GRAIN;
  const g = make(128, 128), x = g.getContext('2d'), R = rng(5);
  const img = x.createImageData(128, 128);
  for (let i = 0; i < img.data.length; i += 4) { const v = R(); const d = v < .5; img.data[i] = img.data[i + 1] = img.data[i + 2] = d ? 70 : 255; img.data[i + 3] = Math.round((d ? .07 : .06) * 255 * R() * 2); }
  x.putImageData(img, 0, 0); GRAIN = g; return g;
}

/* bounds of the drawing in tree units */
const BX0 = -76, BX1 = 78, BY0 = -130, BY1 = 15, BY1R = 42;
function render(o) {
  o = Object.assign({ S: 4, variant: 0, seed: 11, dmg: 0, paper: true, shadow: true }, o);
  const make = o.makeCanvas || ((w, h) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; });
  const by1 = o.roots ? BY1R : BY1, S = o.S, W = Math.ceil((BX1 - BX0) * S), Hh = Math.ceil((by1 - BY0) * S);
  const ox = -BX0 * S, oy = -BY0 * S;
  const scene = build(o);
  const cv = make(W, Hh), c = cv.getContext('2d');
  c.save(); c.translate(ox, oy); c.scale(S, S); c.lineJoin = 'round'; c.lineCap = 'round';
  paint(c, scene, o);
  c.restore();
  if (!o.paper) return { canvas: cv, ox, oy };
  // paper grain on the painted pixels only
  c.save(); c.globalCompositeOperation = 'source-atop';
  const gp = c.createPattern(grain(make), 'repeat'); c.fillStyle = gp; c.fillRect(0, 0, W, Hh); c.restore();
  // soft cut-out edge shadow, like the game's paper pieces
  const out = make(W, Hh), oc = out.getContext('2d');
  oc.shadowColor = 'rgba(60,40,15,.32)'; oc.shadowOffsetX = Math.max(1, S * .35); oc.shadowOffsetY = Math.max(1, S * .5); oc.shadowBlur = Math.max(1, S * .6);
  oc.drawImage(cv, 0, 0);
  return { canvas: out, ox, oy };
}


/* =====================================================================
   THE KETAPANG (Apotheotic): everything the floating tree makes, drawn
   with the realistic figure's own painter and palette (no paper look).
   Game px, origin on the ground under the unit, y up is negative.
   APO.bake({gs, dpr}) once; then APO.draw / APO.shot / APO.impact ...
   ===================================================================== */
const APO = (() => {
  let B = null;
  const hs = x => { const v = Math.sin(x * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
  const mk = (w, h) => { const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.ceil(w)); cv.height = Math.max(1, Math.ceil(h)); return cv; };
  const FR = [[.47, .63, .20], [.80, .68, .16], [.72, .16, .12]];          // green, yellow, red sea almonds
  const GLOW = ['rgba(190,240,120,', 'rgba(255,230,120,', 'rgba(255,140,110,'];
  const R_UP = 96;                                                          // roots reach this far below the trunk base (game px at gs 2.28)

  function fruitCanvas(kind, S) {
    const s = 1.7, w = 6.4 * s * S, h = 10.4 * s * S, cv = mk(w, h), c = cv.getContext('2d');
    c.translate(w / 2, h * .62); c.scale(S, S); c.lineJoin = 'round';
    drawFruit(c, { F: V(0, 0, 0), T: V(0, 3.2 * s, 0), col: FR[kind], rot: 0, ao: 1.05, s, lying: 0 }, S, 0);
    return cv;
  }
  function stamp(size, fn) { const cv = mk(size, size), c = cv.getContext('2d'); c.translate(size / 2, size / 2); fn(c, size / 2); return cv; }

  function bake(o) {
    o = Object.assign({ gs: 2.28, dpr: 2, seed: 11 }, o || {});
    const S = o.gs * o.dpr, r = render({ S, variant: 0, seed: o.seed, roots: true, shadow: false, paper: true });
    B = { tree: r.canvas, ox: r.ox, oy: r.oy, S, dpr: o.dpr, gs: o.gs, fruit: [0, 1, 2].map(k => fruitCanvas(k, 7)) };
    B.star = stamp(64, (c, R) => { // four-point sparkle
      const g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.18, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath();
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? R * .16 : R * .95; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.fill();
    });
    B.halo = stamp(256, (c, R) => { const g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, 'rgba(255,255,248,.95)'); g.addColorStop(.35, 'rgba(255,250,225,.55)'); g.addColorStop(.7, 'rgba(255,244,205,.2)'); g.addColorStop(1, 'rgba(255,244,205,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill(); });
    B.haloGold = stamp(256, (c, R) => { const g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, 'rgba(255,236,160,.9)'); g.addColorStop(.4, 'rgba(255,214,110,.42)'); g.addColorStop(.75, 'rgba(255,196,90,.12)'); g.addColorStop(1, 'rgba(255,196,90,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill(); });
    B.shadow = stamp(128, (c, R) => { const g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, 'rgba(30,40,20,.5)'); g.addColorStop(.6, 'rgba(30,40,20,.2)'); g.addColorStop(1, 'rgba(30,40,20,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill(); });
    B.pearl = stamp(32, (c, R) => { const g = c.createRadialGradient(-R * .3, -R * .35, 0, 0, 0, R); g.addColorStop(0, '#ffffff'); g.addColorStop(.5, '#f3f0e6'); g.addColorStop(1, '#bfc6d0'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R * .9, 0, TAU); c.fill(); c.strokeStyle = 'rgba(120,130,150,.55)'; c.lineWidth = 1; c.stroke(); });
    // silhouette (the ??? card): the same sprite, flat dark
    const sil = mk(B.tree.width, B.tree.height), sc = sil.getContext('2d'); sc.drawImage(B.tree, 0, 0); sc.globalCompositeOperation = 'source-in'; sc.fillStyle = '#23202e'; sc.fillRect(0, 0, sil.width, sil.height);
    B.sil = sil;
    // shield cracks (seeded, drawn progressively)
    B.cracks = []; for (let i = 0; i < 7; i++) { const a = hs(i * 3.7) * TAU, pts = [[0, 0]]; let x = 0, y = 0, an = a; for (let k = 0; k < 6; k++) { an += (hs(i * 9 + k) - .5) * .9; x += Math.cos(an) * .12; y += Math.sin(an) * .12; pts.push([x, y]); } B.cracks.push({ a, pts }); }
    return B;
  }
  const g = () => B.gs;
  const crown = () => ({ x: 0, y: -75 * B.gs });             // crown centre relative to the trunk base
  const star = (c, x, y, r, a, rot) => { if (a <= .01) return; c.globalAlpha = Math.min(1, a); c.save(); c.translate(x, y); c.rotate(rot || 0); c.drawImage(B.star, -r, -r, r * 2, r * 2); c.restore(); c.globalAlpha = 1; };
  const glow = (c, x, y, r, a, gold) => { c.globalAlpha = Math.min(1, a); c.drawImage(gold ? B.haloGold : B.halo, x - r, y - r, r * 2, r * 2); c.globalAlpha = 1; };

  /* where each orbiting fruit sits. i = slot 0..8, t seconds. style: ring | helix | fan. Returns x,y (relative to trunk base), front (draw after tree), s (size mult) */
  let KSLN = 9, SLOTX = null;
  const KOFF = { x: 0, y: 0 }; /* trailing offset: the fruits float behind the tree when it moves */
  function slot(style, i, t, n) { const q = slot0(style, i, t, n == null ? KSLN : n); return { x: q.x + KOFF.x, y: q.y + KOFF.y, front: q.front, s: q.s, a: q.a }; }
  function slot0(style, i, t, n) {
    const rg = (i / n) | 0, G = B.gs, cr = crown(), a = (i % n) / n * TAU + t * (style === 'fan' ? .0 : .55) * (rg % 2 ? -1 : 1) + rg * .7;
    if (style === 'helix') {
      const k = i / (n - 1), ang = a * 1.0 + k * 5, y = -20 * G - k * 110 * G, rr = (22 + 8 * Math.sin(k * 3)) * G;
      return { x: Math.cos(ang) * rr * 2.2, y: y + Math.sin(ang) * 10, front: Math.sin(ang) > 0, s: .9 + .12 * Math.sin(ang) };
    }
    if (style === 'fan') { // a magazine of fruits held in an arc in front of the crown, gently swaying
      const k = i / (n - 1) - .5, ang = k * 2.5, rr = 132 * G / 2.28 * 1.1;
      return { x: Math.sin(ang) * rr * 1.25, y: cr.y + 40 - Math.cos(ang) * rr * .55 + Math.sin(t * 1.6 + i) * 4, front: true, s: 1 };
    }
    if (SLOTX) return SLOTX(rg, i % n, t);
    return { x: Math.cos(a) * 190, y: cr.y + 70 + Math.sin(a) * 38 - Math.sin(t * 1.3 + i) * 3, front: Math.sin(a) > 0, s: .92 + .14 * Math.sin(a) };
  }
  /* one orbiting fruit; age = seconds since it spawned (0..); fade-in over .45 s with a bloom of light */
  function fruit(c, kind, x, y, size, rot, t, age = 9) {
    const f = Math.min(1, age / .45), e = 1 - Math.pow(1 - f, 3), fc = B.fruit[kind];
    glow(c, x, y, size * (1.1 + (1 - e) * 1.6), .35 + .25 * (1 - e), 0);
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(e, e);
    const w = size * (fc.width / fc.height); c.drawImage(fc, -w / 2, -size / 2, w, size);
    c.restore();
    if (f < 1) { star(c, x, y, size * (.5 + 1.2 * (1 - e)), 1 - e, t * 4); }
    else star(c, x + size * .22, y - size * .3, size * .32, .5 + .5 * Math.sin(t * 5 + x), t);
  }

  /* the whole figure: opts {hover, bob, shield (0..30), hitAge, hitAng, breakAge, monsoon (0..1), fruits:[{kind,age,slot}], orbit, shieldStyle, aura} */
  function draw(c, t, o) {
    o = o || {}; const G = B.gs, hover = o.hover == null ? 170 : o.hover, bob = o.bob == null ? 14 : o.bob;
    const by = -(hover + R_UP * G / 2.28 + (Math.sin(t * Math.PI * 2 / 3.5) * .5 + .5) * bob), m = o.monsoon || 0, cr = crown();
    const hiH = -by;                                                                  // trunk-base height above ground
    // soft shadow on the ground far below
    c.save(); c.globalAlpha = .9 - .3 * Math.min(1, hiH / 500); c.drawImage(B.shadow, -130, -12, 260, 24); c.restore();
    c.save(); c.translate(0, by);
    // aura behind
    const pulse = .5 + .5 * Math.sin(t * 1.7), aur = o.aura == null ? 1 : o.aura;
    glow(c, 0, cr.y + 10, 250 + 30 * pulse + 90 * m, (.5 + .15 * pulse) * aur, 0);
    if (m > 0) glow(c, 0, cr.y + 10, 300 + 60 * Math.sin(t * 3), .75 * m, 1);
    // fruits behind the tree
    const fl = o.fruits || [], style = o.orbit || 'ring';
    const fr = fl.map(f => { const s = slot(style, f.slot, t); return { f, s }; });
    for (const { f, s } of fr) if (!s.front) fruit(c, f.kind, s.x, s.y, 74 * s.s * .82, t * 1.4 + f.slot, t, f.age);
    // the tree
    c.drawImage(B.tree, -B.ox / B.dpr, -B.oy / B.dpr, B.tree.width / B.dpr, B.tree.height / B.dpr);
    if (m > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .22 * m * (.8 + .2 * Math.sin(t * 3)); c.drawImage(B.tree, -B.ox / B.dpr, -B.oy / B.dpr, B.tree.width / B.dpr, B.tree.height / B.dpr); c.restore(); }
    // shimmer: a slow white sheen across the crown, and sparkles
    sparkles(c, t, m, cr);
    for (const { f, s } of fr) if (s.front) fruit(c, f.kind, s.x, s.y, 74 * s.s, t * 1.4 + f.slot, t, f.age);
    shield(c, t, o, cr);
    c.restore();
    return { baseY: by, crownY: by + cr.y };
  }
  function sparkles(c, t, m, cr) {
    for (let i = 0; i < 22; i++) {
      const ph = (t * (.22 + .1 * hs(i)) + hs(i * 7.1)) % 1, ang = hs(i * 3.3) * TAU, rr = 70 + hs(i * 5.7) * 150;
      const x = Math.cos(ang) * rr * 1.05, y = cr.y + Math.sin(ang) * rr * .85 - ph * 50 + 25;
      star(c, x, y, 5 + 7 * hs(i * 2.2) + 3 * m, Math.sin(ph * Math.PI) * (.6 + .4 * m), t * 1.5 + i);
    }
  }
  /* the shield. style 'dome' | 'pearls' | 'both' */
  function shield(c, t, o, cr) {
    if (o.shield == null && o.breakAge == null) return;
    const n = o.shield == null ? 0 : o.shield, st = o.shieldStyle || 'both', br = o.breakAge;
    const cx = 0, cy = cr.y + 70, rx = 178, ry = 232, frac = Math.max(0, Math.min(1, n / 30));
    const dome = st === 'dome' || st === 'both', pearls = st === 'pearls' || st === 'both';
    if (br != null && br >= 0) { breakFx(c, br, cx, cy, rx, ry, pearls); return; }
    if (n <= 0) return;
    const flick = n < 6 ? (.6 + .4 * Math.abs(Math.sin(t * 22 + n))) : 1;
    if (dome) {
      const al = (.22 + .78 * frac) * flick, warm = 1 - frac;
      c.save();
      const gr = c.createRadialGradient(cx - rx * .25, cy - ry * .35, ry * .1, cx, cy, ry);
      gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.72, 'rgba(235,248,255,' + (.05 * al) + ')'); gr.addColorStop(.93, 'rgba(235,248,255,' + (.30 * al) + ')'); gr.addColorStop(1, 'rgba(255,' + (250 - 40 * warm) + ',' + (255 - 110 * warm) + ',' + (.62 * al) + ')');
      c.fillStyle = gr; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, TAU); c.fill();
      c.lineWidth = 1.2 + 1.8 * frac; c.strokeStyle = 'rgba(' + (255) + ',' + (252 - 30 * warm) + ',' + (255 - 120 * warm) + ',' + (.55 * al) + ')'; c.stroke();
      // glints
      c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,' + (.5 * al) + ')'; c.beginPath(); c.ellipse(cx, cy, rx * .86, ry * .86, 0, Math.PI * 1.08, Math.PI * 1.34); c.stroke();
      c.lineWidth = 2; c.beginPath(); c.ellipse(cx, cy, rx * .86, ry * .86, 0, Math.PI * 1.46, Math.PI * 1.52); c.stroke();
      // cracks: more as it wears down
      const nc = Math.floor((1 - frac) * 7.5);
      c.lineWidth = 1.3; c.strokeStyle = 'rgba(255,244,214,' + (.8 * flick) + ')';
      for (let i = 0; i < nc; i++) {
        const ck = B.cracks[i], sx = cx + Math.cos(ck.a) * rx * .97, sy = cy + Math.sin(ck.a) * ry * .97;
        c.beginPath(); c.moveTo(sx, sy);
        ck.pts.forEach((p, k) => { if (k) c.lineTo(sx - Math.cos(ck.a) * rx * k * .06 + p[1] * rx * .35, sy - Math.sin(ck.a) * ry * k * .06 + p[0] * ry * .35); });
        c.stroke();
      }
      // hit ripple
      if (o.hitAge != null && o.hitAge >= 0 && o.hitAge < .55) {
        const k = o.hitAge / .55, ang = o.hitAng == null ? -.5 : o.hitAng, hx = cx + Math.cos(ang) * rx * .96, hy = cy + Math.sin(ang) * ry * .96;
        c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, TAU); c.clip();
        glow(c, hx, hy, 70 + 90 * k, (1 - k) * .95, 0);
        c.lineWidth = 3 * (1 - k) + 1; c.strokeStyle = 'rgba(255,255,255,' + (1 - k) + ')'; c.beginPath(); c.arc(hx, hy, 18 + 190 * k, 0, TAU); c.stroke();
      }
      c.restore();
    }
    if (pearls) {
      const R = 7;
      for (let i = 0; i < 30; i++) {
        const a = i / 30 * TAU + Math.PI / 2, x = Math.cos(a) * 128, y = R_UP * 1.1 + 22 + Math.sin(a) * 26;
        const on = i < n; const front = Math.sin(a) > 0;
        const lastPop = o.popIdx === i && o.popAge != null && o.popAge < .35;
        if (on) { c.globalAlpha = (.55 + .45 * (front ? 1 : .6)) * flick; c.drawImage(B.pearl, x - R, y - R, R * 2, R * 2); c.globalAlpha = 1; if (i === Math.floor(n) - 1 && n < 30) glow(c, x, y, 16, .5 + .3 * Math.sin(t * 8), 0); }
        else if (lastPop) { const k = o.popAge / .35; glow(c, x, y, 14 + 40 * k, 1 - k, 0); star(c, x, y, 10 + 22 * k, 1 - k, k * 3); }
      }
    }
  }
  function breakFx(c, age, cx, cy, rx, ry, pearls) {
    const k = Math.min(1, age / 1.3);
    if (age < .3) glow(c, cx, cy, 300 * (age / .3) + 80, .9 * (1 - age / .3), 0);
    c.save();
    for (let i = 0; i < 30; i++) {
      const a = i / 30 * TAU + hs(i) * .1, d = 1 + 1.4 * k * (.6 + hs(i * 2.1)), x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d + 150 * k * k * (.5 + hs(i));
      c.globalAlpha = (1 - k) * .9; c.save(); c.translate(x, y); c.rotate(a + k * 4 * (hs(i * 3) - .5)); c.fillStyle = 'rgba(244,250,255,.9)'; c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 1;
      const s = 16 + 12 * hs(i * 5); c.beginPath(); c.moveTo(-s * .5, -s * .25); c.lineTo(s * .55, 0); c.lineTo(-s * .2, s * .4); c.closePath(); c.fill(); c.stroke(); c.restore();
    }
    c.globalAlpha = 1;
    if (pearls) for (let i = 0; i < 30; i++) { const a = i / 30 * TAU + Math.PI / 2, x = Math.cos(a) * 128 * (1 + k * .8), y = R_UP * 1.1 + 22 + Math.sin(a) * 26 + 90 * k * k; c.globalAlpha = 1 - k; c.drawImage(B.pearl, x - 7, y - 7, 14, 14); }
    c.globalAlpha = 1;
    for (let i = 0; i < 14; i++) star(c, cx + (hs(i * 4.1) - .5) * rx * 2.2 * (.4 + k), cy + (hs(i * 6.3) - .5) * ry * 2.2 * (.4 + k), 8 + 10 * hs(i), (1 - k) * 1.0, age * 4 + i);
    c.restore();
  }

  /* flying fruit, with a white trail. trail = [{x,y}, ...] newest first */
  function shot(c, kind, x, y, ang, t, trail, style) {
    c.save(); c.globalCompositeOperation = 'lighter';
    if (trail && trail.length > 1) {
      const n = trail.length;
      for (let pass = 0; pass < 2; pass++) {
        c.beginPath(); c.moveTo(x, y); for (let i = 0; i < n; i++) c.lineTo(trail[i].x, trail[i].y);
        c.lineCap = 'round'; c.lineJoin = 'round';
        c.strokeStyle = pass ? 'rgba(255,255,255,.65)' : GLOW[kind] + '.28)'; c.lineWidth = pass ? 4 : (style === 'comet' ? 18 : 12); c.stroke();
      }
      for (let i = 2; i < n; i += 3) star(c, trail[i].x + (hs(i + x) - .5) * 6, trail[i].y + (hs(i * 3 + y) - .5) * 6, 5 + 4 * hs(i), (1 - i / n) * .9, t * 6 + i);
    }
    c.restore();
    glow(c, x, y, 34, .55, 0);
    c.save(); c.translate(x, y); c.rotate(ang + Math.PI / 2 + Math.sin(t * 20 + x) * .05); const fc = B.fruit[kind], sz = 40, w = sz * fc.width / fc.height; c.drawImage(fc, -w / 2, -sz / 2, w, sz); c.restore();
  }
  function muzzle(c, kind, x, y, age) { // a small ring and glint where a fruit leaves the orbit
    if (age > .25) return; const k = age / .25; glow(c, x, y, 20 + 34 * k, (1 - k) * .8, 0);
    c.strokeStyle = GLOW[kind] + (1 - k) + ')'; c.lineWidth = 2.5 * (1 - k) + .5; c.beginPath(); c.arc(x, y, 8 + 26 * k, 0, TAU); c.stroke();
  }
  /* impact: flash, ring, flesh flecks in the fruit's own colour, sparkles */
  function impact(c, kind, x, y, age) {
    const D = .55; if (age > D) return; const k = age / D;
    glow(c, x, y, 60 * (.5 + k), (1 - k) * .9, 0);
    c.strokeStyle = 'rgba(255,255,255,' + (1 - k) + ')'; c.lineWidth = 3 * (1 - k) + .5; c.beginPath(); c.ellipse(x, y, 14 + 62 * k, 8 + 36 * k, 0, 0, TAU); c.stroke();
    c.strokeStyle = GLOW[kind] + (.8 * (1 - k)) + ')'; c.lineWidth = 6 * (1 - k); c.beginPath(); c.ellipse(x, y, 8 + 40 * k, 5 + 24 * k, 0, 0, TAU); c.stroke();
    const fc = B.fruit[kind];
    for (let i = 0; i < 7; i++) {
      const a = hs(i * 3.1 + kind) * TAU, d = (24 + 46 * hs(i * 7)) * Math.sqrt(k), fx = x + Math.cos(a) * d, fy = y + Math.sin(a) * d * .8 - 30 * k * (1 - k) * 2 + 40 * k * k;
      c.save(); c.globalAlpha = 1 - k; c.translate(fx, fy); c.rotate(a + k * 6); const sz = 15 * (1 - k * .5), w = sz * fc.width / fc.height; c.drawImage(fc, -w / 2, -sz / 2, w, sz); c.restore();
    }
    for (let i = 0; i < 5; i++) { const a = hs(i * 2.7) * TAU, d = 30 + 40 * k; star(c, x + Math.cos(a) * d, y + Math.sin(a) * d * .8, 9 + 6 * hs(i), (1 - k), k * 5 + i); }
  }


  /* ---- area hit that sets the ground and the humans alight. x,y = impact point (the target's torso);
     gy = ground y at that lane; R = blast radius in game units (draw it the same size as the real AoE);
     age 0..0.9 s. Leads into the game's burn: from age .25 s the ground ring hands over to FIRE.flames on every human hit
     (call burnOn for each one) so the fire seems to spread out of the blast. ---- */
  function blast(c, kind, x, y, gy, R, age) {
    const D = .9; if (age > D) return; const k = age / D, e = 1 - Math.pow(1 - Math.min(1, age / .35), 3);
    impact(c, kind, x, y, age);
    const ry = R * .22; c.save(); c.globalCompositeOperation = 'lighter';
    // expanding ground shockwave, white edge then fruit colour then orange fire rim
    const rr = R * e, a = Math.max(0, 1 - k * 1.05);
    c.lineWidth = 7 * (1 - k) + 1; c.strokeStyle = 'rgba(255,255,255,' + a + ')'; c.beginPath(); c.ellipse(x, gy, rr, rr * .22, 0, 0, TAU); c.stroke();
    c.lineWidth = 12 * (1 - k) + 1; c.strokeStyle = 'rgba(255,150,40,' + .6 * a + ')'; c.beginPath(); c.ellipse(x, gy, rr * .94, rr * .2, 0, 0, TAU); c.stroke();
    const g = c.createRadialGradient(x, gy, 0, x, gy, rr); g.addColorStop(0, 'rgba(255,200,110,' + .5 * a + ')'); g.addColorStop(.7, 'rgba(255,120,30,' + .22 * a + ')'); g.addColorStop(1, 'rgba(255,80,20,0)');
    c.save(); c.translate(0, gy); c.scale(1, .22); c.translate(0, -gy); c.fillStyle = g; c.beginPath(); c.arc(x, gy, rr, 0, TAU); c.fill(); c.restore();
    // sparks thrown outward and up
    for (let i = 0; i < 12; i++) { const an = hs(i * 5.3) * TAU, d = R * (.3 + .75 * hs(i * 2.9)) * Math.sqrt(e), up = 60 * k * (1 - k) * 2 * (.5 + hs(i));
      c.fillStyle = 'rgba(255,' + (170 + 60 * hs(i)) + ',70,' + (1 - k) + ')'; c.beginPath(); c.arc(x + Math.cos(an) * d, gy + Math.sin(an) * d * .22 - up, 2.6 * (1 - k) + .6, 0, TAU); c.fill(); }
    c.restore();
    // lingering scorch on the ground
    if (age > .15) { c.save(); c.globalAlpha = .28 * (1 - k); c.fillStyle = '#1a0f08'; c.beginPath(); c.ellipse(x, gy, R * .55, R * .12, 0, 0, TAU); c.fill(); c.restore(); }
  }
  /* burn on one human, drawn in that human's own transform (feet at 0,0): uses the game's FIRE flames and embers if loaded */
  function burnOn(c, t, w, h) {
    if (typeof FIRE === 'undefined') return;
    FIRE.flames(c, t, w, h * .6, 3); FIRE.embers(c, t, w, h, 5);
  }


  /* ---- The Ketapang's weapon: bake-free state machine for the comet volley. One per unit.
     v = APO.volley(); each frame: v.update(dt, getTarget, onLand) then v.draw(c, t, extra) in the unit's transform
     (trunk-base anchor, y up negative, ground at gy).  getTarget(k) -> {x,y,gy} in the unit's local coordinates (torso point)
     or null for no target (the fruits then wait).  onLand(info) is called once per fruit when it lands:
     info = {kind:0|1|2 (green,yellow,red), x, y, gy, R} so the game can apply AoE damage and set burn (R = blast radius, 170 default). ---- */
  function volley(opt) {
    opt = opt || {}; const V = { orbit: opt.orbit || 'ring', R: opt.R || 170, fr: [], n: 0, wait: 0, firing: null, shots: [], imps: [], mus: [], t: 0 };
    V.reset = () => { V.fr = []; V.n = 0; V.wait = 0; V.firing = null; };
    V.update = (dt, getTarget, onLand) => {
      V.t += dt; const t = V.t;
      if (!V.firing) {
        if (!getTarget(0)) return; // hold the fruits, keep the ring full
        if (V.n < 9) { V.wait += dt; if (V.wait >= .5 * (V.n + 1)) { V.fr.push({ kind: V.n % 3, slot: V.n, born: t }); V.n++; } }
        else { V.wait += dt; if (V.wait >= 4.5 + .9) V.firing = { t0: t, k: 0 }; }
      } else {
        const F = V.firing;
        while (F.k < 9 && t - F.t0 >= F.k * .06) { const f = V.fr[F.k], T = getTarget(F.k); if (f && T) {
          const by = baseY(t), sp = slot(V.orbit, f.slot, t), x0 = sp.x, y0 = by + sp.y, tx = T.x, ty = T.y, cx = x0 + (tx - x0) * .3, cy = Math.min(y0, ty) - 240;
          f.gone = 1; V.mus.push({ kind: f.kind, x: x0, y: y0, age: 0 });
          V.shots.push({ kind: f.kind, age: 0, dur: .95, trail: [], tl: 26, T, x: x0, y: y0, ang: 0, x0, y0, cx, cy, tx, ty }); } F.k++; }
        if (F.k >= 9 && t - F.t0 > 1.2 + 9 * .06) V.reset();
      }
      for (const s of V.shots) { s.age += dt; const f = Math.min(1, s.age / s.dur), u = 1 - f;
        s.x = u * u * s.x0 + 2 * u * f * s.cx + f * f * s.tx; s.y = u * u * s.y0 + 2 * u * f * s.cy + f * f * s.ty;
        s.ang = Math.atan2(2 * u * (s.cy - s.y0) + 2 * f * (s.ty - s.cy), 2 * u * (s.cx - s.x0) + 2 * f * (s.tx - s.cx));
        s.trail.unshift({ x: s.x, y: s.y }); if (s.trail.length > s.tl) s.trail.pop();
        if (f >= 1 && !s.done) { s.done = 1; const inf = { kind: s.kind, x: s.tx, y: s.ty, gy: s.T.gy || 0, R: V.R, age: 0 }; V.imps.push(inf); if (onLand) onLand(inf); } }
      V.shots = V.shots.filter(s => !s.done); for (const i of V.imps) i.age += dt; V.imps = V.imps.filter(i => i.age < .9); for (const m of V.mus) m.age += dt; V.mus = V.mus.filter(m => m.age < .3);
    };
    V.draw = (c, t, extra) => {
      const fl = V.fr.filter(f => !f.gone).map(f => ({ kind: f.kind, slot: f.slot, age: V.t - f.born }));
      draw(c, t, Object.assign({ fruits: fl, orbit: V.orbit }, extra || {}));
      for (const m of V.mus) muzzle(c, m.kind, m.x, m.y, m.age);
      for (const s of V.shots) shot(c, s.kind, s.x, s.y, s.ang, t, s.trail, 'comet');
      for (const i of V.imps) blast(c, i.kind, i.x, i.y, i.gy, i.R, i.age);
    };
    return V;
  }

  /* ---- card art ---- */
  function frame(c, w, h, t, r) {
    r = r || 14; c.save();
    c.beginPath(); c.roundRect ? c.roundRect(0, 0, w, h, r) : c.rect(0, 0, w, h);
    const bg = c.createLinearGradient(0, 0, w, h); bg.addColorStop(0, '#ffffff'); bg.addColorStop(.5, '#f2f0f8'); bg.addColorStop(1, '#fbf6ea'); c.fillStyle = bg; c.fill();
    c.clip();
    // slow diagonal sheen
    const p = ((t * .22) % 1) * (w + h) * 1.6 - h * .8, sh = c.createLinearGradient(p - 60, 0, p + 60, h * .6); sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(.5, 'rgba(255,255,255,.95)'); sh.addColorStop(1, 'rgba(255,255,255,0)');
    c.globalAlpha = .75; c.fillStyle = sh; c.fillRect(0, 0, w, h); c.globalAlpha = 1;
    // pearly tints that drift
    const tint = (x, y, col, ph) => { const gg = c.createRadialGradient(x, y, 0, x, y, w * .7); gg.addColorStop(0, col); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.globalAlpha = .55 + .25 * Math.sin(t * .8 + ph); c.fillRect(0, 0, w, h); };
    tint(w * (.2 + .15 * Math.sin(t * .5)), h * .2, 'rgba(255,214,230,.35)', 0); tint(w * .85, h * (.7 + .1 * Math.sin(t * .4)), 'rgba(205,230,255,.38)', 2); tint(w * .4, h * .95, 'rgba(255,238,190,.35)', 4); c.globalAlpha = 1;
    c.restore();
    c.save(); c.beginPath(); c.roundRect ? c.roundRect(2, 2, w - 4, h - 4, r) : c.rect(2, 2, w - 4, h - 4);
    c.lineWidth = 5; c.strokeStyle = 'rgba(255,255,255,.95)'; c.shadowColor = 'rgba(255,248,220,.95)'; c.shadowBlur = 14; c.stroke(); c.shadowBlur = 0;
    c.lineWidth = 1.2; c.strokeStyle = 'rgba(190,196,214,.9)'; c.beginPath(); c.roundRect ? c.roundRect(7, 7, w - 14, h - 14, r - 4) : c.rect(7, 7, w - 14, h - 14); c.stroke(); c.restore();
    for (let i = 0; i < 9; i++) { const ph = (t * .5 + hs(i * 4.4)) % 1; star(c, hs(i * 2.9) * w, hs(i * 5.1) * h, 6 + 8 * hs(i), Math.sin(ph * Math.PI), t + i); }
    star(c, 10, 10, 14, .7 + .3 * Math.sin(t * 3), t); star(c, w - 10, h - 10, 14, .7 + .3 * Math.sin(t * 3 + 2), -t);
  }
  function badge(c, x, y, r, t) { // the Apotheotic emblem: a white eight-ray star in a pearl disc, no text
    glow(c, x, y, r * 2.4, .6 + .2 * Math.sin(t * 2), 0); c.save(); c.translate(x, y);
    const gg = c.createRadialGradient(-r * .3, -r * .35, 0, 0, 0, r); gg.addColorStop(0, '#ffffff'); gg.addColorStop(.7, '#eceaf4'); gg.addColorStop(1, '#c8cbe0'); c.fillStyle = gg; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 2; c.stroke();
    c.rotate(t * .3); c.fillStyle = '#ffffff'; c.strokeStyle = 'rgba(160,168,196,.9)'; c.lineWidth = 1;
    c.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = i % 2 ? r * .34 : r * .84; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.fill(); c.stroke();
    c.restore(); star(c, x + r * .5, y - r * .6, r * .5, .6 + .4 * Math.sin(t * 4), t);
  }
  function portrait(c, w, h, t, sil) {
    const G = B.gs, sc = Math.min(w / (165 * G), h / (176 * G));
    c.save(); c.translate(w / 2, h * .97); c.scale(sc, sc); c.translate(0, -42 * G);
    const src = sil ? B.sil : B.tree;
    if (!sil) glow(c, 0, -75 * G, 240, .55 + .15 * Math.sin(t * 1.7), 0);
    c.drawImage(src, -B.ox / B.dpr, -B.oy / B.dpr, src.width / B.dpr, src.height / B.dpr);
    if (!sil) for (let i = 0; i < 10; i++) { const ph = (t * .3 + hs(i)) % 1; star(c, (hs(i * 3.3) - .5) * 300, -hs(i * 6.1) * 330 + 60, 8 + 8 * hs(i), Math.sin(ph * Math.PI), t + i); }
    c.restore();
  }
  /* the pull reveal: t 0..5 s. Light gathers into a white sea almond, it splits, the tree rises out of the light. */
  function reveal(c, w, h, t) {
    const cx = w / 2, cy = h * .56;
    c.save(); c.fillStyle = 'rgba(14,12,26,1)'; c.fillRect(0, 0, w, h);
    const flash = t < 1.9 ? 0 : Math.max(0, 1 - (t - 1.9) / .7);
    // motes gather
    if (t < 2.1) for (let i = 0; i < 46; i++) { const ph = Math.min(1, t / 1.7 + hs(i) * -.25), a = hs(i * 3) * TAU, d = (1 - Math.max(0, ph)) * (h * .62) * (.4 + hs(i * 5)); star(c, cx + Math.cos(a + ph * 2) * d, cy + Math.sin(a + ph * 2) * d * .8, 5 + 6 * hs(i * 9), Math.max(0, ph) * .95, t * 3 + i); }
    // the almond
    if (t < 2.0) { const k = Math.min(1, t / 1.4), pul = 1 + .08 * Math.sin(t * 12); glow(c, cx, cy, (80 + 160 * k) * pul, .35 + .6 * k, 0); c.save(); c.translate(cx, cy); c.rotate(-.5 + t * .6); c.scale(pul * (.5 + .6 * k), pul * (.5 + .6 * k)); const fc = B.fruit[1], sz = 120, ww = sz * fc.width / fc.height; c.globalAlpha = 1 - Math.max(0, (t - 1.6) / .4); c.drawImage(fc, -ww / 2, -sz / 2, ww, sz); c.globalCompositeOperation = 'lighter'; c.globalAlpha = (.5 + .5 * k) * (1 - Math.max(0, (t - 1.6) / .4)); c.drawImage(fc, -ww / 2, -sz / 2, ww, sz); c.restore(); }
    // rays
    if (t > 1.7) { const k = Math.min(1, (t - 1.7) / .8); c.save(); c.translate(cx, cy); c.rotate(t * .25); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 14; i++) { c.rotate(TAU / 14); const gr = c.createLinearGradient(0, 0, 0, -h * .9); gr.addColorStop(0, 'rgba(255,250,235,' + (.45 * k) + ')'); gr.addColorStop(1, 'rgba(255,250,235,0)'); c.fillStyle = gr; c.beginPath(); c.moveTo(-6, 0); c.lineTo(6, 0); c.lineTo(26, -h * .9); c.lineTo(-26, -h * .9); c.closePath(); c.fill(); } c.restore(); }
    // the tree rises
    if (t > 1.9) {
      const k = Math.min(1, (t - 1.9) / 1.6), e = 1 - Math.pow(1 - k, 3), sc = Math.min(w / (180 * B.gs), h / (190 * B.gs)) * (.8 + .2 * e);
      c.save(); c.translate(cx, h * .84 - 12 * Math.sin(t * Math.PI * 2 / 3.5)); c.scale(sc, sc); c.globalAlpha = e; glow(c, 0, -75 * B.gs, 270, .8, 0);
      c.drawImage(B.tree, -B.ox / B.dpr, -B.oy / B.dpr, B.tree.width / B.dpr, B.tree.height / B.dpr);
      for (let i = 0; i < 16; i++) { const ph = (t * .35 + hs(i)) % 1; star(c, (hs(i * 3.3) - .5) * 320, -hs(i * 6.1) * 340 + 70 - ph * 40, 7 + 8 * hs(i), Math.sin(ph * Math.PI) * e, t + i); }
      c.restore();
    }
    if (flash > 0) { c.fillStyle = 'rgba(255,255,255,' + flash + ')'; c.fillRect(0, 0, w, h); }
    c.restore();
  }
  function baseY(t, o) { o = o || {}; const hover = o.hover == null ? 170 : o.hover, bob = o.bob == null ? 14 : o.bob; return -(hover + R_UP * B.gs / 2.28 + (Math.sin(t * Math.PI * 2 / 3.5) * .5 + .5) * bob); }
  return { setN(v) { KSLN = v; }, setX(f) { SLOTX = f; }, setOff(x, y) { KOFF.x = x; KOFF.y = y; }, volley, blast, burnOn, bake, draw, baseY, slot, fruit, shot, muzzle, impact, frame, badge, portrait, reveal, star, glow, get B() { return B; } };
})();
/*§ Public face of the Ketapang painter: KETA.render({...}) returns a canvas painted once and reused. */
const KETA = { render, build, BOUNDS: [BX0, BY0, BX1, BY1] };
root.KETA = KETA; root.APO = APO;
})(typeof self !== 'undefined' ? self : this);

