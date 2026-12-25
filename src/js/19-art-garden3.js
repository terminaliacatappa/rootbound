/*§§ =========================================================================
   19. Art: Garden 3 plants    (src/js/19-art-garden3.js)
   Ten plants of Japan, including the Sakura Cherry Mythic.
   ========================================================================= §§*/
/* =====================================================================
   Rootbound art: art/garden3.js (Programmer, 2026-12-18)
   Garden 3 banner: 10 plants of Japan. Faceless, paper cut-out, built
   from the game's leaf/stem/blob/flower pieces.
   Shiso, Wasabi, Haircap Moss, Hydrangea, Satsuki Azalea, Japanese Maple,
   Black Pine, Wisteria, Camellia, and the Mythic Sakura cherry in 3
   versions: v0 spring blossom, v1 full bloom, v2 cherries.
   ===================================================================== */
const G3ART=(()=>{const PI=Math.PI,H=x=>{const v=Math.sin(x*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
const L=(P,x,y,len,wid,ang,col,br)=>P.push({k:'leaf',x,y,len,wid,ang,col,br});
const S=(P,pts,w,col,ex)=>P.push(Object.assign({k:'stem',pts,w,col},ex||{}));
const Bb=(P,x,y,rx,ry,col,br)=>P.push({k:'blob',x,y,rx,ry,col,br});
const F=(P,x,y,r,col,c2,br)=>P.push({k:'flower',x,y,r,col,c2,br});
const roots=(P,t,w,sp,col,len=6)=>{const k=Math.sin(t*8)*(w?3:0);for(const [x0,x1] of[[-1,-sp+k],[0,k*.3],[1,sp-k]])S(P,[[x0,-len],[x1,0]],2.4,col,{keep:1})};
const sw=(t,f=1.5,a=.05)=>Math.sin(t*f)*a;
const G=['#2e8a3a','#3a9c44','#27783a'];
const blossom=(P,x,y,r,br,c1='#f8b8cc',c2='#fce4ec')=>{for(let j=0;j<5;j++){const an=j/5*PI*2-PI/2;Bb(P,x+Math.cos(an)*r*.55,y+Math.sin(an)*r*.55,r*.5,r*.5,j%2?c1:c2,br)}Bb(P,x,y,r*.28,r*.28,'#e85a8a',br)};
const PL={
/* Shiso: square-stemmed herb with big serrated leaves, half green, half purple */
shiso(t,w,a){const P=[],s=sw(t,2,.06);roots(P,t,w,5,'#5a4a3a',4);
 for(const [x,h,col,br] of[[-5,26,'#3f9a44',1],[3,34,'#7a3a6a',2],[8,24,'#4aa84a',3]]){S(P,[[0,-4],[x+s*16,-h]],1.6,'#4a6a3a',{br});
  for(let i=0;i<3;i++){const y=-h*(.4+i*.22),xx=x*(.4+i*.22)+s*16*(i/3);L(P,xx,y,10-i*2,6-i,-.3+s,col,br);L(P,xx,y,10-i*2,6-i,PI+.3+s,col,br)}}
 return P},
/* Wasabi: clump of heart-shaped leaves on long stalks over a knobbly green root */
wasabi(t,w,a){const P=[],s=sw(t,1.6,.05);roots(P,t,w,4,'#7a9a5a',3);Bb(P,0,-4,5,4,'#9ac07a',null);Bb(P,0,-8,4,3,'#8ab06a',null);
 for(let i=0;i<5;i++){const an=-PI/2+(i-2)*.38+s,ex=Math.cos(an)*30,ey=-8+Math.sin(an)*24;S(P,[[0,-8],[ex,ey]],1.3,'#7aa05a',{br:i%4});
  for(const d of[-1,1])Bb(P,ex+d*3.4,ey-1,5,4.6,G[(i+d+3)%3],i%4);Bb(P,ex,ey+3,3,3,G[i%3],i%4)}
 for(let j=0;j<4;j++)Bb(P,-2+j*1.6,-36-j*2,1.4,1.4,'#fffdf2',2);return P},
/* Haircap Moss: a low velvety cushion of tiny star-tufts with a few spore capsules */
moss(t,w,a){const P=[],s=sw(t,2.2,.04);
 Bb(P,0,-6,20,7,'#3a7a2a',null);Bb(P,-6,-9,12,5,'#4a8a34',null);Bb(P,7,-9,11,5,'#4a8a34',null);
 for(let i=0;i<22;i++){const x=-18+H(i)*36,y=-8-H(i*3)*6;for(let j=0;j<4;j++)L(P,x,y,4,1.4,-PI/2+(j-1.5)*.5+s,i%2?'#5aa040':'#4a9034',i%4)}
 for(const [x,br] of[[-8,1],[2,2],[10,3]]){S(P,[[x,-10],[x+s*20,-26]],.8,'#a8602a',{br});Bb(P,x+s*20,-27,1.4,2.4,'#8a5a2a',br)}return P},
/* Hydrangea: round shrub with big blue and violet mophead flower balls */
ajisai(t,w,a){const P=[],s=sw(t,1.3,.04);roots(P,t,w,8,'#5a4a2a',4);
 Bb(P,0,-20,20,15,'#27783a',null);Bb(P,-9,-24,11,9,'#2e8a3a',null);Bb(P,10,-23,11,9,'#3a9c44',null);for(let i=0;i<32;i++){const an=H(i)*PI*2,r=4+H(i*3)*15;L(P,Math.cos(an)*r*1.3,-20+Math.sin(an)*r*.75,10,5,an+s,G[i%3],i%4)}
 for(const [x,y,R,c,br] of[[-11,-30,8,'#7a9ae8',0],[9,-33,8.5,'#a88ae0',1],[0,-40,7.5,'#8ab0f0',2]]){Bb(P,x,y,R,R*.9,c,br);for(let j=0;j<10;j++){const an=j/10*PI*2;Bb(P,x+Math.cos(an)*R*.55,y+Math.sin(an)*R*.5,2.4,2.2,j%2?'#c8d8ff':'#b0a0f0',br)}}
 return P},
/* Satsuki Azalea: clipped, dome-shaped shrub covered in vivid pink-red flowers */
azalea(t,w,a){const P=[],s=sw(t,1.2,.035);roots(P,t,w,9,'#6a4a2a',4);S(P,[[0,-4],[-6,-14]],3,'#6a4a2a',{keep:1});S(P,[[0,-4],[6,-14]],3,'#6a4a2a',{keep:1});
 Bb(P,0,-24,22,14,'#2a6a2e',null);for(let i=0;i<22;i++){const an=H(i)*PI,r=8+H(i*3)*13;L(P,Math.cos(an)*r*1.1,-22-Math.sin(an)*r*.8,6,2.6,-an+s,G[i%3],i%4)}
 for(let i=0;i<14;i++){const an=H(i+5)*PI,r=4+H(i*9)*16;F(P,Math.cos(an)*r*1.15,-24-Math.sin(an)*r*.75,3.2,i%3?'#f0507a':'#e83a62','#ffd0dc',i%4)}return P},
/* Japanese Maple: slender tree with layered red hand-shaped leaves */
momiji(t,w,a){const P=[],s=sw(t,1.3,.045);roots(P,t,w,10,'#5a3a2a',6);
 S(P,[[0,-4],[3,-40],[-2,-70]],5,'#6a4434',{keep:1});for(const [x0,y0,x1,y1,br] of[[2,-38,-28,-58,1],[2,-46,26,-64,2],[-1,-60,-18,-82,3],[-1,-66,16,-88,0]])S(P,[[x0,y0],[x1,y1]],2.4,'#6a4434',{br});
 const hand=(x,y,col,br)=>{for(let j=0;j<5;j++)L(P,x,y,7,2.2,-PI/2+(j-2)*.55+s*2,col,br)};
 for(const [x,y,R,c,br] of[[0,-72,24,'#b81e1e',0],[-20,-66,16,'#d8381a',1],[20,-68,16,'#e8502a',2],[0,-90,15,'#d82a1a',3],[-26,-80,11,'#e8602a',1],[26,-82,11,'#c8281a',2]])Bb(P,x,y,R,R*.75,c,br);
 for(let i=0;i<80;i++){const an=H(i)*PI*2,r=H(i*7)*30,x=Math.cos(an)*r*1.25,y=-74+Math.sin(an)*r*.75;hand(x,y,['#d82a1a','#e8502a','#b81e1e','#f07a2a'][i%4],i%4)}return P},
/* Black Pine: windswept, gnarled trunk with flat cloud-like needle pads */
pine(t,w,a){const P=[],s=sw(t,.9,.025);roots(P,t,w,14,'#4a3a2a',8);
 S(P,[[0,-4],[-14,-54],[2,-102]],11,'#5a4a3a',{keep:1});S(P,[[3,-4],[-8,-50],[5,-98]],4,'#4a3a2a',{keep:1});
 for(const [x0,y0,x1,y1,br] of[[-8,-50,-46,-58,1],[-6,-72,42,-84,2],[-3,-90,-34,-110,3],[2,-100,8,-120,0]])S(P,[[x0,y0],[(x0+x1)/2,(y0+y1)/2-6],[x1,y1]],5,'#5a4a3a',{br});
 for(const [x,y,R,br] of[[-48,-62,24,1],[44,-88,26,2],[-36,-116,22,3],[8,-128,22,0],[-6,-92,16,2]]){Bb(P,x,y,R,R*.5,'#1e4a32',br);Bb(P,x,y-R*.15,R*.8,R*.35,'#2a5a3c',br);for(let j=0;j<16;j++){const xx=x-R+j*R/8;L(P,xx,y-R*.3,9,1.4,-PI/2+(H(j+x)-.5)*.9+s,j%2?'#2a5a3c':'#3a7a4e',br)}}
 for(let j=0;j<3;j++)Bb(P,-30+j*30,-70-j*18,2.4,3.2,'#8a6a3a',j);return P},
/* Wisteria: a twisting trunk holding a canopy dripping with long violet flower chains */
wisteria(t,w,a){const P=[],s=sw(t,1.2,.04);roots(P,t,w,12,'#6a5a4a',6);
 S(P,[[0,-2],[-8,-40],[0,-76]],11,'#7a6a58',{keep:1});S(P,[[3,-2],[10,-36],[1,-72]],4.5,'#6a5a48',{keep:1});
 for(const sd of[-1,1]){S(P,[[0,-66],[sd*22,-88],[sd*54,-82]],6,'#7a6a58',{br:sd<0?1:2});S(P,[[0,-72],[sd*10,-98],[sd*30,-102]],4,'#7a6a58',{br:3})}
 for(let i=0;i<9;i++){const x=-54+i*13.5,y=-86-Math.sin(i/8*PI)*14;Bb(P,x,y,11,6.5,G[i%3],i%4)}
 for(let i=0;i<26;i++){const x=-56+H(i)*112,y=-88-Math.sin((x+56)/112*PI)*14+(H(i*5)-.5)*8;L(P,x,y,8,3,-.4+(H(i*3)-.5)*1.6+s,G[i%3],i%4)}
 for(let i=0;i<15;i++){const x=-52+i*7.4,y=-82-Math.sin((x+56)/112*PI)*10+6,len=20+H(i*3)*26,br=i%4,sx=Math.sin(t*1.6+i)*2.2;S(P,[[x,y-4],[x+sx*.5,y+len*.5]],1,'#6a8a4a',{br});for(let j=0;j<9;j++){const f=j/9;Bb(P,x+sx*f,y+f*len,3*(1-f*.55),2.5,j%2?'#9a7ad8':'#b89ae8',br)}}return P},
/* Camellia: glossy evergreen shrub-tree with big red flowers and gold centres */
tsubaki(t,w,a){const P=[],s=sw(t,1.2,.035);roots(P,t,w,10,'#5a4a3a',5);S(P,[[0,-4],[0,-52]],5,'#6a5a4a',{keep:1});for(const [bx,by] of[[-14,-60],[13,-62],[0,-72]])S(P,[[0,-44],[bx,by]],2.2,'#6a5a4a',{keep:1});
 for(let i=0;i<34;i++){const an=H(i)*PI*2,r=4+H(i*3)*20;L(P,Math.cos(an)*r*1.05,-50+Math.sin(an)*r*.95,9,4.4,an+s,['#1a5a2a','#236a32','#155024'][i%3],i%4)}
 for(const [x,y,br] of[[-12,-58,0],[10,-62,1],[0,-42,2],[14,-44,3],[-8,-36,1],[4,-70,2]]){F(P,x,y,5,'#d0202a','#f2d24a',br)}return P},
};
/* Sakura cherry (Prunus serrulata): a broad, graceful tree. v0 spring
   blossom with fresh leaves, v1 full bloom with no leaves showing and
   drifting petals, v2 dark red cherries among summer leaves. */
function sakura(t,w,a,v=0){const P=[],s=sw(t,.9,.03);roots(P,t,w,18,'#4a3438',10);
 S(P,[[0,0],[-6,-40],[4,-72]],16,'#4a3a3e',{keep:1});
 for(let i=0;i<5;i++)S(P,[[-5+i*2.6,-6],[-5+i*3,-60]],.9,'#5a4a4e',{keep:1});
 for(const [x0,y0,x1,y1,br] of[[2,-60,-58,-96,1],[4,-66,62,-100,2],[2,-72,-26,-128,3],[4,-72,28,-132,0],[-20,-80,-70,-80,1],[24,-84,74,-82,2]])S(P,[[x0,y0],[(x0+x1)/2,(y0+y1)/2-10],[x1,y1]],6,'#4a3a3e',{br});
 const cl=[[-58,-100,1],[62,-104,2],[-26,-130,3],[28,-134,0],[-70,-84,1],[74,-86,2],[0,-118,3],[-40,-116,0],[42,-118,1],[0,-100,2]];
 for(const [x,y,br] of cl){const R=v===2?18:20;
  if(v===2){Bb(P,x,y,R,R*.72,'#2e7a3a',br);for(let j=0;j<10;j++)L(P,x+(H(j+x)-.5)*R*1.6,y+(H(j*3+y)-.5)*R,9,3.6,H(j+y)*PI*2+s,G[j%3],br);for(let j=0;j<5;j++){const cx=x+(H(j*7+x)-.5)*R*1.3,cy=y+R*.3+H(j+x)*6;S(P,[[cx,cy-6],[cx,cy]],.6,'#4a6a2a',{br});Bb(P,cx,cy+1.6,2.2,2.2,j%2?'#a8101e':'#c8182a',br)}}
  else{Bb(P,x,y,R,R*.72,v===1?'#f6b0c4':'#f8c8d4',br);if(v===0)for(let j=0;j<4;j++)L(P,x+(H(j+x)-.5)*R*1.4,y+R*.3,7,3,H(j)*PI*2+s,'#7ab05a',br);
   for(let j=0;j<(v===1?11:7);j++)blossom(P,x+(H(j+x)-.5)*R*1.7,y+(H(j*3+y)-.5)*R*1.2,v===1?4.4:3.6,br)}}
 if(v===1)for(let j=0;j<10;j++){const ph=(t*.25+H(j))%1;Bb(P,-70+H(j+2)*140-ph*30,-90+ph*90,1.6,1,j%2?'#f8b8cc':'#fce4ec',j%4)}
 if(v===2)for(const [x,y,br] of[[-40,-132,3],[48,-128,0]]){Bb(P,x,y,4,2.6,'#5a4a3a',br);L(P,x,y,7,2.4,-2.7+Math.sin(t*14)*.5,'#4a3a2a',br);L(P,x,y,7,2.4,-.4-Math.sin(t*14)*.5,'#4a3a2a',br)}
 return P}
return{PL,sakura}})();

