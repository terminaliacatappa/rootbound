/*§§ =========================================================================
   57. Burning plants and Banksia cones, enemy fire art    (src/js/57-fire-banksia.js)
   FIREW/burnTick = the one burn rule for plants (fireworks, fire sweep,
   flamethrowers), FIRE = flame/ember/jet drawing, BNK = Banksia fire-
   opened cones.
   ========================================================================= §§*/
/* ---------- One burn rule for plants (fireworks, fire sweep, torchers) + Banksia fire-opened cones ---------- */
const FIREW=new Set([12,14,16,17,18,20,21]);
function fireC(){return B.fire||(B.fire={ignites:0,cleanses:0,monsoonClears:0,burnDmg:0,floored:0,banksiaBursts:0,byTrigger:{fire:0,hurt:0}})}
function bankC(){return B.banksia||(B.banksia={bursts:0,fire:0,hurt:0,cones:0,dmg:0,healed:0,cooled:0,saplings:0})}
const isBank=u=>(u.def.base||u.k)==='banksia'&&!u.def.summonOnly;
function fireEvent(src){B.fireEv=(B.fireEv||0)+1}
const NOFIRE=false;
function igniteP(u,src){if(NOFIRE||u.fx.float||u.fx.fireproof)return;if(u.dead||u.owner||u.def.comp||u.def.summonOnly||u.husk)return;if(u.burn>0||u.damp>0)return;u.burn=1e9;u.burnD=isBank(u)?0:Math.max(8,u.max*.01);fireC().ignites++;if(src!=='fw')float(u.x,GY-(u.def.hb||54)-16,'Burning!','#ff8a3a');play('fire',1500);fireEvent(src);
 S.tip=S.tip||{};if(!S.tip.burn){S.tip.burn=1;try{save&&save()}catch(e){}if(!B.auto)modal('<h2>Burning!</h2><p>A burning plant keeps losing health until a healing plant cools it, or a Monsoon puts the fires out. It never drops below 15% from fire alone. Passive regrowth does not help.</p>',[['Got it','',()=>{}]])}}
function burnTick(u,dt){if(u.fh&&u.fhT&&B.t>u.fhT){u.fh=0;u.fhT=0}if(u.fh&&u.side&&!u.dead){u.fhA=(u.fhA||0)+dt;if(u.fhA>=.5){const d=u.fhD*u.fhA;u.fhA=0;kc().burnDmg+=d;const k0=DM.k,c0=DM.c;DM.c='dot';DM.k=u.fhK||null;hit(u,d,null,{noKb:1,quiet:1,noShield:1});DM.k=k0;DM.c=c0}}if(u.damp>0)u.damp-=dt;if(!(u.burn>0)||u.dead)return;if(isBank(u))return;const fl=u.max*.15;if(u.hp<=fl){fireC().floored++;return}const d=Math.min(u.burnD*dt,u.hp-fl);fireC().burnDmg+=d;if(u.side){const k0=DM.k,c0=DM.c;DM.c='dot';DM.k=u.burnK||null;hit(u,d,null,{noKb:1,quiet:1});DM.k=k0;DM.c=c0}else hit(u,d,null,{noKb:1,quiet:1})}
function fireTick(dt){m2Tick(dt);DM.k=null;DM.c=null;g21Tick(dt);DM.k=null;DM.c=null;s15Tick(dt);s16Tick(dt);ringTick(dt);e15Tick(dt);areaTick(dt);s2Tick(dt);if(typeof ancOn==='function'&&ancOn()){ANC2=1;try{s15Tick(dt);if(typeof s16Tick==='function')s16Tick(dt)}catch(e){}ANC2=0}twTick(dt);hrTick(dt);nepTick(dt);fallTick(dt);if(!B.fhint&&B.t>1.5&&(FIREW.has(STAGE.world||0)||B.mods.firesweep)){B.fhint=1;if(!B.defs||!Object.values(B.defs).some(d=>d&&d.fx&&(d.fx.healAura||d.fx.bananaHeal)))float(B.cam+380,GY-260,'Fire! Bring a healer or a Monsoon','#ff7a3a')}if(B.fa&&B.fa.length){for(const f of B.fa)f.t+=dt;B.fa=B.fa.filter(f=>f.t<f.dur)}if(STAGE.world===12&&STAGE.hard)for(const h of B.them){if(h.dead||!h.def.thrower)continue;h.tT=(h.tT===undefined?6+Math.random()*3:h.tT)-dt;if(h.tT>0)continue;h.tT=8;let bq=null;for(const q of B.us)if(!q.dead&&!q.owner&&!q.def.comp&&q.x>h.x&&q.x-h.x<h.rng+60&&(!bq||q.x<bq.x))bq=q;if(bq){float(bq.x,GY-150,'Fire bolt!','#ff7a2a');(B.flq||(B.flq=[])).push({t:.5,x:bq.x,a:h.atk*1.1,n:1,sx:h.x,k:'bolt'})}}
 if(B.flq&&B.flq.length){for(const f of B.flq){f.t-=dt;if(f.t>0)continue;f.done=1;(B.fa||(B.fa=[])).push({k:f.k||'jet',x0:f.sx,x1:f.x,t:0,dur:.45},{k:'flare',x:f.x,t:0,dur:.4});play('fire',300);const L=B.us.filter(q=>!q.dead&&!q.owner&&!q.def.comp&&Math.abs(q.x-f.x)<95).sort((a,b)=>Math.abs(a.x-f.x)-Math.abs(b.x-f.x)).slice(0,f.n||4);for(const q of L){hit(q,f.a,null,{quiet:1});if(!q.dead)igniteP(q,'torch')}}B.flq=B.flq.filter(f=>!f.done)}}
function fireDraw(c,X,Y,sc){m2Draw(c,X,Y,sc);s15Draw(c,X,Y,sc);s16Draw(c,X,Y,sc);ringDraw(c,X,Y,sc);ancGlow(c,X,Y,sc);e15Draw(c,X,Y,sc);areaDraw(c,X,Y,sc);s2Draw(c,X,Y,sc);twDraw(c,X,Y,sc);hrDraw(c,X,Y,sc);logDraw(c,X,Y,sc);nepDraw(c,X,Y,sc);const dir=X(1)>X(0)?1:-1;
 if(B.flq)for(const f of B.flq){if(f.t>0){c.save();c.translate(X(f.x),Y(GY-4));c.scale(sc,sc);FIRE.warn(c,Math.min(1,1-f.t/.5),95);c.restore()}}
 if(B.fa)for(const f of B.fa){const p=Math.min(1,f.t/f.dur);c.save();
  if(f.k==='jet'&&f.x0!==undefined){c.translate(X(f.x0)+dir*20*sc,Y(GY-40));c.scale(dir*sc,sc);FIRE.jet(c,B.t,Math.abs(X(f.x1)-X(f.x0))/sc,p)}
  else if(f.k==='bolt'&&f.x0!==undefined){const x=f.x0+(f.x1-f.x0)*p;c.translate(X(x),Y(GY-60-Math.sin(p*Math.PI)*40));c.scale(dir*sc,sc);FIRE.bolt(c,B.t,1)}
  else if(f.k==='flare'){c.translate(X(f.x),Y(GY-30));c.scale(sc,sc);FIRE.flare(c,p,60)}
  else if(f.k==='steam'){c.translate(X(f.x),Y(GY-60));c.scale(sc,sc);FIRE.steam(c,p,40)}
  c.restore()}}
function bkTable(pot){const t={cap:6,grow:7,fireCd:12,hurtCd:25,pm:1};if(pot>=1)t.cap=7;if(pot>=2)t.grow=6;if(pot>=3)t.cap=8;if(pot>=4)t.fireCd=10;if(pot>=5)t.pm=1.2;if(pot>=6){t.grow=5;t.hurtCd=20}return t}
function bkSapling(u,x,life){const cap=4,al=B.us.filter(q=>q.sap&&!q.dead);if(al.length>=cap){al.sort((a,b)=>a.born-b.born);al[0].hp=0;al[0].dead=1;al[0].expd=1;al[0].kb=.3}const q=mk(P.banksiaSap,'banksiaSap',0,x);q.sap=1;q.owner=u;q.born=B.t;q.life=life;q.hp=q.max=Math.round(u.max*.2);q.atk=Math.round(u.atk*.2);q.y=0;q.flw=u.def.form==='flowering';B.us.push(q);bankC().saplings++}
function bkBurst(u,T,why){const f=u.def.form||'normal',c=bankC(),pot=u.def.pot||0;let n=u.cones;u.cones=0;if(why==='fire')u.cdF=T.fireCd;else u.cdH=T.hurtCd;c.bursts++;c[why]++;fireC().banksiaBursts++;fireC().byTrigger[why]++;u.bkOT=.6;float(u.x,GY-(u.def.hb||100)-14,'Cones burst!','#e8a040');play('fire',200);B.shake=.2;
 const xs=[];if(f==='flowering'){let tot=0;for(const q of B.us){if(q.dead||q.husk||Math.abs(q.x-u.x)>220)continue;const had=q.burn>0;healFx(q,.03*T.pm*n*q.max);if(had)c.cooled++;tot+=.03*T.pm*n*q.max;if(!(q.bkB>0))q.atk*=1.1;q.bkB=5}c.healed+=tot;B.fx.push({ring:1,x:u.x,y:GY-6,vx:0,vy:0,life:.8,r:220,col:'240,200,70'});for(let i=0;i<3;i++)xs.push(u.x-40-Math.random()*120)}
 else{const m=f==='fruiting'?Math.ceil(n/2):n,d=(f==='fruiting'?4.5:2.4)*T.pm*u.atk,r=f==='fruiting'?110:60;if(f!=='fruiting')u.bkSh=4;(B.bpods||(B.bpods=[])).push(...Array.from({length:m},(_,i)=>{const x=u.x-(80+Math.random()*400);xs.push(x);return{x,t:.2+i*.12,r,d,u}}))}
 if(pot>=7){u.cones=1;for(const x of xs.slice(0,2))bkSapling(u,x,f==='fruiting'?12:8)}}
function bankTick(dt){const fe=B.fireEv||0;B.fireEv=0;
 if(B.bpods&&B.bpods.length){for(const b of B.bpods){b.t-=dt;if(b.t>0)continue;b.done=1;for(const h of B.them){if(h.dead||Math.abs(h.x-b.x)>b.r)continue;bankC().dmg+=b.d;hit(h,b.d,b.u,{proj:1,noKb:1})}B.fx.push({ring:1,x:b.x,y:GY-6,vx:0,vy:0,life:.5,r:b.r,col:'200,150,60'});for(let i=0;i<6;i++)B.fx.push({leaf:1,x:b.x+(Math.random()-.5)*b.r,y:GY-30,vx:(Math.random()-.5)*100,vy:-80,life:.7,col:i%2?'#c8663a':'#e8c060',rot:Math.random()*6})}B.bpods=B.bpods.filter(b=>!b.done)}
 for(const q of B.us){if(q.bkB>0){q.bkB-=dt;if(q.bkB<=0)q.atk/=1.1}if(q.bkSh>0)q.bkSh-=dt;if(q.bkOT>0)q.bkOT-=dt;if(q.sap&&!q.dead){q.life-=dt;if(q.life<=0){q.hp=0;q.dead=1;q.expd=1;q.kb=.3}else if(q.flw){q.sT=(q.sT||0)+dt;if(q.sT>=1){q.sT=0;for(const a of B.us)if(!a.dead&&!a.sap&&Math.abs(a.x-q.x)<120&&a.hp<a.max)healFx(a,a.max*.02)}}}
  if(q.dead||!isBank(q))continue;const T=bkTable(q.def.pot||0);if(q.cones===undefined){q.cones=0;q.coneT=0;q.cdF=0;q.cdH=0}
  q.coneT+=dt;if(q.coneT>=T.grow){q.coneT=0;q.cones=Math.min(T.cap,q.cones+1)}q.cdF-=dt;q.cdH-=dt;bankC().cones=q.cones;
  if(fe&&q.cones>=3&&q.cdF<=0)bkBurst(q,T,'fire');else if(q.hp<q.max*.5&&q.cones>=1&&q.cdH<=0)bkBurst(q,T,'hurt')}}

/* =====================================================================
   Rootbound art: Banksia cones, burning plants, enemy fire (Artist, 2026-12-23)
   For the private Worlds 12-20 build. Pure canvas, no images, no text, no faces,
   no shadowBlur of its own. Nothing here slows anything; it only shows.
   Two objects: FIRE (flames, burning, enemy fire) and BNK (Banksia cones and seeds).
   Units are world units like the unit sprites. Call inside the same transform
   as the thing you are marking (feet or origin at 0,0, +x forward, y up is negative).

   ---- FIRE ----
   FIRE.badge(c,x,y,px=14)         flame badge icon, px pixels across, for above the HP bar
   FIRE.glow(c,k,t)                use INSTEAD of paper(c,k) while drawing a burning plant:
                                   same shadow cost as the paper shadow, but an orange
                                   flickering outline glow (the "outline pass")
   FIRE.flames(c,t,w,h,n=3)        flames licking up from the base of a burning plant (w = footprint)
   FIRE.embers(c,t,w,h,n=8)        rising sparks over a burning plant
   FIRE.steam(c,f,r)               f 0..1 "Cooled!" puff of steam with a few water drops
   FIRE.warn(c,f,r)                f 0..1 over 0.5 s: warning ring on the ground before a torcher hits
   FIRE.jet(c,t,len,f)             torcher flame jet from the nozzle at 0,0 toward +x, f 0..1 = how far it has grown
   FIRE.bolt(c,t,s=1)              thrower fire bolt, flying toward +x (draw at its position)
   FIRE.flare(c,f,r)               f 0..1 impact flare where a bolt or jet lands
   FIRE.wall(c,t,h)                the fire sweep wall: a vertical sheet of flame standing at x=0, h tall
   FIRE.ignite(c,f,r)              f 0..1 ignition flare on a plant the sweep wall reaches

   ---- BNK ----
   BNK.cone(c,t,v,x,y,h,open)       one Banksia cone, base at x,y, h tall; open 0 sealed .. 1 open
                                   v 0 green (normal), 1 golden (flowering), 2 burnt (fruiting)
   BNK.cones(c,t,v,stored,openF)    overlay for the plant: the four cone spots drawn closed (stored 0..4),
                                   open and spilling seed (openF 0..1), or spent. Draw right after DRAW.banksia*
   BNK.pips(c,n,cap,v)              row of cap mini cones centred on 0,0, n filled (6 to 8), ~9 units each
   BNK.pod(c,t,s=1)                 winged seed pod, spinning, flying toward +x
   BNK.pollen(c,f,r)                f 0..1 gold pollen burst that rises and drifts down (flowering form)
   BNK.ring(c,f,r)                  f 0..1 burst ring of seeds
   BNK.bomb(c,t,s=1)                heavy fruit bomb with glowing cracks and an ember tail (fruiting form)
   BNK.sapling(c,t,v,s=1)           mini Banksia, ~34 tall at s=1, one cone
   BNK.ashbed(c,t,w)                ash-bed ground patch, w wide, glowing specks and green sprouts
   ===================================================================== */
const FIRE=(()=>{
const PI=Math.PI,TAU=PI*2;
const H=x=>{const v=Math.sin(x*12.9898+2.7)*43758.5453;return v-Math.floor(v)};
const RED='#e0401c',ORG='#f08a24',YEL='#ffd23a',CRM='#fff3b0';
function ell(c,x,y,rx,ry,f,rot=0){c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),rot,0,TAU);c.fillStyle=f;c.fill()}
/* one paper flame: base centre at x,y, width w, height h, leaning by lean */
function flame(c,x,y,w,h,lean,col){
 c.beginPath();c.moveTo(x-w/2,y);c.bezierCurveTo(x-w*.62,y-h*.4,x-w*.1+lean*.4,y-h*.62,x+lean,y-h);
 c.bezierCurveTo(x+w*.12+lean*.5,y-h*.55,x+w*.62,y-h*.4,x+w/2,y);c.quadraticCurveTo(x,y+w*.28,x-w/2,y);c.closePath();c.fillStyle=col;c.fill()}
/* three nested flames make one tongue */
function tongue(c,x,y,w,h,lean){flame(c,x,y,w,h,lean,RED);flame(c,x,y,w*.72,h*.8,lean*.8,ORG);flame(c,x,y,w*.42,h*.56,lean*.6,YEL);flame(c,x,y+.5,w*.2,h*.3,lean*.4,CRM)}
function badge(c,x,y,px=14){const s=px/14;c.save();c.translate(x,y);c.scale(s,s);
 ell(c,0,0,7,7,'#5a2410');ell(c,0,0,6,6,'#7a3416');c.beginPath();c.arc(0,0,6.6,0,TAU);c.lineWidth=1;c.strokeStyle='#f08a24';c.stroke();
 flame(c,0,4.4,7,10,.8,ORG);flame(c,0,4.4,5,7.6,.5,YEL);flame(c,0,4.6,2.6,4,.3,CRM);c.restore()}
function glow(c,k,t){c.shadowColor='rgba(255,'+Math.round(110+Math.sin(t*9)*25)+',30,.9)';c.shadowOffsetX=0;c.shadowOffsetY=0;c.shadowBlur=3.4*k*(1+Math.sin(t*11)*.12)}
function flames(c,t,w,h,n=3){for(let i=0;i<n;i++){const x=(i/(n-1||1)-.5)*w*.8,ph=t*7+i*2.1,hh=h*(.7+.3*H(i))*(.85+.15*Math.sin(ph));tongue(c,x,-1,w*.14+4,hh,Math.sin(ph*.6+i)*3)}}
function embers(c,t,w,h,n=8){for(let i=0;i<n;i++){const ph=(t*.55+H(i*3.3))%1,x=(H(i)-.5)*w+Math.sin(t*2+i*2)*5,y=-ph*h,a=Math.sin(ph*PI),s=1.1+H(i+4)*1.4;c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(PI/4+t);c.fillStyle=i%3?ORG:YEL;c.fillRect(-s,-s,s*2,s*2);c.restore()}}
function steam(c,f,r){const a=1-f;
 for(let i=0;i<4;i++){const ph=Math.min(1,f*1.1+i*.04),x=(i-1.5)*r*.28+Math.sin(f*3+i)*3,y=-ph*r*1.2-i*3,rr=r*(.18+ph*.22)*(1+i*.05);c.save();c.globalAlpha=a*.75;ell(c,x,y,rr,rr*.8,i%2?'#f4f0e6':'#e2ddd0');c.restore()}
 for(let i=0;i<5;i++){const x=(i-2)*r*.26,y=-r*.2+f*f*r*.8-H(i)*r*.3;c.save();c.globalAlpha=a;c.translate(x,y);c.beginPath();c.moveTo(0,-3);c.quadraticCurveTo(2.2,.5,0,2);c.quadraticCurveTo(-2.2,.5,0,-3);c.fillStyle='#78b8e8';c.fill();c.restore()}}
function warn(c,f,r){
 const p=Math.min(1,f);c.save();
 c.globalAlpha=.18+.22*p;ell(c,0,0,r,r*.28,ORG);c.globalAlpha=1;
 c.lineWidth=2.5+p*2.5;c.strokeStyle=p>.7?RED:ORG;c.setLineDash([9,6]);c.lineDashOffset=-f*40;c.beginPath();c.ellipse(0,0,r,r*.28,0,0,TAU);c.stroke();c.setLineDash([]);
 c.globalAlpha=.9;c.lineWidth=2;c.strokeStyle=YEL;c.beginPath();c.ellipse(0,0,r*p,r*.28*p,0,0,TAU);c.stroke();
 for(let i=0;i<6;i++){const a=i/6*TAU+f*3;flame(c,Math.cos(a)*r*.82,Math.sin(a)*r*.23+2,5,6+p*5,0,i%2?ORG:RED)}c.restore()}
function jet(c,t,len,f=1){
 const L=len*Math.max(.05,Math.min(1,f)),n=Math.max(2,Math.round(L/22));
 // cone body
 c.beginPath();c.moveTo(0,-3);c.lineTo(L,-L*.2-3);c.quadraticCurveTo(L*1.04,0,L,L*.2+3);c.lineTo(0,3);c.closePath();c.fillStyle='rgba(224,64,28,.78)';c.fill();
 c.beginPath();c.moveTo(0,-2.4);c.lineTo(L*.82,-L*.12);c.quadraticCurveTo(L*.86,0,L*.82,L*.12);c.lineTo(0,2.4);c.closePath();c.fillStyle='rgba(240,138,36,.9)';c.fill();
 c.beginPath();c.moveTo(0,-1.6);c.lineTo(L*.55,-L*.05);c.lineTo(L*.55,L*.05);c.lineTo(0,1.6);c.closePath();c.fillStyle=YEL;c.fill();
 // licking tongues along the jet
 for(let i=0;i<n*2;i++){const s=(i+.5)/(n*2),x=L*s,ph=t*12+i*1.9,off=Math.sin(ph)*L*.06*s,sz=6+s*L*.12;
  c.save();c.translate(x,off+(i%2?-1:1)*L*.1*s);c.rotate(-PI/2+(i%2?.3:-.3));tongue(c,0,0,sz*.8,sz*1.4,0);c.restore()}
 ell(c,0,0,5,4,CRM)}
function bolt(c,t,s=1){c.save();c.scale(s,s);
 for(let i=0;i<4;i++){const x=-6-i*7,y=Math.sin(t*16+i*1.7)*2.5,sz=9-i*1.6;ell(c,x,y,sz*1.1,sz*.7,i%2?'rgba(240,138,36,.85)':'rgba(224,64,28,.85)')}
 c.beginPath();c.moveTo(-8,-6);c.bezierCurveTo(0,-8,10,-5,15,0);c.bezierCurveTo(10,5,0,8,-8,6);c.bezierCurveTo(-3,3,-3,-3,-8,-6);c.closePath();c.fillStyle=RED;c.fill();
 c.beginPath();c.moveTo(-5,-3.6);c.bezierCurveTo(2,-5,8,-3,11,0);c.bezierCurveTo(8,3,2,5,-5,3.6);c.closePath();c.fillStyle=ORG;c.fill();
 ell(c,3,0,4.2,2.6,YEL);ell(c,5,0,2,1.4,CRM);c.restore()}
function flare(c,f,r){const a=1-f,g=.25+f*.75;c.save();c.globalAlpha=Math.min(1,a*1.6);
 for(let i=0;i<8;i++){const an=i/8*TAU+.2,L=r*g*(i%2?.7:1);c.save();c.rotate(an);flame(c,L*.2,0,r*.3*a+3,L,0,i%2?ORG:RED);c.restore()}
 ell(c,0,0,r*g*.5,r*g*.5,YEL);ell(c,0,0,r*g*.28,r*g*.28,CRM);
 c.beginPath();c.arc(0,0,r*(.3+f*.8),0,TAU);c.lineWidth=2.5*a+.5;c.strokeStyle=ORG;c.stroke();c.restore()}
function wall(c,t,h){
 c.save();c.globalAlpha=.35;c.fillStyle='#e0401c';c.beginPath();c.moveTo(-10,0);c.quadraticCurveTo(-12,-h*.6,-4,-h*.9);c.lineTo(4,-h*.9);c.quadraticCurveTo(12,-h*.6,10,0);c.closePath();c.fill();c.restore();
 for(let i=0;i<9;i++){const x=(H(i)-.5)*26,ph=t*7+i*1.9,hh=h*(.4+.6*H(i+2))*(.9+.1*Math.sin(ph));tongue(c,x,0,16+H(i+5)*6,hh,Math.sin(ph*.7)*6-4)}
 for(let i=0;i<5;i++){const x=(i-2)*9,ph=t*9+i*2.4;tongue(c,x,0,14,h*.3*(.85+.15*Math.sin(ph)),Math.sin(ph)*3)}
 embers(c,t,26,h*.95,9)}
function ignite(c,f,r){const a=1-f;c.save();c.globalAlpha=Math.min(1,a*1.5);
 ell(c,0,-r*.5*f,r*(.4+f*.5),r*(.5+f*.4),'rgba(255,210,58,.55)');
 for(let i=0;i<5;i++){const x=(i-2)*r*.3,hh=r*(.5+H(i)*.5)*(.4+f*.6);tongue(c,x,0,r*.3,hh,(i-2)*2)}
 c.beginPath();c.ellipse(0,0,r*(.3+f*.7),r*.1*(1+f),0,0,TAU);c.lineWidth=3*a+.5;c.strokeStyle=ORG;c.stroke();c.restore()}
return{badge,glow,flames,embers,steam,warn,jet,bolt,flare,wall,ignite,tongue,flame}})();

const BNK=(()=>{
const PI=Math.PI,TAU=PI*2;
const H=x=>{const v=Math.sin(x*12.9898+9.1)*43758.5453;return v-Math.floor(v)};
const PAL=[{b:'#9aa850',b2:'#b0be60',d:'#6a7a38',in:'#3a2a1c'},{b:'#f0c828',b2:'#ffdc3a',d:'#c8981a',in:'#6a4a14'},{b:'#2a2220',b2:'#4a3a30',d:'#14100e',in:'#e0501c'}];
function ell(c,x,y,rx,ry,f,rot=0){c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),rot,0,TAU);c.fillStyle=f;c.fill()}
function leaf(c,x,y,len,wid,ang,f){c.save();c.translate(x,y);c.rotate(ang);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.5,-wid,len,0);c.quadraticCurveTo(len*.5,wid,0,0);c.fillStyle=f;c.fill();c.restore()}
function rrect(c,x,y,w,h,r,f){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();c.fillStyle=f;c.fill()}
/* a winged seed: papery wing with a dark seed at the base */
function seed(c,x,y,len,ang,col='#e8dcb4'){c.save();c.translate(x,y);c.rotate(ang);leaf(c,0,0,len,len*.32,0,col);ell(c,len*.12,0,len*.14,len*.1,'#3a2a1c');c.restore()}
/* one cone. Closed: sealed rows of woody follicles. Open (0..1): follicles part, showing a dark gap with winged seeds spilling out */
function cone(c,t,v,x,y,h,open=0){
 const p=PAL[v],w=h*.5*(1+.5*open),rows=6;
 c.save();c.translate(x,y);
 // body
 rrect(c,-w/2,-h,w,h,w*.5,p.b);rrect(c,-w*.34,-h*.96,w*.2,h*.9,w*.1,p.b2);
 // follicles
 for(let r=0;r<rows;r++){const yy=-h*.9+r*(h*.84/(rows-1)),side=r%2?1:-1;
  for(const sd of[-1,1]){const fx=sd*w*.22,op=open*(1-r*.03);
   if(op>.02){ell(c,fx,yy,w*.2*(1+op*.2),h*.062*(1+op*.9),p.in);if(op>.3)seed(c,fx+sd*w*.05,yy,h*.26*op,(sd>0?-.5:PI+.5)+Math.sin(t*3+r)*.1*op,v===1?'#fff0a0':'#e8dcb4')}
   else{ell(c,fx,yy,w*.2,h*.06,p.d);ell(c,fx-sd*w*.02,yy-h*.012,w*.11,h*.03,p.b2)}}}
 // tip
 ell(c,0,-h-1,w*.22,h*.06,p.d);
 c.restore()}
const SPOTS=[[-40,-140,0],[42,-146,1],[-14,-160,2],[20,-166,3]];
/* cone state overlay, built to read at battle size (a cone is only ~12 px tall there):
   stored cones are big and glow, the glow strengthens with each cone, and from 3 stored (ready to burst)
   a gold ring pulses round every cone, faster at 4. Spent spots show a dark stub. Opening flashes and
   throws winged seeds outward. stored 0..4, openF 0..1 for the burst animation (0 = not bursting). */
const GLOW=['255,214,70','255,214,70','255,150,50'];
function cones(c,t,v,stored=4,openF=0){
 const s=Math.sin(t*.9)*.03,ready=stored>=3&&openF<=0,fast=stored>=4;
 SPOTS.forEach(([x,y],i)=>{const cx=x+s*10,cy=y+2,has=i<stored&&openF<=0;
  if(has){
   const st=stored/4,pul=.5+.5*Math.sin(t*(fast?9:5)+i);
   c.save();for(let k=3;k>=1;k--){c.globalAlpha=(.1+.17*st)*(1+.25*pul*(ready?1:0))/k*1.6;ell(c,cx,cy-14,9+k*5,15+k*6,'rgba('+GLOW[v]+',1)')}c.restore();
   cone(c,t,v,cx,cy,32,0);
   if(ready){c.save();c.globalAlpha=.55+.4*pul;c.lineWidth=2.4;c.strokeStyle=v===2?'#ff8a2a':'#fff0a0';c.beginPath();c.ellipse(cx,cy-16,12+pul*3,21+pul*3,0,0,TAU);c.stroke();c.restore();
    if(fast){c.save();c.fillStyle='#fffbd8';c.globalAlpha=pul;const sp=(t*2+i*.7)%1;c.translate(cx+8,cy-34-sp*10);c.rotate(PI/4);c.fillRect(-1.6,-1.6,3.2,3.2);c.restore()}}
  }else if(openF>0){
   const f=openF,a=Math.min(1,(1-f*f)*1.3);
   c.save();c.globalAlpha=Math.max(0,1-f*1.5)*.95;ell(c,cx,cy-16,14+f*40,18+f*34,'rgba(255,240,170,1)');c.globalAlpha=Math.max(0,1-f*1.2);c.lineWidth=3;c.strokeStyle='#ffb42a';c.beginPath();c.ellipse(cx,cy-16,14+f*46,18+f*40,0,0,TAU);c.stroke();c.restore();
   cone(c,t,v,cx,cy,32,Math.min(1,.4+f));
   c.save();c.globalAlpha=a;for(let k=0;k<7;k++){const an=-PI/2+(k-3)*.5+(i%2?.12:-.1),d=10+f*40*(.7+H(i*5+k)*.5);seed(c,cx+Math.cos(an)*d,cy-16+Math.sin(an)*d*1.1,17,an+f*5,v===1?'#fff0a0':'#efe3bc')}c.restore()
  }else{ // spent: dark stub
   c.save();c.globalAlpha=.95;rrect(c,cx-5,cy-11,10,11,4,'#3a2e24');ell(c,cx,cy-11,4.2,2.2,'#1c140e');ell(c,cx,cy-11.6,2.2,1,'#6a4a2a');c.restore()}})}
function pips(c,n,cap,v){const p=PAL[v],step=9,x0=-(cap-1)*step/2;
 for(let i=0;i<cap;i++){const x=x0+i*step,on=i<n;c.save();c.translate(x,0);
  rrect(c,-2.6,-9,5.2,9,2.6,on?p.b:'rgba(60,44,28,.35)');if(on){rrect(c,-1.6,-8,1.4,6.5,.7,p.b2);for(let r=0;r<3;r++)ell(c,0,-2-r*2.6,2.1,.8,p.d)}else{c.lineWidth=.8;c.strokeStyle='rgba(60,44,28,.6)';c.beginPath();c.moveTo(-2.6,-1);c.quadraticCurveTo(0,-11,2.6,-1);c.stroke()}c.restore()}}
function pod(c,t,s=1){c.save();c.scale(s,s);const sp=t*16;
 c.save();c.rotate(sp);leaf(c,0,0,24,7,0,'#efe3bc');leaf(c,0,0,24,7,0,'rgba(190,170,120,.4)');c.restore();
 c.save();c.rotate(sp+PI);leaf(c,0,0,15,5,0,'#e2d4a8');c.restore();
 ell(c,0,0,4.4,5.4,'#4a3220');ell(c,-1,-1.6,1.7,2.2,'#7a5a3a');c.restore()}
function pollen(c,f,r){const a=1-f;
 c.save();c.globalAlpha=a*.28;ell(c,0,-r*.35*f,r*(.3+f*.7),r*(.28+f*.5),'#ffc83a');c.restore();
 for(let i=0;i<30;i++){const an=-PI*(.05+.9*H(i)),sp=r*(.35+H(i+3)*.65),x=Math.cos(an)*sp*Math.min(1,f*1.6),y=Math.sin(an)*sp*Math.min(1,f*1.6)+f*f*r*.55,s=2.2+H(i+8)*2.6;
  c.save();c.globalAlpha=Math.min(1,a*2);c.translate(x,y);c.rotate(f*4+i);c.fillStyle=i%3?'#f0b81a':'#ffe46a';c.fillRect(-s,-s*.6,s*2,s*1.2);c.lineWidth=.7;c.strokeStyle='#b8860e';c.strokeRect(-s,-s*.6,s*2,s*1.2);c.restore()}}
function ring(c,f,r){const a=1-f,R=r*(.2+f*.8);c.save();c.globalAlpha=a;c.lineWidth=5*a+1;c.strokeStyle='#c8a02a';c.beginPath();c.ellipse(0,0,R,R*.34,0,0,TAU);c.stroke();
 for(let i=0;i<18;i++){const an=i/18*TAU+f*1.2,x=Math.cos(an)*R,y=Math.sin(an)*R*.34;c.save();c.translate(x,y);c.rotate(an+f*5);leaf(c,0,0,9,3,0,i%2?'#efe3bc':'#f0c828');c.restore()}c.restore()}
function bomb(c,t,s=1){c.save();c.scale(s,s);
 for(let i=0;i<5;i++){const x=-12-i*8,y=Math.sin(t*14+i*1.6)*3,sz=8-i*1.3;ell(c,x,y,sz*1.2,sz*.8,i%2?'rgba(240,138,36,.85)':'rgba(224,64,28,.8)')}
 c.save();c.rotate(t*5);rrect(c,-10,-13,20,26,9,'#2a2220');rrect(c,-6,-11,5,20,2.5,'#4a3a30');
 for(let r=0;r<5;r++){ell(c,-4,-9+r*4.6,3.6,1.5,'#14100e');ell(c,4,-9+r*4.6,3.6,1.5,'#14100e')}
 c.beginPath();c.moveTo(-3,-12);c.lineTo(1,-5);c.lineTo(-2,0);c.lineTo(3,7);c.lineWidth=1.8;c.strokeStyle='#f08a24';c.lineCap='round';c.stroke();
 c.beginPath();c.moveTo(5,-8);c.lineTo(3,-2);c.lineTo(6,4);c.lineWidth=1.3;c.strokeStyle='#ffd23a';c.stroke();c.restore();c.restore()}
function sapling(c,t,v,s=1){const p=PAL[v],sw=Math.sin(t*1.8)*.04;c.save();c.scale(s,s);
 c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(2,-12,sw*30,-24);c.lineWidth=3.4;c.strokeStyle=v===2?'#3a322c':'#6a5644';c.lineCap='round';c.stroke();
 for(let k=0;k<6;k++){const an=-PI/2+(k-2.5)*.5+sw;leaf(c,sw*30,-22,13,3.2,an,k%2?(v===2?'#6a8a40':'#2c5a34'):(v===2?'#d8602a':'#3a7040'))}
 cone(c,t,v,sw*30,-20,14,0);c.restore()}
function ashbed(c,t,w){
 ell(c,0,1,w*.5,w*.1,'rgba(60,50,44,.55)');ell(c,0,0,w*.44,w*.075,'#4a423c');ell(c,-w*.06,-.8,w*.3,w*.05,'#6a6058');
 for(let i=0;i<9;i++){const x=(H(i)-.5)*w*.8,y=(H(i+4)-.5)*w*.1,pulse=.5+.5*Math.sin(t*3+i*2);c.save();c.globalAlpha=.35+.5*pulse;ell(c,x,y,1.4+pulse*.8,1,i%2?'#f08a24':'#ffd23a');c.restore()}
 for(let i=0;i<4;i++){const x=(H(i+9)-.5)*w*.6;c.beginPath();c.moveTo(x,0);c.lineTo(x+(i%2?1:-1),-5-i);c.lineWidth=1.2;c.strokeStyle='#5a9a3a';c.stroke();leaf(c,x+(i%2?1:-1),-5-i,4,1.4,i%2?-.6:PI+.6,'#7ab84a')}}
return{cone,cones,pips,pod,pollen,ring,bomb,sapling,ashbed,SPOTS}})();


for(let i=3;i<7;i++){const st=STAGES[88+i];for(const x of st.w){const d=H[x.e];if(!d||d.boss||d.final||d.fly||d.flame||d.shield||!(d.rng>90))continue;d.thrower=1;break}}
let BKU=null;
for(const k of['banksia','banksiaB','banksiaF']){const o=DRAW[k];if(!o)continue;const v=k==='banksia'?0:k==='banksiaB'?1:2;DRAW[k]=function(c,t,w,a,d,x){o.apply(this,arguments);const u=BKU;if(u&&u.cones!==undefined)BNK.cones(c,t,v,Math.min(4,u.cones),u.bkOT>0?1-u.bkOT/.6:0)}}
/* Rootbound art test: a realistic Ketapang (Terminalia catappa) painted in code.
   Preview only, not wired into the game.

   How it works: the tree is grown as a small 3D model (trunk, tiers of
   sympodial "Terminalia branching", rosettes of obovate leaves at upturned
   branch tips), every leaf is lit from the upper left with diffuse light,
   gloss, see-through light on undersides and crown shade, then the parts are
   painted far to near onto a canvas. Paint it once and keep the canvas as a
   sprite; drawing that canvas each frame is one drawImage.

   KETA.render({S, variant, seed, dmg, paper, shadow, makeCanvas})
     S        pixels per tree unit (the trunk is 112 units tall)
     variant  0 normal, 1 fruiting, 2 flowering (red flush + flower spikes)
     seed     any integer: each seed grows a different tree
     dmg      0..1 damage, drops and dries leaves, fruit falls first
     paper    adds paper grain and a soft cut-out edge shadow (default true)
     shadow   ground shadow and fallen leaves (default true)
     roots    true: a floating, intact tree with its whole root system and no ground
   returns {canvas, ox, oy}: (ox, oy) is the pixel where the trunk meets the ground. */
