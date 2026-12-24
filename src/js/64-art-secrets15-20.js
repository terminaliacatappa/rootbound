/*§§ =========================================================================
   64. Art: the six secrets of Gardens 15 to 20    (src/js/64-art-secrets15-20.js)
   SG2 art: Tatzelwurm, Mandrake, Dragon-Blood Tree, Umibozu, Skyroot,
   Tallgrass.
   ========================================================================= §§*/
const SG2=(()=>{
/* shared paper cut-out helpers for the World 15-20 secret concepts */
const HP=(()=>{
const PI=Math.PI,TAU=PI*2;
const H=x=>{const v=Math.sin(x*12.9898+3.3)*43758.5453;return v-Math.floor(v)};
const hx2=n=>Math.max(0,Math.min(255,Math.round(n))).toString(16).padStart(2,'0');
function mix(a,b,f){const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),m=s=>Math.round(((A>>s)&255)*(1-f)+((B>>s)&255)*f);return'#'+hx2(m(16))+hx2(m(8))+hx2(m(0))}
const dark=(c,f)=>mix(c,'#10100c',f),lite=(c,f)=>mix(c,'#ffffff',f);
function ell(c,x,y,rx,ry,f,rot=0){c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),rot,0,TAU);c.fillStyle=f;c.fill()}
function poly(c,p,f){c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);c.closePath();c.fillStyle=f;c.fill()}
function line(c,x0,y0,x1,y1,w,col){c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.stroke()}
function leaf(c,x,y,len,wid,ang,f){c.save();c.translate(x,y);c.rotate(ang);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.5,-wid,len,0);c.quadraticCurveTo(len*.5,wid,0,0);c.fillStyle=f;c.fill();c.beginPath();c.moveTo(len*.1,0);c.lineTo(len*.85,0);c.lineWidth=.8;c.strokeStyle='rgba(255,255,255,.28)';c.stroke();c.restore()}
function glow(c,x,y,r,rgb,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgb+a+')');g.addColorStop(1,rgb+'0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
/* tapered limb along a quadratic bezier */
function taper(c,p0,p1,p2,w0,w1,fill,grain){const N=12,L=[],R=[];for(let i=0;i<=N;i++){const s=i/N,u=1-s,x=u*u*p0[0]+2*u*s*p1[0]+s*s*p2[0],y=u*u*p0[1]+2*u*s*p1[1]+s*s*p2[1],dx=2*u*(p1[0]-p0[0])+2*s*(p2[0]-p1[0]),dy=2*u*(p1[1]-p0[1])+2*s*(p2[1]-p1[1]),d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,w=(w0+(w1-w0)*s)/2;L.push([x+nx*w,y+ny*w]);R.push([x-nx*w,y-ny*w])}
 poly(c,L.concat(R.reverse()),fill);if(grain){c.beginPath();for(let i=1;i<N;i++){const a=L[i],b=R[N-i];const x=a[0]*.65+b[0]*.35,y=a[1]*.65+b[1]*.35;i==1?c.moveTo(x,y):c.lineTo(x,y)}c.lineWidth=1;c.strokeStyle=grain;c.stroke()}}
/* trunk from y=0 (base) up to y=-ht: halfw(s), cx(s) with s 0..1 */
function trunkPts(ht,halfw,cx,N=24){const L=[],R=[];for(let i=0;i<=N;i++){const s=i/N,y=-ht*s,w=halfw(s),x=cx(s);L.push([x-w,y]);R.push([x+w,y])}return{L,R}}
function trunk(c,ht,halfw,cx,fill,N=24){const{L,R}=trunkPts(ht,halfw,cx,N);poly(c,L.concat(R.reverse()),fill);return{L,R}}
function streaks(c,ht,halfw,cx,n,col,seed=1,a=1,from=0,to=1){c.save();c.globalAlpha=a;for(let k=0;k<n;k++){const f=(k+.5)/n*2-1+(H(k+seed)-.5)*.12;c.beginPath();let first=1;for(let i=Math.round(from*20);i<=Math.round(to*20);i++){const s=i/20,x=cx(s)+f*halfw(s)*.92+Math.sin(s*7+k)*1.2,y=-ht*s;first?c.moveTo(x,y):c.lineTo(x,y);first=0}c.lineWidth=1.3+H(k+seed*3)*1.4;c.strokeStyle=col;c.lineCap='round';c.stroke()}c.restore()}
function spear(c,x,y,len,ang,t,glowA=1,col='#d9c3a0'){c.save();c.translate(x,y);c.rotate(ang);const w=4;
 if(glowA>0){glow(c,len,0,26,'rgba(255,150,50,',.55*glowA)}
 poly(c,[[0,-w],[len*.86,-w*.7],[len,0],[len*.86,w*.7],[0,w]],col);poly(c,[[0,-w],[len*.86,-w*.7],[len,0],[len*.86,0],[0,0]],lite(col,.35));
 c.beginPath();c.moveTo(len*.7,0);c.lineTo(len,0);c.lineWidth=2;c.strokeStyle='#2a1a12';c.stroke();// charred tip
 poly(c,[[len*.74,-w*.75],[len,0],[len*.74,w*.75]],'#3a2418');
 for(let i=0;i<3;i++)line(c,len*.12+i*len*.11,-w*.9,len*.12+i*len*.11,w*.9,1.4,dark(col,.35));
 c.restore()}
function spark(c,x,y,r,col,a=1){c.save();c.globalAlpha=a;c.translate(x,y);c.beginPath();c.moveTo(0,-r);c.quadraticCurveTo(r*.12,-r*.12,r,0);c.quadraticCurveTo(r*.12,r*.12,0,r);c.quadraticCurveTo(-r*.12,r*.12,-r,0);c.quadraticCurveTo(-r*.12,-r*.12,0,-r);c.fillStyle=col;c.fill();c.restore()}
/* a small glowing fish-light */
function fish(c,x,y,s,ang,t,col){c.save();c.translate(x,y);c.rotate(ang);glow(c,0,0,s*3.2,col.replace('#','').length?hexA(col):'rgba(200,255,240,',.5);const sw=Math.sin(t*6+x)*s*.25;
 c.beginPath();c.moveTo(s*1.2,0);c.quadraticCurveTo(0,-s*.75,-s*.9,sw);c.quadraticCurveTo(0,s*.75,s*1.2,0);c.fillStyle=col;c.fill();poly(c,[[-s*.8,sw],[-s*1.6,-s*.6+sw*2],[-s*1.6,s*.6+sw*2]],lite(col,.35));c.restore()}
function hexA(h){const A=parseInt(h.slice(1),16);return'rgba('+((A>>16)&255)+','+((A>>8)&255)+','+(A&255)+','}
return {PI,TAU,H,hx2,mix,dark,lite,ell,poly,line,leaf,glow,taper,trunkPts,trunk,streaks,spark,hexA}})();

/* World 15 secret concept: Tatzelwurm of the Edelweiss. Rest = coiled half out of the scree; key = burst up under the crowd.
   TZ.rest(c,t)  TZ.key(c,t,f)  f 0..1.  Feet/ground line at y=0, facing +x. No face: the head end is a woolly edelweiss star. */
const TZ=(()=>{const {PI,TAU,H,mix,dark,lite,ell,poly,line,leaf,glow,taper,hexA}=HP;
const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const SKIN='#cdcdc0',SKIN2='#9fa095',BELLY='#e9e8dc',WOOL='#f6f6ee',WOOL2='#e4e6d8',ROCK='#7c7e86',ROCK2='#5e6068',YEL='#e8c84a',VOID='#2a2236';
/* body along a polyline; r(s) radius; draws back to front with felted skin, scree plates and woolly bracts on the upper side */
function body(c,pts,rf,t,wool){const N=pts.length;
 for(let i=0;i<N;i++){const s=i/(N-1),r=rf(s),[x,y]=pts[i];ell(c,x,y+r*.18,r*1.02,r,i%2?SKIN2:dark(SKIN2,.08))}
 for(let i=0;i<N;i++){const s=i/(N-1),r=rf(s),[x,y]=pts[i];ell(c,x,y-r*.06,r*.95,r*.88,SKIN);ell(c,x-r*.15,y-r*.34,r*.62,r*.34,lite(SKIN,.45))}
 for(let i=1;i<N-1;i+=2){const s=i/(N-1),r=rf(s),[x,y]=pts[i],[xp,yp]=pts[i-1],[xn,yn]=pts[i+1],an=Math.atan2(yn-yp,xn-xp),nx=Math.sin(an),ny=-Math.cos(an);
  const k=i%4===1;if(k){const px=x+nx*r*.55,py=y+ny*r*.55;poly(c,[[px-5,py+4],[px-2,py-6],[px+6,py-5],[px+8,py+3],[px,py+6]],i%3?ROCK:ROCK2)}
  const bx=x+nx*r*.82,by=y+ny*r*.82,bl=(10+H(i)*9)*wool;leaf(c,bx,by,bl,3.6,an-PI/2-.35+Math.sin(t*1.6+i)*.06,i%3?WOOL:WOOL2);
  if(i%4===3)ell(c,x+nx*r*.2,y+ny*r*.2,r*.28,r*.16,'#e8c070',an)}}
/* the head end: a flared edelweiss star with a spiral of dark and gold florets, a mane of root tendrils below */
function star(c,x,y,R,t,ang,flare){c.save();c.translate(x,y);c.rotate(ang);
 for(let ring=0;ring<3;ring++){const n=16-ring*3,len=R*(1-ring*.22)*(1+flare*.25);for(let k=0;k<n;k++){const an=k/n*TAU+ring*.2+Math.sin(t*1.3+k+ring)*.03;leaf(c,0,0,len,R*.13*(1-ring*.1),an,[WOOL2,WOOL,'#fffffc'][ring]);}}
 ell(c,0,0,R*.34,R*.34,VOID);for(let k=0;k<26;k++){const a2=k*2.4+t*.4,rr=R*.05+k*R*.0115;ell(c,Math.cos(a2)*rr,Math.sin(a2)*rr,R*.034,R*.034,k%3?YEL:'#fff2a8')}
 ell(c,0,0,R*.05,R*.05,'#fff2a8');c.restore()}
function mane(c,x,y,t,L,flare){for(let k=0;k<11;k++){const sd=(k-5)*.22,w=Math.sin(t*2+k)*5;c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+Math.cos(sd+PI/2)*L*.3+w,y+L*.3,x-(5-k)*3+w*2,y+L*.7,x+(k-5)*(5+flare*6)+w*1.5,y+L*(.8+H(k)*.4));c.lineWidth=2.6-k%3*.5;c.strokeStyle=k%2?'#efeee0':'#c8c6b4';c.lineCap='round';c.stroke()}}
function foreleg(c,x,y,t,ph){const w=Math.sin(t*2+ph)*3;taper(c,[x,y],[x+6+w,y+18],[x+4+w,y+34],8,3,SKIN2,null);for(let k=-1;k<=1;k++){c.beginPath();c.moveTo(x+4+w,y+34);c.quadraticCurveTo(x+4+w+k*8,y+42,x+4+w+k*11,y+50);c.lineWidth=2.4;c.strokeStyle='#e9e8dc';c.lineCap='round';c.stroke()}}
function ground(c,hole){ // scree and snow lip where it comes out
 for(const [x,w,h] of hole){poly(c,[[x-w,2],[x-w*.7,-h*.7],[x-w*.2,-h],[x+w*.3,-h*.8],[x+w*.8,-h*.5],[x+w,2]],'#8a8c92');poly(c,[[x-w*.7,-h*.7],[x-w*.2,-h],[x+w*.3,-h*.8],[x,-h*.5]],'#b4b6bc');ell(c,x-w*.2,-h*.95,w*.5,3,'#f4f6fa')}}
const TZ={};
TZ.rest=(c,t)=>{c.save();c.beginPath();c.rect(-400,-500,800,500);c.clip();
 const pts=[];const N=70;for(let i=0;i<N;i++){const s=i/(N-1),x=-200+s*330,hump=Math.max(0,Math.sin(s*TAU*1.45))*30,neck=sm((s-.7)/.3)*150;pts.push([x,-hump-neck+8*sm(1-s)])}
 const rf=s=>s>.88?20:s>.75?23:33-s*11;
 const under=[];c.save();body(c,pts,rf,t,1);c.restore();c.restore();
 /* soil and scree where the humps go under */
 ground(c,[[-150,34,16],[-60,30,13],[34,26,14],[-205,28,12]]);
 const head=pts[N-1];mane(c,head[0]+4,head[1]+8,t,38,0);
 foreleg(c,pts[56][0]-4,pts[56][1]+6,t,0);foreleg(c,pts[50][0]-6,pts[50][1]+8,t,2);
 star(c,head[0]+10,head[1]-4,60,t,-.35+Math.sin(t*.9)*.04,0);
 for(let k=0;k<7;k++){const ph=(t*.25+k/7)%1;ell(c,-120+k*40+Math.sin(ph*6+k)*8,-6-ph*90,1.6,1.6,'rgba(255,255,255,.75)')}};
TZ.key=(c,t,f)=>{const e=sm(f*1.5),up=sm((f-.05)*1.3);
 /* crater and cracks */
 c.save();c.globalAlpha=.55*(1-Math.max(0,f-.7)/.3);for(let k=0;k<9;k++){const an=-.15-k*(PI-.3)/8,L2=60+H(k)*90*e;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(an)*L2,-Math.sin(an)*L2*-.1+Math.sin(an+PI)*0);c.lineWidth=2.4;c.strokeStyle='#2c2e34';c.stroke()}c.restore();
 ell(c,0,2,50+e*70,8+e*8,'#4a4a52');ell(c,0,0,36+e*40,6,'#2a2630');
 /* column */
 const N=64,pts=[];const Hh=270*up;for(let i=0;i<N;i++){const s=i/(N-1);pts.push([Math.sin(s*3.4+t*3)*9*(1-s*.3)+s*s*18*(1-f*.3),-s*Hh+2])}
 c.save();c.beginPath();c.rect(-400,-600,800,600);c.clip();body(c,pts,s=>38-s*14+(s>.9?-4:0),t,1.2+e*.4);c.restore();
 const head=pts[N-1];mane(c,head[0],head[1]+8,t,50,1);foreleg(c,pts[50][0]-4,pts[50][1]+4,t,1);foreleg(c,pts[44][0]-6,pts[44][1]+6,t,3);
 star(c,head[0]+6,head[1]-8,74,t,-.1,1);
 /* rubble, snow and dust */
 for(let k=0;k<20;k++){const sd=H(k*3.1),vx=(sd-.5)*320,vy=120+H(k+9)*260,tt=f*1.4,x=vx*tt*.6,y=-(vy*tt-300*tt*tt),sz=4+H(k+3)*7;if(y>2)continue;c.save();c.translate(x,y);c.rotate(tt*(k%2?6:-5));poly(c,[[-sz,sz*.4],[-sz*.3,-sz],[sz,-sz*.3],[sz*.6,sz*.7]],k%3?ROCK:'#b9bbc2');c.restore()}
 for(let k=0;k<4;k++){const r2=30+f*160+k*24;c.save();c.globalAlpha=Math.max(0,.55-f*.5-k*.08);c.beginPath();c.ellipse(0,-4,r2,r2*.12,0,0,TAU);c.lineWidth=7-k;c.strokeStyle='#f2f4f8';c.stroke();c.restore()}
 for(let k=0;k<12;k++){const ph=(f*1.2+k/12)%1;ell(c,(H(k)-.5)*180*(.4+f),-6-ph*160,5+H(k+4)*6,4,'rgba(244,246,250,.55)')}};
TZ.parts={body,star,mane,foreleg};return TZ})();

/* World 16 secret, round 2: Mandrake. Rest = dark crinkled rosette, violet bells, a couple of orange apples hidden among the leaves.
   Key = torn out: a pale forked twisted taproot, far too many limbs that split and taper, soil and root hairs, the rosette as a thrashing crown above.
   MD2.rest(c,t)  MD2.key(c,t,f,G) */
const MD2=(()=>{const {PI,TAU,H,mix,dark,lite,ell,poly,line,leaf,glow,taper}=HP;
const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const LEAF=['#243f2e','#2f4f38','#1c3426','#38603f'],LV='#16281e',FLO='#7a4aa8',FLO2='#a37ad0',APPLE='#e8a838',ROOT='#e9dfc4',ROOT2='#c9b98f',ROOT3='#9d8a64',SOIL='#3a2c24',SOIL2='#5a4636';
function rosette(c,t,n,len,flail){for(let ring=0;ring<2;ring++)for(let i=0;i<n;i++){const f=i/(n-1),an=-PI+.12+f*(PI-.24),L=len*(ring?.72:1)*(.85+H(i+ring*7)*.3),w=len*.26*(ring?.9:1);
  const a2=an+Math.sin(t*1.4+i)*.04+flail*Math.sin(t*9+i*1.7)*.12;c.save();c.translate(0,-4-ring*6);c.rotate(a2);
  c.beginPath();c.moveTo(0,0);c.bezierCurveTo(L*.25,-w,L*.7,-w*1.1,L,0);c.bezierCurveTo(L*.7,w*.8,L*.25,w*.9,0,0);c.fillStyle=LEAF[(i+ring)%4];c.fill();
  c.beginPath();c.moveTo(L*.06,0);c.lineTo(L*.9,0);c.lineWidth=1.8;c.strokeStyle=LV;c.stroke();
  for(let k=1;k<6;k++){c.beginPath();c.moveTo(L*k*.15,0);c.lineTo(L*k*.15+L*.1,-w*.62*(1-k*.1));c.moveTo(L*k*.15,0);c.lineTo(L*k*.15+L*.1,w*.5*(1-k*.1));c.lineWidth=1;c.strokeStyle=LV;c.stroke()}
  for(let k=0;k<5;k++)ell(c,L*(.25+k*.14),-w*.55*Math.sin(k*1.3)+(k%2)*w*.3,L*.05,L*.018,lite(LEAF[(i+ring)%4],.12));c.restore()}}
function flowers(c,t,lift,sp,wid=1){for(let k=0;k<5;k++){const x=(k-2)*24*wid,h=50+H(k)*26+lift,sw=Math.sin(t*1.2+k)*3;line(c,x*.5,-10,x+sw,-h,2.2,'#3a5a3a');
  c.save();c.translate(x+sw,-h);c.rotate(.5*(k%2?1:-1)+sp*Math.sin(t*12+k));for(let q=0;q<5;q++){c.save();c.rotate((q-2)*.32);leaf(c,0,0,18,6,PI/2,q%2?FLO:FLO2);c.restore()}ell(c,0,2,3,5,'#e8e0a0');c.restore()}}
function apples(c){ // a few, different sizes, tucked among the leaves and off-centre
 for(const [x,y,r] of [[-74,-12,6.5],[58,-22,5],[-8,-6,4]]){ell(c,x,y,r,r,APPLE);ell(c,x-r*.3,y-r*.3,r*.3,r*.22,'#fbe6a8');leaf(c,x,y-r,7,2.4,-PI/2,'#2f4f38')}}
// tapered, wavy root branch. Returns nothing; splits into children. dir angle a (radians, 0 = right, PI/2 = down)
function rootB(c,x,y,a,len,w,depth,t,ph,col){const n=9,P=[[x,y]];let ax=x,ay=y,aa=a;for(let i=1;i<=n;i++){aa+=Math.sin(t*3.2+ph+i*.9)*.16+Math.sin(ph*3+i*1.3)*.1;ax+=Math.cos(aa)*len/n;ay+=Math.sin(aa)*len/n;P.push([ax,ay])}
 const L=[],R=[];for(let i=0;i<=n;i++){const p=P[i],q=P[Math.min(n,i+1)],o=P[Math.max(0,i-1)],dx=q[0]-o[0],dy=q[1]-o[1],d=Math.hypot(dx,dy)||1,ww=w*(1-i/n*.85)/2*(1+.12*Math.sin(i*2.1+ph));L.push([p[0]-dy/d*ww,p[1]+dx/d*ww]);R.push([p[0]+dy/d*ww,p[1]-dx/d*ww])}
 poly(c,L.concat(R.reverse()),col);
 c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.lineWidth=Math.max(.8,w*.08);c.strokeStyle=ROOT3;c.stroke();
 for(let i=1;i<n;i+=2){const p=P[i],ww=w*(1-i/n*.85)/2;c.beginPath();c.moveTo(p[0]-ww,p[1]);c.lineTo(p[0]+ww,p[1]+2);c.lineWidth=1;c.strokeStyle=ROOT3;c.stroke()}
 // root hairs
 for(let i=2;i<=n;i+=2){const p=P[i],sd=(i/2)%2?-1:1,hl=5+H(ph*7+i)*6;line(c,p[0],p[1],p[0]+sd*hl,p[1]+hl*.5+Math.sin(t*5+i)*2,.9,ROOT2)}
 if(depth>0){const k=depth===2?2:2;for(let j=0;j<k;j++){const base=P[Math.floor(n*(.45+.18*j))],sp=(j?1:-1)*(.55+.2*H(ph+j));rootB(c,base[0],base[1],aa+sp,len*.62,w*.55,depth-1,t,ph+j*3.1+1,col)}}
 else{for(let j=-1;j<=1;j++)line(c,ax,ay,ax+Math.cos(aa+j*.5)*14,ay+Math.sin(aa+j*.5)*14+Math.sin(t*6+j)*3,1.3,ROOT2)}}
let NORING=0;const MD2={};MD2.noRings=v=>{NORING=v};MD2.rootB=rootB;MD2.rosette=rosette;MD2.flowers=flowers;MD2.C={ROOT,ROOT2,ROOT3,SOIL,SOIL2};
MD2.rest=(c,t)=>{ell(c,0,4,120,12,SOIL);ell(c,-6,0,96,9,SOIL2);for(let k=0;k<9;k++){const x=-90+k*22;line(c,x,2,x+6,-4-H(k)*6,2,'#6a5444')}
 for(let k=0;k<4;k++){const x=-40+k*28,b=Math.sin(t*1.1+k)*2;line(c,x,0,x+4,-6-b,3,ROOT2)}
 rosette(c,t,13,112,0);flowers(c,t,16,0);apples(c);
 for(let k=0;k<6;k++){const ph=(t*.3+k/6)%1;ell(c,(H(k)-.5)*180,-10-ph*70,1.8,1.8,'rgba(190,150,255,.55)')}};
MD2.key=(c,t,f,G)=>{const e=sm(f*1.6),sh=sm((f-.25)*2),R=60+sh*270,cy=-150*e;
 if(NORING!==2){ell(c,0,4,110,14,'#2a1e18');ell(c,0,2,76,8,'#140e0c');}
 for(let k=0;k<(NORING===2?0:12);k++){const ph=f*1.3,vx=(H(k)-.5)*260,vy=80+H(k+5)*200,x=vx*ph*.7,y=-(vy*ph-260*ph*ph);if(y>3)continue;c.save();c.translate(x,y);c.rotate(ph*5+k);poly(c,[[-6,3],[-3,-6],[6,-4],[7,4]],k%2?SOIL2:SOIL);c.restore()}
 for(let k=0;k<4;k++){const rr=R*(1-k*.16),a=Math.max(0,(.7-f*.45)-k*.09);if(sh<=0||rr<20||NORING)continue;c.save();c.globalAlpha=a;c.beginPath();c.ellipse(0,cy-20,rr*1.2,rr*.7,0,0,TAU);c.lineWidth=6-k;c.strokeStyle=k%2?'#efe2ff':'#c9a8ff';c.stroke();c.restore()}
 if(sh>0&&!NORING){c.save();c.globalAlpha=.5*(1-sh*.6);for(let k=0;k<16;k++){const an=k/16*TAU,r1=60+sh*40,r2=r1+40+sh*130;c.beginPath();c.moveTo(Math.cos(an)*r1,cy-20+Math.sin(an)*r1*.6);c.lineTo(Math.cos(an)*r2,cy-20+Math.sin(an)*r2*.6);c.lineWidth=3;c.strokeStyle='#efe2ff';c.stroke()}c.restore()}
 // shoulders of the taproot: wide gnarled top where the leaves grow, no neck, no head
 const top=cy-46;
 // too many limbs: root branches fan down and out, a few reach up and sideways
 const A=[[PI/2-.05,100,26],[PI/2+.5,94,22],[PI/2-.6,92,22],[PI/2+1.05,84,18],[PI/2-1.15,82,18],[PI/2+.2,70,14],[PI/2-.3,76,14],[PI*.95,66,14],[PI*.05,66,14],[PI*1.18,56,11],[-PI*.18,56,11]];
 A.forEach(([a,len,w],i)=>rootB(c,(i-5)*6,top+40+Math.abs(i-5)*1.5,a,len*1.45,w*1.55,2,t,i*1.7,i%2?ROOT:ROOT2));
 // the thick shoulder knot with ridges and soil
 c.beginPath();c.moveTo(-34,top+50);c.bezierCurveTo(-52,top+20,-30,top-12,-8,top-10);c.bezierCurveTo(12,top-14,40,top+18,32,top+50);c.bezierCurveTo(10,top+60,-12,top+60,-34,top+50);c.fillStyle=ROOT2;c.fill();
 c.beginPath();c.moveTo(-26,top+46);c.bezierCurveTo(-38,top+22,-20,top-6,-4,top-4);c.bezierCurveTo(14,top-6,30,top+20,24,top+46);c.fillStyle=ROOT;c.fill();
 for(let k=0;k<5;k++){c.beginPath();c.moveTo(-30+k*3,top+8+k*9);c.quadraticCurveTo(0,top+14+k*9,30-k*3,top+6+k*9);c.lineWidth=1.3;c.strokeStyle=ROOT3;c.stroke()}

 // the rosette as thrashing crown
 c.save();c.translate(0,top+2);c.scale(.85,.85);rosette(c,t,13,100,1);flowers(c,t,-6,1);c.restore()};
return MD2})();

/* World 17 secret, round 2: Dragon-Blood Tree. Massive twisted basalt trunk split open over a molten resin heart, plates lifting off the bark,
   a dense layered umbrella crown over a visible maze of boughs, clawing roots, resin dripping and pooling. Key: the whole tree ignites.
   DB2.rest(c,t,charge) DB2.key(c,t,f)  ground y=0, ~400 tall */
const DB2=(()=>{const {PI,TAU,H,mix,dark,lite,ell,poly,line,leaf,glow,taper}=HP;
const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const BAS='#3f3834',BAS2='#5a4f48',BAS3='#80726a',RES='#c4161e',RES2='#ff4a3a',ORA='#ff9a3a',RESH='#ffe2b0';
const LB=['#1f4a3a','#2a5c48','#1a3e32','#336a52'],LM=['#2f6a50','#3f8062','#4a8f6c','#3a7458'],LF=['#58a07a','#6cb38a','#7cc496','#4f9a72'],LK=['#ff4a2a','#ff9a3a','#ffd060','#ff6a3a'];
let FL=0,TT=0,CRB;
const cxf=y=>Math.sin(y*.035)*9-y*.02;
const hw=y=>{const s=-y/140;return 44+(1-s)*(1-s)*36+10*Math.sin(y*.06+1)};
function trunkPts(){const L=[],R=[];for(let y=2;y>=-140;y-=10){L.push([cxf(y)-hw(y),y]);R.push([cxf(y)+hw(y),y])}return[L,R]}
function claw(c,x,y,ang,len,w,t,k){const a1=ang+Math.sin(t*1.5+k)*.05,mx=x+Math.cos(a1)*len*.55,my=y+Math.sin(a1)*len*.4-8,ex=x+Math.cos(a1+.5)*len,ey=y+Math.sin(a1+.7)*len*.5+10;
 taper(c,[x,y],[mx,my],[ex,ey],w,w*.38,BAS,null);taper(c,[x+2,y-w*.2],[mx+2,my-w*.12],[ex,ey-2],w*.4,w*.15,BAS2,null);
 for(let j=-1;j<=1;j++){const aa=a1+1.0+j*.55;taper(c,[ex,ey],[ex+Math.cos(aa)*9,ey+Math.sin(aa)*9-3],[ex+Math.cos(aa+.6)*20,ey+Math.sin(aa+.7)*14+3],w*.3,1,'#2c2623',null)}
 glow(c,mx,my+4,w*1.4,'rgba(255,60,30,',.18+FL*.35)}
function plates(c,t){const n=8;for(let k=0;k<n;k++){const y=-12-(k%5)*26-H(k)*10,sd=k<4?-1:1,x=cxf(y)+sd*(hw(y)-8)*(.5+H(k+4)*.45)*(k%3?1:.9)+(k%3===0?0:0),lift=3+H(k+9)*5+FL*(14+H(k)*30),ang=(H(k+3)-.5)*.6+FL*(H(k+7)-.5)*3,r=15+H(k+5)*8,fly=FL*FL*(40+H(k)*70),px=x+sd*lift*(1+FL*2)*.6,py=y-fly;
  glow(c,x,y,r*1.5,'rgba(255,70,30,',.32+FL*.4);c.save();c.translate(px,py);c.rotate(ang);c.globalAlpha=1-Math.max(0,FL-.8)*3;
  const pts=[];for(let i=0;i<6;i++){const a=i/6*TAU+.3;pts.push([Math.cos(a)*r*(.85+H(k*7+i)*.3),Math.sin(a)*r*.8*(.85+H(k*5+i)*.3)])}poly(c,pts,BAS2);poly(c,pts.map(p=>[p[0]*.78-1.5,p[1]*.78-1.5]),BAS3);
  c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.lineWidth=1.8;c.strokeStyle=FL>.1?'rgba(255,110,50,.9)':'#241e1b';c.stroke();c.restore()}}
function gash(c,t,heat){const g0=-14,g1=-128,pul=.5+.5*Math.sin(t*2.2),wd=y=>{const s=(y-g0)/(g1-g0);return(9+14*Math.sin(s*PI))*(1+FL*1.2)};
 const L=[],R=[];for(let y=g0;y>=g1;y-=8){const j=(H(y)-.5)*6;L.push([cxf(y)+8-wd(y)+j,y]);R.push([cxf(y)+8+wd(y)-j,y])}
 glow(c,cxf(-70)+8,-70,90+FL*60,'rgba(255,80,30,',.45+.2*pul+FL*.3);poly(c,L.concat(R.slice().reverse()),'#2a0608');
 poly(c,L.map(p=>[p[0]+4,p[1]]).concat(R.map(p=>[p[0]-4,p[1]]).reverse()),RES);poly(c,L.map(p=>[p[0]+8,p[1]]).concat(R.map(p=>[p[0]-8,p[1]]).reverse()),mix(ORA,RESH,pul*.6));
 // heart of the tree: a bright core that pulses
 const cy=-72;ell(c,cxf(cy)+8,cy,8+4*pul+FL*8,26+FL*12,RESH);glow(c,cxf(cy)+8,cy,40,'rgba(255,230,170,',.4+.25*pul+FL*.3);
 // jagged lips
 for(let i=0;i<L.length;i+=2){const p=L[i],q=R[i];poly(c,[[p[0],p[1]],[p[0]-6-H(i)*5,p[1]-4],[p[0]-1,p[1]-9]],BAS3);poly(c,[[q[0],q[1]],[q[0]+6+H(i+3)*5,q[1]-4],[q[0]+1,q[1]-9]],BAS3)}}
function drips(c,t,heat){for(let k=0;k<7;k++){const x=-38+k*13+(k%2)*4,top=-30-H(k)*60,ph=(t*.4+H(k+4))%1,len=30+H(k)*40;c.beginPath();c.moveTo(x,top);c.lineTo(x+Math.sin(k)*3,0);c.lineWidth=3.4;c.strokeStyle=RES;c.stroke();c.lineWidth=1.3;c.strokeStyle=ORA;c.stroke();
  const y=top+(0-top)*ph;ell(c,x+Math.sin(k)*3*ph,y,3.4,4.4,RES2);ell(c,x+Math.sin(k)*3*ph-1,y-1,1.3,1.6,RESH)}}
function pool(c,t){const e=1+FL*.6;glow(c,0,0,210*e,'rgba(255,60,20,',.3+FL*.3);ell(c,0,6,150*e,17*e,'#5a0a10');ell(c,0,5,138*e,13*e,RES);ell(c,0,4,110*e,9*e,RES2);ell(c,-10,3,70*e,5*e,ORA);
 for(let k=0;k<8;k++){const ph=(t*.45+k/8)%1,x=(H(k)-.5)*180*e;ell(c,x,4-ph*14,2+H(k)*3*(1-ph),2+H(k)*3*(1-ph),RESH)}}
function bough(c,x,y,ang,len,w,d,seed,veins,tips){const x2=x+Math.cos(ang)*len,y2=y+Math.sin(ang)*len,mx=(x+x2)/2+Math.sin(seed*3)*9,my=(y+y2)/2;
 taper(c,[x,y],[mx,my],[x2,y2],w,w*.7,BAS,null);taper(c,[x+w*.18,y],[mx+w*.1,my],[x2+w*.1,y2],w*.34,w*.22,BAS2,null);veins.push([x,y,mx,my,x2,y2,w]);
 if(d===0){tips.push([x2,y2,ang]);return}
 const sp=.52+FL*.18;bough(c,x2,y2,ang-sp-H(seed)*.12,len*.82,w*.72,d-1,seed*1.7+1,veins,tips);bough(c,x2,y2,ang+sp+H(seed+2)*.12,len*.82,w*.72,d-1,seed*1.9+2,veins,tips)}
function veinsDraw(c,t,veins,heat){for(const [x,y,mx,my,x2,y2,w] of veins){const ph=Math.sin(t*2+x*.05)*.5+.5;glow(c,mx,my,w*1.7,'rgba(255,60,40,',(.25+.4*heat)*(.7+.3*ph));c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(mx+w*.12,my,x2,y2);c.lineWidth=2.8+heat*2;c.strokeStyle=heat>.7?RESH:RES2;c.lineCap='round';c.stroke();c.lineWidth=1;c.strokeStyle=RESH;c.stroke()}}
function tuftLayer(c,t,tips,layer){const pal=layer===0?LB:layer===1?LM:LF,n=layer===0?30:layer===1?28:22,len=(layer===0?66:layer===1?58:46)*(1+FL*.45),dy=layer===0?10:layer===1?0:-8;
 for(const [x,y,ang] of tips){for(let k=0;k<n;k++){const f=k/(n-1)-.5,an=-PI/2+f*(2.7+FL*.8)+(ang+PI/2)*.3+Math.sin(t*1.3+k+x)*.03,L=len*(.8+H(k+x*.1+layer)*.35);const col=FL>0?mix(pal[k%4],LK[(k+layer)%4],Math.min(1,FL*(1.1-layer*.1))):pal[k%4];leaf(c,x,y+dy,L,layer===2?4:5.2,an,col)}}}
function draw(c,t,charge,fl,heat){FL=fl;TT=t;const veins=[],tips=[];
 const top=-212;
 glow(c,0,-320,250+FL*140,'rgba(255,90,40,',.14+FL*.35);
 pool(c,t);
 // roots clawing outward
 [[-.15,70],[.2,62],[.5,84],[-.5,80],[.9,70],[-.9,66]].forEach(([a,l],i)=>claw(c,(i%2?1:-1)*22,-6,i%2?-0.2-Math.abs(a)*.4:PI+.2+Math.abs(a)*.4,l,20-i,t,i));
 [[-1],[1]].forEach(([s],i)=>{const a=s<0?PI-.35:.35;claw(c,s*46,-8,a,120,24,t,i+9);claw(c,s*30,-4,s<0?PI-.9:.9,96,18,t,i+11)});
 c.save();c.scale(1.3,1.5);const [L,R]=trunkPts();poly(c,L.concat(R.slice().reverse()),BAS);
 poly(c,R.map(p=>[p[0]-34,p[1]]).concat(R.slice().reverse()),BAS2);
 // twisted grain
 for(let k=0;k<8;k++){c.beginPath();for(let y=0;y>=-138;y-=8)c.lineTo(cxf(y)+(-hw(y)+(k+.5)*hw(y)*2/8)+Math.sin(y*.05+k)*5,y);c.lineWidth=1.8;c.strokeStyle=BAS3;c.globalAlpha=.7;c.stroke();c.globalAlpha=1}
 gash(c,t,heat);drips(c,t,heat);plates(c,t);c.restore();
 veins.push([-39,-9,-39,-90,-31,-189,24],[44,-9,49,-90,39,-189,21]);
 // bough maze: three levels deep, then the dense layered crown
 if(FL===0&&CRB===undefined)CRB=bake(700,720,350,660,g=>{const v2=[],t2=[];bough(g,-18,top+6,-PI/2-.62,100,38,3,1,v2,t2);bough(g,18,top+6,-PI/2+.62,100,38,3,2,v2,t2);bough(g,0,top+10,-PI/2,70,28,2,3,v2,t2);veinsDraw(g,0,v2,.4);glow(g,0,top-90,150,'rgba(255,80,30,',.22);tuftLayer(g,0,t2,0);tuftLayer(g,0,t2,1);tuftLayer(g,0,t2,2)},1.5);
 if(FL===0&&CRB){veinsDraw(c,t,veins,heat);blit(c,CRB)}else{bough(c,-18,top+6,-PI/2-.62-FL*.15,100,38,3,1,veins,tips);bough(c,18,top+6,-PI/2+.62+FL*.15,100,38,3,2,veins,tips);bough(c,0,top+10,-PI/2,70,28,2,3,veins,tips);
 veinsDraw(c,t,veins,heat);
 glow(c,0,top-90,150+FL*80,'rgba(255,80,30,',.22+FL*.3);
 tuftLayer(c,t,tips,0);tuftLayer(c,t,tips,1);tuftLayer(c,t,tips,2);}
 // clots orbit with trails
 const n=9;for(let k=0;k<n;k++){const an0=t*.55+k/n*TAU,rx=190+FL*70,ry=62+FL*22,r=7+charge*11+(k%3)*2.4;for(let q=5;q>=0;q--){const an=an0-q*.07,x=Math.cos(an)*rx,y=-370+Math.sin(an)*ry-FL*14;if(q)ell(c,x,y,r*(1-q*.15),r*(1-q*.15),'rgba(255,60,40,'+(.35-q*.05)+')');else{glow(c,x,y,r*2.8,'rgba(255,70,50,',.4);ell(c,x,y,r,r*1.06,RES);ell(c,x-r*.2,y-r*.2,r*.7,r*.7,RES2);ell(c,x-r*.38,y-r*.42,r*.26,r*.2,RESH)}}}
 for(let k=0;k<26;k++){const ph=(t*.25+k/26)%1,x=(H(k)-.5)*300,y=-ph*460;ell(c,x+Math.sin(ph*9+k)*10,y,1.6+H(k+2)*1.6,1.6+H(k+2)*1.6,'rgba(255,170,80,'+(.9*(1-ph)*(.5+FL*.5))+')')}}
const DB2={sc:.66};DB2.draw=(c,t,ch,fl,he)=>draw(c,t,ch,fl,he);
DB2.rest=(c,t,charge=.55)=>draw(c,t,charge,0,.3+Math.sin(t*1.5)*.1);
DB2.key=(c,t,f,G)=>{const e=sm(f*1.7),fade=Math.max(0,1-Math.max(0,f-.45)/.55);draw(c,t,.15,e,.55+.45*e);
 // geysers of resin from the roots and a lava cracks on the ground
 c.save();for(let k=0;k<9;k++){const x=-190+k*47,h=(70+H(k)*150)*e*(.7+.3*Math.sin(t*9+k));c.globalAlpha=fade;c.beginPath();c.moveTo(x-9,2);c.quadraticCurveTo(x-3,-h*.6,x+(H(k+3)-.5)*30,-h);c.quadraticCurveTo(x+4,-h*.6,x+9,2);c.fillStyle=k%2?RES:RES2;c.fill();ell(c,x+(H(k+3)-.5)*30,-h,5,6,RESH);c.globalAlpha=1}
 for(let k=0;k<12;k++){const an=k/12*TAU,r=60+e*220;c.beginPath();c.moveTo(Math.cos(an)*30,Math.sin(an)*6+2);c.lineTo(Math.cos(an)*r,Math.sin(an)*r*.12+3);c.lineWidth=3;c.strokeStyle='rgba(255,120,50,'+(.8*fade)+')';c.stroke()}c.restore();
 // shockwaves from the heart and the crown
 for(let k=0;k<3;k++){const r2=40+e*300+k*60;c.save();c.globalAlpha=fade*.6/(k+1);c.beginPath();c.ellipse(0,-360,r2*1.3,r2*.7,0,0,TAU);c.lineWidth=6;c.strokeStyle=RES2;c.stroke();c.beginPath();c.ellipse(0,0,r2*1.5,r2*.14,0,0,TAU);c.strokeStyle=ORA;c.stroke();c.restore()}
 c.save();for(let k=0;k<22;k++){const an=k/22*TAU+H(k)*.4,r=60+e*(150+H(k+2)*140),x=Math.cos(an)*r*1.3,y=-350+Math.sin(an)*r*.8;glow(c,x,y,60+e*60,'rgba(255,60,30,',.18*fade)}glow(c,0,-350,200*e+40,'rgba(255,220,170,',.3*fade);c.restore();
 for(let k=0;k<40;k++){const an=k/40*TAU+H(k),r=80+e*(180+H(k+5)*160),x=Math.cos(an)*r*1.3,y=-350+Math.sin(an)*r*.8+e*e*70;if(fade>0)ell(c,x,y,2+H(k+3)*3.5,2.6+H(k+3)*4,'rgba(255,'+(60+H(k)*140|0)+',30,'+(fade*.9).toFixed(2)+')')}};
return DB2})();

/* World 19 secret concept: Umibozu. A black dome of kelp holdfast rising out of dark water, blades trailing like a robe. No face.
   Key = it drags the biggest human under. UM.rest(c,t)  UM.key(c,t,f,G)  The water line is at y=0 (the dome stands in it). */
const UM=(()=>{const {PI,TAU,H,mix,dark,lite,ell,poly,line,leaf,glow,taper}=HP;
const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const K0='#0b1519',K1='#142329',K2='#1f343a',K3='#2f4b50',SHEEN='#5a8a8c',PALE='#a8d8d0';
function dome(c,t,rise){const R=130,top=-250*rise;
 // dome silhouette: a mound of tangled holdfast
 c.beginPath();c.moveTo(-R*1.25,0);c.bezierCurveTo(-R*1.1,-60,-R*.95,top*.8,-R*.35,top*.97);c.bezierCurveTo(-R*.1,top*1.02,R*.1,top*1.02,R*.35,top*.97);c.bezierCurveTo(R*.95,top*.8,R*1.1,-60,R*1.25,0);c.closePath();c.fillStyle=K0;c.fill();
 c.beginPath();c.moveTo(-R*.9,-10);c.bezierCurveTo(-R*.8,-70,-R*.6,top*.7,-R*.2,top*.9);c.bezierCurveTo(R*.2,top*.93,R*.6,top*.7,R*.9,-10);c.fillStyle=K1;c.fill();
 // haptera: tangled root fingers over the dome
 for(let i=0;i<46;i++){const u=H(i*1.7)*2-1,v=H(i*2.9+.2),bx=u*R*1.05*(1-v*.4),by=-v*(-top)*.88*(1-Math.abs(u)*.25)-6,an=-PI/2+u*1.1+(H(i)-.5)*1.4,L2=26+H(i+3)*40;
  c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(bx+Math.cos(an)*L2*.5+Math.sin(t+i)*3,by+Math.sin(an)*L2*.5,bx+Math.cos(an+.6)*L2,by+Math.sin(an+.6)*L2);c.lineWidth=3.2-v*1.4;c.strokeStyle=i%3?K2:K3;c.lineCap='round';c.stroke()}
 for(let i=0;i<14;i++){const u=H(i*3.3)*1.6-.8,v=H(i*4.1+.5)*.8;ell(c,u*R*.9,top*.15-v*(-top)*.7,2.6+H(i)*3,2+H(i)*2,'rgba(168,216,208,.5)')}
 // wet sheen
 c.save();c.globalAlpha=.35;c.beginPath();c.ellipse(-R*.3,top*.62,R*.34,-top*.16,-.5,0,TAU);c.fillStyle=SHEEN;c.fill();c.restore()}
function robe(c,t,rise){for(let i=0;i<22;i++){const u=(i/21)*2-1,x0=u*140*rise,y0=-60*rise-(1-Math.abs(u))*80*rise,sw=Math.sin(t*1.1+i*.8)*10;
  c.beginPath();c.moveTo(x0,y0);c.bezierCurveTo(x0+u*26+sw,y0+40,x0+u*40+sw*1.4,y0+90,x0+u*70+sw*2,y0+150*rise+12);c.lineWidth=9-Math.abs(u)*3;c.strokeStyle=i%2?K1:K2;c.lineCap='round';c.stroke();
  c.beginPath();c.moveTo(x0+2,y0+6);c.bezierCurveTo(x0+u*26+sw+2,y0+40,x0+u*40+sw*1.4+2,y0+90,x0+u*70+sw*2+2,y0+150*rise+8);c.lineWidth=1.2;c.strokeStyle=K3;c.stroke()}}
function water(c,t,w){c.save();c.beginPath();c.ellipse(0,18,w,36,0,0,TAU);const g=c.createRadialGradient(0,18,10,0,18,w);g.addColorStop(0,'rgba(6,16,22,.97)');g.addColorStop(.8,'rgba(10,26,34,.9)');g.addColorStop(1,'rgba(14,34,44,0)');c.fillStyle=g;c.fill();
 for(let i=0;i<6;i++){c.beginPath();for(let x=-w*.8;x<=w*.8;x+=12)c.lineTo(x,8+i*5+Math.sin(x*.05+t*1.6+i)*2);c.lineWidth=1.3;c.strokeStyle='rgba(120,190,190,'+(.3-i*.04)+')';c.stroke()}c.restore()}
const UM={};
UM.rest=(c,t)=>{const rise=1+Math.sin(t*.8)*.012;ell(c,0,4,200,14,'rgba(0,10,14,.55)');dome(c,t,rise);robe(c,t,rise);water(c,t,260);
 for(let i=0;i<5;i++){const ph=(t*.2+i/5)%1;ell(c,(H(i)-.5)*220,-4-ph*60,2.2,2.2,'rgba(168,216,208,.5)')}
 // a ring of ripples round the dome
 for(let k=0;k<3;k++){const ph=(t*.3+k/3)%1;c.save();c.globalAlpha=(1-ph)*.5;c.beginPath();c.ellipse(0,6,170+ph*90,10+ph*8,0,0,TAU);c.lineWidth=2;c.strokeStyle=PALE;c.stroke();c.restore()}};
UM.keyHumans=(c,Y,sc,hum)=>{};
UM.key=(c,t,f,G)=>{const e=sm(f*1.4),sink=sm((f-.3)*1.6),lunge=sm(f*2.2);
 ell(c,0,4,230,14,'rgba(0,10,14,.6)');dome(c,t,1);robe(c,t,1);
 // the biggest human, dragged by coiling blades, under the water line
 const hx=240-110*lunge,hy=sink*92;c.save();c.beginPath();c.rect(hx-90,-300,180,300+0);c.rect(-600,-300,0,0);c.clip();
 c.translate(hx,hy);c.scale(-1.6,1.6);G.DRAW.builder(c,t*1.4,1,0,0,{});c.restore();
 // blades coil round the human
 for(let i=0;i<7;i++){const y0=-170+i*6,ph=i*.9;c.beginPath();c.moveTo(-90,-110-i*7);c.bezierCurveTo(-20+lunge*60,-120-i*12-lunge*20,hx-70,-60-i*10+hy*.5,hx+Math.sin(t*6+ph)*10,hy-60+i*9-sink*20);c.lineWidth=11-i;c.strokeStyle=i%2?K1:K2;c.lineCap='round';c.stroke();c.beginPath();c.moveTo(-90,-112-i*7);c.bezierCurveTo(-20+lunge*60,-122-i*12-lunge*20,hx-70,-62-i*10+hy*.5,hx,hy-62+i*9-sink*20);c.lineWidth=1.4;c.strokeStyle=K3;c.stroke()}
 water(c,t,330);
 // whirlpool and bubbles where he went down
 for(let k=0;k<4;k++){c.save();c.globalAlpha=sink*(.7-k*.14);c.beginPath();c.ellipse(hx,4,26+k*16+sink*20,5+k*3,0,0,TAU);c.lineWidth=3;c.strokeStyle=PALE;c.stroke();c.restore()}
 for(let k=0;k<12;k++){const ph=(f*1.3+k/12)%1;ell(c,hx+(H(k)-.5)*60,2-ph*70*sink,2+H(k+3)*3,2+H(k+3)*3,'rgba(220,250,245,.6)')}};
UM.parts={dome,robe,water};return UM})();

/* World 20 secret, round 2: Skyroot. A tower bent and cracked by roots; the roots climb over the roof and become the trunk and branches that hold a leafy crown.
   Cables grown into the bark with sparks. SK2.rest(c,t) SK2.key(c,t,f). Ground y=0. */
const SK2=(()=>{const {PI,TAU,H,mix,dark,lite,ell,poly,line,leaf,glow,taper}=HP;
const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const TW='#2c3446',TW2='#3a4458',WIN='#ffd77a',BARK='#4a3a30',BARK2='#6a5442',BARK3='#2e231d',CAB='#15161a',CABY='#e8c030',LF=['#2c5a38','#3a7448','#1f4630','#4a8a56','#5a9a5c'];
const HT=300,W0=96;let TWB,CRB2;
const off=y=>{const s=-y/HT;return 26*s*s};               // the tower leans over
const wid=y=>{const s=-y/HT;return W0-16*Math.exp(-Math.pow((s-.3)*6,2))-20*Math.exp(-Math.pow((s-.68)*7,2))}; // pinched where roots squeeze
function tower(c,t,shake){c.save();c.translate(shake*Math.sin(t*50),0);const L=[],R=[];for(let y=0;y>=-HT;y-=10){const w=wid(y);L.push([-w/2+off(y),y]);R.push([w/2+off(y),y])}
 poly(c,L.concat(R.slice().reverse()),TW);poly(c,R.map(p=>[p[0]-w2(p),p[1]]).concat(R.slice().reverse()),TW2);
 for(let r=0;r<17;r++){const y=-HT+22+r*16.5,w=wid(y),o=off(y);for(let q=0;q<4;q++){const lit=H(r*4+q)>.4,x=-w/2+o+9+q*(w-18)/4;c.globalAlpha=lit?.55+.35*Math.sin(t*.7+r+q):1;c.fillStyle=lit?WIN:'#141a28';c.fillRect(x,y,(w-18)/4-5,10);c.globalAlpha=1;if(H(r*9+q)>.86){line(c,x,y,x+10,y+10,1.4,'#0a0d14')}}}
 // cracks and a chunk torn off the roof corner
 for(let k=0;k<4;k++){const y0=-60-k*60,x0=-wid(y0)/2+off(y0)+6;c.beginPath();c.moveTo(x0,y0);for(let i=1;i<6;i++)c.lineTo(x0+i*8+(H(k*5+i)-.5)*10,y0-i*8-(H(k+i)-.5)*10);c.lineWidth=2;c.strokeStyle='#0a0c12';c.stroke()}
 c.restore()}
function w2(p){return 14}
// root: thick bark band with a cable vein, and sparks
function root(c,pts,w0,w1,seed,t,spark){const N=pts.length,path=()=>{c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<N-1;i++){const mx=(pts[i][0]+pts[i+1][0])/2,my=(pts[i][1]+pts[i+1][1])/2;c.quadraticCurveTo(pts[i][0],pts[i][1],mx,my)}c.lineTo(pts[N-1][0],pts[N-1][1])};
 c.lineCap='round';c.lineJoin='round';path();c.lineWidth=w0+4;c.strokeStyle='rgba(20,14,10,.55)';c.stroke();path();c.lineWidth=w0;c.strokeStyle=BARK;c.stroke();path();c.lineWidth=w0*.5;c.strokeStyle=BARK2;c.stroke();
 path();c.lineWidth=w0*.12;c.strokeStyle=BARK3;c.setLineDash([9,7]);c.stroke();c.setLineDash([]);
 path();c.lineWidth=w0*.17;c.strokeStyle=CAB;c.stroke();c.lineWidth=w0*.05;c.strokeStyle=CABY;c.stroke();
 for(let k=0;k<3;k++){const u=((t*.35+k/3+seed*.37)%1)*(N-1),i=Math.min(N-2,Math.floor(u)),f=u-i,x=pts[i][0]+(pts[i+1][0]-pts[i][0])*f,y=pts[i][1]+(pts[i+1][1]-pts[i][1])*f;glow(c,x,y,16+spark*16,'rgba(150,220,255,',.8);ell(c,x,y,2.6+spark*2,2.6+spark*2,'#fff')}}
function leafy(c,t,x,y,r,n,seed,sway){for(let i=0;i<n;i++){const an=H(i+seed)*TAU,d=Math.sqrt(H(i*3+seed))*r;leaf(c,x+Math.cos(an)*d,y+Math.sin(an)*d*.7,34+H(i)*14,10+H(i+2)*4,an+Math.sin(t*1.2+i+sway)*.15,LF[(i+seed)%5])}}
function body(c,t,spark,shake,fl){
 // back branches first, then tower, front roots, then trunk and crown on top
 const rx=off(-HT),ry=-HT;
 const BR=[[-130,-150,-.5],[-70,-205,-.2],[10,-235,0],[85,-200,.2],[140,-140,.5]]; // branch end offsets from the roof
 const bp=BR.map(([dx,dy],k)=>{const x0=rx+(k-2)*6,y0=ry-60,P=[];for(let i=0;i<=6;i++){const s=i/6;P.push([x0+dx*s*s+Math.sin(s*3+k)*6*s,y0+dy*s+Math.sin(t*.8+k)*2*s])}return P});
 bp.forEach((P,k)=>{if(k%2===0)root(c,P,12-Math.abs(k-2)*1.5,4,k+9,t*(shake?3:1),spark)});
 if(!shake){TWB=TWB||bake(160,370,70,350,g=>tower(g,0,0),2);blit(c,TWB)}else tower(c,t,shake);
 const R=[];for(let k=0;k<4;k++){const ph=k*1.57,side=k%2?1:-1,pts=[];for(let i=0;i<14;i++){const s=i/13,y=-4-s*(HT+8),w=wid(y);const wrap=Math.sin(s*TAU*1.0+ph);pts.push([off(y)+wrap*(w/2+6)*(1-s*.1),y])}R.push(pts)}
 R.forEach((p,k)=>root(c,p,15-k*1.0,8,k,t*(shake?3:1),spark));
 for(const [dx,w] of[[-80,28],[-46,32],[52,32],[86,26]])taper(c,[dx*.4,-40],[dx*.8,-12],[dx,3],w,6,BARK,BARK3);
 // roots converge over the roof into one trunk
 const tr=[];for(let i=0;i<7;i++){const s=i/6;tr.push([rx+Math.sin(s*2)*4,ry+6-s*70])}root(c,tr,36,22,3,t*(shake?3:1),spark);
 bp.forEach((P,k)=>{if(k%2)root(c,P,12-Math.abs(k-2)*1.5,4,k+9,t*(shake?3:1),spark)});
 // crown of real leaves carried by the branches
 if(fl<.05&&CRB2===undefined)CRB2=bake(560,480,280,700,g=>{const rx0=off(-HT),ry0=-HT;BR.forEach(([dx,dy],k)=>{const x0=rx0+(k-2)*6,y0=ry0-60,P=[];for(let i=0;i<=6;i++){const s=i/6;P.push([x0+dx*s*s+Math.sin(s*3+k)*6*s,y0+dy*s])}const e=P[6];leafy(g,0,e[0],e[1],76,70,k*7,k);for(let j=2;j<6;j++)leafy(g,0,P[j][0],P[j][1],34,16,k*5+j,k)})},1.5);
 if(fl<.05&&CRB2)blit(c,CRB2);else{bp.forEach((P,k)=>{const e=P[6];leafy(c,t,e[0],e[1],76,70,k*7,k);for(let j=2;j<6;j++)leafy(c,t,P[j][0],P[j][1],34,16,k*5+j,k)});}
 for(let i=0;i<5;i++)glow(c,rx+(i-2)*60,ry-190-Math.sin(i)*20,60+fl*40,'rgba(70,80,110,',.28+fl*.3)}
const SK2={sc:.62};
SK2.rest=(c,t)=>{ell(c,0,4,150,12,'rgba(10,10,14,.5)');body(c,t,0,0,0);
 for(let k=0;k<4;k++){const x0=-40+k*30,y0=-100-k*30;c.beginPath();c.moveTo(x0+off(y0),y0);c.quadraticCurveTo(x0+16,y0+70,x0+(k%2?30:-26),y0+130);c.lineWidth=3;c.strokeStyle=CAB;c.stroke()}};
SK2.key=(c,t,f)=>{const fl=Math.sin(Math.min(1,f*1.4)*PI),strike=f>.18&&f<.8,rx=off(-HT);ell(c,0,4,150,12,'rgba(10,10,14,.5)');
 if(strike){c.save();c.globalAlpha=.25*fl;c.fillStyle='#d8ecff';c.fillRect(-900,-900,1800,900);c.restore()}
 body(c,t,fl,strike?2.5:0,fl);
 if(strike){const bolt=(x0,y0,x1,y1,seed,w)=>{const pts=[[x0,y0]],n=9;for(let i=1;i<n;i++){const u=i/n;pts.push([x0+(x1-x0)*u+(H(seed+i)-.5)*46*(1-u*.4),y0+(y1-y0)*u])}pts.push([x1,y1]);c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.lineJoin='miter';c.lineWidth=w+8;c.strokeStyle='rgba(150,200,255,.35)';c.stroke();c.lineWidth=w;c.strokeStyle='#eaf6ff';c.stroke();c.lineWidth=w*.4;c.strokeStyle='#fff';c.stroke()};
  bolt(rx-10,-900,rx,-HT-230,1,6);
  for(let k=0;k<4;k++){const tx=120+k*90+Math.sin(t*20+k)*10;bolt(rx+20,-HT-20,tx,-6,20+k*7+Math.floor(t*14),3.4);glow(c,tx,-6,50,'rgba(190,230,255,',.9*fl);ell(c,tx,0,24,6,'rgba(255,255,255,.8)')}
  // falling chunks
  for(let k=0;k<7;k++){const ph=f*1.4,x=rx+(H(k)-.5)*120+(k%2?40:-40)*ph,y=-HT+30+ph*ph*220*(.6+H(k+2));if(y<0)poly(c,[[x-4,y],[x+3,y-4],[x+6,y+3]],TW2)}
  glow(c,rx,-HT-120,170,'rgba(200,230,255,',.8*fl)}};
SK2.parts={tower,root,leafy,body,off,wid,HT};return SK2})();

/* World 18 secret concept, round 2: Tallgrass hive-mind. A torn slab of prairie sod got up: hunched wave of gold and copper grass curling over the humans,
   a curtain of thick braided roots it walks and grasps with, crushed machines wrapped in roots. Key: one forward lash and a line of patches erupts.
   TG3.rest(c,t) TG3.key(c,t,f,G)   faceless, no animal shape. */
const TG3=(()=>{const {PI,TAU,H,mix,dark,lite,ell,poly,line,leaf,glow,taper}=HP;
const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const SOIL='#3d2a1e',SOIL2='#5a3f2c',SOIL3='#7a5a3e',CLAY='#a07850',RT='#bfa270',RT2='#8c7048',RT3='#e0c894';
const BLU=['#4f7f72','#5f8f80'],GOLD=['#d8aa48','#e6c25a','#c9923a','#f0d070'],COP=['#b0603a','#9a4a2a','#c4713f'],RUS=['#9a4a2a','#b0603a','#7a3a22'];
let AMP=1,LASH=0;
function wave(x,t){return Math.sin(t*1.5-x*.014)*.8+Math.sin(t*.7-x*.006+1)*.5}
function head(c,x,y,a,col,r){ // big bluestem 'turkeyfoot': three curved prongs hung with spikelets
 for(let p=-1;p<=1;p++){const ang=a+p*.45,x1=x+Math.cos(ang)*r*.55,y1=y+Math.sin(ang)*r*.55,x2=x1+Math.cos(ang+p*.5)*r*.5,y2=y1+Math.sin(ang+p*.5)*r*.5;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x1,y1,x2,y2);c.lineWidth=1.6;c.strokeStyle=col;c.stroke();
  for(let s=0;s<4;s++){const u=(s+1)/5,sx=x+(x2-x)*u+(x1-x)*(1-u)*u*.4,sy=y+(y2-y)*u;ell(c,sx+(s%2?2:-2),sy,1.8,3.4,col,ang)}}}
function plume(c,x,y,a,col,r){ // Indian grass: a tawny, feathery plume
 for(let s=0;s<14;s++){const u=s/13,px=x+Math.cos(a)*r*u,py=y+Math.sin(a)*r*u,w=r*.2*Math.sin(u*PI)+1;line(c,px,py,px+Math.cos(a+1.2)*w,py+Math.sin(a+1.2)*w,1.4,col);line(c,px,py,px+Math.cos(a-1.2)*w,py+Math.sin(a-1.2)*w,1.4,col)}}

function culm(c,x,y0,h,t,k,col,kind,lean){
 const w=wave(x,t)*AMP,dl=LASH*(1+x/400),tx=x+lean+w*18*(h/240)+dl*110*(h/240),ty=y0-h+Math.abs(w)*6-Math.abs(dl)*10,mx=x+lean*.3+w*4+dl*30,my=y0-h*.55;
 c.lineCap='round';c.beginPath();c.moveTo(x,y0);c.quadraticCurveTo(mx,my,tx,ty);c.lineWidth=2.8;c.strokeStyle=kind?'#d8aa48':'#b0703e';c.stroke();
 for(let b=0;b<2;b++){const u=.22+b*.24+H(k+b)*.08,bx=(1-u)*(1-u)*x+2*u*(1-u)*mx+u*u*tx,by=(1-u)*(1-u)*y0+2*u*(1-u)*my+u*u*ty,sd=(b+k)%2?1:-1,len=h*.4*(1-b*.15);
  c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(bx+sd*len*.25+w*5,by-len*.8,bx+sd*len*.8+w*14+dl*30,by-len*.5+Math.abs(w)*10);c.lineWidth=3.2-b*.6;c.strokeStyle=col;c.stroke()}
 // a faint light running up the stem: one mind
 const g=((t*.45-x*.0035)%1+1)%1;const u=g,gx=(1-u)*(1-u)*x+2*u*(1-u)*mx+u*u*tx,gy=(1-u)*(1-u)*y0+2*u*(1-u)*my+u*u*ty;glow(c,gx,gy,13,'rgba(255,200,90,',.55);
 if(kind)plume(c,tx,ty,-PI/2+w*.18+lean*.003,GOLD[k%4],36);else head(c,tx,ty,-PI/2+w*.2+lean*.003,COP[k%3],38)}
function strand(c,P,w0,w1,col){const n=P.length,L=[],R=[];P.forEach((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/(n-1))/2;L.push([p[0]-dy/d*w,p[1]+dx/d*w]);R.push([p[0]+dy/d*w,p[1]-dx/d*w])});poly(c,L.concat(R.reverse()),col)}
// a braided pair of roots from (x0,y0) down to (x1,y1), ending in a grasping hook
function braid(c,t,x0,y0,x1,y1,w,seed,grip){const n=12,A=[],B=[];for(let i=0;i<=n;i++){const s=i/n,bx=x0+(x1-x0)*s+Math.sin(t*1.2+seed+s*4)*5*s,by=y0+(y1-y0)*s,tw=Math.sin(s*13+seed)*w*.45*(1-s*.6);A.push([bx+tw,by]);B.push([bx-tw,by])}
 strand(c,B,w,w*.25,RT2);strand(c,A,w,w*.25,RT);
 for(let i=0;i<n;i++){if(Math.sin((i+.5)/n*13+seed)<0){strand(c,B.slice(i,i+2),w*(1-i/n*.75),w*(1-(i+1)/n*.75),RT2)}}
 c.beginPath();A.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.lineWidth=1.2;c.strokeStyle=RT3;c.stroke();
 const e=A[n],gx=grip?-1:1;taper(c,e,[e[0]+gx*14,e[1]+8],[e[0]+gx*26,e[1]-4],w*.3,1.5,RT,null);taper(c,e,[e[0]+gx*4,e[1]+14],[e[0]+gx*12,e[1]+6],w*.25,1.2,RT2,null);
 for(let i=3;i<n;i+=3)line(c,A[i][0],A[i][1],A[i][0]+(i%2?-18:18),A[i][1]+10,1.2,RT2)}
function machine(c,k,x,y,rot,sc,t){c.save();c.translate(x,y);c.rotate(rot);c.scale(sc,sc);
 if(k===0){poly(c,[[-62,0],[-62,-34],[-22,-36],[-16,-64],[24,-64],[28,-36],[64,-34],[64,0]],'#7a2a1c');poly(c,[[-62,-14],[64,-14],[64,0],[-62,0]],'#5a1e14');poly(c,[[-12,-60],[20,-60],[22,-40],[-14,-40]],'#2a3438');
  for(let j=0;j<5;j++)line(c,-66+j*8,-4,-66+j*8-18,14,2.4,'#5a5a5a');ell(c,-36,2,20,20,'#1c1c1e');ell(c,-36,2,9,9,'#555');ell(c,36,6,14,14,'#1c1c1e')}
 else if(k===1){poly(c,[[-50,0],[-50,-26],[-6,-30],[-2,-58],[34,-58],[38,-30],[56,-26],[56,0]],'#2f6a3a');poly(c,[[2,-54],[30,-54],[32,-34],[0,-34]],'#26363a');ell(c,-34,0,28,28,'#1c1c1e');ell(c,-34,0,13,13,'#6a6a6a');ell(c,40,6,14,14,'#1c1c1e');line(c,50,-26,70,-50,3,'#444')}
 else{poly(c,[[-40,0],[-44,-50],[-30,-80],[30,-80],[44,-50],[40,0]],'#8a8f94');for(let j=0;j<4;j++)line(c,-40,-14-j*16,40,-14-j*16,1.5,'#6a7075');poly(c,[[-34,-80],[0,-100],[34,-80]],'#6a7075')}
 c.restore()}
function slab(c,t,lift,W){const off=-lift,top=[],bot=[];for(let i=0;i<=26;i++){const u=i/26*2-1,x=u*W,hump=Math.sqrt(Math.max(0,1-u*u));top.push([x+(H(i)-.5)*8,off-(40+70*hump)+(H(i+9)-.5)*10]);bot.push([x*.96+(H(i+3)-.5)*8,off-4+(H(i+5)*22)*(1-Math.abs(u)*.4)])}
 poly(c,top.concat(bot.slice().reverse()),SOIL);
 // layered soil: darker topsoil, then subsoil, then clay, with ragged bands
 for(const [col,a,b] of[[SOIL2,.45,.72],[SOIL3,.62,.86],[CLAY,.78,1]]){const lo=[],hi=[];for(let i=0;i<=26;i++){const p=top[i],q=bot[i],jag=(H(i*3+a*9)-.5)*7;hi.push([p[0],p[1]+(q[1]-p[1])*a+jag]);lo.push([p[0],p[1]+(q[1]-p[1])*b+jag*.6])}poly(c,hi.concat(lo.reverse()),col)}
 // grass fringe hanging off the torn edge
 for(let i=1;i<26;i+=2){const q=bot[i];for(let j=0;j<3;j++)line(c,q[0]+j*3,q[1],q[0]+j*3+(H(i+j)-.5)*10,q[1]+10+H(i*j)*16,1.4,RT2)}
 return{top,bot}}
function body(c,t,lift,lash,gone=[0,0,0]){const W=215,off=-lift;
 // back roots/curtain first, then wrecks, slab, front roots
 for(let i=0;i<11;i++){const u=i/10*2-1,x0=u*W*.9,y0=off+6,x1=x0*1.15+(H(i)-.5)*26+(lift>60?30:0),y1=-2-H(i+2)*8;braid(c,t,x0,y0,x1,y1,9+H(i+4)*5,i*2.3,i%2)}
 if(!gone[2])machine(c,2,-130,off+58,-.12,1.15,t);if(!gone[1])machine(c,1,105,off+48,.5,1.2,t);if(!gone[0])machine(c,0,-10,off+70,-.25,1.15,t);
 const sl=slab(c,t,lift,W);
 // grass: gold-led, copper stems, blue-green accent; tall hunched wave, tallest right of centre, leaning over the humans
 const CL=[[0,GOLD,1,.9],[1,BLU,0,.85],[3,GOLD,1,1.05]];
 for(const [row,pal,kind,sc] of CL){const nc=9;for(let q=0;q<nc;q++){const u=(q+.5+row*.31)/nc*2-1,cx=u*W*.96,prof=.34+.66*Math.exp(-Math.pow((u-.3)/.55,2)),hb=(110+270*prof+H(q*3+row)*50)*sc;
   for(let i=0;i<4;i++){const x=cx+(H(i+q*7+row)-.5)*36,ui=Math.max(-1,Math.min(1,x/W)),hump=Math.sqrt(Math.max(0,1-ui*ui)),base=off-(40+70*hump)+8,h=hb*(.7+H(i+q+row)*.45),lean=30+prof*115+u*40+lash*40;culm(c,x,base,h,t,i+q*9+row*40,pal[(i+q)%pal.length],kind,lean)}}}
 // front root curtain: thick braids across the face, heavy near the middle, with machines pierced
 for(let i=0;i<12;i++){const u=i/11*2-1;if(Math.abs(u)<.62)continue;const x0=u*W*.8,y0=off-10,x1=x0*1.25+(lift>60?44:12),y1=-2;braid(c,t,x0,y0,x1,y1,13+H(i)*7,i*1.9+5,i%2)}
 for(const [x0,y0,x1,y1] of[[-40,off+20,20,off+78],[70,off+10,120,off+70],[-135,off+16,-80,off+72],[0,off+24,-30,off+86]])braid(c,t,x0,y0,x1,y1,10,x0,0);
 glow(c,60,off-250,200,'rgba(255,170,70,',.22)}
const TG3={sc:.5};
TG3.rest=(c,t)=>{ell(c,0,4,280,14,'rgba(30,20,10,.4)');AMP=1;LASH=0;body(c,t,88,0);
 for(let k=0;k<12;k++){const ph=(t*.3+k/12)%1;ell(c,-220+ph*440,-60-H(k)*300-ph*20,1.8,1.8,'rgba(255,214,120,'+(.7*Math.sin(ph*PI))+')')}};
TG3.key=(c,t,f,G)=>{const up=sm(f*2.2),lift=72+up*100,lash=sm((f-.35)*2.4);AMP=1+up*1.2;LASH=lash;ell(c,0,4,300,16,'rgba(30,20,10,.4)');ell(c,0,3,200*up+20,14,'#24170f');
 for(let k=0;k<18;k++){const ph=Math.min(1.2,f*1.5),vx=(H(k)-.5)*400,x=vx*ph,y=-(120+H(k+5)*180)*ph+260*ph*ph;if(y<2)poly(c,[[x-5,y+3],[x-2,y-5],[x+6,y-3],[x+6,y+4]],k%2?SOIL2:SOIL)}
 body(c,t,lift,lash);
 // fallen human and a line of patches erupting from them, thick spearing blades
 const hx=330,er=sm((f-.3)*2.4);
 for(let p=0;p<4;p++){const px=hx-30+p*86,pe=Math.max(0,Math.min(1,er*1.6-p*.28));for(let i=0;i<10;i++){const u=i/9*2-1,x=px+u*34,h=(110+H(i+p*3)*100)*pe,fw=(30+H(i+p)*40)*pe,sw=Math.sin(t*9+i+p)*3;c.beginPath();c.moveTo(x-6,2);c.quadraticCurveTo(x-8,-h*.55,x+fw+sw,-h);c.quadraticCurveTo(x+6,-h*.5,x+7,2);c.fillStyle=(i+p)%4===0?BLU[i%2]:GOLD[(i+p)%4];c.fill();c.beginPath();c.moveTo(x,0);c.quadraticCurveTo(x-2,-h*.55,x+fw*.9+sw,-h*.95);c.lineWidth=1.2;c.strokeStyle='rgba(255,240,180,.6)';c.stroke()}ell(c,px,3,40*pe+6,6,'#24170f')}
 c.save();c.translate(hx+10,-6);c.rotate(-1.45);c.scale(-1.2,1.2);G.DRAW.office(c,t*.5,1,0,0,{});c.restore();
 for(let k=0;k<3;k++){const r2=60+f*340+k*50;c.save();c.globalAlpha=.4*(1-f)/(k+1);c.beginPath();c.ellipse(0,0,r2*1.5,r2*.12,0,0,TAU);c.lineWidth=5;c.strokeStyle='#f0d070';c.stroke();c.restore()}
 for(let k=0;k<36;k++){const ph=(f*1.6+k/36)%1,x=-220+ph*600+H(k)*40,y=-40-H(k+3)*320;ell(c,x,y,2+H(k)*2,1.6,'rgba(255,214,120,'+(.8*Math.sin(ph*PI))+')')}};

TG3.throw=(c,t,f,G)=>{const up=sm(f*3),lift=88+up*50,lash=sm((f-.15)*3)*(1-sm((f-.7)*3)*.6);AMP=1+up;LASH=lash;
 const X0=[-10,105,-130],XI=[430,540,360],ph=[0,1,2].map(i=>Math.max(0,Math.min(1,f*1.7-.15-i*.22))),gone=ph.map(p=>p>0?1:0);
 ell(c,0,4,300,16,'rgba(30,20,10,.4)');ell(c,0,3,160*up+20,14,'#24170f');
 body(c,t,lift,lash,gone);
 const off=-lift;
 for(let i=0;i<3;i++){const p=ph[i];if(p<=0)continue;const x0=X0[i],y0=off+66,yi=-14,x=x0+(XI[i]-x0)*p,y=y0+(yi-y0)*p-230*4*p*(1-p),rot=(i%2?-1:1)*p*(p<1?5:5)+0.3;const land=p>=1;
  // torn roots and soil trailing behind
  if(!land){for(let k=0;k<6;k++){const q=Math.max(0,p-k*.05),tx=x0+(XI[i]-x0)*q,ty=y0+(yi-y0)*q-230*4*q*(1-q);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+tx)/2,(y+ty)/2+16,tx,ty+Math.sin(k*2+t*8)*8);c.lineWidth=7-k*.8;c.strokeStyle=k%2?RT:RT2;c.stroke();ell(c,tx+(H(k+i)-.5)*20,ty+10+H(k)*16,5-k*.5,4-k*.4,k%2?SOIL2:SOIL)}}
  c.save();c.translate(x,y);c.rotate(land?(i%2?.9:-.6):rot);machine(c,i===1?1:i===2?2:0,0,0,0,1.15,t);c.restore();
  if(land){for(let r=0;r<3;r++){const r2=20+(f*1.7-.15-i*.22-1)*260+r*28;if(r2>0){c.save();c.globalAlpha=Math.max(0,.5-r2/300);c.beginPath();c.ellipse(XI[i],0,r2*1.6,r2*.2,0,0,TAU);c.lineWidth=5;c.strokeStyle='#d9c9a0';c.stroke();c.restore()}}
   for(let k=0;k<12;k++){const a=Math.min(1,f*1.7-.15-i*.22-1+.001)*3,dx=(H(k+i)-.5)*160*a,dy=-(30+H(k)*90)*a+90*a*a;if(dy<2)poly(c,[[XI[i]+dx-4,dy+2],[XI[i]+dx,dy-5],[XI[i]+dx+5,dy+1]],k%2?SOIL2:SOIL3)}}}
 // two humans knocked off their feet at the first impact
 const kb=sm((ph[0]-.9)*10);if(kb>0){for(let h=0;h<2;h++){c.save();c.translate(XI[0]+60+h*55+kb*50,-4-kb*(40-h*10));c.rotate(-.9-kb*.6);c.scale(-1.1,1.1);G.DRAW[h?'builder':'office'](c,t*.5,1,0,0,{});c.restore()}}
 else{for(let h=0;h<2;h++){c.save();c.translate(XI[0]+60+h*55,-4);c.scale(-1.1,1.1);G.DRAW[h?'builder':'office'](c,t*.8,1,0,0,{});c.restore()}}
};
TG3.parts={body,machine,braid,strand,culm,slab};TG3.setAmp=(a,l)=>{AMP=a;LASH=l};return TG3})();

