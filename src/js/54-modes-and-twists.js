/*§§ =========================================================================
   54. Feature flags, stage twists, bosses, Hard mode    (src/js/54-modes-and-twists.js)
   FLAGS = feature switches; world twists (fire sweep, tide, tailwind...)
   via modSetup/modTick/modDraw; boss pushes and escorts; Hard mode
   (HARD_BAN, startHard, hardEnd); smartTick.
   ========================================================================= §§*/
/* ---------- feature flags (private build): add ?canopy=0 to the address to switch one off ---------- */
/*§ FLAGS: feature switches. 1 = on. (Field Notes, helpers and Snapshot are built but off.) */
const FLAGS=(()=>{const q=new URLSearchParams(location.search);const f=n=>false;return{canopy:1,notes:0,helpers:0,snap:0,hard:1}})();
/* ---------- Canopy Climb (beta): endless floors, 3 Branches, blessings every 5 floors ---------- */
/* ---------- Worlds 12-20 stage twists: only mods the player can answer (no slows or limits) ---------- */
{const TW={12:'|firesweep|ashfall||hunter|firesweep|rush|firesweep',13:'|tide||surge|tide||hunter|tide+tribe',14:'|clearcut||hunter|clearcut||tribe|clearcut+hunter',15:'|blizzard|tailwind|blizzard|rush|tailwind+blizzard||tailwind+tribe',16:'|fireworks|sandstorm||hunter|ashfall||fireworks+sandstorm',17:'|ashfall||ashfall|fireworks||rush|ashfall+fireworks',18:'|rush|sandstorm||hunter|surge||sandstorm+hunter',19:'|currents||surge|tribe+currents||hunter|currents+tribe',20:'|clearcut|rush||hunter|surge|clearcut|clearcut+hunter'};
for(const w in TW)TW[w].split('|').forEach((m,i)=>{const st=STAGES[(w-1)*8+i];if(st)st.mods=m?m.split('+'):[]})}
/* ---------- Worlds 12-20 tuning from the playtest report (answerable pressure, shorter fights) ---------- */
{const seen=new Set();
 for(let w=12;w<=20;w++){const r=1+.04*(w-12);
  for(let i=0;i<8;i++){const st=STAGES[(w-1)*8+i];st.m0=st.m;st.base0=st.base;st.atkK=.35;st.bigK=i===7?.7:i===4?.75:1;if(i===4)st.base=Math.round(st.base*.7);if(i===7){st.base=Math.round(st.base*.55)}st.m=+(st.m*r).toFixed(2);st.base=Math.round(st.base*.8);
   for(const x of st.w){if(x.hp==null&&x.ev)x.ev=+(x.ev*(i===7?(H[x.e]&&H[x.e].big?1.2:1.0):.85)).toFixed(1);const d=H[x.e];if(d&&!d.boss&&!d.final&&!seen.has(x.e)&&(d.big||d.area)){seen.add(x.e);d.hp=Math.round(d.hp*(d.big?.7:.75))}}}
  const fk=STAGES[w*8-1].final;if(fk&&H[fk]&&!seen.has(fk)){seen.add(fk);H[fk].hp=Math.round(H[fk].hp*.6);H[fk].atk=Math.round(H[fk].atk*1.0)}}}
/* ---------- new world twists: fire sweep (12), high tide (13), tailwind (15), currents (19). All are answerable or helpful ---------- */
/*§ Stage twists (MODS): modSetup reads the stage's mod list, modTick runs it each step, modDraw paints it. */
function modSetup(){if(B.mods.tailwind)for(const k in B.defs){const d=B.defs[k];if(d.rng>=100)d.rng=Math.round(d.rng*1.25)}}
function shoreSet(){if(!shoreSet.s){const s=new Set([...(GI.mg?GI.mg.ks:[]),...(GI.kr?GI.kr.ks:[])]);for(const u of UNITS)if(u.g13||u.g19)s.add(u.k);shoreSet.s=s}return shoreSet.s}
function modTick(dt){
 if(B.mods.firesweep){B.fsT=(B.fsT||0)+dt;const f=B.fs;
  if(!f&&B.fsT>=(B.fsN?30:18)){B.fsT=0;B.fsN=1;const x0=EB+260+Math.random()*(PB-EB-1100);B.fs={x0,x1:x0+560,x:x0,w:200,t:3,go:0};float(x0+280,GY-200,'Fire sweep! Monsoon puts it out','#e8602a');play('alarm',500)}
  else if(f){if(!f.go){f.t-=dt;if(B.rainT>0){B.fs=null;float(f.x0+280,GY-170,'Washed out!','#7fd6ff');return}if(f.t<=0){f.go=1;fireEvent('sweep');play('boom',200)}}
   else{const nx=f.x+dt*380;for(const u of B.us)if(!u.dead&&!u.def.comp&&!u['fs'+B.fsN]&&u.x>=f.x-f.w/2&&u.x<=nx+f.w/2){u['fs'+B.fsN]=1;u.fl=.12;igniteP(u,'sweep')}
    for(const h of B.them)if(!h.dead&&!h['fs'+B.fsN]&&h.x>=f.x-f.w/2&&h.x<=nx+f.w/2){h['fs'+B.fsN]=1;hit(h,hmx(h)*(h.def.final?.02:h.def.boss?.04:.1),null,{noKb:1,noFx:1,quiet:1})}
    f.x=nx;if(f.x>=f.x1+f.w/2)B.fs=null}}}
 if(B.mods.tide){B.tdT=(B.tdT||0)+dt;
  if(!(B.tideT>0)&&B.tdT>=(B.tdN?30:20)){B.tdT=0;B.tdN=1;B.tideT=8;B.water=Math.min(maxW(),B.water+40);float((EB+PB)/2,GY-200,'High tide! Shore plants hit harder','#3d8fd0');play('rain')}
  else if(B.tideT>0){B.tideT-=dt;const sh=shoreSet();for(const u of B.us)if(!u.dead&&!u.def.summonOnly&&sh.has(u.def.base||u.k)&&!u.tide){u.tide=1;u.atk*=1.3}
   if(B.tideT<=0){B.tideT=0;for(const u of B.us)if(u.tide){u.tide=0;u.atk/=1.3}}}}
 if(B.mods.currents){B.crT=(B.crT||0)+dt;if(B.crT>=20){B.crT=0;B.water=Math.min(maxW(),B.water+70);B.crV=1.4;float(PB-200,GY-190,'Current! +70 water','#3d8fd0');play('confirm')}if(B.crV>0)B.crV-=dt}}
function modDraw(c,X,Y,sc){const f=B.fs;
 for(const h of B.them)if(!h.dead&&h.def.shield){const dir=X(1)>X(0)?1:-1,sx=X(h.x)+dir*16*sc,sy=Y(GY+h.y*.6-34*(h.def.scale||1));c.save();c.strokeStyle='#5ec8e8';c.globalAlpha=.85;c.lineWidth=4*sc;c.beginPath();c.arc(sx-dir*6*sc,sy,34*sc*(h.def.scale||1),dir>0?-1.1:Math.PI-1.1,dir>0?1.1:Math.PI+1.1);c.stroke();c.restore()}
 if(f){const x0=Math.min(X(f.x0-f.w/2),X(f.x1+f.w/2)),x1=Math.max(X(f.x0-f.w/2),X(f.x1+f.w/2)),y0=Y(GY-70),y1=Y(GY+26);c.save();
  if(!f.go){c.globalAlpha=.22+.12*Math.sin(B.t*14);c.fillStyle='#e8602a';c.fillRect(x0,y0,x1-x0,y1-y0);c.globalAlpha=.9;c.strokeStyle='#e8602a';c.lineWidth=2*sc;c.setLineDash([8*sc,6*sc]);c.strokeRect(x0,y0,x1-x0,y1-y0);c.setLineDash([])}
  else{const bx=X(f.x);for(let i=0;i<9;i++){const fh=(44+14*Math.sin(B.t*18+i*1.7))*sc,fx=bx+(i-4)*f.w*.11*sc*(X(1)>X(0)?1:-1);c.fillStyle=i%2?'#ffd447':'#ff6a2a';c.beginPath();c.moveTo(fx-9*sc,Y(GY+14));c.quadraticCurveTo(fx-8*sc,Y(GY+14)-fh*.6,fx,Y(GY+14)-fh);c.quadraticCurveTo(fx+8*sc,Y(GY+14)-fh*.6,fx+9*sc,Y(GY+14));c.fill()}}
  c.restore()}
 if(B.tideT>0){c.save();c.globalAlpha=.22*Math.min(1,B.tideT/1,(8-B.tideT)*2+.2);c.fillStyle='#3d8fd0';c.fillRect(0,Y(GY-14),cw,Y(GY+40)-Y(GY-14));c.restore()}}
/* ---------- Worlds 12-20: bosses and mini bosses that break the front line ---------- */
{const sm=new Set();
 for(let w=12;w<=20;w++)for(let i=0;i<8;i++){const st=STAGES[(w-1)*8+i];st.hard=1;st.m=+(st.m*(1.3+.02*(w-12))*(w===13?(i<4?1.27:1.1):w===14?(i===5?.95:1.28):1)*(w>=15?(i<4?[.25,.35,.5,.65][i]:.5+.5*i/7):1)).toFixed(2);st.atkK=.45;st.base=Math.round(st.base*1.15*(w>=15&&i<4?.4+.13*i:1));if(i===7)st.bigK=1;if(w>=15&&i<4)st.mbL=[.3,.4,.5,.65][i];if(w>=15&&i<3){const fw=[.5,.6,.75][i];st.hpK=[.5,.62,.75][i];for(const e of st.w){if(e.max)e.max=Math.max(2,Math.round(e.max*fw));if(e.n&&!H[e.e].boss)e.n=Math.max(1,Math.round(e.n*fw))}}if(w===13&&(i===0||i===2||i===3)||w===14&&(i===4||i===6))st.mbK=1.9;if(w===14&&i===5)st.base=Math.round(st.base*1.7);st.esc=Math.min(8,3+Math.floor((w-12)/2)+(i===7?2:0));const bk=st.boss;if(bk&&H[bk]&&!sm.has(bk)){sm.add(bk);H[bk].hp=Math.round(H[bk].hp*1.4);H[bk].atk=Math.round(H[bk].atk*1.4)}}}
function bossPush(x0,dist,sec,mini){for(const u of B.us)if(!u.dead&&!u.owner&&u.x>=x0-40){if(mini){if(u.bpT>0)continue;dist=Math.min(dist,MBPUSH);u.bpT=MBIMM}const d=Math.min(dist,PB-20-u.x);if(d>0){u.sl=d;u.slv=d/sec}u.kb=0}}
const MBPUSH=100,MBIMM=10;
function bossEscort(n){const ws=STAGE.w.filter(x=>H[x.e]&&!H[x.e].boss&&!H[x.e].final),hv=ws.filter(x=>H[x.e].big||H[x.e].area),pool=hv.length?hv.concat(ws):ws;if(!pool.length)return;const fl=(typeof FIREW!=='undefined'&&FIREW.has(STAGE.world||0))?STAGE.w.filter(x=>H[x.e]&&H[x.e].flame):[];for(let i=0;i<n;i++){const e=(fl.length&&i%3===1?fl[0]:pool[Math.floor(Math.random()*pool.length)]).e;B.them.push(mk(B.hdefs[e],e,1,EB+40+i*34))}}
function bossRing(x){for(let i=0;i<3;i++)B.fx.push({ring:1,x:x+i*150,y:GY-6,vx:0,vy:0,life:.6,r:100,col:'200,60,60'})}
function bossTick(dt){for(const h of B.them){if(h.dead||!(h.def.boss||h.def.final)||h.def.summonOnly)continue;const fin=!!h.def.final;
 if(h.sT===undefined){h.sT=STAGE.hardMode&&(STAGE.world||1)>=12?(STAGE.world===16?(fin?22:28):(fin?12:16)):(fin?7:9);h.ph=0}
 h.sT-=dt;if(h.sT<1&&!h.tele){h.tele=1;float(h.x+80,GY-220,'SLAM incoming!','#ff4a3a');B.fx.push({ring:1,x:h.x+120,y:GY-6,vx:0,vy:0,life:1,r:150,col:'255,200,60'})}
 if(h.sT<=0){h.sT=fin?9:12;h.tele=0;bossPush(h.x,fin?500:340,.4,!fin);for(const u of B.us)if(!u.dead&&!u.owner&&u.x>h.x-40&&u.x<h.x+600)hit(u,h.atk*(fin?1.1:.8),null);huskBreakNear(h.x,300);B.shake=.5;bossRing(h.x+60);play('boom')}
 const th=fin?[.66,.33]:[.5];if(h.ph<th.length&&h.hp/h.max<th[h.ph]){h.ph++;h.atk=Math.round(h.atk*1.15);bossPush(h.x,fin?520:380,.35,!fin);bossEscort(Math.ceil(STAGE.esc*(fin?.8:.5)));B.shake=.5;bossRing(h.x+60);float(h.x+60,GY-250,'ENRAGED!','#ff4a3a');play('mini')}}}
/* ---------- Worlds 12-20: shielded humans (melee plants do 60% less; ranged plants and area hits do full) ---------- */
for(let w=12;w<=20;w++){let n=0;for(let i=1;i<7&&n<2;i++){const st=STAGES[(w-1)*8+i];for(const x of st.w){const d=H[x.e];if(d&&!d.boss&&!d.final&&!d.big&&!d.area&&!d.shield&&!d.ranged&&!(d.rng>90)){d.shield=1;n++;break}}}}
/* ---------- Hard mode for every world (tuned for accounts about 3 worlds ahead) ---------- */
const HARD_BAN=['litter','mist','sprinkler','fog','dark','bog','deepbog','scorch','drought','budget','gust','dryspell'],HARD_ADD=['rush','fireworks','surge','sandstorm','hunter','tribe','clearcut'];
const CHAL={nosec:['No secrets','Secret plants are not allowed'],rare:['Rares and Epics only','No Mythic or secret plants']};
function chalOK(u){const c=STAGE.chal;if(!c)return true;if(c==='nosec')return u.tier!=='secret'&&u.tier!=='reg';if(c==='rare')return u.tier!=='secret'&&u.tier!=='reg'&&u.tier!=='mythic';return true}
const HC={21:.75,5:1.25,8:1.25,10:1.5,11:1.2,12:1.43,13:1.5,14:.88,15:1.25,16:.94,17:.85,18:.89,19:.99,20:.75};/* per-world correction from playtests */
function hardF(N){const wb=Math.min(20,N+2),r=(1+.1*wb)/(1+.1*(N-1));return Math.max(1.4,r*1.08*1.15)}
function hardStage(i){const src=STAGES[i],st=JSON.parse(JSON.stringify(src)),N=src.world||1,F=hardF(N),k=i%8;
 const hc=HC[N]||1;st.m=+(src.m*F*hc*(N>=12?1.25:1.5)).toFixed(2);st.base=Math.round(src.base*F*hc*1.3);st.atkK=Math.min(1,(src.atkK||.6)*1.25);st.bossK=(k===7?1.3:1.5)*(N>=16?.9:1);st.bossA=1.25;
 st.mods=(src.mods||[]).filter(m=>!HARD_BAN.includes(String(m).split(':')[0]));const have=st.mods.map(m=>String(m).split(':')[0]);
 if(st.mods.length<2){const pool=HARD_ADD.filter(m=>!have.includes(m)&&!(m==='clearcut'&&N<11)&&!(m==='tribe'&&N<5)&&!(m==='sandstorm'&&N===9));st.mods.push(pool[(i*7+N)%pool.length])}
 for(const x of st.w)if(x.hp==null&&x.ev&&!x.n)x.ev=+(x.ev*.85).toFixed(1);
 delete st.hpK;st.hard=1;st.hardMode=1;st.hid=1;st.hi=i;st.esc=Math.min(8,3+Math.floor(N/3)+(k===7?2:0));st.seeds0=src.seeds;st.seeds=0;st.n=src.n+' (Hard)';return st}
const hardDew=i=>8+(STAGES[i].world||1),chalDew=i=>10;/* reward stand-in: Dewdrops, easy to swap */
function startHard(i,skip){if(!skip){preTeam(()=>startHard(i,1));return}const st=hardStage(i);if(S.hchal){st.chal=S.hchal;st.n+=' · '+CHAL[S.hchal][0]}STAGES[CCI]=st;save();startBattle2(CCI,false)}
function hardRow(i){const st=STAGES[i];if(st.hid)return'';const open=!!S.clr[i],hc=(S.hclr||{})[i];return `<button class="btn ${open?'':'ghost'} stBtn" data-i="${i}" data-h="1" ${open?'':'disabled'}><span>🔥 ${stLabel(i)} ${st.n}${st.final?' · Final boss':''}</span><small>${hc?'✓ Hard cleared · ':''}${Object.keys(CHAL).map(k=>(S.hstar||{})[i+k]?'★ '+CHAL[k][0]+' · ':'').join('')}${open?(hc?'Replay for pride':`First clear: ${hardDew(i)} Dewdrops`):'Clear the normal stage first'}</small></button>`}
function hardBar(){return `${S.hardUI?'<p class="sm"><b>Star challenge</b> (optional, +10 Dewdrops the first time you clear a stage under it):</p><div class="row" style="margin:4px 0">'+['',...Object.keys(CHAL)].map(k=>`<button class="btn small ${(S.hchal||'')===k?'':'ghost'} chalB" data-c="${k}">${k?CHAL[k][0]:'None'}</button>`).join('')+'</div><p class="sm">Hard stages are tuned for players about three worlds ahead. Bosses and mini bosses push your plants back hard, and enemies are tougher. World 1 Hard is meant to wait until about World 4.</p>':''}`}
function hardEnd(win){if(STAGE.ring)return ringEnd(win);const i=STAGE.hi,c=(S.hclr=S.hclr||{});MUS.want(null);let msg;
 if(win){play('win');const first=!c[i];c[i]=1;S.hwins=(S.hwins||0)+1;let g=first?hardDew(STAGE.hi):0;const sk=STAGE.hi+(STAGE.chal||'');S.hstar=S.hstar||{};if(STAGE.chal&&!S.hstar[sk]){S.hstar[sk]=1;g+=chalDew(STAGE.hi)}wst().dew+=g;save();msg=`<h2>Hard stage cleared!</h2><p>${g?`+${g} Dewdrops`:'Cleared again. Rewards are for the first clear only.'}</p>`}
 else{play('lose');S.losses++;save();msg='<h2>Hard stage lost</h2><p class="sm">Hard is tuned for players a few worlds ahead. Clear more worlds, grow your potentials and come back.</p>'}
 setTimeout(()=>modal(msg,[['Back to home','',()=>show('home')],['Choose a stage','ghost',()=>{show('home');stagePick()}]]),700)}
/* ---------- Worlds 12-20: flyers (glide over the front row) and flamethrowers (burn clumped plants) ---------- */
for(let w=12;w<=20;w++){let f=0,fl=0;for(let i=2;i<7&&(!f||!fl);i++){const st=STAGES[(w-1)*8+i];for(const x of st.w){const d=H[x.e];if(!d||d.boss||d.final||d.big||d.area||d.shield||d.fly||d.flame)continue;if(!f&&!(d.rng>90)){d.fly=1;f=1}else if(!fl){d.flame=1;fl=1}}}}
function smartTick(dt){for(const h of B.them){if(h.dead)continue;
 if((h.def.fly||h.rFly)&&!h.fl){const near=B.us.some(u=>!u.dead&&!u.owner&&u.x>h.x&&u.x-h.x<190);if(near){h.fl=1;h.glT=.6;h.gx=Math.min(PB-120,h.x+330+Math.random()*120);float(h.x,GY-120,'Flyer!','#5ec8e8')}}
 if(h.glT>0){h.glT-=dt;h.x+=Math.max(0,h.gx-h.x)*Math.min(1,dt*3.2)+dt*60;h.y=-70*Math.sin(Math.PI*Math.max(0,Math.min(1,1-h.glT/.6)));if(h.glT<=0)h.y=0}
 if((h.def.flame||h.rFlame)&&(FIREW.has(STAGE.world||0)||STAGE.ring)){h.fT=(h.fT===undefined?5+Math.random()*3:h.fT)-dt;if(h.fT<=0){h.fT=7;let best=null,bn=0;for(const u of B.us)if(!u.dead&&!u.owner&&u.x>h.x&&u.x-h.x<h.rng+140){const n=B.us.filter(q=>!q.dead&&!q.owner&&Math.abs(q.x-u.x)<95).length;if(n>bn){bn=n;best=u}}
  if(best&&bn>=3){float(best.x,GY-150,'Flames! Spread your plants','#ff7a2a');B.fx.push({ring:1,x:best.x,y:GY-6,vx:0,vy:0,life:.7,r:95,col:'255,120,40'});(B.flq||(B.flq=[])).push({t:.5,x:best.x,a:h.atk*1.1,sx:h.x,k:'jet'})}}}}}

function modeSw(){return `<div class="modeSw"><h2>Choose a stage</h2>${FLAGS.hard?`<div class="segT" role="group" aria-label="Mode"><button class="${S.hardUI?'':'on'}" data-hm="0">Normal</button><button class="${S.hardUI?'on hd':''}" data-hm="1">🔥 Hard</button></div>`:''}</div>`}
