/*§§ =========================================================================
   12. Art: the first 30 plants    (src/js/12-art-plants30.js)
   Piece builders for the original Southeast Asian roster: herbs, shrubs
   and specials, palms, mangroves and fruit trees, giant trees.
   ========================================================================= §§*/
/* =====================================================================
   Rootbound art pack — art/plants30.js  (Artist, v1, 2026-12-18)
   The Designer's 30 Southeast Asian plants (design/roster.md looks brief).
   Paste after art/sprites.js. Adds ART.P30 (piece builders), ART.DRAW30
   (ready DRAW functions) and ART.SIZE30 (height and portrait scale).
     DRAW[k] = ART.DRAW30[k]   for every key in ART.DRAW30
     signature (c,t,w,a,d,o): d = damage 0..1, o = optional state:
       mimosa  o.fold  0..1  folded leaflets (ability active)
       pitcher o.shut  0..1  lid closed (human trapped)
       bamboo  o.seg   number of culm segments (default 5, grows with reach)
       rafflesia o.pulse 0..1 stink pulse
       kaduk   o.regrow 1    smaller, paler regrown clump
   Turmeric's yellow tint on humans: ART.tint(c,k,t) after DRAW[k] for a human.
   Faceless, paper cut-out, feet at 0,0 facing +x.
   ===================================================================== */
Object.assign(ART,(()=>{
const PI=Math.PI,H=x=>{const v=Math.sin(x*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
const L=(P,x,y,len,wid,ang,col,on,fr)=>P.push({k:'leaf',x,y,len,wid,ang,col,on,fr});
const S=(P,pts,w,col,ex)=>P.push(Object.assign({k:'stem',pts,w,col},ex||{}));
const B=(P,x,y,rx,ry,col,ex)=>P.push(Object.assign({k:'blob',x,y,rx,ry,col},ex||{}));
const F=(P,x,y,r,col,c2,on)=>P.push({k:'flower',x,y,r,col,c2,on});
const roots=(P,t,w,sp,col,len=6)=>{const k=Math.sin(t*8)*(w?3:0);for(const [x0,x1] of[[-1,-sp+k],[0,k*.3],[1,sp-k]])S(P,[[x0,-len],[x1,0]],2.2,col,{keep:1})};
const sway=(t,f=1.5,a=.05)=>Math.sin(t*f)*a;
/* pinnate frond: rachis from x,y at angle ang (radians), drooping by droop */
function frond(P,x,y,ang,len,col,n,lw,on,droop=.5){const ex=x+Math.cos(ang)*len,ey=y+Math.sin(ang)*len,mx=x+Math.cos(ang)*len*.55,my=y+Math.sin(ang)*len*.55-len*.05;
 const tx=ex+Math.cos(ang)*0,ty=ey+len*droop*.35;S(P,[[x,y],[mx,my],[tx,ty]],1.4,'#6a7a3a',{on});
 for(let i=1;i<=n;i++){const f=i/(n+1),px=(1-f)**2*x+2*(1-f)*f*mx+f*f*tx,py=(1-f)**2*y+2*(1-f)*f*my+f*f*ty,ta=Math.atan2(ty-my,tx-mx)*f+Math.atan2(my-y,mx-x)*(1-f);
  for(const sd of[-1,1])L(P,px,py,lw*(1-f*.4),lw*.16,ta+sd*.9+.35,col[(i+(sd>0))%col.length],on)}}
const G=['#2e8a3a','#3a9c44','#27783a'],LG=['#5cbf3e','#4caf35','#6fcc4a'];
const P30={
/* ---------- herbs ---------- */
pegaga(t,w,a){const P=[],s=sway(t,2,.06);
 for(const sd of[-1,1])S(P,[[0,-2],[sd*9,-4],[sd*17,-1]],1.3,'#7a9a4a');
 for(const [x,y,sc] of[[-17,-3,.7],[17,-3,.7],[0,-5,1]]){for(let i=0;i<5;i++){const an=-PI/2+(i-2)*.55+s;S(P,[[x,y],[x+Math.cos(an)*9*sc,y+Math.sin(an)*9*sc]],1,'#8aa85a');
  const lx=x+Math.cos(an)*12*sc,ly=y+Math.sin(an)*12*sc;L(P,lx-4.6*sc,ly,9.2*sc,3.6*sc,0,G[i%3]);L(P,lx,ly-4*sc,8*sc,2.6*sc,PI/2,G[(i+1)%3])}}
 roots(P,t,w,4,'#7a6a4a',3);return P},
kaduk(t,w,a,o={}){const P=[],s=sway(t,2,.05),k=o.regrow?.7:1,pale=o.regrow?.35:0;roots(P,t,w,5,'#6a5a3a',4);
 for(let i=0;i<7;i++){const an=-PI/2+(i-3)*.42+s,len=(18+H(i)*8)*k,ex=Math.cos(an)*len,ey=-4+Math.sin(an)*len;S(P,[[0,-4],[ex*.5,ey*.6],[ex,ey]],1.3,'#5a8a3a');
  const col=ART.mix(G[i%3],'#a8d080',pale);for(const sd of[-1,1])L(P,ex,ey,9*k,4.2*k,an+sd*.45,col)}return P},
kesum(t,w,a){const P=[],s=sway(t,2.2,.05);roots(P,t,w,5,'#8a4a3a',4);
 for(const [x,h] of[[-4,26],[0,34],[5,28]]){const st=[[x,-4],[x+2,-h*.5],[x-1,-h]];S(P,st,1.6,'#a8483a');for(let j=1;j<=3;j++){const y=-4-h*j/3.4;B(P,x+(j===2?2:0),y,1.2,1.2,'#7a2a22');
   for(const sd of[-1,1]){const an=-PI/2+sd*1.1+s;L(P,x,y,13,2.6,an,'#3f9a3f');L(P,x+Math.cos(an)*4,y+Math.sin(an)*4,3.5,1.4,an,'#4a2a2a')}}}
 return P},
mimosa(t,w,a,o={}){const P=[],f=o.fold||0,s=sway(t,2,.04);roots(P,t,w,6,'#7a5a3a',4);
 S(P,[[0,-4],[3,-14],[0,-24]],1.6,'#8a5a3a');
 for(const [x,y,an0] of[[0,-12,-.5],[0,-12,PI+.5],[0,-20,-.9],[0,-20,PI+.9],[0,-24,-PI/2]]){const an=an0+f*(an0<-PI/2||an0>PI/2?-.9:.9)*(an0===-PI/2?0:1)+s,len=13;
  const ex=x+Math.cos(an)*len,ey=y+Math.sin(an)*len;S(P,[[x,y],[ex,ey]],.9,'#7a8a4a');
  for(let i=1;i<=6;i++){const px=x+(ex-x)*i/6.5,py=y+(ey-y)*i/6.5;for(const sd of[-1,1])L(P,px,py,3.6,1.1,an+sd*(1.25-f*1.05),'#5aa848')}}
 for(const [x,y] of[[-8,-26],[7,-28]]){S(P,[[0,-18],[x,y]],.7,'#8a6a4a');for(let i=0;i<10;i++){const an=i/10*TAU;B(P,x+Math.cos(an)*2.6,y+Math.sin(an)*2.6,1,1,'#f070b8',{fr:1})}B(P,x,y,2,2,'#ff9ad4',{fr:1})}
 return P},
kangkong(t,w,a){const P=[],s=sway(t,1.8,.05);roots(P,t,w,6,'#6a7a3a',3);
 for(const [x0,x1,y1] of[[-2,-16,-14],[0,-2,-24],[2,14,-18]]){S(P,[[x0,-3],[x1*.6,y1*.6],[x1,y1]],2.2,'#7cb850');
  const an=-PI/2+x1*.04+s;L(P,x1,y1,14,3.4,an,'#3faa45');L(P,x1,y1,5,1.6,an+PI-.6,'#2e9a3a');L(P,x1,y1,5,1.6,an+PI+.6,'#2e9a3a')}
 const fs=Math.sin(t*1.8)*1.2;S(P,[[1,-3],[9,-14],[9+fs,-26]],1.4,'#7cb850');                       // flower stalk from the base
 L(P,9+fs,-26,8,1.8,-PI/2+.15,'#e8d4f2',null,1);                                                       // trumpet tube
 B(P,10.2+fs,-34,5,2.6,'#e8d4f2',{fr:1});B(P,10.2+fs,-34.6,2,1.2,'#b07ac8',{fr:1});                   // flared mouth, purple throat
 L(P,9+fs,-26,3.2,1.6,-PI/2-.9,'#5aa848');L(P,9+fs,-26,3.2,1.6,-PI/2+1.1,'#5aa848');return P},
turmeric(t,w,a){const P=[],s=sway(t,1.6,.04);roots(P,t,w,6,'#b07a2a',4);
 B(P,0,-3,5,3,'#e0a020',{keep:1});
 for(let i=0;i<5;i++){const d=i-2,an=-PI/2+d*.26+s*(1+Math.abs(d)*.3);S(P,[[d,-4],[d*3,-14]],1.6,'#7aa848');L(P,d*3,-12,30-Math.abs(d)*4,5.5,an,['#3a9c44','#4caf45','#2e8a3a'][i%3])}
 return P},
bluepea(t,w,a){const P=[],s=sway(t,2,.05);roots(P,t,w,5,'#7a6a4a',3);
 S(P,[[3,0],[3,-40]],2,'#c9a46a',{keep:1});
 const pts=[];for(let i=0;i<=8;i++){pts.push([3+Math.sin(i*1.5)*5,-2-i*4.6])}
 for(let i=0;i<8;i++)S(P,[pts[i],pts[i+1]],1.2,'#5a9a3a');
 pts.forEach(([x,y],i)=>{if(i%2)for(const sd of[-1,1])L(P,x,y,6,2.4,(sd>0?0:PI)+s+sd*.3,'#3f9a3f');
  if(i%3===1){const fx=x+(i%2?6:-6),fy=y;F(P,fx,fy,3.6,'#2a4ad8','#f6e8a0')}});return P},
nestfern(t,w,a){const P=[],s=sway(t,1.4,.04);roots(P,t,w,6,'#5a3a22',3);
 for(let i=0;i<11;i++){const d=i-5,an=-PI/2+d*.27+s*(1+Math.abs(d)*.15),len=30-Math.abs(d)*2.2;
  for(let j=0;j<3;j++){const f=j/3;L(P,Math.cos(an)*len*f*.9,-6+Math.sin(an)*len*f*.9,len*.42,4,an+Math.sin(j*2+i)*.12,['#5cc04a','#4caf45','#6fd050'][(i+j)%3])}}
 B(P,0,-7,5,3.5,'#4a2e1a',{keep:1});return P},
/* ---------- shrubs and specials ---------- */
melastoma(t,w,a){const P=[],s=sway(t,1.8,.04);roots(P,t,w,7,'#7a5a3a');
 for(const [x,y] of[[-12,-30],[0,-40],[12,-30],[-6,-20],[8,-22]]){S(P,[[0,-6],[x*.5,y*.5],[x,y]],2,'#7a5040');
  for(let i=0;i<4;i++){const an=i/4*TAU+.4+s;L(P,x,y,10,3.6,an,G[i%3]);S(P,[[x,y],[x+Math.cos(an)*8,y+Math.sin(an)*8]],.5,'#a8d890')}}
 for(const [x,y] of[[-10,-36],[3,-46],[13,-35],[-14,-24]]){F(P,x,y,4.4,'#c868c8','#ffd84a')}return P},
torch(t,w,a){const P=[],s=sway(t,1.5,.04);roots(P,t,w,7,'#6a5a3a');
 for(const x of[-8,-3,4]){S(P,[[x,-4],[x,-46]],2.4,'#5a8a3a');for(let j=0;j<3;j++){const y=-20-j*12,sd=j%2?1:-1;L(P,x,y,22,4,-PI/2+sd*.85+s,G[j%3])}}
 S(P,[[9,-2],[10,-30],[9,-56]],1.8,'#6a8a3a');
 for(let r=0;r<4;r++)for(let i=0;i<6;i++){const an=-PI/2+(i-2.5)*.5;L(P,9,-56+r*2.2,9-r*1.2,3,an+r*.05,['#e8203a','#c8102a','#ff4a5a','#f06a8a'][r],null,r>1?1:0)}
 B(P,9,-59,3.4,4.6,'#d81030');return P},
simpoh(t,w,a){const P=[],s=sway(t,1.4,.04);roots(P,t,w,7,'#7a5a3a');
 S(P,[[0,-4],[-1,-22],[0,-36]],3.5,'#8a5a3a',{keep:1});
 for(let i=0;i<6;i++){const an=-PI/2+(i-2.5)*.6+s;L(P,0,-30,24,8.5,an,G[i%3]);S(P,[[0,-30],[Math.cos(an)*20,-30+Math.sin(an)*20]],.7,'#a8d890')}
 F(P,-12,-44,7,'#ffd21a','#e8a020');F(P,13,-40,6,'#ffd21a','#e8a020');
 for(let i=0;i<5;i++){const an=i/5*TAU-PI/2;L(P,-16,-26,6,2.6,an,'#d8203a',null,1)}B(P,-16,-26,2,2,'#f8f0e0',{fr:1});return P},
pitcher(t,w,a,o={}){const P=[],s=sway(t,1.6,.04),sh=o.shut||0;roots(P,t,w,6,'#6a5a3a',4);
 for(let i=0;i<4;i++){const an=-PI/2+(i-1.5)*.7+s;L(P,0,-4,16,3.6,an,G[i%3])}
 for(const [x,sc] of[[-11,.75],[6,1]]){S(P,[[0,-6],[x*.6,-10],[x,-7]],1,'#6a8a3a');const y=-4-12*sc;
  B(P,x,y+4*sc,7*sc,9*sc,'#efe0c0');B(P,x,y-4*sc,5.6*sc,2.2*sc,'#8a1e2a');
  for(let i=0;i<6;i++)B(P,x+(H(i+x)-.5)*9*sc,y+H(i*2+x)*11*sc,1.3*sc,1.1*sc,'#8a1e2a');
  P.push({k:'leaf',x:x-5*sc,y:y-4.5*sc,len:11*sc,wid:2.6*sc,ang:-1.1+sh*1.1,col:'#a8323a'})}
 return P},
makrut(t,w,a){const P=[],s=sway(t,1.6,.04);roots(P,t,w,6,'#6a5a3a');
 S(P,[[0,-4],[1,-20],[0,-30]],3,'#6a5a3a',{keep:1});
 for(const [x,y] of[[-14,-30],[0,-44],[14,-32],[-8,-20],[10,-20]]){S(P,[[0,-22],[x,y]],1.6,'#5a6a3a');B(P,x*.6,(y-22)/2-4,.9,1.6,'#3a4a2a');
  for(let i=0;i<4;i++){const an=i/4*TAU+.6+s;L(P,x,y,6,2.8,an,'#1e5a2a');L(P,x+Math.cos(an)*6,y+Math.sin(an)*6,7,3.2,an,'#24702f')}}
 for(const [x,y] of[[-10,-24],[8,-36],[12,-24]]){B(P,x,y,4.2,4.2,'#6aa83a',{fr:1});B(P,x-1,y-1,.8,.8,'#4a8a2a',{fr:1});B(P,x+1.6,y+1,.8,.8,'#4a8a2a',{fr:1})}return P},
rattan(t,w,a){const P=[],s=sway(t,1.4,.06);roots(P,t,w,6,'#6a5a3a',4);
 for(const [x,h,lean] of[[-3,44,-.2],[3,52,.25]]){const ex=x+Math.sin(lean)*h,ey=-h;S(P,[[x,-3],[x+lean*10,-h*.6],[ex,ey]],2.6,'#7a8a4a');
  for(let j=1;j<5;j++){const f=j/5,px=x+(ex-x)*f,py=-3+(ey+3)*f;B(P,px+1.5,py,.6,.6,'#3a3a2a');B(P,px-1.5,py+1,.6,.6,'#3a3a2a')}
  frond(P,ex,ey,lean>0?-.4:-PI+.4,18,G,5,8,null,.4);frond(P,ex,ey,-PI/2+lean,14,G,4,7,null,.2)}
 S(P,[[7,-40],[24+s*40,-46],[34+s*60,-34]],.8,'#8a9a5a');S(P,[[-6,-34],[-20,-40],[-28-s*40,-30]],.8,'#8a9a5a');return P},
banana(t,w,a){const P=[],s=sway(t,1.3,.05);roots(P,t,w,7,'#6a6a3a');
 S(P,[[0,-2],[0,-48]],7,'#8aa04a',{keep:1});S(P,[[-1.5,-4],[-1.5,-44]],2,'#6a5a3a',{keep:1});
 for(let i=0;i<5;i++){const sd=i%2?1:-1,an=-PI/2+sd*(.35+i*.22)+s,len=36-i*2,ex=Math.cos(an)*len,ey=-46+Math.sin(an)*len+len*.25*Math.abs(Math.cos(an));
  const col=['#5ab83e','#4aa63a','#6ac84a'][i%3];L(P,0,-46,len*.62,7,an,col);L(P,Math.cos(an)*len*.5,-46+Math.sin(an)*len*.5,len*.55,6.2,an+sd*.35,col);
  S(P,[[0,-46],[Math.cos(an)*len*.5,-46+Math.sin(an)*len*.5],[Math.cos(an+sd*.35)*len*.5+Math.cos(an)*len*.5,-46+Math.sin(an)*len*.5+Math.sin(an+sd*.35)*len*.5]],.9,'#d8f0a0')}
 S(P,[[2,-44],[12,-40],[14,-28]],1.6,'#6a7a3a');for(let i=0;i<4;i++)L(P,6+i*2,-40+i*1.4,6,1.8,PI/2+.6,'#8ac83a',null,1);
 L(P,14,-28,9,4.2,PI/2,'#7a2a5a',null,1);return P},
rafflesia(t,w,a,o={}){const P=[],pu=o.pulse||0;
 for(let i=0;i<5;i++){const an=-PI/2+i/5*TAU,r=13+pu*2;B(P,Math.cos(an)*r,-8+Math.sin(an)*r*.38,11,6.2,'#b8282a');
  for(let j=0;j<5;j++)B(P,Math.cos(an)*r+(H(i*5+j)-.5)*12,-8+Math.sin(an)*r*.38+(H(j*3+i)-.5)*6,1.1,.8,'#f6e6d8')}
 B(P,0,-9,10,5,'#7a1418',{keep:1});B(P,0,-10,7,3.2,'#c8383a',{keep:1});for(let i=0;i<6;i++)B(P,(i-2.5)*2.2,-10,.7,.7,'#f6e6d8',{keep:1});
 if(pu>0)for(let i=0;i<3;i++){const x=(i-1)*9,y=-22-pu*14;S(P,[[x,y+8],[x+3,y+4],[x,y]],1.2,'#8aa04a',{keep:1})}
 return P},
/* ---------- palms, mangroves, fruit trees ---------- */
bamboo(t,w,a,o={}){const P=[],n=o.seg||5,s=sway(t,1.2,1);roots(P,t,w,8,'#7a6a3a',4);
 for(const [x,col,k] of[[-6,'#5aa83a',.85],[0,'#4c9a32',1],[6,'#6ab842',.92]]){let y=-2;const segH=11*k;
  for(let i=0;i<n;i++){const x0=x+s*i*.4*k,x1=x+s*(i+1)*.4*k;S(P,[[x0,y],[x1,y-segH]],3.4,col,{keep:1});y-=segH;S(P,[[x1-2.2,y],[x1+2.2,y]],1.4,'#3a7a2a',{keep:1});
   if(i>=n-2)for(const sd of[-1,1])L(P,x1,y,10,2,-PI/2+sd*1.1+s*.02,'#7acb52')}}
 return P},
nipa(t,w,a){const P=[],s=sway(t,1.2,.05);B(P,0,-1,14,2.2,'#6a5a3a',{keep:1});
 for(let i=0;i<6;i++){const an=-PI/2+(i-2.5)*.38+s;frond(P,(i-2.5)*2,-3,an,42-Math.abs(i-2.5)*4,G,7,9,null,.25)}
 for(let i=0;i<7;i++){const an=i/7*TAU;B(P,6+Math.cos(an)*4,-8+Math.sin(an)*4,2.8,2.8,'#7a4a24',{fr:1})}B(P,6,-8,3,3,'#5a3a1a',{fr:1});return P},
mangrove(t,w,a){const P=[],s=sway(t,1.3,1.2),k=Math.sin(t*8)*(w?3:0);
 for(let i=0;i<7;i++){const d=i-3,x0=d*1.5,x1=d*7+(d<0?k:-k);S(P,[[x0,-22],[x1*1.1,-18],[x1,0]],2.2,'#6a4a32',{keep:1})}
 S(P,[[0,-18],[0,-56]],6,'#6a5040',{keep:1});
 [[-22,-62,0],[0,-70,1],[22,-62,2]].forEach(([x,y,br])=>{S(P,[[0,-50],[x*.5,y+6],[x,y]],3,'#6a5040',{br});B(P,x+s,y-4,17,11,'#24683a',{on:br})});
 for(let i=0;i<22;i++){const an=i/22*TAU,x=Math.cos(an)*28+s,y=-64+Math.sin(an)*14;L(P,x,y,8,3.4,an+.5,['#2e8a3a','#3a9c44','#2a7a36'][i%3],x<-10?0:x>10?2:1)}
 for(const x of[-18,-6,8,20]){const sw=Math.sin(t*2+x)*1.5;P.push({k:'pod',pts:[[x,-52],[x+sw*.4,-42],[x+sw,-30]],w:1.6,col:'#5a7a2a',on:x<-10?0:x>10?2:1})}return P},
coconut(t,w,a){const P=[],s=sway(t,1.1,1.6),k=Math.sin(t*8)*(w?3:0);roots(P,t,w,6,'#7a6a5a',5);
 const top=[10+s,-96];S(P,[[0,-2],[-6,-50],top],5,'#8a7a62',{keep:1});
 for(let i=1;i<9;i++){const f=i/9,x=(1-f)**2*0+2*(1-f)*f*-6+f*f*top[0],y=(1-f)**2*-2+2*(1-f)*f*-50+f*f*top[1];S(P,[[x-2.4,y],[x+2.4,y]],.8,'#6a5a48',{keep:1})}
 for(let i=0;i<8;i++){const an=-PI/2+(i-3.5)*.48;frond(P,top[0],top[1],an,34,['#3a9c44','#4caf45','#2e8a3a'],8,10,null,.9)}
 for(const [dx,dy] of[[-4,4],[2,5],[5,2],[-1,8]])B(P,top[0]+dx,top[1]+dy,3.8,3.8,'#6aa83a',{fr:1,hi:1});return P},
rambutan(t,w,a){const P=[],s=sway(t,1.4,1.2);roots(P,t,w,7,'#6a5040');
 S(P,[[0,-4],[-1,-24],[0,-38]],6,'#6a5040',{keep:1});
 [[-20,-50,0],[0,-62,1],[20,-50,2]].forEach(([x,y,br])=>S(P,[[0,-36],[x*.5,y+6],[x,y]],2.6,'#6a5040',{br}));
 [[-16,-52,16,12,0],[16,-52,16,12,2],[0,-62,17,11,1],[0,-46,20,10,1]].forEach(([x,y,rx,ry,on])=>B(P,x+s*.5,y,rx,ry,'#24703a',{on}));
 for(let i=0;i<20;i++){const an=i/20*TAU,x=Math.cos(an)*27*(.7+.3*H(i))+s*.5,y=-54+Math.sin(an)*15;L(P,x,y,8,3.2,an+.3,G[i%3],x<-10?0:x>10?2:1)}
 for(const [x,y,on] of[[-18,-42,0],[-12,-40,0],[8,-40,2],[16,-44,2],[0,-44,1]]){B(P,x,y,3.4,3.4,'#d8283a',{on,fr:1});for(let i=0;i<8;i++){const an=i/8*TAU;S(P,[[x+Math.cos(an)*3,y+Math.sin(an)*3],[x+Math.cos(an)*5,y+Math.sin(an)*5]],.7,i%2?'#e84a4a':'#9ac83a',{on})}}
 return P},
mangosteen(t,w,a){const P=[],s=sway(t,1.3,1);roots(P,t,w,7,'#5a4032');
 S(P,[[0,-4],[0,-80]],5,'#5a4032',{keep:1});
 for(let r=0;r<5;r++){const y=-28-r*11,hw=26-r*4.6,br=r;S(P,[[0,y+2],[hw,y+4]],1.8,'#5a4032',{br:r*2});S(P,[[0,y+2],[-hw,y+4]],1.8,'#5a4032',{br:r*2+1});
  for(let i=0;i<6;i++){const f=(i+.5)/6,x=-hw+2*hw*f+s*(r/5),yy=y+Math.sin(f*PI)*-4;L(P,x,yy,9,3.6,-PI/2+(f-.5)*1.4,['#1e5a2a','#24683a','#2a7a36'][(i+r)%3],x<0?r*2+1:r*2)}}
 L(P,s,-84,9,3.4,-PI/2,'#2a7a36');
 for(const [x,y,on] of[[-16,-26,1],[14,-30,0],[-8,-38,3],[10,-48,4]]){B(P,x,y,4.2,4,'#4a1a3a',{on,fr:1,hi:1});for(let i=0;i<4;i++)L(P,x,y-3.4,3,1.6,-PI/2+(i-1.5)*.6,'#5a8a2a',on,1)}return P},
bungor(t,w,a){const P=[],s=sway(t,1.3,1.2);roots(P,t,w,7,'#7a6a5a');
 S(P,[[0,-4],[0,-34]],5,'#9a8a78',{keep:1});
 [[-28,-52,0],[-8,-62,1],[12,-62,2],[30,-52,3]].forEach(([x,y,br])=>{S(P,[[0,-32],[x*.5,y+8],[x,y]],2.6,'#8a7a68',{br});B(P,x+s*.5,y+2,14,8,'#2e7a3a',{on:br})});
 for(let i=0;i<9;i++){const x=-32+i*8+s*.6,y=-58-Math.sin(i/8*PI)*10,on=i<2?0:i<4?1:i<7?2:3;for(let j=0;j<5;j++)F(P,x+(j%2?1.6:-1.6),y-j*2.4,2.4,j%2?'#b06ad8':'#c88ae8','#f6e08a',on)}return P},
/* ---------- giant trees (big) ---------- */
cempedak(t,w,a){const P=[],s=sway(t,1.2,1.2),k=Math.sin(t*8)*(w?4:0);
 for(const [x0,x1] of[[-5,-18],[-2,-8],[2,8],[5,18]])S(P,[[x0,-10],[x1+(x0<0?k:-k),0]],4,'#5a4030',{keep:1});
 S(P,[[0,-3],[0,-80]],12,'#6a4c38',{keep:1});
 [[-34,-90,0],[-10,-106,1],[14,-106,2],[36,-90,3]].forEach(([x,y,br])=>{S(P,[[0,-74],[x*.5,y+10],[x,y]],4,'#6a4c38',{br});B(P,x+s,y-2,22,14,'#24703a',{on:br})});
 for(let i=0;i<18;i++){const an=i/18*TAU,x=Math.cos(an)*44+s,y=-98+Math.sin(an)*18;L(P,x,y,12,5,an+.4,G[i%3],x<-22?0:x<0?1:x<22?2:3)}
 for(const [x,y,l] of[[6,-30,11],[-6,-46,10],[6,-60,12],[-6,-20,9]]){S(P,[[x*.6,y-l],[x,y-l+1]],1.2,'#6a5a2a',{keep:1});P.push({k:'leaf',x,y:y-l,len:l*1.6,wid:4.4,ang:PI/2,col:'#c8c84a',fr:1});for(let j=0;j<4;j++)B(P,x+(j%2?1.5:-1.5),y-l+3+j*3.6,.7,.7,'#8a8a2a',{fr:1})}
 return P},
seapoison(t,w,a){const P=[],s=sway(t,1.2,1.2),k=Math.sin(t*8)*(w?4:0);
 for(const [x0,x1] of[[-5,-18],[-2,-8],[2,8],[5,18]])S(P,[[x0,-10],[x1+(x0<0?k:-k),0]],4,'#5a4a3a',{keep:1});
 S(P,[[0,-3],[-3,-46],[0,-80]],10,'#6a5848',{keep:1});
 [[-38,-86,0],[-12,-104,1],[16,-104,2],[40,-88,3]].forEach(([x,y,br])=>{S(P,[[0,-70],[x*.5,y+10],[x,y]],4,'#6a5848',{br});
  for(let i=0;i<7;i++){const an=i/7*TAU;L(P,x+s,y,16,6.2,an+s*.01,['#1e6a2e','#2a8038','#1a5a28'][i%3],br)}
  const fx=x+(x<0?-2:2),fy=y+10;for(let i=0;i<14;i++){const an=-PI/2+(i-6.5)*.2;S(P,[[fx,fy],[fx+Math.cos(an)*9,fy+Math.sin(an)*9]],.8,'#f6e6ee',{on:br});B(P,fx+Math.cos(an)*9.5,fy+Math.sin(an)*9.5,1,1,'#e84a8a',{on:br,fr:1})}
  S(P,[[x*.7,y+4],[x*.7,y+16]],1.4,'#4a6a3a',{on:br});B(P,x*.7,y+18,4.6,5.4,'#4a8a3a',{on:br,fr:1});L(P,x*.7-4,y+18,8,1.4,0,'#3a6a2a',br,1)});return P},
durian(t,w,a){const P=[],s=sway(t,1.1,1),k=Math.sin(t*8)*(w?4:0);
 for(const [x0,x1] of[[-4,-16],[-1,-6],[1,6],[4,16]])S(P,[[x0,-10],[x1+(x0<0?k:-k),0]],4,'#5a4a3a',{keep:1});
 S(P,[[0,-3],[0,-120]],9,'#7a6250',{keep:1});
 [[-30,-80,0],[30,-84,1],[-22,-102,2],[22,-104,3]].forEach(([x,y,br])=>{S(P,[[0,y+8],[x,y]],3,'#7a6250',{br});B(P,x+s,y-6,14,8,'#3a6a2a',{on:br});
  for(let i=0;i<5;i++)L(P,x+s+(i-2)*5,y-6,9,3.2,-PI/2+(i-2)*.5,i%2?'#a89a4a':'#4a7a32',br);
  const fx=x*.75,fy=y+8;S(P,[[fx,fy-6],[fx,fy-3]],1,'#5a4a2a',{on:br});B(P,fx,fy,6,6.8,'#8a9a3a',{on:br,fr:1});
  for(let i=0;i<10;i++){const an=i/10*TAU;L(P,fx+Math.cos(an)*5.4,fy+Math.sin(an)*6,3,1.4,an,'#6a7a2a',br,1)}});
 B(P,s,-124,14,10,'#3a6a2a');for(let i=0;i<3;i++){const ph=(t*.5+i/3)%1;S(P,[[18+i*4,-70-ph*30],[22+i*4,-76-ph*30],[18+i*4,-82-ph*30]],1,'#c8c86a',{keep:1})}
 return P},
tembusu(t,w,a){const P=[],s=sway(t,1.1,1),k=Math.sin(t*8)*(w?4:0);
 for(const [x0,x1] of[[-4,-16],[-1,-6],[1,6],[4,16]])S(P,[[x0,-10],[x1+(x0<0?k:-k),0]],4,'#2e241c',{keep:1});
 S(P,[[0,-3],[-4,-50],[2,-96]],12,'#3a2e24',{keep:1});for(const dx of[-3,0,3])S(P,[[dx,-6],[dx-3,-50],[dx+2,-88]],1,'#1e1812',{keep:1});
 [[-40,-96,-22,-82,0],[-10,-118,-8,-98,1],[18,-112,12,-96,2],[42,-92,24,-90,3]].forEach(([x,y,mx,my,br])=>{S(P,[[1,-88],[mx,my],[x,y]],4,'#3a2e24',{br});
  for(let j=0;j<3;j++)B(P,x+(j-1)*8+s,y-3+(j%2)*4,9+H(br*3+j)*4,7,['#2a6a34','#24603a','#30743a'][j],{on:br});
  for(let j=0;j<4;j++)F(P,x+(j-1.5)*5+s,y-9-(j%2)*2,1.8,'#fffaf0','#efe0a0',br)});return P},
banyanfig(t,w,a){const P=[],s=sway(t,1,1),k=Math.sin(t*8)*(w?4:0);
 for(const [x0,x1] of[[-6,-22],[-3,-10],[3,10],[6,22]])S(P,[[x0,-14],[x1+(x0<0?k:-k),0]],5,'#7a6a5a',{keep:1});
 S(P,[[0,-3],[0,-70]],14,'#8a7a68',{keep:1});S(P,[[-4,-6],[-4,-64]],3,'#6a5a4a',{keep:1});S(P,[[5,-6],[5,-60]],2.6,'#6a5a4a',{keep:1});
 [[-36,-80,0],[-10,-98,1],[16,-98,2],[40,-80,3]].forEach(([x,y,br])=>{S(P,[[0,-64],[x*.5,y+8],[x,y]],4.5,'#8a7a68',{br});B(P,x+s,y-4,24,14,'#24683a',{on:br});
  for(let j=0;j<3;j++){const rx=x+(j-1)*8,L0=30+H(br*3+j)*24,sw=Math.sin(t*1.5+j+br)*1.5;S(P,[[rx,y+4],[rx+sw,y+4+L0*.5],[rx+sw*1.6,y+4+L0]],.9,'#9a8a70',{on:br})}});
 for(let i=0;i<24;i++){const an=i/24*TAU,x=Math.cos(an)*48+s,y=-86+Math.sin(an)*20;L(P,x,y,9,4,an+.4,G[i%3],x<-24?0:x<0?1:x<24?2:3)}
 const r=a;S(P,[[40,-76],[52+r*24,-50+r*10],[50+r*40,-4]],1.6,'#9a8a70',{on:3});return P},
camphorTall(t,w,a){const P=[],s=sway(t,1,1.6),k=Math.sin(t*8)*(w?4:0);
 for(const [x0,x1] of[[-4,-14],[-1,-5],[1,5],[4,14]])S(P,[[x0,-10],[x1+(x0<0?k:-k),0]],4,'#8a7060',{keep:1});
 S(P,[[0,-3],[0,-130]],8,'#9a6450',{keep:1});
 [[-22,-128,0],[0,-142,1],[22,-128,2]].forEach(([x,y,br])=>{S(P,[[0,-124],[x*.5,y+6],[x,y]],3,'#9a8070',{br});
  for(let j=0;j<4;j++){const an=j/4*TAU;B(P,x+Math.cos(an)*9+s,y+Math.sin(an)*6,10,8,['#3a8a3a','#2e7a36','#46963e','#347e38'][j],{on:br})}});
 for(const [x,y,r] of[[36,-94,12],[-34,-86,11]])S(P,[[0,-84],[x*.5,-92],[x,y+2]],2.6,'#9a8070',{keep:1});
 for(const [x,y,r] of[[36,-94,12],[-34,-86,11]]){const sp=Math.sin(t*1.5+x)*.2;for(let j=0;j<5;j++)L(P,x,y,r*(j<2?1.5:.8),r*.28,-PI/2+sp+(j<2?(j?.35:-.35):PI/2+(j-3)*.6),j<2?'#c8703a':'#e0a070',null,1);B(P,x,y,r*.28,r*.28,'#6a4028',{fr:1})}
 for(let i=0;i<4;i++){const ph=(t*.3+i/4)%1,x=-30+i*20+Math.sin(t*2+i)*5,y=-120+ph*110,sp=t*6+i;for(let j=0;j<5;j++)L(P,x,y,5.5,1.4,sp+j/5*TAU,j<2?'#c8a06a':'#e0c090',null,1);B(P,x,y,1.4,1.4,'#7a5a3a',{fr:1})}
 return P},
tualangTall(t,w,a){const P=[],s=sway(t,1,1.4),k=Math.sin(t*8)*(w?4:0);
 for(const [x0,x1,ww] of[[-6,-24,6],[-3,-11,4],[3,11,4],[6,24,6]])S(P,[[x0,-22],[x0*2.4,-6],[x1+(x0<0?k:-k),0]],ww,'#d8d0c0',{keep:1});
 S(P,[[0,-3],[0,-136]],11,'#e6dece',{keep:1});S(P,[[3,-6],[3,-130]],2.4,'#c8bfae',{keep:1});
 [[-48,-140,0],[-18,-150,1],[18,-150,2],[48,-140,3]].forEach(([x,y,br])=>{S(P,[[0,-132],[x*.6,y+4],[x,y]],4,'#d8d0c0',{br});B(P,x+s,y-6,22,9,'#2e7a36',{on:br});
  for(let j=0;j<4;j++)L(P,x+s+(j-1.5)*9,y-8,10,4,-PI/2+(j-1.5)*.5,G[j%3],br);
  if(br!==1){const cx=x*.62,cy=y+6;P.push({k:'leaf',x:cx,y:cy,len:19,wid:8,ang:PI/2,col:'#5a3a1e',on:br,fr:1});B(P,cx,cy+5,4,2.4,'#c88a2a',{on:br,fr:1});B(P,cx,cy+10,2.6,1.6,'#e8b84a',{on:br,fr:1})}});
 for(let i=0;i<6;i++){const cx=(i%2?1:-1)*(i<4?29.8:11),x=cx+Math.sin(t*3+i*2)*9,y=-128+Math.cos(t*4+i)*6;B(P,x,y,1.6,1.1,'#f2c21a',{fr:1});B(P,x-.6,y-1.4,1.2,.8,'#eaf4ff',{fr:1})}
 return P}
};
/* Tualang squashed to ~120 tall so the crown and bees stay on screen (Tester build 3). */
P30.tualang=(t,w,a)=>{const P=P30.tualangTall(t,w,a),sy=.72,sx=.95,S2=p=>{const q={...p};if(q.pts)q.pts=q.pts.map(([x,y])=>[x*sx,y*sy]);if(q.x!=null){q.x*=sx;q.y*=sy}return q};return P.map(S2)};
P30.camphor=(t,w,a)=>P30.camphorTall(t,w,a).map(p=>{const q={...p};if(q.pts)q.pts=q.pts.map(([x,y])=>[x,y*.8]);if(q.x!=null)q.y*=.8;return q});
/* height (units) and suggested portrait scale for the 128 px portrait */
const SIZE30={pegaga:[18,2.4],kaduk:[28,2.4],kesum:[36,2.4],mimosa:[32,2.4],kangkong:[34,2.4],turmeric:[38,2.3],bluepea:[44,2.1],nestfern:[30,2.4],
 melastoma:[50,1.9],torch:[64,1.55],simpoh:[52,1.85],pitcher:[30,2.4],makrut:[48,1.95],rattan:[56,1.7],banana:[60,1.6],rafflesia:[22,2.4],
 bamboo:[62,1.5],nipa:[50,1.8],mangrove:[86,1.15],coconut:[118,.85],rambutan:[74,1.3],mangosteen:[86,1.15],bungor:[72,1.3],
 cempedak:[124,.85],seapoison:[116,.88],durian:[134,.8],tembusu:[126,.84],banyanfig:[118,.85],camphor:[124,.84],tualang:[118,.86]};
const ROT30={tualang:.04,camphor:.04,durian:.05,tembusu:.06,banyanfig:.05,cempedak:.06,seapoison:.06,coconut:.05,mangrove:.06,rambutan:.07,mangosteen:.07,bungor:.07,nipa:.08,bamboo:.07};
const DRAW30={};for(const k in P30)if(!k.endsWith('Tall'))DRAW30[k]=(c,t,w,a,d,o)=>{c.rotate(a*(ROT30[k]||.12));ART.pieces(c,P30[k](t,w,a,o||{}),d)};
/* Turmeric stain on a human: after DRAW[k] (same transform), f 0..1 */
const HB=ART.HB; // shared human bounds (sprites.js)
function tint(c,k,f=1){const b=HB[k];if(!b)return;c.save();c.globalAlpha=.35*f;c.globalCompositeOperation='source-atop';c.fillStyle='#f2b81a';c.fillRect(b[0],b[1],b[2],b[3]);c.restore();
 c.save();c.globalAlpha=.8*f;for(let i=0;i<5;i++)ell(c,b[0]+b[2]*H(i+1),b[1]+b[3]*H(i*3+2)*.8,1.6,1.3,'#e8a20e');c.restore()}
const LC={pegaga:'#3a9c44',kaduk:'#2e8a3a',kesum:'#3f9a3f',mimosa:'#5aa848',kangkong:'#3faa45',turmeric:'#3a9c44',bluepea:'#3f9a3f',nestfern:'#5cc04a',melastoma:'#2e8a3a',torch:'#3a9c44',simpoh:'#2e8a3a',pitcher:'#3a9c44',makrut:'#24702f',rattan:'#2e8a3a',banana:'#5ab83e',rafflesia:'#b8282a',bamboo:'#7acb52',nipa:'#3a9c44',mangrove:'#2e8a3a',coconut:'#4caf45',rambutan:'#2e8a3a',mangosteen:'#24683a',bungor:'#2e7a3a',cempedak:'#2e8a3a',seapoison:'#2a8038',durian:'#4a7a32',tembusu:'#2a6a34',banyanfig:'#2e8a3a',camphor:'#3a8a3a',tualang:'#2e7a36'};
/* metadata in the Programmer's AMETA shape: hb = health-bar height, ps = portrait scale, lc = leaf colour for falling leaves */
const AMETA30={};for(const k in SIZE30)AMETA30[k]={hb:SIZE30[k][0]+10,ps:SIZE30[k][1],lc:LC[k]};
return{P30,DRAW30,SIZE30,AMETA30,tint};
})());

