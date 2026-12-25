/*§§ =========================================================================
   63. Rules of the Tidewalker and Hollow Redwood    (src/js/63-secrets13-14.js)
   SEC13 numbers and their tick/draw functions (twTick, hrTick...).
   ========================================================================= §§*/
/* ---------- Secrets of Gardens 13 and 14: Tidewalker and Hollow Redwood. All numbers are here (owner may still change them). ---------- */
const SEC13={
 tw:{every:10,band:700,speed:240,hurt:5,boss:1.5,fin:.75,min:500,capAtk:12,heal:4,
     team:{every:20,hurt:4,boss:1,heal:3},field:{every:12,hurt:8,boss:2,heal:6,bigEvery:3,bigHurt:14,bigHeal:12},cap:25,
     surge:{every:30,first:15,hurt:18,boss:3,heal:15,water:60}},
 hr:{every:6,range:600,dmgMul:3.5,burn:5,burnD:[6,.03],burnBossD:.01,
     team:{pct:40,boss:15,gap:2},field:{r:400,mul:2.5,gap:1.0,cap:12,capBoss:2.5},
     volley:{every:30,first:20,n:9,mul:2}}};
let SGK=0;function sgBake(){if(!SGK){SGK=1;TWK.bake();HRK.bake()}}
function sgOpt(k,t,w,a){const u=(typeof BKU!=='undefined'&&BKU&&BKU.k===k)?BKU:null,o={p:u?(u.def.pot||0):0};if(w)o.walk=(t*.9)%1;if(a>0)o.atk=Math.max(0,Math.min(1,1-a));return o}
DRAW.tidewalker=(c,t,w,a)=>{sgBake();c.save();TWK.draw(c,t,sgOpt('tidewalker',t,w,a));c.restore()};
DRAW.hollowredwood=(c,t,w,a)=>{sgBake();c.save();HRK.draw(c,t,sgOpt('hollowredwood',t,w,a));c.restore()};
Object.assign(AMETA,{tidewalker:{hb:320,ps:.3,lc:'#2a8f9a'},hollowredwood:{hb:320,ps:.3,lc:'#8a4a30'}});Object.assign(P.tidewalker,AMETA.tidewalker);Object.assign(P.hollowredwood,AMETA.hollowredwood);
SECINFO.tidewalker={"pas": "Rising tide: every 20 s a wave rolls down the lane. Humans it passes take 4% of their max HP (1% for bosses). Plants it passes heal 3% of their max HP and are cooled if burning.", "awk": "The wave comes every 12 s: humans take 8% (2% for bosses), plants heal 6%, and every third wave is bigger: 14% and 12%.", "own": "Every 10 s its lantern sends a wave down the lane that hurts humans for 5% of their max HP and heals plants 4% and cools fires. The waves never push anyone. Flickers a lantern light at one human in reach. Takes 10% less damage. Cannot be knocked back.", "ex": "Keeping a team healed and cooled while thinning whole crowds.", "wk": "Hits weakly on its own; costs 1800 water."};POT_SEC.tidewalker=["+25% HP and Atk.", "On the field: waves every 12 s, hurting 12% and healing 9%, every third wave bigger.", "In the team: the wave hurts 6% and heals 4.5%. A glowing aura surrounds it.", "+12% HP and Atk. Waves are longer.", "+12% HP and Atk. Waves heal 5%.", "+12% HP and Atk. Waves every 8 s.", "+10% HP and Atk. In the team: waves hurt 8%, heal 6%. On the field: waves hurt up to 17.6% and heal up to 13.2%. Every 30 s a surge wave. A brilliant halo surrounds it."];SECINFO.hollowredwood={"pas": "Splinter back: when a human hits one of your plants, it takes 40% of that damage back as an ember splinter (15% for bosses).", "awk": "When a human hits a plant near the Redwood, it hurls an ember spear back for two and a half times that damage, up to 12% of the human's HP, and the human burns.", "own": "Every 6 s it throws an ember spear that pierces a line of humans and sets them burning. Slams every human in reach. Takes 15% less damage. Cannot be knocked back.", "ex": "Punishing hard hitters and big groups; guarding the middle of the team.", "wk": "Slow and costs 1900 water; humans that never touch your plants are never hit back."};POT_SEC.hollowredwood=["+25% HP and Atk.", "On the field: spears fly back for 3.75 times the damage dealt, up to 12% of a human's HP.", "In the team: splinter back deals 60% (22% for bosses). A glowing aura surrounds it.", "+12% HP and Atk. Spear every 5 s.", "+12% HP and Atk. Burns last 8 s.", "+12% HP and Atk. Spear every 4 s.", "+10% HP and Atk. In the team: splinter back deals 80% (30% for bosses). On the field: spears fly back for 5.5 times the damage dealt. Every 30 s a volley of nine spears. A brilliant halo surrounds it."];
function twC(){return B.tw||(B.tw={waves:0,hurtHits:0,hurtDmg:0,healed:0,cooled:0,surges:0,water:0})}
function hrC(){return B.hr||(B.hr={spears:0,hits:0,dmg:0,burns:0,reflect:0,volleys:0})}
function twWave(x,o){(B.tws||(B.tws=[])).push(Object.assign({x,band:SEC13.tw.band,speed:SEC13.tw.speed,hit:new Set(),life:0},o));twC().waves++}
function twHurtPct(h,pct,boss,min,cap){const f=h.def.final?.5:h.def.boss?boss/pct:1;let d=h.max*pct/100*(h.def.final?.5:h.def.boss?boss/pct:1);if(!h.def.boss&&!h.def.final){d=Math.max(min||0,d);if(cap)d=Math.min(cap,d)}return d}
function twPass(w,dt){if(w.owner){const o=DM.k,c=DM.c;DM.k=dmKey(w.owner);try{return twPass0(w,dt)}finally{DM.k=o;DM.c=c}}return twPass0(w,dt)}
function twPass0(w,dt){const x0=w.x;w.x-=w.speed*dt;w.life+=dt;const c=twC();
 for(const h of B.them){if(h.dead||h.husk||w.hit.has(h))continue;if(h.x<=x0+w.band&&h.x>=w.x){w.hit.add(h);const d=Math.min(h.max*SEC13.tw.cap/100,twHurtPct(h,w.hurt,w.boss,w.min,w.capAtk&&w.atk?w.capAtk*w.atk:0));hit(h,d,null,{noKb:1,noShield:1,quiet:1});c.hurtHits++;c.hurtDmg+=d}}
 for(const q of B.us){if(q.dead||q.husk||q.owner||q.def.comp||q===w.owner||w.healed.has(q))continue;if(q.x<=x0+w.band&&q.x>=w.x){w.healed.add(q);if(q.burn>0)c.cooled++;const a=q.max*w.heal/100;c.healed+=a;healFx(q,a)}}}
function twSrc(){const r=B.us.find(u=>!u.dead&&u.k==='tidewalker');if(r)return{u:r,x:r.x,real:1};const k=B.defs.tidewalker&&B.us.find(u=>!u.dead&&u.k==='theketapang');if(k)return{u:k,x:k.x,real:0};return null}
function twTick(dt){if(!B.us)return;const T=SEC13.tw,real=B.us.find(u=>!u.dead&&u.k==='tidewalker'),def=B.defs.tidewalker;
 if(def){const pot=spot('tidewalker');
  if(real){ // body wave
   if(real.twB===undefined){real.twB=4;real.twS=T.surge.first}
   real.twB-=dt;if(real.twB<=0){real.twB=pot>=6?8:T.every;twWave(real.x,{band:T.band*(pot>=4?1.25:1),hurt:T.hurt,boss:T.boss,heal:pot>=5?5:T.heal,min:T.min,capAtk:T.capAtk,atk:real.atk,owner:real,healed:new Set()})}
   if(pot>=7){real.twS-=dt;if(real.twS<=0){real.twS=T.surge.every;twWave(real.x,{band:T.band*1.25,hurt:T.surge.hurt,boss:T.surge.boss,heal:T.surge.heal,min:T.min,capAtk:99,atk:real.atk,owner:real,healed:new Set(),surge:1});twC().surges++;const w0=B.water;B.water=Math.min(maxW(),B.water+T.surge.water);twC().water+=B.water-w0;float(real.x,GY-200,'Tidal surge!','#58c4c0')}}}
  // passive wave (team or field)
  const S=twSrc(),fieldOn=!!S;const m=fieldOn?AAm('tidewalker'):SSm('tidewalker'),cfg=fieldOn?T.field:T.team;
  B.twP=(B.twP===undefined?cfg.every*.5:B.twP)-dt;
  if(B.twP<=0){B.twP=cfg.every;B.twN=(B.twN||0)+1;const big=fieldOn&&B.twN%T.field.bigEvery===0;const x=fieldOn?S.x:PB;
   twWave(x,{hurt:(big?cfg.bigHurt:cfg.hurt)*m,boss:cfg.boss*m,heal:(big?cfg.bigHeal:cfg.heal)*m,min:0,owner:fieldOn?S.u:null,healed:new Set(),pass:1});if(big)float(x,GY-180,'Big wave!','#58c4c0')}}
 if(B.tws){for(const w of B.tws)twPass(w,dt);B.tws=B.tws.filter(w=>w.x>EB-w.band&&w.life<60)}}
function twDraw(c,X,Y,sc){if(!B.tws)return;sgBake();for(const w of B.tws){const xa=X(w.x+w.band);c.save();c.translate(xa,Y(GY));c.scale(-sc,sc);c.globalAlpha=w.surge?1:.85;TWK.band(c,B.t,w.band,(w.life*.9)%1,'heal');TWK.band(c,B.t,w.band,(w.life*.9+.5)%1,'hurt');c.restore();
  if(w.big||w.surge){c.save();c.translate(xa,Y(GY));c.scale(-sc,sc);TWK.wave(c,B.t,1,Math.min(1,w.life*2));c.restore()}}}
function hrBurn(h,dur){if(h.dead||h.husk)return;if(h.fh&&!h.fhT)return;const R=SEC13.hr;h.fh=1;h.fhK=DM.k||'hollowredwood';h.fhT=Math.max(h.fhT||0,B.t+dur+(ancK('hollowredwood')?2:0));h.fhD=Math.max(h.fhD||0,R.burnD[0]+h.max*((h.def.boss||h.def.final)?R.burnBossD:R.burnD[1]));hrC().burns++}
function hrSrc(){const r=B.us.find(u=>!u.dead&&u.k==='hollowredwood');if(r)return{u:r,x:r.x,real:1};const k=B.defs.hollowredwood&&B.us.find(u=>!u.dead&&u.k==='theketapang');if(k)return{u:k,x:k.x,real:0};return null}
function hrSpear(...a){return dmAs('hollowredwood',()=>hrSpear0(...a))}
function hrSpear0(x0,x1,mulAtk,atk,burn){const lo=Math.min(x0,x1)-10,hi=Math.max(x0,x1)+50,c=hrC();c.spears++;(B.hrs||(B.hrs=[])).push({x0,x1,t:B.t});let n=0;for(const h of B.them){if(h.dead||h.husk||h.x<lo||h.x>hi)continue;const d=mulAtk*atk;hit(h,d,null,{noKb:1,noShield:1,quiet:1});c.hits++;c.dmg+=d;if(burn)hrBurn(h,burn);n++}return n}
function hrTick(dt){const R=SEC13.hr,def=B.defs.hollowredwood;if(!def||!B.us)return;const real=B.us.find(u=>!u.dead&&u.k==='hollowredwood');
 if(real){const pot=spot('hollowredwood');if(real.hrB===undefined){real.hrB=3;real.hrV=R.volley.first}
  real.hrB-=dt;if(real.hrB<=0){const tg=B.them.filter(h=>!h.dead&&!h.husk&&real.x-h.x>-40&&real.x-h.x<R.range).sort((a,b)=>b.max-a.max)[0];if(tg){real.hrB=pot>=6?4:pot>=4?5:R.every;hrSpear(real.x,tg.x,R.dmgMul,real.atk,pot>=5?8:R.burn)}else real.hrB=.5}
  if(pot>=7){real.hrV-=dt;if(real.hrV<=0){real.hrV=R.volley.every;const tg=B.them.filter(h=>!h.dead&&!h.husk&&real.x-h.x>-40&&real.x-h.x<R.range*1.5).sort((a,b)=>(real.x-a.x)-(real.x-b.x));if(tg.length){hrC().volleys++;float(real.x,GY-200,'Night splits!','#ff8a30');for(let i=0;i<R.volley.n;i++){const h=tg[i%tg.length];hrSpear(real.x,h.x,R.volley.mul,real.atk,R.burn)}}}}}
 if(B.hrs)B.hrs=B.hrs.filter(s=>B.t-s.t<.9)}
function hrBack(o,d,src){return dmAs(ANC2?'theketapang':'hollowredwood',()=>hrBack0(o,d,src))}
function hrBack0(o,d,src){const R=SEC13.hr,S=hrSrc(),c=hrC();
 if(S){const F=R.field,m=AAm('hollowredwood');if(Math.abs(o.x-S.x)>F.r||(B.hrG||0)>B.t)return;B.hrG=B.t+F.gap;const cap=src.max*((src.def.boss||src.def.final)?F.capBoss:F.cap)/100;const dm=Math.min(cap,d*F.mul*m);c.spears++;(B.hrs||(B.hrs=[])).push({x0:S.x,x1:src.x,t:B.t});hit(src,dm,null,{noKb:1,noShield:1,quiet:1});c.hits++;c.dmg+=dm;c.reflect+=dm;hrBurn(src,R.burn)}
 else{const Tm=R.team;if((o.hrT||0)>B.t)return;o.hrT=B.t+Tm.gap;const pc=((src.def.boss||src.def.final)?Tm.boss:Tm.pct)*SSm('hollowredwood')/100,dm=d*pc;hit(src,dm,null,{noKb:1,noShield:1,quiet:1});c.reflect+=dm;(B.hrs||(B.hrs=[])).push({x0:o.x,x1:src.x,t:B.t,spl:1})}}
function hrDraw(c,X,Y,sc){if(!B.hrs)return;sgBake();for(const s of B.hrs){const age=B.t-s.t;if(age<0||age>.9)continue;
  if(s.spl){const f=Math.min(1,age/.3);if(f>=1)continue;const x=s.x0+(s.x1-s.x0)*f;c.save();c.translate(X(x),Y(GY-60));c.scale(-sc,sc);HRK.splinter(c,B.t,0,0,0);c.restore();continue}
  const f=Math.min(1,age/.25),x=s.x0+(s.x1-90-s.x0)*f;c.save();if(f<1){c.translate(X(x),Y(GY-70));c.scale(-sc,sc);HRK.spear(c,B.t,0,0)}else{c.translate(X(s.x1),Y(GY));c.scale(-sc,sc);if(age-.25<.6)HRK.hit(c,age-.25)}c.restore()}}
/* Rootbound: World 15-20 secrets, game art (Artist, 2026-12-24). Generated by build_game.py from the approved concept modules + secwrap.js. Private, not pushed. */
