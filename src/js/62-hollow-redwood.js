/*§§ =========================================================================
   62. Hollow Redwood (Garden 14 secret)    (src/js/62-hollow-redwood.js)
   Art and effects for the Hollow Redwood.
   ========================================================================= §§*/
/* =====================================================================
   HOLLOW REDWOOD
   ===================================================================== */
const HRK=(()=>{
const RBARK='#8a4a30',RBARK2='#5f301f',CHAR='#211914',EMB='#ff8a30',EMB2='#ffc060',WOOD='#d9c3a0';
const PAL={glow:'rgba(255,150,60,',mote:'#ffd890',ring:'rgba(255,180,90,'};
const ht=282,hw=s=>66-s*30+(s<.14?(.14-s)*150:0),cx=s=>Math.sin(s*3)*3;
const cleft=s=>[-1,1].map(q=>[cx(s)+q*Math.sin(Math.pow(s,.85)*PI*.97)*(30+9*Math.sin(s*5)),-ht*s]);
let B=null,CLP=null;
function spearDraw(c,len,col){const w=4;col=col||WOOD;poly(c,[[0,-w],[len*.86,-w*.7],[len,0],[len*.86,w*.7],[0,w]],col);poly(c,[[0,-w],[len*.86,-w*.7],[len,0],[len*.86,0],[0,0]],lite(col,.35));
 poly(c,[[len*.74,-w*.75],[len,0],[len*.74,w*.75]],'#3a2418');for(let i=0;i<3;i++)line(c,len*.12+i*len*.11,-w*.9,len*.12+i*len*.11,w*.9,1.4,mix(col,'#10100c',.35))}
function bakeAll(S){S=S||S_DEF;B={S};
 const FL=['#1f4a33','#29593b','#356b45'];
 // limbs (behind the trunk), with needle sprays
 B.limbs=bake(c=>{const limbs=[[-1,-226,-168],[1,-252,-150],[-1,-266,-120],[1,-202,-178]];
  for(const [d,y,len] of limbs){const yb=y,w=hw(-yb/ht)-6;taper(c,[d*w,yb+12],[d*(w+len*.35),yb-14],[d*(w+len*.85),yb+16],16,3.5,RBARK2,RBARK);
   for(let j=0;j<16;j++){const f=.25+j/16*.75,bx=d*(w+len*.85*f),by=yb+16-Math.sin(f*PI)*14;leaf(c,bx,by,24,3.6,(d>0?-.9:PI+.9)+(H(j+yb)-.5)*1.6,FL[j%3]);leaf(c,bx,by,22,3.4,(d>0?.9:PI-.9)+(H(j+yb)-.5)*1.4,FL[(j+1)%3])}}},520,200,260,320,S);
 // roots, trunk that breaks into splinters, char, ember bark
 B.trunk=bake(c=>{for(let i=0;i<5;i++){const k=i/4-.5;taper(c,[k*50,-60],[k*120,-24],[k*190+Math.sign(k)*10,-1],24,6,i%2?RBARK2:RBARK)}
  const sp=[[-1,0],[-.92,78],[-.7,24],[-.52,64],[-.34,18],[-.14,46],[.04,12],[.2,30],[.4,8],[.58,58],[.78,20],[.92,38],[1,0]];
  const Lx=[],Rx=[];for(let i=0;i<=24;i++){const s=i/24;Lx.push([cx(s)-hw(s),-ht*s]);Rx.push([cx(s)+hw(s),-ht*s])}
  const topW=hw(1),pts=Lx.slice();for(const [fx,h] of sp)pts.push([fx*topW*(1-h/260),-ht-h]);for(let i=Rx.length-1;i>=0;i--)pts.push(Rx[i]);
  poly(c,pts,RBARK);c.save();c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(const q of pts)c.lineTo(q[0],q[1]);c.closePath();c.clip();
  const g=c.createLinearGradient(-160,0,160,0);g.addColorStop(0,'rgba(30,12,8,.45)');g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(255,200,140,.18)');c.fillStyle=g;c.fillRect(-200,-ht-120,400,ht+140);
  for(let k=0;k<13;k++){const f=(k+.5)/13*2-1;c.beginPath();for(let i=0;i<=26;i++){const s=i/26*1.28,hh=hw(Math.min(s,1)),x=cx(Math.min(s,1))+f*hh*(s>1?1-(s-1)*.8:1)*.92+Math.sin(s*7+k)*1.2;i?c.lineTo(x,-ht*s):c.moveTo(x,-ht*s)}c.lineWidth=1.4+H(k)*1.6;c.strokeStyle=RBARK2;c.stroke()}
  for(let k=0;k<7;k++){const f=(k+.3)/7*2-1;c.beginPath();for(let i=0;i<=26;i++){const s=i/26*1.28,hh=hw(Math.min(s,1)),x=cx(Math.min(s,1))+f*hh*.9;i?c.lineTo(x,-ht*s):c.moveTo(x,-ht*s)}c.lineWidth=1.2;c.strokeStyle='rgba(180,105,74,.5)';c.stroke()}
  for(let i=1;i<sp.length-1;i++){const [fx,h]=sp[i];if(h<14)continue;const nx=fx*topW*(1-h/260),ty=-ht-h;poly(c,[[nx-14,ty+h*.55],[nx,ty-2],[nx+14,ty+h*.55]],CHAR);line(c,nx,ty+4,nx+(H(i)-.5)*4,ty+h*.4,1.6,EMB);glow(c,nx,ty+3,9,'rgba(255,150,50,',.55)}
  for(let i=0;i<4;i++){const x=(i-1.5)*34,h=40+H(i+3)*80;poly(c,[[x-9,0],[x-3,-h*.5],[x+2,-h],[x+8,-h*.4],[x+10,0]],CHAR);line(c,x,-6,x+2,-h*.6,1.6,EMB)}
  c.restore();
  for(let i=0;i<26;i++){const s=H(i)*.9+.04,x=cx(s)+(H(i+3)-.5)*1.7*hw(s),y=-ht*s;if(Math.abs(x)<hw(s)*.55&&s>.1&&s<.9)continue;glow(c,x,y,8,'rgba(255,150,50,',.5);ell(c,x,y,1.5,1.5,EMB2)}},460,420,230,ht+130+10,S);
 // the night inside the split (moon baked, stars and spears move)
 B.night=bake(c=>{const ng=c.createLinearGradient(0,-300,0,-20);ng.addColorStop(0,'#1a1d4a');ng.addColorStop(.6,'#0e0f2c');ng.addColorStop(1,'#241830');c.fillStyle=ng;c.fillRect(-60,-300,120,290);c.beginPath();c.arc(8,-216,15,0,TAU);c.fillStyle='#f3ecd0';c.fill();c.beginPath();c.arc(15,-220,13,0,TAU);c.fillStyle='#14173a';c.fill()},120,290,60,300,S);
 // the charred, glowing lips of the split
 B.lips=bake(c=>{for(const q of[0,1]){c.beginPath();for(let i=0;i<=30;i++){const p=cleft(.06+.9*i/30)[q];i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.lineWidth=7;c.strokeStyle=CHAR;c.lineCap='round';c.stroke();c.lineWidth=1.8;c.strokeStyle=EMB;c.stroke();
   for(let i=0;i<22;i++){const f=.08+H(i+q*9)*.86,p=cleft(f)[q];glow(c,p[0],p[1],10,'rgba(255,150,50,',.55);ell(c,p[0],p[1],1.8,1.8,EMB2)}}},100,300,50,290,S);
 CLP=new Path2D();for(let i=0;i<=30;i++){const p=cleft(.06+.9*i/30)[0];i?CLP.lineTo(p[0],p[1]):CLP.moveTo(p[0],p[1])}for(let i=30;i>=0;i--){const p=cleft(.06+.9*i/30)[1];CLP.lineTo(p[0],p[1])}CLP.closePath();
 B.flake=bake(c=>{c.beginPath();c.moveTo(-12,0);c.quadraticCurveTo(0,-6,12,-1.5);c.quadraticCurveTo(0,-1.2,-12,0);c.fillStyle=RBARK;c.fill();c.beginPath();c.moveTo(4,-2.6);c.lineTo(12,-1.5);c.lineWidth=1.8;c.strokeStyle=CHAR;c.stroke();c.beginPath();c.moveTo(-8,-.6);c.lineTo(2,-2.6);c.lineWidth=1;c.strokeStyle=EMB;c.stroke();glow(c,0,0,12,'rgba(255,150,50,',.3)},32,32,16,16,S);
 B.still=null;return B}
function draw(c,t,o){o=o||{};if(!B)bakeAll();const p=o.p|0,wk=o.walk==null?-1:o.walk,at=o.atk==null?-1:o.atk;
 let rot=0,sy=1,lean=0,bright=0;
 if(wk>=0){rot=Math.sin(wk*TAU)*.014;sy=1-Math.abs(Math.sin(wk*TAU))*.012}
 if(at>=0){const w=Math.min(1,at/.38),r=Math.max(0,Math.min(1,(at-.38)/.2)),d=Math.max(0,(at-.58)/.42);rot=-.03*w*(1-r)+.04*r*(1-d);sy=1-.015*w*(1-r);bright=sm(w)*(1-d)}
 c.save();
 if(p>=3)aura(c,t,p,PAL,-170,175);
 c.rotate(rot);c.scale(1,sy);
 ell(c,0,-2,125,10,'rgba(20,12,8,.4)');
 // limbs sway a hair about the trunk
 c.save();c.translate(0,-240);c.rotate(Math.sin(t*.7)*.007);c.translate(0,240);put(c,B.limbs);c.restore();
 put(c,B.trunk);
 // inside the split: night, stars twinkling faintly, spears floating, the fire glow
 c.save();c.clip(CLP);put(c,B.night);
 for(let i=0;i<38;i++){const x=(H(i)-.5)*80,y=-24-H(i+8)*262;spark(c,x,y,1.5+H(i+2)*2.8,'#fff6d8',.55+.35*Math.sin(t*1.6+i*1.7))}
 const nSp=5;for(let i=0;i<nSp;i++){if(i===2&&at>=.38)continue;const k=i/4-.5,x=k*56,y=-215+H(i)*45+Math.sin(t*1.1+i)*6,len=96+H(i+3)*50,a=PI/2+k*.3+Math.sin(t*.8+i)*.05;c.save();c.translate(x,y);c.rotate(a);if(i===2&&at>=0)glow(c,len*.5,0,len*.8,'rgba(255,170,70,',.5*bright);spearDraw(c,len);c.restore()}
 glow(c,0,-30,70,'rgba(255,120,40,',.5+.2*bright+.06*Math.sin(t*5));c.restore();
 put(c,B.lips);
 // the launch: the centre spear leaves the split, handed over to HRK.spear by the game at atk .38
 if(at>=.38&&at<.6){const u=(at-.38)/.22,e=u*u;c.save();c.translate(0+e*210,-215);c.rotate(PI/2*(1-sm(u*2))+0);if(u>.4)c.rotate(0);spearDraw(c,130,WOOD);c.restore();flare(c,(at-.38)/.22*.3)}
 // embers: flicker along the lips, drift upward
 c.save();c.globalCompositeOperation='lighter';for(let i=0;i<10;i++){const s=.1+H(i)*.8,q=cleft(s)[i%2],f=.5+.5*Math.sin(t*5+i*2.3);glow(c,q[0],q[1],11,'rgba(255,150,50,',.25*f)}
 for(let i=0;i<10;i++){const ph=(t*.3+i*.1)%1;spark(c,-50+H(i)*100+Math.sin(t+i)*4,-40-ph*270,2.4,EMB2,1-ph)}c.restore();
 // thin bark flakes lifting off the split
 for(let i=0;i<7;i++){const ph=(t*.1+H(i))%1,side=i%2?1:-1,y=-70-ph*190,x=side*(30+10*Math.sin(y*.05)+ph*26)+Math.sin(t*.9+i)*3,rr=side*(.3+ph*.7)+t*.4*(H(i)-.5);c.save();c.translate(x,y);c.rotate(rr);c.globalAlpha=1-ph*.5;c.drawImage(B.flake.cv,-16,-16,32,32);c.restore()}
 c.restore()}
/* volley flare where a spear leaves the split, age 0..0.3 */
function flare(c,age){if(age>.3)return;const k=age/.3;c.save();c.globalCompositeOperation='lighter';glow(c,10,-215,60*(.6+k),'rgba(255,170,70,',.7*(1-k));c.lineWidth=3*(1-k)+.5;c.strokeStyle='rgba(255,220,150,'+(1-k)+')';c.beginPath();c.ellipse(10,-215,10+36*k,22+30*k,0,0,TAU);c.stroke();c.restore()}
/* burning spear in flight toward +x: origin = the spear's centre */
function spear(c,t,x,y){c.save();c.translate(x,y);c.globalCompositeOperation='lighter';glow(c,40,0,60,'rgba(255,150,50,',.5);for(let i=0;i<5;i++)line(c,-20-i*30,(H(i)-.5)*6,-60-i*30,(H(i+2)-.5)*8,3-i*.45,'rgba(255,170,70,'+(.7-i*.12)+')');c.globalCompositeOperation='source-over';
 c.save();c.translate(-60,0);spearDraw(c,150,WOOD);c.restore();
 for(let i=0;i<3;i++){const fx=50+i*14,ph=(t*7+i)%1;poly(c,[[fx,0],[fx-6,-5-ph*8],[fx-16,-2],[fx-6,0]],'rgba(255,190,70,.9)')}
 for(let i=0;i<6;i++){const ph=(t*2+i*.17)%1;spark(c,-20-ph*90,(H(i)-.5)*16,2.2,EMB2,1-ph)}c.restore()}
/* the spear lands: flash, ring, flames licking up, embers */
function hit(c,age){if(age>.6)return;const k=age/.6;c.save();c.globalCompositeOperation='lighter';glow(c,0,-40,80*(.5+k),'rgba(255,170,70,',.8*(1-k));c.lineWidth=4*(1-k)+.5;c.strokeStyle='rgba(255,225,160,'+(1-k)+')';c.beginPath();c.ellipse(0,-6,16+70*k,6+22*k,0,0,TAU);c.stroke();
 for(let i=0;i<9;i++){const a=-PI*(.1+.8*H(i)),d=(20+60*H(i+3))*Math.sqrt(k),x=Math.cos(a)*d,y=-10+Math.sin(a)*d*1.1+50*k*k;spark(c,x,y,2.6*(1-k)+.8,EMB2,1-k)}
 c.globalCompositeOperation='source-over';for(let i=0;i<4;i++){const x=(i-1.5)*16,h=(30+22*H(i))*(1-k*.6)*Math.min(1,age*8);poly(c,[[x-6,0],[x-2,-h*.6],[x+1,-h],[x+4,-h*.55],[x+7,0]],'rgba(255,150,40,'+(1-k)+')');poly(c,[[x-3,0],[x,-h*.6],[x+3,0]],'rgba(255,225,130,'+(1-k)+')')}c.restore()}
/* an ember splinter thrown back at an attacker, toward +x */
function splinter(c,t,x,y,ang){c.save();c.translate(x,y);c.rotate(ang||0);c.globalCompositeOperation='lighter';for(let i=0;i<4;i++)line(c,-8-i*9,0,-16-i*9,(H(i)-.5)*3,2.4-i*.45,'rgba(255,170,70,'+(.7-i*.15)+')');glow(c,0,0,16,'rgba(255,150,50,',.6);c.globalCompositeOperation='source-over';
 poly(c,[[-9,-2.4],[8,-1.2],[13,0],[8,1.2],[-9,2.4]],RBARK2);poly(c,[[3,-1.8],[13,0],[3,1.8]],CHAR);c.restore()}
/* fire on a human: the game's FIRE flames if loaded, else a small fallback */
function burn(c,t,w,h){if(typeof FIRE!=='undefined'){FIRE.flames(c,t,w,h*.6,3);FIRE.embers(c,t,w,h,5);return}c.save();for(let i=0;i<3;i++){const x=(i-1)*w*.3,ph=Math.sin(t*7+i*2.1),hh=h*.3*(.8+.2*ph);poly(c,[[x-6,0],[x-2,-hh*.6],[x+1,-hh],[x+4,-hh*.55],[x+7,0]],'rgba(255,150,40,.9)')}c.restore()}
let STILL=()=>{if(!B)bakeAll();if(!B.still)B.still=bake(c=>draw(c,1.3,{}),480,430,240,400,1.2);return B.still};
function portrait(c,w,h,t,sil){return portraitOf(c,w,h,t,sil,STILL,'rgba(255,170,80,')}
return{bake:bakeAll,draw,spear,hit,splinter,flare,burn,portrait,PAL,get B(){return B}}})();

/* page art: the secret large on a soft backdrop that suits its world */
function pageArt(c,w,h,t,which){const tw=which==='tw';const g=c.createLinearGradient(0,0,0,h);if(tw){g.addColorStop(0,'#3a4a7a');g.addColorStop(.55,'#e89080');g.addColorStop(1,'#fbe0b8')}else{g.addColorStop(0,'#27483b');g.addColorStop(.6,'#8fb4a4');g.addColorStop(1,'#d8e2c8')}c.fillStyle=g;c.fillRect(0,0,w,h);
 c.fillStyle=tw?'rgba(60,110,120,.75)':'rgba(40,30,22,.8)';c.fillRect(0,h*.88,w,h*.12);c.save();c.translate(w/2,h*.88);const sc=Math.min(w/360,h*.84/340);c.scale(sc,sc);(tw?TWK:HRK).draw(c,t,{p:3});c.restore()}
return{TWK,HRK,pageArt,aura,H}})();
if(typeof window!=='undefined'){window.SG=SG;window.TWK=SG.TWK;window.HRK=SG.HRK}

