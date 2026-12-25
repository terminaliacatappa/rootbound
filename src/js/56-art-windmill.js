/*§§ =========================================================================
   56. Art: Windmill Walker (World 12 secret)    (src/js/56-art-windmill.js)
   A strangler fig that has become a four-legged walker.
   ========================================================================= §§*/
/* =====================================================================
   Rootbound art: Windmill Walker (World 12 secret, production sprite)  (Artist, 2026-12-23)
   A strangler fig that has become a four-legged walker. The windmill is the skeleton
   (steel leg bones, the tower as spine, the rotor as a crest, the vane as a tail);
   the fig is the sinew and muscle (flat fused roots buckling the tower, thigh and shin
   muscle that swells and slides as the legs move, tendons over every joint, root arms
   gripping the wheel).

   Use:  DRAW.windmillwalker=WWART.draw;  AMETA.windmillwalker={hb:225,ps:<size>,lc:'#6d5841'}
         draw(c,t,w,a,d,o): same call as every plant.
           w truthy  walking.   a 0..1 attack envelope: it rears up, front legs lift, wheel spins up.
           d 0..1 damage: leaves and hanging roots fall, bands tear and expose steel, wheel slats
              drop, vane droops, a brace snaps, it sags and the right fore leg drags (from d .34).
           o.cover 0..1 how much root covers the steel, default .4 (light). Raise for a beastlier look.
   Feet at 0,0, facing +x, about 215 units tall and 330 long including the vane.
   Pure canvas, no images, no shadowBlur. Call it inside the game's paper() shadow setup.
   If the sprite cache clips the rearing pose, include a=1 in the bboxOf pose list.
   ===================================================================== */
const WWART=(()=>{
const PI=Math.PI,TAU=PI*2;
const H=x=>{const v=Math.sin(x*12.9898+3.3)*43758.5453;return v-Math.floor(v)};
const hx2=n=>Math.max(0,Math.min(255,Math.round(n))).toString(16).padStart(2,'0');
function mix(a,b,f){const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),m=s=>Math.round(((A>>s)&255)*(1-f)+((B>>s)&255)*f);return'#'+hx2(m(16))+hx2(m(8))+hx2(m(0))}
const dark=(c,f)=>mix(c,'#1c1410',f);
const BARK='#a8957c',BARK2='#85735c',BARKH='#c2b59c',LEAF=['#24593a','#2e6e42','#3d8449','#55a057'],FIG='#8a3050';
function ell(c,x,y,rx,ry,f,rot=0){c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),rot,0,TAU);c.fillStyle=f;c.fill()}
function poly(c,pts,f){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();c.fillStyle=f;c.fill()}
function line(c,x0,y0,x1,y1,w,col){c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.stroke()}
function leaf(c,x,y,len,wid,ang,f){c.save();c.translate(x,y);c.rotate(ang);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.5,-wid,len,0);c.quadraticCurveTo(len*.5,wid,0,0);c.fillStyle=f;c.fill();c.restore()}
/* tapered root along a quadratic bezier, with a lighter grain line */
function taper(c,p0,p1,p2,w0,w1,fill,grain){
 const N=10,L=[],R=[];
 for(let i=0;i<=N;i++){const s=i/N,u=1-s,x=u*u*p0[0]+2*u*s*p1[0]+s*s*p2[0],y=u*u*p0[1]+2*u*s*p1[1]+s*s*p2[1],
  dx=2*u*(p1[0]-p0[0])+2*s*(p2[0]-p1[0]),dy=2*u*(p1[1]-p0[1])+2*s*(p2[1]-p1[1]),d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,w=(w0+(w1-w0)*s)/2;
  L.push([x+nx*w,y+ny*w]);R.push([x-nx*w,y-ny*w])}
 poly(c,L.concat(R.reverse()),fill);
 if(grain){c.beginPath();for(let i=1;i<N-1;i++){const a=L[i],b=R[N-i];}
  c.beginPath();c.moveTo((L[1][0]*.7+R[N-1][0]*.3),(L[1][1]*.7+R[N-1][1]*.3));for(let i=2;i<N;i++){const k=N-i;c.lineTo(L[i][0]*.7+R[k][0]*.3,L[i][1]*.7+R[k][1]*.3)}
  c.lineWidth=1;c.strokeStyle=grain;c.stroke()}}
/* rope-like root coil round an axis segment */
function coil(c,x0,y0,x1,y1,w,n,col,sh=0){
 const dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy)||1,ax=dx/d,ay=dy/d,nx=-ay,ny=ax;
 c.lineCap='round';c.strokeStyle=col;c.lineWidth=Math.max(1.8,w*.2);c.beginPath();
 for(let i=0;i<n;i++){const s=(i+.5+sh)/n,cx=x0+dx*s,cy=y0+dy*s;
  c.moveTo(cx-nx*w*.55-ax*3.5,cy-ny*w*.55-ay*3.5);c.quadraticCurveTo(cx+ax*1.5,cy+ay*1.5,cx+nx*w*.55+ax*3.5,cy+ny*w*.55+ay*3.5)}c.stroke()}
/* two-bone leg: returns knee and foot */
function ik(hx,hy,fx,fy,a,b,bend){const dx=fx-hx,dy=fy-hy,d=Math.min(Math.hypot(dx,dy),a+b-.5),base=Math.atan2(dy,dx),cs=(a*a+d*d-b*b)/(2*a*d),an=Math.acos(Math.max(-1,Math.min(1,cs))),k=base+bend*an;
 return[hx+Math.cos(k)*a,hy+Math.sin(k)*a,hx+Math.cos(base)*d,hy+Math.sin(base)*d]}
function foot(ph,stride,lift){if(!stride)return[0,0];const s=((ph%1)+1)%1;if(s<.6)return[stride/2-stride*(s/.6),0];const u=(s-.6)/.4,e=u*u*(3-2*u);return[-stride/2+stride*e,-Math.sin(u*PI)*lift]}
/* fig canopy: layered glossy blobs, leaves on the rim, a few figs */
function canopy(c,cx,cy,rx,ry,t,seed,keep=1,dry=0){
 const cols=[LEAF[0],LEAF[1],LEAF[2]];
 for(let p=0;p<3;p++)for(let i=0;i<8;i++){const j=i+p*8+seed;if(p>0&&H(j+31)>keep+.15)continue;const bx=cx+(H(j)-.5)*2*rx*.78+Math.sin(t*1.1+j)*1.5,by=cy+(H(j+9)-.5)*2*ry*.55-p*ry*.12,r=ry*(.46+H(j+4)*.36);ell(c,bx,by,r*1.35,r,dry?mix(cols[p],'#8a7a3a',dry*.55):cols[p])}
 for(let i=0;i<30;i++){if(H(i*2.3+seed*3.3)>keep)continue;const a=H(seed+i*1.7)*TAU,rr=.72+H(seed+i)*.34,x=cx+Math.cos(a)*rx*rr,y=cy+Math.sin(a)*ry*rr*.9-ry*.1;leaf(c,x,y,9+H(i+seed)*5,3.1,a+Math.sin(t*1.4+i)*.14,dry?mix(LEAF[1+(i%3)],'#b89a3a',dry*.7):LEAF[1+(i%3)])}
 for(let i=0;i<(keep>.8?6:keep>.5?3:0);i++){const a=H(seed+i*3.1)*TAU;ell(c,cx+Math.cos(a)*rx*.6,cy+Math.sin(a)*ry*.5+4,2.6,2.6,i%2?FIG:'#c4532e')}}
/* aerial roots hanging from (x,y) down len, swaying */
function hang(c,x,y,len,t,seed,w=2){const sw=Math.sin(t*1.3+seed)*3,bw=(seed%2?5:-5);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+sw*.3+bw,y+len*.5,x+sw,y+len);c.lineWidth=w*1.35;c.strokeStyle='#6a5a46';c.lineCap='round';c.stroke();
 c.beginPath();c.moveTo(x-.7,y);c.quadraticCurveTo(x+sw*.3+bw-.7,y+len*.5,x+sw-.7,y+len);c.lineWidth=.8;c.strokeStyle=BARKH;c.stroke()}
const STEEL='#8996a0',STEEL2='#a8b4bc',RUST='#a8552e';

/* ------------------------------------------------------------------ A2: Windmill Walker, fig as sinew and muscle
   The windmill is the skeleton (steel bones, lattice tower, wheel, vane). The fig is the flesh:
   fused flat roots crossing the tower and buckling it, muscle bundles on shoulders, haunches and thighs,
   tendons over every joint, and root arms that grip the wheel hub and rim.
   cover 0..1: how much root covers the steel (0.35 light, 0.8 heavy). */
function spindle(c,p0,p1,p2,w,fill,grain,bulge=1){
 const N=12,L=[],R=[];
 for(let i=0;i<=N;i++){const s=i/N,u=1-s,x=u*u*p0[0]+2*u*s*p1[0]+s*s*p2[0],y=u*u*p0[1]+2*u*s*p1[1]+s*s*p2[1],
  dx=2*u*(p1[0]-p0[0])+2*s*(p2[0]-p1[0]),dy=2*u*(p1[1]-p0[1])+2*s*(p2[1]-p1[1]),d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,ww=w*bulge*Math.pow(Math.sin(Math.PI*s),.6)/2;
  L.push([x+nx*ww,y+ny*ww]);R.push([x-nx*ww,y-ny*ww])}
 poly(c,L.concat(R.reverse()),fill);
 if(grain){c.beginPath();for(let i=1;i<N;i++){const a=L[i],b=R[N-i];const mx=a[0]*.5+b[0]*.5,my=a[1]*.5+b[1]*.5;i===1?c.moveTo(mx,my):c.lineTo(mx,my)}c.lineWidth=.9;c.strokeStyle=grain;c.stroke()}}
/* steel bone: two rails with zigzag bracing between hip and knee */
function bone(c,a,b,w,col){
 const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy),ax=dx/d,ay=dy/d,nx=-ay*w/2,ny=ax*w/2;
 c.lineCap='round';c.beginPath();c.moveTo(a[0]+nx,a[1]+ny);c.lineTo(b[0]+nx,b[1]+ny);c.moveTo(a[0]-nx,a[1]-ny);c.lineTo(b[0]-nx,b[1]-ny);c.lineWidth=2.6;c.strokeStyle=col;c.stroke();
 const n=Math.round(d/9);c.beginPath();for(let i=0;i<n;i++){const s0=i/n,s1=(i+1)/n,x0=a[0]+dx*s0,y0=a[1]+dy*s0,x1=a[0]+dx*s1,y1=a[1]+dy*s1,sg=i%2?1:-1;c.moveTo(x0+nx*sg,y0+ny*sg);c.lineTo(x1-nx*sg,y1-ny*sg)}c.lineWidth=1.2;c.strokeStyle=STEEL2;c.stroke()
 ell(c,b[0],b[1],w*.62,w*.62,'#6e7b85');ell(c,b[0],b[1],w*.22,w*.22,'#c5ced4')}
function body(c,t,ph,stride,cover,a,d,sit){
 const dm=Math.max(0,Math.min(1,d||0)),wear=dm<.34?0:Math.min(1,(dm-.34)/.66),BARK=mix('#a8896a','#8c7a58',wear*.5),BARK2=mix('#6d5841','#5a4a34',wear*.4),cv=Math.max(.2,Math.min(1,cover))*(1-.3*wear),keep=1-wear*.75,
  bob=sit?58+Math.sin(t*1.2)*-.8:(stride?Math.abs(Math.sin(ph*TAU*2))*-2.5:Math.sin(t*1.2)*-.8)+(dm>.9?9:wear*4),at=a||0;
 const hips=[[-92,-106,0,1],[-74,-102,.5,1],[62,-108,.5,-1],[80,-105,0,-1]];
 const FL=BARK,FD=BARK2;
 const legAt=(i,far)=>{const [hx,hy0,po,bd]=hips[i],hy=hy0+bob,f=sit?[0,0]:foot(ph+po,stride*(i===3&&wear>.4?.55:1),28*(i===3&&wear>.4?.35:1)),fx=hx+f[0]+(sit?(i>1?30:-30):(i>1?6:-6)),fy=f[1],k=ik(hx,hy,fx,fy,62,64,bd),kx=k[0],ky=k[1],ftx=k[2],fty=k[3];
  const col=far?dark(FL,.2):FL,dk=far?dark(FD,.32):FD,steel=far?dark(STEEL,.25):STEEL;
  // knee flexion: 0 straight, 1 folded
  const v1=[hx-kx,hy-ky],v2=[ftx-kx,fty-ky],ang=Math.acos(Math.max(-1,Math.min(1,(v1[0]*v2[0]+v1[1]*v2[1])/(Math.hypot(...v1)*Math.hypot(...v2)||1)))),flex=1-ang/PI;
  // steel bones
  bone(c,[hx,hy],[kx,ky],12,steel);bone(c,[kx,ky],[ftx,fty-3],10,steel);
  // steel foot plate
  poly(c,[[ftx-9,fty-3],[ftx+17,fty-3],[ftx+20,fty+1],[ftx-9,fty+1]],dark('#6e7b85',far?.25:0));
  // thigh muscle: bulges when the knee folds (front for fore legs, back for hind)
  const sd=bd,tn=[-(ky-hy),kx-hx],tl=Math.hypot(...tn)||1,nn=[tn[0]/tl*sd,tn[1]/tl*sd];
  const nS=cv>.55?4:2,wT=(15+cv*22)*(1+.45*flex);
  for(let s=0;s<nS;s++){const o=(s/(nS-1||1)-.5)*wT*.55,m=[(hx+kx)/2+nn[0]*(wT*.28)+tn[0]/tl*o*.2,(hy+ky)/2+nn[1]*(wT*.28)+tn[1]/tl*o*.2];
   spindle(c,[hx+nn[0]*o*.2,hy+nn[1]*o*.2],[m[0]+nn[0]*wT*.16,m[1]+nn[1]*wT*.16],[kx-nn[0]*2,ky-nn[1]*2],wT/nS*1.5,s%2?col:mix(col,FD,.4),dk)}
  // shin muscle: swells as the leg extends
  const sn=[-(fty-ky),ftx-kx],sl=Math.hypot(...sn)||1,sm=[sn[0]/sl*-sd,sn[1]/sl*-sd],wS=(10+cv*15)*(1+.5*(1-flex));
  for(let s=0;s<(cv>.55?3:2);s++){const o=(s-.5)*wS*.4,mid=[(kx+ftx)/2+sm[0]*wS*.25,(ky+fty)/2+sm[1]*wS*.25];
   spindle(c,[kx+sm[0]*o*.2,ky+sm[1]*o*.2],[mid[0]+sm[0]*wS*.12+sn[0]/sl*o*.2,mid[1]+sm[1]*wS*.12+sn[1]/sl*o*.2],[ftx,fty-8],wS/2*1.4,s%2?col:mix(col,FD,.4),dk)}
  // tendons: a cord over the knee and a long one down the back of the shin to the foot
  c.lineCap='round';c.strokeStyle=mix(FL,'#d8cdb4',.35);c.lineWidth=1.8;
  c.beginPath();c.moveTo(hx+nn[0]*4,hy+nn[1]*4);c.quadraticCurveTo(kx+nn[0]*14,ky+nn[1]*8,kx+sm[0]*-3,ky+sm[1]*-3+8);c.stroke();
  c.beginPath();c.moveTo(kx+sm[0]*6,ky+sm[1]*6);c.lineTo(ftx+sm[0]*3,fty-10);c.stroke();
  // knee knot where the roots cinch the joint
  ell(c,kx,ky,10+cv*3,10+cv*3,col);coil(c,kx-8,ky-5,kx+8,ky+5,14,3,dk,.2);
  // hip muscle mass
  ell(c,hx,hy,(9+cv*11),(11+cv*10),col);ell(c,hx+sd*-2,hy-2,(6+cv*7),(7+cv*7),mix(col,FD,.35));
  // root claws gripping the foot plate
  for(const d of[-1,0,1])taper(c,[ftx+8,fty-4],[ftx+12+d*3,fty],[ftx+18+d*8,fty+2],6,2.2,col,null)};
 legAt(0,1);legAt(3,1);
 // tail vane arm and vane
 const sw=Math.sin(t*.9)*.05,tx=-122,ty=-112+bob;
 c.save();c.translate(tx,ty);c.rotate(-.12+sw+wear*.5);line(c,0,0,-52,-8,3.4,STEEL);line(c,-4,3,-50,-6,1,STEEL2);
 poly(c,[[-50,-10],[-96,-34],[-110,-12],[-100,6],[-56,-1]],'#9aa8b2');poly(c,[[-62,-9],[-96,-24],[-100,-10],[-92,0],[-64,-3]],'#b4c0c8');
 poly(c,[[-96,-34],[-110,-12],[-103,-14],[-90,-30]],RUST);
 // a root cord running from the spine to the vane, like a tail tendon
 c.beginPath();c.moveTo(6,2);c.quadraticCurveTo(-30,6,-54,-4);c.lineWidth=4.5;c.strokeStyle=BARK;c.stroke();c.lineWidth=1;c.strokeStyle=BARK2;c.stroke();
 c.restore();
 // tower spine, buckled under the squeeze
 const x0=-118,x1=86,tb=x=>-84+(x-x0)/(x1-x0)*-26+bob,tt=x=>-124+(x-x0)/(x1-x0)*-3+bob;
 const bandN=Math.round(5+cv*6),bx=i=>-104+i*(186/(bandN-1));
 const pinch=x=>{let m=0;for(let i=0;i<bandN;i++){const d=Math.abs(x-bx(i));if(d<9)m=Math.max(m,(1-d/9)*(2+cv*3.6))}return m};
 const rail=(f,sg,col,w)=>{c.beginPath();for(let x=x0;x<=x1;x+=3){const y=f(x)+sg*pinch(x);x===x0?c.moveTo(x,y):c.lineTo(x,y)}c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.stroke()};
 const bays=9;
 c.lineCap='round';c.lineWidth=1.7;c.strokeStyle=STEEL2;c.beginPath();for(let i=0;i<bays;i++){const xa=x0+(x1-x0)*i/bays,xb=x0+(x1-x0)*(i+1)/bays;c.moveTo(xa,tb(xa));c.lineTo(xb,tt(xb));c.moveTo(xa,tt(xa));c.lineTo(xb,tb(xb))}c.stroke();
 c.strokeStyle=STEEL;c.beginPath();for(let i=0;i<bays;i++){const xa=x0+(x1-x0)*i/bays;c.moveTo(xa,tb(xa));c.lineTo(xa,tt(xa))}c.stroke()
 rail(tt,1,STEEL,3.8);rail(tb,-1,'#778590',3.8);
 // belly muscle: a layered bundle of fused roots, thicker with cover
 const bw=12+cv*16;
 for(let s=0;s<4;s++){const o=(s-1.5)*bw*.22;spindle(c,[-112,-92+bob+o*.5],[-10,-70+bob+o],[80,-98+bob+o*.4],bw*.62,s%2?BARK:mix(BARK,BARK2,.45),BARK2,1)}
 // flat fused bands crossing the tower in a lattice
 for(let i=0;i<bandN;i++){if(H(i*3.7+2)<wear*.5)continue;const x=bx(i),ya=tt(x)+pinch(x)*.6,yb=tb(x)-pinch(x)*.6,w=5+cv*5;
  taper(c,[x-8,ya-1],[x+3,(ya+yb)/2],[x+10,yb+1],w,w*.78,i%2?BARK:mix(BARK,BARK2,.3),BARK2);
  if(cv>.5)taper(c,[x+9,ya-1],[x-3,(ya+yb)/2],[x-9,yb+1],w*.8,w*.7,i%2?mix(BARK,BARK2,.3):BARK,BARK2)}
 // spine cord along the top rail
 taper(c,[-108,tt(-108)-1],[-10,tt(-10)-4],[78,tt(78)-2],5,3,BARK,BARK2);
 // shoulder and haunch muscle masses
 const mass=(x,y,rx,ry)=>{ell(c,x,y,rx,ry,BARK);for(let g=-2;g<=2;g++)spindle(c,[x-rx*.7,y+g*ry*.3],[x,y+g*ry*.5],[x+rx*.7,y+g*ry*.3],ry*.5,g%2?BARK:mix(BARK,BARK2,.35),BARK2)};
 mass(-88,-108+bob,12+cv*13,14+cv*11);mass(68,-110+bob,11+cv*12,13+cv*10);
 // neck: muscle bundle from the shoulder up to the wheel
 for(let s=0;s<3;s++){const o=(s-1)*5*(.7+cv*.6);spindle(c,[54+o,-104+bob],[92+o*.4,-122+bob],[96+o*.3,-158+bob],14+cv*12,s%2?BARK:mix(BARK,BARK2,.4),BARK2)}
 coil(c,60,-108+bob,96,-154+bob,16+cv*6,4,BARK2,.2);
 legAt(1,0);legAt(2,0);
 // wheel, turned by root arms
 const wx=98,wy=-168+bob+wear*3,R=48,rot=sit?.5:t*.55+at*2.5;
 c.lineWidth=2;c.strokeStyle=STEEL;c.beginPath();c.arc(wx,wy,R,0,TAU);c.stroke();c.beginPath();c.arc(wx,wy,R*.56,0,TAU);c.stroke();
 const slat=(col,pick)=>{c.beginPath();for(let i=0;i<24;i++){if(i===7||H(i*1.9+5)<wear*.5||!pick(i))continue;const an=rot+i/24*TAU,ca=Math.cos(an),sa=Math.sin(an),P=(x,y)=>[wx+x*ca-y*sa,wy+x*sa+y*ca];
   const q=[P(10,-2.2),P(R-1,-3.6),P(R-1,3.6),P(10,2.2)];c.moveTo(q[0][0],q[0][1]);for(let k=1;k<4;k++)c.lineTo(q[k][0],q[k][1]);c.closePath()}c.fillStyle=col;c.fill()};
 slat('#9aa8b2',i=>i%3!==0);slat('#7f8d97',i=>i%3===0);
 c.beginPath();for(let i=0;i<24;i+=5){if(i===7||H(i*1.9+5)<wear*.5)continue;const an=rot+i/24*TAU,ca=Math.cos(an),sa=Math.sin(an);c.moveTo(wx+R*.35*ca,wy+R*.35*sa);c.lineTo(wx+R*.85*ca,wy+R*.85*sa)}c.lineWidth=2;c.strokeStyle=RUST;c.stroke();
 // root arms from the neck: one grips the rim from below, one reaches over the hub
 const grip=(p0,p1,p2,w,fx,fy,ang)=>{spindle(c,p0,p1,p2,w,BARK,BARK2,1);for(let d=-1;d<=1;d++)taper(c,[fx,fy],[fx+Math.cos(ang+d*.7)*7,fy+Math.sin(ang+d*.7)*7],[fx+Math.cos(ang+d*1.1)*14,fy+Math.sin(ang+d*1.1)*14],5,2,BARK,null)};
 const pulse=1+Math.sin(t*.55*8)*.04*cv;
 grip([86,-150+bob],[74,-126+bob],[wx-R*.62,wy+R*.62],9+cv*8,wx-R*.66,wy+R*.7,-.9);
 grip([104,-150+bob],[134,-138+bob],[wx+R*.82,wy+R*.5],8+cv*7,wx+R*.88,wy+R*.52,-2.2);
 // root band hugging a stretch of the rim
 c.beginPath();c.arc(wx,wy,R+1.5,.4,1.7);c.lineWidth=4+cv*3;c.strokeStyle=BARK;c.lineCap='round';c.stroke();
 ell(c,wx,wy,9+cv*5,9+cv*5,BARK);ell(c,wx,wy,4,4,BARK2);
 for(let i=0;i<4;i++){const a=i/4*TAU+.5+Math.sin(t*.3)*.1;taper(c,[wx,wy],[wx+Math.cos(a)*20,wy+Math.sin(a)*20+3],[wx+Math.cos(a+.5)*36,wy+Math.sin(a+.5)*36],5+cv*3,2,BARK,null)}
 // canopy on the back
 taper(c,[-70,-120+bob],[-62,-146+bob],[-44,-166+bob],30,20,BARK,BARK2);taper(c,[-30,-124+bob],[-20,-146+bob],[-12,-164+bob],18,13,BARK,BARK2);
 if(sit){canopy(c,-30,-176+bob,132,52,t,3,1,0);canopy(c,30,-166+bob,70,34,t,11,1,0)}else canopy(c,-38,-176+bob+at*-3,88,36,t,3,keep,wear);
 for(let i=0;i<9;i++)hang(c,-110+i*18,-158+bob+H(i)*8,(34+H(i+4)*28)*(H(i+7)<wear*.6?.25:1),t,i,1.8);
 // a snapped brace dangling from the tower
 if(wear>.5){const sg=Math.sin(t*1.7)*3;c.beginPath();c.moveTo(-20,-98+bob);c.quadraticCurveTo(-14+sg,-80+bob,-8+sg*1.5,-62+bob);c.lineWidth=1.8;c.strokeStyle=STEEL;c.lineCap='round';c.stroke()}}


/* Seated: the fig has swallowed the frame. Legs folded under the tower and buried in roots, pillar roots grown from the canopy into the ground, the wheel jammed and overgrown, a bigger canopy. */
function seated(c,t){
 const bob=58+Math.sin(t*1.2)*-.8,CV=.9,MOSS=['#3f7a3a','#4f8c42','#659f4e'];
 // pillar roots from the canopy down into the ground, behind the body
 for(let i=0;i<7;i++){const x=-150+i*46+(H(i+2)-.5)*14,y0=-112+bob*.4-H(i)*10;taper(c,[x,y0],[x+(H(i+5)-.5)*26,y0*.4],[x+(H(i+8)-.5)*14,2],7+H(i+1)*4,11+H(i+3)*5,mix(BARK2,'#4a3a2a',.25),'#4a3a2a')}
 body(c,t,0,0,CV,0,0,1);
 // root mat over the folded legs and the belly
 const SOIL='#5c4630',SOIL2='#76603f';
 for(let i=0;i<7;i++){const x=-135+i*45+(H(i+20)-.5)*10,dx=(i%2?1:-1)*(10+H(i+4)*20);taper(c,[x,-30+bob*.12],[x+dx*.5,-14],[x+dx,3],7+H(i)*3,16+H(i+6)*7,i%2?BARK:mix(BARK,BARK2,.4),BARK2)}
 // wheel: jammed, roots lashed across the slats, leaves in the rim
 const wx=98,wy=-168+bob,R=48;
 for(let i=0;i<8;i++){const a=.2+i*.8,r1=R*(.9+H(i+30)*.12);taper(c,[wx,wy],[wx+Math.cos(a+.4)*R*.5,wy+Math.sin(a+.4)*R*.5],[wx+Math.cos(a)*r1,wy+Math.sin(a)*r1],10,5,i%2?BARK:mix(BARK,BARK2,.35),BARK2)}
 c.beginPath();c.arc(wx,wy,R+1,-.5,TAU-1.2);c.lineWidth=6;c.strokeStyle=BARK;c.lineCap='round';c.stroke();
 c.beginPath();c.arc(wx,wy,R*.56,.8,4.4);c.lineWidth=4;c.strokeStyle=BARK2;c.stroke();
 for(let i=0;i<10;i++){const a=H(i*2.1+80)*TAU,r=R*(.35+H(i+19)*.6);ell(c,wx+Math.cos(a)*r,wy+Math.sin(a)*r,9+H(i+5)*7,6+H(i+7)*4,MOSS[i%3])}
 for(let i=0;i<26;i++){const a=H(i*1.3+40)*TAU,r=R*(.5+H(i+9)*.55);leaf(c,wx+Math.cos(a)*r,wy+Math.sin(a)*r,10+H(i+3)*6,3.4,a+1.2,LEAF[1+(i%3)])}
 ell(c,wx,wy,11,11,BARK);ell(c,wx,wy,4.5,4.5,BARK2);
 for(let i=0;i<5;i++)hang(c,wx-34+i*17,wy+R*.78,-wy-R*.78-2,t,i+30,2.6);
 // moss cushions along the tower, and vines draped over the vane
 for(let i=0;i<9;i++){const x=-100+i*22+(H(i+90)-.5)*8,y=-70+bob+H(i+91)*-4-i*1.6;ell(c,x,y,13+H(i+92)*6,5+H(i+93)*3,MOSS[i%3])}
 for(let i=0;i<4;i++){const x=-150-i*24,y=-40+bob*.05-i*3;taper(c,[x+10,-56-i*2],[x-4,-30],[x-8+H(i+95)*8,2],4,3,BARK2,null);for(let k=0;k<3;k++)leaf(c,x-4+k*3,-50+k*9-i*2,9,3,.9+k*.5,LEAF[(i+k)%4])}
 ell(c,-198,-6,26,6,MOSS[0]);
 // ground: soil mound with moss and ferns, hiding the feet
 ell(c,-6,3,182,15,SOIL);ell(c,-6,0,170,10,SOIL2);
 for(let i=0;i<14;i++){const x=-160+i*24.5+(H(i+50)-.5)*8;ell(c,x,-1-H(i+51)*3,12+H(i+52)*10,5+H(i+53)*3,MOSS[i%3])}
 for(let i=0;i<10;i++){const x=-150+i*33+(H(i+60)-.5)*10;for(let k=-1;k<=1;k++)leaf(c,x,-1,16+H(i+k+61)*8,3.4,-PI/2+k*.55+Math.sin(t*1.2+i)*.05,LEAF[(i+k+3)%4])}
 // small figs among the roots
 for(let i=0;i<6;i++)ell(c,-100+i*38+H(i+70)*10,-10-H(i+71)*14,3,3,i%2?FIG:'#c4532e')}

function draw(c,t,w,a,d,o){
 const cover=o&&o.cover!=null?o.cover:.4,at=a||0,ph=(t*.7)%1;
 c.save();
 if(at>0){c.translate(-95,0);c.rotate(-.11*Math.min(1,at));c.translate(95,0)} // rear up, front legs lift
 body(c,t,ph,w?46:0,cover,at,d);
 c.restore()}
return{draw,seated,meta:{hb:225,spread:165,note:'feet at 0,0, faces +x, about 215 units tall'}}})();

DRAW.windmill=(c,t,w,a,d)=>{c.scale(1.35,1.35);WWART.draw(c,t,w,a,d,{})};DRAW.windmillseat=(c,t)=>{c.scale(1.35,1.35);WWART.seated(c,t)};Object.assign(AMETA,{windmill:{hb:290,ps:.4,lc:'#6d5841'}});Object.assign(P.windmill,AMETA.windmill);
