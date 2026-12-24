/* Paints the Ketapang sprites off the main thread so the animation stays smooth. */
importScripts('ketapang_real.js', 'xform.js', 'sprites.js');
const make = (w, h) => new OffscreenCanvas(w, h);
const bmp = cv => cv.transferToImageBitmap ? cv.transferToImageBitmap() : cv;
onmessage = e => {
  const { id, job, S } = e.data;
  try {
    let out, list = [];
    if (job.kind === 'living') {
      const r = SPR.makeLiving({ S, variant: job.form, yaw: job.yaw, glow: job.glow }, make);
      out = { ox: r.ox, oy: r.oy, w: r.w, h: r.h, canvas: bmp(r.canvas), rim: bmp(r.rim) };
      if (r.glow) out.glow = bmp(r.glow);
    } else {
      const r = SPR.makeHusk(Object.assign({ S }, job.p), make);
      out = { ox: r.ox, oy: r.oy, w: r.w, h: r.h, glints: r.glints, dark: bmp(r.dark), lit: bmp(r.lit), low: bmp(r.low), lowLit: bmp(r.lowLit), tiny: bmp(r.tiny) };
    }
    for (const k in out) if (typeof ImageBitmap !== 'undefined' && out[k] instanceof ImageBitmap) list.push(out[k]);
    postMessage({ id, out }, list);
  } catch (err) { postMessage({ id, error: String(err && err.message || err) }); }
};
