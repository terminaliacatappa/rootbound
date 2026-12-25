/*§§ =========================================================================
   31. Art: Giant Meranti (Rafflesia host tree)    (src/js/31-art-giant-meranti.js)
   RAFF = the World 11 secret, its blooms and host drawing.
   ========================================================================= §§*/
const RAFF=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+5.3)*43758.5453;return v-Math.floor(v)};
const L=(P,x,y,len,wid,ang,col,br)=>P.push({k:'leaf',x,y,len,wid,ang,col,br});
const S=(P,pts,w,col,ex)=>P.push(Object.assign({k:'stem',pts,w,col},ex||{}));
const Bb=(P,x,y,rx,ry,col,br,hi)=>P.push({k:'blob',x,y,rx,ry,col,br,hi});
/* one Rafflesia arnoldii seen face-on: five fat brick-red lobes, cream warts, a dark ringed opening */
function bloom(P,x,y,r,i,pulse){r*=1+pulse;const rot=(H(i)-.5)*.5;
 Bb(P,x,y,r*.98,r*.98,'#7a1a18');
 for(let k=0;k<5;k++){const an=-PI/2+rot+k/5*TAU,lx=x+Math.cos(an)*r*.55,ly=y+Math.sin(an)*r*.55;
  Bb(P,lx,ly,r*.5,r*.46,k%2?'#b3302a':'#c23a2e');Bb(P,lx-r*.06,ly-r*.08,r*.36,r*.3,k%2?'#c44034':'#d44a38')}
 for(let k=0;k<5;k++){const an=-PI/2+rot+k/5*TAU;for(let j=0;j<6;j++){const d=r*(.38+.4*H(k*7+j+i)),aa=an+(H(j*3+k+i*2)-.5)*.9;
  Bb(P,x+Math.cos(aa)*d,y+Math.sin(aa)*d,r*(.05+.04*H(j+k)),r*(.045+.035*H(j+k+3)),'#f6e2c8')}}
 Bb(P,x,y,r*.34,r*.34,'#e9b88c');Bb(P,x,y,r*.28,r*.28,'#7a2a20');Bb(P,x,y,r*.19,r*.19,'#2a0a0a');
 for(let k=0;k<9;k++){const an=k/9*TAU;Bb(P,x+Math.cos(an)*r*.3,y+Math.sin(an)*r*.3,r*.035,r*.035,'#f6e2c8')}}
/* a closed bloom bud: a dark brown cabbage ball with ridged scales */
function bud(P,x,y,r,i){Bb(P,x,y,r,r*.92,'#4a2a22');Bb(P,x-r*.1,y-r*.12,r*.78,r*.7,'#5e3328');
 for(let k=0;k<3;k++)S(P,[[x-r*.7,y-r*.3+k*r*.4],[x,y-r*.7+k*r*.45],[x+r*.7,y-r*.3+k*r*.4]],1.1,'#3a1e18');Bb(P,x+r*.25,y-r*.35,r*.2,r*.14,'#8a5240')}
/* Tetrastigma leaf: five leaflets fanned from one point */
function palm(P,x,y,dir,sz,ang,i,col){const a0=dir>0?-.25:PI+.25;for(let k=0;k<5;k++){const a=a0+dir*(k-2)*.5+ang*(1+.3*(k-2))*dir*.6;L(P,x,y,sz*(k===2?1:.82),sz*.2,a,col||(k%2?'#3c8a3a':'#4aa044'))}}
const BLOOMS=[[-2,-18,30],[36,-52,23],[-32,-84,27],[30,-122,22],[-30,-162,24],[26,-200,19],[-24,-234,15],[-66,-10,13],[70,-8,15]];
/* breeze: the crown sways, the base stays put */
const swayOff=(t,y)=>(Math.sin(t*.8)*5+Math.sin(t*1.9)*1.2)*Math.pow(Math.min(1,-y/322),2);
function sway(P,t){for(const e of P){if(e.k==='stem')e.pts=e.pts.map(([x,y])=>[x+swayOff(t,y),y]);else e.x+=swayOff(t,e.y)}}
const vx=(y,ph,amp)=>amp*Math.sin(-y*.052+ph);
const PL={
statP(){const P=[],pu=0;
 /* buttress roots and trunk */
 for(let i=0;i<7;i++){const d=i<3?-1:1,k=(i%3)+1;S(P,[[d*10,-60],[d*(34+k*9),-16],[d*(54+k*16),0]],16-k*3,i%2?'#6a4430':'#5a3a2a',{keep:1})}
 S(P,[[0,-4],[1,-90]],46,'#7a4e38',{keep:1});S(P,[[1,-90],[2,-170]],41,'#7a4e38',{keep:1});S(P,[[2,-170],[0,-252]],35,'#7a4e38',{keep:1});
 S(P,[[-11,-6],[-10,-96],[-9,-180],[-8,-250]],9,'#9a6a4c',{keep:1});S(P,[[12,-6],[12,-100],[10,-250]],7,'#5e3a2a',{keep:1});
 for(let i=0;i<9;i++)S(P,[[(H(i)-.5)*30,-20-i*26],[(H(i)-.5)*30+3,-34-i*26]],1.6,'#4a2c20',{keep:1});
 /* Tetrastigma vines: thick woody stems wrapped round the trunk */
 const V=[[0,15,5.4],[PI,15,5],[PI/2,13,3.2],[PI*1.5,14,3]],top=-262;
 for(const [ph,amp,wd] of V){for(let y=-6;y>top;y-=12)S(P,[[vx(y,ph,amp),y],[vx(y-12,ph,amp),y-12]],wd+2.4,'#3e4a28',{keep:1})}
 for(const [ph,amp,wd] of V){for(let y=-6;y>top;y-=12)S(P,[[vx(y,ph,amp),y],[vx(y-12,ph,amp),y-12]],wd,ph<4?'#6a7a3c':'#5a6a34',{keep:1})}
 /* blooms and buds, on stalks off the vines */
 const BL=BLOOMS;
 const BD=[[-48,-36,7],[50,-92,8],[-46,-126,7],[46,-170,8],[-38,-208,7],[22,-248,6],[-12,-60,5]];
 BD.forEach(([x,y,r],i)=>{S(P,[[x*.4,y+r],[x,y]],2,'#4a5a2a',{keep:1});bud(P,x,y,r,i)});
 BL.forEach(([x,y,r],i)=>{if(Math.abs(x)<50&&y<-30)S(P,[[x*.3,y+4],[x,y]],3,'#4a5a2a',{keep:1});bloom(P,x,y,r,i,pu*(i%2?1:-1))});
 /* vine foliage, drawn over the edges of the blooms */
 let n=0;for(const [ph,amp,wd] of V)for(let y=-24;y>top;y-=24+H(n)*8){n++;const x=vx(y,ph,amp),dir=n%2?1:-1,sz=15+H(n+2)*7;
  S(P,[[x,y],[x+dir*7,y-4]],1.5,'#4a5a2a',{keep:1});palm(P,x+dir*7,y-4,dir,sz,0,n)}
 return P},
dynP(t){const P=[],br=Math.sin(t*1.1)*1.5,top=-262,BL=BLOOMS;
 /* hanging tendrils */
 for(let i=0;i<5;i++){const x=-14+i*7,y=-250;S(P,[[x,y],[x+Math.sin(t*1.4+i)*3,y+14],[x+Math.sin(t*1.4+i)*5-4,y+34]],1.4,'#6a7a3c',{keep:1})}
 /* branches and the wide, clear umbrella canopy */
 for(const d of[-1,1])for(const [bx,by,ex,ey,wd] of[[8,-246,70,-266,10],[6,-254,130,-286,8]])S(P,[[d*bx,by],[d*(bx+ex)/2,by-12],[d*ex,ey]],wd,'#6a4430',{br:d<0?1:2});
 S(P,[[0,-250],[1,-290],[0,-312]],11,'#6a4430',{br:3});
 const C=[];for(let i=0;i<15;i++){const f=i/14*2-1;C.push([f*150,-270-Math.cos(f*1.57)*22+H(i)*10,34+H(i+9)*12,i])}
 for(const [x,y,r,i] of C)Bb(P,x+Math.sin(t*1.1+i)*2,y+10+br*.4,r*1.15,r*.5,'#235a32',(i%3)+1);
 for(const [x,y,r,i] of C)Bb(P,x+Math.sin(t*1.1+i)*2.5,y+br*.5,r,r*.52,i%2?'#2f7a42':'#3a8a48',(i%3)+1);
 for(let i=0;i<11;i++){const f=i/10*2-1,x=f*118,y=-284-Math.cos(f*1.57)*20+H(i+4)*8;Bb(P,x+Math.sin(t*1.3+i)*3,y+br*.6,26+H(i)*8,15,i%2?'#4a9a4a':'#58a850',(i%3)+1)}
 for(let i=0;i<6;i++){const f=i/5*2-1,x=f*74;Bb(P,x+Math.sin(t*1.5+i)*3,-312-Math.cos(f*1.2)*5+br*.6,22,12,'#68b858',(i%3)+1)}
 /* a few winged Meranti seeds spinning down */
 for(let i=0;i<4;i++){const ph=(t*.18+i*.25)%1,x=-90+i*60+Math.sin(t*1.6+i*2)*14,y=-250+ph*250,sp=t*7+i*2;
  for(const d of[0,1])L(P,x,y,9,2.2,sp+d*PI,'#d09a4a',null);Bb(P,x,y,1.6,1.6,'#7a4a2a',null)}
 /* flies buzzing round the blooms */
 for(let i=0;i<7;i++){const b=BL[i%5],an=t*(2.2+i*.3)+i*1.7,rr=b[2]*.9+8;Bb(P,b[0]+Math.cos(an)*rr,b[1]+Math.sin(an*1.3)*rr*.6,1.7,1.4,'#2a2420',null)}
 sway(P,t);return P},
raffmeranti(t,w,a){const P=PL.statP().map(e=>e.k==='stem'?Object.assign({},e,{pts:e.pts.map(q=>q.slice())}):Object.assign({},e));sway(P,t);return P.concat(PL.dynP(t))}};
/* Fast path for the game: the trunk, vines, blooms and buds never move, so they are baked once into a bitmap (per scale) and drawn in 16 slices
   that follow the sway. Only the canopy, tendrils, seeds and flies are drawn as pieces. Damage is quantised to 6 stages above 34% lost (the game's own thresholds); each stage gets its own bitmap, baked the first time it is reached. */
const BAKE=new Map(),X0=-190,X1=190,Y0=-340,Y1=12,NS=16;
function stageOf(d){return d<.34?0:Math.min(6,Math.ceil((d-.34)/.66*6))}
function bake(c,pieces,st){const M=c.getTransform(),k=Math.max(.5,Math.round(Math.hypot(M.a,M.b)*4)/4),key=k+'|'+(c.shadowBlur>0?1:0)+'|'+st,dq=st?Math.min(1,.34+st/6*.66):0;let B=BAKE.get(key);
 if(!B){if(BAKE.size>=10)BAKE.delete(BAKE.keys().next().value);const cv=document.createElement('canvas');cv.width=Math.ceil((X1-X0)*k);cv.height=Math.ceil((Y1-Y0)*k);const g=cv.getContext('2d');
  g.setTransform(k,0,0,k,-X0*k,-Y0*k);g.shadowColor=c.shadowColor;g.shadowBlur=c.shadowBlur;g.shadowOffsetX=c.shadowOffsetX;g.shadowOffsetY=c.shadowOffsetY;pieces(g,PL.statP(),dq);B={cv,k};BAKE.set(key,B)}
 return B}
function draw(c,t,w,a,d,pieces){const st=stageOf(d||0),dq=st?Math.min(1,.34+st/6*.66):0;
 const B=bake(c,pieces,st),k=B.k,sh=c.shadowColor,sb=c.shadowBlur,sx=c.shadowOffsetX,sy=c.shadowOffsetY;
 c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetX=c.shadowOffsetY=0;
 const hh=(Y1-Y0)/NS;for(let i=0;i<NS;i++){const y=Y0+i*hh,off=Math.round(swayOff(t,y+hh/2)*k)/k;c.drawImage(B.cv,0,i*hh*k,B.cv.width,Math.min(hh*k+1,B.cv.height-i*hh*k),X0+off,y,X1-X0,hh+1/k)}
 c.shadowColor=sh;c.shadowBlur=sb;c.shadowOffsetX=sx;c.shadowOffsetY=sy;pieces(c,PL.dynP(t),dq)}
return{PL,draw,bloom,bud,palm,swayOff,sway,H,L,S,Bb}})();

const MF=(()=>{const {H,L,S,Bb,bud,palm}=RAFF,PI=Math.PI,TAU=PI*2,vx=(y,ph,amp)=>amp*Math.sin(-y*.052+ph);
const BLOOMS=[[-2,-18,30],[36,-52,23],[-32,-84,27],[30,-122,22],[-30,-162,24],[26,-200,19],[-24,-234,15],[-66,-10,13],[70,-8,15]];
const PAL={base:{b:'#7a1a18',l1:'#b3302a',l2:'#c23a2e',h1:'#c44034',h2:'#d44a38',f:'#f6e2c8',c:'#e9b88c',c2:'#7a2a20'},
 corpse:{b:'#3e1226',l1:'#74304a',l2:'#8a3c52',h1:'#9a4a5c',h2:'#aa5a66',f:'#e8e2c0',c:'#d8c890',c2:'#5a2030'}};
function bloom(P,x,y,r,i,pal){const q=PAL[pal]||PAL.base,rot=(H(i)-.5)*.5;
 Bb(P,x,y,r*.98,r*.98,q.b);
 for(let k=0;k<5;k++){const an=-PI/2+rot+k/5*TAU,lx=x+Math.cos(an)*r*.55,ly=y+Math.sin(an)*r*.55;
  Bb(P,lx,ly,r*.5,r*.46,k%2?q.l1:q.l2);Bb(P,lx-r*.06,ly-r*.08,r*.36,r*.3,k%2?q.h1:q.h2)}
 const nf=pal==='corpse'?9:6;
 for(let k=0;k<5;k++){const an=-PI/2+rot+k/5*TAU;for(let j=0;j<nf;j++){const d=r*(.38+.4*H(k*7+j+i)),aa=an+(H(j*3+k+i*2)-.5)*.9;
  Bb(P,x+Math.cos(aa)*d,y+Math.sin(aa)*d,r*(.05+.04*H(j+k)),r*(.045+.035*H(j+k+3)),q.f)}}
 Bb(P,x,y,r*.34,r*.34,q.c);Bb(P,x,y,r*.28,r*.28,q.c2);Bb(P,x,y,r*.19,r*.19,'#2a0a0a');
 for(let k=0;k<9;k++){const an=k/9*TAU;Bb(P,x+Math.cos(an)*r*.3,y+Math.sin(an)*r*.3,r*.035,r*.035,q.f)}}
/* a Rafflesia fruit: a woody ball with a pale pitted top */
function fruit(P,x,y,r,i){Bb(P,x,y,r,r*.95,'#5a3a2a');Bb(P,x-r*.1,y-r*.1,r*.8,r*.74,'#6e4634');Bb(P,x,y-r*.5,r*.66,r*.3,'#d8c8a0');
 for(let k=0;k<7;k++)Bb(P,x+(H(k+i)-.5)*r*1.0,y-r*.5+(H(k*3+i)-.5)*r*.3,r*.07,r*.06,'#4a2e22')}
function flies(form,n,t){const D=[];
 const nfl=form==='fruit'?0:form==='corpse'?Math.min(n,9)*2:Math.min(n,9);
 for(let i=0;i<nfl;i++){const b=BLOOMS[i%Math.max(1,Math.min(n,9))],an=t*(2.2+i*.3)+i*1.7,rr=b[2]*.9+8;Bb(D,b[0]+Math.cos(an)*rr,b[1]+Math.sin(an*1.3)*rr*.6,1.7,1.4,'#2a2420',null)}
 return D}
function tree(form,n,t,part){const P=[],top=-262;
 for(let i=0;i<7;i++){const d=i<3?-1:1,k=(i%3)+1;S(P,[[d*10,-60],[d*(34+k*9),-16],[d*(54+k*16),0]],16-k*3,i%2?'#6a4430':'#5a3a2a',{keep:1})}
 S(P,[[0,-4],[1,-90]],46,'#7a4e38',{keep:1});S(P,[[1,-90],[2,-170]],41,'#7a4e38',{keep:1});S(P,[[2,-170],[0,-252]],35,'#7a4e38',{keep:1});
 S(P,[[-11,-6],[-10,-96],[-9,-180],[-8,-250]],9,'#9a6a4c',{keep:1});S(P,[[12,-6],[12,-100],[10,-250]],7,'#5e3a2a',{keep:1});
 for(let i=0;i<9;i++)S(P,[[(H(i)-.5)*30,-20-i*26],[(H(i)-.5)*30+3,-34-i*26]],1.6,'#4a2c20',{keep:1});
 const V=[[0,15,5.4],[PI,15,5],[PI/2,13,3.2],[PI*1.5,14,3]];
 for(const [ph,amp,wd] of V){for(let y=-6;y>top;y-=12)S(P,[[vx(y,ph,amp),y],[vx(y-12,ph,amp),y-12]],wd+2.4,'#3e4a28',{keep:1})}
 for(const [ph,amp,wd] of V){for(let y=-6;y>top;y-=12)S(P,[[vx(y,ph,amp),y],[vx(y-12,ph,amp),y-12]],wd,ph<4?'#6a7a3c':'#5a6a34',{keep:1})}
 BLOOMS.forEach(([x,y,r],i)=>{if(Math.abs(x)<50&&y<-30)S(P,[[x*.3,y+4],[x,y]],3,'#4a5a2a',{keep:1});
  if(form==='fruit')fruit(P,x,y,r*.55,i);else if(i<n)bloom(P,x,y,r,i,form==='corpse'?'corpse':'base');else bud(P,x,y,r*.42,i)});
 let m=0;for(const [ph,amp,wd] of V)for(let y=-24;y>top;y-=24+H(m)*8){m++;const x=vx(y,ph,amp),dir=m%2?1:-1,sz=15+H(m+2)*7;
  S(P,[[x,y],[x+dir*7,y-4]],1.5,'#4a5a2a',{keep:1});palm(P,x+dir*7,y-4,dir,sz,0,m)}
 const CAN=RAFF.PL.dynP(t).filter(e=>e.col!=='#2a2420'&&e.col!=='#d09a4a'&&!(e.k==='blob'&&e.col==='#7a4a2a'));if(part==='stat')return P.concat(CAN);RAFF.sway(P,t);
 return P.concat(CAN).concat(flies(form,n,t))}
/* friendly plants, small / medium / tall, each with a spot for one bloom */
const SPOT={small:[13,-9,11],medium:[17,-15,15],tall:[17,-22,21]};
function plant(kind,on,t,seed){const P=[],sw=Math.sin((t||0)*1.2+(seed||0))*(kind==='tall'?3:1.5);
 if(kind==='small'){for(let k=0;k<7;k++)L(P,0,-3,34+H(k+seed)*14,6,-PI/2+(k-3)*.34+sw*.01,k%2?'#4a9a44':'#5aaa4c',null);Bb(P,0,-3,9,5,'#3a7a36')}
 else if(kind==='medium'){S(P,[[0,0],[2,-50],[0,-84]],7,'#7a5638',{keep:1});for(const [x,y,r] of[[-20,-80,22],[18,-86,24],[0,-110,26],[-8,-64,18],[14,-62,17]])Bb(P,x+sw,y,r,r*.8,'#3f9a4a',1);Bb(P,sw,-112,15,9,'#5ab05a')}
 else{S(P,[[0,0],[2,-90],[0,-190]],15,'#8a6240',{keep:1});S(P,[[-8,-4],[-6,-100],[-4,-186]],5,'#a67a52',{keep:1});for(const [x,y,r] of[[-40,-200,34],[38,-206,36],[0,-236,42],[-18,-180,28],[22,-182,28],[0,-212,34]])Bb(P,x+sw,y,r,r*.72,'#2f8a42',1);Bb(P,sw,-246,24,12,'#58b058')}
 const [sx,sy,sr]=SPOT[kind];S(P,[[sx*.4,sy+3],[sx,sy]],2,'#4a5a2a',{keep:1});
 if(on)bloom(P,sx,sy,sr,seed||0,'base');else bud(P,sx,sy,sr*.45,seed||0);return P}
return{tree,flies,plant,bloom,SPOT,PAL}})();

/* Rootbound art: Garden 11 (Borneo rainforest plants). Piece format: leaf / stem / blob. Every piece starts inside or on another one. */
