/*§§ =========================================================================
   09. Drawing helpers, first plant pieces (PL) and the DRAW table    (src/js/09-draw-helpers.js)
   Small canvas painters (ell, rr, leaf, legs, shade, mix, paper/flat
   shadows, GQ = graphics quality 0 to 3), pieces() which renders a list
   of paper cut-out pieces, PL = piece builders of the first plants,
   DRAW[key] = draw function per plant. Later art files add more entries
   to DRAW.
   ========================================================================= §§*/
/* ---------- drawing helpers ---------- */
const TAU=Math.PI*2;
const PAT=(()=>{const t=document.createElement('canvas');t.width=t.height=160;const g=t.getContext('2d');for(let i=0;i<900;i++){g.fillStyle=Math.random()<.5?'rgba(90,60,20,.05)':'rgba(255,255,255,.07)';g.fillRect(Math.random()*160,Math.random()*160,1+Math.random()*2,1+Math.random()*2)}return g.createPattern(t,'repeat')})();
function ell(c,x,y,rx,ry,f){c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),0,0,TAU);if(f){c.fillStyle=f;c.fill()}}
function rr(c,x,y,w,h,r,f){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();if(f){c.fillStyle=f;c.fill()}}
/* paper look: every fill casts a soft shadow, like layered card */
const SHD={blur:1};var DZ=null;const DZX={b:'#c4302a',e:'#6a1410',h:'#e8c040',g:'#ffe0a8'};
/*§ GQ(): graphics quality 0 (lowest) to 3. S.gfx overrides it, otherwise AUTOQ, which frame() lowers and raises by itself from measured frame time (qDown / qUp). */
let AUTOQ=3;const GQ=()=>S.gfx!=null?S.gfx:Math.min(AUTOQ,/^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent)?3:2);
function paper(c,k){c.shadowColor=GQ()===0?'rgba(0,0,0,0)':'rgba(70,45,15,.33)';c.shadowOffsetX=1.1*k;c.shadowOffsetY=1.6*k;c.shadowBlur=SHD.blur?1.8*k:0}
function flat(c){c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetX=c.shadowOffsetY=0}
function eyes(c,x,y,r,gap,mood){for(const dx of[-gap/2,gap/2])ell(c,x+dx+r*.3,y,r*.55,r*.75,'#2a2018');
 if(mood==='mad'){c.fillStyle='#2a2018';for(const s of[-1,1]){c.save();c.translate(x+s*gap/2+r*.3,y-r*1.25);c.rotate(s*.35);c.fillRect(-r*.8,-r*.22,r*1.6,r*.44);c.restore()}}}
function mouth(){}
function leaf(c,x,y,len,wid,ang,f){c.save();c.translate(x,y);c.rotate(ang);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.5,-wid,len,0);c.quadraticCurveTo(len*.5,wid,0,0);c.fillStyle=f;c.fill();c.restore()}
function legs(c,t,w,col,x1,x2,len=8,shoe='#333'){const k=w?Math.sin(t*12)*5:0;c.strokeStyle=col;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(x1,-len);c.lineTo(x1+k,0);c.moveTo(x2,-len);c.lineTo(x2-k,0);c.stroke();ell(c,x1+k+2,0,4,2.2,shoe);ell(c,x2-k+2,0,4,2.2,shoe)}
function shade(h,a){const n=parseInt(h.slice(1),16);const f=v=>Math.max(0,Math.min(255,Math.round(a>0?v+(255-v)*a:v*(1+a))));return'#'+((1<<24)|(f(n>>16)<<16)|(f(n>>8&255)<<8)|f(n&255)).toString(16).slice(1)}
/* plant shapes are lists of paper pieces: stems and leaves */
function rootsP(P,t,w,spread,col,len=6){const k=Math.sin(t*8)*(w?3:0);P.push({k:'stem',pts:[[-1,-len],[-spread+k,0]],w:2.2,col},{k:'stem',pts:[[0,-len],[k*.3,0]],w:2.2,col},{k:'stem',pts:[[1,-len],[spread-k,0]],w:2.2,col})}
function leafPath(c,p){c.save();c.translate(p.x,p.y);c.rotate(p.ang);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(p.len*.45,-p.wid*1.3,p.len,0);c.quadraticCurveTo(p.len*.45,p.wid*1.3,0,0);c.restore()}
const hsh=x=>{const v=Math.sin(x*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
function mix(a,b,f){const A=parseInt(a.slice(1),16),Bc=parseInt(b.slice(1),16),m=(s)=>Math.round(((A>>s)&255)*(1-f)+((Bc>>s)&255)*f);return'#'+((1<<24)|(m(16)<<16)|(m(8)<<8)|m(0)).toString(16).slice(1)}
/* dmg 0..1: leaves fall off, colours brown, branches snap */
/*§ pieces(ctx, list, damage): draws a list of paper cut-out pieces (leaf, stem, blob, flower...). Above 0.45 damage some pieces break off. */
function pieces(c,P,dmg=0){const broken=new Set();if(dmg>.45)for(const p of P)if(p.br!=null&&hsh(p.br*7.31+1)<(dmg-.45)*1.6)broken.add(p.br);
 P.forEach((p,i)=>{if(p.on!=null&&broken.has(p.on))return;if(dmg>0&&p.k!=='stem'&&!p.keep&&hsh(i*1.37+.5)<dmg*.55)return;
  const col=shade(dmg>0&&p.k!=='stem'?mix(p.col,'#a88a4a',dmg*.4):p.col,.1);
  if(p.k==='leaf'){leafPath(c,p);c.fillStyle=col;c.fill()}
  else if(p.k==='blob'){ell(c,p.x,p.y,p.rx,p.ry||p.rx,col)}
  else{let pts=p.pts;c.beginPath();c.strokeStyle=col;c.lineWidth=p.w;c.lineCap='round';c.lineJoin='round';
   if(p.br!=null&&broken.has(p.br)){const a=pts[0],b=pts[pts.length-1],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];c.moveTo(...a);c.lineTo(...m);c.stroke();c.beginPath();c.lineWidth=p.w*.8;c.moveTo(...m);c.lineTo(m[0]+(b[0]-a[0])*.15,m[1]+10);c.stroke();return}
   c.moveTo(...pts[0]);if(pts.length===3)c.quadraticCurveTo(...pts[1],...pts[2]);else c.lineTo(...pts[1]);c.stroke()}})}
/*§ PL: piece builders of the first plants: PL[key](time, walking, attack) returns a list for pieces(). */
const PL={
 basil(t,w){const P=[];rootsP(P,t,w,6,'#6b8f3a');const s=Math.sin(t*2)*.06;
  P.push({k:'stem',pts:[[0,-5],[0.5,-20],[0,-36]],w:3,col:'#4f9a35'});
  for(let i=0;i<3;i++){const y=-11-i*8,l=14-i*2;P.push({k:'leaf',x:0,y,len:l,wid:7-i,ang:-.45+s,col:i%2?'#4caf35':'#5cbf3e'},{k:'leaf',x:0,y:y-2,len:l,wid:7-i,ang:Math.PI+.45+s,col:i%2?'#5cbf3e':'#4caf35'})}
  for(const a of[-.45,0,.45])P.push({k:'leaf',x:0,y:-35,len:10,wid:5,ang:-Math.PI/2+a+s,col:'#7fd65a'});return P},
 lemon(t,w,a){const P=[];rootsP(P,t,w,6,'#8a8f4a');const s=Math.sin(t*2.2)*.05;
  for(const x of[-3,0,3])P.push({k:'stem',pts:[[x,-5],[x*.8,-20]],w:3.2,col:x?'#d9e6a0':'#e8efb8'});
  for(let i=0;i<9;i++){const d=i-4;P.push({k:'leaf',x:d*.6,y:-18,len:40-Math.abs(d)*3,wid:2.1,ang:-Math.PI/2+d*.13+s,col:['#9bcf48','#b8e05a','#86bd3a'][i%3]})}
  P.push({k:'leaf',x:3,y:-14,len:24+a*28,wid:2.2,ang:-.08,col:'#c6e36a'});return P},
 pandan(t,w,a){const P=[];rootsP(P,t,w,9,'#6b7a3a');const s=Math.sin(t*1.7)*.05;
  for(let i=0;i<13;i++){const d=i-6;P.push({k:'leaf',x:0,y:-5,len:46-Math.abs(d)*3.6,wid:4.2,ang:-Math.PI/2+d*.18+s*(1+Math.abs(d)*.1)+(d>0?a*.25:0),col:['#2e9e48','#3fb35a','#24873c'][i%3]})}return P},
 bougain(t,w){const P=[];rootsP(P,t,w,7,'#7a5a3a');const s=Math.sin(t*2)*.05;
  for(const [x,y] of[[-6,-24],[6,-26],[0,-30]])P.push({k:'stem',pts:[[0,-5],[x*.5,-14],[x,y]],w:2.4,col:'#7a5a3a'});
  for(let i=0;i<10;i++){const an=i/10*TAU;P.push({k:'leaf',x:Math.cos(an)*9,y:-24+Math.sin(an)*8,len:10,wid:4,ang:an+s,col:i%2?'#3f9a3f':'#2e8a36'})}
  for(const [x,y] of[[-10,-30],[2,-36],[12,-28],[-13,-18],[13,-17],[0,-24],[-4,-14],[7,-20]])for(let k=0;k<3;k++)P.push({k:'leaf',x,y,len:5.5,wid:3,ang:k/3*TAU+s*2+x,col:k%2?'#ff3fa4':'#e0218a'});return P},
 ketapang(t,w,a){const P=[];const k=Math.sin(t*8)*(w?4:0);
  for(const [x0,x1] of[[-4,-16],[-2,-7],[2,7],[4,16]])P.push({k:'stem',pts:[[x0,-10],[x1+(x0<0?k:-k),0]],w:3.5,col:'#6b4426'});
  P.push({k:'stem',pts:[[0,-4],[-1,-50],[1,-100]],w:10,col:'#7a5232'});
  const s=Math.sin(t*1.3)*.04,cols=['#2e9a3a','#3fae45','#24823a','#d9542b','#e8a33a'];let n=0;
  const ros=(x,y,r,on)=>{for(let i=0;i<5;i++){P.push({k:'leaf',x,y,len:r,wid:r*.42,ang:i/5*TAU+s+y*.01,col:cols[(n++*7)%11<8?n%3:3+n%2],on})}};
  [[-48,36],[-72,30],[-92,20]].forEach(([y,hw],i)=>{const dip=i===0?a*10:0;P.push({k:'stem',pts:[[0,y+4],[hw*.6,y+dip*.5],[hw,y-4+dip]],w:3,col:'#6b4426',br:i*2},{k:'stem',pts:[[0,y+4],[-hw*.6,y],[-hw,y-4]],w:3,col:'#6b4426',br:i*2+1});
   ros(hw,y-5+dip,13-i,i*2);ros(-hw,y-5,13-i,i*2+1);ros(hw*.5,y-7+dip*.5,11-i,i*2);ros(-hw*.5,y-7,11-i,i*2+1)});
  ros(0,-104,11);return P},
 lovi(t,w,a,v){const P=[];rootsP(P,t,w,7,'#6e5a44');const s=Math.sin(t*1.6)*.04;
  P.push({k:'stem',pts:[[0,-4],[1,-24],[0,-42]],w:6,col:'#6e5a44'});
  const br=[[-22,-56],[20,-60],[-3,-72],[12,-47],[-15,-46]];
  br.forEach(([x,y],i)=>P.push({k:'stem',pts:[[0,-40],[x,y]],w:2.6,col:'#6e5a44',br:i}));
  for(let i=0;i<28;i++){const an=i/28*TAU,q=.55+.45*hsh(i),x=Math.cos(an)*25*q,y=-58+Math.sin(an)*16*q;let on=0,bd=1e9;br.forEach(([bx,by],j)=>{const d=(bx-x)**2+(by-y)**2;if(d<bd){bd=d;on=j}});
   const red=v===2?i%3===0:i%7===0;P.push({k:'leaf',x,y,len:9,wid:4,ang:an+s+.6,col:red?(i%2?'#c4413a':'#de5a48'):['#2f7d34','#3f9440','#4aa64a'][i%3],on})}
  if(v===1)[[-20,-52,0],[18,-56,1],[-2,-68,2],[12,-46,3],[-14,-44,4],[6,-62,1],[-10,-60,0],[0,-50,2]].forEach(([x,y,on])=>{for(let j=0;j<3;j++)P.push({k:'blob',x:x+(j-1)*3,y:y+3+(j%2)*2.5,rx:2.6,col:j%2?'#c41f24':'#e0342e',on})});
  if(v===2)[[-18,-60,0],[16,-64,1],[-2,-74,2],[10,-50,3],[-12,-48,4],[4,-58,2],[-22,-52,0],[22,-54,1]].forEach(([x,y,on])=>{for(let j=0;j<4;j++)P.push({k:'blob',x:x+Math.cos(j*1.6)*2.5,y:y+Math.sin(j*1.6)*2,rx:1.4,col:j%2?'#efe6a0':'#d9d070',on})});
  return P},
 angsana(t,w,a,v){const P=[];const k=Math.sin(t*8)*(w?4:0),s=Math.sin(t*1.2)*1.5;
  for(const [x0,x1] of[[-5,-20],[-2,-8],[2,8],[5,20]])P.push({k:'stem',pts:[[x0,-12],[x1+(x0<0?k:-k),0]],w:4,col:'#5a4636'});
  P.push({k:'stem',pts:[[0,-4],[-2,-35],[0,-62]],w:11,col:'#6b5643'});
  const limbs=[[-36,-88],[34,-92],[2,-102]];limbs.forEach(([x,y],i)=>P.push({k:'stem',pts:[[0,-58],[x*.5,y+14],[x,y]],w:5,col:'#6b5643',br:i}));
  [[-30,-94,28,16,0],[30,-98,28,16,1],[0,-108,32,17,2],[-54,-84,18,11,0],[54,-86,18,11,1]].forEach(([x,y,rx,ry,on],i)=>P.push({k:'blob',x,y,rx,ry,col:['#3a8f3c','#2f8236','#46a046'][i%3],on}));
  for(let i=0;i<10;i++){const x=-60+i*13.3,sg=x<0?-1:1,y0=-96+Math.abs(x)*.32,len=26+hsh(i)*10,on=Math.abs(x)<14?2:x<0?0:1,ex=x+sg*7+s,ey=y0+len;
   P.push({k:'stem',pts:[[x,y0],[x+sg*8,y0+6],[ex,ey]],w:1.5,col:'#5a4a3a',on});
   for(let j=1;j<=4;j++){const f=j/4.4,lx=x+(ex-x)*f+sg*2*f,ly=y0+(ey-y0)*f;
    if(v===2&&j%2===0){for(let q=0;q<3;q++)P.push({k:'blob',x:lx+(q-1)*2.6,y:ly+(q%2)*2,rx:1.9,col:q%2?'#ffd84a':'#f2b90f',on})}
    else for(const sd of[-1,1])P.push({k:'leaf',x:lx,y:ly,len:7,wid:2.8,ang:Math.PI/2+sd*.9,col:(i+j)%3?'#4caf45':'#3c9a3c',on})}
   if(v===1)for(const f of[.55,.95])P.push({k:'blob',x:x+(ex-x)*f,y:y0+(ey-y0)*f+5,rx:4.4,col:'#c8b676',on},{k:'blob',x:x+(ex-x)*f,y:y0+(ey-y0)*f+5,rx:1.8,col:'#8a7440',on});
   if(v===2)P.push({k:'blob',x:ex,y:ey+2,rx:2.4,col:'#f7c81e',on})}
  if(v===2)for(let i=0;i<9;i++)P.push({k:'blob',x:-44+i*11,y:-104+Math.abs(-44+i*11)*.3-hsh(i)*8,rx:3,col:i%2?'#ffd84a':'#f2b90f',on:i<4?0:i>4?1:2});
  return P},
 pulai(t,w,a,v){const P=[];rootsP(P,t,w,9,'#7a6f64',9);const s=Math.sin(t*1.4)*.04;
  P.push({k:'stem',pts:[[0,-4],[1,-70],[0,-134]],w:7,col:'#9a8f84'});
  const ys=[-46,-68,-89,-108,-124],hws=[40,34,27,20,12];
  ys.forEach((y,i)=>{const hw=hws[i];for(const sd of[1,-1]){const br=i*2+(sd<0?1:0),ex=sd*hw,ey=y-3+(i===0&&sd>0?a*8:0);
   P.push({k:'stem',pts:[[0,y+3],[ex,ey]],w:2.4,col:'#8a7f74',br});
   for(let j=0;j<5;j++)P.push({k:'leaf',x:ex,y:ey,len:12-i*.8,wid:2.5,ang:-Math.PI/2+(j-2)*.55+sd*.35+s,col:j%2?'#3f9a3f':'#2f8a36',on:br});
   if(v===2)for(let q=0;q<4;q++)P.push({k:'blob',x:ex+(q-1.5)*2.4,y:ey-9-(q%2)*2.5,rx:2,col:q%2?'#fff4cf':'#f3e6b5',on:br});
   if(v===1)for(const dx of[-1.5,1.5])P.push({k:'leaf',x:ex+dx,y:ey+1,len:20,wid:1.1,ang:Math.PI/2+dx*.04+s,col:'#6f8a3a',on:br})}});
  for(let j=0;j<5;j++)P.push({k:'leaf',x:0,y:-134,len:10,wid:2.4,ang:-Math.PI/2+(j-2)*.5+s,col:'#3f9a3f'});
  if(v===2)for(let q=0;q<3;q++)P.push({k:'blob',x:(q-1)*2.6,y:-142,rx:2.2,col:'#fff4cf'});
  return P},
 pulaiSeed(t,w){const P=[];rootsP(P,t,w,4,'#7a6f64',4);const s=Math.sin(t*2)*.06;
  P.push({k:'stem',pts:[[0,-3],[0,-24]],w:2,col:'#8a9a6a'});
  for(let j=0;j<5;j++)P.push({k:'leaf',x:0,y:-24,len:9,wid:2.4,ang:-Math.PI/2+(j-2)*.55+s,col:j%2?'#4fae48':'#3f9a3f'});
  for(const sd of[-1,1])P.push({k:'leaf',x:0,y:-13,len:7,wid:2.2,ang:-Math.PI/2+sd*1.1+s,col:'#5cbf3e'});return P}
};
/* each sprite faces +x, feet at 0,0. t=time, w=walking, a=attack 0..1 */
/*§ DRAW: draw function per plant or human key: DRAW[key](ctx, time, walking, attack, damage, options). Art files below add more keys. */
const DRAW={
basil(c,t,w,a,d){c.rotate(a*.25);pieces(c,PL.basil(t,w),d)},
lemon(c,t,w,a,d){c.rotate(a*.06);pieces(c,PL.lemon(t,w,a),d)},
pandan(c,t,w,a,d){c.rotate(a*.12);pieces(c,PL.pandan(t,w,a),d)},
bougain(c,t,w,a,d){c.rotate(a*.1);pieces(c,PL.bougain(t,w),d)},
ketapang(c,t,w,a,d){c.rotate(a*.08);pieces(c,PL.ketapang(t,w,a),d)},
ketapangB(c,t,w,a,d){c.rotate(a*.08);pieces(c,PL.ketapangB(t,w,a),d)},
ketapangF(c,t,w,a,d){c.rotate(a*.08);pieces(c,PL.ketapangF(t,w,a),d)},
lovi(c,t,w,a,d){c.rotate(a*.1);pieces(c,PL.lovi(t,w,a,0),d)},
loviF(c,t,w,a,d){c.rotate(a*.06);pieces(c,PL.lovi(t,w,a,1),d)},
loviB(c,t,w,a,d){c.rotate(a*.1);pieces(c,PL.lovi(t,w,a,2),d)},
angsana(c,t,w,a,d){c.rotate(a*.07);pieces(c,PL.angsana(t,w,a,0),d)},
angsanaB(c,t,w,a,d){c.rotate(a*.07);pieces(c,PL.angsana(t,w,a,2),d)},
angsanaF(c,t,w,a,d){c.rotate(a*.05);pieces(c,PL.angsana(t,w,a,1),d)},
pulai(c,t,w,a,d){c.rotate(a*.06);pieces(c,PL.pulai(t,w,a,0),d)},
pulaiB(c,t,w,a,d){c.rotate(a*.04);pieces(c,PL.pulai(t,w,a,2),d)},
pulaiF(c,t,w,a,d){c.rotate(a*.04);pieces(c,PL.pulai(t,w,a,1),d)},
pulaiSeed(c,t,w,a,d){c.rotate(a*.25);pieces(c,PL.pulaiSeed(t,w),d)},
/* humans */
office(c,t,w,a){
 legs(c,t,w,'#2b2f3a',-4,4,12,'#111');
 rr(c,-8,-32,16,21,5,'#f4f6fb','#9aa3b5');
 c.fillStyle='#2a5fd6';c.beginPath();c.moveTo(0,-31);c.lineTo(-2,-27);c.lineTo(0,-17);c.lineTo(2,-27);c.fill();
 ell(c,0,-41,9,10,'#f2c6a0','#b88a66');c.fillStyle='#2b2016';c.beginPath();c.ellipse(-1,-47,9,5,0,Math.PI,TAU);c.fill();
 eyes(c,3,-42,2,5,'mad');mouth(c,4,-36,3,a>.3);
 c.save();c.translate(6,-24);c.rotate(-.3+a*1.6);rr(c,0,2,12,9,2,'#6b4123','#3a2412');c.restore();
},
jogger(c,t,w,a){
 const lean=w?.12:0;c.rotate(lean);
 legs(c,t*1.6,w,'#f2c6a0',-4,4,11,'#ff5a2a');
 rr(c,-7,-15,14,6,2,'#1b1b2a');
 rr(c,-7,-31,14,17,5,'#2ee6c4','#139b84');
 ell(c,0,-40,8.5,9.5,'#c9895c','#8f5c36');c.fillStyle='#ff3f6c';c.fillRect(-9,-46,18,3.5);
 eyes(c,3,-40,2,5,'mad');mouth(c,4,-35,3,1);
 c.strokeStyle='#c9895c';c.lineWidth=3.5;c.lineCap='round';c.beginPath();c.moveTo(4,-27);c.lineTo(11+a*6,-26+Math.sin(t*19)*3);c.stroke();
},
builder(c,t,w,a){
 legs(c,t,w,'#3a5a8c',-6,6,13,'#5a3a1a');
 rr(c,-12,-38,24,26,7,'#ff8a1f','#b55a00');c.fillStyle='#f6f6a0';c.fillRect(-12,-28,24,3);c.fillRect(-12,-20,24,3);
 ell(c,0,-48,11,11,'#e0a77c','#a06c45');
 c.fillStyle='#ffd21f';c.beginPath();c.ellipse(0,-53,13,9,0,Math.PI,TAU);c.fill();c.fillRect(-15,-54,30,3);
 eyes(c,4,-48,2.4,6,'mad');mouth(c,5,-41,4,a>.3);
 c.save();c.translate(8,-30);c.rotate(-1.9+a*2.2);c.fillStyle='#7a4a24';c.fillRect(-1.5,0,3,26);rr(c,-6,22,12,9,2,'#7b8691','#444');c.restore();
},
blower(c,t,w,a){
 legs(c,t,w,'#3f7a3a',-5,5,12,'#3a2a1a');
 rr(c,-9,-33,18,22,5,'#4f9a46','#2d6a28');
 ell(c,0,-42,9,10,'#d9a27a','#9a6a46');
 c.fillStyle='#e84a3a';c.beginPath();c.ellipse(0,-47,9.5,6,0,Math.PI,TAU);c.fill();c.fillRect(0,-48,14,3);
 eyes(c,3,-42,2,5,'mad');mouth(c,4,-37,3,a>.3);
 c.save();c.translate(5,-24);c.rotate(.15-a*.15);rr(c,-4,-6,10,10,3,'#f2b81f','#9a7410');c.fillStyle='#555';c.fillRect(5,-2,22,4);c.restore();
 rr(c,-15,-34,8,16,3,'#f2b81f','#9a7410');
},
dozer(c,t,w,a){
 const sh=w?Math.sin(t*20)*.8:0;c.translate(0,sh);
 rr(c,-48,-22,84,22,10,'#3a3a3a');for(let i=-40;i<=30;i+=14)ell(c,i,-11,6,6,'#777','#222');
 const Z=DZ||{b:'#ffc21a',e:'#a07a00',h:'#ffd21f',g:'#bfe6ff'};rr(c,-40,-56,58,36,6,Z.b,Z.e);rr(c,-30,-82,32,28,5,Z.b,Z.e);
 rr(c,-26,-78,24,18,3,Z.g,'#555');
 ell(c,-14,-66,7,7,'#f2c6a0');c.fillStyle=Z.h;c.beginPath();c.ellipse(-14,-71,8,5,0,Math.PI,TAU);c.fill();eyes(c,-12,-67,1.6,4,'mad');
 c.save();c.translate(18,-36);c.rotate(-a*.5);c.fillStyle=Z.e;c.fillRect(0,-4,26,8);rr(c,22,-14,12,46,3,'#8c8c8c','#444');c.restore();
 eyes(c,-2,-44,4,14,'mad');
}
};
const HEAD={office:[0,-41,9],jogger:[0,-40,8.5],builder:[0,-48,11],blower:[0,-42,9]};
