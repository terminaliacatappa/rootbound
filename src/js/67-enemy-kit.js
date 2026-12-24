/*§§ =========================================================================
   67. Art: enemy kit and World 15 enemies    (src/js/67-enemy-kit.js)
   EK = the shared kit for the Worlds 15 to 20 enemy art (person with
   state poses, hats, effects), then the World 15 enemies (E15).
   ========================================================================= §§*/
/* Shared kit for the Worlds 16-20 enemy art (Artist, 2026-12-24): generic person with state poses, hats, effects helpers.
   EK.person(c,t,w,o,sp)  sp={body,trim,pants,shoe,skin,hat:[kind,col,col2],bulk,scale,prop:(c,P)=>{},die:(c,t,k,sp)=>{}}  o={s,k}
   P passed to prop = {s,k,t,ang,raise}; the prop is drawn in the hand's coordinates (hand at 0,0, +x along the arm, ang already applied). */
const EK=(()=>{const PI=Math.PI,TAU=PI*2;
const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const H=x=>{const v=Math.sin(x*12.9898+3.3)*43758.5453;return v-Math.floor(v)};
const poly=(c,p,col)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=col;c.fill()};
const puffs=(c,x,y,k,n=8,sp=24,col='#f4f8ff')=>{for(let i=0;i<n;i++){const a=cl(k),dx=(H(i)-.3)*sp*a*1.6,dy=-(4+H(i+3)*14)*Math.sin(a*PI*.9),r=3+H(i+5)*4*(1-a*.5);c.globalAlpha=(1-a)*.9;ell(c,x+dx,y+dy,r,r*.8,col)}c.globalAlpha=1};
const hat=(c,h,b,hy)=>{if(!h)return;const [k,col,col2]=h,top=hy-4;
 if(k==='hard'||k==='miner'){c.beginPath();c.ellipse(0,top,10.6,7.2,0,PI,TAU);c.fillStyle=col;c.fill();rr(c,-11,top-1,22,3,1.4,col2)}
 else if(k==='cap'){c.beginPath();c.ellipse(0,top,10,6.4,0,PI,TAU);c.fillStyle=col;c.fill();rr(c,0,top-1,13,3,1.4,col2)}
 else if(k==='beanie'){c.beginPath();c.ellipse(0,top+1,9.6,8,0,PI,TAU);c.fillStyle=col;c.fill();rr(c,-10,top,20,3.4,1.4,col2);ell(c,0,top-8,2.4,2.4,col2)}
 else if(k==='sun'){c.beginPath();c.ellipse(0,top+3,15,3.8,0,0,TAU);c.fillStyle=col;c.fill();rr(c,-7,top-7,14,10,4,col);rr(c,-7,top-1,14,2.6,1,col2)}
 else if(k==='cowboy'){c.beginPath();c.ellipse(0,top+3,15,3.4,0,0,TAU);c.fillStyle=col;c.fill();rr(c,-6.4,top-8,12.8,11,4,col);rr(c,-6.4,top-1,12.8,2.4,1,col2)}
 else if(k==='helmet'){c.beginPath();c.ellipse(0,top+1,10.6,8.6,0,PI,TAU);c.fillStyle=col;c.fill();rr(c,-10.6,top,21,5,2,col);rr(c,2,top+1,9,3.6,1.6,col2)}
 else if(k==='captain'){c.beginPath();c.ellipse(0,top+1,11,5,0,PI,TAU);c.fillStyle=col;c.fill();rr(c,-11,top,22,3.4,1,col2);ell(c,0,top-1,2,2,'#e8c040')}
 else if(k==='fedora'){c.beginPath();c.ellipse(0,top+3,13,3.2,0,0,TAU);c.fillStyle=col;c.fill();rr(c,-7,top-7,14,10,3,col);rr(c,-7,top-1,14,2.6,1,col2)}
 else if(k==='top'){c.beginPath();c.ellipse(0,top+3,12,3,0,0,TAU);c.fillStyle=col;c.fill();rr(c,-7,top-14,14,17,2,col);rr(c,-7,top-2,14,3,1,col2)}
 else if(k==='visor'){rr(c,-9,top-1,18,2.6,1,col);rr(c,0,top-1,13,3,1.4,col2)}};
function defPose(s,k,t,w){const u=sm(k);
 if(s==='wind')return{lean:-.1*u,hx:8,hy:-22-u*18,ang:-.4-u*1.3};
 if(s==='attack')return{lean:.14*u,hx:8+u*10,hy:-40+u*24,ang:-1.7+u*2.5};
 if(s==='impact')return{lean:.1,hx:17,hy:-15,ang:.8};
 if(s==='hit')return{rot:-.22*Math.sin(k*PI),hx:9,hy:-22};
 if(s==='quake')return quake(k);
 return{hx:9,hy:-22+Math.sin(t*(w?8:3))*1.5}}
function quake(k){/* raise (k<.5) then slam (k>=.5): hop with arms overhead, land crouched with fists down */
 if(k<.5){const u=sm(k/.5);return{lean:-.2*u,y:-16*Math.sin(u*PI*.5),hx:lp2(8,6,u),hy:lp2(-22,-66,u),h2x:-4,h2y:lp2(-24,-64,u),ang:-1.4*u,spread:3*u}}
 const u=sm((k-.5)/.12);return{lean:.3*u+(1-u)*-.2,y:-16*(1-u),drop:9*u,spread:8*u,hx:lp2(6,24,u),hy:lp2(-66,-14,u),h2x:lp2(-4,12,u),h2y:lp2(-64,-14,u),ang:1.2*u-1.4*(1-u)}}
const lp2=(a,b,u)=>a+(b-a)*u;
function defDie(k){const u=sm(Math.min(1,k*2));return{rot:-1.5*u,x:-u*22,hx:6,hy:-12,h2x:-8,h2y:-14,ang:.6}}
/* pose fields: lean,hx,hy (front hand),h2x,h2y (rear hand, optional),ang (prop angle),drop (crouch),spread (legs),x,y,rot,rest,htilt,hdy,run (legs animate) */
function person(c,t,w,o,sp){const s=o.s||'move',k=cl(o.k||0),b=sp.bulk||1;
 const p=Object.assign({lean:0,hx:9,hy:-22,h2x:null,h2y:0,ang:0,drop:0,spread:0,x:0,y:0,rot:0,rest:true,htilt:0,hdy:0,run:!!w,prop:true},s==='die'?(sp.diePose?sp.diePose(k,t):defDie(k)):(s==='quake'&&!sp.quakePose?quake(k):sp.pose?sp.pose(s,k,t,w):defPose(s,k,t,w)));
 c.save();c.scale(sp.scale||1,sp.scale||1);
 if(s==='die'&&sp.dieBack)sp.dieBack(c,t,k);
 const sh=s==='hit'?Math.sin(k*PI):0;
 c.translate(p.x,p.y-26+(p.rest&&p.rot?18*Math.min(1,Math.abs(Math.sin(p.rot))):0));c.rotate(p.rot);c.translate(0,26);
 const bw=16*b,bh=22+(b>1?5:0),by=-34-(b>1?4:0),hd=-43-(b>1?4:0),dr=p.drop;
 c.save();c.translate(0,-12);c.rotate(p.lean);c.translate(0,12);
 legs(c,t*.9,p.run?1:0,sp.pants,-4*b-p.spread,4*b+p.spread,11-dr,sp.shoe||'#2a2a2a');
 c.translate(0,dr);
 if(p.h2x!=null)arm(c,-3,by+5,p.h2x,p.h2y,sp.body,sp.skin);else arm(c,-3,by+5,-9-Math.sin(t*(p.run?8:3))*2,by+14,sp.body,sp.skin);
 if(sp.back){c.save();c.translate(-bw/2,by+4);sp.back(c,{s,k,t,w});c.restore()}
 rr(c,-bw/2,by,bw,bh,5,sp.body);rr(c,-bw/2,by,bw,4,2,sp.trim||sp.body);rr(c,-bw/2,by+9,bw,2.4,0,sp.trim||sp.body);
 c.save();c.translate(0,by);c.rotate(p.htilt);c.translate(0,-by);
 ell(c,0,hd+p.hdy,9*(b>1?1.04:1),9*(b>1?1.04:1),sp.skin);hat(c,s==='die'&&sp.dieNoHat?null:sp.hat,b,hd+p.hdy);
 if(sp.skin==='#1a1a2a')ell(c,3,hd+p.hdy,3,2,'#2ad0e8');else{eyes(c,3,hd+p.hdy+1,1.9,5.4,s==='hit'||s==='die'?'':'mad');mouth(c,4,hd+p.hdy+6.4,3,s==='attack'||s==='wind'||s==='hit')}
 c.restore();
 arm(c,3,by+5,p.hx,p.hy-dr*0,sp.body,sp.skin);
 if(sp.prop&&p.prop){c.save();c.translate(p.hx,p.hy);c.rotate(p.ang);sp.prop(c,{s,k,t,ang:p.ang,w,hx:p.hx,hy:p.hy});c.restore()}
 c.restore();c.restore();
 if(s==='die'&&sp.dieFront){c.save();c.scale(sp.scale||1,sp.scale||1);sp.dieFront(c,t,k);c.restore()}}
function arm(c,x0,y0,x1,y1,col,skin){c.lineCap='round';c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();ell(c,x1,y1,2.2,2.2,skin)}
const ring=(c,r,k,col='rgba(240,60,40,')=>{const a=sm(k);c.save();c.globalAlpha=.3+.5*a;c.beginPath();c.ellipse(0,0,r,r*.18,0,0,TAU);c.lineWidth=4;c.strokeStyle=col+'1)';c.stroke();c.beginPath();c.ellipse(0,0,r*a,r*.18*a,0,0,TAU);c.fillStyle=col+'.22)';c.fill();c.restore()};
const line=(c,x0,x1,k,col='rgba(240,60,40,')=>{const a=sm(k);c.save();c.globalAlpha=.25+.35*a;c.fillStyle=col+'1)';c.fillRect(x0,-4,(x1-x0)*a,5);c.restore();for(let x=x0;x<x0+(x1-x0)*a;x+=26)poly(c,[[x,-9],[x+10,-4],[x,1]],col+'.9)')};
/* shared quake effects: shock(c,age 0..1,R 120|200|260) ring with dust; cracks(c,age) small crack marker on a plant that took the extra hit; quakeTelegraph = ring(c,R,k) */
const shock=(c,age,R=200)=>{const a=cl(age);if(a>=1)return;const e=1-(1-a)*(1-a);c.save();c.globalAlpha=(1-a)*.85;c.beginPath();c.ellipse(0,-2,R*e,R*e*.17,0,0,TAU);c.lineWidth=7*(1-a)+2;c.strokeStyle='#e8dcc0';c.stroke();c.beginPath();c.ellipse(0,-2,R*e*.92,R*e*.92*.17,0,0,TAU);c.lineWidth=3;c.strokeStyle='#9a8a6a';c.stroke();c.restore();for(let i=0;i<14;i++){const an=H(i)*TAU,r=R*e*(.9+H(i+3)*.1);c.globalAlpha=(1-a)*.7;ell(c,Math.cos(an)*r,-2+Math.sin(an)*r*.17-6*a*(1+H(i)),5+H(i+1)*5*a,4+H(i+2)*3*a,'#d8ccb0')}c.globalAlpha=1};
const cracks=(c,age)=>{const a=cl(age);c.save();c.globalAlpha=1-a*.5;c.strokeStyle='#2a1a10';c.lineWidth=2;for(let i=0;i<5;i++){const an=-PI*(.1+.8*i/4);let x=0,y=0;c.beginPath();c.moveTo(0,-2);for(let j=1;j<4;j++){x+=Math.cos(an+(H(i+j)-.5)*.8)*7*Math.min(1,a*3);y+=Math.sin(an+(H(i+j)-.5)*.8)*5*Math.min(1,a*3);c.lineTo(x,y-2)}c.stroke()}c.restore()};
const poise=(c,t)=>{c.save();c.globalAlpha=.8;c.beginPath();c.ellipse(0,-34,26,40,0,0,TAU);c.lineWidth=3;c.strokeStyle='#aab2bc';c.setLineDash([8,5]);c.lineDashOffset=-t*20;c.stroke();c.setLineDash([]);c.restore()};
const shadow=(c,k,r=70)=>{const a=sm(k);c.save();c.globalAlpha=.25+.3*a;ell(c,0,0,r*a+8,r*.2*a+3,'#1a1a2a');c.restore()};
const wheel=(c,x,y,r,t,col='#1c1c1e')=>{ell(c,x,y,r,r,col);ell(c,x,y,r*.5,r*.5,'#8a8f98');c.strokeStyle='#d8dce2';c.lineWidth=1;c.beginPath();c.moveTo(x+Math.cos(t*10)*r*.45,y+Math.sin(t*10)*r*.45);c.lineTo(x-Math.cos(t*10)*r*.45,y-Math.sin(t*10)*r*.45);c.stroke()};
return{PI,TAU,sm,cl,H,poly,puffs,hat,person,defPose,defDie,arm,ring,line,poise,shadow,wheel,shock,cracks,quake}})();
/* World 15 (High Alpine) signature enemies, mini boss and final boss. Artist, 2026-12-24. Private build, nothing pushed.
   Uses the game's own helpers rr, ell, legs, eyes, mouth (as art/humans.js). Faces +x like DRAW[k]; the engine flips. Feet at 0,0.
   E15.<key>(c,t,w,a,o)  o={s:'move'|'wind'|'attack'|'impact'|'hit'|'die', k:0..1 progress of that state}
   Effects: E15.ring / E15.line / E15.poise / E15.ramp / E15.puff / E15.whistle / E15.crack / E15.erupt / E15.snowWave / E15.chairlift / E15.shadow / E15.avalanche */
const E15=(()=>{const PI=Math.PI,TAU=PI*2;
const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const H=x=>{const v=Math.sin(x*12.9898+3.3)*43758.5453;return v-Math.floor(v)};
const SNOW='#f4f8ff',SNOW2='#cfdcec',SNOW3='#aebfd6';
function board(c,x,y,rot,col,col2){c.save();c.translate(x,y);c.rotate(rot);rr(c,-19,-2,38,4.6,2.3,col);rr(c,-19,-2,38,1.8,.9,col2);c.restore()}
function arm(c,x0,y0,x1,y1,col,skin){c.lineCap='round';c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();ell(c,x1,y1,2.2,2.2,skin)}
function puffs(c,x,y,k,n=8,sp=24,col=SNOW){for(let i=0;i<n;i++){const a=cl(k),dx=(H(i)-.3)*sp*a*1.6,dy=-(4+H(i+3)*14)*Math.sin(a*PI*.9),r=3+H(i+5)*4*(1-a*.5);c.globalAlpha=(1-a)*.9;ell(c,x+dx,y+dy,r,r*.8,col)}c.globalAlpha=1}
const G={};
/* 1. Snowboarder (s6, fast) */
G.snowboarder=(c,t,w,a,o={})=>{const s=o.s||'move',k=cl(o.k||0),J='#e8402a',J2='#a82a1a',P='#2a3a5a',SK='#e0a67c',HC='#2a6ad8';c.save();
 const body=(cr,tuck,lean)=>{c.save();c.translate(0,0);c.scale(1,1-cr*.28);c.rotate(lean);
  rr(c,-7,-27,14,17,5,J);rr(c,-7,-14,14,5,2,P);rr(c,-6.4,-11,5.4,10,2,P);rr(c,.6,-11,5.4,10,2,P);
  ell(c,1,-34,7.6,8,SK);c.beginPath();c.ellipse(0,-36.5,8.4,6.4,0,PI,TAU);c.fillStyle=HC;c.fill();rr(c,-8,-37,16,2.4,1,'#ffd21f');
  c.fillStyle='#7ac8e8';c.fillRect(2,-37.6,7,4.2);c.strokeStyle='#2a3a5a';c.lineWidth=.8;c.strokeRect(2,-37.6,7,4.2);mouth(c,5,-30.6,2.6,s==='hit');
  ell(c,-8,-30,2.6,2.6,'#ff7a1a');c.restore()};
 if(s==='die'){const sl=sm(k*1.2),ang=-PI/2*sm(k*2.2);c.translate(sl*34,0);board(c,-34+sl*0,-8,-1.2,'#2a6ad8','#7ac8e8');c.save();c.translate(0,-4*sm(k*3));c.rotate(ang);c.translate(0,0);body(.2,0,0);arm(c,-2,-22,-12,-26,J2,SK);arm(c,2,-22,10,-30,J2,SK);c.restore();
  const bk=sm(k*1.6);c.beginPath();c.moveTo(-26+sl*34,2);c.quadraticCurveTo(-10+sl*34,-34*bk,24+sl*34,-22*bk);c.quadraticCurveTo(46+sl*34,-10*bk,52+sl*34,2);c.closePath();c.fillStyle=SNOW;c.fill();ell(c,sl*34+6,-8*bk,16*bk,8*bk,SNOW2);puffs(c,sl*34+6,-6,k,10,60);c.restore();return}
 if(s==='hit'){const rot=k*TAU*.75,up=Math.sin(k*PI)*14;c.translate(0,-up-14);c.rotate(rot);c.translate(0,14);body(.2,0,0);arm(c,-2,-22,-9,-14,J2,SK);arm(c,2,-22,9,-16,J2,SK);c.restore();board(c,-26-k*30,-6-Math.sin(k*PI)*26,k*6,'#2a6ad8','#7ac8e8');return}
 if(s==='wind'){const cr=sm(k),sw=Math.sin(t*14)*.6;board(c,0,-2.5,-.05,'#2a6ad8','#7ac8e8');c.translate(0,0);body(cr*.9,0,.12+cr*.1);arm(c,-3,-20,-13-cr*4,-12+sw,J2,SK);arm(c,3,-20,-8-cr*3,-13,J2,SK);c.restore();return}
 if(s==='attack'){const u=k,rot=(u-.5)*.7,lift=-Math.sin(u*PI)*8;c.translate(0,lift);c.rotate(rot*-.8);c.scale(1,1);c.save();c.translate(0,-18);c.scale(.8,.72);c.translate(0,18);body(.6,1,0);arm(c,-2,-20,2,-12,J2,SK);arm(c,2,-20,8,-10,J2,SK);c.restore();board(c,4,-8+lift*0,.4+rot*.3,'#2a6ad8','#7ac8e8');
  for(let i=0;i<6;i++){const sp=(t*3+i/6)%1;ell(c,-22-sp*26,-14-H(i)*18,1.8,1.8,'rgba(244,248,255,'+(.8*(1-sp))+')')}c.restore();return}
 if(s==='impact'){const sq=1-.3*Math.sin(k*PI);c.save();c.scale(1.1,sq);board(c,0,-2.5,0,'#2a6ad8','#7ac8e8');body(.5*(1-k),0,.1);c.restore();puffs(c,-8,-2,k,12,50);c.restore();return}
 const bob=Math.sin(t*(w?16:6))*.8;c.translate(0,bob);board(c,0,-2.5,-.1,'#2a6ad8','#7ac8e8');body(.35,0,.22);arm(c,-3,-21,-14,-18+Math.sin(t*8)*2,J2,SK);arm(c,3,-21,11,-23-Math.sin(t*8)*2,J2,SK);
 for(let i=0;i<4;i++){const sp=(t*3+i/4)%1;ell(c,-20-sp*20,-2-H(i)*3,1.6,1.6,'rgba(244,248,255,'+(.7*(1-sp))+')')}c.restore()};
/* ramp: a snow mound at the front row; k 0..1 grows in, origin = base centre */
G.ramp=(c,k=1)=>{const g=sm(k);c.beginPath();c.moveTo(-40,2);c.quadraticCurveTo(-10,-2*g,34,-26*g);c.lineTo(44,-26*g);c.lineTo(44,2);c.closePath();c.fillStyle=SNOW;c.fill();c.beginPath();c.moveTo(-40,2);c.quadraticCurveTo(-10,-2*g,34,-26*g);c.lineTo(36,-22*g);c.quadraticCurveTo(-4,2,-40,2);c.fillStyle=SNOW2;c.fill();for(let i=0;i<5;i++)ell(c,-30+i*16,-1,2.4,1.4,SNOW3)};
G.puff=(c,k)=>puffs(c,0,-2,k,12,56);
/* 2. Ski Instructor (s3, ranged): whistle */
G.instructor=(c,t,w,a,o={})=>{const s=o.s||'move',k=cl(o.k||0),J='#d8282a',P='#2a2a3a',SK='#e8b890';c.save();
 if(s==='die'){const tip=sm(k*1.4),sl=sm(k)*30;c.translate(sl,0);c.save();c.rotate(-.7*tip);c.translate(-sl*.2,0);G._inst(c,t,0,J,P,SK,0,0);c.restore();puffs(c,0,-2,k,8,40);c.restore();return}
 const wh=s==='wind'?sm(k):s==='attack'?1:0,rec=s==='hit'?Math.sin(k*PI)*.22:0;c.translate(-rec*10,0);c.rotate(-rec);G._inst(c,t,w,J,P,SK,wh,s==='attack'?k:0);c.restore()};
G._inst=(c,t,w,J,P,SK,wh,pulse)=>{const gl=Math.sin(t*(w?10:3))*1.4;rr(c,-20,-3,40,3,1.4,'#e8c030');ell(c,18,-2,3,1.6,'#e8c030');
 rr(c,-6,-14,5,12,2,P);rr(c,1,-14,5,12,2,P);rr(c,-8,-34,16,22,6,J);rr(c,-8,-24,16,3,0,'#fff6f6');
 ell(c,1,-41,8,8.6,SK);c.beginPath();c.ellipse(0,-44,8.6,6,0,PI,TAU);c.fillStyle='#ffd21f';c.fill();rr(c,-9,-45,18,2.6,1,'#d8282a');ell(c,7,-41.5,3.6,2.4,'#7ac8e8');
 eyes(c,3,-41,2,5,'mad');
 if(wh){const lift=wh;ell(c,6,-36,3+lift*2.4,2.6+lift*2.2,'#e8a888');arm(c,3,-28,9,-34*lift-4*(1-lift),J,SK);ell(c,8,-35,1.6,2.2,'#d8d8d8')}else{mouth(c,5,-36,3,false);arm(c,3,-28,10,-20+gl,J,SK)}
 c.strokeStyle='#7a7f86';c.lineWidth=1.6;c.beginPath();c.moveTo(-6,-28);c.lineTo(-14,-2+gl);c.stroke();arm(c,-4,-28,-9,-22,J,SK)};
G.whistle=(c,t,k)=>{for(let i=0;i<3;i++){const a=cl(k*1.2-i*.15);if(a<=0||a>=1)continue;c.save();c.globalAlpha=(1-a)*.7;c.beginPath();c.ellipse(0,-3,30+a*220,5+a*26,0,0,TAU);c.lineWidth=5-i;c.strokeStyle=i%2?'#fff6c0':'#ffd21f';c.stroke();c.restore()}};
/* 3. Jackhammer Crew (s4, big) */
G.jackhammer=(c,t,w,a,o={})=>{const s=o.s||'move',k=cl(o.k||0),V='#ff8a1f',P='#3a4a6a',SK='#c98a5c';c.save();c.scale(1.18,1.18);
 const worker=(up,tilt,shake)=>{c.save();c.translate(Math.sin(t*60)*shake,Math.cos(t*55)*shake*.6);c.rotate(tilt);legs(c,t,w,P,-5,5,12,'#3a2a1a');rr(c,-9,-35,18,23,5,V);rr(c,-9,-27,18,3,0,'#e8f06a');rr(c,-9,-21,18,3,0,'#e8f06a');
  ell(c,0,-43,9,9.4,SK);c.beginPath();c.ellipse(0,-47,10,7,0,PI,TAU);c.fillStyle='#ffd21f';c.fill();rr(c,-11,-47,22,3,1.4,'#e8b800');rr(c,-12,-44,4,8,2,'#2a2a2a');eyes(c,3,-43,2,5,'mad');mouth(c,4,-37.5,3,s==='attack'||s==='impact');
  c.restore()};
 const hammer=(ux,uy,len,col)=>{c.save();c.translate(ux,uy);rr(c,-4,0,8,10,2,'#5a5f66');rr(c,-2.4,9,4.8,len,1.6,'#9aa0a8');poly(c,[[-3,len+9],[3,len+9],[0,len+22]],'#6a6f76');c.restore()};
 const hands=(hx,hy)=>{c.strokeStyle=V;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(3,-30);c.lineTo(hx,hy);c.stroke();ell(c,hx,hy,2.4,2.4,SK)};
 function poly(c2,p,col){c2.beginPath();p.forEach((q,i)=>i?c2.lineTo(q[0],q[1]):c2.moveTo(q[0],q[1]));c2.closePath();c2.fillStyle=col;c2.fill()}
 if(s==='die'){const sh=1-sm(k*1.3);worker(0,sm(k*1.2)*1.4,sh*2.4);c.save();c.translate(20+k*10,-6);c.rotate(sm(k)*.8);c.translate(Math.sin(t*50)*sh*2,0);hammer(0,-50,34,0);c.restore();puffs(c,10,-2,k,8,50,'#b8b0a0');c.restore();return}
 if(s==='hit'){c.rotate(-.1*Math.sin(k*PI));worker(0,0,0);hands(10,-24);hammer(8,-24,34,0);c.restore();return}
 if(s==='wind'){const u=sm(k);worker(1,-.1*u,0);hands(8+u*2,-30-u*22);c.save();c.translate(8+u*2,-26-u*30);c.rotate(0);rr(c,-4,0,8,10,2,'#5a5f66');rr(c,-2.4,9,4.8,34,1.6,'#9aa0a8');poly(c,[[-3,43],[3,43],[0,56]],'#6a6f76');c.restore();c.restore();return}
 if(s==='attack'){const u=sm(k),y=-56+u*56;worker(1,.12*u,0);hands(10,-36+u*20);c.save();c.translate(10,y+2);rr(c,-4,0,8,10,2,'#5a5f66');rr(c,-2.4,9,4.8,34,1.6,'#9aa0a8');poly(c,[[-3,43],[3,43],[0,56]],'#6a6f76');c.restore();c.restore();return}
 if(s==='impact'){const sh=(1-k)*2.6;worker(0,.1,sh);hands(10,-20);c.save();c.translate(10,0);rr(c,-4,-52+8,8,10,2,'#5a5f66');rr(c,-2.4,-43+8,4.8,34,1.6,'#9aa0a8');poly(c,[[-3,-9+8],[3,-9+8],[0,0+8]],'#6a6f76');c.restore();puffs(c,24,-2,k,12,60,'#b8b0a0');c.restore();return}
 worker(0,0,0);hands(10,-22+Math.sin(t*(w?8:3))*1.5);hammer(8,-22,34,0);c.restore()};
/* crack zone: telegraph k 0..1 (cracks grow), r radius; erupt: age 0..0.6 */
G.crack=(c,t,k,r=100)=>{const a=sm(k);c.save();c.globalAlpha=.5+.3*a;ell(c,0,0,r*a,r*.16*a,'rgba(40,40,60,.35)');c.restore();c.lineCap='round';for(let i=0;i<9;i++){const an=i/9*TAU+H(i),L=r*a*(.5+H(i+4)*.5),x=Math.cos(an)*L,y=Math.sin(an)*L*.16;c.beginPath();c.moveTo(0,0);c.lineTo(x*.5+(H(i)-.5)*6,y*.5);c.lineTo(x,y);c.lineWidth=2.4;c.strokeStyle='#1a1c2a';c.stroke()}
 if(k>.7){c.save();c.globalAlpha=(k-.7)/.3*.5;glowRing(c,r*a,'#ffd21f');c.restore()}};
function glowRing(c,r,col){c.beginPath();c.ellipse(0,0,r,r*.16,0,0,TAU);c.lineWidth=3;c.strokeStyle=col;c.stroke()}
G.erupt=(c,age,r=100)=>{const a=cl(age/.6);if(a>=1)return;for(let i=0;i<14;i++){const x=(H(i)-.5)*r*1.6,h=(30+H(i+3)*70)*Math.sin(Math.min(1,a*1.6)*PI)*(1-a*.3);c.globalAlpha=1-a;poly2(c,[[x-6,0],[x-1,-h],[x+7,0]],i%2?'#8a8c92':'#cfdcec')}c.globalAlpha=1;puffs(c,0,-2,a,14,r*1.6,'#c8d0dc')};
function poly2(c,p,col){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=col;c.fill()}
/* 4. Resort Foreman (mini boss): alpenhorn */
G.foreman=(c,t,w,a,o={})=>{const s=o.s||'move',k=cl(o.k||0),Y='#f0b020',P='#3a3a4a',SK='#d9a27a';c.save();c.scale(1.4,1.4);
 const man=(tilt)=>{c.save();c.rotate(tilt);legs(c,t,w,P,-6,6,13,'#2a2018');rr(c,-11,-37,22,25,7,Y);rr(c,-11,-24,22,3,0,'#c8ccd2');rr(c,-11,-16,22,3,0,'#c8ccd2');
  ell(c,1,-45,9.6,10,SK);c.beginPath();c.ellipse(0,-49,10.6,7.6,0,PI,TAU);c.fillStyle='#6a4a2a';c.fill();rr(c,-11.6,-49,23,3.4,1.6,'#4a321a');rr(c,-13,-47,4,10,2,'#6a4a2a');rr(c,9,-47,4,10,2,'#6a4a2a');eyes(c,4,-45,2.2,5.4,'mad');
  c.beginPath();c.moveTo(-3,-38);c.quadraticCurveTo(3,-36,8,-39);c.lineTo(8,-37);c.quadraticCurveTo(3,-33,-3,-35);c.fillStyle='#d8d8d8';c.fill();c.restore()};
 const horn=(lift,blow)=>{c.save();c.translate(8,-30-lift*10);c.rotate(-.9*lift);rr(c,-2,-2,56,5,2.4,'#8a5a2a');c.beginPath();c.moveTo(52,-5);c.lineTo(66,-14);c.lineTo(66,18);c.lineTo(52,8);c.closePath();c.fillStyle='#b88848';c.fill();ell(c,66,2,5,16,'#5a3a1a');if(blow>0)for(let i=0;i<3;i++){c.save();c.globalAlpha=(1-blow)*.7;c.beginPath();c.ellipse(70+i*16*blow,2,6+i*8*blow,14+i*12*blow,0,-1,1);c.lineWidth=2.4;c.strokeStyle='#fff';c.stroke();c.restore()}c.restore()};
 if(s==='die'){const u=sm(k);c.translate(u*30,-u*(1-u)*160);c.rotate(-u*TAU*.6);man(0);c.save();c.translate(-8,-30);c.rotate(PI-.2);rr(c,-2,-2,56,5,2.4,'#8a5a2a');c.restore();c.restore();return}
 if(s==='hit'){const r=Math.sin(k*PI)*.2;man(-r);horn(.2,0);arm(c,3,-30,10,-34,Y,SK);c.restore();return}
 if(s==='wind'){const u=sm(k);man(-.1*u);horn(u,0);arm(c,3,-30,10,-34-u*8,Y,SK);arm(c,-4,-30,8+u*8,-36-u*6,Y,SK);c.restore();return}
 if(s==='attack'||s==='impact'){const b=s==='attack'?k:1;man(.1);horn(1,b);arm(c,3,-30,10,-42,Y,SK);arm(c,-4,-30,16,-44,Y,SK);c.restore();return}
 man(Math.sin(t*(w?7:2.5))*.03);horn(.15,0);arm(c,3,-30,10,-34,Y,SK);c.restore()};
/* a wave line telegraph / sweep: x0..x1 along the lane, k 0..1 telegraph; wave age 0..1 sweeps across */
G.line=(c,x0,x1,k,col='rgba(240,60,40,')=>{const a=sm(k);c.save();c.globalAlpha=.25+.35*a;c.fillStyle=col+'1)';c.fillRect(x0,-4,(x1-x0)*a,5);c.restore();c.fillStyle=col+'.9)';for(let x=x0;x<x1*a+x0*(1-a);x+=26)poly2(c,[[x,-9],[x+10,-4],[x,1]],col+'.9)')};
G.ring=(c,r,k,col='rgba(240,60,40,')=>{const a=sm(k);c.save();c.globalAlpha=.3+.5*a;c.beginPath();c.ellipse(0,0,r,r*.18,0,0,TAU);c.lineWidth=4;c.strokeStyle=col+'1)';c.stroke();c.beginPath();c.ellipse(0,0,r*a,r*.18*a,0,0,TAU);c.fillStyle=col+'.22)';c.fill();c.restore()};
G.poise=(c,t)=>{c.save();c.globalAlpha=.8;c.beginPath();c.ellipse(0,-34,26,40,0,0,TAU);c.lineWidth=3;c.strokeStyle='#aab2bc';c.setLineDash([8,5]);c.lineDashOffset=-t*20;c.stroke();c.setLineDash([]);c.restore()};
G.snowWave=(c,t,x0,x1,age)=>{const a=cl(age/1),fx=x0+(x1-x0)*a,len=Math.min(fx-x0,160);c.save();for(let i=0;i<16;i++){const u=i/15,x=fx-u*len,h=(18+H(i)*16)*Math.sin(Math.min(1,u*4+.2)*PI*.5)*(1-a*.3);ell(c,x,-h*.5,16,h*.7+3,i%2?SNOW:SNOW2)}puffs(c,fx,-4,a*.5,10,60);c.restore()};
/* 5. Ski Empire CEO (final boss) */
G.ceo=(c,t,w,a,o={})=>{const s=o.s||'move',k=cl(o.k||0),F='#f6f0e2',C='#1a2a4a',SK='#e8b890';c.save();c.scale(1.6,1.6);
 const man=(tilt)=>{c.save();c.rotate(tilt);legs(c,t,w,'#2a2a3a',-6,6,14,'#6a4a2a');rr(c,-12,-40,24,28,8,C);rr(c,-12,-40,24,6,4,F);rr(c,-4,-34,8,22,2,'#d8a020');
  ell(c,1,-47,9.6,10,SK);c.beginPath();c.ellipse(0,-50.6,10,6.4,0,PI,TAU);c.fillStyle='#d8d8e0';c.fill();rr(c,-11,-52,22,3,1.4,'#a8a8b4');ell(c,6,-47,5,3.4,'#e8b020');ell(c,6,-47,3.6,2.2,'#fff0a0');eyes(c,3,-46.6,2,5,'mad');mouth(c,4,-41,3,s==='attack'||s==='wind');
  rr(c,-10,-30,6,5,1,'#e8c030');c.restore()};
 if(s==='die'){const u=sm(k),x=u*70;c.translate(x,0);rr(c,-26,-4,58,6,3,'#c8ccd2');rr(c,-26,-3,58,2,1,'#e8eaee');c.save();c.translate(0,-6);c.rotate(-1.3);c.scale(.8,.8);man(0);c.restore();for(let i=0;i<7;i++)poly2(c,[[-34-i*10,-6+H(i)*4],[-24-i*10,-4],[-34-i*10,-2]],'rgba(244,248,255,'+(.8*(1-i/7))+')');c.restore();return}
 if(s==='hit'){man(-Math.sin(k*PI)*.12);arm(c,3,-32,9,-26,C,SK);c.restore();return}
 if(s==='wind'){const u=sm(k);man(-.05*u);arm(c,3,-32,12,-38-u*14,C,SK);arm(c,-4,-32,-12,-30,C,SK);rr(c,10,-41-u*14,6,9,1.4,'#8a8f98');c.restore();return}
 if(s==='attack'||s==='impact'){man(.08);arm(c,3,-32,16,-46,C,SK);arm(c,-4,-32,-12,-30,C,SK);c.restore();return}
 man(Math.sin(t*(w?6:2))*.02);arm(c,3,-32,9,-26,C,SK);rr(c,8,-29,10,8,1.6,'#6a4a2a');rr(c,11,-31,4,3,1,'#d8a020');c.restore()};
/* chairlift with 3 passengers: k 0..1 swings across; origin = ground point under the cable's centre. Telegraph with E15.shadow */
G.chairlift=(c,t,k,drop=0)=>{const x=-260+k*520,sw=Math.sin(k*PI*3)*.1,y=-150+Math.sin(k*PI)*(-20);c.save();c.beginPath();c.moveTo(-340,-214);c.quadraticCurveTo(0,-170,340,-214);c.lineWidth=2.4;c.strokeStyle='#4a4a52';c.stroke();
 c.translate(x,y);c.rotate(sw);c.strokeStyle='#4a4a52';c.lineWidth=2;c.beginPath();c.moveTo(-26,-60);c.lineTo(-26,-26);c.moveTo(26,-60);c.lineTo(26,-26);c.stroke();rr(c,-34,-28,68,5,2,'#d8282a');rr(c,-34,-44,3,18,1,'#d8282a');rr(c,-36,-60,72,4,2,'#6a6a72');
 const cols=['#e8402a','#2a6ad8','#2aa860'];for(let i=0;i<3;i++){const px=-20+i*20,dy=drop?Math.max(0,drop-i*.15)*0:0;ell(c,px,-35,5,6,'#e0a67c');rr(c,px-5,-30,10,10,3,cols[i]);rr(c,px-5,-22,10,4,1.4,'#2a2a3a');c.strokeStyle='#2a2a3a';c.lineWidth=1.6;c.beginPath();c.moveTo(px,-18);c.lineTo(px+(i%2?3:-3),-8+Math.sin(t*4+i)*1.4);c.stroke()}
 c.restore()};
G.shadow=(c,k,r=70)=>{const a=sm(k);c.save();c.globalAlpha=.25+.3*a;ell(c,0,0,r*a+8,r*.2*a+3,'#1a1a2a');c.restore()};

G.avalanche=G.snowWave;
/* v2 quake pose for the big ones: raise (k<.5, wind pose) then slam (k>=.5, attack pose) with a hop. shock/cracks need ekit.js loaded first (call E15.shock(c,age,R), E15.cracks(c,age)). */
(()=>{const sm2=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};for(const n of['snowboarder','instructor','jackhammer','foreman','ceo']){const f=G[n];if(!f)continue;G[n]=(c,t,w,a,o={})=>{if(o.s!=='quake')return f(c,t,w,a,o);const k=Math.max(0,Math.min(1,o.k||0));c.save();if(k<.5){c.translate(0,-16*Math.sin(sm2(k/.5)*Math.PI*.5));f(c,t,0,a,{s:'wind',k:sm2(k/.5)})}else{const u=sm2((k-.5)/.12);c.translate(0,-16*(1-u));f(c,t,0,a,{s:'attack',k:.4+.6*u})}c.restore()}}
G.shock=(c,age,R)=>EK.shock(c,age,R);G.cracks=(c,age)=>EK.cracks(c,age)})();
return G})();

