/*§§ =========================================================================
   25. Art: Garden 6 plants    (src/js/25-art-garden6.js)
   Ten swamp plants, five of them pitcher plants (Nepenthes); also the
   Mire Titan.
   ========================================================================= §§*/
/* =====================================================================
   Rootbound art: art/garden6.js (Programmer, 2026-12-18)
   Garden 6 banner: 10 plants of the South-East Asian swamp, five of them
   pitcher plants (Nepenthes). Pitcher Carpet (N. ampullaria), Slender
   Pitcher (N. gracilis), Funnel Pitcher (N. mirabilis), Screwpine, Red
   Mangrove, Fanged Pitcher (N. bicalcarata), Raffles' Pitcher (N.
   rafflesiana), Ramin, the Mythic Jelutong (whorled leaves) in 3 versions,
   and the secret Mire Titan, a giant made of swamp vines.
   Faceless, paper cut-out, built from leaf/stem/blob/flower pieces.
   ===================================================================== */
const G6ART=(()=>{const PI=Math.PI,H=x=>{const v=Math.sin(x*12.9898+5.3)*43758.5453;return v-Math.floor(v)};
const L=(P,x,y,len,wid,ang,col,br)=>P.push({k:'leaf',x,y,len,wid,ang,col,br});
const S=(P,pts,w,col,ex)=>P.push(Object.assign({k:'stem',pts,w,col},ex||{}));
const Bb=(P,x,y,rx,ry,col,br)=>P.push({k:'blob',x,y,rx,ry,col,br});
const F=(P,x,y,r,col,c2,br)=>P.push({k:'flower',x,y,r,col,c2,br});
const roots=(P,t,w,sp,col,len=6)=>{const k=Math.sin(t*8)*(w?3:0);for(const [x0,x1] of[[-1,-sp+k],[0,k*.3],[1,sp-k]])S(P,[[x0,-len],[x1,0]],2.4,col,{keep:1})};
const sw=(t,f=1.5,a=.05)=>Math.sin(t*f)*a;
const bz=(P,p0,p1,p2,w,col,ex,n=7)=>{const pt=f=>[(1-f)*(1-f)*p0[0]+2*f*(1-f)*p1[0]+f*f*p2[0],(1-f)*(1-f)*p0[1]+2*f*(1-f)*p1[1]+f*f*p2[1]];for(let i=0;i<n;i++)S(P,[pt(i/n),pt((i+1)/n)],w,col,ex);return pt};
const G=['#3f9a3f','#4aaa4a','#2f8a38'];
/* a pitcher: round or tall body, striped rim and a lid */
const pitcher=(P,x,y,r,h,col,rim,spot,br,lid=1)=>{Bb(P,x,y,r,h,col,br);Bb(P,x-r*.25,y-h*.2,r*.5,h*.5,'#ffffff22'.length?spot:spot,br);Bb(P,x,y-h*.92,r*.95,r*.3,rim,br);Bb(P,x,y-h*.9,r*.6,r*.16,'#2a3a22',br);if(lid)L(P,x+r*.4,y-h*.98,r*1.5,r*.8,-PI/2-.35,col,br)};
const PL={
/* Pitcher Carpet (N. ampullaria): a rosette of leaves with a clump of round, squat pitchers crowded on the ground, green with red speckles */
ampullaria(t,w,a){const P=[],s=sw(t,1.3,.04);roots(P,t,w,6,'#5a4a32',3);
 for(let i=0;i<8;i++)L(P,0,-4,22-Math.abs(i-3.5)*1.4,5,-PI/2+(i-3.5)*.4,G[i%3],i%4);
 for(const [x,y,r,h,br] of[[-14,-8,7,8,1],[-3,-6,8,9,2],[10,-8,7,8,3],[-8,-16,6,7,0],[5,-16,6.4,7.4,1],[18,-5,5,6,2]])pitcher(P,x,y,r,h,i2(br),'#c8402a','#c85a3a',br);return P},
/* Slender Pitcher (N. gracilis): climbing stem with narrow cylinder pitchers hanging from curly tendrils */
gracilis(t,w,a){const P=[],s=sw(t,1.5,.06);roots(P,t,w,5,'#5a4a32',3);
 S(P,[[0,-4],[-3,-30],[2,-52]],2,'#4a8a3a',{br:1});
 for(const [y,d] of[[-14,-1],[-26,1],[-38,-1],[-48,1]]){L(P,d*2,y,16,4,d>0?-.2:PI+.2,G[(y/-10|0)%3],2);S(P,[[d*16,y-2],[d*20+s*14,y+6],[d*20+s*18,y+12]],1,'#6a8a3a',{br:3});pitcher(P,d*20+s*18,y+26,3.4,13,'#7ab850','#d8a02a','#9ad070',3,0)}return P},
/* Funnel Pitcher (N. mirabilis): big flared pitchers with a wide ribbed red-green mouth on a leafy vine */
mirabilis(t,w,a){const P=[],s=sw(t,1.4,.05);roots(P,t,w,6,'#5a4a32',3);
 for(let i=0;i<6;i++)L(P,0,-4,24,5.4,-PI/2+(i-2.5)*.45,G[i%3],i%4);
 const V=bz(P,[0,-6],[6+s*10,-26],[2,-48],1.8,'#4a8a3a',{br:1});
 for(const [x,y,f,br] of[[-14,-22,.3,1],[16,-30,.65,2],[1,-14,.15,3]]){const [vx,vy]=V(f);bz(P,[vx,vy],[(vx+x)/2,vy-6],[x,y+10],1.4,'#6a9a3a',{br});Bb(P,x,y,6,11,'#8ac060',br);Bb(P,x-1.6,y,2.4,8,'#c8d88a',br);Bb(P,x,y-9,9.4,3.6,'#d8402a',br);Bb(P,x,y-9,6,2,'#3a1a1a',br);L(P,x+6,y-11,12,5,-PI/2-.6,'#6aa840',br)}return P},
/* Screwpine (pandan): stilt roots and a spiralling crown of long spiny sword leaves, orange fruit head */
screwpine(t,w,a){const P=[],s=sw(t,1.2,.03);roots(P,t,w,9,'#7a5a3a',8);
 for(const d of[-1,1])S(P,[[d*2,-34],[d*9,-18],[d*12,0]],2.2,'#7a5a3a',{keep:1});S(P,[[0,0],[1,-30],[0,-52]],5.4,'#8a7a5a',{keep:1});
 for(let i=0;i<11;i++){const an=-PI/2+(i-5)*.38+s*(i-5)*.2,ln=34+H(i)*10-Math.abs(i-5)*1.8;L(P,0,-52,ln,4.6,an-(an>-PI/2?0:0),i%2?'#4a9a44':'#3a8a3c',i%4)}
 for(let i=0;i<5;i++)L(P,0,-52,24,4,-PI/2+(i-2)*.7,'#5aaa4c',(i+1)%4);Bb(P,6,-48,6,6.4,'#e8802a',2);Bb(P,5,-50,3,3,'#f8a850',2);return P},
/* Red Mangrove: a thicket of arching prop roots holding up a glossy dome crown, with hanging pencil-shaped seedlings */
bakau(t,w,a){const P=[],s=sw(t,1.1,.03);roots(P,t,w,10,'#7a4a32',7);
 for(const [x0,x1] of[[-30,-12],[-14,-6],[0,0],[14,6],[30,12]])S(P,[[x1,-34],[(x0+x1)/2-(x1<0?3:-3),-20],[x0,0]],3.2,'#8a4a32',{keep:1});
 S(P,[[0,-30],[0,-52]],8,'#7a5a42',{keep:1});
 for(const [x,y,R,br] of[[-18,-58,16,1],[18,-60,16,2],[0,-70,18,3],[-6,-62,14,0],[8,-64,14,1]]){Bb(P,x,y,R,R*.68,'#2a7a42',br);Bb(P,x-2,y-3,R*.74,R*.46,'#3a9a54',br);for(let j=0;j<5;j++)L(P,x+(H(j+x)-.5)*R*1.3,y,8,3.4,H(j*3)*6.28,j%2?'#2f8a46':'#3f9a50',br)}
 for(const [x,br] of[[-14,1],[4,2],[18,3]]){S(P,[[x,-54],[x+s*4,-44]],1,'#6a8a3a',{br});S(P,[[x+s*4,-44],[x+s*5,-32]],2.4,'#7a9a3a',{br})}return P},
/* Fanged Pitcher (N. bicalcarata, epic): a big heavy pitcher with two sharp fangs under the lid, ant-swollen tendril, deep red rim */
bicalcarata(t,w,a){const P=[],s=sw(t,1.1,.03);roots(P,t,w,10,'#5a4a32',5);
 for(let i=0;i<7;i++)L(P,0,-6,38-Math.abs(i-3)*3,8,-PI/2+(i-3)*.42+s*(i-3)*.2,G[i%3],i%4);
 S(P,[[6,-18],[26,-52],[18,-74]],4.4,'#5aa044',{br:1});for(let j=0;j<4;j++)Bb(P,18+j*2,-62+j*-3,1.4,1.4,'#1a1a1a',1);
 Bb(P,0,-34,24,30,'#8ab850',2);Bb(P,-6,-34,9,22,'#c8e090',2);for(let i=0;i<9;i++)Bb(P,-18+H(i)*34,-20-H(i*3)*28,1.8,1.6,'#a8381a',2);
 Bb(P,0,-62,27,8,'#c82a2a',3);Bb(P,0,-62,19,4.4,'#2a1a1a',3);for(let i=0;i<9;i++)S(P,[[-24+i*6,-68],[-24+i*6,-56]],1,'#8a1a1a',{br:3});
 L(P,6,-62,40,15,-PI/2-.5,'#6a9a3a',3);for(const d of[-1,1])L(P,d*6,-58,9,2.6,PI/2+d*.2,'#f4f0d8',3);return P},
/* Raffles' Pitcher (N. rafflesiana, epic): a graceful hanging pitcher with a frilled purple-red rim and a tall bowed lid */
rafflesiana(t,w,a){const P=[],s=sw(t,1.2,.04);roots(P,t,w,9,'#5a4a32',5);
 for(let i=0;i<7;i++)L(P,0,-6,34-Math.abs(i-3)*2.4,7,-PI/2+(i-3)*.42+s*(i-3)*.2,G[i%3],i%4);
 const T=bz(P,[0,-14],[-14,-44],[-6,-64],2.2,'#5aa044',{br:1});
 const pit=(x,y,R,hh,br)=>{Bb(P,x,y,R,hh,'#d8d89a',br);Bb(P,x,y+hh*.2,R*.8,hh*.7,'#e8c8a8',br);for(let i=0;i<8;i++)Bb(P,x-R*.7+H(i+x)*R*1.4,y-hh*.4+H(i*3)*hh*1.2,1.8,1.4,'#b04a6a',br);Bb(P,x,y-hh*.9,R*1.1,R*.3,'#a82a5a',br);for(let i=0;i<9;i++)S(P,[[x-R*1.04+i*R*.26,y-hh*.9],[x-R*1.04+i*R*.26,y-hh*.9+4]],1,'#8a1a4a',{br});L(P,x+R*.4,y-hh*.95,R*2.2,R*1.1,-PI/2-.4,'#5aa044',br)};
 pit(-6,-64-24,13,24,2);
 const [ox,oy]=T(.5);bz(P,[ox,oy],[ox+14,oy-4],[24,-40-0],1.6,'#5aa044',{br:3},5);pit(26,-40-16+8,9,16,3);return P},
/* Sago Palm: a squat scarred trunk and a big shuttlecock of long feathery fronds in two tiers, with a pale heart of new growth */
sago(t,w,a){const P=[],s=sw(t,1.1,.05);roots(P,t,w,8,'#6a5a3a',5);
 S(P,[[0,0],[1,-14],[0,-30]],11,'#8a7656',{keep:1});for(let i=0;i<4;i++)S(P,[[-5,-5-i*7],[5,-3-i*7]],1.2,'#5a4a30',{keep:1});
 for(let i=0;i<10;i++){const an=-PI+(i+.5)*PI/10+s*(i%2?1:-1)*.8,ln=40+H(i)*8;S(P,[[0,-30],[Math.cos(an)*ln*.6,-30+Math.sin(an)*ln*.6-14],[Math.cos(an)*ln,-30+Math.sin(an)*ln*.6+10]],2.4,i%2?'#4a9a44':'#3a8a3c',{br:i%4});
  for(let j=1;j<6;j++){const f=j/6,px=Math.cos(an)*ln*f,py=-30+Math.sin(an)*ln*.6*f-14*Math.sin(f*PI)+10*f*f;L(P,px,py,8,2,an+1.2,'#4aa048',i%4);L(P,px,py,8,2,an-1.2,'#4aa048',i%4)}}
 for(let i=0;i<5;i++)L(P,0,-30,26,3.4,-PI/2+(i-2)*.38+s,'#7ac060',(i+1)%4);return P},
/* Ramin (epic): a tall straight swamp-forest tree on stilt roots with a dense layered dome */
ramin(t,w,a){const P=[],s=sw(t,.9,.03);roots(P,t,w,12,'#5a4a32',8);
 for(const d of[-1,1])S(P,[[d*4,-40],[d*14,-20],[d*22,0]],4,'#6a5238',{keep:1});S(P,[[0,0],[0,-50],[0,-96]],11,'#7a6246',{keep:1});for(let i=0;i<6;i++)S(P,[[-5,-12-i*14],[5,-8-i*14]],1,'#4a3a26',{keep:1});
 for(const [x,y,R,br] of[[-30,-100,24,1],[30,-102,24,2],[0,-120,28,3],[-14,-110,24,0],[16,-112,24,1]]){Bb(P,x,y,R,R*.62,'#2a7a3a',br);Bb(P,x-3,y-4,R*.78,R*.44,'#3a9a4c',br);for(let j=0;j<6;j++)L(P,x+(H(j+x)-.5)*R*1.5,y,10,3.4,-PI/2+(H(j*3)-.5)*1.6+s,G[j%3],br)}return P}};
const i2=br=>['#8ac060','#7ab850','#92c868','#84bc58'][br%4];
/* Jelutong (Dyera costulata), the mythic: an arrow-straight pale trunk weeping white latex, branches in neat tiers, and its iconic leaves: glossy oblong leaves arranged in whorls like the spokes of a wheel at each node.
   v0 whorled leaf crown, v1 white flower clusters, v2 long paired pods */
function jelutong(t,w,a,v){const P=[],s=sw(t,.9,.03);
 roots(P,t,w,12,'#6a5a46',7);for(const d of[-1,1])S(P,[[d*3,-34],[d*10,-16],[d*16,0]],5,'#8a7a64',{keep:1});
 S(P,[[0,0],[0,-70],[0,-176]],14,'#a8987e',{keep:1});S(P,[[-3,0],[-3,-70],[-3,-170]],5,'#c4b49a',{keep:1});
 for(let i=0;i<8;i++)S(P,[[-6,-10-i*20],[6,-8-i*20]],1.2,'#7a6a52',{keep:1});
 for(const [x,y,len] of[[4,-60,8],[-5,-96,14],[3,-130,10]]){S(P,[[x,y],[x,y+len]],2,'#fbf6e8',{keep:1});Bb(P,x,y+len+1.6,1.8,2.6,'#fbf6e8',null)}
 const tiers=[[-62,64],[-104,52],[-142,40],[-172,28]];
 tiers.forEach(([y,len],ti)=>{for(const d of[-1,1]){const ex=d*len,ey=y-6+Math.sin(t*1.2+ti+d)*1.4;S(P,[[d*3,y+4],[d*len*.5,y-3],[ex,ey]],4.6-ti*.7,'#8a7a64',{br:1+(ti+(d>0?1:0))%3});
  const n=ti===3?7:6;for(let j=0;j<n;j++){const an=-PI/2+(j-(n-1)/2)*(PI*2/(n+1))+s*(j%2?1:-1)*.6;L(P,ex,ey,26-ti*3,5.4-ti*.4,an,j%2?'#2f8a42':'#3a9a4c',1+(ti+j)%3);L(P,ex,ey,18-ti*2,4,an+.28,'#4aaa56',1+(ti+j+1)%3)}
  if(v===1)for(let j=0;j<3;j++)F(P,ex+(j-1)*5,ey-4-j%2*4,3.2,'#fbf6e8','#f2e8a0',1+(ti+j)%3);
  if(v===2){for(const dd of[-3,3]){S(P,[[ex+dd,ey+2],[ex+dd*1.4+s*4,ey+16],[ex+dd*1.6+s*5,ey+34]],1.6,'#8aa04a',{br:2+(ti%2)})}}}});
 const tx=0,ty=-182;for(let j=0;j<7;j++){const an=-PI/2+(j-3)*.42;L(P,tx,ty,24,5,an,j%2?'#2f8a42':'#4aaa56',1+j%3)}
 if(v===1)for(let j=0;j<3;j++)F(P,(j-1)*6,ty-10-j%2*4,3.6,'#fbf6e8','#f2e8a0',2);
 return P}
/* Mire Titan (secret): a colossal creature woven from swamp vines. Thick vine cables braid into a hunched body and two giant dragging arms, a heart of amber light shows through the weave, a crown of pitcher plants and ferns sits on its head, and it wades in black water. Faceless. */
function mire(t,w,a){const P=[],s=sw(t,.7,.05),br=Math.sin(t*1.6)*2.4;
 Bb(P,0,-6,92,10,'#2a4a48',null);Bb(P,0,-7,78,6.4,'#3a5a56',null);Bb(P,-30+Math.sin(t)*8,-8,14,2.6,'#4a8a50',null);Bb(P,40+Math.sin(t*.8)*6,-8,10,2.2,'#5a9a58',null);Bb(P,-4,-8,2.6,2.6,'#f08ab8',null);
 for(const d of[-1,1]){const cols=['#4a6a2a','#5a7a34','#3a5a22','#6a8a3c'];for(let i=0;i<4;i++)S(P,[[d*(14+i*3),-98],[d*(22+i*2-(i%2?4:0)),-50],[d*(26+i*4),-4]],8-i,cols[i],{keep:1})}
 for(let i=0;i<5;i++)S(P,[[-26+i*13,-90],[-30+i*15+Math.sin(i)*4,-130],[-18+i*9,-168+br]],14-Math.abs(i-2)*2,['#4a6a2a','#5a7a34','#3a5a22'][i%3],{keep:1});
 for(let i=0;i<6;i++)S(P,[[-34+i*13,-96],[-8+i*4,-134+br],[-30+i*12,-172+br]],4.4,['#7a9a44','#6a8a3c'][i%2],{keep:1});
 Bb(P,0,-128+br,17,23,'#ffb53a',null);Bb(P,0,-128+br,11,15,'#ffd870',null);Bb(P,0,-128+br,5,7,'#fff2b0',null);
 for(let i=0;i<7;i++)S(P,[[-30+i*10,-118+br+Math.sin(i)*14],[-12+i*4,-130+br],[-22+i*8,-146+br+Math.cos(i)*10]],2.6,i%2?'#3a5a22':'#6a8a3c',{keep:1});
 for(const d of[-1,1]){const rs=d>0?1:0;S(P,[[d*40,-168+br],[d*70+s*d*10,-150],[d*86,-80-rs*30+Math.sin(t*1.2+d)*8]],17,'#4a6a2a',{br:d<0?1:2});S(P,[[d*40,-160+br],[d*66+s*d*10,-140],[d*82,-74-rs*30+Math.sin(t*1.2+d)*8]],8,'#7a9a44',{br:d<0?1:2});S(P,[[d*44,-172+br],[d*74,-150],[d*90,-84-rs*30]],5,'#3a5a22',{br:d<0?1:2});
  for(let f=0;f<5;f++){const ox=d*(86+(f-2)*6),oy=-82-rs*30+Math.sin(t*1.2+d)*8;S(P,[[ox,oy],[ox+d*(4+f*2)+Math.sin(t*2+f)*4,oy+16+f*2],[ox+d*(8+f*3),oy+34+f*3-rs*14]],3,'#5a7a34',{br:d<0?1:2})}}
 Bb(P,0,-192+br,22,18,'#4a6a2a',null);Bb(P,-3,-194+br,15,12,'#6a8a3c',null);for(let i=0;i<5;i++)S(P,[[-16+i*8,-184+br],[-12+i*6,-204+br],[-18+i*9,-216+br+Math.sin(t*2+i)*2]],2.4,'#3a5a22',{keep:1});
 for(const [x,y,c1,c2,b2] of[[-16,-210,'#8ab850','#c82a2a',1],[0,-218,'#9ac060','#a82a5a',2],[16,-210,'#8ab850','#c82a2a',3]]){Bb(P,x,y+br,5,8,c1,b2);Bb(P,x,y-7+br,5.6,2,c2,b2);L(P,x+3,y-8+br,9,4,-PI/2-.5,'#6aa840',b2)}
 for(let i=0;i<6;i++){const an=-PI+i*PI/5;L(P,0,-202+br,22,4,an-.1,G[i%3],i%4)}
 for(let i=0;i<7;i++)S(P,[[-44+i*14,-150+br],[-46+i*14+Math.sin(t+i)*3,-120],[-44+i*14+Math.sin(t+i)*5,-86]],1.8,'#4a8a3a',{br:i%4});
 return P}
const VC=['#4a6a2a','#5a7a34','#3a5a22','#6a8a3c','#2f4a1c'];
const mud=(P,w,t)=>{Bb(P,0,-6,w,12,'#2c2118',null);Bb(P,-w*.2,-12,w*.8,10,'#3a2c20',null);Bb(P,w*.35,-10,w*.5,8,'#463524',null);for(let i=0;i<7;i++)Bb(P,-w*.8+i*w*.27,-15+Math.sin(t*1.3+i)*1.5,7+H(i)*6,5,'#4a3826',null)};
const roil=(t,i,ph=0,a=5)=>Math.sin(t*1.8+i*1.9+ph)*a;
const fist=(P,x,y,d,t,col,br)=>{Bb(P,x,y,15,13,col,br);for(let f=0;f<5;f++)S(P,[[x+8,y-9+f*4.5],[x+20+roil(t,f,2,2),y-8+f*5+roil(t,f,1,2)],[x+31,y+f*5-2+roil(t,f,3,3)]],3.4-f*.1,VC[(f+1)%4],{br})};
function mireBX(t,w,a,m){const P=[],br=Math.sin(t*1.4)*2.4,lum=w?Math.sin(t*2.4):0,bob=w?-Math.abs(Math.sin(t*2.4))*5:0;
 const E=x=>x<0?0:x>1?1:x*x*(3-2*x),ap=a>0?1-a:-1,raise=ap>=0?(ap<.55?E(ap/.55):1-E((ap-.55)/.15)):0,ms=m>0?E(Math.min(1,m*3))*(1-E((m-.8)*5)):0,up=ms*36-bob,dx=lum*5,rx=Math.sin(t*38)*ms*1.6;
 mud(P,100,t);
 for(let k=0;k<3;k++)bz(P,[20,-100+br],[56+dx,-84],[84+k*4-lum*8-raise*10*0-ms*0,-26+k*3-ms*196+(ms?0:0)],11-k*1.6,['#3a5a22','#2f4a1c','#3a5a22'][k],{keep:1},8);
 for(let i=0;i<10;i++){const x0=-72+i*13;bz(P,[x0,-14],[x0+8+roil(t,i,0,5)+dx*.4,-74-Math.sin(i*.7)*18-up*.4-ms*30],[x0+26+roil(t,i,1,4)+dx,-116-Math.sin(i*.7+.3)*26+br-up],15+ms*2,VC[i%5],{keep:1},7)}
 for(let i=0;i<8;i++)bz(P,[-60+i*14,-40],[-46+i*14+roil(t,i,3,6)+dx*.3,-100-up*.5],[-30+i*13+dx,-128-Math.sin(i*.8)*12+br-up],8,VC[(i+3)%5],{keep:1},6);
 for(let i=0;i<7;i++){const x=-58+i*17+dx,y0=-126-Math.sin(i*.8)*12+br-up,open=ms*10;S(P,[[x,y0+14],[x+2,y0-6],[x+4,y0-14-open*.4+Math.sin(t*2+i)*1.5]],7,'#3a5a22',{keep:1});Bb(P,x+4,y0-20-open*.4,6.2+ms*1.4,9+ms*2,'#8ab850',null);Bb(P,x+4,y0-27-open*.8,6.6+ms,2.4,i%2?'#c82a2a':'#a82a5a',null);if(ms>.15)Bb(P,x+4,y0-27-open*.8,2.8*ms+1,1.4*ms+.5,'#ffe9a0',null)}
 if(ms>.05){for(let i=0;i<9;i++){const x=-68+i*13+dx;bz(P,[x,-100-up],[x+roil(t*3,i,0,4)*ms,-146-ms*20-up],[x+roil(t*3,i,2,6)*ms,-168-ms*26-up],10,VC[i%5],{keep:1},6)}Bb(P,-4+dx,-96-up*.6,12+ms*18,15+ms*20,'#ffb53a',null);Bb(P,-4+dx,-96-up*.6,8+ms*12,10+ms*14,'#ffd870',null);Bb(P,-4+dx,-96-up*.6,3+ms*5,4+ms*6,'#fff2b0',null)}
 const hy=-up*.7;
 for(let k=0;k<4;k++)bz(P,[56+dx,-110+br-up*.8],[84+dx,-124+hy],[110+k*4+dx,-96+k*8+br+hy],9-k,VC[(k+2)%5],{keep:1},6);
 Bb(P,108+dx,-92+br+hy,17,14,'#4a6a2a',null);Bb(P,112+dx,-94+br+hy,11,8,'#6a8a3c',null);Bb(P,121+dx,-88+br+hy,6+ms*3,7+ms*3,'#ffb53a',null);Bb(P,121+dx,-88+br+hy,3.4,4,'#fff2b0',null);
 for(let i=0;i<4;i++)L(P,102+i*4+dx,-102+br+hy,14,3,-PI/2-.5+i*.3,'#3a5a22',null);
 const ex=(k)=>96+k*5+lum*12+rx-raise*16+ms*10,ey=(k)=>-30+k*3-raise*176-ms*196-(w?Math.max(0,Math.sin(t*2.4))*14:0);
 for(let k=0;k<4;k++)bz(P,[38+dx,-100+br-up*.9],[72+dx+roil(t,k,0,3),-92+k*3-raise*110-ms*120-up*.4],[ex(k),ey(k)],12-k*1.6,VC[k%5],{keep:1},8);
 fist(P,ex(0)+8,ey(0)+12,1,t,'#4a6a2a',null);
 for(let k=0;k<3;k++)bz(P,[-30,-70],[-52,-60+k*8],[-60-k*10-lum*6,-4],10-k*2,VC[(k+1)%5],{keep:1},6);
 for(let i=0;i<8;i++)bz(P,[-90+i*14,-10],[-84+i*14+roil(t,i,5,7),-34],[-78+i*14+roil(t,i,1,9),-56-i%2*16],4.2,'#5a7a34',{keep:1},4);
 return P}
return{PL,jelutong,mire:mireBX}})();
/* Rootbound art PALETTE: Worlds 7 (Cloud Forest) and 8 (Limestone Karst). Humans, backgrounds and Gardens 7/8 plants.
   Not wired into the game. Pasted before drawBg in a test copy (index.pal7.html) and rendered by /root/tools/t140.js. */
