/*§§ =========================================================================
   27. Art: Gardens 7 and 8 and their secrets    (src/js/27-art-gardens7-8.js)
   Gardens 7 and 8 plants (Betung Bamboo, Dreaming Slipper...) and the
   Cloud Weaver / Living Mountain secrets (SEC78).
   ========================================================================= §§*/
const G7ART=(()=>{const PI=Math.PI,H=x=>{const v=Math.sin(x*12.9898+5.3)*43758.5453;return v-Math.floor(v)};
const L=(P,x,y,len,wid,ang,col,br)=>P.push({k:'leaf',x,y,len,wid,ang,col,br});
const S=(P,pts,w,col,ex)=>P.push(Object.assign({k:'stem',pts,w,col},ex||{}));
const Bb=(P,x,y,rx,ry,col,br)=>P.push({k:'blob',x,y,rx,ry,col,br});
const F=(P,x,y,r,col,c2,br)=>P.push({k:'flower',x,y,r,col,c2,br});
const roots=(P,t,w,sp,col,len=6)=>{const k=Math.sin(t*8)*(w?3:0);for(const [x0,x1] of[[-1,-sp+k],[0,k*.3],[1,sp-k]])S(P,[[x0,-len],[x1,0]],2.4,col,{keep:1})};
const sw=(t,f=1.5,a=.05)=>Math.sin(t*f)*a;
const bz=(P,p0,p1,p2,w,col,ex,n=7)=>{const pt=f=>[(1-f)*(1-f)*p0[0]+2*f*(1-f)*p1[0]+f*f*p2[0],(1-f)*(1-f)*p0[1]+2*f*(1-f)*p1[1]+f*f*p2[1]];for(let i=0;i<n;i++)S(P,[pt(i/n),pt((i+1)/n)],w,col,ex);return pt};
const G=['#3f9a3f','#4aaa4a','#2f8a38'],D=['#2f6a44','#3a7a4a','#285a3a'];
const glow=(P,x,y,r,col)=>{Bb(P,x,y,r,r,col+'22',null);Bb(P,x,y,r*.66,r*.66,col+'33',null)};
const PL={
/* RARE. Kinabalu Rhododendron (shooter): dark glossy leaves, clusters of orange-red trumpets */
rhodo(t,w,a){const P=[],s=sw(t,1.4,.05);roots(P,t,w,5,'#5a4a32',3);
 for(const d of[-1,0,1])S(P,[[d*2,-3],[d*6+s*8*d,-18],[d*14+s*10*d,-30]],2.4,'#5a3a22',{br:1});
 for(let i=0;i<9;i++){const an=-PI/2+(i-4)*.42;L(P,(i-4)*3,-16-Math.abs(i-4)*1.5,16,6,an,D[i%3],i%4)}
 for(const [x,y,br] of[[-14,-32,1],[0,-38,2],[14,-30,3],[-6,-26,0]]){for(let k=0;k<5;k++){const an=k*1.26+x;F(P,x+Math.cos(an)*3.4,y+Math.sin(an)*3,3.6,'#e8502a','#f8a060',br)}Bb(P,x,y,1.6,1.6,'#ffe08a',br)}return P},
/* RARE. Tree Fern (tank): fibrous trunk and a crown of arching fronds */
treefern(t,w,a){const P=[],s=sw(t,1.2,.04);roots(P,t,w,7,'#5a4a32',3);
 S(P,[[0,0],[1,-30],[0,-62]],11,'#6a4a2e',{keep:1});S(P,[[-2,-4],[-1,-30],[-2,-60]],4,'#8a6a42',{keep:1});for(let i=0;i<7;i++)Bb(P,Math.sin(i*2)*3,-8-i*8,2.4,1.4,'#4a3220',null);
 for(let i=0;i<11;i++){const an=-PI/2+(i-5)*.36+s*(i-5)*.3,ln=36+H(i)*8-Math.abs(i-5)*1.6;L(P,0,-62,ln,8,an,i%2?'#4a9a4a':'#3a8a3c',i%4);if(i%2)L(P,0,-62,ln*.7,5,an+.1,'#5aaa5a',(i+1)%4)}
 Bb(P,0,-62,4,4,'#8a6a42',null);return P},
/* RARE. Old Man's Beard (slow aura): a lichen-draped bare branch with long pale hanging strands */
usnea(t,w,a){const P=[],s=sw(t,1.6,.07);roots(P,t,w,4,'#5a4a32',3);
 S(P,[[0,-2],[-2,-30],[4,-50]],4,'#6a5a46',{br:1});S(P,[[-1,-34],[-16,-44],[-24,-40]],2.6,'#6a5a46',{br:2});S(P,[[2,-44],[16,-54],[24,-50]],2.6,'#6a5a46',{br:3});
 for(let i=0;i<12;i++){const x=-24+i*4.4,y=-40-(i<6?(6-i)*.2:(i-6)*1.6);S(P,[[x,y],[x+Math.sin(t*1.4+i)*2.6,y+14],[x+Math.sin(t*1.4+i)*4+s*8,y+26+H(i)*10]],2,i%2?'#b8d09a':'#9ab87a',{br:(i%4)})}
 for(let i=0;i<5;i++)Bb(P,-18+i*9,-42+H(i)*6,3.4,2,'#6a9a5a',null);return P},
/* RARE. Mountain Ginger (healer): tall reed leaves and a pink cone-flower, soft green healing glints */
gingerm(t,w,a){const P=[],s=sw(t,1.3,.05);roots(P,t,w,5,'#5a4a32',3);
 for(let i=0;i<6;i++)L(P,(i-2.5)*3,-3,38-Math.abs(i-2.5)*3,6,-PI/2+(i-2.5)*.3+s*(i-2.5),G[i%3],i%4);
 S(P,[[2,-3],[3,-26],[2,-44]],2.4,'#6aa04a',{br:2});for(let i=0;i<5;i++){const y=-44+i*2.8;L(P,2,y,8-i*.6,3.4,-PI/2-1+i*.45,i%2?'#e8508a':'#f070a0',2);L(P,2,y,8-i*.6,3.4,-PI/2+1-i*.45,i%2?'#f070a0':'#e8508a',2)}
 Bb(P,2,-48,3,3,'#ffe08a',2);return P},
/* RARE. Kinabalu Balsam (shover): bushy pink flowers and swollen green pods that pop */
balsam(t,w,a){const P=[],s=sw(t,1.5,.06);roots(P,t,w,4,'#5a4a32',3);
 S(P,[[0,-2],[1,-14],[0,-26]],3,'#5a9a3a',{br:1});for(let i=0;i<8;i++)L(P,0,-6-i*2.4,13,5,i%2?-.2:PI+.2,G[i%3],i%4);
 for(const [x,y,br] of[[-10,-30,1],[8,-34,2],[0,-22,3]]){F(P,x,y,4.6,'#f070b0','#fff0f8',br);Bb(P,x+6,y+6,2.6,5,'#8ac060',br)}return P},
/* EPIC. Mossy Oak (guard tank): a stout old oak, trunk and bough cloaked in moss, wide dark crown, lichen beards */
mossoak(t,w,a){const P=[],s=sw(t,.9,.025);roots(P,t,w,12,'#5a4a32',6);
 for(const d of[-1,1])S(P,[[d*4,-34],[d*14,-16],[d*18,0]],6,'#4a3a2a',{keep:1});S(P,[[0,0],[2,-40],[0,-70]],18,'#5a4a36',{keep:1});S(P,[[0,-60],[-26,-84],[-38,-92]],9,'#5a4a36',{br:1});S(P,[[2,-64],[28,-86],[40,-94]],9,'#5a4a36',{br:2});
 for(let i=0;i<9;i++)Bb(P,Math.sin(i*3)*10,-6-i*7.4,6+H(i)*3,4,i%2?'#5a9a4a':'#4a8a3c',null);
 for(const [x,y,rx,ry,col,br] of[[-8,-110,34,22,'#2f6a44',1],[14,-118,36,24,'#3a7a4a',2],[-34,-98,22,15,'#285a3a',1],[38,-100,22,15,'#285a3a',3],[0,-130,24,15,'#4a8a5a',2]])Bb(P,x+s*40,y,rx,ry,col,br);
 for(let i=0;i<7;i++)S(P,[[-40+i*13,-92],[-40+i*13+Math.sin(t*1.2+i)*3,-78],[-40+i*13+Math.sin(t*1.2+i)*5,-62-H(i)*12]],2,'#b8d09a',{br:i%4});return P},
/* EPIC. Moonbell (light support): a slender stem of big pale bell flowers that glow and light the area around them */
moonbell(t,w,a){const P=[],s=sw(t,1.2,.05),p=.75+.25*Math.sin(t*2.2);roots(P,t,w,5,'#5a4a32',3);
 S(P,[[0,-2],[3,-34],[-2,-66],[2,-92]],3,'#5a9a5a',{br:1});for(let i=0;i<5;i++)L(P,0,-8-i*4,15,5,i%2?-.3:PI+.3,G[i%3],i%4);
 for(const [x,y,br] of[[-10,-70,1],[12,-84,2],[-4,-96,3],[10,-54,0],[-14,-48,1]]){S(P,[[x*.2,y-8],[x*.7,y-12],[x,y-4]],1.6,'#5a9a5a',{br});Bb(P,x,y+2,6,8,'#e8f6ff',br);Bb(P,x,y+8,7,2.4,'#bfe0f8',br);Bb(P,x,y+3,2.6,4,'#ffffff',br)}return P},
/* EPIC. Kinabalu Pitcher (trap): a big pink and cream pitcher with a ringed red mouth and a lid, on a climbing stem */
cloudpitcher(t,w,a){const P=[],s=sw(t,1.3,.05);roots(P,t,w,6,'#5a4a32',3);
 for(let i=0;i<7;i++)L(P,0,-4,26,6,-PI/2+(i-3)*.45,G[i%3],i%4);S(P,[[0,-4],[8+s*10,-34],[-2,-60]],2,'#4a8a3a',{br:1});
 for(const [x,y,r,h,br] of[[-18,-22,11,18,1],[18,-44,13,22,2],[0,-62,9,14,3]]){S(P,[[x*.2,y-14],[x*.6,y-20],[x,y-h*.4]],1.6,'#6a9a3a',{br});Bb(P,x,y,r,h,'#f4d0c0',br);for(let k=0;k<5;k++)Bb(P,x+(H(k+x)-.5)*r*1.2,y+(H(k+3+x)-.5)*h,1.6,1.6,'#c83a3a',br);Bb(P,x,y-h*.92,r*1.05,r*.34,'#d83a4a',br);Bb(P,x,y-h*.9,r*.66,r*.18,'#3a1a22',br);L(P,x+r*.5,y-h*.98,r*1.5,r*.8,-PI/2-.4,'#e8b8a0',br)}return P},
/* MYTHIC. Betung Bamboo (cheap early fast tank): a tight clump of thick jointed culms with arching leaf plumes */
betung(t,w,a,o){const P=[],s=sw(t,1.7,.05),v=(o&&o.v)||0;roots(P,t,w,10,'#6a5a3a',6);
 for(let i=0;i<5;i++){const x=(i-2)*8,h=96+H(i)*28-Math.abs(i-2)*6,lean=(i-2)*3+s*h*.25;const top=[x+lean,-h];S(P,[[x,0],[x+lean*.4,-h*.5],top],9-Math.abs(i-2)*.8,i%2?'#7aa83a':'#6a9a30',{br:i%4+0});
  for(let n=1;n<7;n++){const f=n/7;Bb(P,x+lean*f*f*.9+(f<.5?0:lean*.1),-h*f,5.4-Math.abs(i-2)*.4,1.5,'#3a5a1a',null)}
  for(let k=0;k<6;k++){const an=-PI/2+(k-2.5)*.7+s*(k-2.5);L(P,top[0],top[1]+4+(k%2)*5,26-Math.abs(k-2.5)*2,4.6,an,k%2?'#4a9a3a':'#3a8a30',(i+k)%4)}}
 if(v===2)for(const x of[-18,18]){S(P,[[x,0],[x*.9,-22],[x*.8,-44]],7,'#9ab850',{keep:1});L(P,x*.8,-44,9,5,-PI/2,'#6a8a30',null)}
 if(v===1)for(let i=0;i<6;i++)F(P,-16+i*6.4,-110+H(i)*16,2.4,'#f8e8a0','#fff8d8',i%4);return P}};
return{PL}})();

const G8ART=(()=>{const PI=Math.PI,H=x=>{const v=Math.sin(x*12.9898+9.1)*43758.5453;return v-Math.floor(v)};
const L=(P,x,y,len,wid,ang,col,br)=>P.push({k:'leaf',x,y,len,wid,ang,col,br});
const S=(P,pts,w,col,ex)=>P.push(Object.assign({k:'stem',pts,w,col},ex||{}));
const Bb=(P,x,y,rx,ry,col,br)=>P.push({k:'blob',x,y,rx,ry,col,br});
const F=(P,x,y,r,col,c2,br)=>P.push({k:'flower',x,y,r,col,c2,br});
const roots=(P,t,w,sp,col,len=6)=>{const k=Math.sin(t*8)*(w?3:0);for(const [x0,x1] of[[-1,-sp+k],[0,k*.3],[1,sp-k]])S(P,[[x0,-len],[x1,0]],2.4,col,{keep:1})};
const sw=(t,f=1.5,a=.05)=>Math.sin(t*f)*a;
const bz=(P,p0,p1,p2,w,col,ex,n=7)=>{const pt=f=>[(1-f)*(1-f)*p0[0]+2*f*(1-f)*p1[0]+f*f*p2[0],(1-f)*(1-f)*p0[1]+2*f*(1-f)*p1[1]+f*f*p2[1]];for(let i=0;i<n;i++)S(P,[pt(i/n),pt((i+1)/n)],w,col,ex);return pt};
const G=['#3f9a3f','#4aaa4a','#2f8a38'];
const glow=(P,x,y,r,col)=>{Bb(P,x,y,r,r,col+'22',null);Bb(P,x,y,r*.66,r*.66,col+'33',null)};
const PL={
/* RARE. Maidenhair Fern (healer): fine black stems carrying many little fan-shaped leaflets, each on its own stalk */
maidenhair(t,w,a){const P=[],s=sw(t,1.3,.06);roots(P,t,w,5,'#5a4a32',3);Bb(P,0,-5,7,4,'#3a4a3a',null);
 for(let i=0;i<6;i++){const an=-PI/2+(i-2.5)*.42+s*(i-2.5),ln=34-Math.abs(i-2.5)*3;const ex=Math.cos(an)*ln,ey=Math.sin(an)*ln;S(P,[[0,-4],[ex*.5,-4+ey*.5],[ex,-4+ey]],2,'#2a2a2a',{br:i%4});
  for(let k=0;k<6;k++){const f=.3+k*.12,px=ex*f,py=-4+ey*f,d=k%2?1:-1;S(P,[[px,py],[px+d*3,py-1]],1,'#2a2a2a',{br:i%4});Bb(P,px+d*5,py-1,4.2,3.6,k%2?'#6ac070':'#5ab060',i%4)}Bb(P,ex,-4+ey,4.6,4,'#7ad080',i%4)}return P},
/* RARE. Karst Begonia (shooter): big lopsided silver-spotted leaves, a spray of pink flowers on a red stalk */
begonia(t,w,a){const P=[],s=sw(t,1.4,.05);roots(P,t,w,5,'#5a4a32',3);
 for(let i=0;i<5;i++){const an=-PI/2+(i-2)*.55;L(P,0,-3,22,10,an,i%2?'#3a8a5a':'#2f7a4c',i%4);for(let k=0;k<4;k++)Bb(P,Math.cos(an)*(8+k*3.6),-3+Math.sin(an)*(8+k*3.6),1.4,1.4,'#c8e8d0',i%4)}
 Bb(P,0,-6,3.4,3,'#2f7a4c',null);S(P,[[0,-6],[3,-30],[1,-44]],2.4,'#c85a7a',{br:2});for(const [dx,dy] of[[-7,4],[7,2],[0,-5],[-3,10],[5,10]]){S(P,[[1,-44],[1+dx*.5,-44+dy*.5-3],[1+dx,-44+dy-3]],1.4,'#c85a7a',{br:2});F(P,1+dx,-44+dy-4,3.6,'#f07aa0','#fff0f4',2)}return P},
/* RARE. Elephant Ear (tank): enormous arrow-shaped leaves on thick stalks */
elephant(t,w,a){const P=[],s=sw(t,1.1,.04);roots(P,t,w,8,'#5a4a32',4);
 for(const [x,h,an,sz,br] of[[-10,34,-.55,24,1],[2,44,-.1,28,2],[12,32,.45,22,3]]){S(P,[[x,-2],[x+an*10,-h*.6],[x+an*20+s*10,-h]],4.4,'#6aa04a',{br});const tx=x+an*20+s*10;L(P,tx,-h,sz,sz*.62,-PI/2+an*1.4,'#2f8a48',br);L(P,tx,-h,sz*.8,sz*.34,-PI/2+an*1.4,'#4aaa64',br)}return P},
/* RARE. Waxy Hoya (slows): trailing vine with thick glossy leaves and domed clusters of waxy star flowers on stalks */
hoya(t,w,a){const P=[],s=sw(t,1.5,.06);roots(P,t,w,4,'#5a4a32',3);
 const V=bz(P,[0,-2],[-12,-24],[-2,-56],2.6,'#5a7a3a',{br:1},8);
 for(let i=0;i<7;i++){const [vx,vy]=V((i+1)/8),d=i%2?1:-1;L(P,vx,vy,12,5.6,d>0?-.35:PI+.35,'#2f7a44',i%4)}
 for(const [f,dx,dy,br] of[[.9,-10,-6,1],[.62,12,-4,2],[.36,-12,-2,3]]){const [vx,vy]=V(f);S(P,[[vx,vy],[vx+dx*.6,vy+dy-2],[vx+dx,vy+dy]],1.8,'#5a7a3a',{br});for(let k=0;k<7;k++){const an=k*.9;F(P,vx+dx+Math.cos(an)*4.4,vy+dy+Math.sin(an)*3.6,3.2,'#f8c8d8','#c8305a',br)}F(P,vx+dx,vy+dy,3.2,'#fff0f4','#c8305a',br)}
 for(let i=0;i<3;i++){const [vx,vy]=V(.3+i*.2);S(P,[[vx,vy],[vx-4+s*8,vy+14],[vx-3+s*10,vy+28]],1.6,'#5a7a3a',{br:i%4})}return P},
/* RARE. Cave Violet (weakens): crinkled velvety leaves and nodding purple tube flowers on stalks from the centre */
caveviolet(t,w,a){const P=[],s=sw(t,1.4,.05);roots(P,t,w,5,'#5a4a32',3);
 for(let i=0;i<7;i++)L(P,0,-3,17,7,-PI/2+(i-3)*.5,i%2?'#4a7a4a':'#3a6a3c',i%4);Bb(P,0,-6,4,3,'#3a6a3c',null);
 for(const [x,y,br] of[[-10,-34,1],[8,-40,2],[-1,-28,3]]){S(P,[[0,-6],[x*.4,(y-6)*.5],[x,y+3]],2.2,'#7a5a8a',{br});Bb(P,x,y,4.6,6.4,'#9a5ad0',br);Bb(P,x+.6,y+4.4,2.6,3.2,'#e8d0f8',br);Bb(P,x,y-3,3,2.4,'#c8a0f0',br)}return P},
/* EPIC. Boulder Fig (guard tank): a fig whose roots clasp a grey limestone boulder like fingers, trunk growing out of the top */
karstfig(t,w,a){const P=[],s=sw(t,.9,.025);roots(P,t,w,12,'#6a5a46',6);
 Bb(P,0,-22,34,24,'#8a8a96',null);Bb(P,-8,-30,20,12,'#a8a8b4',null);Bb(P,14,-14,14,9,'#7a7a86',null);
 for(let i=0;i<9;i++){const x=-28+i*7;S(P,[[x*.3,-62],[x*.8+(i%2?2:-2),-38],[x,-6]],3.4,i%2?'#6a4a32':'#5a3a26',{keep:1})}
 S(P,[[0,-50],[1,-80],[0,-106]],13,'#6a4a32',{keep:1});S(P,[[0,-96],[-20,-108],[-30,-112]],6,'#6a4a32',{br:1});S(P,[[0,-98],[22,-110],[32,-114]],6,'#6a4a32',{br:2});
 for(const [x,y,rx,ry,col,br] of[[0,-124,28,18,'#2f7a44',1],[20,-120,22,14,'#3a8a50',2],[-24,-116,18,12,'#2a6a3c',3]])Bb(P,x+s*30,y,rx,ry,col,br);
 for(let i=0;i<5;i++)S(P,[[-26+i*13,-108],[-26+i*13+Math.sin(t+i)*2,-92],[-26+i*13+Math.sin(t+i)*4,-76]],2,'#6a4a32',{br:i%4});return P},
/* EPIC. Glowvine (light support): a hanging vine strung with glowing teal bulbs on short stalks that light the cave around it */
glowvine(t,w,a){const P=[],s=sw(t,1.3,.05);roots(P,t,w,5,'#5a4a32',3);
 const V=bz(P,[0,-2],[-12,-58],[2,-102],3.4,'#3a6a5a',{br:1},10);for(let i=0;i<7;i++){const [vx,vy]=V((i+1)/8);L(P,vx,vy,13,5,i%2?-.3:PI+.3,'#2f7a6c',i%4)}
 for(const [f,d,br] of[[.95,1,2],[.8,-1,1],[.66,1,2],[.52,-1,3],[.38,1,0],[.24,-1,1]]){const [vx,vy]=V(f);S(P,[[vx,vy],[vx+d*7,vy+3],[vx+d*10,vy+9]],2,'#3a6a5a',{br});Bb(P,vx+d*10,vy+15,5.4,6.8,'#aaffe8',br);Bb(P,vx+d*9,vy+13,2.4,3,'#f0fff8',br)}return P},
/* EPIC. Cave Cycad (ranged): stout scaly trunk, a crown of stiff feather fronds and an orange cone that fires seeds */
cycad(t,w,a){const P=[],s=sw(t,1,.03);roots(P,t,w,8,'#5a4a32',5);
 S(P,[[0,0],[2,-26],[0,-50]],14,'#5a4a3a',{keep:1});for(let i=0;i<6;i++)Bb(P,Math.sin(i*2)*3,-6-i*8,6,2.4,'#3a2e22',null);
 for(let i=0;i<13;i++){const an=-PI/2+(i-6)*.3+s*(i-6)*.3,ln=44+H(i)*8-Math.abs(i-6)*2.6;L(P,0,-50,ln,6,an,i%2?'#3a8a4a':'#2f7a3c',i%4);L(P,0,-50,ln*.8,3,an+.04,'#5aaa5a',(i+1)%4)}
 Bb(P,4,-56,7,11,'#e8802a',2);Bb(P,3,-58,3.4,6,'#f8b060',2);return P},
/* MYTHIC. Dreaming Slipper (weakens humans a lot): a huge slipper orchid, pouch lip, long twisted petals, dorsal hood; sleepy spore motes drift */
slipper(t,w,a,o){const P=[],s=sw(t,1.1,.04),v=(o&&o.v)||0;roots(P,t,w,10,'#5a4a32',5);
 for(let i=0;i<9;i++){const an=-PI/2+(i-4)*.38;L(P,0,-3,50+H(i)*8-Math.abs(i-4)*3,8,an,i%2?'#3a8a4a':'#2f7a3c',i%4);if(i%3==0)L(P,0,-3,36,2.6,an,'#7ac080',(i+1)%4)}
 bz(P,[0,-6],[-2,-70],[6,-122],5.4,'#5a7a3a',{br:3},9);for(let i=0;i<3;i++)Bb(P,2,-40-i*22,5,2,'#3a5a2a',null);
 const fx=6,fy=-132;Bb(P,fx,fy+6,7,8,'#5a7a3a',3);
 for(const d of[-1,1])bz(P,[fx,fy+2],[fx+d*40,fy-4+Math.sin(t*1.2)*3],[fx+d*58,fy+26+Math.sin(t*1.2+d)*4],9,'#c8b05a',{br:3},8);
 for(const d of[-1,1])bz(P,[fx,fy+2],[fx+d*38,fy+2],[fx+d*52,fy+20],4.4,'#8a2a3a',{br:3},7);
 Bb(P,fx,fy-18,15,24,'#f4f0e0',3);for(let i=0;i<5;i++)S(P,[[fx-10+i*5,fy-34],[fx-10+i*5,fy-18],[fx-10+i*5,fy-4]],1.4,'#4a8a3a',{br:3});
 Bb(P,fx+4,fy+16,16,20,'#e8d870',3);Bb(P,fx+8,fy+22,9,11,'#c8b440',3);Bb(P,fx+4,fy+6,10,3.4,'#7a2a3a',3);for(let i=0;i<6;i++)S(P,[[fx-2+i*2.4,fy+10],[fx-1+i*2.4,fy+22]],1,'#8a2a3a',{br:3});Bb(P,fx,fy,6,5,'#7a4a8a',3);
 if(v>=1)for(let i=0;i<10;i++){const ph=(t*.35+H(i))%1;Bb(P,fx+Math.sin(ph*6+i)*34,fy-10+ph*-40-ph*20,2.4*(1-ph),2.4*(1-ph),'#c8a0f0',null)}return P}};
return{PL}})();

/* Rootbound art PALETTE: secret plants for Worlds 7 and 8 (Cloud Weaver, Living Mountain). Not wired into the game. */
const SEC78=(()=>{const PI=Math.PI,H=x=>{const v=Math.sin(x*12.9898+5.3)*43758.5453;return v-Math.floor(v)};
const L=(P,x,y,len,wid,ang,col,br)=>P.push({k:'leaf',x,y,len,wid,ang,col,br});
const S=(P,pts,w,col,ex)=>P.push(Object.assign({k:'stem',pts,w,col},ex||{}));
const Bb=(P,x,y,rx,ry,col,br)=>P.push({k:'blob',x,y,rx,ry,col,br});
const F=(P,x,y,r,col,c2,br)=>P.push({k:'flower',x,y,r,col,c2,br});
const sw=(t,f=1.5,a=.05)=>Math.sin(t*f)*a;
const bz=(P,p0,p1,p2,w,col,ex,n=7)=>{const pt=f=>[(1-f)*(1-f)*p0[0]+2*f*(1-f)*p1[0]+f*f*p2[0],(1-f)*(1-f)*p0[1]+2*f*(1-f)*p1[1]+f*f*p2[1]];for(let i=0;i<n;i++)S(P,[pt(i/n),pt((i+1)/n)],w,col,ex);return pt};
const PL={
/* SECRET (World 7). Cloud Weaver: a colossal mossy tree whose crown is a living cloud, with veils of moss, rain curtains and threads of mist */
cloudweaver(t,w,a){const P=[],s=sw(t,.8,.03),br=Math.sin(t*1.2)*3;
 for(let i=0;i<7;i++){const d=i<3?-1:1,k=(i%3)+1;S(P,[[d*8,-90],[d*(30+k*12),-30],[d*(46+k*18),0]],10-k*1.6,i%2?'#5a4a36':'#4a3a2a',{keep:1})}
 S(P,[[0,0],[3,-80],[0,-170]],44,'#5a4a36',{keep:1});S(P,[[-8,-6],[-5,-80],[-8,-160]],14,'#6a5a46',{keep:1});
 for(let i=0;i<10;i++)Bb(P,Math.sin(i*2.3)*16,-14-i*15,8+H(i)*5,5,i%2?'#5a9a4a':'#4a8a3c',null);
 for(const d of[-1,1])S(P,[[d*10,-150],[d*50,-170],[d*84,-176]],14,'#5a4a36',{br:d<0?1:2});
 const pf=[[0,-250,58,34,'#f4f8fa'],[-60,-226,44,28,'#e4ecf0'],[62,-228,46,28,'#e4ecf0'],[-96,-196,32,20,'#d0dce4'],[98,-198,32,20,'#d0dce4'],[-34,-196,42,22,'#d8e4ea'],[40,-198,42,22,'#d8e4ea'],[0,-210,50,24,'#c8d6de'],[-20,-274,34,20,'#fafcfd'],[30,-268,34,20,'#fafcfd']];
 pf.forEach(([x,y,rx,ry,col],i)=>Bb(P,x*1.4+Math.sin(t*.7+i)*3+s*20,y+br*(i%2?1:-1)*.4,rx*1.3,ry,col,(i%3)+1));
 for(const [x,y,rx,ry] of[[-100,-184,24,10],[-56,-184,26,10],[-14,-186,26,10],[28,-186,26,10],[70,-186,26,10],[110,-184,24,10]])Bb(P,x,y+br*.3,rx,ry,'#3a7a52',null);
 for(let i=0;i<18;i++){const x=-130+i*15.3,y0=-188+Math.abs(i-8.5)*1.2;S(P,[[x,y0],[x+Math.sin(t*1.1+i)*3,y0+36],[x+Math.sin(t*1.1+i)*5+s*20,y0+66+H(i)*34]],2.6,i%2?'#b8d09a':'#9ab87a',{br:(i%4)})}
 for(let i=0;i<22;i++){const x=-124+(i*11.3),y=-176+((t*70+i*53)%170);S(P,[[x,y],[x-3,y+10]],1.6,'#bfe0f8',{br:0})}
 for(const [x,y] of[[-118,-212],[-72,-240],[-30,-262],[24,-266],[74,-242],[118,-212],[-6,-226],[40,-224],[-60,-208]])F(P,x,y+br*.3,5,'#bfe8ff','#ffffff',2);
 return P},
/* SECRET (World 8). Living Mountain: a banded limestone spire with a gnarled tree on its crown, roots clasping its sides, a glowing cave mouth, crystal veins; rocks fall when it attacks */
livingmtn(t,w,a){const P=[],s=sw(t,.7,.02),br=Math.sin(t*1.1)*1.6;
 const cols=['#d0ccbc','#bcb8a8','#d8d4c4','#a8a494'];
 for(let i=0;i<7;i++)Bb(P,-62,-4-i*21,30-i*3.2,24,i%2?'#9a968a':'#a8a498',null);
 for(let i=0;i<11;i++){const y=-4-i*23,rx=62-i*3.9+(H(i)-.5)*4;Bb(P,(H(i+4)-.5)*6,y,rx,27,cols[Math.floor(i/2)%4],null)}
 Bb(P,0,-250,22,20,'#d8d4c4',null);Bb(P,-5,-254,12,9,'#e8e4d4',null);
 for(let j=0;j<9;j++){const y=-16-j*26,rx=56-j*4;S(P,[[-rx,y+3],[0,y-3],[rx,y+3]],1.8,'#9a9686',{keep:1})}
 for(const x of[-30,-12,8,26,40])S(P,[[x,-6],[x+(x>0?-3:3),-100],[x*.4,-226]],2,'#8a8678',{keep:1});
 for(const [x,y,rx,ry] of[[-44,-70,16,7],[30,-124,18,7],[-24,-174,15,6],[20,-206,13,5]])Bb(P,x,y,rx,ry,'#5a8a4a',null);
 for(const [x,y] of[[-52,-98],[46,-60],[-40,-146],[38,-176],[8,-120]]){Bb(P,x,y,5,8,'#7af0e0',null);Bb(P,x-1,y-1,2,4,'#e0fffa',null)}
 Bb(P,4,-22,24,26,'#2a2a3a',null);Bb(P,4,-20,17,19,'#3a8a8a',null);Bb(P,4,-18,10,12,'#8afff0',null);
 for(const d of[-1,1])bz(P,[d*12,-250],[d*44,-236],[d*38,-176],8,'#5a4a32',{br:d<0?1:2},7);
 S(P,[[0,-244],[2,-268],[0,-290]],14,'#5a4a32',{br:1});S(P,[[0,-270],[-24,-282],[-34,-286]],6,'#5a4a32',{br:2});S(P,[[0,-272],[24,-286],[34,-292]],6,'#5a4a32',{br:3});
 for(const [x,y,rx,ry,col,b] of[[0,-306,30,18,'#2f7a44',1],[22,-300,20,13,'#3a8a50',2],[-26,-298,18,12,'#2a6a3c',3]])Bb(P,x+s*30,y+br,rx,ry,col,b);
 {const sh=w?Math.sin(t*7):0,off=y=>sh*(-y)/55;if(w){for(const e of P){if(e.k==='stem')e.pts=e.pts.map(([x,y])=>[x+off(y),y]);else e.x+=off(e.y)}for(const d of[-1,1])Bb(P,d*(58+sh*3),-3-Math.abs(Math.sin(t*7+d))*5,5,3.5,'#a8a494',null);Bb(P,sh*4,-4,70+Math.abs(sh)*3,8-Math.abs(sh)*2,'#b8b4a4',null)}}
 if(a>0){const f=1-a;for(let i=0;i<7;i++){const x=(i-3)*30+(H(i)-.5)*14,y=-300+f*(300+i*10)*(.7+.05*i);const r=7+H(i+2)*6;Bb(P,x,Math.min(-r*.6,y),r,r*.85,i%2?'#a8a494':'#8a8678',null)}if(f>.55)Bb(P,0,-6,90,12,'#c8c4b4',null)}
 return P}};
return{PL}})();


/* Rootbound art: World 9 (Frostbite Tundra) and World 10 (Primeval Basin): humans, backgrounds, bases. */
