/* Rootbound art test: a realistic Ketapang (Terminalia catappa) painted in code.
   Preview only, not wired into the game.

   How it works: the tree is grown as a small 3D model (trunk, tiers of
   sympodial "Terminalia branching", rosettes of obovate leaves at upturned
   branch tips), every leaf is lit from the upper left with diffuse light,
   gloss, see-through light on undersides and crown shade, then the parts are
   painted far to near onto a canvas. Paint it once and keep the canvas as a
   sprite; drawing that canvas each frame is one drawImage.

   KETA.render({S, variant, seed, dmg, paper, shadow, makeCanvas})
     S        pixels per tree unit (the trunk is 112 units tall)
     variant  0 normal, 1 fruiting, 2 flowering (red flush + flower spikes)
     seed     any integer: each seed grows a different tree
     dmg      0..1 damage, drops and dries leaves, fruit falls first
     paper    adds paper grain and a soft cut-out edge shadow (default true)
     shadow   ground shadow and fallen leaves (default true)
     roots    true: a floating, intact tree with its whole root system and no ground
   returns {canvas, ox, oy}: (ox, oy) is the pixel where the trunk meets the ground. */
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
  const pd = o.pad || 0, by1 = (o.roots ? BY1R : BY1) + pd, S = o.S, W = Math.ceil((BX1 - BX0 + 2 * pd) * S), Hh = Math.ceil((by1 - BY0 + pd) * S);
  const ox = (pd - BX0) * S, oy = (pd - BY0) * S;
  const scene = build(o);
  if (o.xform) o.xform(scene, { DEPTH });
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

const KETA = { render, build, BOUNDS: [BX0, BY0, BX1, BY1] };
if (typeof module !== 'undefined' && module.exports) module.exports = KETA; else root.KETA = KETA;
})(typeof self !== 'undefined' ? self : this);
