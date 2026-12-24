/*§§ =========================================================================
   30. Art: Neko-sugi cats and Drifting Bloom    (src/js/30-art-cat-drift.js)
   CATART = the Neko-sugi cat swarm; DBART = Drifting Bloom (host-
   infecting secret).
   ========================================================================= §§*/
const CATART=(()=>{const PI=Math.PI,Hh=x=>{const v=Math.sin(x*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
const L=(P,x,y,len,wid,ang,col,br)=>P.push({k:'leaf',x,y,len,wid,ang,col,br});
const S=(P,pts,w,col,ex)=>P.push(Object.assign({k:'stem',pts,w,col},ex||{}));
const Bb=(P,x,y,rx,ry,col,br)=>P.push({k:'blob',x,y,rx,ry,col,br});
const CC=['#e89a3c','#8a8a92','#2a2a2e','#f4f0e6','#c87a3a','#b8b0a0','#e8c080'];
function cat(P,x,y,sz,i,face){const col=CC[i%7],d=face||1;
 S(P,[[x-d*3.6*sz,y-1.4*sz],[x-d*6*sz,y-4.5*sz],[x-d*5*sz,y-8*sz]],1.5*sz,col,{keep:1});
 Bb(P,x,y-2.2*sz,4.2*sz,3.1*sz,col,null);
 if(i%5===0)Bb(P,x+d*.8*sz,y-2.6*sz,1.9*sz,1.6*sz,i%2?'#e89a3c':'#2a2a2e',null);
 const hx=x+d*3.5*sz,hy=y-4.6*sz;Bb(P,hx,hy,2.9*sz,2.5*sz,col,null);
 L(P,hx-1.5*sz,hy-1.6*sz,2.4*sz,1.3*sz,-PI/2-.35,col);L(P,hx+1.5*sz,hy-1.6*sz,2.4*sz,1.3*sz,-PI/2+.35,col);
 Bb(P,hx+d*.9*sz,hy-.2*sz,.55*sz,.55*sz,'#f2e86a',null);Bb(P,hx-d*.2*sz,hy-.2*sz,.55*sz,.55*sz,'#f2e86a',null)}
const G=['#2f6a3a','#3a7a44','#255a32','#2a6838'];
function tree(){const P=[],n=6,th=250,tw=36,wmax=128,sz=1.15;
 for(const [x0,x1,w] of[[-.9,-2.1,12],[-.5,-1.4,10],[.5,1.4,10],[.9,2.2,12]])S(P,[[x0*tw*.5,-th*.12],[x0*tw*.9,-6],[x1*tw,0]],w,'#6a3a26',{keep:1});
 const N=12;for(let j=0;j<N;j++){const y=-j*th*.8/(N-1)-6,rx=tw*(1-.5*j/N),ry=th*.8/N*1.1+3;Bb(P,0,y,rx,ry,'#8a4a30',null);Bb(P,-rx*.4,y,rx*.3,ry*.9,'#a0603e',null);Bb(P,rx*.5,y,rx*.28,ry*.9,'#6a3a26',null)}
 for(let k=0;k<6;k++)S(P,[[-tw*.6+k*tw*.24,-8],[-tw*.5+k*tw*.2+(Hh(k)-.5)*5,-th*.7]],1.5,'#5a2e1e',{keep:1});
 Bb(P,0,-26,tw*.38,22,'#1e140e',null);Bb(P,-5,-24,1.8,2.2,'#f2e86a',null);Bb(P,5,-24,1.8,2.2,'#f2e86a',null);L(P,-6,-30,3,1.5,-PI/2-.3,'#1e140e');L(P,6,-30,3,1.5,-PI/2+.3,'#1e140e');
 let ci=0;
 for(let k=0;k<n;k++){const f=k/(n-1),y=-th*(.2+.74*f),w=wmax*Math.pow(1-.86*f,.9);
  for(const sd of[-1,1]){S(P,[[0,y+4],[sd*w*.5,y-3],[sd*w,y+16-f*6]],6.5*(1-.5*f),'#6a3a26',{keep:1});
   const m=Math.max(3,Math.round(w/16));for(let q=0;q<m;q++){const u=(q+1)/m,x=sd*w*u,yy=y-3*Math.sin(u*PI)+16*u*u+4;Bb(P,x,yy+2,16+14*(1-f)*(1-u*.4),8+5*(1-f),G[(q+k)%4],(k+q)%4);
    for(let d=0;d<3;d++)L(P,x+(Hh(k*9+q*3+d)-.5)*14,yy+8+d*4,9,2.6,PI/2+(Hh(d+q)-.5)*.5,G[(q+d+k)%4],(k+q)%4)}
   const nc=Math.round(34*(1-.55*f)/2);for(let c=0;c<nc;c++){const u=.18+Hh(k*13+c*7+(sd+2))*.8,x=sd*w*u,yy=y-3*Math.sin(u*PI)+16*u*u-2;cat(P,x,yy,sz,ci++,sd)}}}
 Bb(P,0,-th*.97,14,11,G[0],1);for(let d=0;d<4;d++)L(P,0,-th*.97-4,12,3,-PI/2+(d-1.5)*.3,G[d%4],1);
 for(let c=0;c<4;c++){const x=(Hh(c*3)-.5)*20,yy=-th*.9-Hh(c*5)*16;cat(P,x,yy,sz,ci++,c%2?1:-1)}
 S(P,[[-tw*.95,-th*.2],[0,-th*.2+9],[tw*.95,-th*.2]],5,'#e8dcc0',{keep:1});for(let q=0;q<7;q++){const x=-tw*.85+q*tw*.28;L(P,x,-th*.2+(q%2?10:6),8,4,PI/2+(q%2?.15:-.15),'#fffdf4')}
 return P}
let bmp=null,spr=null;
const RS=2,BW=380,BH=320;
function mkBmp(){bmp=document.createElement('canvas');bmp.width=BW*RS;bmp.height=BH*RS;const g=bmp.getContext('2d');g.setTransform(RS,0,0,RS,BW*RS/2,(BH-20)*RS);pieces(g,tree(),0)}
function mkSpr(){spr=CC.map((_,i)=>{const cv=document.createElement('canvas');cv.width=40;cv.height=32;const g=cv.getContext('2d');g.setTransform(1,0,0,1,18,26);const P=[];cat(P,0,0,1.7,i,1);pieces(g,P,0);return cv})}
return{draw(c,t){if(!bmp)mkBmp();c.save();c.rotate(Math.sin(t*.9)*.01);c.drawImage(bmp,-BW/2,-(BH-20),BW,BH);c.restore()},spr(i){if(!spr)mkSpr();return spr[i%7]}}})();
/* Rootbound art: the Drifting Bloom (World 11 secret). A giant Rafflesia hangs like a jellyfish under a drooping canopy bell. */
const DBART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+5.3)*43758.5453;return v-Math.floor(v)};
const L=(P,x,y,len,wid,ang,col,br)=>P.push({k:'leaf',x,y,len,wid,ang,col,br});
const S=(P,pts,w,col,ex)=>P.push(Object.assign({k:'stem',pts,w,col},ex||{}));
const Bb=(P,x,y,rx,ry,col,br,hi)=>P.push({k:'blob',x,y,rx,ry,col,br,hi});
const R={swayOff:(t,y)=>(Math.sin(t*.8)*5+Math.sin(t*1.9)*1.2)*Math.pow(Math.min(1,-y/322),2)};
function bloomX(P,x,y,r,i,pal,sx=1,lean=0){const rot=(H(i)-.5)*.5,ox=x+lean*r;
 Bb(P,x,y,r*.98*sx,r*.98,pal.back);
 for(let k=0;k<5;k++){const an=-PI/2+rot+k/5*TAU,lx=x+Math.cos(an)*r*.55*sx+lean*r*.35,ly=y+Math.sin(an)*r*.55;
  Bb(P,lx,ly,r*.5*sx,r*.46,k%2?pal.l1:pal.l2);Bb(P,lx-r*.05,ly-r*.08,r*.34*sx,r*.28,k%2?pal.l2:pal.hi)}
 for(let k=0;k<5;k++){const an=-PI/2+rot+k/5*TAU;for(let j=0;j<5;j++){const d=r*(.4+.38*H(k*7+j+i)),aa=an+(H(j*3+k+i*2)-.5)*.9;
  Bb(P,x+Math.cos(aa)*d*sx+lean*r*.35,y+Math.sin(aa)*d,r*(.045+.03*H(j+k))*sx,r*(.04+.03*H(j+k+3)),pal.spot)}}
 Bb(P,ox,y,r*.36*sx,r*.36,pal.rim);Bb(P,ox,y,r*.3*sx,r*.3,pal.mid);Bb(P,ox,y,r*.22*sx,r*.22,pal.vd)}
const bz=(P,p0,p1,p2,w0,w1,col,n,ex)=>{const pt=f=>[(1-f)*(1-f)*p0[0]+2*f*(1-f)*p1[0]+f*f*p2[0],(1-f)*(1-f)*p0[1]+2*f*(1-f)*p1[1]+f*f*p2[1]];for(let i=0;i<n;i++)S(P,[pt(i/n),pt((i+1)/n)],w0+(w1-w0)*i/n,col,ex);return pt(1)};
/* a writhing tentacle: the angle accumulates a curl plus a travelling wave; returns the tip */
function tent(P,x,y,ang,len,w0,t,ph,col,o={}){const n=o.n||10,seg=len/n,curl=o.curl||.1,amp=o.amp||.12;let a=ang,px=x,py=y;
 for(let i=0;i<n;i++){a+=curl+Math.sin(t*1.5+ph+i*.55)*amp*(.4+i/n);const nx=px+Math.cos(a)*seg,ny=py+Math.sin(a)*seg,w=Math.max(1.6,w0*(1-i/n*.85));
  S(P,[[px,py],[nx,ny]],w,col,{keep:1});if(o.suck&&i>1&&i%3===0)Bb(P,nx+Math.cos(a+1.57)*w*.45,ny+Math.sin(a+1.57)*w*.45,1.5,1.5,o.suck);px=nx;py=ny}
 return{x:px,y:py,a}}
const spores=(P,t,n,cols,x0,x1,y0,y1,sp=1)=>{for(let i=0;i<n;i++){const ph=(t*.1*sp+H(i)*3)%1,x=x0+(x1-x0)*H(i+3)+Math.sin(t*1.3+i*2)*8,y=y0-(y0-y1)*ph;const r=1.3+H(i+8)*1.6;Bb(P,x,y,r,r,cols[i%cols.length]);if(i%3===0)Bb(P,x,y,r*2.1,r*2.1,cols[(i+1)%cols.length])}};
/* shared factory: bake the still parts once per scale and damage stage, draw 16 sway slices, then the moving pieces */
function mk(stat,dyn,o={}){let SP=null;const OFF=o.off||R.swayOff,BOB=o.bob||(()=>0);
 const sway=(P,t,w,a)=>{const dy=BOB(t,w,a);for(const e of P){if(e.k==='stem')e.pts=e.pts.map(([x,y])=>[x+OFF(t,y),y+dy]);else{e.x+=OFF(t,e.y);e.y+=dy}}};const BAKE=new Map(),X0=-200,X1=200,Y0=-340,Y1=12,NS=16;const sp=()=>SP||(SP=stat());
 const stage=d=>d<.34?0:Math.min(6,Math.ceil((d-.34)/.66*6)),dqOf=s=>s?Math.min(1,.34+s/6*.66):0;
 function full(t,w,a){const P=sp().map(e=>e.k==='stem'?Object.assign({},e,{pts:e.pts.map(q=>q.slice())}):Object.assign({},e));sway(P,t,w,a);const D=dyn(t,w,a);sway(D,t,w,a);return P.concat(D)}
 function draw(c,t,w,a,d,pieces){const st=stage(d||0),dq=dqOf(st),M=c.getTransform(),k=Math.max(.5,Math.round(Math.hypot(M.a,M.b)*4)/4),key=k+'|'+(c.shadowBlur>0?1:0)+'|'+st;let B=BAKE.get(key);
  if(!B){if(BAKE.size>=10)BAKE.delete(BAKE.keys().next().value);const cv=document.createElement('canvas');cv.width=Math.ceil((X1-X0)*k);cv.height=Math.ceil((Y1-Y0)*k);const g=cv.getContext('2d');
   g.setTransform(k,0,0,k,-X0*k,-Y0*k);g.shadowColor=c.shadowColor;g.shadowBlur=c.shadowBlur;g.shadowOffsetX=c.shadowOffsetX;g.shadowOffsetY=c.shadowOffsetY;pieces(g,sp(),dq);B={cv};BAKE.set(key,B)}
  const sh=c.shadowColor,sb=c.shadowBlur,sx=c.shadowOffsetX,sy=c.shadowOffsetY;c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetX=c.shadowOffsetY=0;
  const hh=(Y1-Y0)/NS;for(let i=0;i<NS;i++){const y=Y0+i*hh,off=Math.round(OFF(t,y+hh/2)*k)/k,dy=Math.round(BOB(t,w,a)*k)/k;c.drawImage(B.cv,0,i*hh*k,B.cv.width,Math.min(hh*k+1,B.cv.height-i*hh*k),X0+off,y+dy,X1-X0,hh+1/k)}
  c.shadowColor=sh;c.shadowBlur=sb;c.shadowOffsetX=sx;c.shadowOffsetY=sy;const D=dyn(t,w,a);sway(D,t,w,a);pieces(c,D,dq)}
 return{stat:sp,dyn,full,draw}}
const PAL={jelly:{back:'#2a2a10',l1:'#6a7a1a',l2:'#8a9a24',hi:'#a8b83a',spot:'#f0f4c0',rim:'#d8d890',mid:'#4a2a5a',vd:'#140a1c'}};
const lite=(P,x,y,r,i,pal,sx=1,lean=0)=>{const rot=(H(i)-.5)*.5;Bb(P,x,y,r*.98*sx,r*.98,pal.back);for(let k=0;k<5;k++){const an=-PI/2+rot+k/5*TAU;Bb(P,x+Math.cos(an)*r*.55*sx+lean*r*.35,y+Math.sin(an)*r*.55,r*.5*sx,r*.46,k%2?pal.l1:pal.l2)}
 for(let k=0;k<5;k++){const an=-PI/2+rot+k/5*TAU+.3;Bb(P,x+Math.cos(an)*r*.6*sx+lean*r*.35,y+Math.sin(an)*r*.6,r*.06*sx,r*.055,pal.spot)}Bb(P,x+lean*r,y,r*.34*sx,r*.34,pal.rim);Bb(P,x+lean*r,y,r*.24*sx,r*.24,pal.vd)};
const spot=(P,t,n,cols,x0,x1,y0,y1)=>spores(P,t,n,cols,x0,x1,y0,y1);
const JB=[0,-146],JR=62;
const J=mk(()=>{const P=[];
 for(let i=0;i<9;i++){const f=i/8*2-1;Bb(P,f*135,-232-Math.sqrt(1-f*f)*66,38,24,'#2a1634')}
 for(let i=0;i<13;i++){const f=i/12*2-1,x=f*131,y=-236-Math.sqrt(1-f*f)*72;Bb(P,x,y,36-Math.abs(f)*8,20,i%2?'#4a2a5a':'#3e2250')}
 for(let i=0;i<11;i++){const f=i/10*2-1,x=f*106,y=-262-Math.sqrt(1-f*f)*52;Bb(P,x,y,28,15,i%2?'#5e3a70':'#6a4480',(i%3)+1)}
 for(let i=0;i<12;i++){const f=i/11*2-1,x=f*94+H(i)*8,y=-270-Math.sqrt(1-f*f)*50;Bb(P,x,y,16+H(i+3)*6,8,i%2?'#9ab030':'#b8c44a')}
 for(let i=0;i<7;i++){const f=i/6*2-1;Bb(P,f*60,-306-Math.sqrt(1-f*f)*14,20,10,'#a8b83a')}
 for(let i=0;i<14;i++){const f=i/13*2-1;Bb(P,f*144,-226+Math.abs(f)*8,16,12,'#4a2a5a');Bb(P,f*144,-224+Math.abs(f)*8,6,5,'#e8f0c0')}
 for(const d of[-1,1])for(let k=0;k<2;k++)S(P,[[d*(30+k*34),-228],[d*(20+k*26),-196],[d*(JR*.7+k*10),JB[1]-JR*.5]],6-k*2,'#2a3a20',{keep:1});
 bloomX(P,JB[0],JB[1],JR,12,PAL.jelly);Bb(P,JB[0],JB[1],JR*.4,JR*.4,'#e0f0a0');Bb(P,JB[0],JB[1],JR*.34,JR*.34,'#4a2a5a');Bb(P,JB[0],JB[1],JR*.26,JR*.26,'#140a1c');
 return P},(t,w,a)=>{const P=[],k=a>0?Math.sin(Math.min(1,a)*PI):0,wk=w?1:0;
 /* idle: trailing vines. walking: they stream backwards and the body bobs faster. attacking: the roots and the front vines whip forwards, the mouth flares and spores jet out */
 for(let i=0;i<9;i++){const f=i/8*2-1,x=f*126,fw=f>.1?k*.95:k*.25,e=tent(P,x,-224,PI/2-f*.04+wk*.38-fw,(105+H(i)*45)*(1+k*.25),5,t*(1+wk*.6),i*.9,i%2?'#5a6a1a':'#4a2a5a',{n:12,curl:wk*.02,amp:.09+wk*.04});Bb(P,e.x,e.y,3.4,3.4,'#e8f0c0');Bb(P,e.x,e.y,6.5,6.5,'#b8c44a')}
 for(let i=0;i<3;i++){const x=(i-1)*34;tent(P,x,JB[1]+JR*.7,PI/2+(i-1)*.25+wk*.3-k*(1.15-i*.1),84*(1+k*.55),9,t*(1+wk*.5),i*1.7+3,'#4a3a2a',{n:8,curl:(i-1)*.04-k*.03,amp:.12})}
 for(let q=0;q<4;q++){const a2=t*(.5+wk*.5)+q*1.57,x=Math.cos(a2)*122,y=JB[1]+Math.sin(a2)*34+10,ang=a2*1.5;S(P,[[x-Math.cos(ang)*9,y-Math.sin(ang)*9],[x+Math.cos(ang)*9,y+Math.sin(ang)*9]],13,'#5a4030',{keep:1});Bb(P,x+Math.cos(ang)*9,y+Math.sin(ang)*9,5,6.5,'#e0c898');L(P,x,y,10,2.4,ang+2,'#3a2a20',null)}
 for(let q=0;q<3;q++){const a2=-t*(.4+wk*.4)+q*2.1+.6,x=Math.cos(a2)*100,y=JB[1]-22+Math.sin(a2)*26;lite(P,x,y,11,q+60,PAL.jelly,.9,.1)}
 if(a>0){const q=1-Math.min(1,a),ox=JB[0],oy=JB[1];
  Bb(P,ox,oy,JR*.4*(1+k*.5),JR*.4*(1+k*.5),'#e0f0a0');Bb(P,ox,oy,JR*.3*(1+k*.4),JR*.3*(1+k*.4),'#4a2a5a');Bb(P,ox,oy,JR*.2*(1+k*.3),JR*.2*(1+k*.3),'#140a1c');
  for(let i=0;i<14;i++){const s=Math.min(1,q*(1.1+H(i)*.9)),x=ox+10+s*(150+H(i+3)*90),y=oy+Math.sin(i*2.3)*18*s+s*s*40,r=2.4+H(i+5)*3.6;Bb(P,x,y,r,r,i%3?'#e8f0c0':i%2?'#b8c44a':'#c8a0e8');if(i%4===0)Bb(P,x,y,r*2,r*1.6,'#8a9a24')}}
 spot(P,t,14,['#e8f0c0','#b8c44a','#c8a0e8'],-118,118,-6,-300);
 return P},{bob:(t,w,a)=>Math.sin(t*(w?2.4:1.1))*(w?10:7)+(a>0?-Math.sin(Math.min(1,a)*PI)*12:0)});
return{J}})();

/* Rootbound art PALETTE: World 11 secret plant mock-up. A colossal Meranti (Shorea) strangled in Tetrastigma vines that carry Rafflesia arnoldii blooms.
   Not wired into the game. Same piece format as secrets78.js (leaf/stem/blob/flower pieces). Height matches Living Mountain (about -322 at the crown top). */
