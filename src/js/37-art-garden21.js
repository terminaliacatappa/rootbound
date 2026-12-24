/*§§ =========================================================================
   37. Art: Garden 21 plants and the card tables    (src/js/37-art-garden21.js)
   G21ART = the ketapang-family plants of Garden 21, then registration
   into DRAW/RART, injuries(), ALL (the ordered card list), hasArt,
   scaleFx.
   ========================================================================= §§*/
const G21ART=(()=>{
const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+11.3)*43758.5453;return v-Math.floor(v)};
const L=(P,x,y,len,wid,ang,col,br)=>P.push({k:'leaf',x,y,len,wid,ang,col,on:br});
const S=(P,pts,w,col,ex)=>P.push(Object.assign({k:'stem',pts,w,col},ex||{}));
const Bb=(P,x,y,rx,ry,col,br)=>P.push({k:'blob',x,y,rx,ry,col,on:br});
const Fl=(P,x,y,r,col,c2,br)=>P.push({k:'flower',x,y,r,col,c2,on:br});
const sw=(t,f=1.5,a=.05)=>Math.sin(t*f)*a;
const roots=(P,t,w,sp,col,len=6)=>{const k=Math.sin(t*8)*(w?3:0);for(const [x0,x1] of[[-1,-sp+k],[0,k*.3],[1,sp-k]])S(P,[[x0,-len],[x1,0]],2.4,col,{keep:1})};
/* blades: a fan of curved grass blades from (x,0) */
const blades=(P,x,n,h,spread,col,col2,s,br,w=1.6)=>{for(let i=0;i<n;i++){const f=n>1?i/(n-1)-.5:0,tx=x+f*spread+s*h*.35*(.4+H(i+3)),ty=-h*(.7+H(i*2.1)*.3);S(P,[[x+f*spread*.2,0],[x+f*spread*.7+s*h*.12,-h*.55],[tx,ty]],w,i%2?col:col2,{br,keep:0})}};
/* crown of blobs: list [x,y,r] with wind drift scaled by height */
const crown=(P,list,cols,s,br,sq=.72,drift=10)=>list.forEach(([x,y,r],i)=>Bb(P,x+s*drift*(1+y/-200),y,r,r*sq,cols[i%cols.length],br==null?null:(br+i%3)));
/* buttress / trunk */
const trunk=(P,w,pts,col,hl)=>{S(P,pts,w,col,{keep:1});if(hl)S(P,[[pts[0][0]-w*.2,pts[0][1]-4],[pts[pts.length-1][0]-w*.2,pts[pts.length-1][1]+4]],w*.3,hl,{keep:1})};
const bark=(P,x0,y0,y1,step,col,w=1.2,dx=4)=>{for(let y=y0;y>y1;y-=step)S(P,[[x0,y],[x0+dx,y-step*.6]],w,col,{keep:1})};
/* a small flower cluster ring */
const ring=(P,x,y,r,n,cr,col,c2,br,ph=0)=>{for(let k=0;k<n;k++){const an=k/n*TAU+ph;Fl(P,x+Math.cos(an)*r,y+Math.sin(an)*r*.8,cr,col,c2,br)}};
/* cone/spike of small blobs along a line */
const spike=(P,x0,y0,x1,y1,n,r,cols,br)=>{for(let i=0;i<n;i++){const f=i/(n-1||1);Bb(P,x0+(x1-x0)*f,y0+(y1-y0)*f,r*(1-.25*f),r*(1-.25*f),cols[i%cols.length],br)}};
const ell0=(P,x,y,rx,ry,c)=>P.push({k:'blob',x,y,rx,ry,col:c});

/* Garden 21: the ketapang family (Terminalia). Paper cut-out pieces for the game's pieces(c,P,d). Faceless. v2 */
const G21={};
const lerp=(a,b,f)=>a+(b-a)*f;
const qb=(p,t)=>{const u=1-t;return[u*u*p[0][0]+2*u*t*p[1][0]+t*t*p[2][0],u*u*p[0][1]+2*u*t*p[1][1]+t*t*p[2][1]]};
/* tapered trunk: chain of round-capped stems, width w0 (base) -> w1 (top). hl = lighter strip on the left */
const tk=(P,pts,w0,w1,col,hl,dk)=>{const len=Math.hypot(pts[2][0]-pts[0][0],pts[2][1]-pts[0][1]),N=Math.max(5,Math.round(len/5));
 for(let i=N-1;i>=0;i--){const a=qb(pts,i/N),b=qb(pts,(i+1)/N),w=lerp(w0,w1,(i+.5)/N);S(P,[a,b],w,col,{keep:1})}
 if(dk)for(let i=N-1;i>=0;i--){const a=qb(pts,i/N),b=qb(pts,(i+1)/N),w=lerp(w0,w1,(i+.5)/N);S(P,[[a[0]+w*.3,a[1]],[b[0]+w*.3,b[1]]],w*.34,dk,{keep:1})}
 if(hl)for(let i=N-1;i>=0;i--){const a=qb(pts,i/N),b=qb(pts,(i+1)/N),w=lerp(w0,w1,(i+.5)/N);S(P,[[a[0]-w*.24,a[1]],[b[0]-w*.24,b[1]]],w*.26,hl,{keep:1})}};
const wAt=(pts,w0,w1,y)=>{let best=0,bd=1e9;for(let i=0;i<=20;i++){const p=qb(pts,i/20),d=Math.abs(p[1]-y);if(d<bd){bd=d;best=i/20}}const p=qb(pts,best);return[p[0],lerp(w0,w1,best)]};
/* root flare: wide leaf shapes starting inside the trunk and sweeping down and out to the ground */
const flare=(P,x,y,w,col,reach=1)=>{for(const sd of[-1,1]){tk(P,[[x+sd*w*.12,y-8*reach],[x+sd*w*.3,y-2],[x+sd*w*(.55+.25*reach),0]],w*.5,w*.09,col);tk(P,[[x+sd*w*.1,y-18*reach],[x+sd*w*.22,y-4],[x+sd*w*.38,0]],w*.36,w*.08,col)}};
/* varied crown: back mass, then three layers of leaves with size, angle and shade variation */
const crn=(P,cx,cy,rx,ry,o)=>{const {cols,n=40,len=12,wid=5,b=null,s=0,seed=0,drop=0}=o;
 const nb=Math.ceil(n/7);for(let i=0;i<nb;i++){const an=i/nb*TAU+seed;Bb(P,cx+Math.cos(an)*rx*.45+s*.5,cy+Math.sin(an)*ry*.45+ry*.1,rx*.6,ry*.62,cols[2],b)}
 for(let ly=0;ly<3;ly++)for(let i=0;i<n;i++){const r1=H(i*3.1+seed+ly*17),r2=H(i*5.7+seed+ly*9),r3=H(i*1.3+ly+seed*.7),r4=H(i*9.1+ly*2),
  an=r1*TAU,q=Math.sqrt(r2)*[.68,.88,1][ly],x=cx+Math.cos(an)*rx*q+s*(.4+.6*q),y=cy+Math.sin(an)*ry*q;
  const out=Math.atan2(Math.sin(an)*ry,Math.cos(an)*rx),col=ly===0?cols[r4<.5?2:1]:ly===1?cols[r4<.5?1:0]:cols[r4<.4?1:0];
  L(P,x,y,len*(.65+.7*r3)*(ly===2?1.12:1),wid*(.75+.5*r4),out+(r3-.5)*1.9+(drop?drop*Math.sin(an)*.5:0),col,b)}};
const bp=(x0,y0,x1,y1,bend=-4)=>[[x0,y0],[(x0+x1)/2+bend*(x1>x0?1:-1)*-1,Math.min(y0,y1)-3],[x1,y1]];
const branch=(P,x0,y0,x1,y1,w,col,b,bend=-4)=>S(P,bp(x0,y0,x1,y1,bend),w,col,{br:b});
/* trunk base that ends flat on the ground: stacked ellipses widening downward plus flat root plates; trunk starts at y=-w/2 */
const Bk=(P,x,y,rx,ry,col)=>P.push({k:'blob',x,y,rx,ry,col,on:null,keep:1});
const base=(P,w,h,col,dk,hl)=>{const N=8;for(let i=0;i<N;i++){const f=i/(N-1),ry=h/N*.9+1.6,y=-(ry+f*(h-ry)),rx=w/2*(1+.7*Math.pow(1-f,2.2));Bk(P,0,y,rx,ry,col)}
 Bk(P,w*.3,-h*.5,w*.17,h*.5,dk);Bk(P,-w*.3,-h*.55,w*.09,h*.42,hl);
 for(const sd of[-1,1]){Bk(P,sd*w*.7,-2,w*.44,2,col);Bk(P,sd*w*1.0,-1.4,w*.34,1.4,col);Bk(P,sd*w*.3,-h*.55,w*.1,h*.5,sd<0?hl:dk)}};
const stalk=(P,x,y,len,on,col='#7a6a4a')=>S(P,[[x,y],[x+.3,y+len*.5],[x+.6,y+len]],.8,col,{on});
const dots=(P,x,y,rx,ry,n,r,cols,on,seed=0)=>{for(let i=0;i<n;i++)Bb(P,x+(H(i+seed)-.5)*2*rx,y+(H(i*2.3+seed)-.5)*2*ry,r*(.7+.6*H(i*4.1)),r*(.7+.6*H(i*4.1)),cols[i%cols.length],on)};

/* ---------- RARES ---------- */
G21.kakadu=(t,w,a)=>{const P=[],s=sw(t,1.3,.04);roots(P,t,w,7,'#6a5a44',5);
 tk(P,[[0,-3],[2,-26],[0,-52]],7,3.5,'#7e6e58','#9a8a74','#5e4e3a');
 const C=[[-24,-60,0],[22,-66,1],[-4,-80,2],[12,-50,1],[-16,-46,0]];
 C.forEach(([x,y,b])=>branch(P,1,-38,x,y,2.4,'#7e6e58',b));
 C.forEach(([x,y,b],i)=>crn(P,x,y,15,10,{cols:['#b6d0a4','#98b886','#7ea270'],n:20,len:12,wid:4.2,b,s:s*10,seed:i*3,drop:.4}));
 C.slice(0,4).forEach(([x,y,b],i)=>{for(let k=0;k<2+(i%2);k++){const fx=x+s*10-7+k*8+H(i+k)*3,fy=y+8+H(k*3+i)*5;stalk(P,fx,fy-3,6,b);Bb(P,fx,fy+8,3.2,4.8,k%2?'#c6d46a':'#d4dc78',b);Bb(P,fx-.8,fy+6.5,1,1.6,'#e8eca0',b);Bb(P,fx,fy+12.6,1,1.2,'#7a8a3a',b)}});
 dots(P,-4,-80,16,8,9,1.5,['#fff8e0','#f4e8c0'],2,5);dots(P,-24,-62,12,6,6,1.4,['#fff8e0','#f4e8c0'],0,8);
 return P};
G21.mantaly=(t,w,a)=>{const P=[],s=sw(t,1.2,.03);roots(P,t,w,7,'#5a4a3a',5);
 tk(P,[[0,-3],[0,-44],[0,-92]],6.5,2.6,'#705c48','#8a7662','#54443a');
 [[-34,60,0],[-50,50,1],[-66,40,2],[-80,28,3]].forEach(([y,hw,b],i)=>{for(const sd of[-1,1]){S(P,[[0,y-i*1.5+8],[sd*hw*.5,y-i*1.5+3],[sd*hw,y-i*1.5+sd*s*3]],2.2,'#705c48',{br:b});
   for(let j=1;j<=6;j++){const f=j/6,x=sd*hw*f+s*6*f,yy=y-i*1.5+3-f*2;const ro=['#86c05a','#74b04c','#5ea040'];
    for(let k=0;k<6;k++)L(P,x,yy,(7+H(j+k+i)*4)*(1.1-.35*f),2.6,-PI/2+(k-2.5)*.38+sd*.18*f,ro[(j+k)%3],b)}}});
 for(let j=0;j<7;j++)L(P,0,-92,10+H(j)*3,3,-PI/2+(j-3)*.42,['#86c05a','#5ea040'][j%2],3);
 return P};
G21.haritaki=(t,w,a)=>{const P=[],s=sw(t,1.3,.04);roots(P,t,w,8,'#6a5a46',4);
 tk(P,[[0,-3],[-2,-22],[1,-42]],8,4.5,'#76644e','#98866e','#554636');flare(P,0,-12,8,'#76644e',.6);
 const C=[[-26,-60,0],[26,-60,1],[0,-76,2],[-14,-52,0],[15,-50,1],[0,-62,2]];
 C.slice(0,3).forEach(([x,y,b])=>branch(P,0,-38,x,y,3,'#76644e',b));
 C.forEach(([x,y,b],i)=>crn(P,x,y,i<3?20:15,i<3?14:10,{cols:['#6aa84a','#4c8a3c','#336a2e'],n:i<3?30:18,len:14,wid:6,b,s:s*8,seed:i*5}));
 const ridge=(x,y,b)=>{Bb(P,x,y,3.8,5.4,'#c6b24a',b);Bb(P,x-1,y-1,1.2,3,'#e2d078',b);for(const d of[-1.6,0,1.6])S(P,[[x+d,y-4.5],[x+d*1.15,y+4.5]],.5,'#8a7a28',{on:b})};
 [[-30,-50,0],[-22,-46,0],[-14,-44,0],[28,-50,1],[20,-46,1],[0,-62,2],[-8,-60,2],[8,-54,1],[-34,-58,0]].forEach(([x,y,b],i)=>{stalk(P,x+s*8,y-2,5+i%3*2,b);ridge(x+s*8,y+6+i%3*2,b)});
 for(const [x,y,b] of[[-8,-86,2],[14,-80,1],[-28,-76,0],[26,-72,1]])for(let k=0;k<5;k++)S(P,[[x,y],[x+(k-2)*1.4,y-5],[x+(k-2)*2.2,y-11-k%2*3]],1.4,'#f4ecc8',{br:b});
 return P};
G21.bahera=(t,w,a)=>{const P=[],s=sw(t,1.1,.04);roots(P,t,w,9,'#3c342e',5);
 /* dark twisted trunk: three strands that wind around each other */
 for(const [ph,col,wd] of[[0,'#3e342c',5],[2.1,'#4a3e34',4.4],[4.2,'#2e2620',4]]){const pts=[];for(let i=0;i<=8;i++){const y=-4-i*6.5,tw=Math.sin(i*.9+ph)*(4.5-i*.25);pts.push([tw,y])}
  for(let i=0;i<8;i++)S(P,[pts[i],pts[i+1]],wd*(1-i*.04),col,{keep:1})}
 flare(P,0,-14,12,'#3e342c',.7);
 const C=[[-32,-70,0],[30,-74,1],[0,-92,2],[-16,-84,0],[18,-86,1]];
 C.forEach(([x,y,b])=>branch(P,0,-52,x,y,3.4,'#3e342c',b));
 C.forEach(([x,y,b],i)=>{crn(P,x,y,19,12,{cols:['#4e9040','#3c7a34','#2a5e28'],n:8,len:21,wid:9.5,b,s:s*10,seed:i*4});
  for(let k=0;k<3;k++)L(P,x+s*10,y+3,11+k*2,5,PI-.5+k*.7,'#285a26',b)});
 [[-26,-62,0],[28,-64,1],[-2,-78,2],[8,-68,1],[-34,-74,0]].forEach(([x,y,b],i)=>{const n=1+(i%3===0?2:0);for(let k=0;k<n;k++){const fx=x+s*10+k*4.4+(i%2)*2,fy=y+8+k*3;stalk(P,fx,fy-6,6,b,'#5a4e3a');Bb(P,fx,fy+3,4.2,4.2,'#8e887c',b);Bb(P,fx-1.2,fy+2,1.5,1.2,'#b4aea0',b);dots(P,fx,fy+3,3,3,5,.5,['#aaa498','#7a7468'],b,k+i)}});
 /* wisps: pale smoke curls rising from the crown */
 for(let i=0;i<4;i++){const ph=(t*.25+i/4)%1,x=-30+i*20+Math.sin(t+i)*5,y=-100-ph*40;S(P,[[x,y+8],[x+Math.sin(ph*6+i)*5,y],[x+Math.sin(ph*6+i+1)*6,y-8]],1.4,ph<.8?'#cfc9c0':'#e4dfd6',{keep:1})}
 return P};
G21.sericea=(t,w,a)=>{const P=[],s=sw(t,1.4,.05);roots(P,t,w,8,'#6a5a48',4);
 tk(P,[[0,-3],[-6,-18],[3,-38]],8.5,4.5,'#6e5e4c','#8e7e6a','#4e4034');S(P,[[2,-20],[-4,-30]],3.2,'#6e5e4c',{keep:1});
 const C=[[-30,-54,0],[28,-60,1],[2,-72,2],[-12,-62,0],[16,-48,1]];
 C.forEach(([x,y,b])=>branch(P,1,-34,x,y,3,'#6e5e4c',b));
 C.forEach(([x,y,b],i)=>{for(let k=0;k<26;k++){const an=k/26*TAU+H(k+i)*.4,r=(.5+.5*H(k*2+i))*14,lx=x+s*10+Math.cos(an)*r*1.1,ly=y+Math.sin(an)*r*.8;L(P,lx,ly,6+H(k*3+i)*9,2.2+H(k)*1.4,an,['#e6eeee','#cad8da','#aebec2','#f4f8f8'][k%4],b)}});
 [[-30,-54,0],[28,-60,1],[2,-72,2],[16,-48,1]].forEach(([x,y,b],i)=>{for(let k=0;k<4;k++){const fx=x+s*10-8+k*5+H(k+i)*2,fy=y+10+H(k*5+i)*6,r=PI*.5+(H(k+i*2)-.5)*.8;stalk(P,fx,fy-7,7,b,'#8a7a5a');
  Bb(P,fx,fy,1.3,2,'#8a4a40',b);L(P,fx,fy,9,3.6,r+.7,'#cc5a62',b);L(P,fx,fy,9,3.6,r-.7+PI,'#e07a80',b);L(P,fx,fy,7,2,r+.3,'#e8a0a4',b)}});
 return P};
G21.idigbo=(t,w,a)=>{const P=[],s=sw(t,1.5,.05);roots(P,t,w,7,'#8a7a62',4);
 tk(P,[[0,-3],[1,-50],[0,-96]],8,3.4,'#a09078','#c0b098','#7c6c56');flare(P,0,-10,8,'#a09078',.7);
 for(let y=-14;y>-90;y-=8)S(P,[[-3,y],[2,y-2]],.7,'#7a6a52',{keep:1});
 [[-26,-70,24,0],[22,-80,22,1],[-14,-92,24,2],[10,-104,18,3],[0,-116,12,3]].forEach(([x,y,hw,b],i)=>{if(i<4)branch(P,0,y+16+(i>1?6:0),x,y,2.6,'#a09078',b);
  crn(P,x,y-3,hw*.9,hw*.28,{cols:['#b8dc6a','#92c250','#6aa43e'],n:22,len:13,wid:3.6,b,s:s*8,seed:i*7})});
 return P};
/* ---------- EPICS ---------- */
G21.crocodile=(t,w,a)=>{const P=[],s=sw(t,1.1,.03);roots(P,t,w,14,'#2e2824',7);
 const w0=36,w1=21,T=[[0,-w0/2+1],[1,-38],[0,-70]];
 tk(P,T,w0,w1,'#2c241e',null,'#1c1612');base(P,w0,20,'#2c241e','#1c1612','#3a3028');
 /* tight plates wrapped around the trunk: narrower and darker toward the edges */
 for(let r=0;r<12;r++){const y=-8-r*5.6,[cx,wd]=wAt(T,w0,w1,y),n=Math.max(5,Math.round(wd/5.2)),stg=(r%2?.5:0);
  for(let c=0;c<n;c++){const th0=-PI*.46+(c+stg)/n*PI*.92,th1=-PI*.46+(c+1+stg)/n*PI*.92;if(th1>PI*.5)continue;const tm=(th0+th1)/2,R=wd/2-.4,xa=cx+R*Math.sin(th0)+.5,xb=cx+R*Math.sin(th1)-.5,ph=5+H(r*3+c)*.8,sy=y+Math.sin(cx*.1+tm)*.3;
   if(xb-xa<1.2)continue;const col=mix(['#8e7a64','#7a6652','#9a846c'][(r+c)%3],'#2c241e',Math.min(.85,(1-Math.cos(tm))*.9));
   const hh=Math.min(ph,(xb-xa)*1.4);S(P,[[xa+hh/2,sy],[xb-hh/2,sy]],hh,col,{keep:1});
   if(Math.cos(tm)>.5){S(P,[[xa+hh/2,sy-ph*.22],[xb-hh/2,sy-ph*.22]],ph*.3,mix(col,'#c8b498',.35),{keep:1})}}}
 /* one cracked plate that seeps water */
 {const y=-8-4*5.6,[cx,wd]=wAt(T,w0,w1,y),x=cx+wd*.16;S(P,[[x-3,y-2.4],[x-.5,y],[x+2,y+2.4]],.9,'#120e0a',{keep:1});S(P,[[x-.5,y],[x+2.5,y-1.6]],.7,'#120e0a',{keep:1});
  const ph=(t*.35)%1;S(P,[[x,y+2.6],[x+.3,y+9],[x-.2,y+9+ph*10]],1.5,'#8cc8e4',{keep:1});Bb(P,x-.2,y+10+ph*10,1.5+ph*.4,2+ph*.6,'#b0e0f4',null);Bb(P,x,y+3,1.8,1.2,'#b0e0f4',null)}
 S(P,[[-9,-62],[-30,-72],[-46,-70]],5,'#3a3028',{br:0});S(P,[[9,-62],[30,-74],[46,-72]],5,'#3a3028',{br:1});S(P,[[0,-66],[2,-86],[8,-98]],5.4,'#3a3028',{br:2});
 const C=[[-46,-74,0],[46,-76,1],[8,-100,2],[-24,-90,0],[26,-92,1]];
 C.forEach(([x,y,b],i)=>{crn(P,x,y,22,15,{cols:['#4a9446','#3a7e38','#286228'],n:14,len:19,wid:8,b,s:s*8,seed:i*3})});
 [[-42,-64,0],[40,-66,1],[2,-88,2],[-22,-80,0]].forEach(([x,y,b],i)=>{for(let k=0;k<2;k++){const fx=x+s*8+k*8-3;stalk(P,fx,y-2,8,b);for(let q=0;q<5;q++)L(P,fx,y+6,5.5,1.9,q/5*TAU+.3+i,q%2?'#d8b862':'#c4a04a',b);Bb(P,fx,y+6,1.4,1.4,'#8a6a2a',b)}});
 return P};
G21.bullet=(t,w,a)=>{const P=[],s=sw(t,1.2,.03);roots(P,t,w,9,'#2e241c',6);
 tk(P,[[0,-3],[2,-40],[0,-82]],9,4,'#4a3a2c','#6a5a48','#2e2218');flare(P,0,-12,9,'#4a3a2c',.7);
 /* zigzag limbs */
 const zz=(sd,y0,pts,b)=>{let px=0,py=y0;for(const [dx,dy] of pts){S(P,[[px,py],[px+sd*dx*.5,py+dy*.4-3],[px+sd*dx,py+dy]],3,'#4a3a2c',{br:b});px+=sd*dx;py+=dy}return[px,py]};
 const e1=zz(-1,-58,[[10,-8],[10,6],[10,-8],[10,4]],0),e2=zz(1,-64,[[10,-6],[10,6],[12,-8],[10,4]],1),e3=zz(1,-78,[[8,-8],[8,6],[8,-10]],2),e4=zz(-1,-80,[[8,-6],[8,5],[8,-10]],3);
 [[e1,0],[e2,1],[e3,2],[e4,3]].forEach(([[x,y],b],i)=>crn(P,x,y-4,24,14,{cols:['#3e7a36','#2c6228','#1e4a1e'],n:20,len:14,wid:5,b,s:s*8,seed:i*3,drop:.6}));
 crn(P,0,-94,26,14,{cols:['#468240','#326a2c','#224e22'],n:22,len:14,wid:5,b:3,s:s*8,seed:9});
 [[-40,-60,0],[-26,-46,0],[40,-66,1],[28,-52,1],[-8,-86,3],[14,-80,2],[-20,-76,3],[2,-64,1]].forEach(([x,y,b],i)=>{const k=i%3;stalk(P,x+s*8,y,4,b,'#5a4a34');const nx=x+s*8,ny=y+9;
  Bb(P,nx,ny,3.6,4.6,'#6a4624',b);Bb(P,nx-1,ny-1.4,1.2,1.6,'#9a6a3a',b);L(P,nx-1,ny+2,7,1.6,PI*.78,'#2a1a10',b);L(P,nx+1,ny+2,7,1.6,PI*.22,'#2a1a10',b)});
 return P};
G21.limba=(t,w,a)=>{const P=[],s=sw(t,1.3,.04);roots(P,t,w,12,'#8a8478',8);
 tk(P,[[0,-7],[0,-52],[0,-96]],15,7,'#c8c2b4','#e4dfd2','#a6a090');base(P,15,24,'#c8c2b4','#a6a090','#e4dfd2');
 for(let y=-16;y>-92;y-=7.5)S(P,[[-5,y],[1,y-2.4]],.9,'#9a9486',{keep:1});
 const C=[[-40,-108,0],[40,-112,1],[0,-124,2],[-20,-118,0],[22,-120,1]];
 C.forEach(([x,y,b])=>branch(P,0,-90,x,y,3.8,'#b4ae9e',b));
 C.forEach(([x,y,b],i)=>crn(P,x,y,23,14,{cols:['#74be58','#58a048','#3e8438'],n:24,len:15,wid:5.8,b,s:s*8,seed:i*4}));
 const sam=(x,y,b,rot)=>{Bb(P,x,y,1.5,2,'#7a5a2a',b);L(P,x,y,10,3,rot,'#ecc968',b);L(P,x,y,5,1.6,rot,'#d0a444',b)};
 [[-40,-100,0],[-32,-96,0],[38,-104,1],[30,-98,1],[2,-114,2],[-12,-108,0],[16,-110,1],[-50,-102,0]].forEach(([x,y,b],i)=>{const sx=x+s*8,sy=y+10+(i%3)*2;stalk(P,sx,y,sy-y,b,'#8a7a5a');sam(sx,sy,b,t*3+i*1.3)});
 return P};
/* ---------- MYTHIC: Arjuna ---------- v 0 base, 1 fruiting, 2 flowering */
const arj=(t,w,a,v,o)=>{const P=[],s=sw(t,1.1,.03),has=o&&o.ar!=null,ag=has?1-o.ar:Math.min(1,(t%2.6)/.9),on=has?o.ar>0:ag<1,beat=on?Math.sin(Math.min(1,ag*1.4)*PI)**2:0;roots(P,t,w,18,'#7a7468',10);
 const w0=46,w1=22,T=[[0,-w0/2+1],[2,-66],[0,-124]];
 /* one smooth pale trunk; a single low root plate meets the ground, long flutes run straight down into four root ridges */
 Bk(P,0,-5,w0*.78,5,'#c4c0b6');
 tk(P,T,w0,w1,'#c4c0b6','#dedad0','#a8a498');
 for(const [dx,ex,col,wd2] of[[-.34,-.62,'#b6b2a6',9],[-.12,-.2,'#b0ac9f',8],[.14,.24,'#a8a497',8],[.36,.66,'#b4b0a4',9]]){
  const pts=[];for(let k=0;k<=5;k++){const y=-34-k*14,[cx,wd]=wAt(T,w0,w1,y);pts.push([cx+dx*wd*.8,y])}
  for(let k=0;k<5;k++)S(P,[pts[k+1],pts[k]],1.5,col,{keep:1});
  const [bx,bw]=wAt(T,w0,w1,-34);S(P,[[pts[0][0],-34],[bx+ex*w0*.9,-12],[bx+ex*w0*1.05,-1.6]],wd2*.8,col,{keep:1})}
 /* four or five big, irregular, jagged-edged bark patches: flat pink-tan, a cream torn rim */
 [[0,-34,16,0],[0,-56,14,1],[0,-78,12,2],[0,-98,10,3],[0,-114,8,4]].forEach(([dx,y,r,sd])=>{const [cx,wd]=wAt(T,w0,w1,y),rr=Math.min(r,wd*.27),x=cx+(sd%2?1:-1)*wd*.2;
  const ph=rr*1.9+4,pw=Math.max(8,wd*.2),tl=(H(sd+9)-.5)*3,y0=y+ph/2,y1=y-ph/2;
  S(P,[[x-tl,y0-pw/2],[x+tl,y1+pw/2]],pw,'#dcb8a4',{keep:1});
  S(P,[[x-tl*1.2+pw*.18,y0-pw*.9],[x+tl*1.2+pw*.18,y1+pw*.8]],pw*.5,'#d2ac98',{keep:1});
  for(let k=0;k<9;k++){const h=H(sd*7+k*1.9),side=k%2?1:-1,yy=y1+ph*(k+.5)/9,an=(side>0?0:PI)+(h-.5)*1.1+(k<2?-side*.9:k>6?side*.9:0);P.push({k:'leaf',x:x+side*pw*.32,y:yy,len:4+h*4.5,wid:1.5+h*1.4,ang:an,col:k%3?'#dcb8a4':'#d2ac98',on:null,keep:1})}
  S(P,[[x-pw*.5,y1+3],[x-pw*.3,y1+ph*.5]],1.2,'#f2eee2',{keep:1})});
 const C=[[-60,-158,0],[60,-160,1],[0,-184,2],[-32,-176,0],[34,-178,1],[-84,-132,0],[84,-134,1],[0,-160,2]];
 /* the heartbeat: thin warm red veins under the bark, trunk -> limbs and down into the roots; the pulse travels outward */
 const lit=(d)=>on?Math.max(0,1-Math.abs(d-ag*320)/55)**1.6:0;
 const q1=[],q2=[],q3=[];
 const seg=(x0,y0,x1,y1,w,d,b)=>{const l=lit(d);q1.push([[x0,y0],[x1,y1]],w*2.4,mix('#d6b6a6','#f2b890',l*.85),b);q2.push([[x0,y0],[x1,y1]],w*(.85+l*.7),mix('#a63e28','#ff8a44',l),b);if(l>.25)q3.push([[x0,y0],[x1,y1]],w*.4,'#ffe2a6',b)};
 const flush=()=>{for(const q of[q1,q2,q3]){for(let i=0;i<q.length;i+=4)S(P,q[i],q[i+1],q[i+2],{keep:1,br:q[i+3]});q.length=0}};
 const vein=(x,y,ang,len,w,d,seed,b,depth)=>{let px=x,py=y,a2=ang;const n=Math.max(2,Math.round(len/6));for(let k=0;k<n;k++){a2+=(H(seed+k*3.1)-.5)*.5;const st=5+H(seed+k)*3,ny=Math.min(-1,py+Math.sin(a2)*st),[ccx,cwd]=wAt(T,w0,w1,Math.max(ny,-118)),lim=cwd/2*(ny>-22?1.5:1)-3.5,nx=Math.max(ccx-lim,Math.min(ccx+lim,px+Math.cos(a2)*st));seg(px,py,nx,ny,w*(.75+.5*H(seed+k*1.7))*(1-k/n*.4),d+k*st,b);
   if(depth>0&&k>1&&k<n-1&&H(seed*2+k*5.3)<.34)vein(nx,ny,a2+(H(seed+k*7)<.5?-1:1)*(.4+H(seed+k)*.35),len*.5,w*.6,d+k*st,seed*1.7+k,b,depth-1);px=nx;py=ny}};
 vein(0,-26,-PI/2,92,1.1,0,3,null,2);vein(-3,-40,-PI/2-.25,50,.8,30,11,null,1);vein(3,-44,-PI/2+.25,50,.8,30,17,null,1);
 vein(0,-26,PI/2+.9,30,1.1,0,23,null,1);vein(0,-26,PI/2-.9,30,1.1,0,29,null,1);vein(0,-24,PI/2,22,.9,0,31,null,1);
 flush();
 C.forEach(([x,y,b],i)=>{if(i<7)branch(P,0,-110,x,y,i<2?8:6,'#b8b4a8',b)});
 C.forEach(([x,y,b],i)=>{if(i<7){const pp=bp(0,-110,x,y,-4);for(let k=0;k<6;k++){const f0=k/6,f1=(k+1)/6,a0=qb(pp,f0),a1=qb(pp,f1);seg(a0[0]+(H(i*9+k)-.5)*1.6,a0[1],a1[0]+(H(i*9+k+1)-.5)*1.6,a1[1],.9*(1-f0*.5),90+i*8+k*14,b)}}});
 flush();
 const tint=v===2?['#8cc46a','#66ac54','#4a9242']:v===1?['#4e8e40','#3a7634','#2a5e2a']:['#6ab05a','#4c9448','#357a38'];
 C.forEach(([x,y,b],i)=>{crn(P,x,y,i===0||i===1?28:i===2?34:i===7?30:27,i>=2&&i<=4||i===7?24:19,{cols:tint,n:30,len:18,wid:6.4,b,s:s*9,seed:i*3,drop:.8});
  const sg=x<0?-1:x>0?1:0;for(let k=0;k<7;k++){const dx=(k-3)*9+sg*6,y0=y+8+H(k+i)*5,ln=(Math.abs(x)>50?16:8)+H(k*2+i)*12;S(P,[[x+dx,y0],[x+dx+sg*2,y0+ln*.5],[x+dx+sg*3,y0+ln]],1.2,'#4a8a42',{on:b});
   for(let q=1;q<=3;q++){const f=q/3.2;for(const sd of[-1,1])L(P,x+dx+sg*3*f,y0+ln*f,8,2.8,PI/2+sd*.75,['#58a84e','#4a9a44','#68b85a'][(k+q)%3],b)}}
  if(v===1)for(let k=0;k<4;k++){const fx=x+s*9-14+k*9,fy=y+12+(k%2)*6;stalk(P,fx,fy-8,7,b,'#7a5a3a');Bb(P,fx,fy+1,2.8,5,'#8a5a30',b);for(let q=0;q<5;q++)L(P,fx,fy+1,9,3,q/5*TAU+.3,q%2?'#d85a3c':'#b8442c',b)}
  if(v===2)for(let k=0;k<5;k++){const fx=x+s*9-16+k*8,fy=y-5-(k%2)*5;S(P,[[fx,fy+12],[fx+(k-2)*.6,fy]],2,'#f4eed0',{br:b});for(let q=0;q<8;q++){const r=2.6-q*.22;Bb(P,fx+(q%2?.9:-.9)*(1-q*.08)+Math.sin(t+k)*q*.12,fy+q*1.6,r,r,q%2?'#fffbe8':'#f2e8bc',b)}}});
 if(v===2)for(let i=0;i<8;i++){const ph=(t*.2+i/8)%1;Bb(P,-70+i*20+Math.sin(t+i)*6,-170+ph*160,1.6,1.1,'#fffbe8',null)}
 return P};
G21.arjuna=(t,w,a,o)=>arj(t,w,a,0,o);G21.arjunaF=(t,w,a,o)=>arj(t,w,a,1,o);G21.arjunaB=(t,w,a,o)=>arj(t,w,a,2,o);

return G21})();
if(G21ON)for(const k in G21ART){RART[k]=1;DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.05);pieces(c,G21ART[k](t,w,a,o||{}),d)}}
function injuries(c,k,d,t){if(d<.25)return;
 if(k==='dozer'){if(d>.35){ell(c,-22,-42,6,4,'#b38a10');ell(c,4,-30,5,3,'#b38a10');ell(c,-30,-70,4,3,'#7a7a7a')}
  if(d>.6)for(let i=0;i<3;i++){const p=(t*.8+i/3)%1;ell(c,-36-p*10,-60-p*40,4+p*8,4+p*7,`rgba(110,110,110,${.6*(1-p)})`)}return}
 const [x,y,r]=HEAD[k];
 c.save();c.translate(x+r*.5,y+r*.4);c.rotate(-.5);c.fillStyle='#f0c9a0';c.fillRect(-3.6,-1.5,7.2,3);c.fillStyle='#d9a878';c.fillRect(-1,-1.5,2,3);c.restore();
 if(d>.5){c.fillStyle='#f7f4ee';c.fillRect(x-r-.5,y-r*.55,2*r+1,3.4);c.beginPath();c.moveTo(x-r,y-r*.45);c.lineTo(x-r-5,y-r*.1);c.lineTo(x-r-4,y-r*.7);c.fill();ell(c,x+r*.2,y-r*.38,1.2,1,'#d9452f');
  if(k==='builder'){c.strokeStyle='#8a6a00';c.lineWidth=1;c.beginPath();c.moveTo(-4,-60);c.lineTo(-1,-56);c.lineTo(-3,-53);c.stroke()}}
 if(d>.72){c.fillStyle='#f7f4ee';c.beginPath();c.moveTo(x-7,y+r+3);c.lineTo(x+8,y+r+3);c.lineTo(x+2,y+r+15);c.fill();ell(c,x-4,y+r+17,2,1.5,'#8a7058');ell(c,x+5,y+r+11,1.6,1.2,'#8a7058')}}
ALL=Object.keys(P).filter(k=>!P[k].summonOnly&&DRAW[k]).sort((a,b)=>P[a].cost-P[b].cost);
const hasArt=k=>!!DRAW[k];
S.team=S.team.filter(e=>hasArt(unitId(e))||e.k==='theketapang');if(!S.team.length)S.team=DEFTEAM.map(k=>({k}));
/* potential bonuses */
const SCALE=new Set(['amt','pct','dmg','dur','dps','hold','dist','slowPct','dmgCutPct','healPct','rateSlowPct','rngPerSec']);
function scaleFx(fx,m){const o={};for(const [k,v] of Object.entries(fx)){if(v&&typeof v==='object'){o[k]={};for(const [a,b] of Object.entries(v))o[k][a]=SCALE.has(a)&&typeof b==='number'?(/pct|Pct/.test(a)?Math.min(90,b*m):b*m):b}
 else o[k]=(k==='stun'||k==='bonusVsBig')?v*m:k==='dmgCutPct'?Math.min(90,v*m):v}return o}
