/*§§ =========================================================================
   18. Art: World 3 Sakura Valley    (src/js/18-art-world3.js)
   Japanese spring town versus a golf-resort developer: humans, props,
   background.
   ========================================================================= §§*/
/* =====================================================================
   Rootbound art: art/world3.js (Programmer, 2026-12-18)
   World 3 "Sakura Valley": a Japanese spring town that a resort
   developer wants to turn into a golf resort. Original cartoon humans in
   the same style as humans.js, thrown junk, a spring-dusk background with
   a snowy peak, pagodas, wooden town houses, vending machines, power
   lines and falling petals, and a resort sales office as the human base.
   Paste after world2.js. Uses the game's legs, rr, ell, eyes, leafPath,
   flat, paper, wave.
   ===================================================================== */
const W3ART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
const M=ART.HMAP,reg=(k,skin,head,eye,body,hb,under)=>{M.SKIN[k]=skin;M.HEAD[k]=head;M.EYE[k]=eye;M.BODY[k]=body;ART.HB[k]=hb;if(under)M.UNDER[k]=under};
reg('rusher','#f0c8a0',[0,-43,9],[6,-43],[-8,-33,16,20,'#6a6e78'],[-10,-54,26,54]);
reg('tourist','#e8b088',[0,-42,9],[6,-42],[-9,-32,18,19,'#2aa0a8'],[-11,-56,28,56]);
reg('rider','#d9a27a',[2,-50,8.5],[8,-50],[-6,-40,14,16,'#e85a2a'],[-14,-62,40,62]);
reg('trimmer','#d8a070',[0,-45,9.5],[6.2,-45],[-11,-35,22,23,'#2a3a6a'],[-13,-62,34,62]);
reg('caddy','#e8b890',[0,-43,9],[6,-43],[-8,-33,16,20,'#f4f4f0'],[-12,-56,30,56]);
reg('logger','#d8a078',[0,-50,11],[7.4,-50],[-14,-40,28,30,'#b83a2a'],[-18,-70,40,70]);
reg('dev','#f0c8a0',[0,-45,9.4],[6.2,-45],[-9,-35,18,22,'#1e2a4a'],[-11,-60,28,60]);
const gold='#e8c040',hat=(c,col,y=-50)=>{c.beginPath();c.ellipse(0,y,10,6.5,0,PI,TAU);c.fillStyle=col;c.fill();c.fillRect(-11,y-.5,22,2)};
const HUM={
/* Rush-hour Commuter: grey suit, white face mask, neat side part; swings a briefcase */
rusher(c,t,w,a){legs(c,t*1.2,w,'#4a4e58',-4,4,11,'#1a1a1a');
 rr(c,-8,-33,16,20,5,'#6a6e78');c.fillStyle='#fbfbfb';c.beginPath();c.moveTo(-3,-33);c.lineTo(3,-33);c.lineTo(0,-27);c.closePath();c.fill();c.fillStyle='#2a3a6a';c.fillRect(-.8,-31,1.6,8);
 ell(c,0,-43,9,9,'#f0c8a0');c.beginPath();c.ellipse(-1,-48,9.6,5.6,-.15,PI,TAU);c.fillStyle='#1a1410';c.fill();ell(c,-8,-44,3,5,'#1a1410');
 rr(c,1,-41,9,6,2.4,'#f8f8f6');c.strokeStyle='#d8d8d4';c.lineWidth=.8;c.beginPath();c.moveTo(1,-39);c.lineTo(-6,-43);c.stroke();
 eyes(c,3,-45,1.8,5,'mad');
 c.save();c.translate(5,-28);c.rotate(-.6+a*2.2);c.strokeStyle='#6a6e78';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,10);c.stroke();c.translate(0,12);rr(c,-6,0,12,9,1.6,'#2a1a12');c.fillStyle=gold;c.fillRect(-1.2,1,2.4,1.6);c.restore()},
/* Selfie Tourist: sun hat, bright floral shirt, camera on a strap; bonks plants with a selfie stick */
tourist(c,t,w,a){legs(c,t,w,'#e8dcc0',-4,4,10,'#f4f4f4');
 rr(c,-9,-32,18,19,5,'#2aa0a8');for(let i=0;i<5;i++)ell(c,-5+H(i)*10,-29+H(i+4)*13,1.8,1.8,i%2?'#ffd447':'#ff7a9a');
 c.strokeStyle='#2a2a2a';c.lineWidth=.8;c.beginPath();c.moveTo(-5,-32);c.lineTo(0,-22);c.lineTo(5,-32);c.stroke();rr(c,-3,-24,6,4.4,1,'#2a2a2a');ell(c,0,-22,1.4,1.4,'#8ac8f0');
 ell(c,0,-42,9,9,'#e8b088');hat(c,'#f4e2b0',-47);c.fillStyle='#e85a5a';c.fillRect(-9,-49,18,1.6);
 eyes(c,3,-42,2,5,'mad');
 c.save();c.translate(6,-28);c.rotate(-1.1+a*2.4);c.strokeStyle='#e8b088';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,-8);c.stroke();
 c.strokeStyle='#9aa0a8';c.lineWidth=1.4;c.beginPath();c.moveTo(0,-8);c.lineTo(0,-30);c.stroke();rr(c,-3,-36,6,6,1.2,'#1a1a1a');if(a>.25&&a<.45){ell(c,0,-33,6,6,'#fff8d0')}c.restore()},
/* Delivery Rider: helmet, orange jacket, a big insulated box, riding a little scooter */
rider(c,t,w,a){const sp=w?t*14:0;
 for(const x of[-10,12]){ell(c,x,-5,5,5,'#1a1a1a');ell(c,x,-5,2,2,'#8a8a8a');c.save();c.translate(x,-5);c.rotate(sp);c.fillStyle='#4a4a4a';c.fillRect(-.6,-4,1.2,8);c.restore()}
 rr(c,-12,-12,26,5,2,'#e8e4dc');c.strokeStyle='#5a5a5a';c.lineWidth=2;c.beginPath();c.moveTo(11,-11);c.lineTo(14,-30);c.stroke();c.fillRect(11,-31,7,2);
 rr(c,-22,-38,16,18,2,'#2a8a4a');c.fillStyle='#fbfbfb';c.fillRect(-22,-31,16,2.4);
 c.strokeStyle='#2a2a3a';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(-2,-26);c.lineTo(-2,-13);c.stroke();
 rr(c,-6,-40,14,16,5,'#e85a2a');c.strokeStyle='#e85a2a';c.lineWidth=3;c.beginPath();c.moveTo(5,-34);c.lineTo(13,-30-a*3);c.stroke();
 ell(c,2,-50,8.5,8.5,'#d9a27a');c.beginPath();c.ellipse(2,-53,9.6,7.6,0,PI,TAU);c.fillStyle='#fbfbfb';c.fill();c.fillStyle='#e85a2a';c.fillRect(-7,-55,19,2);
 eyes(c,5,-50,2,5,'mad')},
/* Hedge Trimmer: wide straw hat, indigo work jacket, split-toe boots, giant snipping shears */
trimmer(c,t,w,a){legs(c,t*.8,w,'#2a3a5a',-5,5,12,'#3a3a3a');
 rr(c,-11,-35,22,23,6,'#2a3a6a');c.strokeStyle='#e8e4dc';c.lineWidth=1.2;c.beginPath();c.moveTo(-4,-35);c.lineTo(2,-14);c.stroke();c.fillStyle='#e8e4dc';c.fillRect(-11,-18,22,2);
 ell(c,0,-45,9.5,9.5,'#d8a070');eyes(c,3,-45,2,5,'mad');
 c.beginPath();c.moveTo(-17,-49);c.lineTo(0,-62);c.lineTo(17,-49);c.closePath();c.fillStyle='#d8b868';c.fill();c.strokeStyle='#b89848';c.lineWidth=.8;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(0,-62);c.lineTo(i*7,-49);c.stroke()}
 const op=.12+Math.max(0,Math.sin(a*PI))*.5;c.save();c.translate(10,-26);c.rotate(-.15);
 for(const s of[-1,1]){c.save();c.rotate(s*op);rr(c,-1.6,-2,3.2,10,1.4,'#c8402a');c.beginPath();c.moveTo(-1.6,-2);c.lineTo(0,-26);c.lineTo(1.6,-2);c.closePath();c.fillStyle='#c8ccd4';c.fill();c.restore()}
 ell(c,0,-2,1.8,1.8,'#5a5a5a');c.restore()},
/* Golf Caddy: white cap and vest, golf bag on the back; drives balls at plants */
caddy(c,t,w,a){legs(c,t,w,'#3a3a3a',-4,4,11,'#fbfbfb');
 c.save();c.translate(-9,-30);c.rotate(-.35);rr(c,-4,-6,8,26,3,'#2a6a3a');for(let i=0;i<3;i++){c.strokeStyle='#9aa0a8';c.lineWidth=1.2;c.beginPath();c.moveTo(-2+i*2,-6);c.lineTo(-3+i*3,-16);c.stroke();rr(c,-5+i*3,-18,4,3,1,'#2a2a2a')}c.restore();
 rr(c,-8,-33,16,20,5,'#4a7ac8');rr(c,-8,-33,16,18,5,'#f4f4f0');
 ell(c,0,-43,9,9,'#e8b890');c.beginPath();c.ellipse(0,-47,9.2,5.6,0,PI,TAU);c.fillStyle='#fbfbfb';c.fill();rr(c,4,-48.5,9,2.6,1.2,'#fbfbfb');
 eyes(c,3,-43,2,5,'mad');
 c.save();c.translate(3,-27);c.rotate(1.9-a*3.4);c.strokeStyle='#e8b890';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,9);c.stroke();
 c.strokeStyle='#9aa0a8';c.lineWidth=1.3;c.beginPath();c.moveTo(0,9);c.lineTo(0,30);c.stroke();rr(c,-1,29,6,3,1,'#5a5a5a');c.restore()},
/* Timber Boss: huge, hard hat, red check shirt, hauls a cedar log on his shoulder and hurls it */
logger(c,t,w,a){const lift=Math.min(1,a*1.6);legs(c,t*.7,w,'#3a4a6a',-7,7,14,'#3a2414');
 rr(c,-15,-41,30,31,10,'#b83a2a');c.strokeStyle='#7a1a14';c.lineWidth=1.2;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*6,-41);c.lineTo(i*6,-12);c.stroke()}for(let j=0;j<4;j++){c.beginPath();c.moveTo(-15,-36+j*7);c.lineTo(15,-36+j*7);c.stroke()}
 c.strokeStyle='#b83a2a';c.lineWidth=5;c.lineCap='round';for(const s of[-1,1]){c.beginPath();c.moveTo(s*12,-36);c.quadraticCurveTo(s*20,-50,s*13,-62-lift*14);c.stroke();ell(c,s*13,-63-lift*14,3,3,'#d8a078')}
 ell(c,0,-50,11,11,'#d8a078');ell(c,0,-43,8,4.5,'#5a3418');eyes(c,4,-51,2.2,5.5,'mad');
 c.beginPath();c.ellipse(0,-56,12,8,0,PI,TAU);c.fillStyle='#f2c230';c.fill();c.fillRect(-14,-56.5,28,2.4);
 if(lift<.9){c.save();c.translate(0,-64-lift*16);c.rotate(-.08);debris(c,'log',1);c.restore()}},
/* Resort Developer (mini boss): navy suit, gold tie, white hard hat, points with a rolled-up resort plan */
dev(c,t,w,a){legs(c,t*.8,w,'#1e2a4a',-4,4,12,'#0a0a0a');
 rr(c,-9,-35,18,22,6,'#1e2a4a');c.fillStyle='#fbfbfb';c.beginPath();c.moveTo(-4,-35);c.lineTo(4,-35);c.lineTo(0,-26);c.closePath();c.fill();c.fillStyle=gold;c.beginPath();c.moveTo(-1.4,-33);c.lineTo(1.4,-33);c.lineTo(2,-22);c.lineTo(0,-19);c.lineTo(-2,-22);c.closePath();c.fill();
 rr(c,-9,-22,5,4,1,'#fbfbfb');
 ell(c,0,-45,9.4,9.4,'#f0c8a0');ell(c,6,-40,3.6,1.4,'#2a1a12');eyes(c,3,-46,2,5,'mad');
 c.beginPath();c.ellipse(0,-51,10.4,7.6,0,PI,TAU);c.fillStyle='#fbfbfb';c.fill();c.fillRect(-12,-51.5,24,2.2);c.fillStyle='#2a6aa8';c.fillRect(-1,-58,2,6);
 c.save();c.translate(6,-30);c.rotate(-1.3+a*1.8);c.strokeStyle='#1e2a4a';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,10);c.stroke();
 c.translate(0,12);c.rotate(.2);rr(c,-2.6,-2,5.2,20,2.4,'#dfe8f4');c.strokeStyle='#4a7ac8';c.lineWidth=.8;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-2.6,3+i*5);c.lineTo(2.6,3+i*5);c.stroke()}c.restore()},
};
/* thrown junk, drawn upright */
const J={ball:1,cup:1,log:1,tin:1};
function debris(c,k,s){c.save();c.scale(s,s);
 if(k==='ball'){ell(c,0,0,2.6,2.6,'#fbfbfb');ell(c,-.8,-.8,.5,.5,'#d8d8d8');ell(c,.8,.4,.5,.5,'#d8d8d8')}
 else if(k==='cup'){c.beginPath();c.moveTo(-3.4,-5);c.lineTo(3.4,-5);c.lineTo(2.4,5);c.lineTo(-2.4,5);c.closePath();c.fillStyle='#f4ece0';c.fill();c.fillStyle='#c87a4a';c.fillRect(-3,-1,6,2.4);rr(c,-3.8,-6.6,7.6,2,.8,'#fbfbfb');c.strokeStyle='#e85a5a';c.lineWidth=1;c.beginPath();c.moveTo(1,-6.6);c.lineTo(2.6,-10);c.stroke()}
 else if(k==='tin'){rr(c,-2.6,-5,5.2,10,1.4,'#2a6ab8');c.fillStyle='#d8d8d8';c.fillRect(-2.6,-5,5.2,1.3);c.fillStyle='#fbfbfb';c.fillRect(-2.6,-1,5.2,1.6)}
 else if(k==='log'){rr(c,-24,-6,48,12,6,'#8a5a32');c.strokeStyle='#6a4022';c.lineWidth=1;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(-18+i*2,-3+i*.8);c.lineTo(14+i*2,-3+i*.8);c.stroke()}ell(c,22,0,6,6,'#d8b07a');ell(c,22,0,3.4,3.4,'#c89a62');ell(c,22,0,1.2,1.2,'#a87a42')}
 c.restore()}
function junk(c,k,x,y,sc,t,spin){c.save();c.translate(x,y);c.rotate(spin?t*9:0);debris(c,k,sc*(k==='log'?1:1.3));c.restore()}
function litter(c,x,y,sc,k,age){c.save();c.translate(x,y);c.globalAlpha=Math.min(1,age);c.rotate(.4);debris(c,k,sc*1.1);c.restore();c.globalAlpha=1}
/* spring dusk: peach sky, a snowy peak, pagodas, sakura hills, wooden town houses, vending machines, power lines, falling petals */
function bg(c,cam,sc,cw,ch,oy,t,k,GY,W,wave){flat(c);
 const g=c.createLinearGradient(0,oy,0,oy+GY*sc);g.addColorStop(0,'#f6b8a0');g.addColorStop(.55,'#fcdcc4');g.addColorStop(1,'#fdf0de');c.fillStyle=g;c.fillRect(0,0,cw,ch);
 ell(c,cw*.22-cam*sc*.04,oy+70*sc,26*sc,26*sc,'#ff9a6a');
 paper(c,k*.6);
 const mx=v=>(v-cam*.08)*sc,my=v=>oy+v*sc;
 for(const [x0,h,col] of[[200,150,'#c8a8c0'],[900,190,'#b89ab8'],[1500,140,'#c8a8c0']]){c.beginPath();c.moveTo(mx(x0-260),my(GY-40));c.lineTo(mx(x0-34),my(GY-40-h+8));c.quadraticCurveTo(mx(x0),my(GY-40-h-4),mx(x0+34),my(GY-40-h+8));c.lineTo(mx(x0+260),my(GY-40));c.closePath();c.fillStyle=col;c.fill();
  c.beginPath();c.moveTo(mx(x0-34),my(GY-40-h+8));c.quadraticCurveTo(mx(x0),my(GY-40-h-4),mx(x0+34),my(GY-40-h+8));c.lineTo(mx(x0+56),my(GY-40-h+40));c.lineTo(mx(x0+26),my(GY-40-h+30));c.lineTo(mx(x0+4),my(GY-40-h+44));c.lineTo(mx(x0-22),my(GY-40-h+30));c.lineTo(mx(x0-56),my(GY-40-h+40));c.closePath();c.fillStyle='#fbf6f2';c.fill()}
 const pag=(x,y,n)=>{const X=v=>(v-cam*.2)*sc,Y=v=>oy+v*sc;for(let i=0;i<n;i++){const w=34-i*5,yy=y-i*20;c.fillStyle='#8a5a6a';c.fillRect(X(x-w*.36),Y(yy-14),(w*.72)*sc,14*sc);c.beginPath();c.moveTo(X(x-w),Y(yy-12));c.quadraticCurveTo(X(x),Y(yy-24),X(x+w),Y(yy-12));c.lineTo(X(x+w*.6),Y(yy-18));c.lineTo(X(x-w*.6),Y(yy-18));c.closePath();c.fillStyle='#5a3a4a';c.fill()}
  c.strokeStyle='#5a3a4a';c.lineWidth=1.6*sc;c.beginPath();c.moveTo(X(x),Y(y-n*20-4));c.lineTo(X(x),Y(y-n*20-22));c.stroke()};
 for(let i=0;i<4;i++)pag(160+i*480,GY-40,5);
 wave(c,-200,W+600,GY-44,3,'#9ab88a',sc,cam,.38,oy,ch);
 for(let i=0;i<18;i++){const x=(i*110+H(i)*60-cam*.38)*sc,y=oy+(GY-58-H(i+2)*14)*sc,r=(18+H(i+5)*10)*sc;ell(c,x,y,r,r*.8,i%3?'#f8b8cc':'#fcd0dc');ell(c,x+r*.5,y+r*.2,r*.7,r*.6,'#f4a8c0')}
 const X=v=>(v-cam*.5)*sc,Y=v=>oy+v*sc;
 const house=(x,y,i)=>{const w=80+(i%3)*14;c.fillStyle='#7a5038';c.fillRect(X(x),Y(y-44),w*sc,44*sc);c.fillStyle='#5a3424';for(let b=0;b<w/6;b++)c.fillRect(X(x+b*6),Y(y-40),1.4*sc,26*sc);
  c.fillStyle='#fbe8c8';c.fillRect(X(x+6),Y(y-12),(w-12)*sc,10*sc);
  c.beginPath();c.moveTo(X(x-10),Y(y-42));c.quadraticCurveTo(X(x+w/2),Y(y-48),X(x+w+10),Y(y-42));c.lineTo(X(x+w-4),Y(y-62));c.lineTo(X(x+4),Y(y-62));c.closePath();c.fillStyle='#3a3a4a';c.fill();
  c.fillStyle='#e85a4a';c.fillRect(X(x+w*.3),Y(y-44),10*sc,4*sc);
  if(i%2===0){const vx=x+w+16;rr(c,X(vx),Y(y-40),16*sc,40*sc,2*sc,i%4?'#e8402a':'#2a7ac8');c.save();flat(c);c.fillStyle='#fff8e0';c.fillRect(X(vx+2),Y(y-36),12*sc,14*sc);for(let r=0;r<3;r++)for(let q=0;q<3;q++){c.fillStyle=['#e85a5a','#5ac85a','#5a8ae8'][(r+q+i)%3];c.fillRect(X(vx+3+q*4),Y(y-35+r*4.6),2.4*sc,3.4*sc)}c.restore()}};
 for(let i=0;i<10;i++)house(i*160-30,GY-14,i);
 const torii=x=>{const X2=v=>(v-cam*.5)*sc;c.fillStyle='#d83a2a';c.fillRect(X2(x-20),Y(GY-66),4*sc,52*sc);c.fillRect(X2(x+16),Y(GY-66),4*sc,52*sc);c.fillRect(X2(x-24),Y(GY-58),48*sc,3.4*sc);c.beginPath();c.moveTo(X2(x-30),Y(GY-66));c.quadraticCurveTo(X2(x),Y(GY-70),X2(x+30),Y(GY-66));c.lineTo(X2(x+28),Y(GY-71));c.quadraticCurveTo(X2(x),Y(GY-75),X2(x-28),Y(GY-71));c.closePath();c.fillStyle='#2a2a2a';c.fill()};
 torii(620);torii(1390);
 flat(c);for(let i=0;i<9;i++){const x=(i*200+40-cam*.62)*sc,y=oy+(GY-92)*sc;c.fillStyle='#5a5048';c.fillRect(x-1.4*sc,y,2.8*sc,80*sc);c.fillRect(x-9*sc,y+6*sc,18*sc,2*sc);
  const nx=((i+1)*200+40-cam*.62)*sc;c.strokeStyle='rgba(60,50,50,.55)';c.lineWidth=.8*sc;for(const d of[6,14]){c.beginPath();c.moveTo(x,y+d*sc);c.quadraticCurveTo((x+nx)/2,y+(d+14)*sc,nx,y+d*sc);c.stroke()}}
 wave(c,-200,W+600,GY-14,2,'#7aa86a',sc,cam,.8,oy,ch);
 for(let i=0;i<26;i++){const ph=(t*.05+H(i))%1,x=((H(i+9)*W*1.3-ph*260-cam*.7)%(W*1.3)+W*1.3)%(W*1.3)*sc,y=oy+(20+ph*(GY-10))*sc;c.save();c.translate(x,y);c.rotate(t*2+i);ell(c,0,0,2.4*sc,1.4*sc,i%2?'#f8b8cc':'#fce0e8');c.restore()}}
/* human base: the resort sales office, a prefab with a banner and a golf flag */
function base(c,hpf,t){
 rr(c,-76,-112,140,112,3,'#e8ecef');c.fillStyle='#c8d0d8';for(let x=-70;x<64;x+=14)c.fillRect(x,-112,1.4,112);
 rr(c,-82,-120,152,10,2,'#4a5a6a');
 for(let q=0;q<3;q++)rr(c,-62+q*40,-96,28,26,2,hpf<.4&&q%2?'#3a3a3a':'#bfe0f4');
 rr(c,-14,-54,24,54,2,'#4a5a6a');rr(c,-12,-52,10,50,1,'#9ac8e8');
 rr(c,-90,-150,170,26,3,'#2a6a3a');c.fillStyle='#fbf6e8';c.font='bold 12px Fredoka,sans-serif';c.textAlign='center';c.save();c.scale(-1,1);c.fillText('GOLF RESORT · COMING SOON',5,-132);c.restore();
 c.strokeStyle='#d8d8d8';c.lineWidth=2;c.beginPath();c.moveTo(80,0);c.lineTo(80,-90);c.stroke();c.beginPath();c.moveTo(80,-90);c.lineTo(80+(Math.sin(t*3)*3-24),-82);c.lineTo(80,-74);c.closePath();c.fillStyle='#e8402a';c.fill();
 ell(c,80,0,8,2.6,'#5a8a4a');
 if(hpf<.5){c.fillStyle='rgba(90,90,90,.5)';for(let i=0;i<3;i++){const p=(t*.7+i/3)%1;ell(c,-40+i*30,-120-p*40,6+p*8,5+p*6,`rgba(110,110,110,${.5*(1-p)})`)}}}
function devExtras(c,t,a){}
/* spring gust streaks */
function gust(c,cw,ch,oy,sc,f){c.save();c.globalAlpha=Math.min(1,f)*.8;for(let i=0;i<30;i++){const y=oy+(40+H(i)*170)*sc,x=((1-f)*1.4*cw+H(i+3)*cw)%cw;c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=1.4;c.beginPath();c.moveTo(x,y);c.lineTo(x+40*sc,y);c.stroke();ell(c,x+44*sc,y,2.4*sc,1.4*sc,'#f8b8cc')}c.restore()}
return{HUM,J,junk,litter,bg,base,debris,gust}})();

