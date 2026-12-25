/*§§ =========================================================================
   22. Art: World 5 Emerald Canopy    (src/js/22-art-world5.js)
   The Amazon: smugglers and illegal loggers, props, background.
   ========================================================================= §§*/
/* =====================================================================
   Rootbound art: art/world5.js (Programmer, 2026-12-18)
   World 5 "Emerald Canopy": the Amazon. Cartel smugglers and illegal
   loggers carve the rainforest. Original cartoon humans, thrown crates,
   logs and traps, a misty jungle background, a logging camp as the human
   base and a tribe-help overlay (darts and feathers) for the friendly
   "Forest allies" modifier. Paste after garden4.js.
   ===================================================================== */
const W5ART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+7.3)*43758.5453;return v-Math.floor(v)};
const M=ART.HMAP,reg=(k,skin,head,eye,body,hb,under)=>{M.SKIN[k]=skin;M.HEAD[k]=head;M.EYE[k]=eye;M.BODY[k]=body;ART.HB[k]=hb;if(under)M.UNDER[k]=under};
reg('cutter','#c8905a',[0,-43,9],[6,-43],[-8,-33,16,22,'#c0392b'],[-10,-56,26,56]);
reg('biker','#b8804a',[2,-62,8],[8,-62],[-4,-54,13,17,'#2a2a2a'],[-30,-80,70,80]);
reg('smuggler','#d8a070',[0,-43,9],[6,-43],[-8,-33,16,21,'#e8d8a0'],[-10,-56,26,56]);
reg('enforcer','#a87040',[0,-47,9.6],[6.4,-47],[-11,-37,22,25,'#1a1a1a'],[-15,-64,36,64]);
reg('poacher','#c8905a',[0,-42,9],[6,-42],[-9,-32,18,20,'#5a7a3a'],[-14,-58,30,58]);
reg('capo','#d8a070',[0,-50,11],[7.4,-50],[-14,-40,28,30,'#f4ecd8'],[-18,-72,40,72]);
reg('jefe','#c8905a',[0,-45,9.4],[6.2,-45],[-9,-35,18,22,'#2a1a3a'],[-11,-62,28,62]);
const gold='#e8c040';
const HUM={
/* Illegal Logger: red plaid shirt, yellow hard hat with ear muffs, swings a roaring chainsaw */
cutter(c,t,w,a){legs(c,t*1.1,w,'#3a4a6a',-4,4,11,'#2a1a10');
 rr(c,-8,-33,16,22,5,'#c0392b');c.strokeStyle='#7a1a14';c.lineWidth=1;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(i*5,-33);c.lineTo(i*5,-11);c.stroke()}c.beginPath();c.moveTo(-8,-22);c.lineTo(8,-22);c.stroke();
 ell(c,0,-43,9,9,'#c8905a');c.beginPath();c.ellipse(0,-47,10.4,7.4,0,PI,TAU);c.fillStyle='#f2c030';c.fill();c.fillRect(-11.4,-47.4,22.8,2.2);ell(c,-9,-43,3,4,'#e8602a');ell(c,9,-43,3,4,'#e8602a');
 eyes(c,3,-43,2,5,'mad');
 c.save();c.translate(5,-27);c.rotate(-.5+a*2.2);c.strokeStyle='#c8905a';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(5,6);c.stroke();rr(c,2,3,14,9,2,'#e8702a');rr(c,14,5,22,4,2,'#c8ccd4');c.strokeStyle='#6a707a';c.lineWidth=1;const o=(t*40)%4;for(let i=0;i<5;i++){c.beginPath();c.moveTo(15+i*4+o-4,5);c.lineTo(15+i*4+o-4,9);c.stroke()}c.restore()},
/* Jungle Biker: fast dirt bike with spinning knobbly wheels, rider in black with a green bandana, swings a machete */
biker(c,t,w,a){const sp=w?t*16:0;
 for(const x of[-18,18]){ell(c,x,-10,10,10,'#2a2a2a');ell(c,x,-10,6,6,'#8a8a8a');for(let i=0;i<4;i++){const an=sp+i*PI/2;c.strokeStyle='#4a4a4a';c.lineWidth=1.2;c.beginPath();c.moveTo(x,-10);c.lineTo(x+Math.cos(an)*9,-10+Math.sin(an)*9);c.stroke();ell(c,x+Math.cos(an)*10,-10+Math.sin(an)*10,1.6,1.6,'#1a1a1a')}}
 c.strokeStyle='#c8402a';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(-18,-10);c.lineTo(-6,-26);c.lineTo(12,-26);c.lineTo(18,-10);c.stroke();rr(c,-10,-34,20,10,4,'#e8702a');rr(c,-8,-38,14,5,2,'#2a2a2a');c.strokeStyle='#8a8a8a';c.lineWidth=2;c.beginPath();c.moveTo(14,-28);c.lineTo(20,-44);c.moveTo(14,-44);c.lineTo(26,-44);c.stroke();
 ell(c,26,-34,3,2,'#fff2a8');
 rr(c,-4,-54,13,19,5,'#2a2a2a');ell(c,2,-62,8,8,'#b8804a');c.beginPath();c.ellipse(2,-64,8.6,5,0,PI,TAU);c.fillStyle='#3a8a3a';c.fill();c.fillStyle='#3a8a3a';c.fillRect(-7,-64,3,8);eyes(c,5,-62,1.8,4.6,'mad');
 c.save();c.translate(7,-48);c.rotate(-1.2+a*2.2);c.strokeStyle='#b8804a';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,9);c.stroke();c.strokeStyle='#c8ccd4';c.lineWidth=3;c.beginPath();c.moveTo(0,10);c.lineTo(1,30);c.stroke();c.restore()},
/* Contraband Smuggler: cream linen suit, straw hat, heaves wooden crates marked with a green leaf */
smuggler(c,t,w,a){legs(c,t,w,'#c8b890',-4,4,11,'#6a4a2a');
 rr(c,-8,-33,16,21,5,'#e8d8a0');rr(c,-8,-25,16,2.4,1,'#8a6a3a');
 ell(c,0,-43,9,9,'#d8a070');c.beginPath();c.ellipse(0,-48,15,3.4,0,0,TAU);c.fillStyle='#e8d080';c.fill();c.beginPath();c.ellipse(0,-50,8,6,0,PI,TAU);c.fillStyle='#e8d080';c.fill();c.fillStyle='#2a2a2a';c.fillRect(-8,-51,16,2);
 rr(c,0,-45,11,3.4,1.5,'#1a1a1a');eyes(c,3,-43,1.8,5,'mad');
 c.save();c.translate(5,-27);c.rotate(1.3-a*2.8);c.strokeStyle='#d8a070';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,9);c.stroke();if(a<.5)debris(c,'crate',1.1);c.restore()},
/* Cartel Enforcer (tank): black vest over a red shirt, sunglasses, gold chain, spiked bat */
enforcer(c,t,w,a){legs(c,t*.8,w,'#1a1a1a',-5,5,12,'#0a0a0a');
 rr(c,-11,-37,22,25,6,'#c0392b');rr(c,-11,-37,8,25,3,'#1a1a1a');rr(c,3,-37,8,25,3,'#1a1a1a');c.strokeStyle=gold;c.lineWidth=1.8;c.beginPath();c.arc(0,-35,5.4,.1,PI-.1);c.stroke();
 ell(c,0,-47,9.6,9.6,'#a87040');rr(c,-8,-50,18,5,2,'#0a0a0a');ell(c,-3,-48,3,2,'#6a8aa0');ell(c,5,-48,3,2,'#6a8aa0');rr(c,-9,-58,18,5,2,'#1a1a1a');
 c.save();c.translate(7,-30);c.rotate(-.7+a*2.1);c.strokeStyle='#a87040';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,10);c.stroke();c.strokeStyle='#7a5230';c.lineWidth=5;c.beginPath();c.moveTo(0,8);c.lineTo(2,34);c.stroke();c.fillStyle='#c8ccd4';for(let i=0;i<4;i++)c.fillRect(3,16+i*5,3,2);c.restore()},
/* Poacher: camo jacket, face paint stripes, bush hat; lobs jaw traps */
poacher(c,t,w,a){legs(c,t,w,'#4a5a2a',-4,4,10,'#2a1a10');
 rr(c,-9,-32,18,20,5,'#5a7a3a');c.fillStyle='#3a5a22';for(const [x,y] of[[-5,-27],[2,-22],[-2,-17],[5,-29]])ell(c,x,y,3,2.2,'#3a5a22');c.fillStyle='#8a6a3a';c.fillRect(-9,-18,18,2.4);
 ell(c,0,-42,9,9,'#c8905a');c.beginPath();c.ellipse(0,-46,13,3.6,0,0,TAU);c.fillStyle='#6a7a3a';c.fill();c.beginPath();c.ellipse(0,-48,7.4,5.6,0,PI,TAU);c.fillStyle='#6a7a3a';c.fill();
 c.strokeStyle='#2a3a12';c.lineWidth=1.4;c.beginPath();c.moveTo(1,-40);c.lineTo(9,-41);c.moveTo(1,-37);c.lineTo(9,-38);c.stroke();eyes(c,3,-43,2,5,'mad');
 c.save();c.translate(5,-27);c.rotate(1.6-a*3);c.strokeStyle='#c8905a';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,9);c.stroke();if(a<.5)debris(c,'trap',1.1);c.restore()},
/* Plantation Boss (big ranged): white suit and panama hat, cigar, bulging gold watch, heaves whole logs */
capo(c,t,w,a){const lift=Math.min(1,a*1.6);legs(c,t*.7,w,'#d8d0c0',-7,7,14,'#2a1a10');
 rr(c,-15,-41,30,31,10,'#f4ecd8');c.strokeStyle='#c8c0a8';c.lineWidth=1.4;c.beginPath();c.moveTo(0,-41);c.lineTo(0,-12);c.stroke();rr(c,-15,-26,30,3,1.5,'#3a8a4a');
 c.strokeStyle='#f4ecd8';c.lineWidth=5;c.lineCap='round';for(const s of[-1,1]){c.beginPath();c.moveTo(s*12,-36);c.quadraticCurveTo(s*20,-50,s*13,-62-lift*14);c.stroke();ell(c,s*13,-63-lift*14,3.2,3.2,'#d8a070')}
 ell(c,0,-50,11,11,'#d8a070');rr(c,2,-46,12,2.4,1,'#6a3a1a');ell(c,14,-46,1.6,1.6,'#ff6a2a');eyes(c,4,-51,2.2,5.5,'mad');
 c.beginPath();c.ellipse(0,-56,15,4,0,0,TAU);c.fillStyle='#f0e0a0';c.fill();c.beginPath();c.ellipse(0,-59,9.4,7,0,PI,TAU);c.fillStyle='#f0e0a0';c.fill();c.fillStyle='#2a2a2a';c.fillRect(-9.4,-60,18.8,2.4);
 if(lift<.9){c.save();c.translate(0,-70-lift*16);c.rotate(-.08);debris(c,'log',1.5);c.restore()}},
/* Cartel Jefe (mini boss): black suit, purple shirt, gold chains, fedora and shades, a gold-headed cane */
jefe(c,t,w,a){legs(c,t*.8,w,'#1a1a2a',-4,4,12,'#0a0a0a');
 rr(c,-9,-35,18,22,6,'#2a1a3a');c.fillStyle='#8a3ac0';c.beginPath();c.moveTo(-4,-35);c.lineTo(4,-35);c.lineTo(0,-24);c.closePath();c.fill();c.strokeStyle=gold;c.lineWidth=1.6;c.beginPath();c.arc(0,-33,6,.1,PI-.1);c.stroke();c.beginPath();c.arc(0,-31,5,.1,PI-.1);c.stroke();
 ell(c,0,-45,9.4,9.4,'#c8905a');rr(c,-8,-48,18,5,2,'#0a0a0a');ell(c,-2,-46,3,2,'#e8c040');ell(c,6,-46,3,2,'#e8c040');
 c.beginPath();c.ellipse(0,-50,14,3.4,0,0,TAU);c.fillStyle='#2a2a3a';c.fill();rr(c,-8,-60,16,11,3,'#2a2a3a');c.fillStyle='#8a3ac0';c.fillRect(-8,-53,16,2.4);
 c.save();c.translate(6,-30);c.rotate(-1.2+a*1.7);c.strokeStyle='#2a1a3a';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,12.5);c.stroke();c.translate(0,12);c.rotate(.2);rr(c,-1.6,-3,3.2,28,1.4,'#1a1a1a');ell(c,0,-4,5,5,gold);c.restore()},
};
function debris(c,k,s){c.save();c.scale(s,s);
 if(k==='crate'){rr(c,-6,-6,12,12,1.4,'#b88a4a');c.strokeStyle='#7a5222';c.lineWidth=1;c.beginPath();c.moveTo(-6,-2);c.lineTo(6,-2);c.moveTo(-6,2);c.lineTo(6,2);c.moveTo(-6,-6);c.lineTo(6,6);c.stroke();ell(c,0,0,2.4,2.4,'#3a8a3a')}
 else if(k==='trap'){c.strokeStyle='#6a707a';c.lineWidth=1.6;c.beginPath();c.arc(0,0,5,PI,TAU);c.stroke();c.beginPath();c.arc(0,0,5,0,PI);c.stroke();c.fillStyle='#8a909a';for(let i=-3;i<=3;i+=2){c.beginPath();c.moveTo(i-1,-.4);c.lineTo(i,-3.4);c.lineTo(i+1,-.4);c.fill();c.beginPath();c.moveTo(i-1,.4);c.lineTo(i,3.4);c.lineTo(i+1,.4);c.fill()}}
 else if(k==='log'){rr(c,-13,-5,26,10,4,'#8a5a30');ell(c,13,0,3.6,5,'#d8b078');ell(c,13,0,1.8,2.6,'#b8884a');c.strokeStyle='#5a3a1c';c.lineWidth=.9;c.beginPath();c.moveTo(-10,-2);c.lineTo(6,-2);c.moveTo(-8,2);c.lineTo(8,2);c.stroke()}
 c.restore()}
const J={crate:1,trap:1,log:1};
function junk(c,k,x,y,sc,t,spin){c.save();c.translate(x,y);c.rotate(spin?t*9:0);debris(c,k,sc*(k==='log'?1:1.4));c.restore()}
function litter(c,x,y,sc,k,age){c.save();c.translate(x,y);c.globalAlpha=Math.min(1,age);c.rotate(.3);debris(c,k,sc*1.2);c.restore();c.globalAlpha=1}
/* misty Amazon: green-gold sky, light shafts, far hills, huge trunks with vines, a brown river, ferns */
function bg(c,cam,sc,cw,ch,oy,t,k,GY,W,wave){flat(c);
 const g=c.createLinearGradient(0,oy,0,oy+GY*sc);g.addColorStop(0,'#9ad4a0');g.addColorStop(.55,'#c8e8b0');g.addColorStop(1,'#f0f0b8');c.fillStyle=g;c.fillRect(0,0,cw,ch);
 paper(c,k*.6);
 const mx=v=>(v-cam*.08)*sc,my=v=>oy+v*sc;
 for(let i=0;i<5;i++){const x0=100+i*340,h=70+H(i)*50;c.beginPath();c.moveTo(mx(x0-260),my(GY-30));c.quadraticCurveTo(mx(x0-90),my(GY-30-h*1.4),mx(x0),my(GY-30-h));c.quadraticCurveTo(mx(x0+120),my(GY-30-h*1.3),mx(x0+260),my(GY-30));c.closePath();c.fillStyle=i%2?'#7ab890':'#6aa880';c.fill()}
 c.save();c.globalAlpha=.16;c.fillStyle='#fff8c0';for(let i=0;i<5;i++){const x=(60+i*220-cam*.1)*sc+Math.sin(t*.3+i)*8;c.beginPath();c.moveTo(x,oy);c.lineTo(x+40*sc,oy);c.lineTo(x+150*sc,oy+GY*sc);c.lineTo(x+60*sc,oy+GY*sc);c.closePath();c.fill()}c.restore();
 const X3=v=>(v-cam*.3)*sc,Y3=v=>oy+v*sc;
 const tree=(x,s,i)=>{c.fillStyle=i%2?'#6a5238':'#5a4630';c.beginPath();c.moveTo(X3(x-12*s),Y3(GY-30));c.quadraticCurveTo(X3(x-6*s),Y3(GY-80*s),X3(x-5*s),Y3(-10));c.lineTo(X3(x+5*s),Y3(-10));c.quadraticCurveTo(X3(x+6*s),Y3(GY-80*s),X3(x+12*s),Y3(GY-30));c.closePath();c.fill();
  c.strokeStyle=i%2?'#3a8a3a':'#4a9a44';c.lineWidth=1.8*sc;for(let j=0;j<3;j++){const vx=x+(j-1)*5*s,sw=Math.sin(t*.7+j+i)*3;c.beginPath();c.moveTo(X3(vx),Y3(20));c.quadraticCurveTo(X3(vx+sw),Y3(80),X3(vx+sw*.5),Y3(GY*.5+j*20));c.stroke()}
  ell(c,X3(x),Y3(8),44*s*sc,20*s*sc,i%2?'#4a9a4a':'#3f8a42')};
 for(const [x,s] of[[120,1.1],[420,1.3],[760,1],[1060,1.2],[1380,1.1]])tree(x,s,x|0);
 wave(c,-200,W+600,GY-30,3,'#78b078',sc,cam,.4,oy,ch);
 const X=v=>(v-cam*.55)*sc,Y=v=>oy+v*sc;
 ell(c,X(700),Y(GY-6),420*sc,9*sc,'#9a7a50');ell(c,X(700),Y(GY-7),400*sc,6*sc,'#b89868');c.fillStyle='#fff';c.globalAlpha=.35;c.fillRect(X(620+Math.sin(t*.6)*30),Y(GY-8),60*sc,1.4*sc);c.fillRect(X(860+Math.sin(t*.5)*30),Y(GY-6),40*sc,1.2*sc);c.globalAlpha=1;
 const palm=(x,y,s,ph)=>{c.strokeStyle='#7a5a3a';c.lineWidth=3.4*s*sc;c.lineCap='round';c.beginPath();c.moveTo(X(x),Y(y));c.quadraticCurveTo(X(x+4*s),Y(y-26*s),X(x+Math.sin(t*.9+ph)),Y(y-48*s));c.stroke();for(let j=0;j<6;j++){const an=-PI+j*PI/5+Math.sin(t+j+ph)*.06;c.strokeStyle=j%2?'#3a8a3a':'#4a9a44';c.lineWidth=2.2*s*sc;c.beginPath();c.moveTo(X(x),Y(y-48*s));c.quadraticCurveTo(X(x+Math.cos(an)*12*s),Y(y-48*s+Math.sin(an)*12*s-6*s),X(x+Math.cos(an)*22*s),Y(y-48*s+Math.sin(an)*14*s+8*s));c.stroke()}};
 for(const [x,s,p] of[[240,1.1,0],[560,1,1],[900,1.2,2],[1240,1,3],[1500,1.1,4]])palm(x,GY-8,s,p);
 for(let i=0;i<30;i++){const fx=(i*52-cam*.9)%1900*sc;const fh=(10+H(i)*16)*sc;c.strokeStyle=i%3?'#3a8a3a':'#4aa044';c.lineWidth=2.4*sc;c.lineCap='round';for(const d of[-1,0,1]){c.beginPath();c.moveTo(fx,oy+GY*sc);c.quadraticCurveTo(fx+d*8*sc,oy+GY*sc-fh,fx+d*14*sc+Math.sin(t+i)*1.4,oy+GY*sc-fh*.7);c.stroke()}}
 for(let i=0;i<20;i++){const ph=(t*.05+H(i))%1,x=((H(i+9)*W*1.3-ph*220-cam*.8)%(W*1.3)+W*1.3)%(W*1.3)*sc,y=oy+(40+H(i+3)*(GY-60))*sc;c.globalAlpha=.55*(1-ph);ell(c,x,y,2*sc,1.2*sc,'#f4f8b0');c.globalAlpha=1}}
/* human base: a logging camp, a sawmill shed with a spinning blade, stacked logs, a crane and a green banner */
function base(c,hpf,t){
 rr(c,-80,-62,98,62,3,'#9a6a3a');c.strokeStyle='#6a4422';c.lineWidth=1.4;for(let x=-76;x<16;x+=9){c.beginPath();c.moveTo(x,-62);c.lineTo(x,0);c.stroke()}
 c.beginPath();c.moveTo(-88,-62);c.lineTo(-31,-88);c.lineTo(28,-62);c.closePath();c.fillStyle='#4a6a3a';c.fill();
 rr(c,-62,-46,22,20,2,hpf<.4?'#2a2a2a':'#f2d98a');rr(c,-20,-40,22,40,2,'#5a3a22');
 c.save();c.translate(60,-30);c.rotate(-t*5);ell(c,0,0,17,17,'#c8ccd4');for(let i=0;i<10;i++){const an=i/10*TAU;c.fillStyle='#8a909a';c.beginPath();c.moveTo(Math.cos(an)*17,Math.sin(an)*17);c.lineTo(Math.cos(an+.12)*22,Math.sin(an+.12)*22);c.lineTo(Math.cos(an+.3)*17,Math.sin(an+.3)*17);c.fill()}ell(c,0,0,4,4,'#4a4a4a');c.restore();
 for(let r=0;r<3;r++)for(let i=0;i<3-r;i++){ell(c,34+i*16+r*8,-6-r*11,8,5.4,'#8a5a30');ell(c,40+i*16+r*8,-6-r*11,1,0,'#d8b078')}
 c.strokeStyle='#d0b020';c.lineWidth=3;c.beginPath();c.moveTo(96,0);c.lineTo(96,-110);c.lineTo(46,-110);c.stroke();c.strokeStyle='#2a2a2a';c.lineWidth=1.2;c.beginPath();c.moveTo(52,-110);c.lineTo(52,-86+Math.sin(t*2)*3);c.stroke();rr(c,48,-86+Math.sin(t*2)*3,8,6,1,'#8a5a30');
 rr(c,-92,-116,100,24,3,'#2a7a3a');c.fillStyle='#fbf6e8';c.font='bold 11px Fredoka,sans-serif';c.textAlign='center';c.save();c.scale(-1,1);c.fillText('GREENGOLD TIMBER',42,-100);c.restore();
 c.strokeStyle='#d8d8d8';c.lineWidth=2;c.beginPath();c.moveTo(-90,0);c.lineTo(-90,-62);c.stroke();c.beginPath();c.moveTo(-90,-62);c.lineTo(-90+(Math.sin(t*3)*3-22),-55);c.lineTo(-90,-48);c.closePath();c.fillStyle='#e8c040';c.fill();
 if(hpf<.5){for(let i=0;i<3;i++){const p=(t*.7+i/3)%1;ell(c,-30+i*30,-92-p*40,6+p*8,5+p*6,`rgba(90,90,80,${.5*(1-p)})`)}}}
/* tribe help: darts and feathers fly across the lane (f runs 2.2 to 0) */
function tribe(c,cw,ch,oy,sc,f,kind){c.save();const p=1-f/2.2;c.globalAlpha=Math.min(1,f*2)*.9;
 if(kind===0){for(let i=0;i<26;i++){const y=oy+(70+H(i)*140)*sc,x=((p*1.4+H(i+3)*.5)%1)*cw*1.2-cw*.1;c.strokeStyle='#6a4a22';c.lineWidth=1.6*sc;c.beginPath();c.moveTo(x,y);c.lineTo(x+26*sc,y+5*sc);c.stroke();c.fillStyle='#4a5a4a';c.beginPath();c.moveTo(x+33*sc,y+6.4*sc);c.lineTo(x+24*sc,y+1.6*sc);c.lineTo(x+25*sc,y+9*sc);c.fill();c.fillStyle=i%2?'#e83a3a':'#f2c030';c.beginPath();c.moveTo(x,y);c.lineTo(x-6*sc,y-3*sc);c.lineTo(x+4*sc,y-1*sc);c.lineTo(x-4*sc,y+3*sc);c.fill()}}
 else{for(let i=0;i<30;i++){const x=cw*H(i)+Math.sin(p*6+i)*20,y=oy+((p*220+H(i+5)*240)%240)*sc;ell(c,x,y,5*sc,2.4*sc,kind===1?['#7af07a','#e8ffb0'][i%2]:['#5ad0f0','#c8f4ff'][i%2])}}
 c.restore()}
return{HUM,J,junk,litter,bg,base,debris,tribe}})();

