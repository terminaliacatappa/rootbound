/*§§ =========================================================================
   69. World 21 enemies and Worlds 16 to 21 signatures    (src/js/69-enemies16-21.js)
   E21 art (World 21 Last Shade), EWD (world lookup of enemy art), ES2
   (signature table for Worlds 16 to 21) and s2Tick/s2Draw that run them
   in battle.
   ========================================================================= §§*/
/* ---------- Worlds 16-20 enemy signatures ---------- */
/* World 21 "Last Shade" enemy concept art (PROPOSALS, not built into the game). Needs ekit.js first (art/world12-20/enemies/ekit.js).
   E21.<enemy>(c,t,w,a,{s,k}) same convention as E15..E20: feet at (0,0), facing +x. Remnants of the resistance: worn olive and rust gear,
   ketapang roots and red leaves growing through everything. */
const E21=(()=>{const {PI,TAU,sm,cl,H,poly,puffs,person,arm}=EK;const G={};
const leaf=(c,x,y,r,col='#b03a2a')=>{c.save();c.translate(x,y);c.rotate(r);c.beginPath();c.ellipse(0,0,5,2.4,0,0,TAU);c.fillStyle=col;c.fill();c.restore()};
const moss=(c,x,y,n=3)=>{for(let i=0;i<n;i++)ell(c,x+i*3.4-4,y+(i%2)*1.4,2.6,1.6,'#5a7a3a')};
/* salvage and wear drawn over the body at its rest position: bandolier, scarf, patches, pads */
const salv=(c,kind,o)=>{if(o.s==='die'||o.s==='hit')return;const sc=kind==='cutter'?1.12*1.15:1;c.save();c.scale(sc,sc);
 if(kind==='holdout'){c.strokeStyle='#3a2a1a';c.lineWidth=2.6;c.beginPath();c.moveTo(-7,-33);c.lineTo(8,-14);c.stroke();for(let i=0;i<5;i++)rr(c,-5+i*2.9,-31+i*3.7,2,3.4,.6,'#d8b040');rr(c,-8,-33,5,5,1,'#8a6a3a');rr(c,3,-22,5,5,1,'#7a8a5a');ell(c,-6,-17,2.4,2.4,'#a8a89a');rr(c,-7,-26,4,3,0,'#c8b890');rr(c,-6,-12,5,4,1,'#6a5a3a')}
 if(kind==='torch'){rr(c,-9,-34,18,4,1,'#c84a2a');ell(c,-6,-18,3,3,'#a8a89a');rr(c,2,-26,6,6,1,'#5a4a3a');c.strokeStyle='#2a2a2a';c.lineWidth=1.6;c.beginPath();c.moveTo(-8,-14);c.lineTo(8,-30);c.stroke();rr(c,-7,-13,5,5,1,'#e8a020')}
 if(kind==='cutter'){rr(c,-10,-34,20,5,2,'#5a6a3a');rr(c,-9,-24,8,8,1,'#c8b890');c.strokeStyle='#3a3a3a';c.lineWidth=2;c.strokeRect(-9,-24,8,8);rr(c,3,-30,6,9,1,'#8a8a84');rr(c,-12,-33,6,7,3,'#8a8a84')}
 if(kind==='medic'){rr(c,-8,-33,16,22,5,'#f2efe4');rr(c,-2.4,-30,4.8,15,0,'#d83030');rr(c,-7.4,-25,14.8,4.8,0,'#d83030');rr(c,-9,-34,18,3,1,'#c8c4b4');rr(c,-6,-14,12,3,0,'#c83a3a')}
 c.restore()};
/* Holdout: veteran rifleman. Ranged. Leaf-netted helmet, patched coat, long rifle with a muzzle flash. */
G.holdout=(c,t,w,a,o={})=>{const sp={body:'#6a6a4a',trim:'#4a4a34',pants:'#4a4636',skin:'#c8946a',shoe:'#2a2418',hat:['helmet','#5a6a3a','#8a4a2a'],
 pose:(s,k,t,w)=>{const u=sm(k);if(s==='wind')return{lean:-.06*u,hx:12+u*2,hy:-30-u*3,h2x:20,h2y:-27,ang:-.08*u};if(s==='attack')return{lean:-.1*u,hx:12,hy:-31,h2x:21,h2y:-28,ang:-.1,run:false};return{hx:8,hy:-22+Math.sin(t*(w?8:3))*1.2,h2x:14,h2y:-26,ang:.5}},
 prop:(c,P)=>{rr(c,-6,-2.4,36,4.6,1.6,'#3a2a1a');rr(c,10,-3.6,20,2.6,1,'#2a2a2a');rr(c,-8,-5,10,6,1,'#5a3a22');if(P.s==='attack'&&P.k<.35){const f=1-P.k/.35;ell(c,36,-1,10*f+3,5*f+2,'#ffe060');ell(c,36,-1,5*f+1,2.6*f+1,'#fff')}},
 back:(c)=>{rr(c,-6,2,9,15,3,'#4a5a30');moss(c,-4,3)}};
 person(c,t,w,o,sp);salv(c,'holdout',o);leaf(c,-6,-36,.6);leaf(c,5,-28,-.5,'#c84a2a')};
/* Torch Trooper: flamethrower on a fuel tank. Sets plants burning. */
G.torch=(c,t,w,a,o={})=>{const sp={body:'#8a5a2a',trim:'#5a3a1a',pants:'#3a3a3a',skin:'#c8946a',shoe:'#1a1a1a',hat:['helmet','#4a4a4a','#e8a020'],bulk:1.12,
 pose:(s,k,t,w)=>{const u=sm(k);if(s==='wind')return{lean:-.08*u,hx:12,hy:-28,ang:-.1*u};if(s==='attack')return{lean:.05,hx:14,hy:-28,ang:0,run:false};return{hx:9,hy:-24+Math.sin(t*(w?8:3))*1.2,ang:.3}},
 back:(c,P)=>{rr(c,-9,-2,10,22,4,'#c84a2a');rr(c,-9,-2,10,4,2,'#8a2a1a');rr(c,-7,8,6,2,0,'#e8c040')},
 prop:(c,P)=>{rr(c,-3,-2.4,28,4.8,2,'#3a3a3a');rr(c,22,-3.4,6,6.8,2,'#6a6a6a');ell(c,30,0,2.4,2.4,P.s==='attack'||P.s==='wind'?'#ffd040':'#8a8a8a');
  if(P.s==='attack'){const L=70+Math.sin(P.t*30)*6;c.save();c.translate(30,0);const g=c.createLinearGradient(0,0,L,0);g.addColorStop(0,'rgba(255,240,140,.95)');g.addColorStop(.5,'rgba(255,140,30,.85)');g.addColorStop(1,'rgba(220,50,20,0)');c.fillStyle=g;c.beginPath();c.moveTo(0,-2);c.quadraticCurveTo(L*.5,-16,L,-14+Math.sin(P.t*20)*3);c.quadraticCurveTo(L*.6,6,0,2);c.fill();c.restore()}}};
 person(c,t,w,o,sp);salv(c,'torch',o)};
/* Root-Cutter: big sapper with a chainsaw, cuts roots and plants in melee. */
G.cutter=(c,t,w,a,o={})=>{const sp={body:'#e87a1a',trim:'#a85a10',pants:'#3a3a46',skin:'#c8946a',shoe:'#1a1a1a',bulk:1.3,scale:1.12,hat:['hard','#e8e8e8','#aaa'],
 pose:(s,k,t,w)=>{const u=sm(k);if(s==='wind')return{lean:-.16*u,hx:10,hy:-26-u*22,ang:-.5-u*.9};if(s==='attack'||s==='impact')return{lean:.16*u,hx:16,hy:-18,ang:.3,run:false};return{hx:10,hy:-22+Math.sin(t*(w?8:3))*1.2,ang:.1}},
 prop:(c,P)=>{rr(c,-6,-5,16,10,3,'#e8c020');rr(c,8,-3.4,34,6.8,2,'#9aa0a8');c.strokeStyle='#4a4a4a';c.lineWidth=1.4;for(let x=10;x<42;x+=4){c.beginPath();c.moveTo(x+((P.t*40)%4),-3.4);c.lineTo(x+((P.t*40)%4),-6);c.stroke()}
  if(P.s==='attack'||P.s==='impact')for(let i=0;i<4;i++)leaf(c,40+i*5,-8-i*4+(i%2)*6,i,'#b03a2a')},
 back:(c)=>{rr(c,-5,2,10,14,3,'#5a6a3a');moss(c,-3,3)}};
 person(c,t,w,o,sp);salv(c,'cutter',o)};
/* Field Medic: heals nearby humans (green ring), carries a lamp and a red-cross bag. */
G.medic=(c,t,w,a,o={})=>{const sp={body:'#e8e4d4',trim:'#c83a3a',pants:'#5a5a4a',skin:'#c8946a',shoe:'#2a2418',hat:['cap','#e8e4d4','#c83a3a'],
 pose:(s,k,t,w)=>{const u=sm(k);if(s==='wind')return{hx:12,hy:-30-u*10,ang:-1.2*u};if(s==='attack')return{hx:13,hy:-38,ang:-1.4,run:false};return{hx:8,hy:-22+Math.sin(t*(w?8:3))*1.2,ang:.2}},
 prop:(c,P)=>{rr(c,-3,-2,6,8,1.4,'#e8e4d4');rr(c,-1,-1,2,6,0,'#c83a3a');rr(c,-3,1,6,2,0,'#c83a3a');if(P.s==='attack'){const a=(P.t*1.2)%1;c.save();c.translate(0,34);c.globalAlpha=.7*(1-a);c.beginPath();c.ellipse(0,0,50+90*a,10+20*a,0,0,TAU);c.lineWidth=4;c.strokeStyle='#6ad87a';c.stroke();c.restore()}},
 back:(c)=>{rr(c,-8,2,12,13,3,'#e8e4d4');rr(c,-4,6,4,6,0,'#c83a3a');rr(c,-6,8,8,2,0,'#c83a3a')}};
 person(c,t,w,o,sp);salv(c,'medic',o)};
/* Rebuilt Foreman (mini boss): the World 1 Site Foreman welded into a scrap exosuit: hydraulic legs, shoulder plates, salvage everywhere. */
const cyl=(c,x,y,w,h,col,hi='rgba(255,255,255,.25)')=>{rr(c,x,y,w,h,Math.min(3,w/2),col);rr(c,x+w*.15,y+1,w*.2,h-2,1,hi)};
const rivets=(c,x,y,w,n,col='#4a4a50')=>{for(let i=0;i<n;i++)ell(c,x+i*(w/(n-1||1)),y,1.3,1.3,col)};
G.foreman=(c,t,w,a,o={})=>{const s=o.s||'move',k=cl(o.k||0),u=sm(k),ph=w?Math.sin(t*6):0,bob=w?Math.abs(ph)*-2:0;c.save();c.scale(1.5,1.5);
 // hydraulic legs: thigh, knee joint, shin with piston, big foot
 for(const [x,side] of [[-16,-1],[14,1]]){const fx=x+ph*side*9,lift=w&&ph*side>0?-5:0,kx=(x+fx)/2+side*6;
  c.lineCap='round';c.strokeStyle='#3a3a42';c.lineWidth=11;c.beginPath();c.moveTo(x*.7,-44);c.lineTo(kx,-26);c.lineTo(fx,-10+lift);c.stroke();
  c.strokeStyle='#e8a020';c.lineWidth=3;c.beginPath();c.moveTo(x*.7+side*6,-46);c.lineTo(kx+side*5,-27);c.stroke();
  c.strokeStyle='#bfc4cc';c.lineWidth=3;c.beginPath();c.moveTo(kx+side*7,-24);c.lineTo(fx+side*8,-12+lift);c.stroke();c.strokeStyle='#6a6a72';c.lineWidth=6;c.beginPath();c.moveTo(kx+side*7,-25);c.lineTo(kx+side*7.6,-19);c.stroke();
  ell(c,kx,-26,7,7,'#6a6a72');ell(c,kx,-26,3,3,'#e8a020');rr(c,fx-11,-9+lift,28,9,3,'#2a2a30');rr(c,fx-11,-4+lift,28,4,1,'#4a4a50');rivets(c,fx-8,-6+lift,22,4,'#8a8a92')}
 c.translate(0,bob);
 // torso: welded plates, road-sign panel, exhaust pipes, tyre
 rr(c,-28,-96,56,56,6,'#686872');for(const [x,y,w2,h2,col] of [[-28,-96,28,24,'#7a7a82'],[0,-72,28,32,'#5a5a64'],[-28,-72,28,32,'#8a6a4a'],[0,-96,28,24,'#6a7a62']])rr(c,x,y,w2,h2,3,col);
 rivets(c,-24,-92,48,6);rivets(c,-24,-44,48,6);rr(c,-12,-70,24,24,2,'#e8c020');c.fillStyle='#2a2a2a';c.font='bold 16px sans-serif';c.textAlign='center';c.fillText('!',0,-52);c.textAlign='left';
 c.strokeStyle='#2a2a2a';c.lineWidth=3;c.beginPath();c.moveTo(-34,-90);c.lineTo(-34,-118);c.stroke();c.beginPath();c.moveTo(-28,-90);c.lineTo(-28,-112);c.stroke();puffs(c,-31,-116,(t*.8)%1,4,14,'#7a7a82');
 ell(c,-34,-64,9,9,'#222');ell(c,-34,-64,4,4,'#8a8a92');
 c.strokeStyle='#7a3a22';c.lineWidth=3;c.beginPath();c.moveTo(-28,-50);c.quadraticCurveTo(-12,-64,4,-46);c.quadraticCurveTo(14,-38,28,-48);c.stroke();leaf(c,-10,-56,.4);leaf(c,4,-46,-.5,'#c84a2a');leaf(c,20,-44,.2);
 // pauldrons (shoulder plates)
 rr(c,-38,-104,24,16,6,'#e8a020');rr(c,-38,-104,24,5,3,'#f0c050');rr(c,14,-106,28,18,7,'#e8a020');rr(c,14,-106,28,6,3,'#f0c050');rivets(c,-34,-92,16,3);rivets(c,18,-92,20,3);
 // head and hard hat with lamp
 ell(c,0,-110,10,10,'#c8946a');EK.hat(c,['hard','#e8c020','#c89a10'],1,-110);rr(c,-8,-114,16,4,1,'#2a2a2a');ell(c,6,-116,3,2,'#fff8c0');eyes(c,3,-109,2,5.4,'mad');rr(c,7,-120,6,5,1,'#3a3a3a');ell(c,13,-117,2.6,2.6,'#fff0a0');
 // rear arm
 arm(c,-26,-92,-34,-66,'#686872','#4a4a52');
 // fist arm from the right shoulder: shoulder joint, hydraulic piston, forearm, fist
 const ax=30,ay=-96,an=s==='wind'?-.4-u*1.9:s==='attack'?-2.3+u*3.5:s==='impact'?1.2:-.3;c.save();c.translate(ax,ay);c.rotate(an);
 ell(c,0,0,9,9,'#4a4a52');ell(c,0,0,4,4,'#e8a020');rr(c,0,-9,30,18,5,'#7a7a82');c.strokeStyle='#bfc4cc';c.lineWidth=4;c.beginPath();c.moveTo(6,-14);c.lineTo(28,-12);c.stroke();c.strokeStyle='#4a4a52';c.lineWidth=7;c.beginPath();c.moveTo(2,-14);c.lineTo(12,-13);c.stroke();rivets(c,5,0,20,4,'#4a4a52');
 ell(c,30,0,7,7,'#4a4a52');rr(c,30,-6,24,12,4,'#686872');rr(c,52,-16,34,32,8,'#3a3a42');rr(c,60,-18,7,36,2,'#e8a020');for(let i=0;i<3;i++)rr(c,80,-12+i*9,12,6,2,'#d8d8d8');rr(c,54,-14,20,4,2,'#5a5a62');c.restore();
 if(s==='impact')EK.shock(c,k,200);c.restore()};
/* Rocket Ark (final boss): a cargo ship stood on its stern. States: move (idle), ignite, launch (k lift), blast (flame wash along the ground), hatch (cargo hatch opens, crates drop), hurt (falls back damaged). */
G.ark=(c,t,w,a,o={})=>{const s0=o.s||'move',s=s0==='wind'?'ignite':s0==='attack'?'blast':(s0==='impact'||s0==='quake'||s0==='hit'||s0==='die')?'move':s0,k=cl(o.k||0),u=sm(k);
 const lift=s==='launch'?-230*u:s==='hurt'?-230*(1-u):0,flame=s==='ignite'?.35+.5*u:(s==='launch'||s==='blast')?1:s==='hurt'?.6*(1-u):0,tilt=s==='hurt'?Math.sin(u*PI)*.07:0,sh=flame>0?Math.sin(t*55)*(s==='ignite'?1.2+u*1.6:1.8):0;
 const R=(i)=>H(i*3.1),RUST='#8a4a2a';
 // launch tower (left) and ground smoke
 c.save();rr(c,-176,-420,12,420,2,'#5a5a56');rr(c,-134,-420,8,420,2,'#5a5a56');for(let y=-410;y<0;y+=36){c.strokeStyle='#6a6a66';c.lineWidth=3;c.beginPath();c.moveTo(-176,y);c.lineTo(-126,y+36);c.moveTo(-126,y);c.lineTo(-176,y+36);c.stroke()}
 for(const y of[-380,-250,-120]){rr(c,-176,y,58,6,1,'#e8a020');rr(c,-126,y-2,42,4,1,'#e8a020')}c.restore();
 c.save();c.translate(sh,lift);c.rotate(tilt);
 // boosters, mismatched and strapped on (behind hull sides)
 const boost=(x,w2,h,body,cap,ny)=>{const y0=-30-h;cyl(c,x-w2/2,y0,w2,h+10,body);poly(c,[[x-w2/2,y0],[x+w2/2,y0],[x,y0-ny]],cap);for(const yy of[y0+h*.3,y0+h*.7]){rr(c,x-w2/2-2,yy,w2+4,4,1,'#3a2a1a');rivets(c,x-w2/2,yy+2,w2,3,'#caa')}poly(c,[[x-w2*.4,y0+h+10],[x+w2*.4,y0+h+10],[x+w2*.55,y0+h+20],[x-w2*.55,y0+h+20]],'#2a2a30');
  if(flame>0){const F=40+flame*130+Math.sin(t*40+x)*10;const g=c.createLinearGradient(0,y0+h+20,0,y0+h+20+F);g.addColorStop(0,'rgba(255,250,210,.95)');g.addColorStop(.35,'rgba(255,170,40,.9)');g.addColorStop(1,'rgba(220,60,20,0)');c.fillStyle=g;c.beginPath();c.moveTo(x-w2*.5,y0+h+20);c.quadraticCurveTo(x,y0+h+20+F*1.1,x+w2*.5,y0+h+20);c.fill()}};
 boost(-96,26,150,'#e8e4d8','#c84a2a',34);boost(98,22,124,'#3a6a9a','#d8d8d8',26);boost(116,14,96,'#8a5a3a','#6a6a6a',18);boost(-116,16,80,'#c8a020','#8a2a1a',16);
 // hull: curved bow, tapering to the stern (bottom)
 const hull=()=>{c.beginPath();c.moveTo(-72,-40);c.lineTo(-76,-300);c.bezierCurveTo(-76,-410,-40,-500,0,-580);c.bezierCurveTo(40,-500,76,-410,76,-300);c.lineTo(72,-40);c.closePath()};
 hull();c.fillStyle='#5f7280';c.fill();c.save();hull();c.clip();
 // rusted waterline and anti-fouling red lower hull
 c.fillStyle='#7a2f22';c.fillRect(-90,-170,180,140);c.fillStyle=RUST;c.fillRect(-90,-186,180,16);c.fillStyle='#e8e0d0';c.fillRect(-90,-193,180,5);
 for(let i=0;i<14;i++){c.fillStyle='rgba(120,60,30,.55)';c.fillRect(-70+i*10+R(i)*6,-190,3+R(i+2)*4,40+R(i+4)*120)}
 // hull plates: seams and rivets
 c.strokeStyle='rgba(30,40,50,.5)';c.lineWidth=1.6;for(let y=-230;y>-560;y-=44){c.beginPath();c.moveTo(-90,y);c.lineTo(90,y);c.stroke();for(let x=-70+(y/44%2?0:22);x<80;x+=44){c.beginPath();c.moveTo(x,y);c.lineTo(x,y-44);c.stroke()}rivets(c,-70,y+5,140,14,'rgba(20,30,40,.7)')}
 for(let i=0;i<7;i++){c.fillStyle='rgba(200,130,60,.28)';c.fillRect(-72+R(i+9)*140,-520+R(i)*250,10+R(i+5)*18,22+R(i+1)*30)}
 // ship name band and bow highlight
 c.fillStyle='#e8e0d0';c.fillRect(-60,-300,70,10);c.fillStyle='#3a4a58';for(let i=0;i<9;i++)c.fillRect(-56+i*7,-298,4,6);
 c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.moveTo(-70,-300);c.bezierCurveTo(-70,-400,-34,-490,-6,-570);c.lineTo(-24,-570);c.bezierCurveTo(-52,-480,-60,-400,-60,-300);c.fill();
 // portholes
 for(let r=0;r<3;r++)for(let i=0;i<3;i++){const x=-34+i*34,y=-250-r*46;ell(c,x,y,9,9,'#c8c8c0');ell(c,x,y,7,7,'#2a3a4a');ell(c,x+1,y+1,3,3,'#f0d890')}
 // cargo hatch (weak point) and open state with crates
 const hx=-4,hy=-130;rr(c,hx-26,hy-34,52,64,4,'#3a3a3e');const open=s==='hatch'?sm(Math.min(1,k*2.2)):0;
 rr(c,hx-22,hy-30,44,56,3,open>0?'#ffb040':'rgb(180,'+(60+(.5+.5*Math.sin(t*5))*80|0)+',40)');
 if(open>0){rr(c,hx-22,hy-30,44*(1-open*.85),56,3,'#5a5a60');rivets(c,hx-18,hy-24,34*(1-open*.85),3,'#aaa')}
 c.restore();
 hull();c.lineWidth=3;c.strokeStyle='#2a3440';c.stroke();
 // bridge: solid deckhouse bolted into the hull on a steel mount (right)
 poly(c,[[62,-312],[82,-326],[82,-300]],'#6a6a66');rr(c,58,-384,16,76,2,'#8a8a84');rr(c,72,-382,70,64,4,'#d8d8d0');rr(c,72,-382,70,10,3,'#c8402a');for(let i=0;i<4;i++)rr(c,78+i*15,-366,11,14,2,Math.sin(t*3+i)>-.7?'#f0d890':'#8a7a50');rr(c,80,-342,54,5,1,'#8a8a84');rivets(c,62,-380,8,4,'#555');rivets(c,62,-320,8,4,'#555');
 rr(c,100,-412,4,32,1,'#6a6a66');c.save();c.translate(102,-414);c.rotate(t*2);c.fillStyle='#5a5a56';c.fillRect(-14,-2,28,4);c.restore();rr(c,130,-398,3,16,0,'#6a6a66');
 // lifeboats hang from davit arms fixed to the hull (left, orange)
 for(const y of[-430,-350]){c.strokeStyle='#4a4a46';c.lineCap='round';c.lineWidth=5;c.beginPath();c.moveTo(-70,y);c.lineTo(-92,y-18);c.lineTo(-108,y-12);c.stroke();rr(c,-82,y-4,12,8,2,'#6a6a66');
  c.lineWidth=1.8;c.beginPath();c.moveTo(-108,y-12);c.lineTo(-124,y+4);c.moveTo(-108,y-12);c.lineTo(-92,y+4);c.stroke();
  c.beginPath();c.ellipse(-108,y+4,24,10,0,0,PI);c.closePath();c.fillStyle='#f07a20';c.fill();rr(c,-130,y+2,44,4,2,'#fff');ell(c,-108,y-12,3,3,'#4a4a46')}
 // anchor and chain at the bow
 const ax=40,ay=-470;ell(c,ax,ay,6,6,'#222');c.strokeStyle='#3a3a3a';c.lineWidth=2.4;for(let i=0;i<9;i++){ell(c,ax+Math.sin(i*.6+t)*1.2,ay+8+i*8,3.2,4.4,null);c.stroke()}
 c.strokeStyle='#2a2a2a';c.lineWidth=4;const bx=ax+1,by=ay+84;c.beginPath();c.moveTo(bx,by-12);c.lineTo(bx,by+16);c.moveTo(bx-12,by-4);c.lineTo(bx+12,by-4);c.moveTo(bx-14,by+10);c.quadraticCurveTo(bx,by+26,bx+14,by+10);c.stroke();poly(c,[[bx-18,by+8],[bx-10,by+8],[bx-14,by+16]],'#2a2a2a');poly(c,[[bx+18,by+8],[bx+10,by+8],[bx+14,by+16]],'#2a2a2a');
 // ketapang roots grip the hull: thick bundles, dents where they bite, leaf clusters
 const cluster=(x,y,n,r)=>{c.save();c.translate(x,y);c.scale(2.1,2.1);for(let i=0;i<n;i++)leaf(c,Math.cos(i*2.4)*r*.5,Math.sin(i*2.4)*r*.35,i*1.3+R(i)*2,i%3?'#b03a2a':'#c84a2a');c.restore()};
 const root=(pts,wd)=>{c.lineCap='round';c.strokeStyle='#3a1a10';c.lineWidth=wd+3;c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length-1;i++)c.quadraticCurveTo(pts[i][0],pts[i][1],(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2);c.lineTo(pts[pts.length-1][0],pts[pts.length-1][1]);c.stroke();c.strokeStyle='#7a3a22';c.lineWidth=wd;c.stroke();c.strokeStyle='#9a5a3a';c.lineWidth=wd*.3;c.stroke()};
 const rts=[[[-84,0],[-62,-40],[-86,-100],[-50,-150],[-72,-210],[-20,-250]],[[60,0],[84,-60],[40,-110],[76,-170],[30,-200]],[[-10,0],[10,-50],[-30,-90],[0,-140]],[[-70,-20],[-30,-70],[-60,-130],[10,-170],[50,-230]]];
 for(const [i,p] of rts.entries()){root(p,9-i);for(const q of p.slice(1,-1)){ell(c,q[0],q[1],9,5,'rgba(30,20,10,.45)')}}
 cluster(-20,-250,7,12);cluster(30,-200,6,10);cluster(0,-140,6,12);cluster(-72,-210,5,10);cluster(76,-170,5,9);cluster(50,-230,5,9);cluster(-62,-40,5,9);
 // beacon at the bow tip
 ell(c,0,-584,5,5,Math.sin(t*5)>0?'#ff4030':'#802010');
 // engine bells at the stern
 for(const x of[-40,0,40]){poly(c,[[x-18,-44],[x+18,-44],[x+24,-6],[x-24,-6]],'#3a3a40');rr(c,x-26,-10,52,8,2,'#222228');if(flame>0){const F=50+flame*170+Math.sin(t*40+x)*12;const g=c.createLinearGradient(0,-4,0,F);g.addColorStop(0,'rgba(255,250,210,.95)');g.addColorStop(.35,'rgba(255,170,40,.9)');g.addColorStop(1,'rgba(220,60,20,0)');c.fillStyle=g;c.beginPath();c.moveTo(x-20,-4);c.quadraticCurveTo(x,F*1.15,x+20,-4);c.fill()}}
 c.restore();
 // crates dropping from the hatch
 if(s==='hatch'&&k>.3){for(let i=0;i<4;i++){const f=cl((k-.3)/.7*1.4-i*.18);if(f<=0||f>=1)continue;const x=-4+(i-1.5)*34+f*(i%2?40:-30),y=-100+f*100;c.save();c.translate(x,y);c.rotate(f*3+i);rr(c,-9,-9,18,18,2,'#a8723a');c.strokeStyle='#6a4a22';c.lineWidth=1.6;c.strokeRect(-9,-9,18,18);c.beginPath();c.moveTo(-9,-9);c.lineTo(9,9);c.stroke();c.restore()}}
 // flame wash along the ground (the blast attack)
 if(s==='blast'){const L=60+k*420;const g=c.createLinearGradient(0,0,L,0);g.addColorStop(0,'rgba(255,240,180,.95)');g.addColorStop(.5,'rgba(255,140,30,.8)');g.addColorStop(1,'rgba(220,50,20,0)');c.fillStyle=g;c.beginPath();c.moveTo(40,0);c.quadraticCurveTo(L*.5,-46,L,-26+Math.sin(t*20)*4);c.lineTo(L,2);c.lineTo(40,2);c.fill();puffs(c,L*.7,0,(t*.8)%1,10,90,'#e0d8c8')}
 if(s==='hurt'){puffs(c,0,lift-300,(t*.6)%1,16,160,'#4a4a50');if(k>.85)EK.shock(c,(k-.85)/.15,260)}
 if(flame>0&&s!=='blast')puffs(c,0,0,(t*.7)%1,18,260,'#d8d4c8')};
G.ring=EK.ring;return G})();

const EWD={16:E16,17:E17,18:E18,19:E19,20:E20,21:E21};
const ES2={mixercrew:[16,'mixer',1.2],scooter:[16,'scooter',1],winguard:[16,'guard',1],vinebaron:[16,'baron',1.4],villamogulX:[16,'mogul',1.6],
 helirep:[17,'rep',1],geodriller:[17,'driller',1.2],atvrider:[17,'atv',1],tourguide:[17,'guide',1],cruisedir:[17,'director',1.4],geotycoonX:[17,'tycoon',1.6],
 combinedrv:[18,'combine',1.2],rancher:[18,'rancher',1],sprayer:[18,'sprayer',1],agriboss:[18,'agriboss',1.4],grainbaronX:[18,'baron',1.6],
 harpooner:[19,'harpooner',1],diver:[19,'diver',1],trawlmate:[19,'mate',1],fleetadm:[19,'admiral',1.4],trawlkingX:[19,'king',1.6],
 wreckop:[20,'wrecker',1.2],demolition:[20,'crew',1],intern:[20,'intern',1],exec:[20,'exec',1],secguard:[20,'guard',1],vicepres:[20,'vp',1.4],chairmanX:[20,'chairman',1.6]};
if(G21ON){Object.assign(H,{holdout:{n:'Holdout',hp:520,atk:75,rng:175,spd:28,rate:2.4,bounty:150,small:1,ranged:1,junk:['crate'],proj:'#d8b040'},
 holdoutM:{n:'Holdout',hp:520,atk:80,rng:26,spd:46,rate:1,bounty:150,small:1},
 torchtrp:{n:'Torch Trooper',hp:3400,atk:135,rng:64,spd:16,rate:1.9,area:1,bounty:320,flame:1,scale:1.1},
 cutter:{n:'Root-Cutter',hp:7400,atk:240,rng:62,spd:11,rate:3.2,area:1,bounty:780,big:1,scale:1.3,hb:90},
 fieldmedic:{n:'Field Medic',hp:1500,atk:30,rng:30,spd:20,rate:1.6,bounty:260},
 rebforeman:{n:'Rebuilt Foreman',hp:11000,atk:395,rng:40,spd:20,rate:2.2,bounty:900,fx:{shove:150},scale:1.5,boss:1},
 arkX:{n:'The Rocket Ark',cape:['#c8402a','#2a1a10'],hp:34000,atk:380,rng:80,spd:8,rate:2.6,area:1,bounty:5000,fx:{shove:230},scale:1.45,boss:1,final:1,big:1,drawAs:'arkX'}});Object.assign(ES2,{holdout:[21,'holdout',1],holdoutM:[21,'holdout',1],torchtrp:[21,'torch',1.1],cutter:[21,'cutter',1.3],fieldmedic:[21,'medic',1],rebforeman:[21,'foreman',1.5],arkX:[21,'ark',1]})}
for(const k in ES2){const [w,n,sf]=ES2[k];ESIG[k]=1;if(sf!==1&&H[k].scale)H[k].scale=+(H[k].scale/sf).toFixed(2);DRAW[k]=(c,t,w2,a,d,o)=>{let s='move',kk=0;if(d&&d.sg){const q=String(d.sg).split(':');s=q[0];kk=+q[1]||0}c.save();try{EWD[w][n](c,t,w2,a,{s,k:kk})}catch(e){}c.restore()}}
function s2C(){return B.s2||(B.s2={})}
const s2n=(k)=>{const c=s2C();c[k]=(c[k]||0)+1};
const s2P=()=>e15P();
const s2front=()=>{const ps=s2P();return ps.length?ps.reduce((a,q)=>q.x<a.x?q:a):null},s2back=()=>{const ps=s2P();return ps.length?ps.reduce((a,q)=>q.x>a.x?q:a):null};
function fxA(x,dur,fn){(B.s2f||(B.s2f=[])).push({x,t:B.t,dur,fn})}
const e15cap2=()=>e15cap();
let SGDT=0;
/* generic repeating special: wind -> attack -> idle. spec={id,every,first,wind,atk,cond(h)->data,tele(h,d),fire(h,d)} */
function sgAct(h,sp){const g=h.sg;if(g){g.k=(B.t-g.t0)/g.dur;h.x=g.x0;if(g.k>=1){if(g.s==='wind'){g.s='attack';g.t0=B.t;g.dur=sp.atk||.5;g.k=0;sp.fire(h,g.d)}else h.sg=null}return true}
 const key='t_'+sp.id;h[key]=(h[key]===undefined?sp.first:h[key])-SGDT;if(h[key]>0)return false;
 const d=sp.cond?sp.cond(h):{};if(!d){h[key]=1;return false}h[key]=sp.every;h.sg={s:'wind',k:0,t0:B.t,dur:sp.wind,x0:h.x,d};if(sp.tele)sp.tele(h,d);return true}
/* boss special list with interrupt rule */
function bossAct(h,list){const c=e15C(),fin=h.def.final;const g=h.sg;
 if(g){g.k=(B.t-g.t0)/g.dur;h.x=g.x0;if(g.s==='wind'){if(!(h.poiseT>B.t)&&(h.ints||0)<3&&((g.dmg||0)>=h.max*.08||h.stun>0)){c.cancelled++;if(g.sp.cancel)g.sp.cancel(h,g.d);return e15Int(h)}
   if(g.k>=1){g.s='attack';g.t0=B.t;g.dur=g.sp.atk||.5;g.k=0;g.sp.fire(h,g.d)}}else if(g.k>=1)h.sg=null;return}
 if(h.sgNext===undefined)h.sgNext=6;if(B.t<h.sgNext||h.stun>0)return;const ph=h.hp/h.max;
 for(const sp of list){if(sp.ph&&!sp.ph(ph))continue;const lk='l_'+sp.id;if(h[lk]!==undefined&&B.t-h[lk]<sp.every)continue;if(h[lk]===undefined)h[lk]=B.t-sp.every+(sp.first||4);if(B.t-h[lk]<sp.every)continue;
  const d=sp.cond?sp.cond(h):{};if(!d)continue;h[lk]=B.t;h.sg={s:'wind',k:0,t0:B.t,dur:sp.wind,x0:h.x,boss:1,sp,d,dmg:0};if(sp.tele)sp.tele(h,d);h.sgNext=B.t+1.2;return}}
const bhit=(q,pct,h)=>e15Plant(q,pct,h);
const humans=()=>B.them.filter(x=>!x.dead&&!x.husk);
function spawnH(k,x,n){for(let i=0;i<n;i++){if(!B.hdefs[k])return;B.them.push(mk(B.hdefs[k],k,1,Math.min(PB-40,x+i*26)))}}
/* Final-boss area attacks (Chairman, Rocket Ark) also reach the plant base tree when it is inside the blast: pct of the base's max HP, at most once per 2 s per boss. */
function bossBase(h,x0,x1,pct){if(!h.def.final||h.dead||B.pb.hp<=0)return;const bx=PB-30;if(bx<x0||bx>x1||B.t-(h.bbT===undefined?-9:h.bbT)<2)return;h.bbT=B.t;hitBase(B.pb,B.pb.max*pct/100,1);float(bx,GY-150,'The base tree is hit!','#ff6a4a');B.shake=Math.max(B.shake||0,.3)}
function zone(x,r,pct,h,ignite){for(const q of s2P())if(Math.abs(q.x-x)<=r){bhit(q,pct,h);if(ignite)igniteP(q,'e')}}
/* ---- W16 ---- */
function wallAdd(h,x,hpf,warn,life){(B.walls||(B.walls=[])).push({x,hp:h.max*hpf,max:h.max*hpf,t:B.t,warn,life,up:0});fxA(x,warn+life,(c,a)=>{E16.drip(c,B.t,Math.min(1,a/warn));if(a>=warn)E16.wall(c,Math.min(1,(a-warn)/.4),Math.max(0,B.walls.find(w=>w.x===x)?.hp/(B.walls.find(w=>w.x===x)?.max||1)||0))})}
const SP={
mixercrew:{id:'mix',every:12,first:5,wind:1,cond:h=>s2P().length?{x:h.x-30}:null,fire:(h,d)=>{wallAdd(h,d.x,.2,3,10);s2n('walls')}},
scooter:null,
winguard:{id:'hound',every:14,first:6,wind:.6,cond:h=>s2back()?{}:null,fire:(h,d)=>{const bp=s2back();if(!bp)return;s2n('hounds');const x0=h.x,x1=bp.x;fxA(x0,1.4,(c,a)=>{const f=Math.min(1,a/1.2);c.translate(-(x1-x0)*f,0);E16.hound(c,B.t,f<1?'run':'bite',f<1?f:Math.min(1,(a-1.2)/.2))});setTimeout(()=>{},0);(B.s2q||(B.s2q=[])).push({t:B.t+1.2,fn:()=>{if(!bp.dead)bhit(bp,5,h)}})}}};
function scooterTick(h,dt){const g=h.sg;if(g){g.k=(B.t-g.t0)/g.dur;if(g.s==='wind'){h.x=g.x0;if(g.k>=1){g.s='attack';g.t0=B.t;g.dur=.8;g.k=0}}else if(g.s==='attack'){h.x=g.x0+(g.x1-g.x0)*Math.min(1,g.k);if(g.k>=1){g.s='impact';g.t0=B.t;g.dur=.3;g.k=0;if(g.tg&&!g.tg.dead){bhit(g.tg,5,h);s2n('scooterHits')}}}
  else if(g.s==='impact'){if(g.k>=1){h.sg=null;h.rtT=B.t+1.5;h.rtX=h.x}}return}
 if(h.rtT>B.t){const f=1-(h.rtT-B.t)/1.5;h.x=h.rtX+(EB+300-h.rtX)*Math.min(1,f);return}
 h.scT=(h.scT===undefined?4:h.scT)-dt;if(h.scT<=0){const bp=s2back();if(bp&&s2P().length){h.scT=8;h.sg={s:'wind',k:0,t0:B.t,dur:.5,x0:h.x,x1:Math.min(PB-60,bp.x-20),tg:bp}}else h.scT=1}}
function barrelRoll(h,n){s2n('barrels');for(let i=0;i<n;i++){const ps=s2P();if(!ps.length)return;const x0=h.x,t0=B.t+(i*.4);(B.s2b||(B.s2b=[])).push({x:x0,t:t0,hit:new Set(),h,spd:260})}}
const BSP={
vinebaron:[{id:'barrel',every:14,first:5,wind:1.5,cond:h=>s2P().length?{n:h.hp/h.max<.5?3:1}:null,tele:(h,d)=>fxA(h.x,1.5,(c,a)=>E16.line(c,0,-(PB-h.x),Math.min(1,a/1.5))),fire:(h,d)=>barrelRoll(h,d.n)}],
villamogulX:[{id:'walls',every:16,first:4,wind:1,cond:h=>s2P().length?{}:null,fire:(h,d)=>{const f=s2front();for(let i=0;i<3;i++)wallAdd(h,Math.min(PB-80,(f?f.x:h.x+200)-60-i*90),.05,3,12);s2n('walls')}},
 {id:'gavel',every:18,first:7,wind:3,cond:h=>s2P().length>=1?{ms:s2P().sort(()=>Math.random()-.5).slice(0,3),dmg0:h.hp}:null,tele:(h,d)=>{d.ms.forEach(q=>fxA(q.x,3,(c,a)=>E16.gavel(c,B.t,Math.min(1,a/3))))},cancel:(h,d)=>s2n('gavelCancelled'),fire:(h,d)=>{if((d.dmg0-h.hp)>=h.max*.06){s2n('gavelCancelled');return}for(const q of d.ms)if(!q.dead){bhit(q,25,h);s2n('gavelHits')}}},
 {id:'builders',every:15,first:5,wind:.8,ph:f=>f<.5,cond:()=>({}),fire:(h,d)=>{spawnH('villabuilder',h.x,2);s2n('builders')}}]};
/* ---- W17 ---- */
function ventTarget(){const ps=s2P();return ps.length?ps[Math.random()*ps.length|0]:null}
SP.helirep={id:'heli',every:12,first:6,wind:1.2,cond:h=>s2front()?{x:s2front().x+130}:null,tele:(h,d)=>fxA(d.x,1.2,(c,a)=>E17.heliShadow(c,Math.min(1,a/1.2),0)),fire:(h,d)=>{s2n('heli');fxA(d.x,1,(c,a)=>E17.heli(c,B.t,Math.min(1,a),1,0));spawnH('cruisetourist',d.x,3);s2n('tourists')}};
SP.geodriller={id:'vent',every:8,first:4,wind:1.2,cond:h=>{const q=ventTarget();return q?{q,x:q.x}:null},tele:(h,d)=>fxA(d.x,1.2,(c,a)=>E17.vent(c,B.t,Math.min(1,a/1.2))),fire:(h,d)=>{s2n('vents');fxA(d.x,.8,(c,a)=>E17.ventErupt(c,a));if(d.q&&!d.q.dead){bhit(d.q,10,h);igniteP(d.q,'e')}}};
function atvTick(h,dt){const g=h.sg;if(g){g.k=(B.t-g.t0)/g.dur;if(g.s==='wind'){h.x=g.x0;if(g.k>=1){g.s='attack';g.t0=B.t;g.dur=.8;g.k=0;g.hit=new Set()}}else if(g.s==='attack'){const nx=g.x0+400*Math.min(1,g.k);for(const q of s2P())if(!g.hit.has(q)&&q.x>=h.x&&q.x<=nx+20){g.hit.add(q);bhit(q,5,h);s2n('atvHits')}h.x=nx;if(g.k>=1)h.sg=null}return}
 h.atT=(h.atT===undefined?5:h.atT)-dt;if(h.atT<=0){if(s2P().length&&h.x<PB-500){h.atT=10;h.sg={s:'wind',k:0,t0:B.t,dur:.8,x0:h.x};fxA(h.x,.8,(c,a)=>E17.vent?0:0);fxA(h.x,.8,(c,a)=>E17.line?E17.line(c,0,-400,Math.min(1,a/.8)):0)}else h.atT=1}}
BSP.cruisedir=[{id:'conga',every:15,first:6,wind:1.5,cond:h=>s2front()?{}:null,tele:(h,d)=>fxA(h.x,1.5,(c,a)=>E17.line?E17.line(c,0,-(PB-h.x),Math.min(1,a/1.5)):0),fire:(h,d)=>{s2n('conga');const f=s2front();fxA(h.x,1.6,(c,a)=>{c.translate(-(PB-h.x)*Math.min(1,a/1.5)+0,0);E17.conga(c,B.t,Math.min(1,a/1.6))});for(let i=0;i<8;i++)(B.s2q||(B.s2q=[])).push({t:B.t+.8+i*.12,fn:()=>{const q=s2front();if(q)bhit(q,3,h)}})}}];
BSP.geotycoonX=[{id:'vents3',every:14,first:5,wind:2,cond:h=>s2P().length?{qs:s2P().sort(()=>Math.random()-.5).slice(0,3)}:null,tele:(h,d)=>d.qs.forEach(q=>fxA(q.x,2,(c,a)=>E17.vent(c,B.t,Math.min(1,a/2)))),fire:(h,d)=>{for(const q of d.qs){fxA(q.x,.8,(c,a)=>E17.ventErupt(c,a));if(!q.dead){bhit(q,20,h);igniteP(q,'e')}}s2n('vents')}},
 {id:'heli2',every:18,first:6,wind:1.2,ph:f=>f<.5,cond:h=>s2front()?{x:s2front().x+130}:null,tele:(h,d)=>fxA(d.x,1.2,(c,a)=>E17.heliShadow(c,Math.min(1,a/1.2),0)),fire:(h,d)=>{spawnH('cruisetourist',d.x,3);s2n('heli')}},
 {id:'lava',every:20,first:3,wind:.8,ph:f=>f<.5,cond:()=>({}),fire:(h,d)=>{s2n('lava');const x0=EB,x1=EB+520,t0=B.t;fxA(x0,6,(c,a)=>E17.lava(c,B.t,a,0,-(x1-x0)));(B.lava||(B.lava=[])).push({x0,x1,t:t0})}}];
/* ---- W18 ---- */
SP.combinedrv={id:'unload',every:8,first:4,wind:3,cond:h=>({}),tele:(h,d)=>{h.unl=B.t+3},fire:(h,d)=>{s2n('unloads')},atk:.3};
SP.rancher={id:'stamp',every:20,first:8,wind:2,cond:h=>s2P().length?{}:null,tele:(h,d)=>fxA(h.x,2,(c,a)=>E18.lasso(c,B.t,Math.min(1,a/2),120)),fire:(h,d)=>{s2n('stampedes');const t0=B.t;fxA(EB,1.6,(c,a)=>E18.stampede(c,B.t,a/1.6,PB-EB));(B.s2q||(B.s2q=[])).push({t:B.t+1.4,fn:()=>{for(const q of s2P())bhit(q,5,h);s2n('stampedeHits')}})}};
SP.sprayer={id:'cloud',every:10,first:4,wind:.8,cond:h=>{const ps=s2P().filter(q=>q.x>h.x&&q.x-h.x<500);return ps.length?{x:ps.reduce((a,q)=>q.x<a.x?q:a).x+30}:null},fire:(h,d)=>{s2n('clouds');(B.s2c||(B.s2c=[])).push({x:d.x,t:B.t,h});fxA(d.x,4,(c,a)=>E18.cloud(c,B.t,a,120))}};
BSP.agriboss=[{id:'silo',every:15,first:5,wind:1.5,cond:h=>s2front()?{x:s2front().x+60}:null,tele:(h,d)=>fxA(d.x,1.5,(c,a)=>E18.siloShadow(c,Math.min(1,a/1.5))),fire:(h,d)=>{s2n('silos');fxA(d.x,1.2,(c,a)=>E18.silo(c,B.t,a));zone(d.x,80,15,h);for(const o of humans())if(Math.abs(o.x-d.x)<80)o.hp=Math.min(o.max,o.hp+o.max*.03)}}];
BSP.grainbaronX=[{id:'fleet',every:25,first:6,wind:1,cond:()=>({}),fire:(h,d)=>{s2n('fleet');fxA(h.x,2,(c,a)=>E18.fleet(c,B.t,a/2,3));spawnH('combinedrv',h.x,3)}},
 {id:'crash',every:12,first:3,wind:1.5,ph:f=>f<.5,cond:h=>s2front()?{x:s2front().x+60}:null,tele:(h,d)=>fxA(d.x,1.5,(c,a)=>E18.siloShadow(c,Math.min(1,a/1.5))),fire:(h,d)=>{s2n('crash');fxA(d.x,1.2,(c,a)=>E18.silo(c,B.t,a));zone(d.x,80,15,h);const ks=['harvesthand','tractorcrew','sprayer'];for(let i=0;i<6;i++)spawnH(ks[i%3],h.x-60+i*10,1)}}];
/* ---- W19 ---- */
SP.harpooner={id:'harp',every:14,first:5,wind:.9,cond:h=>s2P().length?{q:s2P()[Math.random()*s2P().length|0]}:null,fire:(h,d)=>{if(d.q.dead)return;s2n('tethers');(B.s2t||(B.s2t=[])).push({q:d.q,h,t:B.t,life:8})}};
SP.diver={id:'amb',every:12,first:5,wind:1.5,cond:h=>s2back()?{x:s2back().x+40,q:s2back()}:null,tele:(h,d)=>fxA(d.x,1.5,(c,a)=>E19.bubbles(c,B.t,Math.min(1,a/1.5))),fire:(h,d)=>{s2n('ambush');fxA(d.x,.6,(c,a)=>E19.surface(c,B.t,Math.min(1,a/.6)));if(d.q&&!d.q.dead)bhit(d.q,8,h)}};
SP.trawlmate={id:'net',every:12,first:5,wind:2,cond:h=>s2front()?{x:s2front().x}:null,tele:(h,d)=>fxA(d.x,2,(c,a)=>E19.line?E19.line(c,0,-300,Math.min(1,a/2)):0),fire:(h,d)=>{s2n('nets');fxA(d.x,.8,(c,a)=>E19.sweep(c,B.t,Math.min(1,a/.8),300));for(const q of s2P())if(q.x>=d.x&&q.x<=d.x+300)bhit(q,10,h)}};
function admiral(h,n){s2n('broadsides');const ps=s2P();for(let i=0;i<n&&ps.length;i++){const q=ps[Math.random()*ps.length|0];fxA(q.x,2.2,(c,a)=>{if(a<2)E19.cannonShadow(c,Math.min(1,a/2));else E19.cannonball(c,B.t,Math.min(1,(a-2)/.2))});(B.s2q||(B.s2q=[])).push({t:B.t+2,fn:()=>zone(q.x,90,12,h)})}}
BSP.fleetadm=[{id:'broad',every:14,first:5,wind:2,cond:h=>s2P().length?{n:h.hp/h.max<.5?5:3}:null,fire:(h,d)=>admiral(h,d.n)}];
BSP.trawlkingX=[{id:'net2',every:12,first:5,wind:2,cond:h=>s2front()?{x:s2front().x}:null,tele:(h,d)=>fxA(d.x,2,(c,a)=>E19.line?E19.line(c,0,-300,Math.min(1,a/2)):0),fire:(h,d)=>{s2n('nets');fxA(d.x,.8,(c,a)=>E19.sweep(c,B.t,Math.min(1,a/.8),300));for(const q of s2P())if(q.x>=d.x&&q.x<=d.x+300)bhit(q,10,h)}},
 {id:'harp2',every:16,first:7,wind:.9,cond:h=>s2P().length?{q:s2P()[Math.random()*s2P().length|0]}:null,fire:(h,d)=>{if(d.q.dead)return;s2n('tethers');(B.s2t||(B.s2t=[])).push({q:d.q,h,t:B.t,life:8})}},
 {id:'depth',every:10,first:3,wind:1.5,ph:f=>f<.5,cond:()=>s2P().length?{x:s2P()[Math.random()*s2P().length|0].x}:null,tele:(h,d)=>fxA(d.x,1.5,(c,a)=>E19.ring(c,140,Math.min(1,a/1.5))),fire:(h,d)=>{s2n('depth');fxA(d.x,1,(c,a)=>E19.depth(c,B.t,a,140));zone(d.x,140,15,h)}}];
/* ---- W20 ---- */
function wreckTick(h,dt){const g=h.sg;if(g){g.k=(B.t-g.t0)/g.dur;h.x=g.x0;if(g.k>=1)h.sg=null;return}
 h.wrT=(h.wrT===undefined?4:h.wrT)-dt;if(h.wrT<=0){h.wrP=(h.wrP||0)+1;if(h.wrP>3){h.wrP=0;h.wrT=4;return}h.wrT=1.5;h.sg={s:'attack',k:0,t0:B.t,dur:.6,x0:h.x};const x0=h.x;fxA(x0,.8,(c,a)=>E20.ball(c,B.t,Math.min(1,a/.8),120));(B.s2q||(B.s2q=[])).push({t:B.t+.4,fn:()=>{for(const q of s2P())if(q.x>x0&&q.x<x0+300)areaHit(q,8,h);s2n('swings')}})}}
SP.demolition={id:'tnt',every:16,first:20,wind:.9,cond:h=>s2P().length?{q:s2P()[Math.random()*s2P().length|0]}:null,fire:(h,d)=>{if(d.q.dead)return;s2n('sticks');const x=d.q.x;fxA(x,3,(c,a)=>{E20.dynamite(c,B.t,Math.min(1,a/3))});(B.s2q||(B.s2q=[])).push({t:B.t+3,fn:()=>{if(h.dead)return;fxA(x,.5,(c,a)=>E20.blast(c,a/.5));zone(x,90,18,h);s2n('blasts')}})}};
function internTick(h,dt){const g=h.sg;if(g){g.k=(B.t-g.t0)/g.dur;if(g.s==='wind'){h.x=g.x0;if(g.k>=1){g.s='attack';g.t0=B.t;g.dur=.7;g.k=0}}else if(g.s==='attack'){h.x=g.x0+(g.x1-g.x0)*Math.min(1,g.k);if(g.k>=1){g.s='impact';g.t0=B.t;g.dur=.3;g.k=0;if(g.tg&&!g.tg.dead){bhit(g.tg,4,h);igniteP(g.tg,'e');s2n('coffee');fxA(h.x,.5,(c,a)=>E20.splash(c,a/.5))}}}else if(g.k>=1)h.sg=null;return}
 h.inT=(h.inT===undefined?30+Math.random()*8:h.inT)-dt;if(h.inT<=0){const f=s2front();if(f&&f.x<1150&&f.x-h.x<500&&!(B.inLast>B.t-5)){B.inLast=B.t;h.inT=20;h.sg={s:'wind',k:0,t0:B.t,dur:.5,x0:h.x,x1:Math.max(1000,Math.min(PB-60,f.x-10)),tg:f}}else h.inT=1}}
SP.exec={id:'call',every:20,first:5,wind:1,cond:()=>({}),fire:(h,d)=>{s2n('calls');spawnH('secguard',h.x,2)}};
function slips(h,n){s2n('slips');for(let i=0;i<n;i++)(B.s2s||(B.s2s=[])).push({x:h.x-10-i*14,t:B.t+i*.25,h,done:0,age:0})}
BSP.vicepres=[{id:'slips',every:13,first:5,wind:1,cond:h=>s2P().length?{}:null,fire:(h,d)=>slips(h,3)}];
BSP.chairmanX=[{id:'memo',every:14,first:5,wind:1,cond:h=>s2P().length?{}:null,fire:(h,d)=>slips(h,3)},
 {id:'ballc',every:9,first:3,wind:.8,cond:h=>s2P().length?{}:null,fire:(h,d)=>{const x0=h.x;fxA(x0,.8,(c,a)=>E20.ball(c,B.t,Math.min(1,a/.8),120));(B.s2q||(B.s2q=[])).push({t:B.t+.4,fn:()=>{for(const q of s2P())if(q.x>x0&&q.x<x0+300)areaHit(q,8,h);bossBase(h,x0,x0+300,6)}})}},
 {id:'pent',every:16,first:6,wind:2,ph:f=>f<.6,cond:h=>s2front()?{x:s2front().x+60}:null,tele:(h,d)=>fxA(d.x,2,(c,a)=>E20.penthouseShadow(c,Math.min(1,a/2))),fire:(h,d)=>{s2n('penthouse');fxA(d.x,1,(c,a)=>E20.penthouse(c,B.t,a));zone(d.x,100,25,h);bossBase(h,d.x-100,d.x+100,10)}},
 {id:'allhands',every:999,first:1,wind:1,ph:f=>f<.3,cond:()=>({}),fire:(h,d)=>{s2n('allhands');fxA(h.x,2,(c,a)=>E20.horde(c,B.t,a/2));for(const k of['wreckop','demolition','intern','exec'])spawnH(k,h.x-20,1)}}];

/* ---- W21 (Last Shade) ---- */
if(G21ON){
SP.fieldmedic={id:'mend',every:4,first:3,wind:.8,cond:h=>humans().some(x=>x!==h&&!x.def.final&&x.hp<x.max*.92&&Math.abs(x.x-h.x)<170)?{}:null,tele:(h,d)=>fxA(h.x,.8,(c,a)=>E21.ring(c,150,Math.min(1,a/.8),'rgba(60,200,100,')),fire:(h,d)=>{s2n('mends');for(const x of humans())if(x!==h&&!x.def.final&&Math.abs(x.x-h.x)<170)x.hp=Math.min(x.max,x.hp+x.max*.05)}};
SP.cutter={id:'saw',every:11,first:8,wind:.9,cond:h=>{const f=s2front();return f&&f.x-h.x<110?{}:null},tele:(h,d)=>fxA(h.x+60,.9,(c,a)=>E21.ring(c,120,Math.min(1,a/.9))),fire:(h,d)=>{s2n('saws');zone(h.x+70,120,10,h)}};
BSP.rebforeman=[{id:'fist',every:9,first:4,wind:1,cond:h=>s2front()?{x:s2front().x}:null,tele:(h,d)=>fxA(h.x+90,1,(c,a)=>E21.ring(c,140,Math.min(1,a/1))),fire:(h,d)=>{const x=h.x+90;h.sg.s='impact';h.sg.dur=.6;fxA(x,.6,(c,a)=>E21.foremanShock?0:EK.shock(c,a/.6,200));zone(x,140,14,h);s2n('fists')}},
 {id:'call',every:26,first:12,wind:1,cond:()=>({}),fire:(h,d)=>{s2n('calls');spawnH('holdout',h.x,3)}}];
BSP.arkX=[
 {id:'wash',every:10,first:4,wind:1.1,cond:h=>s2P().length?{}:null,tele:(h,d)=>fxA(h.x+200,1.1,(c,a)=>E21.ring(c,200,Math.min(1,a/1.1))),atk:1.2,fire:(h,d)=>{s2n('washes');h.sg.s='blast';h.sg.dur=1.2;const x0=h.x;for(const q of s2P())if(q.x>x0&&q.x<x0+430){bhit(q,8,h);igniteP(q,'e')}bossBase(h,x0,x0+430,8)}},
 {id:'hatch',every:16,first:9,wind:1.3,cond:h=>s2P().length?{}:null,atk:1.4,fire:(h,d)=>{s2n('crates');h.sg.s='hatch';h.sg.dur=1.4;const ps=s2P().slice().sort(()=>Math.random()-.5).slice(0,3);for(const q of ps){const x=q.x;(B.s2q||(B.s2q=[])).push({t:B.t+.9,fn:()=>{if(h.dead)return;fxA(x,.5,(c,a)=>E21.shockLite?0:EK.shock(c,a/.5,120));zone(x,100,10,h)}})}spawnH('holdout',h.x-40,2)}},
 {id:'launch',every:32,first:18,wind:2.4,cond:h=>s2P().length?{}:null,tele:(h,d)=>fxA(h.x+250,2.4,(c,a)=>E21.ring(c,330,Math.min(1,a/2.4))),atk:2.2,fire:(h,d)=>{s2n('launches');h.sg.s='launch';h.sg.dur=2.2;const x0=h.x;for(const q of s2P())if(q.x>x0&&q.x<x0+560){bhit(q,13,h);igniteP(q,'e')}bossBase(h,x0,x0+560,12);B.shake=.5;(B.s2q||(B.s2q=[])).push({t:B.t+2.2,fn:()=>{if(h.dead)return;h.hp=Math.max(h.max*.02,h.hp-h.max*.025);h.sg={s:'hurt',k:0,t0:B.t,dur:1.6,x0:h.x};fxA(h.x,1.6,(c,a)=>EK.shock(c,Math.max(0,(a-1.3)/.3),260))}})}}];
}
/* ---- shared tick ---- */
function s2Tick(dt){if(!B||!B.them||!B.us)return;SGDT=dt;
 if(B.s2q){for(const q of B.s2q)if(!q.d&&B.t>=q.t){q.d=1;q.fn()}B.s2q=B.s2q.filter(q=>!q.d)}
 for(const h of B.them){if(h.dead||!ES2[h.k])continue;const k=h.k;
  if(!h.def.boss&&!h.def.final){if(h.sigOk===undefined)h.sigOk=B.them.filter(o=>!o.dead&&o.sigOk).length<e15cap();if(!h.sigOk)continue;
   if(k==='scooter')scooterTick(h,dt);else if(k==='atvrider')atvTick(h,dt);else if(k==='intern')internTick(h,dt);else if(k==='wreckop')wreckTick(h,dt);else if(SP[k])sgAct(h,SP[k])}
  else if(BSP[k])bossAct(h,BSP[k])}
 // barrels
 if(B.s2b){for(const b of B.s2b){if(B.t<b.t)continue;const dt2=Math.min(dt,.05);b.x+=b.spd*dt2;for(const q of s2P())if(!b.hit.has(q)&&Math.abs(q.x-b.x)<30){b.hit.add(q);bhit(q,6,b.h)}if(b.x>=PB-60&&!b.done){b.done=1;fxA(b.x,.8,(c,a)=>E16.burst(c,a));zone(b.x,100,10,b.h);s2n('barrelBursts')}}B.s2b=B.s2b.filter(b=>!b.done)}
 // walls
 if(B.walls){for(const w of B.walls){w.up=B.t-w.t>=w.warn;}B.walls=B.walls.filter(w=>w.hp>0&&B.t-w.t<w.warn+w.life)}
 // clouds
 if(B.s2c){for(const cl of B.s2c){if(B.t-cl.t>4)continue;for(const q of s2P())if(Math.abs(q.x-cl.x)<120)hit(q,q.max*.02*dt,cl.h,{noKb:1,quiet:1,noShield:1})}B.s2c=B.s2c.filter(c=>B.t-c.t<4)}
 // tethers
 if(B.s2t){for(const t of B.s2t){if(t.h.dead||t.q.dead||B.t-t.t>t.life){t.off=1;continue}hit(t.q,t.q.max*.02*dt,t.h,{noKb:1,quiet:1,noShield:1})}B.s2t=B.s2t.filter(t=>!t.off)}
 // lava
 if(B.lava){for(const l of B.lava){if(B.t-l.t>6)continue;for(const o of humans())if(!o.def.boss&&!o.def.final&&o.x>=l.x0&&o.x<=l.x1)hit(o,o.max*.05*dt,null,{noKb:1,quiet:1,noShield:1})}B.lava=B.lava.filter(l=>B.t-l.t<6)}
 // slips (homing)
 if(B.s2s){for(const s of B.s2s){if(B.t<s.t||s.done)continue;s.age+=dt;const tg=s2front();if(!tg){s.done=1;continue}s.x+=Math.sign(tg.x-s.x)*220*dt;if(Math.abs(tg.x-s.x)<18){s.done=1;bhit(tg,5,s.h);s2n('slipHits')}}B.s2s=B.s2s.filter(s=>!s.done)}
 // guide aura handled in hit hook; unloading combine stands still
 for(const h of B.them)if(h.k==='combinedrv'&&h.unl>B.t&&!h.dead){h.sg=h.sg||{s:'wind',k:0,t0:h.unl-3,dur:3,x0:h.x};h.sg.k=(B.t-h.sg.t0)/3;h.x=h.sg.x0}
 if(B.s2f)B.s2f=B.s2f.filter(f=>B.t-f.t<f.dur+.3)}
function s2Draw(c,X,Y,sc){if(!B||!B.s2f&&!B.s2b&&!B.s2s&&!B.s2t)return;const at=(x,fn)=>{const m0=c.getTransform();c.save();c.translate(X(x),Y(GY));c.scale(-sc,sc);let ok=1;try{fn()}catch(e){ok=0}if(ok)c.restore();else{c.setTransform(m0);c.globalAlpha=1}};
 if(B.s2f)for(const f of B.s2f){const a=B.t-f.t;if(a>=0&&a<=f.dur+.2)at(f.x,()=>f.fn(c,a))}
 if(B.s2b)for(const b of B.s2b)if(B.t>=b.t)at(b.x,()=>E16.barrel(c,B.t,0));
 if(B.s2s)for(const s of B.s2s)if(B.t>=s.t)at(s.x,()=>{c.translate(0,-50);E20.slip(c,B.t,0)});
 if(B.s2t)for(const t of B.s2t){const h=t.h,q=t.q;if(h.dead||q.dead)continue;at(h.x,()=>{E19.rope(c,B.t,1,-(q.x-h.x))})}}
