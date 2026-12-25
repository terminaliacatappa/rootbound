/*§§ =========================================================================
   71. Mythic powers of Gardens 15 to 21    (src/js/71-mythic-powers.js)
   M2C (stats per battle) and m2Tick/m2Draw: Bristlecone, Olive, Opuntia,
   Bur Oak, Giant Kelp, Kudzu and the Garden 21 mechanics (Haritaki cure,
   Arjuna heartbeat).
   ========================================================================= §§*/
/* ===== Garden 15-20 Mythic powers ===== */
const M2C=k=>B['m2_'+k]||(B['m2_'+k]=({bc:{rings:0,maxRings:0,pulses:0,healed:0},ol:{stumps:0,saplings:0,healed:0,leaps:0},op:{pads:0,stings:0,dmg:0,bursts:0},bo:{triggers:0,acorns:0,cooled:0,dmg:0},gk:{length:0,dmg:0,healed:0},kz:{vines:0,buffed:0,dmg:0,pods:0},ar:{beats:0,great:0,healed:0}})[k]);
function m2Sync(){B.bc=M2C('bc');B.ol=M2C('ol');B.op=M2C('op');B.bo=M2C('bo');B.gk=M2C('gk');B.kz=M2C('kz');B.ar=M2C('ar')}
const m2Base=u=>u.def&&u.def.base,m2Form=u=>u.def&&u.def.form||'normal';
const m2Live=q=>q&&!q.dead&&!q.husk&&!q.ghost&&!q.owner&&!(q.def&&(q.def.summonOnly||q.def.comp));
function m2Fx(a){(B.m2fx||(B.m2fx=[])).push(Object.assign({t:B.t,dur:.9},a))}
function m2Own(u){if(!u.m2o){u.m2o=1;u.fx=Object.assign({},u.fx);if(u.fx.guardAura)u.fx.guardAura=Object.assign({},u.fx.guardAura);if(u.fx.atkAura)u.fx.atkAura=Object.assign({},u.fx.atkAura);u.m2g0=u.fx.guardAura?[u.fx.guardAura.r,u.fx.guardAura.dmgCutPct]:null;u.m2a0=u.fx.atkAura?u.fx.atkAura.pct:null}}
/* Bristlecone */
const bcPer=u=>spot(u.k)>=4?5:4,bcMax=u=>spot(u.k)>=6?12:10,bcEvery=u=>{const p=spot(u.k);return p>=5?24:p>=2?27:30};
/* Kudzu */
function kzVines(u){const p=spot(u.k),R=p>=2?300:250,mx=p>=5?10:8;u.kzV=B.us.filter(q=>q!==u&&m2Live(q)&&Math.abs(q.x-u.x)<=R).sort((a,b)=>Math.abs(a.x-u.x)-Math.abs(b.x-u.x)).slice(0,mx);return u.kzV}
const kzAtk=u=>spot(u.k)>=4?4:3,kzHp=u=>spot(u.k)>=6?4:3;
function m2Aura(){if(!B||!B.us)return;for(const q of B.us)q.mB=0;
 for(const u of B.us){if(u.dead||u.husk||!m2Base(u))continue;const b=m2Base(u);
  if(b==='bristlecone'){const r=u.bcR||0,pc=bcPer(u);u.fort+=r*pc;u.mB+=r*pc}
  else if(b==='kudzu'){const v=kzVines(u),a=kzAtk(u);u.fort+=v.length*kzHp(u);for(const q of v)q.mB+=a}}
 if(B.opP&&B.opP.length)for(const q of B.us){if(!m2Live(q))continue;if(B.opP.some(pd=>pd.bloom&&!pd.u.dead&&Math.abs(pd.x-q.x)<120))q.mB+=10}}
/* ---------- Garden 21 mechanics: Haritaki cure, Arjuna heartbeat ---------- */
const arEvery=u=>{const p=spot(u.k);return p>=5?6:p>=2?7:8};
function arBeat(u,dt){if(u.away)return;const f=m2Form(u),pot=spot(u.k);u.arN=u.arN||0;let iv=arEvery(u);if(f==='flowering')iv=Math.max(3,iv*Math.pow(.93,u.arN));
 if(u.arT==null)u.arT=Math.min(iv,3);u.arT-=dt;if(u.arT>0)return;
 u.arT=iv;u.arN++;const great=pot>=7&&u.arN%5===0,heal=great?.15:pot>=6?.08:pot>=4?.06:.04,c=M2C('ar');u.arB=B.t;c.beats++;if(great)c.great++;
 for(const q of B.us){if(q.dead||q.husk||q.ghost||q.away)continue;if(q.hp<q.max){const a=q.max*heal;c.healed+=a;healFx(q,a)}if(q!==u&&!(q.def&&(q.def.summonOnly||q.def.comp))){q.cool=Math.min(q.cool,0);if(great)q.arG=B.t+.8}}
 if(f==='fruiting')for(const h of B.them)if(!h.dead&&!h.husk&&Math.abs(h.x-u.x)<=360)push(h,(h.def.boss||h.def.final)?40:130);
 m2Fx({k:'pulse',x:u.x,dur:1.1,big:great?1:0});float(u.x,GY-(u.def.hb||195)-14,great?'Great beat!':'Thump','#e86a3a')}
function g21Tick(dt){if(!B||!B.us||B.over)return;
 for(const u of B.us){if(u.dead||u.husk)continue;DM.k=dmKey(u);
  if(u.fx.cureAura){const c=u.fx.cureAura;u.cuT=(u.cuT||0)-dt;if(u.cuT<=0){u.cuT=c.every;for(const q of B.us)if(!q.dead&&!q.husk&&Math.abs(q.x-u.x)<=c.r){if(q.burn>0){q.burn=0;q.damp=3;fireC().cleanses++;float(q.x,GY-(q.def.hb||54)-28,'Cured!','#5ee07a')}if(q.poisT>0)q.poisT=0}}}
  if(u.def&&u.def.base==='arjuna'&&!u.side)arBeat(u,dt)}}
/* Olive */
function olStump(o){const f=m2Form(o),allow=f==='fruiting'?2:1,used=o.olU||0;if(used>=allow||o.away)return false;const pot=spot(o.k),T=used?8:(pot>=6?11:pot>=2?13:15),n=pot>=7?8:pot>=4?5:4;o.olU=used+1;
 const i=B.us.indexOf(o);if(i>=0)B.us.splice(i,1);o.away=1;o.lp=null;(B.olS||(B.olS=[])).push({u:o,t:T,T,x:o.x,n});const c=M2C('ol');c.stumps++;
 const mend=(f==='flowering'?4:2)+(pot>=5?1:0);
 for(let k=0;k<n;k++){const q=mk(P.oliveShoot,'oliveShoot',0,o.x+(k-(n-1)/2)*22);q.owner=o;q.hp=q.max=Math.max(1,Math.round(o.max*.2));q.life=15;q.olSap=1;q.mend=mend;q.mT=0;B.us.push(q);c.saplings++}
 float(o.x,GY-150,'Stump! Shoots grow','#7a9a3a');return true}
function oakCool(q){if(q.burn>0||q.damp>0){q.burn=0;q.damp=3;M2C('bo').cooled++;float(q.x,GY-(q.def.hb||54)-28,'Cooled!','#5ee07a');m2Fx({k:'steam',x:q.x,dur:.9,h:q.def.hb||80})}}
function oakAcorn(o,tg,dmg,spl){(B.m2p||(B.m2p=[])).push({o,tg,t:0,dur:.5,dmg,spl,x0:o.x,y0:-(o.def.hb||54)*.6,big:dmg>o.atk*4.5});M2C('bo').acorns++}
function oakHit(q,src){if(!B||!B.us||q.side||q.dead)return;for(const o of B.us){if(o.dead||m2Base(o)!=='buroak')continue;DM.k=dmKey(o);const pot=spot(o.k),rng=pot>=5?480:400;if(Math.abs(o.x-q.x)>rng||(o.boT||0)>B.t)continue;
  o.boT=B.t+(pot>=6?3:pot>=2?3.5:4);const c=M2C('bo');c.triggers++;const f=m2Form(o),mul=pot>=4?5:4;let tg=(src&&typeof src==='object'&&src.side&&!src.dead)?src:null;const foes=B.them.filter(h=>!h.dead&&!h.husk&&h.hp>0).sort((a,b)=>Math.abs(a.x-o.x)-Math.abs(b.x-o.x));if(!tg)tg=foes[0];
  if(pot>=7){for(const h of foes.slice(0,5))oakAcorn(o,h,o.atk*mul*.8,f==='flowering'?50:0);for(const w of B.us)if(!w.dead&&!w.side&&Math.abs(w.x-o.x)<=rng)oakCool(w)}
  else{if(tg)oakAcorn(o,tg,o.atk*mul,f==='flowering'?50:0);if(f==='fruiting'){healFx(q,q.max*.05)}else oakCool(q)}
  float(o.x,GY-(o.def.hb||54)-12,'Acorn!','#d8b04a')}}
{const o0=igniteP;igniteP=function(u,src){const b=u.burn;const r=o0.apply(this,arguments);try{if(u.burn>0&&!(b>0)&&!u.side)oakHit(u,src)}catch(e){}return r};}
/* Kelp */
const gkLen=u=>spot(u.k)>=5?560:480,gkStep=u=>spot(u.k)>=2?2.5:3,gkDmg=u=>spot(u.k)>=4?1.8:1.5,gkCut=u=>spot(u.k)>=6?25:20;
const opBoom=pd=>{const own=pd.u,pot=spot(own.k),R=90;M2C('op').bursts++;m2Fx({k:'opb',x:pd.x,dur:.7,R});const d=2*own.atk;for(const h of B.them)if(!h.dead&&!h.husk&&Math.abs(h.x-pd.x)<=R){hit(h,d,own,{noKb:1,quiet:1});M2C('op').dmg+=d}for(const q of B.us)if(m2Live(q)&&q.hp<q.max&&Math.abs(q.x-pd.x)<=R+70){const a=q.max*(pot>=4?.08:.06);healFx(q,a)}};
function m2Tick(dt){if(!B||!B.us||!B.them)return;m2Sync();const t=B.t;
 // 1) rings
 for(const u of B.us){if(u.dead||u.husk||!m2Base(u))continue;DM.k=dmKey(u);const b=m2Base(u),pot=spot(u.k);
  if(b==='bristlecone'){m2Own(u);const mx=bcMax(u);u.bcT=(u.bcT||0)+dt;if(u.bcT>=bcEvery(u)){u.bcT=0;if((u.bcR||0)<mx){u.bcR=(u.bcR||0)+1;M2C('bc').rings++;float(u.x,GY-(u.def.hb||150)-14,'Ring '+u.bcR,'#e8c860');m2Fx({k:'pulse',x:u.x,dur:.8})}}
   M2C('bc').maxRings=Math.max(M2C('bc').maxRings,u.bcR||0);const r=u.bcR||0;
   if(u.m2g0){u.fx.guardAura.r=Math.min(420,u.m2g0[0]+20*r);u.fx.guardAura.dmgCutPct=Math.min(25,u.m2g0[1]+r)}
   if(u.m2a0!=null)u.fx.atkAura.pct=Math.min(40,u.m2a0+2*r);
   if(pot>=7){u.bcP=(u.bcP||0)+dt;if(u.bcP>=30){u.bcP=0;M2C('bc').pulses++;m2Fx({k:'pulse',x:u.x,dur:1.2,col:'#ffe27a',big:1});for(const q of B.us)if(m2Live(q)&&q.hp<q.max){const a=q.max*.04;M2C('bc').healed+=a;healFx(q,a)}float(u.x,GY-(u.def.hb||150)-30,'Five thousand years','#ffe27a')}}}
  else if(b==='olive'){if(u.olCutT>0)u.olCutT-=dt;
   if(u.lp){const lp=u.lp;lp.age+=dt;const f=Math.min(1,lp.age/.8);u.x=lp.x0+(lp.x1-lp.x0)*f;u.s15=Object.assign(u.s15||{},{});if(f>=.8&&!lp.landed){lp.landed=1;M2C('ol').leaps++;m2Fx({k:'leaf',x:u.x,dur:.8});for(const h of B.them)if(!h.dead&&!h.husk&&Math.abs(h.x-u.x)<80){hit(h,pd15(h,3),null,{noKb:1,noShield:1,quiet:1});stun15(h,.5)}}if(f>=1)u.lp=null}}
  else if(b==='opuntia'){m2Own(u);const mx=pot>=6?8:6,ev=pot>=2?9:10,life=pot>=4?26:20;u.opT=(u.opT||0)+dt;const P7=pot>=7;
   const drop=n=>{for(let i=0;i<n;i++){const pads=(B.opP||(B.opP=[])).filter(pd=>pd.u===u);if(pads.length>=mx){const old=pads[0];B.opP.splice(B.opP.indexOf(old),1);opBoom(old)}B.opP.push({u,x:Math.max(EB+40,u.x-50-Math.random()*(P7?240:150)),t0:t,life,hp:1,bloom:m2Form(u)==='flowering',fruit:m2Form(u)==='fruiting',hitT:new Map(),id:Math.random()});M2C('op').pads++}};
   if(u.opT>=ev){u.opT=0;drop(1)}if(P7){u.opP7=(u.opP7||0)+dt;if(u.opP7>=30){u.opP7=0;drop(6)}}}
  else if(b==='kelp'||b==='giantkelp'){m2Own(u);let F=(B.gkF||(B.gkF=[])).find(f=>f.u===u);if(!F){F={u,L:0,T:0,cat:0,cT:0,x:u.x};B.gkF.push(F)}F.x=u.x}
  else if(b==='kudzu'){m2Own(u);const v=u.kzV||[],f=m2Form(u);M2C('kz').vines=Math.max(M2C('kz').vines,v.length);M2C('kz').buffed=Math.max(M2C('kz').buffed,v.length);
   if(f==='flowering'){u.kzH=(u.kzH||0)+dt;if(u.kzH>=2){u.kzH=0;for(const q of v)if(q.hp<q.max)healFx(q,q.max*.016)}}
   const prev=u.kzPrev||[];if(f==='fruiting')for(const q of prev)if(q.dead&&!q.kzPod){q.kzPod=1;M2C('kz').pods++;m2Fx({k:'pod',x:q.x,dur:.7});for(const h of B.them)if(!h.dead&&!h.husk&&Math.abs(h.x-q.x)<80){const d=u.atk*3;hit(h,d,u,{noKb:1,quiet:1});M2C('kz').dmg+=d}}
   u.kzPrev=v.slice();
   if(pot>=7){u.kzS=(u.kzS||0)+dt;if(u.kzS>=.5){const s=u.kzS;u.kzS=0;u.kzB2=[];for(const h of B.them)if(!h.dead&&!h.husk&&v.some(q=>Math.abs(q.x-h.x)<80)){u.kzB2.push(h);const d=pd15(h,2)*s;hit(h,d,null,{noKb:1,noShield:1,quiet:1});M2C('kz').dmg+=d}}}}}
 if(B.m2p)for(const p of B.m2p.slice()){p.t+=dt;if(p.t>=p.dur){B.m2p.splice(B.m2p.indexOf(p),1);const tg=p.tg,tx=tg.x;for(const h of B.them)if(!h.dead&&!h.husk&&(h===tg||(p.spl&&Math.abs(h.x-tx)<=p.spl))){hit(h,p.dmg,p.o,{proj:1,quiet:1});M2C('bo').dmg+=p.dmg}m2Fx({k:'pop',x:tx,dur:.6,R:p.spl?50:34})}}
 // 2) olive stumps: timers, regrow
 if(B.olS)for(const a of B.olS.slice()){a.t-=dt;if(a.t<=0){B.olS.splice(B.olS.indexOf(a),1);const u=a.u,pot=spot(u.k);u.away=0;u.dead=0;u.kb=0;u.kbV=0;u.held=0;u.hp=u.max;u.fullT=.6;const near=B.them.filter(h=>!h.dead&&!h.husk).sort((x,y)=>x.x-y.x)[0];const x1=Math.max(EB+60,Math.min(a.x-30,near?Math.max(a.x-560,near.x+70):a.x-560));u.x=a.x;u.lp={x0:a.x,x1,age:0};B.us.push(u);float(u.x,GY-170,'Regrown!','#7a9a3a');
   if(pot>=7){m2Fx({k:'ring',x:u.x,dur:8});for(const q of B.us)if(m2Live(q)&&Math.abs(q.x-a.x)<300)q.olCutT=8}}}
 for(const q of B.us)if(q.fullT>0){q.fullT-=dt;q.hp=q.max}
 // saplings
 for(const q of B.us){if(!q.olSap||q.dead)continue;DM.k=dmKey(q);q.life-=dt;q.mT+=dt;if(q.mT>=1){q.mT=0;for(const w of B.us)if(m2Live(w)&&w.hp<w.max&&Math.abs(w.x-q.x)<=160){const a=w.max*q.mend/100;M2C('ol').healed+=a;healFx(w,a)}}if(q.life<=0)hit(q,q.max*10,null,{noKb:1,quiet:1,noDm:1})}
 // 3) opuntia pads
 if(B.opP){for(const pd of B.opP.slice()){DM.k=dmKey(pd.u);const own=pd.u,age=t-pd.t0,pot=spot(own.k),R=pot>=7?60:40,mul=pot>=5?2:1.5;let gone=age>=pd.life||pd.hp<=0;
   if(!gone)for(const h of B.them){if(h.dead||h.husk)continue;if(Math.abs(h.x-pd.x)>R)continue;const l=pd.hitT.get(h)||0;if(t-l<1.5)continue;pd.hitT.set(h,t);const d=mul*own.atk;hit(h,d,own,{noKb:1,quiet:1});const c=M2C('op');c.stings++;c.dmg+=d;m2Fx({k:'sting',x:h.x,dur:.35});if(pd.fruit){pd.hp-=.1;if(pd.hp<=0){gone=true;break}}}
   if(gone){B.opP.splice(B.opP.indexOf(pd),1);opBoom(pd)}}}
 // 4) kelp forests
 if(B.gkF){for(const q of B.us){q.kelpC=0;q.kelpR=0}
  for(const F of B.gkF.slice()){DM.k=dmKey(F.u);const u=F.u,alive=!u.dead&&!u.away&&B.us.includes(u),pot=spot(u.k),mx=gkLen(u),st=gkStep(u);
   F.T+=dt;if(F.T>=st){F.T=0;F.L=alive?Math.min(mx,F.L+40):Math.max(0,F.L-40)}
   if(alive&&pot>=7){F.cT+=dt;if(F.cat>0){F.cat-=dt}else if(F.cT>=40){F.cT=0;F.cat=20;float(u.x,GY-190,'Kelp cathedral','#5ac8a0')}}
   if(!alive&&F.L<=0){B.gkF.splice(B.gkF.indexOf(F),1);continue}
   const L=F.cat>0?Math.max(F.L,F.x-(EB+20)):F.L;M2C('gk').length=Math.max(M2C('gk').length,Math.round(L));const x1=F.x-L,x0=F.x+20;
   F.tT=(F.tT||0)+dt;const tick=F.tT>=.5,s=F.tT;if(tick)F.tT=0;const f=alive?m2Form(u):'normal';
   for(const q of B.us){if(q.dead||q.husk||q.owner||q.x<x1||q.x>x0)continue;q.kelpC=Math.max(q.kelpC,gkCut(u));if(f==='fruiting')q.kelpR=30}
   if(tick){for(const h of B.them){if(h.dead||h.husk||h.x<x1||h.x>x0)continue;const d=pd15(h,gkDmg(u))*s;hit(h,d,null,{noKb:1,noShield:1,quiet:1});M2C('gk').dmg+=d}
    if(alive&&f==='flowering'){F.hT=(F.hT||0)+s;if(F.hT>=1){const s2=F.hT;F.hT=0;for(const q of B.us)if(m2Live(q)&&q.hp<q.max&&q.x>=x1&&q.x<=x0){const a=q.max*.02*s2;M2C('gk').healed+=a;healFx(q,a)}}}}
   F.drawL=L}}
}
const m2At=(c,X,Y,sc)=>(x,y,fn)=>{const m0=c.getTransform();c.save();c.translate(X(x),Y(y));c.scale(-sc,sc);let ok=1;try{fn()}catch(e){ok=0}if(ok)c.restore();else{c.setTransform(m0);c.globalAlpha=1}};
function kLayer(F,key,span,gr,tt,fn){const ox=70,oy=260,w=Math.min(1100,Math.ceil(span+ox+70)),h=oy+30,iv=GQ()>=2?.1:.25;let K=F['kc'+key];if(!K||K.w!==w||Math.abs(K.gr-gr)>.01||tt-K.t>iv||tt<K.t){if(!K){K={cv:document.createElement('canvas')};F['kc'+key]=K}if(K.cv.width!==w||K.cv.height!==h){K.cv.width=w;K.cv.height=h}const g=K.cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.translate(ox,oy);try{fn(g)}catch(e){}K.w=w;K.gr=gr;K.t=tt}return K.cv}
function kDraw(c,F,key,span,gr,tt,fn){const cv=kLayer(F,key,span,gr,tt,fn);c.drawImage(cv,-70,-260)}
function m2Back(c,X,Y,sc){if(!B||!B.gkF||typeof MYF==='undefined'||GQ()<=1)return;const at=m2At(c,X,Y,sc),tt=B.t;for(const F of B.gkF){const L=F.drawL||0;if(L<8)continue;const span=Math.max(L,gkLen(F.u)),gr=Math.min(1,L/span);at(F.x,GY,()=>kDraw(c,F,'b',span,gr,tt,g=>MYF.KP.back(g,tt,0,span,gr)))}}
function m2Low(c,X,Y,sc){if(!B||!B.gkF)return;const at=m2At(c,X,Y,sc);for(const F of B.gkF){const L=F.drawL||0;if(L<8)continue;at(F.x,GY,()=>{c.save();const g=c.createLinearGradient(0,0,0,-90);g.addColorStop(0,'rgba(42,160,150,.26)');g.addColorStop(1,'rgba(42,138,138,0)');c.fillStyle=g;c.fillRect(0,-90,L,90);const e=c.createLinearGradient(L-40,0,L,0);e.addColorStop(0,'rgba(80,120,50,.8)');e.addColorStop(1,'rgba(95,106,42,0)');c.fillStyle='rgba(80,120,50,.8)';c.fillRect(0,-5,Math.max(0,L-40),5);c.fillStyle=e;c.fillRect(Math.max(0,L-40),-5,Math.min(L,40),5);c.globalAlpha=.9;c.fillStyle='#5f7a2a';for(let x=20;x<L-10;x+=46){const h=34+((x*7)%5)*7,w=x>L-60?(L-10-x)/50:1;if(w<=0)continue;const hh=h*Math.min(1,w),sw=Math.sin(B.t*1.6+x*.07)*4;c.beginPath();c.moveTo(x-5,0);c.quadraticCurveTo(x-2+sw*.4,-hh*.5,x+sw,-hh);c.quadraticCurveTo(x+4+sw*.4,-hh*.5,x+5,0);c.closePath();c.fill()}c.restore()})}}
function m2Draw(c,X,Y,sc){if(!B||typeof MYF==='undefined')return;if(GQ()===0){m2Low(c,X,Y,sc);return}const tt=B.t,at=m2At(c,X,Y,sc);
 for(const u of B.us){if(u.dead)continue;const b=m2Base(u);
  if(b==='bristlecone'&&u.bcR>0)at(u.x,GY,()=>MYF.BP.rings(c,tt,u.bcR,u.bcR>=bcMax(u)?1:0));
  if(b==='olive'&&u.lp){const f=Math.min(1,u.lp.age/.8);at(u.x,GY,()=>MYF.OL.leapTrail(c,tt,f))}
  if(b==='kudzu'&&u.kzV){let kn=0;const kcap=GQ()>=3?10:GQ()>=2?6:3;for(const q of u.kzV){if(q.dead)continue;if(++kn>kcap)break;const hh=Math.min(q.def.hb||60,150);at(q.x,GY,()=>MYF.KZ.vines(c,tt,1,18,hh,1));if(GQ()>=2)at(u.x,GY,()=>MYF.KZ.link(c,tt,u.x-q.x,-hh*.5,1))}if(u.kzB2)for(const h of u.kzB2)at(h.x,GY,()=>MYF.KZ.human(c,tt,1,Math.min(h.def.hb||60,150)))}
  if(b==='opuntia'&&spot(u.k)>=7&&B.opP)for(const pd of B.opP)if(pd.u===u)at(pd.x,GY,()=>MYF.OP.ring(c,tt,60))}
 if(B.olS)for(const a of B.olS){const age=a.T-a.t,f=age/a.T;at(a.x,GY,()=>{MYF.OL.stump(c,tt,Math.min(1,age/.6),Math.min(1,f*1.4));MYF.OL.timer(c,tt,f);if(a.t<.8)MYF.OL.regrow(c,tt,1-a.t/.8,()=>{})})}
 if(B.opP)for(const pd of B.opP){const age=tt-pd.t0;at(pd.x,GY,()=>MYF.OP.pad(c,tt,{age,form:pd.fruit?2:pd.bloom?1:0,fade:Math.max(0,Math.min(1,pd.life-age))}))}
 if(B.gkF)for(const F of B.gkF){const L=F.drawL||0;if(L<8)continue;const span=Math.max(L,gkLen(F.u)),gr=Math.min(1,L/span),f=F.u.dead?'normal':m2Form(F.u);at(F.x,GY,()=>{kDraw(c,F,'f',span,gr,tt,g=>{MYF.KP.front(g,tt,0,span,gr);if(f==='fruiting')MYF.KP.canopy(g,tt,0,span,gr)});if(f==='flowering'&&GQ()>=2)MYF.KP.bubbles(c,tt,0,span,gr,true)});for(const h of B.them)if(!h.dead&&!h.husk&&h.x<=F.x+20&&h.x>=F.x-L)at(h.x,GY,()=>MYF.KP.nip(c,tt))}
 if(B.m2p)for(const p of B.m2p){const f=Math.min(1,p.t/p.dur);at(p.x0,GY,()=>MYF.BO.acorn(c,0,p.y0,p.x0-p.tg.x,-30,f,p.big?2:1))}
 if(B.m2fx){B.m2fx=B.m2fx.filter(e=>tt-e.t<e.dur);for(const e of B.m2fx){const age=(tt-e.t)/e.dur;at(e.x,GY,()=>{if(e.k==='pulse')MYF.BP.pulse(c,age,e.big?420:160);else if(e.k==='leaf')MYF.OL.land(c,age);else if(e.k==='ring')MYF.OL.leafRing(c,tt,Math.min(1,age*8),300,age>.12?1:0);else if(e.k==='pop')MYF.BO.burst(c,age,e.R||34);else if(e.k==='steam')MYF.BO.cool(c,tt,age,e.h||80);else if(e.k==='sting')MYF.OP.sting(c,age);else if(e.k==='opb')MYF.OP.burst(c,age,e.R||60);else if(e.k==='pod')MYF.KZ.pod(c,age,80)})}}}

/* unit changes: real powers replace the stand-ins */
(()=>{const D={
 bristlecone:{n:'Bristlecone Pine',spd:10,d:['Nearly 5,000 years old. Every 30 s it stays out it adds a growth ring, up to 10: each ring gives it +4% health and attack. Rings are never lost.','Nearly 5,000 years old. Every 30 s it adds a growth ring (+4% health and attack, up to 10). Each ring also widens its guard aura by 20 px and adds 1% damage cut (base 15%, up to 25%).','Nearly 5,000 years old. Every 30 s it adds a growth ring (+4% health and attack, up to 10). Each ring also adds 2% to its attack aura (base 20%, up to 40%).'],
  mp:{name:'Five thousand years',label:'Rings!',col:['#e8c860','#f6efe0'],d:'A gold pulse every 30 s heals every plant 4% of its health.'}},
 olive:{spd:14,d:['Gnarled and hollow. The first time it falls it leaves a stump that sprouts 4 olive saplings, each mending nearby plants 2% per second for 15 s. After 15 s it regrows at full health and leaps to the front.','The first time it falls it leaves a stump that sprouts 4 olive saplings, each mending nearby plants 4% per second for 15 s. After 15 s it regrows at full health and leaps to the front.','It can fall twice. Each time it leaves a stump that sprouts 4 olive saplings, each mending nearby plants 2% per second for 15 s (the second stump lasts 8 s). It regrows at full health and leaps to the front.'],
  mp:{name:'Thousand-year grove',label:'Grove!',col:['#9ac84a','#f6efe0'],d:'8 saplings sprout, and when it regrows a ring of olive leaves gives plants within 300 px 10% less damage for 8 s.'}},
 opuntia:{spd:10,d:['A tree cactus. Every 10 s a pad drops and roots as a thorn pad for 20 s (up to 6). Humans that touch a pad take thorn damage; pads block nobody and slow nobody. When a pad expires it explodes, hurting humans near it and healing the plants around it. It also stings back and takes 15% less damage.','Every 10 s a pad drops and roots as a thorn pad (up to 6, 20 s). Humans that touch it take thorn damage. Its pads bloom: plants within 120 px of a pad hit 10% harder. Expired pads explode and heal nearby plants.','Every 10 s a pad drops and roots as a thorn pad (up to 6, 20 s). Humans that touch it take thorn damage. Every pad explodes when it expires and heals nearby plants; red-fruit pads also burst when worn out.'],
  mp:{name:'Prickly carpet',label:'Carpet!',col:['#f0642a','#f6efe0'],d:'6 pads drop at once every 30 s, and every pad also stings humans within 60 px.'}},
 buroak:{spd:10,d:['Corky bark survives prairie fire. When a fire attack sets a plant within 400 px alight, it hurls an acorn at the human who did it for 4 x its attack and cools the plant. Every 4 s at most. It cannot be knocked back and takes 20% less damage.','When a fire attack sets a plant within 400 px alight, it hurls an acorn at the human who did it for 4 x its attack (the acorn bursts r50) and cools the plant. Every 4 s at most.','When a fire attack sets a plant within 400 px alight, it hurls an acorn at the human who did it for 4 x its attack and heals that plant 5% of its health, which also puts the fire out. Every 4 s at most.'],
  mp:{name:'Prairie renewal',label:'Renewal!',col:['#d8b04a','#f6efe0'],d:'After any fire hit, 5 acorns strike the 5 nearest humans and every plant within 480 px is cooled.'}},
 giantkelp:{spd:8,d:['A forest that grows 60 cm a day. Every 3 s its kelp grows 40 px along the lane ahead, up to 480 px. Humans inside lose 1.5% of their health per second, and plants inside take 20% less damage.','Every 3 s its kelp grows 40 px along the lane ahead, up to 480 px. Humans inside lose 1.5% of their health per second, plants inside take 20% less damage, and bubbles heal them 2% per second.','Every 3 s its kelp grows 40 px along the lane ahead, up to 480 px. Humans inside lose 1.5% of their health per second, plants inside take 20% less damage, and ranged hits on them do 30% less.'],
  mp:{name:'Kelp cathedral',label:'Cathedral!',col:['#1a6a7a','#f6efe0'],d:'Every 40 s the forest grows all the way to the human base for 20 s.'}},
 arjuna:{spd:10,d:['A giant sacred river tree whose bark is a heart medicine. Every 8 s a heartbeat rolls across the field: it heals every plant 4% and makes every plant strike at once.','Every 8 s a heartbeat rolls across the field: it heals every plant 4% and makes every plant strike at once. The longer the fight, the faster it beats: each beat comes 7% sooner, down to every 3 s.','Every 8 s a heartbeat rolls across the field: it heals every plant 4% and makes every plant strike at once. Each beat also shoves back every human within 360 px.'],
  mp:{name:'Great heartbeat',label:'Great beat!',col:['#c8402a','#f6efe0'],d:'Every 5th beat is a great beat: it heals every plant 15% and every plant hits twice as hard for 0.8 s.'}},
 kudzu:{spd:10,d:['The vine that eats a city. It grows a vine on each other plant within 250 px, up to 8: each vine gives that plant +3% attack and gives Kudzu +3% health.','Grows a vine on each other plant within 250 px, up to 8: +3% attack for the plant and +3% health for Kudzu. Each vine also heals its plant 0.8% per second.','Grows a vine on each other plant within 250 px, up to 8: +3% attack for the plant and +3% health for Kudzu. When a vined plant falls, a pod bursts for 3 x its attack in splash damage.'],
  mp:{name:'Smother',label:'Smother!',col:['#5ab04a','#f6efe0'],d:'Vines also climb humans within 80 px of a vined plant and bleed them 2% of their health per second.'}}};
 const POT={bristlecone:['Unlock the flowering version','+10% HP and Atk. Ring every 27 s','Unlock the fruiting version','Each ring gives +5% HP and attack','+10% HP and Atk. Ring every 24 s','Up to 12 rings','Max: every 30 s a gold pulse heals every plant 4%'],
  olive:['Unlock the flowering version','+10% HP and Atk. Stump lasts 13 s','Unlock the fruiting version','Stump sprouts 5 saplings','+10% HP and Atk. Saplings mend +1% more','Stump lasts 11 s','Max: 8 saplings, and its leaf ring on regrowth gives plants within 300 px 10% less damage for 8 s'],
  opuntia:['Unlock the flowering version','+10% HP and Atk. Pad every 9 s','Unlock the fruiting version','Pads last 26 s','+10% HP and Atk. Thorns hit for 2 x attack','Up to 8 pads','Max: 6 pads drop at once every 30 s and pads sting within 60 px'],
  buroak:['Unlock the flowering version','+10% HP and Atk. Acorn every 3.5 s at most','Unlock the fruiting version','Acorns hit for 5 x attack','+10% HP and Atk. Range 480 px','Acorn every 3 s at most','Max: after any fire hit, 5 acorns and every plant in range cooled'],
  giantkelp:['Unlock the flowering version','+10% HP and Atk. Grows every 2.5 s','Unlock the fruiting version','Humans inside lose 1.8% per second','+10% HP and Atk. Forest up to 560 px','Plants inside take 25% less damage','Max: every 40 s the forest reaches the human base for 20 s'],
  arjuna:['Unlock the flowering version','+10% HP and Atk. Beat every 7 s','Unlock the fruiting version','Each beat heals 6%','+10% HP and Atk. Beat every 6 s','Each beat heals 8%','Max: every 5th beat is a great beat that heals 15% and doubles every plant\'s strike'],
  kudzu:['Unlock the flowering version','+10% HP and Atk. Reach 300 px','Unlock the fruiting version','Each vine gives +4% attack','+10% HP and Atk. Up to 10 vines','Each vine gives Kudzu +4% health','Max: vines bleed humans next to vined plants 2% per second']};
 for(const b in D){const cfg=D[b];['','B','F'].forEach((sf,i)=>{const k=b+sf;for(const u of [P[k],UNITS.find(x=>x.k===k)]){if(!u)continue;u.d=cfg.d[i];if(cfg.spd)u.spd=cfg.spd;u.fx=Object.assign({},u.fx);delete u.fx.reviveOnce;delete u.fx.rootGrab;delete u.fx.grow;u.maxPotential=Object.assign({},cfg.mp)}POT_SEC[k]=POT[b]})}
 UNITS.push({k:'oliveShoot',n:'Olive Sapling',hp:300,atk:0,rng:1,spd:0,rate:9,summonOnly:1,comp:1,d:'A young olive that mends nearby plants.'});AMETA.oliveShoot={hb:70,ps:1.8,lc:'#6a8a3a'};P.oliveShoot=Object.assign({fx:{}},UNITS[UNITS.length-1],AMETA.oliveShoot);DRAW.oliveShoot=(c,t,w,a,d,o)=>{MYF.OL.sapling(c,t,1,.6)};
})();

