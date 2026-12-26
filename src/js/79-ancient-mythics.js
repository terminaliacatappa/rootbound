/*§§ =========================================================================
   79. Ancient forms of the 25 regular Mythics    (src/js/79-ancient-mythics.js)
   AMY = each Mythic (and its flowering and fruiting forms) is drawn as the
   real art, much bigger, with the marks of great age (a thick gnarled trunk,
   wide mossy roots, a fuller crown). No human ruins.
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
/* great age: a thick gnarled trunk sleeve behind the real art, wide mossy roots, and a fuller crown made from offset copies of the real art */
function sleeve(c,sp,th,rc){const bw=sp*.3,tw=Math.max(7,th*.04),h=th*.78;
 shadow(c,f=>{c.beginPath();c.moveTo(-bw*2.1,0);c.bezierCurveTo(-bw*1.4,-4,-bw*1.1,-h*.12,-bw*.9,-h*.3);c.bezierCurveTo(-bw*.6,-h*.55,-tw*1.3,-h*.8,-tw,-h);c.lineTo(tw,-h);c.bezierCurveTo(tw*1.3,-h*.8,bw*.6,-h*.55,bw*.9,-h*.3);c.bezierCurveTo(bw*1.1,-h*.12,bw*1.4,-4,bw*2.1,0);c.closePath();c.fillStyle=f||rc;c.fill()},2);
 c.save();c.globalAlpha=.3;c.strokeStyle='#2a1a0c';c.lineWidth=2;c.lineCap='round';for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*bw*.55,-4);c.bezierCurveTo(i*bw*.45,-h*.3,i*tw*.6,-h*.6,i*tw*.5,-h*.95);c.stroke()}c.restore()}
function age(c,t,b,a){const [s,sp,th,wood,rc]=a;
 c.lineCap='round';for(let i=0;i<7;i++){const sd=i%2?1:-1,L=sp*(.6+hh(i+1)*.7),y0=-1-hh(i)*3;shadow(c,f=>{c.strokeStyle=f||rc;c.lineWidth=(wood?16:9)-i;c.beginPath();c.moveTo(sd*sp*.1,y0-6);c.quadraticCurveTo(sd*L*.5,y0-8-hh(i+4)*8,sd*L,y0+1);c.stroke()},1.4)}
 for(let i=0;i<7;i++){const x=(hh(i+10)*2-1)*sp*1.1;ELL(c,x,-2-hh(i)*2,6+hh(i+3)*6,2.4+hh(i+5)*2,i%2?MOSS:MOSS2)}
 for(const [x,l,an] of[[-sp*.9,22,-.25],[sp*.8,20,.3]])fern(c,x,-1,l,an,'#4d8a3a',t)}
const draw=(c,t,k,b)=>{const a=AG[b],art=()=>{c.save();try{D()[k](c,t,CUR[0],CUR[1],CUR[2],CUR[3])}catch(e){}c.restore()};c.save();c.scale(a[0],a[0]);
 if(a[3])sleeve(c,a[1],a[2],a[4]);
 for(const [dx,sc] of[[-7,1.05],[7,1.05]]){c.save();c.translate(dx,0);c.scale(sc,sc);art();c.restore()}
 art();age(c,t,b,a);c.restore()};
const MAPX={};
for(const b of Object.keys(AG))for(const k of[b,b+'B',b+'F']){if(!D()[k])continue;MAPX[k]=((bb,kk)=>(c,t)=>draw(c,t,kk,bb))(b,k)}
return{AG,MAPX,keys:Object.keys(AG)}})();
Object.assign(ANC.MAP,AMY.MAPX);


/*§ App start: everything above has run; show the home screen. */
show('home');
