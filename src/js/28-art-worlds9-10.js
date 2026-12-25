/*§§ =========================================================================
   28. Art: Worlds 9 and 10    (src/js/28-art-worlds9-10.js)
   World 9 Frostbite Tundra and World 10 Primeval Basin: humans and
   backgrounds.
   ========================================================================= §§*/
const W9ART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+9.1)*43758.5453;return v-Math.floor(v)};
const HUM={
/* Trekker: neon puffer jacket, huge backpack, pompom hat, two trekking poles */
trekker(c,t,w,a){legs(c,t*1.1,w,'#2a3a5a',-4,4,11,'#3a2a1a');rr(c,-16,-38,10,24,4,'#e8602a');rr(c,-8,-35,17,23,7,'#2ac0e8');rr(c,-8,-26,17,3,1,'#fff');
 ell(c,0,-43,9,9,'#f0c8a0');c.beginPath();c.ellipse(0,-47,10,6.6,0,PI,TAU);c.fillStyle='#e8302a';c.fill();ell(c,0,-55,3.6,3.6,'#fff');eyes(c,3,-42,2,5.4,'mad');
 c.save();c.translate(5,-29);c.rotate(-.5+a*2.2);c.strokeStyle='#2ac0e8';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,9);c.stroke();c.strokeStyle='#9a9aa4';c.lineWidth=1.8;c.beginPath();c.moveTo(0,8);c.lineTo(0,34);c.stroke();c.restore()},
/* Snowmobiler (fast): helmeted rider on a red snowmobile with skis and a headlight */
snowmobile(c,t,w,a){const b=w?Math.sin(t*20)*1.4:0;c.translate(0,b);rr(c,-26,-14,44,10,4,'#d8302a');rr(c,-6,-26,26,14,5,'#e8e8f0');rr(c,-30,-6,52,4,2,'#2a2a30');c.strokeStyle='#9a9aa4';c.lineWidth=2;c.beginPath();c.moveTo(14,-6);c.lineTo(24,-3);c.stroke();ell(c,20,-18,3.2,3.2,'#fff7c0');rr(c,-26,-8,18,5,2,'#3a3a40');
 rr(c,-12,-40,14,24,5,'#2a2a30');ell(c,-4,-47,8.6,8.6,'#e8e8f0');rr(c,-1,-51,9,6,2,'#2a2a30');eyes(c,3,-47,1.6,4.6,'mad');
 c.save();c.translate(0,-33);c.rotate(.2+a*1.6);c.strokeStyle='#2a2a30';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(-4,0);c.lineTo(12,6);c.stroke();c.restore()},
/* Photographer (ranged): fur-hooded parka, long telephoto lens with a flash */
photog(c,t,w,a){legs(c,t*.9,w,'#4a4a52',-4,4,11,'#2a2a2a');rr(c,-9,-35,18,24,6,'#8a5a3a');rr(c,-10,-37,20,6,3,'#e8d8c0');ell(c,0,-43,9,9,'#e8c0a0');c.beginPath();c.ellipse(0,-47,10.4,6.4,0,PI,TAU);c.fillStyle='#e8d8c0';c.fill();eyes(c,3,-43,2,5.4,'mad');
 c.save();c.translate(6,-30);c.rotate(-.1-a*.6);rr(c,-2,-4,10,9,2,'#2a2a30');rr(c,6,-3,26,7,2,'#3a3a44');rr(c,28,-5,6,11,2,'#1a1a22');if(a>.3&&a<.7)ell(c,36,0,8+a*6,6,'rgba(255,255,255,.85)');c.restore()},
/* Vlogger (ranged): selfie stick with phone and a glowing ring light, pink beanie, filming themselves */
vlogger(c,t,w,a){legs(c,t*.9,w,'#5a3a6a',-4,4,11,'#fff');rr(c,-9,-35,18,24,6,'#e8609a');ell(c,0,-43,9,9,'#f0c8a0');c.beginPath();c.ellipse(0,-47,10,6.4,0,PI,TAU);c.fillStyle='#c8e8f0';c.fill();ell(c,0,-54,3.6,3.6,'#fff');eyes(c,3,-43,2,5.4,'mad');
 c.save();c.translate(6,-30);c.rotate(-.6+a*1.2);c.strokeStyle='#2a2a30';c.lineWidth=2;c.beginPath();c.moveTo(0,0);c.lineTo(28,-8);c.stroke();rr(c,26,-22,9,20,2,'#2a2a30');c.strokeStyle='#fff7c0';c.lineWidth=3;c.beginPath();c.arc(31,-12,12,0,TAU);c.stroke();c.restore()},
/* Luggage Porter (tank): a tourist hidden behind a giant stack of rolling suitcases and a flapping flag */
luggage(c,t,w,a){const b=w?Math.sin(t*10)*1.4:0;ell(c,-12,-1,5,5,'#2a2a2a');ell(c,14,-1,5,5,'#2a2a2a');ell(c,-12,-1,2,2,'#9a9aa4');ell(c,14,-1,2,2,'#9a9aa4');
 rr(c,-26,-26+b,48,26,3,'#c83a3a');rr(c,-20,-52+b,38,26,3,'#2a7ac8');rr(c,-14,-72+b,26,20,3,'#e8b83a');for(const y of[-14,-40,-62])rr(c,-22,y+b,40,2.4,1,'#1a1a1a');
 ell(c,26,-50,8.6,8.6,'#e8c0a0');c.beginPath();c.ellipse(26,-54,9.6,6,0,PI,TAU);c.fillStyle='#7a9a3a';c.fill();eyes(c,29,-49,2,4.4,'mad');c.save();c.translate(22,-34);c.rotate(-.3+a*1.6);c.strokeStyle='#e8c0a0';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(10,8);c.stroke();c.restore()},
/* Tour Group Leader (mini boss): orange parka, megaphone, a flag on a pole that waves */
tourlead(c,t,w,a){legs(c,t*.8,w,'#2a3a5a',-5,5,13,'#2a2a2a');rr(c,-12,-42,25,31,9,'#f08a2a');rr(c,-12,-26,25,4,1,'#fff');
 c.strokeStyle='#7a5230';c.lineWidth=3;c.beginPath();c.moveTo(-16,-8);c.lineTo(-16,-92);c.stroke();c.beginPath();c.moveTo(-16,-92);c.quadraticCurveTo(-34,-86+Math.sin(t*6)*4,-46,-90);c.lineTo(-46,-72);c.quadraticCurveTo(-32,-70+Math.sin(t*6)*4,-16,-76);c.closePath();c.fillStyle='#2a9ad8';c.fill();
 ell(c,0,-52,10.6,10.6,'#e0b090');c.beginPath();c.ellipse(0,-56,12,8,0,PI,TAU);c.fillStyle='#f08a2a';c.fill();ell(c,0,-64,4,4,'#fff');eyes(c,4,-51,2.3,5.6,'mad');
 c.save();c.translate(10,-38);c.rotate(-.5+a*2);c.strokeStyle='#f08a2a';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(8,6);c.stroke();c.beginPath();c.moveTo(6,2);c.lineTo(26,-6);c.lineTo(26,16);c.lineTo(6,10);c.closePath();c.fillStyle='#e8e8f0';c.fill();c.restore()}};
function bg(c,cam,sc,cw,ch,oy,t,k,GY,W){const g=c.createLinearGradient(0,oy,0,oy+GY*sc);g.addColorStop(0,'#0c1a3a');g.addColorStop(.6,'#2a5a7a');g.addColorStop(1,'#a8d0e0');c.fillStyle=g;c.fillRect(0,0,cw,ch);
 const my=v=>oy+v*sc,mx=(v,o)=>(v-cam*o)*sc;
 for(let b=0;b<3;b++){const col=['rgba(80,255,170,','rgba(120,200,255,','rgba(200,120,255,'][b];c.beginPath();c.moveTo(0,my(30+b*14));for(let x=0;x<=cw+20;x+=20)c.lineTo(x,my(30+b*14+Math.sin((x/sc+cam*.05)*.012+t*.5+b)*22));for(let x=cw;x>=0;x-=20)c.lineTo(x,my(90+b*18+Math.sin((x/sc+cam*.05)*.01+t*.4+b*2)*30));c.closePath();const lg=c.createLinearGradient(0,my(30),0,my(130));lg.addColorStop(0,col+'.0)');lg.addColorStop(.4,col+'.32)');lg.addColorStop(1,col+'0)');c.fillStyle=lg;c.fill()}
 for(let i=0;i<30;i++){const x=(H(i)*cw*1.3-cam*.02*sc)%cw,y=my(H(i+9)*110);c.globalAlpha=.4+.5*Math.sin(t*1.3+i);ell(c,x,y,1.2*sc,1.2*sc,'#fff');c.globalAlpha=1}
 for(const [x,h,w2] of[[80,120,110],[320,170,130],[580,110,100],[840,180,140],[1100,130,110],[1360,160,120]]){const bx=mx(x,.1);c.beginPath();c.moveTo(bx-w2*sc,my(GY));c.lineTo(bx-w2*.15*sc,my(GY-h));c.lineTo(bx+w2*.1*sc,my(GY-h*.94));c.lineTo(bx+w2*sc,my(GY));c.closePath();c.fillStyle='#5a7a9a';c.fill();c.beginPath();c.moveTo(bx-w2*.38*sc,my(GY-h*.6));c.lineTo(bx-w2*.15*sc,my(GY-h));c.lineTo(bx+w2*.1*sc,my(GY-h*.94));c.lineTo(bx+w2*.34*sc,my(GY-h*.58));c.lineTo(bx+w2*.1*sc,my(GY-h*.68));c.lineTo(bx-w2*.1*sc,my(GY-h*.56));c.closePath();c.fillStyle='#f4f8fc';c.fill()}
 for(let i=0;i<20;i++){const x=mx(20+i*78+H(i)*30,.4),h=40+H(i+3)*40;c.beginPath();c.moveTo(x,my(GY-h));c.lineTo(x-9*sc,my(GY-4));c.lineTo(x+9*sc,my(GY-4));c.closePath();c.fillStyle='#1f4a40';c.fill();c.beginPath();c.moveTo(x,my(GY-h));c.lineTo(x-5*sc,my(GY-h+16));c.lineTo(x+5*sc,my(GY-h+16));c.closePath();c.fillStyle='#e8f0f4';c.fill()}
 for(let i=0;i<46;i++){const x=((H(i)*W*1.2-t*(10+H(i+4)*14)-cam*.3)%(W*1.2)+W*1.2)%(W*1.2)*sc,y=((H(i+5)*GY+t*(14+H(i+8)*10))%(GY));c.globalAlpha=.7;ell(c,x,my(y),1.4*sc,1.4*sc,'#fff');c.globalAlpha=1}}
function after(c,cam,sc,cw,ch,oy,t,GY,W){const gy=oy+GY*sc;const g=c.createLinearGradient(0,gy-2*sc,0,gy+40*sc);g.addColorStop(0,'rgba(244,250,255,.92)');g.addColorStop(1,'rgba(214,232,246,.85)');c.fillStyle=g;c.fillRect(0,gy-3*sc,cw,ch-gy+3*sc);for(let i=0;i<16;i++){const x=((i*140+H(i)*60-cam*1)%(W+200)+W+200)%(W+200)-100;ell(c,(x-cam)*sc,gy+(6+H(i+2)*18)*sc,(24+H(i+4)*30)*sc,3*sc,'rgba(255,255,255,.7)')}}
function base(c,hpf,t){c.save();
 /* tourist base: the Arctic Selfie Lodge, a log cabin with a neon sign and a giant antler arch */
 rr(c,-96,-54,126,48,3,'#8a5a32');for(let i=0;i<5;i++)rr(c,-96,-52+i*10,126,2,1,'#6a4222');c.beginPath();c.moveTo(-104,-54);c.lineTo(-33,-100);c.lineTo(38,-54);c.closePath();c.fillStyle='#c83a3a';c.fill();c.beginPath();c.moveTo(-100,-56);c.lineTo(-33,-96);c.lineTo(34,-56);c.lineTo(34,-62);c.lineTo(-33,-102);c.lineTo(-100,-62);c.closePath();c.fillStyle='#f4f8fc';c.fill();
 for(let i=0;i<3;i++)rr(c,-84+i*36,-40,22,18,2,hpf<.4?'#2a2a2a':'#ffe8a0');rr(c,-70,-84,48,16,3,'#1a1a2a');c.fillStyle='#4af0ff';c.font='bold 8px Fredoka,sans-serif';c.textAlign='center';c.save();c.scale(-1,1);c.fillText('ARCTIC SELFIE LODGE',46,-73);c.restore();
 c.strokeStyle='#e8d8b0';c.lineWidth=4;c.lineCap='round';for(const d of[-1,1]){c.beginPath();c.moveTo(60,-6);c.lineTo(60,-50);c.lineTo(60+d*16,-70);c.moveTo(60,-40);c.lineTo(60+d*20,-48);c.stroke()}
 ell(c,-30,0,120,5,'rgba(20,40,70,.5)');c.restore()}
return{HUM,bg,base,after}})();

const W10ART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+11.7)*43758.5453;return v-Math.floor(v)};
const HUM={
/* Park Hunter: khaki safari shirt, pith helmet, net launcher */
hunter(c,t,w,a){legs(c,t*1.1,w,'#8a7a4a',-4,4,11,'#4a3a2a');rr(c,-8,-34,16,22,5,'#c8b070');rr(c,-8,-26,16,3,1,'#6a5a2a');ell(c,0,-43,9,9,'#e0b090');c.beginPath();c.ellipse(0,-47,11,7,0,PI,TAU);c.fillStyle='#e8d8a0';c.fill();rr(c,-11,-48,22,3,1.4,'#c8b070');eyes(c,3,-42,2,5.4,'mad');
 c.save();c.translate(5,-29);c.rotate(-.7+a*2.3);c.strokeStyle='#e0b090';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,9);c.stroke();rr(c,-2,6,5,22,2,'#6a5a3a');c.restore()},
/* Safari Jeep (fast): open green jeep with a roll bar and a driver */
jeep(c,t,w,a){const b=w?Math.sin(t*22)*1.2:0;c.translate(0,b);rr(c,-30,-22,60,14,4,'#5a7a3a');rr(c,-6,-34,24,12,3,'#4a6a2a');c.strokeStyle='#3a3a3a';c.lineWidth=2.4;c.beginPath();c.moveTo(-22,-22);c.lineTo(-22,-46);c.lineTo(8,-46);c.lineTo(8,-26);c.stroke();ell(c,-18,-6,7,7,'#2a2a2a');ell(c,18,-6,7,7,'#2a2a2a');ell(c,-18,-6,3,3,'#9a9a9a');ell(c,18,-6,3,3,'#9a9a9a');ell(c,30,-18,3,3,'#fff7c0');
 ell(c,-4,-42,8,8,'#d8a070');c.beginPath();c.ellipse(-4,-45,9,5.6,0,PI,TAU);c.fillStyle='#e8d8a0';c.fill();eyes(c,-1,-41,1.8,4.6,'mad');c.save();c.translate(2,-30);c.rotate(a*1.6);rr(c,0,-2,22,4,1.4,'#3a3a3a');c.restore()},
/* Tranq Gunner (ranged): camo vest, binoculars, long tranquilliser rifle with a bright dart */
gunner(c,t,w,a){legs(c,t*.9,w,'#5a6a3a',-4,4,11,'#2a2a2a');rr(c,-9,-35,18,24,6,'#6a7a3a');for(const [x,y] of[[-5,-28],[2,-22],[-2,-16]])ell(c,x,y,3,2.4,'#3a4a22');ell(c,0,-43,9,9,'#d8a070');c.beginPath();c.ellipse(0,-47,10,6.4,0,PI,TAU);c.fillStyle='#4a5a2a';c.fill();rr(c,-1,-44,10,3,1,'#2a2a2a');eyes(c,3,-42,1.8,5.4,'mad');
 c.save();c.translate(6,-30);c.rotate(-.12-a*.5);rr(c,-4,-2,34,5,2,'#3a3a3a');rr(c,28,-1.4,10,2.8,1,'#e83a8a');c.restore()},
/* Wrangler (tank): riot shield and shock-prod, tall leather boots and a heavy hide coat */
wrangler(c,t,w,a){legs(c,t*.8,w,'#4a3a2a',-5,5,12,'#1a1a1a');rr(c,-10,-37,21,26,6,'#7a5a3a');rr(c,-10,-26,21,3,1,'#c8a040');ell(c,0,-47,9.4,9.4,'#c89870');c.beginPath();c.ellipse(0,-50,10.6,7.4,0,PI,TAU);c.fillStyle='#6a4a2a';c.fill();rr(c,-11,-51,22,3,1.4,'#4a2a12');eyes(c,3,-46,2.1,5,'mad');
 rr(c,8,-44,12,40,4,'#9aa8b4');rr(c,10,-40,8,32,3,'#b8c4d0');c.save();c.translate(2,-30);c.rotate(-.5+a*2.3);c.strokeStyle='#3a3a3a';c.lineWidth=3;c.beginPath();c.moveTo(0,0);c.lineTo(0,24);c.stroke();ell(c,0,26,3.4,3.4,'#6ad0ff');c.restore()},
/* Chief Hunter (mini boss): leopard-print vest, huge pith helmet with plume, bandolier, giant harpoon cannon */
chiefhunter(c,t,w,a){legs(c,t*.8,w,'#6a5a3a',-5,5,13,'#2a1a0a');
 c.beginPath();c.moveTo(-10,-44);c.quadraticCurveTo(-28,-26,-22,-6);c.lineTo(-8,-12);c.closePath();c.fillStyle='#b83a2a';c.fill();
 rr(c,-12,-42,25,31,9,'#d8a040');for(const [x,y] of[[-6,-34],[2,-28],[-4,-20],[6,-36],[8,-22]])ell(c,x,y,2.8,2.2,'#4a2a12');c.strokeStyle='#4a2a12';c.lineWidth=3;c.beginPath();c.moveTo(-12,-42);c.lineTo(12,-14);c.stroke();
 ell(c,0,-52,10.6,10.6,'#d8b088');c.beginPath();c.ellipse(0,-56,14,9.4,0,PI,TAU);c.fillStyle='#f0e4b0';c.fill();rr(c,-15,-57,30,3.4,1.6,'#c8b070');c.strokeStyle='#d8302a';c.lineWidth=3;c.beginPath();c.moveTo(0,-64);c.quadraticCurveTo(-8,-78,-16,-70);c.stroke();eyes(c,4,-51,2.3,5.6,'mad');
 c.save();c.translate(10,-38);c.rotate(-.5+a*2);c.strokeStyle='#d8b088';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(8,6);c.stroke();rr(c,2,2,36,10,3,'#4a4a52');rr(c,36,3,12,8,2,'#2a2a30');c.restore()}};
function bg(c,cam,sc,cw,ch,oy,t,k,GY,W){const g=c.createLinearGradient(0,oy,0,oy+GY*sc);g.addColorStop(0,'#e87a3a');g.addColorStop(.5,'#f0b060');g.addColorStop(1,'#f4dc9a');c.fillStyle=g;c.fillRect(0,0,cw,ch);
 const my=v=>oy+v*sc,mx=(v,o)=>(v-cam*o)*sc;
 const sx=mx(1000,.03);ell(c,sx,my(60),42*sc,42*sc,'#fff3b0');
 const vx=mx(620,.08);c.beginPath();c.moveTo(vx-200*sc,my(GY));c.lineTo(vx-30*sc,my(GY-150));c.lineTo(vx+30*sc,my(GY-150));c.lineTo(vx+200*sc,my(GY));c.closePath();c.fillStyle='#6a4a4a';c.fill();ell(c,vx,my(GY-150),32*sc,7*sc,'#e8402a');for(let i=0;i<8;i++){const p=(t*.25+i/8)%1;ell(c,vx+Math.sin(p*5+i)*24*sc,my(GY-150-p*120),(10+p*22)*sc,(8+p*14)*sc,`rgba(80,70,70,${.5*(1-p)})`)}
 for(let i=0;i<5;i++){const px=((i*340+t*22+H(i)*100-cam*.1)%1800+1800)%1800-200,py=40+H(i+3)*40+Math.sin(t+i)*5;c.save();c.translate(px*sc,my(py));c.scale(sc,sc);c.fillStyle='#4a3a3a';c.beginPath();c.moveTo(-18,0);c.quadraticCurveTo(-6,-10+Math.sin(t*4+i)*4,0,0);c.quadraticCurveTo(6,-10+Math.sin(t*4+i)*4,18,0);c.quadraticCurveTo(4,3,0,6);c.quadraticCurveTo(-4,3,-18,0);c.fill();c.restore()}
 for(let i=0;i<14;i++){const x=mx(10+i*104+H(i)*40,.35),h=70+H(i+2)*70;c.strokeStyle='#4a7a2a';c.lineWidth=6*sc;c.lineCap='round';c.beginPath();c.moveTo(x,my(GY));c.quadraticCurveTo(x+6*sc,my(GY-h*.6),x+3*sc,my(GY-h));c.stroke();for(let j=0;j<7;j++){const an=-PI/2+(j-3)*.42;c.beginPath();c.moveTo(x+3*sc,my(GY-h));c.quadraticCurveTo(x+3*sc+Math.cos(an)*30*sc,my(GY-h)+Math.sin(an)*30*sc,x+3*sc+Math.cos(an)*54*sc,my(GY-h)+Math.sin(an)*40*sc+12*sc);c.strokeStyle=j%2?'#3a8a3a':'#2f7a32';c.lineWidth=3*sc;c.stroke()}}
 for(let i=0;i<30;i++){const x=((H(i)*W*1.2-t*18-cam*.3)%(W*1.2)+W*1.2)%(W*1.2)*sc,y=((H(i+5)*GY+t*10)%GY);c.globalAlpha=.5;ell(c,x,my(y),1.4*sc,1.4*sc,'#d8d0c0');c.globalAlpha=1}}
function after(c,cam,sc,cw,ch,oy,t,GY,W){const gy=oy+GY*sc;const g=c.createLinearGradient(0,gy-2*sc,0,gy+40*sc);g.addColorStop(0,'rgba(86,120,50,.9)');g.addColorStop(1,'rgba(70,96,40,.85)');c.fillStyle=g;c.fillRect(0,gy-3*sc,cw,ch-gy+3*sc);for(let i=0;i<14;i++){const x=((i*150+H(i)*70-cam*1)%(W+200)+W+200)%(W+200)-100;for(let j=0;j<4;j++){c.strokeStyle='#3a6a2a';c.lineWidth=2*sc;c.beginPath();c.moveTo((x-cam+j*5)*sc,gy+8*sc);c.lineTo((x-cam+j*5+(j-1.5)*6)*sc,gy-8*sc);c.stroke()}}}
function base(c,hpf,t){c.save();
 /* hunter base: Jurassic Safari Co. gate with a wooden arch, electric fence and a watchtower */
 rr(c,-100,-40,110,34,3,'#6a5a3a');for(let i=0;i<7;i++)rr(c,-96+i*15,-40,3,34,1,'#4a3a22');rr(c,-100,-46,110,6,2,'#2a2a2a');
 rr(c,-30,-130,10,90,2,'#7a5a2a');rr(c,10,-130,10,90,2,'#7a5a2a');rr(c,-36,-136,62,14,3,'#7a5a2a');rr(c,-26,-132,52,10,2,'#1a1a2a');c.fillStyle='#ffd447';c.font='bold 8px Fredoka,sans-serif';c.textAlign='center';c.save();c.scale(-1,1);c.fillText('JURASSIC SAFARI CO.',-5,-124);c.restore();
 rr(c,-92,-96,22,50,2,'#8a6a3a');rr(c,-98,-110,34,14,3,'#c8402a');ell(c,-81,-78,5,5,hpf<.4?'#2a2a2a':'#ffe8a0');
 c.strokeStyle='#ffe85a';c.lineWidth=1.6;if(Math.sin(t*10)>.2){c.beginPath();c.moveTo(-96,-52);c.lineTo(-80,-60);c.lineTo(-64,-52);c.stroke()}
 ell(c,-30,0,120,5,'rgba(40,30,10,.5)');c.restore()}
return{HUM,bg,base,after}})();

/* Rootbound art: Garden 9 (Tundra) and Garden 10 (Prehistoric) plants + secrets Glacier Campion and Dendrosaurus. */
