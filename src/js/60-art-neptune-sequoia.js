/*§§ =========================================================================
   60. Art: Neptune ball, fibre pad, Sequoia falling    (src/js/60-art-neptune-sequoia.js)
   Mythics of Gardens 13 and 14 (Neptune Grass, Fallen Giant).
   ========================================================================= §§*/
const MY=(()=>{
const PI=Math.PI,TAU=PI*2;
const H=x=>{const v=Math.sin(x*12.9898+3.3)*43758.5453;return v-Math.floor(v)};
const hx2=n=>Math.max(0,Math.min(255,Math.round(n))).toString(16).padStart(2,'0');
function mix(a,b,f){const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),m=s=>Math.round(((A>>s)&255)*(1-f)+((B>>s)&255)*f);return'#'+hx2(m(16))+hx2(m(8))+hx2(m(0))}
function ell(c,x,y,rx,ry,f,rot=0){c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),rot,0,TAU);c.fillStyle=f;c.fill()}
function poly(c,p,f){c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);c.closePath();c.fillStyle=f;c.fill()}
function line(c,x0,y0,x1,y1,w,col){c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.stroke()}
function leaf(c,x,y,len,wid,ang,f){c.save();c.translate(x,y);c.rotate(ang);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.5,-wid,len,0);c.quadraticCurveTo(len*.5,wid,0,0);c.fillStyle=f;c.fill();c.restore()}
function glow(c,x,y,r,rgb,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgb+a+')');g.addColorStop(1,rgb+'0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function spark(c,x,y,r,col,a=1){c.save();c.globalAlpha=a;c.translate(x,y);c.beginPath();c.moveTo(0,-r);c.quadraticCurveTo(r*.12,-r*.12,r,0);c.quadraticCurveTo(r*.12,r*.12,0,r);c.quadraticCurveTo(-r*.12,r*.12,-r,0);c.quadraticCurveTo(-r*.12,-r*.12,0,-r);c.fillStyle=col;c.fill();c.restore()}
const BASE=15;
const ballR=size=>BASE*size;
const stage=s=>s<1.24?1:s<1.55?2:s<1.9?3:s<2.3?4:s<2.8?5:6;

/* ============ Neptune ball ============ */
function ball(c,size,rot,t,o){o=o||{};const R=ballR(size),st=stage(size),great=!!o.great,wash=o.wash==null?1:o.wash;
 const F=great?['#6fb5a0','#9fdccb','#4f9a8c']:['#9a7d52','#cdb184','#7c6240'],DK=great?'#2f6f68':'#5a4630';
 c.save();
 if(great){glow(c,0,0,R*2.2,'rgba(120,235,200,',.55);c.beginPath();c.arc(0,0,R*1.22,0,TAU);c.lineWidth=3;c.strokeStyle='rgba(190,255,235,'+(.5+.2*Math.sin(t*3))+')';c.stroke()}
 // washed-up droplets trailing behind the roll (-x)
 if(wash>0){c.fillStyle=great?'rgba(190,255,240,.85)':'rgba(190,225,235,.8)';for(let i=0;i<(great?10:5+st);i++){const ph=(t*1.6+H(i))%1,x=-R*(.9+ph*1.9)-H(i+3)*6,y=-R*(.1+H(i+5)*1.1)*(1-ph*.4)+ph*ph*R*.9,r=(great?3:1.8)*(1-ph*.6)*(.6+H(i)*.8);c.globalAlpha=wash*(1-ph);c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}c.globalAlpha=1}
 // matted body
 c.beginPath();c.arc(0,0,R,0,TAU);c.fillStyle=great?'#7fc4ae':'#b79a6a';c.fill();
 c.save();c.clip();c.rotate(rot);
 // felted fibre: arcs across the disc, more layers as it grows
 const n=18+st*8;for(let i=0;i<n;i++){const a=H(i)*TAU,r0=R*(.15+.95*H(i+3)),ang=H(i+7)*TAU,len=R*(.8+1.1*H(i+9));c.save();c.rotate(a);c.beginPath();c.moveTo(r0,-len*.5);c.quadraticCurveTo(r0+(H(i+2)-.5)*R*.6,0,r0,len*.5);c.lineWidth=Math.max(1.2,R*.07)*(.6+H(i+4)*.8);c.strokeStyle=F[i%3];c.lineCap='round';c.stroke();c.restore()}
 for(let i=0;i<st*4;i++){const a=H(i+30)*TAU,r=R*H(i+31)*.9;c.beginPath();c.moveTo(Math.cos(a)*r,Math.sin(a)*r);c.lineTo(Math.cos(a+.6)*r*1.05,Math.sin(a+.6)*r*1.05);c.lineWidth=1;c.strokeStyle=DK;c.stroke()}
 // things picked up as it rolls: seagrass blades, shells
 const items=Math.floor((size-1)*5)+st;for(let i=0;i<items;i++){const a=H(i+50)*TAU,r=R*(.35+.6*H(i+51));c.save();c.translate(Math.cos(a)*r,Math.sin(a)*r);c.rotate(H(i+52)*TAU);
  if(i%3===0){leaf(c,0,0,R*.34,R*.07,0,great?'#c8ffe8':'#4f8a4a')}else if(i%3===1){c.beginPath();c.arc(0,0,R*.075,0,TAU);c.fillStyle=great?'#e8fff6':'#efe6d4';c.fill();c.beginPath();c.arc(R*.01,0,R*.04,0,PI*1.6);c.lineWidth=1;c.strokeStyle=great?'#7fc4ae':'#b09a7a';c.stroke()}else{line(c,0,0,R*.22,0,Math.max(1.4,R*.05),'#3f7a3a')}c.restore()}
 // shade and light so the disc reads as a ball
 const sh=c.createRadialGradient(-R*.35,-R*.4,R*.1,0,0,R*1.05);sh.addColorStop(0,'rgba(255,245,215,.35)');sh.addColorStop(.6,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(40,25,10,.38)');c.rotate(-rot);c.fillStyle=sh;c.fillRect(-R,-R,R*2,R*2);
 c.restore();
 // loose fibre ends and blades poking out of the surface
 c.save();c.rotate(rot);for(let i=0;i<8+st*3;i++){const a=H(i+70)*TAU,l=R*(.14+.22*H(i+71));c.beginPath();c.moveTo(Math.cos(a)*R*.97,Math.sin(a)*R*.97);c.quadraticCurveTo(Math.cos(a+.2)*(R+l*.6),Math.sin(a+.2)*(R+l*.6),Math.cos(a+.45)*(R+l),Math.sin(a+.45)*(R+l));c.lineWidth=Math.max(1.2,R*.05);c.strokeStyle=F[i%3];c.lineCap='round';c.stroke()}c.restore();
 if(o.rim){c.beginPath();c.arc(0,0,R,0,TAU);c.lineWidth=1.6;c.strokeStyle='rgba(255,240,205,.9)';c.stroke()}
 if(great){for(let i=0;i<8;i++){const a=t*1.2+i*TAU/8,r=R*(1.35+.12*Math.sin(t*2+i));spark(c,Math.cos(a)*r,Math.sin(a)*r*.8,3.2+H(i)*3,'#e9fff6',.9)}}
 c.restore()}

/* ============ fibre pad shield on a plant: a few small fibre balls tucked against its stem or trunk ============ */
/* One size range on every plant: balls 14 to 26 px across at battle size (smallest rolling ball is 30). They cluster right
   against the stem or trunk, touching, a few in front and one or two half hidden behind it. n from the plant's half width hw
   (3 on a herb, 4 on the grass, 5 on a tree) unless you pass n. Fixed layout, so it never grows with the crown. */
const PADL={3:[{x:-10,r:11},{x:7,r:13},{x:-1,r:8,b:1}],
 4:[{x:-18,r:10},{x:-2,r:13},{x:14,r:11},{x:-9,r:8,b:1}],
 5:[{x:-18,r:11},{x:0,r:13},{x:17,r:10},{x:-9,r:9,b:1},{x:9,r:8,b:1}]};
function padBalls(hw,n){n=n||(hw<30?3:hw<62?4:5);return PADL[n].map((q,i)=>({x:q.x,r:q.r,seed:i,back:!!q.b}))}
/* part: 0 both in front (simple), 1 only the balls behind the plant (call BEFORE drawing the plant), 2 only the balls in front (call AFTER). */
function pad(c,t,hw,h,k,part,n){k=Math.max(0,Math.min(1,k));c.save();c.globalAlpha=k;
 for(const b of padBalls(hw,n)){if(part===1&&!b.back)continue;if(part===2&&b.back)continue;const wob=Math.sin(t*1.7+b.seed*2)*.5;c.save();c.translate(b.x,-b.r*.85+wob*.3);ball(c,b.r/BASE,b.seed*1.7+.5,t,{wash:0,rim:1});c.restore()}
 c.restore()}
/* the shield is used up: the balls burst into loose fibre. age 0..0.7 s. */
function padBurst(c,age,hw,n){if(age>.7)return;const k=age/.7,e=1-Math.pow(1-Math.min(1,age/.35),3);c.save();
 for(const b of padBalls(hw,n)){const R=b.r;
  if(age<.12){c.globalAlpha=1-age/.12;ball(c,R*(1+age*2)/BASE,b.seed,age,{wash:0})}
  c.globalAlpha=1-k*k;
  for(let i=0;i<14;i++){const a=-PI*(.02+.96*H(i+b.seed*7))+(H(i+3)-.5)*.3,d=(R*1.3+(26+46*H(i+9))*e),sx=b.x+Math.cos(a)*d,sy=-R*.8+Math.sin(a)*d*.95+34*k*k*(.4+H(i));const ang=a+PI/2+k*(H(i)-.5)*4,l=R*(1.4+1.1*H(i+5));
   c.beginPath();c.moveTo(sx-Math.cos(ang)*l*.5,sy-Math.sin(ang)*l*.5);c.quadraticCurveTo(sx+Math.sin(ang)*l*.3,sy-Math.cos(ang)*l*.3,sx+Math.cos(ang)*l*.5,sy+Math.sin(ang)*l*.5);c.lineWidth=Math.max(2,R*.26);c.strokeStyle=['#9a7d52','#cdb184','#7c6240'][i%3];c.lineCap='round';c.stroke()}
  for(let i=0;i<2;i++){const a=-PI*(.1+.8*H(i+b.seed*3+40)),d=R+(10+22*H(i+41))*e;c.save();c.translate(b.x+Math.cos(a)*d,-R*.8+Math.sin(a)*d*.8+26*k*k);c.rotate(a+k*5);leaf(c,0,0,R*.9,R*.2,0,'#4f8a4a');c.restore()}
  c.globalAlpha=(1-k)*.8;c.beginPath();c.ellipse(b.x,-R*.4,R*(.8+2*e),R*(.3+.5*e),0,0,TAU);c.lineWidth=2;c.strokeStyle='rgba(235,215,170,.8)';c.stroke()}
 c.restore()}

/* ============ Sequoia falling, log, sapling, dust ============ */
const BK='#a8553a',BK2='#7e3a28',BKH='#c9704c',CR=['#2f6a43','#3b7d4e','#4b9159'];
function fall(c,drawFn,f,o){o=o||{};const grow=o.grow||1,th=o.thick||16;c.save();
 let a=0;if(f<.22){a=Math.sin(f/.22*PI*6)*.035*(f/.22)}else{const u=Math.min(1,(f-.22)/.78);a=PI/2*(u<1?Math.pow(u,2.1):1);if(u>.9){a-=Math.sin((u-.9)/.1*PI)*.035}}
 const k=1+(grow-1)*Math.max(0,Math.min(1,(f-.22)/.78));c.translate(0,-th*Math.sin(Math.min(a,PI/2)));c.rotate(a);c.scale(k,k);drawFn(c);c.restore()}
function trunkPath(c,len,r0,r1,wob){c.beginPath();for(let i=0;i<=20;i++){const s=i/20,x=len*s,r=r0+(r1-r0)*s+Math.sin(s*9)*wob;i?c.lineTo(x,-r*2):c.moveTo(x,-r*2)}for(let i=20;i>=0;i--){const s=i/20;c.lineTo(len*s,0)}c.closePath()}
function log(c,t,len,form,fade){fade=fade||0;form=form|0;c.save();c.globalAlpha=1-Math.max(0,Math.min(1,fade));const r0=17,r1=11;
 ell(c,len*.5,1,len*.52,6,'rgba(30,20,10,.3)');
 // roots torn from the base end
 for(let i=0;i<5;i++){const y=-4-i*7;poly(c,[[2,y],[-12-H(i)*14,y+3+H(i+2)*8],[-3,y+7]],BK2)}
 // crown at the far end, lying along the ground
 for(let i=0;i<34;i++){const a=H(i)*TAU,r=H(i+4)*30;leaf(c,len+4+Math.cos(a)*r*1.1,-16+Math.sin(a)*r*.5,22,8,a,CR[i%3])}
 // trunk
 trunkPath(c,len,r0,r1,.8);c.fillStyle=BK;c.fill();c.save();c.clip();
 const g=c.createLinearGradient(0,-r0*2,0,0);g.addColorStop(0,'rgba(255,200,150,.3)');g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(40,15,8,.45)');c.fillStyle=g;c.fillRect(-10,-40,len+20,42);
 for(let k=0;k<6;k++){c.beginPath();for(let x=0;x<=len;x+=12){const y=-(4+k*5.2)*(1-x/len*.35)+Math.sin(x*.05+k)*.8;x?c.lineTo(x,y):c.moveTo(x,y)}c.lineWidth=1.4+H(k)*1.2;c.strokeStyle=k%2?BK2:BKH;c.stroke()}
 // cut and burnt scars, branch stubs
 for(let i=0;i<8;i++){const x=len*(.08+.84*H(i+9));ell(c,x,-r0*1.1*(1-x/len*.3),5+H(i)*4,3.5,BK2)}
 c.restore();
 // the broken base: pale heartwood face with rings
 ell(c,1,-r0,5.5,r0,'#e0b890');ell(c,1,-r0,3.4,r0*.62,'#c9946a');ell(c,1,-r0,1.6,r0*.28,'#e0b890');
 // form details
 if(form===0){for(let i=0;i<9;i++){const x=len*(.1+.8*H(i+20));ell(c,x,-r0*2*(1-x/len*.3)+1,7+H(i)*8,2.6,'#5f8a3a');}for(let i=0;i<4;i++){const x=len*(.2+.6*H(i+40));ell(c,x,-r0*2*(1-x/len*.3)-1,3.5,2.2,'#e8dfc8')}}
 if(form===1){// thorn bed: long barbs along the top and the ground either side, glowing a little at the tips
  for(let i=0;i<30;i++){const x=len*(.04+.92*i/29),top=-r0*2*(1-x/len*.3),hh=13+H(i)*10,lean=(H(i+2)-.5)*6;poly(c,[[x-3,top+2],[x+lean,top-hh],[x+3,top+2]],i%2?'#6a3322':'#8a4a30');ell(c,x+lean,top-hh+1,1.4,1.4,'#ffd8a0')}
  for(let i=0;i<22;i++){const x=len*(.02+.96*i/21),s=i%2?1:-1,hh=11+H(i+5)*9;poly(c,[[x-3,0],[x+s*(4+H(i)*5),-hh],[x+3,0]],'#5a2c1c')}
  glow(c,len*.5,-12,len*.55,'rgba(255,140,60,',.12)}
 if(form===2){glow(c,len*.5,-14,len*.6,'rgba(150,255,170,',.28);
  for(let i=0;i<14;i++){const x=len*(.05+.9*H(i+60)),top=-r0*2*(1-x/len*.3);leaf(c,x,top+2,12+H(i)*8,4,-PI/2+(H(i+2)-.5)*1.6,['#7ad06a','#9be07a','#5fb85a'][i%3]);if(i%2)ell(c,x,top-4,3,3,'#fff6c8')}
  for(let i=0;i<10;i++){const ph=(t*.3+H(i))%1;spark(c,len*(.05+.9*H(i+80))+Math.sin(t+i)*4,-12-ph*58,2.6+H(i)*1.6,'#d8ffd0',1-ph)}}
 c.restore()}

function sapling(c,t,grow,form){form=form|0;grow=Math.max(0,Math.min(1,grow==null?1:grow));const e=grow<1?1-Math.pow(1-grow,3)+Math.sin(grow*PI)*.12:1;
 c.save();c.scale(e,e);const sw=Math.sin(t*1.6)*.025;
 if(form===2){glow(c,0,-34,46,'rgba(150,255,170,',.35)}
 ell(c,0,0,18,3.2,'rgba(30,20,10,.25)');
 c.save();c.rotate(sw);
 poly(c,[[-6,0],[-3.4,-40],[3.4,-40],[6,0]],BK);poly(c,[[1,0],[2.6,-40],[3.4,-40],[6,0]],BK2);
 for(let i=0;i<4;i++)line(c,-2+i*1.6,-3,-1.4+i*1.2,-36,1,BK2);
 poly(c,[[-6,0],[-11,2],[-4,-6]],BK2);poly(c,[[6,0],[11,2],[4,-6]],BK2);
 if(form===1){for(let i=0;i<6;i++){const y=-8-i*6.2,s=i%2?1:-1;poly(c,[[s*3,y+2],[s*(8+i%2*2),y-5],[s*3,y-2]],'#6a3322')}}
 const cy=-46;for(let i=0;i<26;i++){const a=H(i)*TAU,r=Math.sqrt(H(i+4))*19;leaf(c,Math.cos(a)*r*1.1,cy+Math.sin(a)*r*.8,15,5.2,a+(i%2?.4:-.4),CR[i%3])}
 if(form===2){for(let i=0;i<5;i++)ell(c,-14+i*7,cy+8+H(i)*6,2.4,2.4,'#fff6c8')}
 c.restore();c.restore()}

function dust(c,age,len){if(age>1.1)return;const k=age/1.1,e=1-Math.pow(1-Math.min(1,age/.5),3);
 // shock: a wedge of ground thrown up along the log, cracks, puffs
 c.save();c.globalAlpha=1-k;
 for(let i=0;i<9;i++){const x=len*(i+.5)/9*e,rr=(26+H(i)*20)*(.5+k*1.1),y=-rr*.5-k*26*(.5+H(i+2));ell(c,x,y,rr*1.15,rr*.7,i%2?'rgba(214,196,160,.8)':'rgba(190,170,132,.8)')}
 c.globalAlpha=(1-k)*.9;c.strokeStyle='#2a1a10';c.lineWidth=2;for(let i=0;i<7;i++){const x=len*(.1+.8*H(i+5))*e;c.beginPath();c.moveTo(x,2);c.lineTo(x+(H(i)-.5)*34,6+H(i+3)*8);c.lineTo(x+(H(i+1)-.5)*60,9+H(i+4)*10);c.stroke()}
 // flung bark chips and needles
 for(let i=0;i<22;i++){const x0=len*H(i+10),vx=(H(i+11)-.5)*120,vy=-(60+H(i+12)*120),x=x0+vx*age,y=vy*age+300*age*age;c.save();c.translate(x,y);c.rotate(age*(H(i)-.5)*14);poly(c,[[-4,-2],[4,-1.5],[3,2.5],[-3,2]],i%3?BK:BK2);c.restore()}
 c.globalAlpha=(1-k)*.8;for(let i=0;i<16;i++){const x=len+(H(i+30)-.2)*70*e,y=-10-H(i+31)*50*k*2-20*k;leaf(c,x,y,14,4,H(i)*TAU+age*4,CR[i%3])}
 c.restore()}

return{ball,ballR,stage,pad,padBurst,fall,log,sapling,dust,H}})();
if(typeof window!=='undefined')window.MY=MY;

/* Rootbound art: the Giant Sequoia, redrawn at Mythic quality (Artist, 2026-12-23). Private, nothing pushed.
   One tree for everything: SEQ.draw (standing, 3 forms), SEQ.fall (toppling with the root plate tearing out), SEQ.log, SEQ.sapling.
   SEQ.draw(c,t,o)   feet at 0,0, y up is negative, about 300 units tall, crown about 200 wide, trunk flares to 136 at the base.
                     o.v 0 plain, 1 cones and birds, 2 charred with green regrowth. o.plate 0..1 shows the torn root plate under the base (used by the fall).
                     Use hb 300 like the Meranti. Suggested: DRAW.sequoia=(c,t)=>SEQ.draw(c,t,{v:0}); sequoiaB v:1; sequoiaF v:2.
   SEQ.fall(c,t,v,f,{grow})  f 0..1 over 0.8 s: warning shake to 0.22, topple toward +x, small bounce; root plate tears out. grow = final scale (log len / 300).
   SEQ.log(c,t,len,form,fade) the same trunk lying, root plate at x=0, broken crown with the same foliage at +len. form 0 plain, 1 thorn bed, 2 healing.
   SEQ.sapling(c,t,grow,form) small neat cone of the same foliage, ~72 tall.
   Paper cut-out: flat fills, no faces, no text, no shadowBlur. */
const SEQ=(()=>{
const PI=Math.PI,TAU=PI*2;
const H=x=>{const v=Math.sin(x*12.9898+3.3)*43758.5453;return v-Math.floor(v)};
const hx2=n=>Math.max(0,Math.min(255,Math.round(n))).toString(16).padStart(2,'0');
function mix(a,b,f){const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),m=s=>Math.round(((A>>s)&255)*(1-f)+((B>>s)&255)*f);return'#'+hx2(m(16))+hx2(m(8))+hx2(m(0))}
function ell(c,x,y,rx,ry,f,rot=0){c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),rot,0,TAU);c.fillStyle=f;c.fill()}
function poly(c,p,f){c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);c.closePath();c.fillStyle=f;c.fill()}
function line(c,x0,y0,x1,y1,w,col){c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.stroke()}
function glow(c,x,y,r,rgb,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgb+a+')');g.addColorStop(1,rgb+'0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function spark(c,x,y,r,col,a=1){c.save();c.globalAlpha=a;c.translate(x,y);c.beginPath();c.moveTo(0,-r);c.quadraticCurveTo(r*.12,-r*.12,r,0);c.quadraticCurveTo(r*.12,r*.12,0,r);c.quadraticCurveTo(-r*.12,r*.12,-r,0);c.quadraticCurveTo(-r*.12,-r*.12,0,-r);c.fillStyle=col;c.fill();c.restore()}
function taper(c,p0,p1,p2,w0,w1,fill){const N=10,L=[],R=[];for(let i=0;i<=N;i++){const s=i/N,u=1-s,x=u*u*p0[0]+2*u*s*p1[0]+s*s*p2[0],y=u*u*p0[1]+2*u*s*p1[1]+s*s*p2[1],dx=2*u*(p1[0]-p0[0])+2*s*(p2[0]-p1[0]),dy=2*u*(p1[1]-p0[1])+2*s*(p2[1]-p1[1]),d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,w=(w0+(w1-w0)*s)/2;L.push([x+nx*w,y+ny*w]);R.push([x-nx*w,y-ny*w])}poly(c,L.concat(R.reverse()),fill)}
const BK='#a9553a',BK2='#6e2f21',BKL='#c97852',BKH='#b8603f',CHAR='#241914',EMB='#ff8a30',EMB2='#ffc060';
const FG=['#1d5234','#276640','#357c4c','#4c9a5a'];
const HT=300,TRUNK=250;
const wAt=yu=>28-yu*.022+40*Math.exp(-yu/20); // trunk half width at height yu above the ground (flares at the base)

/* a rounded clump of scaly needle foliage: scalloped dome with rows of tiny scale marks, no loose leaves */
function clump(c,x,y,r,seed,o){o=o||{};const dim=o.dim||0,sparse=o.sparse||0;c.save();c.translate(x,y);
 const col=i=>mix(FG[i],'#0e1f16',dim);
 const lobes=9,pts=[];for(let i=0;i<lobes;i++){const a=i/lobes*TAU+H(seed+i)*.3;pts.push([Math.cos(a)*r*.62,Math.sin(a)*r*.46,r*(.4+.1*H(seed+i+9))])}
 // base shade, body, then lit crest
 for(const [px,py,pr] of pts)ell(c,px,py+r*.12,pr,pr*.85,col(0));
 for(const [px,py,pr] of pts)ell(c,px,py,pr,pr*.85,col(1));
 ell(c,0,0,r*.62,r*.5,col(1));
 for(const [px,py,pr] of pts)if(py<r*.1&&px<r*.1)ell(c,px-r*.06,py-r*.1,pr*.7,pr*.55,col(2));
 for(let i=0;i<lobes;i+=2){const [px,py,pr]=pts[i];if(py<0)ell(c,px-pr*.2,py-pr*.3,pr*.4,pr*.28,col(3))}
 // scale marks in staggered rows
 c.lineWidth=Math.max(.9,r*.04);c.strokeStyle='rgba(180,230,170,.55)';c.lineCap='round';
 const rows=Math.max(3,Math.round(r/5));for(let j=0;j<rows;j++){const yy=-r*.5+j*(r*.95/rows),half=Math.sqrt(Math.max(0,1-Math.pow(yy/(r*.62),2)))*r*.75,n=Math.max(2,Math.round(half/(r*.14)));for(let i=0;i<n;i++){const xx=-half+(i+.5+(j%2?.5:0))*(2*half/n);if(Math.abs(xx)>half)continue;c.beginPath();c.moveTo(xx-r*.05,yy);c.quadraticCurveTo(xx,yy+r*.09,xx+r*.05,yy);c.stroke()}}
 c.restore()}
function cone(c,x,y,s){ell(c,x,y,3.2*s,4.6*s,'#6b3f26');for(let i=0;i<3;i++)line(c,x-2*s,y-2*s+i*2.4*s,x+2*s,y-2*s+i*2.4*s,.8,'#3d2314')}

/* trunk silhouette from the ground up to yu1, furrowed cinnamon bark, flaring base */
function trunk(c,yu1,o){o=o||{};const N=26,L=[],R=[];for(let i=0;i<=N;i++){const yu=yu1*i/N,w=wAt(yu);L.push([-w,-yu]);R.push([w,-yu])}
 poly(c,L.concat(R.slice().reverse()),BK);
 c.save();c.beginPath();c.moveTo(L[0][0],L[0][1]);for(const p of L)c.lineTo(p[0],p[1]);for(let i=R.length-1;i>=0;i--)c.lineTo(R[i][0],R[i][1]);c.closePath();c.clip();
 // bands between furrow lines, alternating shade, following the flare
 const K=11;for(let k=0;k<K;k++){const f0=k/K*2-1,f1=(k+1)/K*2-1;c.beginPath();for(let i=0;i<=N;i++){const yu=yu1*i/N,w=wAt(yu),x=(f0)*w+Math.sin(yu*.045+k)*2.2;i?c.lineTo(x,-yu):c.moveTo(x,-yu)}for(let i=N;i>=0;i--){const yu=yu1*i/N,w=wAt(yu),x=(f1)*w+Math.sin(yu*.045+k+1)*2.2;c.lineTo(x,-yu)}c.closePath();c.fillStyle=k%2?BKH:BK;c.fill()}
 for(let k=1;k<K;k++){const f=k/K*2-1;c.beginPath();for(let i=0;i<=N;i++){const yu=yu1*i/N,w=wAt(yu),x=f*w+Math.sin(yu*.045+k)*2.2;i?c.lineTo(x,-yu):c.moveTo(x,-yu)}c.lineWidth=2.4+H(k)*1.4;c.strokeStyle=BK2;c.lineCap='round';c.stroke()}
 // ridge highlights on the lit side, fibrous cross-cuts
 for(let k=1;k<K;k+=2){const f=(k+.5)/K*2-1;if(f<-.2)continue;c.beginPath();for(let i=0;i<=N;i++){const yu=yu1*i/N,w=wAt(yu),x=f*w+Math.sin(yu*.045+k)*2.2+2.4;i?c.lineTo(x,-yu):c.moveTo(x,-yu)}c.lineWidth=1.3;c.strokeStyle=BKL;c.stroke()}
 for(let i=0;i<46;i++){const yu=H(i)*yu1,w=wAt(yu),x=(H(i+3)*2-1)*w*.9;line(c,x-3,-yu,x+3,-yu-1.5,1,'rgba(90,35,22,.55)')}
 // light from the upper left: shade the right-hand third, soft glow on the left
 const g=c.createLinearGradient(-70,0,70,0);g.addColorStop(0,'rgba(255,205,160,.16)');g.addColorStop(.45,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(40,12,6,.46)');c.fillStyle=g;c.fillRect(-80,-yu1-4,160,yu1+8);
 if(o.v===2){ // charred: black flame-licks climbing from the base, ember seams, scorched bands
  for(let i=0;i<9;i++){const x=(i/8*2-1)*wAt(10)*.92,h=60+H(i+2)*95;poly(c,[[x-9,0],[x-4,-h*.45],[x+1,-h],[x+7,-h*.5],[x+11,0]],CHAR);line(c,x,-6,x+2,-h*.7,1.8,EMB)}
  for(let i=0;i<5;i++){const yu=30+i*30,w=wAt(yu);c.globalAlpha=.55;line(c,-w*.9,-yu,w*.9,-yu-8,6,CHAR);c.globalAlpha=1}
  for(let i=0;i<14;i++){const yu=8+H(i)*130,w=wAt(yu),x=(H(i+3)*2-1)*w*.8;glow(c,x,-yu,9,'rgba(255,150,50,',.5);ell(c,x,-yu,1.6,1.6,EMB2)}}
 c.restore()}
function rootPlate(c,p,flip){if(p<=0)return;const k=Math.min(1,p);c.save();
 // soil and torn roots hanging under the base, fanned out like a dish
 const w=70+28*k,hh=22+34*k;ell(c,0,hh*.25,w,hh,'#4a3322');ell(c,-4,hh*.2,w*.82,hh*.78,'#6a4a30');ell(c,-8,hh*.1,w*.5,hh*.5,'#7e5a3c');
 for(let i=0;i<13;i++){const a=PI*(.05+.9*i/12),r=w*(.85+.2*H(i)),x1=Math.cos(a)*r*1.05,y1=Math.sin(a)*(hh*1.5+18*H(i+2))*k+6;taper(c,[Math.cos(a)*18,2],[Math.cos(a)*r*.5,y1*.45],[x1,y1],10-H(i)*3,2.2,i%2?BK2:'#8a4430')}
 for(let i=0;i<10;i++){const a=PI*(.1+.8*H(i+20)),r=w*(.55+.5*H(i+21)),x=Math.cos(a)*r,y=Math.sin(a)*hh*.9*(.4+.6*H(i+22));ell(c,x,y,3+H(i)*4.5,2.4+H(i)*3,i%2?'#4a3322':'#7e5a3c')}
 c.restore()}

/* ====== the standing tree ====== */
function draw(c,t,o){o=o||{};const v=o.v|0,sway=Math.sin((t||0)*.7)*.6;
 const dim2=v===2?.12:0,sparse=v===2;
 // crown clump layout: back row first, domed and tapering toward the top
 const CL=[ // [x, yUp, r, back?]
  [-84,150,28,1],[84,146,28,1],[-54,194,30,1],[54,190,30,1],[-32,232,28,1],[32,230,28,1],[0,264,26,1],
  [-86,122,31,0],[86,120,31,0],[-58,160,35,0],[58,158,35,0],[-28,198,35,0],[28,196,35,0],[-52,228,28,0],[52,226,28,0],[0,232,32,0],[0,272,29,0],[-28,258,24,0],[28,256,24,0],[-20,150,28,0],[20,148,28,0]];
 const keep=sparse?CL.filter((p,i)=>i%5!==2&&i%7!==3):CL;
 ell(c,0,2,92,9,'rgba(25,14,8,.35)');
 // back foliage, then trunk, then limbs, then front foliage: one body
 keep.filter(p=>p[3]).forEach((p,i)=>clump(c,p[0]+sway*p[1]/120,-p[1],p[2],i*3+1,{dim:.28+dim2,sparse}));
 rootPlate(c,o.plate||0);
 // bare lower third, then short heavy limbs reaching up and out
 trunk(c,TRUNK,{v});
 const LB=[[-1,112,60,36],[1,108,60,40],[-1,150,46,44],[1,146,46,40],[-1,188,34,38],[1,184,34,42],[-1,222,22,34],[1,220,22,32]];
 LB.forEach(([s,yu,len,rise],i)=>{const w=wAt(yu);taper(c,[s*w*.6,-yu+4],[s*(w+len*.4),-yu-rise*.1],[s*(w+len*.9),-yu-rise],19-i*1.1,8,i%2?BKH:BK);line(c,s*(w+len*.4),-yu-rise*.15-4,s*(w+len*.9)-s*2,-yu-rise-3,1.4,BKL)});
 // the same limbs get a heavy shoulder where they leave the trunk
 LB.forEach(([s,yu],i)=>{const w=wAt(yu);poly(c,[[s*(w-8),-yu+10],[s*(w+14),-yu+5],[s*(w+12),-yu-12],[s*(w-8),-yu-10]],BK)});
 keep.filter(p=>!p[3]).forEach((p,i)=>clump(c,p[0]+sway*p[1]/120,-p[1],p[2],i*5+2,{dim:dim2,sparse}));
 if(v===1){const sp=[[-100,128],[98,126],[-64,170],[62,166],[-34,208],[36,206],[0,244],[-94,152],[88,154]];sp.forEach(([x,yu],i)=>cone(c,x+sway*yu/120,-yu,1.1+H(i)*.3));
  // two small birds perched on limbs, drawn as plain silhouettes
  for(const [bx,by,fl] of [[-118,-112,-1],[112,-102,1]]){c.save();c.translate(bx,by);c.scale(fl,1);ell(c,0,0,6.2,4.2,'#5d6c82');poly(c,[[-5,0],[-11,-2],[-8,2]],'#4a566a');ell(c,3.6,-3,3,2.8,'#5d6c82');poly(c,[[6,-3],[9,-2.4],[6,-1.6]],'#e8b84a');ell(c,-.5,1,3.8,2,'#c9d4e4');c.restore()}}
 if(v===2){ // green regrowth sprouting straight from the burnt wood
  for(let i=0;i<16;i++){const yu=30+H(i)*190,w=wAt(yu),s=H(i+3)>.5?1:-1,x=s*w*(.8+H(i+4)*.2);for(let j=0;j<3;j++){c.save();c.translate(x,-yu);c.rotate(s*(.5+j*.45)-PI/2*(s>0?0:-1)+(s>0?-.2:.2));c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(7,-3,13+H(i+j)*5,0);c.quadraticCurveTo(7,3,0,0);c.fillStyle=['#8bd06a','#6fbb58','#a6e07c'][j];c.fill();c.restore()}}
  for(const p of keep.filter(p=>!p[3]).slice(0,7)){for(let j=0;j<5;j++){const a=-PI*(.15+.7*H(p[0]+j)),x=p[0]+Math.cos(a)*p[2]*.62,y=-p[1]+Math.sin(a)*p[2]*.5;ell(c,x,y,4.4,3.2,['#9be07a','#7ccc60','#b8ec8c'][j%3],a)}}}
}
/* ====== toppling ====== */
function fall(c,t,v,f,o){o=o||{};const grow=o.grow||1;c.save();
 let a=0;if(f<.22){a=Math.sin(f/.22*PI*6)*.035*(f/.22)}else{const u=Math.min(1,(f-.22)/.78);a=PI/2*(u<1?Math.pow(u,2.1):1);if(u>.9)a-=Math.sin((u-.9)/.1*PI)*.035}
 const k=1+(grow-1)*Math.max(0,Math.min(1,(f-.22)/.78));
 // the trunk rests on the ground once down: lift by its mid radius
 c.translate(0,-26*k*Math.sin(Math.min(a,PI/2)));c.rotate(a);c.scale(k,k);
 draw(c,t,{v,plate:Math.max(0,Math.min(1,(f-.14)/.3))});c.restore()}
/* ====== the log: the same trunk lying down ====== */
function log(c,t,len,form,fade){fade=fade||0;form=form|0;const k=1;c.save();c.globalAlpha=1-Math.max(0,Math.min(1,fade));
 ell(c,len*.5,3,len*.55,10,'rgba(25,14,8,.32)');
 c.translate(0,-26*k);c.scale(k,k);
 // broken crown lying beyond the trunk end: the same foliage, squashed down to the ground
 const span=Math.max(60,len-TRUNK);for(let i=0;i<14;i++){clump(c,TRUNK-20+span*(i/13)*.92+H(i)*10,(i%3-1)*14+H(i+4)*8+14,26+H(i+2)*8-i*.4,i*7+3,{dim:.2+(i%2)*.1})}
 c.save();c.rotate(-PI/2);c.scale(1,-1);c.rotate(0);c.restore();
 c.save();c.rotate(PI/2);c.scale(1,1);
 // in this frame local -y runs to +x: draw the trunk and the torn root plate exactly as standing
 rootPlate(c,1);trunk(c,TRUNK,{v:0});
 // broken limb stubs where the crown snapped off
 for(const [s,yu,len] of [[-1,130,30],[1,150,26],[-1,196,24],[1,214,22]]){const w=wAt(yu);poly(c,[[s*w*.7,-yu+8],[s*(w+len),-yu-2],[s*(w+len*.9),-yu-9],[s*w*.7,-yu-8]],BK2);ell(c,s*(w+len),-yu-4,3,5,'#d9b080')}
 c.restore();
 // foliage that sits on top of the trunk end
 for(let i=0;i<5;i++)clump(c,TRUNK-10+i*14,-20+(i%2)*14,24+H(i)*6,i*4+40,{dim:.15,sparse:1});
 if(form===1){for(let i=0;i<30;i++){const x=len*(.05+.8*i/29),top=-(wAt(Math.min(TRUNK,x/k))+6),hh=14+H(i)*11,lean=(H(i+2)-.5)*6;poly(c,[[x/k-4,top+3],[x/k+lean,top-hh],[x/k+4,top+3]],i%2?'#6a3322':'#8a4a30');ell(c,x/k+lean,top-hh+1,1.5,1.5,'#ffd8a0')}
  for(let i=0;i<22;i++){const x=len*(.02+.9*i/21)/k,s=i%2?1:-1,hh=12+H(i+5)*9;poly(c,[[x-3,26],[x+s*(4+H(i)*5),26-hh],[x+3,26]],'#5a2c1c')}
  glow(c,len*.5/k,0,len*.55/k,'rgba(255,140,60,',.12)}
 if(form===2){glow(c,len*.5/k,0,len*.6/k,'rgba(150,255,170,',.28);
  for(let i=0;i<16;i++){const x=(len*(.05+.8*H(i+60)))/k,top=-(wAt(Math.min(TRUNK,x))+2);for(let j=0;j<3;j++){c.save();c.translate(x,top);c.rotate(-PI/2+(j-1)*.7+(H(i+j)-.5)*.4);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(7,-3,14,0);c.quadraticCurveTo(7,3,0,0);c.fillStyle=['#8bd06a','#6fbb58','#a6e07c'][j];c.fill();c.restore()}if(i%2)ell(c,x,top-12,3,3,'#fff6c8')}
  for(let i=0;i<10;i++){const ph=(t*.3+H(i))%1;spark(c,(len*(.05+.85*H(i+80)))/k+Math.sin(t+i)*4,-40-ph*80,3+H(i)*2,'#d8ffd0',1-ph)}}
 c.restore()}
/* ====== sapling: a small neat cone of the same foliage ====== */
function sapling(c,t,grow,form){form=form|0;grow=Math.max(0,Math.min(1,grow==null?1:grow));const e=grow<1?1-Math.pow(1-grow,3)+Math.sin(grow*PI)*.12:1;c.save();c.scale(e,e);const sw=Math.sin(t*1.6)*.02;
 if(form===2)glow(c,0,-36,48,'rgba(150,255,170,',.35);
 ell(c,0,1,20,3.4,'rgba(25,14,8,.28)');c.save();c.rotate(sw);
 // little flared trunk, furrowed
 poly(c,[[-9,0],[-4.2,-26],[4.2,-26],[9,0]],BK);poly(c,[[2,0],[2.6,-26],[4.2,-26],[9,0]],BK2);for(let i=0;i<4;i++)line(c,-5+i*3.2,-1,-3+i*2,-24,1,BK2);
 if(form===1){for(let i=0;i<5;i++){const y=-6-i*5,s=i%2?1:-1;poly(c,[[s*3,y+2],[s*(9+i%2*2),y-4],[s*3,y-2.5]],'#6a3322')}}
 // three tiers tapering to a tip
 const T=[[-13,-30,13],[13,-31,13],[0,-30,15],[-9,-47,12],[9,-48,12],[0,-46,13],[0,-62,11],[-5,-60,8],[5,-61,8],[0,-72,8]];T.forEach((p,i)=>clump(c,p[0],p[1],p[2],i*3+7,{dim:i<3?.18:i<6?.08:0}));
 if(form===2)for(let i=0;i<4;i++)ell(c,-10+i*6.5,-44+H(i)*18,2.4,2.4,'#fff6c8');
 c.restore();c.restore()}
return{draw,fall,log,sapling,clump,wAt,HT}})();
if(typeof window!=='undefined')window.SEQ=SEQ;

/* ---------- Mythics of Gardens 13 and 14: Neptune balls, Fallen giant ---------- */
const SEQB=[];function seqBake(v){if(!SEQB[v]){const cv=document.createElement('canvas');cv.width=480;cv.height=680;const g=cv.getContext('2d');g.translate(240,640);g.scale(2,2);SEQ.draw(g,0,{v});SEQB[v]=cv}return SEQB[v]}
DRAW.sequoia=(c,t)=>c.drawImage(seqBake(0),-120,-320,240,340);DRAW.sequoiaB=(c,t)=>c.drawImage(seqBake(1),-120,-320,240,340);DRAW.sequoiaF=(c,t)=>c.drawImage(seqBake(2),-120,-320,240,340);for(const k of['sequoia','sequoiaB','sequoiaF'])P[k].hb=300;
DRAW.sequoiaSap=(c,t)=>SEQ.sapling(c,t,1,0);DRAW.sequoiaSapB=(c,t)=>SEQ.sapling(c,t,1,1);DRAW.sequoiaSapF=(c,t)=>SEQ.sapling(c,t,1,2);
for(const k of['neptune','neptuneB','neptuneF'])if(P[k]&&P[k].maxPotential)Object.assign(P[k].maxPotential,{name:'Great Neptune ball',label:'Great ball!',col:['#2f8f9a','#f6efe0'],d:'Every 30 s a huge ball rolls all the way to the human base, growing as it hits humans. It never shoves or stuns.'});
for(const k of['sequoia','sequoiaB','sequoiaF'])if(P[k]&&P[k].maxPotential)Object.assign(P[k].maxPotential,{name:'Grove from a giant',label:'Grove!',col:['#1f4a36','#f6efe0'],d:'The log sprouts a whole grove of saplings, crushes harder, and the giant rises once more from the stump.'});
function nepC(){return B.nep||(B.nep={balls:0,hits:0,dmg:0,maxSize:1,ends:0,pads:0})}
function fallC(){return B.fall||(B.fall={falls:0,crushed:0,dmg:0,saplings:0,sapKills:0,rises:0})}
function nepSpawn(u,o){const pot=u.def.pot||0,b=Object.assign({x:u.x,sz:1,v:110,life:pot>=6?18:14,mult:pot>=4?4.4:4,gr:pot>=3?.15:.12,cap:pot>=6?3:pot>=1?2.6:2.4,hits:new Set(),pads:new Set(),rot:0,age:0,u,vis:1},o||{});b.atk=u.atk;(B.nepb||(B.nepb=[])).push(b);nepC().balls++;return b}
function nepTick(dt){if(!B.us)return;const nc=nepC();
 for(const u of B.us){if(u.pad>0&&B.t>u.padT)u.pad=0;if(u.dead||!u.fx.ball)continue;const pot=u.def.pot||0,form=u.def.form||'normal';
  if(u.nT===undefined){u.nT=4;u.gT=30}
  u.nT-=dt;if(u.nT<=0){u.nT=form==='fruiting'?11:pot>=5?7:pot>=2?8:9;
   if(form==='flowering'){const x=Math.max(EB+60,u.x-260);const b=nepSpawn(u,{x,sz:1.3});for(const h of B.them)if(!h.dead&&Math.abs(h.x-x)<=40){hit(h,u.atk,u,{noKb:1,noShield:1});nc.hits++;nc.dmg+=u.atk}}
   else if(form==='fruiting'){for(const d of[-18,18])nepSpawn(u,{x:u.x+d,mult:(pot>=4?4.4:4)*.7,vis:.75,keep:1,pad:1})}
   else nepSpawn(u)}
  if(pot>=7){u.gT-=dt;if(u.gT<=0){u.gT=60;nepSpawn(u,{great:1,sz:1.5,cap:3.5,v:95,life:1e9,mult:4,vis:1.4});float(u.x,GY-120,'Great Neptune ball!','#7fe0c0')}}}
 if(!B.nepb)return;
 for(const b of B.nepb){if(b.dead)continue;b.age+=dt;b.rot+=dt*b.v/30;const x0=b.x;b.x-=b.v*dt;const r=MY.ballR(b.sz*b.vis)*.9+10;b.rd=(b.rd||0)+b.v*dt;
  for(const h of B.them){if(h.dead||h.husk||b.hits.has(h))continue;if(h.x<=x0+r&&h.x>=b.x-r){b.hits.add(h);const f=h.def.final?.25:h.def.boss?.5:1,d=b.mult*b.atk*b.sz*f;hit(h,d,b.u,{noKb:1,noShield:1});nc.hits++;nc.dmg+=d;b.sz=Math.min(b.cap,b.sz*(1+b.gr));nc.maxSize=Math.max(nc.maxSize,b.sz)}}
  if(b.pad)for(const q of B.us){if(q.dead||q.owner||b.pads.has(q)||Math.abs(q.x-b.x)>40)continue;b.pads.add(q);q.pad=(q.pad||0)+q.max*.04;q.padT=B.t+8;nc.pads++}
  if(b.x<=EB+50&&!b.baseHit){b.baseHit=1;hitBase(B.eb,b.mult*b.atk*b.sz*(b.great?1:.5),0);if(!b.keep){b.dead=1;nc.ends++}}
  if(b.age>b.life||b.x<EB-60){b.dead=1;nc.ends++}}
 B.nepb=B.nepb.filter(b=>!b.dead)}
function padHW(q){const h=q.def.hb||54;return h>150?70:h>80?45:24}
function nepDraw(c,X,Y,sc){const tt=B.t;
 for(const q of B.us)if(q.pad>0&&!q.dead){c.save();c.translate(X(q.x),Y(GY+q.y*.6));c.scale(sc,sc);MY.pad(c,tt,padHW(q),q.def.hb||54,Math.min(1,(q.padT-tt)/1.5),0);c.restore()}
 for(const q of B.us)if(q.pbT&&tt-q.pbT<.7&&!q.dead){c.save();c.translate(X(q.x),Y(GY+q.y*.6));c.scale(sc,sc);MY.padBurst(c,tt-q.pbT,padHW(q));c.restore()}
 if(!B.nepb)return;for(const b of B.nepb){const sz=b.sz*b.vis,R=MY.ballR(sz);c.save();c.translate(X(b.x),Y(GY));c.scale(-sc,sc);c.translate(0,-R);MY.ball(c,sz,(b.rd||0)/R,tt,{great:b.great?1:0});c.restore()}}
function seqFall(o){if(o.fallen)return;o.fallen=1;const pot=o.def.pot||0,form=o.def.form||'normal',fc=fallC();fc.falls++;
 const L=pot>=7?560:420+(pot>=1?60:0),x1=o.x,x0=Math.max(EB+20,o.x-L),pct=pot>=7?.55:pot>=4?.52:.45;
 let n=0;for(const h of B.them){if(h.dead||h.husk||h.x>x1||h.x<x0)continue;const d=hmx(h)*(h.def.final?.025:h.def.boss?.05:pct);hit(h,d,null,{noKb:1,noShield:1,quiet:1});fc.crushed++;fc.dmg+=d;if(!h.def.boss&&!h.def.final)h.stun=Math.max(h.stun||0,1)}
 (B.falls||(B.falls=[])).push({x:x1,key:o.k,L:x1-x0,t:B.t});(B.dust||(B.dust=[])).push({x:x1,L:x1-x0,t:B.t});(B.logs||(B.logs=[])).push({x1,x0,t:B.t,life:pot>=6?55:form==='fruiting'?30:40,form,atk:o.atk,thorn:form==='flowering'?20:0});B.shake=Math.max(B.shake||0,.5);float(o.x,GY-200,'TIMBER!','#c8a060');{const w=pot>=7?150:80,w0=B.water;B.water=Math.min(maxW(),B.water+w);fc.water=(fc.water||0)+B.water-w0}
 const ns=pot>=7?8:form==='fruiting'?6:form==='flowering'?4:5,np=(pot>=7?.4:form==='fruiting'?.15:pot>=5?.4:.3)*1,ln=(pot>=2?30:25)+(pot>=7?10:0),n2=ns+(pot>=3&&pot<7?1:0)+(pot>=6&&pot<7?1:0);
 const cnt=pot>=7?8:n2;for(let i=0;i<cnt;i++){const q=mk(P['sequoiaSap'+(form==='flowering'?'B':form==='fruiting'?'F':'')],'sequoiaSap'+(form==='flowering'?'B':form==='fruiting'?'F':''),0,x1-(x1-x0)*(i+.5)/cnt);q.max=Math.round(o.max*np);q.hp=q.max;q.atk=Math.round(o.atk*np);q.owner=o;q.born=B.t+(pot>=7?i*.75:0);q.life=pot>=7?40:ln;q.seqS=1;q.seqH=form==='fruiting';q.y=0;q.thorn=form==='flowering';if(pot>=7&&i>0){q.hide=1;q.spawnAt=B.t+i*.75;B.seqPend=(B.seqPend||[]);B.seqPend.push(q)}else B.us.push(q);fc.saplings++}
 if(pot>=7&&!o.nRise)(B.seqRise||(B.seqRise=[])).push({t:B.t+30,x:o.x,k:o.k})}
function fallTick(dt){if(B.seqPend){for(const q of B.seqPend)if(B.t>=q.spawnAt){q.hide=0;q.born=B.t;B.us.push(q);q.done=1}B.seqPend=B.seqPend.filter(q=>!q.done)}
 for(const q of B.us){if(!q.seqS||q.dead)continue;if(B.t-q.born>q.life){q.hp=0;q.dead=1;q.kb=.3;continue}
  if(q.seqH){q.hT=(q.hT||0)+dt;if(q.hT>=1){q.hT=0;for(const p2 of B.us)if(!p2.dead&&!p2.seqS&&Math.abs(p2.x-q.x)<120)healFx(p2,p2.max*.015)}}}
 if(B.logs){for(const lg of B.logs){if(lg.thorn&&B.t-lg.t<20){lg.tT=(lg.tT||0)+dt;if(lg.tT>=.5){lg.tT=0;for(const h of B.them)if(!h.dead&&!h.husk&&h.x>=lg.x0&&h.x<=lg.x1)hit(h,6*lg.atk*.5,null,{noKb:1,noShield:1,quiet:1})}}}B.logs=B.logs.filter(l=>B.t-l.t<l.life)}if(B.falls)B.falls=B.falls.filter(f=>B.t-f.t<1);if(B.dust)B.dust=B.dust.filter(d=>B.t-d.t<2)
 if(B.seqRise){for(const r of B.seqRise)if(B.t>=r.t&&!r.done&&!B.over){r.done=1;const d=B.defs[r.k];if(d){const q=mk(d,r.k,0,Math.max(EB+40,Math.min(PB-40,r.x)));q.fallen=1;q.max=d.hp;q.hp=Math.round(q.max*.5);q.guard=25;q.nRise=1;B.us.push(q);fallC().rises++;float(q.x,GY-200,'It rises from the stump!','#3f9a3f')}}B.seqRise=B.seqRise.filter(r=>!r.done)}}
function logDraw(c,X,Y,sc){const tt=B.t;
 if(B.falls)for(const f of B.falls){const k=(tt-f.t)/.8;if(k>=1)continue;c.save();c.translate(X(f.x),Y(GY));c.scale(-sc,sc);SEQ.fall(c,tt,f.key==='sequoiaB'?1:f.key==='sequoiaF'?2:0,k,{grow:1});c.restore()}
 if(B.dust)for(const d of B.dust){const age=tt-d.t-.8;if(age<0||age>1.1)continue;c.save();c.translate(X(d.x),Y(GY));c.scale(-sc,sc);MY.dust(c,age,d.L);c.restore()}
 if(B.logs)for(const lg of B.logs){const age=tt-lg.t;if(age<.8)continue;c.save();c.translate(X(lg.x1),Y(GY));c.scale(-sc,sc);SEQ.log(c,tt,lg.x1-lg.x0,lg.form==='flowering'?1:lg.form==='fruiting'?2:0,Math.max(0,1-(lg.life-age)/3));c.restore()}}
/* Rootbound art: game-ready Tidewalker (World 13 secret) and Hollow Redwood (World 14 secret). Artist, 2026-12-23.
   Looks are the approved twA3 (Drowned Lantern) and hrA3 (Split Night with embers). Private build only, nothing pushed.
   Still parts are baked once (TWK.bake / HRK.bake, call once at start, about 20 ms); only what moves is drawn per frame.
   Units: feet at 0,0 on the ground, y up is negative, facing +x. Tidewalker about 330 tall, Hollow Redwood about 330 tall (hb 330).
   TWK.draw(c,t,o)  o = { walk: phase 0..1 | omitted, atk: 0..1 | omitted, p: potential 0..7 (3+ aura, 7 halo), surge }
   HRK.draw(c,t,o)  same options. atk 0..1 over the attack: wind up, one spear leaves the split at atk .38.
   Both: portrait(c,w,h,t,sil)  sil=true gives the dark "???" silhouette. pageArt(c,w,h,t) for the plant's page.
   TWK.wave(c,t,big,age) wave rolling toward +x (origin = its back edge on the ground), TWK.band(c,t,len,pulse,kind) water sheet along the ground.
   HRK.spear(c,t,x,y)   burning spear in flight toward +x, from the Redwood's split to the human (x,y = its centre, the tip is 90 ahead of it); HRK.hit(c,age) 0..0.6 s burning-spear hit; HRK.splinter(c,t,x,y,ang) ember splinter: ang is the direction it travels (0 = toward +x, the humans), its trail streams behind it. It starts at the PLANT that was hit and ends at the HUMAN who hit it, never at the Redwood;
   HRK.flare(c,age) volley flare at the split (0..0.3 s); HRK.burn(c,t,w,h) flames on a human (uses FIRE if loaded).
   No text, no faces, no shadowBlur. Paper cut-out. */
const SG=(()=>{
const PI=Math.PI,TAU=PI*2;
const H=x=>{const v=Math.sin(x*12.9898+3.3)*43758.5453;return v-Math.floor(v)};
const hx2=n=>Math.max(0,Math.min(255,Math.round(n))).toString(16).padStart(2,'0');
function mix(a,b,f){const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),m=s=>Math.round(((A>>s)&255)*(1-f)+((B>>s)&255)*f);return'#'+hx2(m(16))+hx2(m(8))+hx2(m(0))}
const lite=(c,f)=>mix(c,'#ffffff',f);
function ell(c,x,y,rx,ry,f,rot=0){c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),rot,0,TAU);c.fillStyle=f;c.fill()}
function poly(c,p,f){c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);c.closePath();c.fillStyle=f;c.fill()}
function line(c,x0,y0,x1,y1,w,col){c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.stroke()}
function leaf(c,x,y,len,wid,ang,f){c.save();c.translate(x,y);c.rotate(ang);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.5,-wid,len,0);c.quadraticCurveTo(len*.5,wid,0,0);c.fillStyle=f;c.fill();c.beginPath();c.moveTo(len*.1,0);c.lineTo(len*.85,0);c.lineWidth=.8;c.strokeStyle='rgba(255,255,255,.28)';c.stroke();c.restore()}
function glow(c,x,y,r,rgb,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgb+a+')');g.addColorStop(1,rgb+'0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function spark(c,x,y,r,col,a=1){c.save();c.globalAlpha=a;c.translate(x,y);c.beginPath();c.moveTo(0,-r);c.quadraticCurveTo(r*.12,-r*.12,r,0);c.quadraticCurveTo(r*.12,r*.12,0,r);c.quadraticCurveTo(-r*.12,r*.12,-r,0);c.quadraticCurveTo(-r*.12,-r*.12,0,-r);c.fillStyle=col;c.fill();c.restore()}
function hexA(h){const A=parseInt(h.slice(1),16);return'rgba('+((A>>16)&255)+','+((A>>8)&255)+','+(A&255)+','}
function taper(c,p0,p1,p2,w0,w1,fill,grain){const N=12,L=[],R=[];for(let i=0;i<=N;i++){const s=i/N,u=1-s,x=u*u*p0[0]+2*u*s*p1[0]+s*s*p2[0],y=u*u*p0[1]+2*u*s*p1[1]+s*s*p2[1],dx=2*u*(p1[0]-p0[0])+2*s*(p2[0]-p1[0]),dy=2*u*(p1[1]-p0[1])+2*s*(p2[1]-p1[1]),d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,w=(w0+(w1-w0)*s)/2;L.push([x+nx*w,y+ny*w]);R.push([x-nx*w,y-ny*w])}
 poly(c,L.concat(R.reverse()),fill);if(grain){c.beginPath();for(let i=1;i<N;i++){const a=L[i],b=R[N-i];const x=a[0]*.65+b[0]*.35,y=a[1]*.65+b[1]*.35;i==1?c.moveTo(x,y):c.lineTo(x,y)}c.lineWidth=1;c.strokeStyle=grain;c.stroke()}}
const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const mk=(w,h,S)=>{const cv=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(Math.ceil(w*S),Math.ceil(h*S)):Object.assign(document.createElement('canvas'),{width:Math.ceil(w*S),height:Math.ceil(h*S)});return cv};
/* bake: draw fn into an offscreen canvas with the origin at (ox,oy) units */
function bake(fn,w,h,ox,oy,S){const cv=mk(w,h,S),c=cv.getContext('2d');c.scale(S,S);c.translate(ox,oy);fn(c);return{cv,ox,oy,w,h}}
const put=(c,b)=>c.drawImage(b.cv,-b.ox,-b.oy,b.w,b.h);
const S_DEF=2;

