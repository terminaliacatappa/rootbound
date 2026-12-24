/*§§ =========================================================================
   11. Art: pull reveal, projectiles and max-potential effects    (src/js/11-art-gacha.js)
   Seed-pod reveal, almond/cluster projectiles, Golden Rain, Seed Storm,
   Red Flush recolour, inventory badges.
   ========================================================================= §§*/
/* =====================================================================
   Rootbound art pack — art/gacha.js  (Artist, v1, 2026-12-18)
   Paste after art/sprites.js. Adds to ART:
     proj kinds 'almond' and 'cluster'      (max-potential attacks)
     goldenRain(), seedStorm()              (Angsana / Pulai max-potential fx)
     redFlush(P,f)                          (Ketapang Red Flush recolour)
     pod()                                  (pull reveal: seed pod splits, tier glow)
     card(), pips(), silhouette()           (inventory bits)
   Tiers: 'rare' green, 'epic' purple, 'mythic' gold.
   ===================================================================== */
Object.assign(ART,(()=>{
const PI=Math.PI,H=x=>{const v=Math.sin(x*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
const TIER={rare:{c:'#4f9a3f',l:'#a6dc7e',g:'rgba(120,220,90,'},epic:{c:'#7d4fb8',l:'#c9a6f2',g:'rgba(170,110,255,'},mythic:{c:'#d99a0e',l:'#ffe07a',g:'rgba(255,205,60,'}};
const baseProj=ART.proj;

/* Sea almond (Terminalia catappa fruit): flattened, keeled almond shape with a
   ridge along it; rip 0 green .. 1 red-purple. Thrown 3 at a time.
   Lovi cluster: heavy bunch of dark red fruit on a twig. */
function proj(c,kind,x,y,sc,f=0,rip){
 if(kind==='almond'){c.save();c.translate(x,y);c.scale(sc,sc);c.rotate(f*14);
  const r=rip==null?.6:rip,col=ART.mix('#7fae3a','#8a2a4a',r);
  c.beginPath();c.moveTo(-7,0);c.quadraticCurveTo(-2,-5.2,7,-.6);c.quadraticCurveTo(-2,4.6,-7,0);c.fillStyle=col;c.fill();
  c.beginPath();c.moveTo(-6,0);c.quadraticCurveTo(0,-1.4,6.4,-.5);c.strokeStyle=ART.mix(col,'#ffffff',.35);c.lineWidth=1.1;c.lineCap='round';c.stroke();
  c.restore();return}
 if(kind==='cluster'){c.save();c.translate(x,y);c.scale(sc,sc);c.rotate(Math.sin(f*10)*.4);
  c.beginPath();c.moveTo(0,-8);c.lineTo(0,-2);c.strokeStyle='#5e4a30';c.lineWidth=1.2;c.stroke();
  [[0,0],[-3.4,1.6],[3.4,1.6],[-1.7,4.4],[1.7,4.4],[0,7]].forEach(([fx,fy],i)=>{ell(c,fx,fy,2.9,2.9,['#8e1424','#a8162a','#7a1020'][i%3]);ell(c,fx+.9,fy-1,.8,.7,'#ffffff')});
  c.restore();return}
 if(kind==='bat'){c.save();c.translate(x,y);c.scale(sc*1.6,sc*1.6);const fl=Math.sin(f*40);c.beginPath();
  for(const sd of[-1,1]){c.moveTo(0,-1);c.quadraticCurveTo(sd*5,-5-fl*4,sd*11,-3-fl*6);c.lineTo(sd*9,0-fl*3);c.lineTo(sd*7,-1-fl*2);c.lineTo(sd*5,1-fl);c.lineTo(sd*3,0);c.closePath()}
  c.fillStyle='#4a3428';c.fill();ell(c,0,0,2.6,3.6,'#6b4a34');ell(c,1.6,-3.2,1.8,1.6,'#6b4a34');c.restore();return}
 baseProj(c,kind,x,y,sc,f)}

/* Golden rain: petals over a stretch of lane. Screen coords: x0..x1 span,
   gy = ground y, sc = zoom, t = time, f = 0..1 life of the effect. */
function goldenRain(c,x0,x1,gy,sc,t,f){const n=60,a=f<.15?f/.15:f>.8?(1-f)/.2:1;c.save();c.globalAlpha=Math.max(0,a);
 for(let i=0;i<n;i++){const ph=(t*.55+H(i))%1,x=x0+(x1-x0)*H(i*2.3)+Math.sin(t*2+i)*8*sc,y=gy-(1-ph)*170*sc,an=t*3+i;
  c.save();c.translate(x,y);c.rotate(an);ell(c,0,0,3*sc,1.9*sc,i%3?'#ffd21a':'#f2a90e');c.restore()}
 for(let i=0;i<10;i++)ell(c,x0+(x1-x0)*(i+.5)/10,gy-1,(x1-x0)/18,2.2*sc,i%2?'rgba(255,214,40,.55)':'rgba(246,184,14,.5)'); // carpet
 c.restore()}

/* Seed storm: billowing cloud of white fluffy seeds over x..x+w */
function seedStorm(c,x,w,gy,sc,t,f){const a=f<.12?f/.12:f>.75?(1-f)/.25:1;c.save();c.globalAlpha=Math.max(0,a);
 for(let i=0;i<7;i++)ell(c,x+w*(i+.5)/7,gy-(40+Math.sin(t+i)*8)*sc,w/7*.9,26*sc,'rgba(255,252,240,.28)');
 for(let i=0;i<46;i++){const ph=(t*.3+H(i))%1,sx=x+w*H(i*1.7)+Math.sin(t*1.6+i)*14*sc,sy=gy-(15+ph*85+Math.sin(t*2.2+i*1.3)*6)*sc;
  c.save();c.translate(sx,sy);c.scale(sc,sc);c.rotate(Math.sin(t*3+i)*.4);c.beginPath();
  for(let k=0;k<7;k++){const an=-PI/2+(k-3)*.32;c.moveTo(0,0);c.lineTo(Math.cos(an)*5.5,Math.sin(an)*5.5)}c.strokeStyle='#fffdf6';c.lineWidth=.9;c.stroke();ell(c,0,1,1,1.7,'#8a6a40');c.restore()}
 c.restore()}

/* Ketapang Red Flush: recolour leaves red/orange/yellow, f 0..1 amount
   (ramp it in over ~0.5 s). pieces(c,ART.redFlush(PL.ketapang(t,w,a),f),d) */
const REDS=['#c8321e','#d9542b','#b8241c','#e8762a','#e8a33a'];
function redFlush(P,f=1){return P.map((p,i)=>p.k==='leaf'?{...p,col:H(i*1.9)<f*.92?ART.mix(p.col,REDS[i%5],Math.min(1,f*1.4)):p.col}:p)}

/* Pull reveal: a ketapang fruit (sea almond, Terminalia catappa) — a flattened,
   keeled almond shape with a ridge around its edge and a small beak at the tip,
   green shoulders ripening to red-purple. It splits along the keel to show the
   cream fibrous husk and the almond kernel, with the tier glow behind.
   Centred at x,y (screen, y = ground), s = scale (1 = ~120 px tall).
   p = 0..1: 0-.35 drops in, .35-.6 shakes, .6-1 splits with glow. */
function pod(c,x,y,s,p,tier='rare',t=0){const T=TIER[tier]||TIER.rare;c.save();
 const drop=Math.min(1,p/.35),yy=y-(1-drop*drop)*300*s+(drop<1?0:Math.abs(Math.sin(Math.min(1,(p-.35)/.08)*PI))*-8*s);
 const shake=p>.35&&p<.6?Math.sin(p*120)*(p-.35)*.6:0,open=p<.6?0:Math.min(1,(p-.6)/.25);
 c.translate(x,yy);c.scale(s,s);
 if(open>0){const g=c.createRadialGradient(0,-52,5,0,-52,110);g.addColorStop(0,T.g+(.9*open)+')');g.addColorStop(1,T.g+'0)');c.fillStyle=g;c.fillRect(-120,-170,240,240);
  c.save();c.translate(0,-52);c.rotate(t*.4);for(let i=0;i<12;i++){c.rotate(TAU/12);c.beginPath();c.moveTo(0,0);c.lineTo(-7,-95*open);c.lineTo(7,-95*open);c.closePath();c.fillStyle=T.g+(.35*open)+')';c.fill()}c.restore();
  // the almond kernel rising out of the husk
  c.save();c.translate(0,-52-open*16);c.scale(1.45,1.45);c.beginPath();c.moveTo(0,-19);c.bezierCurveTo(10,-12,10,10,0,19);c.bezierCurveTo(-10,10,-10,-12,0,-19);c.fillStyle='#e9c79a';c.fill();
  c.beginPath();c.moveTo(0,-15);c.bezierCurveTo(5,-6,5,8,0,15);c.strokeStyle='#c99a62';c.lineWidth=1.4;c.stroke();c.restore()}
 c.rotate(shake);
 // outline of one half (sd = -1 left, 1 right): keeled almond, stalk end at top, beak at bottom
 const outline=(sd,k=1)=>{c.beginPath();c.moveTo(0,-104+16*(1-k));c.bezierCurveTo(sd*16*k,-102+10*(1-k),sd*27*k,-70,sd*25*k,-44);c.bezierCurveTo(sd*23*k,-20,sd*8*k,-8,0,-1+4*(1-k));c.closePath()};
 const half=sd=>{c.save();c.translate(sd*open*34,open*4);c.rotate(sd*open*.55);
  outline(sd);c.fillStyle=sd<0?'#8e2a4a':'#a63a56';c.fill();               // keel rim (ridge)
  outline(sd,.86);c.fillStyle=sd<0?'#7a2446':'#923054';c.fill();            // ripe red-purple body
  c.save();outline(sd,.86);c.clip();c.beginPath();c.ellipse(0,-98,30,30,0,0,TAU);c.fillStyle=sd<0?'#8aa83a':'#9cba44';c.fill();   // green shoulders near the stalk
   c.beginPath();c.ellipse(0,-76,30,14,0,0,TAU);c.fillStyle=sd<0?'#c0603a':'#d0703e';c.fill();c.restore();                       // orange ripening band
  c.beginPath();c.moveTo(sd*6,-92);c.bezierCurveTo(sd*16,-78,sd*17,-48,sd*8,-20);c.strokeStyle='rgba(255,240,220,.4)';c.lineWidth=2.2;c.lineCap='round';c.stroke(); // sheen
  if(open>0){outline(sd,.7);c.fillStyle='#f1e0bc';c.fill();                  // cream fibrous husk inside
   c.beginPath();for(let k=0;k<6;k++){c.moveTo(sd*2,-88+k*13);c.quadraticCurveTo(sd*10,-82+k*13,sd*15,-74+k*11)}c.strokeStyle='#d6bf90';c.lineWidth=1;c.stroke()}
  c.restore()};
 half(-1);half(1);
 if(open<=0){c.beginPath();c.moveTo(0,-104);c.lineTo(0,-2);c.strokeStyle='rgba(90,20,40,.45)';c.lineWidth=1.6;c.stroke()} // the keel seam
 c.beginPath();c.moveTo(0,-104);c.quadraticCurveTo(2,-114,7,-120);c.strokeStyle='#5a4028';c.lineWidth=3;c.lineCap='round';c.stroke();
 leafPath(c,{x:5,y:-116,len:18,wid:7,ang:-.35});c.fillStyle='#d9542b';c.fill();  // a red ketapang leaf on the stalk
 c.restore()}

/* Inventory card: paper card with a tier border and leaf corners. */
function card(c,x,y,w,h,tier='rare'){const T=TIER[tier]||TIER.rare;
 rr(c,x,y,w,h,6,T.c);rr(c,x+4,y+4,w-8,h-8,4,'#fff8ea');
 const k=Math.min(w,h)/110;for(const [cx,cy,an] of[[x+3,y+3,.8],[x+w-3,y+3,PI-.8],[x+3,y+h-3,-.8],[x+w-3,y+h-3,PI+.8]]){leafPath(c,{x:cx,y:cy,len:16*k,wid:5*k,ang:an});c.fillStyle=T.l;c.fill()}
 if(tier==='mythic'){for(let i=0;i<3;i++){const sx=x+w*(.3+i*.2),sy=y+6;c.beginPath();for(let j=0;j<8;j++){const rad=j%2?1.5*k:3.6*k,a=j/8*TAU-PI/2;c.lineTo(sx+Math.cos(a)*rad,sy+Math.sin(a)*rad)}c.closePath();c.fillStyle='#ffe07a';c.fill()}}}
/* Potential: 7 leaf pips, n filled. x,y = left end, sz = leaf length. */
function pips(c,x,y,n,sz=10,tier='rare'){const T=TIER[tier]||TIER.rare;for(let i=0;i<7;i++){const px=x+i*sz*1.05;leafPath(c,{x:px,y,len:sz,wid:sz*.3,ang:-PI/3});
 c.fillStyle=i<n?T.c:'rgba(70,45,15,.18)';c.fill()}}
/* Unowned: turn a portrait canvas into a dark paper silhouette (returns a new canvas). */
function silhouette(src){const cv=document.createElement('canvas');cv.width=src.width;cv.height=src.height;const g=cv.getContext('2d');
 g.drawImage(src,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#3a2e22';g.fillRect(0,0,cv.width,cv.height);return cv}

return{proj,goldenRain,seedStorm,redFlush,pod,card,pips,silhouette,TIER};
})());

