/*§§ =========================================================================
   79. Ancient forms of the 25 regular Mythics    (src/js/79-ancient-mythics.js)
   AMY = each Mythic (and its flowering and fruiting forms) is drawn as the
   real art, much bigger, with the marks of great age (mossy gnarled roots,
   bracket fungi, pale scars, lichen, ferns). No human ruins.
   Registered into ANC.MAP, so the battle draw hook, the Heartwood shop and
   ancWorn() treat them like the secrets' Ancient forms. Small battle boosts
   live in ANCB (73-tree-rings.js).
   ========================================================================= §§*/
const AMY=(()=>{
const {POLY,ELL,RECT,shadow,moss,fern,CUR,D,MOSS,MOSS2,MOSSD,LICH}=ANC.K;
const PI=Math.PI,S=Math.sin,C=Math.cos;
/* base Mythic -> [scale, root spread, trunk height, woody (trunk marks), root colour] */
const AG={ketapang:[1.8,46,230,1,'#6a4630'],lovi:[2.2,26,90,1,'#6a4630'],angsana:[1.9,40,110,1,'#5f5048'],pulai:[1.8,30,150,1,'#8a8a80'],shorea:[1.8,24,190,1,'#8a6a52'],fig:[1.45,190,120,1,'#8a7a66'],sakura:[1.9,34,120,1,'#4a3a3a'],baobab:[1.5,74,150,1,'#85796a'],socratea:[1.8,26,150,0,'#7a5a3a'],jelutong:[1.8,34,190,1,'#8a7a64'],betung:[2.3,40,0,0,'#6a8a3a'],slipper:[2.2,32,0,0,'#4a6a3a'],stonepine:[1.8,34,200,1,'#6a4c3c'],lepido:[1.8,30,210,1,'#6a583c'],meranti:[1.5,120,260,1,'#6a4630'],arjuna:[1.6,70,150,1,'#a09a90'],banksia:[1.9,34,160,1,'#5a4a3c'],neptune:[2.1,50,0,0,'#3e6a4a'],sequoia:[1.6,100,230,1,'#a05838'],bristlecone:[1.8,36,170,1,'#8a7a68'],olive:[1.9,50,110,1,'#7a6a58'],opuntia:[1.8,36,190,1,'#8a6a4a'],buroak:[1.8,48,150,1,'#5f5048'],giantkelp:[1.7,34,0,0,'#6a5a20'],kudzu:[2.1,36,0,0,'#4a7a32']};
const hh=n=>{const v=Math.sin(n*12.9898+3.3)*43758.5453;return v-Math.floor(v)};
/* the marks of great age, drawn in the plant's own (unscaled) units: base = [scale, spread, trunk, woody, rootcolour] */
function age(c,t,b,a,k){const [s,sp,th,wood,rc]=a;
 // gnarled roots creeping out over the ground, mossy
 c.lineCap='round';for(let i=0;i<7;i++){const sd=i%2?1:-1,L=sp*(.55+hh(i+1)*.65),y0=-1-hh(i)*3;shadow(c,f=>{c.strokeStyle=f||rc;c.lineWidth=12-i;c.beginPath();c.moveTo(sd*sp*.12,y0);c.quadraticCurveTo(sd*L*.5,y0-5-hh(i+4)*7,sd*L,y0+1);c.stroke()},1)}
 for(let i=0;i<9;i++){const x=(hh(i+10)*2-1)*sp*1.15;ELL(c,x,-2-hh(i)*3,6+hh(i+3)*7,2.6+hh(i+5)*2,i%2?MOSS:MOSS2)}
 for(const [x,l,an] of[[-sp*.9,26,-.25],[sp*.8,22,.3],[sp*.2,18,.05]])fern(c,x,-1,l*(s>1.6?1.1:1),an,'#4d8a3a',t);
 if(wood){
  // pale healed scars with new green growth, bracket fungi, lichen speckle, moss collar
  for(const [x,y,l] of[[-.07,.3,.34],[.06,.55,.3],[-.05,.74,.22]]){c.save();c.lineCap='round';c.translate(x*th*.5,-y*th);c.strokeStyle='#d8c8a4';c.lineWidth=3;c.beginPath();c.moveTo(0,0);c.lineTo(l*14,-l*th*.18);c.lineTo(-l*5,-l*th*.36);c.stroke();c.strokeStyle='#7aa04a';c.lineWidth=1.2;c.stroke();c.restore()}
  for(const [y,sd,r] of[[.22,-1,10],[.42,1,9],[.62,-1,8]]){c.save();c.translate(sd*Math.max(7,th*.03),-y*th);c.rotate(-.35*sd);ELL(c,0,0,r,r*.45,'#d0a46a');ELL(c,0,r*.25,r*.8,r*.18,'#a8784a');c.restore()}
  for(let i=0;i<12;i++)ELL(c,(hh(i+20)*2-1)*Math.max(8,th*.04),-8-hh(i+30)*th*.7,1.8+hh(i)*1.6,1.3,i%2?LICH:'#e8e4b0');
  moss(c,0,-th*.12,Math.max(16,sp*.5),6,7)}
 else for(let i=0;i<5;i++)ELL(c,(hh(i+40)*2-1)*sp*.7,-8-hh(i+50)*14,3+hh(i)*3,2,'#e8e4b0')}
const draw=(c,t,k,b)=>{const a=AG[b];c.save();c.scale(a[0],a[0]);c.save();try{D()[k](c,t,CUR[0],CUR[1],CUR[2],CUR[3])}catch(e){}c.restore();age(c,t,b,a,k);c.restore()};
const MAPX={};
for(const b of Object.keys(AG))for(const k of[b,b+'B',b+'F']){if(!D()[k])continue;MAPX[k]=((bb,kk)=>(c,t)=>draw(c,t,kk,bb))(b,k)}
return{AG,MAPX,keys:Object.keys(AG)}})();
Object.assign(ANC.MAP,AMY.MAPX);


/*§ App start: everything above has run; show the home screen. */
show('home');
