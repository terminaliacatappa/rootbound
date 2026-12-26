/* World 21 end screen: "Humanity's End".
   The same scene as the ascension home menu (menu-ascension/scene.js): the living Ketapang floating
   through space past the dead ketapangs. Nothing on screen but the title and a small x.
   Needs menu-ascension/ketapang_real.js, xform.js, sprites.js, scene.js loaded first.
   RBEnd21.open({root, onExit, music, vol, muted, onFail}) -> {close()}.  Sprites are painted on the
   main thread, one at a time, so the page keeps moving. */
(function (root) {
'use strict';
const TITLE_AT = 7;
function open(o) {
  const host = o.root;
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  const cv = document.createElement('canvas');
  cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;background:#000';
  host.appendChild(cv);
  const c = cv.getContext('2d');
  const title = document.createElement('div');
  title.textContent = 'Humanity\u2019s End';
  title.style.cssText = 'position:absolute;left:0;right:0;bottom:12%;text-align:center;font:600 clamp(24px,8vw,44px) Georgia,"Times New Roman",serif;letter-spacing:.1em;color:#f0f4ff;text-shadow:0 0 18px rgba(190,215,255,.85),0 2px 6px #000;opacity:0;transition:opacity 5s ease-in,letter-spacing 7s ease-out;pointer-events:none';
  host.appendChild(title);
  const x = document.createElement('button');
  x.setAttribute('aria-label', 'Close'); x.textContent = '\u00d7';
  x.style.cssText = 'position:absolute;right:6px;top:calc(env(safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px) + 8px);width:48px;height:48px;border:0;background:none;color:rgba(235,240,255,.7);font:300 34px/48px system-ui,sans-serif;padding:0;z-index:3';
  host.appendChild(x);
  const A = Ascension(), St = A.S;
  St.shimmer = document.createElement('canvas');
  St.make = (w, h) => { const k = document.createElement('canvas'); k.width = w; k.height = h; return k; };
  St.reduce = false; St.form = 0;
  const make = St.make;
  let alive = true, raf = 0, last = 0, rw = 0, rh = 0, sz = null, queue = [], ready = false, t0 = 0, readyT = 0, ac = null, src = null, gn = null;
  function pump() {
    if (!alive || !queue.length) return;
    const job = queue.shift(), S = job.kind === 'living' ? sz.livingS : sz.huskS;
    try {
      let out;
      if (job.kind === 'living') out = SPR.makeLiving({ S, variant: job.form, yaw: job.yaw, glow: job.glow }, make);
      else out = SPR.makeHusk(Object.assign({ S }, job.p), make);
      A.accept(job, out);
      if (!ready && A.readyEnough()) { ready = true; readyT = performance.now(); title.style.opacity = 0; setTimeout(() => { if (alive) { title.style.opacity = 1; title.style.letterSpacing = '.16em'; } }, TITLE_AT * 1000); startMusic(); }
    } catch (e) { console.log('end21 sprite', e); if (!ready) { o.onFail && o.onFail(e); return; } }
    setTimeout(pump, 20);
  }
  function startMusic() {
    if (!o.music || o.muted) return;
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      fetch(o.music).then(r => r.arrayBuffer()).then(b => new Promise((ok, no) => ac.decodeAudioData(b, ok, no))).then(buf => {
        if (!alive) return; src = ac.createBufferSource(); gn = ac.createGain(); src.buffer = buf; src.loop = true;
        gn.gain.setValueAtTime(0, ac.currentTime); gn.gain.linearRampToValueAtTime(.8 * (o.vol == null ? .7 : o.vol) / .7, ac.currentTime + 6);
        src.connect(gn); gn.connect(ac.destination); src.start();
      }).catch(() => {});
    } catch (e) { }
  }
  function frame(ts) {
    if (!alive) return; raf = requestAnimationFrame(frame);
    try {
      const r0 = host.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = Math.max(2, Math.round((r0.width || innerWidth) * dpr)), H = Math.max(2, Math.round((r0.height || innerHeight) * dpr));
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      if (rw !== W || rh !== H) { rw = W; rh = H; A.resize(W, H, dpr); if (!sz) { sz = A.sizes(); queue = A.jobs(0); setTimeout(pump, 0); } }
      const dt = last ? Math.min(.1, (ts - last) / 1000) : 0; last = ts;
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
      if (ready) { A.step(dt); A.draw(c); const f = Math.min(1, (performance.now() - readyT) / 1500); if (f < 1) { c.globalAlpha = 1 - f; c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.globalAlpha = 1; } }
    } catch (e) { console.log('end21 frame', e); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#c66'; c.font = '14px sans-serif'; c.fillText(String(e && e.message || e), 10, 60); }
  }
  raf = requestAnimationFrame(frame);
  function close() {
    if (!alive) return; alive = false; cancelAnimationFrame(raf);
    try { if (gn) gn.gain.value = 0; if (src) src.stop(); if (ac) ac.close(); } catch (e) { }
    cv.remove(); title.remove(); x.remove(); queue = []; St.living = {}; St.husks = []; St.glow = null;
  }
  x.onclick = () => { close(); o.onExit && o.onExit(); };
  return { close };
}
root.RBEnd21 = { open };
})(typeof window !== 'undefined' ? window : this);
