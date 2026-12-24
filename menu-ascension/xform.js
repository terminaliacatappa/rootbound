/* Turn a built Ketapang scene about its trunk (yaw, radians) and re-sort it.
   Every 3D vector in the scene is rotated once (shared vectors only once). */
(function (root) {
function yawScene(yaw, opts) {
  opts = opts || {};
  const c = Math.cos(yaw), s = Math.sin(yaw);
  return function (scene, k) {
    const DEPTH = k.DEPTH, seen = new Set();
    const isV = v => v && typeof v === 'object' && typeof v.x === 'number' && typeof v.y === 'number' && typeof v.z === 'number' && !Array.isArray(v);
    const rot = v => { if (seen.has(v)) return; seen.add(v); const x = v.x * c + v.z * s, z = -v.x * s + v.z * c; v.x = x; v.z = z; };
    const ref = it => it.base || it.F || it.S0 || it.c || (it.p0 && it.p2 && { x: (it.p0.x + it.p2.x) / 2 * .5 + it.p1.x * .5, y: (it.p0.y + it.p2.y) / 2 * .5 + it.p1.y * .5, z: (it.p0.z + it.p2.z) / 2 * .5 + it.p1.z * .5 }) || (it.segs && it.segs[0] && it.segs[0][0]) || null;
    const walk = it => { for (const key in it) { const v = it[key]; if (isV(v)) rot(v); else if (Array.isArray(v)) v.forEach(e => { if (isV(e)) rot(e); else if (Array.isArray(e)) e.forEach(f => isV(f) && rot(f)); }); } };
    for (const list of [scene.items, scene.ground || []]) {
      const off = list.map(it => { const r = ref(it); return r ? it.z - DEPTH(r) : null; });
      const refs = list.map(ref);
      // mid refs are fresh objects: rotate them too
      list.forEach(walk);
      list.forEach((it, i) => { const r = refs[i]; if (r && !seen.has(r)) rot(r); if (off[i] != null) it.z = DEPTH(r) + off[i]; });
      list.sort((p, q) => p.z - q.z);
    }
  };
}
root.yawScene = yawScene;
if (typeof module !== 'undefined') module.exports = yawScene;
})(typeof self !== 'undefined' ? self : this);
