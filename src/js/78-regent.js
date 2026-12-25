/*§§ =========================================================================
   78. The Regent (World 21 secret)    (src/js/78-regent.js)
   RHP/R21 art (the giant with root-bound hands), then the Regent game
   side: Huskling, Shadewalker, Redwing and Firstborn summons, regent
   hand slams, drawing hooks (rgBack/rgFront) and its card texts.
   ========================================================================= §§*/
const RHP=(()=>{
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

/* World 21 concept toolkit: shared scene + painting helpers */
const R21=(()=>{
const {PI,TAU,mix,dark,lite,ell,poly,line,glow}=RHP;
function RN(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const LV=(()=>{const v=[-.5,-.62,.6],m=Math.hypot(...v);return v.map(x=>x/m)})();
function lut(pal){const o=[];for(let i=0;i<32;i++){const t=i/31;o.push(t<.5?mix(pal[0],pal[1],t*2):mix(pal[1],pal[2],(t-.5)*2))}return o}
const BARK=lut(['#0e0907','#3a2819','#7a5a3c']);
const BARKD=lut(['#0e0806','#3a2117','#946444']);
const BONE=lut(['#4a4238','#a89c86','#efe6d2']);
function cr(pts,n){const out=[];for(let i=0;i<pts.length-1;i++){const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(pts.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;const f=j=>.5*(2*p1[j]+(-p0[j]+p2[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t3);out.push([f(0),f(1)])}}out.push(pts[pts.length-1]);return out}
/* shaded cylinder limb along a spline. o:{lut,n,strips,wf,moss,ridges,seed,hazeCol,haze} */
function limb(c,pts,w0,w1,o={}){
 const LU=o.lut||BARK,P=cr(pts,o.n||7),N=P.length,rnd=RN(o.seed||7);
 const NO=[];for(let i=0;i<N;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(N-1,i+1)];let tx=b[0]-a[0],ty=b[1]-a[1];const m=Math.hypot(tx,ty)||1;NO.push([-ty/m,tx/m])}
 const wd=i=>{const s=i/(N-1);let w=w0+(w1-w0)*s;if(o.wf)w*=o.wf(s);return Math.max(.5,w/2)};
 const ed=(f,i)=>[P[i][0]+NO[i][0]*f*wd(i),P[i][1]+NO[i][1]*f*wd(i)];
 const NS=o.strips||5;
 c.lineJoin='round';
 if(o.paper!==false){const sh=o.sh||[4,7];const L1=[],R1=[];for(let i=0;i<N;i++){L1.push(ed(-1,i));R1.push(ed(1,i))}c.beginPath();L1.forEach((p,i)=>i?c.lineTo(p[0]+sh[0],p[1]+sh[1]):c.moveTo(p[0]+sh[0],p[1]+sh[1]));R1.reverse().forEach(p=>c.lineTo(p[0]+sh[0],p[1]+sh[1]));c.closePath();c.fillStyle='rgba(0,0,0,.34)';c.fill()}
 for(let j=0;j<NS;j++){const fa=-1+2*j/NS,fb=-1+2*(j+1)/NS,fm=(fa+fb)/2,z=Math.sqrt(Math.max(0,1-fm*fm));
  for(let i=0;i<N-1;i++){const nx=NO[i][0]*fm,ny=NO[i][1]*fm;let I=nx*LV[0]+ny*LV[1]+z*LV[2];let t=cl(.12+.95*I,0,1);t=Math.round(t*5)/5;let col=LU[Math.round(t*31)];if(o.haze)col=mix(col,o.hazeCol||'#1a2a2a',o.haze);
   const a=ed(fa,i),b=ed(fa,i+1),d=ed(fb,i+1),e=ed(fb,i);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(d[0],d[1]);c.lineTo(e[0],e[1]);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=col;c.lineWidth=.9;c.stroke()}}
 if(o.paper!==false){c.beginPath();for(let i=0;i<N;i++){const p=ed(-1,i);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}for(let i=N-1;i>=0;i--){const p=ed(1,i);c.lineTo(p[0],p[1])}c.closePath();c.strokeStyle='rgba(10,6,4,.75)';c.lineWidth=1.8;c.stroke()}
 // ridges
 const nr=o.ridges==null?Math.min(14,Math.round((w0+w1)/14)):o.ridges;
 for(let k=0;k<nr;k++){const f=(rnd()*1.7-.85);let on=false;c.beginPath();let a0=0;for(let i=0;i<N;i++){const ph=Math.sin(i*.31+k*2.1)*.07;const p=ed(f+ph,i);if(rnd()<.045)on=!on;if(!on)c.lineTo(p[0],p[1]);else c.moveTo(p[0],p[1])}
  c.strokeStyle='rgba(8,5,4,'+(.18+rnd()*.22)+')';c.lineWidth=Math.max(1,(w0+w1)*.012);c.stroke()}
 // lit scratches
 for(let k=0;k<Math.round(nr*.6);k++){const f=(rnd()*1.2-.7);c.beginPath();let on=false;for(let i=0;i<N;i++){const p=ed(f+Math.sin(i*.27+k)*.05,i);if(rnd()<.06)on=!on;if(!on)c.lineTo(p[0],p[1]);else c.moveTo(p[0],p[1])}c.strokeStyle='rgba(235,205,150,'+(.07+rnd()*.07)+')';c.lineWidth=Math.max(1,(w0+w1)*.008);c.stroke()}
 if(o.moss){for(let i=0;i<N;i+=2){if(rnd()<o.moss){const up=NO[i][1]<0?1:-1;const f=up*(.45+rnd()*.5);const p=ed(f,i);const r=wd(i)*(.12+rnd()*.2);ell(c,p[0],p[1],r*1.6,r,rnd()<.5?'#3d6a36':'#2c5230',rnd()-.5);ell(c,p[0]-r*.3,p[1]-r*.3,r*.9,r*.5,'#7aa851',0)}}}
 return{P,NO,wd,ed,N}}
/* obovate leaf */
function lf(c,x,y,L,W,ang,col,vein){c.save();c.translate(x,y);c.rotate(ang);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(L*.3,-W*1.1,L*.85,-W*1.35,L,0);c.bezierCurveTo(L*.85,W*1.35,L*.3,W*1.1,0,0);c.fillStyle=col;c.fill();if(vein){c.beginPath();c.moveTo(L*.05,0);c.lineTo(L*.92,0);c.strokeStyle=vein;c.lineWidth=Math.max(.6,L*.035);c.stroke()}c.restore()}
const GREEN=['#16301f','#21442b','#2f5d36','#418043','#5a9a4e'];
const REDS=['#5e1612','#8a2418','#b8401f','#dc6a2e'];
/* one ketapang tier: a disc of leaves. o:{red,haze,hazeCol,seed,n,lean} */
function tier(c,cx,cy,rx,ry,o={}){const rnd=RN(o.seed||3),n=o.n||Math.round(Math.min(420,rx*rx/ (o.dens||90)));const red=o.red==null?.12:o.red;
 const hz=(col)=>o.haze?mix(col,o.hazeCol||'#1a2a2a',o.haze):col;
 // shade mass under the tier
 c.save();const g=c.createLinearGradient(0,cy-ry,0,cy+ry*1.6);g.addColorStop(0,hz('#2b5a35'));g.addColorStop(.55,hz('#17331f'));g.addColorStop(1,hz('#0b1610'));c.beginPath();c.ellipse(cx,cy+ry*.25,rx*.96,ry*1.05,0,0,TAU);c.fillStyle=g;c.fill();c.restore();
 c.save();c.globalAlpha=.34;c.beginPath();c.ellipse(cx+rx*.03,cy+ry*.35+ry*.25,rx*.96,ry*1.05,0,0,TAU);c.fillStyle='#000';c.fill();c.restore();
 // twigs
 c.lineCap='round';c.strokeStyle=hz('#1d1410');c.lineWidth=Math.max(1.5,rx*.012);for(let k=0;k<9;k++){const a=(k/9)*PI+.15;c.beginPath();c.moveTo(cx+(rnd()-.5)*rx*.2,cy+ry*.9);c.lineTo(cx+Math.cos(a+PI)*rx*.8*-1,cy+ry*.2+rnd()*ry*.3);c.stroke()}
 const L=[];for(let i=0;i<n;i++){const a=rnd()*TAU,d=Math.sqrt(rnd());const x=cx+Math.cos(a)*d*rx*.93,y=cy+Math.sin(a)*d*ry*.9;L.push([x,y,Math.atan2(y-cy,(x-cx)/rx*ry)+(rnd()-.5)*.9,rnd()])}
 L.sort((a,b)=>a[1]-b[1]);
 const sz=o.sz||Math.max(7,Math.min(rx*.1,30));
 for(const [x,y,an,r] of L){const top=cl(.5-(y-cy)/(ry*2),0,1);const isRed=r<red;let pal=isRed?REDS:GREEN;const lit=cl(top*.85+ (r*.35)+.0,0,.999);let col=pal[Math.floor(lit*pal.length)];
  // light from upper left
  col=hz(col);const ll=sz*(.8+r*.5);if(ll>7){c.save();c.globalAlpha=.28;lf(c,x+1.6,y+2.6,ll,ll*.32,an-.2*(1-top),'#000');c.restore()}lf(c,x,y,ll,ll*.32,an-.2*(1-top),col,hz(mix(col,'#000000',.35)))}
 // rim light on the top-left edge
 c.save();c.beginPath();c.ellipse(cx,cy,rx,ry,0,PI*1.02,PI*1.62);c.strokeStyle='rgba(190,230,150,.18)';c.lineWidth=Math.max(2,rx*.012);c.stroke();c.restore()}
/* moss continent with a few tiny forests and ruins on it */
function moss(c,x,y,rx,ry,seed,o={}){const rnd=RN(seed),N=30,pts=[];for(let i=0;i<N;i++){const a=i/N*TAU,r=1+(rnd()-.5)*.28;pts.push([x+Math.cos(a)*rx*r,y+Math.sin(a)*ry*r*(Math.sin(a)>0?.55:1)])}
 // hanging roots/soil beneath
 for(let k=0;k<7;k++){const px=x+(rnd()-.5)*rx*1.5;const py=y+ry*.35;c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px+(rnd()-.5)*20,py+ry*.5,px+(rnd()-.5)*30,py+ry*(.7+rnd()*.8));c.strokeStyle='#2a1c14';c.lineWidth=Math.max(2,rx*.025);c.stroke()}
 c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();const g=c.createLinearGradient(0,y-ry,0,y+ry*.7);g.addColorStop(0,o.hi||'#86b255');g.addColorStop(.5,'#4a7a3a');g.addColorStop(1,'#26402a');c.fillStyle=g;c.fill();
 c.strokeStyle='rgba(20,40,20,.6)';c.lineWidth=1.5;c.stroke();
 // ruins
 if(o.ruins!==false){const rb=Math.round(rx/22);for(let k=0;k<rb;k++){const bx=x+(rnd()-.5)*rx*1.2,bw=rx*(.04+rnd()*.05),bh=ry*(.5+rnd()*1.2);c.save();c.translate(bx,y-ry*.05);c.rotate((rnd()-.5)*.3);c.fillStyle=mix('#7e8a86',o.haze?'#1a2a2a':'#222',o.haze||0);c.fillRect(-bw/2,-bh,bw,bh);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(bw*.1,-bh,bw*.4,bh);c.restore()}}
 // trees
 const nt=Math.round(rx/10);for(let k=0;k<nt;k++){const tx=x+(rnd()-.5)*rx*1.5,ty=y+(rnd()-.2)*ry*.35,s=rx*(.03+rnd()*.05);c.fillStyle='#2a1c14';c.fillRect(tx-s*.08,ty-s*.9,s*.16,s*.9);ell(c,tx,ty-s*1.1,s*.9,s*.32,rnd()<.2?'#a3401f':'#2d6a3a');ell(c,tx-s*.2,ty-s*1.18,s*.6,s*.18,'#5a9a4e')}
 }
/* human fighter, feet at (x,y), faces -x. s = scale */
function human(c,x,y,s,o={}){c.save();c.translate(x,y);c.scale(-s,s);const sk=o.skin||'#e3b894',cl1=o.cloth||'#6b7a4a',pk=o.pack||'#4a3f2c',hel=o.helm||'#556645';
 c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(0,1,18,4,0,0,TAU);c.fill();
 // legs
 poly(c,[[-8,-30],[-1,-30],[-2,0],[-9,0]],'#2b2a2e');poly(c,[[1,-30],[8,-30],[9,0],[2,0]],'#1f1e22');c.fillStyle='#17140f';c.fillRect(-11,-4,10,4);c.fillRect(1,-4,11,4);
 // pack
 c.fillStyle=pk;c.beginPath();c.roundRect(-18,-58,11,32,3);c.fill();
 // torso
 c.fillStyle=cl1;c.beginPath();c.roundRect(-11,-62,24,36,6);c.fill();c.fillStyle='rgba(0,0,0,.22)';c.fillRect(2,-62,11,36);
 // patches
 c.fillStyle=o.patch||'#c4572a';c.fillRect(-6,-52,7,6);c.fillStyle='#d9c47a';c.fillRect(4,-42,5,5);c.fillStyle='#2a2a2a';c.fillRect(-9,-34,22,4);
 // head
 ell(c,2,-72,8.5,9,sk);c.fillStyle=hel;c.beginPath();c.ellipse(2,-76,10.5,8,0,PI,TAU);c.fill();c.fillRect(-8.5,-77,21,3);ell(c,6,-71,1.4,1.6,'#222');
 if(o.scarf){poly(c,[[-6,-63],[10,-63],[8,-58],[-5,-58]],o.scarf)}
 // arm + rifle
 c.fillStyle=cl1;c.beginPath();c.roundRect(5,-58,16,7,3);c.fill();ell(c,22,-54,3.4,3.4,sk);
 if(o.shield){c.fillStyle='#7d8790';c.beginPath();c.roundRect(14,-72,13,50,5);c.fill();c.fillStyle='#c9d0d6';c.fillRect(16,-70,3,46)}
 else{c.fillStyle='#232323';c.fillRect(8,-57,34,4);c.fillStyle='#5a3a22';c.fillRect(4,-58,12,5);c.fillRect(38,-58,5,3)}
 if(o.big){}
 c.restore()}
return{RN,cl,limb,lf,tier,moss,human,cr,BARK,BARKD,BONE,lut,GREEN,REDS}})();
/* paper-cut layered ridge: peak (px,py), slope, ragged. fills to y=bottom */
R21.strata=function(c,o){const rnd=R21.RN(o.seed||1);const pts=[];for(let x=-60;x<=1460;x+=18){const d=Math.abs(x-o.px);let y=o.py+Math.pow(d,o.pow||1)*o.slope*(o.pow?1/Math.pow(100,(o.pow-1)):1)+Math.sin(x*.021+o.seed)*o.rag+Math.sin(x*.057+o.seed*2)*o.rag*.45+(rnd()-.5)*o.rag*.5;pts.push([x,y])}
 const path=(dx,dy)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0]+dx,p[1]+dy):c.moveTo(p[0]+dx,p[1]+dy));c.lineTo(1460+dx,o.bottom);c.lineTo(-60+dx,o.bottom);c.closePath()};
 path(4,9);c.fillStyle='rgba(0,0,0,.42)';c.fill();
 path(0,0);const g=c.createLinearGradient(0,o.py,0,o.bottom);g.addColorStop(0,o.top);g.addColorStop(1,o.bot);c.fillStyle=g;c.fill();
 // bark streaks following the slope
 c.save();path(0,0);c.clip();for(let k=0;k<o.streaks;k++){const i=Math.floor(rnd()*(pts.length-1)),p=pts[i];const L=40+rnd()*160;const sx=(p[0]-o.px)*.06;c.strokeStyle='rgba(8,5,4,'+(.15+rnd()*.25)+')';c.lineWidth=1.5+rnd()*3;c.beginPath();c.moveTo(p[0],p[1]+4);c.quadraticCurveTo(p[0]+sx*L*.5,p[1]+L*.5,p[0]+sx*L,p[1]+L);c.stroke();
  if(rnd()<.5){c.strokeStyle='rgba(230,190,140,'+(.06+rnd()*.08)+')';c.lineWidth=1.2;c.beginPath();c.moveTo(p[0]-3,p[1]+6);c.quadraticCurveTo(p[0]+sx*L*.5-3,p[1]+L*.5,p[0]+sx*L-3,p[1]+L*.9);c.stroke()}}c.restore();
 // lit cut edge
 c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.strokeStyle=o.edge||'rgba(215,165,115,.35)';c.lineWidth=2.5;c.stroke();
 return pts}

const TD=(()=>{const {PI,TAU,mix,ell,poly,glow}=RHP;const {RN,cl,cr,lf}=R21;
const TC=R21.BARKD;
/* rope of twisting strands along a centerline. o:{k,pitch,fat,unravel,seed,lut,haze} */
function rope(c,pts,r0,r1,o={}){const P=cr(pts,o.n||Math.max(9,Math.round(r0/2.2))),N=P.length,K=o.k||5,rnd=RN(o.seed||1),LU=o.lut||TC;
 const NO=[],S=[0];for(let i=0;i<N;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(N-1,i+1)];let tx=b[0]-a[0],ty=b[1]-a[1];const m=Math.hypot(tx,ty)||1;NO.push([-ty/m,tx/m]);if(i)S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]))}
 const L=S[N-1],pitch=o.pitch||Math.max(40,(r0+r1)*3.4),un=o.unravel==null?.8:o.unravel;
 const rad=i=>{const s=i/(N-1);let r=r0+(r1-r0)*s;if(o.rf)r=r0*o.rf(s);if(s>un){const u=(s-un)/(1-un);r*=1+u*u*(o.flare||1.8)}return r};
 const ph0=[];for(let k=0;k<K;k++)ph0.push(TAU*k/K+rnd()*.4);
 const ph=(k,i)=>ph0[k]+TAU*S[i]/pitch*(1+(o.tw||0)*Math.sin(S[i]*.01));
 const sw=i=>{const s=i/(N-1);return Math.max(1.6,rad(i)*(o.fat||1.05)*2/Math.sqrt(K)*(s>un?1-.7*((s-un)/(1-un)):1)*.62)};
 const pos=(k,i)=>{const p=ph(k,i),r=rad(i)*(1-(o.fat||1.05)*.0),s=Math.sin(p);return[P[i][0]+NO[i][0]*r*s*.78,P[i][1]+NO[i][1]*r*s*.78,Math.cos(p),s*NO[i][0],s*NO[i][1]]};
 // paper drop shadow of the whole rope
 c.save();c.globalAlpha=.3;c.strokeStyle='#000';c.lineCap='round';c.lineJoin='round';c.lineWidth=Math.max(2,rad(Math.floor(N/2))*1.7);c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0]+3,p[1]+6):c.moveTo(p[0]+3,p[1]+6));c.stroke();c.restore();
 c.lineCap='butt';
 for(let i=0;i<N-1;i++){const it=[];for(let k=0;k<K;k++)it.push([pos(k,i),pos(k,i+1),k]);it.sort((a,b)=>a[0][2]-b[0][2]);
  for(const [a,b,k] of it){const w=sw(i);const z=(a[2]+b[2])/2;const lit=-(a[3]*.5+a[4]*.62);let t=cl(.12+.38*(z*.5+.5)+.34*lit*Math.abs(Math.sin(1))+.1*((k*37)%5)/5,0,1);let col=LU[Math.round(t*31)];if(o.haze)col=mix(col,o.hazeCol||'#1a2a2a',o.haze);
   if(k%4===1)col=mix(col,'#8a2a1c',.1);c.lineCap='round';c.strokeStyle=mix(col,'#0a0605',.5);c.lineWidth=w+1.3;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();
   const dx=b[0]-a[0],dy=b[1]-a[1];c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();
   if(w>4){c.strokeStyle='rgba(240,205,150,'+(.12+.2*(z*.5+.5))+')';c.lineWidth=w*.22;c.beginPath();c.moveTo(a[0]-w*.18,a[1]-w*.22);c.lineTo(b[0]-w*.18,b[1]-w*.22);c.stroke()}}}
 // unravelled tips: each strand ends in a thin curling tendril
 if(o.tips!==false){const e=N-1;for(let k=0;k<K;k++){const a=pos(k,e),b=pos(k,e-1);let hx=a[0]-b[0],hy=a[1]-b[1];const m=Math.hypot(hx,hy)||1;hx/=m;hy/=m;const len=(r1+4)*(2.5+rnd()*2.5),curl=(rnd()-.5)*3.4;let x=a[0],y=a[1],ang=Math.atan2(hy,hx);c.beginPath();c.moveTo(x,y);const st=10;for(let j=1;j<=st;j++){ang+=curl/st*(1+j*.18);x+=Math.cos(ang)*len/st;y+=Math.sin(ang)*len/st;c.lineTo(x,y)}c.lineCap='round';c.strokeStyle=mix(LU[10],'#0a0605',.3);c.lineWidth=Math.max(1.2,sw(e)*.55);c.stroke();
    if(rnd()<.45)lf(c,x,y,Math.max(5,r1*1.6),Math.max(2,r1*.5),ang,rnd()<.6?'#b8401f':'#3f7a44')}}
 return{P,NO,N}}

/* An arm grown out of the body: a bark limb that flares into a burl on the shoulder, roots fanning over the trunk, and strands of different thickness (some splitting and fraying) running along it into the wrist. */
function arm(c,pts,W,S,o={}){const rnd=RN(o.seed||3),P=cr(pts,10),N=P.length;const hz={haze:o.haze,hazeCol:o.hazeCol};
 const NO=[];for(let i=0;i<N;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(N-1,i+1)];let tx=b[0]-a[0],ty=b[1]-a[1];const m=Math.hypot(tx,ty)||1;NO.push([-ty/m,tx/m])}
 const at=(u,off)=>{const i=Math.min(N-1,Math.max(0,Math.round(u*(N-1))));return[P[i][0]+NO[i][0]*off,P[i][1]+NO[i][1]*off]};
 const dir0=[P[0][0]-P[Math.min(N-1,6)][0],P[0][1]-P[Math.min(N-1,6)][1]],dm=Math.hypot(dir0[0],dir0[1])||1;const bx=dir0[0]/dm,by=dir0[1]/dm,base=Math.atan2(by,bx);
 // roots fanning across the shoulder, thin and tapering, merging into the arm
 const nf=6;for(let k=0;k<nf;k++){const a=base+(k/(nf-1)-.5)*1.9+(rnd()-.5)*.25,len=W*(1.1+rnd()*1.1);const p0=P[Math.min(N-1,4)],p1=[P[0][0]+Math.cos(a)*len*.5+Math.cos(base)*W*.2,P[0][1]+Math.sin(a)*len*.5+Math.sin(base)*W*.2+len*.1],p2=[P[0][0]+Math.cos(a)*len,P[0][1]+Math.sin(a)*len+len*.4+rnd()*10];
  R21.limb(c,[p0,P[0],p1,p2],W*(.34+rnd()*.14),3+rnd()*3,{lut:R21.BARKD,ridges:2,seed:k+o.seed*3,strips:4,...hz})}
 // the arm itself, bark texture, flared at the shoulder
 R21.limb(c,pts,W*1.05,S*.36,{lut:R21.BARKD,ridges:Math.round(W/7),seed:(o.seed||3)+5,strips:6,wf:s=>1+.55*Math.pow(Math.max(0,1-s*3.5),2)+.06*Math.sin(s*13),moss:.05,...hz});
 // shoulder burl hides the join
 const g=c.createRadialGradient(P[0][0]-W*.15,P[0][1]-W*.2,W*.05,P[0][0],P[0][1],W*.8);g.addColorStop(0,'#4a3626');g.addColorStop(.7,'#2a1d15');g.addColorStop(1,'rgba(14,10,8,0)');ell(c,P[0][0],P[0][1],W*.62,W*.5,g,base);
 // strands of unequal thickness, some splitting and fraying
 const ns=8;for(let k=0;k<ns;k++){const off=(k/(ns-1)-.5)*W*.85*(.6+rnd()*.5),r=W*(.035+rnd()*.075),u0=rnd()*.15,sp=[];for(let j=0;j<=8;j++){const u=u0+(1-u0)*j/8;const taper=1-.55*u;const ofs=off*taper+Math.sin(u*7+k)*W*.05;const p=at(u,ofs);sp.push(p)}
  rope(c,sp,r,r*.55,{k:3+Math.floor(rnd()*3),pitch:r*5+20,seed:k+o.seed*7,tips:false,unravel:1.4,fat:.8,...hz});
  if(rnd()<.55){const u1=.25+rnd()*.3,u2=u1+.2+rnd()*.2;const sa=[at(u1,off*(1-.55*u1)),at((u1+u2)/2,off*(1-.55*u1)+W*(rnd()<.5?.2:-.2)),at(u2,off*(1-.55*u2))];rope(c,sa,r*.55,r*.35,{k:3,pitch:r*4+10,seed:k+30,tips:false,unravel:1.4,fat:.8,...hz})}}
 // frayed ends near the wrist
 for(let k=0;k<5;k++){const u=.7+rnd()*.2,p=at(u,(rnd()-.5)*W*.2),q=at(Math.min(1,u+.08),(rnd()-.5)*W*.5+W*.05);c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo(q[0]+(rnd()-.5)*20,q[1]-8,q[0]+(rnd()-.5)*40,q[1]+rnd()*14);c.strokeStyle='#1a0e0a';c.lineWidth=1.6+rnd()*1.6;c.stroke()}}
/* finger centerline */
function fpath(x,y,head,len,curl,n=6){const P=[[x,y]];let h=head;for(let i=1;i<=n;i++){h+=curl*(i/n)*(1/n)*2.2;x+=Math.cos(h)*len/n;y+=Math.sin(h)*len/n;P.push([x,y])}return P}
/* tendril hand. (x,y)=wrist, ang=pointing direction, S=size (palm-to-tip about S). pose: 'open','claw','slam','reach','cup' */
function hand(c,x,y,ang,S,o={}){const pose=o.pose||'open',seed=o.seed||5,rnd=RN(seed);const fl=o.flip?-1:1;
 // wrist+palm rope
 const px=x+Math.cos(ang)*S*.52,py=y+Math.sin(ang)*S*.52;
 const sp={open:[-.78,-.4,-.05,.3,.62],claw:[-.7,-.36,-.04,.28,.56],slam:[-.95,-.46,-.02,.42,.9],reach:[-.5,-.24,-.02,.2,.42],cup:[-.8,-.42,-.06,.34,.7]}[pose];
 const ln=[.82,1.0,1.08,.98,.78],cu={open:[.5,.3,.2,.3,.4],claw:[1.3,1.5,1.4,1.5,1.3],slam:[.3,.2,.1,.2,.4],reach:[.15,.1,0,.1,.2],cup:[1.1,1.0,.9,1.0,1.1]}[pose];
 const fingers=[];
 for(let k=0;k<5;k++){const h=ang+sp[k]*fl,thumb=k===4;const off=(k-2)*S*.075*fl;const nx=-Math.sin(ang)*off,ny=Math.cos(ang)*off;const sx=px+nx+Math.cos(ang)*(thumb?-S*.12:0),sy=py+ny+Math.sin(ang)*(thumb?-S*.12:0);
  fingers.push({P:fpath(sx,sy,h,S*ln[k]*(thumb?.8:1),cu[k]*fl*(1+(rnd()-.5)*.3),6),r0:S*(thumb?.082:.07),r1:S*(thumb?.04:.032),k})}
 // draw order: back fingers first (thumb and far finger), then palm, then near fingers
 const order=[4,0,1,3,2];
 const palm=()=>{R21.limb(c,[[x,y],[px,py]],S*.34,S*.3,{lut:R21.BARKD,ridges:0,haze:o.haze,hazeCol:o.hazeCol});rope(c,[[x,y],[x+(px-x)*.5,y+(py-y)*.5],[px,py]],S*.2,S*.165,{k:13,pitch:S*1.3,seed:seed+1,tips:false,unravel:1.2,haze:o.haze,hazeCol:o.hazeCol})};
 // upper arm rope behind the hand
 if(o.arm){arm(c,o.arm,o.armW,S,{seed,haze:o.haze,hazeCol:o.hazeCol})}
 for(const k of order.slice(0,2)){const f=fingers[k];rope(c,f.P,f.r0,f.r1,{k:5,seed:seed+10+k,pitch:S*.3,unravel:.78,haze:o.haze,hazeCol:o.hazeCol})}
 palm();
 for(const k of order.slice(2)){const f=fingers[k];rope(c,f.P,f.r0,f.r1,{k:5,seed:seed+10+k,pitch:S*.3,unravel:.78,haze:o.haze,hazeCol:o.hazeCol})}
 return{palm:[px,py],fingers}}
return{rope,hand,fpath,arm}})();

/* The Regent v2: a ruler-like upper body (raised shoulders, chest, hunched neck, waist into roots). One system of bark cores with long smooth strands; ketapang tiers grow out of the shoulders; halo of dead branches is a broken ring behind the head. */
const RG2=(()=>{const {PI,TAU,mix,ell,poly,glow}=RHP;const {RN,cl,cr,lf,limb,tier}=R21;
const BONE=R21.BONE,CORE=R21.lut(['#090504','#25140d','#5e3e2a']),BK=R21.lut(['#0e0806','#34201a','#80583a']),MID=R21.lut(['#120a07','#42291c','#7a553a']),DARK=R21.lut(['#050302','#0c0705','#1a0f0a']);
function dense(pts){const P=cr(pts,10),S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return{P,S,L:S[S.length-1]}}
function at(D,u){const t=u*D.L;let i=1;while(i<D.P.length-1&&D.S[i]<t)i++;const a=D.P[i-1],b=D.P[i],f=(t-D.S[i-1])/Math.max(1e-6,D.S[i]-D.S[i-1]);const dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1;return{x:a[0]+dx*f,y:a[1]+dy*f,nx:-dy/m,ny:dx/m}}
const POSE={open:{sp:[-.6,-.3,-.02,.26,.62],ln:[.8,1.0,1.08,.98,.7],cu:[.4,.3,.2,.3,.4]},cup:{sp:[-.8,-.42,-.06,.34,.7],ln:[.8,1.0,1.08,.98,.7],cu:[1.1,1.0,.9,1.0,1.1]},claw:{sp:[-.6,-.3,-.02,.26,.5],ln:[.8,1.0,1.08,.98,.7],cu:[1.3,1.5,1.4,1.5,1.3]},rest:{sp:[-.5,-.25,-.02,.24,.5],ln:[.8,.98,1.06,.96,.7],cu:[.25,.2,.18,.2,.3]}};
function fingerPaths(h){const P=POSE[h.pose],fl=h.flip?-1:1,px=h.x+Math.cos(h.ang)*h.S*.46,py=h.y+Math.sin(h.ang)*h.S*.46,out=[];const fy=h.flat||1;
 for(let k=0;k<5;k++){const hd=h.ang+P.sp[k]*fl,thumb=k===4,off=(k-2)*h.S*.075*(h.spread||1)*fl,sx=px-Math.sin(h.ang)*off,sy=py+Math.cos(h.ang)*off,len=h.S*P.ln[k]*(thumb?.8:1),cu=P.cu[k]*fl;const pts=[[sx,sy]];let x=sx,y=sy,a=hd;for(let i=1;i<=6;i++){a+=cu*(i/6)*(1/6)*2.2;x+=Math.cos(a)*len/6;y+=Math.sin(a)*len/6;pts.push([x,y])}out.push(pts)}
 if(fy!==1){for(const F of out)for(const p of F)p[1]=h.y+(p[1]-h.y)*fy;return{fingers:out,palm:[px,h.y+(py-h.y)*fy]}}
 return{fingers:out,palm:[px,py]}}
function strand(c,pts,w0,w1,seed,wf,hz,lut){c.save();c.globalAlpha=.55;R21.limb(c,pts,w0+4,Math.max(1,w1+2),{lut:DARK,ridges:0,strips:2,paper:false,seed,wf,...hz,n:6});c.restore();R21.limb(c,pts,w0,w1,{lut:lut||BK,ridges:1,strips:4,paper:false,seed,wf,...hz,n:6})}
/* a bundle: fused bark core and long strands crossing over it, carrying on into the fingers */
function bundle(c,o){const rnd=RN(o.seed||1),D=dense(o.axis),hz={haze:o.haze,hazeCol:o.hazeCol};
 const wf=o.wf||(s=>1);
 R21.limb(c,o.axis,o.w0,o.w1,{lut:CORE,paper:false,ridges:Math.round(o.w0/6),seed:o.seed,strips:6,wf,...hz});
 const ns=o.n||12,FP=o.hand?fingerPaths(o.hand):null;
 if(FP){const h=o.hand;R21.limb(c,[[h.x,h.y],[(h.x+FP.palm[0])/2,(h.y+FP.palm[1])/2],FP.palm],h.palmW||o.w1*1.1,(h.palmW||o.w1*1.1)*.9,{lut:MID,paper:false,ridges:3,seed:o.seed+2,strips:5,...hz});
  FP.fingers.forEach((F,k)=>{const fw=h.fw?h.fw*(k===4?1.1:1):(k===4?30:27)*Math.sqrt(h.S/230);R21.limb(c,F,fw,Math.max(6,fw*.3),{lut:MID,paper:false,ridges:2,seed:o.seed+k,strips:4,wf:s=>1+.22*Math.max(0,Math.sin(s*PI*2.4)),...hz})})}
 const order=[];for(let j=0;j<ns;j++)order.push(j);order.sort((a,b)=>Math.cos(a*1.7+o.seed)-Math.cos(b*1.7+o.seed));
 for(const j of order){const q=(j/(ns-1))*2-1,ph=rnd()*TAU,turns=o.turns||1.4;const w0=(4+Math.pow(rnd(),1.8)*28)*(o.sc||1);const pts=[];const m=Math.max(8,Math.round(D.L/60));
  for(let i=0;i<=m;i++){const u=i/m,a=at(D,u),W=(o.w0+(o.w1-o.w0)*u)*wf(u)*.42*(1-.12*u),off=W*Math.cos(ph+turns*TAU*u)*(.35+.65*Math.abs(q))*Math.sign(q||1);pts.push([a.x+a.nx*off,a.y+a.ny*off])}
  let sp=1;if(FP){const f=Math.min(4,Math.floor((j/ns)*5)),F=FP.fingers[f];const last=pts[pts.length-1];pts.push([(last[0]+F[0][0])/2,(last[1]+F[0][1])/2]);const f0=Math.ceil(f*ns/5),f1=Math.ceil((f+1)*ns/5),cnt=Math.max(1,f1-f0),mi=j-f0;for(let i=0;i<F.length;i++){const A=F[Math.max(0,i-1)],B=F[Math.min(F.length-1,i+1)];let dx=B[0]-A[0],dy=B[1]-A[1];const mm=Math.hypot(dx,dy)||1;const o2=(mi-(cnt-1)/2)*5*(1-.7*i/F.length);pts.push([F[i][0]-dy/mm*o2,F[i][1]+dx/mm*o2])}sp=.62}
  strand(c,pts,w0,Math.max(.7,w0*.05),j+o.seed*9,s=>(s<sp?1-.12*s/sp:.84*(1-.6*(s-sp)/(1-sp)))*(s>.78?Math.max(.05,1-(s-.78)/.22*.95):1),hz)}
 if(FP&&o.hand.knuckles){const h=o.hand;FP.fingers.forEach((F,k)=>{const p=F[0];const g=c.createRadialGradient(p[0]-4,p[1]-4,1,p[0],p[1],(h.kn||13));g.addColorStop(0,'#946444');g.addColorStop(1,'#2a170f');const kr=(h.kn||13);ell(c,p[0],p[1],kr,kr*.8,g,0);for(const u of [.33,.66]){const i=Math.round(u*(F.length-1));const jr=(h.kn||13)*.65;ell(c,F[i][0],F[i][1],jr,jr*.82,'#3a2117',0);ell(c,F[i][0]-2,F[i][1]-2,jr*.6,jr*.42,'#7a5236',0)}})}
 return FP}
function halo(c,cx,cy,R,seed,hz,o={}){const rnd=RN(seed);
 if(o.glow){glow(c,cx,cy,R*2.3,'rgba(170,255,140,',.4)}
 const roots=[[560,330],[620,300],[700,300],[780,300],[850,320]];
 const arcs=[[-3.15,-2.1],[-1.95,-.95],[-.8,.15],[.4,1.0],[2.05,3.0]];
 const lines=[];
 arcs.forEach(([a0,a1],k)=>{const p=[];const n=8;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;const r=R*(1+(rnd()-.5)*.07);p.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r*.96])}
  limb(c,p,36-k*1.5,12,{lut:BONE,ridges:9,seed:seed+k,strips:5,...hz});
  lines.push(p);
  const e=p[p.length-1],q2=p[p.length-2];const ang=Math.atan2(e[1]-q2[1],e[0]-q2[0]);for(let j=0;j<4;j++){const aa=ang+(j-1.5)*.55;c.beginPath();c.moveTo(e[0],e[1]);c.lineTo(e[0]+Math.cos(aa)*(14+rnd()*22),e[1]+Math.sin(aa)*(14+rnd()*22));c.strokeStyle=BONE[22];c.lineWidth=4.4-j*.8;c.lineCap='round';c.stroke()}
  const m=p[4];c.beginPath();c.moveTo(m[0],m[1]);c.quadraticCurveTo(m[0]+Math.cos(a0+.3)*44,m[1]+Math.sin(a0+.3)*44,m[0]+Math.cos(a0+.2)*80+(rnd()-.5)*20,m[1]+Math.sin(a0+.2)*80);c.strokeStyle=BONE[18];c.lineWidth=3.4;c.stroke()});
 for(const [i,rp] of roots.entries()){const a=arcs[i][0]+(arcs[i][1]-arcs[i][0])*.4;const tp=[cx+Math.cos(a)*R,cy+Math.sin(a)*R];limb(c,[[rp[0],rp[1]+40],[(rp[0]+tp[0])/2+(rnd()-.5)*30,(rp[1]+tp[1])/2],tp],30,13,{lut:BONE,ridges:4,seed:seed+9+i,strips:4,...hz})}
 // awakened: light in the cracks, moon green
 if(o.glow){c.save();c.globalCompositeOperation='lighter';for(const p of lines){c.beginPath();let x=p[0][0],y=p[0][1];c.moveTo(x,y);for(let i=1;i<p.length;i++){const jx=(rnd()-.5)*8,jy=(rnd()-.5)*8;c.lineTo(p[i][0]+jx,p[i][1]+jy)}c.strokeStyle='rgba(120,255,110,.55)';c.lineWidth=7;c.stroke();c.strokeStyle='rgba(235,255,200,.95)';c.lineWidth=2.2;c.stroke();for(let i=1;i<p.length;i+=2)glow(c,p[i][0],p[i][1],26,'rgba(170,255,140,',.55)}c.restore()}}
function shoulderTier(c,x,y,rx,seed,hz){ // a ketapang tier grown out of the shoulder strands
 for(let k=0;k<3;k++){const bx=x+(k-1)*rx*.35;strand(c,[[bx+(k-1)*30,y+70],[bx+(k-1)*10,y+34],[bx,y+6]],18-k*2,1.2,seed+k,s=>1,hz)}
 tier(c,x,y,rx,rx*.27,{seed,n:Math.round(rx*3.4),red:.2,sz:Math.max(12,rx*.13),haze:.08,hazeCol:'#1a2a2a'})}

const SH={L:[494,276],R:[925,282]};
const ROOT={L:[[648,672],[652,560],[640,480],[590,408],[528,330]],R:[[752,672],[748,560],[760,480],[812,408],[876,332]]};
const HZ={haze:.06,hazeCol:'#1a2a2a'};
/* two-bone reach: root strands up to the shoulder, then upper arm and forearm to a wrist target. Useful for animating the arms. */
function armAxis(side,wx,wy,bendDir){const S=SH[side],L1=190,L2=215;let dx=wx-S[0],dy=wy-S[1],d=Math.hypot(dx,dy);d=Math.min(d,L1+L2-2);const a=Math.atan2(dy,dx),cs=(L1*L1+d*d-L2*L2)/(2*L1*d),h=Math.acos(Math.max(-1,Math.min(1,cs)));const bd=bendDir||(side==='L'?-1:1);const ea=a+bd*h;const E=[S[0]+Math.cos(ea)*L1,S[1]+Math.sin(ea)*L1];return ROOT[side].concat([S,E,[wx,wy]])}
const parts={
 /* layer 1 (behind everything): the dead halo, a broken ring grown out of the back. o.glow = awakened */
 halo(c,o={}){halo(c,690,185,150,3,HZ,o)},
 /* layer 2: waist, roots, chest, hunched neck and the head crown. */
 body(c,o={}){const hz=HZ;
  {const Q=[[615,676],[640,540],[655,500],[600,440],[520,390],[455,336],[450,282],[500,246],[585,252],[635,236],[640,196],[700,176],[742,206],[760,240],[830,252],[905,238],[960,272],[962,330],[900,386],[800,440],[742,500],[760,540],[790,676]].map(q=>[700+(q[0]-700)*.86,430+(q[1]-430)*.9]);const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];c.beginPath();let s0=m(Q[Q.length-1],Q[0]);c.moveTo(s0[0],s0[1]);for(let i=0;i<Q.length;i++){const e=m(Q[i],Q[(i+1)%Q.length]);c.quadraticCurveTo(Q[i][0],Q[i][1],e[0],e[1])}c.closePath();c.fillStyle='#0b0605';c.fill()}
  for(const sd of [-1,1])for(let k=0;k<3;k++)bundle(c,{axis:[[700+sd*(30+k*18),520+k*10],[700+sd*(90+k*40),600],[700+sd*(180+k*80),662]],w0:70-k*12,w1:14,seed:50+k+sd*5,n:5,sc:.7,turns:1,...hz});
  bundle(c,{axis:[[700,672],[700,560],[698,470],[694,380],[690,300]],w0:150,w1:330,seed:35,n:14,turns:1.2,wf:s=>1-.28*Math.exp(-Math.pow((s-.22)/.14,2)),...hz});
  bundle(c,{axis:[[700,430],[690,340],[672,262],[646,208],[612,172]],w0:180,w1:50,seed:36,n:10,turns:1,...hz});
  for(let k=0;k<7;k++){const a=-PI*.9+k*.32;const p=[[618+k*3,176],[618+Math.cos(a)*26,170+Math.sin(a)*30],[618+Math.cos(a)*54,166+Math.sin(a)*70]];strand(c,p,13-k%3*3,2.6,60+k,s=>1,hz)}
  tier(c,598,118,52,12,{seed:21,n:90,red:.25,sz:12,haze:.08,hazeCol:'#1a2a2a'})},
 /* layer 3 and 4: the arms, one bundle each from the roots to the fingertips. o.axis = control points (use armAxis), o.hand = {x,y,ang,S,pose:'open|cup|rest|claw',flip,flat,spread,fw,kn,palmW,knuckles} */
 armL(c,o){return bundle(c,{axis:o.axis,w0:120,w1:42,seed:41,n:14,turns:1.7,hand:o.hand,wf:s=>1+.4*Math.exp(-Math.pow((s-.4)/.12,2)),...HZ})},
 armR(c,o){return bundle(c,{axis:o.axis,w0:120,w1:44,seed:42,n:14,turns:1.7,hand:o.hand,wf:s=>1+.4*Math.exp(-Math.pow((s-.4)/.12,2)),...HZ})},
 /* layer 5 (front): ketapang tiers on the shoulders, grown from the strands */
 tiers(c,o={}){shoulderTier(c,492,276,104,7,HZ);shoulderTier(c,934,262,104,8,HZ);shoulderTier(c,800,246,58,10,HZ)}};
const POSES={
 /* awakened: left hand cups the moon, right hand raised in a claw over the lane */
 awake:{L:{axis:[[648,672],[652,560],[640,480],[590,408],[528,330],[494,276],[480,252],[468,236]],hand:{x:468,y:236,ang:-2.5,S:215,pose:'cup',flip:true,knuckles:true}},
        R:{axis:[[752,672],[748,560],[760,480],[812,408],[876,332],[925,282],[992,288],[1046,326],[1062,392]],hand:{x:1062,y:396,ang:1.42,S:270,pose:'claw',flip:false,knuckles:true,kn:15}}},
 /* dormant: still, hands sunk, the right resting on the lane */
 dormant:{L:{axis:[[648,672],[652,560],[640,480],[590,408],[528,330],[494,276],[470,380],[466,490],[474,585]],hand:{x:474,y:585,ang:1.5,S:190,pose:'rest',flip:true,knuckles:true,kn:15}},
        R:{axis:[[752,672],[748,560],[760,480],[812,408],[876,332],[925,282],[990,330],[1024,430],[1034,520],[1030,585]],hand:{x:1030,y:585,ang:1.52,S:190,pose:'rest',flip:false,knuckles:true,kn:15}}}};
function figure(c,state){const P=POSES[state==='dormant'?'dormant':'awake'],aw=state!=='dormant';
 parts.halo(c,{glow:aw});parts.body(c);parts.armL(c,P.L);parts.armR(c,P.R);parts.tiers(c);return P}
/* Firstborn in the same system, upright and human-like */
function firstborn(c,x,y,s,t=0){c.save();c.translate(x,y);c.scale(s,s);const hz={haze:.06,hazeCol:'#1a2a2a'};
 const B=(axis,w0,w1,seed,n,hand,wf)=>bundle(c,{axis,w0,w1,seed,n,sc:.55,turns:1.4,hand,wf,...hz});
 B([[46,0],[44,-48],[38,-100],[26,-140]],52,42,81,6,null);
 B([[36,-124],[54,-170],[84,-196],[106,-154],[104,-106]],56,22,82,8,{x:104,y:-66,ang:1.58,S:84,pose:'rest',knuckles:true},s=>1+.3*Math.exp(-Math.pow((s-.3)/.12,2)));
 B([[8,-112],[6,-160],[-4,-210]],86,116,83,8,null,s=>1+.1*Math.sin(s*7));
 B([[-30,0],[-28,-48],[-20,-100],[-10,-140]],56,44,84,6,null);
 limb(c,[[-4,-206],[-10,-230],[-14,-250]],34,18,{lut:CORE,paper:false,ridges:3,seed:85,strips:4});
 for(let i=0;i<8;i++){const a=-PI/2+(i-3.5)*.4;const p=[[-14,-248],[-14+Math.cos(a)*14,-248+Math.sin(a)*20],[-14+Math.cos(a)*32,-248+Math.sin(a)*50]];limb(c,p,5,1.4,{lut:i%2?BONE:BK,ridges:0,strips:3,paper:false,seed:i})}
 tier(c,40,-232,66,17,{seed:12,n:160,red:.16,sz:12});
 B([[-8,-126],[-40,-172],[-80,-192],[-114,-152],[-118,-106]],58,22,86,8,{x:-118,y:-66,ang:1.62,S:86,pose:'open',knuckles:true},s=>1+.3*Math.exp(-Math.pow((s-.3)/.12,2)));
 c.restore()}
/* moonlit lift and a green rim on the side facing the moon */
function lit(c,fn,opt={}){const cv=c.canvas,W=cv.width,H=cv.height,tf=c.getTransform();const mk=()=>{const o=document.createElement('canvas');o.width=W;o.height=H;return o};
 const o=mk(),x=o.getContext('2d');x.setTransform(tf);fn(x);x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';const g=x.createLinearGradient(0,0,W*.8,H*.7);g.addColorStop(0,'rgba(150,235,130,.17)');g.addColorStop(1,'rgba(150,235,130,.02)');x.fillStyle=g;x.fillRect(0,0,W,H);x.restore();
 const r=mk(),y=r.getContext('2d');y.drawImage(o,0,0);y.globalCompositeOperation='source-in';y.fillStyle='rgba(185,255,160,.85)';y.fillRect(0,0,W,H);y.globalCompositeOperation='destination-out';y.drawImage(o,3,3);
 c.save();c.setTransform(1,0,0,1,0,0);c.filter=opt.dim?'brightness(.52) saturate(.55)':'brightness(1.0)';c.drawImage(o,0,0);c.filter='none';if(!opt.dim)c.drawImage(r,0,0);c.restore()}
return{figure,firstborn,lit,bundle,parts,POSES,armAxis,SH}})();

/* ===================== The Regent: baked art and screen pass ===================== */
const REG=(()=>{
const GXS=0,TAU=Math.PI*2,FS=.42,RX=700,RY=672;           /* art px -> world units; art point (700,672) = figure centre at the water line */
const PC={};                                         /* baked pieces {cv,x0,y0,s} */
let bakeS=0,queue=[],busy=0;
const mkc=(w,h)=>{const o=document.createElement('canvas');o.width=Math.max(1,w);o.height=Math.max(1,h);return o};
/* own moonlit look: no ctx.filter (Safari), dim = a dark wash */
function litFn(x,fn,dim){if(dim){fn(x);x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(10,18,16,.5)';x.fillRect(0,0,x.canvas.width,x.canvas.height);x.restore()}else RG2.lit(x,fn,{})}
function bake(name,r,dim,fn,s){const w=Math.ceil((r[2]-r[0])*s),h=Math.ceil((r[3]-r[1])*s),cv=mkc(w,h),x=cv.getContext('2d');x.setTransform(s,0,0,s,-r[0]*s,-r[1]*s);litFn(x,fn,dim);PC[name]={cv,x0:r[0],y0:r[1],s}}
const HZ={haze:.06,hazeCol:'#1a2a2a'};
const A=RG2.POSES;
const palmAx=RG2.armAxis('R',765,615,1),upAx=RG2.armAxis('L',494,-110,-1);
const handR={x:765,y:615,ang:.05,S:235,pose:'cup',flip:true,spread:1.25,knuckles:true,kn:15,fw:36};
const handUp={x:494,y:-110,ang:-1.5708,S:215,pose:'open',flip:true,knuckles:true,spread:1.2};
const JOBS=[
 ['halo0',[360,-60,1040,420],1,x=>RG2.parts.halo(x,{})],
 ['body0',[250,40,1170,740],1,x=>RG2.parts.body(x)],
 ['L0',[200,150,800,740],1,x=>RG2.parts.armL(x,A.dormant.L)],
 ['R0',[560,150,1250,740],1,x=>RG2.parts.armR(x,A.dormant.R)],
 ['tiers0',[260,60,1160,480],1,x=>RG2.parts.tiers(x)],
 ['haloG',[360,-60,1040,420],0,x=>RG2.parts.halo(x,{})],
 ['glow',[345,-160,1035,530],0,x=>RHP.glow(x,690,185,345,'rgba(170,255,140,',.4)],
 ['bodyL',[250,40,1170,740],0,x=>RG2.parts.body(x)],
 ['tiersL',[260,60,1160,480],0,x=>RG2.parts.tiers(x)],
 ['LA',[150,0,800,740],0,x=>RG2.parts.armL(x,A.awake.L)],
 ['RA',[560,150,1300,740],0,x=>RG2.parts.armR(x,A.awake.R)],
 ['Rpalm',[560,150,1340,740],0,x=>RG2.parts.armR(x,{axis:palmAx,hand:handR})],
 ['Rup',[640,-360,1420,720],0,x=>RG2.parts.armR(x,{axis:RG2.armAxis('R',1200,-30,1),hand:{x:1200,y:-30,ang:-1.15,S:270,pose:'open',flip:false,spread:1.3,knuckles:true,kn:16,fw:42}})],
 ['Rreach',[640,230,1440,1000],0,x=>RG2.parts.armR(x,{axis:RG2.armAxis('R',1085,650,1),hand:{x:1085,y:650,ang:1.5708,S:300,pose:'open',flip:false,spread:1.35,knuckles:true,kn:16,fw:46}})],
 ['Rbite',[640,-120,1440,720],0,x=>RG2.parts.armR(x,{axis:RG2.armAxis('R',915,120,1),hand:{x:915,y:120,ang:-.6,S:250,pose:'claw',flip:false,knuckles:true,kn:16}})],
 ['gHand',[620,-600,1380,800],0,x=>RG2.bundle(x,{axis:[[1000,760],[1000,560],[1000,380],[1000,200],[1000,70],[1000,0]],w0:250,w1:85,seed:62,n:14,turns:1.2,hand:{x:1000,y:0,ang:-1.5708,S:400,pose:'open',flip:false,spread:1.4,knuckles:true,kn:20,fw:52,palmW:70},...HZ})]
];
function scaleFor(k){return Math.max(.35,Math.min(1,k*(typeof DPR==='number'?DPR:1)*.7*(GQ()<=1?.8:1)))}
function bakeStart(k){const s=scaleFor(k);if(bakeS&&Math.abs(s-bakeS)/bakeS<.3&&(queue.length||PC.gHand))return;bakeS=s;queue=JOBS.map(j=>j.concat([j[0]==='glow'?Math.max(.12,s*.3):s]));for(const k2 in PC)delete PC[k2];if(!busy)pump()}
function comp(name,a,b,dim){const r=[250,-60,1170,740],s=PC[b]&&PC[b].s;if(!s||!PC[a])return;const cv=mkc(Math.ceil((r[2]-r[0])*s),Math.ceil((r[3]-r[1])*s)),x=cv.getContext('2d');x.setTransform(s,0,0,s,-r[0]*s,-r[1]*s);
 for(const n of [a,b]){const p=PC[n];x.drawImage(p.cv,p.x0,p.y0,p.cv.width/p.s,p.cv.height/p.s)}
 x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-out';const W_=cv.width,H_=cv.height,yA=(640-r[1])*s,yB=(705-r[1])*s,g=x.createLinearGradient(0,yA,0,yB);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,1)');x.fillStyle=g;x.fillRect(0,yA,W_,H_-yA);
 const sd=Math.round(30*s);for(const [x0,x1,d] of [[0,sd,0],[W_-sd,W_,1]]){const gg=x.createLinearGradient(x0,0,x1,0);gg.addColorStop(0,'rgba(0,0,0,'+(d?0:1)+')');gg.addColorStop(1,'rgba(0,0,0,'+(d?1:0)+')');x.fillStyle=gg;x.fillRect(x0,0,sd,H_)}
 PC[name]={cv,x0:r[0],y0:r[1],s}}
function pump(){busy=1;const j=queue.shift();if(!j){busy=0;try{comp('cA','haloG','bodyL');comp('cD','halo0','body0')}catch(e){console.error('regent comp',e)}return}try{bake(j[0],j[1],j[2],j[3],j[4])}catch(e){console.error('regent bake',j[0],e)}setTimeout(pump,12)}
function bakeAllNow(k){const s=scaleFor(k);bakeS=s;for(const j of JOBS)bake(j[0],j[1],j[2],j[3],j[0]==='glow'?Math.max(.12,s*.3):s);comp('cA','haloG','bodyL');comp('cD','halo0','body0');queue=[]}
function dp(c,n,sx,sy,k,al,ox,oy,sy2){const p=PC[n];if(!p||al<=0)return;c.globalAlpha=al;const w=p.cv.width/p.s*k,h=p.cv.height/p.s*k*(sy2||1);c.drawImage(p.cv,sx+(p.x0-RX)*k+(ox||0),sy+(p.y0-RY)*k*(sy2||1)+(oy||0),w,h)}
/* geometry: the Regent stands behind the lane, anchored near the plant base, drifting a little slower than the lane */
function view(cw,ch,oy,sc,cam,vw){const camMax=Math.max(0,W-vw),sy=oy+(GY-14)*sc,t=Math.max(0,Math.min(1,(camMax-cam)/300)),port=cw<ch;
 let k=port?Math.min(cw/820,(sy-92)/(RY-120)):Math.min(cw/820,(sy-6)/(RY-200));if(k<.2)k=.2;
 const sx=cw*(.55-.05*t)+(cam-camMax)*sc*.05;return{sx,sy,k,sc}}
const wx=(v,cw,cam,sx)=>cam+(cw-sx)/v.sc;           /* screen x -> world x */
function moonDraw(c,cx,cy,R,aw,bite,t){
 if(GQ()>0){const g=c.createRadialGradient(cx,cy,R*.55,cx,cy,R*2.2);g.addColorStop(0,'rgba(150,255,160,'+(.1+.34*aw).toFixed(3)+')');g.addColorStop(1,'rgba(150,255,160,0)');c.fillStyle=g;c.fillRect(cx-R*2.3,cy-R*2.3,R*4.6,R*4.6)}
 c.save();if(bite>0){const q=Math.min(1,bite),cuts=[[-.64,-.12,.8*q],[-.98,.38,.3*q],[-.92,-.62,.26*q],[-.38,.8,.22*q],[-.4,-.9,.2*q]];for(const [a,b,r] of cuts){c.beginPath();c.rect(cx-R*3,cy-R*3,R*6,R*6);c.arc(cx+a*R,cy+b*R,r*R,0,TAU);c.clip('evenodd')}}
 const m=(a,b)=>Math.round(a+(b-a)*aw);
 const g2=c.createRadialGradient(cx-R*.3,cy-R*.3,R*.1,cx,cy,R);g2.addColorStop(0,'rgb('+m(80,214)+','+m(96,255)+','+m(88,196)+')');g2.addColorStop(1,'rgb('+m(48,138)+','+m(62,214)+','+m(56,128)+')');
 c.beginPath();c.arc(cx,cy,R,0,TAU);c.fillStyle=g2;c.fill();
 c.fillStyle='rgba(30,60,40,'+(.18+.1*aw)+')';for(const [a,b,r] of [[-.35,-.1,.2],[.25,-.45,.14],[.1,.35,.24],[-.45,.4,.12],[.55,.15,.1],[-.1,.68,.1]]){c.beginPath();c.arc(cx+a*R,cy+b*R,r*R,0,TAU);c.fill()}
 c.restore()}
return{PC,JOBS,bakeStart,bakeAllNow,dp,view,wx,moonDraw,FS,RX,RY,ready:()=>!!PC.gHand}})();

/* ===================== The Regent: its children (paper cut-out, drawn facing right, feet at 0,0) ===================== */
{
const TAU=Math.PI*2;
const BK1='#2a1710',BK2='#4a3020',BK3='#7a553a',RED1='#9a2e18',RED2='#c0481f',RED3='#e07a30',GRN='#3f7a3c';
const ln=(c,pts,w,col)=>{c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.lineJoin='round';c.stroke()};
const lf=(c,x,y,L,W,a,col)=>{c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(L*.5,-W,L,0);c.quadraticCurveTo(L*.5,W,0,0);c.fillStyle=col;c.fill();c.restore()};
/* Huskling: a split nut on root legs, with a green sprout. No face. */
DRAW.huskling=(c,t,w,a,d)=>{const bob=w?Math.abs(Math.sin(t*10))*1.6:0,lg=a>0?Math.sin(Math.min(1,a)*Math.PI)*5:0;c.save();c.translate(lg,0);
 for(let i=0;i<6;i++){const sd=i%2?1:-1,lx=-11+i*4.4,sw=w?Math.sin(t*10+i*1.9)*3:0;c.beginPath();c.moveTo(lx,-9-bob);c.quadraticCurveTo(lx+sd*4+sw,-5,lx+sd*2+sw*1.6,0);c.lineWidth=1.9;c.strokeStyle=BK2;c.lineCap='round';c.stroke();c.beginPath();c.moveTo(lx+sd*2+sw*1.6,0);c.lineTo(lx+sd*4+sw*1.6,0);c.lineWidth=1.5;c.strokeStyle=BK1;c.stroke()}
 c.save();c.translate(0,-12-bob);
 c.beginPath();c.ellipse(0,0,16,11,0,0,TAU);c.fillStyle=RED1;c.fill();
 c.beginPath();c.ellipse(-2,-2,13,8,-.1,0,TAU);c.fillStyle=RED2;c.fill();
 c.beginPath();c.ellipse(-5,-5,6,3,-.4,0,TAU);c.fillStyle=RED3;c.fill();
 c.strokeStyle=RED1;c.lineWidth=1;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*5,-10);c.quadraticCurveTo(i*6.5,0,i*5,10);c.stroke()}
 /* a glowing crack with the pale kernel inside */
 c.beginPath();c.moveTo(6,-8);c.lineTo(3,-3);c.lineTo(7,1);c.lineTo(3,6);c.lineWidth=2.2;c.strokeStyle='#f3e6b8';c.stroke();c.lineWidth=.8;c.strokeStyle='#fff6d6';c.stroke();
 /* sprout */
 c.beginPath();c.moveTo(-4,-10);c.quadraticCurveTo(-5,-15,-2,-18);c.lineWidth=1.3;c.strokeStyle=GRN;c.stroke();lf(c,-2,-18,6,2.2,-.9,'#5aa04a');lf(c,-3,-15,5,1.8,-2.4,'#4a8a40');
 c.restore();c.restore()};
/* Shadewalker: a person made of woven roots, no face, with a trade hat */
DRAW.shadewalker=(c,t,w,a,d)=>{const ph=t*(w?6.5:0),sw=Math.sin(ph),bob=w?Math.abs(sw)*1.6:0,at=a>0?Math.sin(Math.min(1,a)*Math.PI):0;c.save();
 c.globalAlpha*=.34;c.beginPath();c.ellipse(2,0,16,3,0,0,TAU);c.fillStyle='#000';c.fill();c.globalAlpha/=.34;
 /* legs */
 for(const s of[-1,1]){const f=sw*s*9;ln(c,[[1+s*2,-24-bob],[1+s*2+f*.5,-12],[1+f,0]],5.4,BK1);ln(c,[[1+s*2,-24-bob],[1+s*2+f*.5,-12],[1+f,0]],3.2,s>0?BK2:BK3)}
 /* torso: woven bands */
 c.save();c.translate(at*3,-bob);ln(c,[[0,-24],[1,-38]],11,BK1);ln(c,[[0,-24],[1,-38]],8,BK2);
 c.strokeStyle=BK3;c.lineWidth=1.3;for(let i=0;i<4;i++){c.beginPath();c.ellipse(.5,-27-i*3.2,5.4,1.6,0,0,TAU);c.stroke()}
 /* arms */
 const aw=-sw*6,ax=at*14;
 ln(c,[[0,-37],[-3+aw*.4,-29],[-4+aw,-21]],3.6,BK1);ln(c,[[0,-37],[-3+aw*.4,-29],[-4+aw,-21]],2,BK3);
 ln(c,[[2,-37],[8+ax*.5,-33+at*-3],[12+ax,-30+at*2]],3.8,BK1);ln(c,[[2,-37],[8+ax*.5,-33+at*-3],[12+ax,-30+at*2]],2.2,BK3);
 for(const [x,y] of[[12+ax,-30+at*2],[-4+aw,-21]])for(let i=-1;i<=1;i++)ln(c,[[x,y],[x+i*1.8+2,y+3]],1,BK2);
 /* head: a knot of root with a hard hat */
 c.beginPath();c.ellipse(1.5,-43,5.2,5.8,0,0,TAU);c.fillStyle=BK2;c.fill();c.strokeStyle=BK1;c.lineWidth=1.2;c.stroke();c.beginPath();c.ellipse(1.5,-43,3,3.6,.5,0,TAU);c.strokeStyle=BK3;c.lineWidth=.9;c.stroke();
 c.beginPath();c.ellipse(1.5,-47,6.8,3.2,0,Math.PI,TAU);c.fillStyle='#d08a2a';c.fill();c.beginPath();c.rect(-6,-47.6,15,1.7);c.fillStyle='#a8661a';c.fill();
 c.restore();c.restore()};
/* Redwing: a flyer of red leaf blades, no face, long tail */
DRAW.redwing=(c,t,w,a,d)=>{const fl=Math.sin(t*9),dive=a>0?Math.sin(Math.min(1,a)*Math.PI):0;c.save();c.translate(dive*10,-62+Math.sin(t*3)*3+dive*10);c.rotate(dive*.5);
 c.globalAlpha*=.3;c.beginPath();c.ellipse(0,62-dive*10,13,2.6,0,0,TAU);c.fillStyle='#000';c.fill();c.globalAlpha/=.3;
 const wing=(back)=>{c.save();c.rotate((-.5+fl*.7)*(back?.6:1));for(let i=0;i<6;i++){const a2=-1.5-i*.12+i*.06,L=26-i*2.2;lf(c,-2-i*1.2,-2,L,5.2-i*.3,a2+(back?.2:0),back?RED1:(i%2?RED2:RED3))}c.restore()};
 wing(1);
 /* body and neck, tail */
 c.beginPath();c.moveTo(-14,3);c.quadraticCurveTo(-4,-7,10,-3);c.quadraticCurveTo(15,-2,17,-6);c.quadraticCurveTo(15,2,8,4);c.quadraticCurveTo(-2,8,-14,3);c.fillStyle=RED1;c.fill();
 lf(c,-12,3,18,2.4,3.4,RED2);lf(c,-12,3,15,2,3.1,RED1);lf(c,-12,3,14,1.8,3.7,RED3);
 c.beginPath();c.moveTo(16,-5);c.lineTo(23,-4);c.lineWidth=1.4;c.strokeStyle=BK2;c.stroke();
 wing(0);c.restore()};
/* Firstborn: the same art as the Regent's, baked once */
let FB=null;
function fbBake(){const s=1.5,w=320,h=360,cv=document.createElement('canvas');cv.width=w*s;cv.height=h*s;const x=cv.getContext('2d');x.setTransform(s,0,0,s,150*s,(h-14)*s);RG2.firstborn(x,0,0,1,0);FB={cv,x0:-150,y0:-(h-14),w,h,s}}
DRAW.firstborn=(c,t,w,a,d)=>{if(!FB)fbBake();const sc=.62,sw=w?Math.sin(t*3.2):0,at=a>0?Math.sin(Math.min(1,a)*Math.PI):0;c.save();c.scale(-sc,sc);c.translate(0,-Math.abs(sw)*3);c.rotate(sw*.025-at*.07);c.drawImage(FB.cv,FB.x0,FB.y0,FB.w,FB.h);c.restore()};
DRAW.regent=(c,t,w,a,d)=>{c.save();const s=REG.FS*.9;c.scale(s,s);c.translate(-700,-672);RG2.parts.halo(c,{glow:true});RG2.parts.body(c);RG2.parts.armL(c,RG2.POSES.awake.L);RG2.parts.armR(c,RG2.POSES.awake.R);RG2.parts.tiers(c);c.restore()};
DRAW.rghand=()=>{};
}

/* ===================== The Regent: battle logic, screen passes, hooks ===================== */
{
const TAU=Math.PI*2,rnd=Math.random;
const NUM={huskT:10,slamT:12,palmT:15,growH:15,growS:30,bite:60,nap:20,slamR:230,hold:1.5};
const alive=R=>B.us.filter(q=>q.owner===R&&!q.dead&&!q.rgH);
/* potential makes it summon and slam more: each step shortens both cooldowns and the slam hits harder; P3, P5 and P7 add children to every palm brood; P4 and P6 let one more Firstborn stand */
const rgP=()=>Math.min(7,potOf('regent')||0);
const slamCd=()=>NUM.slamT-.5*rgP(),palmCd=()=>NUM.palmT-.9*rgP();
const kidCap=()=>(GQ()>=2?30:20)+rgP();
const BROOD=[['huskling','huskling','redwing','huskling','shadewalker','huskling','redwing','huskling'],['huskling','huskling','shadewalker'],['redwing','redwing','shadewalker','huskling'],['huskling','huskling','huskling','shadewalker','shadewalker','redwing']];
const broodQ=()=>{const p=rgP();let q=BROOD[0].slice();if(p>=3)q=q.concat(BROOD[1]);if(p>=5)q=q.concat(BROOD[2]);if(p>=7)q=q.concat(BROOD[3]);return q};
function vw0(){return cw/sc}
function viewNow(){return REG.view(cw,ch,oy,sc,B.cam,cw/sc)}
function setArm(R,side,st,dur){const a=R.arms[side];if(a.cur===st)return;a.prev=a.cur;a.cur=st;a.bl=0;a.dur=dur||.35}
window.rgInit=function(){
 B.rg=null;const own=S.inv&&S.inv.regent,team=!!(B.defs&&B.defs.regent);if(!team&&!own)return;
 let d=B.defs.regent;if(!d)try{d=built('regent')}catch(e){return}
 if(team&&innerWidth<=innerHeight){try{setZoom(Math.max(minZ,Math.min(Z,cw/(640*BASE))))}catch(e){}}
 const km=d.hp/P.regent.hp,mk2=k=>Object.assign({},P[k],{hp:Math.round(P[k].hp*km),atk:Math.round(P[k].atk*km*(1.3+.25*rgP()+(rgP()>=7?.9:0)))});
 B.rg={dmK:'regent',d,inTeam:team,awake:0,aw:0,rise:team?1:0,wound:0,pool:d.hp,hands:[],by:null,regDeployed:0,biteAt:1e9,bitten:0,awakeT:0,tHusk:NUM.huskT,tSlam:NUM.slamT,tPalm:NUM.palmT,sl:null,pm:null,mb:null,moonBite:0,flash:0,nap:0,
  arms:{L:{cur:'cup',prev:null,bl:1},R:{cur:'claw',prev:null,bl:1}},kd:{huskling:mk2('huskling'),shadewalker:mk2('shadewalker'),redwing:mk2('redwing'),firstborn:mk2('firstborn')},baked:0,stat:{slams:0,palms:0,kids:0,bites:0,sleeps:0}};
 B.cds.regent=0;
};
function rgWake(by){const R=B.rg;if(!R||R.awake)return false;R.awake=1;R.by=by;R.rise=Math.max(R.rise,.01);R.tSlam=4;R.tPalm=2.4;R.flash=1;R.arms.L.cur='cup';R.arms.R.cur='claw';
 if(!R.bitten)R.biteAt=Math.min(R.biteAt,B.t+NUM.bite);B.shake=.35;
 const v=R.v;if(v)B.fx.push({ring:1,x:wx(v,0,0),y:GY-6,vx:0,vy:0,life:1,r:200,col:'150,255,150'});
 float(PB-300,GY-210,by==='ket'?'The god returns. Its regent rises.':'The Regent wakes!','#8affb0');play('rgW');return true}
function wx(v){return B.cam+(cw-v.sx)/v.sc}
function rgSleep(msg){const R=B.rg;if(!R||!R.awake)return;R.awake=0;R.regDeployed=0;R.wound=0;R.stat.sleeps++;for(const q of R.hands)rgKillHand(q);R.hands=[];R.sl=null;R.pm=null;R.arms.L.cur='cup';R.arms.R.cur='claw';
 play('rgSk',200);float(PB-300,GY-200,msg||'The Regent sinks back into the water','#9fb8a8');if(R.by==='ket'||(B.us&&B.us.some(q=>q.k==='theketapang'&&!q.dead)))R.nap=NUM.nap;if(R.inTeam)R.tHusk=NUM.huskT}
function rgKillHand(q){q.hp=0;q.dead=1;q.expd=1;q.kb=0;q.ghost=1}
function rgHand(x,hp){const R=B.rg,q=mk(P.rghand,'rghand',0,x);q.owner=R;q.rgH=1;q.hp=q.max=Math.max(1,hp);q.rgLast=q.hp;q.y=0;q.born=B.t;B.us.push(q);R.hands.push(q);return q}
function rgKid(key,x){const R=B.rg;if(alive(R).length>=kidCap())return null;const q=mk(R.kd[key],key,0,x);q.owner=R;q.born=B.t;q.rgK=key;q.cool=.4;q.y=(rnd()-.5)*16;B.us.push(q);R.stat.kids++;return q}
function pop(x,col){for(let i=0;i<6;i++)B.fx.push({leaf:1,x:x+(rnd()-.5)*30,y:GY-10-rnd()*40,vx:(rnd()-.5)*60,vy:-30-rnd()*40,life:.9,col:i%2?'#b8401f':'#2f7a36',rot:rnd()*6})}
function upgrade(q,key){const R=B.rg,f=q.hp/q.max,d=R.kd[key];q.k=key;q.def=d;q.fx=d.fx||{};q.max=d.hp;q.hp=Math.max(1,d.hp*f);q.atk=d.atk;q.rng=d.rng;q.spd=d.spd;q.rate=d.rate;q.big=d.big;q.area=d.area;q.rgK=key;q.born2=B.t;q.scl=0;q.grow=1;pop(q.x);B.fx.push({ring:1,x:q.x,y:GY-6,vx:0,vy:0,life:.6,r:60,col:'150,255,150'});if(key==='firstborn'||B.t-(R.lastGF||-9)>1.6){R.lastGF=B.t;float(q.x,GY-(d.hb||60)-14,key==='firstborn'?'The Firstborn!':'It grows','#9fe0a0')};play(key==='firstborn'?'rgFb':'seed',60)}
function pickCrowd(){const hs=B.them.filter(h=>!h.dead&&h.x>EB+10&&h.x<PB);if(!hs.length)return null;let best=null,bn=-1;for(const h of hs){let n=0;for(const o of hs)if(Math.abs(o.x-h.x)<NUM.slamR*.8)n+=1+(o.def.boss||o.def.final?3:0)+(o.big?1:0);if(n>bn||n===bn&&best&&h.x>best.x){bn=n;best=h}}return best.x}
function slamHit(R,x){const d=R.d,dmg=d.atk*8*(1+.3*rgP()+(rgP()>=7?1.2:0));let n=0;for(const h of B.them){if(h.dead||Math.abs(h.x-x)>NUM.slamR)continue;const fin=h.def.final,bos=h.def.boss;hit(h,dmg+h.max*(fin?.012:bos?.03:rgP()>=7?.15:.1),null,{noKb:1});n++;if(h.dead)continue;if(fin)h.x=Math.max(EB+40,h.x-70);else push(h,bos?150:h.big?210:320)}
 B.shake=.55;B.hs=Math.max(B.hs||0,.06);play('rgS',200);for(let i=0;i<3;i++)B.fx.push({ring:1,x:x,y:GY-6,vx:0,vy:0,life:.7+i*.12,r:NUM.slamR*(1+i*.35),col:i?'150,255,150':'230,200,140'});
 for(let i=0;i<(GQ()>=2?22:8);i++)B.fx.push({x:x+(rnd()-.5)*NUM.slamR*1.6,y:GY-rnd()*20,vx:(rnd()-.5)*160,vy:-60-rnd()*120,life:.8,col:i%2?'#6a4a30':'#8a7a5a',r:2.8});
 for(let i=0;i<10;i++)B.fx.push({leaf:1,x:x+(rnd()-.5)*200,y:GY-30-rnd()*50,vx:(rnd()-.5)*80,vy:-20-rnd()*40,life:1.2,col:i%2?'#b8401f':'#dc6a2e',rot:rnd()*6});return n}
function startBite(R){R.bitten=1;R.mb={t:0,pcs:[],done:0,dark:0,chomp:0};R.stat.bites++;play('rgDk',200);setArm(R,'R','bite',.7);float(PB-300,GY-230,'The Regent devours the moon!','#b6ffb0');
 const hs=B.them.filter(h=>!h.dead),n=GQ()>=2?18:12;for(let i=0;i<n;i++){let x;if(hs.length&&rnd()<.7)x=hs[rnd()*hs.length|0].x+(rnd()-.5)*80;else x=EB+60+rnd()*(PB-EB-120);R.mb.pcs.push({x:Math.max(EB+30,Math.min(PB-30,x)),t0:2.0+i*(3.4/n)+rnd()*.1,fall:.8,done:0,a:rnd()*6})}}
function pieceHit(R,p){const dmg=R.d.atk*7;pieceFx(p);if(potOf('regent')>=3){const q=rgKid('huskling',p.x);if(q){q.born=B.t;pop(q.x)}}for(const h of B.them){if(h.dead||Math.abs(h.x-p.x)>125)continue;const fin=h.def.final,bos=h.def.boss;hit(h,dmg+h.max*(fin?.01:bos?.03:.12),null,{noKb:1});if(!h.dead&&!fin&&!bos)push(h,60)}
 B.shake=Math.max(B.shake,.18);play('rgLd',110);B.fx.push({ring:1,x:p.x,y:GY-6,vx:0,vy:0,life:.6,r:125,col:'170,255,160'});if(GQ()>=2)for(let i=0;i<8;i++)B.fx.push({x:p.x+(rnd()-.5)*80,y:GY-rnd()*14,vx:(rnd()-.5)*140,vy:-50-rnd()*90,life:.7,col:i%2?'#b6ffb0':'#6fd070',r:2.4})}
window.rgTick=function(dt){return dmAs('regent',()=>rgTick0(dt))};
function rgTick0(dt){const R=B.rg;if(!R)return;const t=B.t;
 R.aw=Math.max(0,Math.min(1,R.aw+(R.awake?1:-1)*dt/1.2));if(R.rise<1&&(R.inTeam||R.awake))R.rise=Math.min(1,R.rise+dt/1.6);R.flash=Math.max(0,R.flash-dt*1.2);
 for(const s of['L','R']){const a=R.arms[s];if(a.bl<1)a.bl=Math.min(1,a.bl+dt/(a.dur||.35))}
 if(R.moonBite>0&&R.moonBite<1)R.moonBite=Math.min(1,R.moonBite+dt/.45);
 if(R.moonBite===0&&R.bitten&&!R.mb)R.moonBite=1;
 if(!R.awake){if(R.nap>0){R.nap-=dt;if(R.nap<=0)rgWake('ket')}
  if(R.inTeam&&R.rise>=1){R.tHusk-=dt;if(R.tHusk<=0){R.tHusk=NUM.huskT;const v=R.v;if(v){const q=rgKid('huskling',wx(v)+(rnd()-.5)*140);if(q)pop(q.x)}}}}
 const ket=B.us.some(q=>q.k==='theketapang'&&!q.dead);
 /* growth: the nut becomes a person, the oldest person becomes the one Firstborn */
 const rp=potOf('regent'),gH=rp>=5?8:rp>=2?10:NUM.growH,fbMax=rp>=6?4:rp>=4?3:rp>=2?2:1;let fb=null,fbN=0,sh=[];for(const q of alive(R)){if(q.k==='firstborn'){fbN++;fb=q}else if(q.k==='shadewalker')sh.push(q);if(q.grow){q.scl=Math.min(1,(q.scl||0)+dt*2);if(q.scl>=1){q.scl=0;q.grow=0}}}
 for(const q of alive(R))if(q.k==='huskling'&&t-q.born>=gH)upgrade(q,'shadewalker');
 if(fbN<fbMax){let o=null;for(const q of sh)if(t-(q.born2||q.born)>=NUM.growS&&(!o||(q.born2||q.born)<(o.born2||o.born)))o=q;if(o)upgrade(o,'firstborn')}
 if(!R.awake)return;
 R.awakeT+=dt;const f=(R.regDeployed&&ket)?2:1;
 /* hands: damage taken here wears the regent down */
 for(const q of R.hands.slice()){if(q.dead){if(!q.expd)R.wound+=Math.max(0,q.rgLast-Math.max(0,q.hp));R.hands.splice(R.hands.indexOf(q),1);continue}R.wound+=Math.max(0,q.rgLast-q.hp);q.rgLast=q.hp}
 if(!R.hands.length)R.wound=Math.max(0,R.wound-R.pool*.02*dt);
 if(R.wound>=R.pool){rgSleep('The Regent is driven back into the water');return}
 /* the moon bite */
 if(!R.bitten&&t>=R.biteAt)startBite(R);
 if(R.mb){const m=R.mb;m.t+=dt;m.dark=m.t<7.2?Math.min(1,m.t/1.4):Math.max(0,(8.4-m.t)/1.2);if(m.t>=1.0&&!m.chomp){m.chomp=1;R.moonBite=.01;B.shake=Math.max(B.shake,.35);play('rgBt',200);R.flash=1}if(m.t>=2.0&&R.arms.R.cur==='bite')setArm(R,'R','claw',.8);for(const p of m.pcs){if(!p.snd&&m.t>=p.t0){p.snd=1;play('rgFl',160)}if(!p.done&&m.t>=p.t0+p.fall){p.done=1;pieceHit(R,p)}}if(m.t>8.4)R.mb=null}
 /* slam: the left arm rises out of the frame, then a hand falls on the biggest crowd */
 R.tSlam-=dt;
 if(!R.sl&&!R.pm&&!R.mb&&R.tSlam<=0){const x=pickCrowd();if(x!=null&&x>=B.cam-20&&x<=B.cam+cw/sc+20){R.sl={t:0,x,hit:0};R.tSlam=slamCd();R.stat.slams++;play('rgUp',100);setArm(R,'R','up',.8)}else R.tSlam=.5}
 if(R.sl){const s=R.sl;s.t+=dt;if(s.t>=.85&&R.arms.R.cur==='up')setArm(R,'R','reach',.3);if(s.t<.85){const x=pickCrowd();if(x!=null)s.x=x}
  if(s.t>=1.18&&!s.hit){s.hit=1;slamHit(R,s.x);s.hand=rgHand(s.x,R.pool-R.wound)}
  if(s.hand&&s.t<2.9)s.hand.x=s.x;
  if(s.t>=2.9&&s.hand&&!s.hand.dead){rgKillHand(s.hand);s.hand=null;setArm(R,'R','claw',.5)}
  if(s.t>=3.4){if(s.hand)rgKillHand(s.hand);R.sl=null;setArm(R,'R','claw',.5)}}
 /* open palm: the right hand lies on the lane and a brood walks off it */
 R.tPalm-=dt*f;
 if(!R.pm&&!R.sl&&!R.mb&&R.tPalm<=0){if(alive(R).length<kidCap()-3){R.pm={t:0,q:broodQ(),n:0,hand:null};R.tPalm=palmCd();R.stat.palms++;play('rgPm',100);setArm(R,'R','palm')}else R.tPalm=1.5}
 if(R.pm){const p=R.pm,v=R.v;p.t+=dt*f;
  if(v){p.x=B.cam+(cw-(v.sx+(870-700)*v.k))/v.sc}
  if(p.t>=.6&&!p.hand&&p.x!=null){p.hand=rgHand(p.x,R.pool-R.wound)}
  if(p.hand&&!p.hand.dead)p.hand.x=p.x;
  if(p.t>=.9&&p.n<p.q.length&&p.x!=null&&p.t>=.9+p.n*Math.min(.3,2.2/p.q.length)){const k=p.q[p.n++];const q=rgKid(k,p.x+(rnd()-.5)*40);if(q){pop(q.x);play('rgBi',60);if(k==='redwing')q.y=(rnd()-.5)*10}}
  if(p.t>=3.2&&p.hand&&!p.hand.dead){rgKillHand(p.hand);p.hand=null;setArm(R,'R','claw')}
  if(p.t>=3.8){if(p.hand)rgKillHand(p.hand);R.pm=null;setArm(R,'R','claw')}}
};
/* deploy button: it was on the field from the first second, so deploying only wakes it */
window.rgDeployBtn=function(u){const R=B.rg;if(!R||B.over||B.paused)return;
 if(R.awake){play('poor',250);float(PB-80,GY-150,'Limited: only 1 '+(P.regent.sn||P.regent.n),'#a83a2a');return}
 if(B.water<u.cost||(B.cds.regent||0)>0){play('poor',250);return}
 B.water-=ccPay(u);B.cds.regent=u.cd;fnEv('plant');play('seed',60);R.regDeployed=1;rgWake('deploy');if(!B.auto)B.rec.push([B.t,'regent']);return true};
window.rgKet=function(){const R=B.rg;if(!R)return;if(!R.bitten)R.biteAt=Math.min(R.biteAt,B.t+NUM.bite);if(!R.awake)rgWake('ket');else{float(PB-300,GY-210,'The Ketapang answers. The broods come twice as fast.','#8affb0')}};
window.rgBiteNow=function(){const R=B.rg;if(!R)return;if(!R.awake)rgWake('deploy');R.biteAt=B.t};
/* ----- screen passes (drawn in true screen space, plants face right) ----- */
function arm(c,R,side,v,k,sx,sy){const a=R.arms[side],nm=s=>side==='L'?'LA':(s==='bite'?'Rbite':s==='palm'?'Rpalm':s==='up'?'Rup':s==='reach'?'Rreach':'RA'),aw=R.aw;
 if(a.prev&&a.bl<1)REG.dp(c,nm(a.prev),sx,sy,k,aw*(1-a.bl));REG.dp(c,nm(a.cur),sx,sy,k,aw*(a.prev&&a.bl<1?a.bl:1))}
function slamHand(c,R,v,front){const s=R.sl;if(!s||s.t<.85)return;const k=v.k*.95,gx=cw-(s.x-B.cam)*v.sc,ground=oy+(GY+6)*v.sc;
 let h;if(s.t<1.18)h=(s.t-.85)/.33;else if(s.t<2.9)h=1;else h=Math.max(0,1-(s.t-2.9)/.5);
 h=h*h*(3-2*h);const fall=s.t<1.18;if(front!==fall)return;const p=REG.PC.gHand;if(!p)return;
 const wy=ground+460*k*(1-h)-140*k*h+(s.t>=1.18&&s.t<2.9?Math.sin(Math.min(1,(s.t-1.18)/.12)*Math.PI)*-6*k:0);
 c.save();c.beginPath();c.rect(0,0,cw,ground+3*v.sc);c.clip();c.globalAlpha=1;c.drawImage(p.cv,gx+(p.x0-1000)*k,wy+p.y0*k,p.cv.width/p.s*k,p.cv.height/p.s*k);c.restore();soil(c,gx,ground,k*1.3,h,s.t);
 if(!fall&&s.t<1.5&&GQ()>0){c.globalAlpha=Math.max(0,.5-(s.t-1.18)*1.6);c.fillStyle='#e8f8d0';c.beginPath();c.ellipse(gx,ground,NUM.slamR*v.sc*.8,12*v.sc,0,0,TAU);c.fill()}c.globalAlpha=1}
function pieceFx(p){B.fx.push({ring:1,x:p.x,y:GY-6,vx:0,vy:0,life:.9,r:190,col:'200,255,180'});if(GQ()>=1)for(let i=0;i<10;i++)B.fx.push({x:p.x+(rnd()-.5)*140,y:GY-rnd()*10,vx:(rnd()-.5)*220,vy:-80-rnd()*140,life:.9,col:i%2?'#e8ffd8':'#7fe08a',r:3})}
window.rgSky=function(c,on,oy_,sc_){if(!on){delete c.ellipse;delete c.arc;return}const R=B.rg;if(!R||!(R.inTeam||R.awake))return;const lim=oy_+160*sc_,r0=11*sc_,r1=100*sc_,P=CanvasRenderingContext2D.prototype,E=P.ellipse,A=P.arc;
 c.ellipse=function(x,y,rx,ry,rot,a0,a1,ccw){if(rx===ry&&rx>=r0&&rx<=r1&&y<lim&&a1-a0>=6.28)return E.call(this,x,y,0,0,0,0,6.2832);return E.apply(this,arguments)};
 c.arc=function(x,y,r,a0,a1,ccw){if(r>=r0&&r<=r1&&y<lim&&a1-a0>=6.28)return A.call(this,x,y,0,0,6.2832);return A.apply(this,arguments)}};
function soil(c,x,y,k,a,t){if(a<=0)return;c.save();c.globalAlpha=Math.min(1,a*1.4);const g=c.createRadialGradient(x,y,2,x,y,150*k);g.addColorStop(0,'rgba(34,22,12,.95)');g.addColorStop(.6,'rgba(52,34,18,.8)');g.addColorStop(1,'rgba(52,34,18,0)');c.save();c.translate(x,y);c.scale(1,.2);c.translate(-x,-y);c.fillStyle=g;c.beginPath();c.arc(x,y,150*k,0,TAU);c.fill();c.restore();
 for(let i=0;i<16;i++){const u=i/16,ang=(u*TAU*1.7+Math.sin(i*7.3)*.5),dist=(40+60*((i*37)%10)/10)*k,hh=Math.min(1,t*1.2-(.85+(i%4)*.03))*(1-(i%3)*.15);if(hh<=0)continue;const px=x+Math.cos(ang)*dist,py=y-Math.abs(Math.sin(ang))*dist*.6-Math.sin(Math.min(1,hh)*Math.PI)*34*k*(1+(i%3)*.4),r=(3+(i%4)*1.6)*k*1.4;c.fillStyle=i%2?'#4a3320':'#2d1e12';c.beginPath();c.moveTo(px-r,py+r*.4);c.lineTo(px-r*.2,py-r);c.lineTo(px+r,py);c.lineTo(px+r*.5,py+r*.9);c.closePath();c.fill()}
 c.restore()}
function feet(c,x,y,k){c.save();const g=c.createRadialGradient(x,y,4,x,y,360*k);g.addColorStop(0,'rgba(30,20,12,.85)');g.addColorStop(.55,'rgba(46,32,18,.6)');g.addColorStop(1,'rgba(46,32,18,0)');c.translate(x,y);c.scale(1,.12);c.translate(-x,-y);c.fillStyle=g;c.beginPath();c.arc(x,y,360*k,0,TAU);c.fill();c.restore();
 for(let i=0;i<70;i++){const u=(i*.6180339)%1,px=x+(u-.5)*640*k+Math.sin(i*3.1)*6*k,h=(9+((i*13)%9))*k*1.3,w=2.4*k*1.4,lean=Math.sin(i*5.7)*3*k,py=y+4*k+((i*7)%5)*k;c.fillStyle=i%3?'#3f8a3a':'#5aa845';c.beginPath();c.moveTo(px-w,py);c.quadraticCurveTo(px,py-h*.6,px+lean,py-h);c.quadraticCurveTo(px+w*.2,py-h*.5,px+w,py);c.closePath();c.fill()}c.restore()}
function paintFig(c,R,v,k,sx,sy,aw){const dm=1-aw;
 {const mx=sx+(960-700)*k,my=v.sy+(60-672)*k-(1-R.rise)*60*k;R.moonPos=[mx,my];REG.moonDraw(c,mx,my,95*k,aw,R.moonBite,B.t)}
 const dp=(n,al)=>REG.dp(c,n,sx,sy,k,al);
 if(aw>0&&GQ()>0)dp('glow',aw);
 if(dm>0){if(REG.PC.cD)dp('cD',dm);else{dp('halo0',dm);dp('body0',dm)}dp('L0',dm);dp('R0',dm)}
 if(aw>0){if(REG.PC.cA)dp('cA',aw);else{dp('haloG',aw);dp('bodyL',aw)}arm(c,R,'L',v,k,sx,sy);arm(c,R,'R',v,k,sx,sy)}
 if(dm>0)dp('tiers0',dm);if(aw>0)dp('tiersL',aw);c.globalAlpha=1;feet(c,sx,v.sy+4*k,k)}
window.rgBack=function(c,cw_,ch_,oy_,sc_){const R=B.rg;if(!R||!(R.inTeam||R.awake))return;const v=REG.view(cw_,ch_,oy_,sc_,B.cam,cw_/sc_);R.v=v;if(!R.baked){R.baked=1;REG.bakeStart(v.k)}
 const M=c.getTransform();c.save();c.setTransform(DPR,0,0,DPR,M.e-DPR*cw_,0);
 const k=v.k,sx=v.sx,sy=v.sy+(1-R.rise)*(1-R.rise)*430*k,aw=R.aw;
 /* a still figure is painted once into a screen-sized layer and drawn with one call */
 const settled=R.rise>=1&&(aw===0||aw===1)&&R.arms.L.bl>=1&&R.arms.R.bl>=1&&(R.moonBite===0||R.moonBite>=1)&&!R.mb&&REG.ready()&&REG.PC.cA&&!R.flash;
 if(settled){const key=[aw,R.arms.L.cur,R.arms.R.cur,R.moonBite,k.toFixed(3),v.sy|0,cw_,ch_,DPR,GQ(),REG.PC.cA.cv.width].join();let rc=R.rc;
  if(!rc||rc.key!==key||Math.abs(rc.sx-sx)>10){if(!rc)rc=R.rc={cv:document.createElement('canvas')};const w=Math.ceil(cw_*DPR),h=Math.ceil(ch_*DPR);if(rc.cv.width!==w||rc.cv.height!==h){rc.cv.width=w;rc.cv.height=h}const x=rc.cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);x.setTransform(DPR,0,0,DPR,0,0);paintFig(x,R,v,k,sx,sy,aw);rc.key=key;rc.sx=sx}
  c.drawImage(rc.cv,sx-rc.sx,0,cw_,ch_)}
 else{R.rc=null;paintFig(c,R,v,k,sx,sy+Math.sin(B.t*.8)*1.6*k,aw)}
 if(R.flash>0&&GQ()>0){c.globalAlpha=R.flash*.5;const g=c.createRadialGradient(sx,sy-300*k,10,sx,sy-300*k,420*k);g.addColorStop(0,'rgba(190,255,170,1)');g.addColorStop(1,'rgba(190,255,170,0)');c.fillStyle=g;c.fillRect(sx-450*k,sy-720*k,900*k,900*k)}
 c.globalAlpha=1;slamHand(c,R,v,false);c.restore()};
window.rgFront=function(c){const R=B.rg;if(!R||!R.v)return;const v=R.v,M=c.getTransform();c.save();c.setTransform(DPR,0,0,DPR,M.e-DPR*cw,0);
 slamHand(c,R,v,true);
 if(R.mb){const m=R.mb;if(m.dark>0){c.globalAlpha=m.dark*.42;c.fillStyle='#02100a';c.fillRect(0,0,cw,ch)}
  const mp=R.moonPos||[cw*.2,40];
  for(const p of m.pcs){const u=(m.t-p.t0)/p.fall,gx=cw-(p.x-B.cam)*v.sc,gy=oy+(GY+2)*v.sc;if(u>-.5&&u<0&&GQ()>0){c.globalAlpha=.3+(u+.5);c.strokeStyle='#d8ffc8';c.lineWidth=2.5;c.beginPath();c.ellipse(gx,gy,52*v.sc,10*v.sc,0,0,TAU);c.stroke()}
   if(u>=0&&u<1){const e=u*u,x=mp[0]+(gx-mp[0])*e,y=mp[1]+(gy-mp[1])*e,r=(22+8*Math.sin(p.a))*v.sc,e2=Math.max(0,u-.14)**2,tx=mp[0]+(gx-mp[0])*e2,ty=mp[1]+(gy-mp[1])*e2;c.globalAlpha=1;
    if(GQ()>0){c.strokeStyle='rgba(170,255,160,.45)';c.lineWidth=r*1.5;c.lineCap='round';c.beginPath();c.moveTo(tx,ty);c.lineTo(x,y);c.stroke();const g=c.createRadialGradient(x,y,r*.4,x,y,r*2.6);g.addColorStop(0,'rgba(190,255,170,.75)');g.addColorStop(1,'rgba(190,255,170,0)');c.fillStyle=g;c.fillRect(x-r*2.7,y-r*2.7,r*5.4,r*5.4)}
    c.beginPath();c.moveTo(x+r,y);for(let q=1;q<=7;q++){const a=q/7*TAU,rr=r*(q%2?.8:1.05);c.lineTo(x+Math.cos(a+p.a)*rr,y+Math.sin(a+p.a)*rr)}c.closePath();c.fillStyle='#e4ffd4';c.fill();c.beginPath();c.arc(x-r*.2,y-r*.2,r*.55,0,TAU);c.fillStyle='#8fe08a';c.fill()}}}
 c.globalAlpha=1;c.restore()};
}

/* ===================== The Regent: icon box, potential text, page text ===================== */
{
ICB.regent=[-150,-270,200,6];
POT_SEC.regent=["+25% HP and Attack. Children and the slam grow with it. Every potential makes the slam hit 30% harder and come 0.5 s sooner, the palm come 0.9 s sooner, and its children hit 25% harder.","Quicker growth: Husklings become Shadewalkers after 10 s instead of 15, and two Firstborn can stand at once.","Moon seeds: every falling moon piece leaves a Huskling where it lands, within the children limit. Every palm brings 3 more children: two Husklings and a Shadewalker.","+12% HP and Attack. A third Firstborn can stand.","+12% HP and Attack. Husklings grow after 8 s. Every palm brings 4 more children: two Redwings, a Shadewalker and a Huskling.","+12% HP and Attack. A fourth Firstborn can stand.","+10% HP and Attack. Final look. Every palm brings 6 more children: three Husklings, two Shadewalkers and a Redwing. The slam hits for 15% of a human's max HP, much harder, and its children hit much harder."];
SECINFO.regent={"pas":"In your team it stands behind the battlefield from the first second, dormant: it cannot be targeted, and a Huskling drops from its branches every 10 s.","awk":"Deploying it wakes it. A hand slams the biggest crowd every 12 s, and an open palm brings a brood every 15 s: five Husklings, two Redwings and a Shadewalker. With potential the slam and the palm come sooner and the brood grows. After a minute awake it devours the moon, and the pieces rain across the whole field.","own":"It never dies. Humans can wound its hands while they are on the lane; enough damage sends it back to sleep until you deploy it again. The children grow: a Huskling that lives 15 s becomes a Shadewalker, and after 30 s more the oldest Shadewalker becomes the Firstborn, one at a time (more with potential). Up to 30 children can stand at once (more with potential). Deploying The Ketapang wakes it fully, and with both deployed the broods come twice as fast.","ex":"Flooding the lane with growing children while a god smashes the crowd.","wk":"Costs 1200 water. Its hands can be wounded while they are on the lane."};
}


/*§ App start: everything above has run; show the home screen. */
show('home');
