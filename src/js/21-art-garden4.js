/*§§ =========================================================================
   21. Art: Garden 4 plants    (src/js/21-art-garden4.js)
   Ten desert and savannah plants (Baobab Mythic).
   ========================================================================= §§*/
/* =====================================================================
   Rootbound art: art/garden4.js (Programmer, 2026-12-18)
   Garden 4 banner: 10 plants of the desert oasis and African savannah.
   Faceless, paper cut-out, built from the game's leaf/stem/blob/flower
   pieces.
   Living Stone, Aloe, Tumbleweed, Prickly Pear, Agave, Welwitschia,
   Umbrella Thorn Acacia, Date Palm, Frankincense, and the Mythic Baobab
   in 3 versions: v0 leafy crown, v1 night flowers, v2 monkey-bread pods.
   ===================================================================== */
const G4ART=(()=>{const PI=Math.PI,H=x=>{const v=Math.sin(x*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
const L=(P,x,y,len,wid,ang,col,br)=>P.push({k:'leaf',x,y,len,wid,ang,col,br});
const S=(P,pts,w,col,ex)=>P.push(Object.assign({k:'stem',pts,w,col},ex||{}));
const Bb=(P,x,y,rx,ry,col,br)=>P.push({k:'blob',x,y,rx,ry,col,br});
const F=(P,x,y,r,col,c2,br)=>P.push({k:'flower',x,y,r,col,c2,br});
const roots=(P,t,w,sp,col,len=6)=>{const k=Math.sin(t*8)*(w?3:0);for(const [x0,x1] of[[-1,-sp+k],[0,k*.3],[1,sp-k]])S(P,[[x0,-len],[x1,0]],2.4,col,{keep:1})};
const sw=(t,f=1.5,a=.05)=>Math.sin(t*f)*a;
const G=['#6a9a4a','#7aaa54','#5a8a40'],T=['#3a9a8a','#2f8a7a','#4aaa98'];
const PL={
/* Living Stone: two fat pebble-like leaves with a slit between them, grey-pink with dark speckles and a small white flower */
lithops(t,w,a){const P=[],s=sw(t,2,.03);roots(P,t,w,4,'#8a7a6a',3);
 Bb(P,-6,-9,8,9,'#b8a898',null);Bb(P,6,-9,8,9,'#c4b4a4',null);Bb(P,-6,-12,6,5,'#d4c4b4',null);Bb(P,6,-12,6,5,'#dccabc',null);
 S(P,[[0,-18],[0,-3]],1.2,'#6a5a4a',{keep:1});
 for(let i=0;i<10;i++)Bb(P,-12+H(i)*24,-6-H(i*3)*10,1.2,1,'#7a6a5a',null);
 F(P,0,-20+s*4,3.6,'#fbf6e8','#f2d24a',1);return P},
/* Aloe: rosette of thick, pointed teal leaves with pale spots, one tall spike of orange flowers */
aloe(t,w,a){const P=[],s=sw(t,1.4,.03);roots(P,t,w,6,'#6a5a3a',4);
 for(let i=0;i<9;i++){const an=-PI/2+(i-4)*.34+s*(i-4)*.2;L(P,0,-5,28-Math.abs(i-4)*1.6,6.4,an,T[i%3],i%4);}
 for(let i=0;i<7;i++)L(P,0,-5,18,5,-PI/2+(i-3)*.5,T[(i+1)%3],i%4);
 S(P,[[0,-8],[3+s*14,-44]],1.8,'#5a8a4a',{br:1});for(let j=0;j<6;j++)Bb(P,3+s*14*(j/6+.4)-(j%2?2:-2),-30-j*3.4,2.4,3.2,j%2?'#e8602a':'#f08a2a',1);return P},
/* Tumbleweed: a ball of tangled dry stems that wobbles and rolls */
tumbleweed(t,w,a){const P=[],s=sw(t,4,.1);
 Bb(P,0,-17,16,16,'#b89860',null);
 for(let i=0;i<16;i++){const an=i/16*PI*2+s,r=17;S(P,[[Math.cos(an)*r,-17+Math.sin(an)*r],[Math.cos(an+1.3)*r*.5,-17+Math.sin(an+1.3)*r*.5],[Math.cos(an+2.6)*r,-17+Math.sin(an+2.6)*r]],1.3,i%2?'#8a6a34':'#a07c40',{br:i%4})}
 for(let i=0;i<9;i++){const an=i/9*PI*2-s*2;S(P,[[Math.cos(an)*13,-17+Math.sin(an)*13],[Math.cos(an+2)*5,-17+Math.sin(an+2)*5]],1,'#7a5a2a',{br:i%4})}
 return P},
/* Prickly Pear: stacked flat oval pads dotted with spines, crowned with red-orange fruit */
pricklypear(t,w,a){const P=[],s=sw(t,1.2,.02);roots(P,t,w,7,'#6a5a3a',3);
 const pad=(x,y,rx,ry,br,col)=>{Bb(P,x,y,rx,ry,col,br);for(let i=0;i<7;i++){const px=x+(H(i+x)-.5)*rx*1.4,py=y+(H(i*3+y)-.5)*ry*1.4;S(P,[[px,py],[px+1.4,py-3.4]],.6,'#f4ecd8',{br})}};
 pad(0,-12,12,10,0,'#4a9a4a');pad(-10,-30,10,8.4,1,'#5aaa52');pad(11,-28,10,8.4,2,'#3f8a42');pad(2+s*10,-46,9,8,3,'#5aaa52');
 for(const [x,y,br] of[[-14,-39,1],[14,-36,2],[2+s*10,-55,3],[-4,-22,0]])Bb(P,x,y,3.2,4,'#d8302a',br);return P},
/* Agave: a big rosette of blue-grey sword leaves with dark thorn tips */
agave(t,w,a){const P=[],s=sw(t,1.2,.025);roots(P,t,w,6,'#6a5a3a',4);
 for(let i=0;i<11;i++){const an=-PI/2+(i-5)*.3+s*(i-5)*.15;L(P,0,-5,34-Math.abs(i-5)*2.4,5.6,an,i%2?'#6a8a96':'#7a9aa6',i%4);Bb(P,Math.cos(an)*(32-Math.abs(i-5)*2.4),-5+Math.sin(an)*(32-Math.abs(i-5)*2.4),1.4,1.4,'#3a2a2a',i%4)}
 for(let i=0;i<5;i++)L(P,0,-6,22,5,-PI/2+(i-2)*.55,'#8ab0ba',(i+1)%4);return P},
/* Welwitschia: a squat woody crown with two long strap leaves curling out each side, orange cones in the middle */
welwitschia(t,w,a){const P=[],s=sw(t,1.4,.03);roots(P,t,w,10,'#6a5a3a',3);
 Bb(P,0,-8,12,8,'#6a5a46',null);Bb(P,0,-12,8,4,'#7a6a52',null);
 for(const d of[-1,1]){S(P,[[d*3,-10],[d*40+s*d*8,-34],[d*70,-8]],9,'#6a8a3a',{br:d<0?1:2});S(P,[[d*3,-9],[d*36+s*d*8,-27],[d*62,-4]],5,'#8aaa50',{br:d<0?1:2});S(P,[[d*3,-10],[d*44+s*d*8,-40],[d*76,-14]],3,'#5a7a30',{br:d<0?1:2})}
 return P},
/* Umbrella Thorn Acacia: a leaning trunk and a flat-topped canopy of fine green leaves with yellow puffball flowers */
acacia(t,w,a){const P=[],s=sw(t,.9,.03);roots(P,t,w,12,'#5a4a32',6);
 S(P,[[0,0],[-7,-34],[3,-62]],11,'#6a5238',{keep:1});S(P,[[2,-2],[9,-30],[2,-58]],4,'#5a4630',{keep:1});
 for(const [x0,y0,x1,y1,br] of[[3,-58,-34,-80,1],[3,-60,38,-82,2],[0,-62,-8,-92,3]])S(P,[[x0,y0],[(x0+x1)/2,(y0+y1)/2-6],[x1,y1]],4.4,'#6a5238',{br});
 for(const [x,y,R,br] of[[-40,-82,20,1],[42,-84,20,2],[0,-94,24,3],[-18,-90,18,0],[22,-92,18,1]]){Bb(P,x,y,R,R*.34,'#7aaa54',br);Bb(P,x,y-R*.12,R*.8,R*.24,'#8aba60',br);for(let j=0;j<6;j++)L(P,x+(H(j+x)-.5)*R*1.6,y-3,6,1.8,-PI/2+(H(j*3)-.5)*1.4+s,G[j%3],br)}
 for(const [x,y,br] of[[-30,-88,1],[0,-100,3],[34,-90,2],[-10,-96,0],[18,-98,1]])Bb(P,x,y,2.4,2.4,'#f2d24a',br);return P},
/* Date Palm: tall ringed trunk, a crown of arching fronds and hanging bunches of orange dates */
datepalm(t,w,a){const P=[],s=sw(t,1.1,.05);roots(P,t,w,8,'#6a5a3a',5);
 S(P,[[0,0],[-3,-40],[1,-86]],9,'#8a6a3a',{keep:1});for(let i=0;i<10;i++){const y=-6-i*8,x=-3*Math.sin(i/9*PI*.5)+0;S(P,[[x-4,y],[x+4,y]],1.2,'#6a4a22',{keep:1})}
 const cx=1,cy=-88;for(let i=0;i<9;i++){const an=-PI+i*PI/8+s*(i%2?1:-1),ln=44+H(i)*8;S(P,[[cx,cy],[cx+Math.cos(an)*ln*.55,cy+Math.sin(an)*ln*.55-12],[cx+Math.cos(an)*ln,cy+Math.sin(an)*ln*.7+12]],2.4,i%2?'#3a8a3a':'#4a9a44',{br:i%4});
  for(let j=1;j<6;j++){const f=j/6,px=cx+Math.cos(an)*ln*f,py=cy+(Math.sin(an)*ln*.7)*f-12*Math.sin(f*PI)+12*f*f;L(P,px,py,9,2,an+1.1,'#3f9244',i%4);L(P,px,py,9,2,an-1.1,'#3f9244',i%4)}}
 for(const [x,br] of[[-6,1],[7,2]]){S(P,[[x,-84],[x*1.4,-70]],1.4,'#8a6a3a',{br});for(let j=0;j<7;j++)Bb(P,x*1.4+(j%2?2:-2),-70+j*0,2.2,3,j%2?'#d8702a':'#c8581a',br)}return P},
/* Frankincense: a short, gnarled, papery-barked tree with sparse small leaves and drifting wisps of fragrant smoke */
boswellia(t,w,a){const P=[],s=sw(t,1.1,.04);roots(P,t,w,10,'#8a7a5a',5);
 S(P,[[0,0],[-8,-26],[2,-48]],10,'#b8a888',{keep:1});S(P,[[3,-2],[10,-22],[4,-44]],4,'#a89878',{keep:1});for(let i=0;i<6;i++)S(P,[[-5+i*1.8,-6-i*7],[-3+i*1.8,-9-i*7]],1,'#d8c8a8',{keep:1});
 for(const [x0,y0,x1,y1,br] of[[2,-48,-30,-66,1],[2,-50,34,-68,2],[0,-52,2,-82,3]])S(P,[[x0,y0],[(x0+x1)/2,(y0+y1)/2-4],[x1,y1]],4,'#a89878',{br});
 for(const [x,y,R,br] of[[-32,-68,14,1],[36,-70,14,2],[2,-84,15,3],[-14,-78,11,0],[18,-78,11,1]]){Bb(P,x,y,R,R*.7,'#8aa04a',br);for(let j=0;j<7;j++)L(P,x+(H(j+x)-.5)*R*1.4,y+(H(j*3+y)-.5)*R,6,2,H(j+y)*PI*2+s,j%2?'#9ab25a':'#7a9040',br)}
 for(let j=0;j<5;j++){const ph=(t*.35+j/5)%1;if(ph<.8)Bb(P,-10+Math.sin(ph*5+j)*8+j*4,-52-ph*46,2+ph*3,1.6+ph*2.2,ph<.4?'#f4f0e6':'#e4e0d6',j%4)}
 for(const [x,y,br] of[[-8,-34,0],[7,-30,2]])Bb(P,x,y,2,2.6,'#f2d890',br);return P},
};
/* Baobab (Adansonia digitata): the enormous bottle-shaped trunk of the savannah with a tangle of root-like branches. v0 leafy crown, v1 huge white night flowers, v2 hanging velvet monkey-bread pods. */
function baobab(t,w,a,v=0){const P=[],s=sw(t,.8,.025);roots(P,t,w,26,'#7a6a56',12);
 S(P,[[-30,0],[-26,-34],[-17,-70],[-12,-98]],16,'#8a7662',{keep:1});S(P,[[30,0],[26,-34],[17,-70],[12,-98]],16,'#8a7662',{keep:1});
 Bb(P,0,-44,32,48,'#8a7662',null);Bb(P,0,-40,26,42,'#9a8670',null);Bb(P,-10,-56,10,30,'#a69278',null);
 S(P,[[0,-8],[2,-60],[0,-98]],26,'#98846e',{keep:1});
 for(let i=0;i<7;i++)S(P,[[-24+i*8,-10-H(i)*8],[-23+i*8,-60-H(i+2)*10]],.9,'#6a5a48',{keep:1});
 Bb(P,-4,-72,7,4,'#6a5a48',null);Bb(P,10,-44,5,3,'#6a5a48',null);
 const br=[[-8,-98,-62,-128,-84,-122,1],[8,-98,60,-126,86,-124,2],[-4,-100,-30,-146,-44,-158,3],[4,-100,28,-148,46,-160,0],[0,-100,2,-152,0,-168,1],[-10,-98,-36,-114,-96,-104,2],[10,-98,38,-116,98,-106,3]];
 for(const [x0,y0,x1,y1,x2,y2,b] of br)S(P,[[x0,y0],[x1,y1],[x2,y2]],7-Math.abs(x0)*.1,'#8a7662',{br:b});
 const cl=[[-84,-124,1],[86,-126,2],[-44,-160,3],[46,-162,0],[0,-170,1],[-96,-104,2],[98,-108,3],[-62,-136,0],[62,-138,1],[0,-150,2]];
 for(const [x,y,b] of cl){const R=18;Bb(P,x,y,R,R*.7,v===1?'#4a8a46':'#3f8a3c',b);for(let j=0;j<6;j++)L(P,x+(H(j+x)-.5)*R*1.5,y+(H(j*3+y)-.5)*R*.8,9,3.4,H(j+y)*PI*2+s,G[j%3],b)}
 if(v===1)for(const [x,y,b] of[[-84,-108,1],[86,-110,2],[-44,-144,3],[46,-146,0],[0,-154,1],[-62,-122,0],[62,-124,1]]){S(P,[[x,y+6],[x+s*8,y+16]],1,'#6a8a4a',{br:b});F(P,x+s*8,y+20,6.4,'#fbf8ee','#f2d24a',b)}
 if(v===2)for(const [x,y,b] of[[-84,-108,1],[86,-110,2],[-44,-144,3],[46,-146,0],[-62,-122,0],[62,-124,1],[0,-154,2]]){S(P,[[x,y+6],[x+s*5,y+22]],1,'#6a5a3a',{br:b});Bb(P,x+s*5,y+30,4.4,9.4,'#b89a62',b);Bb(P,x+s*5-1,y+28,2,6,'#d8c08a',b)}
 return P}
/* Living Oasis (secret): two date palms around a spring. */
function oasis(t,w,a){const P=[],s=sw(t,.9,.04);
 Bb(P,0,-6,104,11,'#e0bc7c',null);Bb(P,0,-4,88,8,'#d0aa68',null);
 Bb(P,0,-9,54,9,'#2f8ac4',null);Bb(P,0,-10,48,6.6,'#4aaede',null);Bb(P,-12+Math.sin(t*1.5)*6,-11,16,2.2,'#a8dcf4',null);Bb(P,14+Math.sin(t*1.2+2)*5,-10,12,1.8,'#8ed0f0',null);
 Bb(P,-18,-11,6,2.2,'#4a9a4a',null);Bb(P,22,-11,5,2,'#5aaa52',null);F(P,-18,-13,2.6,'#f8c8d8','#f2d24a',null);
 for(let i=0;i<9;i++){const x=-66+i*3.2,sx=Math.sin(t*1.6+i)*1.6;S(P,[[x,-6],[x+sx,-26-H(i)*10]],1.2,'#4a8a3a',{keep:1});const x2=48+i*3.2;S(P,[[x2,-6],[x2+sx,-24-H(i+4)*10]],1.2,'#4a8a3a',{keep:1})}
 for(const [x,ln,br] of[[-72,-14,1],[72,14,2]]){S(P,[[x,-6],[x+ln*.5,-70],[x+ln,-122]],9,'#8a6a3a',{keep:1});
  for(let i=0;i<10;i++){const y=-10-i*10.4;S(P,[[x+ln*(-y/122)*.9-4,y],[x+ln*(-y/122)*.9+4,y]],1.2,'#6a4a22',{keep:1})}
  const cx=x+ln,cy=-124;for(let i=0;i<9;i++){const an=-PI+i*PI/8+s*(i%2?1:-1),L2=42+H(i+x)*8;S(P,[[cx,cy],[cx+Math.cos(an)*L2*.55,cy+Math.sin(an)*L2*.55-12],[cx+Math.cos(an)*L2,cy+Math.sin(an)*L2*.7+12]],2.4,i%2?'#3a8a3a':'#4a9a44',{br});
   for(let j=1;j<6;j++){const f=j/6,px=cx+Math.cos(an)*L2*f,py=cy+Math.sin(an)*L2*.7*f-12*Math.sin(f*PI)+12*f*f;L(P,px,py,9,2,an+1.1,'#3f9244',br);L(P,px,py,9,2,an-1.1,'#3f9244',br)}}
  for(const d of[-5,6]){S(P,[[cx+d,-120],[cx+d*1.4,-106]],1.4,'#8a6a3a',{br});for(let j=0;j<5;j++)Bb(P,cx+d*1.4+(j%2?2:-2),-106+j*1.2,2.2,3,j%2?'#d8702a':'#c8581a',br)}}
 return P}
return{PL,baobab,oasis}})();

