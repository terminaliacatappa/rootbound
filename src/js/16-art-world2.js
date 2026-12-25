/*§§ =========================================================================
   16. Art: World 2 Golden Hill Estate    (src/js/16-art-world2.js)
   Rich litterbug humans, thrown litter, the night sky over landed houses
   and skyscrapers.
   ========================================================================= §§*/
/* =====================================================================
   Rootbound art: art/world2.js (Programmer, 2026-12-18)
   World 2 "Golden Hill Estate": rich humans who don't care about the
   environment, their thrown litter, a night sky over landed houses with
   skyscrapers behind, and a gated bungalow as the human base.
   Original designs, cartoon humans in the same style as humans.js.
   Paste after extra.js. Uses the game's legs, rr, ell, eyes, leafPath.
   ===================================================================== */
const W2ART=(()=>{const PI=Math.PI,H=x=>{const v=Math.sin(x*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
const M=ART.HMAP,reg=(k,skin,head,eye,body,hb,under)=>{M.SKIN[k]=skin;M.HEAD[k]=head;M.EYE[k]=eye;M.BODY[k]=body;ART.HB[k]=hb;if(under)M.UNDER[k]=under};
reg('taitai','#f0c8a4',[0,-43,9.2],[6,-43],[-9,-33,18,20,'#f4e6c8'],[-12,-58,30,58]);
reg('heir','#e6b48c',[0,-42,9],[6.1,-42],[-8,-32,16,18,'#f06a8a'],[-10,-52,26,52]);
reg('uncle','#e2ae86',[0,-44,9.5],[6.2,-44],[-10,-34,20,22,'#2a3a5a'],[-12,-56,34,56]);
reg('host','#d9a27a',[0,-46,9.2],[6.1,-46],[-9,-36,18,24,'#1a1a2a'],[-12,-60,30,60]);
reg('valet','#c98a5c',[0,-40,8.5],[6.1,-40],[-7,-31,14,17,'#c8202a'],[-9,-50,20,50]);
reg('tycoon','#e8b890',[0,-50,11],[7.6,-50],[-14,-40,28,30,'#3a2a4a'],[-18,-66,40,66]);
const gold='#e8c040',pearl='#fbf4e6';
/* designer handbag (no logo): a boxy bag with a gold clasp and top handle */
const bag=(c,col)=>{rr(c,-6,0,12,9,2.5,col);c.strokeStyle=col;c.lineWidth=1.6;c.beginPath();c.arc(0,0,4,PI,0);c.stroke();rr(c,-2,2,4,2.4,1,gold)};
const shades=(c,x,y,col='#1a1a1a')=>{rr(c,x-4,y-1.6,5,3.2,1.2,col);rr(c,x+2,y-1.6,5,3.2,1.2,col);c.fillStyle=col;c.fillRect(x,y-.6,2.2,.9)};
const HUM={
/* Tai-tai: coiffed hair, sunnies on her head, pearls, cream shift dress; swings her handbag */
taitai(c,t,w,a){legs(c,t,w,'#f0c8a4',-3,3,10,'#c8a040');
 c.beginPath();c.moveTo(-9,-33);c.lineTo(9,-33);c.lineTo(11,-12);c.lineTo(-11,-12);c.closePath();c.fillStyle='#f4e6c8';c.fill();
 c.fillStyle='#e6d2a8';c.fillRect(-10,-22,20,2);
 for(let i=0;i<7;i++)ell(c,-5+i*1.7,-33+Math.sin(i/6*PI)*2.4,1.1,1.1,pearl);
 ell(c,0,-43,9.2,9.2,'#f0c8a4');
 ell(c,-3,-50,10,6.5,'#5a2a1a');ell(c,-8,-44,4.5,7,'#5a2a1a');ell(c,4,-52,6,4,'#6a3424');
 shades(c,0,-53,'#2a2a2a');eyes(c,3,-43,2,5,'mad');ell(c,7.4,-38,1.6,.9,'#c82a4a');
 c.save();c.translate(5,-28);c.rotate(-.5+a*2.2);c.strokeStyle='#f0c8a4';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,10);c.stroke();c.translate(0,11);bag(c,'#c8324a');c.restore()},
/* Litterbug Heir: slick hair, polo with popped collar, shades; flicks cans and wrappers */
heir(c,t,w,a){legs(c,t,w,'#e8dcc0',-4,4,11,'#f4f4f4');
 rr(c,-8,-32,16,18,5,'#f06a8a');c.fillStyle='#fbfbfb';c.beginPath();c.moveTo(-5,-32);c.lineTo(0,-27);c.lineTo(5,-32);c.lineTo(3,-35);c.lineTo(-3,-35);c.closePath();c.fill();
 rr(c,-8,-15,16,4,1.5,'#8a6a3a');
 ell(c,0,-42,9,9,'#e6b48c');c.beginPath();c.moveTo(-9,-44);c.quadraticCurveTo(-4,-56,10,-49);c.quadraticCurveTo(2,-50,-2,-46);c.closePath();c.fillStyle='#2a1a12';c.fill();
 shades(c,4,-43);
 c.save();c.translate(-4,-28);c.rotate(-1.2+a*2.4);c.strokeStyle='#e6b48c';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,-11);c.stroke();
 if(a<.3){rr(c,-2,-17,4,6,1,'#d02a2a');c.fillStyle='#c8c8c8';c.fillRect(-2,-17,4,1)}c.restore()},
/* Old-money Uncle: white hair, navy blazer with gold buttons, cravat, walking cane */
uncle(c,t,w,a){const lim=w?Math.sin(t*6)*.6:0;legs(c,t*.8,w,'#e8e0cc',-4,4,12,'#5a3a22');
 rr(c,-10,-35,20,23,6,'#2a3a5a');for(const y of[-28,-22,-16])ell(c,2,y,1.1,1.1,gold);
 c.fillStyle='#b8282a';c.beginPath();c.moveTo(-3,-35);c.lineTo(3,-35);c.lineTo(0,-29);c.closePath();c.fill();
 ell(c,0,-44,9.5,9.5,'#e2ae86');ell(c,-4,-51,8,4.5,'#f2f2ee');ell(c,-9,-45,3.6,5,'#f2f2ee');ell(c,6,-38.5,4,1.8,'#f2f2ee');
 eyes(c,3,-45,2,5,'mad');
 c.save();c.translate(8,-26);c.rotate(.15-a*1.4+lim*.05);c.strokeStyle='#4a2a14';c.lineWidth=2.4;c.lineCap='round';c.beginPath();c.moveTo(0,-3);c.lineTo(0,26);c.stroke();
 c.beginPath();c.arc(-3,-3,3,PI*1.1,0);c.strokeStyle=gold;c.stroke();ell(c,0,26,1.6,1.2,gold);c.restore();
 c.strokeStyle='#e2ae86';c.lineWidth=3;c.beginPath();c.moveTo(6,-30);c.lineTo(8,-26);c.stroke()},
/* Party Host: tuxedo, bow tie, slicked hair; lobs champagne bottles */
host(c,t,w,a){legs(c,t,w,'#1a1a2a',-4,4,13,'#0a0a0a');
 rr(c,-9,-37,18,25,6,'#1a1a2a');c.fillStyle='#fbfbfb';c.beginPath();c.moveTo(-4,-37);c.lineTo(4,-37);c.lineTo(1,-20);c.lineTo(-1,-20);c.closePath();c.fill();
 c.fillStyle='#c8202a';c.beginPath();c.moveTo(-4,-36);c.lineTo(0,-34);c.lineTo(4,-36);c.lineTo(4,-32);c.lineTo(0,-34);c.lineTo(-4,-32);c.closePath();c.fill();
 ell(c,0,-46,9.2,9.2,'#d9a27a');c.beginPath();c.ellipse(-1,-52,10,5,-.2,PI,TAU);c.fillStyle='#120c08';c.fill();
 eyes(c,3,-46,2,5,'mad');
 c.save();c.translate(-3,-31);c.rotate(-1+a*2.6);c.strokeStyle='#1a1a2a';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,-12);c.stroke();
 if(a<.3){c.translate(0,-15);rr(c,-2.4,-8,4.8,12,2,'#1e5a2a');rr(c,-1.2,-12,2.4,5,1,'#1e5a2a');rr(c,-1.6,-13,3.2,2,.6,gold);c.fillStyle=pearl;c.fillRect(-2.4,-3,4.8,3)}c.restore()},
/* Valet: red waistcoat and cap, sprinting with a key fob */
valet(c,t,w,a){legs(c,t*1.6,w,'#1a1a1a',-4,4,10,'#0a0a0a');
 c.save();c.rotate(w?.12:0);rr(c,-7,-31,14,17,4,'#fbfbfb');rr(c,-7,-31,14,15,4,'#c8202a');for(const y of[-27,-22])ell(c,1,y,.9,.9,gold);
 ell(c,0,-40,8.5,8.5,'#c98a5c');c.beginPath();c.ellipse(0,-45,8.6,5,0,PI,TAU);c.fillStyle='#c8202a';c.fill();c.fillStyle='#1a1a1a';c.fillRect(0,-45.5,11,2);
 eyes(c,3,-40,2,5,'mad');
 c.strokeStyle='#c98a5c';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(4,-27);c.lineTo(10+a*3,-30-a*4);c.stroke();rr(c,9+a*3,-33-a*4,4,5,1.4,'#2a2a2a');c.restore()},
/* Renovation Tycoon: huge man in a plum suit and gold chain, heaving debris from his reno */
tycoon(c,t,w,a){const lift=Math.min(1,a*1.6);legs(c,t*.7,w,'#2a1a3a',-7,7,14,'#1a1010');
 rr(c,-15,-41,30,31,10,'#3a2a4a');c.fillStyle='#fbfbfb';c.beginPath();c.moveTo(-4,-41);c.lineTo(4,-41);c.lineTo(0,-30);c.closePath();c.fill();
 c.strokeStyle=gold;c.lineWidth=1.6;c.beginPath();c.arc(0,-38,7,.3,PI-.3);c.stroke();ell(c,0,-31,2.2,2.2,gold);
 c.strokeStyle='#3a2a4a';c.lineWidth=5;c.lineCap='round';for(const s of[-1,1]){c.beginPath();c.moveTo(s*12,-36);c.quadraticCurveTo(s*20,-50,s*13,-62-lift*14);c.stroke();ell(c,s*13,-63-lift*14,3,3,'#e8b890')}
 ell(c,0,-50,11,11,'#e8b890');c.beginPath();c.ellipse(-1,-58,10,5,-.1,PI,TAU);c.fillStyle='#3a2418';c.fill();eyes(c,4,-50,2.2,5.5,'mad');ell(c,-9,-55,4,1.6,'#2a1a3a');
 if(lift<.9){c.save();c.translate(0,-62-lift*16);c.rotate(-.1);debris(c,'sofa',.9);c.restore()}},
};
/* thrown junk, drawn upright at screen x,y */
function debris(c,k,s){c.save();c.scale(s,s);
 if(k==='can'){rr(c,-2.4,-4,4.8,8,1.4,'#d02a2a');c.fillStyle='#d8d8d8';c.fillRect(-2.4,-4,4.8,1.3)}
 else if(k==='wrap'){c.beginPath();for(let i=0;i<7;i++){const an=i/7*PI*2,r=i%2?2.4:4.6;c.lineTo(Math.cos(an)*r,Math.sin(an)*r)}c.closePath();c.fillStyle='#f4d24a';c.fill()}
 else if(k==='bottle'){rr(c,-2.6,-5,5.2,11,2,'#1e5a2a');rr(c,-1.2,-9,2.4,5,1,'#1e5a2a');rr(c,-1.5,-10,3,2,.6,gold)}
 else if(k==='box'){rr(c,-6,-4,12,8,1.2,'#f4f0e6');c.fillStyle='#c8202a';c.fillRect(-6,-1,12,1.6)}
 else if(k==='sofa'){rr(c,-18,-6,36,12,4,'#b0507a');rr(c,-18,-13,36,8,4,'#c8608a');rr(c,-21,-10,6,16,3,'#a04068');rr(c,15,-10,6,16,3,'#a04068');ell(c,-14,7,2,2,'#4a2a1a');ell(c,14,7,2,2,'#4a2a1a')}
 else if(k==='fridge'){rr(c,-8,-16,16,32,3,'#e8ecef');c.fillStyle='#b8c0c8';c.fillRect(-8,-4,16,1.2);rr(c,4,-13,1.6,7,.8,'#9aa0a8')}
 c.restore()}
function junk(c,k,x,y,sc,t,spin){c.save();c.translate(x,y);c.rotate(spin?t*9:0);debris(c,k,sc*(k==='sofa'||k==='fridge'?1:1.3));c.restore()}
/* litter left lying on the lawn (modifier) */
function litter(c,x,y,sc,k,age){c.save();c.translate(x,y);c.globalAlpha=Math.min(1,age);c.rotate(.4);debris(c,k,sc*1.1);c.restore();c.globalAlpha=1}
/* fireworks burst */
function burst(c,x,y,r,col,f){c.save();c.globalAlpha=1-f;for(let i=0;i<14;i++){const an=i/14*PI*2;c.strokeStyle=col;c.lineWidth=Math.max(2,r/24);c.beginPath();c.moveTo(x+Math.cos(an)*r*f*.4,y+Math.sin(an)*r*f*.4);c.lineTo(x+Math.cos(an)*r*f,y+Math.sin(an)*r*f);c.stroke()}c.restore()}
/* night background: sky, moon, stars, skyscrapers, landed houses, palms, lamps */
function bg(c,cam,sc,cw,ch,oy,t,k,GY,W,wave){flat(c);
 const g=c.createLinearGradient(0,oy,0,oy+GY*sc);g.addColorStop(0,'#0f1638');g.addColorStop(1,'#2a3a6e');c.fillStyle=g;c.fillRect(0,0,cw,ch);
 for(let i=0;i<60;i++){const x=(H(i)*W*1.4-cam*.03)*sc,y=oy+H(i*7)*120*sc,tw=.5+.5*Math.sin(t*2+i);ell(c,x,y,(.6+tw*.6)*sc,(.6+tw*.6)*sc,'#fff8d8')}
 ell(c,cw*.78-cam*sc*.04,oy+48*sc,20*sc,20*sc,'#fff4c8');ell(c,cw*.78-cam*sc*.04+7*sc,oy+44*sc,18*sc,18*sc,'#18204a');
 paper(c,k*.6);
 for(let i=0;i<16;i++){const x=i*95-cam*.18,h=90+H(i+3)*90,wd=44+H(i)*26;c.fillStyle=i%3?'#2a3460':'#323e70';c.fillRect(x*sc,oy+(GY-40-h)*sc,wd*sc,(h+40)*sc);
  if(i%4===1){c.fillStyle='#3a4a84';c.fillRect((x+wd/2-2)*sc,oy+(GY-40-h-18)*sc,4*sc,18*sc);ell(c,(x+wd/2)*sc,oy+(GY-40-h-18)*sc,2*sc,2*sc,Math.sin(t*3+i)>0?'#ff4a4a':'#6a2a2a')}
  c.save();flat(c);for(let r=0;r<h/12-1;r++)for(let q=0;q<wd/10-1;q++)if(H(i*97+r*13+q)>.55){c.fillStyle=H(r+q+i)>.3?'#ffe6a0':'#a8d8ff';c.fillRect((x+5+q*10)*sc,oy+(GY-34-h+r*12)*sc,5*sc,6*sc)}c.restore()}
 wave(c,-200,W+600,GY-44,3,'#1a2a3a',sc,cam,.38,oy,ch);
 // landed houses: colonial black-and-white bungalows and modern glass boxes
 const house=(x,y,i)=>{const X=v=>(v-cam*.5)*sc,Y=v=>oy+v*sc;if(i%2){c.fillStyle='#e8e4da';c.fillRect(X(x),Y(y-46),X(x+90)-X(x),46*sc);c.fillStyle='#2a2420';for(let b=0;b<6;b++)c.fillRect(X(x+b*16),Y(y-46),3*sc,46*sc);c.fillRect(X(x),Y(y-24),X(x+90)-X(x),3*sc);
   c.beginPath();c.moveTo(X(x-8),Y(y-46));c.lineTo(X(x+45),Y(y-74));c.lineTo(X(x+98),Y(y-46));c.closePath();c.fillStyle='#6a3a2a';c.fill();
   for(let wv=0;wv<4;wv++){c.fillStyle='#ffd88a';c.fillRect(X(x+8+wv*21),Y(y-40),9*sc,10*sc)}}
  else{c.fillStyle='#d8dce4';c.fillRect(X(x),Y(y-30),X(x+100)-X(x),30*sc);c.fillStyle='#c8ccd6';c.fillRect(X(x+20),Y(y-58),X(x+100)-X(x+20),28*sc);
   c.save();flat(c);c.fillStyle='#ffe0a0';c.fillRect(X(x+26),Y(y-54),66*sc,20*sc);c.fillStyle='#9ad0f0';c.fillRect(X(x+6),Y(y-26),40*sc,20*sc);c.fillStyle='#ffe0a0';c.fillRect(X(x+54),Y(y-26),40*sc,20*sc);
   c.fillStyle='#3a4a5a';for(let m=0;m<5;m++)c.fillRect(X(x+26+m*16),Y(y-54),1.4*sc,20*sc);c.restore();c.fillStyle='#4a5a6a';c.fillRect(X(x+14),Y(y-61),X(x+106)-X(x+14),4*sc)}
  c.fillStyle='#e8e0cc';c.fillRect(X(x-10),Y(y-10),X(x+110)-X(x-10),10*sc);c.fillStyle='#c8b070';for(let p=0;p<12;p++)c.fillRect(X(x-8+p*10),Y(y-16),2*sc,16*sc)};
 for(let i=0;i<9;i++)house(i*190-40,GY-14,i);
 const palm=(x,h)=>{const X=v=>(v-cam*.55)*sc,Y=v=>oy+v*sc;c.strokeStyle='#5a4a3a';c.lineWidth=4*sc;c.beginPath();c.moveTo(X(x),Y(GY-12));c.quadraticCurveTo(X(x+6),Y(GY-12-h/2),X(x+2),Y(GY-12-h));c.stroke();
  for(let f=0;f<7;f++){leafPath(c,{x:X(x+2),y:Y(GY-12-h),len:26*sc,wid:4*sc,ang:-PI/2+(f-3)*.5+Math.sin(t*1.2+f)*.04});c.fillStyle=f%2?'#1e4a32':'#2a5a3c';c.fill()}};
 for(let i=0;i<8;i++)palm(80+i*230,70+H(i)*30);
 flat(c);for(let i=0;i<10;i++){const x=(i*170+60-cam*.62)*sc,y=oy+(GY-70)*sc;c.fillStyle='#2a2a30';c.fillRect(x-1.2*sc,y,2.4*sc,58*sc);ell(c,x,y,4*sc,3*sc,'#fff2b0');
  const gl=c.createRadialGradient(x,y,1,x,y,40*sc);gl.addColorStop(0,'rgba(255,230,150,.35)');gl.addColorStop(1,'rgba(255,230,150,0)');c.fillStyle=gl;c.fillRect(x-40*sc,y-40*sc,80*sc,80*sc)}
 wave(c,-200,W+600,GY-14,2,'#1e3a2a',sc,cam,.8,oy,ch);
}
/* human base: gated bungalow with a gold gate and guardhouse */
function base(c,hpf,t){
 rr(c,-70,-130,130,130,3,'#f2efe6');c.beginPath();c.moveTo(-82,-130);c.lineTo(-5,-178);c.lineTo(72,-130);c.closePath();c.fillStyle='#5a2a22';c.fill();
 for(let r=0;r<2;r++)for(let q=0;q<3;q++)rr(c,-58+q*40,-118+r*50,26,34,2,hpf<.4&&(r+q)%2?'#3a3a3a':'#ffd88a');
 rr(c,-12,-46,22,46,2,'#5a3a22');ell(c,5,-24,1.6,1.6,'#e8c040');
 c.fillStyle='#e8c040';for(let x=-95;x<95;x+=8){c.fillRect(x,-44,2.4,44);ell(c,x+1.2,-46,2.2,3,'#e8c040')}c.fillRect(-95,-30,190,3);c.fillRect(-95,-10,190,3);
 rr(c,62,-60,30,60,3,'#d8d4c8');rr(c,66,-50,22,16,2,'#ffe6a0');
 c.fillStyle='#e8c040';c.font='bold 11px Fredoka,sans-serif';c.textAlign='center';c.save();c.scale(-1,1);c.fillText('PRIVATE ESTATE',5,-136);c.restore();
 if(Math.sin(t*2)>0)ell(c,76,-64,2.6,2.6,'#ff4a4a');
}
function chairExtras(c,t,a){c.strokeStyle=gold;c.lineWidth=1.4;c.beginPath();c.arc(0,-33,7,.2,PI-.2);c.stroke();ell(c,0,-26,2.6,2.6,gold);
 rr(c,-8,-57,16,4,1.5,'#1a1a1a');rr(c,-6,-69,12,13,2,'#1a1a1a');c.fillStyle='#b8282a';c.fillRect(-6,-60,12,2)}
return{HUM,junk,litter,burst,bg,base,debris,chairExtras}})();


