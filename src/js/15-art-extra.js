/*§§ =========================================================================
   15. Art: Rajah pitcher, sundew, moringa, Rimbaroth and more    (src/js/15-art-extra.js)
   Extra plants (Nepenthes rajah, sundew, moringa, ixora, noni,
   Rubroshorea curtisii), the secret kaiju Rimbaroth and the Site Foreman
   mini boss.
   ========================================================================= §§*/
/* =====================================================================
   Rootbound art — art/extra.js (Programmer, 2026-12-18)
   Nepenthes rajah, sundew, moringa, ixora, noni, Rubroshorea curtisii
   (3 forms), the secret kaiju Rimbaroth, and the Site Foreman mini boss.
   Paste after the other art files. Faceless, paper cut-out.
   ===================================================================== */
const XART=(()=>{const PI=Math.PI,H=x=>{const v=Math.sin(x*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
const L=(P,x,y,len,wid,ang,col,br)=>P.push({k:'leaf',x,y,len,wid,ang,col,br});
const S=(P,pts,w,col,ex)=>P.push(Object.assign({k:'stem',pts,w,col},ex||{}));
const Bb=(P,x,y,rx,ry,col,br)=>P.push({k:'blob',x,y,rx,ry,col,br});
const F=(P,x,y,r,col,c2,br)=>P.push({k:'flower',x,y,r,col,c2,br});
const roots=(P,t,w,sp,col,len=6)=>{const k=Math.sin(t*8)*(w?3:0);for(const [x0,x1] of[[-1,-sp+k],[0,k*.3],[1,sp-k]])S(P,[[x0,-len],[x1,0]],2.4,col,{keep:1})};
const sw=(t,f=1.5,a=.05)=>Math.sin(t*f)*a;
const G=['#2e8a3a','#3a9c44','#27783a'];
const PL={
rajah(t,w,a,o={}){const P=[],s=sw(t,1.4,.04),sh=o.shut||0;roots(P,t,w,8,'#6a5a3a',4);
 for(let i=0;i<5;i++){const an=-PI/2+(i-2)*.62+s;L(P,0,-4,20,5.4,an,G[i%3],i)}
 for(const [x,sc,br] of[[-14,.95,1],[9,1.25,2]]){S(P,[[0,-6],[x*.5,-12],[x,-8]],1.4,'#6a8a3a',{br});const y=-6-13*sc;
  Bb(P,x,y+4*sc,9*sc,11*sc,'#8a1e3a',br);Bb(P,x+2*sc,y+6*sc,4*sc,6*sc,'#a8324e',br);Bb(P,x,y-5*sc,7.5*sc,2.8*sc,'#d05a6a',br);
  for(let i=0;i<5;i++)Bb(P,x+(H(i+x)-.5)*12*sc,y+H(i*3+x)*12*sc,1.4*sc,1.2*sc,'#5a1024',br);
  L(P,x-7*sc,y-6*sc,15*sc,3.6*sc,-1.15+sh*1.15,'#6a1830',br)}
 return P},
sundew(t,w,a){const P=[],s=sw(t,2,.05);roots(P,t,w,4,'#7a5a3a',3);
 for(let i=0;i<7;i++){const an=-PI/2+(i-3)*.42+s;L(P,0,-2,11,3.4,an,i%2?'#c43a3a':'#b02a2a',i%3);const ex=Math.cos(an)*10,ey=-2+Math.sin(an)*10;
  for(let j=0;j<3;j++)Bb(P,ex*(.6+j*.16),ey*(.6+j*.16),.9,.9,'#fff6e6',i%3)}
 S(P,[[0,-4],[2+s*10,-18],[3+s*14,-30]],1,'#7a3a2a',{br:5});F(P,3+s*14,-31,3,'#ffffff','#f6e08a',5);return P},
moringa(t,w,a){const P=[],s=sw(t,1.3,.05);roots(P,t,w,6,'#8a7a62',5);
 S(P,[[0,-4],[1,-34],[0,-58]],3.4,'#9a8a70',{keep:1});
 for(const [bx,by,an,br] of[[0,-40,-2.3,1],[0,-46,-.8,2],[0,-56,-1.6,3],[0,-30,-2.7,4],[0,-34,-.4,5]]){const ex=bx+Math.cos(an+s)*22,ey=by+Math.sin(an+s)*14;S(P,[[bx,by],[ex,ey]],1.4,'#7a8a50',{br});
  for(let i=0;i<7;i++){const f=(i+1)/8,px=bx+(ex-bx)*f,py=by+(ey-by)*f;L(P,px,py,5,2.4,an+s+1.3,G[i%3],br);L(P,px,py,5,2.4,an+s-1.3,G[(i+1)%3],br)}}
 for(const [x,y,br] of[[-10,-38,1],[8,-42,2],[-4,-50,3]])S(P,[[x,y],[x+1+sw(t,2,1),y+16]],1.6,'#5e7a30',{br});
 for(let i=0;i<4;i++)F(P,-12+i*8,-60+H(i)*8,2.2,'#fff8e6','#e8d070',(i%3)+1);return P},
ixora(t,w,a){const P=[],s=sw(t,1.8,.05);roots(P,t,w,6,'#6a5a3a',4);
 S(P,[[0,-4],[-6,-18]],2,'#5a4a32',{keep:1});S(P,[[0,-4],[6,-20]],2,'#5a4a32',{keep:1});
 for(let i=0;i<12;i++){const an=-PI/2+(i-5.5)*.28+s,r=14+H(i)*8;L(P,Math.cos(an)*r*.5,-18+Math.sin(an)*r*.5,10,4.2,an,G[i%3],i%4)}
 for(const [x,y,br] of[[-10,-34,0],[4,-40,1],[13,-30,2],[-2,-28,3]]){for(let j=0;j<5;j++){const an=j*1.26;F(P,x+Math.cos(an)*3.2,y+Math.sin(an)*2.6,2.3,j%2?'#e8302a':'#ff4a2a','#ffd0a0',br)}}
 return P},
noni(t,w,a){const P=[],s=sw(t,1.3,.04);roots(P,t,w,7,'#7a6a52',5);
 S(P,[[0,-4],[-2,-30],[0,-50]],4,'#7a6a52',{keep:1});S(P,[[-1,-30],[-14,-40]],2.4,'#7a6a52',{br:1});S(P,[[0,-36],[14,-46]],2.4,'#7a6a52',{br:2});
 for(let i=0;i<10;i++){const an=-PI/2+(i-4.5)*.34+s;const bx=i<4?-14:i<7?0:14,by=i<4?-40:i<7?-50:-46;L(P,bx,by,17,7.6,an,['#1f7a2e','#2a8c3a','#1a6a28'][i%3],1+(i%3))}
 for(const [x,y,br] of[[-12,-34,1],[12,-40,2],[2,-44,3]]){Bb(P,x,y,4.2,5.6,'#e8e2b0',br);for(let j=0;j<4;j++)Bb(P,x+(H(j+x)-.5)*5,y+(H(j*2+y)-.5)*7,.8,.8,'#9a9060',br)}
 return P},
shoreaV(t,w,a,v=0){const P=[],s=sw(t,1.1,.025),k=Math.sin(t*8)*(w?2:0);
 for(const [x0,x1] of[[-3,-14+k],[-1,-6],[1,6],[3,14-k]])S(P,[[x0,-14],[x1,0]],3.2,'#8a6a4a',{keep:1});
 S(P,[[0,-2],[0,-70],[1,-128]],6.5,'#a0805c',{keep:1});S(P,[[0,-6],[0,-120]],2,'#b89a74',{keep:1});
 S(P,[[1,-118],[-20,-136]],3,'#8a6a4a',{br:1});S(P,[[1,-118],[22,-138]],3,'#8a6a4a',{br:2});S(P,[[1,-124],[2,-146]],3,'#8a6a4a',{br:3});
 const cs=[[-24,-140,15,1],[-8,-150,17,3],[12,-150,16,3],[26,-140,14,2],[-14,-132,13,1],[14,-132,13,2],[0,-156,13,3]];
 for(const [x,y,r,br] of cs){Bb(P,x+s*30,y,r,r*.72,v===2?'#2f7a3a':'#2a7032',br);Bb(P,x+s*30-3,y-3,r*.62,r*.44,'#3c8a44',br)}
 if(v===2)for(let i=0;i<26;i++){const c0=cs[i%7];F(P,c0[0]+s*30+(H(i)-.5)*c0[2]*1.5,c0[1]+(H(i*3)-.6)*c0[2],1.8,i%3?'#fff0f0':'#f6c8d0','#e8a0b0',c0[3])}
 if(v===1)for(let i=0;i<9;i++){const c0=cs[i%7],x=c0[0]+s*30+(H(i)-.5)*c0[2]*1.4,y=c0[1]+c0[2]*.5;S(P,[[x,y],[x,y+4]],.8,'#7a5a3a',{br:c0[3]});
  L(P,x,y+4,9,2.2,-1.25,'#c46a3a',c0[3]);L(P,x,y+4,9,2.2,-1.9,'#d07a44',c0[3]);Bb(P,x,y+5,2,2,'#8a5a30',c0[3])}
 return P}};
/* winged dipterocarp seed projectile */
function wing(c,x,y,sc,t){c.save();c.translate(x,y);c.scale(sc,sc);c.rotate(t*16);ell(c,0,0,2.6,2.6,'#7a4a24');
 for(const s of[1,-1]){c.save();c.rotate(s*.35);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(4,-14*s,1,-20*s);c.quadraticCurveTo(-3,-12*s,0,0);c.fillStyle=s>0?'#c8643a':'#d8804a';c.fill();c.restore()}c.restore()}
/* Rimbaroth: an original walking-forest kaiju. Buttress-root legs, a mossy bark body,
   a long vine neck ending in a closed seed-pod head with a glowing seam, a back of
   ferns and orange blossoms, and a dragging root tail. No face. */
function rimba(c,t,w,a,d=0){const st=w?Math.sin(t*2.4):0,bob=w?Math.abs(Math.cos(t*2.4))*2:0,sw2=Math.sin(t*1.2)*.04;
 c.save();c.rotate(a*.04);
 const leg=(x,ph,col)=>{c.save();c.translate(x,-40);c.rotate(ph*.18);rr(c,-11,0,22,36,8,col);for(const s of[-1,0,1]){c.beginPath();c.moveTo(s*6,30);c.quadraticCurveTo(s*14,38,s*20,41);c.lineTo(s*14,41);c.quadraticCurveTo(s*8,36,s*4,32);c.fillStyle=col;c.fill()}c.restore()};
 leg(-30,-st,'#5e4630');leg(26,st,'#5e4630');
 c.translate(0,-bob);
 c.beginPath();c.moveTo(-50,-62);c.quadraticCurveTo(-96,-58,-118,-24+Math.sin(t*1.6)*4);c.quadraticCurveTo(-92,-48,-46,-46);c.fillStyle='#6a5034';c.fill();
 ell(c,0,-70,62,40,'#6e5236');ell(c,-6,-80,52,28,'#7e6040');
 for(let i=0;i<7;i++){ell(c,-40+i*13,-62+(i%2)*6,7,10,'#5a422a')}
 ell(c,-4,-96,50,14,'#4f8a3a');ell(c,-22,-102,20,9,'#5ea044');ell(c,14,-104,22,9,'#5ea044');
 for(let i=0;i<9;i++){const x=-40+i*10,an=-PI/2+(i-4)*.2+sw2;leafPath(c,{x,y:-102,len:22+(i%3)*6,wid:5,ang:an});c.fillStyle=i%2?'#3c8a3a':'#2e7a32';c.fill()}
 for(let i=0;i<6;i++){const x=-34+i*13,y=-108-(i%2)*8;for(let j=0;j<5;j++){const an=j*1.26;ell(c,x+Math.cos(an)*3.4,y+Math.sin(an)*3,2.6,2.6,j%2?'#ff7a2a':'#ffa040')}ell(c,x,y,1.6,1.6,'#ffe08a')}
 c.save();c.translate(44,-84);c.rotate(-.5+Math.sin(t*1.3)*.06-a*.25);
 rr(c,-8,-60,16,64,7,'#6a5034');for(let i=0;i<4;i++){c.strokeStyle='#4f8a3a';c.lineWidth=3;c.beginPath();c.moveTo(-8,-8-i*14);c.quadraticCurveTo(0,-14-i*14,8,-6-i*14);c.stroke()}
 c.translate(0,-64);c.rotate(.9);ell(c,6,0,30,17,'#7a5a3a');ell(c,6,-3,26,12,'#8a6a44');
 c.fillStyle=`rgba(255,${170+Math.sin(t*3)*40|0},60,.95)`;c.beginPath();c.ellipse(10,2,22,2.2,0,0,PI*2);c.fill();
 leafPath(c,{x:-18,y:-6,len:20,wid:6,ang:-2.6});c.fillStyle='#3c8a3a';c.fill();leafPath(c,{x:-18,y:4,len:18,wid:5,ang:2.7});c.fillStyle='#2e7a32';c.fill();
 c.restore();
 if(d>.3){for(let i=0;i<Math.floor(d*8);i++){ell(c,-40+H(i)*80,-70+H(i*3)*30,4,3,'#3a2a1a')}}
 c.restore()}
/* Necrollante: a gigantic, original walking pitcher plant. A mottled maroon
   pitcher with a ribbed glowing peristome and a lid that gapes when it bites,
   carried on a crawling mat of roots, with four huge vines that coil and
   lash. Each vine ends in a small hooked pitcher. No face. */
function necro(c,t,w,a,d=0){const PI2=PI*2,bob=w?Math.abs(Math.sin(t*2.2))*2.5:0,sway=Math.sin(t*1.1)*.03+(w?Math.sin(t*2.2)*.02:0);
 c.save();
 // crawling roots
 for(let i=0;i<7;i++){const x0=-46+i*15,ph=t*(w?3.2:1)+i*1.3,fx=x0+(i-3)*7+Math.sin(ph)*(w?9:2),lift=w?Math.max(0,Math.sin(ph))*6:0;
  c.strokeStyle=i%2?'#4e3220':'#5e3e26';c.lineWidth=9-Math.abs(i-3);c.lineCap='round';c.beginPath();c.moveTo(x0*.7,-26);c.quadraticCurveTo(x0*1.1,-12-lift,fx,-lift);c.stroke()}
 ell(c,0,-26-bob,60,16,'#5a3a22');ell(c,-6,-30-bob,48,10,'#6e4a2c');
 // four great vines (two behind the pitcher)
 const vine=(bx,by,a0,len,ph,col,tip,front)=>{let x=bx,y=by,an=a0;const n=14,seg=len/n;
  const lash=a>0?a:0,goal=front?-.15:-.5;
  c.lineCap='round';for(let i=0;i<n;i++){const k=i/n;an+=Math.sin(t*1.5+ph+i*.55)*.16*(1-lash)+(goal-an)*lash*.22;
   const nx=x+Math.cos(an)*seg,ny=y+Math.sin(an)*seg;c.strokeStyle=col;c.lineWidth=19*(1-k*.6);c.beginPath();c.moveTo(x,y);c.lineTo(nx,ny);c.stroke();
   if(i%3===1){leafPath(c,{x:nx,y:ny,len:12,wid:4,ang:an+(i%2?1.4:-1.4)});c.fillStyle='#3f7a2e';c.fill()}x=nx;y=ny}
  c.save();c.translate(x,y);c.rotate(an+PI/2);c.beginPath();c.moveTo(-7,0);c.quadraticCurveTo(-15,24,0,30);c.quadraticCurveTo(15,24,7,0);c.closePath();c.fillStyle=tip;c.fill();
  ell(c,0,1,8,3,'#e0596a');ell(c,0,1,5,1.6,'#2a0a12');c.restore()};
 c.save();c.translate(0,-bob);
 vine(-30,-70,-2.3,150,0,'#3a6a2a','#8a2440',0);vine(-20,-100,-1.9,160,2.1,'#3a6a2a','#7a2038',0);
 c.restore();
 // pitcher body
 c.save();c.translate(0,-bob);c.rotate(sway);
 c.beginPath();c.moveTo(-34,-34);c.bezierCurveTo(-70,-60,-66,-118,-36,-140);c.lineTo(36,-140);c.bezierCurveTo(66,-118,70,-60,34,-34);c.quadraticCurveTo(0,-22,-34,-34);c.closePath();c.fillStyle='#7a1f3a';c.fill();
 c.save();c.clip();ell(c,0,-40,70,26,'#4f7a2a');ell(c,-10,-44,56,16,'#5e8a32');
  for(let i=0;i<26;i++){ell(c,-52+H(i)*104,-60-H(i*7)*80,3+H(i*3)*4,2+H(i*5)*3,i%3?'#4a0f22':'#9a3050')}
  c.strokeStyle='#5a1428';c.lineWidth=3;for(const s of[-1,1]){c.beginPath();c.moveTo(s*14,-36);c.quadraticCurveTo(s*30,-90,s*16,-140);c.stroke()}
  for(let i=0;i<5;i++){c.strokeStyle='#c8a0a8';c.lineWidth=1.5;c.beginPath();c.moveTo(s0(i),-50-i*4);c.lineTo(s0(i)+4,-62-i*4);c.stroke()}
 c.restore();
 function s0(i){return 10+i*3}
 // wings (fringed ridges) down the front
 for(let i=0;i<6;i++){const y=-48-i*14;c.fillStyle='#5a1428';c.beginPath();c.moveTo(48-i*1.5,y);c.lineTo(58-i*2,y-5);c.lineTo(50-i*1.5,y-9);c.closePath();c.fill()}
 // mouth, fluid glow, peristome
 const gape=.18+Math.sin(t*1.4)*.05+a*.55;
 ell(c,0,-142,40,10,'#2a0a12');
 c.fillStyle=`rgba(170,${220+Math.sin(t*3)*30|0},70,.85)`;c.beginPath();c.ellipse(0,-141,30,5,0,0,PI2);c.fill();
 c.lineWidth=8;c.strokeStyle='#c8324a';c.beginPath();c.ellipse(0,-142,42,11,0,0,PI2);c.stroke();
 c.lineWidth=1.6;c.strokeStyle='#ff8a90';for(let i=0;i<22;i++){const an=i/22*PI2,cx=Math.cos(an),cy=Math.sin(an);c.beginPath();c.moveTo(cx*38,-142+cy*8);c.lineTo(cx*46,-142+cy*13.5);c.stroke()}
 // lid on a spur at the back, gaping open
 c.save();c.translate(-34,-148);c.rotate(-gape-.2);rr(c,-4,-6,10,10,3,'#5a1428');
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(10,-48,70,-50,80,-10);c.quadraticCurveTo(40,6,0,0);c.closePath();c.fillStyle='#8a2a40';c.fill();
 c.beginPath();c.moveTo(6,-4);c.bezierCurveTo(16,-36,64,-38,72,-10);c.quadraticCurveTo(40,0,6,-4);c.closePath();c.fillStyle='#b8485e';c.fill();
 for(let i=0;i<8;i++)ell(c,16+H(i+40)*50,-10-H(i+50)*22,2.4,2,'#6a1830');c.restore();
 if(d>.3){for(let i=0;i<Math.floor(d*10);i++){ell(c,-40+H(i)*80,-50-H(i*3)*80,4,3,'#2a0a12')}}
 c.restore();
 // front vines
 c.save();c.translate(0,-bob);
 vine(26,-74,-.9,160,4.2,'#46782e','#8a2440',1);vine(36,-104,-.4,170,1.1,'#46782e','#a02a48',1);
 c.restore();
 c.restore()}
/* Site Foreman: a builder scaled up, with a red sash and a megaphone */
function foremanExtras(c,t,a){c.fillStyle='#d23a2a';c.beginPath();c.moveTo(-8,-32);c.lineTo(-3,-32);c.lineTo(8,-14);c.lineTo(3,-14);c.closePath();c.fill();
 c.save();c.translate(9,-30);c.rotate(-.3-a*.6);rr(c,0,-3,6,6,1.5,'#f2f2f2');c.beginPath();c.moveTo(6,-3);c.lineTo(13,-7);c.lineTo(13,7);c.lineTo(6,3);c.closePath();c.fillStyle='#e8c21f';c.fill();c.restore()}
return{PL,wing,rimba,necro,foremanExtras}})();
