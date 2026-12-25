/*§§ =========================================================================
   26. Art: Worlds 7 and 8    (src/js/26-art-worlds7-8.js)
   World 7 Cloud Forest (fog) and World 8 Limestone Karst (darkness):
   humans and backgrounds.
   ========================================================================= §§*/
const W7ART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+7.1)*43758.5453;return v-Math.floor(v)};
const HUM={
/* Day Hiker: orange shell jacket, bobble beanie, big blue rucksack, swings a trekking pole */
hiker(c,t,w,a){legs(c,t*1.1,w,'#7a6a4a',-4,4,11,'#4a3a2a');rr(c,-15,-36,9,20,3,'#3a6aa8');rr(c,-8,-34,16,22,5,'#e8802a');rr(c,-8,-20,16,3,1,'#c86010');
 ell(c,0,-43,9,9,'#e8b890');c.beginPath();c.ellipse(0,-47,9.6,6,0,PI,TAU);c.fillStyle='#c8302a';c.fill();rr(c,-9.6,-48,19.2,3.4,1.6,'#fbf6e8');ell(c,0,-55,3,3,'#fbf6e8');eyes(c,3,-43,2,5,'mad');
 c.save();c.translate(5,-29);c.rotate(-.7+a*2.4);c.strokeStyle='#e8802a';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,9);c.stroke();c.strokeStyle='#8a8a8a';c.lineWidth=1.6;c.beginPath();c.moveTo(0,8);c.lineTo(3,34);c.stroke();ell(c,3,35,2.4,1.4,'#444');c.restore()},
/* Selfie Tourist (ranged): pink puffer jacket, sun hat, a selfie stick whose phone flashes */
selfie(c,t,w,a){legs(c,t,w,'#2a2a3a',-4,4,10,'#fbf6e8');rr(c,-9,-34,18,23,7,'#e8609a');rr(c,-9,-24,18,3,1.5,'#c8407a');
 ell(c,0,-43,9,9,'#f0c8a0');c.beginPath();c.ellipse(0,-47,14,3.6,0,0,TAU);c.fillStyle='#f4e0a0';c.fill();c.beginPath();c.ellipse(0,-49,8,6,0,PI,TAU);c.fillStyle='#f4e0a0';c.fill();rr(c,-8,-50,16,2.4,1,'#e8609a');
 rr(c,-1,-45,9,3.6,1.8,'#1a1a1a');c.fillStyle='#fff';c.fillRect(1,-44.6,2,1);
 c.save();c.translate(5,-30);c.rotate(-1.2+a*.7);c.strokeStyle='#e8609a';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,9);c.stroke();c.strokeStyle='#9a9aa4';c.lineWidth=1.8;c.beginPath();c.moveTo(0,8);c.lineTo(2,30);c.stroke();rr(c,-3,27,7,11,1.6,'#2a2a3a');rr(c,-2,28,5,8,1,'#8ad0f0');
 if(a>.35){c.globalAlpha=Math.min(1,(a-.35)*3);ell(c,0,32,13,13,'#fff');c.globalAlpha=1}c.restore()},
/* Trail Runner (fast): neon vest, headband, tiny shorts, bottle on the hip */
runner(c,t,w,a){const k=w?Math.sin(t*14)*6:0;c.strokeStyle='#e8d84a';c.lineWidth=3.6;c.lineCap='round';c.beginPath();c.moveTo(-3,-12);c.lineTo(-3+k,0);c.moveTo(3,-12);c.lineTo(3-k,0);c.stroke();ell(c,-1+k,0,4.4,2.2,'#e8302a');ell(c,5-k,0,4.4,2.2,'#e8302a');
 rr(c,-7,-33,14,22,5,'#2a8a6a');rr(c,-7,-30,14,5,2,'#d8f030');rr(c,5,-22,4,8,1.4,'#8ad0f0');
 ell(c,0,-42,8.4,8.4,'#d8a070');rr(c,-8.4,-46,16.8,3.4,1.6,'#d8f030');c.fillStyle='#2a2018';c.fillRect(-9.6,-45,3,4);eyes(c,3,-42,1.9,4.6,'mad');
 c.save();c.translate(4,-29);c.rotate(.5+Math.sin(t*14)*.5+a*2.2);c.strokeStyle='#d8a070';c.lineWidth=2.8;c.beginPath();c.moveTo(0,0);c.lineTo(0,9);c.stroke();c.restore()},
/* Summit Porter (tank): a huge woven basket stacked with sacks, a strap over the forehead, rolled shorts and sandals */
porter(c,t,w,a){legs(c,t*.8,w,'#a87040',-5,5,11,'#5a3a1a');
 c.beginPath();c.moveTo(-26,-60);c.lineTo(-12,-18);c.lineTo(2,-18);c.lineTo(8,-60);c.closePath();c.fillStyle='#c8984a';c.fill();c.strokeStyle='#8a6a2a';c.lineWidth=1;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-24+i*6,-58);c.lineTo(-11+i*3,-20);c.stroke()}
 for(const [x,y,r,col] of[[-14,-66,9,'#e8d8a0'],[-1,-68,8,'#c8402a'],[-8,-78,8,'#3a8aa8']])ell(c,x,y,r,r*.8,col);
 rr(c,-9,-37,19,25,7,'#6a8a4a');ell(c,1,-46,9.4,9.4,'#a87040');c.strokeStyle='#e8d8a0';c.lineWidth=2.4;c.beginPath();c.moveTo(-6,-52);c.quadraticCurveTo(-16,-56,-12,-62);c.stroke();eyes(c,4,-46,2.1,5,'mad');
 c.save();c.translate(8,-30);c.rotate(-.5+a*2);c.strokeStyle='#a87040';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,10);c.stroke();c.strokeStyle='#6a4a2a';c.lineWidth=3;c.beginPath();c.moveTo(0,8);c.lineTo(1,34);c.stroke();c.restore()},
/* Drone Pilot (ranged): grey vest, headset, hovering quad-drone that drops a thrown water bottle */
droner(c,t,w,a){legs(c,t,w,'#3a4a5a',-4,4,11,'#2a2a2a');rr(c,-8,-34,16,22,5,'#9aa8b4');rr(c,-3,-30,8,6,1.4,'#e8802a');
 ell(c,0,-43,9,9,'#e8b890');c.strokeStyle='#2a2a2a';c.lineWidth=2;c.beginPath();c.arc(0,-45,9,PI*1.05,PI*1.95);c.stroke();rr(c,-10,-46,4,7,2,'#2a2a2a');eyes(c,3,-43,2,5,'mad');
 rr(c,2,-30,10,5,1.6,'#2a2a2a');ell(c,4,-28,1.3,1.3,'#d8302a');
 const hy=-68+Math.sin(t*3)*3-a*6,sp=t*60;ell(c,8,hy,10,3.6,'#2a2a2a');ell(c,8,hy-3,4,3,'#d8302a');for(const d of[-1,1]){c.strokeStyle='#2a2a2a';c.lineWidth=1.4;c.beginPath();c.moveTo(8+d*7,hy);c.lineTo(8+d*12,hy-4);c.stroke();ell(c,8+d*12,hy-5,Math.abs(Math.sin(sp+d))*8+2,1.2,'rgba(80,80,80,.55)')}
 if(a<.7)ell(c,8,hy+7,2.6,3.6,'#8ad0f0')},
/* Summit Guide Chief (mini boss): big red parka with fur hood, goggles on the brow, megaphone, flag pole */
guidechief(c,t,w,a){legs(c,t*.8,w,'#2a3a5a',-5,5,13,'#2a2a2a');rr(c,-12,-42,25,32,9,'#c8302a');rr(c,-12,-26,25,3,1.4,'#fbf6e8');ell(c,0,-52,11,11,'#e0a878');c.beginPath();c.ellipse(0,-52,14,12,0,PI*.9,TAU+PI*.1);c.lineWidth=5;c.strokeStyle='#f0e8d8';c.stroke();rr(c,-9,-61,18,5,2.4,'#2a2a2a');ell(c,-3,-58.4,3,2,'#8ad0f0');ell(c,5,-58.4,3,2,'#8ad0f0');eyes(c,4,-50,2.3,5.6,'mad');
 c.strokeStyle='#8a6a3a';c.lineWidth=2.4;c.beginPath();c.moveTo(-18,-6);c.lineTo(-18,-96);c.stroke();c.beginPath();c.moveTo(-18,-96);c.lineTo(-40+Math.sin(t*4)*3,-90);c.lineTo(-18,-80);c.closePath();c.fillStyle='#e8c040';c.fill();
 c.save();c.translate(10,-38);c.rotate(-.8+a*2.2);c.strokeStyle='#c8302a';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,11);c.stroke();c.beginPath();c.moveTo(0,10);c.lineTo(10,26);c.lineTo(3,34);c.lineTo(-5,28);c.closePath();c.fillStyle='#e8c040';c.fill();ell(c,3,30,6,4,'#2a2a2a');c.restore()}};
const hk=(P,x,y,r,col,br)=>P.push({k:'blob',x,y,rx:r,ry:r*.8,col,br});
/* background: a misty highland ridge with a granite summit, tree ferns, mossy oaks and drifting cloud */
function bg(c,cam,sc,cw,ch,oy,t,k,GY,W){const g=c.createLinearGradient(0,oy-60*sc,0,oy+GY*sc);g.addColorStop(0,'#7e98ac');g.addColorStop(.55,'#c4d4dc');g.addColorStop(1,'#e6eeee');c.fillStyle=g;c.fillRect(0,0,cw,ch);
 const my=v=>oy+v*sc;
 const mist=(y,a,sp,ph,hh)=>{for(let i=-1;i<5;i++){const x=((i*430+t*sp+ph*220)%1900)-300;const gg=c.createRadialGradient(x*sc,my(y),10,x*sc,my(y),260*sc);gg.addColorStop(0,'rgba(244,248,248,'+a+')');gg.addColorStop(1,'rgba(244,248,248,0)');c.save();c.translate(0,my(y));c.scale(1,hh);c.translate(0,-my(y));c.fillStyle=gg;c.fillRect((x-270)*sc,my(y)-270*sc,540*sc,540*sc);c.restore()}};
 /* far twin granite summits, hazy */
 const peak=(par,pts,col)=>{c.beginPath();c.moveTo(((pts[0][0])-cam*par)*sc,my(GY));for(const [x,y] of pts)c.lineTo((x-cam*par)*sc,my(GY-y));c.lineTo(((pts[pts.length-1][0])-cam*par)*sc,my(GY));c.closePath();c.fillStyle=col;c.fill()};
 peak(.03,[[120,40],[260,150],[300,230],[330,190],[360,260],[392,210],[430,285],[470,170],[520,205],[620,90],[820,30]],'#9aaebc');
 peak(.03,[[300,230],[330,190],[360,260],[345,150],[310,140]],'#aebfca');
 mist(GY-120,.5,5,0,.3);
 /* mid ridges, each fainter than the last, with jagged crests */
 const ridge=(par,base,amp,col,seed)=>{c.beginPath();c.moveTo(0,my(GY));for(let x=0;x<=cw+30;x+=14){const wx=x/sc+cam*par;const jag=Math.abs(Math.sin(wx*.013+seed))*amp+Math.abs(Math.sin(wx*.041+seed*2))*amp*.45+Math.sin(wx*.1+seed)*3;c.lineTo(x,my(GY-base-jag))}c.lineTo(cw,my(GY));c.closePath();c.fillStyle=col;c.fill()};
 ridge(.07,60,95,'#8fa6b4',1);mist(GY-70,.5,8,1,.28);
 ridge(.14,38,80,'#7a9aa6',2);mist(GY-50,.55,11,2,.3);
 ridge(.24,18,62,'#5f8a86',3);mist(GY-32,.55,14,3,.3);
 /* treeline of tree ferns and mossy oaks on the near slope */
 const X3=v=>(v-cam*.34)*sc;
 for(const [x,s,i] of[[40,1],[250,1.2],[470,.9],[700,1.25],[940,1],[1180,1.1],[1420,1.2],[1650,.95]].map((a,i)=>[...a,i])){const bx=X3(x),by=my(GY-6);
  if(i%2){c.strokeStyle='#4a3a2a';c.lineWidth=3*s*sc;c.lineCap='round';c.beginPath();c.moveTo(bx,by);c.lineTo(bx,my(GY-62*s));c.stroke();for(let f=0;f<9;f++){const an=-PI/2+(f-4)*.4;c.strokeStyle='#2f6a44';c.lineWidth=2.2*sc;c.beginPath();c.moveTo(bx,my(GY-62*s));c.quadraticCurveTo(bx+Math.cos(an)*22*s*sc,my(GY-62*s)+Math.sin(an)*22*s*sc-6*sc,bx+Math.cos(an)*34*s*sc,my(GY-62*s)+Math.sin(an)*26*s*sc+14*sc);c.stroke()}}
  else{c.strokeStyle='#3a2e22';c.lineWidth=5*s*sc;c.lineCap='round';c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(bx+6*s*sc,my(GY-44*s),bx-4*s*sc,my(GY-70*s));c.stroke();ell(c,bx,my(GY-76*s),30*s*sc,14*s*sc,'#285a3c');ell(c,bx-8*s*sc,my(GY-80*s),16*s*sc,7*s*sc,'#3a7a52')}}
 mist(GY-18,.6,17,4,.3);mist(GY+4,.5,22,5,.26)}
function base(c,hpf,t){c.save();
 /* human base: a hilltop summit resort: lodge with a cable-car station and a cable running up into the cloud */
 rr(c,-92,-58,150,50,3,'#e8dcc0');c.beginPath();c.moveTo(-100,-58);c.lineTo(-17,-98);c.lineTo(66,-58);c.closePath();c.fillStyle='#8a3a2a';c.fill();
 for(let i=0;i<4;i++)rr(c,-80+i*34,-46,22,18,2,hpf<.4?'#2a2a2a':'#bfe0f4');rr(c,-20,-34,24,26,2,'#6a4a2a');
 c.strokeStyle='#4a4a4a';c.lineWidth=2;c.beginPath();c.moveTo(60,-60);c.lineTo(130,-130);c.stroke();rr(c,60+((t*10)%100)*.6,-62-((t*10)%100)*.68,18,14,3,'#d8302a');
 rr(c,-82,-84,80,18,3,'#1a3a6a');c.fillStyle='#fbf6e8';c.font='bold 10px Fredoka,sans-serif';c.textAlign='center';c.save();c.scale(-1,1);c.fillText('SKYRIDGE SUMMIT RESORT',42,-71);c.restore();
 ell(c,-10,0,110,5,'rgba(20,40,40,.4)');c.restore()}
return{HUM,bg,base}})();

const W8ART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+2.3)*43758.5453;return v-Math.floor(v)};
const lamp=(c,x,y,r)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,244,190,.65)');g.addColorStop(1,'rgba(255,244,190,0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);ell(c,x,y,2.6,2.6,'#fff8d0')};
const HUM={
/* Cave Explorer: red helmet with a glowing headlamp, orange overalls, coil of rope, holds a rock hammer */
spelunker(c,t,w,a){legs(c,t*1.1,w,'#e8802a',-4,4,11,'#3a2a1a');rr(c,-8,-34,16,22,5,'#e8802a');rr(c,-8,-24,16,3,1,'#3a3a3a');c.strokeStyle='#e8d8a0';c.lineWidth=2.6;c.beginPath();c.arc(-9,-28,6,0,TAU);c.stroke();
 ell(c,0,-43,9,9,'#d8a070');c.beginPath();c.ellipse(0,-47,10.4,7.4,0,PI,TAU);c.fillStyle='#d8302a';c.fill();rr(c,-10.4,-48,20.8,3,1.4,'#a82020');rr(c,5,-53,6,4.6,1.4,'#f0e8d0');lamp(c,10,-51,18);eyes(c,3,-42,2,5,'mad');
 c.save();c.translate(5,-29);c.rotate(-.6+a*2.4);c.strokeStyle='#e8802a';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,9);c.stroke();c.strokeStyle='#6a4a2a';c.lineWidth=2;c.beginPath();c.moveTo(0,8);c.lineTo(0,22);c.stroke();rr(c,-6,19,13,5,1.4,'#8a8a8a');c.restore()},
/* Wall Scrambler (fast): chalk-white climbing harness, helmet, bounds along on hands and feet with a rope trailing */
scrambler(c,t,w,a){const k=w?Math.sin(t*14)*6:0;c.strokeStyle='#3a5a8a';c.lineWidth=3.6;c.lineCap='round';c.beginPath();c.moveTo(-3,-12);c.lineTo(-3+k,0);c.moveTo(3,-12);c.lineTo(3-k,0);c.stroke();ell(c,-1+k,0,4.4,2.2,'#2a2a2a');ell(c,5-k,0,4.4,2.2,'#2a2a2a');
 rr(c,-7,-33,14,22,5,'#3a5a8a');c.strokeStyle='#e8d84a';c.lineWidth=1.6;c.beginPath();c.moveTo(-7,-26);c.lineTo(7,-14);c.moveTo(7,-26);c.lineTo(-7,-14);c.stroke();
 c.strokeStyle='#e8302a';c.lineWidth=1.6;c.beginPath();c.moveTo(-7,-22);c.quadraticCurveTo(-22,-18+Math.sin(t*8)*3,-30,-6);c.stroke();
 ell(c,0,-42,8.4,8.4,'#e0b090');c.beginPath();c.ellipse(0,-45,9,6.4,0,PI,TAU);c.fillStyle='#fbf6e8';c.fill();lamp(c,8,-46,14);eyes(c,3,-41,1.9,4.6,'mad');
 c.save();c.translate(4,-29);c.rotate(.6+Math.sin(t*14)*.6+a*2);c.strokeStyle='#e0b090';c.lineWidth=2.8;c.beginPath();c.moveTo(0,0);c.lineTo(0,9);c.stroke();c.restore()},
/* Quarryman (tank): yellow hard hat with ear defenders, thick grey overalls, steel-toe boots, swings a sledgehammer */
quarryman(c,t,w,a){legs(c,t*.8,w,'#5a5a62',-5,5,12,'#2a2a2a');rr(c,-10,-37,20,26,6,'#6a6a74');rr(c,-10,-26,20,3,1,'#e8c040');rr(c,-10,-37,5,26,2,'#e8802a');
 ell(c,0,-47,9.4,9.4,'#c89870');c.beginPath();c.ellipse(0,-50,11,8,0,PI,TAU);c.fillStyle='#e8c040';c.fill();rr(c,-11,-51,22,3,1.4,'#c8a020');c.fillStyle='#d8302a';c.fillRect(-10,-48,3,7);c.fillRect(7,-48,3,7);eyes(c,3,-46,2.1,5,'mad');
 c.save();c.translate(7,-31);c.rotate(-.9+a*2.6);c.strokeStyle='#c89870';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,10);c.stroke();c.strokeStyle='#7a5230';c.lineWidth=2.6;c.beginPath();c.moveTo(0,8);c.lineTo(0,36);c.stroke();rr(c,-6,33,13,9,2,'#4a4a52');c.restore()},
/* Blaster (ranged): red helmet, thick goggles, bandolier of dynamite sticks, lobs a lit stick with a sparking fuse */
blaster(c,t,w,a){legs(c,t*.9,w,'#4a3a2a',-4,4,11,'#2a2a2a');rr(c,-9,-34,18,23,6,'#8a6a3a');c.strokeStyle='#4a2a1a';c.lineWidth=3;c.beginPath();c.moveTo(-8,-34);c.lineTo(8,-14);c.stroke();for(let i=0;i<3;i++)rr(c,-5+i*4.4,-29+i*4.4,3,8,1,'#d8302a');
 ell(c,0,-43,9,9,'#d8a070');c.beginPath();c.ellipse(0,-47,10,6.8,0,PI,TAU);c.fillStyle='#d8302a';c.fill();rr(c,-10,-48,20,3,1.4,'#a82020');ell(c,3,-43,3.4,3,'#2a2a2a');ell(c,3,-43,2.2,1.8,'#8ad0f0');eyes(c,3,-43,1.4,5,'mad');
 c.save();c.translate(5,-29);c.rotate(-1.5+a*2.8);c.strokeStyle='#d8a070';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,9);c.stroke();if(a<.55){rr(c,-2,8,4,13,1,'#d8302a');c.strokeStyle='#e8e8e8';c.lineWidth=1;c.beginPath();c.moveTo(0,8);c.lineTo(2,4);c.stroke();ell(c,2.4,3,2+Math.sin(t*40),2+Math.sin(t*37),'#ffd447')}c.restore()},
/* Cement Baron (mini boss): grey three-piece suit, white hard hat with gold badge, dusty cape of cement bags, giant steel rock-drill as a club */
cementbaron(c,t,w,a){legs(c,t*.8,w,'#3a3a44',-5,5,13,'#1a1a1a');
 c.beginPath();c.moveTo(-10,-44);c.quadraticCurveTo(-28,-26,-22,-6);c.lineTo(-8,-12);c.closePath();c.fillStyle='#b8b0a0';c.fill();c.fillStyle='#8a8478';for(let i=0;i<3;i++)c.fillRect(-22+i*3,-26+i*7,6,3);
 rr(c,-12,-42,25,31,9,'#6a6a76');c.fillStyle='#fbf6e8';c.beginPath();c.moveTo(0,-42);c.lineTo(4,-30);c.lineTo(0,-22);c.lineTo(-4,-30);c.closePath();c.fill();rr(c,-2,-40,4,16,1.4,'#d8302a');
 ell(c,0,-52,10.6,10.6,'#d8b088');c.beginPath();c.ellipse(0,-56,12.4,8.6,0,PI,TAU);c.fillStyle='#fbf6e8';c.fill();rr(c,-13,-57,26,3.4,1.6,'#e0d8c8');ell(c,0,-61,3.4,3,'#e8c040');lamp(c,9,-58,14);eyes(c,4,-51,2.3,5.6,'mad');
 c.save();c.translate(10,-38);c.rotate(-.8+a*2.3);c.strokeStyle='#6a6a76';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,11);c.stroke();rr(c,-3,10,7,30,2,'#8a8a96');c.beginPath();c.moveTo(-3,40);c.lineTo(0.5,52);c.lineTo(4,40);c.closePath();c.fillStyle='#4a4a52';c.fill();c.restore()}};
/* background: inside a great limestone cavern: stalactites, stalagmites, glowing pools and a shaft of light from a hole in the roof */
function bg(c,cam,sc,cw,ch,oy,t,k,GY,W){const g=c.createLinearGradient(0,oy,0,oy+GY*sc);g.addColorStop(0,'#1c2236');g.addColorStop(.6,'#2e3a52');g.addColorStop(1,'#3a4a58');c.fillStyle=g;c.fillRect(0,0,cw,ch);
 const my=v=>oy+v*sc,mx=(v,o)=>(v-cam*o)*sc;
 /* light shaft */
 const sxp=mx(620,.1);const lg=c.createLinearGradient(0,my(0),0,my(GY));lg.addColorStop(0,'rgba(255,248,210,.5)');lg.addColorStop(1,'rgba(255,248,210,0)');c.beginPath();c.moveTo(sxp-26*sc,my(0));c.lineTo(sxp+26*sc,my(0));c.lineTo(sxp+110*sc,my(GY));c.lineTo(sxp-70*sc,my(GY));c.closePath();c.fillStyle=lg;c.fill();
 /* far karst towers */
 for(const [x,h,w] of[[120,150,44],[330,190,52],[540,130,40],[800,200,56],[1060,150,46],[1320,180,50]]){const bx=mx(x,.12);c.beginPath();c.moveTo(bx-w*sc,my(GY));c.quadraticCurveTo(bx-w*.7*sc,my(GY-h*.7),bx-w*.3*sc,my(GY-h));c.lineTo(bx+w*.3*sc,my(GY-h*.96));c.quadraticCurveTo(bx+w*.75*sc,my(GY-h*.6),bx+w*sc,my(GY));c.closePath();c.fillStyle='#3a4660';c.fill()}
 /* pools */
 for(const [x,w2] of[[240,90],[700,120],[1150,100]]){const bx=mx(x,.3);ell(c,bx,my(GY-6),w2*sc,9*sc,'#2a6a7a');ell(c,bx,my(GY-7),w2*.7*sc,5*sc,'#4ac0c0');}
 /* ceiling and stalactites */
 c.beginPath();c.moveTo(0,0);for(let x=0;x<=cw+30;x+=30){const wx=x/sc+cam*.25;c.lineTo(x,my(16+Math.abs(Math.sin(wx*.017))*26+(Math.floor(wx/38)%3)*18+Math.sin(wx*.11)*7))}c.lineTo(cw,0);c.closePath();c.fillStyle='#161c2c';c.fill();
 for(let i=0;i<16;i++){const x=mx(40+i*96+H(i)*40,.25),len=(40+H(i+3)*70),w2=(7+H(i+5)*9)*sc;c.beginPath();c.moveTo(x-w2,my(24));c.lineTo(x,my(24+len));c.lineTo(x+w2,my(24));c.closePath();c.fillStyle=i%3?'#232c44':'#2c3650';c.fill()}
 /* stalagmites */
 for(let i=0;i<12;i++){const x=mx(60+i*130+H(i)*50,.5),len=(22+H(i+9)*38),w2=(6+H(i+2)*8)*sc;c.beginPath();c.moveTo(x-w2,my(GY));c.lineTo(x,my(GY-len));c.lineTo(x+w2,my(GY));c.closePath();c.fillStyle='#3a4660';c.fill()}
 /* glow mushrooms and crystals */
 for(let i=0;i<10;i++){const x=mx(30+i*150+H(i+7)*60,.6),y=my(GY-2),p=.6+.4*Math.sin(t*1.6+i);const gg=c.createRadialGradient(x,y-6*sc,0,x,y-6*sc,26*sc);gg.addColorStop(0,'rgba(120,255,210,'+.4*p+')');gg.addColorStop(1,'rgba(120,255,210,0)');c.fillStyle=gg;c.fillRect(x-26*sc,y-32*sc,52*sc,52*sc);ell(c,x,y-7*sc,6*sc,4*sc,'#8affd8');rr(c,x-1.4*sc,y-7*sc,2.8*sc,7*sc,1,'#4ab8a0')}
 for(let i=0;i<14;i++){const x=((H(i)*W*1.2-t*8-cam*.4)%(W*1.2)+W*1.2)%(W*1.2)*sc,y=my(40+H(i+3)*(GY-70));c.globalAlpha=.5+.4*Math.sin(t+i);ell(c,x,y,1.4*sc,1.4*sc,'#bff');c.globalAlpha=1}}
function base(c,hpf,t){c.save();
 /* human base: a cement works: a mine-head conveyor tower, hoppers and a rock crusher with a chimney */
 rr(c,-90,-50,120,42,3,'#8a8478');rr(c,-90,-56,120,8,2,'#4a4a52');for(let i=0;i<3;i++)rr(c,-78+i*34,-42,22,16,2,hpf<.4?'#2a2a2a':'#f0d890');
 c.beginPath();c.moveTo(-40,-56);c.lineTo(-10,-130);c.lineTo(20,-56);c.closePath();c.fillStyle='#6a6a76';c.fill();rr(c,-18,-170,16,44,2,'#a8a098');
 c.strokeStyle='#3a3a44';c.lineWidth=5;c.beginPath();c.moveTo(30,-30);c.lineTo(110,-90);c.stroke();for(let i=0;i<5;i++){const p=((t*.4+i/5)%1);ell(c,30+p*80,-30-p*60-4,4,3,'#8a8478')}
 for(let i=0;i<3;i++){const p=(t*.6+i/3)%1;ell(c,-10+Math.sin(p*5)*4,-176-p*40,5+p*8,4+p*6,`rgba(170,170,170,${.5*(1-p)})`)}
 rr(c,-82,-84,90,16,3,'#1a1a2a');c.fillStyle='#fbf6e8';c.font='bold 10px Fredoka,sans-serif';c.textAlign='center';c.save();c.scale(-1,1);c.fillText('GRAYSTONE CEMENT',37,-72);c.restore();
 ell(c,-10,0,110,5,'rgba(10,10,30,.5)');c.restore()}
return{HUM,bg,base}})();

/* Rootbound art PALETTE: Garden 7 (Cloud Forest) and Garden 8 (Limestone Karst) plants. Faceless paper cut-out pieces. Not wired into the game. */
