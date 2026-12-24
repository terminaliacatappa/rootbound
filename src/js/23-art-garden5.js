/*§§ =========================================================================
   23. Art: Garden 5 plants    (src/js/23-art-garden5.js)
   Ten Amazon plants.
   ========================================================================= §§*/
/* =====================================================================
   Rootbound art: art/garden5.js (Programmer, 2026-12-18)
   Garden 5 banner: 10 plants of the Amazon rainforest.
   Heliconia, Bromeliad, Cecropia, Passionflower, Giant Water Lily, Orchid,
   Kapok, Brazil Nut, Rubber Tree, the Mythic Walking Palm (Socratea
   exorrhiza) in 3 versions, and the secret Mother of the Forest.
   Faceless, paper cut-out, built from leaf/stem/blob/flower pieces.
   ===================================================================== */
const G5ART=(()=>{const PI=Math.PI,H=x=>{const v=Math.sin(x*12.9898+9.1)*43758.5453;return v-Math.floor(v)};
const L=(P,x,y,len,wid,ang,col,br)=>P.push({k:'leaf',x,y,len,wid,ang,col,br});
const S=(P,pts,w,col,ex)=>P.push(Object.assign({k:'stem',pts,w,col},ex||{}));
const Bb=(P,x,y,rx,ry,col,br)=>P.push({k:'blob',x,y,rx,ry,col,br});
const F=(P,x,y,r,col,c2,br)=>P.push({k:'flower',x,y,r,col,c2,br});
const roots=(P,t,w,sp,col,len=6)=>{const k=Math.sin(t*8)*(w?3:0);for(const [x0,x1] of[[-1,-sp+k],[0,k*.3],[1,sp-k]])S(P,[[x0,-len],[x1,0]],2.4,col,{keep:1})};
const sw=(t,f=1.5,a=.05)=>Math.sin(t*f)*a;
/* curved stem built from short straight segments, so things can be attached exactly on it; returns f=>[x,y] */
const bz=(P,p0,p1,p2,w,col,ex,n=7)=>{const pt=f=>[(1-f)*(1-f)*p0[0]+2*f*(1-f)*p1[0]+f*f*p2[0],(1-f)*(1-f)*p0[1]+2*f*(1-f)*p1[1]+f*f*p2[1]];for(let i=0;i<n;i++)S(P,[pt(i/n),pt((i+1)/n)],w,col,ex);return pt};
const G=['#3f9a3f','#4aaa4a','#2f8a38'];
const PL={
/* Heliconia: tall stem, banana-like leaves and a zig-zag chain of red and gold lobster-claw bracts */
heliconia(t,w,a){const P=[],s=sw(t,1.3,.04);roots(P,t,w,7,'#5a6a3a',4);
 for(let i=0;i<4;i++){const d=i%2?1:-1;L(P,d*2,-6,26-i*2,8,-PI/2+d*(.5+i*.12)+s,G[i%3],i%4)}
 const top=[s*8,-62],pt=f=>[top[0]*f,-6+(top[1]+6)*f];S(P,[[0,-6],top],2.4,'#4a8a3a',{br:1});
 for(let j=0;j<7;j++){const f=.3+j*.1,[x,y]=pt(f),d=j%2?1:-1;S(P,[[x,y],[x+d*4,y-3]],1.4,'#8a3a1a',{br:1+(j%3)});L(P,x+d*4,y-3,15,6,d>0?-.5:-PI+.5,j%2?'#d8302a':'#e8602a',1+(j%3));L(P,x+d*4,y-3,11,3.4,d>0?-.5:-PI+.5,'#f2c030',1+(j%3))}return P},
/* Bromeliad: spiral rosette of stiff leaves with a red heart that holds a pool of rain water, orange flower spike */
bromeliad(t,w,a){const P=[],s=sw(t,1.2,.03);roots(P,t,w,6,'#5a4a32',3);
 for(let i=0;i<10;i++){const an=-PI/2+(i-4.5)*.36+s*(i-4.5)*.2;L(P,0,-5,24-Math.abs(i-4.5)*1.4,5.4,an,G[i%3],i%4)}
 for(let i=0;i<6;i++)L(P,0,-6,16,4.4,-PI/2+(i-2.5)*.5,i%2?'#c8402a':'#d8582a',(i+1)%4);
 Bb(P,0,-10,6,3,'#4aaee0',null);Bb(P,-1,-11,3,1.4,'#bfe8ff',null);
 S(P,[[0,-12],[3+s*8,-40]],1.6,'#c8402a',{br:1});for(let j=0;j<5;j++){const f=.25+j*.18;Bb(P,(3+s*8)*f,-12-28*f,2.6,3.4,j%2?'#f2c030':'#e8602a',1)}return P},
/* Cecropia (trumpet tree): thin silver trunk with stilt roots and big hand-shaped leaves with silver undersides */
cecropia(t,w,a){const P=[],s=sw(t,1.4,.04);roots(P,t,w,8,'#7a7a6a',6);
 S(P,[[0,-4],[-1,-30],[s*6,-54]],5,'#9a9a86',{keep:1});for(let i=0;i<5;i++)S(P,[[-3,-10-i*9],[3,-10-i*9]],1,'#7a7a66',{keep:1});
 for(const [x,y,an,br] of[[-4,-44,-PI+.5,1],[4,-48,-.5,2],[0,-56,-PI/2,3],[-2,-50,-PI+1.1,0],[2,-52,-1.1,1]]){S(P,[[s*6,-54],[x*2,y]],1.4,'#8a9a6a',{br});for(let i=-3;i<=3;i++)L(P,x*2+Math.cos(an)*3,y+Math.sin(an)*3,14,3.6,an+i*.3,i%2?'#4a9a4a':'#5aaa52',br)}return P},
/* Passionflower: a tangle of curling vines with three-lobed leaves and big purple-white flowers with a corona */
passionflower(t,w,a){const P=[],s=sw(t,1.6,.06);roots(P,t,w,5,'#5a4a32',3);
 const A=bz(P,[-5,-4],[-16+s*10,-22],[-6,-42],1.8,'#4a8a3a',{br:1}),B=bz(P,[5,-4],[16-s*10,-26],[6,-48],1.8,'#5a9a44',{br:2}),C=bz(P,[0,-4],[3,-22],[0,-34],1.6,'#4a8a3a',{br:3});
 for(const [f,fn,br,d] of[[.5,A,1,-1],[.8,A,1,1],[.45,B,2,1],[.78,B,2,-1],[.7,C,3,1]]){const [x,y]=fn(f);for(const dd of[-1,0,1])L(P,x,y,8,3,-PI/2+dd*.9+d*.3,G[br%3],br)}
 for(const [fn,br] of[[A,1],[B,2],[C,3]]){const [x,y]=fn(1);S(P,[[x,y],[x,y-3]],1.4,'#4a8a3a',{br});for(let i=0;i<8;i++){const an=i/8*PI*2;L(P,x,y-4,7,2.2,an,i%2?'#f4ecf8':'#e8dcf4',br)}Bb(P,x,y-4,4,4,'#6a3ab0',br);Bb(P,x,y-4,2,2,'#f2d24a',br)}return P},
/* Giant Water Lily: a huge round pad with an upturned rim floating on a pond and a pink flower in the middle */
victoria(t,w,a){const P=[],s=sw(t,1.2,.04);
 Bb(P,0,-5,46,7,'#3a98c8',null);Bb(P,0,-6,40,4.6,'#5ab8e0',null);
 Bb(P,0,-9,32,6.4,'#2f8a38',null);Bb(P,0,-10.4,29,4.6,'#4aaa4a',null);Bb(P,-18,-9,8,3,'#3a9a3a',null);
 S(P,[[-30,-12],[30,-12]],2,'#2a7a30',{keep:1});
 for(let i=0;i<5;i++){const an=-PI/2+(i-2)*.5+s;L(P,0,-12,17,5,an,i%2?'#f8b8cc':'#f4a0bc',1+(i%3))}
 for(let i=0;i<4;i++)L(P,0,-12,11,4,-PI/2+(i-1.5)*.7,'#fce4ec',1+(i%3));Bb(P,0,-14,3,3,'#f2d24a',1);return P},
/* Orchid: arching stem of frilly purple lip-petal flowers over a few strap leaves */
orchid(t,w,a){const P=[],s=sw(t,1.3,.05);roots(P,t,w,6,'#6a5a3a',4);
 for(const d of[-1,0,1])L(P,d*3,-5,20,5.4,-PI/2+d*.6,G[d+1],(d+1)%4);
 const A=bz(P,[0,-8],[7+s*10,-34],[18+s*14,-42],1.7,'#5a8a44',{br:1});
 for(const [f,br] of[[.45,3],[.72,2],[1,1]]){const [x,y]=A(f);S(P,[[x,y],[x+1,y+4]],1.2,'#5a8a44',{br});const fx=x+1,fy=y+5;for(let i=0;i<5;i++)L(P,fx,fy,9,3.4,i/5*PI*2,i%2?'#c060d8':'#d080e8',br);L(P,fx,fy,8,5,.6,'#f4e0f8',br);Bb(P,fx,fy,2.4,2.4,'#f2d24a',br)}return P},
/* Kapok (Ceiba): vast buttressed trunk with conical thorns, a flat spreading crown and cotton-like pods */
kapok(t,w,a){const P=[],s=sw(t,.9,.025);
 S(P,[[-26,0],[-8,-24],[-4,-52]],8,'#8a7a62',{keep:1});S(P,[[26,0],[8,-24],[4,-52]],8,'#8a7a62',{keep:1});S(P,[[0,0],[0,-40],[0,-86]],18,'#9a8a72',{keep:1});
 for(let i=0;i<9;i++)S(P,[[-7+H(i)*14,-14-i*8],[-7+H(i)*14+(i%2?3:-3),-18-i*8]],1.6,'#5a4a36',{keep:1});
 for(const [x0,x1,y1,br] of[[0,-52,-104,1],[0,54,-108,2],[0,0,-118,3]])S(P,[[x0,-84],[(x0+x1)/2,(-84+y1)/2-8],[x1,y1]],7,'#8a7a62',{br});
 for(const [x,y,R,br] of[[-52,-108,26,1],[54,-112,26,2],[0,-124,30,3],[-24,-118,24,0],[26,-120,24,1]]){Bb(P,x,y,R,R*.4,'#2f8a38',br);Bb(P,x,y-R*.1,R*.8,R*.3,'#4aaa4a',br);for(let j=0;j<6;j++)L(P,x+(H(j+x)-.5)*R*1.6,y-3,8,2.4,-PI/2+(H(j*3)-.5)*1.4+s,G[j%3],br)}
 for(const [x,y,br] of[[-40,-104,1],[44,-108,2],[10,-114,3]]){S(P,[[x,y+4],[x,y]],1,'#6a5a3a',{br});Bb(P,x,y-3,2.8,6,'#a0c070',br);Bb(P,x,y+1,3.4,3,'#fbf6e8',br)}return P},
/* Brazil Nut tree: a dead-straight tall trunk, a rounded crown high up and big round woody pods */
brazilnut(t,w,a){const P=[],s=sw(t,.9,.03);roots(P,t,w,11,'#6a5a46',6);
 S(P,[[0,0],[0,-50],[0,-96]],10,'#7a6a52',{keep:1});for(let i=0;i<6;i++)S(P,[[-5,-10-i*14],[5,-4-i*14]],1,'#5a4a36',{keep:1});
 for(const [x,y,R,br] of[[-26,-106,22,1],[26,-108,22,2],[0,-124,26,3],[-10,-110,22,0],[12,-112,22,1]]){Bb(P,x,y,R,R*.7,'#2f8a38',br);Bb(P,x-3,y-4,R*.75,R*.5,'#4aaa4a',br);for(let j=0;j<5;j++)L(P,x+(H(j+x)-.5)*R*1.4,y,10,3,-PI/2+(H(j*3)-.5)*1.6+s,G[j%3],br)}
 for(const [x,y,br] of[[-20,-100,1],[18,-104,2],[2,-98,3]]){S(P,[[x,y+8],[x,y]],1,'#5a4a36',{br});Bb(P,x,y-4,6.6,6.6,'#7a5a3a',br);Bb(P,x-1.6,y-6,2.6,2.4,'#9a7a52',br)}return P},
/* Rubber tree: grey trunk with a spiral tapping cut and a latex cup, glossy oval leaves in a dense dome */
rubber(t,w,a){const P=[],s=sw(t,1,.03);roots(P,t,w,10,'#6a5a46',5);
 S(P,[[0,0],[2,-32],[0,-62]],11,'#9a9484',{keep:1});S(P,[[-5,-12],[5,-30]],2,'#6a4a32',{keep:1});Bb(P,5,-30,4,3,'#fbf6e8',null);Bb(P,4,-32,3,1.4,'#ffffff',null);
 for(const [x0,x1,y1,br] of[[0,-26,-82,1],[0,28,-84,2],[0,2,-96,3]])S(P,[[x0,-58],[(x0+x1)/2,(-58+y1)/2],[x1,y1]],4,'#8a8474',{br});
 for(const [x,y,R,br] of[[-26,-84,22,1],[28,-86,22,2],[2,-100,24,3],[-10,-90,20,0],[14,-92,20,1]]){Bb(P,x,y,R,R*.7,'#2a7a32',br);Bb(P,x-2,y-3,R*.8,R*.5,'#3a9a42',br);for(let j=0;j<7;j++)L(P,x+(H(j+x)-.5)*R*1.5,y,11,4,H(j*3)*6.28+s,j%2?'#2f8a38':'#3f9a46',br)}return P}};
/* Walking Palm (Socratea exorrhiza). Stilt roots really walk: each prop root lifts and re-plants in turn.
   v0 green crown, v1 orange flower sprays, v2 red fruit clusters. */
function socratea(t,w,a,v){const P=[],s=sw(t,1.1,.04);const tt=t*9;
 const bob=w?Math.abs(Math.sin(tt*.5))*2.4:0;
 const N=9;for(let i=0;i<N;i++){const base=-17+i*4.4,ph=tt+i*1.9,lift=w?Math.max(0,Math.sin(ph))*9:0,fx=base+(w?Math.cos(ph)*5:0);
  S(P,[[base*.14,-40-bob],[base*.7+(fx-base)*.3,-24-lift*.6],[fx,-lift]],2.2,i%2?'#7a5a3a':'#6a4a2c',{keep:1});for(let j=1;j<4;j++){const f=j/4,px=(base*.14)*(1-f)+fx*f,py=(-40-bob)*(1-f)-lift*f;S(P,[[px-1.8,py],[px+1.8,py-1]],.8,'#3a2a18',{keep:1})}}
 Bb(P,0,-42-bob,10,5,'#5a4630',null);
 S(P,[[0,-42-bob],[s*5,-88-bob],[s*10,-128-bob]],7.4,'#a8a690',{keep:1});S(P,[[0,-42-bob],[s*5,-88-bob],[s*10,-128-bob]],3,'#bab8a2',{keep:1});
 for(let i=0;i<8;i++){const y=-52-i*8-bob,x=s*5*(-y/128);S(P,[[x-3.6,y],[x+3.6,y]],.9,'#7a785e',{keep:1})}
 S(P,[[s*10,-122-bob],[s*10,-136-bob]],6,'#5aaa44',{br:1});
 const cx=s*10,cy=-136-bob;for(let i=0;i<9;i++){const an=-PI+i*PI/8+s*(i%2?1:-1)*1.4,ln=46+H(i)*8;S(P,[[cx,cy],[cx+Math.cos(an)*ln*.55,cy+Math.sin(an)*ln*.55-14],[cx+Math.cos(an)*ln,cy+Math.sin(an)*ln*.7+14]],2.6,i%2?'#2f8a38':'#3f9a44',{br:i%4});
  for(let j=1;j<6;j++){const f=j/6,px=cx+Math.cos(an)*ln*f,py=cy+Math.sin(an)*ln*.7*f-14*Math.sin(f*PI)+14*f*f;L(P,px,py,10,2.2,an+1.1,'#3fa044',i%4);L(P,px,py,10,2.2,an-1.1,'#3fa044',i%4)}}
 if(v===1)for(const [d,br] of[[-7,1],[0,2],[7,3]]){S(P,[[cx+d,cy+6],[cx+d*1.5+s*6,cy+26],[cx+d*2+s*8,cy+40]],1.4,'#8a6a3a',{br});for(let j=0;j<7;j++)Bb(P,cx+d*1.7+s*5+(j%2?2:-2),cy+12+j*4,2.4,3,j%2?'#f08a2a':'#f8c040',br)}
 if(v===2)for(const [d,br] of[[-7,1],[0,2],[7,3]]){S(P,[[cx+d,cy+6],[cx+d*1.5,cy+22]],1.4,'#8a6a3a',{br});for(let j=0;j<6;j++)Bb(P,cx+d*1.6+(j%3-1)*3,cy+20+(j>>1)*5,2.8,2.8,j%2?'#d8302a':'#e84a2a',br)}
 return P}
/* Mother of the Forest (secret): a tall earth-goddess shaped from living wood, a gown of great leaves, arms of vines raised around a glowing seed, hair of long leaves and a crown of orchids. Faceless like all plants. */
function gaia(t,w,a){const P=[],s=sw(t,.8,.05),pulse=.5+.5*Math.sin(t*2);
 for(let i=0;i<7;i++){const an=-PI/2+(i-3)*.42;S(P,[[0,-180],[Math.cos(an)*62,-180+Math.sin(an)*62]],3,'#fff2b8',{keep:1})}
 Bb(P,0,-180,30+pulse*4,30+pulse*4,'#fff6c8',null);Bb(P,0,-180,21,21,'#ffeb90',null);
 for(let i=0;i<9;i++){const x=-14+i*3.5;S(P,[[x*.6,-156],[x*1.5+Math.sin(t*1.4+i)*3,-110],[x*1.9+Math.sin(t*1.4+i)*5,-62]],2.6,i%2?'#3a9a46':'#2f8a38',{br:i%4})}
 for(let i=0;i<13;i++){const an=PI/2+(i-6)*.17,ln=62+(i%3)*8-Math.abs(i-6)*1.6;L(P,0,-64,ln,9,an+s*.1*(i-6)*.1,G[i%3],i%4)}
 for(let i=0;i<9;i++){const an=PI/2+(i-4)*.2;L(P,0,-72,40,7,an,i%2?'#5ab258':'#4aa04e',(i+1)%4)}
 S(P,[[0,-66],[0,-90],[0,-124]],19,'#8a6a46',{keep:1});S(P,[[-4,-68],[-4,-92],[-4,-122]],6,'#b08a5e',{keep:1});
 Bb(P,0,-76,10.4,5,'#7a5a3a',null);Bb(P,0,-128,20,7.6,'#8a6a46',null);
 for(const d of[-1,1]){S(P,[[d*17,-126],[d*44+s*d*10,-136],[d*30+s*d*8,-174]],6,'#6a8a44',{br:d<0?1:2});S(P,[[d*17,-126],[d*42+s*d*10,-134],[d*28+s*d*8,-172]],2.4,'#9aba6a',{br:d<0?1:2});for(let j=0;j<4;j++)L(P,d*(40-j*3)+s*d*8,-138-j*9,8,3,d*(PI/2)+j,G[j%3],d<0?1:2)}
 S(P,[[0,-128],[0,-140]],6,'#8a6a46',{keep:1});Bb(P,0,-150,11,13.4,'#b08a5e',null);Bb(P,-3,-152,6,9,'#cba878',null);
 for(let i=0;i<7;i++){const an=-PI+i*PI/6;L(P,Math.cos(an)*8,-156,13,3.4,an-.2,G[i%3],i%4)}
 for(const [x,y,c1,br] of[[-10,-164,'#c060d8',1],[0,-168,'#f08ab8',2],[10,-164,'#c060d8',3],[-5,-161,'#f4e0f8',0],[5,-161,'#f2c030',1]])F(P,x,y,4.4,c1,'#f2d24a',br);
 for(const [x,y,c1,br] of[[-22,-16,'#f08ab8',1],[24,-12,'#c060d8',2],[-40,-10,'#f2c030',3],[40,-8,'#f08ab8',0],[0,-9,'#c060d8',1]]){S(P,[[x,y+4],[x,0]],1.2,'#3a8a3a',{br});F(P,x,y,4,c1,'#fbf6e8',br)}Bb(P,0,0,46,4,'#9ac078',null);
 return P}
return{PL,socratea,gaia}})();

