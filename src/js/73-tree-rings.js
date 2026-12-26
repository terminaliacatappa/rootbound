/*§§ =========================================================================
   73. Tree Rings, Ring Trial, Ancient forms, Heartwood shop    (src/js/73-tree-rings.js)
   RINGS (hard mode ladder), the weekly Ring Trial, ANC (paper-cut
   overlays for Ancient forms of secrets, MAP by plant key), ANCP/ancShop
   (the Heartwood shop).
   ========================================================================= §§*/
/* ---------- Tree Rings, Ring Trial, Ancient forms (tree-rings-spec.md) ---------- */
/*§ RINGS: Tree Rings hard mode ladder: [name, description]. */
const RINGS=[['Elites','1 in 6 humans arrive with a shield worth 40% of their health. Short-reach plants do 60% less to it; ranged and area hits are full.'],['Medics','One human in 16 is a medic and heals humans near it. Kill the medic first.'],['Two bosses','When the human base falls to 30%, a second mini boss arrives with 70% of the health.'],['Fire and wings','After 90 s, flame humans and flyers join the waves.'],['The Gauntlet','Rings 1 to 4 together, and the final boss gets a second phase at half health.']];
const ringS=()=>{const t=S.tr||(S.tr={best:{},hw1:{},trial:{wk:-1,w:0,r:0,done:0},anc:{},wear:{}});return t};
const ringOpen=w=>!!(S.hclr||{})[(w-1)*8+7];
function ringNow(){const c=ccS();let t=Date.now()+(c.off||0);if(t<(c.seen||0))t=c.seen;return t}
function ringWeek(){return Math.floor((Math.floor((ringNow()+8*36e5)/864e5)+3)/7)}
function ringTrial(){const T=ringS(),wk=ringWeek(),ws=[];for(let w=1;w<=20;w++)if((T.best[w]||0)>=1)ws.push(w);if(!ws.length)return null;const w=ws[Math.floor(ccRng(wk*7919+13)()*ws.length)],r=Math.min(5,(T.best[w]||0)+1);if(T.trial.wk!==wk)T.trial={wk,w,r,done:0};else{T.trial.w=w;T.trial.r=r}return T.trial}
const RINGF=[.68,.80,.88,.97,1.07];
function startRing(w,r,skip){if(!skip){preTeam(()=>startRing(w,r,1));return}const st=hardStage((w-1)*8+7);st.ring=r;st.m=+(st.m*RINGF[r-1]).toFixed(2);st.base=Math.round(st.base*RINGF[r-1]);if(S.hchal){st.chal=S.hchal;st.n+=' · '+CHAL[S.hchal][0]}st.n+=' · Ring '+r;STAGES[CCI]=st;save();startBattle2(CCI,false);setTimeout(()=>{if(B&&STAGE.ring)float((EB+PB)/2,GY-230,'Ring '+r+': '+RINGS[r-1][0],'#e0c040')},900)}
function ringScreen(){const T=ringS(),tr=ringTrial(),ws=[];for(let w=1;w<=20;w++)if(ringOpen(w))ws.push(w);const btns=ws.map(w=>['World '+w+' · rings cleared '+(T.best[w]||0)+'/5','alt',()=>ringWorld(w)]);
 if(tr)btns.unshift(['Weekly Ring Trial: World '+tr.w+', Ring '+tr.r+(tr.done?' (done)':''),'',()=>startRing(tr.w,tr.r)]);btns.push(['Heartwood shop (Ancient forms)','alt',()=>ancShop()]);btns.push(['Back','ghost',()=>ccScreen()]);
 modal(`<h2>Tree Rings</h2><p class="sm">Each ring is that world's Hard last stage with new enemy rules, stacked on the ring before. Clear a world's Hard final stage to open Ring 1. First clear of Ring N pays 10 x N Heartwood (+50% under a star challenge).</p><p><b>Heartwood ${ccS().hw}</b></p>${tr?`<p class="sm"><b>Weekly Ring Trial</b>: World ${tr.w}, Ring ${tr.r}, 30 Heartwood the first time this week${tr.done?' (cleared)':''}. Resets Monday midnight, Singapore time.</p>`:''}${ws.length?'':'<p class="sm">Clear a world\'s Hard last stage first.</p>'}`,btns)}
function ringWorld(w){const T=ringS(),b=T.best[w]||0,btns=[];for(let r=1;r<=5;r++)btns.push(['Ring '+r+': '+RINGS[r-1][0]+(b>=r?' ✓':''),r<=b+1?'alt':'ghost',(x=>()=>{if(x<=b+1)startRing(w,x)})(r)]);btns.push(['Back','ghost',()=>ringScreen()]);modal(`<h2>World ${w}: rings</h2>${RINGS.map((r,i)=>`<p class="sm"><b>${i+1}. ${r[0]}</b>: ${r[1]}</p>`).join('')}<p class="sm">Star challenge now: ${S.hchal?CHAL[S.hchal][0]:'none'} (set it in Hard mode on the stage list).</p>`,btns)}
function ringEnd(win){const T=ringS(),w=STAGE.world||1,r=STAGE.ring;MUS.want(null);let msg;
 if(win){play('win');let hw=0,dew=0,lines=[];if(!T.hw1[w+':'+r]){T.hw1[w+':'+r]=1;hw+=10*r*(STAGE.chal?1.5:1);lines.push('First clear of Ring '+r)}
  T.best[w]=Math.max(T.best[w]||0,r);const tr=T.trial;if(tr&&tr.w===w&&tr.r===r&&tr.wk===ringWeek()&&!tr.done){tr.done=1;hw+=30;dew+=5;lines.push('Weekly Ring Trial')}
  ccS().hw+=hw;wst().dew+=dew;save();msg=`<h2>Ring ${r} cleared!</h2><p>${lines.length?lines.join(', ')+': +'+hw+' Heartwood'+(dew?', +'+dew+' Dewdrops':''):'Cleared again. Heartwood is for first clears and the weekly Trial.'}</p>`}
 else{play('lose');S.losses++;save();msg='<h2>Ring lost</h2><p class="sm">Nothing is lost. Rings are tuned to be hard: bring a balanced team and answer the rule.</p>'}
 setTimeout(()=>modal(msg,[['Back to the rings','',()=>{show('home');ringScreen()}],['Home','ghost',()=>show('home')]]),700)}
function ringTick(dt){if(!B||!STAGE||!STAGE.ring){if(B&&B.ancCool===undefined)ancTick(dt);else if(B)ancTick(dt);return}ancTick(dt);const R=STAGE.ring;B.rN=B.rN||0;B.anc=B.anc||{block:0,cooled:0};
 for(const h of B.them){if(h.rSeen)continue;h.rSeen=1;if(h.def.boss||h.def.final||h.def.comp||h.husk)continue;if(R===5&&B.t<=90)continue;const n=B.rN++;
  if(R>=1&&(R<2||B.t>90)&&n%6===2)h.rsh=h.max*.4;if(R>=2&&B.t>90&&n%16===7){h.medic=1}
  if(R>=4&&B.t>90&&n%16===3)h.rFly=1;if(R>=4&&B.t>90&&n%16===11)h.rFlame=1}
 for(const h of B.them)if(!h.dead&&h.medic){for(const q of B.them)if(!q.dead&&q!==h&&Math.abs(q.x-h.x)<200&&q.hp<q.max)q.hp=Math.min(q.max,q.hp+q.max*.02*dt)}
 if(R>=3&&!B.r3&&B.eb&&B.eb.hp/B.eb.max<=.3){B.r3=1;B.r3n=B.them.filter(h=>h.def.boss&&!h.def.final).length;B.bossQ=(B.bossQ||0)+1;float((EB+PB)/2,GY-200,'A second boss arrives!','#ff4a3a')}
 if(B.r3&&!B.r3s){const bs=B.them.filter(h=>h.def.boss&&!h.def.final);if(bs.length>B.r3n){B.r3s=1;const b=bs[bs.length-1];b.hp=b.max=Math.round(b.max*.7)}}
 if(R>=5&&!B.r5){const f=B.them.find(h=>!h.dead&&h.def.final);if(f&&f.hp/f.max<.5){B.r5=1;f.atk=Math.round(f.atk*1.5);for(const u of B.us)if(!u.dead){u.kb=0;const d=Math.min(640,PB-20-u.x);if(d>0){u.sl=d;u.slv=d/.5}}B.shake=.6;B.hs=.25;float((EB+PB)/2,GY-230,'Second phase!','#ff4a3a');bossEscort(Math.ceil(STAGE.esc*1.15))}}}
function ringDraw(c,X,Y,sc){if(!B||!STAGE||!STAGE.ring)return;for(const h of B.them){if(h.dead)continue;const s=h.def.scale||1;if(h.rsh>0){c.save();c.translate(X(h.x),Y(GY+h.y*.6));c.scale(-sc,sc);c.strokeStyle='#5ec8e8';c.globalAlpha=.85;c.lineWidth=4;c.beginPath();c.arc(-4,-36*s,34*s,-1.2,1.2);c.stroke();c.restore()}
 if(h.medic){c.save();c.translate(X(h.x),Y(GY+h.y*.6));c.scale(-sc,sc);c.fillStyle='#fff';c.fillRect(-9,-96*s-9,18,18);c.fillStyle='#2eaa4a';c.fillRect(-3,-96*s-8,6,16);c.fillRect(-8,-96*s-3,16,6);c.restore()}}}
/* ---- Ancient forms for secrets (art: paper-cut overlays on the real sprite) ---- */
/* Ancient forms, style samples. Draws the current secret, then adds shape, marks of its past and slow movement. */
const ANC=(()=>{
const PI=Math.PI,S=Math.sin,C=Math.cos;
const D=()=>DRAW,CUR=[0,0,0,{}];
const POLY=(c,p,f,s)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=1.2;c.stroke()}};
const ELL=(c,x,y,rx,ry,f,r=0)=>{c.beginPath();c.ellipse(x,y,rx,ry,r,0,7);c.fillStyle=f;c.fill()};
const RECT=(c,x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
const shadow=(c,fn,o=2,a=.28)=>{c.save();c.translate(o,o*1.2);c.globalAlpha=a;fn('#000');c.restore();c.save();fn();c.restore()};
const MOSS='#6c8c3a',MOSS2='#8aa84a',MOSSD='#4d6a2c',RUST='#a65a30',RUSTD='#6e3a20',LICH='#c3cf86';
function moss(c,x,y,r,n,seed=1){for(let i=0;i<n;i++){const a=(i*2.4+seed)*1.7,d=((i*37+seed*13)%100)/100*r;ELL(c,x+C(a)*d,y+S(a)*d*.5,r*.28,r*.18,i%2?MOSS:MOSS2)}}
function fern(c,x,y,len,ang,col='#4d8a3a',t=0){c.save();c.translate(x,y);c.rotate(ang+S(t*1.3+x)*.06);c.strokeStyle=col;c.lineWidth=1.6;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.3,-len*.5,len*.1,-len);c.stroke();for(let i=1;i<=9;i++){const u=i/10,py=-len*u,px=len*(.2*u)*(1-u)*2,w=len*.28*(1-u*.7);c.beginPath();c.moveTo(px,py);c.lineTo(px+w,py-w*.45);c.moveTo(px,py);c.lineTo(px-w,py-w*.45);c.stroke()}c.restore()}
function pitcher(c,x,y,sz,ang,t,col='#7e1c40',rim='#d8607a'){c.save();c.translate(x,y);c.rotate(ang);c.scale(sz,sz);
 shadow(c,f=>{c.beginPath();c.moveTo(-8,0);c.bezierCurveTo(-32,-6,-34,-50,-9,-62);c.lineTo(9,-62);c.bezierCurveTo(34,-50,32,-6,8,0);c.closePath();c.fillStyle=f||col;c.fill()},1.5);
 for(let i=0;i<6;i++)ELL(c,-8+((i*7)%15),-12-i*8,3,2.2,'#5a1030');
 ELL(c,0,-62,10.5,3.6,rim);ELL(c,0,-62,7.5,2.4,'#2a0a18');
 c.save();c.translate(8,-64);c.rotate(-.9+S(t*1.1+x)*.05);c.beginPath();c.ellipse(4,-12,13,8,-.5,0,7);c.fillStyle='#a03256';c.fill();c.restore();c.restore()}
function tire(c,x,y,r){ELL(c,x,y,r,r,'#2a2a2c');ELL(c,x,y,r*.55,r*.55,'#6b6b70');ELL(c,x,y,r*.18,r*.18,'#2a2a2c')}
function bubbles(c,x,y,t,n){for(let i=0;i<n;i++){const u=((t*.35+i/n)%1);ELL(c,x+S(i*3+t)*6,y-u*60,2.2*(1-u)+.6,2.2*(1-u)+.6,'rgba(255,230,240,'+(.7*(1-u))+')')}}

/* ---------------- Necrollante ---------------- */
function necro(c,t){
 const sw=S(t*.9)*.03;
 // young heads of the same plant on the shared root mat (same art, smaller, behind)
 for(const [x,k,ph,r] of [[-150,.62,1.7,-.06],[160,.54,3.1,.07],[-60,.78,2.4,0]]){c.save();c.translate(x,0);c.rotate(r);c.scale(k,k);D().rimba(c,t+ph,0,0,0,{});c.restore()}
 c.strokeStyle='#5a3a24';c.lineWidth=9;c.lineCap='round';for(const x of[-150,-100,160,110]){c.beginPath();c.moveTo(x,-3);c.lineTo(x*.4,-5);c.stroke()}
 D().rimba(c,t,CUR[0],CUR[1],CUR[2],CUR[3]);
 // scars on the main pitcher: pale healed cracks with green resin
 c.save();c.lineCap='round';
 for(const [x1,y1,x2,y2,x3,y3] of [[-52,-118,-30,-90,-48,-60],[34,-140,48,-100,30,-70],[-8,-60,6,-40,-4,-18]]){c.strokeStyle='#d99aa8';c.lineWidth=3;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineTo(x3,y3);c.stroke();c.strokeStyle='#8cb04a';c.lineWidth=1.3;c.stroke()}
 c.restore();
 // swallowed town: hard hat, handbag strap, bent lamp post in the pitcher mouth
 c.save();c.translate(-6,-188);
 shadow(c,f=>{c.beginPath();c.arc(-18,2,13,PI,0);c.closePath();c.fillStyle=f||'#d9a82a';c.fill();RECT(c,-33,1,30,3,f||'#b8861c')},1.2);
 c.strokeStyle='#6a4a3a';c.lineWidth=2.4;c.beginPath();c.moveTo(14,2);c.quadraticCurveTo(24,-18,34,-4);c.stroke();
 c.strokeStyle='#8a8f96';c.lineWidth=3.2;c.beginPath();c.moveTo(2,0);c.lineTo(8,-34);c.lineTo(24,-40);c.stroke();ELL(c,26,-39,5,2.6,'#e7d9a0');
 c.restore();
 bubbles(c,-6,-190,t,5);
 // roots: a tyre and a crushed street sign half eaten by the mat
 tire(c,-60,-8,16);
 c.save();c.translate(58,-6);c.rotate(-.5);RECT(c,-2,-34,4,36,'#7e868c');POLY(c,[-14,-44,14,-44,14,-26,-14,-26],'#2f6f9a','#cfd6da');POLY(c,[-8,-38,6,-38,6,-33,-8,-33],'#f0f0f0');c.restore();
 moss(c,-60,-18,22,6,2);moss(c,60,-12,20,6,5);
}
/* ---------------- Neko-sugi ---------------- */
function neko(c,t){
 const K=1.32,H=n=>{const v=Math.sin(n*12.9898+3.3)*43758.5453;return v-Math.floor(v)};
 c.save();c.scale(K,K);D().catsugi(c,t,CUR[0],CUR[1],CUR[2],CUR[3]);
 // extra cats: sitting along the tiers, up the trunk, and on the roots
 for(let i=0;i<46;i++){const u=H(i+1),v=H(i*7+2);const y=-30-u*205,half=(175*(1-(-y)/300))*.9;const x=(v*2-1)*half;
  const bob=Math.max(0,Math.sin(t*(1.2+H(i)*1.4)+i*2))*1.6;
  c.save();c.translate(x,y-bob);c.scale((i%2?1:-1)*(.55+H(i+9)*.3),.55+H(i+9)*.3);try{D().catling(c,t,0,0,0,{ci:i%7})}catch(e){}c.restore()}
 for(let i=0;i<8;i++){const x=-120+i*34+H(i+30)*10;c.save();c.translate(x,-4);c.scale((i%2?1:-1)*.8,.8);try{D().catling(c,t,0,0,0,{ci:(i*3)%7})}catch(e){}c.restore()}
 c.restore();
 // shimenawa rope with paper streamers around the trunk
 c.save();c.translate(0,-84);
 c.strokeStyle='#d8c48a';c.lineWidth=6;c.lineCap='round';c.beginPath();for(let i=0;i<=40;i++){const x=-56+i*2.8,y=Math.sin(i/40*PI)*11;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
 for(const x of[-36,-8,22,48]){const y=Math.sin((x+56)/112*PI)*11+3,sw=S(t*1.6+x)*2;POLY(c,[x-3,y,x+3,y,x+4+sw,y+9,x-2+sw,y+12,x+5+sw,y+18,x-3+sw,y+17],'#f6f2e6','#cfc7b0')}
 c.restore();
 // eyes of old cats at knot-holes
 for(const [x,y,ph] of [[-16,-190,0],[26,-250,2],[-34,-300,4]]){if(S(t*.7+ph)>-.2){ELL(c,x,y,2.4,3.2,'#ffe27a');ELL(c,x+9,y,2.4,3.2,'#ffe27a')}}
}
/* ---------------- Dendrosaurus ---------------- */
function trex(c,t){
 c.save();c.scale(1.14,1.14);c.translate(0,0);
 c.save();D().trex(c,t,CUR[0],CUR[1],CUR[2],CUR[3]);c.restore();
 // body marks
 c.lineCap='round';
 for(const [x,y,l,a] of [[-30,-168,60,.9],[-10,-150,56,.95],[10,-134,52,1.0]]){c.strokeStyle='#cfd6a0';c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x+C(a)*l*.7,y+S(a)*l*.7);c.stroke();c.strokeStyle='#3d5a2a';c.lineWidth=1;c.stroke()}
 // moss and bracket fungi on the back and hip
 for(const [x,y] of [[-55,-215],[-30,-245],[5,-255],[-80,-185]]){moss(c,x,y,20,5,x);}
 for(const [x,y,r] of [[-48,-200,9],[-70,-170,7],[-22,-232,8]]){c.save();c.translate(x,y);c.rotate(-.4);ELL(c,0,0,r,r*.45,'#d0a46a');ELL(c,0,r*.25,r*.8,r*.18,'#a8784a');c.restore()}
 // ferns down the spine
 for(const [x,y,l,a] of [[-72,-212,34,-.9],[-48,-238,38,-.5],[-24,-258,42,-.15],[4,-266,40,.2],[-92,-188,28,-1.2]])fern(c,x,y,l,a,'#4a8a3a',t);
 // saplings growing from the brow
 for(const [x,y,h] of [[104,-290,30],[122,-286,22]]){c.strokeStyle='#5a4028';c.lineWidth=2.2;c.beginPath();c.moveTo(x,y);c.lineTo(x+S(t+x)*1,y-h);c.stroke();ELL(c,x,y-h,9,5,'#4f9a3a',-.4);ELL(c,x+5,y-h*.7,7,4,'#6bb04a',.5)}
 // broken teeth: dark gaps and a stump
 RECT(c,122,-262,10,6,'#35402a');POLY(c,[134,-258,138,-258,136,-253],'#e9e4cc');
 // iron: a rusted girder and wire stuck in the shoulder
 c.save();c.translate(52,-208);c.rotate(-.6);shadow(c,f=>{RECT(c,-4,-6,70,12,f||RUST);RECT(c,-4,-6,70,3,f||RUSTD)},1.4);for(let i=0;i<5;i++)ELL(c,6+i*13,0,1.6,1.6,'#4a2a18');c.restore();
 c.strokeStyle='#33363a';c.lineWidth=1.6;c.beginPath();c.moveTo(60,-214);c.quadraticCurveTo(90,-170,70,-130);c.stroke();
 c.restore();
}
/* ---------------- Hollow Redwood ---------------- */
function redwood(c,t){
 // a second burnt snag leaning from the same roots with young trees on it
 c.save();c.translate(-92,0);c.rotate(-.1);c.scale(.58,.62);D().hollowredwood(c,t+1.4,0,0,0,{});for(const [x,h] of [[-6,70],[10,48]]){c.save();c.translate(x,-352);c.scale(1.7,1.7);RECT(c,-1.6,-h,3.2,h,'#4a2a18');for(let i=0;i<4;i++){const w=13-i*2.6,yy=-h*(.25+i*.2);POLY(c,[-w,yy+6,w,yy+6,0,yy-12],i%2?'#3f7a3a':'#4f8f44')}c.restore()}c.restore();
 c.save();c.scale(1.14,1.14);D().hollowredwood(c,t,CUR[0],CUR[1],CUR[2],CUR[3]);
 // charcoal patches
 c.globalAlpha=.8;for(const [x,y,w,h] of[[-58,-120,22,60],[30,-90,18,70],[-18,-250,26,50]])POLY(c,[x,y,x+w,y+6,x+w-4,y+h,x+3,y+h-6],'#1d1410');c.globalAlpha=1;
 // young trees growing from the ground around the trunk, on moss mounds
 for(const [x,h,sc] of [[-84,60,1.1],[-66,40,.8],[84,50,.95]]){c.save();c.translate(x,0);ELL(c,0,-1,16*sc,5*sc,MOSS);c.rotate(S(t*.9+x)*.03);c.scale(sc,sc);RECT(c,-1.6,-h,3.2,h,'#4a2a18');for(let i=0;i<5;i++){const w=14-i*2.4,yy=-h*(.2+i*.18);POLY(c,[-w,yy+6,w,yy+6,0,yy-12],i%2?'#3f7a3a':'#4f8f44')}c.restore()}
 // rusted girder wrapped by the trunk
 c.save();c.translate(70,-90);c.rotate(.55);shadow(c,f=>{RECT(c,-6,-60,10,92,f||RUST);RECT(c,-12,-60,22,4,f||RUSTD);RECT(c,-12,28,22,4,f||RUSTD)},1.4);c.restore();
 moss(c,-60,-8,26,6,3);moss(c,70,-6,22,5,6);
 c.restore();
 // extra embers
 for(let i=0;i<10;i++){const u=((t*.25+i*.1)%1);ELL(c,-40+((i*53)%80)+S(t+i)*8,-60-u*300,1.8*(1-u)+.6,1.8*(1-u)+.6,'rgba(255,170,60,'+(.9*(1-u))+')')}
}
/* ---------------- Umibozu ---------------- */
function umi(c,t){
 D().umibozu(c,t,CUR[0],CUR[1],CUR[2],CUR[3]);
 // barnacles
 for(const [x,y,r] of [[-170,-90,16],[-120,-170,14],[150,-100,18],[100,-190,12],[-60,-60,12]]){for(let i=0;i<9;i++){const a=i*2.1,d=(i*5)%r;ELL(c,x+C(a)*d,y+S(a)*d*.6,3.2,2.6,i%2?'#d9d4c0':'#b8b4a0')}}
 // wrecked ship caught in the dome: hull, snapped mast, torn sail
 c.save();c.translate(36,-232);c.rotate(.34+S(t*.5)*.01);
 shadow(c,f=>{POLY(c,[-110,-10,120,-34,100,16,60,34,-60,34,-96,22],f||'#6e4a2c');POLY(c,[-110,-10,120,-34,114,-22,-104,2],f||'#8a6038')},2);
 for(let i=0;i<4;i++)ELL(c,-60+i*32,6,5,5,'#1b2630');
 for(const i of[1,2]){ELL(c,-60+i*32,6,3,3,'#f0c25a')}
 // planks
 c.strokeStyle='#4a2f1a';c.lineWidth=1.1;for(let i=0;i<4;i++){c.beginPath();c.moveTo(-100+i*3,-6+i*9);c.lineTo(100-i*10,-30+i*14);c.stroke()}
 // mast and torn sail
 c.strokeStyle='#5a3a20';c.lineWidth=5;c.beginPath();c.moveTo(-10,-12);c.lineTo(-6,-120);c.stroke();c.lineWidth=3;c.beginPath();c.moveTo(-40,-100);c.lineTo(34,-104);c.stroke();
 c.save();c.translate(0,0);POLY(c,[-38,-98,32,-102,28,-60+S(t*1.2)*3,12,-40,-6,-56,-30,-34+S(t*1.4)*3],'#cfc7aa','#a89f84');c.restore();
 c.restore();
 // anchor chain wrapped round the dome
 c.strokeStyle='#4a5258';c.lineWidth=3;c.setLineDash([5,3]);c.beginPath();c.moveTo(-190,-30);c.quadraticCurveTo(-120,-210,40,-170);c.quadraticCurveTo(160,-150,200,-40);c.stroke();c.setLineDash([]);
 // small lights deep in the kelp
 for(let i=0;i<9;i++){const x=-170+i*42+S(i*5)*10,y=-20-((i*29)%60),f=.5+.5*S(t*1.6+i*1.7);ELL(c,x,y,2.4+f,2.4+f,'rgba(120,255,210,'+(.35+.55*f)+')')}
}

/* ---------------- the other secrets ---------------- */
const base=(c,k,t,o={})=>{c.save();c.translate(o.x||0,o.y||0);if(o.r)c.rotate(o.r);const sc=o.s||1;c.scale((o.f?-1:1)*sc,sc);try{if(!o.s||o.s>=1)D()[k](c,t,CUR[0],CUR[1],CUR[2],CUR[3]);else D()[k](c,t+(o.ph||0),0,0,0,{})}catch(e){}c.restore()};
function pylon(c,x,h,lean,t,col='#8a6a52'){c.save();c.translate(x,0);c.rotate(lean);shadow(c,f=>{c.strokeStyle=f||col;c.lineWidth=4;c.beginPath();c.moveTo(-20,0);c.lineTo(-6,-h);c.moveTo(20,0);c.lineTo(6,-h);c.stroke();c.lineWidth=2;for(let i=0;i<7;i++){const u=i/7,v=(i+1)/7;c.beginPath();c.moveTo(-20+14*u,-h*u);c.lineTo(20-14*v,-h*v);c.moveTo(20-14*u,-h*u);c.lineTo(-20+14*v,-h*v);c.stroke()}RECT(c,-30,-h,60,5,f||col);RECT(c,-24,-h*.78,48,4,f||col)},1.5);for(const sx of[-28,-8,10,28])ELL(c,sx,-h+8,2.6,4,'#8fd0c8');moss(c,0,-h*.3,24,4,2);c.restore()}
function slab(c,x,y,w,r,col='#a8a294'){c.save();c.translate(x,y);c.rotate(r);shadow(c,f=>{POLY(c,[-w,0,w,-3,w-3,-9,-w+2,-7],f||col)},1.2);moss(c,0,-8,w*.8,3,x);c.restore()}
function boulder(c,x,y,r,col='#7e8288'){shadow(c,f=>{c.beginPath();c.ellipse(x,y,r,r*.7,0,PI,0);c.closePath();c.fillStyle=f||col;c.fill()},1.4);ELL(c,x-r*.3,y-r*.35,r*.35,r*.2,'#9aa0a6')}
function oasisA(c,t){base(c,'oasis',t,{x:-150,s:.62,ph:1});base(c,'oasis',t,{x:160,s:.55,ph:2.3});base(c,'oasis',t,{s:1.12});
 // sunken fountain column and jars
 c.save();c.translate(-10,-6);shadow(c,f=>{RECT(c,-7,-44,14,44,f||'#c9c3ae');RECT(c,-12,-48,24,6,f||'#b3ad98');POLY(c,[-12,-6,12,-6,16,0,-16,0],f||'#9a9480')},1.4);moss(c,0,-44,12,3,5);c.restore();
 for(const x of[-60,70]){shadow(c,f=>{c.beginPath();c.ellipse(x,-10,9,11,0,0,7);c.fillStyle=f||'#b8693a';c.fill();RECT(c,x-4,-24,8,6,f||'#b8693a')},1.2)}
 for(let i=0;i<8;i++)ELL(c,-110+i*31,-3,10,3.5,i%2?'#7aa84a':'#5d9a3c')}
function gaiaA(c,t){
 // two great living boughs arch over her from the roots, with leaf clusters
 c.lineCap='round';
 for(const sd of[-1,1]){c.strokeStyle='#5a4028';c.lineWidth=14;c.beginPath();c.moveTo(sd*34,0);c.bezierCurveTo(sd*150,-60,sd*150,-300,sd*28,-410);c.stroke();c.lineWidth=7;c.beginPath();c.moveTo(sd*118,-150);c.quadraticCurveTo(sd*190,-190,sd*196,-250);c.stroke();
  for(const [x,y,r] of[[sd*135,-240,34],[sd*100,-330,30],[sd*55,-396,28],[sd*196,-254,24],[sd*150,-120,26]]){ELL(c,x+S(t+x)*2,y,r,r*.62,'#4f8f3c',sd*.4);ELL(c,x+4,y-5,r*.65,r*.38,'#6bb04a',sd*.4)}}
 c.save();c.scale(1.85,1.85);
 c.strokeStyle='#6a4a30';for(const sd of[-1,1]){c.lineWidth=3;c.beginPath();c.moveTo(sd*6,-196);c.quadraticCurveTo(sd*30,-215+S(t+sd)*2,sd*34,-250);c.stroke();c.lineWidth=2;c.beginPath();c.moveTo(sd*24,-214);c.lineTo(sd*46,-228);c.moveTo(sd*30,-232);c.lineTo(sd*18,-258);c.stroke();ELL(c,sd*36,-252,6,3.5,'#5a9a40',sd*.8);ELL(c,sd*48,-229,6,3.5,'#6bb04a',sd*.5);ELL(c,sd*18,-259,6,3.5,'#6bb04a',-sd*.8)}
 base(c,'gaia',t,{});
 for(const [x,y] of[[-14,-120],[14,-100],[-8,-70]])fern(c,x,y,22,x<0?-.9:.9,'#4a8a3a',t);
 c.restore();
 for(let i=0;i<9;i++){const a=i/9*PI*2;ELL(c,C(a)*70,-4+S(a)*8,7,4,i%2?'#f2a8c8':'#f2e07a')}
 // bark grain, blossoms and hanging vines on the boughs; buttress roots; mushrooms; butterflies
 c.lineCap='round';for(const sd of[-1,1]){c.strokeStyle='#8a6a48';c.lineWidth=2;for(let k=0;k<7;k++){const u=k/7;c.beginPath();c.moveTo(sd*(40+95*u),-30-u*270+S(k)*3);c.lineTo(sd*(46+93*u),-50-u*270);c.stroke()}
  for(const [x,y] of[[sd*128,-100],[sd*146,-180],[sd*140,-260],[sd*92,-336],[sd*196,-262],[sd*60,-392]]){for(let i=0;i<5;i++){const a=i*1.256;ELL(c,x+C(a)*5,y+S(a)*5,3.4,2.6,'#f8c8da')}ELL(c,x,y,2.4,2.4,'#f2d24a')}
  for(const [x,y,l] of[[sd*135,-240,70],[sd*100,-330,56],[sd*150,-120,44]]){c.strokeStyle='#4f8f3c';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+sd*6+S(t+x)*4,y+l*.5,x+S(t*1.2+x)*5,y+l);c.stroke();ELL(c,x+S(t*1.2+x)*5,y+l,3,4,'#6bb04a')}
  c.strokeStyle='#5a4028';c.lineWidth=11;c.beginPath();c.moveTo(sd*30,-4);c.quadraticCurveTo(sd*70,-4,sd*96,4);c.stroke();c.lineWidth=7;c.beginPath();c.moveTo(sd*40,-4);c.quadraticCurveTo(sd*60,-20,sd*80,-14);c.stroke();
  for(const [x,y,r] of[[sd*60,-6,6],[sd*76,-5,8],[sd*104,0,5]]){ELL(c,x,y,r*1.4,r*.6,'#b8483a');ELL(c,x,y+2,r*.5,r*.9,'#efe6d0')}}
 for(let i=0;i<5;i++){const x=-70+i*35+S(t*.8+i*2)*20,y=-150-((i*61)%130)+C(t*.9+i)*12,f=S(t*9+i)*.5+.5;c.save();c.translate(x,y);ELL(c,-3,0,4,3*(.4+f*.6),'#f2a03a');ELL(c,3,0,4,3*(.4+f*.6),'#f2a03a');c.restore()}
 c.save();c.translate(-92,-20);c.strokeStyle='#7a5a3a';c.lineWidth=3;c.beginPath();c.arc(0,0,20,0,7);c.stroke();c.lineWidth=1.4;for(let i=0;i<6;i++){c.beginPath();c.moveTo(0,0);c.lineTo(C(i)*20,S(i)*20);c.stroke()}c.restore()}
function mireA(c,t){base(c,'mire',t,{s:1.1});
 c.save();c.translate(40,-10);c.rotate(-.12);shadow(c,f=>{RECT(c,-8,-330,16,330,f||'#c8962a');for(let i=0;i<14;i++){c.strokeStyle=f||RUSTD;c.lineWidth=2;c.beginPath();c.moveTo(-8,-i*23);c.lineTo(8,-(i+1)*23);c.stroke()}RECT(c,-250,-340,330,12,f||'#c8962a');RECT(c,60,-352,36,34,f||'#6a6e74');RECT(c,-12,-352,34,24,f||'#d8a830')},2);c.strokeStyle='#33363a';c.lineWidth=2;c.beginPath();c.moveTo(-220,-330);c.lineTo(-220,-250);c.stroke();RECT(c,-228,-250,16,10,'#6a3a22');moss(c,0,-160,26,5,6);c.restore();
 c.save();c.translate(130,-30);c.rotate(.2);shadow(c,f=>{POLY(c,[-34,0,34,0,26,-16,-22,-16],f||'#7a8a96');POLY(c,[-22,-16,22,-16,14,-26,-12,-26],f||'#9fb0ba')},1.6);moss(c,0,-24,26,5,8);c.restore();
 for(const [x,h,a] of[[-160,230,-.12],[-120,260,-.05],[40,290,.04],[110,250,.12]]){c.save();c.translate(x,-6);c.rotate(a+S(t+x)*.015);RECT(c,-5,-h,10,h,'#587e30');ELL(c,0,-h,9,12,'#8aa84a');ELL(c,0,-h-8,6,5,'#b03a44');c.restore()}
 moss(c,-60,-8,60,10,4)}
function cloudA(c,t){
 // storm thickens behind
 for(const [x,y,r] of[[-90,-300,80],[40,-330,100],[120,-290,70]])ELL(c,x,y,r*1.4,r*.55,'#8a97a8');
 base(c,'cloudweaver',t,{s:1.1});
 for(const [x,y,r] of[[-60,-282,60],[70,-300,70]])ELL(c,x,y,r*1.3,r*.32,'rgba(70,84,104,.55)');
 pylon(c,150,230,.12,t);pylon(c,-165,170,-.1,t);
 c.strokeStyle='#33363a';c.lineWidth=1.6;c.beginPath();c.moveTo(150,-222);c.quadraticCurveTo(0,-170,-165,-165);c.stroke();
 if(S(t*3.1)>.93){c.strokeStyle='#fff6b0';c.lineWidth=3;c.beginPath();c.moveTo(60,-260);c.lineTo(48,-210);c.lineTo(60,-205);c.lineTo(42,-150);c.stroke()}}
function mtnA(c,t){base(c,'livingmtn',t,{x:-230,s:.42,ph:3});base(c,'livingmtn',t,{x:230,s:.4,ph:4});base(c,'livingmtn',t,{x:-120,s:.62,ph:1});base(c,'livingmtn',t,{x:120,s:.55,ph:2});base(c,'livingmtn',t,{s:1.22});
 for(const [x,y,w] of[[-124,-200,16],[120,-176,14]]){POLY(c,[x-w,y+w*1.5,x,y,x+w,y+w*1.5,x+w*.3,y+w*1.2,x,y+w*1.7,x-w*.3,y+w*1.2],'#f2f4f6')}
 c.save();c.translate(34,-250);c.rotate(.08);shadow(c,f=>{RECT(c,-2,-70,4,70,f||'#8a8f96');RECT(c,-12,-70,24,3,f||'#8a8f96');RECT(c,-8,-54,16,3,f||'#8a8f96')},1.2);c.restore();
 c.strokeStyle='rgba(200,230,255,.8)';c.lineWidth=3;c.beginPath();c.moveTo(70,-280);c.bezierCurveTo(66,-200,80,-120,70,-12);c.stroke();moss(c,-40,-8,60,9,3)}
function windA(c,t){base(c,'windmill',t,{s:1.12});
 for(const [x,y,r] of[[-20,-308,66],[66,-300,44],[-116,-258,40],[20,-352,34]]){ELL(c,x,y,r*1.2,r*.8,'#4f8a3c');ELL(c,x+r*.2,y-r*.2,r*.7,r*.45,'#6aa04a');for(let i=0;i<4;i++)ELL(c,x-r*.6+i*r*.4,y-r*.1+((i*7)%9),3.4,2.6,i%2?'#f8c8da':'#fff2f0')}
 // thick fig roots wrapping the legs and reaching the ground
 c.lineCap='round';for(const [x0,y0,x1,w] of[[-170,-190,-190,12],[-100,-170,-70,10],[60,-170,40,12],[150,-190,190,12]]){c.strokeStyle='#5a4028';c.lineWidth=w;c.beginPath();c.moveTo(x0,y0);c.bezierCurveTo(x0+30,y0+60,x1-30,-60,x1,-2);c.stroke();c.strokeStyle='#7a5a3a';c.lineWidth=w*.3;c.stroke()}
 for(const x of[-150,-60,20,100,150,200]){c.strokeStyle='#6a5030';c.lineWidth=3;c.beginPath();c.moveTo(x,-150);c.quadraticCurveTo(x+10*S(t+x),-80,x+6,-8);c.stroke()}
 // ruined stone mill tower fused on its back, ivy over the bricks
 c.save();c.translate(-60,-204);c.rotate(-.08);shadow(c,f=>{POLY(c,[-26,0,26,0,20,-86,-18,-80],f||'#a89a86');POLY(c,[-22,-80,22,-86,10,-100,-14,-96],f||'#8e8272')},1.6);for(let r=0;r<5;r++)for(let q=0;q<3;q++)RECT(c,-20+q*13+(r%2)*6,-8-r*16,10,2,'#7a6e60');ELL(c,0,-52,5,8,'#2a2a2e');moss(c,0,-60,24,6,4);c.restore();
 // tattered bunting from the head to the wheel
 c.strokeStyle='#7a6a4a';c.lineWidth=1.4;c.beginPath();c.moveTo(-250,-190);c.quadraticCurveTo(0,-110,220,-250);c.stroke();
 ['#c4403a','#e8c25a','#3a7a9a','#f0e8d0','#6aa04a','#c4403a','#e8c25a','#3a7a9a'].forEach((col,i)=>{const u=(i+.5)/8,x=-250+470*u,y=(1-u)*(1-u)*-190+2*u*(1-u)*-110+u*u*-250,sw=S(t*2+i)*2;POLY(c,[x-5,y,x+5,y,x+sw,y+13],col)});
 // dragged wreck on a chain behind
 c.strokeStyle='#4a5258';c.lineWidth=3;c.setLineDash([5,3]);c.beginPath();c.moveTo(-262,-168);c.quadraticCurveTo(-330,-120,-352,-26);c.stroke();c.setLineDash([]);
 c.save();c.translate(-380,-12);c.rotate(-.12);shadow(c,f=>{RECT(c,-34,-30,68,26,f||RUST);RECT(c,-12,-52,34,22,f||'#7a5a3a')},1.6);tire(c,-20,-4,12);tire(c,20,-4,12);moss(c,0,-34,28,5,9);c.restore();
 moss(c,-210,-120,40,6,2);moss(c,170,-100,40,6,5)}
function tideA(c,t){base(c,'tidewalker',t,{s:1.14});
 c.save();c.translate(-190,-22);c.rotate(-.35);shadow(c,f=>{POLY(c,[-60,0,70,-10,52,22,-44,22],f||'#7a5a3c');RECT(c,-4,-60,5,60,f||'#6a4a2c')},1.8);c.restore();
 for(const [x,y] of[[130,-30],[160,-14],[-96,-50],[108,-80]])for(let i=0;i<5;i++)ELL(c,x+i*5,y-((i*3)%8),3,2.4,'#e3dec8');
 c.save();c.translate(190,-8);shadow(c,f=>{c.strokeStyle=f||'#5a6066';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(0,-60);c.lineTo(0,0);c.moveTo(-18,-44);c.lineTo(18,-44);c.moveTo(-22,-14);c.quadraticCurveTo(0,10,22,-14);c.stroke()},1.2);c.restore()
 for(const [x,h,col] of[[-150,50,'#e0707a'],[-170,34,'#e89aa0'],[150,44,'#e0707a'],[205,30,'#e89aa0']]){c.strokeStyle=col;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(x,0);c.lineTo(x,-h);c.moveTo(x,-h*.5);c.lineTo(x+9,-h*.8);c.moveTo(x,-h*.7);c.lineTo(x-8,-h*.95);c.stroke()}}
function mandA(c,t){
 base(c,'mandrake',t,{x:-90,s:.8,ph:1.1});base(c,'mandrake',t,{x:92,s:.7,ph:2.4});base(c,'mandrake',t,{s:1.45});
 for(let i=0;i<9;i++){const a=i/9*PI*2;c.strokeStyle='#5a4028';c.lineWidth=3;c.beginPath();c.moveTo(C(a)*50,-4);c.quadraticCurveTo(C(a)*80,S(a)*10+2,C(a)*104,-2);c.stroke()}
 // broken paving heaved up around it, a fallen street lamp
 for(const [x,w,r] of[[-150,44,-.35],[-100,36,.3],[110,40,-.28],[158,46,.4],[-30,30,.1],[40,28,-.12]])slab(c,x,6,w,r);
 c.save();c.translate(-10,-14);c.rotate(-.06);shadow(c,f=>{RECT(c,-170,-4,340,7,f||'#6a6e74');RECT(c,100,-10,56,8,f||'#6a6e74')},1.6);ELL(c,150,-8,10,5,'#e7d9a0');moss(c,-40,-6,40,5,3);c.restore()}
function dragonA(c,t){
 for(const [x,h] of[[-150,70],[-110,48],[120,64],[165,44]])POLY(c,[x-12,0,x,-h,x+12,0],'#1e1a1c');
 base(c,'dragonblood',t,{s:1.12});
 c.save();c.translate(62,-210);c.rotate(.5);shadow(c,f=>{RECT(c,-4,-60,9,100,f||RUST);RECT(c,-12,-60,24,5,f||RUSTD)},1.4);c.restore();
 c.strokeStyle='#e0a040';c.lineWidth=2;c.lineCap='round';for(const [x,y,l] of[[-30,-200,40],[28,-150,46],[-14,-110,40]]){c.beginPath();c.moveTo(x,y);c.lineTo(x+l*.3,y+l);c.stroke()}
 for(let i=0;i<12;i++){const u=((t*.3+i*.083)%1);ELL(c,-90+((i*53)%180),-90-u*260,2*(1-u)+.7,2*(1-u)+.7,'rgba(255,120,50,'+(.85*(1-u))+')')}}
function tallA(c,t){base(c,'tallgrass',t,{x:-70,s:1.3,ph:1.4});base(c,'tallgrass',t,{x:80,s:1.2,ph:.6});base(c,'tallgrass',t,{s:1.1});
 pylon(c,-10,280,-.06,t,'#74604c');c.strokeStyle='#33363a';c.lineWidth=1.6;c.beginPath();c.moveTo(-10,-272);c.quadraticCurveTo(-90,-250,-160,-230);c.stroke();
 for(let i=0;i<14;i++){ELL(c,-130+i*24+S(i)*8,-8-((i*17)%14),4,2.4,'#d9b24a')}}
function skyA(c,t){base(c,'skyroot',t,{s:1.28});
 pylon(c,-60,250,-.05,t,'#8a735a');pylon(c,70,200,.08,t,'#8a735a');
 c.strokeStyle='#33363a';c.lineWidth=1.8;c.beginPath();c.moveTo(-60,-244);c.quadraticCurveTo(0,-200,70,-196);c.stroke();c.beginPath();c.moveTo(-60,-200);c.quadraticCurveTo(0,-160,70,-160);c.stroke();
 c.save();c.translate(10,-420);c.rotate(-.5);shadow(c,f=>{c.beginPath();c.ellipse(0,0,22,9,0,0,7);c.fillStyle=f||'#b8bec2';c.fill();RECT(c,-2,-3,4,16,f||'#7a8086')},1.2);c.restore();
 for(let i=0;i<6;i++){const f=.5+.5*S(t*2+i);ELL(c,-80+i*34,-30-((i*23)%160),2.6,2.6,'rgba(120,230,255,'+(.3+.5*f)+')')}}
function tatzA(c,t){base(c,'tatzelwurm',t,{s:1.22});base(c,'tatzelwurm',t,{x:-120,s:.55,f:1,ph:2});
 c.save();c.translate(-20,-34);c.rotate(-.08);shadow(c,f=>{RECT(c,-24,-20,48,26,f||'#c4403a');RECT(c,-18,-16,14,10,f||'#bcd6e0');RECT(c,4,-16,14,10,f||'#bcd6e0');RECT(c,-30,-24,60,5,f||'#8a2a26')},1.6);c.strokeStyle='#33363a';c.lineWidth=2;c.beginPath();c.moveTo(-4,-24);c.lineTo(-4,-66);c.stroke();c.restore();
 for(const [x,y] of[[-80,-8],[40,-6],[100,-10]]){boulder(c,x,y,16);}
 for(const [x,y] of[[20,-100],[70,-160]]){for(let i=0;i<10;i++){const a=i*.63;ELL(c,x+C(a)*7,y+S(a)*7,3,5,'#f4f2ea',a)}ELL(c,x,y,3,3,'#e0b84a')}}
function campA(c,t){base(c,'campion',t,{x:-120,s:.8,ph:1});base(c,'campion',t,{x:130,s:.7,ph:2});base(c,'campion',t,{s:1.5});
 for(const [x,y,r] of[[-210,-4,18],[-170,-4,12],[200,-4,20],[240,-4,12]])boulder(c,x,y,r,'#8d949c');
 pylon(c,-70,150,.06,t,'#6a7078');pylon(c,190,120,-.05,t,'#6a7078');c.strokeStyle='#33363a';c.lineWidth=2;c.beginPath();c.moveTo(-70,-146);c.quadraticCurveTo(60,-110,190,-116);c.stroke();c.save();c.translate(50,-105);shadow(c,f=>{RECT(c,-14,0,28,22,f||'#c4403a');RECT(c,-10,4,20,9,f||'#bcd6e0')},1.3);c.strokeStyle='#33363a';c.beginPath();c.moveTo(0,0);c.lineTo(0,-12);c.stroke();c.restore();
 for(const [x,y,w] of[[-120,-34,26],[40,-58,30],[130,-30,22]])POLY(c,[x-w,y+8,x-w*.4,y-4,x+w*.2,y-9,x+w,y+6,x,y+12],'#f4f7fa')}
function driftA(c,t){
 // a drifting colony: two young blooms float higher, tied to the old one by long root cords
 const f1=S(t*.5)*8,f2=S(t*.6+2)*9;
 c.strokeStyle='#5a4a60';c.lineWidth=3;c.beginPath();c.moveTo(-40,-330);c.quadraticCurveTo(-150,-380+f1,-200,-440+f1);c.stroke();c.beginPath();c.moveTo(40,-330);c.quadraticCurveTo(160,-360+f2,230,-410+f2);c.stroke();
 base(c,'driftbloom',t,{x:-210,y:-310+f1,s:.5,ph:1.2});base(c,'driftbloom',t,{x:230,y:-290+f2,s:.42,ph:2.6});
 base(c,'driftbloom',t,{s:1.25});
 // old balloon cloth draped over the cap, sagging at the edge
 c.save();c.translate(0,-402);shadow(c,f=>{c.beginPath();c.moveTo(-120,26);c.bezierCurveTo(-96,-40,96,-40,120,26);c.quadraticCurveTo(100,12+S(t)*2,80,32);c.quadraticCurveTo(40,10,0,34);c.quadraticCurveTo(-44,12,-80,32);c.quadraticCurveTo(-100,14,-120,26);c.fillStyle=f||'#c9524a';c.fill()},2);
 c.save();c.clip();for(const [col,x] of[['#e8c25a',-70],['#f0e8d0',-24],['#3a7a9a',22],['#e8c25a',68]]){c.beginPath();c.moveTo(x-6,30);c.quadraticCurveTo(x-20,-14,x-4,-34);c.lineTo(x+18,-34);c.quadraticCurveTo(x+30,-14,x+16,30);c.fillStyle=col;c.fill()}c.restore();
 POLY(c,[-12,-12,10,-18,8,6],'#4a2a28');c.restore();
 // wicker gondola swinging below on frayed ropes, tangled power line and lanterns
 c.save();c.translate(-110,-70);c.rotate(S(t*.8)*.06);c.strokeStyle='#4a3a2a';c.lineWidth=1.6;c.beginPath();c.moveTo(-12,-60);c.lineTo(-18,-4);c.moveTo(12,-60);c.lineTo(18,-4);c.stroke();shadow(c,f=>{POLY(c,[-22,-4,22,-4,18,26,-18,26],f||'#a87c4a')},1.4);c.strokeStyle='#6a4a2a';c.lineWidth=1;for(let i=0;i<4;i++){c.beginPath();c.moveTo(-18+i*12,-4);c.lineTo(-16+i*11,26);c.stroke()}c.restore();
 c.strokeStyle='#33363a';c.lineWidth=1.6;c.beginPath();c.moveTo(-190,-190);c.quadraticCurveTo(-40,-120+S(t)*4,150,-210);c.stroke();
 for(let i=0;i<5;i++){const u=(i+1)/6,x=-190+340*u,y=(1-u)*(1-u)*-190+2*u*(1-u)*-120+u*u*-210+8;ELL(c,x,y+6,4,6,'#f0d878');ELL(c,x,y+6,9,11,'rgba(240,216,120,.18)')}
 for(let i=0;i<12;i++){const u=((t*.2+i*.083)%1);ELL(c,-170+((i*47)%340)+S(t+i)*10,-60-u*260,2.2,2.2,'rgba(230,240,120,'+(.8*(1-u))+')')}}
ANCX={oasis:oasisA,gaia:gaiaA,mire:mireA,cloudweaver:cloudA,livingmtn:mtnA,windmill:windA,tidewalker:tideA,mandrake:mandA,dragonblood:dragonA,tallgrass:tallA,skyroot:skyA,tatzelwurm:tatzA,campion:campA,driftbloom:driftA};
const MAP={rimba:necro,catsugi:neko,trex:trex,hollowredwood:redwood,umibozu:umi};for(const k in ANCX)MAP[k]=ANCX[k];
return{MAP,K:{POLY,ELL,RECT,shadow,moss,fern,tire,boulder,slab,pylon,CUR,D,MOSS,MOSS2,MOSSD,RUST,RUSTD,LICH},draw(c,u,w,d,st,Q){CUR[0]=w;CUR[1]=u.a;CUR[2]=d;CUR[3]=st||{};c.save();try{MAP[u.k](c,u.t)}catch(e){}c.restore()},use(u){return !u.side&&!u.dead&&GQ()>=1&&!!MAP[u.k]&&typeof ancWorn==='function'&&!!ancWorn(u)}}})();

/* ---- Heartwood shop and Ancient forms ---- */
const ANCP=150,ancBase=k=>{const b=k.replace(/[BF]$/,'');return b!==k&&P[b]&&P[b].tier==='mythic'?b:k};
const ANCSEC=['rimba','catsugi','oasis','gaia','mire','cloudweaver','livingmtn','windmill','tidewalker','hollowredwood','mandrake','dragonblood','tallgrass','skyroot','tatzelwurm','umibozu','campion','trex','driftbloom'];
const ANCMY=['ketapang','lovi','angsana','pulai','shorea','fig','sakura','baobab','socratea','jelutong','betung','slipper','stonepine','lepido','meranti','arjuna','banksia','neptune','sequoia','bristlecone','olive','opuntia','buroak','giantkelp','kudzu'];
const ancMyths=()=>Object.keys(P).filter(k=>P[k].tier==='mythic'&&ancBase(k)===k).concat(ANCSEC.filter(k=>P[k])).concat(S.inv.theketapang?['theketapang']:[]);const ancPrice=k=>k==='theketapang'?300:ANCSEC.includes(k)?250:ANCP;
const ANCB={rimba:['hp',1.15,'+15% HP, and plants it revives come back with +10% extra max HP'],catsugi:['hp',1.15,'+15% HP, and its cats get a tenth life'],gaia:['hp',1.15,'+15% HP and +15% healing'],trex:['hp',1.2,'+20% HP, and 1 s longer protection after each meal'],hollowredwood:['atk',1.2,'+20% attack, and its burn lasts 2 s longer'],dragonblood:['atk',1.15,'+15% attack'],tallgrass:['atk',1.15,'+15% attack'],skyroot:['atk',1.15,'+15% attack'],tatzelwurm:['atk',1.15,'+15% attack'],driftbloom:['atk',1.15,'+15% attack'],umibozu:['hp',1.15,'+15% HP, and its grab holds 0.5 s longer']};for(const k of ANCSEC)if(!ANCB[k])ANCB[k]=['hp',1.15,'+15% HP'];
{const pct=m=>'+'+Math.round((m-1)*100)+'%',tx={hp:['hp',1.12,'+12% HP'],atk:['atk',1.12,'+12% attack']};for(const k of ANCMY)ANCB[k]=tx.hp;
 for(const k of['angsana','shorea','sakura','socratea','betung','stonepine','banksia','opuntia','giantkelp','kudzu'])ANCB[k]=tx.atk;
 ANCB.ketapang=['both',1.1,'+10% HP and +10% attack',1.1];ANCB.bristlecone=['both',1.08,'+8% HP and +8% attack',1.08]}
const ancGrade=k=>{if(ANCB[k]&&ANCSEC.includes(k))return['boost','Ancient form: a new look and '+ANCB[k][2]+' in battle.'];if(k==='theketapang')return['stack','Ancient stacking: its secret passives add to the real secrets already in your team or on the field (numbers add; most event passives still run once for now).'];const r=(P[k].role||'').toLowerCase();return /heal|support/.test(r)?['cool','Cooling touch: its healing also clears poison.']:/tank|guard|bulk|pusher|shelter|reflect|fire-proof/.test(r)?['bark','Ancient bark: the first hit it takes in a battle is blocked completely.']:ANCB[k]?['boost','Ancient form: a new look and '+ANCB[k][2]+' in battle.']:['quiet','Quiet roots: cosmetic only (leaves, petals, light), no effect.']};
const ancOwn=k=>ANCSEC.includes(k)?(S.inv[k]||{}).pot>=7:k==='theketapang'?(S.inv.theketapang.pot>=7||ketDups()>=7):[k,k+'B',k+'F'].some(x=>(S.inv[x]||{}).pot>=7);
function ancShop(){const T=ringS(),keep=$('#mbox').scrollTop,hw=ccS().hw,rows=[];
 const info=k=>{const g=ancGrade(k);if(ANCMY.includes(k)&&ANCB[k])return ANCB[k][2]+(g[0]==='cool'?'. Its healing also clears poison':g[0]==='bark'?'. The first hit it takes each battle is blocked':'');return g[0]==='boost'?ANCB[k][2]:g[0]==='stack'?'Adds its secret passives to the real secrets in your team':g[0]==='cool'?'Its healing also clears poison':g[0]==='bark'?'Blocks the first hit it takes each battle':'Look only'};
 for(const k of ancMyths()){if(!ancOwn(k)&&!T.anc[k])continue;const q=ancGrade(k)[0]==='quiet'&&!ANCB[k],sec=ANCSEC.includes(k)||k==='theketapang';rows.push({k,q,sec,own:!!T.anc[k],pr:ancPrice(k)})}
 rows.sort((a,b)=>b.sec-a.sec||a.q-b.q);
 const row=r=>{const k=r.k,can=hw>=r.pr,wear=!!T.wear[k],act=r.own?'wear':can?'buy':'';
  const btn=r.own?`<button class="ancB ${wear?'on':''}" data-ak="${k}" data-aa="wear">${wear?'Take off':'Wear'}</button>`:`<button class="ancB ${can?'buy':'no'}" data-ak="${k}" data-aa="buy"${can?'':' disabled'}>${r.pr}</button>`;
  return `<div class="ancR${wear?' worn':''}${!r.own&&!can?' dim':''}"><img alt="" src="${portrait(k)}"><div class="ancT"><b>${P[k].n}</b>${wear?' <i class="ancW">Wearing</i>':''}<span class="${r.q?'ancQ':''}">${info(k)}</span></div>${btn}</div>`};
 let html=`<style>.ancH{position:sticky;top:-22px;margin:-22px -22px 0;padding:12px 22px 8px;background:var(--card);z-index:2;border-bottom:2px solid #cdbb94}.ancH h2{margin:0 0 2px}.ancR{display:flex;align-items:center;gap:10px;text-align:left;background:#fff8e8;border-radius:10px;padding:8px;box-shadow:0 1px 4px #0003}.ancR.worn{background:#fff0bf;box-shadow:0 0 0 2px #e0b040}.ancR.dim{opacity:.6}.ancR img{width:56px;height:56px;flex:none;border-radius:8px;background:#f3e4b8}.ancT{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;font-size:13px;line-height:1.25}.ancT b{font-size:15px;overflow-wrap:anywhere}.ancQ{color:#8a7a5a;font-style:italic}.ancW{align-self:flex-start;font-size:11px;font-style:normal;background:#e0b040;color:#3a2a00;border-radius:6px;padding:1px 6px;vertical-align:middle}.ancB{flex:none;min-width:70px;font-weight:700;font-size:15px;padding:9px 10px;border-radius:6px;background:var(--leaf);color:#1d3a12;box-shadow:var(--sh)}.ancB.buy{background:var(--sun);color:#3a2a00}.ancB.no{background:#d8ccb0;color:#8a7a5a;box-shadow:none}.ancB.on{background:var(--card);color:var(--ink)}.ancS{font-size:13px;font-weight:700;color:#6b5a45;text-align:left;margin:6px 0 -4px}</style><div class="ancH"><h2>Ancient forms</h2><div class="sm"><b>Heartwood: ${hw}</b></div></div><p class="sm">Plants at potential 7 can buy an Ancient form: a new look, and for some a small boost. Mythics cost ${ANCP}, secrets 250, The Ketapang 300.</p>`;
 if(!rows.length)html+='<p class="sm">No Mythic or secret plant is at potential 7 yet.</p>';
 let last=null;for(const r of rows){const h=r.sec?'Secret plants':'Mythics';if(h!==last){html+=`<div class="ancS">${h}</div>`;last=h}html+=row(r)}
 modal(html,[['Back','ghost',()=>ringScreen()]]);const b=$('#mbox');b.scrollTop=keep;
 b.onclick=e=>{const el=e.target.closest&&e.target.closest('[data-ak]');if(!el||el.disabled)return;const k=el.dataset.ak;if(el.dataset.aa==='wear'){T.wear[k]=!T.wear[k]}else{if(ccS().hw<ancPrice(k))return;ccS().hw-=ancPrice(k);T.anc[k]=1;T.wear[k]=1}save();ancShop()}}
const ancOn=()=>!!(B&&B.us&&S.tr&&B.us.some(q=>!q.dead&&q.k==='theketapang'&&ancWorn(q)));
const ancK=k=>!!(B&&B.us&&S.tr&&B.us.some(q=>!q.dead&&q.k===k&&ancWorn(q)));
function ancWorn(u){const T=S.tr;return T&&T.wear&&T.wear[ancBase(u.k)]&&T.anc[ancBase(u.k)]}
function ancTick(dt){if(!B||!B.us||!S.tr)return;B.anc=B.anc||{block:0,cooled:0};B.ancCool=false;for(const u of B.us){if(u.dead||u.owner||u.def.comp)continue;if(!ancWorn(u))continue;const g=ancGrade(ancBase(u.k))[0];if(u.ancI===undefined){u.ancI=1;if(g==='bark')u.ancBark=1}if(g==='cool')B.ancCool=true}}
function ancGlow(c,X,Y,sc){if(!B||!B.us||!S.tr)return;for(const u of B.us){if(u.dead||!ancWorn(u)||(ANC.MAP[u.k]&&GQ()>=1))continue;c.save();c.translate(X(u.x),Y(GY));c.scale(-sc,sc);const t=B.t,g=c.createRadialGradient(0,-60,10,0,-60,110);g.addColorStop(0,'rgba(255,230,140,.35)');g.addColorStop(1,'rgba(255,230,140,0)');c.fillStyle=g;c.fillRect(-120,-190,240,200);for(let i=0;i<6;i++){const a=(t*.5+i/6)%1;c.fillStyle='rgba(255,240,180,'+(.8*Math.sin(a*Math.PI))+')';c.fillRect(Math.sin(i*5+t)*50-1.5,-a*160,3,3)}c.restore()}}
if(G21ON){const MAPE={secguard:'holdoutM',intern:'holdout',exec:'holdout',courier:'holdoutM',demolition:'torchtrp',wreckop:'cutter'},NMS=["Ash Perimeter","Rust Barricade","Greenhouse Ruins","Signal Hill","Salt Flats Camp","Reservoir Gate","Launch Road","The Rocket Ark"];
 for(let i=0;i<8;i++){const src=STAGES[152+i],st=JSON.parse(JSON.stringify(src));st.n=NMS[i];st.world=21;st.boss='rebforeman';st.mods=[];st.m=+(src.m*1.06).toFixed(2);st.base=Math.round(src.base*1.06);st.seeds=src.seeds+200;st.m0=+(src.m0*1.06).toFixed(2);st.base0=Math.round(src.base0*1.06);delete st.final;
  const nw=[];for(const w of st.w){w.e=MAPE[w.e]||w.e;if(w.max)w.max=Math.max(1,Math.ceil(w.max*.6));if(w.n)w.n=Math.max(1,Math.ceil(w.n*.7));if(w.ev&&!w.hp)w.ev=+(w.ev*1.2).toFixed(1);nw.push(w)}
  if(i>=1)nw.push({e:'fieldmedic',at:18+i*2,ev:44,max:1+(i>=4?1:0)});st.w=nw;if(i===7)st.final='arkX';STAGES.push(st)}}
