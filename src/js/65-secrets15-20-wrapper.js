/*§§ =========================================================================
   65. Secrets 15 to 20: game wrapper    (src/js/65-secrets15-20-wrapper.js)
   Bakes the art, death/leap animation and the portrait for each secret.
   ========================================================================= §§*/
/* ---------- game wrapper ---------- */
const {PI,TAU,H,mix,ell,poly,line,leaf,glow,taper}=HP;
const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
function bake(w,h,ox,oy,fn,r=2){const cv=document.createElement('canvas');cv.width=Math.ceil(w*r);cv.height=Math.ceil(h*r);const g=cv.getContext('2d');g.scale(r,r);g.translate(ox,oy);fn(g);return{cv,w,h,ox,oy}}
function blit(c,b){c.drawImage(b.cv,-b.ox,-b.oy,b.w,b.h)}
function bodyXf(c,o,bob,rot){const w=o.walk||0;if(w){const s=Math.sin(w*TAU);c.translate(0,-Math.abs(s)*bob);c.rotate(s*rot)}if(o.hit>0)c.translate(Math.sin(o.hit*40)*3*o.hit,0)}
/* damage: cracks and falling chips, d 0..1 */
function dmg(c,d,t,x0,x1,y0,y1,col,seed){if(!d||d<.05)return;const n=Math.round(d*7);c.save();c.lineCap='round';
 for(let i=0;i<n;i++){const x=x0+(x1-x0)*H(i*3+seed),y=y0+(y1-y0)*H(i*5+seed+1);c.beginPath();c.moveTo(x,y);c.lineTo(x+(H(i+seed)-.5)*26,y+14);c.lineTo(x+(H(i+seed+2)-.5)*30,y+30);c.lineWidth=2;c.strokeStyle='rgba(14,10,8,.7)';c.stroke()}
 for(let i=0;i<Math.round(d*8);i++){const ph=(t*.5+H(i+seed))%1,x=x0+(x1-x0)*H(i*7+seed),y=y0+(y1-y0)*H(i*2+seed)+ph*70;c.globalAlpha=1-ph;poly(c,[[x-3,y],[x+2,y-4],[x+4,y+2]],col)}c.restore()}
/* death: particles at the feet, age 0..1.2 s, the engine fades and tips the body itself */
const DEATH={tz:['#cfcfc2','#8a8c92','#f2f4f8'],md:['#e9dfc4','#7a4aa8','#2f4f38'],db:['#c4161e','#ff6a3a','#4a423e'],um:['#0b1519','#2f4b50','#a8d8d0'],sk:['#4a3a30','#3a7448','#bfe8ff'],tg:['#d8aa48','#b0603a','#5a3f2c']};
function death(kind,c,t,age){const cols=DEATH[kind],n=26;for(let i=0;i<n;i++){const a=cl(age/1.2),vx=(H(i)-.5)*260,vy=70+H(i+3)*190,x=vx*a,y=-(vy*a-240*a*a)-8;if(y>4)continue;const s=3+H(i+5)*6;c.save();c.globalAlpha=1-a*.8;c.translate(x,y);c.rotate(a*(i%2?6:-5));poly(c,[[-s,s*.4],[-s*.2,-s],[s,-s*.3],[s*.8,s*.6]],cols[i%3]);c.restore()}
 c.save();c.globalAlpha=Math.max(0,.5-age*.4);c.beginPath();c.ellipse(0,0,40+age*140,6+age*10,0,0,TAU);c.lineWidth=5;c.strokeStyle=cols[2];c.stroke();c.restore()}
/* portrait: fit rest pose to a w x h card with a glow; sil = flat dark silhouette */
function portrait(K,c,w,h,t,sil,gl){const [x0,y0,x1,y1]=K.bb,bw=x1-x0,bh=y1-y0,s=Math.min(w*.92/bw,h*.9/bh);
 const draw=g=>{g.save();g.translate(w/2-(x0+x1)/2*s,h*.95-y1*s);g.scale(s,s);K.draw(g,t,{});g.restore()};
 if(sil){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');draw(g);g.globalCompositeOperation='source-in';g.fillStyle='#1d1812';g.fillRect(0,0,w,h);c.drawImage(cv,0,0);return}
 c.save();const gr=c.createRadialGradient(w/2,h*.55,4,w/2,h*.55,Math.max(w,h)*.6);gr.addColorStop(0,gl+'.35)');gr.addColorStop(1,gl+'0)');c.fillStyle=gr;c.fillRect(0,0,w,h);c.restore();draw(c)}


/* leap: o.leap 0..1 = crouch (0-.2), spring and air (.2-.8), landing squash (.8-1). The engine moves x; this lifts and squashes about the feet. */
function leapXf(c,o,hmax){const l=o.leap;if(!(l>0)||l>=1)return;let y=0,sx=1,sy=1,rot=0;
 if(l<.2){const k=sm(l/.2);sy=1-.26*k;sx=1+.16*k}
 else if(l<.8){const u=(l-.2)/.6;y=-hmax*4*u*(1-u);sy=1+.1*Math.sin(u*PI);sx=1-.05*Math.sin(u*PI);rot=(u-.5)*.22}
 else{const k=(l-.8)/.2;sy=.78+.22*sm(k);sx=1.2-.2*sm(k)}
 const lift=-y;c.save&&0;ell(c,0,4,(150-lift*.5)*(l<.8?1:1),9,'rgba(20,14,10,'+Math.max(.15,.4-lift/400)+')');
 c.translate(0,y);c.rotate(rot);c.scale(sx,sy)}
function land(c,age,R=150,col='#d9c9a0'){const a=cl(age/.5);if(a>=1)return;for(let r=0;r<2;r++){const r2=20+a*R+r*24;c.save();c.globalAlpha=Math.max(0,.6-a*.6-r*.12);c.beginPath();c.ellipse(0,-2,r2*1.4,r2*.2,0,0,TAU);c.lineWidth=6-r*2;c.strokeStyle=col;c.stroke();c.restore()}
 for(let k=0;k<14;k++){const an=k/14*TAU,r=10+a*R*.7,x=Math.cos(an)*r,y=-Math.abs(Math.sin(an))*(20+a*50)*(1-a)-4;ell(c,x,y,6*(1-a)+1,5*(1-a)+1,'rgba(220,205,170,'+(.6*(1-a))+')')}}
/* ===== 1. Tatzelwurm ===== */
const TZK={hb:225,bb:[-235,-225,205,8]};
TZK.draw=(c,t,o={})=>{c.save();bodyXf(c,o,3,.015);const bur=o.burrow||0,bst=o.burst||0;
 if(bst>0)TZ.key(c,t,bst);
 else{ if(bur<.97){c.save();c.beginPath();c.rect(-420,-700,840,700);c.clip();c.translate(0,bur*200);const a=o.atk||0;if(a>0){c.translate(Math.sin(a*PI)*24,0);c.transform(1,0,-Math.sin(a*PI)*.1,1,0,0)}TZ.rest(c,t);c.restore()}
  if(bur>.02){const k=sm(bur);poly(c,[[-70,2],[-44,-16*k],[0,-26*k],[46,-16*k],[72,2]],'#6a6e78');poly(c,[[-44,-16*k],[0,-26*k],[46,-16*k],[0,-8*k]],'#9a9ca4');for(let i=0;i<8;i++){const ph=(t*.9+i/8)%1;ell(c,(H(i)-.5)*100,-10*k-ph*40,3+H(i+4)*4,3,'rgba(220,222,230,'+(.6*(1-ph))+')')}}}
 if(!bst)dmg(c,o.d,t,-160,100,-60,-10,'#cdcdc0',1);c.restore()};
TZK.trail=(c,t,len)=>{for(let i=0;i<14;i++){const u=i/13,x=-u*len,ph=(t*3-u*2)%1,h=10+8*Math.sin(u*9+t*6);poly(c,[[x-22,2],[x-8,-h],[x+8,-h*.8],[x+24,2]],i%2?'#6a6e78':'#7c7e86');ell(c,x,-h-ph*30,5,4,'rgba(230,232,238,'+(.5*(1-ph))*(1-u*.7)+')')}};
TZK.crack=(c,age)=>{const a=cl(age/.8);for(let k=0;k<9;k++){const an=k/9*TAU+.3,L=170*sm(a*1.6),x=Math.cos(an)*L,y=Math.sin(an)*L*.14;c.beginPath();c.moveTo(0,0);c.lineTo(x*.5+(H(k)-.5)*12,y*.5);c.lineTo(x,y);c.lineWidth=3.4*(1-a*.5);c.strokeStyle='rgba(18,14,22,'+(1-a)+')';c.stroke()}
 for(let k=0;k<10;k++){const an=k*.7,r=30+age*110*(.5+H(k)),y=-Math.abs(Math.sin(age*5+k))*30*(1-a);if(a<1)poly(c,[[Math.cos(an)*r-4,y+2],[Math.cos(an)*r,y-5],[Math.cos(an)*r+5,y+2]],'#8a8c92')}};
TZK.portrait=(c,w,h,t,sil)=>portrait(TZK,c,w,h,t,sil,'rgba(214,224,240,');


/* ---- Tatzelwurm dive: bursts out, rises, turns, plunges onto a crowd and drags a human under. Body follows the path smoothly. ---- */
const tzTab={};
function tzPath(dx,Hh){const key=dx+'|'+Hh;if(tzTab[key])return tzTab[key];const N=48,P=[],cum=[0];for(let i=0;i<=N;i++){const u=i/N;P.push([dx*u,-4*Hh*u*(1-u)])}
 for(let i=1;i<=N;i++)cum.push(cum[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const A=cum[N],n0=Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1]),n1=Math.hypot(P[N][0]-P[N-1][0],P[N][1]-P[N-1][1]);
 const ts=[(P[1][0]-P[0][0])/n0,(P[1][1]-P[0][1])/n0],te=[(P[N][0]-P[N-1][0])/n1,(P[N][1]-P[N-1][1])/n1];return tzTab[key]={P,cum,A,ts,te,N}}
function tzAt(T,s){if(s<=0)return[T.P[0][0]+T.ts[0]*s,T.P[0][1]+T.ts[1]*s];if(s>=T.A)return[T.P[T.N][0]+T.te[0]*(s-T.A),T.P[T.N][1]+T.te[1]*(s-T.A)];let i=0;while(T.cum[i+1]<s)i++;const f=(s-T.cum[i])/(T.cum[i+1]-T.cum[i]);return[T.P[i][0]+(T.P[i+1][0]-T.P[i][0])*f,T.P[i][1]+(T.P[i+1][1]-T.P[i][1])*f]}
const PR=.667;
function tzHead(T,Lb,p){if(p<PR){const u=p/PR;return T.A/2*(1-(1-u)*(1-u))}const q=(p-PR)/(1-PR);return T.A/2+(T.A/2+Lb+10)*(q*q*.7+q*.3)}
/* p 0..1 (rise 0.7 s to p .667, dive 0.35 s). impact returns the p at which the head reaches the ground at dx */
TZK.diveInfo=(o={})=>{const dx=o.dx||320,Hh=o.H||(o.wild?280:420),Lb=o.wild?240:330,T=tzPath(dx,Hh);let lo=PR,hi=1;for(let i=0;i<30;i++){const m=(lo+hi)/2;if(tzHead(T,Lb,m)<T.A)lo=m;else hi=m}return{impactP:lo,A:T.A}};
function tzRoots(c,pts,t,wild){const a=pts[0],b=pts[4],dx=a[0]-b[0],dy=a[1]-b[1],d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,n=wild?5:8;for(let i=0;i<n;i++){const sp=(i/(n-1)-.5)*1.5,L=(wild?26:44)+H(i)*28,ang=Math.atan2(uy,ux)+sp,sw=Math.sin(t*5+i*1.7)*8;c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(a[0]+Math.cos(ang)*L*.55+sw*-Math.sin(ang),a[1]+Math.sin(ang)*L*.55+sw*Math.cos(ang),a[0]+Math.cos(ang+sp*.5)*L,a[1]+Math.sin(ang+sp*.5)*L+10);c.lineWidth=wild?2.4:3.4-i%3*.6;c.strokeStyle=i%2?'#b9a07a':'#8c7048';c.lineCap='round';c.stroke()}}
/* head: the edelweiss flower seen along the flight path; petals swept back while rising (sw 0), spearing forward in the dive (sw 1) */
function tzHeadDraw(c,x,y,R,t,an,sw){c.save();c.translate(x,y);c.rotate(an);const dir=-.95+1.9*sw,col=['#e4e6d8','#f6f6ee','#fffffc'];
 const disc=()=>{ell(c,R*.05,0,R*.17,R*.36,'#2a2236');for(let k=0;k<14;k++){const a2=k*2.4+t*.4,rr=R*.03+k*R*.02;ell(c,R*.05+Math.cos(a2)*rr*.4,Math.sin(a2)*rr,R*.035,R*.035,k%3?'#e8c84a':'#fff2a8')}};
 if(sw>.5)disc();
 for(let ring=0;ring<3;ring++){const n=15-ring*3,len=R*(1.05-ring*.2)*(1+sw*.15);for(let k=0;k<n;k++){const ph=k/n*TAU+ring*.3,sn=Math.sin(ph),ay=sn*.85,ang=Math.atan2(ay,dir*(.8+.3*Math.cos(ph*2)));leaf(c,0,sn*R*.3,len,R*.11*(1-ring*.1),ang+Math.sin(t*4+k)*.04,col[ring])}}
 if(sw<=.5)disc();c.restore()}
TZK.dive=(c,t,o={})=>{const dx=o.dx||320,wild=!!o.wild,Hh=o.H||(wild?280:420),Lb=wild?240:330,T=tzPath(dx,Hh),p=cl(o.p||0),hs=tzHead(T,Lb,p),N=wild?26:56,k=wild?.7:1,pts=[];
 for(let i=0;i<N;i++){const s=i/(N-1);pts.push(tzAt(T,hs-(1-s)*Lb))}
 c.save();c.beginPath();c.rect(-400,-1000,dx+800,1000);c.clip();
 TZ.parts.body(c,pts,s=>(38-s*14-(s>.9?4:0))*k*(s<.4?.1+.9*sm(s/.4):1),t,wild?.5:1.1);
 tzRoots(c,pts,t,wild);
 const h=pts[N-1],g=pts[N-2],an=Math.atan2(h[1]-g[1],h[0]-g[0]);
 tzHeadDraw(c,h[0]+Math.cos(an)*8,h[1]+Math.sin(an)*8,wild?46:70,t,an,sm((p-.6)/.2));c.restore()};
TZK.burstFx=(c,age)=>{const a=cl(age/.8);if(a>=1)return;ell(c,0,2,46+a*30,8,'#4a4a52');ell(c,0,1,34+a*20,6,'#2a2630');
 for(let k=0;k<16;k++){const tt=a*1.1,vx=(H(k)-.5)*220,vy=140+H(k+9)*200,x=vx*tt*.7,y=-(vy*tt-300*tt*tt),sz=4+H(k+3)*6;if(y>2)continue;c.save();c.translate(x,y);c.rotate(tt*(k%2?6:-5));poly(c,[[-sz,sz*.4],[-sz*.3,-sz],[sz,-sz*.3],[sz*.8,sz*.6]],k%2?'#8a8c92':'#6a6e78');c.restore()}
 for(let r=0;r<3;r++){const r2=20+a*140+r*22;c.save();c.globalAlpha=Math.max(0,.55-a*.5-r*.1);c.beginPath();c.ellipse(0,-3,r2,r2*.13,0,0,TAU);c.lineWidth=6-r;c.strokeStyle='#f2f4f8';c.stroke();c.restore()}};
/* heavy landing on the crowd, age 0..1 s; origin at the impact point */
TZK.crash=(c,age)=>{const a=cl(age/1);if(a>=1)return;glow(c,0,-20,130*(1-a)+30,'rgba(255,245,220,',.7*(1-a));ell(c,0,2,70+a*50,12,'#3a3a42');ell(c,0,1,50+a*30,8,'#1a161e');
 for(let k=0;k<10;k++){const an=k/10*TAU+.2,L=40+a*150,x=Math.cos(an)*L,y=Math.sin(an)*L*.14;c.beginPath();c.moveTo(0,0);c.lineTo(x*.5,y*.5);c.lineTo(x,y);c.lineWidth=3*(1-a*.6);c.strokeStyle='rgba(18,14,22,'+(1-a)+')';c.stroke()}
 for(let k=0;k<26;k++){const tt=a*1.2,vx=(H(k)-.5)*400,vy=180+H(k+9)*300,x=vx*tt*.7,y=-(vy*tt-380*tt*tt),sz=4+H(k+3)*8;if(y>2)continue;c.save();c.translate(x,y);c.rotate(tt*(k%2?7:-6));poly(c,[[-sz,sz*.4],[-sz*.3,-sz],[sz,-sz*.3],[sz*.8,sz*.6]],k%3?'#8a8c92':'#cfcfc2');c.restore()}
 for(let r=0;r<4;r++){const r2=24+a*230+r*28;c.save();c.globalAlpha=Math.max(0,.7-a*.65-r*.1);c.beginPath();c.ellipse(0,-3,r2*1.2,r2*.16,0,0,TAU);c.lineWidth=8-r*1.5;c.strokeStyle=r%2?'#f2f4f8':'#d6d9e0';c.stroke();c.restore()}
 for(let k=0;k<14;k++){const ph=(a*1.1+k/14)%1;ell(c,(H(k)-.5)*260*(.3+a),-6-ph*110,8+H(k+4)*8,6,'rgba(236,238,244,'+(.55*(1-ph))+')')}};
/* the hole that takes a human under (hold 0.6 s): draw hole, then the human clipped and sunk, then rim */
TZK.hole=(c,t,age,hold=.6)=>{const e=sm(cl(age/.12)),f=1-sm(cl((age-hold)/.25));if(f<=0)return;c.save();c.globalAlpha=f;ell(c,0,3,38*e,8*e,'#14101a');ell(c,0,2,30*e,6*e,'#05030a');for(let k=0;k<8;k++){const an=k/8*TAU;poly(c,[[Math.cos(an)*38*e-4,2+Math.sin(an)*7*e],[Math.cos(an)*38*e,-4+Math.sin(an)*7*e],[Math.cos(an)*38*e+5,2+Math.sin(an)*7*e]],'#8a8c92')}c.restore()};
TZK.sink=(age,hold=.6)=>{const a=cl(age/.2),b=cl((age-hold+.15)/.15);return 100*sm(a)*(1-sm(b))};
TZK.clip=c=>{c.beginPath();c.rect(-300,-400,600,400);c.clip()};
TZK.stun=(c,t,age,h=-88)=>{const a=cl(age/1);if(a>=1)return;c.save();c.globalAlpha=1-sm(cl((a-.75)/.25));for(let i=0;i<5;i++){const an=t*7+i/5*TAU,x=Math.cos(an)*20,y=h+Math.sin(an)*5,s=5+Math.sin(an)*1.5;poly(c,[[x,y-s],[x+s*.35,y-s*.35],[x+s,y],[x+s*.35,y+s*.35],[x,y+s],[x-s*.35,y+s*.35],[x-s,y],[x-s*.35,y-s*.35]],i%2?'#ffe27a':'#fff2b0')}c.restore()};
/* ===== 2. Mandrake ===== */
const MDK={hb:130,bb:[-122,-125,122,15]};
MDK.draw=(c,t,o={})=>{c.save();if(o.hit>0)c.translate(Math.sin(o.hit*40)*3*o.hit,0);leapXf(c,o,95);
 if(o.reroot>0&&o.reroot<.7){MD2.noRings(1);MD2.key(c,t,.62*(1-o.reroot/.7),null);MD2.noRings(0)}
 else if(o.frz){MDK.frenzy(c,t,o)}
 else if(o.tear>0||o.shriek>0){MD2.noRings(0);MD2.key(c,t,.625*cl(o.tear||0)+.375*cl(o.shriek||0),null)}
 else{const a=o.atk||0,lp=o.leap||0,b=lp>.2&&lp<.8?Math.min(sm((lp-.2)/.08),sm((.8-lp)/.08)):0;if(a>0)c.transform(1,0,Math.sin(a*PI)*.22,1,0,0);
  if(b>0){c.save();c.globalAlpha=1-b;MD2.rest(c,t);c.restore();c.save();c.globalAlpha=b;c.scale(.5,.5);MD2.noRings(2);MD2.key(c,t,.625,null);MD2.noRings(0);c.restore()}else MD2.rest(c,t);if(o.reroot>=.7)MDK.pop(c,(o.reroot-.7)/.3*.5);
  dmg(c,o.d,t,-90,90,-100,-20,'#2f4f38',2);if(o.guard)MDK.guard(c,t)}
 c.restore()};
/* frenzy body = the approved concept (MD2.key) cut into baked layers: crown, core, root limbs (each baked pointing along +x from its shoulder), posed in stop-motion jerks. No face marks. */
MDK.fzBake=()=>{const M=MD2,C=M.C,R=1.5,PI=Math.PI,mk=(w,h)=>{const cv=document.createElement('canvas');cv.width=Math.ceil(w*R);cv.height=Math.ceil(h*R);const g=cv.getContext('2d');g.scale(R,R);return[cv,g]},Z={R,limbs:[]};
 const L=[[PI/2-.05,100,26,1,-30,-155],[PI/2+.5,94,22,1,-24,-153],[PI/2-.6,92,22,1,-18,-152],[PI/2+.2,70,14,1,0,-156],[PI/2-.3,76,14,1,6,-155],[PI/2+1.05,84,18,0,-16,-160],[PI/2-1.15,82,18,0,16,-160],[PI*.95,66,14,0,-24,-158],[PI*.05,66,14,0,24,-158],[PI*1.18,56,11,0,-26,-166],[-PI*.18,56,11,0,26,-166],[-PI*.3,60,12,0,20,-170],[PI*1.32,52,10,0,-20,-170]];
 L.forEach(([a,len,w,leg,sx,sy],i)=>{const Ln=len*1.45*(leg?1:1.15),[cv,g]=mk(Ln*1.5+60,Ln*1.7+60),ox=26,oy=Ln*.85+30;g.translate(ox,oy);M.rootB(g,0,0,0,Ln,w*1.55,2,0,i*1.7,i%2?C.ROOT:C.ROOT2);Z.limbs.push({cv,ox,oy,a,Ln,leg,sx,sy,i})});
 {const [cv,g]=mk(110,90);g.translate(55,24);
  g.beginPath();g.moveTo(-34,50);g.bezierCurveTo(-52,20,-30,-12,-8,-10);g.bezierCurveTo(12,-14,40,18,32,50);g.bezierCurveTo(10,60,-12,60,-34,50);g.fillStyle=C.ROOT2;g.fill();
  g.beginPath();g.moveTo(-26,46);g.bezierCurveTo(-38,22,-20,-6,-4,-4);g.bezierCurveTo(14,-6,30,20,24,46);g.fillStyle=C.ROOT;g.fill();
  for(let k=0;k<5;k++){g.beginPath();g.moveTo(-30+k*3,8+k*9);g.quadraticCurveTo(0,14+k*9,30-k*3,6+k*9);g.lineWidth=1.3;g.strokeStyle=C.ROOT3;g.stroke()}
  Z.core={cv,ox:55,oy:24}}
 Z.crown=[0,.8].map(tt=>{const [cv,g]=mk(280,240),ox=140,oy=200;g.translate(ox,oy);g.scale(.98,.98);M.rosette(g,tt,13,100,1);M.flowers(g,tt,-6,1);return{cv,ox,oy}});
 return Z};
MDK.frenzy=(c,t,o={})=>{const M=MD2,C=M.C,Z=MDK.fz||(MDK.fz=MDK.fzBake()),PI=Math.PI,wd=cl(o.wind||0),sl=cl(o.slam||0),S=1.12,p=1-sl,e=sl>0?(p<.25?sm(p/.25):1-sm((p-.25)/.75)):0,sdU=Math.min(560,(o.sd||260)/S),tf=Math.floor(t*10),tq=i=>Math.floor((t+i*.037)*10)/10;
 const lerp=(a,b,k)=>a+(b-a)*k,al=(a,b,k)=>a+(((b-a+3*PI)%(2*PI))-PI)*k;
 c.save();c.scale(S,S);c.translate((H(tf)-.5)*5*(1-wd),(H(tf+40)-.5)*3);
 ell(c,0,4,150,15,C.SOIL);ell(c,-4,1,100,8,'#140e0c');
 const lean=(wd>0?-26*wd:sl>0?(p<.25?-26*(1-sm(p/.25))+60*sm(p/.25):60*(1-sm((p-.25)/.75))+20*sm((p-.25)/.75)):20+Math.sin(t*3)*6);
 const draw=(l,a,sc,x,y,sy)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(sc,sy||1);c.drawImage(l.cv,-l.ox,-l.oy,l.cv.width/Z.R,l.cv.height/Z.R);c.restore()};
 const pose=l=>{const k=l.i,leg=l.leg,sx=l.sx+(leg?lean*.2:lean*.9),sy=l.sy;let a=l.a,sc=1,th=1;const aw=-PI*.7-(k%4)*.12;
  if(wd>0&&!leg){a=al(l.a,aw,wd);sc=1+.05*wd}
  else if(sl>0&&!leg){const from=p<.25?aw:l.a,fwd=k===8||k===10||k===11||k===5;let tg=.5+(k%3)*.18;if(fwd){tg=Math.atan2(-sy,sdU-sx);const need=Math.hypot(sdU-sx,-sy)/(l.Ln*.9);sc=lerp(1,Math.max(1,need),e);th=1/Math.sqrt(sc)}else sc=1+.25*e;a=al(from,tg,e)}
  else if(wd>0&&leg){a=l.a+Math.sin(tq(k)*8)*.05}
  else if(sl>0&&leg){a=l.a+.05*e}
  else{const j=(H(tf+k*7)-.5)*.34;a=l.a+(leg?j*.2:Math.sin(tq(k)*7+k)*.16+j);sc=1+.07*Math.sin(tq(k)*9+k*2)}
  return[a,sc,sx,sy,th]};
 const back=[],front=[];for(const l of Z.limbs){const ps=pose(l);(l.leg||Math.cos(l.a)<0?back:front).push([l,ps])}
 for(const [l,[a,sc,x,y,th]] of back)draw(l,a,sc,x,y,th);
 draw(Z.core,0,1,lean*.9,-196-0+6,1);
 for(const [l,[a,sc,x,y,th]] of front)draw(l,a,sc,x,y,th);
 {const cr=Z.crown[tf%2];c.save();c.translate(lean*.9+4,-196+8);c.rotate(Math.sin(t*9)*.07+(H(tf)-.5)*.14+lean*.004);c.drawImage(cr.cv,-cr.ox,-cr.oy,cr.cv.width/Z.R,cr.cv.height/Z.R);c.restore()}
 for(let k=0;k<12;k++){const ph=(t*.8+k/12)%1;ell(c,(H(k)-.5)*200+lean*.5,-300+ph*298,2.2+H(k+3)*2.4,2.2,C.SOIL2)}
 c.restore()};

MDK.shriek=(c,age,R=900)=>{for(let k=0;k<4;k++){const a=cl(age*1.1-k*.1);if(a<=0||a>=1)continue;const r=60+a*R;c.save();c.globalAlpha=(1-a)*.7;c.beginPath();c.ellipse(0,-120,r*1.2,r*.7,0,0,TAU);c.lineWidth=7-k;c.strokeStyle=k%2?'#efe2ff':'#c9a8ff';c.stroke();c.restore()}};
MDK.pop=(c,age)=>{const a=cl(age/.5);for(let k=0;k<12;k++){const an=k/12*TAU,r=20+a*80;ell(c,Math.cos(an)*r,-Math.abs(Math.sin(an))*r*.7-4,5*(1-a),4*(1-a),k%2?'#7a4aa8':'#5a4636')}c.save();c.globalAlpha=(1-a)*.5;c.beginPath();c.ellipse(0,0,30+a*110,5+a*10,0,0,TAU);c.lineWidth=4;c.strokeStyle='#c9a8ff';c.stroke();c.restore()};
MDK.land=(c,age)=>land(c,age,130,'#c9a8ff');MDK.guard=(c,t)=>{glow(c,0,-60,130,'rgba(200,170,255,',.28+.08*Math.sin(t*4))};
MDK.portrait=(c,w,h,t,sil)=>portrait(MDK,c,w,h,t,sil,'rgba(170,130,230,');

/* ===== 3. Dragon-Blood Tree ===== */
const DBK={hb:378,bb:[-270,-378,270,22]};
let DBCR=null;
DBK.bake=()=>{};
DBK.draw=(c,t,o={})=>{c.save();leapXf(c,o,130);c.scale(.78,.78);bodyXf(c,o,0,0);if(o.hit>0)c.translate(0,0);
 if(o.burst>0)DB2.key(c,t,o.burst,null);
 else{const s=cl(o.charge||0,0,5),k=Math.floor(Math.min(4.999,s)),f=s-k,step=(k+sm(cl(f*3)))/5,ch=s>=5?1:step;
  DB2.draw(c,t,ch,sm(Math.sin(cl(o.atk||0)*PI))*.3,.3+.5*ch*.3+Math.sin(t*1.5)*.1+(o.atk?.2:0));
  dmg(c,o.d,t,-80,80,-200,-20,'#4a423e',3)}
 c.restore()};
DBK.land=(c,age)=>{land(c,age,190,'#ff6a3a');for(let k=0;k<8;k++){const ph=cl(age/.6),x=(H(k)-.5)*150,y=-ph*60*(.5+H(k+2));ell(c,x,y-4,2.4,2.4,'rgba(255,150,60,'+(1-ph)+')')}};DBK.mist=(c,t,age,R=320)=>{const a=cl(age/1.2),e=sm(a*1.5),fade=1-sm(cl((a-.4)/.6));c.save();for(let k=0;k<22;k++){const an=k/22*TAU+H(k),r=R*.2+e*R*(.55+H(k+2)*.45),x=Math.cos(an)*r,y=-60+Math.sin(an)*r*.5;glow(c,x,y,R*.22+e*50,'rgba(255,50,40,',.22*fade)}glow(c,0,-60,R*.9*e+30,'rgba(255,190,150,',.22*fade);c.restore();
 for(let k=0;k<24;k++){const ph=(a*1.2+k/24)%1,x=(H(k)-.5)*R*1.6,y=-10-ph*120;ell(c,x,y,2.5,3,'rgba(255,'+(90+H(k)*100|0)+',60,'+(fade*.8)+')')}};
DBK.pool=(c,t,age,R=320)=>{const a=cl(age/8),fade=a<.85?1:(1-a)/.15,e=sm(cl(age/.6));c.save();c.globalAlpha=fade;glow(c,0,0,R*.7*e,'rgba(255,60,20,',.35);ell(c,0,4,R*.55*e,R*.07*e,'#5a0a10');ell(c,0,3,R*.5*e,R*.055*e,'#c4161e');ell(c,-R*.04,2,R*.36*e,R*.03*e,'#ff6a3a');for(let k=0;k<9;k++){const ph=(t*.5+k/9)%1,x=(H(k)-.5)*R*.9*e;ell(c,x,2-ph*18,2+H(k)*3*(1-ph),2+H(k)*3*(1-ph),'#ffe2b0')}c.restore()};
DBK.shot=(c,t,x,y)=>{for(let q=5;q>=0;q--)ell(c,x-q*9,y+Math.sin(t*9+q)*1.5,9-q*1.2,9-q*1.2,'rgba(255,60,40,'+(.4-q*.06)+')');glow(c,x,y,26,'rgba(255,70,50,',.5);ell(c,x,y,9,9.5,'#c4161e');ell(c,x-2,y-2,6,6,'#ff4a3a');ell(c,x-3.5,y-4,2.4,1.8,'#ffe2b0')};
DBK.hit=(c,age)=>{const a=cl(age/.5);for(let k=0;k<9;k++){const an=-PI*(k/8),r=10+a*40;ell(c,Math.cos(an)*r,Math.sin(an)*r*.8-6,4*(1-a)+1,4*(1-a)+1,k%2?'#c4161e':'#ff6a3a')}c.save();c.globalAlpha=1-a;c.beginPath();c.ellipse(0,-4,14+a*40,4+a*8,0,0,TAU);c.lineWidth=3;c.strokeStyle='#ff4a3a';c.stroke();c.restore()};
DBK.portrait=(c,w,h,t,sil)=>portrait(DBK,c,w,h,t,sil,'rgba(255,90,50,');

/* ===== 4. Umibozu ===== */
const UMK={hb:256,bb:[-255,-256,255,30]};
UMK.draw=(c,t,o={})=>{c.save();bodyXf(c,o,2,.01);const P=UM.parts;
 const rise=1+Math.sin(t*.8)*.012;ell(c,0,4,200,14,'rgba(0,10,14,.55)');P.dome(c,t,rise);P.robe(c,t,rise);
 // blades reaching: attack (short sweep) or drag (out to the target)
 const a=Math.max(Math.sin(cl(o.atk||0)*PI)*.45,o.drag||0),R=(o.reach||220);
 if(a>.02){const col=['#1f343a','#142329','#2f4b50'];for(let i=0;i<6;i++){const y0=-150+i*16,L=(R*.8)*a,sw=Math.sin(t*5+i)*6*a;c.beginPath();c.moveTo(60,y0);c.bezierCurveTo(60+L*.4,y0-60*a+sw,60+L*.8,y0-20*a-sw,60+L,-12-i*3*(1-a)+sw);c.lineWidth=11-i;c.strokeStyle=col[i%3];c.lineCap='round';c.stroke();c.beginPath();c.moveTo(60,y0-1);c.bezierCurveTo(60+L*.4,y0-61*a+sw,60+L*.8,y0-21*a-sw,60+L,-13-i*3*(1-a)+sw);c.lineWidth=1.3;c.strokeStyle='#5a8a8c';c.stroke()}}
 P.water(c,t,260);
 for(let k=0;k<3;k++){const ph=(t*.3+k/3)%1;c.save();c.globalAlpha=(1-ph)*.5;c.beginPath();c.ellipse(0,6,170+ph*90,10+ph*8,0,0,TAU);c.lineWidth=2;c.strokeStyle='#a8d8d0';c.stroke();c.restore()}
 dmg(c,o.d,t,-100,100,-220,-30,'#142329',4);c.restore()};
/* target side: pool behind, hand in front, sink the human under the water line.
   c.save(); UMK.pool(c,t,age); c.save(); UMK.clip(c); c.translate(0,UMK.sink(age,hold)); draw human; c.restore(); UMK.grab(c,t,age,hold); c.restore() */
UMK.sink=(age,hold=2)=>{const a=cl(age/.5),b=cl((age-hold+.5)/.5);return 96*sm(a)*(1-sm(b))};
UMK.clip=c=>{c.beginPath();c.rect(-300,-400,600,400);c.clip()};
UMK.pool=(c,t,age,hold=2)=>{const e=sm(cl(age/.35)),f=1-sm(cl((age-hold-.2)/.5));c.save();c.globalAlpha=f;ell(c,0,4,46*e,9*e,'#0a1c24');for(let k=0;k<4;k++){c.globalAlpha=f*(.7-k*.14);c.beginPath();c.ellipse(0,4,Math.max(0,(26+k*16)*e+Math.sin(t*5+k)*2),Math.max(0,(5+k*3)*e),0,0,TAU);c.lineWidth=3;c.strokeStyle='#a8d8d0';c.stroke()}c.restore()};
UMK.grab=(c,t,age,hold=2)=>{const e=sm(cl(age/.4)),f=1-sm(cl((age-hold-.1)/.5));if(f<=0)return;c.save();c.globalAlpha=f;const sk=UMK.sink(age,hold);
 for(let i=0;i<5;i++){const sd=i-2,bx=sd*14,h=(70+Math.abs(sd)*-6)*e-sk*.4;c.beginPath();c.moveTo(bx*1.5,6);c.bezierCurveTo(bx*2.2,-h*.4,bx*.4+Math.sin(t*6+i)*4,-h*.8,-sd*5,-h);c.lineWidth=11-Math.abs(sd)*1.5;c.strokeStyle=i%2?'#142329':'#1f343a';c.lineCap='round';c.stroke();c.beginPath();c.moveTo(bx*1.5,6);c.bezierCurveTo(bx*2.2,-h*.4,bx*.4+Math.sin(t*6+i)*4,-h*.8,-sd*5,-h);c.lineWidth=1.3;c.strokeStyle='#5a8a8c';c.stroke()}
 for(let k=0;k<10;k++){const ph=(age*1.4+k/10)%1;ell(c,(H(k)-.5)*50,2-ph*60*e,2+H(k+3)*3,2+H(k+3)*3,'rgba(220,250,245,.6)')}c.restore()};
UMK.portrait=(c,w,h,t,sil)=>portrait(UMK,c,w,h,t,sil,'rgba(90,160,170,');

/* ===== 5. Skyroot ===== */
const SKK={hb:412,bb:[-137,-412,168,18]};
SKK.draw=(c,t,o={})=>{c.save();c.scale(.6,.6);bodyXf(c,o,0,0);const P=SK2.parts,call=cl(o.call||0),a=Math.sin(cl(o.atk||0)*PI);ell(c,0,4,150,12,'rgba(10,10,14,.5)');
 P.body(c,t,Math.max(call,a*.7),0,call*.6);
 for(let k=0;k<4;k++){const x0=-40+k*30,y0=-100-k*30;c.beginPath();c.moveTo(x0+P.off(y0),y0);c.quadraticCurveTo(x0+16,y0+70,x0+(k%2?30:-26),y0+130);c.lineWidth=3;c.strokeStyle='#15161a';c.stroke()}
 if(o.p>=7)SKK.halo(c,t);dmg(c,o.d,t,-40,60,-300,-30,'#4a3a30',5);c.restore()};
SKK.halo=(c,t)=>{c.save();c.translate(10,-330);c.rotate(t*.3);for(let i=0;i<6;i++){const an=i/6*TAU;ell(c,Math.cos(an)*150,Math.sin(an)*40,5,5,'#bfe8ff')}c.restore()};
SKK.bolt=(c,t,x,y,age,sc=1)=>{const a=cl(age/.5);if(a>=1)return;const fl=1-a,sx=x+(H(Math.floor(age*30))-.5)*40;c.save();c.globalAlpha=Math.min(1,fl*1.6);
 const seg=(x0,y0,x1,y1,seed,w)=>{const pts=[[x0,y0]],n=9;for(let i=1;i<n;i++){const u=i/n;pts.push([x0+(x1-x0)*u+(H(seed+i+Math.floor(age*24))-.5)*44*(1-u*.4),y0+(y1-y0)*u])}pts.push([x1,y1]);c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.lineJoin='miter';c.lineWidth=w+7;c.strokeStyle='rgba(150,200,255,.35)';c.stroke();c.lineWidth=w;c.strokeStyle='#eaf6ff';c.stroke();c.lineWidth=w*.4;c.strokeStyle='#fff';c.stroke();return pts};
 const p=seg(sx,y-720,x,y,3,5*sc);const m=p[5];seg(m[0],m[1],m[0]+60,y-20,11,2.6*sc);seg(m[0],m[1],m[0]-50,y-10,17,2.2*sc);
 glow(c,x,y,70*sc,'rgba(190,230,255,',.9*fl);ell(c,x,y,32*sc*(.6+a),7*sc,'rgba(255,255,255,'+fl+')');c.restore()};
SKK.storm=(c,t,age,w=1100)=>{const e=sm(cl(age/.5))*(1-sm(cl((age-2.6)/.4)));c.save();c.globalAlpha=e;for(let i=0;i<14;i++){const x=(i/13-.5)*w,y=-560+Math.sin(t*.8+i)*10;glow(c,x,y,150,'rgba(40,46,70,',.8);glow(c,x+30,y-30,110,'rgba(70,80,110,',.6)}
 const fl=Math.sin(t*17)>.8?1:0;if(fl)glow(c,(H(Math.floor(t*8))-.5)*w*.8,-540,200,'rgba(200,225,255,',.6);c.restore()};
SKK.portrait=(c,w,h,t,sil)=>portrait(SKK,c,w,h,t,sil,'rgba(150,200,255,');

/* ===== 6. Tallgrass hive-mind ===== */

/* Tallgrass body: roots, wrecks and slab are baked (they only translate with the lift); the grass stays live */
const TGW=215,TGOLD=['#d8aa48','#e6c25a','#c9923a','#f0d070'],TBLU=['#4f7f72','#5f8f80'];
function tgUnder(g,t,off,gone){const P=TG3.parts;for(let i=0;i<11;i++){const u=i/10*2-1,x0=u*TGW*.9,y0=off+6,x1=x0*1.15+(H(i)-.5)*26+(off<-60?30:0),y1=-2-H(i+2)*8;P.braid(g,t,x0,y0,x1,y1,9+H(i+4)*5,i*2.3,i%2)}
 if(!gone[2])P.machine(g,2,-130,off+58,-.12,1.15,t);if(!gone[1])P.machine(g,1,105,off+48,.5,1.2,t);if(!gone[0])P.machine(g,0,-10,off+70,-.25,1.15,t);P.slab(g,t,-off,TGW)}
function tgFront(g,t,off){const P=TG3.parts;for(let i=0;i<12;i++){const u=i/11*2-1;if(Math.abs(u)<.62)continue;const x0=u*TGW*.8,y0=off-10,x1=x0*1.25+(off<-60?44:12);P.braid(g,t,x0,y0,x1,-2,13+H(i)*7,i*1.9+5,i%2)}
 for(const [x0,y0,x1,y1] of[[-40,off+20,20,off+78],[70,off+10,120,off+70],[-135,off+16,-80,off+72],[0,off+24,-30,off+86]])P.braid(g,t,x0,y0,x1,y1,10,x0,0)}
const tgCache={};
function tgBody(c,t,lift,lash,gone){const P=TG3.parts,off=-lift,key=lift+'|'+gone.join('');
 let A,B;if(lift===88){const e=tgCache[key]||(tgCache[key]=[bake(580,250,290,215,g=>tgUnder(g,0,-88,gone),1.5),bake(580,250,290,215,g=>tgFront(g,0,-88),1.5)]);A=e[0];B=e[1]}
 if(A)blit(c,A);else tgUnder(c,t,off,gone);
 for(const [row,pal,kind,sc] of[[0,TGOLD,1,.9],[1,TBLU,0,.85],[3,TGOLD,1,1.05]]){const nc=9;for(let q=0;q<nc;q++){const u=(q+.5+row*.31)/nc*2-1,cx=u*TGW*.96,prof=.34+.66*Math.exp(-Math.pow((u-.3)/.55,2)),hb=(110+270*prof+H(q*3+row)*50)*sc;
  for(let i=0;i<4;i++){const x=cx+(H(i+q*7+row)-.5)*36,ui=Math.max(-1,Math.min(1,x/TGW)),hump=Math.sqrt(Math.max(0,1-ui*ui)),base=off-(40+70*hump)+8,h=hb*(.7+H(i+q+row)*.45),lean=30+prof*115+u*40+lash*40;P.culm(c,x,base,h,t,i+q*9+row*40,pal[(i+q)%pal.length],kind,lean)}}}
 if(B)blit(c,B);else tgFront(c,t,off);glow(c,60,off-250,200,'rgba(255,170,70,',.22)}
const TGK={hb:390,bb:[-168,-390,242,13]};
TGK.machine=(c,t,kind,x,y,rot,sc=1)=>{if(kind<3){TG3.parts.machine(c,kind,x,y,rot,sc,t);return}c.save();c.translate(x,y);c.rotate(rot);c.scale(sc,sc);

 if(kind===3){poly(c,[[-24,-8],[-24,-26],[-6,-30],[-4,-48],[2,-48],[2,-30],[26,-24],[26,-8]],'#c44a3a');poly(c,[[-24,-8],[26,-8],[26,-4],[-24,-4]],'#5a1e14');ell(c,-14,0,11,11,'#1c1c1e');ell(c,18,0,11,11,'#1c1c1e');line(c,-4,-48,10,-52,3,'#444')}
 else if(kind===4){poly(c,[[-50,0],[-50,-24],[-20,-26],[-16,-44],[14,-44],[16,-26],[40,-22],[40,0]],'#d9a02a');ell(c,-30,2,16,16,'#1c1c1e');line(c,40,-22,86,-54,8,'#8a6a1a');line(c,86,-54,100,-20,6,'#8a6a1a');poly(c,[[96,-24],[112,-18],[100,-8]],'#555')}
 else{line(c,-60,0,-10,-70,9,'#d9d04a');line(c,-10,-70,60,-30,7,'#d9d04a');for(let i=0;i<5;i++)line(c,-50+i*14,-8-i*12,-44+i*14,-2-i*12,1.5,'#6a640e');ell(c,-60,2,12,12,'#444')}
 c.restore()};
/* thrown machine: p 0..1 along a high arc over dx (px), from the roots (0,y0) to the ground at dx; trail of soil and torn roots */
TGK.arc=(p,dx,y0=-60,H0=260)=>[dx*p,y0*(1-p)-14*p-H0*4*p*(1-p)];
TGK.thrown=(c,t,kind,p,dx,y0=-60)=>{const [x,y]=TGK.arc(p,dx,y0);for(let k=1;k<9;k++){const q=Math.max(0,p-k*.04),[tx,ty]=TGK.arc(q,dx,y0);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+tx)/2,(y+ty)/2+14,tx,ty+Math.sin(k*2+t*8)*8);c.lineWidth=14-k*1.7;c.strokeStyle=k%2?'#bfa270':'#8c7048';c.lineCap='round';c.stroke();ell(c,tx+(H(k+kind)-.5)*24,ty+10+H(k)*18,5-k*.5,4-k*.4,k%2?'#5a3f2c':'#3d2a1e')}
 TGK.machine(c,t,kind,x,y,p*(kind%2?-5:5)+.3,1.1)};
TGK.crash=(c,t,age,kind=0,sc=1)=>{const a=cl(age/.9);c.save();c.scale(sc,sc);for(let r=0;r<3;r++){const r2=20+a*170+r*30;c.save();c.globalAlpha=Math.max(0,.55-a*.5-r*.08);c.beginPath();c.ellipse(0,-2,r2*1.5,r2*.2,0,0,TAU);c.lineWidth=6-r;c.strokeStyle='#d9c9a0';c.stroke();c.restore()}
 for(let k=0;k<16;k++){const a2=cl(age*2.4),dx=(H(k)-.5)*220*a2,dy=-(30+H(k+3)*120)*a2+120*a2*a2;if(dy<2)poly(c,[[dx-4,dy+2],[dx,dy-6],[dx+6,dy+1]],k%2?'#5a3f2c':'#7a5a3e')}
 if(kind<3)TG3.parts.machine(c,kind,0,0,kind%2?.8:-.5,1.1,t);else TGK.machine(c,t,kind,0,0,.4,1.1);
 for(let k=0;k<12;k++){const ph=(age*1.1+k/12)%1;ell(c,(H(k)-.5)*180*(.3+a),-8-ph*70,6+H(k+4)*7,4,'rgba(210,190,140,'+(.5*(1-ph))+')')}c.restore()};
TGK.draw=(c,t,o={})=>{c.save();c.scale(.6,.6);bodyXf(c,o,0,0);const P=TG3.parts,lash=sm(Math.sin(cl(o.atk||0)*PI))*.8+(o.lash||0),lift=88+Math.round((o.lift||0)*50);if(o.walk)c.translate(0,-Math.abs(Math.sin(o.walk*TAU))*6);
 TG3.setAmp(1+lash*.6,lash);ell(c,0,4,280,14,'rgba(30,20,10,.4)');tgBody(c,t,lift,lash,o.gone||[0,0,0]);
 // machines refilled after a throw are drawn by body() while gone[i]=0
 dmg(c,o.d,t,-150,150,-lift-120,-lift,'#d8aa48',6);c.restore()};
/* the grass patch summon (grassPatch): o.grow 0..1, o.atk, o.fade 0..1 (1 = gone) */
TGK.patch=(c,t,o={})=>{const er=sm(cl(o.grow==null?1:o.grow))*(1-sm(o.fade||0)*.9),atk=Math.sin(cl(o.atk||0)*PI);ell(c,0,3,60*er+8,7,'#24170f');
 for(let i=0;i<14;i++){const u=i/13*2-1,x=u*34,h=(70+H(i)*70)*er,fw=(20+H(i+2)*30)*er+atk*50,sw=Math.sin(t*5+i)*3;c.beginPath();c.moveTo(x-5,2);c.quadraticCurveTo(x-6,-h*.55,x+fw+sw,-h);c.quadraticCurveTo(x+5,-h*.5,x+6,2);c.fillStyle=i%4===0?'#5f8f80':['#d8aa48','#e6c25a','#c9923a','#f0d070'][i%4];c.fill()}
 for(let k=0;k<6;k++){const ph=(t*.4+k/6)%1;ell(c,(H(k)-.5)*80,-10-ph*80*er,1.6,1.6,'rgba(255,214,120,'+(.7*Math.sin(ph*PI)*er)+')')}};
TGK.portrait=(c,w,h,t,sil)=>portrait(TGK,c,w,h,t,sil,'rgba(240,200,100,');

const KIND={tatzelwurm:TZK,mandrake:MDK,dragonblood:DBK,tallgrass:TGK,umibozu:UMK,skyroot:SKK};
return{TZK,MDK,DBK,TGK,UMK,SKK,KIND,death,bake:()=>{}};

})();

