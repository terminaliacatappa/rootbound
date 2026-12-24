/*§§ =========================================================================
   29. Art: Gardens 9 and 10 and their secrets    (src/js/29-art-gardens9-10.js)
   Gardens 9 and 10 plants, plus the Glacier Campion and Dendrosaurus
   secrets (SEC910).
   ========================================================================= §§*/
const G9ART=(()=>{const PI=Math.PI,H=x=>{const v=Math.sin(x*12.9898+5.3)*43758.5453;return v-Math.floor(v)};
const L=(P,x,y,len,wid,ang,col,br)=>P.push({k:'leaf',x,y,len,wid,ang,col,br});
const S=(P,pts,w,col,ex)=>P.push(Object.assign({k:'stem',pts,w,col},ex||{}));
const Bb=(P,x,y,rx,ry,col,br)=>P.push({k:'blob',x,y,rx,ry,col,br});
const F=(P,x,y,r,col,c2,br)=>P.push({k:'flower',x,y,r,col,c2,br});
const roots=(P,t,w,sp,col,len=6)=>{const k=Math.sin(t*8)*(w?3:0);for(const [x0,x1] of[[-1,-sp+k],[0,k*.3],[1,sp-k]])S(P,[[x0,-len],[x1,0]],2.4,col,{keep:1})};
const sw=(t,f=1.5,a=.05)=>Math.sin(t*f)*a;
const bz=(P,p0,p1,p2,w,col,ex,n=7)=>{const pt=f=>[(1-f)*(1-f)*p0[0]+2*f*(1-f)*p1[0]+f*f*p2[0],(1-f)*(1-f)*p0[1]+2*f*(1-f)*p1[1]+f*f*p2[1]];for(let i=0;i<n;i++)S(P,[pt(i/n),pt((i+1)/n)],w,col,ex);return pt};
const snow=(P,x,y,rx,ry)=>Bb(P,x,y,rx,ry,'#f4f8fc',null);
const PL={
cloudberry(t,w,a){const P=[],s=sw(t,1.4,.05);roots(P,t,w,6,'#6a4a2a',4);for(let i=0;i<5;i++)L(P,0,-3,22+H(i)*5,9,-PI/2+(i-2)*.5+s,i%2?'#4a8a3a':'#3a7a30',i%4);S(P,[[0,-4],[1,-26],[0,-38]],2.4,'#5a7a3a',{br:2});F(P,0,-42+s*8,7,'#fbf6e8','#e8c040',3);for(const [x,y] of[[-9,-16],[8,-12],[-3,-9]])Bb(P,x,y,4.6,4.4,'#f0a030',1);return P},
dwarfbirch(t,w,a){const P=[],s=sw(t,1.1,.04);roots(P,t,w,10,'#4a3a2a',5);for(const d of[-1,1])bz(P,[0,-6],[d*14,-30],[d*26+s*20,-48],5,'#d8d4c8',{br:d<0?1:2},6);S(P,[[0,-4],[0,-40]],8,'#d8d4c8',{br:3});for(const [x,y,r] of[[-24,-52,13],[0,-58,16],[24,-50,13],[-10,-40,10],[12,-38,10]])Bb(P,x+s*20,y,r,r*.8,'#a8c040',3);for(const [x,y] of[[-18,-60],[10,-66],[26,-54]])Bb(P,x+s*20,y,3,6,'#e8c060',1);return P},
reindeer(t,w,a){const P=[],s=sw(t,.9,.03);roots(P,t,w,10,'#8a8a7a',3);for(let i=0;i<9;i++){const x=-24+i*6+H(i)*3,h=18+H(i+2)*18;bz(P,[x,-3],[x+(i%2?5:-5),-h*.6],[x+(i%3-1)*6+s*10,-h],4,i%2?'#cfe0c0':'#b8d0a8',{br:i%4},4);Bb(P,x+(i%3-1)*6+s*10,-h-2,5,4,'#e8f4e0',i%4)}Bb(P,0,-6,30,8,'#a8c098',null);snow(P,-6,-36,6,3);return P},
cottongrass(t,w,a){const P=[],s=sw(t,1.5,.07);roots(P,t,w,6,'#6a6a4a',4);for(let i=0;i<7;i++){const an=-PI/2+(i-3)*.22+s;L(P,0,-2,34+H(i)*10,3.4,an,'#8aa84a',i%4)}for(const [x,h] of[[-8,52],[2,60],[10,48]]){S(P,[[x,-4],[x+s*20,-h+8]],1.6,'#7a9a3a',{br:2});Bb(P,x+s*20,-h,6.6,6.6,'#fdfdfd',3)}return P},
arcticpoppy(t,w,a){const P=[],s=sw(t,1.7,.06);roots(P,t,w,6,'#6a5a3a',4);for(let i=0;i<6;i++)L(P,0,-2,22,5,-PI/2+(i-2.5)*.55,'#7a9a4a',i%4);for(const [x,h] of[[-5,40],[5,48]]){bz(P,[x,-4],[x+s*10,-h*.6],[x+s*20,-h],1.8,'#9aaa6a',{br:2},5);F(P,x+s*20,-h-4,8.4,'#ffe040','#fff4a0',3)}return P},
larch(t,w,a){const P=[],s=sw(t,.8,.02);roots(P,t,w,12,'#4a3a2a',6);S(P,[[0,-4],[0,-190]],12,'#7a5a3a',{br:1});for(let i=0;i<7;i++){const y=-40-i*22,len=50-i*5.6;for(const d of[-1,1]){S(P,[[0,y],[d*len*.6,y-6],[d*len,y+10]],3.4,'#6a4a2a',{br:2});Bb(P,d*len*.9+s*30,y+8,len*.34,9,i%2?'#a8b44a':'#c0b848',3)}}Bb(P,s*20,-198,12,18,'#a8b44a',3);return P},
arcwillow(t,w,a){const P=[],s=sw(t,.9,.03);roots(P,t,w,12,'#4a3a2a',5);bz(P,[0,-4],[-10,-40],[-4,-70],12,'#6a5a4a',{br:1},6);bz(P,[-4,-40],[20,-70],[40,-84],8,'#6a5a4a',{br:2},6);for(const [x,y,r] of[[-24,-90,22],[0,-100,26],[30,-92,22],[44,-80,16]])Bb(P,x+s*20,y,r,r*.7,'#8aa8a0',3);for(let i=0;i<7;i++){const x=-30+i*12;Bb(P,x+s*20,-70+H(i)*14,3.4,9,'#e8e0d0',2)}return P},
rowan(t,w,a){const P=[],s=sw(t,.9,.03);roots(P,t,w,10,'#4a3a2a',5);S(P,[[0,-4],[0,-60],[-6,-96]],9,'#6a5a4a',{br:1});for(const d of[-1,1])bz(P,[0,-56],[d*20,-80],[d*34,-96],5,'#6a5a4a',{br:2},5);for(const [x,y,r] of[[-30,-104,18],[0,-116,22],[32,-102,18]]){Bb(P,x+s*20,y,r,r*.8,'#5a9a3a',3)}for(let i=0;i<10;i++)Bb(P,-34+i*7+s*20,-96-H(i)*24,3.6,3.6,'#d8302a',2);return P},
stonepine(t,w,a,o){const P=[],s=sw(t,.7,.02),v=(o&&o.v)||0;roots(P,t,w,12,'#4a3a2a',6);S(P,[[0,-4],[1,-120],[-2,-190]],14,'#6a4a3a',{br:1});for(let i=0;i<6;i++){const y=-70-i*22,len=54-i*7;for(const d of[-1,1]){S(P,[[0,y],[d*len*.6,y-4],[d*len,y+8]],4,'#5a3a2a',{br:2});for(let j=0;j<3;j++)L(P,d*len*(.5+j*.25),y+(j?6:0),20,6,-PI/2+d*(.5+j*.4)+s*2,'#2f6a3a',3);Bb(P,d*len*.9+s*30,y+6,len*.38,10,'#2a5a34',3);if(v===1)snow(P,d*len*.8,y-2,len*.4,5);if(v===2&&i<5)Bb(P,d*len*.9,y+14,6,8,'#8a5a2a',1)}}for(let i=0;i<3;i++)L(P,0,-190,26,7,-PI/2+(i-1)*.7+s*2,'#2f6a3a',3);if(v===1)snow(P,0,-196,12,5);if(v!==2)for(const [x,y] of[[-18,-94],[22,-116],[-12,-140]])Bb(P,x,y,5,7,'#8a5a2a',1);if(v===2)for(const [x,y] of[[-14,-100],[20,-120],[-10,-146],[16,-80],[-22,-130]])Bb(P,x,y,8,11,'#9a6a2a',1);return P}};
return{PL}})();

const G10ART=(()=>{const PI=Math.PI,H=x=>{const v=Math.sin(x*12.9898+7.7)*43758.5453;return v-Math.floor(v)};
const L=(P,x,y,len,wid,ang,col,br)=>P.push({k:'leaf',x,y,len,wid,ang,col,br});
const S=(P,pts,w,col,ex)=>P.push(Object.assign({k:'stem',pts,w,col},ex||{}));
const Bb=(P,x,y,rx,ry,col,br)=>P.push({k:'blob',x,y,rx,ry,col,br});
const roots=(P,t,w,sp,col,len=6)=>{const k=Math.sin(t*8)*(w?3:0);for(const [x0,x1] of[[-1,-sp+k],[0,k*.3],[1,sp-k]])S(P,[[x0,-len],[x1,0]],2.4,col,{keep:1})};
const sw=(t,f=1.5,a=.05)=>Math.sin(t*f)*a;
const bz=(P,p0,p1,p2,w,col,ex,n=7)=>{const pt=f=>[(1-f)*(1-f)*p0[0]+2*f*(1-f)*p1[0]+f*f*p2[0],(1-f)*(1-f)*p0[1]+2*f*(1-f)*p1[1]+f*f*p2[1]];for(let i=0;i<n;i++)S(P,[pt(i/n),pt((i+1)/n)],w,col,ex);return pt};
const frond=(P,x,y,len,an,col,br,n=7)=>{S(P,[[x,y],[x+Math.cos(an)*len,y+Math.sin(an)*len]],2,col,{br});for(let i=1;i<=n;i++){const f=i/(n+1),px=x+Math.cos(an)*len*f,py=y+Math.sin(an)*len*f;for(const d of[-1,1])L(P,px,py,len*.2*(1-f*.5),3,an+d*1.1,col,br)}};
const PL={
horsetail(t,w,a){const P=[],s=sw(t,1.4,.04);roots(P,t,w,6,'#6a6a4a',4);for(const x of[-9,0,9]){const h=46+H(x)*14;S(P,[[x,-3],[x+s*14,-h]],4,'#7a9a4a',{br:2});for(let j=1;j<6;j++){const y=-j*h/6;for(const d of[-1,1])S(P,[[x+s*14*j/6,y],[x+d*9+s*14*j/6,y+3]],1.2,'#5a8a3a',{br:2});Bb(P,x+s*14*j/6,y,3.4,1.6,'#4a6a2a',2)}}return P},
clubmoss(t,w,a){const P=[],s=sw(t,.9,.03);roots(P,t,w,10,'#6a6a4a',3);for(let i=0;i<9;i++){const x=-26+i*6.5;Bb(P,x,-6-H(i)*6,8,7,i%2?'#4a8a4a':'#5a9a50',i%4)}for(const x of[-16,0,16]){S(P,[[x,-8],[x+s*10,-30]],1.6,'#7a9a3a',{br:2});Bb(P,x+s*10,-34,3,7,'#e0d060',3)}return P},
zamia(t,w,a){const P=[],s=sw(t,.9,.03);roots(P,t,w,12,'#4a3a2a',5);Bb(P,0,-18,18,20,'#6a5a3a',1);for(let i=0;i<5;i++)S(P,[[-14,-22+i*8],[14,-22+i*8]],1.2,'#4a3a22',{keep:1});for(let i=0;i<8;i++)frond(P,0,-36,48+H(i)*10,-PI/2+(i-3.5)*.4+s,i%2?'#2f7a3a':'#3a8a40',i%4,6);Bb(P,0,-38,7,9,'#9a6a3a',1);return P},
liverwort(t,w,a){const P=[],s=sw(t,.9,.03);roots(P,t,w,10,'#4a6a3a',3);for(let i=0;i<7;i++){const x=-26+i*8.6;Bb(P,x,-6-H(i)*4,10,6,i%2?'#3a7a3a':'#4a8a40',i%4)}for(const x of[-14,2,18]){S(P,[[x,-8],[x+s*8,-30]],1.4,'#6a9a4a',{br:2});for(let j=0;j<5;j++)S(P,[[x+s*8,-30],[x+s*8+(j-2)*5,-36]],1.2,'#8aba5a',{br:3});Bb(P,x+s*8,-30,5,2,'#8aba5a',3)}return P},
seedfern(t,w,a){const P=[],s=sw(t,1.2,.06);roots(P,t,w,6,'#5a4a2a',4);for(let i=0;i<5;i++)frond(P,0,-3,42+H(i)*8,-PI/2+(i-2)*.7+s,'#4a9a4a',i%4,6);for(const [x,y] of[[-18,-34],[20,-30],[0,-52]])Bb(P,x,y,3.6,4.4,'#c87a2a',1);return P},
wollemi(t,w,a){const P=[],s=sw(t,.7,.02);roots(P,t,w,14,'#4a3a2a',6);S(P,[[0,-4],[0,-180]],17,'#5a4a3a',{br:1});for(let i=0;i<20;i++)Bb(P,(H(i)-.5)*14,-14-i*8.4,3.6,2.6,'#6a5a48',1);for(let i=0;i<6;i++){const y=-60-i*20,len=50-i*5;for(const d of[-1,1]){bz(P,[0,y],[d*len*.7,y-8],[d*len,y+24],5,'#5a4a3a',{br:2},4);for(let j=0;j<4;j++)L(P,d*len*(.5+j*.15),y+4+j*5,22,5,Math.PI/2+d*.4,'#3a6a3a',3)}}Bb(P,s*20,-190,10,16,'#3a6a3a',3);return P},
monkeypuzzle(t,w,a){const P=[],s=sw(t,.7,.02);roots(P,t,w,14,'#4a3a2a',6);S(P,[[0,-4],[0,-170]],14,'#4a4a42',{br:1});for(let i=0;i<8;i++){const y=-50-i*17,len=44-i*3.4;for(const d of[-1,1]){bz(P,[0,y],[d*len*.5,y-14+Math.sin(i)*8],[d*len,y-4],4.4,'#4a4a42',{br:2},4);for(let j=0;j<5;j++)L(P,d*len*(.3+j*.18),y-6,13,4,-PI/2+d*(.6+j*.2),'#2f5a3a',3)}}for(let j=0;j<5;j++)L(P,0,-172,22,5,-PI/2+(j-2)*.5+s,'#2f5a3a',3);return P},
dawnredwood(t,w,a){const P=[],s=sw(t,.8,.02);roots(P,t,w,14,'#6a4a2a',6);S(P,[[0,-4],[0,-190]],13,'#a85a2a',{br:1});for(let i=0;i<11;i++){const y=-30-i*15,len=40-i*3;for(const d of[-1,1]){S(P,[[0,y],[d*len*.7,y-2],[d*len,y+10]],2.4,'#8a4a22',{br:2});Bb(P,d*len*.8+s*25,y+6,len*.34,7,i%2?'#7aaa4a':'#8aba50',3)}}Bb(P,s*20,-198,8,14,'#7aaa4a',3);return P},
lepido(t,w,a,o){const P=[],s=sw(t,.7,.02),v=(o&&o.v)||0;roots(P,t,w,14,'#4a3a2a',6);S(P,[[0,-4],[0,-170]],18,'#6a5a3a',{br:1});for(let i=0;i<14;i++)for(const dx of[-5,5])Bb(P,dx+(i%2?2:-2),-10-i*11.4,4.6,4,i%2?'#8a6a3a':'#7a5a2e',1);
 for(const d of[-1,1]){bz(P,[0,-168],[d*20,-186],[d*38+s*20,-216],9,'#6a5a3a',{br:d<0?2:3},6);bz(P,[d*22,-186],[d*30,-204],[d*18+s*20,-240],5,'#6a5a3a',{br:d<0?2:3},5)}
 bz(P,[0,-170],[0,-200],[0,-240],7,'#6a5a3a',{br:2},5);for(const [x,y,n] of[[-38,-216,8],[38,-216,8],[-18,-240,7],[18,-240,7],[0,-246,8]]){for(let j=0;j<n;j++)L(P,x+s*20,y,28+H(j)*8,2.4,-PI/2+(j-(n-1)/2)*.4,'#3a8a4a',3)}
 if(v===1)for(const [x,y] of[[-38,-226],[38,-226],[-18,-250],[18,-250],[0,-256]])Bb(P,x,y,7,13,'#d89a3a',1);else if(v===2)for(const [x,y,r] of[[-38,-222,20],[38,-222,20],[0,-250,24]])Bb(P,x+s*20,y,r,r*.6,'#4a9a4a',3);return P}};
return{PL}})();

const SEC910=(()=>{const PI=Math.PI,H=x=>{const v=Math.sin(x*12.9898+3.3)*43758.5453;return v-Math.floor(v)};
const L=(P,x,y,len,wid,ang,col,br)=>P.push({k:'leaf',x,y,len,wid,ang,col,br});
const S=(P,pts,w,col,ex)=>P.push(Object.assign({k:'stem',pts,w,col},ex||{}));
const Bb=(P,x,y,rx,ry,col,br)=>P.push({k:'blob',x,y,rx,ry,col,br});
const F=(P,x,y,r,col,c2,br)=>P.push({k:'flower',x,y,r,col,c2,br});
const bz=(P,p0,p1,p2,w,col,ex,n=7)=>{const pt=f=>[(1-f)*(1-f)*p0[0]+2*f*(1-f)*p1[0]+f*f*p2[0],(1-f)*(1-f)*p0[1]+2*f*(1-f)*p1[1]+f*f*p2[1]];for(let i=0;i<n;i++)S(P,[pt(i/n),pt((i+1)/n)],w,col,ex);return pt};
const PL={
/* Glacier Campion: a giant moss campion cushion, domed mound of tiny leaves smothered in pink star flowers and frost */
campion(t,w,a){const P=[],s=Math.sin(t*1.2)*1.5;
 Bb(P,0,-4,86,12,'#2f6a44',null);for(let i=0;i<9;i++){const x=-72+i*18;Bb(P,x,-16-Math.sin(i*.35+.6)*6,22,16,i%2?'#3a8a50':'#2f7a44',null)}
 for(let i=0;i<7;i++){const x=-60+i*20;Bb(P,x,-38-Math.sin(i*.45+.2)*22,22,18,i%2?'#4a9a5a':'#3a8a4e',null)}
 for(let i=0;i<4;i++)Bb(P,-30+i*20,-66-Math.sin(i*.9)*3,20,14,'#4a9a5a',null);
 for(let i=0;i<34;i++){const x=-80+H(i)*160,top=-34-Math.sin(Math.max(0,Math.min(1,(x+80)/160))*PI)*40,y=top+H(i+5)*32-10;F(P,x,y+s*(i%3),6+H(i+9)*3,i%3?'#f06aa8':'#f8a0cc','#fff0a0',null)}
 for(let i=0;i<12;i++){const ph=(t*.4+H(i))%1;Bb(P,-70+H(i+3)*140,-90+ph*70,2*(1-ph)+1,2*(1-ph)+1,'#e8faff',null)}
 Bb(P,-50,-72,14,4,'#e8f4fc',null);Bb(P,20,-86,12,3.6,'#e8f4fc',null);Bb(P,60,-52,12,3.4,'#e8f4fc',null);return P},
/* Dendrosaurus: a hulking T-rex built from tree fern trunk and cycad fronds: moss-green hide, fern spine, fern-frond crest, tiny leafy arms, huge jaw */
trex(t,w,a,o){const P=[],st=w?Math.sin(t*9):0,sp=Math.sin(t*1.5)*1.2,e=(o&&o.eat)||0;
 const atk=a>0?Math.sin(a*PI):0;let bite=atk*22,tl=0,sw=0;
 if(e>0){if(e<.3)bite=Math.abs(Math.sin(e/.3*PI))*20;else if(e<.85){const q=(e-.3)/.55;tl=Math.sin(q*PI);bite=q<.5?12*tl:4*tl;sw=q}}
 const col=['#3d5a32','#334c2a','#4a6a3a'],ang=-.75*tl-.22*atk,cs=Math.cos(ang),sn=Math.sin(ang),px=34,py=-122;
 const R=(x,y)=>[px+(x-px)*cs-(y-py)*sn+atk*9,py+(x-px)*sn+(y-py)*cs+atk*4];
 const hb=(x,y,rx,ry,c)=>{const q=R(x,y);Bb(P,q[0],q[1],rx,ry,c,1)};
 /* tail: a bundle of root-vines that narrows to a point, with a flower at the tip (glows during Stampede) */
 {const tw=Math.sin(t*2)*3+st*2,tx=-134,ty=-22-st*3;for(let k=0;k<4;k++){const o2=(k-1.5)*5;bz(P,[-34,-68+o2*.5],[-74,-62+o2+sp+tw],[tx,ty],[8,7,6,5][k],['#334c2a','#3d5a32','#4a6a3a','#2f4426'][k],{br:1},8)}
 const rush=o&&o.rush;if(rush){Bb(P,tx-4,ty-2,24,24,'#ffe97a',1);Bb(P,tx-4,ty-2,17,17,'#fff6c0',1)}F(P,tx-4,ty-2,12,rush?'#ffd0e8':'#f06aa8',rush?'#fff070':'#ffe040',1)}
 /* far legs: a bundle of braided root-vines that creep forward in turn */
 for(let k=0;k<4;k++){const ph=st*(k%2?1:-1),sx=-4+(k-1.5)*5;bz(P,[sx,-66],[sx-6+ph*12+(k-1.5)*5,-36],[sx+(k-1.5)*7+ph*18,-4],6.5-k*.5,k%2?'#2f4426':'#3a5030',{br:2},6)}
 Bb(P,2+st*18,-3,16,4.5,'#3a2c1a',null);
 /* body, thick thigh, belly */
 Bb(P,-6,-78,42,34,col[0],1);Bb(P,12,-92,25,23,col[2],1);Bb(P,-14,-62,32,20,'#8a9a62',1);Bb(P,-18,-70,22,24,col[2],1);
 for(const [x,y,r] of[[-20,-100,7],[-2,-104,6],[10,-98,5],[-30,-84,6]])Bb(P,x,y,r,r*.6,'#5a7a3a',1);
 /* near legs: thick root-vines twisting down and splaying into rootlets at the ground */
 for(let k=0;k<5;k++){const ph=st*(k%2?-1:1),sx=-14+(k-2)*4.5;bz(P,[sx,-66],[sx-9-ph*12+(k-2)*3,-36],[sx-8+(k-2)*8-ph*18,-4],8.5-Math.abs(k-2)*1.2,['#4a6a3a','#3d5a32','#557a40','#3d5a32','#4a6a3a'][k],{br:3},6);
  for(const d of[-1,1])S(P,[[sx-8+(k-2)*8-ph*18,-4],[sx-8+(k-2)*8-ph*18+d*9,-1]],2.2,'#6a5030',{keep:1})}
 Bb(P,-12-st*18,-3,22,5,'#3a2c1a',null);
 /* dark fern crest along the spine */
 for(let i=0;i<10;i++){const x=-34+i*7,y=-100-Math.sin(i*.4+.3)*14;L(P,x,y,17+H(i)*5,5,-PI/2+(i-4)*.12+sp*.05,'#25562c',1)}
 /* neck */
 bz(P,[16,-94],[30,-110],[px,py],22,col[0],{br:1},5);
 /* head: skull, snout, brow ridge, jaw, teeth */
 hb(52,-134,26,16,col[2]);hb(74,-130,17,9,col[2]);hb(62,-143,10,3.2,'#2a3d22');hb(60,-120+bite,22,6,col[1]);hb(40,-121+bite*.45,11,7,col[1]);hb(74,-121+bite*.8,13,4,col[1]);hb(88,-134,2,2,'#1c2618');
 for(let i=0;i<5;i++){let q=R(50+i*6.5,-126);L(P,q[0],q[1],6.5,2.2,PI/2+ang,'#eee8d4',1);q=R(48+i*6.5,-124+bite*.9);L(P,q[0],q[1],5.5,2,-PI/2+ang,'#eee8d4',1)}
 if(sw>0){const f=sw,k=Math.sin(f*PI);Bb(P,44-26*f,-124+30*f,9*k,9*k,'#a8c070',1)}
 for(const [x,y,an] of[[8,-108,-.9],[22,-112,-.6],[-8,-96,-1.2]])L(P,x,y,22,6,an+sp*.04,'#3a8a40',1);bz(P,[-20,-60],[0,-96],[24,-86],3.2,'#6a8a3a',{br:1},5);bz(P,[-30,-88],[-8,-70],[14,-64],3,'#5a7a30',{br:1},5);
 /* small arms */
 S(P,[[22,-84],[34,-76],[40,-84]],6,col[0],{br:1});for(const x of[40,44])L(P,x,-82,7,2,.5,'#d8d0b8',1);
 {const lean=atk+(e>0&&e<.3?Math.sin(e/.3*PI):0)-.6*tl;if(Math.abs(lean)>.01)for(const q of P){const mv=(y)=>Math.max(0,(-y-60)/100);if(q.pts){q.pts=q.pts.map(([x,y])=>{const f=mv(y);return[x+lean*f*16,y+lean*f*f*12]})}else if(q.y!=null){const f=mv(q.y);q.x+=lean*f*16;q.y+=lean*f*f*12}}}
 return P}};
return{PL}})();


(()=>{const M=ART.HMAP,reg=(k,skin,head,eye,body,hb,under)=>{M.SKIN[k]=skin;M.HEAD[k]=head;M.EYE[k]=eye;M.BODY[k]=body;ART.HB[k]=hb;if(under)M.UNDER[k]=under};
reg('trekker','#f0c8a0',[0,-43,9],[6,-42],[-8,-35,17,23,'#2ac0e8'],[-18,-58,34,58]);
reg('snowmobile','#e8e8f0',[-4,-47,8.6],[3,-47],[-12,-40,14,24,'#2a2a30'],[-30,-56,56,56]);
reg('photog','#e8c0a0',[0,-43,9],[6,-43],[-9,-35,18,24,'#8a5a3a'],[-14,-60,32,60]);
reg('vlogger','#f0c8a0',[0,-43,9],[6,-43],[-9,-35,18,24,'#e8609a'],[-14,-66,50,66]);
reg('luggage','#e8c0a0',[26,-50,8.6],[29,-49],[-26,-72,48,72,'#c83a3a'],[-28,-80,60,80]);
reg('tourlead','#e0b090',[0,-52,10.6],[4,-51],[-12,-42,25,31,'#f08a2a'],[-46,-96,70,96]);
reg('hunter','#e0b090',[0,-43,9],[6,-42],[-8,-34,16,22,'#c8b070'],[-14,-58,30,58]);
reg('jeep','#d8a070',[-4,-42,8],[-1,-41],[-30,-22,60,14,'#5a7a3a'],[-30,-50,62,50]);
reg('gunner','#d8a070',[0,-43,9],[6,-42],[-9,-35,18,24,'#6a7a3a'],[-14,-60,40,60]);
reg('wrangler','#c89870',[0,-47,9.4],[7,-46],[-10,-37,21,26,'#7a5a3a'],[-14,-62,36,62]);
reg('chiefhunter','#d8b088',[0,-52,10.6],[4,-51],[-12,-42,25,31,'#d8a040'],[-24,-80,60,80])})();
(()=>{const M=ART.HMAP,reg=(k,skin,head,eye,body,hb,under)=>{M.SKIN[k]=skin;M.HEAD[k]=head;M.EYE[k]=eye;M.BODY[k]=body;ART.HB[k]=hb;if(under)M.UNDER[k]=under};
reg('hiker','#e8b890',[0,-43,9],[6,-43],[-8,-34,16,22,'#e8802a'],[-16,-58,30,58]);
reg('selfie','#f0c8a0',[0,-43,9],[6,-43],[-9,-34,18,23,'#e8609a'],[-14,-60,30,60]);
reg('runner','#d8a070',[0,-42,8.4],[6,-42],[-7,-33,14,22,'#2a8a6a'],[-12,-56,24,56]);
reg('porter','#a87040',[1,-46,9.4],[7,-46],[-9,-37,19,25,'#6a8a4a'],[-28,-80,44,80]);
reg('droner','#e8b890',[0,-43,9],[6,-43],[-8,-34,16,22,'#9aa8b4'],[-12,-76,34,76]);
reg('guidechief','#e0a878',[0,-52,11],[7,-52],[-12,-42,25,32,'#c8302a'],[-42,-96,64,96]);
reg('spelunker','#d8a070',[0,-43,9],[6,-42],[-8,-34,16,22,'#e8802a'],[-14,-58,30,58]);
reg('scrambler','#e0b090',[0,-42,8.4],[6,-41],[-7,-33,14,22,'#3a5a8a'],[-12,-56,26,56]);
reg('quarryman','#c89870',[0,-47,9.4],[7,-46],[-10,-37,20,26,'#6a6a74'],[-14,-62,34,62]);
reg('blaster','#d8a070',[0,-43,9],[6,-43],[-9,-34,18,23,'#8a6a3a'],[-14,-60,32,60]);
reg('cementbaron','#d8b088',[0,-52,10.6],[7,-51],[-12,-42,26,32,'#6a6a74'],[-18,-74,40,74])})();



/* wire art pack */

