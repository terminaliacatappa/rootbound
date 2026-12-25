/*§§ =========================================================================
   55. Art: Reclaim (wrecks become husks)    (src/js/55-art-reclaim.js)
   RC kit and the husk engine of the Windmill Walker: wrecks of big
   humans and machines become root-bound husks that block the lane
   (rclTable, huskSpawn, huskTick).
   ========================================================================= §§*/
/* =====================================================================
   Rootbound art: Reclaim (Windmill Walker ability)  (Artist, 2026-12-23)
   When a big human or vehicle dies, fig roots seize the wreck and it stands
   as a root-bound HUSK that blocks the lane. Everything here is drawn with
   plain canvas calls, no images, no shadowBlur, no text, no faces.

   box = {x0,y0,x1,y1} is the dead unit's footprint at scale 1, feet at 0,0
         (y negative upwards). Get it once per unit type with RC.bbox(key,fn).
   opts = { mode, fn, box, hp, br, giant, seed }
     mode 'over'    draws the dead unit itself (fn(c) draws it, caller sets pose and
                    damage) weathered to grey-brown, then roots over it. Works on any
                    human or vehicle with no new art.
     mode 'machine' / 'car' / 'gear'   generic wreck shapes sized to the box, for when
                    the unit has no good frozen pose (jeeps, diggers, piles of gear).
     hp 0..1  husk health: roots thin out and leaves fall as it drops.
     br 0..1  crumble progress after it breaks (0 = standing). Draw it for ~0.6 s.
     giant    true for a dead mini boss: a wide root mound with a taller wreck on top.
   Calls (same transform as a unit: feet at 0,0, +x forward):
     RC.husk(c,t,opts)            standing / crumbling husk
     RC.rip(c,t,opts,f)           f 0..1: the Walker rips it out of the ground
     RC.hurl(c,t,opts,f)          f 0..1: tumbling through the air, roots trailing (draw at the
                                  projectile position, caller moves it along the arc)
     RC.impact(c,t,f,r)           f 0..1 landing burst of dust, chips and root spikes, radius r
     RC.squeeze(c,t,box,k)        roots cinching a human, draw right after the human; k 0..1
   Cost: a husk is about 60 path ops (up to 90 with a giant), the weathering is a cached colour
   remap. Up to 4 husks is well within budget.
   ===================================================================== */
const RC=(()=>{
const PI=Math.PI,TAU=PI*2;
const H=x=>{const v=Math.sin(x*12.9898+7.1)*43758.5453;return v-Math.floor(v)};
const hx2=n=>Math.max(0,Math.min(255,Math.round(n))).toString(16).padStart(2,'0');
const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]};
const mix=(a,b,f)=>{const A=rgb(a),B=rgb(b);return'#'+hx2(A[0]+(B[0]-A[0])*f)+hx2(A[1]+(B[1]-A[1])*f)+hx2(A[2]+(B[2]-A[2])*f)};
const BARK='#a8896a',BARK2='#6d5841',BARKH='#c4a98a',LEAF=['#24593a','#2e6e42','#3d8449','#55a057'];
function ell(c,x,y,rx,ry,f,rot=0){c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),rot,0,TAU);c.fillStyle=f;c.fill()}
function poly(c,pts,f){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();c.fillStyle=f;c.fill()}
function rr(c,x,y,w,h,r,f){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();c.fillStyle=f;c.fill()}
function line(c,x0,y0,x1,y1,w,col){c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.stroke()}
function leaf(c,x,y,len,wid,ang,f){c.save();c.translate(x,y);c.rotate(ang);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.5,-wid,len,0);c.quadraticCurveTo(len*.5,wid,0,0);c.fillStyle=f;c.fill();c.restore()}
function taper(c,p0,p1,p2,w0,w1,fill,grain){
 const N=9,L=[],R=[];
 for(let i=0;i<=N;i++){const s=i/N,u=1-s,x=u*u*p0[0]+2*u*s*p1[0]+s*s*p2[0],y=u*u*p0[1]+2*u*s*p1[1]+s*s*p2[1],
  dx=2*u*(p1[0]-p0[0])+2*s*(p2[0]-p1[0]),dy=2*u*(p1[1]-p0[1])+2*s*(p2[1]-p1[1]),d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,w=(w0+(w1-w0)*s)/2;
  L.push([x+nx*w,y+ny*w]);R.push([x-nx*w,y-ny*w])}
 poly(c,L.concat(R.reverse()),fill);
 if(grain){c.beginPath();c.moveTo((L[1][0]*.7+R[N-1][0]*.3),(L[1][1]*.7+R[N-1][1]*.3));for(let i=2;i<N;i++){const k=N-i;c.lineTo(L[i][0]*.7+R[k][0]*.3,L[i][1]*.7+R[k][1]*.3)}c.lineWidth=.9;c.strokeStyle=grain;c.stroke()}}
function coil(c,x0,y0,x1,y1,w,n,col,sh=0){
 const dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy)||1,ax=dx/d,ay=dy/d,nx=-ay,ny=ax;
 c.lineCap='round';c.strokeStyle=col;c.lineWidth=Math.max(1.8,w*.2);c.beginPath();
 for(let i=0;i<n;i++){const s=(i+.5+sh)/n,cx=x0+dx*s,cy=y0+dy*s;c.moveTo(cx-nx*w*.55-ax*3.5,cy-ny*w*.55-ay*3.5);c.quadraticCurveTo(cx+ax*1.5,cy+ay*1.5,cx+nx*w*.55+ax*3.5,cy+ny*w*.55+ay*3.5)}c.stroke()}

/* ---- weathering: colours drawn by the wreck go through a cached remap (grey-brown, duller, a little darker) ---- */
const WC=new Map();
function weather(col){
 if(typeof col!=='string')return col;let o=WC.get(col);if(o!==undefined)return o;
 let r,g,b,al=1,m;
 if(col[0]==='#'&&(col.length===7||col.length===4)){if(col.length===4){r=parseInt(col[1]+col[1],16);g=parseInt(col[2]+col[2],16);b=parseInt(col[3]+col[3],16)}else{[r,g,b]=rgb(col)}}
 else if((m=/^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:[ ,\/]+([\d.]+))?/.exec(col))){r=+m[1];g=+m[2];b=+m[3];if(m[4]!==undefined)al=+m[4]}
 else{WC.set(col,col);return col}
 const l=(r*.3+g*.59+b*.11);
 const k=.55;let R=r+(l-r)*k,G=g+(l-g)*k,B=b+(l-b)*k; // desaturate
 R=R*.86+122*.14;G=G*.86+110*.14;B=B*.86+84*.14; // pull toward dusty brown
 R*=.9;G*=.9;B*=.9;
 o=al<1?'rgba('+Math.round(R)+','+Math.round(G)+','+Math.round(B)+','+al+')':'#'+hx2(R)+hx2(G)+hx2(B);WC.set(col,o);return o}
const PROTO=typeof CanvasRenderingContext2D!=='undefined'?CanvasRenderingContext2D.prototype:null;let FS,SS;
function tint(c,on){
 if(!PROTO)return;if(!FS){FS=Object.getOwnPropertyDescriptor(PROTO,'fillStyle');SS=Object.getOwnPropertyDescriptor(PROTO,'strokeStyle')}
 if(on){Object.defineProperty(c,'fillStyle',{configurable:true,get(){return FS.get.call(c)},set(v){FS.set.call(c,weather(v))}});
  Object.defineProperty(c,'strokeStyle',{configurable:true,get(){return SS.get.call(c)},set(v){SS.set.call(c,weather(v))}})}
 else{delete c.fillStyle;delete c.strokeStyle}}

/* ---- footprint of a unit type: draws it once on a scratch canvas and scans the alpha ---- */
const BB=new Map();
function bbox(key,fn){
 if(BB.has(key))return BB.get(key);
 const cv=document.createElement('canvas');cv.width=760;cv.height=620;const g=cv.getContext('2d');g.translate(380,560);fn(g);
 const d=g.getImageData(0,0,760,620).data;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
 for(let y=0;y<620;y+=2)for(let x=0;x<760;x+=2)if(d[(y*760+x)*4+3]>40){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 const b=x1<0?{x0:-30,y0:-50,x1:30,y1:0}:{x0:x0-380,y0:y0-560,x1:x1-380,y1:Math.min(8,y1-560)};BB.set(key,b);return b}

/* ---- generic wreck shapes (all in their own weathered colours), box centre at x=0, sitting on y=0 ---- */
function wreck(c,mode,bx,t,seed){
 const w=bx.x1-bx.x0,h=-bx.y0,cx=(bx.x0+bx.x1)/2;
 c.save();c.translate(cx,0);
 if(mode==='machine'){
  rr(c,-w*.46,-h*.2,w*.92,h*.2,h*.08,'#4a4a46');for(let i=0;i<5;i++)ell(c,-w*.36+i*w*.18,-h*.1,h*.07,h*.07,'#6a6a62');
  rr(c,-w*.4,-h*.58,w*.62,h*.4,h*.05,'#b59a46');rr(c,-w*.4,-h*.58,w*.62,h*.06,h*.02,'#8c7634');
  rr(c,w*.02,-h*.92,w*.26,h*.38,h*.05,'#a98f40');poly(c,[[w*.06,-h*.86],[w*.24,-h*.86],[w*.22,-h*.62],[w*.06,-h*.62]],'#2b2f30');line(c,w*.06,-h*.86,w*.2,-h*.66,1,'#7a8a8c');
  c.lineCap='round';c.beginPath();c.moveTo(w*.2,-h*.5);c.quadraticCurveTo(w*.5,-h*.9,w*.55,-h*.55);c.lineWidth=h*.08;c.strokeStyle='#9c8538';c.stroke();
  c.beginPath();c.moveTo(w*.55,-h*.55);c.lineTo(w*.5,-h*.18);c.lineWidth=h*.06;c.stroke();poly(c,[[w*.44,-h*.2],[w*.56,-h*.2],[w*.54,-h*.04],[w*.4,-h*.06]],'#6b6a60')}
 else if(mode==='car'){
  ell(c,-w*.3,-h*.12,h*.15,h*.15,'#2f2f2c');ell(c,w*.3,-h*.08,h*.15,h*.12,'#2f2f2c');ell(c,-w*.3,-h*.12,h*.07,h*.07,'#77776c');ell(c,w*.3,-h*.08,h*.06,h*.05,'#77776c');
  rr(c,-w*.48,-h*.5,w*.96,h*.36,h*.08,'#5f7886');poly(c,[[-w*.22,-h*.5],[-w*.12,-h*.86],[w*.2,-h*.86],[w*.34,-h*.5]],'#6a8594');
  poly(c,[[-w*.16,-h*.54],[-w*.1,-h*.8],[w*.04,-h*.8],[w*.04,-h*.54]],'#2b3438');poly(c,[[w*.08,-h*.54],[w*.08,-h*.8],[w*.18,-h*.8],[w*.28,-h*.54]],'#2b3438');
  line(c,-w*.1,-h*.8,-w*.02,-h*.54,1,'#8fa0a6');rr(c,-w*.5,-h*.42,w*.08,h*.1,2,'#a89a62');rr(c,w*.42,-h*.38,w*.06,h*.1,2,'#8a4a3a');
  c.beginPath();c.moveTo(w*.1,-h*.5);c.lineTo(w*.36,-h*.72);c.lineTo(w*.4,-h*.46);c.closePath();c.fillStyle='#55707c';c.fill()}
 else{ // gear pile
  rr(c,-w*.46,-h*.34,w*.5,h*.34,2,'#9a7a4a');line(c,-w*.46,-h*.34,-w*.04,0,1.6,'#7a5e36');line(c,-w*.04,-h*.34,-w*.46,0,1.6,'#7a5e36');
  rr(c,-w*.36,-h*.64,w*.36,h*.3,2,'#a98852');line(c,-w*.36,-h*.5,-w*.0,-h*.5,1.4,'#7a5e36');
  ell(c,w*.24,-h*.2,h*.2,h*.2,'#2f2f2c');ell(c,w*.24,-h*.2,h*.09,h*.09,'#77776c');ell(c,w*.04,-h*.12,h*.13,h*.13,'#383834');ell(c,w*.04,-h*.12,h*.06,h*.06,'#77776c');
  rr(c,-w*.04,-h*.5,w*.5,h*.07,h*.03,'#7e8c92');c.beginPath();c.arc(-w*.18,-h*.7,h*.1,PI,0);c.closePath();c.fillStyle='#c0a040';c.fill();
  poly(c,[[w*.34,-h*.4],[w*.46,-h*.4],[w*.43,-h*.04],[w*.37,-h*.04]],'#6e7a74');rr(c,w*.1,-h*.72,w*.14,h*.1,2,'#6a5a3e')}
 c.restore()}

/* ---- the roots: ground grips, cinching bands, draped vines with leaves; scales with box and hp ---- */
function roots(c,t,bx,hp,br,seed,giant){
 const w=bx.x1-bx.x0,h=-bx.y0,cx=(bx.x0+bx.x1)/2,sk=1-br*.7;
 const n=Math.max(2,Math.round(2+hp*(giant?5:3)));
 // grips rising from the ground at the sides, curling over the wreck
 for(let i=0;i<n;i++){const side=i%2?1:-1,f=(i+.5)/n,gx=cx+side*(w*.34+H(seed+i)*w*.2),tx=cx+side*(w*.08+H(seed+i+9)*w*.12)+(H(seed+i*3)-.5)*w*.1,ty=-h*(.55+H(seed+i+4)*.38)*sk;
  taper(c,[gx,1],[gx-side*w*.1,-h*.34*sk],[tx,ty],Math.max(5,w*.1)*(.5+hp*.5),3,i%2?BARK:mix(BARK,BARK2,.35),BARK2);
  for(let k=-1;k<=1;k++)taper(c,[tx,ty],[tx+k*3,ty-3],[tx+k*7-side*4,ty+3],3.2,1.2,BARK,null)}
 // cinching bands across the wreck
 const nb=giant?3:2;for(let i=0;i<nb;i++){const y=-h*(.28+i*(.5/nb)+H(seed+i*7)*.08)*sk;coil(c,bx.x0+w*.08,y,bx.x1-w*.08,y+(H(seed+i)-.5)*6,Math.min(18,h*.16)*(.6+.4*hp),Math.round(w/11),BARK2,.3)}
 // draped vines with leaves
 const nv=Math.round(3+hp*5);for(let i=0;i<nv;i++){const x=bx.x0+w*(.1+.8*H(seed+i*2.3)),y0=-h*(.7+H(seed+i)*.3)*sk,len=h*(.25+H(seed+i+3)*.4)*(.4+hp*.6),sw=Math.sin(t*1.2+i)*1.5;
  c.beginPath();c.moveTo(x,y0);c.quadraticCurveTo(x+sw+(i%2?4:-4),y0+len*.5,x+sw,y0+len);c.lineWidth=1.8;c.strokeStyle='#6a5a46';c.lineCap='round';c.stroke();
  for(let k=0;k<3;k++)if(H(seed+i*5+k)<hp+.2)leaf(c,x+sw*(k/3)+(k%2?2:-2),y0+len*(.3+k*.25),7+H(i+k)*3,2.6,(k%2?.5:PI-.5)+Math.sin(t*1.5+i+k)*.15,LEAF[1+((i+k)%3)])}
 // a little crown of leaves on top
 const nl=Math.round(4+hp*8);for(let i=0;i<nl;i++){const a=-PI/2+(H(seed+i*1.7)-.5)*2.4;leaf(c,cx+(H(seed+i)-.5)*w*.5,-h*.9*sk+3,8+H(i+seed)*5,3,a+Math.sin(t*1.3+i)*.1,LEAF[1+(i%3)])}}
/* chips and dust for a crumbling husk */
function crumble(c,bx,br,seed){
 const w=bx.x1-bx.x0,h=-bx.y0,cx=(bx.x0+bx.x1)/2;
 for(let i=0;i<12;i++){const f=br,a=H(seed+i)*PI,vx=(H(seed+i+3)-.5)*w*.9,vy=-(h*.25+H(seed+i+6)*h*.35),x=cx+(H(seed+i+9)-.5)*w*.7+vx*f,y=-h*.3+vy*f+f*f*h*1.1,s=2+H(seed+i+12)*4;
  if(y>0)continue;c.save();c.translate(x,y);c.rotate(a+f*6);c.globalAlpha=Math.max(0,1-f*.9);rr(c,-s,-s*.6,s*2,s*1.2,1,i%3?'#8a7a62':'#6a6a62');c.restore()}
 c.save();c.globalAlpha=(1-br)*.45*Math.min(1,br*4);ell(c,cx,-h*.1,w*(.5+br*.5),h*(.12+br*.1),'#c4b48f');c.restore()}
const ground=(c,bx,hp,br)=>{const w=bx.x1-bx.x0,cx=(bx.x0+bx.x1)/2;ell(c,cx,2,w*.62,6,'rgba(60,40,20,.28)');
 ell(c,cx,1,w*.5,5*(1-br*.8)+2,BARK2);ell(c,cx,0,w*.42,4*(1-br*.8)+1.5,BARK);
 taper(c,[cx-w*.55,3],[cx-w*.3,-7*(1-br)],[cx,-3],10,6,BARK2,null);taper(c,[cx+w*.55,3],[cx+w*.3,-8*(1-br)],[cx,-3],10,6,BARK2,null)};

/* ---- the husk ---- */
function husk(c,t,o){
 const bx=o.box||{x0:-30,y0:-60,x1:30,y1:0},hp=o.hp==null?1:o.hp,br=o.br||0,seed=o.seed||0,giant=!!o.giant,w=bx.x1-bx.x0,h=-bx.y0,cx=(bx.x0+bx.x1)/2;
 c.save();
 if(giant){ // wide root mound the wreck sits on
  const mw=Math.max(w*1.5,130),mh=Math.max(h*.34,40)*(1-br*.8);
  ell(c,cx,3,mw*.62,8,'rgba(60,40,20,.3)');
  ell(c,cx,0,mw*.5,mh,BARK2);ell(c,cx,-mh*.1,mw*.44,mh*.86,BARK);
  for(let i=0;i<7;i++){const a=-PI*(.1+.8*i/6),x=cx+Math.cos(a)*mw*.46,y=Math.sin(a)*mh*.9;taper(c,[x,0],[x*.7+cx*.3,y*1.4],[cx+Math.cos(a)*mw*.12,y*1.2],9,4,i%2?BARK:mix(BARK,BARK2,.4),BARK2)}
  c.translate(0,-mh*.6*(1-br))}
 else ground(c,bx,hp,br);
 c.translate(0,br*h*.3);c.scale(1,1-br*.45);c.globalAlpha=1-br*br*.85;
 c.save();tint(c,true);c.rotate(.035);
 try{if(o.mode==='over'&&o.fn)o.fn(c);else wreck(c,o.mode||'gear',bx,t,seed)}finally{tint(c,false);c.restore()}
 roots(c,t,bx,hp,br,seed,giant);
 if(hp<.45&&!br){c.beginPath();c.moveTo(cx-w*.1,-h*.7);c.lineTo(cx-w*.02,-h*.5);c.lineTo(cx-w*.12,-h*.36);c.lineTo(cx-w*.04,-h*.2);c.lineWidth=1.3;c.strokeStyle='rgba(30,20,10,.7)';c.stroke()} // crack
 c.restore();c.save();if(br>0)crumble(c,bx,br,seed);c.restore()}
/* the Walker tears the husk out of the ground */
function rip(c,t,o,f){
 const bx=o.box,w=bx.x1-bx.x0,h=-bx.y0,cx=(bx.x0+bx.x1)/2,lift=f*h*.55;
 // anchoring roots stretch, thin and snap
 for(let i=0;i<6;i++){const gx=cx+(i-2.5)*w*.16,sn=f>.55+H(i)*.35;
  taper(c,[gx,1],[gx+(H(i)-.5)*6,-lift*.5],[gx*.8+cx*.2,-lift+4],sn?5:7*(1-f*.5),sn?2:4,BARK2,null)}
 ell(c,cx,0,w*(.5+f*.4),5+f*5,'rgba(196,180,143,'+(.5-f*.3)+')');
 c.save();c.translate(0,-lift);c.rotate(-f*.12);husk(c,t,Object.assign({},o,{hp:o.hp==null?1:o.hp}));c.restore()}
/* tumbling through the air; root tails and leaves stream behind (travel is toward +x) */
function hurl(c,t,o,f){
 const bx=o.box,w=bx.x1-bx.x0,h=-bx.y0,cx=(bx.x0+bx.x1)/2,cy=-h*.5;
 for(let i=0;i<4;i++){const ph=t*5+i*1.7,L=w*(.9+H(i)*.5);c.beginPath();c.moveTo(cx-w*.2,cy+(i-1.5)*h*.12);c.bezierCurveTo(cx-L*.4,cy+(i-1.5)*h*.12+Math.sin(ph)*8,cx-L*.7,cy+(i-1.5)*h*.2+Math.cos(ph)*10,cx-L,cy+(i-1.5)*h*.25+Math.sin(ph+1)*12);c.lineWidth=5-i*.7;c.strokeStyle=i%2?BARK:BARK2;c.lineCap='round';c.stroke()}
 for(let i=0;i<7;i++){const d=w*(.5+H(i+4)*1.1),y=cy+(H(i+9)-.5)*h*.9,sp=t*6+i;leaf(c,cx-d,y+Math.sin(sp)*4,8,3,sp,LEAF[1+i%3])}
 c.save();c.translate(cx,cy);c.rotate(f*TAU*1.25);c.translate(-cx,-cy);husk(c,t,Object.assign({},o,{hp:1,br:0}));c.restore()}
/* landing: dust ring, chips, root spikes (r = radius in units) */
function impact(c,t,f,r){
 const a=1-f;
 c.save();c.globalAlpha=a*.55;c.lineWidth=5*a+1;c.strokeStyle='#d6c7a0';c.beginPath();c.ellipse(0,-2,r*(.25+f*.75),r*(.06+f*.1),0,0,TAU);c.stroke();ell(c,0,-3,r*(.2+f*.6),r*.1*(1-f*.4),'rgba(214,199,160,.45)');c.restore();
 for(let i=0;i<9;i++){const an=PI*(1.1+.8*i/8),sp=r*(.5+H(i)*.6),x=Math.cos(an)*sp*f,y=Math.sin(an)*sp*f*1.1+f*f*r*.5;if(y>0)continue;c.save();c.translate(x,y);c.rotate(f*7+i);c.globalAlpha=a;rr(c,-3,-2,6,4,1,i%2?'#8a7a62':'#6a6a62');c.restore()}
 const grow=Math.min(1,f*3),shrink=f<.6?1:1-(f-.6)/.4;
 for(let i=0;i<7;i++){const x=(i-3)*r*.2,hh=r*(.35+H(i+2)*.35)*grow*shrink;if(hh<2)continue;taper(c,[x,1],[x+(H(i)-.5)*10,-hh*.5],[x+(H(i+5)-.5)*14,-hh],8,2,i%2?BARK:BARK2,null)}}
/* roots cinching a human: draw right after the human, same transform. No distortion of the human, no gore. */
function squeeze(c,t,box,k=1){
 const w=box.x1-box.x0,h=-box.y0,cx=(box.x0+box.x1)/2,rx=w*.42;
 // two roots climb from the ground
 for(const s of[-1,1])taper(c,[cx+s*rx*1.2,1],[cx+s*rx*1.5,-h*.2],[cx+s*rx*.9,-h*.3],5,3,s>0?BARK:BARK2,null);
 for(let i=0;i<3;i++){const y=-h*(.22+i*.24),p=1+Math.sin(t*6+i*1.7)*.12*k,ry=Math.max(3.5,w*.1),rw=rx*(1-.14*k)*p;
  c.beginPath();c.ellipse(cx,y,rw,ry,0,.08*PI,.92*PI);c.lineWidth=(4.5+k*2.2)*p;c.strokeStyle=i%2?BARK:BARK2;c.lineCap='round';c.stroke();
  c.beginPath();c.ellipse(cx,y-.8,rw,ry,0,.12*PI,.88*PI);c.lineWidth=1;c.strokeStyle=BARKH;c.stroke();
  // pressure ticks at the band ends
  c.beginPath();for(const s of[-1,1]){c.moveTo(cx+s*(rw+5),y-3);c.lineTo(cx+s*(rw+1.5),y-1);c.moveTo(cx+s*(rw+6),y+2);c.lineTo(cx+s*(rw+2),y+1.5)}c.lineWidth=1.3;c.strokeStyle='rgba(60,40,20,.55)';c.stroke()}
 leaf(c,cx+rx*.9,-h*.5,7,2.6,-.9+Math.sin(t*2)*.15,LEAF[2]);leaf(c,cx-rx*.9,-h*.7,7,2.6,PI+.9,LEAF[1])}
return{bbox,husk,rip,hurl,impact,squeeze,weather,meta:{note:'see header'}}})();

/* ---------- Reclaim engine (Windmill Walker secret): wrecks of big humans and machines become root-bound husks ---------- */
const RCL_KEY='windmill';
const RCL_DBG=0;
for(const k in H){const d=H[k];if(!d.vehicle&&!/camel|horse|donkey|cart/i.test(k+" "+(d.n||""))&&/rider|biker|quad|excavator|combine|mixer|feller|trawl|harvester|crane|loader|crawler|sampan|longtail|snowmobile|jeep|digger|driller|piledriver|hauler|dozer|buggy|boat|scooter|truck|tractor/i.test(k+' '+(d.n||'')))d.vehicle=1}
function rclTable(pot){const t={team:{life:8,hpPct:20,max:2},field:{life:15,hpPct:40,max:4,sq:2,sqB:.4,cap:25,capB:6,giant:4},thr:{every:22,pct:18,r:130,min:900,push:60,wait:6,clod:30}};
 if(pot>=2){Object.assign(t.field,{life:18,hpPct:50,max:5,sq:3,sqB:.6,giant:5});Object.assign(t.thr,{every:19,pct:22,r:150})}
 if(pot>=3)Object.assign(t.team,{life:11,hpPct:28,max:3});
 if(pot>=7){Object.assign(t.team,{life:14,hpPct:36,max:4});Object.assign(t.field,{life:22,hpPct:60,max:6,sq:4,sqB:.8,giant:6});Object.assign(t.thr,{every:15,pct:30,r:180,min:1800})}
 return t}
const HK={husk:{mode:'gear',box:{x0:-26,y0:-60,x1:26,y1:0}},huskb:{mode:'machine',box:{x0:-40,y0:-80,x1:40,y1:0}},huskv:{mode:'car',box:{x0:-48,y0:-64,x1:48,y1:0}},huskg:{mode:'machine',giant:true,box:{x0:-60,y0:-110,x1:60,y1:0}}};
for(const k in HK)DRAW[k]=(c,t,w,a,d)=>RC.husk(c,t,{mode:HK[k].mode,box:HK[k].box,giant:HK[k].giant,hp:1,seed:7});
for(const k in HK){AMETA[k]={hb:HK[k].giant?120:70,ps:2,lc:'#5aa04a'};if(P[k])Object.assign(P[k],AMETA[k])}
function rclMode(){if(RCL_DBG)return RCL_DBG;if(fOn(RCL_KEY))return 2;return B.defs&&B.defs[RCL_KEY]?1:0}
function rclPar(){const D=B.defs&&B.defs[RCL_KEY];return D&&D.fx&&D.fx.reclaim&&D.fx.reclaim.team?D.fx.reclaim:rclTable(0)}
function rcs(){return B.rcs||(B.rcs={made:0,giant:0,standT:0,heldT:0,sqDmg:0,thrHits:0,thrDmg:0,throws:0,clods:0,shattered:0,expired:0,killed:0,skipSmall:0})}
function rclRelease(q){return dmAs(dmHost(RCL_KEY),()=>rclRelease0(q))}
function rclRelease0(q){const tb=rclTable(0).thr.min,hs=B.them.filter(h=>!h.dead&&Math.abs(h.x-q.x)<130);if(!hs.length)return;const tot=Math.min(q.bank,8*tb),per=tot/hs.length;for(const h of hs)hit(h,per,null,{noKb:1,quiet:1});rcs().bank=(rcs().bank||0)+tot}
function huskKill(q,why){if(q.husk&&!q.rk){q.rk=1;if(q.bank>0&&why!=='thrown')rclRelease(q);const r=rcs();r.standT+=B.t-q.born;if(why==='slam')r.shattered++;else if(q.life<=0)r.expired++;else r.killed++}q.hp=0;q.dead=1;q.expd=1;q.kb=.3;q.kbV=0;for(let i=0;i<6;i++)B.fx.push({leaf:1,x:q.x+(Math.random()-.5)*40,y:GY-30,vx:(Math.random()-.5)*120,vy:-60,life:.8,col:'#6a5a3e',rot:Math.random()*6})}
function huskSpawn(o){return dmAs(dmHost(RCL_KEY),()=>huskSpawn0(o))}
function huskSpawn0(o){const m=rclMode();if(!m||o.host>0||o.def.final)return;const boss=!!o.def.boss;if(!(o.big||o.def.vehicle||boss))return;if(boss&&m!==2)return;if(o.x<EB+150)return;
 const R=rclPar(),c=m===2?R.field:R.team;let live=B.us.filter(q=>q.husk&&!q.dead);
 if(!boss)while(live.length>=c.max){live.sort((a,b)=>a.born-b.born);huskKill(live.shift())}
 const hk=boss?'huskg':o.def.vehicle?'huskv':o.big?'huskb':'husk',q=mk(P[hk],hk,0,o.x);rcs().made++;if(boss)rcs().giant++;q.husk=1;q.dmK=dmHost(RCL_KEY);q.giant=boss;q.born=B.t;q.life=boss?c.giant:c.life;q.hp=q.max=Math.round(hmx(o)*(boss?.25:c.hpPct/100));q.sq=m===2;q.sqP=(c.sq||0)*(boss?2:1)*1.5;q.sqB=(c.sqB||0)*(boss?2:1)*1.5;q.cap=c.cap||25;q.capB=c.capB||6;q.sqd=new Map();q.y=0;B.us.push(q);if(m===2){const nw=Math.floor(B.t);if(B.rhW!==nw){B.rhW=nw;B.rhN=0}if(B.rhN++<3){const hp=boss?.06:.02;for(const a of B.us)if(!a.dead&&!a.husk&&!a.owner&&Math.abs(a.x-o.x)<320){rcs().healN=(rcs().healN||0)+1;healFx(a,a.max*hp)}}}
 float(o.x,GY-90,boss?'Giant husk!':'Reclaimed!','#5aa04a');for(let i=0;i<8;i++)B.fx.push({leaf:1,x:o.x+(Math.random()-.5)*50,y:GY-20-Math.random()*40,vx:(Math.random()-.5)*60,vy:-30,life:.9,col:'#4a9a3a',rot:Math.random()*6})}
function huskBreakNear(x,r){for(const q of B.us)if(q.husk&&!q.dead&&Math.abs(q.x-x)<=r)huskKill(q,'slam')}
function huskThrow(u,q,T,clod){const fo=B.them.filter(h=>!h.dead&&u.x-h.x>=0&&u.x-h.x<=1000);if(!fo.length)return false;let bt=fo[0],bn=-1;for(const h of fo){const n=fo.filter(z=>Math.abs(z.x-h.x)<T.r).length;if(n>bn){bn=n;bt=h}}
 const tx=bt.x,gi=q&&q.giant,rr=clod?100:T.r*(gi?1.4:1),x0=q?q.x:u.x-40;const bk0=q?Math.min(q.bank||0,8*T.min):0;if(q)huskKill(q,'thrown');
 B.proj.push({x0,x1:tx,y:GY-90,t:0,dur:.8+Math.abs(x0-tx)/1800,col:"#6a5a3e",hurl:1,hm:gi?'machine':'gear',fn:()=>{const hsn=B.them.filter(h=>!h.dead&&Math.abs(h.x-tx)<=rr).length,per=hsn?bk0/hsn:0;if(bk0>0)rcs().bank=(rcs().bank||0)+bk0;for(const h of B.them){if(h.dead||Math.abs(h.x-tx)>rr)continue;const bs=h.def.boss||h.def.final;let d=Math.max(T.min,hmx(h)*(bs?T.pct/3:T.pct)/100)*(gi?2:1)*(clod?T.clod/100:1);d+=per;hit(h,d,u,{proj:1,noKb:1});rcs().thrHits++;rcs().thrDmg+=d;push(h,T.push)}if(Math.abs(tx-(EB+50))<=rr)hitBase(B.eb,600,0);B.shake=.25;B.fx.push({ring:1,x:tx,y:GY-6,vx:0,vy:0,life:.5,r:rr*.7,col:'160,130,70'});for(let i=0;i<10;i++)B.fx.push({leaf:1,x:tx+(Math.random()-.5)*rr,y:GY-20,vx:(Math.random()-.5)*160,vy:-90,life:.8,col:i%2?'#6a5a3e':'#4a9a3a',rot:Math.random()*6})}});if(clod)rcs().clods++;else rcs().throws++;u.a=1;float(u.x,GY-(u.def.hb||54)-20,clod?'Root clod!':'Wreck throw!','#e8c060');return true}
function huskTick(dt){let hold=0;for(const q of B.us){if(!q.husk||q.dead)continue;if(B.them.some(h=>!h.dead&&h.x<q.x&&q.x-h.x<90))hold=1;q.life-=dt;q.max=q.hp;if(q.life<=0){huskKill(q);continue}
 for(const h of B.them){if(h.dead)continue;const bs=h.def.boss||h.def.final;if(bs&&Math.abs(h.x-q.x)<40){huskKill(q,'slam');break}
  if(!q.sq||Math.abs(h.x-q.x)>30||h.def.fly||h.def.flying)continue;const rate=bs?q.sqB:q.sqP,capT=hmx(h)*(bs?q.capB:q.cap)/100,got=q.sqd.get(h)||0;if(got>=capT)continue;const dm=Math.min(hmx(h)*rate/100*dt,capT-got);q.sqd.set(h,got+dm);rcs().sqDmg+=dm;dmAs(dmKey(q),()=>hit(h,dm,null,{quiet:1,noKb:1,noFx:1}))}}
 if(hold)rcs().heldT+=dt;
 for(const u of B.us){if(u.k!==RCL_KEY||u.dead)continue;const T=((u.fx.reclaim||{}).thr)||rclTable(0).thr;u.thT=(u.thT===undefined?Math.min(T.every,8):u.thT)-dt*Math.min(6,1+.15*B.us.filter(z=>z.husk&&!z.dead).length);if(u.thT>0||B.t-(u.thLast===undefined?-99:u.thLast)<7)continue;
  const hs=B.us.filter(q=>q.husk&&!q.dead).sort((a,b)=>Math.abs(a.x-u.x)-Math.abs(b.x-u.x));
  if(hs.length){if(huskThrow(u,hs[0],T,false)){u.thT=T.every;u.thW=0;u.thLast=B.t}else u.thT=.5}
  else u.thT=.5}}
