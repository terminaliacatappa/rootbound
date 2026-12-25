/*§§ =========================================================================
   20. Art: World 4 Dustwind Oasis    (src/js/20-art-world4.js)
   Desert oasis versus the Mirage Water Company: humans, props,
   background.
   ========================================================================= §§*/
/* =====================================================================
   Rootbound art: art/world4.js (Programmer, 2026-12-18)
   World 4 "Dustwind Oasis": a desert oasis and savannah that the Mirage
   Water Company wants to pump dry. Original cartoon desert-dwelling
   humans in the same style as world3.js, thrown clay junk, a bright
   midday desert background (sun, buttes, dunes, acacias, a baobab and
   giraffes far away, a mud-brick village by an oasis pond) and a pump
   station as the human base.
   Paste after world3.js. Uses the game's legs, rr, ell, eyes, flat,
   paper, wave.
   ===================================================================== */
const W4ART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
const M=ART.HMAP,reg=(k,skin,head,eye,body,hb,under)=>{M.SKIN[k]=skin;M.HEAD[k]=head;M.EYE[k]=eye;M.BODY[k]=body;ART.HB[k]=hb;if(under)M.UNDER[k]=under};
reg('wanderer','#c8905a',[0,-43,9],[6,-43],[-8,-33,16,22,'#e8d8b0'],[-10,-55,26,55]);
reg('camelrider','#b8804a',[0,-70,8],[6,-70],[-6,-62,13,17,'#c8402a'],[-34,-90,76,90]);
reg('slinger','#a87040',[0,-43,9],[6,-43],[-8,-33,16,21,'#b8603a'],[-10,-55,26,55]);
reg('guard','#c8905a',[0,-46,9.4],[6.2,-46],[-10,-36,20,24,'#8a5a32'],[-14,-62,34,62]);
reg('hawker','#d8a070',[0,-42,9],[6,-42],[-9,-32,18,20,'#3a8a8a'],[-16,-58,32,58]);
reg('master','#a87040',[0,-50,11],[7.4,-50],[-14,-40,28,30,'#a8302a'],[-18,-72,40,72]);
reg('baron','#e8b890',[0,-45,9.4],[6.2,-45],[-9,-35,18,22,'#1a6a6a'],[-11,-62,28,62]);
const gold='#e8c040',turban=(c,y,col,r=9.6)=>{c.beginPath();c.ellipse(0,y,r,r*.78,0,PI,TAU);c.fillStyle=col;c.fill();c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=.8;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*r*.36,y-r*.74);c.lineTo(i*r*.5,y+.4);c.stroke()}c.fillStyle=col;c.fillRect(-r,y-.5,r*2,2.4)};
const HUM={
/* Dune Wanderer: cream desert robe, blue head wrap with a trailing end, carries a walking staff and whacks with it */
wanderer(c,t,w,a){legs(c,t*1.2,w,'#c8b080',-4,4,11,'#6a4a2a');
 rr(c,-8,-33,16,22,5,'#e8d8b0');c.strokeStyle='#c8b488';c.lineWidth=1;c.beginPath();c.moveTo(-8,-22);c.lineTo(8,-22);c.stroke();rr(c,-8,-24,16,2.4,1,'#b8603a');
 ell(c,0,-43,9,9,'#c8905a');turban(c,-45,'#3a6aa8');c.strokeStyle='#3a6aa8';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(-8,-47);c.quadraticCurveTo(-15,-42,-13+Math.sin(t*6)*1.6,-33);c.stroke();
 rr(c,0,-44,10,5,2,'#e8d8b0');eyes(c,3,-44,1.8,5,'mad');
 c.save();c.translate(5,-28);c.rotate(-.6+a*2.4);c.strokeStyle='#c8905a';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,9);c.stroke();c.strokeStyle='#7a5230';c.lineWidth=2.2;c.beginPath();c.moveTo(0,-6);c.lineTo(0,26);c.stroke();ell(c,0,-7,2.6,2.6,'#a8702a');c.restore()},
/* Camel Courier: a fast dromedary with a red-turbaned rider who swings a rolled carpet */
camelrider(c,t,w,a){const sp=w?t*9:0;
 for(const [x,ph] of[[-18,0],[-10,2],[12,1],[20,3]]){const s=Math.sin(sp+ph)*(w?6:0);c.strokeStyle=x<0?'#a8783a':'#b8884a';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(x,-26);c.lineTo(x+s,-8);c.lineTo(x+s*1.3,-1);c.stroke();ell(c,x+s*1.3+1,-1,3,1.8,'#6a4a2a')}
 ell(c,-4,-34,26,13,'#c8964e');ell(c,-4,-31,22,8,'#d8a860');ell(c,-14,-46,7,7,'#c8964e');
 c.strokeStyle='#c8964e';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(18,-38);c.quadraticCurveTo(30,-54,28+Math.sin(sp)*.8,-66);c.stroke();ell(c,33,-68,7,4.6,'#c8964e');ell(c,36,-67,3,2.4,'#d8a860');ell(c,31,-71,1.2,1.2,'#2a1a10');
 c.strokeStyle='#c8402a';c.lineWidth=2;c.beginPath();c.moveTo(14,-48);c.lineTo(30,-60);c.stroke();rr(c,-22,-45,24,6,2,'#c8402a');rr(c,-22,-45,24,2,1,gold);
 rr(c,-6,-62,13,17,5,'#c8402a');ell(c,0,-70,8,8,'#b8804a');turban(c,-72,'#e8e0d0',8.4);eyes(c,3,-70,1.8,4.6,'mad');
 c.save();c.translate(6,-56);c.rotate(-1.1+a*2.4);c.strokeStyle='#b8804a';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,9);c.stroke();c.translate(0,10);rr(c,-3.4,-1,7,22,3,'#2a8a8a');for(let i=0;i<4;i++){c.fillStyle=i%2?'#e8c040':'#c8402a';c.fillRect(-3.4,2+i*5,7,2)}c.restore()},
/* Date Slinger: rust-red robe, wide-brimmed sun hat, whirls a sling loaded with clay pots */
slinger(c,t,w,a){legs(c,t,w,'#8a6a42',-4,4,11,'#5a3a22');
 rr(c,-8,-33,16,21,5,'#b8603a');c.fillStyle='#e8c040';c.fillRect(-8,-24,16,2.4);rr(c,-6,-20,12,3,1,'#8a3a22');
 ell(c,0,-43,9,9,'#a87040');c.beginPath();c.ellipse(0,-48,16,3.2,0,0,TAU);c.fillStyle='#e0c070';c.fill();c.beginPath();c.ellipse(0,-50,8.4,6,0,PI,TAU);c.fillStyle='#e0c070';c.fill();c.fillStyle='#b8603a';c.fillRect(-8.4,-51.5,16.8,2);
 eyes(c,3,-43,2,5,'mad');
 c.save();c.translate(5,-28);const an=-1.2+a*5.5;c.rotate(an);c.strokeStyle='#a87040';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,9);c.stroke();
 c.strokeStyle='#8a6a42';c.lineWidth=1;c.beginPath();c.moveTo(0,9);c.lineTo(2,22);c.stroke();rr(c,-3,21,6,6,2.4,'#b8603a');c.restore()},
/* Caravan Guard: leather armour, conical iron cap, big round studded shield and a spear thrust */
guard(c,t,w,a){legs(c,t*.8,w,'#5a4a32',-5,5,12,'#3a2a1a');
 rr(c,-10,-36,20,24,6,'#8a5a32');c.strokeStyle='#5a3a1c';c.lineWidth=1.2;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-10,-30+i*7);c.lineTo(10,-30+i*7);c.stroke()}rr(c,-10,-22,20,3,1,gold);
 ell(c,0,-46,9.4,9.4,'#c8905a');c.beginPath();c.moveTo(-10,-48);c.lineTo(0,-64);c.lineTo(10,-48);c.closePath();c.fillStyle='#9aa0a8';c.fill();c.fillStyle='#6a707a';c.fillRect(-10.4,-49,20.8,2.4);rr(c,-1,-52,2,5,1,'#6a707a');
 eyes(c,3,-46,2.2,5,'mad');
 ell(c,-7,-27,9,11,'#c8402a');ell(c,-7,-27,6.4,8,'#e8c040');ell(c,-7,-27,2.4,2.4,'#c8402a');for(let i=0;i<6;i++)ell(c,-7+Math.cos(i)*7,-27+Math.sin(i)*8.4,1,1,'#fbf6e8');
 c.save();c.translate(6,-28);c.rotate(-.2+a*.7);c.translate(a*10,0);c.strokeStyle='#c8905a';c.lineWidth=3.2;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(7,2);c.stroke();c.strokeStyle='#7a5230';c.lineWidth=2.2;c.beginPath();c.moveTo(-8,3);c.lineTo(30,0);c.stroke();c.beginPath();c.moveTo(30,-3);c.lineTo(40,0);c.lineTo(30,3);c.closePath();c.fillStyle='#c8ccd4';c.fill();c.restore()},
/* Water Hawker: wide straw hat, teal vest and a huge pack of waterskins; lobs skins at plants */
hawker(c,t,w,a){legs(c,t,w,'#e8dcc0',-4,4,10,'#6a4a2a');
 c.save();c.translate(-10,-30);c.rotate(-.1);for(const [x,y,r] of[[-4,-6,8],[3,-12,7],[-3,-16,6.4],[4,0,7]])ell(c,x,y,r*.8,r,x%2?'#a8703a':'#b8803e');c.strokeStyle='#5a3a1c';c.lineWidth=1;c.beginPath();c.moveTo(-8,-18);c.lineTo(6,-10);c.stroke();c.restore();
 rr(c,-9,-32,18,20,5,'#3a8a8a');rr(c,-9,-24,18,2.4,1,'#fbf6e8');
 ell(c,0,-42,9,9,'#d8a070');c.beginPath();c.ellipse(0,-47,13,4,0,0,TAU);c.fillStyle='#d8b868';c.fill();c.beginPath();c.ellipse(0,-49,7,5.4,0,PI,TAU);c.fillStyle='#d8b868';c.fill();
 eyes(c,3,-42,2,5,'mad');
 c.save();c.translate(5,-27);c.rotate(1.7-a*3);c.strokeStyle='#d8a070';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,9);c.stroke();if(a<.5){ell(c,0,13,4,6,'#b8803e')}c.restore()},
/* Caravan Master (big ranged): towering, red robe with gold edging, huge turban, heaves a giant clay jar */
master(c,t,w,a){const lift=Math.min(1,a*1.6);legs(c,t*.7,w,'#6a3a22',-7,7,14,'#2a1a10');
 rr(c,-15,-41,30,31,10,'#a8302a');c.strokeStyle=gold;c.lineWidth=2.2;c.beginPath();c.moveTo(-14,-14);c.lineTo(14,-14);c.stroke();c.beginPath();c.moveTo(0,-41);c.lineTo(0,-12);c.stroke();rr(c,-15,-26,30,4,1.5,gold);
 c.strokeStyle='#a8302a';c.lineWidth=5;c.lineCap='round';for(const s of[-1,1]){c.beginPath();c.moveTo(s*12,-36);c.quadraticCurveTo(s*20,-50,s*13,-62-lift*14);c.stroke();ell(c,s*13,-63-lift*14,3,3,'#a87040')}
 ell(c,0,-50,11,11,'#a87040');ell(c,0,-43,8,4.5,'#2a1a10');eyes(c,4,-51,2.2,5.5,'mad');
 c.beginPath();c.ellipse(0,-56,13,9,0,PI,TAU);c.fillStyle='#fbf6e8';c.fill();c.strokeStyle='rgba(0,0,0,.15)';c.lineWidth=1;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*4,-64);c.lineTo(i*5.6,-56);c.stroke()}rr(c,-13,-56.5,26,2.6,1,gold);ell(c,0,-60,2.4,2.4,'#d0203a');
 if(lift<.9){c.save();c.translate(0,-70-lift*16);c.rotate(-.08);debris(c,'jar',1.5);c.restore()}},
/* Water Baron (mini boss): teal and gold robe, pith helmet with goggles, big curled moustache, a pressure-gauge cane */
baron(c,t,w,a){legs(c,t*.8,w,'#0e4a4a',-4,4,12,'#1a1a1a');
 rr(c,-9,-35,18,22,6,'#1a6a6a');c.fillStyle='#fbf6e8';c.beginPath();c.moveTo(-4,-35);c.lineTo(4,-35);c.lineTo(0,-27);c.closePath();c.fill();c.strokeStyle=gold;c.lineWidth=1.6;c.beginPath();c.moveTo(-9,-34);c.lineTo(9,-16);c.stroke();rr(c,-9,-21,18,2.4,1,gold);
 ell(c,0,-45,9.4,9.4,'#e8b890');c.strokeStyle='#2a1a12';c.lineWidth=2;c.lineCap='round';c.beginPath();c.moveTo(3,-40);c.quadraticCurveTo(9,-38,11,-42);c.stroke();c.beginPath();c.moveTo(3,-40);c.quadraticCurveTo(-3,-38,-5,-42);c.stroke();eyes(c,3,-46,2,5,'mad');
 c.beginPath();c.ellipse(0,-50,11,8.4,0,PI,TAU);c.fillStyle='#f4ecd8';c.fill();c.fillRect(-13,-50.5,26,2.4);rr(c,-10,-54,20,3,1,'#c8402a');ell(c,5,-48,3.2,2.4,'#2a8ad0');ell(c,5,-48,1.6,1.2,'#bfe8ff');
 c.save();c.translate(6,-30);c.rotate(-1.2+a*1.7);c.strokeStyle='#1a6a6a';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,12.5);c.stroke();c.translate(0,12);c.rotate(.2);rr(c,-1.6,-3,3.2,28,1.4,'#3a3a3a');ell(c,0,-4,5.4,5.4,gold);ell(c,0,-4,3.8,3.8,'#fbf6e8');c.strokeStyle='#c8202a';c.lineWidth=1;c.beginPath();c.moveTo(0,-4);c.lineTo(2.4,-5.6);c.stroke();c.restore()},
};
/* thrown junk, drawn upright */
const J={pot:1,date:1,jar:1,skin:1};
function debris(c,k,s){c.save();c.scale(s,s);
 if(k==='pot'){c.beginPath();c.moveTo(-2.6,-4);c.lineTo(2.6,-4);c.quadraticCurveTo(5.6,0,2.6,4.6);c.lineTo(-2.6,4.6);c.quadraticCurveTo(-5.6,0,-2.6,-4);c.fillStyle='#b8603a';c.fill();c.fillStyle='#8a3a22';c.fillRect(-2.6,-1,5.2,1.6);rr(c,-2,-5.6,4,2,.8,'#a8502e')}
 else if(k==='date'){ell(c,0,0,3.6,2.2,'#5a2a14');ell(c,-.8,-.6,1.4,.8,'#8a4a24');c.strokeStyle='#4a2410';c.lineWidth=.8;c.beginPath();c.moveTo(3,-1);c.lineTo(5,-3);c.stroke()}
 else if(k==='skin'){c.beginPath();c.moveTo(-3.4,-4);c.quadraticCurveTo(-6,2,-2.6,5.4);c.lineTo(3,5.4);c.quadraticCurveTo(6,2,3.4,-4);c.closePath();c.fillStyle='#b8803e';c.fill();c.strokeStyle='#7a5222';c.lineWidth=.9;c.stroke();rr(c,-1.6,-6.4,3.2,3,1,'#6a4a22');c.strokeStyle='#5a3a1c';c.beginPath();c.moveTo(-3,1);c.lineTo(3,1);c.stroke()}
 else if(k==='jar'){c.beginPath();c.moveTo(-6,-10);c.lineTo(6,-10);c.quadraticCurveTo(14,-1,8,10);c.lineTo(-8,10);c.quadraticCurveTo(-14,-1,-6,-10);c.closePath();c.fillStyle='#b8603a';c.fill();c.fillStyle='#e8c040';c.fillRect(-11,-3,22,3);c.fillStyle='#8a3a22';for(let i=-2;i<=2;i++)c.fillRect(i*4-.6,3,1.2,4);rr(c,-6,-13,12,4,1.6,'#a8502e')}
 c.restore()}
function junk(c,k,x,y,sc,t,spin){c.save();c.translate(x,y);c.rotate(spin?t*9:0);debris(c,k,sc*(k==='jar'?1:1.4));c.restore()}
function litter(c,x,y,sc,k,age){c.save();c.translate(x,y);c.globalAlpha=Math.min(1,age);c.rotate(.3);debris(c,k,sc*1.2);c.restore();c.globalAlpha=1}
/* bright desert midday: pale sky, big sun, buttes, dunes, savannah acacias, a baobab and giraffes far off, a mud-brick oasis village */
function bg(c,cam,sc,cw,ch,oy,t,k,GY,W,wave){flat(c);
 const g=c.createLinearGradient(0,oy,0,oy+GY*sc);g.addColorStop(0,'#7cc4ec');g.addColorStop(.5,'#cfe8f0');g.addColorStop(1,'#fcecc0');c.fillStyle=g;c.fillRect(0,0,cw,ch);
 const sx=cw*.78-cam*sc*.03,sy=oy+66*sc;ell(c,sx,sy,44*sc,44*sc,'rgba(255,244,190,.35)');ell(c,sx,sy,30*sc,30*sc,'#fff2a8');ell(c,sx,sy,22*sc,22*sc,'#ffe070');
 paper(c,k*.6);
 const mx=v=>(v-cam*.08)*sc,my=v=>oy+v*sc;
 for(const [x0,w0,h,col] of[[160,150,110,'#d8a070'],[620,200,150,'#cc9060'],[1100,170,100,'#d8a070'],[1560,190,130,'#cc9060']]){const y0=GY-40;c.beginPath();c.moveTo(mx(x0-w0),my(y0));c.lineTo(mx(x0-w0*.7),my(y0-h*.6));c.lineTo(mx(x0-w0*.62),my(y0-h));c.lineTo(mx(x0+w0*.5),my(y0-h));c.lineTo(mx(x0+w0*.6),my(y0-h*.55));c.lineTo(mx(x0+w0),my(y0));c.closePath();c.fillStyle=col;c.fill();
  c.strokeStyle='rgba(120,70,40,.28)';c.lineWidth=1.4*sc;for(let i=1;i<4;i++){c.beginPath();c.moveTo(mx(x0-w0*(.9-i*.04)),my(y0-h*i*.2));c.lineTo(mx(x0+w0*(.9-i*.04)),my(y0-h*i*.2));c.stroke()}}
 wave(c,-200,W+600,GY-40,5,'#e8c488',sc,cam,.22,oy,ch);
 const X3=v=>(v-cam*.3)*sc,Y3=v=>oy+v*sc;
 const acacia=(x,y,s)=>{c.strokeStyle='#6a5a3a';c.lineWidth=3*s*sc;c.lineCap='round';c.beginPath();c.moveTo(X3(x),Y3(y));c.quadraticCurveTo(X3(x+3*s),Y3(y-18*s),X3(x-2*s),Y3(y-30*s));c.stroke();c.beginPath();c.moveTo(X3(x-2*s),Y3(y-30*s));c.lineTo(X3(x+14*s),Y3(y-38*s));c.moveTo(X3(x-2*s),Y3(y-30*s));c.lineTo(X3(x-16*s),Y3(y-36*s));c.stroke();ell(c,X3(x),Y3(y-42*s),30*s*sc,7*s*sc,'#7a9a4a');ell(c,X3(x-8*s),Y3(y-44*s),18*s*sc,5*s*sc,'#8aaa56')};
 for(const [x,s] of[[180,1.1],[460,.9],[760,1.2],[1180,1],[1480,1.15]])acacia(x,GY-34,s);
 const bao=(x,y,s)=>{c.fillStyle='#8a7a5a';c.beginPath();c.moveTo(X3(x-14*s),Y3(y));c.quadraticCurveTo(X3(x-12*s),Y3(y-34*s),X3(x-7*s),Y3(y-46*s));c.lineTo(X3(x+7*s),Y3(y-46*s));c.quadraticCurveTo(X3(x+12*s),Y3(y-34*s),X3(x+14*s),Y3(y));c.closePath();c.fill();c.strokeStyle='#8a7a5a';c.lineWidth=3*s*sc;c.lineCap='round';for(const d of[-1,0,1]){c.beginPath();c.moveTo(X3(x+d*5*s),Y3(y-44*s));c.lineTo(X3(x+d*22*s),Y3(y-62*s));c.stroke();ell(c,X3(x+d*24*s),Y3(y-64*s),8*s*sc,5*s*sc,'#7a9a4a')}};
 bao(940,GY-34,1.3);bao(40,GY-34,1);
 const gir=(x,y,s,ph)=>{const k2=Math.sin(t*.6+ph)*1.6;c.strokeStyle='#d8a040';c.lineWidth=2*s*sc;c.lineCap='round';for(const d of[-6,-3,4,7]){c.beginPath();c.moveTo(X3(x+d*s),Y3(y-12*s));c.lineTo(X3(x+d*s),Y3(y));c.stroke()}ell(c,X3(x),Y3(y-14*s),9*s*sc,5*s*sc,'#e8b050');c.lineWidth=3*s*sc;c.beginPath();c.moveTo(X3(x+6*s),Y3(y-16*s));c.lineTo(X3(x+11*s+k2*s),Y3(y-34*s));c.stroke();ell(c,X3(x+13*s+k2*s),Y3(y-36*s),3.4*s*sc,2*s*sc,'#e8b050');c.fillStyle='#a8601e';for(const [dx,dy] of[[-3,-15],[2,-13],[8,-26],[6,-20]])c.fillRect(X3(x+dx*s),Y3(y+dy*s),1.6*s*sc,1.6*s*sc)};
 gir(340,GY-32,1.1,0);gir(372,GY-32,.85,2);gir(1290,GY-32,1,4);
 wave(c,-200,W+600,GY-30,3,'#f0cf8e',sc,cam,.4,oy,ch);
 const X=v=>(v-cam*.55)*sc,Y=v=>oy+v*sc;
 const house=(x,y,i)=>{const w=70+(i%3)*12,h=36+(i%2)*10;c.fillStyle=i%2?'#e0b078':'#d8a468';c.fillRect(X(x),Y(y-h),w*sc,h*sc);c.fillStyle='rgba(120,70,30,.22)';c.fillRect(X(x),Y(y-h),w*sc,4*sc);
  c.fillStyle='#4a2a1a';c.fillRect(X(x+w*.4),Y(y-22),12*sc,22*sc);ell(c,X(x+w*.4+6),Y(y-22),6*sc,4*sc,'#4a2a1a');
  c.fillStyle='#4a6a8a';c.fillRect(X(x+w*.1),Y(y-h+10),8*sc,10*sc);
  c.strokeStyle='#8a5a32';c.lineWidth=2*sc;for(let j=0;j<3;j++){c.beginPath();c.moveTo(X(x+4+j*18),Y(y-h));c.lineTo(X(x+4+j*18),Y(y-h-5));c.stroke()}
  if(i%3===0){c.beginPath();c.ellipse(X(x+w*.7),Y(y-h),12*sc,12*sc,0,PI,TAU);c.fillStyle='#f4ecd8';c.fill();c.fillRect(X(x+w*.7-1),Y(y-h-18),2*sc,6*sc)}
  if(i%3===1){c.beginPath();c.moveTo(X(x-6),Y(y-12));c.lineTo(X(x+w+6),Y(y-12));c.lineTo(X(x+w),Y(y-22));c.lineTo(X(x),Y(y-22));c.closePath();c.fillStyle=['#c8402a','#2a7aa8','#e8a020'][i%3+0];c.fill();c.strokeStyle='#fbf6e8';c.lineWidth=1.4*sc;for(let j=0;j<4;j++){c.beginPath();c.moveTo(X(x+j*w/4),Y(y-22));c.lineTo(X(x+j*w/4-2),Y(y-12));c.stroke()}}};
 for(let i=0;i<9;i++)house(i*180+30,GY-12,i);
 const palm=(x,y,s,ph)=>{c.strokeStyle='#8a6a3a';c.lineWidth=4*s*sc;c.lineCap='round';const sw=Math.sin(t*.9+ph)*2;c.beginPath();c.moveTo(X(x),Y(y));c.quadraticCurveTo(X(x+6*s),Y(y-30*s),X(x+sw),Y(y-56*s));c.stroke();
  c.lineWidth=2.4*s*sc;for(let j=0;j<7;j++){const an=-PI+j*PI/6+Math.sin(t*1.2+j+ph)*.06;c.strokeStyle=j%2?'#3a8a3a':'#4a9a44';c.beginPath();c.moveTo(X(x+sw),Y(y-56*s));c.quadraticCurveTo(X(x+sw+Math.cos(an)*14*s),Y(y-56*s+Math.sin(an)*14*s-8*s),X(x+sw+Math.cos(an)*26*s),Y(y-56*s+Math.sin(an)*18*s+8*s));c.stroke()}};
 for(const [x,s,p] of[[110,1,0],[380,1.1,1],[610,.9,2],[880,1.1,3],[1160,1,4],[1420,1.1,5]])palm(x,GY-8,s,p);
 for(const px of[520,1250]){ell(c,X(px),Y(GY-8),52*sc,7*sc,'#5ab0d8');ell(c,X(px),Y(GY-9),44*sc,4.6*sc,'#8ad0ec');c.fillStyle='#fff';c.globalAlpha=.5;c.fillRect(X(px-14+Math.sin(t)*6),Y(GY-10),14*sc,1.2*sc);c.globalAlpha=1;for(let j=0;j<5;j++){c.strokeStyle='#4a8a3a';c.lineWidth=1.4*sc;c.beginPath();c.moveTo(X(px-52+j*5),Y(GY-6));c.lineTo(X(px-54+j*5+Math.sin(t+j)*1.4),Y(GY-18));c.stroke()}}
 wave(c,-200,W+600,GY-8,2,'#ecc888',sc,cam,.8,oy,ch);
 for(let i=0;i<22;i++){const ph=(t*.07+H(i))%1,x=((H(i+9)*W*1.3-ph*340-cam*.8)%(W*1.3)+W*1.3)%(W*1.3)*sc,y=oy+(60+H(i+3)*(GY-70))*sc;c.globalAlpha=.5*(1-ph);ell(c,x,y,2*sc,1.1*sc,'#e8c488');c.globalAlpha=1}}
/* human base: the Mirage Water Co. pump station, a tin shed, a pump jack, a water tank on stilts and a banner */
function base(c,hpf,t){
 rr(c,-80,-70,100,70,3,'#d8d0c0');c.fillStyle='#b8b0a0';for(let x=-76;x<16;x+=10)c.fillRect(x,-70,1.4,70);
 c.beginPath();c.moveTo(-88,-70);c.lineTo(-30,-92);c.lineTo(28,-70);c.closePath();c.fillStyle='#7a8a96';c.fill();
 rr(c,-62,-50,22,22,2,hpf<.4?'#3a3a3a':'#bfe0f4');rr(c,-22,-42,24,42,2,'#5a4a3a');
 c.strokeStyle='#6a4a2a';c.lineWidth=3;c.beginPath();c.moveTo(34,0);c.lineTo(26,-70);c.moveTo(66,0);c.lineTo(76,-70);c.moveTo(34,-30);c.lineTo(70,-30);c.stroke();
 ell(c,50,-96,34,28,'#9aa8b4');ell(c,50,-96,34,28,'rgba(255,255,255,.18)');c.fillStyle='#6a7a88';c.fillRect(16,-98,68,3);c.fillRect(20,-86,60,3);rr(c,38,-76,24,8,2,'#7a8a96');
 c.fillStyle='#2a8ad0';c.beginPath();c.moveTo(50,-135);c.quadraticCurveTo(58,-123,50,-117);c.quadraticCurveTo(42,-123,50,-135);c.fill();
 const pj=Math.sin(t*3)*.18;c.save();c.translate(100,-14);c.strokeStyle='#4a4a4a';c.lineWidth=4;c.beginPath();c.moveTo(-14,14);c.lineTo(0,-14);c.lineTo(14,14);c.stroke();c.save();c.translate(0,-14);c.rotate(pj);rr(c,-22,-4,44,8,3,'#c8402a');ell(c,22,2,6,6,'#3a3a3a');c.restore();c.fillStyle='#5a5a5a';c.fillRect(-1.6,-6,3.2,20);c.restore();
 rr(c,-92,-120,102,24,3,'#1a6a6a');c.fillStyle='#fbf6e8';c.font='bold 11px Fredoka,sans-serif';c.textAlign='center';c.save();c.scale(-1,1);c.fillText('MIRAGE WATER CO.',46,-104);c.restore();
 c.strokeStyle='#d8d8d8';c.lineWidth=2;c.beginPath();c.moveTo(-90,0);c.lineTo(-90,-70);c.stroke();c.beginPath();c.moveTo(-90,-70);c.lineTo(-90+(Math.sin(t*3)*3-24),-62);c.lineTo(-90,-54);c.closePath();c.fillStyle='#e8c040';c.fill();
 ell(c,100,0,14,3,'#c8a068');
 if(hpf<.5){for(let i=0;i<3;i++){const p=(t*.7+i/3)%1;ell(c,-30+i*30,-100-p*40,6+p*8,5+p*6,`rgba(120,110,100,${.5*(1-p)})`)}}}
/* sandstorm: horizontal sand streaks */
function storm(c,cw,ch,oy,sc,f){c.save();c.globalAlpha=Math.min(1,f)*.34;c.fillStyle='#e0b068';c.fillRect(0,oy,cw,ch-oy);c.globalAlpha=Math.min(1,f)*.85;for(let i=0;i<46;i++){const y=oy+(30+H(i)*190)*sc,x=((1-f/4)*1.6*cw+H(i+3)*cw)%cw;c.strokeStyle='rgba(255,236,190,.8)';c.lineWidth=1.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+54*sc,y+3);c.stroke()}c.restore()}
return{HUM,J,junk,litter,bg,base,debris,storm}})();

