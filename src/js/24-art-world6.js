/*§§ =========================================================================
   24. Art: World 6 Blackwater Swamp    (src/js/24-art-world6.js)
   Peat swamp and mangrove delta: fishing crews on foot and in boats,
   background.
   ========================================================================= §§*/
/* =====================================================================
   Rootbound art: art/world6.js (Programmer, 2026-12-18)
   World 6 "Blackwater Swamp": a South-East Asian peat swamp and mangrove
   delta. Fishing crews on foot and in boats drain and net it. Original
   cartoon fishermen, small boats for the fast units, thrown fish and
   buoys, a dusky mangrove background with stilt houses and a floating
   fish-processing barge as the human base. Paste after garden5.js.
   ===================================================================== */
const W6ART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+3.7)*43758.5453;return v-Math.floor(v)};
const M=ART.HMAP,reg=(k,skin,head,eye,body,hb,under)=>{M.SKIN[k]=skin;M.HEAD[k]=head;M.EYE[k]=eye;M.BODY[k]=body;ART.HB[k]=hb;if(under)M.UNDER[k]=under};
reg('netter','#b8804a',[0,-43,9],[6,-43],[-8,-33,16,22,'#3a8aa8'],[-10,-56,26,56]);
reg('angler','#c8905a',[0,-42,9],[6,-42],[-9,-32,18,20,'#e8d8a0'],[-14,-58,32,58]);
reg('gaffer','#a87040',[0,-46,9.4],[6.2,-46],[-10,-36,20,24,'#e8b020'],[-14,-62,34,62]);
reg('sampan','#b8804a',[-2,-58,8],[4,-58],[-8,-50,13,16,'#c8402a'],[-34,-76,76,76]);
reg('longtail','#c8905a',[-6,-60,8],[0,-60],[-12,-52,13,17,'#2a6aa8'],[-44,-80,92,80]);
reg('skipper','#a87040',[0,-50,11],[7.4,-50],[-14,-40,28,30,'#2a4a8a'],[-18,-72,40,72]);
reg('harbourmaster','#d8a070',[0,-45,9.4],[6.2,-45],[-9,-35,18,22,'#1a3a6a'],[-11,-62,28,62]);
const gold='#e8c040';
const wake=(c,t,sp,x0,x1)=>{c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=1.4;c.lineCap='round';for(let i=0;i<3;i++){const o=(t*sp+i*7)%14;c.beginPath();c.moveTo(x0-o,-1+i*.6);c.lineTo(x0-o-8,-1+i*.6);c.stroke()}ell(c,x1,-1,2,1,'rgba(255,255,255,.6)')};
const HUM={
/* Net Fisherman: conical straw hat, blue shirt and rolled trousers, swings a weighted throw-net */
netter(c,t,w,a){legs(c,t*1.1,w,'#e8dcc0',-4,4,11,'#6a4a2a');
 rr(c,-8,-33,16,22,5,'#3a8aa8');c.strokeStyle='#fbf6e8';c.lineWidth=1;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-8,-29+i*6);c.lineTo(8,-29+i*6);c.stroke()}
 ell(c,0,-43,9,9,'#b8804a');c.beginPath();c.moveTo(-15,-45);c.lineTo(0,-62);c.lineTo(15,-45);c.closePath();c.fillStyle='#e0c070';c.fill();c.strokeStyle='#b8984a';c.lineWidth=.8;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(0,-62);c.lineTo(i*6,-45);c.stroke()}
 eyes(c,3,-43,2,5,'mad');
 c.save();c.translate(5,-28);c.rotate(-.9+a*2.6);c.strokeStyle='#b8804a';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,9);c.stroke();c.translate(0,10);c.strokeStyle='#7a8a5a';c.lineWidth=1;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(0,0);c.lineTo(i*4,16);c.stroke()}c.beginPath();c.moveTo(-12,16);c.lineTo(12,16);c.stroke();for(let i=-3;i<=3;i++)ell(c,i*4,16,1.2,1.2,'#6a707a');c.restore()},
/* Angler: white hat with a brim, striped shirt, long bamboo rod; flings shiny fish */
angler(c,t,w,a){legs(c,t,w,'#4a6a8a',-4,4,10,'#2a1a10');
 rr(c,-9,-32,18,20,5,'#e8d8a0');c.strokeStyle='#3a8aa8';c.lineWidth=1.6;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-9,-28+i*6);c.lineTo(9,-28+i*6);c.stroke()}
 ell(c,0,-42,9,9,'#c8905a');c.beginPath();c.ellipse(0,-46,12,3.6,0,0,TAU);c.fillStyle='#fbf6e8';c.fill();c.beginPath();c.ellipse(0,-48,7.4,5.6,0,PI,TAU);c.fillStyle='#fbf6e8';c.fill();c.fillStyle='#3a8aa8';c.fillRect(-7.4,-49,14.8,2);
 eyes(c,3,-42,2,5,'mad');
 c.save();c.translate(5,-27);c.rotate(1.5-a*3);c.strokeStyle='#c8905a';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,9);c.stroke();c.strokeStyle='#8a6a3a';c.lineWidth=1.6;c.beginPath();c.moveTo(-2,8);c.lineTo(20,-16);c.stroke();if(a<.5)debris(c,'fish',1);c.restore()},
/* Gaffer (tank): yellow oilskin coat and hood, tall rubber boots, a big iron gaff hook */
gaffer(c,t,w,a){legs(c,t*.8,w,'#2a2a2a',-5,5,12,'#1a1a1a');
 rr(c,-10,-36,20,24,6,'#e8b020');rr(c,-10,-22,20,3,1,'#c88a10');c.strokeStyle='#a87010';c.lineWidth=1;c.beginPath();c.moveTo(0,-36);c.lineTo(0,-12);c.stroke();
 ell(c,0,-46,9.4,9.4,'#a87040');c.beginPath();c.ellipse(0,-48,11.4,9,0,PI,TAU);c.fillStyle='#e8b020';c.fill();rr(c,-11,-49,22,3,1,'#c88a10');eyes(c,3,-46,2.2,5,'mad');
 c.save();c.translate(7,-30);c.rotate(-.7+a*2.1);c.strokeStyle='#a87040';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,10);c.stroke();c.strokeStyle='#7a5230';c.lineWidth=2.6;c.beginPath();c.moveTo(0,8);c.lineTo(2,32);c.stroke();c.strokeStyle='#8a909a';c.lineWidth=2.4;c.beginPath();c.arc(8,32,6,PI,PI*2.6);c.stroke();c.restore()},
/* Sampan Rower (fast): a little wooden boat with a curved prow, rower with a hat pulling long oars, swings an oar */
sampan(c,t,w,a){const sp=w?t*7:0,bob=Math.sin(t*3)*1.2;c.save();c.translate(0,bob);
 c.beginPath();c.moveTo(-34,-14);c.quadraticCurveTo(-30,-2,-18,0);c.lineTo(22,0);c.quadraticCurveTo(34,-2,38,-18);c.quadraticCurveTo(24,-8,-4,-8);c.quadraticCurveTo(-24,-8,-34,-14);c.closePath();c.fillStyle='#a8602a';c.fill();c.fillStyle='#e8c040';c.fillRect(-30,-9,60,2.4);
 c.beginPath();c.moveTo(-12,-8);c.lineTo(-8,-22);c.lineTo(14,-22);c.lineTo(18,-8);c.closePath();c.fillStyle='#d8b868';c.fill();
 rr(c,-8,-50,13,16,5,'#c8402a');ell(c,-2,-58,8,8,'#b8804a');c.beginPath();c.moveTo(-12,-60);c.lineTo(-2,-70);c.lineTo(8,-60);c.closePath();c.fillStyle='#e0c070';c.fill();eyes(c,4,-58,1.8,4.6,'mad');
 c.save();c.translate(4,-44);const an=-.3+Math.sin(sp)*.5+a*2;c.rotate(an);c.strokeStyle='#b8804a';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(6,6);c.stroke();c.strokeStyle='#7a5230';c.lineWidth=2;c.beginPath();c.moveTo(-6,-4);c.lineTo(30,12);c.stroke();rr(c,26,8,10,5,2,'#a8602a');c.restore();c.restore();wake(c,t,sp?18:0,-36,40)},
/* Longtail Boat (very fast): slim blue boat, driver in a cap, a long engine pole throwing a white wake; whacks with a paddle */
longtail(c,t,w,a){const sp=w?t*10:0,bob=Math.sin(t*4)*1;c.save();c.translate(0,bob);
 c.beginPath();c.moveTo(-40,-8);c.lineTo(-30,0);c.lineTo(30,0);c.quadraticCurveTo(44,-6,50,-24);c.quadraticCurveTo(30,-12,-38,-14);c.closePath();c.fillStyle='#2a6aa8';c.fill();c.fillStyle='#fbf6e8';c.fillRect(-34,-9,64,2.4);c.fillStyle='#c8402a';c.fillRect(-34,-11,64,1.6);
 c.strokeStyle='#4a4a4a';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(-34,-14);c.lineTo(-52,-24+Math.sin(sp)*1.4);c.stroke();rr(c,-46,-30,14,9,2,'#c8402a');ell(c,-54,-22+Math.sin(sp)*1.4,4,2.4,'#8a909a');
 rr(c,-12,-52,13,17,5,'#2a6aa8');ell(c,-6,-60,8,8,'#c8905a');c.beginPath();c.ellipse(-6,-63,9,5,0,PI,TAU);c.fillStyle='#c8402a';c.fill();c.fillRect(-6,-64,12,2.6);eyes(c,0,-60,1.8,4.6,'mad');
 c.save();c.translate(0,-48);c.rotate(-.5+a*2.6);c.strokeStyle='#c8905a';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,9);c.stroke();c.strokeStyle='#8a5a2a';c.lineWidth=2.4;c.beginPath();c.moveTo(0,8);c.lineTo(2,32);c.stroke();rr(c,-2,28,9,8,3,'#a8602a');c.restore();c.restore();wake(c,t,sp?30:0,-56,50)},
/* Trawler Skipper (big ranged): navy coat, white captain cap, thick beard, heaves heavy red buoys */
skipper(c,t,w,a){const lift=Math.min(1,a*1.6);legs(c,t*.7,w,'#1a2a4a',-7,7,14,'#1a1a1a');
 rr(c,-15,-41,30,31,10,'#2a4a8a');c.fillStyle=gold;for(const y of[-34,-28,-22])ell(c,5,y,1.6,1.6,gold);rr(c,-15,-26,30,3,1.5,'#fbf6e8');
 c.strokeStyle='#2a4a8a';c.lineWidth=5;c.lineCap='round';for(const s of[-1,1]){c.beginPath();c.moveTo(s*12,-36);c.quadraticCurveTo(s*20,-50,s*13,-62-lift*14);c.stroke();ell(c,s*13,-63-lift*14,3.2,3.2,'#a87040')}
 ell(c,0,-50,11,11,'#a87040');c.beginPath();c.ellipse(0,-45,9,6,0,0,PI);c.fillStyle='#e8e8e8';c.fill();eyes(c,4,-52,2.2,5.5,'mad');
 c.beginPath();c.ellipse(0,-58,12,4,0,0,TAU);c.fillStyle='#1a1a1a';c.fill();rr(c,-11,-66,22,9,3,'#fbf6e8');ell(c,0,-62,2.4,2.4,gold);
 if(lift<.9){c.save();c.translate(0,-70-lift*16);c.rotate(-.08);debris(c,'buoy',1.4);c.restore()}},
/* Harbour Master (mini boss): navy double-breasted coat, gold braid, tall peaked cap, brass telescope as a club */
harbourmaster(c,t,w,a){legs(c,t*.8,w,'#14284a',-4,4,12,'#1a1a1a');
 rr(c,-9,-35,18,22,6,'#1a3a6a');c.fillStyle='#fbf6e8';c.fillRect(-1,-35,2,22);c.fillStyle=gold;for(const y of[-31,-26,-21])ell(c,-4,y,1.4,1.4,gold),ell(c,4,y,1.4,1.4,gold);rr(c,-9,-21,18,2.4,1,gold);
 ell(c,0,-45,9.4,9.4,'#d8a070');c.strokeStyle='#8a8a8a';c.lineWidth=2;c.lineCap='round';c.beginPath();c.moveTo(3,-40);c.quadraticCurveTo(9,-38,10,-42);c.stroke();eyes(c,3,-46,2,5,'mad');
 c.beginPath();c.ellipse(0,-51,12,3.6,0,0,TAU);c.fillStyle='#14284a';c.fill();rr(c,-10,-60,20,10,3,'#fbf6e8');rr(c,-11,-52,22,2.6,1,'#14284a');ell(c,0,-56,2.6,2.6,gold);
 c.save();c.translate(6,-30);c.rotate(-1.2+a*1.7);c.strokeStyle='#1a3a6a';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,10);c.stroke();c.translate(0,12);c.rotate(.2);rr(c,-2.6,-3,5.2,28,2,'#a87a2a');rr(c,-3.6,22,7.2,8,2,gold);rr(c,-2,-5,4,3,1,'#6a4a1a');c.restore()},
};
function debris(c,k,s){c.save();c.scale(s,s);
 if(k==='fish'){c.beginPath();c.moveTo(-6,0);c.quadraticCurveTo(-1,-5,5,0);c.quadraticCurveTo(-1,5,-6,0);c.fillStyle='#8ab8d8';c.fill();c.beginPath();c.moveTo(5,0);c.lineTo(9,-3.4);c.lineTo(9,3.4);c.closePath();c.fillStyle='#6a98b8';c.fill();ell(c,-3.4,-.8,.9,.9,'#1a1a1a');c.strokeStyle='#d8e8f4';c.lineWidth=.8;c.beginPath();c.moveTo(-5,1.6);c.lineTo(4,1.6);c.stroke()}
 else if(k==='buoy'){ell(c,0,0,9,9,'#d8302a');c.fillStyle='#fbf6e8';c.fillRect(-9,-2.4,18,4.8);c.strokeStyle='#6a4a22';c.lineWidth=1.2;c.beginPath();c.arc(0,-9,3,PI,TAU);c.stroke()}
 c.restore()}
const J={fish:1,buoy:1};
function junk(c,k,x,y,sc,t,spin){c.save();c.translate(x,y);c.rotate(spin?t*9:0);debris(c,k,sc*(k==='buoy'?1:1.4));c.restore()}
function litter(c,x,y,sc,k,age){c.save();c.translate(x,y);c.globalAlpha=Math.min(1,age);c.rotate(.3);debris(c,k,sc*1.2);c.restore();c.globalAlpha=1}
/* dusky peat swamp: teal-grey sky, mist, mangrove roots, hanging moss, stilt houses over black water, fireflies */
function bg(c,cam,sc,cw,ch,oy,t,k,GY,W,wave){flat(c);
 const g=c.createLinearGradient(0,oy,0,oy+GY*sc);g.addColorStop(0,'#6a9a9a');g.addColorStop(.55,'#a8c8b0');g.addColorStop(1,'#d8e0b8');c.fillStyle=g;c.fillRect(0,0,cw,ch);
 const sx=cw*.2-cam*sc*.02,sy=oy+70*sc;ell(c,sx,sy,40*sc,40*sc,'rgba(255,248,210,.3)');ell(c,sx,sy,24*sc,24*sc,'#fff4c0');
 paper(c,k*.6);
 const mx=v=>(v-cam*.08)*sc,my=v=>oy+v*sc;
 for(let i=0;i<6;i++){const x0=60+i*300,h=60+H(i)*40;c.beginPath();c.moveTo(mx(x0-200),my(GY-30));c.quadraticCurveTo(mx(x0-80),my(GY-30-h*1.4),mx(x0),my(GY-30-h));c.quadraticCurveTo(mx(x0+100),my(GY-30-h*1.2),mx(x0+200),my(GY-30));c.closePath();c.fillStyle=i%2?'#5a8a78':'#4a7a68';c.fill()}
 const X3=v=>(v-cam*.3)*sc,Y3=v=>oy+v*sc;
 const mang=(x,s,i)=>{c.strokeStyle=i%2?'#5a4a32':'#4a3a28';c.lineWidth=2.4*s*sc;c.lineCap='round';for(let j=-3;j<=3;j++){c.beginPath();c.moveTo(X3(x+j*3*s),Y3(GY-50*s));c.quadraticCurveTo(X3(x+j*9*s),Y3(GY-34),X3(x+j*12*s),Y3(GY-28));c.stroke()}
  c.lineWidth=4*s*sc;c.beginPath();c.moveTo(X3(x),Y3(GY-50*s));c.lineTo(X3(x),Y3(GY-84*s));c.stroke();ell(c,X3(x),Y3(GY-92*s),30*s*sc,18*s*sc,i%2?'#3a8a58':'#2f7a4a');ell(c,X3(x-8*s),Y3(GY-98*s),18*s*sc,10*s*sc,'#4aa068');
  c.strokeStyle='#8aa860';c.lineWidth=1.4*sc;for(let j=0;j<4;j++){const mx2=x+(j-1.5)*12*s,sw=Math.sin(t*.8+j+i)*2.4;c.beginPath();c.moveTo(X3(mx2),Y3(GY-84*s));c.quadraticCurveTo(X3(mx2+sw),Y3(GY-70*s),X3(mx2+sw*1.4),Y3(GY-58*s));c.stroke()}};
 for(const [x,s] of[[100,1],[360,1.2],[640,.9],[920,1.2],[1200,1],[1460,1.1]])mang(x,s,x|0);
 wave(c,-200,W+600,GY-30,3,'#6a9a88',sc,cam,.4,oy,ch);
 const X=v=>(v-cam*.55)*sc,Y=v=>oy+v*sc;
 const stilt=(x,i)=>{const w=60+(i%3)*10;c.strokeStyle='#5a4228';c.lineWidth=2.6*sc;for(const d of[4,w-4]){c.beginPath();c.moveTo(X(x+d),Y(GY-6));c.lineTo(X(x+d),Y(GY-34));c.stroke()}
  c.fillStyle='#9a7a4a';c.fillRect(X(x),Y(GY-48),w*sc,16*sc);c.fillStyle='#6a4a2a';c.fillRect(X(x-4),Y(GY-34),(w+8)*sc,3*sc);c.beginPath();c.moveTo(X(x-8),Y(GY-48));c.lineTo(X(x+w/2),Y(GY-68));c.lineTo(X(x+w+8),Y(GY-48));c.closePath();c.fillStyle=i%2?'#7a8a5a':'#8a6a3a';c.fill();c.fillStyle='#f2d98a';c.fillRect(X(x+w*.2),Y(GY-44),9*sc,8*sc);c.fillRect(X(x+w*.6),Y(GY-44),9*sc,8*sc)};
 for(const [x,i] of[[60,0],[420,1],[800,2],[1180,3],[1500,4]])stilt(x,i);
 const wc=c.createLinearGradient(0,Y(GY-12),0,Y(GY+20));wc.addColorStop(0,'#3a5a58');wc.addColorStop(1,'#2a4240');c.fillStyle=wc;c.fillRect(0,Y(GY-10),cw,ch);
 for(let i=0;i<14;i++){const px=((H(i)*W*1.2-cam*.6)%(W*1.2)+W*1.2)%(W*1.2),py=GY-4+H(i+3)*10;ell(c,X(px),Y(py),(14+H(i+9)*16)*sc,3*sc,i%2?'#4a8a50':'#5a9a58');if(i%3===0)ell(c,X(px+4),Y(py-1),2.4*sc,1.4*sc,'#f08ab8')}
 c.globalAlpha=.4;for(let i=0;i<8;i++){const px=((H(i+30)*W*1.2-cam*.6+t*6)%(W*1.2)+W*1.2)%(W*1.2);c.strokeStyle='#bcd8cc';c.lineWidth=1.2*sc;c.beginPath();c.moveTo(X(px),Y(GY-2+H(i)*8));c.lineTo(X(px+26),Y(GY-2+H(i)*8));c.stroke()}c.globalAlpha=1;
 const bm=c.createLinearGradient(0,Y(GY-60),0,Y(GY));bm.addColorStop(0,'rgba(220,240,230,0)');bm.addColorStop(1,'rgba(220,240,230,.35)');c.fillStyle=bm;c.fillRect(0,Y(GY-60),cw,60*sc);
 for(let i=0;i<24;i++){const ph=(t*.05+H(i))%1,x=((H(i+9)*W*1.3-ph*160-cam*.8)%(W*1.3)+W*1.3)%(W*1.3)*sc,y=oy+(50+H(i+3)*(GY-80))*sc;c.globalAlpha=.8*Math.sin(ph*PI);ell(c,x,y,2*sc,2*sc,'#e8ff9a');c.globalAlpha=.2*Math.sin(ph*PI);ell(c,x,y,6*sc,6*sc,'#e8ff9a');c.globalAlpha=1}}
/* human base: a floating fish-processing barge with a funnel, crane, nets and ice boxes */
function base(c,hpf,t){const bob=Math.sin(t*1.6)*1.4;c.save();c.translate(0,bob);
 c.beginPath();c.moveTo(-100,-14);c.lineTo(-90,6);c.lineTo(92,6);c.lineTo(104,-14);c.closePath();c.fillStyle='#8a2a2a';c.fill();c.fillStyle='#fbf6e8';c.fillRect(-98,-14,200,4);
 rr(c,-70,-62,92,48,3,'#e8e4d4');rr(c,-62,-52,20,16,2,hpf<.4?'#2a2a2a':'#bfe0f4');rr(c,-34,-52,20,16,2,hpf<.4?'#2a2a2a':'#bfe0f4');rr(c,-8,-48,22,34,2,'#4a6a8a');
 rr(c,-74,-70,100,10,2,'#1a3a6a');rr(c,-40,-92,16,24,2,'#d8302a');rr(c,-40,-92,16,6,2,'#1a1a1a');if(hpf<.8)for(let i=0;i<3;i++){const p=(t*.7+i/3)%1;ell(c,-32+Math.sin(p*5)*4,-98-p*40,5+p*8,4+p*6,`rgba(90,90,90,${.5*(1-p)})`)}
 c.strokeStyle='#d0b020';c.lineWidth=3;c.beginPath();c.moveTo(70,-14);c.lineTo(70,-96);c.lineTo(30,-84);c.stroke();c.strokeStyle='#2a2a2a';c.lineWidth=1.2;c.beginPath();c.moveTo(34,-85);c.lineTo(34,-60+Math.sin(t*2)*3);c.stroke();c.strokeStyle='#8a7a5a';c.lineWidth=1;const ny=-60+Math.sin(t*2)*3;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(34,ny);c.lineTo(34+i*3,ny+14)}c.stroke();c.fillStyle='rgba(122,138,90,.7)';c.beginPath();c.moveTo(34,ny);c.lineTo(22,ny+14);c.lineTo(46,ny+14);c.closePath();c.fill();
 for(let i=0;i<3;i++)rr(c,40+i*16,-26,14,12,1.4,i%2?'#6ac0e8':'#8ad0f0');
 rr(c,-92,-120,102,24,3,'#1a3a6a');c.fillStyle='#fbf6e8';c.font='bold 11px Fredoka,sans-serif';c.textAlign='center';c.save();c.scale(-1,1);c.fillText('TIDEHAUL FISHERIES',42,-104);c.restore();
 c.strokeStyle='#d8d8d8';c.lineWidth=2;c.beginPath();c.moveTo(-96,-14);c.lineTo(-96,-70);c.stroke();c.beginPath();c.moveTo(-96,-70);c.lineTo(-96+(Math.sin(t*3)*3-22),-63);c.lineTo(-96,-56);c.closePath();c.fillStyle='#e8c040';c.fill();c.restore();
 ell(c,0,8,110,5,'rgba(20,40,40,.45)')}
return{HUM,J,junk,litter,bg,base,debris}})();

