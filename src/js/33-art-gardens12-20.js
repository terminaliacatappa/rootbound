/*§§ =========================================================================
   33. Art: Gardens 12 to 20 plants, first version    (src/js/33-art-gardens12-20.js)
   One IIFE per garden (G12ART..G20ART), each returning PL = {plant key:
   piece builder}. The Garden 15 to 20 plants are redrawn in the second
   version further down, which replaces them in DRAW.
   ========================================================================= §§*/
const G12ART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+11.3)*43758.5453;return v-Math.floor(v)};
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

/* Garden 12: Fire Country (Australian bush) */
const PL={
/* Kangaroo paw: strap leaves and tall furry stalks ending in red-green claw flowers */
kangaroopaw(t,w,a){const P=[],s=sw(t,1.3,.05);roots(P,t,w,10,'#5a4a30',4);
 blades(P,0,7,34,30,'#3f8a3c','#4a9a44',s,null);
 for(const [x,h,b] of[[-8,56,0],[2,70,1],[10,52,2]]){const tx=x+s*10,ty=-h;S(P,[[x*.4,-6],[x+s*5,-h*.55],[tx,ty]],2.2,'#7a3a2a',{br:b,keep:0});
  for(let k=0;k<5;k++){const an=-PI/2+(k-2)*.5+s*.3,ex=tx+Math.cos(an)*13,ey=ty+Math.sin(an)*13+4;S(P,[[tx,ty+2],[ex,ey]],3.6,'#d8302a',{br:b});L(P,ex,ey,9,3.2,an+.5,'#4aa04a',b);Bb(P,ex,ey,2.6,2.2,'#e84a30',b)}
  Bb(P,tx,ty+2,3.4,3.4,'#8a2a22',b)}return P},
/* Flannel flower: silvery grey-green stems, white fuzzy star daisies with green-dipped tips */
flannel(t,w,a){const P=[],s=sw(t,1.2,.05);roots(P,t,w,10,'#6a6a58',4);
 for(const [x,h,b] of[[-12,36,0],[0,52,1],[12,40,2]]){const tx=x+s*8,ty=-h;S(P,[[x*.5,-4],[x+s*3,-h*.5],[tx,ty]],2,'#9ab0a0',{br:b});
  for(let j=1;j<4;j++)for(const d of[-1,1])L(P,x*.5+(tx-x*.5)*j/4,-h*j/4.5,13,3.4,-PI/2+d*1.1,'#a8bcb0',b);
  for(let k=0;k<8;k++){const an=k/8*TAU,px=tx+Math.cos(an)*9,py=ty+Math.sin(an)*9;L(P,tx,ty,13,4,an,'#f4f6ee',b);L(P,tx+Math.cos(an)*8,ty+Math.sin(an)*8,6,3,an,'#8aae78',b)}
  Bb(P,tx,ty,4.4,4.4,'#d8e2b0',b)}
 for(let i=0;i<5;i++)L(P,-20+i*10,-4,16,4,-PI/2+(i-2)*.55,'#a0b4a4',null);return P},
/* Sturt's desert pea: low grey leaves and clusters of glossy red claw flowers with black bosses */
desertpea(t,w,a){const P=[],s=sw(t,1.1,.04);roots(P,t,w,14,'#6a5a46',3);
 for(let i=0;i<7;i++){const x=-40+i*13;L(P,x,-3,22,6,-PI/2+(i-3)*.18-.9+(i%2)*1.8,'#9ab09a',null)}
 for(const [x,y] of[[-26,-24],[0,-34],[26,-22]]){const sx=x+s*4;S(P,[[x*.6,-3],[x*.9,y*.55],[sx,y]],1.8,'#7a8a6a',{br:1});
  for(let k=0;k<5;k++){const an=-PI/2+(k-2)*.55+s*.3;L(P,sx,y,24,6.4,an,'#d8222a',1);L(P,sx,y,17,3,an,'#f04a3a',1)}
  Bb(P,sx,y,6.2,5.4,'#1a1010',1);Bb(P,sx-1,y-1.4,2.4,1.8,'#4a3a3a',1)}return P},
/* Spinifex: a dome hummock of golden needle blades, bristling thorn tank */
spinifex(t,w,a){const P=[],s=sw(t,1.4,.035);roots(P,t,w,16,'#7a6a40',4);
 Bb(P,0,-14,34,18,'#8a8a44',null);
 for(let i=0;i<44;i++){const an=-PI+i/43*PI,r=28+H(i)*10,ex=Math.cos(an)*r+s*10*Math.max(0,-Math.sin(an)),ey=-6+Math.sin(an)*(r*.78);S(P,[[Math.cos(an)*6,-8],[Math.cos(an)*r*.6,-6+Math.sin(an)*r*.5],[ex,ey]],1.2,i%3?'#b8b058':i%2?'#d0c470':'#8a9a48',{br:i%5,keep:0})}
 for(let i=0;i<4;i++){const x=-20+i*13;S(P,[[x*.5,-24],[x+s*6,-60-H(i)*14]],1.4,'#c8b860',{br:6});Bb(P,x+s*6,-62-H(i)*14,1.8,5,'#d8c870',6)}return P},
/* Bottlebrush: bushy shrub, narrow leaves, red cylindrical brush flowers on tips */
bottlebrush(t,w,a){const P=[],s=sw(t,1,.04);roots(P,t,w,12,'#5a4a32',5);
 S(P,[[0,-4],[s*3,-30],[s*6,-50]],5,'#6a4a38',{keep:1});S(P,[[-2,-24],[-18+s*6,-52]],3,'#6a4a38',{br:0});S(P,[[2,-24],[20+s*6,-54]],3,'#6a4a38',{br:1});
 [[-18,-62,18],[20,-64,18],[2,-76,22],[-4,-50,16],[10,-48,14]].forEach(([x,y,r],i)=>Bb(P,x+s*8,y,r,r*.75,i%2?'#3a7a3c':'#46884a',i%3));
 for(let i=0;i<9;i++){const x=-30+i*7.6+s*8,y=-60-Math.sin(i*1.3)*16-(i%2)*6;S(P,[[x,y+2],[x+1,y-8]],4.4,'#d8222a',{br:i%3});for(let k=0;k<5;k++)S(P,[[x,y-2+k*-1.5],[x+(k%2?-4:4),y-2-k*1.5-1]],.8,'#f04a3a',{br:i%3});Bb(P,x+1,y-9,2,2,'#8a1a1a',i%3)}return P},
/* Emu bush: grey-green wiry shrub with tubular orange-red bells */
emubush(t,w,a){const P=[],s=sw(t,1.2,.05);roots(P,t,w,12,'#6a5a46',4);
 for(let i=0;i<7;i++){const x=-18+i*6,top=-34-H(i)*20;S(P,[[x*.3,-3],[x*.8+s*4,top*.5],[x+s*9,top]],1.8,'#7a8a6a',{br:i%3});for(let j=1;j<5;j++)L(P,x*.5+(x+s*9-x*.5)*j/5,top*j/5,10,3,-PI/2+(j%2?1:-1)*1.0,'#8aa488',i%3)}
 for(let i=0;i<9;i++){const x=-24+i*6+s*8,y=-30-H(i*3)*30;S(P,[[x,y],[x+(i%2?4:-4),y+7]],2.6,'#e0702a',{br:i%3});Bb(P,x+(i%2?4:-4),y+8,2.2,1.8,'#f0a040',i%3)}return P},
/* Golden wattle: feathery grey-green crown smothered in yellow pompoms */
wattle(t,w,a){const P=[],s=sw(t,1,.03);
 for(const d of[-1,1])S(P,[[d*2,-14],[d*8,-4],[d*12,0]],4,'#5a4636',{keep:1});
 trunk(P,10,[[0,-4],[s*3,-50],[s*6,-100]],'#6a5240','#8a6e56');bark(P,-3,-10,-90,13,'#4a3828',1.2,3);
 S(P,[[s*4,-80],[-26+s*6,-112]],4,'#6a5240',{br:5});S(P,[[s*5,-84],[28+s*6,-116]],4,'#6a5240',{br:5});
 crown(P,[[-34,-118,22],[34,-122,22],[0,-140,28],[-16,-104,20],[18,-106,20],[0,-118,24],[-48,-106,14],[48,-110,14]],['#7a9a7a','#6a8c70','#86a684'],s,1);
 for(let i=0;i<26;i++){const an=H(i*3.7)*TAU,r=H(i*5.1)*50,x=Math.cos(an)*r+s*10,y=-122+Math.sin(an)*r*.55;Bb(P,x,y,4,4,i%2?'#f6d640':'#ffe25a',1+i%3)}return P},
/* Mallee eucalypt: swollen lignotuber with several leaning red-brown trunks and sickle blue-green leaves */
mallee(t,w,a){const P=[],s=sw(t,.9,.03);
 Bb(P,0,-8,28,14,'#6a4430',null);Bb(P,-4,-10,18,8,'#8a5a40',null);
 for(const [x,y,r] of[[-30,-150,26],[26,-148,26],[0,-176,30],[-8,-140,24]])Bb(P,x+s*8,y,r,r*.6,'#6a9a88',null);
 for(const [x,lean,h,b] of[[-14,-.35,150,1],[0,.05,172,2],[14,.4,146,3]]){const tx=x+lean*h*.5+s*8,ty=-h;S(P,[[x,-12],[x+lean*h*.2,-h*.5],[tx,ty]],8,'#a47a5a',{keep:1});S(P,[[x-2,-14],[x+lean*h*.2-1,-h*.5],[tx-1,ty]],2.4,'#d8c6a0',{keep:1});
  for(let k=0;k<8;k++){const an=-PI/2+(k-3.5)*.52,len=34+H(k+b)*10;S(P,[[tx,ty+4],[tx+Math.cos(an)*len,ty+Math.sin(an)*len*.7+6]],2.2,'#7a5a40',{br:b});
   for(let j=1;j<4;j++){const f=j/4;L(P,tx+Math.cos(an)*len*f,ty+4+Math.sin(an)*len*.7*f+6*f,13,3.4,an+PI/2-.5*(j%2?1:-1)+.8,j%2?'#5a8a78':'#6a9a88',b)}}}
 for(const [x,y] of[[-10,-168],[12,-186],[4,-150]])for(let k=0;k<7;k++){const an=k/7*TAU;L(P,x+s*8,y,8,2,an,'#f4f0d8',2)}return P},
/* Illawarra flame tree: leafless crown buried in scarlet bell flowers, smooth green-grey trunk */
flametree(t,w,a){const P=[],s=sw(t,.8,.025);
 for(const d of[-1,1])S(P,[[d*3,-30],[d*10,-6],[d*14,0]],6,'#7a7a5a',{keep:1});
 trunk(P,15,[[0,-4],[s*3,-70],[s*8,-130]],'#8a8a64','#a8a880');
 S(P,[[s*5,-100],[-34+s*8,-146]],5,'#7a7a5a',{br:5});S(P,[[s*6,-106],[38+s*8,-150]],5,'#7a7a5a',{br:5});S(P,[[s*7,-120],[s*10,-170]],5,'#7a7a5a',{br:5});
 for(let i=0;i<46;i++){const an=H(i*2.3)*TAU,r=H(i*4.1)*58,x=Math.cos(an)*r+s*10,y=-150+Math.sin(an)*r*.7-Math.abs(Math.cos(an))*6;Bb(P,x,y,5,4.4,i%3?'#e0281e':'#f04a2a',1+i%3);if(i%3==0)Bb(P,x+1.5,y+4,2,2,'#f08a3a',1+i%3)}
 for(let i=0;i<5;i++)L(P,-20+i*10+s*8,-168+Math.abs(i-2)*5,10,3,-PI/2+(i-2)*.5,'#4a8a3a',2);return P},
/* Banksia: gnarled trunk, dark serrated leaves, candle-like cones. v:0 green cones, 1 gold bloom with birds, 2 after fire */
banksia(t,w,a,o){const v=(o&&o.v)|0,P=[],s=sw(t,.9,.03);
 const bk=v===2?'#2a2420':'#5a4a3c',bk2=v===2?'#3a322c':'#7a6450';
 for(const d of[-1,1])S(P,[[d*4,-26],[d*13,-6],[d*20,0]],6,bk,{keep:1});
 S(P,[[0,-4],[8+s*3,-64],[s*8,-128]],17,bk,{keep:1});S(P,[[-3,-6],[5,-60],[-4,-120]],4,bk2,{keep:1});
 for(let y=-16;y>-110;y-=11)S(P,[[-6+(-y*.07),y],[-1+(-y*.07),y-5]],1.2,v===2?'#1a1614':'#3a2e24',{keep:1});
 const brs=[[-40,-140,0],[42,-146,1],[-14,-160,2],[20,-166,3]];
 brs.forEach(([x,y,b])=>{S(P,[[s*6,-110],[x*.6+s*8,y*.8],[x+s*10,y]],5,bk,{br:5+b});const lf=v===2?'#6a8a40':'#2c5a34',lf2=v===2?'#d8602a':'#3a7040';
  for(let k=0;k<8;k++){const an=k/8*TAU;L(P,x+s*10,y,22,5.4,an,k%2?lf:lf2,5+b);L(P,x+s*10+Math.cos(an)*6,y+Math.sin(an)*6,7,3,an,'#1a3a24',5+b)}
  const ck=v===0?['#9aa850','#b0be60']:v===1?['#f0c828','#ffdc3a']:['#2a2220','#4a3a30'];
  S(P,[[x+s*10,y],[x+s*10,y-22]],11,ck[0],{br:5+b});S(P,[[x+s*10-2,y-2],[x+s*10-2,y-20]],3,ck[1],{br:5+b});
  for(let q=0;q<5;q++)Bb(P,x+s*10+(q%2?-3:3),y-4-q*4.4,1.4,1.4,v===2?'#d8602a':v===1?'#fff0a0':'#7a8a3a',5+b)});
 if(v===1)for(const [x,y,an] of[[-52,-120],[56,-130]])for(const d of[-1,1])L(P,x+s*8,y+Math.sin(t*6+x)*2,10,3.4,(d>0?-.4:PI+.4)+Math.sin(t*9)*.4,'#2a8a3a',2);
 if(v===2)for(let i=0;i<8;i++){const ph=(t*.4+i/8)%1,x=-40+i*11+Math.sin(i*5)*6;Bb(P,x+s*6,-110-ph*60,1.4,1.4,'#f08a2a',null);L(P,-24+i*6+s*6,-128+H(i)*8,9,3,-PI/2+(i-3.5)*.4,'#e8502a',3)}
 return P}
};
PL.banksiaB=(t,w,a)=>PL.banksia(t,w,a,{v:1});PL.banksiaF=(t,w,a)=>PL.banksia(t,w,a,{v:2});

return{PL}})();
const G13ART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+11.3)*43758.5453;return v-Math.floor(v)};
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

/* Garden 13: Sunken Coast */
const PL={
/* Eelgrass: long ribbon blades waving, pale seed spathes */
eelgrass(t,w,a){const P=[],s=sw(t,1.6,.09);roots(P,t,w,12,'#6a5a44',4);
 for(let i=0;i<12;i++){const x=-16+i*3,h=44+H(i)*30,wv=Math.sin(t*1.8+i*.7)*7;S(P,[[x*.5,0],[x+wv*.5+s*10,-h*.5],[x*1.3+wv+s*20,-h]],2.4,i%3?'#3f9a58':i%2?'#58b06a':'#2f8a50',{br:i%4})}
 for(const x of[-10,8])S(P,[[x,-2],[x+3+s*8,-26]],1.2,'#d8e6c0',{br:5});return P},
/* Glasswort / samphire: jointed succulent stems, green going red at the tips */
glasswort(t,w,a){const P=[],s=sw(t,1.1,.04);roots(P,t,w,11,'#6a5a46',4);
 for(let i=0;i<5;i++){const x=-16+i*8,h=40+H(i)*18;S(P,[[x*.5,-3],[x+s*6,-h]],3.6,'#6aa84a',{br:i%3});for(let j=1;j<5;j++){const y=-h*j/5.2;S(P,[[x+s*6*j/5-3,y],[x+s*6*j/5+3,y]],.9,'#4a8a3a',{br:i%3,keep:1});for(const d of[-1,1])S(P,[[x*.6+d*1+s*5*j/5,y],[x*.6+d*(10-j)+s*5*j/5,y-6]],2.6,j>3?'#d85a3a':'#78b050',{br:i%3})}Bb(P,x+s*6,-h-2,2.4,3.2,'#d8402a',i%3)}return P},
/* Sea lavender: leathery rosette with branching sprays of tiny lilac flowers */
sealavender(t,w,a){const P=[],s=sw(t,1.2,.05);roots(P,t,w,10,'#6a5a44',4);
 for(let i=0;i<7;i++)L(P,0,-3,26,8,-PI+.2+i*PI/6.6*(.97),'#4a8a5a',null);
 for(const [x,h,b] of[[-8,52,0],[2,64,1],[10,48,2]]){const tx=x+s*10;S(P,[[x*.4,-8],[x+s*4,-h*.6],[tx,-h]],1.8,'#7a8a6a',{br:b});
  for(let k=0;k<4;k++){const y=-h+6+k*7,bx=x+s*9-k*0;for(const d of[-1,1]){S(P,[[bx,y],[bx+d*10,y-6]],1.2,'#7a8a6a',{br:b});for(let q=0;q<3;q++)Bb(P,bx+d*(5+q*2.6),y-3-q*1.4,2.4,2.2,q%2?'#b090e0':'#9a78d0',b)}}}return P},
/* Beach morning glory: creeping vine, bilobed round leaves, pink-purple funnels */
beachglory(t,w,a){const P=[],s=sw(t,1.1,.04);roots(P,t,w,16,'#7a6a4a',3);
 S(P,[[-38,-2],[-10,-10+s*2],[16,-6],[40,-3]],2,'#6a8a4a',{keep:1});
 for(let i=0;i<7;i++){const x=-36+i*12,y=-6-Math.sin(i*1.3)*5;S(P,[[x,y],[x+(i%2?4:-4),y-14-H(i)*8]],1.4,'#6a8a4a',{br:i%3});const lx=x+(i%2?4:-4),ly=y-16-H(i)*8;for(const d of[-1,1])L(P,lx,ly,10,7.6,(d>0?-.1:PI+.1)+(d>0?-.3:.3),'#3f8a44',i%3)}
 for(const [x,y] of[[-22,-26],[2,-34],[26,-24]]){S(P,[[x*.8,-5],[x,y+4]],1.4,'#6a8a4a',{br:1});for(let k=0;k<5;k++)L(P,x+s*4,y,10,6,-PI/2+(k-2)*.5-.05,k%2?'#d85a9a':'#e070aa',1);Bb(P,x+s*4,y,2.4,2.4,'#f4e8f0',1)}return P},
/* Mangrove fern (Acrostichum): stiff tall fronds from a mud clump, rust-gold fertile tips */
mangfern(t,w,a){const P=[],s=sw(t,1,.035);roots(P,t,w,12,'#4a3a2a',5);
 Bb(P,0,-5,16,7,'#3a2e22',null);
 for(let i=0;i<7;i++){const an=-PI/2+(i-3)*.34,len=60+H(i)*14,ex=Math.cos(an)*len*.55+s*12,ey=Math.sin(an)*len*.9;S(P,[[0,-6],[ex*.55,ey*.55],[ex*1.2,ey+8]],2.4,'#5a7a38',{br:i%4});
  for(let j=1;j<=8;j++){const f=j/9,px=ex*1.2*f*f*1.0+ex*.55*(1-f)*f*2*0,py=(ey+8)*f;for(const d of[-1,1])L(P,ex*.55*2*f*(1-f)+ex*1.2*f*f,(ey*.55)*2*f*(1-f)+(ey+8)*f*f,12-f*3,4,an+PI/2*(d)+(d>0?-.4:.4)*1,j>6?'#b0823a':'#48883e',i%4)}}return P},
/* Sea oats: grass with nodding flat golden seed heads */
seaoats(t,w,a){const P=[],s=sw(t,1.3,.06);roots(P,t,w,12,'#8a7a50',4);
 blades(P,0,9,48,34,'#7aa04a','#8ab058',s,null);
 for(const [x,h,b] of[[-10,72,0],[0,86,1],[11,70,2]]){const tx=x+s*14,ty=-h;S(P,[[x*.4,-6],[x+s*6,-h*.6],[tx,ty]],1.6,'#b0a060',{br:b});
  for(let k=0;k<6;k++){const f=k/5;Bb(P,tx+Math.sin(t*1.5+k)*.8+f*7,ty+k*4.4-f*2,3.4,2.2,k%2?'#e0c868':'#d0b458',b)}}return P},
/* Grey mangrove (Avicennia): spreading trunk, grey-green leaves silver below, pencil roots standing round it */
avicennia(t,w,a){const P=[],s=sw(t,.9,.03);
 for(let i=0;i<16;i++){const x=-44+i*5.8+H(i)*3,h=7+H(i*3)*9;S(P,[[x,0],[x,-h]],2.2,'#4a3a2c',{keep:1})}
 for(const d of[-1,1])S(P,[[d*4,-28],[d*14,-10],[d*22,-2]],5,'#5a4838',{keep:1});
 trunk(P,13,[[0,-8],[s*4,-52],[s*8,-96]],'#6a5848','#8a7660');
 S(P,[[s*5,-80],[-34+s*8,-112]],5,'#6a5848',{br:5});S(P,[[s*6,-84],[34+s*8,-116]],5,'#6a5848',{br:5});
 crown(P,[[-40,-118,24],[40,-122,24],[0,-134,30],[-18,-100,22],[20,-102,22],[0,-114,24]],['#6a8a6c','#5a7e62','#7a9a78'],s,1);
 for(let i=0;i<14;i++){const an=H(i*2.9)*TAU,r=H(i*4)*46;L(P,Math.cos(an)*r+s*9,-118+Math.sin(an)*r*.55,8,3,an,'#c0d0c0',1+i%3)}return P},
/* Sonneratia (firefly tree): cone-roots, glossy round leaves, big white pom-pom flowers, glowing fireflies */
sonneratia(t,w,a){const P=[],s=sw(t,.9,.03);
 for(let i=0;i<11;i++){const x=-40+i*8+H(i)*3,h=10+H(i*3)*14;S(P,[[x,0],[x*.98,-h]],4.2,'#4a3a2c',{keep:1});Bb(P,x,-h,1.6,1.6,'#6a5a46',null)}
 trunk(P,12,[[0,-8],[s*3,-50],[s*7,-92]],'#5a4a3a','#7a6650');
 S(P,[[s*4,-76],[-32+s*8,-106]],5,'#5a4a3a',{br:5});S(P,[[s*5,-80],[32+s*8,-110]],5,'#5a4a3a',{br:5});
 crown(P,[[-36,-112,22],[36,-116,22],[0,-130,28],[-14,-96,20],[18,-98,20]],['#3a8a48','#46984f','#2f7a40'],s,1);
 for(const [x,y] of[[-30,-120],[8,-142],[34,-124],[-8,-110]]){for(let k=0;k<9;k++){const an=k/9*TAU;S(P,[[x+s*9,y],[x+s*9+Math.cos(an)*9,y+Math.sin(an)*9]],.8,'#f8e8f0',{br:2})}Bb(P,x+s*9,y,3,3,'#e8b0c8',2)}
 for(let i=0;i<9;i++){const ph=t*.6+i*.7,x=Math.cos(ph*1.1+i)*50+s*8,y=-110+Math.sin(ph*1.7+i*2)*34,gl=.5+.5*Math.sin(t*3+i*1.9);Bb(P,x,y,2.4+gl*2.4,2.4+gl*2.4,gl>.5?'#d8f070':'#7aa850',null);Bb(P,x,y,1.5,1.5,'#f6ffa0',null)}return P},
/* She-oak (Casuarina): tall, drooping needle branches that sigh in the wind, small woody cones */
sheoak(t,w,a){const P=[],s=sw(t,1.1,.04);
 for(const d of[-1,1])S(P,[[d*3,-30],[d*10,-8],[d*14,0]],5,'#5a4636',{keep:1});
 trunk(P,11,[[0,-4],[s*2,-90],[s*5,-178]],'#6a5240','#8a6e58');bark(P,-3,-12,-170,15,'#4a3828',1.2,3);
 for(let i=0;i<9;i++){const y=-70-i*13,d=i%2?1:-1,len=34+H(i)*18,bx=s*(2+i*.4),ex=bx+d*len+s*12;S(P,[[bx,y],[bx+d*len*.6,y-6],[ex,y+14+i*.5]],3,'#5a4636',{br:i%5});
  for(let k=0;k<12;k++){const f=k/11,px=bx+d*len*f*.75+(ex-bx)*.0,py=y-4*Math.sin(f*PI)+f*10;S(P,[[bx+d*len*(.25+f*.75)*.95+s*5*f,y-3+f*8],[bx+d*len*(.25+f*.75)*.98+Math.sin(t*1.8+k+i)*3+s*10*f,y+10+f*8+H(k+i)*14]],1,k%2?'#4a6a3c':'#5a7a46',{br:i%5})}}
 for(let i=0;i<6;i++)Bb(P,-30+i*12+s*8,-100-(i%3)*18,2.6,3,'#7a5a3a',1);return P},
/* Neptune grass (Posidonia): a meadow of long banded ribbons over a thick fibre mat. v1 sea-olive fruit, v2 fibre balls and flowers */
neptune(t,w,a,o){const v=(o&&o.v)|0,P=[],s=sw(t,1.4,.08);
 Bb(P,0,-6,52,9,'#6a5238',null);Bb(P,-6,-8,40,5,'#8a6a46',null);for(let i=0;i<14;i++)S(P,[[-48+i*7,-3],[-46+i*7,-12]],1.6,'#4a3624',{keep:1});
 for(let i=0;i<24;i++){const x=-48+i*4.1,h=74+H(i)*70,wv=Math.sin(t*1.5+i*.55)*10;S(P,[[x,-6],[x+wv*.5+s*h*.2,-h*.5],[x+wv+s*h*.4,-h]],3.4,i%3?'#2f8a52':i%2?'#4aa060':'#1f7048',{br:i%5});S(P,[[x,-6],[x+wv*.5+s*h*.2,-h*.5],[x+wv+s*h*.4,-h]],1,'#8ad49a',{br:i%5})}
 if(v===1)for(let i=0;i<7;i++){const x=-38+i*12,y=-30-H(i)*50+Math.sin(t*1.2+i)*3;Bb(P,x+s*10,y,4.4,3.4,'#7aa63a',null);Bb(P,x+s*10-1,y-1,1.6,1.2,'#c8e07a',null)}
 if(v===2){for(let i=0;i<5;i++){const x=-34+i*17,y=-10;Bb(P,x,y-4,6,6,'#8a6a42',null);Bb(P,x-1,y-6,3,2.4,'#a8865a',null)}for(let i=0;i<6;i++){const x=-40+i*14,h=88+H(i)*20;S(P,[[x,-6],[x+s*12,-h]],1.4,'#2f8a52',{br:7});for(let k=0;k<4;k++)Bb(P,x+s*12+(k%2?2:-2),-h+k*3.6,1.6,1.8,'#d8e8a0',7)}}
 for(let i=0;i<4;i++){const ph=(t*.5+i/4)%1;Bb(P,-30+i*20+Math.sin(ph*6)*4,-20-ph*100,1.6,1.6,'#e8f6f6',null)}return P}
};
PL.neptuneB=(t,w,a)=>PL.neptune(t,w,a,{v:1});PL.neptuneF=(t,w,a)=>PL.neptune(t,w,a,{v:2});

return{PL}})();
const G14ART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+11.3)*43758.5453;return v-Math.floor(v)};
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

/* Garden 14: Redwood Giants (Pacific Northwest) */
const PL={
/* Sword fern: big arching fronds in a vase, each a row of narrow leaflets */
swordfern(t,w,a){const P=[],s=sw(t,1.1,.04);roots(P,t,w,12,'#4a3a2a',4);
 for(let i=0;i<8;i++){const an=-PI/2+(i-3.5)*.4,len=56+H(i)*12,ex=Math.cos(an)*len+s*10,ey=Math.sin(an)*len*.9+16;S(P,[[0,-3],[ex*.5,ey*.45-6],[ex,ey]],2,'#3a6a34',{br:i%4});
  for(let j=1;j<=9;j++){const f=j/10,px=ex*f,py=(ey*.45-6)*2*f*(1-f)+ey*f*f-3*(1-f)*(1-f)*0;for(const d of[-1,1])L(P,ex*f,-3*(1-f)*(1-f)+(ey*.45-6)*2*f*(1-f)+ey*f*f,10-f*4,2.8,an+d*1.25+PI*(d>0?0:0)+(d>0?.1:-.1)+(1-f)*0,j%2?'#3f7a38':'#4a8a40',i%4)}}return P},
/* Redwood sorrel: clover-like leaves of three heart leaflets, small pink flowers */
redsorrel(t,w,a){const P=[],s=sw(t,1.4,.06);roots(P,t,w,10,'#5a4030',3);
 for(let i=0;i<9;i++){const x=-24+i*6,h=22+H(i)*18,tx=x+s*6;S(P,[[x*.5,-2],[tx,-h]],1.3,'#6a8a4a',{br:i%3});for(let k=0;k<3;k++)L(P,tx,-h,12,8.4,-PI/2+(k-1)*1.15+s*.2,i%2?'#4a9a48':'#3a8a40',i%3)}
 for(const [x,h] of[[-14,46],[10,52]]){S(P,[[x*.5,-2],[x+s*5,-h]],1,'#8a7a5a',{br:5});Fl(P,x+s*5,-h-2,4.6,'#f4d0e0','#f0e8a0',5)}return P},
/* Trillium: three broad leaves in a whorl with one three-petalled white flower */
trillium(t,w,a){const P=[],s=sw(t,1.1,.04);roots(P,t,w,8,'#4a3828',3);
 S(P,[[0,-2],[s*3,-30],[s*5,-46]],2.4,'#5a8a4a',{keep:1});const cx=s*5,cy=-46;
 for(let k=0;k<3;k++){const an=-PI/2+(k-1)*2.2+(k===1?0:0);L(P,cx,cy,30,17,an+(k===1?PI/2*0:0)+(k-1)*.0,k===1?'#3f8a40':'#4a9a48',k)}
 for(let k=0;k<3;k++){const an=-PI/2+(k-1)*2.1;L(P,cx,cy,18,9,an+(k-1)*0,'#2f7a3a',k)}
 for(let k=0;k<3;k++){const an=-PI/2+(k-1)*.9;L(P,cx,cy-2,20,8.4,an,'#f8f4ee',5);L(P,cx,cy-2,13,4,an,'#fff',5)}Bb(P,cx,cy-2,2.6,2.6,'#e8d060',5);return P},
/* Salal: dense glossy leathery leaves on arching stems with pink-white urn flowers and dark berries */
salal(t,w,a){const P=[],s=sw(t,1,.04);roots(P,t,w,14,'#5a4030',4);
 for(let i=0;i<6;i++){const x=-26+i*10.4,h=44+H(i)*18,tx=x*1.1+s*8;S(P,[[x*.4,-2],[x+s*3,-h*.55],[tx,-h]],2,'#6a4a38',{br:i%3});
  for(let j=1;j<6;j++){const f=j/6,px=x*.4+(tx-x*.4)*f,py=-h*f;for(const d of[-1,1])L(P,px,py,13,8,-PI/2+d*1.0+(j%2?.2:-.2),j%2?'#2f6a3a':'#3a7a42',i%3)}}
 for(let i=0;i<6;i++){const x=-22+i*9+s*6,y=-30-H(i*3)*34;S(P,[[x,y],[x+4,y+8]],1,'#8a5a5a',{br:5});Bb(P,x+4,y+9,2.4,2.8,i%2?'#f0d8e0':'#2a1a3a',5)}return P},
/* Huckleberry: delicate bush of small oval leaves, red-orange berries */
huckleberry(t,w,a){const P=[],s=sw(t,1.2,.05);roots(P,t,w,12,'#5a4030',4);
 for(let i=0;i<7;i++){const x=-22+i*7.4,h=40+H(i)*26;S(P,[[x*.4,-3],[x*1.1+s*4,-h*.55],[x*1.2+s*9,-h]],1.6,'#7a4a38',{br:i%3});
  for(let j=1;j<6;j++){const f=j/6;for(const d of[-1,1])L(P,x*.4+(x*1.2+s*9-x*.4)*f,-h*f,9,4.6,-PI/2+d*1.2+(j%2?.3:-.3),j%2?'#58a048':'#4a9040',i%3)}}
 for(let i=0;i<12;i++)Bb(P,-24+(i%6)*9+s*6+H(i)*3,-22-Math.floor(i/6)*16-H(i*2)*18,2.4,2.4,i%3?'#e8302a':'#f06a2a',1+i%2);return P},
/* Skunk cabbage: huge paddle leaves and a bright yellow hood spathe */
skunkcabbage(t,w,a){const P=[],s=sw(t,1,.03);roots(P,t,w,12,'#4a4a2a',4);
 for(let i=0;i<5;i++){const an=-PI/2+(i-2)*.62+s*.2;L(P,0,-3,64+H(i)*8,26,an,i%2?'#3f9a48':'#4aa850',i%3);L(P,0,-3,50,8,an,'#6ab870',i%3)}
 S(P,[[0,-4],[s*3,-30]],7,'#d8c840',{br:5});L(P,s*2,-8,42,16,-PI/2+s*.2,'#f8d838',5);L(P,s*2,-8,34,8,-PI/2+s*.2,'#ffe85a',5);S(P,[[s*2,-14],[s*3,-36]],5,'#d8d070',{br:5});return P},
/* Douglas fir: tall conifer with a ragged cone crown, corky ridged bark, hanging cones with 3-pointed bracts */
douglasfir(t,w,a){const P=[],s=sw(t,.8,.02);
 for(const d of[-1,1])S(P,[[d*3,-26],[d*10,-6],[d*14,0]],6,'#5a4030',{keep:1});
 trunk(P,15,[[0,-4],[s*3,-100],[s*8,-210]],'#6a4a36','#8a6850');bark(P,-4,-10,-200,12,'#3a281c',1.4,3);
 for(let i=0;i<9;i++){const y=-60-i*17,wd=46-i*4.6,d=i%2?1:-1;S(P,[[s*(2+i*.4),y],[d*wd*.55+s*8,y+6],[d*wd+s*(6+i)*1.2,y+14]],3,'#5a4030',{br:i%5});
  Bb(P,d*wd*.6+s*8,y+8,wd*.5,7,i%2?'#2a5a3a':'#2f6642',i%5);Bb(P,-d*wd*.4+s*8,y+6,wd*.45,6.4,i%2?'#346e46':'#2a5a3a',i%5)}
 Bb(P,s*9,-222,12,12,'#2f6642',null);Bb(P,s*8,-232,7,9,'#346e46',null);
 for(let i=0;i<5;i++)Bb(P,-30+i*14+s*7,-70-(i%3)*34,2.8,4.6,'#8a6a44',6);return P},
/* Western hemlock: drooping leader, feathery sprays that nod, tiny cones */
hemlock(t,w,a){const P=[],s=sw(t,1,.03);
 for(const d of[-1,1])S(P,[[d*3,-22],[d*9,-6],[d*12,0]],5,'#5a4a3a',{keep:1});
 trunk(P,12,[[0,-4],[s*2,-84],[s*6,-176]],'#6a5848','#86705c');bark(P,-3,-10,-170,13,'#4a3a2c',1.2,3);
 for(let i=0;i<10;i++){const y=-46-i*13.6,wd=38-i*3.2,d=i%2?1:-1;S(P,[[s*(2+i*.3),y],[d*wd*.6+s*7,y-2],[d*wd+s*(6+i*.5)*1.2,y+12]],2.6,'#5a4a3a',{br:i%5});
  for(let k=0;k<7;k++){const f=k/6;Bb(P,d*wd*(.3+f*.7)+s*(5+i*.3)*1.1,y-1+f*12+Math.sin(t*1.5+k+i)*1.2,6.4-f,3.6,k%2?'#3a7a48':'#2f6a3e',i%5)}}
 S(P,[[s*6,-170],[s*14,-188]],1.8,'#3a7a48',{keep:1});Bb(P,s*14,-188,3,5,'#3f8a4c',null);return P},
/* Bigleaf maple: broad spreading crown, hand-sized lobed leaves, trunk furred with moss and licorice fern */
bigleafmaple(t,w,a){const P=[],s=sw(t,.9,.03);
 for(const d of[-1,1])S(P,[[d*4,-28],[d*14,-8],[d*20,0]],7,'#5a4a3a',{keep:1});
 trunk(P,17,[[0,-4],[s*3,-54],[-4+s*6,-98]],'#6a5a48','#80705a');
 for(let i=0;i<7;i++)Bb(P,-8+H(i)*14,-20-i*11,6+H(i*2)*4,4,'#5a9a3a',null);
 for(const [x,y,b] of[[-44,-130,5],[46,-134,6],[0,-150,7]])S(P,[[-4+s*4,-96],[x*.5+s*6,y*.82],[x+s*8,y]],6,'#6a5a48',{br:b});
 crown(P,[[-52,-136,26],[52,-140,26],[0,-160,34],[-26,-118,26],[28,-120,26],[0,-134,28],[-70,-124,16],[70,-128,16]],['#5aa040','#4a9038','#6ab048'],s,1);
 for(let i=0;i<14;i++){const x=-60+i*9+s*9,y=-134-H(i*2)*34+(i%2)*10;L(P,x,y,11,9,PI/2+.6*(i%2?1:-1),i%2?'#7ab84a':'#5a9a3a',1+i%3)}
 for(let i=0;i<5;i++)S(P,[[-60+i*30,-140],[-60+i*30+s*4,-110]],.8,'#8aa05a',{br:8});return P},
/* Giant sequoia: huge fluted reddish trunk, thick bark, a compact round crown high up. v1 cones and birds, v2 charred with green regrowth */
sequoia(t,w,a,o){const v=(o&&o.v)|0,P=[],s=sw(t,.7,.015);
 const bk=v===2?'#3a2a22':'#a2522e',bk2=v===2?'#4a342a':'#c0683a',gr=v===2?'#5a3a26':'#7a3a20';
 for(const [d,k] of[[-1,0],[1,0],[-1,1],[1,1]])S(P,[[d*(8+k*8),-40],[d*(20+k*10),-10],[d*(30+k*10),0]],10-k*3,k?gr:bk,{keep:1});
 S(P,[[0,-4],[s*2,-140],[s*6,-250]],40,bk,{keep:1});S(P,[[-14,-8],[-14+s*2,-244]],11,bk2,{keep:1});S(P,[[12,-8],[12+s*3,-240]],8,gr,{keep:1});
 for(let y=-20;y>-240;y-=12){S(P,[[-18,y],[-8,y-7]],1.4,gr,{keep:1});S(P,[[8,y-5],[18,y-12]],1.4,gr,{keep:1})}
 if(v===2){for(let i=0;i<5;i++)S(P,[[-16+i*8,-24-i*6],[-16+i*8+(i%2?2:-2),-60-i*24]],2,'#1a1210',{keep:1});for(let i=0;i<8;i++){const y=-60-i*20,d=i%2?1:-1;S(P,[[d*18,y],[d*(30+H(i)*8),y-8]],2.2,'#7a3a20',{br:5});L(P,d*(30+H(i)*8),y-8,12,5,-PI/2+d*.6,'#7aa84a',5);L(P,d*(30+H(i)*8),y-8,10,4,-PI/2-d*.5,'#8ab858',5)}}
 const cx=s*8,cy=-258;
 [[-26,-6,26],[26,-4,26],[0,-24,32],[-14,-40,24],[16,-40,24],[0,-8,28]].forEach(([x,y,r],i)=>Bb(P,cx+x+s*6,cy+y,r,r*.74,v===2?(i%2?'#5a8a3a':'#4a7a34'):(i%2?'#2f6a3e':'#3a784a'),1+i%3));
 for(let i=0;i<8;i++){const an=i/8*TAU;L(P,cx+s*6,cy-10,24,5,an,i%2?'#3a8a4c':'#2a7040',1+i%3)}
 if(v===1){for(let i=0;i<9;i++)Bb(P,cx-30+i*7.4+s*6,cy-6+(i%3)*8,3.4,4.4,'#7a6a3a',6);for(const [x,y] of[[-44,-232],[46,-246]])for(const d of[-1,1])L(P,x+s*6,y+Math.sin(t*8)*2,10,3.4,(d>0?-.4:PI+.4)+Math.sin(t*10)*.4,'#3a6aa8',6)}
 if(v===2)for(let i=0;i<8;i++){const ph=(t*.35+i/8)%1;Bb(P,cx-36+i*10+Math.sin(i)*5,cy+14-ph*80,1.4,1.4,'#f08a2a',null)}
 return P}
};
PL.sequoiaB=(t,w,a)=>PL.sequoia(t,w,a,{v:1});PL.sequoiaF=(t,w,a)=>PL.sequoia(t,w,a,{v:2});

return{PL}})();
const G15ART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+11.3)*43758.5453;return v-Math.floor(v)};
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

/* Garden 15: High Alpine (Himalaya and Andes) */
const PL={
/* Edelweiss: woolly white star bracts around yellow florets, grey felted leaves */
edelweiss(t,w,a){const P=[],s=sw(t,1.3,.05);roots(P,t,w,10,'#6a6a5a',3);
 for(let i=0;i<6;i++)L(P,0,-3,16,4,-PI/2+(i-2.5)*.5,'#b8c4b0',null);
 for(const [x,h,b] of[[-10,34,0],[2,46,1],[12,36,2]]){const tx=x+s*6,ty=-h;S(P,[[x*.5,-4],[tx,ty]],1.6,'#aab6a4',{br:b});
  for(let k=0;k<9;k++){const an=k/9*TAU;L(P,tx,ty,13,3.6,an,'#f6f6ee',b)}for(let k=0;k<5;k++){const an=k/5*TAU+.3;L(P,tx,ty,8,3,an,'#e6ecdc',b)}for(let k=0;k<4;k++)Bb(P,tx+Math.cos(k*1.6)*2,ty+Math.sin(k*1.6)*2,2,2,'#e0d060',b)}return P},
/* Trumpet gentian: tight green rosette and a huge deep-blue upright trumpet flower */
gentian(t,w,a){const P=[],s=sw(t,1.2,.04);roots(P,t,w,10,'#5a5040',3);
 for(let i=0;i<6;i++)L(P,0,-3,17,5,-PI+.25+i*.52,'#3f8a48',null);
 const tx=s*4,ty=-44;S(P,[[0,-6],[tx,ty+6]],2.4,'#4a8a40',{br:1});
 L(P,tx,ty+6,22,12,-PI/2,'#1a3ab8',1);L(P,tx,ty+6,17,6,-PI/2,'#3a5ad8',1);for(const d of[-1,1])L(P,tx,ty+6,15,7,-PI/2+d*.55,'#2a4ac8',1);
 for(let k=0;k<5;k++)L(P,tx,ty-12,9,4,-PI/2+(k-2)*.7,'#2a4ac8',1);Bb(P,tx,ty-8,3.4,5,'#0e1a60',1);return P},
/* Saxifrage: flat cushion of silver-lime rosettes with a spray of tiny star flowers */
saxifrage(t,w,a){const P=[],s=sw(t,1.2,.04);roots(P,t,w,12,'#5a5848',3);
 Bb(P,0,-6,28,7,'#6a9a6a',null);
 for(let i=0;i<7;i++){const x=-22+i*7.4;for(let k=0;k<6;k++)L(P,x,-8,7,2.4,-PI+k*.52,k%2?'#a8c8b0':'#86b08e',null)}
 for(const [x,h,b] of[[-14,36,0],[2,46,1],[16,34,2]]){S(P,[[x*.5,-10],[x+s*5,-h*.6],[x+s*8,-h]],1.2,'#8a6a5a',{br:b});for(let k=0;k<5;k++)Fl(P,x+s*8+(k-2)*3.2,-h-Math.abs(k-2)*3,2.4,k%2?'#f8f0f4':'#f0d0e0','#d8a040',b)}return P},
/* Snow lotus (Saussurea): a nest of translucent white woolly bracts hiding a violet head */
snowlotus(t,w,a){const P=[],s=sw(t,1,.03);roots(P,t,w,10,'#5a5648',3);
 for(let i=0;i<8;i++)L(P,0,-3,20,5,-PI+.3+i*.4,'#9ab096',null);
 S(P,[[0,-4],[s*3,-30]],3,'#8aa08a',{br:1});
 for(let r=0;r<3;r++)for(let k=0;k<7;k++){const an=-PI/2+(k-3)*.5*(1+r*.1),len=30-r*7;L(P,s*3,-26+r*4,len,9-r*1.4,an,r===0?'#e8eef0':r===1?'#f6f8f8':'#ffffff',1)}
 Bb(P,s*3,-42,6,7,'#8a5ab8',1);Bb(P,s*3,-44,3.4,3.8,'#b088d8',1);return P},
/* Vegetable sheep: a tight grey-green cushion that looks like a sheep on the scree */
vegsheep(t,w,a){const P=[],s=sw(t,.8,.02);roots(P,t,w,14,'#5a5a4a',3);
 Bb(P,0,-16,34,20,'#8aa488',null);Bb(P,-6,-24,24,14,'#a0b89a',null);Bb(P,10,-14,18,12,'#7a9a7a',null);
 for(let i=0;i<30;i++){const an=-PI+i/29*PI,r=24+H(i)*8;L(P,Math.cos(an)*r*.9,-14+Math.sin(an)*r*.62,7,2,an,i%3?'#b4cab0':'#98b494',null)}
 for(const [x,y] of[[-18,-30],[2,-38],[18,-28]])ring(P,x,y,2.2,5,1.8,'#f8f8f0','#e0d060',null);return P},
/* Primula: rosette of crinkly leaves and a ball of pink-magenta flowers on a stalk */
primula(t,w,a){const P=[],s=sw(t,1.2,.05);roots(P,t,w,10,'#5a4a3a',3);
 for(let i=0;i<7;i++)L(P,0,-3,22,7.4,-PI+.2+i*.45,i%2?'#4a9a48':'#3f8a40',null);
 const tx=s*8,ty=-56;S(P,[[0,-6],[s*3,-30],[tx,ty]],2,'#7a9a4a',{br:1});
 for(let k=0;k<10;k++){const an=k/10*TAU,r=k%2?8:5;Fl(P,tx+Math.cos(an)*r,ty+Math.sin(an)*r*.8,3.6,k%2?'#d83a98':'#e868b0','#f0d848',1)}Fl(P,tx,ty,3.8,'#e050a8','#f0d848',1);return P},
/* Himalayan juniper: twisted dwarf conifer, scale foliage, blue berries, prayer flags tied on */
himjuniper(t,w,a){const P=[],s=sw(t,.8,.025);
 S(P,[[-4,-4],[-10,-30],[-4+s*3,-60]],11,'#7a5a42',{keep:1});S(P,[[6,-4],[16,-26],[26+s*3,-44]],9,'#8a6a4e',{keep:1});S(P,[[-6,-44],[-34+s*4,-72]],6,'#7a5a42',{br:5});S(P,[[14,-30],[44+s*4,-54]],6,'#7a5a42',{br:6});
 for(let y=-10;y>-56;y-=9)S(P,[[-12,y],[-7,y-3]],1,'#4a3424',{keep:1});
 crown(P,[[-34,-80,20],[-6,-82,26],[40,-62,18],[16,-60,18],[-20,-58,16],[56,-48,12]],['#2f6a4a','#3a7a54','#356e4c'],s,1,.7,8);
 for(let i=0;i<9;i++)Bb(P,-40+i*10+s*6,-76-(i%3)*8,2.2,2.2,'#4a6ac8',2);
 S(P,[[-30,-84],[40,-64]],.8,'#c8b890',{keep:1});for(let i=0;i<7;i++){const x=-28+i*10,y=-84+(x+30)*.29,sg=Math.sin(t*5+i)*2;S(P,[[x,y],[x+sg,y+10]],4.4,['#3a6ac8','#f4f0e8','#d83a2a','#4aa84a','#e8c83a','#3a6ac8','#f4f0e8'][i],{keep:1})}return P},
/* Himalayan birch: peeling white-copper bark, small round serrate leaves in golden light */
himbirch(t,w,a){const P=[],s=sw(t,1.1,.04);
 for(const d of[-1,1])S(P,[[d*2,-20],[d*7,-6],[d*10,0]],4,'#8a6a50',{keep:1});
 trunk(P,9,[[0,-4],[s*3,-70],[s*8,-134]],'#c8a888','#e8dcc8');for(let y=-14;y>-130;y-=15)S(P,[[-4,y],[3,y-3]],1.2,'#5a4838',{keep:1});for(let i=0;i<5;i++)S(P,[[3,-30-i*22],[8+i,-22-i*22]],1.6,'#a07a58',{keep:1});
 S(P,[[s*4,-100],[-26+s*8,-132]],4,'#b89878',{br:5});S(P,[[s*5,-104],[28+s*8,-136]],4,'#b89878',{br:5});
 crown(P,[[-28,-140,20],[28,-144,20],[0,-158,26],[-12,-122,18],[14,-124,18]],['#7aa83a','#9ab838','#c8c040'],s,1);
 for(let i=0;i<14;i++){const an=H(i*2.9)*TAU,r=H(i*4)*40;L(P,Math.cos(an)*r+s*9,-142+Math.sin(an)*r*.6,6,5,an,'#d8c840',1+i%3)}return P},
/* Polylepis (queñua): gnarled trunk, shaggy flaking red bark in layers, compound grey-green leaves, highest forest on Earth */
polylepis(t,w,a){const P=[],s=sw(t,.8,.025);
 for(const d of[-1,1])S(P,[[d*4,-22],[d*14,-6],[d*18,0]],7,'#8a4a30',{keep:1});
 trunk(P,16,[[0,-4],[8+s*3,-50],[-4+s*6,-96]],'#a05a38','#c07a50');for(let i=0;i<9;i++){const y=-14-i*10;S(P,[[-9,y],[-14,y-8]],1.6,'#d8a078',{keep:1});S(P,[[6,y-3],[11,y-10]],1.4,'#7a3a22',{keep:1})}
 S(P,[[s*5,-84],[-36+s*8,-120]],7,'#a05a38',{br:5});S(P,[[s*6,-90],[38+s*8,-116]],7,'#a05a38',{br:5});
 crown(P,[[-44,-126,22],[44,-122,22],[0,-142,28],[-22,-108,20],[24,-104,20]],['#6a8a68','#5a7a5c','#7a9a76'],s,1,.66);
 for(let i=0;i<12;i++){const an=H(i*2.1)*TAU,r=H(i*3)*46;L(P,Math.cos(an)*r+s*9,-124+Math.sin(an)*r*.5,9,3.2,an,'#9ab496',1+i%3)}
 for(let i=0;i<6;i++){const ph=(t*.3+i/6)%1;Bb(P,-50+i*20+Math.sin(ph*5+i)*6,-90-ph*50,1.3,1.3,'#f0f4f8',null)}return P},
/* Bristlecone pine: twisted ancient deadwood with a strip of living bark and bottlebrush tufts. v1 cones, v2 ancient glow */
bristlecone(t,w,a,o){const v=(o&&o.v)|0,P=[],s=sw(t,.7,.02);
 for(const d of[-1,1])S(P,[[d*6,-26],[d*20,-8],[d*30,0]],8,'#6a5848',{keep:1});
 S(P,[[0,-4],[-14+s*2,-60],[6+s*4,-120]],28,'#8a7662',{keep:1});S(P,[[-10,-8],[-22,-60],[-2,-116]],9,'#b8a48a',{keep:1});S(P,[[10,-8],[0,-56],[14,-110]],6,'#5a4a3c',{keep:1});
 for(let i=0;i<12;i++){const y=-12-i*10;S(P,[[-20+Math.sin(i)*3,y],[-9,y-6]],1.5,'#5a4a3c',{keep:1})}
 S(P,[[2+s*4,-100],[-40+s*8,-124],[-62+s*10,-118]],8,'#8a7662',{br:5});S(P,[[8+s*5,-110],[40+s*8,-138],[66+s*10,-150]],8,'#8a7662',{br:6});S(P,[[6+s*4,-120],[s*8,-160],[-10+s*12,-190]],7,'#a08e78',{br:7});S(P,[[-6+s*3,-80],[30+s*5,-76],[52+s*8,-90]],5,'#8a7662',{br:8});
 for(const [x,y,b] of[[-62,-118,5],[66,-150,6],[-10,-190,7],[52,-90,8],[-40,-124,5]]){for(let k=0;k<6;k++){const an=-PI/2+(k-2.5)*.5;L(P,x+s*10,y,17,3.2,an,k%2?'#2a5a3a':'#34684a',b)}}
 if(v===1)for(const [x,y] of[[-58,-112],[62,-144],[-8,-184]])for(let k=0;k<2;k++)Bb(P,x+s*10+k*7-3,y+8,3,5,'#6a3a28',9);
 if(v===2)for(let i=0;i<8;i++){const ph=(t*.3+i/8)%1,an=i/8*TAU;Bb(P,Math.cos(an+t*.4)*50,-110+Math.sin(an+t*.4)*60-ph*20,2,2,'#f0e0a0',null)}
 return P}
};
PL.bristleconeB=(t,w,a)=>PL.bristlecone(t,w,a,{v:1});PL.bristleconeF=(t,w,a)=>PL.bristlecone(t,w,a,{v:2});

return{PL}})();
const G16ART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+11.3)*43758.5453;return v-Math.floor(v)};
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

/* Garden 16: Mediterranean and Cape Fynbos */
const PL={
lavender(t,w,a){const P=[],s=sw(t,1.3,.05);roots(P,t,w,12,'#6a5a46',4);
 blades(P,0,8,34,34,'#7a9a7a','#8aa88a',s,null,1.4);
 for(let i=0;i<9;i++){const x=-24+i*6,h=48+H(i)*14,tx=x*1.05+s*10;S(P,[[x*.4,-8],[x+s*4,-h*.6],[tx,-h]],1.1,'#8aa088',{br:i%3});for(let k=0;k<6;k++)Bb(P,tx+Math.sin(k)*.6,-h+k*3.4-3,2.6,2.2,k%2?'#8a5ac8':'#a078d8',i%3)}return P},
rosemary(t,w,a){const P=[],s=sw(t,1.1,.04);roots(P,t,w,12,'#5a4a36',4);
 for(let i=0;i<8;i++){const x=-24+i*7,h=44+H(i)*22,tx=x*1.1+s*8;S(P,[[x*.4,-3],[x+s*3,-h*.55],[tx,-h]],1.8,'#7a6a4a',{br:i%3});for(let j=1;j<7;j++){const f=j/7;for(const d of[-1,1])L(P,x*.4+(tx-x*.4)*f,-h*f,11,1.8,-PI/2+d*1.15,'#3f7a4a',i%3)}for(let k=0;k<3;k++)Bb(P,tx+(k-1)*2.4,-h+k%2*3,2,2,'#7ab0e8',i%3)}return P},
cistus(t,w,a){const P=[],s=sw(t,1.2,.05);roots(P,t,w,12,'#5a4a36',4);
 for(let i=0;i<5;i++){const x=-20+i*10;S(P,[[x*.4,-3],[x*1.1+s*5,-24-H(i)*10],[x*1.2+s*8,-38-H(i)*14]],1.8,'#6a5a3a',{br:i%3})}
 for(let i=0;i<18;i++){const x=-30+i*3.4+s*6,y=-20-H(i*3)*34;L(P,x,y,12,5.6,H(i)*TAU,i%2?'#4a7a48':'#5a8a52',i%3)}
 for(const [x,y] of[[-22,-44],[2,-62],[24,-48],[-4,-40]]){Fl(P,x+s*7,y,6.6,'#f8c8dc','#e8c030',1);Bb(P,x+s*7,y,2,2,'#c02a5a',1)}return P},
restio(t,w,a){const P=[],s=sw(t,1.4,.07);roots(P,t,w,10,'#6a5a3a',4);
 for(let i=0;i<22;i++){const x=-12+i*1.1,h=44+H(i)*40,tx=x*3+s*h*.5;S(P,[[x,0],[x*1.8+s*h*.2,-h*.55],[tx,-h]],1,i%3?'#8a8a40':'#b0a458',{br:i%4})}
 for(const x of[-14,0,13]){const h=88+H(x)*10;S(P,[[x*.4,-20],[x*.6+s*20,-h]],1,'#9a8a48',{br:5});for(let k=0;k<3;k++)Bb(P,x*.6+s*20+(k-1)*2,-h+k*3,2.4,3,'#7a4a2a',5)}return P},
pelargonium(t,w,a){const P=[],s=sw(t,1.2,.05);roots(P,t,w,10,'#5a4a36',4);
 for(let i=0;i<6;i++){const x=-18+i*7,h=18+H(i)*14;S(P,[[x*.5,-3],[x+s*3,-h]],1.6,'#6a8a4a',{br:i%3});L(P,x+s*3,-h,12,10,-PI/2+.3*(i%2?1:-1),'#4a8a46',i%3);L(P,x+s*3,-h,10,8,-PI/2-.5*(i%2?1:-1),'#5a9a50',i%3)}
 for(const [x,h] of[[-10,52],[8,60],[18,48]]){S(P,[[x*.4,-14],[x+s*7,-h]],1.4,'#7a8a5a',{br:5});for(let k=0;k<5;k++){const an=k/5*TAU;Fl(P,x+s*7+Math.cos(an)*5,-h+Math.sin(an)*4,3.6,k%2?'#e8508a':'#f070a0','#fff',5)}}return P},
erica(t,w,a){const P=[],s=sw(t,1.1,.04);roots(P,t,w,12,'#5a4a36',4);
 for(let i=0;i<8;i++){const x=-22+i*6.4,h=40+H(i)*24,tx=x*1.1+s*9;S(P,[[x*.4,-3],[x+s*3,-h*.55],[tx,-h]],1.6,'#6a5a3a',{br:i%3});for(let j=1;j<8;j++){const f=j/8;for(const d of[-1,1])L(P,x*.4+(tx-x*.4)*f,-h*f,6,1.4,-PI/2+d*1.1,'#4a7a40',i%3)}
  for(let k=0;k<5;k++){const f=.45+k*.11;S(P,[[x*.4+(tx-x*.4)*f,-h*f],[x*.4+(tx-x*.4)*f+(k%2?4:-4),-h*f+8]],2.8,i%2?'#e8302a':'#f08a30',{br:i%3})}}return P},
corkoak(t,w,a){const P=[],s=sw(t,.8,.025);
 for(const d of[-1,1])S(P,[[d*4,-26],[d*14,-8],[d*20,0]],8,'#6a5648',{keep:1});
 trunk(P,22,[[0,-4],[-4+s*2,-50],[4+s*5,-92]],'#8a7260','#a89078');for(let y=-14;y>-90;y-=8){S(P,[[-14,y],[-4,y-4]],2,'#4a382a',{keep:1});S(P,[[2,y-3],[12,y-7]],2,'#5a4636',{keep:1})}Bb(P,0,-18,16,10,'#c0623a',null);Bb(P,-3,-22,9,7,'#d8784a',null);
 for(const [x,y,b] of[[-52,-122,5],[54,-126,6],[0,-144,7]])S(P,[[4+s*4,-88],[x*.5+s*6,y*.82],[x+s*8,y]],8,'#7a6252',{br:b});
 crown(P,[[-56,-130,28],[56,-134,28],[0,-152,36],[-28,-112,26],[30,-114,26],[0,-126,30]],['#3a6a40','#2f5e38','#46784a'],s,1,.62);return P},
carob(t,w,a){const P=[],s=sw(t,.9,.03);
 for(const d of[-1,1])S(P,[[d*3,-24],[d*12,-6],[d*16,0]],6,'#5a4638',{keep:1});
 trunk(P,15,[[0,-4],[s*2,-50],[s*6,-88]],'#6a5444','#86705c');
 S(P,[[s*4,-80],[-36+s*8,-116]],6,'#6a5444',{br:5});S(P,[[s*5,-84],[38+s*8,-118]],6,'#6a5444',{br:5});
 crown(P,[[-40,-122,24],[40,-126,24],[0,-142,30],[-18,-104,22],[20,-106,22],[0,-120,26]],['#2a5a34','#346a3e','#26502e'],s,1);
 for(let i=0;i<8;i++){const x=-40+i*11+s*8,y=-102+(i%3)*10;S(P,[[x,y],[x+(i%2?5:-5),y+22]],4.6,'#4a2a1a',{br:6});L(P,x+(i%2?2:-2),y+8,12,3,PI/2,'#5a3a24',6)}return P},
aleppo(t,w,a){const P=[],s=sw(t,.9,.03);
 for(const d of[-1,1])S(P,[[d*3,-20],[d*10,-6],[d*14,0]],5,'#7a5a42',{keep:1});
 trunk(P,11,[[0,-4],[-8+s*2,-60],[6+s*6,-116]],'#8a6a50','#b08a68');S(P,[[-6+s*3,-70],[-40+s*8,-96]],5,'#8a6a50',{br:5});S(P,[[-2+s*4,-96],[36+s*8,-130]],5,'#8a6a50',{br:6});
 crown(P,[[-44,-100,22],[-14,-108,22],[38,-134,22],[10,-130,24],[6+s*6,-146,22]],['#5a8a4a','#4a7a42','#68964e'],s,1,.52);
 for(let i=0;i<6;i++)Bb(P,-30+i*14+s*8,-104-(i%3)*10,2.4,3.4,'#8a5a30',2);return P},
/* Ancient olive: gnarled hollow trunk twisting in strands, silver-green leaves, olives. v1 harvest, v2 green sprouts from the stump */
olive(t,w,a,o){const v=(o&&o.v)|0,P=[],s=sw(t,.8,.025);
 for(const d of[-1,1])S(P,[[d*10,-30],[d*26,-8],[d*38,0]],12,'#6a5a4a',{keep:1});
 S(P,[[-14,-4],[-22,-30],[-6,-62]],18,'#7a6a58',{keep:1});S(P,[[12,-4],[24,-34],[4,-64]],16,'#8a7a66',{keep:1});S(P,[[0,-4],[-4,-30],[0,-60]],10,'#4a3a2c',{keep:1});
 for(let i=0;i<8;i++){const y=-10-i*7;S(P,[[-24+i%3*4,y],[-14,y-5]],1.5,'#5a4a3a',{keep:1});S(P,[[12,y-2],[22-i%3*3,y-7]],1.5,'#9a8a74',{keep:1})}
 S(P,[[-6,-60],[-34+s*6,-96],[-58+s*10,-108]],11,'#7a6a58',{br:5});S(P,[[6,-62],[34+s*6,-100],[58+s*10,-114]],10,'#8a7a66',{br:6});S(P,[[0,-60],[s*8,-110],[-4+s*10,-140]],9,'#7a6a58',{br:7});
 const col=v===2?['#78a860','#88b86a','#6a9a58']:['#8a9e84','#7a9078','#98aa90'];
 crown(P,[[-60,-114,24],[60,-120,24],[-4,-146,30],[-30,-100,20],[30,-104,20]],col,s,1,.55);
 for(let i=0;i<20;i++){const an=H(i*2.1)*TAU,r=H(i*3)*54;L(P,Math.cos(an)*r+s*9,-118+Math.sin(an)*r*.42,9,2.6,an,i%2?'#c8d4c0':'#a4b8a0',1+i%3)}
 if(v===1)for(let i=0;i<14;i++)Bb(P,-52+i*7.6+s*9,-104+(i*5)%22,2.6,3.2,i%2?'#3a2a4a':'#6a8a3a',2);
 if(v===2)for(let i=0;i<5;i++){const x=-30+i*16;S(P,[[x,-6],[x+s*4,-18-H(i)*8]],2,'#6aa04a',{br:8});L(P,x+s*4,-20-H(i)*8,10,4,-PI/2-.5,'#8ac060',8);L(P,x+s*4,-20-H(i)*8,10,4,-PI/2+.5,'#8ac060',8)}
 return P}
};
PL.oliveB=(t,w,a)=>PL.olive(t,w,a,{v:1});PL.oliveF=(t,w,a)=>PL.olive(t,w,a,{v:2});

return{PL}})();
const G17ART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+11.3)*43758.5453;return v-Math.floor(v)};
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

/* Garden 17: Volcanic Island */
const PL={
naupaka(t,w,a){const P=[],s=sw(t,1.1,.04);roots(P,t,w,12,'#5a5a4a',4);
 for(let i=0;i<7;i++){const x=-22+i*7.4,h=24+H(i)*22;S(P,[[x*.4,-3],[x+s*4,-h]],2,'#6a8a50',{br:i%3});for(let k=0;k<3;k++)L(P,x+s*4,-h+k*4,15,8,-PI/2+(k-1)*.9,'#8ab868',i%3)}
 for(let i=0;i<8;i++){const x=-20+i*6+s*5,y=-22-H(i*3)*24;for(let k=0;k<4;k++)L(P,x,y,5,2.2,-PI/2+(k-1.5)*.7,'#f8f6f0',3);Bb(P,x,y,1.4,1.4,'#e8e0d0',3);if(i%3==0)Bb(P,x+4,y+4,2,2,'#f8f8f8',3)}return P},
hibiscus(t,w,a){const P=[],s=sw(t,1.2,.05);roots(P,t,w,12,'#5a4a36',4);
 S(P,[[0,-3],[s*3,-30],[s*6,-50]],4,'#6a5a3a',{keep:1});for(let i=0;i<6;i++)S(P,[[s*3,-28],[(i-2.5)*9+s*8,-50-H(i)*10]],2,'#6a5a3a',{br:i%3});
 for(let i=0;i<14;i++){const x=-26+i*4+s*7,y=-36-H(i*3)*26;L(P,x,y,13,8,H(i)*TAU,i%2?'#3f8a40':'#4a9a48',i%3)}
 for(const [x,y] of[[-18,-52],[10,-64],[24,-48]]){for(let k=0;k<5;k++){const an=k/5*TAU+.3;L(P,x+s*7,y,12,9,an,k%2?'#f8d828':'#ffe448',1)}Bb(P,x+s*7,y,2.6,2.6,'#8a1a1a',1);S(P,[[x+s*7,y],[x+s*7+7,y-9]],1.2,'#d8b030',{br:1})}return P},
lavacactus(t,w,a){const P=[],s=sw(t,.8,.015);roots(P,t,w,12,'#2a2628',3);
 for(const [x,h,wd,b] of[[-18,34,6,0],[-8,50,7,1],[4,58,7.4,2],[16,44,6.4,3],[26,28,5,4]]){S(P,[[x,0],[x+s*3,-h]],wd,'#d8d2b8',{br:b});for(let y=6;y<h;y+=5){S(P,[[x-wd*.4,-y],[x+wd*.4,-y]],.9,'#6a5a3a',{br:b,keep:1})}Bb(P,x+s*3,-h,wd*.5,wd*.5,'#e8e2c8',b)}
 for(let i=0;i<7;i++)S(P,[[-26+i*8,-2],[-28+i*8+(i%2?3:-3),-9]],1,'#8a8a8a',{keep:1});return P},
/* Hapu'u-like lava fern: giant pioneer fern on black rock, fiddleheads uncurling */
hapuu(t,w,a){const P=[],s=sw(t,1,.035);roots(P,t,w,12,'#2a2628',5);
 Bb(P,0,-5,14,7,'#6a4a2a',null);
 for(let i=0;i<8;i++){const an=-PI/2+(i-3.5)*.4,len=56+H(i)*14,ex=Math.cos(an)*len*.6+s*12,ey=Math.sin(an)*len*.9+14;S(P,[[0,-6],[ex*.5,ey*.4-6],[ex,ey]],2.4,'#6a4a2a',{br:i%4});
  for(let j=1;j<=9;j++){const f=j/10;const px=ex*f,py=(ey*.4-6)*2*f*(1-f)+ey*f*f-6*(1-f)*(1-f);for(const d of[-1,1])L(P,px,py,11-f*4,3,an+d*1.25,j%2?'#4aa04a':'#5ab050',i%4)}}
 S(P,[[6,-6],[10,-22],[14+s*3,-30]],2.4,'#6aa04a',{br:5});Bb(P,14+s*3,-32,3.6,3.6,'#8ac060',5);return P},
silversword(t,w,a){const P=[],s=sw(t,1,.03);roots(P,t,w,10,'#3a3436',3);
 for(let k=0;k<22;k++){const an=-PI+.12+k*(PI-.24)/21;L(P,0,-3,38+H(k)*8,3.6,an,k%2?'#d8e0e0':'#c4d0d4',null)}
 S(P,[[0,-6],[s*3,-60],[s*6,-96]],5,'#9aa098',{br:1});for(let i=0;i<14;i++){const h=40+i*4.2;L(P,s*3*h/60,-h,10,2.6,i%2?-.3:PI+.3,'#cad4d4',1)}
 for(let k=0;k<12;k++){const y=-96+k*5,x=s*6+((k%3)-1)*5;S(P,[[s*6,y-1],[x,y-6]],1.6,'#7a2a4a',{br:1});Bb(P,x,y-7,3,3,k%2?'#8a2a5a':'#b04a78',1);Bb(P,x-.8,y-8,1,1,'#f0d060',1)}return P},
/* Lichen crust: coloured crusts spreading on black basalt */
lichencrust(t,w,a){const P=[];Bb(P,0,-8,36,8,'#2a2628',null);Bb(P,-6,-12,26,8,'#383234',null);Bb(P,14,-10,18,9,'#2a2628',null);
 const cl=['#e8d848','#f08a2a','#d8e0d0','#8ab838','#e8e8e0'];
 for(let i=0;i<26;i++){const an=H(i*2.3)*TAU,r=H(i*3.1)*26;Bb(P,Math.cos(an)*r,-9+Math.sin(an)*r*.3,3+H(i)*4,2+H(i)*2.4,cl[i%5],null)}
 for(let i=0;i<5;i++){const x=-24+i*11;S(P,[[x,-8],[x+(i%2?2:-2),-18-H(i)*8]],1.2,'#b8c8a0',{br:i});Bb(P,x+(i%2?2:-2),-19-H(i)*8,2,1.6,'#e84a2a',i)}
 Bb(P,-4,-16,6,2.6,'#8ad07a',null);return P},
scalesia(t,w,a){const P=[],s=sw(t,1,.035);
 for(const d of[-1,1])S(P,[[d*3,-20],[d*10,-6],[d*14,0]],5,'#7a6a52',{keep:1});
 trunk(P,10,[[0,-4],[s*2,-60],[s*6,-118]],'#8a7a62','#a89878');bark(P,-3,-10,-110,12,'#5a4a3a',1.2,3);
 for(const [x,y,b] of[[-34,-140,5],[34,-146,6],[0,-164,7]])S(P,[[s*5,-100],[x*.5+s*6,y*.82],[x+s*9,y]],5,'#8a7a62',{br:b});
 for(const [x,y] of[[-34,-140],[34,-146],[0,-164],[s*6,-120]])for(let k=0;k<7;k++){const an=-PI/2+(k-3)*.5;L(P,x+s*9,y,24,5,an,k%2?'#6a9a48':'#7aa852',1+k%3)}
 for(const [x,y] of[[-34,-146],[36,-150],[2,-170]]){for(let k=0;k<8;k++){const an=k/8*TAU;L(P,x+s*9,y,8,2.6,an,'#f8f4e8',2)}Bb(P,x+s*9,y,3,3,'#e8c830',2)}return P},
koa(t,w,a){const P=[],s=sw(t,.9,.03);
 for(const d of[-1,1])S(P,[[d*4,-26],[d*14,-8],[d*20,0]],7,'#6a4a3a',{keep:1});
 trunk(P,16,[[0,-4],[s*3,-56],[-6+s*6,-104]],'#7a5a44','#98765a');
 for(const [x,y,b] of[[-48,-136,5],[50,-140,6],[0,-162,7]])S(P,[[-4+s*4,-100],[x*.5+s*6,y*.82],[x+s*8,y]],7,'#7a5a44',{br:b});
 crown(P,[[-54,-146,26],[54,-150,26],[0,-166,34],[-26,-124,26],[28,-126,26]],['#7aa05a','#6a9250','#88aa64'],s,1,.6);
 for(let i=0;i<22;i++){const an=H(i*2.1)*TAU,r=H(i*3)*56;L(P,Math.cos(an)*r+s*9,-144+Math.sin(an)*r*.5,15,2.6,an+.2,'#9ab870',1+i%3)}return P},
sandalwood(t,w,a){const P=[],s=sw(t,1.1,.04);
 for(const d of[-1,1])S(P,[[d*3,-20],[d*9,-6],[d*12,0]],5,'#7a5a42',{keep:1});
 trunk(P,10,[[0,-4],[s*3,-46],[s*6,-86]],'#8a6a50','#aa8a68');
 for(const [x,y,b] of[[-30,-112,5],[32,-116,6]])S(P,[[s*4,-76],[x*.5+s*6,y*.8],[x+s*8,y]],4,'#8a6a50',{br:b});
 crown(P,[[-32,-120,20],[32,-124,20],[0,-134,26],[-12,-102,18],[14,-104,18]],['#6a8a58','#5a7e4e','#78986a'],s,1);
 for(let i=0;i<10;i++){const an=H(i*3)*TAU,r=H(i*4)*40;Bb(P,Math.cos(an)*r+s*8,-120+Math.sin(an)*r*.5,2.2,2.2,i%2?'#c8402a':'#6a2a2a',1+i%3)}return P},
/* Giant opuntia: tree cactus on a thick scaly trunk, pad crown, thorns. v1 yellow flowers+tunas, v2 grown on cooling lava with sprouts */
opuntia(t,w,a,o){const v=(o&&o.v)|0,P=[],s=sw(t,.7,.015);
 if(v===2){Bb(P,0,-4,50,6,'#2a2628',null);for(let i=0;i<5;i++)S(P,[[-40+i*20,-2],[-40+i*20+(i%2?3:-3),-10]],1.6,'#f0642a',{keep:1})}
 for(const d of[-1,1])S(P,[[d*8,-40],[d*20,-10],[d*28,0]],9,'#7a5a3a',{keep:1});
 trunk(P,24,[[0,-4],[s*2,-70],[s*5,-130]],'#8a6a48','#a88860');for(let y=-14;y>-124;y-=7){S(P,[[-12,y],[-2,y-4]],1.4,'#5a3a22',{keep:1});S(P,[[2,y-3],[11,y-8]],1.4,'#6a4a2c',{keep:1})}
 const pads=[[-48,-150,0],[-12,-176,.1],[34,-166,-.1],[56,-138,.3],[-62,-122,-.3],[10,-194,0],[-30,-196,.2]];
 pads.forEach(([x,y,r],i)=>{S(P,[[s*4,-120],[x*.6+s*6,y*.8+10],[x+s*8,y]],5,'#8a6a48',{br:5+i%3});
  const px=x+s*8;Bb(P,px,y-8,17,22,i%2?'#4a8a44':'#3f7c3e',5+i%3);Bb(P,px-3,y-10,11,16,i%2?'#5a9a50':'#4a8a46',5+i%3);for(let k=0;k<6;k++)Bb(P,px-9+k*3.6,y-14+(k%3)*8,1,1,'#f0e8c0',5+i%3);
  if(v===1&&i%2===0){Fl(P,px+6,y-28,6,'#f8d820','#e08a20',9);Bb(P,px-8,y-20,3.6,5,'#c83a5a',9)}})
 if(v===2)for(let i=0;i<4;i++){const x=-40+i*26;L(P,x,-4,13,9,-PI/2+(i%2?.4:-.4),'#4a8a44',null)}
 return P}
};
PL.opuntiaB=(t,w,a)=>PL.opuntia(t,w,a,{v:1});PL.opuntiaF=(t,w,a)=>PL.opuntia(t,w,a,{v:2});

return{PL}})();
const G18ART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+11.3)*43758.5453;return v-Math.floor(v)};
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

/* Garden 18: Prairie and Steppe */
const PL={
coneflower(t,w,a){const P=[],s=sw(t,1.2,.05);roots(P,t,w,10,'#5a4a36',3);
 for(let i=0;i<6;i++)L(P,0,-3,22,6,-PI+.3+i*.48,'#4a8a40',null);
 for(const [x,h,b] of[[-12,50,0],[2,66,1],[14,52,2]]){const tx=x+s*9,ty=-h;S(P,[[x*.4,-6],[x+s*4,-h*.55],[tx,ty]],2,'#5a8a40',{br:b});for(let k=0;k<11;k++){const an=k/11*TAU*.5+PI*.25*0+PI/2+.15;L(P,tx,ty,17,3.8,PI/2-.9+k*(1.8/10)+PI*0+ -0,k%2?'#d85a9a':'#e878b0',b)}Bb(P,tx,ty-1,5.4,5,'#9a4a1a',b);Bb(P,tx-1,ty-2,3,2.6,'#c06a2a',b)}return P},
blackeyed(t,w,a){const P=[],s=sw(t,1.2,.05);roots(P,t,w,10,'#5a4a36',3);
 for(let i=0;i<5;i++)L(P,0,-3,20,5,-PI+.35+i*.6,'#5a8a3a',null);
 for(const [x,h,b] of[[-12,48,0],[2,62,1],[14,46,2]]){const tx=x+s*9,ty=-h;S(P,[[x*.4,-6],[x+s*4,-h*.55],[tx,ty]],1.8,'#6a8a3a',{br:b});L(P,x*.5+s*3,-h*.4,10,3,-.5,'#5a8a3a',b);for(let k=0;k<12;k++){const an=k/12*TAU;L(P,tx,ty,14,3.6,an,k%2?'#f4c020':'#ffd030',b)}Bb(P,tx,ty,5,5,'#2a1a10',b);Bb(P,tx-1,ty-1,2.4,2,'#4a3a2a',b)}return P},
compass(t,w,a){const P=[],s=sw(t,1,.035);roots(P,t,w,10,'#5a4a36',4);
 for(let i=0;i<6;i++){const y=-14-i*18;S(P,[[0,y+14],[s*3*(i+1)/6,y]],5,'#7a8a40',{keep:1});for(const d of[-1,1])L(P,s*3*(i+1)/6,y+6,26,8,(d>0?-.1:PI+.1)-d*.2,'#5a8a38',i%4)}
 S(P,[[s*3,-100],[s*6,-120]],1.6,'#7a8a40',{br:5});for(let k=0;k<5;k++){const y=-112-k*6;for(const d of[-1,1])Fl(P,s*6+d*6,y,3.4,'#f6d830','#c88a20',5)}
 for(let i=0;i<5;i++){const y=-30-i*16;S(P,[[s*i*.4,y],[s*i*.4,y]],1,'#7a8a40',{keep:1})}return P},
prairiesmoke(t,w,a){const P=[],s=sw(t,1.2,.06);roots(P,t,w,10,'#5a4a36',3);
 for(let i=0;i<8;i++){const x=-14+i*4;S(P,[[x*.3,-2],[x*1.3+s*4,-14],[x*1.5+s*6,-22-H(i)*10]],1.4,'#5a8a48',{br:i%3});for(let k=0;k<4;k++)L(P,x*1.1+s*4,-12-k*3,8,2,k%2?-.4:-PI+.4,'#6a9a52',i%3)}
 for(const [x,h,b] of[[-8,50,0],[4,60,1],[12,48,2]]){const tx=x+s*10,ty=-h;S(P,[[x*.4,-14],[tx,ty]],1.2,'#8a5a50',{br:b});Bb(P,tx,ty+4,3,4,'#8a3a58',b);for(let k=0;k<8;k++){const an=-PI/2+(k-3.5)*.4;S(P,[[tx,ty+4],[tx+Math.cos(an)*10+Math.sin(t*2+k)*1.4,ty+4+Math.sin(an)*11]],1,k%2?'#d890b0':'#e8a8c0',{br:b})}}return P},
milkweed(t,w,a){const P=[],s=sw(t,1,.035);roots(P,t,w,10,'#5a4a36',3);
 S(P,[[0,-3],[s*3,-30],[s*6,-62]],4,'#7a8a50',{keep:1});for(let i=0;i<6;i++){const y=-12-i*9,d=i%2?1:-1;L(P,s*6*(i+1)/6,y,20,9,(d>0?-.3:PI+.3),'#4a8a4a',i%4)}
 for(const [x,y] of[[-8,-62],[8,-54],[0,-72]]){S(P,[[s*6,y+8],[x+s*6,y]],1,'#7a8a50',{br:5});for(let k=0;k<9;k++){const an=k/9*TAU;Bb(P,x+s*6+Math.cos(an)*5,y+Math.sin(an)*4,2.4,2.6,k%2?'#e07aa8':'#d0608c',5)}Bb(P,x+s*6,y,2.4,2.4,'#f6e0e8',5)}
 const ph=(t*.3)%1;L(P,-22+ph*40,-40-Math.sin(ph*PI)*20,7,3,.3+Math.sin(t*14)*.7,'#e8802a',null);L(P,-22+ph*40,-40-Math.sin(ph*PI)*20,7,3,PI-.3-Math.sin(t*14)*.7,'#e8802a',null);return P},
switchgrass(t,w,a){const P=[],s=sw(t,1.3,.06);roots(P,t,w,12,'#7a6a4a',4);
 blades(P,0,16,76,40,'#7a9a48','#8aa858',s,null,1.8);
 for(const [x,h,b] of[[-12,100,0],[2,112,1],[14,96,2]]){const tx=x+s*16,ty=-h;S(P,[[x*.4,-10],[x+s*8,-h*.6],[tx,ty]],1.2,'#a89a50',{br:b});for(let k=0;k<8;k++){const an=-PI/2+(k-3.5)*.3;S(P,[[tx,ty+6],[tx+Math.cos(an)*14,ty+6+Math.sin(an)*18+8]],.8,'#c8a858',{br:b})}}return P},
cottonwood(t,w,a){const P=[],s=sw(t,1,.035);
 for(const d of[-1,1])S(P,[[d*4,-26],[d*13,-8],[d*18,0]],7,'#7a6a56',{keep:1});
 trunk(P,17,[[0,-4],[s*3,-70],[s*8,-130]],'#8a7a66','#a89882');for(let y=-12;y>-124;y-=8){S(P,[[-9,y],[-2,y-5]],1.4,'#5a4a3a',{keep:1});S(P,[[3,y-3],[9,y-8]],1.2,'#6a5a48',{keep:1})}
 for(const [x,y,b] of[[-36,-150,5],[38,-154,6],[0,-176,7]])S(P,[[s*5,-110],[x*.5+s*6,y*.85],[x+s*10,y]],6,'#8a7a66',{br:b});
 crown(P,[[-40,-156,24],[40,-160,24],[0,-182,30],[-18,-136,22],[20,-138,22]],['#6a9a44','#7aaa4c','#5a8a3c'],s,1);
 for(let i=0;i<18;i++){const an=H(i*2.1)*TAU,r=H(i*3)*50,x=Math.cos(an)*r+s*10,y=-158+Math.sin(an)*r*.55;L(P,x,y,8,7,an,'#a8c860',1+i%3)}
 for(let i=0;i<8;i++){const ph=(t*.25+i/8)%1;Bb(P,-40+i*11+Math.sin(ph*7+i)*8,-150+ph*140,1.5,1.5,'#f8f8f4',null)}return P},
bluestem(t,w,a){const P=[],s=sw(t,1.1,.06);roots(P,t,w,14,'#6a5a3a',4);
 for(let i=0;i<20;i++){const x=-22+i*2.3,h=90+H(i)*46,tx=x*1.3+s*h*.4;S(P,[[x*.4,0],[x+s*h*.18,-h*.55],[tx,-h]],1.8,i%3?'#6a8a5a':i%2?'#9a7a8a':'#7a9a64',{br:i%4})}
 for(const [x,h,b] of[[-16,150,0],[0,168,1],[16,146,2]]){const tx=x*1.3+s*h*.4,ty=-h;S(P,[[x*.4,-12],[x+s*h*.2,-h*.55],[tx,ty]],1.8,'#9a8a58',{br:b});for(let k=0;k<3;k++){const an=-PI/2+(k-1)*.5;S(P,[[tx,ty],[tx+Math.cos(an)*12+(k-1)*3,ty+Math.sin(an)*16+12]],1.2,'#a8683a',{br:b});Bb(P,tx+Math.cos(an)*12+(k-1)*3,ty+Math.sin(an)*16+12,1.6,2,'#6a3a28',b)}}return P},
osage(t,w,a){const P=[],s=sw(t,.9,.03);
 for(const d of[-1,1])S(P,[[d*4,-22],[d*12,-6],[d*16,0]],6,'#9a6a3a',{keep:1});
 trunk(P,15,[[0,-4],[-4+s*2,-44],[4+s*5,-84]],'#a87a42','#c89a58');bark(P,-4,-10,-80,9,'#6a4a28',1.3,5);
 for(const [x,y,b] of[[-40,-112,5],[42,-116,6],[0,-132,7]])S(P,[[s*4,-78],[x*.5+s*6,y*.84],[x+s*9,y]],6,'#8a5a30',{br:b});
 crown(P,[[-44,-118,22],[44,-122,22],[0,-138,28],[-18,-98,20],[20,-100,20]],['#4a8a38','#3f7c34','#58983e'],s,1);
 for(let i=0;i<5;i++){const x=-34+i*17+s*8,y=-102+(i%2)*14;Bb(P,x,y,9,9,'#b8d040',2);Bb(P,x-2,y-2,4,3,'#d0e860',2)}
 for(let i=0;i<10;i++){const x=-40+i*9+s*7,y=-96+(i%3)*8;S(P,[[x,y],[x+(i%2?4:-4),y-7]],1.2,'#d8d0a0',{keep:1})}return P},
buroak(t,w,a,o){const v=(o&&o.v)|0,P=[],s=sw(t,.8,.025);
 for(const [d,k] of[[-1,0],[1,0],[-1,1],[1,1]])S(P,[[d*(6+k*7),-32],[d*(18+k*9),-10],[d*(26+k*9),0]],9-k*2,'#5a4a3a',{keep:1});
 trunk(P,28,[[0,-4],[s*2,-56],[-4+s*4,-100]],'#6a5a4a','#86705c');for(let y=-14;y>-96;y-=7){S(P,[[-14,y],[-4,y-4]],2,'#3a2e22',{keep:1});S(P,[[2,y-3],[12,y-8]],2,'#3a2e22',{keep:1})}
 for(const [x,y,b] of[[-58,-136,5],[60,-140,6],[2,-160,7]])S(P,[[-4+s*4,-96],[x*.5+s*6,y*.84],[x+s*9,y]],9,'#5a4a3a',{br:b});
 crown(P,[[-62,-146,30],[62,-150,30],[0,-170,40],[-30,-124,28],[32,-126,28],[0,-140,32]],v===2?['#c8802a','#d89a3a','#b86a24']:['#4a7a3a','#3f6e34','#58883f'],s,1,.62);
 for(let i=0;i<22;i++){const an=H(i*2.1)*TAU,r=H(i*3)*66;L(P,Math.cos(an)*r+s*9,-148+Math.sin(an)*r*.48,10,6.4,an,v===2?'#e8a040':'#6a9a48',1+i%3)}
 if(v===1)for(let i=0;i<12;i++)Bb(P,-56+i*10+s*9,-130+(i%3)*14,3.2,3.6,'#a07a3a',2);
 if(v===1)for(let i=0;i<12;i++)Bb(P,-56+i*10+s*9,-134+(i%3)*14,3.6,1.8,'#7a5a28',2);
 if(v===2)for(let i=0;i<9;i++){const ph=(t*.3+i/9)%1;L(P,-50+i*12+Math.sin(ph*6+i)*6,-150+ph*150,7,5,ph*8,'#d89a3a',null)}return P}
};
PL.buroakB=(t,w,a)=>PL.buroak(t,w,a,{v:1});PL.buroakF=(t,w,a)=>PL.buroak(t,w,a,{v:2});

return{PL}})();
const G19ART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+11.3)*43758.5453;return v-Math.floor(v)};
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

/* Garden 19: Kelp Forest and Open Ocean. Drawn underwater: ripple, bubbles, light shafts. */
const PL={
sealettuce(t,w,a){const P=[],s=sw(t,1.4,.07);roots(P,t,w,12,'#7a6a4a',3);
 for(let i=0;i<8;i++){const an=-PI/2+(i-3.5)*.42+s,len=30+H(i)*12,ex=Math.cos(an)*len,ey=Math.sin(an)*len;L(P,0,-3,len,16,an+Math.sin(t*1.6+i)*.1,i%2?'#58c068':'#7ad07a',i%4);L(P,0,-3,len*.8,8,an+Math.sin(t*1.6+i)*.1,'#9ae090',i%4)}return P},
sargassum(t,w,a){const P=[],s=sw(t,1.3,.06);roots(P,t,w,10,'#6a5a3a',3);
 for(let i=0;i<5;i++){const x=-18+i*9,h=40+H(i)*24,tx=x+s*14;S(P,[[x*.4,-3],[x+s*6+Math.sin(t*1.4+i)*3,-h*.5],[tx,-h]],1.8,'#8a6a2a',{br:i%3});
  for(let j=1;j<6;j++){const f=j/6,px=x*.4+(tx-x*.4)*f;for(const d of[-1,1])L(P,px,-h*f,10,3,-PI/2+d*1.1,'#b08a2a',i%3);Bb(P,px+(j%2?3:-3),-h*f-1,2.2,2.2,'#e0c050',i%3)}}return P},
coralline(t,w,a){const P=[];roots(P,t,w,10,'#8a6a6a',3);Bb(P,0,-6,28,6,'#a8788a',null);
 for(let i=0;i<9;i++){const x=-22+i*5.5,h=14+H(i)*18;S(P,[[x,-3],[x+(i%2?2:-2),-h*.5],[x+(i%3-1)*4,-h]],4,i%2?'#e87aa8':'#d8689a',{br:i%3});for(let k=0;k<3;k++)S(P,[[x+(i%3-1)*4,-h],[x+(i%3-1)*4+(k-1)*5,-h-6]],2.4,'#f0a0c0',{br:i%3})}
 for(let i=0;i<5;i++)Bb(P,-18+i*9,-8-H(i)*6,5,3.4,i%2?'#c85a8a':'#e888b0',null);return P},
dulse(t,w,a){const P=[],s=sw(t,1.3,.06);roots(P,t,w,10,'#6a4a4a',3);
 for(let i=0;i<7;i++){const an=-PI/2+(i-3)*.4+s,len=34+H(i)*10,ex=Math.cos(an)*len,ey=Math.sin(an)*len;L(P,0,-3,len,10,an,i%2?'#8a2a4a':'#a8385a',i%4);for(let k=0;k<3;k++)L(P,ex*.6,-3+ey*.6,13,5,an+(k-1)*.7,'#b8486a',i%4)}return P},
seagrapes(t,w,a){const P=[],s=sw(t,1.3,.06);roots(P,t,w,12,'#6a5a3a',3);
 S(P,[[-30,-3],[0,-6],[30,-3]],2,'#6aa84a',{keep:1});
 for(let i=0;i<6;i++){const x=-24+i*9.6,h=34+H(i)*16;const tx=x+s*10+Math.sin(t*1.4+i)*2;S(P,[[x,-4],[x+s*4,-h*.5],[tx,-h]],1.6,'#5aa040',{br:i%3});for(let j=0;j<12;j++){const f=j/12;Bb(P,x+(tx-x)*f+(j%2?2.4:-2.4),-4-(h-4)*f,2.6,2.6,j%2?'#7ad060':'#98e070',i%3)}Bb(P,tx,-h-2,2.8,2.8,'#a8f080',i%3)}return P},
seapalm(t,w,a){const P=[],s=sw(t,1.4,.07);roots(P,t,w,12,'#5a4a3a',4);
 S(P,[[0,-3],[s*3,-26],[s*6,-48]],7,'#7a5a2a',{keep:1});for(let y=-8;y>-44;y-=6)S(P,[[-3,y],[3,y-2]],.9,'#5a4020',{keep:1});
 for(let i=0;i<22;i++){const an=-PI/2+(i-10.5)*.15,len=34+H(i)*8,sg=Math.sin(t*1.8+i*.5)*4;const ex=s*6+Math.cos(an)*len*.55+sg+(i<11?-8:8),ey=-48+Math.sin(an)*len*.7+(Math.abs(i-10.5)*1.6);S(P,[[s*6,-48],[s*6+Math.cos(an)*len*.3+sg*.4,-48-len*.28],[ex,ey+20]],2.2,i%2?'#8a5a22':'#a87030',{br:i%5})}return P},
bullkelp(t,w,a){const P=[],s=sw(t,1.2,.07);
 Bb(P,0,-4,14,6,'#5a4a3a',null);for(const d of[-1,1])S(P,[[d*3,-6],[d*10,-3],[d*16,0]],3,'#4a3a2a',{keep:1});
 for(const [x,h,b] of[[-10,140,0],[2,170,1],[12,150,2]]){const wv=Math.sin(t*1.3+x)*10;const tx=x+wv+s*50,ty=-h;S(P,[[x*.3,-6],[x+wv*.4+s*20,-h*.5],[tx,ty]],4.4,'#6a5a1a',{br:b});
  Bb(P,tx,ty+2,8,9,'#8a7a22',b);Bb(P,tx-2,ty,4,4.6,'#a89a34',b);for(let k=0;k<8;k++){const an=PI/2-1+k*.28,len=40+H(k+b)*10;L(P,tx,ty+6,len,6,an+Math.sin(t*1.8+k)*.2,k%2?'#a88a22':'#c0a032',b)}}return P},
rockweed(t,w,a){const P=[],s=sw(t,1.2,.05);
 Bb(P,0,-6,34,8,'#5a5a58',null);Bb(P,-8,-10,20,7,'#7a7a76',null);
 for(let i=0;i<9;i++){const x=-28+i*7,h=48+H(i)*26,tx=x*1.1+s*12+Math.sin(t*1.5+i)*3;S(P,[[x,-8],[x+s*5,-h*.5],[tx,-h]],2.2,'#7a6a1a',{br:i%3});
  for(let j=1;j<5;j++){const f=j/5;for(const d of[-1,1])L(P,x+(tx-x)*f,-8-(h-8)*f,13,5,-PI/2+d*.7,j%2?'#9a8a22':'#aa9a2a',i%3);Bb(P,x+(tx-x)*f+(j%2?2:-2),-8-(h-8)*f,2,2,'#d8c85a',i%3)}}return P},
elkhorn(t,w,a){const P=[],s=sw(t,1.2,.05);
 Bb(P,0,-4,12,5,'#5a4a3a',null);S(P,[[0,-5],[s*8,-60],[s*16,-120]],4.4,'#7a6a22',{keep:1});Bb(P,s*16,-124,10,12,'#a89a34',null);
 for(const d of[-1,1]){S(P,[[s*16,-120],[d*24+s*18,-150],[d*44+s*22,-150]],4,'#7a6a22',{br:d>0?5:6});for(let k=0;k<7;k++){const f=k/7;L(P,d*(24+20*f)+s*18,-150+(k%2)*2,34,5,-PI/2+d*.6-f*.2,k%2?'#a89a34':'#c0b044',d>0?5:6);L(P,d*(24+20*f)+s*18,-150,26,4,PI/2+d*.5,'#a89a34',d>0?5:6)}}
 for(let i=0;i<6;i++)L(P,s*16,-124,26+H(i)*8,5,-PI/2+(i-2.5)*.28,'#b8a838',7);return P},
/* Giant kelp: a forest of long fronds from holdfast to the surface, gas bladders, light shafts. v1 bubbles+fish, v2 canopy at the surface */
giantkelp(t,w,a,o){const v=(o&&o.v)|0,P=[],s=sw(t,1.1,.06);
 Bb(P,0,-4,22,8,'#4a3a2a',null);for(const d of[-1,1])S(P,[[d*4,-6],[d*14,-3],[d*24,0]],3.4,'#3a2a1a',{keep:1});
 for(let f=0;f<5;f++){const x=-24+f*12,h=250+H(f)*40,ph=f*.8;
  const pt=y=>x+Math.sin(t*1.1+ph+y*.03)*(6+(-y)*.04)+s*(-y)*.3;
  for(let q=0;q<5;q++){const y0=-q*h/5-4,y1=-(q+1)*h/5-4,ym=(y0+y1)/2;S(P,[[pt(y0),y0],[pt(ym),ym],[pt(y1),y1]],3.4,'#8a7a1a',{br:f})}
  for(let q=1;q<=14;q++){const y=-q*h/14.5,px=pt(y),d=q%2?1:-1;S(P,[[px,y],[px+d*3,y-2]],1.2,'#6a5a14',{br:f});Bb(P,px+d*4,y-3,2.8,3.8,q%3?'#c0a432':'#d8bc42',f);L(P,px+d*4,y-3,20+H(q+f)*6,5.4,(d>0?-.35:PI+.35)+Math.sin(t*1.8+q+f)*.15,q%2?'#9a8a22':'#a89a2a',f)}
  if(v===2)for(let k=0;k<6;k++){const px=pt(-h)+(k-2.5)*8;L(P,px,-h,26,6,-PI/2+(k-2.5)*.5+Math.sin(t+k)*.1,'#b8a832',f)}}
 if(v===1){for(let i=0;i<10;i++){const ph=(t*.45+i/10)%1;Bb(P,-30+i*6+Math.sin(ph*8+i)*3,-ph*260,1.8,1.8,'#e8f6f8',null)}for(let i=0;i<7;i++){const x=Math.sin(t*.7+i)*40+(i-3)*6,y=-60-i*26;Bb(P,x,y,5,2.4,'#f08a3a',null);L(P,x-(Math.cos(t*.7+i)>0?-1:1)*4,y,5,3,Math.cos(t*.7+i)>0?PI:0,'#f08a3a',null)}}
 if(v===2)for(let i=0;i<6;i++){const sh=-80-i*36;L(P,-40+i*14,sh,8,2,.6,'#e8f8e8',null)}
 return P}
};
PL.giantkelpB=(t,w,a)=>PL.giantkelp(t,w,a,{v:1});PL.giantkelpF=(t,w,a)=>PL.giantkelp(t,w,a,{v:2});

return{PL}})();
const G20ART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+11.3)*43758.5453;return v-Math.floor(v)};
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

/* Garden 20: The Overgrown Megacity. Plants growing from concrete. */
const PL={
dandelion(t,w,a){const P=[],s=sw(t,1.3,.06);roots(P,t,w,10,'#7a7a74',3);
 Bb(P,0,-2,20,3,'#8a8f94',null);for(let i=0;i<8;i++)L(P,0,-3,22,5,-PI+.18+i*.4,'#4a9a3a',null);
 S(P,[[0,-6],[s*4,-26],[s*9,-44]],1.8,'#6a8a4a',{br:1});for(let k=0;k<18;k++){const an=k/18*TAU;L(P,s*9,-46,11,2.4,an,k%2?'#f6d820':'#ffe440',1)}Bb(P,s*9,-46,3,3,'#e8b820',1);
 S(P,[[-14,-4],[-16+s*6,-30]],1.4,'#8aa86a',{br:2});Bb(P,-16+s*6,-34,6,6,'#f4f4f0',2);for(let k=0;k<8;k++){const an=k/8*TAU;S(P,[[-16+s*6,-34],[-16+s*6+Math.cos(an)*8,-34+Math.sin(an)*8]],.6,'#f4f4f0',{br:2})}
 for(let i=0;i<4;i++){const ph=(t*.3+i/4)%1;S(P,[[10+i*4+ph*40,-44-ph*30],[10+i*4+ph*40,-48-ph*30]],.6,'#f4f4f0',{keep:1})}return P},
plantain(t,w,a){const P=[],s=sw(t,1.1,.04);roots(P,t,w,10,'#6a6a64',3);Bb(P,0,-2,22,3,'#8a8f94',null);
 for(let i=0;i<7;i++){const an=-PI+.12+i*(PI-.24)/6;L(P,0,-3,28,10,an,i%2?'#4a8a3a':'#58983f',null);L(P,0,-3,22,3,an,'#7ab060',null)}
 for(const [x,h,b] of[[-10,46,0],[2,58,1],[12,44,2]]){S(P,[[x*.3,-8],[x+s*6,-h]],1.6,'#6a8a3a',{br:b});Bb(P,x+s*6,-h-6,2.8,9,'#5a4a2a',b);Bb(P,x+s*6,-h-6,3.2,3.2,'#d8d0b0',b)}return P},
/* Buddleia growing out of a brick wall crack: purple flower cones, silvery leaves, a patch of wall */
buddleia(t,w,a){const P=[],s=sw(t,1.1,.045);
 Bb(P,0,-10,36,10,'#a8502a',null);for(let i=0;i<8;i++){S(P,[[-32+i*9,-2],[-28+i*9,-2]],1,'#6a2a1a',{keep:1});S(P,[[-30+i*9,-10],[-24+i*9,-10]],1,'#6a2a1a',{keep:1});S(P,[[-32+i*9,-17],[-26+i*9,-17]],1,'#6a2a1a',{keep:1})}
 for(let i=0;i<6;i++){const x=-18+i*7.2,h=44+H(i)*28,tx=x*1.3+s*10;S(P,[[x*.4,-18],[x+s*4,-h*.6],[tx,-h]],2,'#7a6a4a',{br:i%3});for(let j=1;j<5;j++){const f=j/5;for(const d of[-1,1])L(P,x*.4+(tx-x*.4)*f,-18-(h-18)*f,14,4,-PI/2+d*1.0,'#8aa488',i%3)}
  for(let k=0;k<8;k++)Bb(P,tx+(k%2?-1.6:1.6),-h-k*3+8,3.2-k*.2,2.8,k%2?'#a050d0':'#b870e0',i%3)}return P},
creeper(t,w,a){const P=[],s=sw(t,1.1,.04);
 S(P,[[0,-21],[0,-46]],42,'#8a8f94',{keep:1});S(P,[[8,-8],[8,-60]],12,'#9a9fa4',{keep:1});for(let i=0;i<5;i++)S(P,[[-20,-i*12-6],[20,-i*12-6]],.8,'#6a7074',{keep:1});
 S(P,[[-10,-2],[-12+s*4,-34],[-4+s*6,-62]],2.2,'#6a3a2a',{keep:1});S(P,[[8,-2],[12+s*4,-30],[6+s*6,-56]],2.2,'#6a3a2a',{keep:1});
 for(let i=0;i<20;i++){const x=-16+(i%5)*8+s*5,y=-10-Math.floor(i/5)*14-H(i)*5,c=['#c8402a','#d8582a','#b8301a','#7a9a3a'][i%4];for(let k=0;k<5;k++)L(P,x,y,9,3.4,-PI/2+(k-2)*.6+(i%2?.2:-.2),c,i%3)}return P},
pavemoss(t,w,a){const P=[];Bb(P,0,-4,38,6,'#8a8f94',null);for(let i=0;i<4;i++)S(P,[[-32+i*20,-3],[-30+i*20+8,-8]],1.2,'#5a5e62',{keep:1});
 for(let i=0;i<22;i++){const x=-32+i*3,h=8+H(i)*10;Bb(P,x,-4-h*.4,4.6,h*.6,i%3?'#5aa84a':i%2?'#6ab858':'#4a984a',null)}
 for(let i=0;i<7;i++){const x=-26+i*8.6;S(P,[[x,-8],[x+(i%2?2:-2),-20-H(i)*6]],.9,'#8a6a3a',{br:i});Bb(P,x+(i%2?2:-2),-21-H(i)*6,1.6,2.2,'#b88a3a',i)}return P},
bostonivy(t,w,a){const P=[],s=sw(t,1.1,.04);
 S(P,[[-2,-17],[-2,-56]],34,'#8a8f94',{keep:1});S(P,[[16,-8],[16,-66]],10,'#7a8084',{keep:1});for(let i=0;i<6;i++)S(P,[[-36,-i*12-4],[22,-i*12-4]],.9,'#5a6064',{keep:1});
 S(P,[[-2,-2],[-6+s*3,-30],[-8+s*5,-60]],2,'#5a3a2a',{keep:1});
 for(let i=0;i<24;i++){const x=-30+(i%6)*10+s*5,y=-8-Math.floor(i/6)*14-H(i)*6,c=i%5?'#3f8a3c':'#c84a2a';for(let k=0;k<3;k++)L(P,x,y,9,5.6,-PI/2+(k-1)*.9+(i%2?.3:-.3),c,i%3)}return P},
treeheaven(t,w,a){const P=[],s=sw(t,1,.035);
 Bb(P,0,-4,36,5,'#8a8f94',null);for(const i of[-1,1])S(P,[[i*4,-4],[i*20,-2]],2,'#5a5e62',{keep:1});
 for(const d of[-1,1])S(P,[[d*3,-20],[d*9,-6],[d*12,0]],5,'#7a7060',{keep:1});
 trunk(P,10,[[0,-4],[s*3,-70],[s*7,-136]],'#8a8070','#a89a86');bark(P,-3,-10,-130,13,'#5a5048',1.2,3);
 for(let i=0;i<7;i++){const y=-70-i*13,d=i%2?1:-1,len=40-i*2.5;S(P,[[s*(2+i*.3),y],[d*len*.5+s*7,y-8],[d*len+s*9,y-14]],2,'#7a7060',{br:i%5});
  for(let j=1;j<=8;j++){const f=j/9;for(const e of[-1,1])L(P,d*len*f+s*(5+i*.3),y-14*f,9,3,-PI/2+e*.9+(d>0?.3:-.3),j%2?'#5a9a3a':'#4a8a34',i%5)}}
 for(let i=0;i<8;i++){const x=-30+i*8+s*7,y=-150-(i%3)*8;Bb(P,x,y,3.6,2.4,'#c85a2a',2);Bb(P,x+2,y+1,2,1.6,'#e08a4a',2)}return P},
londonplane(t,w,a){const P=[],s=sw(t,.9,.03);
 for(const d of[-1,1])S(P,[[d*4,-26],[d*12,-8],[d*16,0]],6,'#8a8a78',{keep:1});
 trunk(P,16,[[0,-4],[s*3,-58],[s*6,-104]],'#a8a890','#c8c8b0');for(let i=0;i<9;i++){Bb(P,-5+H(i)*8,-14-i*10,5+H(i*3)*3,3.4,i%2?'#7a8a58':'#c8b88a',null)}
 for(const [x,y,b] of[[-44,-136,5],[46,-140,6],[0,-158,7]])S(P,[[s*4,-98],[x*.5+s*6,y*.84],[x+s*9,y]],6,'#a8a890',{br:b});
 crown(P,[[-50,-144,26],[50,-148,26],[0,-168,32],[-24,-122,24],[26,-124,24]],['#6a9a44','#5a8a3c','#7aa84c'],s,1,.66);
 for(let i=0;i<10;i++){const x=-46+i*10+s*9,y=-120+(i%3)*10;S(P,[[x,y],[x,y+9]],.8,'#7a7a60',{br:2});Bb(P,x,y+11,3,3,'#8a7a50',2)}return P},
/* Ivy-clad lamppost: iron lamp wrapped in ivy, light on at night, bird on top */
ivylamp(t,w,a){const P=[],s=sw(t,1.2,.04);
 Bb(P,0,-6,12,6,'#4a5054',null);S(P,[[0,-6],[0,-100],[0,-150]],7,'#5a6064',{keep:1});S(P,[[-3,-8],[-3,-148]],1.6,'#7a8084',{keep:1});
 S(P,[[0,-146],[16,-160],[34,-156]],5,'#5a6064',{keep:1});Bb(P,36,-152,9,6,'#4a5054',null);Bb(P,36,-148,6,3.4,'#f8e8a0',null);Bb(P,36,-148,10,5,'#f0d878',null);
 for(let i=0;i<8;i++){const y=-14-i*16,x=Math.sin(i*1.7+t*.4)*6;S(P,[[x*.4,y],[x,y-10]],2,'#3a2a1a',{keep:1});for(let k=0;k<4;k++)L(P,x+s*3,y-4,12,6.4,k*1.6+i,k%2?'#2f7a38':'#3f8a40',1+i%3)}
 for(let k=0;k<5;k++)L(P,0,-150,14,6,-PI/2+(k-2)*.7,'#3f8a40',4);
 Bb(P,12,-168,4,3.4,'#8a8a8a',null);Bb(P,16,-170,2.4,2.4,'#8a8a8a',null);L(P,6,-166,6,3,PI+.3+Math.sin(t*3)*.1,'#6a6a6a',null);
 for(let i=0;i<6;i++){const ph=(t*.4+i/6)%1;Bb(P,36+Math.cos(ph*TAU*2+i)*6,-148+ph*0+Math.sin(ph*TAU*2)*3,1.3,1.3,'#fff6c0',null)}return P},
/* Kudzu: a green mass swallowing a concrete building, vines streaming. v1 purple flower spikes, v2 smothering the whole block */
kudzu(t,w,a,o){const v=(o&&o.v)|0,P=[],s=sw(t,1,.03);
 S(P,[[0,-31],[0,-90]],62,'#6a7076',{keep:1});S(P,[[-10,-10],[-10,-110]],22,'#7a8086',{keep:1});for(let i=0;i<9;i++)S(P,[[-36,-i*14-6],[34,-i*14-6]],.9,'#4a5054',{keep:1});for(let i=0;i<4;i++)for(let j=0;j<5;j++)Bb(P,-20+i*13,-20-j*20,3.4,4.6,'#3a4a58',null);
 const base=v===2?60:24;
 crown(P,[[0,-130,34],[-30,-100,30],[32,-96,30],[-10,-70,32],[14,-50,30],[-30,-50,24],[34,-60,26],[0,-30,30],[-44,-30,18],[48,-26,20]].slice(0,v===2?10:7),['#3f8a3a','#4a9a42','#358030'],s,1,.8,6);
 for(let i=0;i<26;i++){const an=H(i*2.3)*TAU,r=H(i*3)*(v===2?46:34);L(P,Math.cos(an)*r+s*6,-90+Math.sin(an)*r*1.2,16,10,an,i%2?'#5aaa4a':'#4a9a3e',1+i%3)}
 for(let i=0;i<5;i++){const x=-44+i*22,h=130+H(i)*60,wv=Math.sin(t*1.3+i)*8;S(P,[[x*.6,-10],[x+wv*.4,-h*.5],[x*.8+wv+s*14,-h]],3,'#4a8a38',{br:5+i%3});for(let j=1;j<6;j++){const f=j/6;L(P,x*.6+(x*.8-x*.6)*f+wv*f,-10-(h-10)*f,13,8,(j%2?-.5:PI+.5),j%2?'#58a848':'#4a9a3e',5+i%3)}}
 if(v===1)for(const [x,y] of[[-14,-150],[18,-136],[-34,-104],[36,-84]]){S(P,[[x+s*6,y],[x+s*6,y-20]],3,'#8a4aa0',{br:9});for(let k=0;k<6;k++)Bb(P,x+s*6+(k%2?-2:2),y-k*3.4,2.6,2.2,k%2?'#a060c0':'#8a40a8',9)}
 if(v===2)for(const [x,y] of[[-30,-124],[26,-116],[-6,-82],[38,-62],[-42,-72]]){S(P,[[x+s*6,y+14],[x+s*6,y]],2.4,'#6a4a28',{br:9});for(let k=0;k<4;k++){Bb(P,x+s*6+(k%2?-3:3),y+k*6,4.8,6.4,k%2?'#9a7648':'#8a6a40',9);Bb(P,x+s*6+(k%2?-4:4),y+k*6-1,2,3,'#c8a870',9)}}
 for(let i=0;i<3;i++){const ph=(t*.25+i/3)%1;L(P,-40+ph*80,-170+Math.sin(ph*PI)*-10,6,2.6,Math.sin(t*10)*.5,'#6a6a6a',null)}
 return P}
};
PL.kudzuB=(t,w,a)=>PL.kudzu(t,w,a,{v:1});PL.kudzuF=(t,w,a)=>PL.kudzu(t,w,a,{v:2});

return{PL}})();
/* Parametric humans for Worlds 12-20. Uses the game's own helpers rr, ell, legs, eyes. SPECS = {key:{...}} */
