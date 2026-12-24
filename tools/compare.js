#!/usr/bin/env node
/* Behaviour comparison of two builds of the game in headless Chromium.
 *   node tools/compare.js <old.html> <new.html>
 * Both files must sit in the repo root's asset context: this script copies each into a temp site whose other files
 * are symlinks to the repo root, adds a small test hook (window.__G) before the closing of the script, seeds
 * Math.random and Date.now, then compares: a rich old-style save after reload, 400 Seed Pod pulls, nine seeded
 * battles (state after 900 steps), a Grove auto-plant plan, console errors and load time.
 * Needs Playwright (npm i -g playwright) and Chromium. Battle pixels are NOT compared: some drawing depends on
 * real time, so two runs of the SAME build already differ. Stages 71 and 159 (a close fight and the World 20 final boss) can also differ
 * between two runs of one build; the other stages are deterministic. */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const OLD = path.resolve(process.argv[2]), NEW = path.resolve(process.argv[3]);
const REPO = path.resolve(__dirname, '..'), ROOT = fs.mkdtempSync(path.join(require('os').tmpdir(), 'rbsite-'));
for (const f of fs.readdirSync(REPO)) { if (['index.html', 'index.test.html', 'src', 'tools', 'docs', '.git', 'node_modules'].includes(f)) continue; fs.symlinkSync(path.join(REPO, f), path.join(ROOT, f)) }
const HOOK = "window.__G={get B(){return B},get S(){return S},P,UNITS,STAGES,H,rollOne,grant,startBattle,upd,render,curB,show,gst,gAutoPlan,gAutoRun,save,POOL,TIERS,CARDS,dailyGift,deploy,BUILD};\nshow('home');";
for (const [name, src] of [['old', OLD], ['new', NEW]]) { let t = fs.readFileSync(src, 'utf8'); const i = t.lastIndexOf("\nshow('home');\n}\n</script>"); if (i < 0) throw new Error('cannot place the hook in ' + src); fs.writeFileSync(path.join(ROOT, name + '.html'), t.slice(0, i) + '\n' + HOOK + t.slice(i + "\nshow('home');".length)) }
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/old.html'; const f = path.join(ROOT, p); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return } r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(d) }) }).listen(0);
const seedScript = `(()=>{let a=12345;window.__seed=n=>{a=n};Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};const d=1.75e12;Date.now=()=>d;const rp=performance.now.bind(performance);performance.now=()=>window.__pn!=null?window.__pn:rp();})();`;
async function run(browser, which, port) {
  const out = { errors: [] };
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on('pageerror', e => out.errors.push('pageerror ' + e.message));
  page.on('console', m => { if (m.type() === 'error') out.errors.push('console ' + m.text().slice(0, 160)) });
  await page.addInitScript(seedScript);
  const url = `http://localhost:${port}/${which}.html`;
  await page.goto(url); await page.waitForFunction(() => window.__G, null, { timeout: 30000 });
  out.build = await page.evaluate(() => __G.BUILD);
  // rich old-style save, written the way an older build wrote it, then reloaded
  await page.evaluate(() => {
    const G = __G, S = G.S;
    S.tut11 = 0; S.tutHome = 0; S.gfx = 3; S.seeds = 123456; S.sap = 321; S.lastGift = '2026-12-24';
    for (let i = 0; i < 168; i++) S.clr[i] = 1;
    S.g2gift = S.g3gift = 1;
    let n = 0; for (const k of G.CARDS) { S.inv[k] = { copies: 1 + (n++ % 8), pot: n % 8, got: 1 } }
    G.save();
  });
  await page.reload(); await page.waitForFunction(() => window.__G);
  out.save = await page.evaluate(() => JSON.stringify(__G.S));
  // pulls
  out.pulls = await page.evaluate(() => { __seed(77); const r = []; const G = __G; for (let i = 0; i < 400; i++) { const x = G.rollOne(); r.push(x && (x.k || x.tier || JSON.stringify(x))) } return r.join(',') + '|' + JSON.stringify(G.S.gacha) });
  // battles
  out.battles = await page.evaluate(() => {
    const G = __G, S = G.S, res = [];
    const keys = G.CARDS.filter(k => G.P[k].tier !== 'secret').slice(0, 60);
    for (const si of [0, 9, 22, 47, 71, 100, 135, 159, 167]) {
      S.team = []; for (let i = 0; i < 10; i++) S.team.push({ k: keys[(i * 7 + si) % keys.length] });
      __seed(1000 + si); G.startBattle(si, 'manual');
      let B = G.B; let fails = 0;
      for (let st = 0; st < 900; st++) {
        B = G.B; if (!B || B.over) break;
        if (st % 25 === 0) { for (const e of S.team) { try { G.deploy(e.k) } catch (x) { fails++ } } }
        G.upd(.05);
      }
      B = G.B; window.__pn = 5000; __seed(9); G.render(); window.__pn = null;
      const cv = document.getElementById('cv'); let h = 0; const url = cv.toDataURL('image/png'); for (let i = 0; i < url.length; i++) h = (h * 31 + url.charCodeAt(i)) | 0;
      const r1 = x => Math.round(x * 10) / 10;
      res.push([si, r1(B.t), r1(B.water), B.us.map(u => u.k + ':' + r1(u.x) + ':' + r1(u.hp)).join(';'), B.them.map(u => u.k + ':' + r1(u.x) + ':' + r1(u.hp)).join(';'), B.over ? 1 : 0, fails].join('|') + '#' + h);
    }
    return res;
  });
  // grove auto-plant
  out.grove = await page.evaluate(() => { const G = __G; try { __seed(5); const plan = G.gAutoPlan(7); return JSON.stringify(plan).slice(0, 4000) + '#' + (JSON.stringify(plan) || '').length } catch (e) { return 'ERR ' + e.message } });
  // load time
  const times = [];
  for (let i = 0; i < 7; i++) { const p2 = await ctx.newPage(); await p2.addInitScript(seedScript); const t0 = Date.now(); const s = performance.now ? 0 : 0; await p2.goto(url + '?t=' + i, { waitUntil: 'commit' }); await p2.waitForFunction(() => window.__G, null, { timeout: 30000 }); const t = await p2.evaluate(() => performance.now()); times.push(Math.round(t)); await p2.close() }
  out.loadMs = times;
  await ctx.close();
  return out;
}
(async () => {
  const browser = await chromium.launch(); const port = srv.address().port;
  const a = await run(browser, 'old', port), b = await run(browser, 'new', port);
  await browser.close(); srv.close(); fs.rmSync(ROOT, { recursive: true, force: true });
  const med = x => x.slice().sort((p, q) => p - q)[x.length >> 1];
  for (const k of ['build', 'save', 'pulls', 'grove']) console.log(k.padEnd(8), JSON.stringify(a[k]) === JSON.stringify(b[k]) ? 'IDENTICAL' : 'DIFFERENT', (typeof a[k] === 'string' ? a[k].length : JSON.stringify(a[k]).length), 'chars');
  console.log('errors old:', a.errors.length, a.errors.slice(0, 3), ' new:', b.errors.length, b.errors.slice(0, 3));
  console.log('load ms (time to game ready) old', a.loadMs.join(','), 'median', med(a.loadMs), '| new', b.loadMs.join(','), 'median', med(b.loadMs));
  const st = x => x.map(y => y.split('#')[0]), px = x => x.map(y => y.split('#')[1]);
  console.log('battle state', JSON.stringify(st(a.battles)) === JSON.stringify(st(b.battles)) ? 'IDENTICAL' : 'DIFFERENT', '| battle pixels', JSON.stringify(px(a.battles)) === JSON.stringify(px(b.battles)) ? 'IDENTICAL' : 'DIFFERENT ' + px(a.battles).map((v, i) => v === px(b.battles)[i] ? 'same' : 'diff').join(','));
  if (JSON.stringify(st(a.battles)) !== JSON.stringify(st(b.battles))) { a.battles.forEach((x, i) => { if (x !== b.battles[i]) { const p = x.split('#')[0].split('|'), q = b.battles[i].split('#')[0].split('|'); p.forEach((f, j) => { if (f !== q[j]) { let k = 0; while (f[k] === q[j][k]) k++; console.log('DIFF stage', p[0], 'field', j, 'at char', k, JSON.stringify(f.slice(Math.max(0,k-60), k+60)), 'vs', JSON.stringify(q[j].slice(Math.max(0,k-60), k+60))) } }) } }) }
  console.log('battle samples:', a.battles.map(x => x.split('|')[0] + ' t=' + x.split('|')[1] + ' over=' + x.split('|')[5]).join(' / '));
})();
