/*§§ =========================================================================
   68. Worlds 15 to 20 enemies: signatures, area attacks, art    (src/js/68-enemies15-signatures.js)
   Enemy signature moves of World 15 (ESN, e15Tick), AREA (stomp, swing,
   quake and great-quake attacks used by big enemies and bosses) and the
   E16..E20 enemy art.
   ========================================================================= §§*/
/* ---------- World 15 enemy signatures ---------- */
const ESN={snowboarder:'snowboarder',skiinstr:'instructor',jackhammer:'jackhammer',resortforeman:'foreman',skiceoX:'ceo'},ESIG={snowboarder:1,skiinstr:1,jackhammer:1,resortforeman:1,skiceoX:1}; ESIG.mandrake=1;
for(const k in ESN)DRAW[k]=(c,t,w,a,d,o)=>{let s='move',kk=0;if(d&&d.sg){const q=String(d.sg).split(':');s=q[0];kk=+q[1]||0}c.save();try{E15[ESN[k]](c,t,w,a,{s,k:kk})}catch(e){}c.restore()};
H.skiceoX.scale=+(H.skiceoX.scale/1.6).toFixed(2);H.resortforeman.scale=+(H.resortforeman.scale/1.4).toFixed(2);H.jackhammer.scale=+(H.jackhammer.scale/1.18).toFixed(2);
const SIGW={snowboarder:.4,skiinstr:.5,jackhammer:1,resortforeman:2,skiceoX:1.2};
function sgStr(u){if(!ESIG[u.k])return 0;if(u.ar)return 'quake:'+Math.round(Math.min(.5,.5*Math.max(0,u.ar.k))*20)/20;if(u.arPost&&B.t-u.arPost<.4)return 'quake:'+Math.round((.5+.12*(B.t-u.arPost)/.4)*50)/50;if(u.dead)return 'die:'+Math.round(Math.max(0,Math.min(1,1-u.kb/.45))*8)/8;if(u.sg&&u.sg.s!=='move')return u.sg.s+':'+Math.round(Math.min(1,u.sg.k)*10)/10;if(u.fl>0)return 'hit:'+Math.round(Math.min(1,1-u.fl/.12)*5)/5;return 'move:0'}
const e15ok=k=>{if(STAGE.hardMode||STAGE.cc||STAGE.ring||B.si>=114||(B.si<112||B.si>119))return true;if(B.si===112)return k==='snowboarder';return k==='snowboarder'||k==='skiinstr'};
const e15cap=()=>{if(STAGE.hardMode||STAGE.cc||STAGE.ring)return 99;return B.si>=112&&B.si<=159&&B.si%8<3?[2,3,4][B.si%8]:99};
const e15P=()=>B.us.filter(q=>!q.dead&&!q.owner&&!q.def.comp&&!q.husk&&!q.ghost);
const e15F=(k,x,o)=>{(B.e15f||(B.e15f=[])).push(Object.assign({k,x,t:B.t},o||{}))};
function e15C(){return B.sig||(B.sig={snow:0,whistle:0,hasted:0,hammer:0,hammerHits:0,horn:0,hornHits:0,lift:0,drops:0,interrupts:0,cancelled:0})}
function e15Plant(q,pct,src){if(!STAGE.hardMode&&!STAGE.cc&&!STAGE.ring&&B.si>=112&&B.si<=159&&B.si%8<3)pct*=.5;const d=q.max*pct/100;hit(q,d,src,{noKb:1,quiet:1});return d}
function e15Int(h){const c=e15C(),fin=h.def.final;h.sg=null;h.stun=Math.max(h.stun||0,1.5);h.poiseT=B.t+(fin?15:12);h.sgNext=B.t+1.5+3;h.ints=(h.ints||0)+1;c.interrupts++;float(h.x,GY-(h.def.hb||60)-10,'Interrupted!','#ffd447')}
function e15Boss(h,dt,kind){const c=e15C(),f=h.def.final;h.sgNext=h.sgNext===undefined?(kind==='horn'?6:8):h.sgNext;const ph2=h.hp/h.max<.5;if(ph2&&!h.ph2){h.ph2=1;h.ints=0;h.sgNext=Math.min(h.sgNext,B.t+2);float(h.x,GY-150,f?'Powder day!':'Second wind!','#e8f4ff')}
 if(h.sg){const g=h.sg;g.k=(B.t-g.t0)/g.dur;h.x=g.x0;if(g.s==='wind'){if(!(h.poiseT>B.t)&&h.ints<3&&((g.dmg||0)>=h.max*.08||h.stun>0)){c.cancelled++;return e15Int(h)}
   if(g.k>=1){g.s='attack';g.t0=B.t;g.dur=.5;g.k=0;e15Fire(h,g)}}else if(g.s==='attack'){if(g.k>=1)h.sg=null}return}
 if(B.t<h.sgNext||h.stun>0)return;const ps=e15P();if(!ps.length)return;const fp=Math.min(...ps.map(q=>q.x));
 let k=kind;
 if(kind==='ceo'){const lt=h.lastLift||-99,at=h.lastAva||-99;if(ph2&&B.t-at>=12&&B.t-lt<20&&B.t-lt>=1.5)k='horn';else if(B.t-lt>=(ph2?20:15))k='lift';else{h.sgNext=B.t+.5;return}}
 if(k==='horn'){const x0=Math.max(EB+60,fp-50);h.sg={s:'wind',k:0,t0:B.t,dur:SIGW.resortforeman,boss:1,x0:h.x,kind:'horn',lx:[x0,Math.min(PB,x0+500)],dmg:0};if(ph2)h.sg.lx2=[Math.min(PB-500,x0+450),Math.min(PB,x0+950)];h.sgNext=B.t+(kind==='ceo'?12:12);if(kind==='ceo')h.lastAva=B.t;e15F('line',h.sg.lx[0],{x2:h.sg.lx[1],dur:h.sg.dur});if(h.sg.lx2)e15F('line',h.sg.lx2[0],{x2:h.sg.lx2[1],dur:h.sg.dur})}
 else{const dx=Math.min(PB-60,fp+130);h.sg={s:'wind',k:0,t0:B.t,dur:SIGW.skiceoX,boss:1,x0:h.x,kind:'lift',dx,dmg:0};h.lastLift=B.t;h.sgNext=B.t+(ph2?20:15);e15F('lift',dx,{dur:h.sg.dur})}}
function e15Fire(h,g){const c=e15C();if(g.kind==='horn'){c.horn++;for(const lx of[g.lx,g.lx2]){if(!lx)continue;e15F('wave',lx[0],{x2:lx[1],dur:1});for(const q of e15P())if(q.x>=lx[0]&&q.x<=lx[1]){const f=Math.max(0,Math.abs(q.x-lx[0]))/500;(B.e15q||(B.e15q=[])).push({q,t:B.t+f,pct:15,h})}}}
 else if(g.kind==='lift'){c.lift++;for(let i=0;i<3;i++){c.drops++;const m=mk(B.hdefs.mountaineer,'mountaineer',1,Math.min(PB-40,g.dx+i*24));B.them.push(m)}e15F('crash',g.dx,{dur:.6})}}
function e15Tick(dt){if(!B||!B.them||!B.us)return;const c=e15C();
 for(const h of B.them){if(h.dead||!ESIG[h.k])continue;
  if(!h.def.boss&&!h.def.final){if(h.sigOk===undefined)h.sigOk=B.them.filter(o=>!o.dead&&o.sigOk).length<e15cap();if(!h.sigOk)continue}
  if(h.k==='resortforeman')e15Boss(h,dt,'horn');else if(h.k==='skiceoX')e15Boss(h,dt,'ceo');
  else if(h.k==='snowboarder'&&e15ok('snowboarder')){
   if(h.sg){const g=h.sg;g.k=(B.t-g.t0)/g.dur;if(g.s==='wind'){h.x=g.x0;if(g.k>=1){g.s='attack';g.t0=B.t;g.dur=.6;g.k=0;h.inv=1}}
    else if(g.s==='attack'){const f=Math.min(1,g.k);h.x=g.x0+(g.x1-g.x0)*f;h.y=-80*Math.sin(Math.PI*f);if(g.k>=1){h.y=0;h.inv=0;g.s='impact';g.t0=B.t;g.dur=.4;g.k=0;e15F('puff',h.x,{dur:.5});const tg=g.tg;if(tg&&!tg.dead){e15Plant(tg,8,h);c.snow++}}}
    else if(g.s==='impact'){h.x=g.x1;if(g.k>=1)h.sg=null}}
   else if(!h.sbDone){const ps=e15P();if(ps.length){const fp=ps.reduce((a,q)=>q.x<a.x?q:a);if(h.x>=fp.x-320&&h.x<fp.x-120){h.sbDone=1;const cand=ps.filter(q=>q.x>=fp.x&&q.x<=fp.x+450);const tg=cand.reduce((a,q)=>q.hp/q.max<a.hp/a.max?q:a,cand[0]);h.sg={s:'wind',k:0,t0:B.t,dur:SIGW.snowboarder,x0:h.x,x1:Math.min(PB-60,tg.x+36),tg};e15F('ramp',h.x,{dur:1.2})}}}}
  else if(h.k==='skiinstr'&&e15ok('skiinstr')){
   if(h.haste>0)h.haste-=dt;
   if(h.sg){const g=h.sg;g.k=(B.t-g.t0)/g.dur;h.x=g.x0;if(g.k>=1){if(g.s==='wind'){g.s='attack';g.t0=B.t;g.dur=.4;g.k=0;c.whistle++;e15F('whistle',h.x,{dur:.8});for(const o of B.them)if(!o.dead&&o!==h&&Math.abs(o.x-h.x)<250&&!o.def.boss&&!o.def.final&&!o.def.big){o.haste=4;c.hasted++}}else h.sg=null}}
   else{h.wh=(h.wh===undefined?3+Math.random()*3:h.wh)-dt;if(h.wh<=0&&e15P().length){h.wh=8;h.sg={s:'wind',k:0,t0:B.t,dur:SIGW.skiinstr,x0:h.x}}}}
  else if(h.k==='jackhammer'&&e15ok('jackhammer')){
   if(h.sg){const g=h.sg;g.k=(B.t-g.t0)/g.dur;h.x=g.x0;if(g.k>=1){if(g.s==='wind'){g.s='attack';g.t0=B.t;g.dur=.5;g.k=0;c.hammer++;e15F('erupt',g.zx,{r:100,dur:.6});for(const q of e15P())if(Math.abs(q.x-g.zx)<=100){e15Plant(q,8,h);c.hammerHits++}}else h.sg=null}}
   else{h.jh=(h.jh===undefined?4:h.jh)-dt;if(h.jh<=0){const ps=e15P().filter(q=>q.x>h.x&&q.x-h.x<420);if(ps.length){const tg=ps.reduce((a,q)=>q.x<a.x?q:a);h.jh=7;h.sg={s:'wind',k:0,t0:B.t,dur:SIGW.jackhammer,x0:h.x,zx:tg.x};e15F('crack',tg.x,{r:100,dur:1})}else h.jh=1}}}}
 for(const h of B.them)if(h.haste>0&&!h.dead)h.cool-=dt*.25;
 if(B.e15q){for(const w of B.e15q)if(!w.d&&B.t>=w.t){w.d=1;if(!w.q.dead){e15Plant(w.q,w.pct,w.h);e15C().hornHits++}}B.e15q=B.e15q.filter(w=>!w.d)}
 if(B.e15f)B.e15f=B.e15f.filter(f=>B.t-f.t<(f.dur||1)+.7)}
function e15Draw(c,X,Y,sc){if(!B||!B.e15f&&!(B.them&&B.them.some(h=>h.poiseT>B.t)))return;const tt=B.t;
 const at=(x,fn)=>{const m0=c.getTransform();c.save();c.translate(X(x),Y(GY));c.scale(-sc,sc);let ok=1;try{fn()}catch(e){ok=0}if(ok)c.restore();else{c.setTransform(m0);c.globalAlpha=1}};
 if(B.e15f)for(const f of B.e15f){const a=tt-f.t,k=Math.min(1,a/(f.dur||1));
  if(f.k==='ramp')at(f.x,()=>E15.ramp(c,Math.min(1,a/.4)));
  else if(f.k==='puff'&&a<.5)at(f.x,()=>E15.puff(c,k));
  else if(f.k==='whistle'&&a<.8)at(f.x,()=>E15.whistle(c,tt,k));
  else if(f.k==='crack'){if(a<f.dur)at(f.x,()=>E15.crack(c,tt,k,f.r))}
  else if(f.k==='erupt'&&a<.6)at(f.x,()=>E15.erupt(c,a,f.r));
  else if(f.k==='line'&&a<f.dur+.1)at(f.x,()=>E15.line(c,0,-(f.x2-f.x),k));
  else if(f.k==='wave'&&a<1)at(f.x,()=>E15.snowWave(c,tt,0,-(f.x2-f.x),a));
  else if(f.k==='lift'){if(a<f.dur)at(f.x,()=>{E15.shadow(c,k,70);E15.chairlift(c,tt,k)})}
  else if(f.k==='crash'&&a<.6)at(f.x,()=>E15.puff(c,a/.6))}
 if(B.them)for(const h of B.them)if(!h.dead&&h.poiseT>tt)at(h.x,()=>{c.translate(0,-(h.def.hb||60)*.5*(h.def.scale||1));E15.poise(c,tt)})}

/* ---------- area attacks (stomp, swing, quake, great quake) ---------- */
const AREA={big:{every:9,r:120,all:5,top:10,w:1},area:{every:11,r:90,all:3,top:6,w:.9},mini:{every:14,r:200,all:8,top:18,w:1.4},fin:{every:12,r:260,all:10,top:20,w:1.5}};
const areaOn=()=>{if(!STAGE)return false;if(STAGE.cc)return(STAGE.layer||1)>=2;const w=STAGE.world||0;if(w<15)return false;if(STAGE.hardMode||STAGE.ring)return true;return B.si%8>=3};
function areaC(){return B.area||(B.area={stomps:0,swings:0,quakes:0,great:0,hits:0,top:0,capped:0,dmg:0})}
function areaHit(q,pct,h){const L=q.arL||(q.arL=[]);const now=B.t;while(L.length&&now-L[0][0]>5)L.shift();const used=L.reduce((a,e)=>a+e[1],0),room=Math.max(0,.3*q.max-used),d=Math.min(q.max*pct/100,room);if(d<q.max*pct/100-1)areaC().capped++;if(d<=0)return;L.push([now,d]);areaC().dmg+=d;areaC().hits++;hit(q,d,h,{noKb:1,quiet:1,area15:1})}
function areaTick(dt){if(!B||!B.them||!B.us||!areaOn()||B.t<40)return;const c=areaC();
 for(const h of B.them){if(h.dead||h.husk)continue;const d=h.def;let kind=d.final?'fin':d.boss?'mini':d.big?'big':d.area?'area':null;if(!kind)continue;const A=AREA[kind];
  const ph2=(kind==='fin'||kind==='mini')&&h.hp/h.max<.5,every=A.every*(ph2?.85:1);
  if(h.ar){const g=h.ar;g.k=(B.t-g.t0)/g.dur;if(g.k>=1){h.ar=null;h.arPost=B.t;const m=ph2?1.25:1,pl=B.us.filter(q=>!q.dead&&!q.owner&&!q.def.comp&&!q.husk&&!q.ghost&&q.k!=='theketapang'&&Math.abs(q.x-g.cx)<=A.r);
    if(pl.length){const top=pl.reduce((a,q)=>q.max>a.max?q:a,pl[0]);const tx=!(B.arTopT>B.t-6);if(tx)B.arTopT=B.t;for(const q of pl)areaHit(q,(A.all+(q===top&&tx?A.top*(!STAGE.cc&&!STAGE.hardMode&&!STAGE.ring&&B.si%8>=4&&B.si%8<=6?1.4:1):0))*m,h)}
    if(kind==='big')c.stomps++;else if(kind==='area')c.swings++;else if(kind==='mini')c.quakes++;else c.great++;(B.arF||(B.arF=[])).push({x:g.cx,r:A.r,t:B.t})}continue}
  h.arT=(h.arT===undefined?every*.6+Math.random()*3:h.arT)-dt;
  if(h.arT<=0&&!(h.stun>0)&&!(h.sg&&h.sg.s==='wind')){const ps=B.us.filter(q=>!q.dead&&!q.owner&&!q.def.comp&&q.x>h.x&&q.x-h.x<h.rng+A.r+80);if(!ps.length){h.arT=1;continue}const tg=ps.reduce((a,q)=>q.x<a.x?q:a,ps[0]);h.arT=every;h.ar={t0:B.t,dur:kind==='fin'?1.5:kind==='mini'?1.3:kind==='big'?1:.9,cx:tg.x}}}
 if(B.arF)B.arF=B.arF.filter(f=>B.t-f.t<.5)}
function areaDraw(c,X,Y,sc){if(!B||!B.them)return;const tt=B.t;const at=(x,fn)=>{const m0=c.getTransform();c.save();c.translate(X(x),Y(GY));c.scale(-sc,sc);let ok=1;try{fn()}catch(e){ok=0}if(ok)c.restore();else{c.setTransform(m0);c.globalAlpha=1}};
 for(const h of B.them)if(h.ar&&!h.dead){const g=h.ar,d=h.def,r=AREA[d.final?'fin':d.boss?'mini':d.big?'big':'area'].r;at(g.cx,()=>E15.ring(c,r,Math.min(1,g.k)))}
 if(B.arF)for(const f of B.arF)at(f.x,()=>E15.puff(c,(tt-f.t)/.5))}
/* World 16 (Mediterranean and Fynbos) enemies. Needs ekit.js first. E16.<enemy>(c,t,w,a,{s,k}); see HANDOFF.md
   v2 (2026-12-24): tools are held in the hand (prop origin = grip, +x along the tool), one body only in defeat. */
const E16=(()=>{const {PI,TAU,sm,cl,H,poly,puffs,person,arm,ring,line,poise,shadow,wheel}=EK;const G={ring,line,poise,shadow,shock:EK.shock,cracks:EK.cracks};
const SLOP='#9a9ea6',SLOP2='#c8ccd2';
const lp=(a,b,u)=>a+(b-a)*u;
/* Concrete Mixer Crew: drum on the back, tips forward over the shoulder to pour */
G.mixer=(c,t,w,a,o={})=>{const sp={body:'#f0a020',trim:'#e8f06a',pants:'#3a4a6a',skin:'#c98a5c',hat:['hard','#ffd21f','#e8b800'],bulk:1.25,scale:1.15,
 pose:(s,k)=>{const u=sm(k);
  if(s==='wind')return{lean:-.16*u,hx:6,hy:-30,h2x:-6,h2y:-32,x:-3*u,ang:0};
  if(s==='attack')return{lean:.3*u,drop:5*u,spread:3*u,hx:16,hy:-26,h2x:8,h2y:-24,x:4*u};
  if(s==='impact')return{lean:.32,drop:6,spread:4,hx:18,hy:-24,h2x:9,h2y:-24,x:3};
  if(s==='hit')return{rot:-.2*Math.sin(k*PI),hx:8,hy:-20};
  return{hx:9,hy:-22+Math.sin(t*(w?8:3))*1.5,ang:0}},
 diePose:k=>{const u=sm(Math.min(1,k*1.6));return{rot:-1.25*u,x:-26*u,hx:6,hy:-14,h2x:-8,h2y:-16,ang:.5}},
 dieBack:(c,t,k)=>{const u=sm(k);ell(c,-26*u-4,1,12+44*u,3+6*u,SLOP);ell(c,-26*u-4,0,8+30*u,2+4*u,SLOP2)},
 back:(c,P)=>{const u=sm(P.k);let tilt=0;if(P.s==='wind')tilt=-.12*u;else if(P.s==='attack')tilt=.9*u;else if(P.s==='impact')tilt=.9;else if(P.s==='die')tilt=.9;
  c.save();c.translate(-8,-4);c.rotate(tilt);poly(c,[[-13,4],[13,4],[15,-12],[7,-26],[-7,-26],[-15,-12]],'#f0a020');for(let i=0;i<4;i++){c.beginPath();c.moveTo(-12+i*8+((P.t*(P.s==='move'?2:0))%8),3);c.lineTo(-7+i*7,-22);c.lineWidth=2;c.strokeStyle='#c87810';c.stroke()}ell(c,0,-26,6,2.6,'#6a6a72');c.restore();
  if(tilt>.4&&P.s!=='die'||P.s==='die'){const f=cl((P.k||1)*3);for(let i=0;i<6;i++){const ph=(P.t*3+i/6)%1;ell(c,7+(H(i)-.5)*3,-18+ph*(40+14*i/6),2.4,3.2,SLOP)}}},
 prop:(c,P)=>{poly(c,[[0,-1],[9,-2.4],[12,0],[9,2.4],[0,1]],'#c8ccd2');rr(c,-6,-1.6,7,3.2,1.4,'#7a5a3a')}};
 person(c,t,w,o,sp)};
/* Scooter Rider: hit and run; rider stands on the deck (one body), ejected into a bush when defeated */
G.scooter=(c,t,w,a,o={})=>{const s=o.s||'move',k=cl(o.k||0),u=sm(k);
 const scoot=(sp)=>{wheel(c,-16,-6,6,sp);wheel(c,16,-6,6,sp);rr(c,-19,-13,38,6,3,'#e84a6a');c.strokeStyle='#5a5f66';c.lineWidth=2.6;c.beginPath();c.moveTo(14,-9);c.lineTo(11,-33);c.stroke();rr(c,5,-36,13,3.4,1.6,'#2a2a2a');ell(c,19,-26,2.2,1.6,'#fff6b0')};
 const rider={body:'#2a8a6a',trim:'#e8f06a',pants:'#3a3a52',skin:'#d9a27a',shoe:'#e84a6a',hat:['cap','#2a2a2a','#e84a6a'],scale:1,
  pose:(s,k,t)=>{const u=sm(k);
   if(s==='wind')return{lean:-.22*u,drop:7*u,spread:7,hx:11,hy:-22,h2x:5,h2y:-24,x:-6*u,run:false};
   if(s==='attack')return{lean:.5*u,drop:4,spread:8,hx:9+16*u,hy:-24-8*u,h2x:3,h2y:-22,x:6*u,run:false,ang:-.2,prop:true};
   if(s==='impact')return{lean:.15,y:-12*Math.sin(k*PI),drop:2,spread:8,hx:22,hy:-40,h2x:4,h2y:-22,run:false};
   if(s==='hit')return{rot:-.25*Math.sin(k*PI),drop:4,spread:7,hx:11,hy:-22,h2x:5,h2y:-24,run:false};
   return{lean:.12,drop:3,spread:7,hx:11,hy:-22+Math.sin(t*10)*.8,h2x:5,h2y:-24,run:false}},
  diePose:k=>{const v=sm(Math.min(1,k*1.25));return{x:52*v,y:-Math.sin(Math.min(1,k*1.25)*PI)*38,rot:2.9*v,rest:false,hx:14,hy:-24,h2x:-6,h2y:-24,spread:7}},
  prop:(c,P)=>{if(P.s==='impact'||P.s==='attack'){ell(c,0,0,2.4,2.4,'#d9a27a')}},
  dieFront:(c,t,k)=>{const v=sm(Math.min(1,k*1.4));c.save();c.translate(64,0);const gr=.5+.5*v;for(let i=0;i<11;i++){const an=PI+H(i)*PI,r=16+H(i+1)*10;ell(c,Math.cos(an)*r*gr*.9,-8+Math.sin(an)*r*gr*.7+Math.sin(t*9+i)*(k>.5?1.2:0),8+H(i+2)*4,7,i%2?'#3a7a3a':'#4a9a4a')}c.restore()}};
 c.save();
 if(s==='die'){c.save();c.translate(-6-u*30,-u*(1-u)*60);c.rotate(-u*4.2);scoot(0);c.restore();person(c,t,0,o,rider);c.restore();return}
 if(s==='wind')for(let i=0;i<4;i++)ell(c,-28-((t*3+i/4)%1)*14,-6,2.4+i*.5,2,'rgba(190,190,200,.6)');
 if(s==='attack')for(let i=0;i<5;i++){c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1.8;c.beginPath();c.moveTo(-26-i*10,-44+i*7);c.lineTo(-46-i*14,-44+i*7);c.stroke()}
 if(s==='impact')c.translate(0,0);
 scoot(t*(s==='attack'||s==='move'&&w?24:6));
 c.save();c.translate(0,-13);person(c,t,0,o,rider);c.restore();c.restore()};
/* Estate Guard: whistle at the mouth (wind), points the hound in (attack) */
G.guard=(c,t,w,a,o={})=>{const sp={body:'#2a3a5a',trim:'#d8a020',pants:'#2a2a3a',skin:'#e0a77c',hat:['captain','#2a3a5a','#d8a020'],scale:1.05,
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.06*u,hx:3+3*u,hy:-33-4*u,ang:-.2,h2x:-6,h2y:-26};
  if(s==='attack')return{lean:.14*u,drop:2*u,spread:2,hx:10+16*u,hy:-33,ang:0,h2x:-6,h2y:-24};
  if(s==='impact')return{lean:.1,hx:26,hy:-32,ang:0,h2x:-6,h2y:-24,x:2};
  return EK.defPose(s,k,t,w)},
 prop:(c,P)=>{if(P.s==='wind'||P.s==='move'||P.s==='hit'){ell(c,3,-1,3,2.2,'#e8e8e8');rr(c,3,-2.6,5,2.4,1,'#d8d8d8')}else{rr(c,-3,-1.4,26,2.8,1.4,'#2a2a2a');rr(c,-3,-1.4,6,2.8,1,'#d8a020')}}};
 person(c,t,w,o,sp);const s=o.s,k=o.k||0;if(s==='wind'||s==='attack'){c.save();c.scale(1.05,1.05);for(let i=0;i<3;i++){const a2=cl(k*1.4-i*.18);if(a2>0&&a2<1){c.globalAlpha=(1-a2)*.8;c.beginPath();c.arc(9,-38,6+a2*26,-.8,.8);c.lineWidth=2.4;c.strokeStyle='#ffd21f';c.stroke()}}c.restore()}};
/* Vineyard Baron (mini): barrel on the shoulder, hoists it overhead, hurls it (barrel effect rolls on) */
G.baron=(c,t,w,a,o={})=>{const sp={body:'#6a1a2a',trim:'#d8a020',pants:'#2a2a3a',skin:'#e0a77c',hat:['fedora','#3a1a1a','#6a1a2a'],bulk:1.3,scale:1.35,
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.22*u,hx:lp(4,8,u),hy:lp(-40,-62,u),h2x:lp(-6,-8,u),h2y:lp(-36,-60,u),x:-4*u,spread:2*u};
  if(s==='attack')return{lean:lp(-.22,.4,u),drop:5*u,spread:5,hx:lp(8,28,u),hy:lp(-62,-30,u),h2x:lp(-8,16,u),h2y:lp(-60,-30,u),x:lp(-4,8,u)};
  if(s==='impact')return{lean:.15,hx:24,hy:-42,h2x:-14,h2y:-42,y:-3*Math.abs(Math.sin(k*PI*3)),spread:4};
  if(s==='hit')return{rot:-.2*Math.sin(k*PI),hx:4,hy:-40,h2x:-6,h2y:-36};
  return{hx:4,hy:-40+Math.sin(t*(w?8:3))*1.2,h2x:-6,h2y:-36}},
 diePose:k=>{const v=sm(Math.min(1,k*1.5));return{rot:-1.3*v,x:-22*v,hx:8,hy:-14,h2x:-10,h2y:-16,ang:.4,prop:false}},
 dieBack:(c,t,k)=>floodAt(c,k),
 prop:(c,P)=>{if(P.s==='attack'&&P.k>.3||P.s==='quake'&&P.k>.5)return;c.save();if(P.s==='move'||P.s==='hit')c.translate(-22,-6);else c.translate(-6,-17);rr(c,-14,-8,26,22,6,'#8a5a2a');ell(c,-1,-8,13,3.4,'#a87a3a');for(const x of[-9,7])rr(c,x,-8,3,22,0,'#4a2a1a');ell(c,-1,3,3,3,'#3a1a0a');c.restore()}};
 person(c,t,w,o,sp)};
/* Villa Mogul (final): gavel on the shoulder, two-handed slam; the villa collapses behind him when defeated */
G.mogul=(c,t,w,a,o={})=>{const sp={body:'#e8e0c8',trim:'#c8a020',pants:'#3a3a4a',skin:'#e8b890',hat:['top','#1a1a2a','#c8a020'],bulk:1.3,scale:1.55,
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.28*u,hx:lp(6,8,u),hy:lp(-44,-70,u),h2x:lp(-4,-4,u),h2y:lp(-40,-68,u),ang:lp(-1.2,-1.5,u),x:-5*u,spread:3*u};
  if(s==='attack')return{lean:lp(-.28,.42,u),drop:7*u,spread:6,hx:lp(8,28,u),hy:lp(-70,-26,u),h2x:lp(-4,16,u),h2y:lp(-68,-26,u),ang:lp(-1.5,1.3,u),x:lp(-5,10,u)};
  if(s==='impact')return{lean:.42,drop:7,spread:6,hx:28,hy:-26,h2x:16,h2y:-26,ang:1.3,x:10};
  if(s==='hit')return{rot:-.16*Math.sin(k*PI),hx:6,hy:-44,ang:-1.2};
  return{hx:6,hy:-44+Math.sin(t*(w?8:3))*1.2,ang:-1.2}},
 diePose:k=>{const v=sm(Math.min(1,k*1.5));return{rot:-.55*v,drop:10*v,spread:10*v,y:4*v,x:-8*v,hx:10,hy:-18,h2x:-8,h2y:-22,ang:.9,prop:false}},
 dieBack:(c,t,k)=>{c.save();c.translate(-86,0);villaAt(c,k);c.restore()},
 dieFront:(c,t,k)=>{for(let i=0;i<20;i++){const ph=(k*1.1+i/20)%1;if(k>.08)rr(c,(H(i)-.5)*90-10,-120+ph*118,9,6,1,i%3?'#f6f2e6':'#e8b8b8')}},
 prop:(c,P)=>{rr(c,-3,-1.6,26,3.2,1.4,'#7a4a2a');rr(c,20,-9,11,18,3,'#5a3a1a');rr(c,20,-9,3,18,1,'#c8a020');rr(c,28,-9,3,18,1,'#c8a020')}};
 person(c,t,w,o,sp)};
G.gavel=(c,t,k)=>{const a=sm(k);c.save();c.translate(0,-70);c.rotate(Math.sin(t*6)*.2);rr(c,-1,-4,3,22,1.2,'#7a4a2a');rr(c,-8,-12,18,9,2,'#5a3a1a');c.restore();c.save();c.globalAlpha=.3+.6*a;c.beginPath();c.arc(0,-70,16+8*a,0,TAU*a);c.lineWidth=3;c.strokeStyle='#e8c020';c.stroke();c.restore()};
function villaAt(c,k){const u=sm(k);rr(c,-46,-66*(1-u*.7),92,66*(1-u*.7),3,'#e8dcc0');poly(c,[[-52,-66*(1-u*.7)],[0,-96*(1-u*.7)],[52,-66*(1-u*.7)]],'#c8523a');for(let i=0;i<4;i++)rr(c,-34+i*20,-46*(1-u*.7),10,14*(1-u*.4),1,'#6a8aa8');puffs(c,0,-4,u,14,120,'#f2ecdc')}
G.villaCollapse=(c,k)=>villaAt(c,k);
/* the cement wall (k grows 0..1; hp 0..1 shows cracks), origin = base centre */
G.wall=(c,k,hp=1)=>{const g=sm(k),h=70*g;rr(c,-10,-h,20,h,3,SLOP);rr(c,-10,-h,20,6,3,SLOP2);for(let i=0;i<3;i++)rr(c,-10,-h+16+i*18,20,1.6,0,'#7a7e86');if(hp<.7)for(let i=0;i<4;i++){c.beginPath();c.moveTo(-8+i*5,-h+10);c.lineTo(-4+i*5,-h+30);c.lineTo(-9+i*5,-h+50);c.lineWidth=1.4;c.strokeStyle='#3a3e46';c.stroke()}};
G.drip=(c,t,k)=>{for(let i=0;i<6;i++){const ph=(t*1.6+i/6)%1;ell(c,(i-3)*6,-30+ph*30*sm(k),2.4,3.4,SLOP)}};
G.hound=(c,t,s,k)=>{k=cl(k||0);c.save();if(s==='die'){const sp=k*TAU*3;c.rotate(Math.sin(sp)*.2);c.translate(Math.cos(sp)*8,Math.sin(sp)*3);houndBody(c,t*8,0);c.restore();return}
 if(s==='bite'){c.translate(Math.sin(k*PI)*12,-Math.sin(k*PI)*6)}houndBody(c,t*(s==='run'?16:4),s==='bite'?1:0);c.restore();
 function houndBody(c,ph,bite){const L=Math.sin(ph)*5;for(const x of[-11,-6,8,13])rr(c,x,-9,3,9+(x%2?L:-L)*.2,1.4,'#5a3a22');rr(c,-14,-20,32,13,6,'#7a4a2a');ell(c,20,-21,8,7,'#7a4a2a');rr(c,22,-19,9,5,2,'#5a3a22');ell(c,18,-26,3,5,'#3a2a1a');ell(c,22,-22,1.2,1.2,'#111');rr(c,-17,-19,5,3,1.4,'#7a4a2a');if(bite){rr(c,26,-18,5,3,1,'#f6f6f6')}rr(c,6,-20,10,3,0,'#c8283a')}};
function floodAt(c,k){const a=sm(k);for(let i=0;i<14;i++){const x=-40+i*12-a*30,h=14+H(i)*14+a*18;ell(c,x,-h*.4,12,h*.6,i%2?'#8a1a2a':'#a82a3a')}}
G.barrel=(c,t,k)=>{c.save();c.rotate(t*5);ell(c,0,0,17,17,'#8a5a2a');c.strokeStyle='#4a2a1a';c.lineWidth=3;for(const r of[8,13]){c.beginPath();c.arc(0,0,r,0,TAU);c.stroke()}for(let i=0;i<6;i++){c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(i*1.05)*17,Math.sin(i*1.05)*17);c.lineWidth=1.2;c.stroke()}ell(c,0,0,3,3,'#2a1a1a');c.restore()};
G.flood=(c,age)=>floodAt(c,cl(age));
G.burst=(c,age)=>{const a=cl(age/.6);for(let i=0;i<14;i++){const an=H(i)*PI,r=a*(30+H(i+2)*60);c.globalAlpha=1-a;ell(c,Math.cos(an)*r,-Math.sin(an)*r*.9,5,6,'#8a1a2a')}c.globalAlpha=1;puffs(c,0,-2,a,8,60,'#d8a0a8')};
return G})();

/* World 17 (Volcanic Island) enemies. Needs ekit.js first. E17.<enemy>(c,t,w,a,{s,k}); see HANDOFF.md
   v2 (2026-12-24): tools held in the hand, one body in defeat, own poses per enemy, quake pose for the big ones. */
const E17=(()=>{const {PI,TAU,sm,cl,H,poly,puffs,person,arm,ring,line,poise,shadow,wheel}=EK;const G={ring,line,poise,shadow,shock:EK.shock,cracks:EK.cracks};
const lp=(a,b,u)=>a+(b-a)*u;
const LAVA='#ff5a1a',LAVA2='#ffb030';
const tourist=(c,x,y,k,col,sc=1,run=0,t=0)=>{c.save();c.translate(x,y);c.scale(sc,sc);const b=run?Math.sin(t*14+x)*2:0;rr(c,-4,-18+b,9,11,3,col);ell(c,0,-23+b,5,5.4,'#e0a67c');c.beginPath();c.ellipse(0,-26+b,8,2.6,0,0,TAU);c.fillStyle='#e8d890';c.fill();rr(c,-3,-26.6+b,6,3,1.4,'#e8d890');rr(c,-3.4,-8,3,8+b*.6,1,'#f0e8d0');rr(c,.6,-8,3,8-b*.6,1,'#f0e8d0');rr(c,2,-17+b,6,4,1,'#2a2a2a');c.restore()};
/* Helicopter Tour Rep (ranged) */
G.heli=(c,t,k,drop=0,die=0)=>{const x=-300+k*600;c.save();c.translate(x,-150-die*0);if(die){c.rotate(die*5);c.translate(0,die*100)}
 ell(c,0,0,32,16,'#2aa8c8');ell(c,12,-3,14,9,'#bfe8f8');rr(c,-62,-5,40,5,2,'#2aa8c8');rr(c,-66,-14,6,18,2,'#2aa8c8');rr(c,-26,-20,6,6,2,'#6a6a72');
 c.save();c.translate(-23,-22);c.scale(Math.cos(t*40),1);rr(c,-58,-2,116,3,1.4,'#444');c.restore();rr(c,-26,16,56,3,1.4,'#6a6a72');
 if(drop>0&&!die){const L=130*sm(drop);c.strokeStyle='#e8d890';c.lineWidth=2;c.beginPath();c.moveTo(0,14);c.lineTo(0,14+L);c.stroke();for(let i=0;i<3;i++)tourist(c,(i-1)*14,14+L*(.5+i*.2),0,['#e84a6a','#f0c020','#2a8ae8'][i],.9,0,t)}
 c.restore();
 if(die)for(let i=0;i<3;i++){const u=die,x2=x+(i-1)*40*u,y2=-150+u*u*160-(Math.sin(u*PI))*50;tourist(c,x2,y2,0,['#e84a6a','#f0c020','#2a8ae8'][i],.9,0,t);c.save();c.translate(x2,y2-34);c.beginPath();c.arc(0,0,12,PI,0);c.fillStyle=['#f06a8a','#f8d040','#4aa8f0'][i];c.fill();c.restore()}};
G.heliShadow=(c,k,x=0)=>{const a=sm(k);c.save();c.globalAlpha=.25+.3*a;ell(c,x,0,58,10,'#1a1a1a');c.restore()};
/* Geothermal Driller (big) */
G.vent=(c,t,k)=>{const a=sm(k);c.save();c.globalAlpha=.5+.4*a;ell(c,0,0,26+14*a,6+3*a,'#2a1a1a');ell(c,0,0,16*a+6,3.6*a+2,LAVA);glowAt(c,0,0,40*a,.5);for(let i=0;i<6;i++){const an=i/6*TAU+H(i);c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(an)*(30+10*a),Math.sin(an)*(8+3*a));c.lineWidth=2;c.strokeStyle=LAVA2;c.stroke()}c.restore();for(let i=0;i<4;i++){const ph=(t*1.2+i/4)%1;ell(c,(H(i)-.5)*20,-ph*30*a,4,3,'rgba(220,220,230,'+(.5*(1-ph))+')')}};
function glowAt(c,x,y,r,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,120,40,'+a+')');g.addColorStop(1,'rgba(255,120,40,0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
G.ventErupt=(c,age)=>{const a=cl(age/.8);if(a>=1)return;const h=(90*Math.sin(Math.min(1,a*1.5)*PI*.6+.1))*(1-a*.4);c.save();c.globalAlpha=1-a*.7;c.beginPath();c.moveTo(-14,0);c.quadraticCurveTo(-10,-h*.6,0,-h);c.quadraticCurveTo(10,-h*.6,14,0);c.fillStyle=LAVA;c.fill();c.beginPath();c.moveTo(-6,0);c.quadraticCurveTo(-4,-h*.6,0,-h*.9);c.quadraticCurveTo(4,-h*.6,6,0);c.fillStyle=LAVA2;c.fill();c.restore();for(let i=0;i<12;i++){const tt=a*1.1,x=(H(i)-.5)*70*tt,y=-(60+H(i+3)*120)*tt+180*tt*tt;if(y<2)ell(c,x,y,3,3,i%2?LAVA:LAVA2)}puffs(c,0,-6,a,8,70,'#d8d8e0')};
G.geyser=(c,k)=>G.ventErupt(c,Math.min(.79,k*.8));
/* ATV Tour Rider (fast) */
G.aura=(c,t)=>{c.save();const g=c.createRadialGradient(0,-10,10,0,-10,160);g.addColorStop(0,'rgba(240,200,60,.12)');g.addColorStop(.85,'rgba(240,200,60,.16)');g.addColorStop(1,'rgba(240,200,60,0)');c.fillStyle=g;c.beginPath();c.ellipse(0,-6,160,80,0,PI,TAU);c.fill();c.setLineDash([10,8]);c.lineDashOffset=-t*18;c.beginPath();c.ellipse(0,0,160,26,0,0,TAU);c.lineWidth=2.4;c.strokeStyle='rgba(240,200,60,.7)';c.stroke();c.restore()};
/* Cruise Director (mini boss) */
G.conga=(c,t,age,len=320)=>{const x0=-len/2+age*len*1.3;for(let i=0;i<8;i++)tourist(c,x0-i*26,0,0,['#e84a6a','#f0c020','#2a8ae8','#2aa860','#a84ae8'][i%5],1,1,t+i*.2)};
/* Geothermal Tycoon (final boss) */
G.lava=(c,t,age,x0=-200,x1=200)=>{const a=sm(cl(age));const w=(x1-x0)*a;c.save();c.beginPath();c.moveTo(x0,0);for(let x=0;x<=w;x+=12)c.lineTo(x0+x,-5-Math.sin(x*.12+t*5)*3);c.lineTo(x0+w,3);c.lineTo(x0,3);c.closePath();c.fillStyle=LAVA;c.fill();c.fillStyle=LAVA2;c.fillRect(x0,-1,w,2.4);c.restore();glowAt(c,x0+w,0,50,.5)};



/* Helicopter Tour Rep (ranged): radios the helicopter, points it in. heli fx does the rope drop. */
G.rep=(c,t,w,a,o={})=>{const sp={body:'#2aa8c8',trim:'#fff',pants:'#e8e0c8',skin:'#e0a77c',hat:['visor','#fff','#2aa8c8'],
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.06*u,hx:5,hy:-38-2*u,ang:-.3,h2x:-6,h2y:-24};
  if(s==='attack')return{lean:.08*u,hx:lp(5,12,u),hy:lp(-40,-62,u),ang:-1.2,h2x:lp(-6,16,u),h2y:lp(-24,-36,u),spread:2};
  if(s==='impact')return{lean:.1,hx:12,hy:-62,ang:-1.2,h2x:16,h2y:-36,y:-2*Math.abs(Math.sin(k*PI*4))};
  return EK.defPose(s,k,t,w)},
 diePose:k=>{const u=sm(k);return{rot:-6.28*Math.min(1,k*1.6)+(-.3),y:-Math.sin(Math.min(1,k*1.6)*PI)*18,x:-30*u,rest:false,hx:12,hy:-40,h2x:-10,h2y:-40}},
 prop:(c,P)=>{if(P.s==='attack'||P.s==='impact'){rr(c,0,-1,16,2,1,'#e8d890');poly(c,[[16,-3],[22,0],[16,3]],'#e8d890');return}rr(c,-2,-3,6,11,1.6,'#2a2a2a');rr(c,-1,-2,4,8,1,'#7ac8e8');rr(c,0,-12,1.4,9,0,'#6a6a72')}};
 person(c,t,w,o,sp);if(o.s==='wind'){c.save();for(let i=0;i<3;i++){const a2=cl((o.k||0)*1.3-i*.2);if(a2>0&&a2<1){c.globalAlpha=1-a2;c.beginPath();c.arc(11,-52,5+a2*14,-1.2,.2);c.lineWidth=2;c.strokeStyle='#7ac8e8';c.stroke()}}c.restore()}};
/* Geothermal Driller (big): drives the jackhammer into the ground to wake a vent */
G.driller=(c,t,w,a,o={})=>{const sp={body:'#e8d02a',trim:'#e8f06a',pants:'#5a4a3a',skin:'#c98a5c',hat:['hard','#ff6a1a','#d85010'],bulk:1.3,scale:1.1,dieNoHat:true,
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.14*u,hx:lp(8,10,u),hy:lp(-24,-54,u),ang:1.35,h2x:lp(-2,-2,u),h2y:lp(-28,-56,u),spread:3*u};
  if(s==='attack')return{lean:lp(-.14,.3,u),drop:7*u,spread:6,hx:lp(10,16,u),hy:lp(-54,-22,u),ang:1.5,h2x:lp(-2,4,u),h2y:lp(-56,-26,u),x:4*u};
  if(s==='impact')return{lean:.3,drop:7,spread:6,hx:16,hy:-22,ang:1.5,h2x:4,h2y:-26,x:4+Math.sin(t*70)*1.6};
  if(s==='hit')return{rot:-.2*Math.sin(k*PI),hx:8,hy:-24,ang:1.3};
  return{hx:9,hy:-24+Math.sin(t*(w?8:3))*1.4,ang:1.3,h2x:-2,h2y:-30}},
 diePose:k=>{const u=sm(Math.min(1,k*1.4));return{rot:-1.4*u,x:30*u,y:-Math.sin(Math.min(1,k*1.4)*PI)*26,rest:u>.95,hx:8,hy:-14,h2x:-6,h2y:-16,ang:.5}},
 dieFront:(c,t,k)=>{c.save();c.translate(8,0);G.ventErupt(c,Math.min(.79,k*.9));c.restore();const hu=Math.min(1,k*1.3);c.save();c.translate(8+Math.sin(hu*PI*2)*10,-30-Math.sin(hu*PI)*150);c.rotate(k*9);c.beginPath();c.ellipse(0,0,11,8,0,PI,TAU);c.fillStyle='#ff6a1a';c.fill();rr(c,-12,-1,24,3,1.4,'#d85010');c.restore()},
 prop:(c,P)=>{rr(c,-6,-4,10,8,2,'#5a5f66');rr(c,3,-1.8,26,3.6,1.4,'#9aa0a8');for(let i=0;i<4;i++)rr(c,7+i*5,-2.4,1.6,4.8,0,'#6a6f76');poly(c,[[28,-1.8],[40,0],[28,1.8]],'#6a6f76');if(P.s==='impact'||P.s==='attack'&&P.k>.7)for(let i=0;i<4;i++)ell(c,36+(H(i)-.5)*10,((P.t*6+i/4)%1)*-10,2,2,'#c8c0b0')}};
 person(c,t,w,o,sp)};
/* ATV Tour Rider (fast): charge, flips into the lava pond */
G.atv=(c,t,w,a,o={})=>{const s=o.s||'move',k=cl(o.k||0),u=sm(k);
 const body=(sp)=>{wheel(c,-16,-10,10,sp);wheel(c,17,-10,10,sp);rr(c,-22,-22,46,12,4,'#e8a020');rr(c,-12,-28,20,7,3,'#2a2a2a');rr(c,10,-30,14,7,2,'#e8a020');ell(c,26,-20,3,2,'#fff6b0');c.strokeStyle='#4a4a52';c.lineWidth=2.6;c.beginPath();c.moveTo(14,-26);c.lineTo(16,-40);c.stroke();rr(c,10,-42,12,3,1.4,'#2a2a2a')};
 const rider={body:'#e84a2a',trim:'#f0c020',pants:'#2a2a52',skin:'#e0a67c',hat:['helmet','#2a2a2a','#7ac8e8'],
  pose:(s,k,t)=>{const u=sm(k);
   if(s==='wind')return{lean:-.25*u,drop:5,spread:6,hx:16,hy:-24,h2x:10,h2y:-24,x:-4*u,run:false};
   if(s==='attack')return{lean:.5*u,drop:6,spread:6,hx:18,hy:-22,h2x:11,h2y:-22,x:6*u,run:false};
   if(s==='hit')return{rot:-.2*Math.sin(k*PI),drop:5,spread:6,hx:16,hy:-24,h2x:10,h2y:-24,run:false};
   return{lean:.12,drop:5,spread:6,hx:16,hy:-24+Math.sin(t*14)*.6,h2x:10,h2y:-24,run:false}},
  diePose:k=>{const v=sm(Math.min(1,k*1.3));return{x:54*v,y:-Math.sin(Math.min(1,k*1.3)*PI)*70,rot:-TAU*.9*v-0.3,rest:false,hx:14,hy:-30,h2x:-6,h2y:-24,spread:5}},
  dieFront:(c,t,k)=>{const sk=sm(cl((k-.35)/.65));c.save();c.translate(60,0);ell(c,0,2,36,7,'#ff5a1a');ell(c,0,0,28,5,'#ffb030');for(let i=0;i<10;i++){const an=H(i)*PI;ell(c,Math.cos(an)*30*sk,-Math.sin(an)*28*sk,3.4*(1-sk*.5),3.4*(1-sk*.5),'#ffb030')}c.restore()}};
 c.save();
 if(s==='die'){c.save();c.translate(-6-u*34,-u*(1-u)*40);c.rotate(-u*3.4);body(0);c.restore();person(c,t,0,o,rider);c.restore();return}
 if(s==='quake'){const h=k<.5?-14*Math.sin(k/.5*PI*.5):-14*(1-sm((k-.5)/.12));c.translate(0,h)}
 if(s==='wind'){for(let i=0;i<4;i++)ell(c,-28-((t*3+i/4)%1)*14,-8,2.4+i*.5,2,'rgba(150,150,160,.6)');c.translate(Math.sin(t*50)*1.4*k,0);c.save();c.translate(-16,0);c.rotate(-.14*u);c.translate(16,0)}
 else if(s==='attack'||s==='impact'){for(let i=0;i<6;i++){c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1.8;c.beginPath();c.moveTo(-30-i*10,-44+i*6);c.lineTo(-54-i*14,-44+i*6);c.stroke()}c.save()}
 else c.save();
 body(t*(s==='attack'?20:s==='wind'?10:(w?9:4)));c.save();c.translate(-2,-12);person(c,t,0,o,rider);c.restore();
 /* body front panel over the rider's legs */
 rr(c,-22,-22,46,12,4,'#e8a020');rr(c,10,-30,14,7,2,'#e8a020');c.restore();c.restore()};
/* Tour Guide: raised umbrella; the aura fx shows the radius */
G.guide=(c,t,w,a,o={})=>{const sp={body:'#f0c020',trim:'#fff',pants:'#5a8a6a',skin:'#d9a27a',hat:['sun','#f0d890','#e8b040'],
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.06*u,hx:lp(8,6,u),hy:lp(-30,-52,u),ang:-1.57,h2x:-6,h2y:-24};
  if(s==='attack')return{lean:.1*u,hx:lp(6,22,u),hy:lp(-52,-36,u),ang:lp(-1.57,-.5,u),h2x:-6,h2y:-24};
  if(s==='impact')return{lean:.1,hx:22,hy:-36,ang:-.5+Math.sin(t*30)*.1,h2x:-6,h2y:-24};
  return{hx:9,hy:-30+Math.sin(t*(w?8:3))*1.2,ang:-1.2}},
 prop:(c,P)=>{rr(c,-6,-1,36,2,1,'#6a4a2a');c.save();c.translate(28,0);c.beginPath();c.moveTo(-4,-27);c.quadraticCurveTo(26,0,-4,27);c.closePath();c.fillStyle=['#e84a6a','#2a8ae8','#f0c020'][Math.floor(P.t*2)%3];c.fill();c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=1.2;for(const y of[-14,0,14]){c.beginPath();c.moveTo(-4,0);c.quadraticCurveTo(14,y*.8,6+(1-Math.abs(y)/14)*6,y*1.6);c.stroke()}c.restore()}};
 /* the canopy is drawn as a dome across the pole tip: redraw as an arch for readability */
 person(c,t,w,o,sp)};
/* Cruise Director (mini): megaphone to the mouth, blasts the conga, confetti cannon defeat */
G.director=(c,t,w,a,o={})=>{const sp={body:'#f6f6f0',trim:'#1a2a5a',pants:'#1a2a5a',skin:'#e0a77c',hat:['captain','#f6f6f0','#1a2a5a'],bulk:1.2,scale:1.4,
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.16*u,hx:lp(8,10,u),hy:lp(-30,-44,u),ang:-.1,h2x:lp(-8,-12,u),h2y:lp(-26,-50,u),x:-3*u};
  if(s==='attack')return{lean:.24*u,drop:3*u,hx:lp(10,26,u),hy:-42,ang:0,h2x:lp(-12,-4,u),h2y:lp(-50,-30,u),x:5*u};
  if(s==='impact')return{lean:.2,hx:26,hy:-42,ang:0,h2x:-6,h2y:-34,x:5,y:-2*Math.abs(Math.sin(k*PI*4))};
  return{hx:9,hy:-26+Math.sin(t*(w?8:3))*1.2,ang:.3}},
 diePose:k=>{const u=sm(Math.min(1,k*1.5));return{rot:-1.35*u,x:-18*u,hx:6,hy:-16,h2x:-10,h2y:-18,ang:.8}},
 dieBack:(c,t,k)=>{rr(c,-48,-14,24,10,3,'#8a8f98');poly(c,[[-48,-14],[-62,-22],[-62,-4],[-48,-4]],'#6a6f76')},
 dieFront:(c,t,k)=>{for(let i=0;i<34;i++){const ph=Math.min(1,k*1.4),an=-.35+(H(i)-.5)*1.3,r=ph*(50+H(i+2)*110);rr(c,-52+Math.cos(an)*r*1.2+(H(i)-.5)*20,-14-Math.sin(an)*r*.9+ph*ph*60,5,3,1,['#e84a6a','#f0c020','#2a8ae8','#2aa860'][i%4])}},
 prop:(c,P)=>{rr(c,-2,-3,7,6,2,'#c82a2a');poly(c,[[5,-3],[22,-11],[22,11],[5,3]],'#d8282a');ell(c,22,0,2.4,11,'#7a1a1a')}};
 person(c,t,w,o,sp)};
/* Geothermal Tycoon (final): briefcase overhead, hurls money at the vents; launched on a pile of money when defeated */
G.tycoon=(c,t,w,a,o={})=>{const sp={body:'#2a2a3a',trim:'#e8c030',pants:'#2a2a3a',skin:'#e8b890',hat:['hard','#f0c030','#c89810'],bulk:1.3,scale:1.55,
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.26*u,hx:lp(8,8,u),hy:lp(-24,-66,u),h2x:-4,h2y:lp(-26,-64,u),ang:lp(.3,-1.2,u),x:-4*u,spread:3*u};
  if(s==='attack')return{lean:lp(-.26,.4,u),drop:6*u,spread:6,hx:lp(8,28,u),hy:lp(-66,-28,u),h2x:lp(-4,14,u),h2y:lp(-64,-28,u),ang:lp(-1.2,.9,u),x:lp(-4,8,u)};
  if(s==='impact')return{lean:.4,drop:6,spread:6,hx:28,hy:-28,h2x:14,h2y:-28,ang:.9,x:8};
  return{hx:9,hy:-22+Math.sin(t*(w?8:3))*1.2,ang:.3}},
 diePose:k=>{const v=sm(Math.min(1,k*1.2));return{x:50*v,y:-Math.sin(Math.min(1,k*1.2)*PI)*45-8*v,rot:-1.1*v,rest:false,hx:12,hy:-34,h2x:-6,h2y:-36}},
 dieFront:(c,t,k)=>{for(let i=0;i<22;i++){const ph=(k*1.4+i/22)%1;rr(c,(H(i)-.5)*120+30,-10-ph*60+(H(i+3)-.5)*30,11,5,1,'#4aa84a')}},
 prop:(c,P)=>{rr(c,-2,-9,22,15,2,'#6a4a2a');rr(c,6,-12,6,3,1,'#e8c030');rr(c,-2,-3,22,1.6,0,'#e8c030')}};
 person(c,t,w,o,sp)};

return G})();

/* World 18 (Farmland) enemies. Needs ekit.js first. E18.<enemy>(c,t,w,a,{s,k}); see HANDOFF.md
   v2 (2026-12-24): tools held in the hand, tank on the back, one body in defeat, own poses, quake pose. */
const E18=(()=>{const {PI,TAU,sm,cl,H,poly,puffs,person,arm,ring,line,poise,shadow,wheel}=EK;const G={ring,line,poise,shadow,shock:EK.shock,cracks:EK.cracks};
const lp=(a,b,u)=>a+(b-a)*u;
const GR='#e8c050',GR2='#c89a28';
const cow=(c,x,y,t,run,col='#f4f0e8',sc=1)=>{c.save();c.translate(x,y);c.scale(sc,sc);const b=run?Math.abs(Math.sin(t*12+x))*2.5:0;c.translate(0,-b);for(const lx of[-12,-6,8,14]){rr(c,lx-1.5,-12,3.4,12+b*.5*(lx%2?1:-1)+b,1,'#3a2a22')}rr(c,-18,-28,40,19,7,col);ell(c,-6,-22,6,5,'#3a2a22');ell(c,8,-18,5,4,'#3a2a22');ell(c,26,-26,9,7.4,col);ell(c,31,-24,4,3.4,'#e8a8a0');poly(c,[[22,-33],[19,-39],[26,-34]],'#3a2a22');rr(c,-22,-26,6,3,1,col);c.restore()};
const grain=(c,x0,x1,top,col=GR)=>{c.beginPath();c.moveTo(x0,2);for(let x=x0;x<=x1;x+=10)c.lineTo(x,-top-Math.sin(x*.21)*3);c.lineTo(x1,2);c.closePath();c.fillStyle=col;c.fill();c.fillStyle=GR2;for(let x=x0;x<x1;x+=14)c.fillRect(x,-top*.5,1.6,2)};
/* Combine Driver (heavy) */
G.stampede=(c,t,age,len=420)=>{const x0=-len/2+age*len*1.5;for(let i=0;i<5;i++)cow(c,x0-i*50,0,t+i*.3,1,['#f4f0e8','#c8a070','#f4f0e8','#6a4a3a','#e8dcc8'][i],1.15);for(let i=0;i<8;i++){const ph=(t*3+i/8)%1;ell(c,x0-ph*180-i*12,-3-ph*8,5+ph*5,3+ph*3,'rgba(170,140,100,'+(.5-ph*.4)+')')}};
G.lasso=(c,t,k,len=120)=>{c.save();c.translate(0,-30);const r=14+k*8;c.beginPath();c.ellipse(len*sm(k),0,r*.4,r,0,0,TAU);c.strokeStyle='#c8a050';c.lineWidth=2;c.stroke();c.beginPath();c.moveTo(0,0);c.lineTo(len*sm(k)-r*.4,0);c.stroke();c.restore()};
/* Crop Sprayer */
G.cloud=(c,t,age,r=120)=>{const a=sm(cl(age*3));c.save();c.globalAlpha=.4;for(let i=0;i<16;i++){const an=H(i)*TAU,d=Math.sqrt(H(i+9))*r*a;ell(c,Math.cos(an)*d,-8+Math.sin(an)*d*.28-Math.sin(t*2+i)*3,26,14,'#cf4fa8')}c.globalAlpha=.9;c.setLineDash([8,8]);c.lineDashOffset=-t*14;c.beginPath();c.ellipse(0,0,r*a,r*a*.28,0,0,TAU);c.strokeStyle='#a02a80';c.lineWidth=2;c.stroke();c.restore()};
/* Agribusiness Boss (mini) */
G.silo=(c,t,age)=>{/* age 0..1: drops from sky; 1..1.4 lands, then rubble */const f=cl(age);const y=-420*(1-f*f);c.save();c.translate(0,y);rr(c,-30,-110,60,110,8,'#b8bcc4');c.beginPath();c.ellipse(0,-110,30,10,0,PI,TAU);c.fillStyle='#8a8f98';c.fill();for(let i=0;i<5;i++)rr(c,-30,-100+i*22,60,2,0,'#9a9ea6');rr(c,-6,-30,12,30,2,'#6a4a2a');c.restore();if(age>=1){const a=cl((age-1)/.4);puffs(c,0,-4,a,12,120,'#d0b890');for(let i=0;i<14;i++){const ph=a;ell(c,(H(i)-.5)*160*ph,-Math.sin(ph*PI)*60*H(i+2),3,3,GR)}}};
G.siloShadow=(c,k)=>{c.save();c.globalAlpha=.15+.4*sm(k);const r=20+60*sm(k);ell(c,0,0,r,r*.22,'#1a1a1a');c.restore()};
/* Grain Baron (final) */
G.fleet=(c,t,age,n=3)=>{for(let i=0;i<n;i++){c.save();c.translate(-300+age*700-i*150,0);c.scale(.7,.7);c.translate(0,-0);const o={s:'move'};G.combine(c,t+i,1,0,{s:'attack',k:.5});c.restore()}};
G.crash=(c,t,age)=>{const a=cl(age);c.save();for(let i=0;i<5;i++){const x=-180+i*90,h=40*Math.sin(a*PI)*(1+H(i));c.globalAlpha=1-a*.5;poly(c,[[x-14,0],[x,-h-14],[x+14,0]],'#c82a2a')}c.restore();puffs(c,0,-6,a,14,200,'#d0b890')};


/* Combine Driver (heavy): swallow = reel lifts and spins up while the grain tank fills; attack = unload auger swings out and sprays; die = empty cab, driver buried to the neck in grain */
G.combine=(c,t,w,a,o={})=>{const s=o.s||'move',k=cl(o.k||0),u=sm(k),L=(x,y,q)=>x+(y-x)*q;
 const roll=(P)=>{c.save();c.scale(1.15,1.15);for(const x of[-18,26])wheel(c,x,-12,13,t*P.sp);
  rr(c,-34,-30,78,20,5,'#2a9a3a');rr(c,-34,-50,36,22,4,'#2a9a3a');rr(c,-30,-48,26,16,3,'#9ad8e8');
  if(P.drv){ell(c,-20,-42,5.4,5.6,'#d9a27a');c.beginPath();c.ellipse(-20,-46,7,3,0,PI,TAU);c.fillStyle='#d8b020';c.fill()}
  /* grain tank with a level window */
  rr(c,-2,-58,44,28,5,'#238a32');rr(c,2,-54,36,20,3,'#bfe8c8');rr(c,2,-34-P.fill*20,36,P.fill*20,2,GR);rr(c,2,-54,36,2.4,0,'rgba(255,255,255,.5)');
  /* unload auger: folded along the top, swings out forward */
  c.save();c.translate(36,-58);c.rotate(-P.aug*1.15);rr(c,-4,-4,50+P.aug*8,8,3,'#6a6f76');rr(c,40+P.aug*8,-6,10,12,2,'#4a4f56');c.restore();
  if(P.aug>.2){const ax=36+Math.cos(-P.aug*1.15)*(52+P.aug*8),ay=-58+Math.sin(-P.aug*1.15)*(52+P.aug*8);for(let i=0;i<10;i++){const ph=(t*3+i/10)%1;ell(c,ax+ph*30,ay+ph*ph*90*P.aug,2.6,1.6,i%2?GR:GR2)}}
  /* header and reel (lifts on the wind-up) */
  c.save();c.translate(0,-P.lift);c.rotate(-P.lift*.012);rr(c,46,-40,30,34,3,'#c82a2a');c.save();c.translate(60,-24);c.rotate(t*P.reel);for(let i=0;i<5;i++){c.rotate(TAU/5);rr(c,-1.4,-15,2.8,15,1,'#f0f0e8')}c.restore();c.restore();
  c.restore()};
 c.save();
 if(s==='quake'){c.translate(0,k<.5?-14*Math.sin(k/.5*PI*.5):-14*(1-sm((k-.5)/.12)))}
 if(s==='die'){const d=sm(k);c.save();c.translate(d*6,0);roll({sp:0,reel:0,lift:0,fill:.4*(1-d),aug:.2*d,drv:false});c.restore();
  c.save();c.translate(-62,-4);grain(c,-70,70,18+16*(1-d),GR);ell(c,0,-14-6*(1-d)+d*0,12,10,'#d9a27a');c.beginPath();c.ellipse(0,-19,14,5,0,PI,TAU);c.fillStyle='#d8b020';c.fill();eyes(c,0,-14,2.4,6,'mad');grain(c,-70,70,14+10*(1-d),GR);for(let i=0;i<14;i++)ell(c,(H(i)-.5)*70,-10-H(i+4)*28*(1-d*.5),2.4,1.2,GR2);c.restore();c.restore();return}
 let P={sp:w?5:2,reel:5,lift:0,fill:.3+.05*Math.sin(t),aug:0,drv:true};
 if(s==='wind'){P={sp:6,reel:5+30*u,lift:14*u,fill:.3+.7*u,aug:0,drv:true};c.translate(-5*u,0);for(let i=0;i<6;i++){const ph=(t*3+i/6)%1;ell(c,95-ph*40,-30+(H(i)-.5)*20,2.6,1.4,GR2)}}
 else if(s==='attack'){P={sp:8,reel:14,lift:14*(1-u),fill:1-u,aug:u,drv:true};c.translate(6*u,0)}
 else if(s==='impact'){P={sp:8,reel:3,lift:0,fill:.15,aug:1,drv:true};c.translate(6,Math.sin(t*50)*.8)}
 else if(s==='hit'){P={sp:3,reel:5,lift:0,fill:.3,aug:0,drv:true};c.translate(-5*Math.sin(k*PI),0)}
 else if(s==='quake'){P={sp:0,reel:4,lift:0,fill:.3,aug:0,drv:true}}
 roll(P);c.restore()};
/* Rancher */

/* Rancher: whirls the lasso overhead (wind), throws it forward (attack), hat over eyes when defeated */
G.rancher=(c,t,w,a,o={})=>{const sp={body:'#4a78c8',trim:'#e8e0d0',pants:'#3a4a6a',skin:'#d9a27a',hat:['cowboy','#9a6a3a','#6a4a22'],
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.1*u,hx:lp(8,6,u),hy:lp(-22,-56,u),ang:-1.57,h2x:-8,h2y:-22};
  if(s==='attack')return{lean:.3*u,drop:3*u,spread:4,hx:lp(6,26,u),hy:lp(-56,-34,u),ang:lp(-1.57,0,u),h2x:lp(-8,-12,u),h2y:-26,x:4*u};
  if(s==='impact')return{lean:-.25,drop:4,spread:6,hx:20,hy:-30,ang:0,h2x:10,h2y:-30,x:-3};
  return EK.defPose(s,k,t,w)},
 prop:(c,P)=>{const s=P.s,k=P.k;c.save();c.rotate(-P.ang);const A=P.ang;if(s==='wind'){const sp2=P.t*14;c.beginPath();c.ellipse(Math.cos(sp2)*10,-14+Math.sin(sp2)*3,16,5,0,0,TAU);c.strokeStyle='#c8a050';c.lineWidth=2;c.stroke();c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(sp2)*10,-14);c.stroke()}
  else if(s==='attack'||s==='impact'){const L=s==='impact'?70:12+70*sm(k);c.beginPath();c.moveTo(0,0);c.lineTo(L,-2);c.strokeStyle='#c8a050';c.lineWidth=2;c.stroke();c.beginPath();c.ellipse(L+6,-2,8,12,0,0,TAU);c.stroke()}
  else{c.beginPath();c.arc(4,10,8,0,TAU);c.strokeStyle='#c8a050';c.lineWidth=2;c.stroke()}c.restore()}};
 person(c,t,w,o,sp)};
/* Crop Sprayer: tank on the back with a hose to the wand; spray cloud on the attack; sprayed pink when defeated */
G.sprayer=(c,t,w,a,o={})=>{const dying=o.s==='die';const sp={body:dying?'#ee82c8':'#e8e8e0',trim:dying?'#ee82c8':'#2a9a3a',pants:dying?'#ee82c8':'#e8e8e0',skin:dying?'#f0a0c8':'#c98a5c',hat:['visor','#2a2a2a','#2a9a3a'],
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.12*u,hx:lp(10,12,u),hy:lp(-24,-30,u),ang:lp(.4,-.5,u),h2x:-6,h2y:-24,spread:2*u};
  if(s==='attack')return{lean:.18*u,drop:3*u,spread:4,hx:lp(12,22,u),hy:-30,ang:lp(-.5,0,u),h2x:-6,h2y:-24,x:3*u};
  if(s==='impact')return{lean:.12,drop:3,spread:4,hx:22,hy:-30,ang:0,h2x:-6,h2y:-24,x:3};
  return EK.defPose(s,k,t,w)},
 diePose:k=>{const u=sm(Math.min(1,k*1.5));return{rot:-1.4*u,x:-18*u,hx:10,hy:-14,h2x:-8,h2y:-16,ang:.6}},
 dieFront:(c,t,k)=>puffs(c,0,-10,k,10,50,'#f0a0d8'),
 back:(c,P)=>{rr(c,-10,-6,12,26,4,'#2a9a3a');rr(c,-8,-9,8,4,2,'#6a6f76');rr(c,-6,-2,6,3,1,'#fff')},
 prop:(c,P)=>{c.save();c.rotate(-P.ang);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-20,16,-P.hx-12,-34-P.hy);c.strokeStyle='#4a4a52';c.lineWidth=1.8;c.stroke();c.restore();rr(c,-4,-2,10,4,1.6,'#4a4a52');rr(c,6,-1.4,18,2.8,1,'#6a6f76');ell(c,25,0,3,3,'#9a9aa2');
  if(P.s==='attack'||P.s==='impact'||(P.s==='wind'&&P.k>.6))for(let i=0;i<7;i++){const ph=(P.t*2.4+i/7)%1;ell(c,28+ph*44,(H(i)-.5)*12*ph,3+ph*8,3+ph*7,'rgba(210,100,190,'+(.55-ph*.4)+')')}}};
 person(c,t,w,o,sp)};
/* Agribusiness Boss (mini): points at the sky for the silo (wind), jabs down (attack); slides off the grain when defeated */
G.agriboss=(c,t,w,a,o={})=>{const sp={body:'#3a5a3a',trim:'#e8c050',pants:'#3a3a42',skin:'#e0a77c',hat:['fedora','#3a3a42','#e8c050'],bulk:1.25,scale:1.4,
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.2*u,hx:lp(8,8,u),hy:lp(-24,-68,u),ang:-1.3,h2x:-8,h2y:-24,x:-3*u};
  if(s==='attack')return{lean:lp(-.2,.34,u),drop:5*u,spread:5,hx:lp(8,26,u),hy:lp(-68,-28,u),ang:lp(-1.3,.8,u),h2x:lp(-8,4,u),h2y:-26,x:lp(-3,7,u)};
  if(s==='impact')return{lean:.34,drop:5,spread:5,hx:26,hy:-28,ang:.8,h2x:4,h2y:-26,x:7};
  return{hx:9,hy:-24+Math.sin(t*(w?8:3))*1.2,ang:.5}},
 diePose:k=>{const u=sm(Math.min(1,k*1.4));return{rot:-1.0*u,x:-40*u,y:-6*u,hx:10,hy:-14,h2x:-8,h2y:-20,ang:.5,rest:false}},
 dieBack:(c,t,k)=>{const u=sm(k);grain(c,-110,-4,16+34*(1-u),GR)},
 dieFront:(c,t,k)=>{for(let i=0;i<10;i++){const ph=(k*1.2+i/10)%1;ell(c,-60+(H(i)-.5)*100,-40-ph*50,2.4,1.2,GR2)}},
 prop:(c,P)=>{rr(c,-2,-2,26,4,1.6,'#2a2a2a');rr(c,20,-4,6,8,1,'#e8c050')}};
 person(c,t,w,o,sp)};
/* Grain Baron (final): wheat staff, raised and slammed; buried in a flood of grain when defeated */
G.baron=(c,t,w,a,o={})=>{const sp={body:'#e8d8a0',trim:'#2a9a3a',pants:'#6a5a3a',skin:'#e8b890',hat:['top','#2a2a2a','#e8c050'],bulk:1.35,scale:1.6,
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.26*u,hx:lp(8,8,u),hy:lp(-24,-70,u),h2x:-4,h2y:lp(-26,-68,u),ang:lp(-.6,-1.5,u),x:-4*u,spread:3*u};
  if(s==='attack')return{lean:lp(-.26,.4,u),drop:7*u,spread:6,hx:lp(8,28,u),hy:lp(-70,-26,u),h2x:lp(-4,14,u),h2y:lp(-68,-26,u),ang:lp(-1.5,1.3,u),x:lp(-4,9,u)};
  if(s==='impact')return{lean:.4,drop:7,spread:6,hx:28,hy:-26,h2x:14,h2y:-26,ang:1.3,x:9};
  return{hx:9,hy:-26+Math.sin(t*(w?8:3))*1.2,ang:-1.1}},
 diePose:k=>{const u=sm(Math.min(1,k*1.4));return{rot:-.4*u,drop:12*u,spread:10*u,y:6*u,hx:8,hy:-20,h2x:-8,h2y:-20,ang:.8,prop:false}},
 dieFront:(c,t,k)=>{const u=sm(k);grain(c,-130,150,10+62*u,GR);for(let i=0;i<20;i++){const ph=(k*1.4+i/20)%1;ell(c,-110+H(i)*250,-120+ph*100,3,1.6,GR2)}},
 prop:(c,P)=>{rr(c,-6,-1.6,40,3.2,1.4,'#6a4a2a');ell(c,38,0,7,5,'#e8c050');for(let i=0;i<3;i++)ell(c,34+i*3,-5+i*5-2,3,1.4,GR)}};
 person(c,t,w,o,sp)};

return G})();

/* World 19 (Harbour / Fishing) enemies. Needs ekit.js first. E19.<enemy>(c,t,w,a,{s,k}); see HANDOFF.md
   v2 (2026-12-24): tools held in the hand, tank on the back, one body in defeat, own poses, quake pose. */
const E19=(()=>{const {PI,TAU,sm,cl,H,poly,puffs,person,arm,ring,line,poise,shadow,wheel}=EK;const G={ring,line,poise,shadow,shock:EK.shock,cracks:EK.cracks};
const lp=(a,b,u)=>a+(b-a)*u;
const WAT='#4a9ac8',WAT2='#bfe4f4';
const splash=(c,x,y,k,n=10,sp=40)=>{for(let i=0;i<n;i++){const an=-PI*(.15+.7*H(i)),d=sp*k*(.5+H(i+3)*.5),px=x+Math.cos(an)*d,py=y+Math.sin(an)*d+k*k*40;ell(c,px,py,3*(1-k*.5),3*(1-k*.5),i%2?WAT2:WAT)}};
/* Harpooner */
G.rope=(c,t,k,len=200)=>{c.save();c.translate(0,-28);c.beginPath();for(let i=0;i<=20;i++){const u=i/20;c.lineTo(u*len*sm(k),Math.sin(u*PI)*6*(1-k)+Math.sin(u*14+t*10)*1.2*(1-k))}c.strokeStyle='#c8a870';c.lineWidth=2.2;c.stroke();poly(c,[[len*sm(k),-5],[len*sm(k)+14,0],[len*sm(k),5]],'#c8ccd4');c.restore()};
/* Spear Diver */
G.bubbles=(c,t,k)=>{for(let i=0;i<7;i++){const ph=(k*1.2+i/7)%1;c.beginPath();c.arc((H(i)-.5)*30,-ph*70,3+H(i+2)*3,0,TAU);c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=1.4;c.stroke()}};
G.surface=(c,t,k)=>{ell(c,0,0,10+40*k,3+8*k,'rgba(74,154,200,'+(.7-.4*k)+')');splash(c,0,0,k,14,60);c.beginPath();c.ellipse(0,0,14+60*k,4+12*k,0,0,TAU);c.strokeStyle='rgba(255,255,255,'+(.9-.7*k)+')';c.lineWidth=2;c.stroke()};
/* Trawler Mate */
G.net=(c,t,k,r=60,y=-20)=>{c.save();c.translate(0,y);c.globalAlpha=.8;c.strokeStyle='#6a6a62';c.lineWidth=1.4;const n=6;for(let i=-n;i<=n;i++){c.beginPath();c.moveTo(i*r/n,-r*.5*k);c.lineTo(i*r/n*.8,r*.5*k);c.stroke()}for(let j=-3;j<=3;j++){c.beginPath();c.moveTo(-r,j*r*.16*k);c.lineTo(r,j*r*.16*k);c.stroke()}c.restore()};
G.sweep=(c,t,k,len=260)=>{c.save();const x=len*sm(k);c.translate(x,0);for(let i=0;i<9;i++){c.beginPath();c.moveTo(-70,-16-i*8);c.quadraticCurveTo(-30,-26-i*8,-10,-8-i*8);c.strokeStyle='rgba(106,106,98,.8)';c.lineWidth=1.4;c.stroke()}for(let i=0;i<7;i++){c.beginPath();c.moveTo(-70+i*10,-6);c.lineTo(-70+i*10,-80);c.stroke()}c.restore()};
/* Fleet Admiral (mini) */
G.cannonShadow=(c,k)=>{c.save();c.globalAlpha=.25+.45*sm(k);const r=8+22*sm(k);ell(c,0,0,r,r*.3,'#1a1a1a');c.restore()};
G.cannonball=(c,t,k)=>{ell(c,0,-300*(1-k*k),14,14,'#2a2a2a');ell(c,-4,-304*(1-k*k)-3,5,4,'#5a5a62')};
/* Trawler King (final) */
G.depth=(c,t,age,r=150)=>{const a=sm(cl(age));c.save();for(let i=0;i<3;i++){const rr_=r*cl(a*1.2-i*.2);if(rr_<=0)continue;c.beginPath();c.ellipse(0,0,rr_,rr_*.26,0,0,TAU);c.strokeStyle='rgba(255,255,255,'+(.9-i*.25)*(1-a*.5)+')';c.lineWidth=4-i;c.stroke()}c.restore();splash(c,0,0,a,12,r*.6)};



const spear=(c,L=60)=>{rr(c,-16,-1.2,L,2.4,1,'#8a6a3a');poly(c,[[L-16,-4.4],[L-4,0],[L-16,4.4]],'#c8ccd4')};
/* Harpooner: carries the harpoon on the shoulder, draws back (wind), thrusts and fires (attack), braces on the rope (impact), winched back when defeated */
G.harpooner=(c,t,w,a,o={})=>{const sp={body:'#e8c030',trim:'#2a4a6a',pants:'#2a4a6a',skin:'#c98a5c',hat:['beanie','#2a4a6a','#e8e8e0'],bulk:1.15,
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.16*u,hx:lp(4,-4,u),hy:lp(-34,-32,u),ang:lp(-.7,.12,u),h2x:lp(-6,10,u),h2y:lp(-30,-31,u),x:-3*u,spread:3*u};
  if(s==='attack')return{lean:lp(-.16,.3,u),drop:3*u,spread:5,hx:lp(-4,16,u),hy:-32,ang:lp(.12,0,u),h2x:lp(10,26,u),h2y:-32,x:lp(-3,5,u)};
  if(s==='impact')return{lean:-.32,drop:5,spread:7,hx:14,hy:-32,ang:0,h2x:24,h2y:-32,x:-4};
  if(s==='hit')return{rot:-.2*Math.sin(k*PI),hx:4,hy:-34,ang:-.7};
  return{hx:4,hy:-34+Math.sin(t*(w?8:3))*1.2,ang:-.7,h2x:-6,h2y:-30}},
 diePose:k=>{const u=sm(Math.min(1,k*1.5));return{rot:-1.35*u,x:-40*u,hx:8,hy:-26,h2x:20,h2y:-28,ang:0}},
 dieBack:(c,t,k)=>{const u=sm(Math.min(1,k*1.5));c.strokeStyle='#c8a870';c.lineWidth=2;c.beginPath();c.moveTo(-40*u,-14);c.lineTo(80,-14);c.stroke();for(let i=0;i<5;i++)ell(c,-16-i*10-56*u*.3,-1+i*.4,2.6,1.2,'rgba(200,170,120,.5)')},
 prop:(c,P)=>spear(c,P.s==='attack'&&P.k>.5||P.s==='impact'?50:62)};
 person(c,t,w,o,sp)};
/* Spear Diver: tank on the back, spear in the hand; floats up like a cork when defeated */
G.diver=(c,t,w,a,o={})=>{const sp={body:'#2a3a4a',trim:'#e8602a',pants:'#2a3a4a',skin:'#d9a27a',shoe:'#e8602a',hat:['visor','#2a3a4a','#7ac8e8'],
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.12*u,drop:6*u,spread:5*u,hx:lp(8,-2,u),hy:lp(-26,-30,u),ang:lp(-.7,.1,u),h2x:-6,h2y:-24};
  if(s==='attack')return{lean:lp(-.12,.34,u),drop:3,spread:6,hx:lp(-2,22,u),hy:-30,ang:0,h2x:lp(-6,8,u),h2y:-26,x:lp(0,6,u)};
  if(s==='impact')return{lean:.3,drop:3,spread:6,hx:22,hy:-30,ang:0,h2x:8,h2y:-26,x:6};
  return{hx:8,hy:-26+Math.sin(t*(w?8:3))*1.2,ang:-.7}},
 diePose:k=>{const u=sm(Math.min(1,k*1.4));return{rot:-1.57*u,y:-4-Math.sin(Math.min(1,k*1.4)*PI)*18+6*u,x:-6*u,rest:false,hx:10,hy:-20,h2x:-8,h2y:-22,ang:.4}},
 dieBack:(c,t,k)=>{ell(c,-4,2,30+16*sm(k),5,WAT);ell(c,-4,1,22+10*sm(k),3,WAT2);if(k<.6)splash(c,-4,0,k/.6,12,46)},
 dieFront:(c,t,k)=>{c.save();c.globalAlpha=.55;ell(c,-4,-3,36,7,WAT);c.restore()},
 back:(c,P)=>{rr(c,-9,-4,9,22,3,'#e8602a');rr(c,-6,-7,5,4,1.4,'#2a3a4a')},
 prop:(c,P)=>spear(c,44)};
 person(c,t,w,o,sp);if(o.s==='wind'){c.save();for(let i=0;i<5;i++){const ph=(t*2+i/5)%1;c.beginPath();c.arc(-6+(H(i)-.5)*10,-46-ph*30,2+ph*2,0,TAU);c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=1;c.stroke()}c.restore()}};
/* Trawler Mate: net in both hands; swings it overhead (wind), flings it forward (attack); tangled when defeated */
const netProp=(c,sz,col='#6a6a62')=>{c.strokeStyle=col;c.lineWidth=1.3;rr(c,0,-sz/2,2.4,sz,1,'#8a6a3a');for(let i=0;i<5;i++){c.beginPath();c.moveTo(2,-sz/2+i*sz/4);c.lineTo(sz,-sz/2+i*sz/4);c.stroke()}for(let i=0;i<5;i++){c.beginPath();c.moveTo(2+i*(sz-2)/4,-sz/2);c.lineTo(2+i*(sz-2)/4,sz/2);c.stroke()}};
G.mate=(c,t,w,a,o={})=>{const sp={body:'#e8e8e0',trim:'#2a5a8a',pants:'#e87a1a',skin:'#c98a5c',shoe:'#3a3a3a',hat:['captain','#e8e8e0','#2a5a8a'],bulk:1.1,
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.16*u,hx:lp(8,8,u),hy:lp(-26,-58,u),h2x:lp(-6,-6,u),h2y:lp(-26,-56,u),ang:lp(0,-1.2,u),x:-3*u};
  if(s==='attack')return{lean:lp(-.16,.36,u),drop:3*u,spread:5,hx:lp(8,26,u),hy:lp(-58,-30,u),h2x:lp(-6,12,u),h2y:lp(-56,-30,u),ang:lp(-1.2,.1,u),x:lp(-3,6,u)};
  if(s==='impact')return{lean:.3,drop:3,spread:5,hx:26,hy:-30,h2x:12,h2y:-30,ang:.1,x:6};
  return{hx:8,hy:-24+Math.sin(t*(w?8:3))*1.2,ang:-.3,h2x:-4,h2y:-24}},
 diePose:k=>{const u=sm(Math.min(1,k*1.5));return{rot:-1.3*u,x:6*u,hx:10,hy:-16,h2x:-8,h2y:-18,ang:.6,prop:false}},
 dieFront:(c,t,k)=>{const u=sm(k);c.save();c.translate(8,-8);c.globalAlpha=.85;netProp(c,0);const n=7;c.strokeStyle='#6a6a62';c.lineWidth=1.4;for(let i=-n;i<=n;i++){c.beginPath();c.moveTo(i*5,-26*u);c.lineTo(i*4.6,8);c.stroke()}for(let j=-3;j<=3;j++){c.beginPath();c.moveTo(-36,j*6-4);c.lineTo(36,j*6-4);c.stroke()}c.restore()},
 prop:(c,P)=>{c.save();c.translate(0,0);netProp(c,P.s==='attack'&&P.k>.5?26:20);c.restore()}};
 person(c,t,w,o,sp)};
/* Fleet Admiral (mini): cutlass held in the hand; points the fleet's guns (attack); rides a cannonball when defeated */
G.admiral=(c,t,w,a,o={})=>{const sp={body:'#1a2a5a',trim:'#e8c030',pants:'#e8e8e0',skin:'#e0a77c',hat:['captain','#f4f4ee','#e8c030'],bulk:1.2,scale:1.4,
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.16*u,hx:lp(8,8,u),hy:lp(-26,-66,u),ang:lp(-.6,-1.4,u),h2x:-8,h2y:-26,x:-2*u};
  if(s==='attack')return{lean:lp(-.16,.3,u),drop:3*u,spread:5,hx:lp(8,26,u),hy:lp(-66,-38,u),ang:lp(-1.4,.1,u),h2x:-8,h2y:-26,x:lp(-2,5,u)};
  if(s==='impact')return{lean:.3,drop:3,spread:5,hx:26,hy:-38,ang:.1,h2x:-8,h2y:-26,x:5};
  return{hx:9,hy:-24+Math.sin(t*(w?8:3))*1.2,ang:.6}},
 diePose:k=>{const u=sm(Math.min(1,k*1.3));return{x:80*u,y:-24-Math.sin(u*PI)*22,rot:.35*u,rest:false,hx:10,hy:-34,h2x:-4,h2y:-34,spread:6,drop:6,ang:.6}},
 dieBack:(c,t,k)=>{const u=sm(Math.min(1,k*1.3)),bx=80*u,by=-6-Math.sin(u*PI)*22;for(let i=0;i<4;i++)ell(c,bx-i*14-14,by+(H(i)-.5)*8,6-i,6-i,'rgba(180,180,190,.6)');ell(c,bx,by,19,19,'#2a2a2a');ell(c,bx-5,by-7,6,5,'#5a5a62')},
 prop:(c,P)=>{rr(c,-3,-1.6,10,3.2,1,'#c8a020');rr(c,-2,-6,3,12,1,'#c8a020');rr(c,7,-1.4,30,2.8,1,'#d8dce4');poly(c,[[37,-1.4],[44,1.4],[37,1.4]],'#d8dce4')}};
 person(c,t,w,o,sp)};
/* Trawler King (final): trident, raised and slammed; his ship tips over behind him when defeated */
G.king=(c,t,w,a,o={})=>{const sp={body:'#e8a020',trim:'#2a2a2a',pants:'#2a4a6a',skin:'#e8b890',shoe:'#2a2a2a',hat:['captain','#2a2a2a','#e8c030'],bulk:1.4,scale:1.6,
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.28*u,hx:lp(8,8,u),hy:lp(-24,-70,u),h2x:-4,h2y:lp(-26,-68,u),ang:lp(-1.1,-1.5,u),x:-4*u,spread:3*u};
  if(s==='attack')return{lean:lp(-.28,.4,u),drop:7*u,spread:6,hx:lp(8,28,u),hy:lp(-70,-26,u),h2x:lp(-4,14,u),h2y:lp(-68,-26,u),ang:lp(-1.5,1.3,u),x:lp(-4,9,u)};
  if(s==='impact')return{lean:.4,drop:7,spread:6,hx:28,hy:-26,h2x:14,h2y:-26,ang:1.3,x:9};
  return{hx:9,hy:-26+Math.sin(t*(w?8:3))*1.2,ang:-1.1}},
 diePose:k=>{const u=sm(Math.min(1,k*1.4));return{rot:.45*u,x:-70*u,y:10*u,hx:10,hy:-40,h2x:-8,h2y:-40,ang:-.4,spread:8*u,rest:false}},
 dieBack:(c,t,k)=>{const u=sm(k);c.save();c.translate(120,16);c.rotate(.55*u);c.translate(-120,-16);c.save();c.translate(0,18*u);rr(c,-30,-6,260,26,10,'#8a2a22');rr(c,-30,-10,260,6,2,'#e8e8e0');rr(c,110,-46,50,36,3,'#e8e8e0');rr(c,118,-38,10,10,2,'#7ac8e8');rr(c,134,-38,10,10,2,'#7ac8e8');c.restore();c.restore();ell(c,120,22,160,10,WAT);if(k>.3)splash(c,10,10,(k-.3)/.7,14,60)},
 prop:(c,P)=>{rr(c,-10,-1.8,56,3.6,1.4,'#6a4a2a');poly(c,[[44,-12],[56,0],[44,12],[48,0]],'#c8ccd4');poly(c,[[44,-12],[52,-12],[50,-4]],'#c8ccd4');poly(c,[[44,12],[52,12],[50,4]],'#c8ccd4')}};
 person(c,t,w,o,sp)};

return G})();

/* World 20 (Demolition / Downtown) enemies. Needs ekit.js first. E20.<enemy>(c,t,w,a,{s,k}); see HANDOFF.md
   v2 (2026-12-24): tools held in the hand, one body in defeat, own poses, quake pose for the big ones. */
const E20=(()=>{const {PI,TAU,sm,cl,H,poly,puffs,person,arm,ring,line,poise,shadow,wheel}=EK;const G={ring,line,poise,shadow,shock:EK.shock,cracks:EK.cracks};
const lp=(a,b,u)=>a+(b-a)*u;
const paper=(c,x,y,r,col='#fff')=>{c.save();c.translate(x,y);c.rotate(r);rr(c,-5,-3.4,10,7,1,col);c.fillStyle='#9aa0a8';c.fillRect(-3.4,-1.6,6.8,.9);c.fillRect(-3.4,.6,5,.9);c.restore()};
G.ball=(c,t,k,len=120)=>{c.save();c.translate(0,-80);c.rotate(-1+k*2);c.strokeStyle='#6a6f76';c.lineWidth=3;c.beginPath();c.moveTo(0,0);c.lineTo(0,len);c.stroke();ell(c,0,len+14,15,15,'#3a3a42');ell(c,-5,len+9,5,4,'#6a6a72');c.restore()};
/* Demolition Crew */
G.dynamite=(c,t,k)=>{c.save();rr(c,-3,-16,6,16,2,'#c82a2a');rr(c,-1,-20,3,5,0,'#5a5a5a');ell(c,0,-23,2.6+Math.sin(t*30)*1,2.6,'#ffe060');c.restore()};
G.blast=(c,k)=>{const a=cl(k);if(a>=1)return;c.save();c.globalAlpha=1-a;ell(c,0,-20,20+60*a,16+44*a,'#ff9a30');ell(c,0,-20,12+36*a,10+26*a,'#ffe060');c.restore();puffs(c,0,-14,a,12,70,'#6a6a72')};
/* Office Intern (swarm, weak) */
G.splash=(c,k)=>{const a=cl(k);c.save();c.globalAlpha=1-a*.6;for(let i=0;i<9;i++){const an=-PI*(.1+.8*H(i)),d=50*a*(.5+H(i+3)*.5);ell(c,Math.cos(an)*d,Math.sin(an)*d+a*a*30-10,3.4,3.4,'#6a4a2a')}c.restore()};
G.papers=(c,t,age,n=14)=>{for(let i=0;i<n;i++){const ph=(age*1.2+H(i))%1;paper(c,(H(i+4)-.5)*110,-130+ph*130,t*3+i*2+ph*4)}};
/* Executive */
G.slip=(c,t,k)=>{c.save();c.rotate(Math.sin(t*10)*.2);rr(c,-9,-6,18,12,1.4,'#f090b8');c.fillStyle='#a8406a';c.fillRect(-6,-3,12,1.2);c.fillRect(-6,0,8,1.2);c.restore()};
/* Chairman (final) */
G.memo=(c,t,age,n=18)=>{for(let i=0;i<n;i++){const ph=cl(age*1.2-H(i)*.2);paper(c,-320+ph*640*(.6+H(i)*.4),-110+Math.sin(ph*PI*2+i)*40-H(i+2)*60,ph*12+i,i%3?'#fff':'#f090b8')}};
G.penthouse=(c,t,age)=>{const f=cl(age);const y=-480*(1-f*f);c.save();c.translate(0,y);rr(c,-44,-70,88,70,4,'#8a9aaa');for(let i=0;i<3;i++)for(let j=0;j<2;j++)rr(c,-34+i*24,-60+j*30,16,20,2,'#cfe6f2');rr(c,-50,-78,100,10,2,'#3a3a46');rr(c,-10,-100,20,22,2,'#e8c030');c.restore();if(age>=1){const a=cl((age-1)/.4);puffs(c,0,-4,a,14,150,'#c8c0b0');for(let i=0;i<10;i++)paper(c,(H(i)-.5)*160*a,-Math.sin(a*PI)*50*H(i+2),i*2+a*6)}};
G.penthouseShadow=(c,k)=>{c.save();c.globalAlpha=.15+.45*sm(k);const r=20+70*sm(k);ell(c,0,0,r,r*.22,'#1a1a1a');c.restore()};
G.horde=(c,t,age)=>{for(let i=0;i<4;i++){c.save();c.translate(-300+age*500-i*60,0);G.intern(c,t+i*.3,1,0,{s:'move'});c.restore()}};



/* Wrecking Ball Operator (big): swings the ball on a pole and chain; the ball drops on his foot when defeated */
G.wrecker=(c,t,w,a,o={})=>{const sp={body:'#e8c020',trim:'#e87a1a',pants:'#3a4a5a',skin:'#c98a5c',hat:['hard','#e8c020','#c89a10'],bulk:1.25,scale:1.1,
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.2*u,hx:lp(8,6,u),hy:lp(-24,-40,u),ang:lp(-1.1,-.9,u),h2x:-2,h2y:lp(-28,-36,u),x:-4*u,spread:3*u,sw:-1.0*u};
  if(s==='attack')return{lean:lp(-.2,.34,u),drop:5*u,spread:6,hx:lp(6,20,u),hy:lp(-40,-30,u),ang:lp(-.9,-1.1,u),h2x:lp(-2,8,u),h2y:-32,x:lp(-4,6,u),sw:lp(-1.0,.9,u)};
  if(s==='impact')return{lean:.3,drop:5,spread:6,hx:20,hy:-30,ang:-1.1,h2x:8,h2y:-32,x:6,sw:.9};
  return{hx:9,hy:-26+Math.sin(t*(w?8:3))*1.2,ang:-1.1,h2x:-2,h2y:-30,sw:Math.sin(t*2)*.25}},
 diePose:k=>{const u=sm(Math.min(1,k*1.5));return{lean:.3*u,drop:4*u,y:-Math.abs(Math.sin(k*PI*3))*10*(1-u),rot:0,hx:8,hy:-14,h2x:-8,h2y:-18,ang:.6,htilt:.35*u,rest:false,prop:false}},
 dieFront:(c,t,k)=>{const u=cl(k*1.4);const y=u<1?-110*(1-u*u):-Math.abs(Math.sin((k-.7)*9))*8*Math.max(0,1-k);ell(c,16,y-13,13,13,'#3a3a42');ell(c,12,y-17,4,3,'#6a6a72');if(u>=1)puffs(c,16,-4,cl((k-.7)*3),8,34,'#c8c0b0')},
 prop:(c,P)=>{const ang=P.ang;rr(c,-8,-1.8,42,3.6,1.4,'#5a5f66');c.save();c.rotate(-ang);const tx=Math.cos(ang)*34,ty=Math.sin(ang)*34,sw=(P.s==='move'||P.s==='hit'||P.s==='quake')?Math.sin(P.t*2)*.25:(P.s==='wind'?-.9*sm(P.k):P.s==='attack'?-.9+1.9*sm(P.k):.9);c.translate(tx,ty);c.rotate(sw);c.strokeStyle='#6a6f76';c.lineWidth=2.2;c.beginPath();c.moveTo(0,0);c.lineTo(0,40);c.stroke();ell(c,0,53,13,13,'#3a3a42');ell(c,-4,49,4,3,'#6a6a72');c.restore()}};
 person(c,t,w,o,sp)};
/* Demolition Crew: lights a dynamite stick (wind), throws it (attack); soot pop when defeated */
G.crew=(c,t,w,a,o={})=>{const sp={body:'#e87a1a',trim:'#e8e0c0',pants:'#4a4a52',skin:'#d9a27a',hat:['hard','#ffffff','#d8d8d8'],
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.14*u,hx:lp(8,12,u),hy:lp(-24,-54,u),ang:-.4,h2x:-6,h2y:-24,spread:3*u};
  if(s==='attack')return{lean:.26*u,drop:2*u,spread:4,hx:lp(12,26,u),hy:lp(-54,-34,u),ang:lp(-.4,.4,u),h2x:-8,h2y:-24,x:3*u};
  if(s==='impact')return{lean:.16,hx:26,hy:-34,ang:.4,h2x:-8,h2y:-24,x:2};
  return EK.defPose(s,k,t,w)},
 diePose:k=>{const u=sm(Math.min(1,k*1.3));return{y:-Math.sin(Math.min(1,k*1.3)*PI)*20,rot:-1.4*u,x:-10*u,rest:u>.9,hx:8,hy:-16,h2x:-8,h2y:-18,ang:.6,prop:false}},
 dieFront:(c,t,k)=>{for(let i=0;i<16;i++){const ph=Math.min(1,k*1.5);ell(c,-4+(H(i)-.5)*66*ph,-20-H(i+2)*44*ph,4+H(i+5)*5,3+H(i+5)*3,'rgba(40,40,46,'+(.85-ph*.55)+')')}},
 prop:(c,P)=>{if(P.s==='attack'&&P.k>.45)return;rr(c,-2,-2.6,16,5.2,2,'#c82a2a');rr(c,14,-1,4,2,0,'#5a5a5a');const bl=P.s==='wind'||P.s==='attack'||P.s==='impact'?1:0;if(bl){ell(c,19,-1+Math.sin(P.t*40)*.6,2.2+Math.sin(P.t*50)*.8,2.2,'#ffe060');ell(c,19,-1,1.2,1.2,'#fff')}}};
 person(c,t,w,o,sp)};
/* Office Intern (swarm, weak): carries a coffee tray, flings it (attack), papers rain when defeated */
G.intern=(c,t,w,a,o={})=>{const sp={body:'#9ac8e8',trim:'#fff',pants:'#5a5a62',skin:'#e0a77c',scale:.85,
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.16*u,hx:lp(10,2,u),hy:lp(-26,-32,u),ang:lp(0,.3,u),h2x:-6,h2y:-24};
  if(s==='attack')return{lean:.3*u,spread:4,hx:lp(2,24,u),hy:lp(-32,-34,u),ang:lp(.3,-.5,u),h2x:-6,h2y:-24,x:4*u};
  if(s==='impact')return{lean:.2,hx:24,hy:-34,ang:-.5,h2x:-6,h2y:-24,x:4};
  return{hx:10,hy:-26+Math.sin(t*(w?8:3))*1,ang:0,h2x:-4,h2y:-24}},
 diePose:k=>{const u=sm(Math.min(1,k*1.5));return{rot:-1.4*u,x:-12*u,hx:8,hy:-16,h2x:-8,h2y:-18,ang:.6,prop:false}},
 dieFront:(c,t,k)=>{for(let i=0;i<12;i++){const ph=Math.min(1,k*1.4);paper(c,(H(i)-.5)*70*ph,-60-H(i+1)*20+ph*ph*54,ph*5+i)}},
 prop:(c,P)=>{rr(c,0,-1,20,2.4,1,'#d8d8d8');if(!(P.s==='attack'&&P.k>.4||P.s==='impact')){rr(c,6,-8,7,7,1.4,'#fff');rr(c,6,-8,7,2.4,0,'#6a4a2a')}else for(let i=0;i<6;i++)ell(c,22+(H(i))*30,-6+(H(i+3)-.5)*14,2.6,2.6,'#6a4a2a')}};
 person(c,t,w,o,sp)};
/* Executive: phone to the ear (wind), points it like a command (attack); drops the phone when defeated */
G.exec=(c,t,w,a,o={})=>{const sp={body:'#2a2a3a',trim:'#c82a2a',pants:'#2a2a3a',skin:'#e0a77c',bulk:1.05,
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.06*u,hx:lp(8,6,u),hy:lp(-24,-40,u),ang:lp(.3,-1.4,u),h2x:-6,h2y:-24};
  if(s==='attack')return{lean:.14*u,drop:2*u,spread:3,hx:lp(6,24,u),hy:lp(-40,-38,u),ang:lp(-1.4,0,u),h2x:-6,h2y:-24,x:3*u};
  if(s==='impact')return{lean:.12,hx:24,hy:-38,ang:0,h2x:-6,h2y:-24,x:3};
  return{hx:9,hy:-24+Math.sin(t*(w?8:3))*1.2,ang:.3}},
 diePose:k=>{const u=sm(Math.min(1,k*1.5));return{rot:-1.4*u,x:-14*u,hx:8,hy:-16,h2x:-8,h2y:-18,ang:.6,prop:false}},
 dieFront:(c,t,k)=>{const u=sm(Math.min(1,k*1.4));c.save();c.translate(20+u*10,-Math.sin(u*PI)*20);c.rotate(u*3);rr(c,-2,-6,5,12,1.4,'#1a1a1a');rr(c,-1,-5,3,8,.6,'#7ac8e8');c.restore();rr(c,-24,-8,12,8,2,'#6a4a2a');for(let i=0;i<6;i++){const ph=Math.min(1,k*1.4);paper(c,-8+(H(i)-.5)*50*ph,-30-ph*30+ph*ph*40,ph*4+i)}},
 prop:(c,P)=>{rr(c,-2,-6,5,12,1.4,'#1a1a1a');rr(c,-1,-5,3,8,.6,'#7ac8e8')}};
 person(c,t,w,o,sp);const s=o.s;if(s==='wind'||s==='attack'){c.save();for(let i=0;i<3;i++){c.beginPath();c.arc(12,-48,8+i*6+(((o.k||0)*4)%1)*4,-1.1,.2);c.strokeStyle='rgba(200,40,40,'+(.7-i*.2)+')';c.lineWidth=1.6;c.stroke()}c.restore()}};
/* Executive's guard: earpiece and baton; swings the baton (attack) */
G.guard=(c,t,w,a,o={})=>{const sp={body:'#1a1a1a',trim:'#e8e8e8',pants:'#1a1a1a',skin:'#c98a5c',hat:['cap','#1a1a1a','#e8e8e8'],bulk:1.1,
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.12*u,hx:lp(8,8,u),hy:lp(-24,-58,u),ang:lp(.4,-1.2,u),h2x:-6,h2y:-24,x:-2*u};
  if(s==='attack')return{lean:lp(-.12,.34,u),drop:3*u,spread:5,hx:lp(8,24,u),hy:lp(-58,-24,u),ang:lp(-1.2,1.0,u),h2x:-6,h2y:-24,x:lp(-2,5,u)};
  if(s==='impact')return{lean:.3,drop:3,spread:5,hx:24,hy:-24,ang:1.0,h2x:-6,h2y:-24,x:5};
  return{hx:9,hy:-24+Math.sin(t*(w?8:3))*1.2,ang:.5,h2x:-4,h2y:-24}},
 prop:(c,P)=>{rr(c,-3,-1.8,26,3.6,1.6,'#2a2a2a');rr(c,-3,-1.8,7,3.6,1,'#6a6a72')}};
 person(c,t,w,o,sp)};
/* Vice President (mini): flicks pink slips out of the briefcase (wind), throws them (attack); shreds himself when defeated */
G.vp=(c,t,w,a,o={})=>{const sp={body:'#4a4a62',trim:'#e8c030',pants:'#4a4a62',skin:'#e8b890',bulk:1.2,scale:1.4,
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.16*u,hx:lp(8,14,u),hy:lp(-24,-40,u),ang:lp(.3,-.6,u),h2x:-6,h2y:lp(-26,-44,u),x:-2*u};
  if(s==='attack')return{lean:.28*u,drop:3*u,spread:5,hx:lp(14,26,u),hy:lp(-40,-34,u),ang:lp(-.6,.2,u),h2x:lp(-6,12,u),h2y:lp(-44,-36,u),x:4*u};
  if(s==='impact')return{lean:.26,drop:3,spread:5,hx:26,hy:-34,ang:.2,h2x:12,h2y:-36,x:4};
  return{hx:9,hy:-24+Math.sin(t*(w?8:3))*1.2,ang:.3}},
 diePose:k=>{const u=sm(Math.min(1,k*1.4));return{rot:-1.3*u,x:-12*u,hx:8,hy:-16,h2x:-8,h2y:-18,ang:.6,prop:false}},
 dieFront:(c,t,k)=>{for(let i=0;i<34;i++){const ph=Math.min(1,k*1.5);rr(c,(H(i)-.5)*90*ph-6,-8-H(i+3)*80*ph+ph*ph*40,3,10+H(i)*6,0,i%3?'#e8e8e0':'#9aa0a8')}},
 prop:(c,P)=>{rr(c,-3,-4,20,14,2,'#2a2a2a');rr(c,4,-7,5,3,1,'#e8c030');if(P.s==='wind'||P.s==='attack'&&P.k<.5)for(let i=0;i<3;i++){c.save();c.translate(12+i*5,-14-sm(P.k)*10-i*4);c.rotate(.3*i+P.t*2);rr(c,-6,-4,12,8,1,'#f090b8');c.restore()}}};
 person(c,t,w,o,sp)};
G.slip=(c,t,k)=>{c.save();c.rotate(Math.sin(t*10)*.2);rr(c,-9,-6,18,12,1.4,'#f090b8');c.fillStyle='#a8406a';c.fillRect(-6,-3,12,1.2);c.fillRect(-6,0,8,1.2);c.restore()};
/* Chairman (final): gold cane raised and slammed; the penthouse tips over behind him when defeated */
G.chairman=(c,t,w,a,o={})=>{const sp={body:'#1a1a2a',trim:'#e8c030',pants:'#1a1a2a',skin:'#e8b890',hat:['top','#1a1a2a','#e8c030'],bulk:1.45,scale:1.7,
 pose:(s,k,t,w)=>{const u=sm(k);
  if(s==='wind')return{lean:-.26*u,hx:lp(8,8,u),hy:lp(-24,-70,u),h2x:-4,h2y:lp(-26,-68,u),ang:lp(-.9,-1.5,u),x:-4*u,spread:3*u};
  if(s==='attack')return{lean:lp(-.26,.4,u),drop:7*u,spread:6,hx:lp(8,28,u),hy:lp(-70,-26,u),h2x:lp(-4,14,u),h2y:lp(-68,-26,u),ang:lp(-1.5,1.3,u),x:lp(-4,9,u)};
  if(s==='impact')return{lean:.4,drop:7,spread:6,hx:28,hy:-26,h2x:14,h2y:-26,ang:1.3,x:9};
  return{hx:9,hy:-26+Math.sin(t*(w?8:3))*1.2,ang:-.9}},
 diePose:k=>{const u=sm(Math.min(1,k*1.4));return{rot:-.7*u,x:-24*u,y:8*u,drop:8*u,spread:8*u,hx:8,hy:-20,h2x:-8,h2y:-22,ang:.8,prop:false,rest:false}},
 dieBack:(c,t,k)=>{const u=sm(k);c.save();c.translate(-40,0);c.translate(60,0);c.rotate(-.55*u);c.translate(-60,0);rr(c,-40,-110,160,110,3,'#8a9aaa');for(let i=0;i<4;i++)for(let j=0;j<3;j++)rr(c,-30+i*36,-100+j*32,22,20,2,'#cfe6f2');rr(c,-48,-118,176,10,2,'#3a3a46');c.restore();puffs(c,-20,-6,u,14,160,'#c8c0b0')},
 dieFront:(c,t,k)=>{for(let i=0;i<18;i++){const ph=Math.min(1,k*1.5);paper(c,-90+H(i)*140,-130+ph*ph*110*(1+H(i+3)*.4),ph*5+i)}},
 prop:(c,P)=>{rr(c,-6,-1.8,48,3.6,1.4,'#e8c030');ell(c,44,0,6,6,'#e8c030');ell(c,44,0,3,3,'#c82a2a')}};
 person(c,t,w,o,sp)};

return G})();


