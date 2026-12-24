/*§§ =========================================================================
   10. Art: paper cut-out sprites, humans and particles    (src/js/10-art-core.js)
   First art pack (the three favourite trees, plant damage renderer,
   human injuries, falling leaves). ART = the sprite toolkit; DRAW[key] =
   per-plant draw function; pieces() renders piece lists (leaf / stem /
   blob / flower). Later packs add to ART, DRAW, P and H.
   ========================================================================= §§*/
/* =====================================================================
   Rootbound art pack — art/sprites.js  (Artist, v1, 2026-12-18)
   Paper cut-out sprites for the three favourite trees (normal, fruiting,
   flowering), the plant damage renderer, human injuries, falling-leaf
   particles and new projectiles.

   Drop-in for the Programmer's draft (build/draft-trees-damage.html):
     - Paste this whole block after PL/DRAW are defined.
     - Then:  pieces = ART.pieces;            (superset of the draft's pieces)
              PL.lovi = ART.PL.lovi; PL.angsana = ART.PL.angsana;
              PL.pulai = ART.PL.pulai; PL.seedling = ART.PL.seedling;
       (variant codes match the draft: v 0 normal, 1 fruiting, 2 flowering)
     - Humans: after DRAW[k](c,t,w,a) call ART.hurt(c,k,t,dmg,a,w)
       in the SAME transform (no save/restore between them).
       For the limp, call ART.limp(c,t,dmg,w) BEFORE DRAW[k].
     - Leaf particles and projectiles: see ART.shed / ART.fxStep /
       ART.fxDraw / ART.proj at the bottom.
   Needs from the game: TAU, ell, rr, leafPath, shade, rootsP.
   Coordinates: feet at 0,0, facing +x, 1 unit = 1 px at zoom 1.
   dmg = 1 - hp/max  (0 healthy .. 1 dead).
   ===================================================================== */
/*§ ART: the sprite toolkit (piece kinds, human parts, injuries). Later art files extend it with Object.assign(ART, ...). */
const ART=(()=>{
const PI=Math.PI;
const H=x=>{const v=Math.sin(x*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
function mix(a,b,f){const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),m=s=>Math.round(((A>>s)&255)*(1-f)+((B>>s)&255)*f);return'#'+((1<<24)|(m(16)<<16)|(m(8)<<8)|m(0)).toString(16).slice(1)}

/* ---------------------------------------------------------------
   Piece kinds (all optional fields in []):
   leaf  {x,y,len,wid,ang,col,[on],[fr]}
   stem  {pts:[[x,y],[x,y]] or 3 pts,w,col,[br],[on]}
   blob  {x,y,rx,[ry],col,[on],[fr],[hi]}   hi: adds a paper highlight
   flower{x,y,r,col,[c2],[on]}               5-petal paper flower (fr implied)
   disc  {x,y,r,col,[on]}                    winged seed pod (fr implied)
   pod   {pts:3 pts,w,col,[on]}              long thin pod (fr implied)
   tuft  {x,y,r}                             fluffy seed
   on = id of the branch (stem with br) it hangs on
   fr = fruit/flower: drops faster once badly hurt
   keep = never drops (trunks, roots)
   --------------------------------------------------------------- */
const DRY='#c9a640',DEAD='#9a7444',WOOD='#efdcb4';
const FRK={flower:1,disc:1,pod:1,tuft:1,almond:1,bat:1};
/* damage stages, from the Designer's roster: healthy >66% hp, worn 66-33, badly hurt <33 */
function loss(d){return d<.34?0:d<.67?(d-.34)/.33*.33:.33+(d-.67)/.33*.24}
function pieces(c,P,dmg=0){
 const d=Math.max(0,Math.min(1,dmg||0)),bad=d>=.67;
 // badly hurt: exactly one marked branch snaps (more near death)
 const broken=new Set();
 if(bad){const brs=[...new Set(P.filter(p=>p.br!=null).map(p=>p.br))].sort((a,b)=>H(a*7.31+1)-H(b*7.31+1));
  const n=d>.9?2:1;for(let i=0;i<Math.min(n,brs.length);i++)broken.add(brs[i])}
 const lo=loss(d);let minX=1e9,maxX=-1e9;
 // ground litter, drawn first so it sits behind the roots
 if(d>=.34){for(const p of P)if(p.k==='leaf'||p.k==='blob'){minX=Math.min(minX,p.x);maxX=Math.max(maxX,p.x)}
  if(minX<maxX){const span=Math.min(70,(maxX-minX)*.5),n=Math.round(span/6*lo*2.2);
   for(let i=0;i<n;i++){const x=(H(i*3.3+.2)-.5)*span*2;leafPath(c,{x,y:-.6,len:4+H(i)*3,wid:1.4,ang:H(i*1.9)<.5?-.15:PI+.15});c.fillStyle=mix(DRY,DEAD,H(i*5.1));c.fill()}}}
 P.forEach((p,i)=>{
  if(p.on!=null&&broken.has(p.on))return;
  const fr=p.fr||FRK[p.k],h=H(i*1.37+.5);
  if(d>0&&!p.keep&&p.k!=='stem'){
   if(fr){ if(h<lo*(bad?2.2:1.2))return }      // fruit and flowers go first
   else if(p.k==='blob'){ if(h<lo*.6)return }  // canopy backing thins slowly
   else if(h<lo)return}
  // colour: worn leaves yellow, badly hurt fade to brown
  let col=p.col||'#fffdf6';
  if(d>=.34&&(p.k==='leaf'||(p.k==='blob'&&!fr))){const y=H(i*2.71+.3);
   if(bad)col=mix(col,y<.5?DEAD:DRY,.25+.35*y);else if(y<lo*2)col=mix(col,DRY,.45)}
  col=shade(col,.1);
  switch(p.k){
   case'leaf':leafPath(c,p);c.fillStyle=col;c.fill();break;
   case'blob':ell(c,p.x,p.y,p.rx,p.ry||p.rx,col);if(p.hi)ell(c,p.x+p.rx*.3,p.y-p.rx*.32,p.rx*.32,p.rx*.26,'#ffffff');break;
   case'flower':{const r=p.r;c.beginPath();for(let k=0;k<5;k++){const an=k/5*TAU+i;c.moveTo(p.x+Math.cos(an)*r*.62+r*.45,p.y+Math.sin(an)*r*.62);c.arc(p.x+Math.cos(an)*r*.62,p.y+Math.sin(an)*r*.62,r*.45,0,TAU)}c.fillStyle=col;c.fill();ell(c,p.x,p.y,r*.3,r*.3,p.c2||'#e0a020');break}
   case'almond':{c.save();c.translate(p.x,p.y);c.rotate(p.ang||PI/2);const r=p.r;c.beginPath();c.moveTo(-r,0);c.bezierCurveTo(-r*.6,-r*.95,r*.55,-r*.7,r,-.05*r);c.bezierCurveTo(r*.55,r*.65,-r*.6,r*.9,-r,0);c.fillStyle=col;c.fill();
     c.beginPath();c.moveTo(-r*.85,0);c.quadraticCurveTo(0,-r*.2,r*.9,-.07*r);c.strokeStyle=mix(p.col,'#ffffff',.35);c.lineWidth=r*.16;c.lineCap='round';c.stroke();c.restore();break}
   case'bat':{c.save();c.translate(p.x,p.y);c.scale(p.s||1,p.s||1);const fl=Math.sin(p.f||0);c.beginPath();
     for(const sd of[-1,1]){c.moveTo(0,-1);c.quadraticCurveTo(sd*5,-5-fl*4,sd*11,-3-fl*6);c.lineTo(sd*9,0-fl*3);c.lineTo(sd*7,-1-fl*2);c.lineTo(sd*5,1-fl);c.lineTo(sd*3,0);c.closePath()}
     c.fillStyle='#4a3428';c.fill();ell(c,0,0,2.6,3.6,'#6b4a34');ell(c,1.6,-3.2,1.8,1.6,'#6b4a34');c.restore();break}
   case'disc':ell(c,p.x,p.y,p.r,p.r*.94,col);ell(c,p.x+p.r*.1,p.y+p.r*.05,p.r*.42,p.r*.36,shade(p.col,-.28));break;
   case'tuft':{c.beginPath();for(let k=0;k<7;k++){const an=-PI/2+(k-3)*.32;c.moveTo(p.x,p.y);c.lineTo(p.x+Math.cos(an)*p.r,p.y+Math.sin(an)*p.r)}c.strokeStyle='#fffdf6';c.lineWidth=.9;c.lineCap='round';c.stroke();ell(c,p.x,p.y+.6,1,1.5,'#8a6a40');break}
   default:{ // stem / pod
    const pts=p.pts;c.beginPath();c.strokeStyle=col;c.lineWidth=p.w;c.lineCap='round';c.lineJoin='round';
    if(p.br!=null&&broken.has(p.br)){ // snap at ~half, dangling broken end + pale wood chip
     const a=pts[0],e=pts[pts.length-1],m=pts.length===3?pts[1]:[(a[0]+e[0])/2,(a[1]+e[1])/2],t=.5,
      q=[a[0]+(m[0]-a[0])*t,a[1]+(m[1]-a[1])*t],b=[(1-t)**2*a[0]+2*(1-t)*t*m[0]+t*t*e[0],(1-t)**2*a[1]+2*(1-t)*t*m[1]+t*t*e[1]];
     c.moveTo(...a);c.quadraticCurveTo(...q,...b);c.stroke();
     const sx=Math.sign(e[0]-a[0])||1,L=Math.hypot(e[0]-a[0],e[1]-a[1])*.42,dx=b[0]+sx*L*.22,dy=b[1]+L*.95;
     c.beginPath();c.lineWidth=p.w*.75;c.moveTo(...b);c.quadraticCurveTo(b[0]+sx*L*.3,b[1]+L*.35,dx,dy);c.stroke();
     leafPath(c,{x:dx,y:dy,len:7,wid:2.6,ang:PI/2+sx*.5});c.fillStyle=shade(DEAD,.1);c.fill();
     leafPath(c,{x:dx,y:dy,len:6,wid:2.4,ang:PI/2-sx*.4});c.fillStyle=shade(DRY,.1);c.fill();
     c.beginPath();c.moveTo(b[0]-p.w*.6,b[1]);c.lineTo(b[0]+sx*p.w*1.3,b[1]-p.w*.9);c.lineTo(b[0]+p.w*.5,b[1]+p.w*.7);c.closePath();c.fillStyle=WOOD;c.fill();
     return}
    c.moveTo(...pts[0]);if(pts.length===3)c.quadraticCurveTo(...pts[1],...pts[2]);else c.lineTo(...pts[1]);c.stroke()}}
 })}

/* ================= the three favourite trees ================= */
const SP={};

/* Lovi-lovi, Flacourtia inermis. Small tree (~80 tall), dense round crown of
   glossy ovate leaves; new flush is pinkish red. Fruit: shiny round cherries,
   green -> red -> crimson, clustered along the twigs. Flowers: tiny, greenish
   cream, in short axillary clusters, with a fresh red flush. */
SP.lovi=(t,w,a,v=0)=>{const P=[],s=Math.sin(t*1.6)*.04,sx=Math.sin(t*1.6)*1.2,k=Math.sin(t*8)*(w?3:0);
 for(const [x0,x1] of[[-3,-12],[-1,-4],[1,4],[3,12]])P.push({k:'stem',pts:[[x0,-7],[x1+(x0<0?k:-k),0]],w:2.6,col:'#5e4a38',keep:1});
 P.push({k:'stem',pts:[[0,-3],[-2,-22],[0,-40]],w:7,col:'#7d6552',keep:1});
 // dark backing crown (paper layer under the leaves)
 [[-14,-60,20,15,0],[14,-62,20,15,3],[0,-72,19,13,2],[-24,-52,11,9,0],[24,-52,11,9,4],[0,-54,22,11,1]].forEach(([x,y,rx,ry,on])=>P.push({k:'blob',x:x+sx*.5,y,rx,ry,col:'#1f5a27',on}));
 const BR=[[-27,-52,-14,-44],[-16,-70,-9,-55],[2,-80,-1,-62],[18,-70,9,-56],[28,-51,15,-44]];
 const G=['#2a7a33','#358c3c','#2f8338','#41983f'],RED=['#c4473a','#d9654a','#b83c3c'];
 BR.forEach(([ex,ey,mx,my],br)=>{ex+=sx*(-ey/80);P.push({k:'stem',pts:[[0,-37],[mx,my],[ex,ey]],w:3,col:'#6e5644',br})});
 // leaves: clusters at twig ends plus fill through the crown
 const red=v===2?.42:.12;let n=0;
 const leafAt=(x,y,an,on,sz=1)=>{const r=H(n++*.77)<red;P.push({k:'leaf',x,y,len:(r?8:10)*sz,wid:4.2*sz,ang:an+s,col:r?RED[n%3]:G[n%4],on})};
 BR.forEach(([ex,ey],br)=>{ex+=sx*(-ey/80);for(let i=0;i<7;i++){const an=i/7*TAU+br;leafAt(ex+Math.cos(an)*3,ey+Math.sin(an)*3,an,br)}
  for(const f of[.5,.72]){const lx=ex*f,ly=-37+(ey+37)*f;leafAt(lx,ly,-PI/2-.6+br*.3,br,.9);leafAt(lx,ly,PI/2+.9-br*.2,br,.9)}});
 for(let i=0;i<14;i++){const an=i/14*TAU,q=.45+.5*H(i+9),x=Math.cos(an)*24*q+sx*.6,y=-62+Math.sin(an)*14*q;let on=0,bd=1e9;BR.forEach(([bx,by],j)=>{const dd=(bx-x)**2+(by-y)**2;if(dd<bd){bd=dd;on=j}});leafAt(x,y,an+.5,on,.95)}
 if(v===1){ // fruit clusters hanging under the twigs: green, red, crimson
  const FC=['#8fb83a','#e0482c','#c41f2a','#9a1426','#c41f2a','#e0482c'];
  [[-22,-50,0],[-11,-56,0],[-12,-64,1],[-4,-70,2],[6,-66,2],[12,-60,3],[22,-50,4],[2,-52,1],[-16,-44,0],[16,-46,4]].forEach(([x,y,on],ci)=>{
   for(let j=0;j<3;j++){const fx=x+(j-1)*3.4+sx*.4,fy=y+3+(j%2)*3;P.push({k:'stem',pts:[[x+sx*.4,y],[fx,fy-2]],w:.8,col:'#5e7a30',on},{k:'blob',x:fx,y:fy,rx:2.9,col:FC[(ci+j)%6],on,fr:1,hi:1})}})}
 if(v===2){ // tiny pale yellow-green flower clusters
  [[-22,-58,0],[-8,-68,1],[4,-76,2],[14,-66,3],[24,-56,4],[-14,-48,0],[8,-54,3],[-2,-62,2],[18,-48,4],[-26,-50,0]].forEach(([x,y,on])=>{
   for(let j=0;j<3;j++)P.push({k:'flower',x:x+Math.cos(j*2.1)*2.6+sx*.5,y:y+Math.sin(j*2.1)*2.2,r:1.7,col:j%2?'#eef0b4':'#dfe39a',c2:'#c9b43a',on})});
  // a bee (paper body, no face)
  const bx=18+Math.sin(t*3)*10,by=-84+Math.cos(t*4.3)*4;P.push({k:'blob',x:bx-1,y:by-2.4,rx:2.2,ry:1.3,col:'#eaf4ff',fr:1},{k:'blob',x:bx,y:by,rx:2.6,ry:1.8,col:'#f2c21a',fr:1},{k:'blob',x:bx-.6,y:by,rx:.7,ry:1.7,col:'#3a2a10',fr:1})}
 return P};

/* Angsana, Pterocarpus indicus. Big (~120 tall), broad dome with weeping,
   drooping branchlets of pinnate leaves; grey-brown fluted trunk with
   buttresses. Flowering: whole crown spangled gold, petals raining down and
   a yellow carpet below. Fruiting: flat round coin-like pods with a frilly wing. */
SP.angsana=(t,w,a,v=0)=>{const P=[],k=Math.sin(t*8)*(w?4:0),s=Math.sin(t*1.2)*1.6;
 if(v===2)for(let i=0;i<6;i++)P.push({k:'blob',x:-48+i*19,y:-.6,rx:9+H(i)*5,ry:1.6,col:i%2?'#f6c21a':'#ffd84a',keep:1});
 for(const [x0,x1,ww] of[[-6,-24,5],[-3,-11,4],[3,11,4],[6,24,5]])P.push({k:'stem',pts:[[x0,-16],[x0*2.4,-4],[x1+(x0<0?k:-k),0]],w:ww,col:'#5e4e40',keep:1});
 P.push({k:'stem',pts:[[0,-3],[-2,-34],[0,-60]],w:13,col:'#6f5f50',keep:1});
 P.push({k:'stem',pts:[[-2,-8],[-3,-30],[-1,-52]],w:2,col:'#5a4b3e',keep:1}); // fluting
 const L=[[-40,-90,-18,-80],[-14,-106,-8,-86],[16,-106,8,-86],[42,-92,20,-80]];
 L.forEach(([x,y,mx,my],br)=>P.push({k:'stem',pts:[[0,-56],[mx,my],[x,y]],w:5.5,col:'#655446',br}));
 [[-34,-96,28,15,0],[34,-98,28,15,3],[-8,-110,24,13,1],[12,-110,24,13,2],[-56,-84,16,10,0],[58,-86,16,10,3]].forEach(([x,y,rx,ry,on],i)=>P.push({k:'blob',x:x+s*.3,y,rx,ry,col:['#2f7f36','#28732f','#378c3c'][i%3],on}));
 // weeping branchlets with pinnate leaves (alternate leaflets + terminal)
 for(let i=0;i<11;i++){const x=-66+i*13.2,sg=x<0?-1:1,y0=-100+Math.abs(x)*.3-(Math.abs(x)<20?6:0),len=24+H(i)*12+(Math.abs(x)>45?10:0),
   on=x<-26?0:x<0?1:x<26?2:3,ex=x+sg*(6+Math.abs(x)*.08)+s,ey=y0+len;
  P.push({k:'stem',pts:[[x,y0],[x+sg*9,y0+4],[ex,ey]],w:1.5,col:'#5a4a3a',on});
  for(let j=1;j<=5;j++){const f=j/5.4,lx=x+(ex-x)*f+sg*3*f*(1-f)*4,ly=y0+(ey-y0)*f,sd=j%2?1:-1;
   P.push({k:'leaf',x:lx,y:ly,len:7.5,wid:2.9,ang:PI/2+sd*1.05+s*.02,col:(i+j)%3?'#4caf45':'#3d9e3e',on})}
  P.push({k:'leaf',x:ex,y:ey,len:7,wid:2.8,ang:PI/2+sg*.2,col:'#55b84a',on});
  if(v===1)for(const f of[.45,.8]){const fx=x+(ex-x)*f+sg*2,fy=y0+(ey-y0)*f+6;P.push({k:'stem',pts:[[fx-sg,fy-6],[fx,fy-3]],w:.8,col:'#6a5a3a',on},{k:'disc',x:fx,y:fy,r:4.3,col:H(i*3+f)<.4?'#bac86a':'#cdb978',on})}
  if(v===2)for(const f of[.3,.62,.98]){const fx=x+(ex-x)*f+sg*2,fy=y0+(ey-y0)*f;for(let q=0;q<3;q++)P.push({k:'flower',x:fx+(q-1)*2.8,y:fy+(q%2)*2.4,r:2.1,col:q%2?'#ffd21a':'#f6b80e',c2:'#e08a0a',on})}}
 if(v===2){ // gold spangles over the crown top + petals raining down
  for(let i=0;i<14;i++){const x=-60+i*9.2,y=-102+Math.abs(x)*.28-H(i)*10;P.push({k:'flower',x:x+s*.3,y,r:2.4,col:i%2?'#ffd84a':'#f2b90f',c2:'#e08a0a',on:x<-26?0:x<0?1:x<26?2:3})}
  for(let i=0;i<9;i++){const ph=(t*.35+H(i*4.1))%1,x=-55+H(i)*110+Math.sin(t*2+i)*6,y=-70+ph*68;P.push({k:'blob',x,y,rx:1.6,ry:1.1,col:'#ffd21a',fr:1})}}
 if(v===1)for(let i=0;i<5;i++){const x=-36+i*18,y=-92-H(i+2)*6;P.push({k:'disc',x:x+s*.3,y,r:4,col:'#cdb978',on:x<-26?0:x<0?1:x<26?2:3})}
 return P};

/* Pulai, Alstonia angustiloba. Tall (~140), pale grey straight trunk, neat
   pagoda tiers of horizontal branches, narrow leaves in whorls at the tips.
   Flowering: creamy white umbels sitting on top of each whorl.
   Fruiting: long thin paired pods hanging from each whorl, fluffy seeds drifting. */
SP.pulai=(t,w,a,v=0)=>{const P=[],s=Math.sin(t*1.4)*.04,sw=Math.sin(t*1.4)*1.4;
 const k=Math.sin(t*8)*(w?3:0);
 for(const [x0,x1] of[[-3,-13],[-1,-5],[1,5],[3,13]])P.push({k:'stem',pts:[[x0,-9],[x1+(x0<0?k:-k),0]],w:3,col:'#7f766b',keep:1});
 P.push({k:'stem',pts:[[0,-3],[1,-70],[0,-136]],w:8,col:'#a59d91',keep:1});
 P.push({k:'stem',pts:[[1.5,-8],[2.5,-60],[1.5,-128]],w:1.6,col:'#c9c2b5',keep:1}); // pale bark highlight
 const ys=[-48,-70,-91,-110,-126],hws=[46,38,30,21,12],G=['#2b7438','#3a8c45','#245f33'];
 const whorl=(x,y,r,on,i)=>{for(let j=0;j<8;j++){const an=j/8*TAU+.2+i*.3;P.push({k:'leaf',x,y,len:r*(an%TAU>PI?.85:1),wid:2.3,ang:an+s,col:j===3?'#8fb08a':G[(j+i)%3],on})}};
 ys.forEach((y,i)=>{const hw=hws[i],ox=sw*(-y/120);for(const sd of[1,-1]){const br=i*2+(sd<0?1:0),ex=sd*hw+ox,ey=y-4+(i===0&&sd>0?a*8:0);
   P.push({k:'stem',pts:[[0,y+3],[sd*hw*.6+ox*.6,y+2],[ex,ey]],w:2.6,col:'#8a8276',br});
   whorl(ex,ey,13-i*.8,br,i);
   if(i<3)whorl(sd*hw*.5+ox*.5,y,9-i,br,i+3);
   if(v===2)for(let q=0;q<6;q++){const qx=ex+Math.cos(q*1.05)*3.6,qy=ey-8-Math.abs(Math.sin(q*1.05))*2.6;if(q===0)P.push({k:'stem',pts:[[ex,ey],[ex,ey-7]],w:.9,col:'#7a9a5a',on:br});P.push({k:'flower',x:qx,y:qy,r:1.9,col:q%2?'#fffaf0':'#f6efd2',c2:'#e3d690',on:br})}
   if(v===1)for(const dx of[-1.6,1.6]){const L=24+H(i*2+dx)*10,sway=Math.sin(t*2+i+dx)*2.5;P.push({k:'pod',pts:[[ex+dx,ey+1],[ex+dx*2+sway*.4,ey+L*.5],[ex+dx*1.4+sway,ey+L]],w:1.5,col:H(i+dx)<.5?'#5f7d36':'#7a6a3c',on:br})}}});
 whorl(sw*1.1,-137,10,null,0);
 if(v===2)for(let q=0;q<5;q++)P.push({k:'flower',x:sw*1.1+(q-2)*2.6,y:-146-(q%2)*2,r:2,col:'#fffaf0',c2:'#e3d690'});
 if(v===1)for(let i=0;i<5;i++){const ph=(t*.18+H(i*3.7))%1;P.push({k:'tuft',x:-40+H(i)*90+ph*30,y:-60-ph*80+Math.sin(t*2+i)*3,r:4})}
 return P};

/* Ketapang forms, Terminalia catappa. Builds on the game's own PL.ketapang
   (the owner's favourite sprite), so the base tree is unchanged.
   v 2 flowering (ketapangB): many leaves turned red and orange (it flushes red
   before shedding), slender upright white flower spikes at the rosettes, red
   leaves drifting down. v 1 fruiting (ketapangF): keeled, flattened sea almonds
   green -> red-purple hanging under the rosettes, and a paper fruit bat that
   swoops out of the crown and back.
   Use: PL.ketapangB=(t,w,a)=>ART.PL.ketapangV(t,w,a,2); PL.ketapangF=(t,w,a)=>ART.PL.ketapangV(t,w,a,1) */
const KR=['#c8321e','#d9542b','#b8241c','#e8762a','#e8a33a','#a81e1e'];
SP.ketapangV=(t,w,a,v=0)=>{const P=PL_GAME().ketapang(t,w,a);if(!v)return P;const out=[];
 // rosette centres from the game's ketapang (keep in step with it)
 const R=[];[[-48,36],[-72,30],[-92,20]].forEach(([y,hw],i)=>{const dip=i===0?a*10:0;R.push([hw,y-5+dip,i*2],[-hw,y-5,i*2+1],[hw*.5,y-7+dip*.5,i*2],[-hw*.5,y-7,i*2+1])});R.push([0,-104,null]);
 if(v===2){P.forEach((p,i)=>out.push(p.k==='leaf'&&H(i*1.9)<.55?{...p,col:KR[i%6]}:p));
  R.forEach(([x,y,on],i)=>{for(const dx of(i===R.length-1?[-3,3]:[i%2?-2:2])){const sx=x+dx,sy=y-2,L=13+H(i+dx)*5,lean=dx*.05+Math.sin(t*1.3)*.04;
   out.push({k:'stem',pts:[[sx,sy],[sx+Math.sin(lean)*L*.5,sy-L*.5],[sx+Math.sin(lean)*L,sy-L]],w:1.1,col:'#9aa86a',on});
   for(let j=1;j<=5;j++){const f=.3+j*.14;out.push({k:'blob',x:sx+Math.sin(lean)*L*f+(j%2?1:-1)*.9,y:sy-L*f,rx:1.3,col:j%2?'#fffaf0':'#f1ecd0',on,fr:1})}}});
  for(let i=0;i<5;i++){const ph=(t*.3+H(i*4.1))%1,x=-40+H(i)*80+Math.sin(t*2+i)*8,y=-80+ph*78;out.push({k:'leaf',x,y,len:7,wid:3,ang:t*2+i,col:KR[i%6],fr:1})}
  return out}
 // fruiting
 P.forEach(p=>out.push(p));
 R.forEach(([x,y,on],i)=>{for(let j=0;j<2;j++){const fx=x+(j?4:-3.5)+Math.sin(t*1.5+i)*.8,fy=y+10+j*2;
   out.push({k:'stem',pts:[[x+(j?1:-1),y+2],[fx,fy-4]],w:.8,col:'#6a7a3a',on},{k:'almond',x:fx,y:fy,r:5.2,ang:PI/2+(j?-.35:.35),col:mix('#a6d04a','#b02a52',H(i*2+j)),on})}});
 const ph=(t*.25)%1,bx=Math.sin(ph*TAU)*55,by=-80-Math.sin(ph*TAU*2)*14-Math.abs(Math.sin(ph*PI))*10;out.push({k:'bat',x:bx,y:by,s:1.5,f:t*14});
 return out};
const PL_GAME=()=>PL; // the game's own PL (outer scope)

/* Pulai seedling spawned by pulaiF: a tiny pulai, one whorl */
SP.seedling=(t,w)=>{const P=[],s=Math.sin(t*2)*.06;rootsP(P,t,w,4,'#7a6f64',4);
 P.push({k:'stem',pts:[[0,-3],[0,-26]],w:2.2,col:'#a59d91',keep:1});
 for(let j=0;j<6;j++){const an=j/6*TAU+.3;P.push({k:'leaf',x:0,y:-26,len:9,wid:2.2,ang:an+s,col:j%2?'#3a8c45':'#2b7438'})}
 for(const sd of[-1,1])P.push({k:'leaf',x:0,y:-14,len:7,wid:2,ang:-PI/2+sd*1.25+s,col:'#4f9e4a'});return P};

/* ================= humans: cartoon injuries, no blood ================= */
const SKIN={office:'#f2c6a0',jogger:'#c9895c',builder:'#e0a77c',blower:'#d9a27a'};
const HEAD={office:[0,-41,9.5],jogger:[0,-40,8.5],builder:[0,-48,11],blower:[0,-42,9]};
const EYE={office:[6.1,-42],jogger:[6.1,-40],builder:[7.7,-48],blower:[6.1,-42]};
const UNDER={builder:'#6a7a8a'};
const HATC={builder:[[[-3,-61],[0,-58],[-2,-56],[2,-54]],[[5,-60],[8,-57],[6,-55]]]};
const HB={office:[-8,-50,16,50],jogger:[-9,-49,18,49],builder:[-15,-62,30,62],blower:[-10,-52,22,52],dozer:[-48,-82,84,82]};
const BODY={office:[-8,-32,16,21,'#f4f6fb'],jogger:[-7,-31,14,17,'#2ee6c4'],builder:[-12,-38,24,26,'#ff8a1f'],blower:[-9,-33,18,22,'#4f9a46']};
function plaster(c,x,y,ang,s=1){c.save();c.translate(x,y);c.rotate(ang);rr(c,-4*s,-1.5*s,8*s,3*s,1.4*s,'#ecc08e');rr(c,-1.3*s,-1.3*s,2.6*s,2.6*s,.6*s,'#f7dcb6');c.restore()}
function smudge(c,x,y,r){ell(c,x,y,r,r*.6,'rgba(95,70,40,.32)');ell(c,x+r*.6,y+r*.3,r*.5,r*.35,'rgba(95,70,40,.25)')}
function tear(c,x,y,w,h,col){c.beginPath();c.moveTo(x,y);const n=5;for(let i=1;i<=n;i++)c.lineTo(x+w*i/n,y+(i%2?h:h*.25));c.lineTo(x+w,y);c.closePath();c.fillStyle=col;c.fill()}
function crack(c,pts,lw=1){c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.strokeStyle='#3a2a12';c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.stroke()}
function bandage(c,hx,hy,r){c.save();c.beginPath();c.ellipse(hx,hy,r+.6,r+.6,0,0,TAU);c.clip();
 c.fillStyle='#fbf7ec';c.fillRect(hx-r-1,hy-r*.95,2*r+2,r*.55);c.strokeStyle='#d8cfb8';c.lineWidth=.6;c.beginPath();c.moveTo(hx-r,hy-r*.7);c.lineTo(hx+r,hy-r*.55);c.stroke();c.restore();
 leafPath(c,{x:hx-r+.5,y:hy-r*.68,len:5,wid:1.6,ang:PI+.5});c.fillStyle='#fbf7ec';c.fill();leafPath(c,{x:hx-r+.5,y:hy-r*.68,len:4.5,wid:1.5,ang:PI-.2});c.fill()}
function sling(c,k){const [x,y,w,h]=BODY[k];c.beginPath();c.moveTo(x+w*.15,y+1);c.lineTo(x+w*.95,y+h*.62);c.strokeStyle='#fbf7ec';c.lineWidth=2.2;c.stroke();
 rr(c,x+w*.3,y+h*.45,w*.62,h*.3,3,'#fbf7ec');ell(c,x+w*.85,y+h*.6,2.3,2.3,SKIN[k])}
function stars(c,hx,hy,r,t){for(let i=0;i<3;i++){const an=t*4+i/3*TAU,x=hx+Math.cos(an)*r*1.1,y=hy-r*1.35+Math.sin(an)*r*.3;c.beginPath();for(let j=0;j<10;j++){const rad=j%2?1:2.4,aa=j/10*TAU-PI/2;c.lineTo(x+Math.cos(aa)*rad,y+Math.sin(aa)*rad)}c.closePath();c.fillStyle='#ffd21f';c.fill()}}
function blackEye(c,x,y){c.beginPath();c.ellipse(x,y,2.9,3.1,0,0,TAU);c.strokeStyle='rgba(110,70,150,.75)';c.lineWidth=1.3;c.stroke()}
function puff(c,x,y,r,col){ell(c,x,y,r,r*.8,col);ell(c,x+r*.6,y-r*.4,r*.7,r*.6,col)}
/* call right after DRAW[k](c,t,w,a), same transform */
function hurt(c,k,t,dmg,a=0,w=0){const d=dmg||0;if(d<.34)return;const bad=d>=.67;
 if(k==='dozer'){ // dents & scratches, then cracked glass and smoke
  ell(c,-26,-36,5,3.6,'#d9a414');ell(c,4,-44,4,3,'#d9a414');crack(c,[[-36,-28],[-24,-30],[-30,-26]],.8);crack(c,[[8,-30],[14,-34]],.8);
  if(bad){crack(c,[[-10,-72],[-16,-76],[-20,-70]],.7);crack(c,[[-10,-72],[-4,-66]],.7);crack(c,[[-10,-72],[-8,-78]],.7);
   tear(c,-20,-50,12,6,'#3a3a3a');c.save();c.translate(30,-42);c.rotate(.5+Math.sin(t*6)*.08);rr(c,0,0,10,6,1.5,'#e8b012');c.restore();
   rr(c,8,-66,4,10,1,'#555');for(let i=0;i<3;i++){const ph=(t*.9+i/3)%1;puff(c,10-ph*10,-70-ph*34,3+ph*5,`rgba(90,90,90,${.55*(1-ph)})`)}}
  return}
 const [hx,hy,r]=HEAD[k],[ex,ey]=EYE[k],[bx,by,bw,bh,bc]=BODY[k],skin=SKIN[k];
 // worn: scuffs, plaster on the cheek, a torn hem, cracked hard hat
 smudge(c,bx+bw*.3,by+bh*.4,3);plaster(c,hx+r*.55,hy+r*.42,-.5);
 tear(c,bx+bw*.45,by+bh-.5,bw*.4,-4,UNDER[k]||skin);
 if(HATC[k])crack(c,HATC[k][0],1.1);
 if(bad){ // badly hurt: bandage (not on hard hat), sling, smudges, black eye, dizzy stars
  if(!HATC[k])bandage(c,hx,hy,r);else crack(c,HATC[k][1],1.1);
  sling(c,k);smudge(c,hx-r*.35,hy+r*.3,2.2);smudge(c,bx+bw*.75,by+bh*.75,2.4);blackEye(c,ex,ey);
  if(d>.85)stars(c,hx,hy,r,t)}}
/* slight limp when badly hurt: call BEFORE DRAW[k] */
function limp(c,t,dmg,w){if(w&&dmg>=.67)c.rotate(Math.max(0,Math.sin(t*6))*.07)}

/* ================= particles ================= */
/* falling leaves. On a plant hit: ART.shed(B.fx,o.x,GY-(o.big?80:25)+o.y,col,n)
   with col = the unit's leaf colour (P[k].lc in the draft) */
function shed(fx,x,y,col,n=1,dry=0){for(let i=0;i<n;i++){const r=Math.random;fx.push({leaf:1,x:x+(r()-.5)*24,y:y-r()*24,vx:0,vy:-10-r()*25,life:1.5+r()*.6,col:dry||r()<.4?mix(col,DRY,.5):col,ang:r()*TAU,spin:(r()-.5)*7,ph:r()*6,sz:5+r()*3,r:0})}}
/* in the fx update: if(!ART.fxStep(f,dt)&&!f.txt&&!f.rain) f.vy+=300*dt  (after x/y move) */
function fxStep(f,dt){if(!f.leaf)return false;f.vy=Math.min(f.vy+70*dt,38);f.vx=Math.sin(f.life*5+f.ph)*28;f.ang+=f.spin*dt;return true}
/* in render's fx loop: else if(f.leaf) ART.fxDraw(c,f,X,Y,sc) */
function fxDraw(c,f,X,Y,sc){c.save();c.globalAlpha=Math.min(1,f.life*1.5);c.translate(X(f.x),Y(f.y));c.scale(sc,sc);leafPath(c,{x:-f.sz/2,y:0,len:f.sz,wid:f.sz*.38,ang:f.ang});c.fillStyle=f.col;c.fill();c.restore()}
/* projectiles, screen coords. kind: 'berry' (loviF), 'petal' (angsanaB),
   'disc' (angsanaF), 'seed' (pulaiF), 'sap' (pulai). f = flight 0..1 */
function proj(c,kind,x,y,sc,f=0){c.save();c.translate(x,y);c.scale(sc,sc);
 if(kind==='berry'){ell(c,0,0,3.4,3.4,'#c41f2a');ell(c,1,-1.1,1.1,.9,'#ffffff');c.fillStyle='#5e7a30';c.fillRect(-.4,-5,.8,2)}
 else if(kind==='petal'){for(let i=0;i<3;i++){const an=f*12+i*2.1;ell(c,Math.cos(an)*4,Math.sin(an)*3,2.2,1.5,i%2?'#ffd21a':'#f6b80e')}}
 else if(kind==='disc'){c.rotate(f*30);c.scale(1,.55);ell(c,0,0,5.5,5.2,'#cdb978');ell(c,.4,0,2.4,2.1,'#9a8448')}
 else if(kind==='seed'){c.rotate(Math.sin(f*9)*.3);c.beginPath();for(let k=0;k<7;k++){const an=-PI/2+(k-3)*.32;c.moveTo(0,0);c.lineTo(Math.cos(an)*6,Math.sin(an)*6)}c.strokeStyle='#fffdf6';c.lineWidth=1;c.stroke();ell(c,0,1,1.2,2,'#8a6a40')}
 else if(kind==='sap'){ell(c,0,0,3.2,2.6,'#fbf8ee');ell(c,-2,1.6,1.4,1.2,'#fbf8ee')}
 c.restore()}

return{pieces,PL:SP,KR,HMAP:{SKIN,HEAD,EYE,BODY,HATC,UNDER},HB,hurt,limp,shed,fxStep,fxDraw,proj,mix};
})();

