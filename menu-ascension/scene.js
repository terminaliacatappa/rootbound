/* The ascension: a living Apotheotic Ketapang rises through black space past the
   dead forms of earlier Ketapangs. A small 3D world (x right, y up, z away from the
   camera) projected with perspective; the camera rises with the tree, so stars,
   husks and drifting leaves slide down at speeds set by their depth. */
(function (root) {
'use strict';
const TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
function rng(seed) { let a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

const YAWS = [];
for (let i = -5; i <= 5; i++) YAWS.push(i * .15);
const HUSKS = [
  { seed: 21, keep: .15, yaw: .5 }, { seed: 33, keep: .08, yaw: -.4, split: 1, variant: 1 },
  { seed: 47, keep: .25, yaw: 1.2, variant: 2 }, { seed: 58, keep: .05, yaw: 2, split: -1 },
  { seed: 61, keep: .12, yaw: -1, chunks: 3 }, { seed: 74, keep: .3, yaw: 2.6, variant: 1 },
  { seed: 86, keep: .04, yaw: .1, split: 1, chunks: 3 }, { seed: 93, keep: .18, yaw: -2.2, variant: 2 },
  { seed: 105, keep: .1, yaw: 1.7, split: -1, variant: 1 }
];

function Ascension() {
  const S = {
    W: 0, H: 0, dpr: 1, f: 1, KZ: 10, pitch: .3, treeH: 4, t: 0, camY: 0, th: 0, dragX: 0,
    speed: 1, form: 0, living: {}, husks: [], hero: [], field: [], stars: [], specks: [], leaves: [], motes: [],
    glow: null, shimmer: null, dust: null, reduce: false, make: null
  };
  const R = rng(2026);
  const MAXTH = .75;

  function resize(W, H, dpr) {
    S.W = W; S.H = H; S.dpr = dpr;
    S.f = Math.max(H, W * 1.3) * 1.1;
    S.treePx = Math.min(H * .4, W * .86);
    S.treeH = S.treePx * S.KZ / S.f;
    if (!S.hero.length) populate();
  }
  const halfW = z => S.W / 2 * z / S.f, halfH = z => S.H / 2 * z / S.f;

  /* the world turns about the living tree's trunk: (x, z) are measured from that
     axis, z away from the camera; the camera sits KZ in front and orbits by th */
  function view(o) {
    const c = Math.cos(S.th), s = Math.sin(S.th), cp = Math.cos(S.pitch), sp = Math.sin(S.pitch);
    const X = o.x * c - o.z * s, Zf = S.KZ + o.x * s + o.z * c, Y = o.y - S.camY;
    // the camera looks up a little, toward the light the tree rises into
    const Yc = Y * cp - Zf * sp, Z = Zf * cp + Y * sp;
    return { X, Z, SY: S.H / 2 - Yc * S.f / Z };
  }
  function placeRing(o, r0, r1, pw) { // near the living tree, any direction (drifting leaves)
    const a = R() * TAU, r = S.treeH * (r0 + Math.pow(R(), pw) * (r1 - r0));
    o.x = Math.cos(a) * r; o.z = Math.sin(a) * r;
    if (o.z < 0 && Math.abs(o.x) < S.treeH * 1.1) o.x += Math.sign(o.x || 1) * S.treeH * 1.2;
  }
  // inside the space the camera can see as it turns: depth from the camera, then a place on screen
  function placeView(o, z0, z1, pw, top) {
    let Z = z0 + Math.pow(R(), pw) * (z1 - z0);
    if (Z < S.KZ && R() < .7) Z = S.KZ + 1 + R() * (z1 - S.KZ) * .3; // only a few pass in front
    let X = (R() * 2 - 1) * (halfW(Z) * 1.2 + Z * Math.sin(MAXTH));
    const Yc = (top ? 1.05 + R() * .35 : R() * 2.4 - 1.2) * halfH(Z) + (top ? S.treeH * .8 * S.f / S.f : 0);
    if (Z < S.KZ + 1.5 && Math.abs(X) < halfW(Z) * .6) X = Math.sign(X || 1) * (halfW(Z) * (.6 + R() * .7)); // near ones pass at the sides
    const cp = Math.cos(S.pitch), sp = Math.sin(S.pitch), Y = Yc * cp + Z * sp, Zf = Z * cp - Yc * sp;
    const c = Math.cos(S.th), s = Math.sin(S.th), zz = Zf - S.KZ;
    o.x = X * c + zz * s; o.z = -X * s + zz * c; o.y = S.camY + Y;
  }
  function spanY(o) { return halfH(Math.max(3, S.KZ + o.z)) * 1.2 + S.treeH * o.size; }
  function newHusk(o, init, field) {
    o.size = .6 + R() * .7; o.rot = (R() - .5) * 2.6; o.vr = (R() - .5) * .1; o.idx = Math.floor(R() * 9); o.flip = R() < .5 ? -1 : 1;
    if (field) placeView(o, 160, 1100, .85, !init); else placeView(o, 3.2, 160, 1.5, !init);
    return o;
  }
  function populate() {
    for (let i = 0; i < 280; i++) S.hero.push(newHusk({ kind: 'husk' }, true, false));
    for (let i = 0; i < 1500; i++) S.field.push(newHusk({ kind: 'field' }, true, true));
    for (let i = 0; i < 560; i++) S.stars.push(star(true));
    for (let i = 0; i < 22; i++) S.specks.push(speck(true));
    for (let i = 0; i < 46; i++) S.leaves.push(leaf(true));
  }
  function star(init) {
    // stars are at infinity: only the turn moves them sideways
    return { ax: (R() * 2 - 1) * 1.7, ay: (init ? R() : -.02 - R() * .1), b: Math.pow(R(), 3), tw: R() * TAU, ts: .5 + R() * 2, c: R(), sp: .004 + R() * .01 };
  }
  function speck(init) {
    const z = 1.4 + R() * 5;
    return { z, x: (R() * 2 - 1) * halfW(z) * 1.2, y: S.camY + (init ? (R() * 2 - 1) : 1.1 + R() * .6) * halfH(z), b: .2 + R() * .5 };
  }
  function leaf(init) {
    const o = { a: R() * TAU, va: (R() - .5) * 2, tu: R() * TAU, vt: .8 + R() * 2.5, s: .7 + R() * .7, c: R(), size: .1 };
    placeView(o, 2, 40, 1.2, !init);
    return o;
  }

  /* ---------- stepping ---------- */
  function step(dt) {
    dt = Math.min(dt, .05);
    S.t += dt;
    const sp = S.treeH * .11 * S.speed * (S.reduce ? .35 : 1);
    S.camY += sp * dt;
    if (!S.dragging) S.dragX *= Math.pow(.25, dt);
    const auto = S.reduce ? 0 : Math.sin(S.t * TAU / 46) * .6;
    S.th = clamp(auto + S.dragX * .7, -MAXTH, MAXTH);
    const below = (o, extra) => { const v = view(o); if (v.Z < .8) return true; return v.SY - extra * S.f / v.Z > S.H * 1.05; };
    for (const o of S.hero) { o.rot += o.vr * dt; if (below(o, S.treeH * o.size * .8)) newHusk(o, false, false); }
    for (const o of S.field) if (below(o, S.treeH * o.size * .8)) newHusk(o, false, true);
    for (const s of S.stars) { s.ay += s.sp * dt * S.speed * .3; if (s.ay > 1.04) Object.assign(s, star(false)); }
    for (let i = 0; i < S.specks.length; i++) { const s = S.specks[i]; if (S.H / 2 - (s.y - S.camY) * S.f / s.z > S.H * 1.2) S.specks[i] = speck(false); }
    for (let i = 0; i < S.leaves.length; i++) { const l = S.leaves[i]; l.a += l.va * dt; l.tu += l.vt * dt; l.y -= S.treeH * .01 * dt; if (below(l, S.treeH * .1)) S.leaves[i] = leaf(false); }
    if (!S.reduce && S.motes.length < 90 && R() < dt * 28) {
      const a = R() * TAU, rr = Math.sqrt(R());
      S.motes.push({ x: Math.cos(a) * rr * S.treeH * .42, y: S.camY + S.treeH * (.25 + R() * .55), z: S.KZ + Math.sin(a) * rr * 1.5, vy: sp * (.55 + R() * .35), life: 0, max: 3 + R() * 4, s: .5 + R() });
    }
    for (const m of S.motes) { m.y += m.vy * dt; m.life += dt; m.x += Math.sin(S.t * .7 + m.max) * dt * S.treeH * .01; }
    S.motes = S.motes.filter(m => m.life < m.max);
  }

  /* ---------- drawing ---------- */
  const sx = (x, z) => S.W / 2 + x * S.f / z;
  const sy = (y, z) => S.H / 2 - (y - S.camY) * S.f / z;
  function treeY() { return S.H * .46 + Math.sin(S.t * .6) * S.H * .006; }

  function drawBackground(c) {
    c.fillStyle = '#000'; c.fillRect(0, 0, S.W, S.H);
    // the far light the tree rises toward; the endless dead fade into its haze
    const g = c.createRadialGradient(S.W / 2, -S.H * .15, 0, S.W / 2, -S.H * .15, S.H * 1.25);
    g.addColorStop(0, 'rgba(118,132,172,.30)'); g.addColorStop(.4, 'rgba(48,56,84,.16)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.fillRect(0, 0, S.W, S.H);
  }
  function drawStars(c) {
    const k = S.dpr;
    for (const s of S.stars) {
      const x = S.W / 2 + (s.ax - S.th) * S.f * .55, y = s.ay * S.H;
      if (x < -4 || x > S.W + 4) continue;
      const tw = S.reduce ? 1 : .65 + .35 * Math.sin(S.t * s.ts + s.tw);
      const a = (.18 + s.b * .8) * tw, r = (.5 + s.b * 1.3) * k;
      c.fillStyle = s.c < .15 ? 'rgba(255,226,196,' + a + ')' : s.c < .35 ? 'rgba(200,215,255,' + a + ')' : 'rgba(255,255,255,' + a + ')';
      c.fillRect(x - r / 2, y - r / 2, r, r);
      if (s.b > .93) { c.fillStyle = 'rgba(255,255,255,' + a * .2 + ')'; const q = Math.max(.6, r * .18); c.fillRect(x - r * 2.2, y - q / 2, r * 4.4, q); c.fillRect(x - q / 2, y - r * 2.2, q, r * 4.4); }
    }
  }
  /* beyond the field: endless layers of husks too far to tell apart, as tiles */
  function buildDust() {
    if (S.dust || !S.make || S.husks.filter(Boolean).length < 9) return;
    const tiles = [];
    for (const [n, smin, smax, amin, amax] of [[1800, 5, 14, .12, .34], [3600, 2.5, 7, .08, .22]]) {
      const T = Math.round(720 * S.dpr / 2) * 2, cv = S.make(T, T), c = cv.getContext('2d'), Rd = rng(n);
      for (let i = 0; i < n; i++) {
        const sp = S.husks[Math.floor(Rd() * 9)], img = sp.tiny, hh = (smin + Rd() * (smax - smin)) * S.dpr, ww = hh * sp.w / sp.h;
        const x = Rd() * T, y = Rd() * T, rot = (Rd() - .5) * 2.4;
        c.globalAlpha = amin + Rd() * (amax - amin);
        for (const dx of [0, -T, T]) for (const dy of [0, -T, T]) {
          const X = x + dx, Y = y + dy; if (X < -ww || X > T + ww || Y < -hh || Y > T + hh) continue;
          c.save(); c.translate(X, Y); c.rotate(rot); c.drawImage(img, -ww / 2, -hh / 2, ww, hh); c.restore();
        }
      }
      tiles.push(cv);
    }
    S.dust = tiles;
  }
  function drawDust(c) {
    if (!S.dust) return;
    const L = [[S.dust[1], 7000, .9], [S.dust[0], 3200, 1]];
    for (const [tile, Zl, al] of L) {
      const T = tile.width, ox = ((-S.th * S.f * .55) % T + T) % T, oy = ((S.camY * S.f / Zl) % T + T) % T;
      c.globalAlpha = al;
      for (let x = ox - T; x < S.W; x += T) for (let y = oy - T; y < S.H; y += T) c.drawImage(tile, x, y);
    }
    c.globalAlpha = 1;
  }
  function drawLeaf(c, l, v) {
    const x = sx(v.X, v.Z), y = v.SY, sz = S.treeH * .016 * l.s * S.f / v.Z;
    if (x < -sz || x > S.W + sz || y < -sz || y > S.H + sz) return;
    const fog = clamp(1 - (v.Z - 6) / 45) * .8 + .1;
    c.save(); c.translate(x, y); c.rotate(l.a); c.scale(Math.cos(l.tu), 1);
    const g = 34 + l.c * 34;
    c.fillStyle = 'rgba(' + (g + 20) + ',' + (g + 14) + ',' + (g + 10) + ',' + fog * .8 + ')';
    c.beginPath(); c.moveTo(0, -sz); c.quadraticCurveTo(sz * .62, -sz * .2, 0, sz); c.quadraticCurveTo(-sz * .62, -sz * .2, 0, -sz); c.fill();
    c.restore();
  }
  function drawField(c, o, v) {
    const sp = S.husks[o.idx]; if (!sp) return;
    const pxH = S.treeH * o.size * S.f / v.Z; if (pxH < 1.5) return;
    const x = sx(v.X, v.Z), y = v.SY, r = pxH;
    if (x + r < 0 || x - r > S.W || y + r < 0 || y - r > S.H) return;
    const fog = clamp(1 - (v.Z - 160) / 1100) * .6 + .32;
    const sc = pxH / sp.h * 8;
    c.globalAlpha = fog;
    c.save(); c.translate(x, y); c.rotate(o.rot); c.scale(sc * o.flip, sc);
    c.drawImage(sp.tiny, -sp.w / 16, -sp.oy * .62 / 8); c.restore();
  }
  function drawHusk(c, o, v) {
    const sp = S.husks[o.idx]; if (!sp) return;
    if (v.Z < 1.6) return;
    const pxH = S.treeH * o.size * S.f / v.Z;
    const near = v.Z < 8.5, small = near || v.Z > 70, NK = small ? 3 : 1, img = small ? sp.low : sp.dark, lit = small ? sp.lowLit : sp.lit;
    const scale = pxH / sp.h;
    const x = sx(v.X, v.Z), y = v.SY, r = Math.max(sp.w, sp.h) * scale;
    if (x + r < 0 || x - r > S.W || y + r < 0 || y - r > S.H) return;
    let fog = v.Z > S.KZ ? clamp(1 - (v.Z - S.KZ) / 190) * .7 + .25 : .42;
    if (v.Z < 3) fog *= (v.Z - 1.6) / 1.4;
    const dy = o.y - (S.camY + S.KZ * Math.tan(S.pitch)), d2 = (o.x * o.x + dy * dy + o.z * o.z) / (S.treeH * S.treeH);
    const light = Math.exp(-d2 / 2.2) * (near ? .12 : .4);
    c.save(); c.translate(x, y); c.rotate(o.rot); c.scale(scale * o.flip * NK, scale * NK);
    const cx = -sp.w / 2 / NK, cy = -sp.oy * .62 / NK;
    c.globalAlpha = fog; c.drawImage(img, cx, cy);
    if (light > .02) { c.globalAlpha = fog * clamp(light * 1.1); c.drawImage(lit, cx, cy); }
    if (!small && sp.glints && !S.reduce) {
      c.globalCompositeOperation = 'lighter';
      for (const g of sp.glints) {
        const a = Math.max(0, Math.sin(S.t * g.sp + g.ph + o.idx)) ** 6 * fog * .9;
        if (a < .02) continue;
        const gx = cx + g.x, gy = cy + g.y, rr = 7 / scale * S.dpr * .5 * (.6 + light);
        c.globalAlpha = a;
        const gr = c.createRadialGradient(gx, gy, 0, gx, gy, rr * 2);
        gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.3, 'rgba(220,232,255,.5)'); gr.addColorStop(1, 'rgba(220,232,255,0)');
        c.fillStyle = gr; c.fillRect(gx - rr * 2, gy - rr * 2, rr * 4, rr * 4);
      }
      c.globalCompositeOperation = 'source-over';
    }
    c.restore(); c.globalAlpha = 1;
  }
  function drawSpecks(c) {
    const sp = S.treeH * .11 * S.speed;
    c.lineCap = 'round';
    for (const s of S.specks) {
      const x = sx(s.x, s.z), y = sy(s.y, s.z), len = Math.max(2, sp * S.f / s.z * .12);
      c.strokeStyle = 'rgba(210,220,255,' + s.b * .5 + ')'; c.lineWidth = Math.max(1, 2.2 * S.dpr / s.z * 2);
      c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - len); c.stroke();
    }
  }
  function frames() {
    const L = S.living[S.form]; if (!L) return [];
    return YAWS.map((y, i) => L[i] ? { y, i, sp: L[i] } : null).filter(Boolean);
  }
  function drawLiving(c) {
    const fr = frames(); if (!fr.length) return;
    const x = S.W / 2, baseY = treeY();
    // yaw: a slow turn back and forth, plus the drag
    const lo = fr[0].y, hi = fr[fr.length - 1].y;
    let yaw = S.th;
    yaw = clamp(yaw, lo, hi);
    let a = fr[0], b = fr[0];
    for (let i = 0; i < fr.length - 1; i++) if (yaw >= fr[i].y && yaw <= fr[i + 1].y) { a = fr[i]; b = fr[i + 1]; break; }
    if (yaw >= hi) a = b = fr[fr.length - 1];
    const tB = a === b ? 0 : (yaw - a.y) / (b.y - a.y);
    const C = S.living[S.form][5] || a.sp, scale = S.treePx / C.h;
    const AY = C.oy - C.h / 2; // trunk base below the centre, kept the same for every frame
    const tilt = Math.sin(S.t * .37) * .015;
    const cxT = x, cyT = baseY; // tree centre on screen
    // halo
    c.save(); c.globalCompositeOperation = 'lighter';
    const pulse = S.reduce ? 1 : .9 + .1 * Math.sin(S.t * 1.1);
    const hr = S.treePx * .85, hy = cyT - S.treePx * .2;
    let g = c.createRadialGradient(cxT, hy, 0, cxT, hy, hr);
    g.addColorStop(0, 'rgba(255,255,255,' + .2 * pulse + ')'); g.addColorStop(.35, 'rgba(200,215,255,' + .085 * pulse + ')'); g.addColorStop(1, 'rgba(120,140,220,0)');
    c.fillStyle = g; c.fillRect(cxT - hr, hy - hr, hr * 2, hr * 2);
    // beams from above, toward which it rises
    for (let i = 0; i < 5; i++) {
      const ang = (i - 2) * .13 + Math.sin(S.t * .2 + i) * .03, w = S.treePx * (.1 + .05 * (i % 2));
      c.save(); c.translate(cxT, cyT - S.treePx * .2); c.rotate(ang);
      const bg = c.createLinearGradient(0, 0, 0, -S.H);
      bg.addColorStop(0, 'rgba(255,255,255,0)'); bg.addColorStop(.25, 'rgba(225,235,255,' + .045 * pulse + ')'); bg.addColorStop(1, 'rgba(225,235,255,0)');
      c.fillStyle = bg; c.beginPath(); c.moveTo(-w * .2, 0); c.lineTo(w * .2, 0); c.lineTo(w, -S.H); c.lineTo(-w, -S.H); c.fill(); c.restore();
    }
    c.restore();
    c.save(); c.translate(cxT, cyT); c.rotate(tilt); c.scale(scale, scale);
    // its own light: a soft white copy of the tree behind it
    if (S.glow) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = .32 * pulse; c.drawImage(S.glow, -C.ox - C.w * .04, AY - C.oy - C.h * .03, C.w * 1.08, C.h * 1.06); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
    c.drawImage(a.sp.canvas, -a.sp.ox, AY - a.sp.oy);
    if (tB > .01) { c.globalAlpha = tB; c.drawImage(b.sp.canvas, -b.sp.ox, AY - b.sp.oy); c.globalAlpha = 1; }
    if (a.sp.rim) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = (.42 + .14 * pulse) * (1 - tB); c.drawImage(a.sp.rim, -a.sp.ox, AY - a.sp.oy);
      if (tB > .01 && b.sp.rim) { c.globalAlpha = (.42 + .14 * pulse) * tB; c.drawImage(b.sp.rim, -b.sp.ox, AY - b.sp.oy); }
      c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
    c.restore();
    // white shimmer sweeping over it (Apotheotic)
    if (S.shimmer && !S.reduce) {
      const sp = a.sp, sc = S.shimmer, w = Math.ceil(sp.w * scale), h = Math.ceil(sp.h * scale);
      if (sc.width !== w || sc.height !== h) { sc.width = w; sc.height = h; }
      const s2 = sc.getContext('2d'); s2.globalCompositeOperation = 'source-over'; s2.clearRect(0, 0, w, h);
      s2.drawImage(sp.canvas, 0, 0, w, h);
      s2.globalCompositeOperation = 'source-in';
      const ph = ((S.t * .14) % 1.7) - .35, bx = ph * (w + h);
      const lg = s2.createLinearGradient(bx - h * .4, 0, bx, h * .9);
      lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(.5, 'rgba(255,255,255,.95)'); lg.addColorStop(1, 'rgba(255,255,255,0)');
      s2.fillStyle = lg; s2.fillRect(0, 0, w, h);
      c.save(); c.translate(cxT, cyT); c.rotate(tilt); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .24;
      c.drawImage(sc, -sp.ox * scale, (AY - sp.oy) * scale); c.restore();
    }
    // and a fine, steady white rim of sparkle on the crown
    if (!S.reduce) {
      c.save(); c.globalCompositeOperation = 'lighter';
      const n = 14;
      for (let i = 0; i < n; i++) {
        const ph = S.t * (.5 + (i % 5) * .13) + i * 2.1, a2 = Math.max(0, Math.sin(ph)) ** 8;
        if (a2 < .03) continue;
        const ang = i * 2.399, rr = Math.sqrt((i + .5) / n);
        const px = cxT + Math.cos(ang) * rr * S.treePx * .42, py = cyT - S.treePx * .38 + Math.sin(ang) * rr * S.treePx * .22;
        const r = S.treePx * .018;
        const gr = c.createRadialGradient(px, py, 0, px, py, r * 2.5);
        gr.addColorStop(0, 'rgba(255,255,255,' + a2 + ')'); gr.addColorStop(1, 'rgba(255,255,255,0)');
        c.fillStyle = gr; c.fillRect(px - r * 3, py - r * 3, r * 6, r * 6);
        c.fillStyle = 'rgba(255,255,255,' + a2 * .7 + ')'; c.fillRect(px - r * 2.2, py - .5 * S.dpr, r * 4.4, S.dpr); c.fillRect(px - .5 * S.dpr, py - r * 2.2, S.dpr, r * 4.4);
      }
      c.restore();
    }
  }
  function drawMotes(c) {
    c.save(); c.globalCompositeOperation = 'lighter';
    for (const m of S.motes) {
      // motes are in the tree's frame: placed relative to the tree on screen
      const x = S.W / 2 + m.x * S.f / m.z, y = treeY() - S.treePx * .0 - (m.y - S.camY - S.treeH * .45) * S.f / m.z;
      const a = Math.sin(Math.PI * m.life / m.max) * .7, r = m.s * S.dpr * 1.1;
      c.fillStyle = 'rgba(240,246,255,' + a + ')'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    }
    c.restore();
  }
  function draw(c) {
    buildDust();
    drawBackground(c);
    drawStars(c);
    drawDust(c);
    const list = [];
    for (const o of S.field) { const v = view(o); if (v.Z > 2) list.push([v.Z, 0, o, v]); }
    for (const o of S.hero) { const v = view(o); if (v.Z > 1.6) list.push([v.Z, 1, o, v]); }
    for (const l of S.leaves) { const v = view(l); if (v.Z > 1.6) list.push([v.Z, 2, l, v]); }
    list.sort((p, q) => q[0] - p[0]);
    let i = 0;
    const one = e => e[1] === 0 ? drawField(c, e[2], e[3]) : e[1] === 1 ? drawHusk(c, e[2], e[3]) : drawLeaf(c, e[2], e[3]);
    for (; i < list.length && list[i][0] > S.KZ; i++) one(list[i]);
    c.globalAlpha = 1;
    drawMotes(c);
    drawLiving(c);
    for (; i < list.length; i++) one(list[i]);
    c.globalAlpha = 1;
    drawSpecks(c);
    const vg = c.createRadialGradient(S.W / 2, S.H * .5, Math.min(S.W, S.H) * .35, S.W / 2, S.H * .5, Math.max(S.W, S.H) * .78);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.5)');
    c.fillStyle = vg; c.fillRect(0, 0, S.W, S.H);
  }

  /* ---------- sprite work list ---------- */
  function jobs(form, livingOnly) {
    const order = [5, 4, 6, 3, 7, 2, 8, 1, 9, 0, 10];
    const J = [];
    J.push({ kind: 'living', form, i: order[0], yaw: YAWS[order[0]], glow: 1 });
    if (!livingOnly) HUSKS.slice(0, 4).forEach((h, i) => J.push({ kind: 'husk', i, p: h }));
    order.slice(1, 5).forEach(i => J.push({ kind: 'living', form, i, yaw: YAWS[i] }));
    if (!livingOnly) HUSKS.slice(4).forEach((h, k) => J.push({ kind: 'husk', i: k + 4, p: h }));
    order.slice(5).forEach(i => J.push({ kind: 'living', form, i, yaw: YAWS[i] }));
    return J;
  }
  function sizes() {
    const livingS = Math.max(1.5, Math.min(6.5, S.treePx / 175));
    const huskS = Math.max(1.2, Math.min(3.4, S.treePx * .72 / 175));
    return { livingS, huskS };
  }
  function accept(job, out) {
    if (job.kind === 'living') { (S.living[job.form] = S.living[job.form] || [])[job.i] = out; if (out.glow) S.glow = out.glow; }
    else S.husks[job.i] = out;
  }
  return { S, resize, step, draw, jobs, sizes, accept, YAWS, HUSKS,
    readyEnough: () => !!(S.living[S.form] && S.living[S.form][5]) && S.husks.filter(Boolean).length >= 3 };
}
root.Ascension = Ascension;
if (typeof module !== 'undefined') module.exports = Ascension;
})(typeof self !== 'undefined' ? self : this);
