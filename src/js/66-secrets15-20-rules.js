/*§§ =========================================================================
   66. Secrets of Gardens 15 to 20: numbers and behaviour    (src/js/66-secrets15-20-rules.js)
   SEC15/SEC16 hold every number in one place; then per-secret behaviour
   (Mandrake frenzy and cry, Dragon-Blood Tree, Tallgrass, Skyroot,
   Tatzelwurm dive, Umibozu undertow) and the tick/draw functions that
   battle-engine calls.
   ========================================================================= §§*/
/* ---------- Secrets of Gardens 16, 17, 18, 20: all numbers in one place (Designer's proposals, secrets-15-20-spec.md) ---------- */
const SKSC=2.8;/* Skyroot is a skyscraper: drawn this much bigger in battle only */
const SEC15={
 boss:{mini:1/8,fin:1/20,stun:.8},
 md:{hit:25,min:800,capAtk:25,stun:1,reroot:30,tearT:1.4,team:{pct:2,gap:8},field:{pct:4.5,gap:4},p7:{second:15,guard:.25,guardT:8},
  frz:{at:30,dur:20,dr:50,defl:50,rec:2,spd:70,stand:70,
   whip:{every:2,wind:.55,reach:260,n:6,pct:9,min:1400,cap:45,push:170,stun:1.2,bossStun:.8,bossRate:.5},
   stomp:{r:230,pct:4,min:600,cap:20}}},
 db:{store:50,burstAt:25,timer:20,timerMin:8,r:320,heal:10,hurt:8,burn:6,resin:{below:30,team:15,field:25,burnR:150,burnT:4},pool:{t:8,heal:2,burn:2}},
 tg:{killR:400,cap:10,life:25,hp:15,throwEvery:3,throwMul:2,splash:60,selfEvery:6,selfMul:3,selfSplash:90,rangeT:350,team:{everyKills:5,life:15,power:.12},field:{everyKills:2,life:20,power:.2},volley:{every:25,n:5,mul:3}},
 sk:{every:3,mul:9,bossMul:5,splash:60,chainR:260,chainMul:.85,hop:.9,shock:.35,monsoon:{every:.5,mireEvery:.25,mul:3},team:{every:12,mul:4},field:{every:6,mul:5},storm:{every:25,n:8,over:3,mul:4}},
 leap:{near:260}};
let S15K=0;function s15Bake(){if(!S15K){S15K=1;try{for(const k of['mandrake','dragonblood','skyroot','tallgrass'])SG2.KIND[k].draw(cvTmp(),0,{})}catch(e){}}}
function cvTmp(){const c=document.createElement('canvas');c.width=8;c.height=8;return c.getContext('2d')}
const S15={mandrake:1,dragonblood:1,tallgrass:1,skyroot:1};
for(const k in S15){const K=SG2.KIND[k],q=Math.min(1,330/K.hb);S15[k]={K,q};DRAW[k]=(c,t,w,a,d,o)=>{o=o||{};let s={};try{s=o.s15?JSON.parse(o.s15):{}}catch(e){}const oo=Object.assign({walk:w?(t*.9)%1:0,atk:a>0?Math.max(0,Math.min(1,1-a)):0,p:s.p||0,d:s.d||0},s);c.save();if(q!==1)c.scale(q,q);K.draw(c,t,oo);c.restore()}}
Object.assign(AMETA,{mandrake:{hb:Math.round(S15.mandrake.K.hb),ps:.5,lc:'#9a6a8a'},dragonblood:{hb:Math.round(S15.dragonblood.K.hb*S15.dragonblood.q),ps:.28,lc:'#b02a2a'},tallgrass:{hb:Math.round(S15.tallgrass.K.hb*S15.tallgrass.q),ps:.28,lc:'#c8a830'},skyroot:{hb:Math.round(S15.skyroot.K.hb*S15.skyroot.q),ps:.26,lc:'#7ad0ff'}});
for(const k in S15)Object.assign(P[k],AMETA[k]);
const INFO15={"mandrake": {"pas": "Death cry: when a plant or one of its summons dies, every human on screen that has not been hit by it in the last 8 s loses 2% of its max HP. The cry never kills.", "awk": "The cry hits for 4.5%, once per 4 s for each human. While Mandrake is the front plant, it also takes half of the damage dealt to your other plants.", "own": "When it drops to 30% health it tears itself out of the ground and goes into a frenzy for 20 s, taking half damage. Every 2 s it winds up and slams the humans in reach with its roots for heavy damage, heavy knockback and a stun (bosses are stunned half of the time), and the ground cracks around it. If it falls in the frenzy, it goes dormant and roots again at full health 30 s later, where it fell. If it lasts, it screams, heals back up quickly and roots in again. It leaps to the front.", "ex": "Holding the front, then turning a losing fight around.", "wk": "Away from the field for 30 s if it falls in the frenzy; costs 1800 water."}, "dragonblood": {"pas": "Red resin: the first time a plant drops below 30% health in a battle, it heals 15% of its max HP.", "awk": "Heals 25% instead, and humans next to it burn.", "own": "Stores half of all damage it takes. When enough is stored it bursts in a red mist that heals the plants around it and burns the humans. Leaps to the front line. Takes 15% less damage. Cannot be knocked back.", "ex": "Turning a hard-hit front line into healing and fire.", "wk": "Needs to be hit to charge; costs 2000 water."}, "tallgrass": {"pas": "Hive hum: every 5th human killed grows a patch of grass that throws machinery at humans for 15 s.", "awk": "Every 2nd kill grows a stronger patch that lasts 20 s.", "own": "Every human killed near it grows a patch of grass that fights by itself and throws machinery at the nearest human. It throws a machine of its own every 6 s. Cannot be knocked back.", "ex": "Snowballing once the fight is going, against big crowds.", "wk": "Needs kills near it to grow; costs 1800 water."}, "skyroot": {"pas": "Static charge: every 12 s a bolt strikes the strongest human, plus one more for every secret in your team.", "awk": "Every 6 s, plus one for every secret on the field.", "own": "Calls lightning every 3 s on the strongest human, plus one bolt for every other secret on the field. Every bolt strikes its crown, runs down the tower and chains through up to 4 more humans nearby (5 at potential 4, 6 at potential 7) and stuns them for a moment. In a monsoon it calls a bolt every 0.5 s (every 0.25 s with the Mire Titan on the field) while the rain lasts. Takes 10% less damage. Cannot be knocked back.", "ex": "Picking off the strongest humans, better the more secrets you field, and with Mire Titan in a monsoon.", "wk": "Weak without other secrets; costs 2200 water."}},POT15={"mandrake": ["+25% HP and Atk.", "On the field: death cry 4.5%, once per 4 s for each human, and it takes half of the damage dealt to other plants while it is the front plant.", "In the team: death cry 3% (once per 8 s for each human). A glowing aura surrounds it.", "+12% HP and Atk. The frenzy lasts 25 s. Roots again after 26 s.", "+12% HP and Atk. The frenzy lasts 30 s.", "+12% HP and Atk. The frenzy lasts 35 s. Roots again after 22 s.", "+10% HP and Atk. The frenzy lasts 40 s. In the team: death cry 4%. On the field: 9.9% per human every 4 s. It roots back with 25% less damage taken for 8 s. A brilliant halo surrounds it."], "dragonblood": ["+25% HP and Atk.", "On the field: red resin heals 37% and burns humans next to the plant.", "In the team: red resin heals 22%. A glowing aura surrounds it.", "+12% HP and Atk. Stores 60% of the damage it takes.", "+12% HP and Atk. The mist reaches 380 px.", "+12% HP and Atk. Bursts every 16 s at most.", "+10% HP and Atk. Every burst leaves a red pool for 8 s that heals plants and burns humans. A brilliant halo surrounds it."], "tallgrass": ["+25% HP and Atk.", "On the field: every 2nd kill grows a stronger patch (30% power).", "In the team: every 5th kill grows a stronger patch (18% power). A glowing aura surrounds it.", "+12% HP and Atk. Patches last 30 s.", "+12% HP and Atk. Patches throw every 2.5 s.", "+12% HP and Atk. Up to 14 patches.", "+10% HP and Atk. Every 25 s it hurls five machines at the biggest group. A brilliant halo surrounds it."], "skyroot": ["+25% HP and Atk.", "On the field: static charge every 6 s with stronger bolts.", "In the team: static charge bolts hit 1.5 times as hard. A glowing aura surrounds it.", "+12% HP and Atk. Bolt every 2.6 s.", "+12% HP and Atk. Bolts hit 20% harder.", "+12% HP and Atk. Bolt every 2.2 s.", "+10% HP and Atk. Every 25 s a thunderhead throws eight bolts. A brilliant halo surrounds it."]};for(const k in INFO15){SECINFO[k]=INFO15[k];POT_SEC[k]=POT15[k]}
function s15C(k){const m={md:{tears:0,shrieks:0,hits:0,dmg:0,reroots:0,cries:0,leaps:0,landDmg:0},db:{stored:0,bursts:0,f:0,healed:0,burned:0,resin:0,leaps:0,landDmg:0,pools:0},tg:{patches:0,throws:0,dmg:0,kills:0,volleys:0},sk:{bolts:0,extras:0,dmg:0,storms:0}};return B[k]||(B[k]=m[k])}
function pd15(h,pct,mult){const f=h.def.final?SEC15.boss.fin:h.def.boss?SEC15.boss.mini:1;return hmx(h)*pct/100*f*(mult||1)}
function stun15(h,s){if(h.dead||h.husk)return;h.stun=Math.max(h.stun||0,(h.def.boss||h.def.final)?Math.min(s,SEC15.boss.stun):s)}
function foes15(){return B.them.filter(h=>!h.dead&&!h.husk)}
let ANC2=0;const TK=k=>ANC2?k+'2':k;function src15(k){if(ANC2){const q=B.defs[k]&&B.us.find(u=>!u.dead&&u.k==='theketapang');return q?{u:q,x:q.x,real:1}:null}const r=B.us.find(u=>!u.dead&&u.k===k);if(r)return{u:r,x:r.x,real:1};const q=B.defs[k]&&B.us.find(u=>!u.dead&&u.k==='theketapang');if(q)return{u:q,x:q.x,real:0};return null}
function fx15(a){(B.s15fx||(B.s15fx=[])).push(Object.assign({t:B.t},a))}
/* leap (Mandrake and Dragon-Blood Tree): arc up to 560 px toward the front line, passes over plants */
function leap15(u,dt,key){const L=u.fx.leap,c=s15C(key);if(!u.lp&&u.lpR===undefined)u.lpR=0;
 if(u.lp){const lp=u.lp;lp.age+=dt;const f=Math.min(1,lp.age/L.time);u.x=lp.x0+(lp.x1-lp.x0)*f;u.s15=Object.assign(u.s15||{},{leap:Math.round(f*20)/20});
  if(f>=.8&&!lp.landed){lp.landed=1;c.leaps++;fx15({k:key==='md'?'mdLand':'dbLand',x:u.x});for(const h of foes15())if(Math.abs(h.x-u.x)<L.landR){const d=pd15(h,L.landPct);hit(h,d,null,{noKb:1,noShield:1,quiet:1});c.landDmg+=d;stun15(h,L.stun)}}
  if(f>=1){u.lp=null;if(u.s15)u.s15.leap=0;u.lpC=L.gap}return true}
 u.lpC=(u.lpC===undefined?0:u.lpC)-dt;if(u.lpC>0||u.away)return false;
 const near=foes15().filter(h=>u.x-h.x>-20).sort((a,b)=>(u.x-a.x)-(u.x-b.x))[0];if(!near)return false;const gap=u.x-near.x;if(gap<=SEC15.leap.near)return false;
 const x1=Math.max(EB+60,Math.min(u.x-L.range,near.x+Math.max(60,gap-L.range)>u.x-L.range?u.x-L.range:near.x+60),near.x+60);u.lp={x0:u.x,x1:Math.min(u.x-30,x1),age:0};u.lpC=0;return true}
/* ---- Mandrake ---- */
function mdSrc(){return src15('mandrake')}
function mdTear(o){if(o.ghost||o.away)return false;const c=s15C('md'),M=SEC15.md,pot=spot('mandrake');c.tears++;o.ghost=1;o.hp=o.max;o.mdT=0;o.mdRe=pot>=6?22:pot>=4?26:M.reroot;o.lp=null;float(o.x,GY-170,'Dormant','#c89ad0');fx15({k:'mdTear',x:o.x});return true}
/* frenzy: at 30% health it tears out of the ground and fights with its roots */
function mdFrzStart(o){const F=SEC15.md.frz,pot=spot('mandrake');if(o.ghost||o.away||o.frz)return false;const c=s15C('md');c.frenzies=(c.frenzies||0)+1;const dur=pot>=7?40:pot>=6?35:pot>=5?30:pot>=4?25:F.dur;o.frz={end:B.t+dur,dur,whip:.6,wind:0};o.lp=null;o.recT=0;o.mdFront=B.t+dur;float(o.x,GY-170,'Frenzy!','#c89ad0');fx15({k:'mdTear',x:o.x});fx15({k:'mdShriek',x:o.x,nomarks:1});try{play('Mandrake frenzy scream',300)}catch(e){}if(S.shake!==0&&!MDV.rm())B.shake=Math.max(B.shake||0,.5);return true}
function mdHurt(o,d){const F=SEC15.md.frz;if(o.frz){d*=1-F.dr/100;if(o.hp-d<=0){mdDormant(o);return 0}return d}
 if(o.ghost||o.away)return d;const lim=o.max*F.at/100;if(o.hp-d<=lim){const keep=Math.max(0,o.hp-lim);if(mdFrzStart(o))return keep}return d}
function mdDormant(o){o.frz=null;o.mdS=1;o.recT=0;mdTear(o)}
function mdFrzEnd(u){const F=SEC15.md.frz;u.frz=null;u.recT=F.rec;u.recFrom=u.hp;u.mdFront=B.t+1.5;fx15({k:'mdShriek',x:u.x,second:true,nomarks:1});try{play('Mandrake second scream',300)}catch(e){}if(S.shake!==0&&!MDV.rm())B.shake=Math.max(B.shake||0,.3);float(u.x,GY-170,'Calm again','#c89ad0')}
function mdStun(h,s){stun15(h,s);h.mdSt=B.t+((h.def.boss||h.def.final)?Math.min(s,SEC15.boss.stun):s)}
function mdWhip(u,W){const c=s15C('md');let n=0;const fo=foes15().filter(h=>h.x<=u.x+60&&u.x-h.x<=W.reach).sort((a,b)=>Math.abs(a.x-u.x)-Math.abs(b.x-u.x)).slice(0,W.n);if(!fo.length)return;u.slamD=Math.max(60,u.x-fo[0].x);
 for(const h of fo){const bs=h.def.boss||h.def.final,dm=bs?pd15(h,W.pct):Math.min(W.cap*u.atk,Math.max(W.min,pd15(h,W.pct)));hit(h,dm,null,{noKb:1,noShield:1,quiet:1});c.whips=(c.whips||0)+1;
  if(h.def.final){}else if(h.def.boss){if(!(h.bsT>0)){h.bsT=2.5;push(h,40)}}else push(h,W.push*(h.big?.4:1));
  if(!bs||Math.random()<W.bossRate)mdStun(h,bs?W.bossStun:W.stun);if(++n<=4)fx15({k:'mdWhip',x:u.x,tx:h.x,hy:mdMid(h)})}
 try{play('Mandrake whip',140)}catch(e){}}
function mdMid(h){return GY+h.y*.6-(h.def.hb||54)*(h.def.scale||1)*.5}
function mdStomp(u,T){const c=s15C('md');c.stomps=(c.stomps||0)+1;fx15({k:'mdStomp',x:u.x});for(const h of foes15()){if(Math.abs(h.x-u.x)>T.r)continue;const bs=h.def.boss||h.def.final;hit(h,bs?pd15(h,T.pct):Math.min(T.cap*u.atk,Math.max(T.min,pd15(h,T.pct))),null,{noKb:1,noShield:1,quiet:1})}try{play('Mandrake stomp',400)}catch(e){}if(S.shake!==0&&!MDV.rm())B.shake=Math.max(B.shake||0,.18)}
function mdFrzTick(u,dt,pot){const F=SEC15.md.frz,z=u.frz;u.walk=0;u.stun=0;u.mdFront=Math.max(u.mdFront||0,B.t+.2);
 u.s15=Object.assign(u.s15||{},{p:pot,tear:1,shriek:.6+.4*Math.sin(B.t*10),frz:1,sd:u.slamD||260,hit:0,reroot:0,guard:u.guardT>0});if(u.guardT>0)u.guardT-=dt;
 const near=foes15().filter(h=>h.x<=u.x+40).sort((a,b)=>Math.abs(a.x-u.x)-Math.abs(b.x-u.x))[0];if(near){const gap=u.x-near.x;if(gap>F.stand)u.x=Math.max(EB+60,u.x-Math.min(gap-F.stand,F.spd*dt))}
 if(!z.wind){z.whip-=dt;if(z.whip<=0){z.wind=B.t+F.whip.wind;z.whip=F.whip.every-F.whip.wind}}
 else if(B.t>=z.wind){z.wind=0;z.slamT=B.t;mdWhip(u,F.whip);mdStomp(u,F.stomp)}
 u.s15.wind=z.wind?Math.min(1,1-(z.wind-B.t)/F.whip.wind):0;u.s15.slam=z.slamT?Math.max(0,1-(B.t-z.slamT)/.4):0;
 if(B.t>=z.end)mdFrzEnd(u)}
/* while it is the front plant it takes half of the damage dealt to other plants */
function mdDefFx(o,m){if(B.mdDfT>B.t-.2)return;B.mdDfT=B.t;fx15({k:'mdDef',x:o.x,mx:m.x})}
function mdDfCalc(){B.mdDf=null;const m=B.us.find(q=>q.k==='mandrake'&&!q.dead&&!q.ghost&&!q.away);if(!m)return;let lead=1e9;for(const q of B.us)if(q!==m&&!q.dead&&!q.husk&&!q.owner&&!q.def.comp&&!q.ghost&&!q.away&&q.x<lead)lead=q.x;if(m.x<=lead+140)B.mdDf=m}
function mdShriek(o,pct,second){const c=s15C('md'),M=SEC15.md;c.shrieks++;fx15({k:'mdShriek',x:o.x,second:!!second});if(second)fx15({k:'mdEcho',x:o.x});o.mdFront=B.t+1.5;try{play(second?'Mandrake second scream':'Mandrake shriek',400)}catch(e){}if(S.shake!==0&&!MDV.rm())B.shake=Math.max(B.shake||0,second?.3:.45);for(const h of foes15()){const d=Math.min(M.capAtk*o.atk,Math.max(M.min,pd15(h,pct)));const dm=(h.def.boss||h.def.final)?pd15(h,pct):d;hit(h,dm,null,{noKb:1,noShield:1,quiet:1});c.hits++;c.dmg+=dm;stun15(h,M.stun);h.mdSt=B.t+((h.def.boss||h.def.final)?Math.min(M.stun,SEC15.boss.stun):M.stun)}}
function mdTick(dt){if(!B.defs.mandrake)return;const M=SEC15.md,c=s15C('md'),pot=spot('mandrake');
 for(const u of B.us){if(ANC2)break;if(u.dead||u.k!=='mandrake')continue;
  if(u.ghost){u.mdT+=dt;u.s15=Object.assign(u.s15||{},{tear:Math.min(1,u.mdT/.7),shriek:u.mdT>.5?Math.min(1,(u.mdT-.5)/.9):0,frz:0,p:pot});
   if(u.mdT>=M.tearT){B.us.splice(B.us.indexOf(u),1);(B.mdA||(B.mdA=[])).push({u,t:u.mdRe,x:u.x});u.away=1;u.mdS=0;u.mdT=0}continue}
  if(u.frz){mdFrzTick(u,dt,pot);continue}
  if(u.recT>0){const b0=u.hp;u.hp=Math.min(u.max,u.hp+(u.max-u.recFrom)*dt/M.frz.rec);dmHeal(dmKey(u),u.hp-b0);u.recT-=dt;if(u.recT<=0)u.hp=u.max}
  u.s15=Object.assign(u.s15||{},{hit:u.cryT?Math.max(0,1-(B.t-u.cryT)/.5):0,p:pot,tear:0,shriek:0,frz:0,reroot:u.rrT>0?Math.min(1,1-u.rrT/.7):0,guard:u.guardT>0});if(u.rrT>0)u.rrT-=dt;if(u.guardT>0)u.guardT-=dt;
  leap15(u,dt,'md')}
 if(B.mdA&&!ANC2)for(const a of B.mdA.slice()){a.t-=dt;if(a.t<=0){B.mdA.splice(B.mdA.indexOf(a),1);const u=a.u;u.away=0;u.ghost=0;u.hp=u.max;u.x=a.x;u.rrT=.7;u.lpC=0;u.lp=null;B.us.push(u);c.reroots++;fx15({k:'mdPop',x:u.x});if(pot>=7)u.guardT=M.p7.guardT;float(u.x,GY-170,'Rooted again!','#c89ad0')}}
 if(!ANC2)mdDfCalc();
 // death cry (team or field): each human can be hit once per gap, and it never kills
 const S=mdSrc(),cfg=S&&S.real?M.field:M.team,m=S&&S.real?AAm('mandrake'):SSm('mandrake'),gap=cfg.gap,ck=TK('mdCt');
 for(const q of B.us){if(q.dead&&!q[TK('dcSeen')]){q[TK('dcSeen')]=1;if(q.ghost||q.expd)continue;const pc=cfg.pct*m,hs=[];
  for(const h of foes15()){if(B.t<(h[ck]||0))continue;h[ck]=B.t+gap;if(h.hp<=1)continue;const d=Math.min(pd15(h,pc),h.hp-1);if(d>0){hit(h,d,null,{noKb:1,noShield:1,quiet:1});if(h.hp<1)h.hp=1;hs.push(h)}}
  if(hs.length){c.cries++;const mu=S&&S.real&&S.u&&!S.u.dead?S.u:null;if(B.t-(B[TK('mdFx')]||-9)>.15){B[TK('mdFx')]=B.t;if(mu&&mu.k==='mandrake'){mu.cryT=B.t;mu.mdFront=B.t+.9}fx15({k:'mdCry',x:q.x,mx:mu?mu.x:null,hs});try{play('Mandrake cry',1500)}catch(e){}}}}}}
/* ---- Dragon-Blood Tree ---- */
function dbStore(o,d){const c=s15C('db'),D=SEC15.db,pot=spot('dragonblood'),a=d*(pot>=4?.6:D.store/100);o.dbS=Math.min(o.max*.6,(o.dbS||0)+a);c.stored+=a}
function dbBurst(o,S){const D=SEC15.db,c=s15C('db'),pot=spot('dragonblood'),cap=D.burstAt/100*o.max,f=Math.min(1,S/cap),R=pot>=5?380:D.r;c.bursts++;c.f+=f;fx15({k:'dbMist',x:o.x,R});
 for(const q of B.us){if(q.dead||q.husk||q.owner||Math.abs(q.x-o.x)>R)continue;const a=q.max*D.heal/100*f;c.healed+=a;healFx(q,a)}
 for(const h of foes15()){if(Math.abs(h.x-o.x)>R)continue;const d=pd15(h,D.hurt,f);hit(h,d,null,{noKb:1,noShield:1,quiet:1});c.burned++;hrBurn(h,D.burn)}
 if(pot>=7){c.pools++;(B.dbP||(B.dbP=[])).push({x:o.x,R,t:B.t,next:B.t+1})}o.dbS=0;o.dbT=0;float(o.x,GY-300,'Blood burst!','#e04040')}
function dbTick(dt){const D=SEC15.db,def=B.defs.dragonblood;if(!def)return;const c=s15C('db'),pot=spot('dragonblood'),S=src15('dragonblood');
 for(const u of B.us){if(ANC2)break;if(u.dead||u.k!=='dragonblood')continue;u.dbT=(u.dbT||0)+dt;const tm=pot>=6?16:D.timer,S0=u.dbS||0,cap=D.burstAt/100*u.max;
  if(S0>=cap||(u.dbT>=tm&&S0>=D.timerMin/100*u.max))dbBurst(u,S0);
  u.s15=Object.assign(u.s15||{},{p:pot,charge:Math.min(5,Math.floor(5*(u.dbS||0)/cap+.0001)),burst:u.dbT<.05?1:0});leap15(u,dt,'db')}
 // red resin
 const real=S&&S.real,m=real?AAm('dragonblood'):SSm('dragonblood'),pc=(real?D.resin.field:D.resin.team)*m;
 for(const q of B.us){if(q.dead||q.husk||q.owner||q.def.comp||q[TK('rr')])continue;if(q.hp/q.max<D.resin.below/100){q[TK('rr')]=1;c.resin++;const a=q.max*pc/100;c.healed+=a;healFx(q,a);if(real)for(const h of foes15())if(Math.abs(h.x-q.x)<D.resin.burnR){hrBurn(h,D.resin.burnT);c.burned++}}}
 if(B.dbP){for(const pl of B.dbP){if(B.t>=pl.next&&B.t-pl.t<D.pool.t){pl.next+=1;for(const q of B.us)if(!q.dead&&!q.husk&&!q.owner&&Math.abs(q.x-pl.x)<pl.R){const a=q.max*D.pool.heal/100;c.healed+=a;healFx(q,a)}for(const h of foes15())if(Math.abs(h.x-pl.x)<pl.R)hrBurn(h,D.pool.burn)}}B.dbP=B.dbP.filter(pl=>B.t-pl.t<D.pool.t)}}
/* ---- Tallgrass ---- */
function tgPatch(x,life,power){const T=SEC15.tg,pot=spot('tallgrass'),cap=pot>=6?14:T.cap,L=B.tgp||(B.tgp=[]);if(L.length>=cap)L.shift();L.push({x,t:B.t,life,power,thr:1+Math.random()*1.5});s15C('tg').patches++;fx15({k:'tgGrow',x})}
function tgThrow(x0,tg,mul,atk,splash,kind){const c=s15C('tg');c.throws++;const dm=mul*atk;(B.tgm||(B.tgm=[])).push({x0,x1:tg.x,t:B.t,kind,dm,splash,done:0})}
function tgTick(dt){const def=B.defs.tallgrass;if(!def)return;const T=SEC15.tg,c=s15C('tg'),pot=spot('tallgrass'),S=src15('tallgrass'),real=S&&S.real&&S.u,atk=def.atk||50;
 // kills
 for(const h of B.them){if(h.dead&&!h[TK('tgSeen')]){h[TK('tgSeen')]=1;if(h.husk)continue;c.kills++;B[TK('tgK')]=(B[TK('tgK')]||0)+1;
   if(real&&Math.abs(h.x-real.x)<T.killR)tgPatch(h.x,T.life*(pot>=4?1.2:1),1);
   else{const cfg=real?T.field:T.team,m=real?AAm('tallgrass'):SSm('tallgrass');if(B[TK('tgK')]%cfg.everyKills===0)tgPatch(h.x,cfg.life,Math.min(1,cfg.power*m))}}}
 if(B.tgp){B.tgp=B.tgp.filter(p=>B.t-p.t<p.life);for(const p of B.tgp){p.thr-=dt;if(p.thr<=0){const tg=foes15().filter(h=>Math.abs(h.x-p.x)<T.rangeT).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];p.thr=pot>=5?2.5:T.throwEvery;if(tg){p.atk=1;tgThrow(p.x,tg,T.throwMul*p.power,atk,T.splash,3+(Math.random()*3|0))}}}}
 if(real){real.s15=Object.assign(real.s15||{},{p:pot});real.tgS=(real.tgS===undefined?3:real.tgS)-dt;if(real.tgS<=0){const fo=foes15();let best=null,bn=0;for(const h of fo){if(real.x-h.x<-20||real.x-h.x>800)continue;const n=fo.filter(q=>Math.abs(q.x-h.x)<T.selfSplash).length;if(n>bn){bn=n;best=h}}real.tgS=best?T.selfEvery:.5;if(best){real.s15.lash=1;tgThrow(real.x,best,T.selfMul,real.atk,T.selfSplash,Math.random()*3|0)}}
  if(pot>=7){real.tgV=(real.tgV===undefined?T.volley.every:real.tgV)-dt;if(real.tgV<=0){real.tgV=T.volley.every;const fo=foes15();let best=null,bn=0;for(const h of fo){const n=fo.filter(q=>Math.abs(q.x-h.x)<T.selfSplash).length;if(n>bn){bn=n;best=h}}if(best){c.volleys++;for(let i=0;i<T.volley.n;i++)setTimeout(()=>{},0),(B.tgm||(B.tgm=[])).push({x0:real.x,x1:best.x+(i-2)*30,t:B.t+i*.12,kind:Math.random()*6|0,dm:T.volley.mul*real.atk,splash:T.selfSplash,done:0});float(real.x,GY-300,'Wreck storm!','#e0c040')}}}}
 if(B.tgm){for(const m of B.tgm){if(m.done||B.t<m.t+.9)continue;m.done=1;fx15({k:'tgCrash',x:m.x1,kind:m.kind});for(const h of foes15())if(Math.abs(h.x-m.x1)<m.splash){hit(h,m.dm,null,{noKb:1,noShield:1,quiet:1});c.dmg+=m.dm}}B.tgm=B.tgm.filter(m=>B.t-m.t<1.6)}}
/* ---- Skyroot ---- */
function skBolt(x,tg,mul,atk,extra,nochain){const c=s15C('sk'),K=SEC15.sk,pot=spot('skyroot'),pm=pot>=5?1.2:1,S=src15('skyroot'),rod=S&&S.real&&S.u&&!S.u.dead?S.u:null,dm=((tg.def.boss||tg.def.final)?K.bossMul:mul)*atk*pm;c.bolts++;if(extra)c.extras++;
 for(const h of foes15())if(h===tg||Math.abs(h.x-tg.x)<K.splash){hit(h,dm,null,{noKb:1,noShield:1,quiet:1});c.dmg+=dm}
 if(!rod){fx15({k:'skBolt',x:tg.x});return}
 /* a Skyroot on the field is the lightning rod: the bolt strikes its crown, runs down the tower and arcs on through the humans */
 const nodes=[tg.x],seen=new Set([tg]);let cur=tg;const nh=pot>=7?6:pot>=4?5:4;
 for(let i=0;i<nh;i++){let best=null,bd=K.chainR;for(const h of foes15()){if(seen.has(h)||Math.abs(h.x-tg.x)<K.splash)continue;const d=Math.abs(h.x-cur.x);if(d<bd){bd=d;best=h}}if(!best)break;seen.add(best);cur=best;nodes.push(best.x);
  const cd=((best.def.boss||best.def.final)?K.bossMul:mul)*atk*pm*K.chainMul*Math.pow(K.hop,i);hit(best,cd,null,{noKb:1,noShield:1,quiet:1});if(!best.def.boss&&!best.def.final)best.stun=Math.max(best.stun||0,K.shock);c.dmg+=cd}
 if(!tg.def.boss&&!tg.def.final)tg.stun=Math.max(tg.stun||0,K.shock);const big=!extra;if(big){B.shake=Math.max(B.shake||0,.14);play('rain',1200)}
 fx15({k:'skRod',rx:rod.x,top:GY-(rod.def.hb||600),nodes,big,seed:Math.random()*999|0})}
function skVolley(u,mul,atk,extraN,teamMode){const fo=foes15();if(!fo.length)return;const first=fo.slice().sort((a,b)=>b.hp-a.hp)[0];skBolt(u.x,first,mul,atk,0);for(let i=0;i<extraN;i++){const o=fo.filter(h=>h!==first&&!h.dead);const t=o.length?o[Math.random()*o.length|0]:first;skBolt(u.x,t,mul,atk,1)}}
function skTick(dt){const def=B.defs.skyroot;if(!def)return;const K=SEC15.sk,pot=spot('skyroot'),S=src15('skyroot'),atk=def.atk||70,real=S&&S.real&&S.u,c=s15C('sk');
 const others=B.us.filter(q=>!q.dead&&(P[q.k]&&(P[q.k].tier==='secret'||P[q.k].tier==='apo'))&&q.k!=='skyroot'&&!q.ghost).length+((B.rg&&B.rg.awake)?1:0);
 if(real){real.s15=Object.assign(real.s15||{},{p:pot,call:real.skC>0?Math.min(1,real.skC/.6):0});if(real.skC>0)real.skC-=dt;
  real.skB=(real.skB===undefined?2:real.skB)-dt;if(real.skB<=0){real.skB=pot>=6?2.2:pot>=4?2.6:K.every;real.skC=.6;skVolley(real,K.mul,real.atk,others)}
  if(pot>=7){real.skS=(real.skS===undefined?K.storm.every:real.skS)-dt;if(real.skS<=0){real.skS=K.storm.every;c.storms++;fx15({k:'skStorm',x:real.x});float(real.x,GY-330,'Thunderhead!','#7ad0ff');for(let i=0;i<K.storm.n;i++)setTimeout(()=>{},0),(B.skq||(B.skq=[])).push({t:B.t+i*K.storm.over/K.storm.n,atk:real.atk})}}}
 /* monsoon: lightning keeps striking for as long as the rain lasts, twice as often with the Mire Titan on the field */
 if(B.rainT>0){B.skMT=(B.skMT===undefined?.2:B.skMT)-dt;if(B.skMT<=0){const mire=B.us.some(q=>!q.dead&&q.k==='mire'&&!q.ghost);B.skMT=mire?K.monsoon.mireEvery:K.monsoon.every;const fo=foes15();if(fo.length){const tg=Math.random()<.5?fo.slice().sort((a,b)=>b.hp-a.hp)[0]:fo[Math.random()*fo.length|0];skBolt(0,tg,K.monsoon.mul*(S?AAm('skyroot'):SSm('skyroot')),atk,1)}}}else B.skMT=.2
 // static charge (team) or field passive
 const field=!!S,m=field?AAm('skyroot'):SSm('skyroot'),cfg=field?K.field:K.team;B[TK('skP')]=(B[TK('skP')]===undefined?cfg.every*.5:B[TK('skP')])-dt;
 if(B[TK('skP')]<=0){B[TK('skP')]=cfg.every;const nT=field?B.us.filter(q=>!q.dead&&(P[q.k]&&(P[q.k].tier==='secret'||P[q.k].tier==='apo'))&&q.k!=='skyroot').length+((B.rg&&B.rg.awake)?1:0):Object.keys(B.defs).filter(k=>P[k]&&(P[k].tier==='secret'||P[k].tier==='reg')&&k!=='skyroot').length;skVolley(S?S.u:{x:PB},cfg.mul*m,atk,nT)}
 if(B.skq){for(const q of B.skq){if(!q.d&&B.t>=q.t){q.d=1;const fo=foes15();if(fo.length)skBolt(0,fo[Math.random()*fo.length|0],K.storm.mul,q.atk,1)}}B.skq=B.skq.filter(q=>!q.d)}}
/* ---- shared tick and draw ---- */
function s15Tick(dt){if(!B.us)return;dmAs(ANC2?'theketapang':'mandrake',()=>mdTick(dt));dmAs(ANC2?'theketapang':'dragonblood',()=>dbTick(dt));dmAs(ANC2?'theketapang':'tallgrass',()=>tgTick(dt));dmAs(ANC2?'theketapang':'skyroot',()=>skTick(dt));if(B.s15fx)B.s15fx=B.s15fx.filter(f=>B.t-f.t<(f.k==='mdCry'||f.k==='mdDef'||f.k==='mdWhip'||f.k==='mdStomp'?1.6:8))}

/* ---- Mandrake effects: drawing only, no effect on damage or timing ---- */
const MDV=(()=>{
 const rm=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}};
 const V='#9a5ae0',VL='#f4eaff',GO='#ffc84a',SPD=2600;
 const rnd=(i,s)=>{const x=Math.sin(i*127.1+s*311.7)*43758.5453;return x-Math.floor(x)};
 function star(c,x,y,r,col,al){c.save();c.globalAlpha=Math.max(0,al);c.fillStyle=col;c.beginPath();for(let i=0;i<10;i++){const an=i/10*TAU-1.57,rr=i%2?r*.42:r;c.lineTo(x+Math.cos(an)*rr,y+Math.sin(an)*rr)}c.closePath();c.fill();c.restore()}
 const mid=h=>GY+h.y*.6-(h.def.hb||54)*(h.def.scale||1)*.5;
 /* a hit mark on each human as the wave front reaches it */
 function marks(c,X,Y,sc,a,d0,ox,spd,size,col,list){let n=0;for(const h of (list||B.them)){if(h.dead||h.husk)continue;const age=(a-d0)-Math.abs(h.x-ox)/spd;if(age>0&&age<.32){if(++n>(GQ()>1?40:16))break;{const R=(12+age*44)*size*sc*(h.big?1.3:1),px=X(h.x),py=Y(mid(h));star(c,px,py,R,col,1-age/.32);star(c,px,py,R*.55,age<.12?'#fff':VL,1-age/.32)}}}}
 function ring(c,X,Y,sc,x,y,rx,ry,w,col,al){if(al<=0)return;c.save();c.globalAlpha=al;c.lineWidth=w*sc;c.strokeStyle=col;c.beginPath();c.ellipse(X(x),Y(y),Math.max(1,rx*sc),Math.max(1,ry*sc),0,0,TAU);c.stroke();c.restore()}
 function edge(c,X,Y,sc,x,al,col){if(al<=0)return;const w=60*sc,x0=X(x),g=c.createLinearGradient(x0-w,0,x0+w,0);g.addColorStop(0,'rgba(140,80,220,0)');g.addColorStop(.5,col);g.addColorStop(1,'rgba(140,80,220,0)');c.save();c.globalAlpha=al;c.fillStyle=g;c.fillRect(x0-w,Y(GY-210),w*2,Y(GY+12)-Y(GY-210));c.restore()}
 /* death cry: wisp from the dead plant, then a ripple across the lane */
 function cry(c,X,Y,sc,a,f){const q=GQ(),ox=f.mx!=null?f.mx:f.x,d0=f.mx!=null?.28:.08;
  if(a<d0+.06&&q>0){const k=Math.min(1,a/d0),fo=1-Math.max(0,(a-d0)/.06),n=q>1?7:4;for(let i=0;i<n;i++){const kk=Math.max(0,k-i*.07),x=f.x+(ox-f.x)*kk+Math.sin(kk*9+i)*6,y=GY-50-Math.sin(kk*Math.PI)*60-(f.mx!=null?0:kk*70);ell(c,X(x),Y(y),(13-i*1.3)*sc,(10-i)*sc,'rgba(150,90,225,'+((.85-i*.08)*fo).toFixed(2)+')');ell(c,X(x),Y(y),(6-i*.6)*sc,(4.5-i*.4)*sc,'rgba(244,234,255,'+(fo*.9).toFixed(2)+')')}}
  if(a<d0)return;const t=a-d0,fade=1-t/.65;if(fade<=0)return;const r=t*SPD;
  if(f.mx!=null){for(let k=0;k<2;k++){const u=t*2.2-k*.25;if(u>0&&u<1)ring(c,X,Y,sc,ox,GY-120,40+u*190,28+u*130,5-k*2,k?V:VL,(1-u)*.7)}}
  ring(c,X,Y,sc,ox,GY,r,r*.07+10,11,V,.9*fade);ring(c,X,Y,sc,ox,GY,r,r*.07+10,4,VL,.8*fade);if(q>1)ring(c,X,Y,sc,ox,GY,r*.8,r*.06+8,6,V,.55*fade);
  edge(c,X,Y,sc,ox-r,.9*fade,'rgba(140,80,220,.6)');edge(c,X,Y,sc,ox+r,.9*fade,'rgba(140,80,220,.6)');
  marks(c,X,Y,sc,a,d0,ox,SPD,.8,V,f.hs)}
 /* tearing free: soil and dust */
 function tear(c,X,Y,sc,a,f){if(a>1.1)return;const q=GQ(),n=q>1?14:q>0?7:0,rmo=rm(),cols=['#5a4636','#7a5a40','#3e2e22','#8a5ab8'];
  for(let i=0;i<n;i++){const r1=rnd(i,f.t),r2=rnd(i+40,f.t),an=-1.25-(r1-.5)*2.3,sp=220+r2*260,x=f.x+Math.cos(an)*sp*a*(rmo?.5:1),y=GY-8+Math.sin(an)*sp*a+560*a*a,sz=(5+rnd(i+80,f.t)*6)*sc;if(y>GY+6)continue;ell(c,X(x),Y(y),sz,sz*.8,cols[i%4])}
  ring(c,X,Y,sc,f.x,GY,30+a*260,6+a*34,10-a*6,'#cbb08a',(1-a)*.5)}
 /* the scream: darkening, heavy rings, hit marks. The second scream (Potential 7) closes in, in gold, with cracks */
 function shriek(c,X,Y,sc,a,f){const q=GQ(),sec=!!f.second,rmo=rm(),dk=a<.12?a/.12:Math.max(0,1-(a-.12)/.95),al=(sec?.2:.4)*dk*(rmo?.35:1);
  if(al>.01){const cx=X(f.x),cy=Y(GY-100),g=c.createRadialGradient(cx,cy,110*sc,cx,cy,Math.max(cw,ch)*.9);g.addColorStop(0,'rgba(24,8,44,0)');g.addColorStop(1,'rgba(24,8,44,'+al.toFixed(3)+')');c.save();c.fillStyle=g;c.fillRect(0,0,cw,ch);c.fillStyle='rgba(24,8,44,'+(al*.35).toFixed(3)+')';c.fillRect(0,0,cw,ch);c.restore()}
  const R=1700,nR=q>1?3:2;
  for(let k=0;k<nR;k++){const t=a*1.05-k*.12;if(t<=0||t>=1)continue;const rr=sec?R*(1-t):60+t*R,col=sec?(k%2?'#fff4d0':GO):(k%2?VL:V),w=(16-k*4)*(sec?.8:1);
   ring(c,X,Y,sc,f.x,GY,rr,rr*.09+10,w,col,(sec?1-Math.abs(t-.5)*1.2:1-t)*.8);if(q>0)ring(c,X,Y,sc,f.x,GY-110,rr*.9,rr*.16+20,w*.4,col,(1-t)*.5)}
  if(sec&&a<.9&&q>0){c.save();c.strokeStyle=GO;c.lineCap='round';for(let i=0;i<9;i++){const dir=i%2?1:-1,len=(120+rnd(i,f.t)*380)*Math.min(1,a*4);c.globalAlpha=(1-a/.9)*.8;c.lineWidth=(4-i%3)*sc;c.beginPath();c.moveTo(X(f.x),Y(GY));let x=f.x,y=GY;for(let j=1;j<=4;j++){x+=dir*len/4;y+=(rnd(i*7+j,f.t)-.3)*10;c.lineTo(X(x),Y(y))}c.stroke()}c.restore()}
  if(!f.nomarks)marks(c,X,Y,sc,a,0,f.x,3400,1.15,sec?GO:V)}
 /* stunned by the scream: hands on the head, dizzy stars */
 function stun(c,X,Y,sc){if(GQ()<1)return;let n=0;for(const h of B.them){if(h.dead||!(h.mdSt>B.t)||!(h.stun>0))continue;if(++n>24)break;const k=(h.def.scale||1)*(h.big?1.4:1),hy=GY+h.y*.6-(h.def.hb||54)*(h.def.scale||1)*.88,x=X(h.x);
   for(const d of[-1,1]){c.save();c.translate(x+d*9*k*sc,Y(hy)+4*k*sc);c.rotate(d*.5);ell(c,0,0,3.6*k*sc,6.4*k*sc,'#e8b890');c.restore()}
   for(let j=0;j<3;j++){const an=B.t*6+j*2.09;star(c,x+Math.cos(an)*13*k*sc,Y(hy)-13*k*sc+Math.sin(an)*3*k*sc,4.2*k*sc,'#ffe08a',.95)}}}

 /* frenzy: a root slam on a target, the ground crack, the deflection thread, the aura and timer */
 function slam(c,X,Y,sc,a,f){if(a>.55)return;const k=a/.55,cols=['#5a4636','#7a5a40','#3e2e22','#cbb08a'];c.save();c.lineCap='round';
  for(let i=0;i<9;i++){const an=-.15-i*(Math.PI-.3)/8,r1=(8+k*16)*sc,r2=r1+(14+rnd(i,f.t)*22)*sc;c.globalAlpha=(1-k)*.9;c.strokeStyle=i%2?'#3e2a1c':'#e9dfc4';c.lineWidth=(i%2?3:2)*sc;c.beginPath();c.moveTo(X(f.tx)+Math.cos(an)*r1*(i%2?-1:1),Y(GY-6)+Math.sin(an)*r1);c.lineTo(X(f.tx)+Math.cos(an)*r2*(i%2?-1:1),Y(GY-6)+Math.sin(an)*r2);c.stroke()}
  c.globalAlpha=1;if(GQ()>0)for(let i=0;i<8;i++){const an=-.4-rnd(i+9,f.t)*2.3,sp=80+rnd(i+20,f.t)*150,x=f.tx+Math.cos(an)*sp*a*(i%2?1:-1),y=GY-6+Math.sin(an)*sp*a+520*a*a;if(y>GY+4)continue;ell(c,X(x),Y(y),(3.5+rnd(i,f.t)*4)*sc,(3+rnd(i,f.t)*3)*sc,cols[i%4])}
  c.globalAlpha=(1-k)*.9;c.strokeStyle='#2a1a14';c.lineWidth=2.6*sc;for(let i=0;i<3;i++){c.beginPath();let x=f.tx,y=GY;c.moveTo(X(x),Y(y));for(let j=1;j<=3;j++){x+=(i-1)*20*(1+j*.4)+(rnd(i*5+j,f.t)-.5)*8;y+=(rnd(i*3+j,f.t)-.3)*5;c.lineTo(X(x),Y(y))}c.stroke()}
  c.restore()}
 function crack(c,X,Y,sc,a,f){if(a>.9)return;const g=Math.min(1,a*5),fade=1-a/.9;c.save();c.lineCap='round';c.lineJoin='round';
  for(let i=0;i<9;i++){const dir=i%2?1:-1,len=(70+rnd(i,f.t)*190)*g,ww=(6-(i%3))*sc;c.beginPath();c.moveTo(X(f.x),Y(GY+2));let x=f.x,y=GY+2;for(let j=1;j<=5;j++){x+=dir*len/5;y+=(rnd(i*9+j,f.t)-.35)*12;c.lineTo(X(x),Y(y))}c.globalAlpha=fade;c.strokeStyle='#2a1a14';c.lineWidth=ww;c.stroke();c.globalAlpha=fade*.85;c.strokeStyle=V;c.lineWidth=ww*.4;c.stroke()}
  c.restore();ring(c,X,Y,sc,f.x,GY,30+a*320,5+a*40,9*(1-a),'#cbb08a',(1-a)*.6);
  if(GQ()>0)for(let i=0;i<8;i++){const dx=(rnd(i,f.t)-.5)*300*a,dy=-a*60*(.4+rnd(i+30,f.t));ell(c,X(f.x+dx),Y(GY+dy),(7-a*5)*sc,(5-a*3.5)*sc,'rgba(180,150,110,'+(.6*(1-a)).toFixed(2)+')')}}
 function def(c,X,Y,sc,a,f){if(a>.35)return;const k=a/.35,x0=f.x,x1=f.mx;c.save();c.globalAlpha=(1-k)*.9;c.strokeStyle=V;c.lineWidth=4*sc;c.beginPath();c.moveTo(X(x0),Y(GY-60));c.quadraticCurveTo(X((x0+x1)/2),Y(GY-190),X(x1),Y(GY-110));c.stroke();c.restore();star(c,X(x1),Y(GY-110),(14+k*12)*sc,V,1-k);star(c,X(x0),Y(GY-60),9*sc,VL,1-k)}
 function frz(c,X,Y,sc){const q=GQ();for(const u of B.us){if(!u.frz||u.dead)continue;const z=u.frz,left=Math.max(0,(z.end-B.t)/z.dur),x=X(u.x),wd=u.s15&&u.s15.wind||0;
  if(wd>0&&q>=1)ring(c,X,Y,sc,u.x-120,GY,60+wd*150,8+wd*16,3+wd*4,V,.3+wd*.5);
  const w=90*sc,h=7*sc,bx=x-w/2,by=Y(GY-372);rr(c,bx,by,w,h,3*sc,'rgba(30,14,44,.6)');rr(c,bx,by,Math.max(2,w*left),h,3*sc,V)}}
 return{rm,cry,tear,shriek,stun,slam,crack,def,frz}})();
/* Skyroot as a lightning rod: sky to crown (with forks), down the tower, then arcing through each human it chains to; strikes leave rings, sparks and scorch marks */
const SKH=k=>{const v=Math.sin(k*127.1+311.7)*43758.5453;return v-Math.floor(v)};
function skRodDraw(c,X,Y,sc,a,f){const gq=GQ(),big=f.big?1:0,wm=big?1.5:1,life=big?.7:.5,gy=GY-30,q=Math.floor(a*26)*17+f.seed,fl=Math.max(0,1-a/life);
 c.save();c.lineCap='round';c.lineJoin='round';
 if(a<.8){const sa=Math.max(0,1-a/.8);/* scorch marks and shock rings under everything else */
  if(gq>0)f.nodes.forEach((nx,i)=>{const t0=.1+i*.06;if(a<t0)return;const k=Math.min(1,(a-t0)/.35);c.globalAlpha=.4*sa;c.fillStyle='#14161c';c.beginPath();c.ellipse(X(nx),Y(GY-1),(16+10*big)*sc,(4+2*big)*sc,0,0,6.283);c.fill();
   c.globalAlpha=.7*(1-k)*sa;c.strokeStyle='rgba(190,230,255,1)';c.lineWidth=(3+2*big)*sc*(1-k)+.5;c.beginPath();c.ellipse(X(nx),Y(GY-3),(14+(60+40*big)*k)*sc,(3+(12+8*big)*k)*sc,0,0,6.283);c.stroke()});c.globalAlpha=1}
 if(a>=life){c.restore();return}
 const segs=[],jag=(x0,y0,x1,y1,sd,amp,n,lift)=>{c.moveTo(X(x0),Y(y0));for(let i=1;i<n;i++){const u=i/n;c.lineTo(X(x0+(x1-x0)*u+(SKH(sd+i)-.5)*amp),Y(y0+(y1-y0)*u+(SKH(sd+i*7)-.5)*amp*.5-Math.sin(u*Math.PI)*lift))}c.lineTo(X(x1),Y(y1))};
 if(a<.4){segs.push([f.rx+80,f.top-520,f.rx,f.top,60,9,0]);if(gq>0){/* forks off the sky bolt */for(let k=0;k<(big?3:1);k++){const u=.25+SKH(f.seed+k*3)*.55,bx=f.rx+80*(1-u),by=f.top-520+520*u;segs.push([bx,by,bx+(k%2?1:-1)*(90+SKH(k+f.seed)*90),by+120+SKH(k*5+f.seed)*120,30,6,0])}}}
 if(a>.03&&a<.5){segs.push([f.rx,f.top,f.rx+(SKH(q)-.5)*20,gy,40*wm,12,0]);if(gq>0&&big)for(let k=0;k<3;k++){const y0=f.top+(gy-f.top)*(.15+k*.22),dx=(k%2?1:-1)*(50+SKH(q+k)*40);segs.push([f.rx,y0,f.rx+dx,y0+70+SKH(q+k*9)*60,26,6,0])}}
 let px=f.rx;f.nodes.forEach((nx,i)=>{const t0=.1+i*.06;if(a>t0&&a<life)segs.push([px,gy,nx,gy-8,44,8,26]);px=nx});
 for(const [w,col,al] of[[(17*wm)*sc,'rgba(90,170,255,',.3*fl],[(8*wm)*sc,'rgba(180,225,255,',.9*fl],[(3.4*wm)*sc,'rgba(255,255,255,',fl]]){c.strokeStyle=col+al.toFixed(3)+')';c.lineWidth=w;c.beginPath();segs.forEach((g,i)=>jag(g[0],g[1],g[2],g[3],q+i*31,g[4],g[5],g[6]));c.stroke()}
 const gl=(x,y,r,al)=>{const g=c.createRadialGradient(X(x),Y(y),0,X(x),Y(y),r*sc);g.addColorStop(0,'rgba(235,245,255,'+al.toFixed(3)+')');g.addColorStop(.35,'rgba(150,205,255,'+(al*.45).toFixed(3)+')');g.addColorStop(1,'rgba(100,170,255,0)');c.fillStyle=g;c.fillRect(X(x)-r*sc,Y(y)-r*sc,2*r*sc,2*r*sc)};
 if(a<.5)gl(f.rx,f.top,(150+60*big)*(1+a),.95*fl);
 f.nodes.forEach((nx,i)=>{const t0=.1+i*.06;if(a>t0&&a<life){gl(nx,gy-6,(75+30*big)*(1-.3*(a-t0)),.85*fl);if(gq>0){c.strokeStyle='rgba(225,240,255,'+fl.toFixed(3)+')';c.lineWidth=1.6*sc;c.beginPath();for(let k=0;k<(big?7:4);k++){const an=-.2-SKH(k+i*5+q)*2.7,r0=16+SKH(k+q)*12,r1=r0+22+SKH(k*3+i+q)*(big?46:30);c.moveTo(X(nx+Math.cos(an)*r0),Y(gy-6+Math.sin(an)*r0*.7));c.lineTo(X(nx+Math.cos(an)*r1),Y(gy-6+Math.sin(an)*r1*.7))}c.stroke()}}});
 if(big&&a<.12){c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba(215,232,255,'+(.3*(1-a/.12)).toFixed(3)+')';c.fillRect(0,0,c.canvas.width,c.canvas.height)}
 c.restore()}
function s15Draw(c,X,Y,sc){if(!B.s15fx&&!B.tgp&&!B.tgm&&!B.dbP)return;s15Bake();const tt=B.t;try{MDV.stun(c,X,Y,sc);MDV.frz(c,X,Y,sc)}catch(e){}
 const at=(x,y,fn)=>{const m0=c.getTransform();c.save();c.translate(X(x),Y(y));c.scale(-sc,sc);let ok=1;try{fn()}catch(e){ok=0}if(ok)c.restore();else{c.setTransform(m0);c.globalAlpha=1}};
 if(B.dbP)for(const p of B.dbP)at(p.x,GY,()=>SG2.KIND.dragonblood.pool?SG2.KIND.dragonblood.pool(c,tt,tt-p.t,p.R):0);
 if(B.s15fx)for(const f of B.s15fx){const a=tt-f.t;
  if(f.k==='mdShriek'&&a<1.3){try{MDV.shriek(c,X,Y,sc,a,f)}catch(e){}}
  else if(f.k==='mdWhip'&&a<.6){try{MDV.slam(c,X,Y,sc,a,f)}catch(e){}}
  else if(f.k==='mdStomp'&&a<.9){try{MDV.crack(c,X,Y,sc,a,f)}catch(e){}}
  else if(f.k==='mdDef'&&a<.35){try{MDV.def(c,X,Y,sc,a,f)}catch(e){}}
  else if(f.k==='mdCry'&&a<1.2){try{MDV.cry(c,X,Y,sc,a,f)}catch(e){}}
  else if(f.k==='mdEcho'&&a<1.4)at(f.x,GY,()=>{c.save();c.globalAlpha=Math.max(0,.55*(1-a/1.4))*(a<.15?a/.15:1);SG2.KIND.mandrake.draw(c,tt,{tear:1,shriek:1,p:7});c.restore()});
  else if(f.k==='mdTear'&&a<1.1){try{MDV.tear(c,X,Y,sc,a,f)}catch(e){}}
  else if((f.k==='mdPop'||f.k==='mdLand')&&a<.5)at(f.x,GY,()=>f.k==='mdPop'?SG2.KIND.mandrake.pop(c,a):SG2.KIND.mandrake.land(c,a));
  else if(f.k==='dbLand'&&a<.5)at(f.x,GY,()=>SG2.KIND.dragonblood.land(c,a));
  else if(f.k==='dbMist'&&a<1.2)at(f.x,GY,()=>SG2.KIND.dragonblood.mist(c,tt,a,f.R));
  else if(f.k==='skBolt'&&a<.5)at(f.x,GY,()=>SG2.KIND.skyroot.bolt(c,tt,0,0,a,1));
  else if(f.k==='skRod'&&a<.8){try{skRodDraw(c,X,Y,sc,a,f)}catch(e){}}
  else if(f.k==='skStorm'&&a<3)at(f.x,GY-150,()=>SG2.KIND.skyroot.storm(c,tt,a,900));
  else if(f.k==='tgCrash'&&a<.9)at(f.x,GY,()=>SG2.KIND.tallgrass.crash(c,tt,a,f.kind,1))}
 if(B.tgp)for(const p of B.tgp){const a=tt-p.t,fade=Math.max(0,1-(p.life-a)/2);at(p.x,GY,()=>SG2.KIND.tallgrass.patch(c,tt,{grow:Math.min(1,a/.5),atk:p.atk?Math.max(0,1-(tt-(p.lastT||0))/.4):0,fade}))}
 if(B.tgm)for(const m of B.tgm){const f=(tt-m.t)/.9;if(f<0||f>1)continue;at(m.x0,GY,()=>SG2.KIND.tallgrass.thrown(c,tt,m.kind,f,m.x0-m.x1,-60))}}

/* ---------- Tatzelwurm (dive) and Umibozu (undertow) ---------- */
const SEC16={tz:{every:12,first:7,range:1200,r:150,hit:30,min:900,capAtk:20,stun:1.5,under:.6,team:{every:20,r:120,hit:12,stun:.7,min:600,capAtk:12},field:{every:9,r:130,hit:18,stun:1,min:600,capAtk:12},nest:{n:2,gap:.4,hit:15,r:140,stun:1}},
 um:{every:20,first:10,range:800,hit:40,hold:2,bossHold:.8,team:{every:30,range:600,hit:12,hold:1},field:{every:18,hit:20,hold:1.5},whirl:{n:3,hit:20},pool:{every:24,first:5,x:EB+190,r:160,dur:9,pull:80,dps:2.5,teamEvery:36,teamDur:6},exec:25,tideMax:6,tideCd:.05,lev:{every:3,hit:18,r:240,stun:1.2,delay:1.1}}};
for(const k of['tatzelwurm','umibozu']){const K=SG2.KIND[k];S15[k]={K,q:1};DRAW[k]=(c,t,w,a,d,o)=>{o=o||{};let s={};try{s=o.s15?JSON.parse(o.s15):{}}catch(e){}c.save();K.draw(c,t,Object.assign({walk:w?(t*.9)%1:0,atk:a>0?Math.max(0,Math.min(1,1-a)):0,d:d||0},s));c.restore()}}
Object.assign(AMETA,{tatzelwurm:{hb:225,ps:.5,lc:'#d8e0f0'},umibozu:{hb:256,ps:.45,lc:'#5aa0aa'}});
for(const k of['tatzelwurm','umibozu'])Object.assign(P[k],AMETA[k]);
const INFO16={"tatzelwurm": {"pas": "Wild worms: every 20 s a worm bursts out of the ground, flies up and dives on the biggest crowd of humans for 12% of their max HP and a short stun.", "awk": "Wild worms dive every 9 s for 18% and a one-second stun, and they dive faster.", "own": "Every 12 s it bursts out of the ground, rises, turns and dives on the thickest crowd of humans for 30% of their max HP and a 1.5 s stun, and takes the human in the middle under for a moment. Takes 10% less damage. Cannot be knocked back.", "ex": "Breaking up big crowds and stunning them.", "wk": "Does little against a single big human; costs 1900 water."}, "umibozu": {"pas": "Rip current: every 30 s the biggest human near the front line is pulled under and loses 12% of its max HP. Every 36 s a whirlpool opens near the enemy base for 6 s.", "awk": "Every 18 s, and the human loses 20%. Every 24 s a whirlpool opens near the enemy base for 9 s.", "own": "Every 20 s it drags the biggest human under for 40% of its max HP (much less for bosses) and drowns every other human under 25% health. Every kill adds a tide that makes it 5% faster, up to 6. Every 24 s a whirlpool opens near the enemy base: it pulls in humans and wears them down for 9 s. Every 3rd drag the leviathan rises and slams the lane for 18% of max HP and a stun. Takes 10% less damage. Cannot be knocked back.", "ex": "Removing the biggest threat, gathering crowds for area attacks and finishing the weak.", "wk": "Slow against swarms of small humans; costs 2100 water."}},POT16={"tatzelwurm": ["+25% HP and Atk.", "On the field: wild worms every 9 s, 18%.", "In the team: wild worms 12% (every 20 s). A glowing aura surrounds it.", "+12% HP and Atk. Dive every 10 s.", "+12% HP and Atk. Dive radius 180 px.", "+12% HP and Atk. Dive every 8.5 s.", "+10% HP and Atk. Worm nest: every dive is followed by two wild worms, and field worms come in twos. A brilliant halo surrounds it."], "umibozu": ["+25% HP and Atk.", "On the field: rip current every 18 s, 20%.", "In the team: rip current 12% (every 30 s). A glowing aura surrounds it.", "+12% HP and Atk. Undertow every 17 s. Whirlpools last 3 s longer.", "+12% HP and Atk. Undertow takes 45%.", "+12% HP and Atk. Undertow every 14 s.", "+10% HP and Atk. Whirlpool: every 3rd undertow drags 3 more humans for 20%. A brilliant halo surrounds it."]};for(const k in INFO16){SECINFO[k]=INFO16[k];POT_SEC[k]=POT16[k]}
function s16C(k){const m={tz:{dives:0,wild:0,hits:0,dmg:0,crowdSize:0,nest:0},um:{drags:0,dmg:0,held:0,bossDrags:0,whirlpools:0}};return B[k]||(B[k]=m[k])}
function crowd16(from,range,r){const fo=foes15().filter(h=>Math.abs(h.x-from)<=range);let best=null,bn=0;for(const h of fo){const n=fo.filter(q=>Math.abs(q.x-h.x)<r).length;if(n>bn||(n===bn&&best&&h.max>best.max)){bn=n;best=h}}return best?{h:best,n:bn}:null}
function tzDive(x0,cfg,wild,fast,tgt){const c=s16C('tz');const T=tgt||crowd16(x0,SEC16.tz.range,cfg.r);if(!T)return false;c.dives++;if(wild)c.wild++;c.crowdSize=Math.max(c.crowdSize,T.n);
 const dur=wild&&fast?.95:1.05;(B.tzD||(B.tzD=[])).push({x0,tx:T.h.x,t:B.t,dur,wild,cfg,tgt:T.h,done:0});return true}
function tzImpact(d){const c=s16C('tz'),cfg=d.cfg,tx=d.tgt.dead?d.tx:d.tgt.x;fx15({k:'tzCrash',x:tx});
 for(const h of foes15()){if(Math.abs(h.x-tx)>cfg.r)continue;const base=hmx(h)*cfg.hit/100*(h.def.final?1/20:h.def.boss?1/8:1);const dm=(h.def.boss||h.def.final)?base:Math.min(cfg.capAtk*(d.atk||80),Math.max(cfg.min,base));hit(h,dm,null,{noKb:1,noShield:1,quiet:1});c.hits++;c.dmg+=dm;stun15(h,cfg.stun);if(h===d.tgt&&!d.wild)(B.tzU||(B.tzU=[])).push({h,t:B.t,until:B.t+SEC16.tz.under})}}
function tzTick(dt){const def=B.defs.tatzelwurm;if(!def)return;const Z=SEC16.tz,pot=spot('tatzelwurm'),S=src15('tatzelwurm'),real=S&&S.real&&S.u;
 if(real){real.s15=Object.assign(real.s15||{},{p:pot});real.tzC=(real.tzC===undefined?Z.first:real.tzC)-dt;if(real.tzC<=0){const cfg=Object.assign({},Z,{r:pot>=5?180:Z.r});if(tzDive(real.x,{r:cfg.r,hit:Z.hit,min:Z.min,capAtk:Z.capAtk,stun:Z.stun},0,0)){B.tzD[B.tzD.length-1].atk=real.atk;real.tzC=pot>=6?8.5:pot>=4?10:Z.every;if(pot>=7)for(let i=1;i<=Z.nest.n;i++)(B.tzN||(B.tzN=[])).push({t:B.t+1.05+i*Z.nest.gap,x:real.x})}else real.tzC=1}}
 if(B.tzN)B.tzN=B.tzN.filter(n=>{if(B.t<n.t)return true;s16C('tz').nest++;tzDive(n.x,{r:Z.nest.r,hit:Z.nest.hit,min:Z.min,capAtk:Z.capAtk,stun:Z.nest.stun},1,0);return false});
 const cfg=real?Z.field:Z.team;B[TK('tzW')]=(B[TK('tzW')]===undefined?cfg.every*.6:B[TK('tzW')])-dt;if(B[TK('tzW')]<=0){B[TK('tzW')]=cfg.every;const fo=foes15();if(fo.length){const T=crowd16(fo[0].x,2000,cfg.r);const n=real&&pot>=7?2:1;for(let i=0;i<n;i++)if(T)tzDive(T.h.x+300+i*120,cfg,1,!!real,T)}}
 if(B.tzD){for(const d of B.tzD){if(!d.done&&B.t-d.t>=.87*d.dur){d.done=1;d.atk=d.atk||def.atk;tzImpact(d)}}B.tzD=B.tzD.filter(d=>B.t-d.t<d.dur+.9)}
 if(B.tzU)B.tzU=B.tzU.filter(u=>B.t<u.until&&!u.h.dead)}
function umVictim(from,range,notIn){const fo=foes15().filter(h=>Math.abs(h.x-from)<=range&&!(notIn&&notIn.includes(h)));return fo.sort((a,b)=>b.max-a.max)[0]||null}
function umDrag(h,pct,hold,real){const c=s16C('um');c.drags++;if(B.us.some(q=>!q.dead&&q.k==='umibozu'&&ancWorn(q)))hold+=.5;if((h.def.boss||h.def.final)){c.bossDrags++;hold=Math.min(hold,SEC16.um.bossHold)}c.held+=hold;stun15(h,hold);(B.umQ||(B.umQ=[])).push({h,t:B.t,hold,pct,x:h.x});fx15({k:'umDrag',x:h.x,hold})}
const umCl=x=>Math.max(0,Math.min(1,x)),umSm=x=>{x=umCl(x);return x*x*(3-2*x)};function umTideUp(c){c.tide=Math.min(SEC16.um.tideMax,(c.tide||0)+1)}
function umExec(c){for(const h of foes15()){if(h.def.boss||h.def.final||h.hp>hmx(h)*SEC16.um.exec/100)continue;hit(h,h.hp+1,null,{noKb:1,noShield:1,quiet:1});c.execs=(c.execs||0)+1;umTideUp(c);(B.umQ||(B.umQ=[])).push({h,t:B.t,hold:.9,pct:0,x:h.x,d:1})}}
function umPoolTick(dt,real,c){const M=SEC16.um,P=M.pool;if(!ANC2){B.umP=(B.umP||[]).filter(p=>B.t-p.t<p.dur+.6);B.umPT=(B.umPT||0)-dt;const k=B.t;for(const p of B.umP){if(k-p.t>p.dur)continue;for(const h of foes15()){const dx=p.x-h.x;if(Math.abs(dx)>P.r||h.husk)continue;const f=h.def.final?0:h.def.boss?.4:1;const st=Math.min(Math.abs(dx),P.pull*f*dt);h.x+=Math.sign(dx)*st}}
 if(B.umPT<=0){B.umPT=.5;for(const p of B.umP){if(B.t-p.t>p.dur)continue;for(const h of foes15()){if(Math.abs(p.x-h.x)>P.r)continue;const dm=pd15(h,P.dps*.5);hit(h,dm,null,{noKb:1,noShield:1,quiet:1});c.dmg+=dm}}}}
 B[TK('umPS')]=(B[TK('umPS')]===undefined?(real?P.first:P.first+4):B[TK('umPS')])-dt;if(B[TK('umPS')]<=0){B[TK('umPS')]=real?P.every:P.teamEvery;if(foes15().length||1){(B.umP||(B.umP=[])).push({x:P.x,t:B.t,dur:real?P.dur+(spot('umibozu')>=4?3:0):P.teamDur});c.pools=(c.pools||0)+1}}}
function umTick(dt){const def=B.defs.umibozu;if(!def)return;const M=SEC16.um,pot=spot('umibozu'),S=src15('umibozu'),real=S&&S.real&&S.u,c=s16C('um');
 if(real){real.s15=Object.assign(real.s15||{},{p:pot});real.umC=(real.umC===undefined?M.first:real.umC)-dt*(1+(c.tide||0)*M.tideCd);umPoolTick(dt,1,c);if(real.umC<=0){const h=umVictim(real.x,M.range);if(h){real.umC=pot>=6?14:pot>=4?17:M.every;real.umN=(real.umN||0)+1;const pc=pot>=5?45:M.hit;umDrag(h,pc,M.hold);umExec(c);if(real.umN%M.lev.every===0){(B.umLev||(B.umLev=[])).push({x:h.x,t:B.t,done:0});c.leviathans=(c.leviathans||0)+1}if(pot>=7&&real.umN%3===0){const got=[h];for(let i=0;i<M.whirl.n;i++){const o=umVictim(real.x,M.range,got);if(o){got.push(o);umDrag(o,M.whirl.hit,M.hold);c.whirlpools+=i?0:1}}}}else real.umC=1}}
 if(!real)umPoolTick(dt,0,c);
 const cfg=real?M.field:M.team;B[TK('umR')]=(B[TK('umR')]===undefined?cfg.every*.5:B[TK('umR')])-dt;if(B[TK('umR')]<=0){B[TK('umR')]=cfg.every;const fo=foes15();if(fo.length){const fx0=Math.max(...fo.map(h=>h.x));const h=umVictim(fx0,cfg.range||600);if(h)umDrag(h,cfg.hit,cfg.hold)}}
 if(B.umLev&&!ANC2){for(const q of B.umLev){if(!q.done&&B.t-q.t>=M.lev.delay){q.done=1;B.shake=Math.max(B.shake||0,.5);for(const h of foes15()){if(Math.abs(h.x-q.x)>M.lev.r)continue;const dm=pd15(h,M.lev.hit);hit(h,dm,null,{noKb:1,noShield:1,quiet:1});c.dmg+=dm;stun15(h,M.lev.stun)}}}B.umLev=B.umLev.filter(q=>B.t-q.t<3)}
 if(B.umQ){for(const q of B.umQ){if(!q.d&&B.t>=q.t+q.hold){q.d=1;if(!q.h.dead){const dm=pd15(q.h,q.pct);hit(q.h,dm,null,{noKb:1,noShield:1,quiet:1});c.dmg+=dm;if(q.h.dead)umTideUp(c);umExec(c)}}}B.umQ=B.umQ.filter(q=>B.t-q.t<q.hold+.6)}}
function s16Tick(dt){if(!B.us)return;dmAs(ANC2?'theketapang':'tatzelwurm',()=>tzTick(dt));dmAs(ANC2?'theketapang':'umibozu',()=>umTick(dt))}
const t0=(t,k)=>t*(2+k*.3)+k;function s16Draw(c,X,Y,sc){if(!B.tzD&&!B.umQ&&!B.umP&&!B.umLev&&!(B.s15fx&&B.s15fx.some(f=>f.k==='tzCrash')))return;s15Bake();const tt=B.t,at=(x,y,fn)=>{const m0=c.getTransform();c.save();c.translate(X(x),Y(y));c.scale(-sc,sc);let ok=1;try{fn()}catch(e){ok=0}if(ok)c.restore();else{c.setTransform(m0);c.globalAlpha=1}};
 if(B.tzD)for(const d of B.tzD){const a=tt-d.t,p=Math.min(1,a/d.dur);if(a<0||p>=1&&a>d.dur+.4)continue;at(d.x0,GY,()=>{const K=SG2.KIND.tatzelwurm;if(a<.8)K.burstFx(c,a);if(p<1)K.dive(c,tt,{p,dx:d.x0-d.tx,wild:d.wild})})}
 if(B.s15fx)for(const f of B.s15fx){const a=tt-f.t;if(f.k==='tzCrash'&&a<1)at(f.x,GY,()=>SG2.KIND.tatzelwurm.crash(c,a))}
 if(B.tzU)for(const u of B.tzU)at(u.h.x,GY,()=>{const K=SG2.KIND.tatzelwurm,a=tt-u.t;K.hole(c,tt,a,SEC16.tz.under)});
 if(B.umP)for(const p of B.umP){const a=tt-p.t,R=SEC16.um.pool.r,e=umSm(umCl(a/.6))*(1-umSm(umCl((a-p.dur)/.6)));if(e<=0)continue;at(p.x,GY,()=>{c.save();c.globalAlpha=.85*e;ell(c,0,6,R*e*1.05,R*.2*e,'#0a1c24');for(let k=0;k<5;k++){const rr=R*e*(1-k*.17);c.globalAlpha=e*(.8-k*.12);c.beginPath();c.ellipse(0,6,rr,rr*.2,0,t0(tt,k),t0(tt,k)+4.2);c.lineWidth=4;c.strokeStyle=k%2?'#a8d8d0':'#5aa0aa';c.stroke()}c.restore()})}
 if(B.umLev)for(const q of B.umLev){const a=tt-q.t,D=SEC16.um.lev.delay,e=umSm(umCl(a/.9)),f=umSm(umCl((a-D-.5)/.8));const y=(1-e+f)*330;if(y>=329)continue;at(q.x,GY,()=>{c.save();c.beginPath();c.rect(-500,-700,1000,700);c.clip();c.translate(0,y);c.scale(1.3,1.3);SG2.KIND.umibozu.draw(c,tt,{walk:0,atk:a>D&&a<D+.4?1-(a-D)/.4:0,d:0});c.restore();if(a>D&&a<D+.6){const k=(a-D)/.6;c.save();c.globalAlpha=1-k;c.beginPath();c.ellipse(0,4,SEC16.um.lev.r*k,26*k,0,0,6.3);c.lineWidth=6;c.strokeStyle='#a8d8d0';c.stroke();c.restore()}})}
 if(B.umQ)for(const q of B.umQ){const a=tt-q.t;if(q.h.dead&&a>q.hold)continue;at(q.h.x,GY,()=>{const K=SG2.KIND.umibozu;K.pool(c,tt,Math.max(a,.2),q.hold);K.grab(c,tt,a,q.hold)})}}
