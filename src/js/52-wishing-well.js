/*§§ =========================================================================
   52. The Wishing Well, cultivars and decorations    (src/js/52-wishing-well.js)
   Dewdrop gacha for cosmetics: cultivars, morphs and decorations (GCULT,
   GMORPH, GORN, DECINFO), recolouring, pulls (wPull), the bud-and-bloom
   animation and Grove X painted decoration loading.
   ========================================================================= §§*/
/* ---------- the Wishing Well: a Grove-only gacha paid in Dewdrops ---------- */
/* Dewdrops come only from visitors: Common 1, Uncommon 2, Rare 5, Legendary 15; +10 the first time a visitor ever comes; x1.5 (rounded up) in rain and storms */
const WDROP={C:1,U:2,R:5,L:15},WFIRST=10,WPRICE=50,WPRICE10=450,WPITY=60,WMAXO=5,WMAXM=3;
const WTIER={C:{n:'Common',p:60,col:'#7a8a6a',back:5},R:{n:'Rare',p:28,col:'#3d8fd0',back:12},E:{n:'Epic',p:10,col:'#8a4fc4',back:30},M:{n:'Mythic',p:2,col:'#d9a21f',back:80}};
const WKIND={o:40,c:35,m:25},WKN={o:'Ornament',c:'Cultivar',m:'Morph'};
/* a morph shows in this share of its visitor's arrivals, by morph level 1 to 3 */
const WMCH=[0,.05,.08,.12];

/* cultivars: real forms of plants. r = recolour rules: h hue range, s min saturation, then the new look */
const GCULT=[
 {id:'bluepea_w',k:'bluepea',n:'White butterfly pea',c:"'Alba'",t:'C',r:[{h:[195,265],to:'white'}]},
 {id:'ixora_y',k:'ixora',n:'Yellow ixora',c:'var. lutea',t:'C',r:[{h:[340,18],to:{h:48,s:1,l:.08}}]},
 {id:'bougain_w',k:'bougain',n:'White bougainvillea',c:"'Alba'",t:'C',r:[{h:[295,350],to:'white'}]},
 {id:'pandan_v',k:'pandan',n:'Variegated pandan',c:"'Variegata'",t:'C',r:[{h:[75,170],to:'var'}]},
 {id:'lotus_w',k:'lotus',n:'White lotus',c:'white form',t:'C',r:[{h:[300,355],to:'white'}]},
 {id:'azalea_w',k:'azalea',n:'White satsuki azalea',c:'white form',t:'C',r:[{h:[320,358],to:'white'}]},
 {id:'orchid_w',k:'orchid',n:'White cattleya',c:'alba form',t:'C',r:[{h:[262,312],to:'white'}]},
 {id:'melastoma_w',k:'melastoma',n:'White senduduk',c:'white form',t:'C',r:[{h:[285,320],to:'white'}]},
 {id:'torch_w',k:'torch',n:'White torch ginger',c:'white form',t:'C',r:[{h:[325,358],to:'white'}]},
 {id:'wisteria_w',k:'wisteria',n:'White wisteria',c:"'Shiro-noda'",t:'R',r:[{h:[245,290],to:'white'}]},
 {id:'ajisai_p',k:'ajisai',n:'Pink hydrangea',c:'pink form',t:'R',r:[{h:[195,275],to:{h:332,s:.9,l:.06}}]},
 {id:'banana_v',k:'banana',n:'Variegated banana',c:"'Ae Ae'",t:'R',r:[{h:[55,135],to:'var'}]},
 {id:'tsubaki_w',k:'tsubaki',n:'White camellia',c:"'Alba Plena'",t:'R',r:[{h:[325,360],to:'white'},{h:[0,12],to:'white'}]},
 {id:'peony_y',k:'peony',n:'Yellow tree peony',c:"'High Noon'",t:'R',r:[{h:[305,358],to:{h:50,s:.95,l:.1}}]},
 {id:'bougain_o',k:'bougain',n:'Orange bougainvillea',c:"'California Gold'",t:'R',r:[{h:[295,350],to:{h:28,s:1,l:.04}}]},
 {id:'momiji_g',k:'momiji',n:'Golden Japanese maple',c:"'Katsura'",t:'E',r:[{h:[345,35],to:{h:44,s:.95,l:.12}}]},
 {id:'agave_v',k:'agave',n:'Variegated agave',c:"'Marginata'",t:'E',r:[{h:[150,230],s:.06,to:'var',grey:1}]},
 {id:'hoya_v',k:'hoya',n:'Variegated hoya',c:"'Krimson Queen'",t:'E',r:[{h:[70,170],to:'var'}]},
 {id:'pine_g',k:'pine',n:'Golden black pine',c:"'Ogon'",t:'E',r:[{h:[95,175],to:{h:52,s:.9,l:.1}}]},
 {id:'ginkgo_v',k:'ginkgo',n:'Variegated ginkgo',c:"'Variegata'",t:'E',r:[{h:[60,150],to:'var'}]},
 {id:'sakura_g',k:'sakura',n:'Green-flowered sakura',c:"'Gyoiko'",t:'M',r:[{h:[310,360],to:{h:74,sa:.62,l:-.06}},{h:[0,8],to:{h:74,sa:.62,l:-.06}}]},
 {id:'peony_b',k:'peony',n:'Black tree peony',c:"'Black Panther'",t:'M',r:[{h:[300,358],to:{h:345,s:1,l:-.32}}]},
 {id:'banana_r',k:'banana',n:'Ruby banana',c:"'Siam Ruby'",t:'M',r:[{h:[50,140],to:{h:350,s:.85,l:-.1}}]}];
const GCV={};GCULT.forEach(c=>GCV[c.id]=c);

/* morphs: real colour forms that turn up in wild animals */
const GMORPH={alb:{n:'Albino',d:'no dark pigment at all, so it is white with pink eyes'},leu:{n:'Leucistic',d:'pale or white, but with normal dark eyes'},mel:{n:'Melanistic',d:'extra dark pigment, so it is almost black'},xan:{n:'Golden',d:'a xanthic form, flushed yellow and gold'},ery:{n:'Red',d:'an erythristic form, flushed red'},blu:{n:'Blue',d:'missing its yellow pigment, so it looks blue-grey'}};
function gMorphsOf(v){const n=v.n.toLowerCase(),a=v.a;
 if(/tiger|reindeer|wolf|sika|serow|macaque|langur/.test(n))return['leu','mel'];if(/jaguar|leopard/.test(n))return['mel','alb'];if(/arctic fox/.test(n))return['blu','alb'];if(/polar bear|snowy owl|arctic hare/.test(n))return['alb','mel'];if(/sun bear|black bear/.test(n))return['xan','alb'];if(/otter/.test(n))return['leu','alb'];
 if(a==='bird'||a==='gbird'||a==='wader')return['leu','mel'];if(['lizard','snake','croc','turtle'].includes(a))return['alb','xan'];if(a==='frog')return['alb','blu'];if(a==='fish')return['alb','xan'];
 if(['bug','beetle','bfly','dfly','stick','spider','scorp'].includes(a))return['mel','xan'];if(['worm','seg','snail','crab'].includes(a))return['alb','ery'];return['alb','mel']}
const WMT={C:'C',U:'R',R:'E',L:'M'};
const GMV={};function gMorphV(v,mt){const id=v.id+'~'+mt;return GMV[id]||(GMV[id]=Object.assign({},v,{id,fxid:v.id,base:v.id,morph:mt,n:GMORPH[mt].n+' '+v.n.charAt(0).toLowerCase()+v.n.slice(1)}))}
/* names that start with a proper noun keep their capital */
function gMorphName(v,mt){const nm=/^[A-Z][a-z]+['’]?s?\b/.test(v.n)&&/^(Malayan|Sunda|Bornean|Bengal|Indian|Japanese|Asian|Asiatic|Arctic|Norway|Arabian|Wallace|Rajah|Raffles|Storm|Whitehead|Javan|Kinabalu|South|Allosaurus|Stegosaurus|Brachiosaurus|Archaeopteryx|Dimetrodon|Lystrosaurus|Meganeura|Arthropleura|Pulmonoscorpius|Anchiornis|Aurornis|Hylonomus|Mazothairos|Gila)/.test(v.n)?v.n:v.n.charAt(0).toLowerCase()+v.n.slice(1);return GMORPH[mt].n+' '+nm}

/* ornaments: cosmetic only, no group effect. h = height for draw order (0 = flat), bw = half width */
const GORN={
 stones:{n:'Stepping stones',t:'C',h:0,bw:34,d(c){for(const [x,y,r] of[[-26,1,7],[-9,-1,6.5],[8,1,7],[25,-1,6]]){ell(c,x,y+1.2,r,r*.42,'rgba(0,0,0,.18)');ell(c,x,y,r,r*.4,'#a8a196');ell(c,x-1.5,y-.8,r*.55,r*.18,'#c4bdb0')}}},
 bench:{n:'Wooden bench',t:'C',h:18,bw:24,d(c){for(const x of[-17,13])rr(c,x,-10,4,10,1,'#6a4a2c');rr(c,-22,-13,44,4,1.5,'#9a6a3e');rr(c,-22,-22,44,3.2,1.5,'#8a5c34');for(const x of[-17,13])rr(c,x+1,-22,2.4,10,1,'#6a4a2c')}},
 pots:{n:'Clay pots',t:'C',h:14,bw:18,d(c){for(const [x,s] of[[-9,1],[6,.8],[15,.6]]){c.fillStyle='#b8643a';c.beginPath();c.moveTo(x-6*s,-12*s);c.lineTo(x+6*s,-12*s);c.lineTo(x+4.5*s,0);c.lineTo(x-4.5*s,0);c.closePath();c.fill();rr(c,x-7*s,-14*s,14*s,3*s,1,'#c8744a');ell(c,x,-15*s,5*s,4*s,'#5a9a3a')}}},
 can:{n:'Watering can',t:'C',h:12,bw:14,d(c){rr(c,-8,-11,14,11,2,'#5a8a9a');c.strokeStyle='#4a7a8a';c.lineWidth=2;c.beginPath();c.moveTo(6,-6);c.lineTo(14,-14);c.stroke();ell(c,14.5,-14.5,2.2,1.2,'#4a7a8a');c.beginPath();c.arc(-1,-12,5,Math.PI,0);c.stroke()}},
 barrel:{n:'Rain barrel',t:'C',h:24,bw:12,d(c){rr(c,-10,-24,20,24,4,'#7a5232');for(const y of[-19,-6])rr(c,-10.5,y,21,2,1,'#4a4440');ell(c,0,-24,10,2.6,'#4a6a80');ell(c,-3,-24.5,4,1,'#8ab4d0')}},
 lantern:{n:'Stone lantern',t:'R',h:40,bw:12,d(c){rr(c,-8,-5,16,5,1,'#8a877e');rr(c,-3,-22,6,17,1,'#9a968c');rr(c,-7,-28,14,6,1,'#8a877e');rr(c,-5.5,-35,11,7,1,'#a19d92');rr(c,-3,-33.5,6,4,1,'#f2d27a');c.fillStyle='#7e7b72';c.beginPath();c.moveTo(-11,-35);c.quadraticCurveTo(0,-44,11,-35);c.closePath();c.fill();ell(c,0,-42,2,2,'#7e7b72')}},
 well:{n:'Kampung well',t:'R',h:32,bw:16,d(c){rr(c,-13,-12,26,12,2,'#a8a196');for(let i=0;i<4;i++)rr(c,-13+i*6.6,-12,6,12,1,i%2?'#9a948a':'#b3ad a2'.replace(' ',''));for(const x of[-11,9])rr(c,x,-32,2.4,20,1,'#6a4a2c');rr(c,-13,-33,26,2.6,1,'#6a4a2c');c.strokeStyle='#8a7a5a';c.lineWidth=.8;c.beginPath();c.moveTo(0,-31);c.lineTo(0,-20);c.stroke();rr(c,-2.5,-20,5,5,1,'#7a5232');ell(c,0,-12,10,2,'#3a4a5a')}},
 sign:{n:'Wooden signpost',t:'R',h:36,bw:12,d(c){rr(c,-1.5,-34,3,34,1,'#6a4a2c');c.fillStyle='#a8784a';c.beginPath();c.moveTo(-12,-31);c.lineTo(8,-31);c.lineTo(13,-27);c.lineTo(8,-23);c.lineTo(-12,-23);c.closePath();c.fill();c.beginPath();c.moveTo(12,-21);c.lineTo(-8,-21);c.lineTo(-13,-17);c.lineTo(-8,-13);c.lineTo(12,-13);c.closePath();c.fillStyle='#9a6a3e';c.fill()}},
 arch:{n:'Trellis arch',t:'R',h:60,bw:22,d(c){c.strokeStyle='#8a6a42';c.lineWidth=2.4;c.beginPath();c.moveTo(-18,0);c.lineTo(-18,-38);c.quadraticCurveTo(0,-62,18,-38);c.lineTo(18,0);c.stroke();for(let i=0;i<16;i++){const a=Math.PI*(i/15),x=-18*Math.cos(a),y=i<1||i>14?-20:-38-14*Math.sin(a);ell(c,x+(i%2?1.5:-1.5),y,3,2,i%3?'#5a9a3a':'#4a8a32');if(i%3===1)ell(c,x,y-2,1.6,1.6,'#f0a0c0')}for(const x of[-18,18])for(let y=-6;y>-36;y-=7)ell(c,x+(y%14?2:-2),y,2.6,1.8,'#5a9a3a')}},
 hammock:{n:'Rope hammock',t:'R',h:30,bw:26,d(c){for(const x of[-24,22])rr(c,x,-30,3,30,1,'#6a4a2c');c.strokeStyle='#c8b080';c.lineWidth=1;c.beginPath();c.moveTo(-22,-26);c.quadraticCurveTo(0,-4,23,-26);c.stroke();c.fillStyle='#d8a060';c.beginPath();c.moveTo(-16,-20);c.quadraticCurveTo(0,-4,17,-20);c.quadraticCurveTo(0,-9,-16,-20);c.fill()}},
 barrow:{n:'Wheelbarrow',t:'R',h:14,bw:18,d(c){ell(c,12,-4,4.5,4.5,'#4a4440');ell(c,12,-4,1.6,1.6,'#8a8070');c.fillStyle='#6a8a9a';c.beginPath();c.moveTo(-10,-14);c.lineTo(15,-14);c.lineTo(11,-6);c.lineTo(-6,-6);c.closePath();c.fill();c.strokeStyle='#6a4a2c';c.lineWidth=1.6;c.beginPath();c.moveTo(-8,-8);c.lineTo(-20,-12);c.stroke();ell(c,2,-15,8,2.4,'#7a5232')}},
 koi:{n:'Koi pond',t:'E',h:0,bw:40,d(c){ell(c,0,2,40,8.5,'#6a8a7a');ell(c,0,1,35,6.5,'#3a6a8a');ell(c,-12,0,6,1.3,'#9ac8e0');for(const [x,y,col] of[[-6,2,'#f07a2a'],[10,0,'#f4f0e8'],[18,3,'#e85a2a']]){ell(c,x,y,4,1.4,col);ell(c,x-4,y,1.6,1,col)}ell(c,22,-1,5,2,'#4a9a3a');ell(c,-26,1,4,1.6,'#4a9a3a');for(const x of[-38,34])ell(c,x,1,4,2.4,'#9a948a')}},
 moongate:{n:'Moon gate',t:'E',h:70,bw:30,d(c){c.fillStyle='#e8e2d4';c.beginPath();c.rect(-30,-66,60,66);c.arc(0,-30,22,0,Math.PI*2,true);c.fill('evenodd');rr(c,-32,-70,64,5,2,'#5a5a62');c.strokeStyle='#cfc8b8';c.lineWidth=1.4;c.beginPath();c.arc(0,-30,22,0,Math.PI*2);c.stroke();ell(c,-26,-4,4,3,'#5a9a3a');ell(c,27,-3,5,3,'#5a9a3a')}},
 boardwalk:{n:'Boardwalk',t:'E',h:0,bw:46,d(c){for(let i=0;i<12;i++)rr(c,-46+i*7.8,-3,7,6,1,i%2?'#a8784a':'#9a6a3e');rr(c,-46,-1,92,1,0,'#6a4a2c')}},
 chimes:{n:'Bamboo chimes',t:'E',h:50,bw:12,d(c){rr(c,-1.2,-50,2.4,50,1,'#6a4a2c');rr(c,-12,-50,24,2,1,'#6a4a2c');for(let i=0;i<5;i++){const x=-9+i*4.5,l=10+((i*7)%5)*2;c.strokeStyle='#8a7a5a';c.lineWidth=.5;c.beginPath();c.moveTo(x,-48);c.lineTo(x,-45);c.stroke();rr(c,x-1.2,-45,2.4,l,1,'#b8a060');rr(c,x-1.2,-45+l*.45,2.4,.8,0,'#8a7a40')}}},
 shrine:{n:'Little stone shrine',t:'E',h:30,bw:12,d(c){rr(c,-9,-6,18,6,1,'#8a877e');rr(c,-6,-20,12,14,1,'#9a968c');rr(c,-3,-16,6,8,1,'#5a5650');c.fillStyle='#7e7b72';c.beginPath();c.moveTo(-11,-20);c.lineTo(0,-29);c.lineTo(11,-20);c.closePath();c.fill();ell(c,-7,-1,2,1.4,'#c8402a');ell(c,7,-1,2,1.4,'#c8402a');ell(c,-9,-20,3,1.6,'#5a9a3a')}},
 pavilion:{n:'Lantern-lit pavilion',t:'M',h:82,bw:34,d(c){rr(c,-32,-5,64,5,1,'#8a877e');for(const x of[-26,-9,8,24])rr(c,x,-52,3,47,1,'#8a2a22');rr(c,-30,-56,60,4,1,'#7a2a22');c.fillStyle='#3a4a3a';c.beginPath();c.moveTo(-40,-54);c.quadraticCurveTo(-30,-60,-22,-70);c.lineTo(22,-70);c.quadraticCurveTo(30,-60,40,-54);c.closePath();c.fill();c.beginPath();c.moveTo(-22,-70);c.lineTo(0,-82);c.lineTo(22,-70);c.closePath();c.fill();for(const x of[-18,0,18]){c.strokeStyle='#3a3a3a';c.lineWidth=.6;c.beginPath();c.moveTo(x,-52);c.lineTo(x,-48);c.stroke();ell(c,x,-44,3,4,'#f0a040');ell(c,x,-44,1.6,2.4,'#ffd880')}}},
 bridge:{n:'Old stone bridge',t:'M',h:26,bw:44,d(c){c.fillStyle='#9a968c';c.beginPath();c.moveTo(-44,0);c.quadraticCurveTo(0,-34,44,0);c.lineTo(34,0);c.quadraticCurveTo(0,-20,-34,0);c.closePath();c.fill();c.strokeStyle='#7e7b72';c.lineWidth=1;c.beginPath();c.moveTo(-44,0);c.quadraticCurveTo(0,-34,44,0);c.stroke();ell(c,0,1,30,4,'#4a7a9a');for(const x of[-30,-10,12,28])ell(c,x,-10-(20-Math.abs(x)/2)*.5,3,1.6,'#5a9a3a')}},
 ruin:{n:'Overgrown stone arch',t:'M',h:90,bw:30,d(c){c.fillStyle='#a8a090';for(const x of[-28,16]){rr(c,x,-72,12,72,2,'#a8a090');for(let y=-66;y<0;y+=12)rr(c,x,y,12,1,0,'#8a8474')}rr(c,-32,-86,64,14,2,'#9a9484');for(let x=-30;x<30;x+=10)rr(c,x,-86,1,14,0,'#8a8474');c.strokeStyle='#4a8a32';c.lineWidth=1.6;c.beginPath();c.moveTo(-22,0);c.bezierCurveTo(-30,-30,-12,-50,-24,-86);c.moveTo(22,0);c.bezierCurveTo(28,-40,10,-60,20,-84);c.stroke();for(let i=0;i<22;i++){const x=-30+((i*37)%60),y=-86+((i*23)%16);leaf(c,x,y,6,2.6,i*1.1,i%3?'#5a9a3a':'#3e7a2e')}ell(c,-6,-80,2,2,'#f0d0e8');ell(c,12,-84,2,2,'#f0d0e8')}}};
/* ---- 45 more decorations, 3 for each habitat (hb) ---- */
const dpg=(c,col,...p)=>{c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);c.closePath();c.fillStyle=col;c.fill()};
const dln=(c,col,w,...p)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);c.stroke()};
const dsh=(c,w)=>ell(c,0,1,w,w*.14+1,'rgba(0,0,0,.16)');
Object.assign(GORN,{
 cairn:{n:'Stacked-stone cairn',t:'C',h:24,bw:12,d(c){
  ell(c,0,1,12,3,'rgba(0,0,0,.16)');
  for(const [x,y,rx,ry,col] of [[0,-3,11,4.4,'#c9a974'],[-1,-9,8.6,3.8,'#b8956a'],[1,-14.5,6.4,3.4,'#d4b886'],[0,-19.5,4.2,2.8,'#c0a070']]){ell(c,x,y,rx,ry,col);ell(c,x-rx*.25,y-ry*.35,rx*.55,ry*.3,'rgba(255,240,205,.35)')}
  ell(c,0,-23.4,2,1.4,'#a98a5c')}},
 shadetent:{n:'Bedouin shade tent',t:'R',h:38,bw:34,d(c){
  ell(c,0,1,34,4,'rgba(0,0,0,.16)');
  for(const x of[-28,28])rr(c,x-1.4,-24,2.8,24,1,'#6a4a2c');
  rr(c,-1.5,-36,3,36,1,'#6a4a2c');
  c.fillStyle='#7a3a2a';c.beginPath();c.moveTo(-36,-22);c.quadraticCurveTo(-18,-27,0,-37);c.quadraticCurveTo(18,-27,36,-22);c.lineTo(36,-17);c.quadraticCurveTo(18,-22,0,-30);c.quadraticCurveTo(-18,-22,-36,-17);c.closePath();c.fill();
  c.fillStyle='#e4d4b0';c.beginPath();c.moveTo(-36,-17);c.quadraticCurveTo(-18,-22,0,-30);c.quadraticCurveTo(18,-22,36,-17);c.lineTo(36,-13);c.quadraticCurveTo(18,-17,0,-24);c.quadraticCurveTo(-18,-17,-36,-13);c.closePath();c.fill();
  c.fillStyle='#2f2a2a';c.beginPath();c.moveTo(-36,-13);c.quadraticCurveTo(-18,-17,0,-24);c.quadraticCurveTo(18,-17,36,-13);c.lineTo(34,-9);c.quadraticCurveTo(18,-13,0,-19);c.quadraticCurveTo(-18,-13,-34,-9);c.closePath();c.fill();
  rr(c,-22,-6,44,4,2,'#b0452e');rr(c,-14,-7.5,10,3,1.5,'#e8c070');rr(c,6,-7.5,8,3,1.5,'#5a8a6a');ell(c,18,-10,3.4,3.8,'#a8784a')}},
 mudtower:{n:'Mud-brick watchtower',t:'E',h:84,bw:20,d(c){
  ell(c,0,1,20,3.4,'rgba(0,0,0,.18)');
  c.fillStyle='#c79a62';c.beginPath();c.moveTo(-17,0);c.lineTo(-12,-62);c.lineTo(12,-62);c.lineTo(17,0);c.closePath();c.fill();
  c.fillStyle='#a87c48';c.beginPath();c.moveTo(4,0);c.lineTo(12,-62);c.lineTo(17,0);c.closePath();c.fill();
  for(let y=-8;y>-60;y-=9)rr(c,-16+(-y)*.1,y,32-(-y)*.2,.9,0,'rgba(120,80,40,.35)');
  rr(c,-15,-70,30,10,1,'#b88a54');for(const x of[-15,-7,1,9])rr(c,x,-76,6,7,1,'#c79a62');
  rr(c,-4,-14,8,14,4,'#4a3220');rr(c,-3.5,-48,7,9,3.2,'#4a3220');rr(c,-3,-56,6,2,0,'#6a4a2c');
  for(const x of[-2,3])rr(c,x,-84,1.2,9,0.6,'#6a4a2c');c.fillStyle='#d8553a';c.beginPath();c.moveTo(-1,-84);c.lineTo(10,-81);c.lineTo(-1,-78);c.closePath();c.fill()}},
 sled:{n:'Dog sled',t:'C',h:20,bw:26,d(c){
  ell(c,0,1,26,3,'rgba(0,0,0,.14)');
  for(const y of[-2,-4]){c.strokeStyle='#7a5532';c.lineWidth=2.4;c.beginPath();c.moveTo(-24,-2);c.quadraticCurveTo(-30,-4,-28,-9);c.moveTo(-24,-2);c.lineTo(22,-2);c.stroke();break}
  rr(c,-22,-12,40,8,2,'#a8784a');for(let x=-18;x<16;x+=8)rr(c,x,-12,.9,8,0,'#6a4a2c');
  c.strokeStyle='#6a4a2c';c.lineWidth=2;c.beginPath();c.moveTo(-18,-12);c.lineTo(-22,-20);c.lineTo(-30,-20);c.stroke();
  ell(c,-2,-14,13,4.2,'#cfc8b8');ell(c,4,-15,9,3,'#e8e2d4');ell(c,-9,-14.6,5,2.6,'#8a6a4a');
  c.strokeStyle='#c8a050';c.lineWidth=.9;c.beginPath();c.moveTo(18,-8);c.quadraticCurveTo(30,-6,34,-2);c.stroke()}},
 inuksuk:{n:'Inuksuk',t:'R',h:44,bw:14,d(c){
  ell(c,0,1,14,3,'rgba(0,0,0,.16)');
  rr(c,-12,-9,24,9,2,'#8d8f90');rr(c,-5,-30,10,22,2,'#9a9c9c');rr(c,-5.5,-30,3.5,22,1.5,'#a8aaaa');
  rr(c,-15,-37,30,7,2.5,'#85878a');rr(c,-3,-44,6,8,2,'#a2a4a4');
  rr(c,-12,-9,24,1.4,0,'rgba(255,255,255,.35)');rr(c,-15,-37,30,1.3,0,'rgba(255,255,255,.4)');
  for(const [x,y,r] of[[-14,0,5],[13,0,4.5],[-9,-1,3]])ell(c,x,y-r*.5,r,r*.7,'#c9d2da')}},
 lavvu:{n:'Herder\'s lavvu tent',t:'E',h:62,bw:30,d(c){
  ell(c,0,1,30,4,'rgba(0,0,0,.15)');
  c.fillStyle='#d9d2c2';c.beginPath();c.moveTo(-30,0);c.lineTo(-3,-58);c.lineTo(3,-58);c.lineTo(30,0);c.closePath();c.fill();
  c.fillStyle='#b8ae9a';c.beginPath();c.moveTo(6,0);c.lineTo(3,-58);c.lineTo(30,0);c.closePath();c.fill();
  c.fillStyle='#4a3a30';c.beginPath();c.moveTo(-7,0);c.lineTo(-1,-30);c.lineTo(8,-30);c.lineTo(14,0);c.closePath();c.fill();
  c.fillStyle='#c8553a';c.beginPath();c.moveTo(-22,-14);c.lineTo(-13,-34);c.lineTo(-9,-34);c.lineTo(-17,-14);c.closePath();c.fill();
  c.fillStyle='#3a7ab0';c.beginPath();c.moveTo(-17,-14);c.lineTo(-9,-34);c.lineTo(-5,-34);c.lineTo(-12,-14);c.closePath();c.fill();
  c.strokeStyle='#7a5532';c.lineWidth=1.8;for(const dx of[-3,0,3]){c.beginPath();c.moveTo(dx,-58);c.lineTo(dx*4,-70);c.stroke()}
  c.strokeStyle='rgba(120,112,96,.5)';c.lineWidth=.7;c.beginPath();c.moveTo(-3,-58);c.lineTo(-22,-6);c.moveTo(0,-58);c.lineTo(0,-30);c.stroke();
  for(const [x,r] of[[-30,5],[26,6],[34,4]])ell(c,x,-r*.4,r,r*.55,'#e8eef2')}},
 fishtrap:{n:'Bamboo fish stakes',t:'C',h:30,bw:22,d(c){
  ell(c,0,2,24,3.4,'rgba(30,50,60,.28)');
  c.strokeStyle='#b99a5e';c.lineWidth=1.8;
  for(let i=0;i<7;i++){const x=-20+i*6;const h=24+((i*5)%4)*2;c.beginPath();c.moveTo(x,1);c.lineTo(x+(i<3?1:-1)*.8,-h);c.stroke();ell(c,x,-h,1.1,.7,'#d6bd86')}
  c.strokeStyle='rgba(235,225,200,.7)';c.lineWidth=.6;c.beginPath();c.moveTo(-20,-10);c.quadraticCurveTo(-8,-6,20,-12);c.moveTo(-20,-18);c.quadraticCurveTo(0,-13,20,-20);c.stroke();
  ell(c,-12,-1,5,1.5,'#78b0c0');ell(c,14,1,6,1.6,'#78b0c0')}},
 jetty:{n:'Old fishing jetty',t:'R',h:32,bw:36,d(c){
  for(const x of[-30,-12,6,24]){rr(c,x,-24,3.4,34,1.2,'#5a4430');ell(c,x+1.7,10,4.4,1.5,'rgba(110,170,190,.6)')}
  rr(c,-38,-26,76,4.5,1,'#9a7a50');for(let x=-37;x<36;x+=9)rr(c,x,-26,.9,4.5,0,'#6a4a2c');
  rr(c,-38,-22,76,1.4,0,'#6a4a2c');rr(c,26,-30,3,6,1,'#4a3a28');rr(c,30,-31,3,7,1,'#4a3a28');
  c.strokeStyle='#c8b080';c.lineWidth=.8;c.beginPath();c.moveTo(27,-27);c.quadraticCurveTo(20,-18,12,-21);c.stroke();
  ell(c,-4,-30,4.4,3.4,'#d8c8a0');ell(c,-4,-32.5,2.4,1.6,'#e8dcb8')}},
 jukung:{n:'Outrigger boat',t:'E',h:46,bw:38,d(c){
  ell(c,0,3,38,5,'rgba(30,60,80,.3)');
  c.fillStyle='#b8452e';c.beginPath();c.moveTo(-34,-8);c.quadraticCurveTo(-30,0,-14,2);c.lineTo(16,2);c.quadraticCurveTo(32,0,36,-10);c.quadraticCurveTo(26,-4,14,-4);c.lineTo(-16,-4);c.quadraticCurveTo(-26,-4,-34,-8);c.closePath();c.fill();
  rr(c,-30,-7,62,2.6,1,'#e8c070');
  c.strokeStyle='#7a5532';c.lineWidth=2;c.beginPath();c.moveTo(-8,-6);c.lineTo(-12,6);c.moveTo(14,-6);c.lineTo(18,6);c.stroke();
  rr(c,-24,5,52,3,1.5,'#8a6a40');ell(c,0,7,26,2.8,'rgba(60,110,130,.35)');
  rr(c,-1.2,-44,2.4,40,1,'#6a4a2c');rr(c,-1,-44,24,1.8,.5,'#6a4a2c');
  c.fillStyle='#f0e8d4';c.beginPath();c.moveTo(1,-42);c.lineTo(22,-26);c.lineTo(1,-12);c.closePath();c.fill();
  c.fillStyle='#d8553a';c.beginPath();c.moveTo(1,-42);c.lineTo(11,-34);c.lineTo(1,-30);c.closePath();c.fill()}}
});
Object.assign(GORN,{
 rattan:{n:'Rattan basket stack',t:'C',h:26,bw:14,d(c){dsh(c,14);for(const [x,y,w,hh,col] of[[-5,0,10,9,'#c89a58'],[5,0,8,8,'#b8864a'],[0,-9,9,8,'#d4a868']]){rr(c,x-w,y-hh,w*2,hh,2.5,col);for(let i=1;i<4;i++)rr(c,x-w,y-hh+i*hh/4,w*2,.8,0,'rgba(90,55,20,.4)')}ell(c,0,-17,9,2,'#a8763c');dln(c,'#8a5c2c',1.1,[-9,-17],[-4,-26],[4,-26],[9,-17])}},
 leanto:{n:'Bamboo lean-to shelter',t:'R',h:40,bw:26,d(c){dsh(c,26);for(const x of[-22,22])rr(c,x-1.3,-30,2.6,30,1,'#a8924e');for(const x of[-20,-8,4,16])dln(c,'#b8a05a',2,[x,-36],[x+6,-22]);dpg(c,'#6a8a3a',[-28,-24],[-6,-42],[28,-26],[28,-20],[-6,-35],[-28,-18]);for(let i=0;i<7;i++)dln(c,'#8aaa4a',1.2,[-26+i*8,-22],[-24+i*8,-28-i*1]);rr(c,-14,-5,28,4,2,'#c8a878');ell(c,-8,-8,3,3,'#b8452e')}},
 liana:{n:'Liana swing',t:'E',h:66,bw:22,d(c){dsh(c,22);rr(c,-20,-62,7,62,2.5,'#5a4430');rr(c,-20,-62,2.4,62,1.2,'#7a6044');dln(c,'#5a4430',5,[-17,-58],[-4,-62],[8,-60]);dln(c,'#7a6a3a',1.2,[-3,-61],[-3,-20]);dln(c,'#7a6a3a',1.2,[9,-60],[9,-20]);rr(c,-8,-21,24,3.4,1.5,'#9a6a3e');for(const [x,y,r] of[[-22,-48,4],[-14,-34,3.6],[-12,-56,3.4],[-1,-63,3.4],[11,-62,3.6],[3,-66,3]])ell(c,x,y,r,r*.6,'#4f9a3c');dln(c,'#4f8a3c',1.2,[-16,-10],[-22,-26],[-15,-40],[-22,-54])}},
 coop:{n:'Bamboo chicken coop',t:'C',h:26,bw:16,d(c){dsh(c,16);for(let i=0;i<9;i++)rr(c,-14+i*3.3,-20,1.6,20,.6,'#c0a458');dpg(c,'#8a6a3a',[-17,-20],[0,-30],[17,-20]);for(let i=0;i<5;i++)rr(c,-17+i*7,-21,6,1.2,0,'#a8884a');ell(c,-3,-8,5,4,'#f4f0e6');ell(c,-7,-12,2.6,2.6,'#f4f0e6');dpg(c,'#e8a030',[-9.5,-12],[-12,-11],[-9.5,-10.4]);ell(c,-7,-15,1.4,1.1,'#c82a2a')}},
 jemuran:{n:'Bamboo drying rack',t:'R',h:44,bw:24,d(c){dsh(c,24);for(const x of[-20,20]){dln(c,'#b8a05a',2.4,[x,0],[x*.8,-42])}dln(c,'#c8b060',2.4,[-17,-40],[17,-40]);dln(c,'#c8b060',2.4,[-18,-26],[18,-26]);for(const [x,col,w] of[[-12,'#d8553a',8],[-1,'#3a8ab0',9],[10,'#e8c050',7]])dpg(c,col,[x-w/2,-40],[x+w/2,-40],[x+w/2-1,-24],[x-w/2+1,-24]);dpg(c,'#f0ece0',[-14,-26],[14,-26],[12,-12],[-12,-12])}},
 stilthut:{n:'Stilt-house hut',t:'E',h:76,bw:30,d(c){for(const x of[-22,-8,8,22])rr(c,x-1.7,-24,3.4,24,1,'#6a4a2c');rr(c,-28,-27,56,4,1,'#8a6a3e');rr(c,-24,-52,48,25,1,'#c8a468');for(let i=0;i<8;i++)rr(c,-24+i*6,-52,.8,25,0,'rgba(100,70,30,.4)');dpg(c,'#b89a5e',[-27,-48.5],[0,-68],[27,-48.5]);for(let i=-3;i<=3;i++)rr(c,i*7-.3,-48-(1-Math.abs(i)/3.6)*19,.6,(1-Math.abs(i)/3.6)*19,0,'rgba(100,70,30,.4)');dpg(c,'#6a7a3a',[-33,-50],[0,-76],[33,-50],[27,-48],[0,-68],[-27,-48]);rr(c,-6,-44,12,17,1,'#4a3220');rr(c,-20,-46,7,7,1,'#3a2a1a');rr(c,13,-46,7,7,1,'#3a2a1a');dln(c,'#8a6a3e',2,[-6,-27],[-12,0]);for(let i=0;i<4;i++)dln(c,'#8a6a3e',1.6,[-9-i*.8-1,-24+i*6],[-5-i*.8,-24+i*6]);ell(c,-18,-2,5,1.6,'rgba(0,0,0,.15)')}},
 picnic:{n:'Picnic mat and basket',t:'C',h:18,bw:22,d(c){ell(c,0,0,22,5,'#d8553a');for(let i=0;i<5;i++)ell(c,-16+i*8,0,4,5,i%2?'#f4efe0':'rgba(0,0,0,0)');ell(c,0,0,22,5,null);rr(c,-9,-12,17,10,3,'#b8864a');for(let i=1;i<4;i++)rr(c,-9,-12+i*2.5,17,.7,0,'rgba(80,50,20,.35)');dln(c,'#8a5c2c',1.6,[-7,-12],[-1,-19],[6,-12]);ell(c,13,-3,3,3,'#e8c040');ell(c,-15,-2,2.6,2.6,'#d84a3a')}},
 lamppost:{n:'Cast-iron lamp post',t:'R',h:62,bw:8,d(c){dsh(c,8);rr(c,-4.5,-8,9,8,1.5,'#2a3a34');rr(c,-2,-52,4,46,1.5,'#2a3a34');rr(c,-3.4,-18,6.8,2.4,1,'#3a4a44');dpg(c,'#2a3a34',[-8,-55],[8,-55],[5,-60],[-5,-60]);dpg(c,'#f6dc8a',[-5.5,-54],[5.5,-54],[7,-62],[-7,-62]);dln(c,'#2a3a34',1.2,[-7,-62],[0,-68],[7,-62]);ell(c,0,-58,3,3,'#fff2b8');dln(c,'#2a3a34',2,[-2,-40],[-10,-44],[-12,-40]);ell(c,-11,-37,4,3,'#6a9a4a')}},
 vgpillar:{n:'Vertical-garden pillar',t:'E',h:78,bw:12,d(c){dsh(c,12);rr(c,-9,-74,18,74,2,'#8a8a84');rr(c,-9,-76,18,4,1.5,'#6a6a64');rr(c,-12,-8,24,8,2,'#7a7a74');for(let r=0;r<9;r++)for(let k=0;k<3;k++){const col=['#3f8a3c','#5aa84a','#2f7a46','#d8553a','#e8a030'][(r*3+k)%5];ell(c,-6+k*6+(r%2)*2,-10-r*7.4,4.2,3,col)}for(let i=0;i<5;i++)dln(c,'#4f9a3c',1.4,[-8+i*4,-76],[-9+i*4,-66-(i%2)*4])}},
 peatstack:{n:'Peat stack with spade',t:'C',h:24,bw:15,d(c){dsh(c,15);for(let r=0;r<3;r++)for(let k=0;k<4-r;k++)rr(c,-13+r*3+k*6.4,-6-r*5.6,6,5.2,1,['#3a2a1e','#4a3626','#34261a'][(r+k)%3]);dln(c,'#8a6a3e',1.8,[15,-4],[15,-24]);dpg(c,'#8a8e92',[11.5,-4],[18.5,-4],[17,2],[13,2]);ell(c,15,-24,2.6,1.6,'#6a4a2c')}},
 dugout:{n:'Dugout canoe',t:'R',h:20,bw:34,d(c){ell(c,0,2,32,3,'rgba(30,25,15,.3)');dpg(c,'#8a5a30',[-34,-7],[-26,0],[26,0],[34,-9],[28,-3],[-28,-3]);ell(c,0,-3,28,2.6,'#3a2616');rr(c,-30,-6,60,1.2,0,'#b88a58');dln(c,'#6a4a2c',2,[6,-5],[24,-18]);dpg(c,'#9a6a3e',[22,-20],[27,-17],[25,-14]);ell(c,-8,-6,5,2,'#6a8a3a');ell(c,-4,-7,3,1.4,'#8aaa4a')}},
 firetower:{n:'Fire-watch tower',t:'E',h:92,bw:20,d(c){dsh(c,20);for(const s of[-1,1])dln(c,'#6a4a2c',3,[s*16,0],[s*9,-60]);for(const y of[-16,-34,-50])dln(c,'#8a6a3e',1.8,[-16+(-y)*.1,y],[16-(-y)*.1,y]);dln(c,'#8a6a3e',1.4,[-15,-14],[9,-60]);dln(c,'#8a6a3e',1.4,[15,-14],[-9,-60]);rr(c,-14,-62,28,4,1,'#8a6a3e');rr(c,-12,-76,24,14,1,'#b8884e');rr(c,-8,-73,16,6,1,'#9ad0e0');dpg(c,'#6a3a28',[-16,-76],[0,-90],[16,-76]);dln(c,'#4a3220',1,[0,-90],[0,-96]);dpg(c,'#d83a2a',[0,-96],[8,-94],[0,-92])}},
 teaset:{n:'Parasol and tea set',t:'C',h:40,bw:18,d(c){dsh(c,18);dln(c,'#6a4a2c',1.6,[0,0],[0,-34]);dpg(c,'#d8553a',[-18,-22],[0,-40],[18,-22],[10,-24],[0,-26],[-10,-24]);for(let i=0;i<4;i++)dln(c,'#f4efe0',.8,[0,-40],[-14+i*9.3,-23]);rr(c,-14,-8,28,2,1,'#6a4a2c');ell(c,-6,-11,4.4,3,'#2a3a40');ell(c,4,-10.6,2.6,2.2,'#f0ece0');ell(c,10,-10.4,2.2,2,'#f0ece0');for(const x of[-12,12])rr(c,x-1,-6,2,6,0,'#6a4a2c')}},
 gravel:{n:'Raked-gravel garden',t:'R',h:0,bw:36,d(c){ell(c,0,0,36,8,'#e8e2d2');ell(c,0,0,36,8,null);c.strokeStyle='rgba(140,130,110,.55)';c.lineWidth=.9;for(let i=1;i<5;i++){c.beginPath();c.ellipse(-8,1,i*5,i*1.3,0,0,Math.PI*2);c.stroke()}for(let i=0;i<4;i++){c.beginPath();c.moveTo(14,-5+i*2.4);c.quadraticCurveTo(24,-6+i*2.4,32,-4+i*2.4);c.stroke()}ell(c,-8,0,6,3,'#7a7a74');ell(c,-9,-1.6,4,2,'#9a9a94');ell(c,-8,-4,2.4,2.6,'#8a8a84');ell(c,-9,-5.8,1.6,1,'#cfd8c0')}},
 torii:{n:'Torii gate',t:'M',h:86,bw:30,d(c){dsh(c,30);for(const x of[-22,22]){dpg(c,'#c8341f',[x-5,0],[x+5,0],[x+4,-70],[x-4,-70]);rr(c,x-6.4,-4,12.8,4,1,'#2a2420')}dpg(c,'#2a2420',[-36,-70],[36,-70],[31,-76],[-31,-76]);dpg(c,'#c8341f',[-35,-74],[35,-74],[33,-78],[-33,-78]);dpg(c,'#2a2420',[-40,-80],[40,-80],[36,-86],[-36,-86]);rr(c,-27,-60,54,5,.5,'#c8341f');rr(c,-4,-70,8,10,0,'#2a2420');rr(c,-3,-69,6,8,0,'#c8341f')}},
 rangoli:{n:'Rangoli and brass lamps',t:'C',h:8,bw:22,d(c){ell(c,0,0,22,6,'#efe6d0');const cols=['#d8553a','#e8a030','#c0408a','#3a8ab0','#4a9a4a'];for(let r=4;r>0;r--)for(let i=0;i<8;i++){const a=i/8*6.283;ell(c,Math.cos(a)*r*4.2,Math.sin(a)*r*1.1,2.2,1.1,cols[(r+i)%5])}ell(c,0,0,3,1.2,'#e8c040');for(const x of[-18,18]){ell(c,x,-1,3.4,1.4,'#c89a30');dpg(c,'#f6a030',[x-1,-2],[x+1,-2],[x,-6]);ell(c,x,-3,.8,1.2,'#fff0a0')}}},
 bullock:{n:'Painted bullock cart',t:'R',h:40,bw:34,d(c){ell(c,0,1,32,3.4,'rgba(0,0,0,.15)');ell(c,2,-14,14,14,'#6a4a2c');ell(c,2,-14,11.4,11.4,'#d8a860');for(let i=0;i<10;i++){const a=i/10*6.283;dln(c,'#6a4a2c',1.2,[2,-14],[2+Math.cos(a)*13,-14+Math.sin(a)*13])}ell(c,2,-14,2.4,2.4,'#2a1a0a');rr(c,-24,-34,44,3.2,1,'#2a7a9a');rr(c,-24,-42,2.6,9,0,'#8a2a22');rr(c,17,-42,2.6,9,0,'#8a2a22');rr(c,-24,-43,44,2.6,1,'#e8a030');for(let i=0;i<8;i++)rr(c,-22+i*5.4,-38,2.2,2.2,0,i%2?'#e8c040':'#c8341f');dln(c,'#6a4a2c',2.4,[-24,-30],[-40,-16]);rr(c,-41,-16,2,16,1,'#6a4a2c')}},
 chhatri:{n:'Stone chhatri',t:'M',h:90,bw:30,d(c){dsh(c,30);rr(c,-30,-8,60,8,1,'#d8c8a8');rr(c,-26,-14,52,6,1,'#e8dcc0');for(const x of[-22,-8,8,22]){rr(c,x-3,-52,6,38,1.5,'#e8dcc0');rr(c,x-4,-16,8,3,1,'#d0c0a0');rr(c,x-4,-55,8,4,1,'#d0c0a0')}for(let i=0;i<3;i++)dpg(c,'#e8dcc0',[-22+i*14-5,-55],[-22+i*14+5,-55],[-22+i*14+2,-62],[-22+i*14-2,-62]);rr(c,-28,-60,56,6,1,'#d8c8a8');c.fillStyle='#e2d3ae';c.beginPath();c.moveTo(-22,-60);c.quadraticCurveTo(-24,-84,0,-86);c.quadraticCurveTo(24,-84,22,-60);c.closePath();c.fill();c.fillStyle='#bba982';c.beginPath();c.moveTo(6,-60);c.quadraticCurveTo(14,-80,0,-86);c.quadraticCurveTo(24,-84,22,-60);c.closePath();c.fill();rr(c,-1.5,-95,3,10,1,'#c89a30');ell(c,0,-95,2.4,2.4,'#e8c040')}},
 manioc:{n:'Manioc press and basket',t:'C',h:40,bw:16,d(c){dsh(c,16);dln(c,'#6a4a2c',2,[-10,0],[-10,-38],[10,-38],[10,0]);rr(c,-12,-40,24,2.4,1,'#6a4a2c');for(let i=0;i<5;i++){const y=-36+i*5;dln(c,'#c8a058',3.4,[-4,y],[4,y+2])}c.fillStyle='#d8b068';c.beginPath();c.moveTo(-5,-36);c.lineTo(5,-36);c.lineTo(4,-8);c.lineTo(-4,-8);c.closePath();c.fill();for(let i=0;i<6;i++)dln(c,'rgba(100,60,20,.45)',.8,[-5+(i%2)*.6,-34+i*5],[5-(i%2)*.6,-30+i*5]);ell(c,0,-4,8,3,'#a8763c');rr(c,-8,-6,16,5,1.5,'#b8864a');ell(c,-2,-7,5,2,'#c89a68');ell(c,3,-7,4,1.8,'#d8b078')}},
 stela:{n:'Carved stone stela',t:'R',h:62,bw:12,d(c){dsh(c,12);dpg(c,'#a8a496',[-9,0],[9,0],[8,-58],[3,-62],[-4,-62],[-8,-57]);dpg(c,'#8a8678',[3,0],[9,0],[8,-58],[3,-62]);c.strokeStyle='#6a6658';c.lineWidth=1;for(let r=0;r<5;r++)for(let k=0;k<2;k++){rr(c,-6+k*7,-52+r*9,5.4,6.4,1.2,null);c.stroke()}dln(c,'#6a6658',.9,[-6,-24],[-2,-30],[2,-24]);ell(c,0,-47,3,3.4,'rgba(106,102,88,.0)');for(const [x,r] of[[-10,4],[10,3.4]])ell(c,x,-r*.4,r,r*.6,'#6a9a4a')}},
 fieldtent:{n:'Field-station tent',t:'E',h:34,bw:32,d(c){dsh(c,32);c.fillStyle='#e8a030';c.beginPath();c.ellipse(0,0,30,32,0,Math.PI,0);c.fill();c.fillStyle='#3a6a3a';c.fillRect(-30,-5,60,5);c.fillStyle='#c88a20';c.beginPath();c.ellipse(0,0,30,32,0,-1.2,0);c.lineTo(0,0);c.fill();c.fillStyle='#3a2a1a';c.beginPath();c.moveTo(-6,0);c.quadraticCurveTo(-6,-16,0,-17);c.quadraticCurveTo(6,-16,6,0);c.fill();c.strokeStyle='#2a2e30';c.lineWidth=1.3;for(const rx of[30,23,14]){c.beginPath();c.ellipse(0,0,rx,32,0,Math.PI,0);c.stroke()}dln(c,'#5a5a5a',1,[-26,-6],[-36,2]);dln(c,'#5a5a5a',1,[26,-6],[36,2]);ell(c,-24,-3,3,2,'#9a7a4a')}},
});

Object.assign(GORN,{
 trailstones:{n:'Mossy trail stones',t:'C',h:20,bw:14,d(c){dsh(c,14);for(const [x,y,rx,ry,col] of[[-4,-3,9,4,'#8a8f88'],[3,-9,6.4,3.6,'#7a8078'],[-1,-14.5,4,2.8,'#969b92']]){ell(c,x,y,rx,ry,col);ell(c,x,y-ry*.6,rx*.8,ry*.5,'#5f9a4a');ell(c,x-rx*.4,y-ry*.2,rx*.3,ry*.3,'#7ab45a')}ell(c,-12,-1,3,1.4,'#6aa04a')}},
 prayerflags:{n:'Prayer-flag string',t:'R',h:52,bw:34,d(c){dsh(c,34);for(const x of[-32,32])rr(c,x-1.4,-50,2.8,50,1,'#8a6a3e');const cols=['#2a6ab8','#f4f0e4','#d8342a','#3a9a4a','#f0c030'];c.strokeStyle='#6a5030';c.lineWidth=.8;c.beginPath();c.moveTo(-32,-48);c.quadraticCurveTo(0,-30,32,-48);c.stroke();for(let i=0;i<10;i++){const u=(i+.5)/10,x=-32+u*64,y=-48+(1-Math.pow(2*u-1,2))*9*1.0+0;dpg(c,cols[i%5],[x-2.6,y+1],[x+2.6,y+1],[x+2.2,y+9],[x-2.2,y+9.6])}c.beginPath();c.moveTo(-32,-40);c.quadraticCurveTo(0,-26,32,-40);c.stroke();for(let i=0;i<8;i++){const u=(i+.5)/8,x=-32+u*64,y=-40+(1-Math.pow(2*u-1,2))*7;dpg(c,cols[(i+2)%5],[x-2.6,y+1],[x+2.6,y+1],[x+2.2,y+9],[x-2.2,y+9.6])}}},
 fogcatcher:{n:'Fog-catcher net',t:'E',h:66,bw:30,d(c){dsh(c,30);for(const x of[-28,28])rr(c,x-1.6,-62,3.2,62,1,'#6a4a2c');c.fillStyle='rgba(215,230,225,.55)';c.fillRect(-28,-58,56,42);c.strokeStyle='rgba(120,140,140,.75)';c.lineWidth=.6;for(let i=0;i<=14;i++){c.beginPath();c.moveTo(-28+i*4,-58);c.lineTo(-28+i*4,-16);c.stroke()}for(let j=0;j<=10;j++){c.beginPath();c.moveTo(-28,-58+j*4.2);c.lineTo(28,-58+j*4.2);c.stroke()}rr(c,-30,-17,60,3.6,1.5,'#5a7a8a');ell(c,0,-12,29,3,'#4a6a7a');for(const x of[-18,-4,10,22])ell(c,x,-24+(x%3)*3,1,1.6,'rgba(150,200,230,.9)');for(let i=0;i<4;i++)ell(c,-22+i*14,-14,1.2,2,'#9ad0e8')}},
 digrid:{n:'Dig grid with brush and trowel',t:'C',h:12,bw:24,d(c){ell(c,0,0,24,6,'#c8a874');for(const x of[-20,20])for(const y of[-3,3])rr(c,x-.9,y-8,1.8,8,.6,'#9a7a4a');c.strokeStyle='#f0e8c8';c.lineWidth=.8;c.beginPath();c.moveTo(-20,-6);c.lineTo(20,-6);c.moveTo(-20,0);c.lineTo(20,0);c.moveTo(-20,-6);c.lineTo(-20,0);c.moveTo(20,-6);c.lineTo(20,0);c.moveTo(0,-6);c.lineTo(0,0);c.stroke();ell(c,-8,-2,3.4,1.6,'#6a5a4a');ell(c,6,-3,2.6,1.2,'#d8c8a0');dln(c,'#8a6a3e',1.6,[10,0],[17,-4]);dpg(c,'#b8b8b8',[16,-4.6],[22,-3.4],[19,-1.6]);dln(c,'#8a6a3e',1.4,[-14,-1],[-8,-7]);dpg(c,'#e8d8a0',[-9,-7.4],[-6.4,-6],[-8,-4.6])}},
 menhir:{n:'Menhir',t:'R',h:64,bw:14,d(c){dsh(c,14);dpg(c,'#9a9a92',[-10,0],[10,0],[9,-30],[6,-56],[0,-64],[-5,-58],[-9,-34]);dpg(c,'#7a7a74',[3,0],[10,0],[9,-30],[6,-56],[0,-64]);dln(c,'rgba(70,70,60,.45)',.9,[-6,-40],[-2,-30],[-4,-18]);ell(c,-4,-26,3,2,'#8aa860');ell(c,-6,-12,3.4,1.6,'#6a9a4a');ell(c,-12,0,4,2,'#6a9a4a');ell(c,12,0,3,1.6,'#6a9a4a')}},
 circle:{n:'Standing-stone circle',t:'M',h:56,bw:40,d(c){ell(c,0,2,40,8,'#8aa860');const up=(x,y,w,h)=>{dpg(c,'#8a8a82',[x-w,y],[x+w,y],[x+w*.85,y-h],[x-w*.85,y-h]);dpg(c,'#6a6a64',[x+w*.3,y],[x+w,y],[x+w*.85,y-h],[x+w*.3,y-h]);ell(c,x,y,w+2,2,'rgba(0,0,0,.12)')};up(-36,2,5,26);up(36,2,5,28);up(-30,-4,6,30);up(32,-3,5.5,30);up(-22,-3,6,36);up(-8,-4,5.4,36);up(8,-4,5.4,36);up(22,-3,6,36);dpg(c,'#9a9a92',[-27,-39],[-3,-40],[-3,-46],[-27,-45]);dpg(c,'#7a7a72',[-27,-45],[-3,-46],[-6,-49],[-24,-48]);dpg(c,'#9a9a92',[3,-40],[27,-39],[27,-45],[3,-46]);dpg(c,'#7a7a72',[3,-46],[27,-45],[24,-48],[6,-49]);ell(c,0,3,7,2.4,'#6a6a62')}},
 ladder:{n:'Notched-log ladder',t:'C',h:56,bw:12,d(c){dsh(c,12);dln(c,'#6a4a2c',7,[-6,0],[8,-54]);dln(c,'#8a6a3e',5.6,[-6,0],[8,-54]);for(let i=0;i<8;i++){const t=(i+.6)/8.6,x=-6+14*t,y=-54*t;rr(c,x-2,y-1.4,9,2.4,1,'#4a3220')}ell(c,8.4,-55,3.4,2,'#a8784a');dln(c,'#4f8a3c',1.2,[-4,-4],[-8,-12],[-4,-20])}},
 hornbill:{n:'Carved hornbill post',t:'R',h:78,bw:12,d(c){dsh(c,12);rr(c,-5,-60,10,60,2,'#7a4a28');rr(c,-5,-60,3.4,60,1.5,'#9a6234');for(const y of[-20,-32,-44]){c.strokeStyle='#d8b060';c.lineWidth=1;c.beginPath();c.moveTo(-5,y);c.quadraticCurveTo(0,y-4,5,y);c.stroke()}ell(c,0,-66,8,6,'#2a2a28');dpg(c,'#e8c040',[2,-66],[14,-62],[7,-60]);dpg(c,'#e8c040',[2,-70],[10,-72],[8,-66]);ell(c,-2,-68,1.4,1.4,'#f4f0e0');dpg(c,'#f4f0e0',[-8,-62],[-14,-52],[-4,-56]);dln(c,'#c8341f',2,[-5,-8],[5,-8])}},
 longhouse:{n:'Longhouse veranda',t:'E',h:70,bw:42,d(c){for(let i=0;i<7;i++)rr(c,-38+i*12.6,-26,3.2,26,1,'#6a4a2c');rr(c,-42,-30,84,5,1,'#8a6a3e');rr(c,-36,-52,72,22,1,'#b88a54');for(let i=0;i<10;i++)rr(c,-36+i*7.2,-52,.8,22,0,'rgba(90,60,25,.4)');dpg(c,'#8a6a3e',[-39,-48.5],[-28.5,-62.5],[28.5,-62.5],[39,-48.5]);for(let i=-4;i<=4;i++)rr(c,i*7-.3,-62,.6,13,0,'rgba(60,40,15,.45)');dpg(c,'#5a6a2a',[-44,-50],[-30,-68],[30,-68],[44,-50],[38,-48],[28,-62],[-28,-62],[-38,-48]);for(const x of[-24,-6,12,28])rr(c,x-1.3,-48,2.6,18,1,'#5a3a20');rr(c,-12,-48,10,18,1,'#2a1c10');dln(c,'#8a6a3e',2,[34,-26],[40,0]);for(let i=0;i<4;i++)dln(c,'#8a6a3e',1.6,[34+i*1.4,-22+i*6],[38+i*1.4,-22+i*6]);ell(c,-28,-33,3,2.6,'#d8553a');ell(c,22,-34,4.6,2,'#e8c050')}},
 railfence:{n:'Post-and-rail fence',t:'C',h:28,bw:30,d(c){dsh(c,30);for(const x of[-28,-9,10,28]){rr(c,x-2,-26,4,26,1,'#7a5a38');ell(c,x,-26,2,1,'#9a7a50')}for(const y of[-22,-12]){rr(c,-30,y-2,60,3.4,1.4,'#a8825a');rr(c,-30,y-2,60,1,.5,'#c8a278')}ell(c,-18,0,4,1.6,'#c8a050');ell(c,20,0,5,1.8,'#c8a050');for(let i=0;i<5;i++)dln(c,'#c8a050',.9,[-24+i*12,0],[-25+i*12,-6])}},
 tank:{n:'Water tank on a stand',t:'R',h:58,bw:16,d(c){dsh(c,16);for(const x of[-12,12])dln(c,'#6a4a2c',3.2,[x,0],[x*.85,-26]);dln(c,'#6a4a2c',2,[-12,-4],[10,-24]);dln(c,'#6a4a2c',2,[12,-4],[-10,-24]);rr(c,-16,-52,32,28,3,'#8aa8a8');for(let i=0;i<9;i++)rr(c,-16+i*3.6,-52,1,28,0,'rgba(60,90,90,.35)');ell(c,0,-52,16,3.4,'#a8c4c4');ell(c,0,-52.4,12,2,'#6a8a8a');rr(c,-16,-26,32,2,1,'#6a8a8a');rr(c,14,-30,8,2.4,1,'#7a5a3a');dln(c,'#6a6a6a',1.6,[16,-28],[22,-28],[22,-20]);ell(c,22,-18,1.4,2,'#8ac8e8')}},
 shearshed:{n:'Corrugated-iron shearing shed',t:'E',h:56,bw:36,d(c){dsh(c,36);rr(c,-34,-30,68,30,1,'#b8864a');for(let i=0;i<14;i++)rr(c,-34+i*4.9,-30,.8,30,0,'rgba(90,60,25,.35)');dpg(c,'#a8b4b8',[-38,-28],[-34,-46],[34,-46],[38,-28]);dpg(c,'#8a9a9e',[-38,-28],[38,-28],[34,-33],[-34,-33]);for(let i=0;i<17;i++)rr(c,-34+i*4,-46,.9,13,0,'rgba(60,70,74,.5)');dpg(c,'#b8864a',[-34,-44.5],[0,-52],[34,-44.5]);for(let i=-4;i<=4;i++)rr(c,i*7-.3,-52+Math.abs(i)*.9,.6,8-Math.abs(i)*.8,0,'rgba(90,60,25,.35)');dpg(c,'#a8b4b8',[-36,-46],[0,-56],[36,-46],[34,-44],[0,-52],[-34,-44]);rr(c,-8,-22,16,22,1,'#4a3220');rr(c,-6,-20,12,20,0,'#2a1c10');ell(c,-26,-14,4,3,'#f4f0e6');ell(c,-20,-12,3.4,2.6,'#e8e2d4');ell(c,24,-12,4,3,'#f4f0e6')}},
 woodpile:{n:'Split-cedar woodpile',t:'C',h:28,bw:20,d(c){dsh(c,20);for(let r=0;r<4;r++)for(let k=0;k<5-(r>2?1:0);k++){const x=-17+k*7+(r%2)*3.5;ell(c,x,-3-r*5.4,3.4,2.8,['#c88a5a','#b87a4a','#d89a68'][(r+k)%3]);ell(c,x,-3-r*5.4,1.4,1.1,'#e8b888')}dln(c,'#6a4a2c',1.8,[16,-2],[22,-20]);dpg(c,'#8a8e92',[19,-22],[26,-20],[22,-16]);}},
 smokerack:{n:'Fish-smoking rack',t:'R',h:46,bw:26,d(c){dsh(c,26);ell(c,0,0,12,3,'#3a3028');for(let i=0;i<4;i++)ell(c,-6+i*4,-2,2,2.6,'#e86a1c');for(const x of[-24,24]){dln(c,'#6a4a2c',2.4,[x,0],[x*.9,-40])}dln(c,'#7a5a38',2.4,[-24,-36],[24,-36]);dln(c,'#7a5a38',2.2,[-23,-24],[23,-24]);for(let i=0;i<5;i++){const x=-18+i*9;dpg(c,'#e8805a',[x-2.4,-36],[x+2.4,-36],[x+2,-20],[x-2,-20]);dln(c,'#c85a38',.7,[x,-36],[x,-21])}for(let i=0;i<3;i++)ell(c,-6+i*7,-44-i*4,3.4-i*.5,2,'rgba(190,190,190,.35)')}},
 cabin:{n:"Ranger's cabin",t:'E',h:62,bw:34,d(c){dsh(c,34);rr(c,-30,-34,60,34,1,'#7a5230');for(let i=0;i<7;i++){rr(c,-30,-34+i*5,60,2.4,1.2,i%2?'#8a6238':'#6a4426')}for(let i=0;i<7;i++)ell(c,-30,-31.8+i*5,1.6,1.4,'#a07a4a');dpg(c,'#5a3c24',[-30,-31.5],[0,-52],[30,-31.5]);for(let i=-3;i<=3;i++)rr(c,i*8-.3,-31.5-(1-Math.abs(i)/3.6)*20,.6,(1-Math.abs(i)/3.6)*20,0,'rgba(30,15,5,.4)');dpg(c,'#4a5a3a',[-36,-32],[0,-60],[36,-32],[30,-31],[0,-52],[-30,-31]);rr(c,10,-62,5,14,0,'#6a6a64');rr(c,-4,-24,14,24,1,'#3a2616');ell(c,6,-12,1,1,'#e8c040');rr(c,-26,-26,13,11,1,'#e8d890');rr(c,-26,-26,13,11,1,null);dln(c,'#4a3220',1,[-19.5,-26],[-19.5,-15]);dln(c,'#4a3220',1,[-26,-20.5],[-13,-20.5]);rr(c,17,-26,10,10,1,'#e8d890');ell(c,18,-3,6,2,'#5a8a4a');dpg(c,'#f4efe0',[22,-36],[26,-36],[26,-42],[22,-42])}},
});

/* where each new decoration belongs (habitat id) and what it is */
const DECINFO={
 fishtrap:['mg','Rows of bamboo stakes driven into a tidal flat, with a net strung between them. Coastal fishers use stake traps like this to catch fish as the tide goes out.'],
 jetty:['mg','A simple timber jetty on stilts, built out over the shallows so boats can tie up and fishers can reach deeper water.'],
 jukung:['mg','A jukung is a traditional Indonesian fishing boat. Outriggers on both sides keep the narrow hull steady under its sail.'],
 rattan:['sr','Baskets woven from rattan, a climbing palm of the rainforest. Its long, tough canes are split and plaited into baskets and furniture.'],
 leanto:['sr','A bamboo and palm-thatch lean-to, the kind of simple shelter made in a forest camp in an afternoon.'],
 liana:['sr','A swing hung from a thick liana, the woody vine that climbs rainforest trees towards the light.'],
 coop:['kg','A bamboo cage for chickens, common in kampung yards. The slats let air through and keep the birds safe at night.'],
 jemuran:['kg','A jemuran is a bamboo rack for drying washing in the sun, a familiar sight beside kampung houses.'],
 stilthut:['kg','A house raised on stilts, the traditional kampung design. It keeps floors dry in floods, cool in the heat and clear of animals.'],
 picnic:['gc','A checked mat and a basket of fruit: a picnic spot for a Sunday in a city park.'],
 lamppost:['gc','A cast-iron lamp post in the style of old park and street lighting. It glows warm as evening comes.'],
 vgpillar:['gc','A concrete pillar clothed in ferns, bromeliads and flowering plants. Singapore plants up bridge and flyover pillars like this.'],
 peatstack:['ps','Blocks of peat cut from the swamp and stacked to dry, with the spade used to cut them. Peat is made of plants that never fully rotted in the waterlogged soil.'],
 dugout:['ps','A canoe carved from a single log, for moving through slow, tea-brown swamp channels.'],
 firetower:['ps','A timber lookout where rangers watch for smoke. Drained peat can burn underground, so swamp forests are watched closely.'],
 teaset:['ea','A paper parasol over an iron kettle and cups. Oil-paper umbrellas keep off sun and rain, and tea is served in the shade.'],
 gravel:['ea','A dry garden of raked gravel and weathered stones. The raked rings stand for ripples in water, and the stones for islands or mountains.'],
 torii:['ea','A torii is a gate at the entrance of a Shinto shrine. It marks the step from the everyday world into sacred ground, and is often painted vermilion.'],
 rangoli:['in','Rangoli is floor art made from coloured powder or petals, laid at doorways at festivals such as Diwali. Small brass lamps called diyas light it.'],
 bullock:['in','A wooden cart on big spoked wheels, pulled by a pair of oxen. Bullock carts have carried crops and people on village roads for centuries.'],
 chhatri:['in','A chhatri is a domed pavilion on slender columns, common in Rajasthan and across India. It gives shade, and some honour a person.'],
 manioc:['nt','A tipiti, a stretchy woven tube used in the Amazon. Grated manioc (cassava) is squeezed in it to press out the bitter juice, so the starch is safe to eat.'],
 stela:['nt','A stela is an upright carved stone slab. The Maya raised them in their cities to record rulers and dates in glyphs.'],
 fieldtent:['nt','A researchers\' tent at a rainforest field station, where scientists stay while they count plants, birds and insects.'],
 cairn:['ds','A cairn is a pile of stacked stones used as a trail marker. It helps travellers find the way over bare desert ground.'],
 shadetent:['ds','A Bedouin tent, traditionally woven from goat or camel hair in dark and light stripes. It is open on one side for shade and breeze.'],
 mudtower:['ds','A watchtower of sun-dried mud brick. Oasis towns across Arabia and the Sahara built them to look out for traders and raiders.'],
 trailstones:['cf','A little stack of trail stones, soft with moss. In misty mountain forests, markers like this show a path that fog would hide.'],
 prayerflags:['cf','Prayer flags strung between poles, in the Tibetan tradition. The colours are blue, white, red, green and yellow, and the wind is said to carry their blessings.'],
 fogcatcher:['cf','A fog catcher is a tall mesh net. Tiny fog droplets cling to it and run down into a trough, giving mountain villages fresh water.'],
 sled:['tn','A dog sled: wooden runners lashed together, with room for a load of furs and gear. Dog teams have pulled sleds across snow in the Arctic for centuries.'],
 inuksuk:['tn','An inuksuk is a stone landmark built by the Inuit of the Arctic. Different forms mark routes, good hunting and fishing places, or safe places to camp.'],
 lavvu:['tn','A lavvu is the portable tent of the Sámi, the reindeer herders of northern Scandinavia. It is a ring of poles covered in cloth or hide.'],
 digrid:['an','A string grid pegged over an excavation. Archaeologists dig one square at a time and record exactly where each find lay.'],
 menhir:['an','A menhir is a single standing stone, raised thousands of years ago by early farmers. Many stand in Brittany, in France.'],
 circle:['an','A ring of standing stones with lintels laid across the tops. Stone circles were raised in the New Stone Age and the Bronze Age, and their purpose is still debated.'],
 ladder:['bo','A notched-log ladder: a trunk with steps cut into it. Borneo longhouses are raised on tall posts and reached by ladders like this.'],
 hornbill:['bo','A carved post topped with a rhinoceros hornbill. The hornbill is a sacred bird for the Dayak peoples of Borneo and a symbol of the island.'],
 longhouse:['bo','A longhouse is a long communal house on stilts. Many families live under one roof and share a wide veranda along the front.'],
 railfence:['au','A post-and-rail fence of split timber, the kind that divides paddocks on bush properties.'],
 tank:['au','A corrugated-steel water tank on a timber stand. Rain collects in tanks like this on dry farms and stations.'],
 shearshed:['au','A shearing shed of timber walls and a corrugated-iron roof, where sheep are brought in to be shorn each year.'],
 woodpile:['tr','Split cedar logs stacked to season, with an axe leaning beside. Wet forests give plenty of timber but wood must dry before it burns.'],
 smokerack:['tr','A rack of salmon fillets smoked over a low fire. Coastal peoples of the Pacific Northwest have preserved salmon this way for generations.'],
 cabin:['tr','A log cabin with a moss-green roof, such as a ranger might use in the forest. The chimney gives a little smoke on a damp day.'],
 stones:[0,'Flat stones set in a line, to step across wet ground without sinking in.'],
 bench:[0,'A plain wooden bench to sit on and watch visitors arrive.'],
 pots:[0,'Clay pots planted with small spiky aloe-like plants.'],
 can:[0,'A well-used watering can in blue-green metal.'],
 barrel:[0,'A wooden barrel that catches rain from the roof. Gardeners use the water for their plants.'],
 lantern:[0,'A stone lantern, a Japanese garden tradition, with a little light inside.'],
 well:[0,'A kampung well with a wooden roof, a rope and a bucket.'],
 sign:[0,'A wooden signpost with two arrows, pointing the way along the path.'],
 arch:[0,'A trellis arch with climbing flowers growing over it.'],
 hammock:[0,'A rope hammock slung between two posts, for lazy afternoons.'],
 barrow:[0,'A wheelbarrow with a load of soil and stones.'],
 koi:[0,'A small pond of koi, ornamental carp bred in many colours.'],
 moongate:[0,'A moon gate is a round opening in a garden wall, a feature of Chinese gardens. It frames the view beyond.'],
 boardwalk:[0,'A boardwalk of planks that keeps feet dry over soft ground.'],
 chimes:[0,'Bamboo chimes that knock together softly in the breeze.'],
 shrine:[0,'A little stone shrine with a lamp glowing inside.'],
 pavilion:[0,'A pavilion with red pillars and lanterns, a place to rest in the evening.'],
 bridge:[0,'An old stone bridge with a single arch.'],
 ruin:[0,'An overgrown stone arch, left from a building long gone, now covered in moss and creeper.']};
for(const k in DECINFO){const O=GORN[k];if(O){O.x=DECINFO[k][1];if(DECINFO[k][0])O.hb=DECINFO[k][0]}}
/* ---- Grove X painted decorations (3D forms, then painted). Each is a small WebP loaded only when it is drawn. Nothing loads in the normal Grove. ---- */
/*§ Grove X painted decorations: small WebP files in grovex/deco/, fetched only when a decoration is drawn. */
const GXD={m:null,p:null,im:new Map()};
function gxDeco(c,id){if(!GXH.a)return false;
 if(!GXD.m){if(!GXD.p)GXD.p=fetch('grovex/deco/deco.json?v='+BUILD).then(r=>r.json()).then(j=>{GXD.m=j;G.ld=1}).catch(()=>{GXD.m={}});return false}
 const m=GXD.m[id];if(!m)return false;let e=GXD.im.get(id);
 if(!e){e={st:0,t:0};GXD.im.set(id,e);fetch('grovex/deco/'+id+'.webp?v='+BUILD).then(r=>r.blob()).then(b=>createImageBitmap(b)).then(bm=>{e.bm=bm;e.st=1;e.t=performance.now();gxDecoTrim();G.ld=1}).catch(()=>{e.st=2});return false}
 if(e.st!==1)return false;e.t=performance.now();
 const q=1/m.ppu;flat(c);c.fillStyle='rgba(40,30,15,.2)';c.beginPath();c.ellipse(0,1,m.w*q*.42,Math.max(2,m.h*q*.06),0,0,6.3);c.fill();c.drawImage(e.bm,-m.ax*q,-m.ay*q,m.w*q,m.h*q);return true}
/* at most 24 painted decorations are kept decoded; the least recently drawn go first (and reload if drawn again) */
function gxDecoTrim(){const ok=[...GXD.im].filter(([k,e])=>e.st===1);if(ok.length<=24)return;ok.sort((a,b)=>a[1].t-b[1].t);const now=performance.now();for(const [k,e] of ok.slice(0,ok.length-24)){if(now-e.t<1500)continue;e.bm.close&&e.bm.close();GXD.im.delete(k)}}
function gxDecoFree(){GXD.im.forEach(e=>e.bm&&e.bm.close&&e.bm.close());GXD.im.clear()}

const GORNT=['C','R','E','M'];

/* ---- recolouring ---- */
function wHSL(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;if(mx===mn)return[0,0,l];const d=mx-mn,s=l>.5?d/(2-mx-mn):d/(mx+mn);let h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;return[(h*60+360)%360,s,l]}
function wRGB(h,s,l){const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;let r,g,b;if(h<60)[r,g,b]=[c,x,0];else if(h<120)[r,g,b]=[x,c,0];else if(h<180)[r,g,b]=[0,c,x];else if(h<240)[r,g,b]=[0,x,c];else if(h<300)[r,g,b]=[x,0,c];else[r,g,b]=[c,0,x];return[(r+m)*255,(g+m)*255,(b+m)*255]}
const wIn=(h,[a,b])=>a<=b?h>=a&&h<=b:h>=a||h<=b;
function wCultPx(cv,cu){const g=cv.getContext('2d');let im;try{im=g.getImageData(0,0,cv.width,cv.height)}catch(e){return}const d=im.data,W=cv.width;
 for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const [h,s,l]=wHSL(d[i],d[i+1],d[i+2]);
  for(const r of cu.r){const grey=r.grey&&s<.25&&d[i+2]>d[i]&&l>.3&&l<.85;if(!grey&&(s<(r.s||.22)||!wIn(h,r.h)))continue;let o;
   if(r.to==='white')o=wRGB(42,.25,Math.min(.97,.66+l*.34));
   else if(r.to==='var'){const p=(i>>2),x=p%W,y=(p/W)|0,v=Math.sin(x*.42+Math.sin(y*.16)*2.2)+Math.sin(y*.09+x*.05)*.6;if(v<.55)break;o=wRGB(52,.42,Math.min(.95,.7+l*.28))}
   else o=wRGB(r.to.h,r.to.sa!=null?r.to.sa:Math.min(1,Math.max(.25,s)*r.to.s),Math.max(.04,Math.min(.96,l+r.to.l)));
   d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2];break}}
 g.putImageData(im,0,0)}
function wMorphPx(cv,mt){const g=cv.getContext('2d');let im;try{im=g.getImageData(0,0,cv.width,cv.height)}catch(e){return}const d=im.data;
 for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const [h,s,l]=wHSL(d[i],d[i+1],d[i+2]);let o;
  if(mt==='alb')o=l<.16?wRGB(8,.3,.84):wRGB(34,.13,.68+l*.3);
  else if(mt==='leu')o=l<.15?null:wRGB(40,.08,.72+l*.26);
  else if(mt==='mel')o=wRGB(h,s*.3,.06+l*.24);
  else if(mt==='xan')o=l<.13?null:wRGB(46,Math.max(.55,s),.34+l*.58);
  else if(mt==='ery')o=l<.13?null:wRGB(8,Math.max(.5,s),.26+l*.55);
  else if(mt==='blu')o=l<.13?null:wRGB(205,Math.max(.32,s*.8),.24+l*.6);
  if(o){d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2]}}
 g.putImageData(im,0,0)}

/* ---- state helpers ---- */
const wst=()=>{const g=gst();if(g.dew==null)g.dew=0;g.wl=g.wl||{c:{},m:{},o:{}};g.wp=g.wp||0;g.or=g.or||[];g.cvs=g.cvs||{};g.ms=g.ms||{};return g};
const wCultsOf=k=>{const g=wst();return GCULT.filter(c=>c.k===k&&g.wl.c[c.id])};
const wOrnPlaced=id=>wst().or.filter(o=>o[0]===id).length;

/* Dewdrops for the visitors that just arrived; also rolls morphs for them */
function gDewArrive(id,got,fresh,wx){const g=wst();let n=0;for(const vid of got){const v=VIS[vid];if(v)n+=WDROP[v.t]||1}n+=fresh.length*WFIRST;if(wx&&wx!=='clear')n=Math.ceil(n*1.5);g.dew+=n;G.dewGain=(G.dewGain||0)+n;
 const mo={};for(const vid of got){const v=VIS[vid];if(!v)continue;const un=gMorphsOf(v).filter(mt=>g.wl.m[vid+'~'+mt]);if(!un.length)continue;const mt=un[Math.floor(Math.random()*un.length)];if(Math.random()<WMCH[g.wl.m[vid+'~'+mt]]){mo[vid]=mt;const key=vid+'~'+mt;if(!g.ms[key])g.ms[key]=gDay();(G.morphNew=G.morphNew||[]).push(key)}}
 return mo}

/* ---- pulling ---- */
function wRollTier(force){const g=wst();if(g.wp>=WPITY-1)return'M';let r=Math.random()*100;const ts=force?['R','E','M']:['C','R','E','M'];const tot=ts.reduce((a,t)=>a+WTIER[t].p,0);r=Math.random()*tot;for(const t of ts){r-=WTIER[t].p;if(r<=0)return t}return ts[ts.length-1]}
function wPool(kind,t){const g=wst();if(kind==='c')return GCULT.filter(c=>c.t===t).map(c=>c.id);if(kind==='o')return Object.keys(GORN).filter(id=>GORN[id].t===t);
 const out=[];for(const vid in g.log){const v=VIS[vid];if(!v||WMT[v.t]!==t)continue;for(const mt of gMorphsOf(v))out.push(vid+'~'+mt)}return out}
function wPullOne(force){const g=wst();const t=wRollTier(force);g.wp=t==='M'?0:g.wp+1;
 const ks=Object.keys(WKIND).filter(k=>wPool(k,t).length);let r=Math.random()*ks.reduce((a,k)=>a+WKIND[k],0),kind=ks[ks.length-1];for(const k of ks){r-=WKIND[k];if(r<=0){kind=k;break}}
 let pool=wPool(kind,t);/* HABITAT FOCUS (removable): an ornament pull draws only from the chosen habitat's ornaments; a tier with none there uses the full list */
 if(kind==='o'&&g.wf){const fp=pool.filter(i=>GORN[i].hb===g.wf);if(fp.length)pool=fp}
 const id=pool[Math.floor(Math.random()*pool.length)],res={kind,id,t,back:0,isNew:0,lvl:0};
 if(kind==='c'){if(g.wl.c[id])res.back=WTIER[t].back;else{g.wl.c[id]=1;res.isNew=1}}
 else if(kind==='m'){const lv=g.wl.m[id]||0;if(lv>=WMAXM)res.back=WTIER[t].back;else{g.wl.m[id]=lv+1;res.lvl=lv+1;res.isNew=!lv}}
 else{const n=g.wl.o[id]||0;if(n>=WMAXO)res.back=WTIER[t].back;else{g.wl.o[id]=n+1;res.lvl=n+1;res.isNew=!n}}
 g.dew+=res.back;return res}
function wPull(n){const g=wst(),price=n===10?WPRICE10:WPRICE;if(g.dew<price){gSheet(`<h2>Not enough Dewdrops</h2><p>${n===10?'Ten pulls cost':'A pull costs'} ${price} Dewdrops. You have ${gfmt(g.dew)}.</p><p class="sm">Visitors bring Dewdrops when they arrive: more for rarer visitors, 10 extra the first time one ever comes, and half as much again in rain and storms.</p>`,b=>{});return}
 g.dew-=price;const out=[];for(let i=0;i<n;i++){const force=n===10&&i===n-1&&!out.some(r=>r.t!=='C');out.push(wPullOne(force))}save();gRefresh();wResults(out,n)}

/* ---- pictures ---- */
const WPIC=new Map();
function wCultPic(id){if(WPIC.has(id))return WPIC.get(id);const cu=GCV[id],k=cu.k,dk=P[k].drawAs||k,bb=gbb(dk),sc=Math.min(110/(bb.x1-bb.x0),110/(bb.y1-bb.y0));const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');g.translate(64-(bb.x0+bb.x1)/2*sc,124-bb.y1*sc);g.scale(sc,sc);try{gPaint(g,dk,0,k,sc)}catch(e){}flat(g);g.setTransform(1,0,0,1,0,0);wCultPx(cv,cu);const u=cv.toDataURL();WPIC.set(id,u);return u}
function wOrnPic(id){const key='o:'+id;if(WPIC.has(key))return WPIC.get(key);const O=GORN[id],cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d'),hh=Math.max(14,O.h||10),sc=Math.min(100/(O.bw*2+8),96/(hh+10));g.translate(64,(O.h?112:70));g.scale(sc,sc);paper(g,sc);try{O.d(g)}catch(e){}flat(g);const u=cv.toDataURL();WPIC.set(key,u);return u}
function wPic(kind,id){if(kind==='c')return wCultPic(id);if(kind==='o')return wOrnPic(id);const [vid,mt]=id.split('~');return gVPic(gMorphV(VIS[vid],mt),1)}
function wName(kind,id){if(kind==='c')return GCV[id].n;if(kind==='o')return GORN[id].n;const [vid,mt]=id.split('~');return gMorphName(VIS[vid],mt)}

/* ---- sheets ---- */
let wTab='c';
/* ---- the pull animation: a flower bud rises from the well, blooms, then the results show ---- */
const WPET={C:['#f9eef3','#e7a9c3'],R:['#d6ecff','#4f9ae0'],E:['#ead8ff','#9a5ad6'],M:['#fff0b8','#f0b32a']};
function wellArt(g,q,t,tier){const [pl,pd]=WPET[tier],col=WTIER[tier].col,E=x=>x<0?0:x>1?1:x*x*(3-2*x),cl=x=>x<0?0:x>1?1:x;
 const rise=q<=0?.3+Math.sin(t*2.2)*.025:.3+.7*(1-Math.pow(1-cl(q/.4),3)),b=E((q-.36)/.42),fl=q>.76?Math.sin(cl((q-.76)/.24)*Math.PI):0,sc=(.7+.3*rise)*(1+b*.35);
 const cx=120,wy=214,topY=wy-4-rise*88,sway=Math.sin(t*1.7)*(q>0?1.5:2.5)*(1-b*.6);
 g.clearRect(0,0,240,280);
 /* glow in the water, tinted by the best thing in this pull */
 const wg=g.createRadialGradient(cx,wy,4,cx,wy,95);wg.addColorStop(0,col+(q>0?'cc':'66'));wg.addColorStop(1,col+'00');g.fillStyle=wg;g.fillRect(0,0,240,280);
 /* well wall */
 g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(cx,266,62,9,0,0,7);g.fill();
 g.fillStyle='#9a948a';g.beginPath();g.moveTo(68,wy);g.lineTo(68,262);g.ellipse(cx,262,52,12,0,Math.PI,0,true);g.lineTo(172,wy);g.fill();
 g.fillStyle='#a8a196';g.fillRect(68,wy,104,48);g.beginPath();g.ellipse(cx,262,52,12,0,0,Math.PI);g.fill();
 g.strokeStyle='#8a847a';g.lineWidth=1.4;for(let r=0;r<3;r++){const y=wy+8+r*15;g.beginPath();g.moveTo(68,y);g.lineTo(172,y);g.stroke();for(let i=0;i<4;i++){const x=68+((i*26+(r%2?13:0))%104);g.beginPath();g.moveTo(x,y);g.lineTo(x,y+15);g.stroke()}}
 g.fillStyle='#4f9a3f';g.beginPath();g.ellipse(80,248,9,4,-.3,0,7);g.ellipse(160,236,7,3,.4,0,7);g.fill();
 /* rim, back half, and water */
 g.fillStyle='#c4bdb0';g.beginPath();g.ellipse(cx,wy,54,15,0,0,7);g.fill();
 g.fillStyle='#2f5a78';g.beginPath();g.ellipse(cx,wy,43,10.5,0,0,7);g.fill();
 g.fillStyle='#4a86ac';g.beginPath();g.ellipse(cx,wy+1,38,8,0,0,7);g.fill();
 g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.4;for(let i=0;i<2;i++){const k=((t*.45+i*.5)%1);g.globalAlpha=(1-k)*.8;g.beginPath();g.ellipse(cx,wy+1,6+k*32,1.5+k*6.5,0,0,7);g.stroke()}g.globalAlpha=1;
 /* stem and leaves */
 g.save();g.beginPath();g.rect(0,0,240,wy+1);g.clip();
 const bx=cx+sway,by=topY;g.strokeStyle='#3f8a34';g.lineWidth=5.5;g.lineCap='round';g.beginPath();g.moveTo(cx,wy+2);g.quadraticCurveTo(cx-sway*1.8,(wy+by)/2,bx,by+6);g.stroke();
 g.strokeStyle='#5aa84a';g.lineWidth=2;g.beginPath();g.moveTo(cx+1,wy);g.quadraticCurveTo(cx-sway*1.8+1,(wy+by)/2,bx+1,by+8);g.stroke();
 for(const sd of[-1,1]){const ly=wy-(wy-by)*(.34+(sd>0?.14:0)),lx=cx-sway*1.6*.55+sd*2,la=cl((rise-.4)/.6);if(la>0){g.save();g.translate(lx,ly);g.rotate(sd*(.9+Math.sin(t*2+sd)*.06)-Math.PI/2*0);g.scale(la,la);g.fillStyle=sd<0?'#4f9a3f':'#5aa84a';g.beginPath();g.moveTo(0,0);g.bezierCurveTo(8*sd,-10,22*sd,-8,30*sd,-1);g.bezierCurveTo(22*sd,6,8*sd,5,0,0);g.fill();g.restore()}}
 /* bloom light behind the flower */
 if(b>0){const bg=g.createRadialGradient(bx,by-8,4,bx,by-8,120);bg.addColorStop(0,col+'ee');bg.addColorStop(1,col+'00');g.globalAlpha=b;g.fillStyle=bg;g.fillRect(0,0,240,280);g.globalAlpha=1;
  g.save();g.translate(bx,by-8);g.rotate(t*.35);for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.beginPath();g.moveTo(0,0);g.lineTo(-7,-105*b);g.lineTo(7,-105*b);g.closePath();g.fillStyle=col+'44';g.fill()}g.restore()}
 /* petals: closed bud -> open flower */
 g.save();g.translate(bx,by);g.rotate(sway*.02);g.scale(sc,sc);
 const petal=(len,w,ang,a,b2)=>{g.save();g.rotate(ang);const gr=g.createLinearGradient(0,0,0,-len);gr.addColorStop(0,b2);gr.addColorStop(1,a);g.fillStyle=gr;g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-w,-len*.3,-w*.85,-len*.85,0,-len);g.bezierCurveTo(w*.85,-len*.85,w,-len*.3,0,0);g.fill();g.stroke();g.restore()};
 const wob=q>0&&q<.36?Math.sin(q*140)*.05*(q/.36):0;g.rotate(wob);
 for(let i=0;i<9;i++)petal(50,15,(i/8-.5)*(.5+2.3*b)+(i%2?.02:-.02),pl,pd);
 for(let i=0;i<7;i++)petal(38,12,(i/6-.5)*(.34+1.7*b)+.04,pl,pd);
 /* centre */
 g.fillStyle='#f6c648';g.beginPath();g.arc(0,-4-b*3,3+b*8,0,7);g.fill();g.fillStyle='#fff6c8';g.beginPath();g.arc(-1,-6-b*3,1.5+b*3.5,0,7);g.fill();
 /* green sepals wrap the bud and fold away as it blooms */
 const sp=1-b;if(sp>.02)for(const sd of[-1,0,1]){g.save();g.rotate(sd*(.25+(1-sp)*1.6));g.globalAlpha=Math.min(1,sp*1.4);g.fillStyle=sd?'#3f8a34':'#4f9a3f';g.beginPath();g.moveTo(0,4);g.bezierCurveTo(-13,-8,-10,-34,0,-40*sp-8);g.bezierCurveTo(10,-34,13,-8,0,4);g.fill();g.restore()}
 g.restore();g.restore();
 /* drifting sparkles, rising once it blooms */
 if(b>.3){for(let i=0;i<22;i++){const k=(t*.35+i*.137)%1,a=i*2.4+t*.3,r=14+k*88*b;g.globalAlpha=Math.sin(k*Math.PI)*b;g.fillStyle=i%3?col:'#fff';g.beginPath();g.arc(bx+Math.cos(a)*r,by-8-k*50+Math.sin(a)*r*.4,1.4+(i%3)*.9,0,7);g.fill()}g.globalAlpha=1}
 if(fl>0){const fg=g.createRadialGradient(bx,by-8,2,bx,by-8,150);fg.addColorStop(0,'rgba(255,252,240,'+fl+')');fg.addColorStop(1,'rgba(255,252,240,0)');g.fillStyle=fg;g.fillRect(0,0,240,280)}}
function wResults(out,n){const best=out.reduce((a,r)=>Math.max(a,GORNT.indexOf(r.t)),0),tier=GORNT[best],rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const rv=$('#reveal'),box=$('#rbox');rv.classList.add('on','well');box.innerHTML=`<canvas class="podCv" id="wCv" width="480" height="560" role="button" tabindex="0" aria-label="Tap the flower bud to bloom"></canvas><p>Something is stirring in the well. Tap the bud!</p>`;
 const cv=$('#wCv'),g=cv.getContext('2d');g.scale(2,2);let q=0,go=false,done=false,last=performance.now(),t=0;
 const fin=()=>{if(done)return;done=true;rv.classList.remove('on','well');wResultsSheet(out,n)};
 const fr=now=>{if(!cv.isConnected||done)return;const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;if(go){q=Math.min(1,q+dt*.4);if(q>=1&&!fr.e)fr.e=setTimeout(fin,rm?0:500)}wellArt(g,q,t,tier);requestAnimationFrame(fr)};
 const tap=()=>{if(go){if(q>.5){clearTimeout(fr.e);fin()}return}go=true;const hp=box.querySelector('p');if(hp)hp.style.visibility='hidden';play('shake');if(rm){q=1;wellArt(g,1,t,tier);fin();return}
  setTimeout(()=>play(tier==='M'?'myth':tier==='E'?'epic':tier==='R'?'rare':'open'),.8*1000);if(out.some(r=>r.isNew&&tier!=='M'))setTimeout(()=>play('fresh'),1900)};
 cv.onclick=tap;cv.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tap()}};requestAnimationFrame(fr)}
function wResultsSheet(out,n){
 gSheet(`<h2>Wishing Well</h2><p class="sm">${n===10?'Ten pulls':'One pull'}. You have <b>${gfmt(wst().dew)} Dewdrops</b> left.</p><div class="bgrid wres">${out.map((r,i)=>`<button style="border:3px solid ${WTIER[r.t].col};animation-delay:${i*.07}s" data-wk="${r.kind}" data-wi="${r.id}">${r.isNew?'<i class="gdot">New</i>':''}<img alt="" src="${wPic(r.kind,r.id)}"><b>${wName(r.kind,r.id)}</b><small style="color:${WTIER[r.t].col}">${WTIER[r.t].n} ${WKN[r.kind].toLowerCase()}</small><small>${r.back?`+${r.back} Dewdrops back`:r.kind==='m'?`Level ${r.lvl}: shows in ${Math.round(WMCH[r.lvl]*100)}% of visits`:r.kind==='o'?`Copy ${r.lvl} of ${WMAXO}`:'Unlocked'}</small></button>`).join('')}</div>
 <div class="row"><button class="btn" id="wAgain1">Pull again<small>${WPRICE} Dewdrops</small></button><button class="btn alt" id="wAgain10">Pull 10<small>${WPRICE10} Dewdrops</small></button></div><button class="btn ghost" id="wBack">Back to the Well</button>`,b=>{b.querySelector('#wAgain1').onclick=()=>wPull(1);b.querySelector('#wAgain10').onclick=()=>wPull(10);b.querySelector('#wBack').onclick=()=>gWell()})}
function gWell(tab){if(tab)wTab=tab;const g=wst(),left=WPITY-g.wp;
 const coll=wTab==='o'?Object.keys(GORN).filter(id=>g.wl.o[id]).map(id=>{const n=g.wl.o[id],pl=wOrnPlaced(id);return `<button data-po="${id}" ${pl>=n?'aria-disabled="true"':''}><img alt="" src="${wOrnPic(id)}"><b>${GORN[id].n}</b><small style="color:${WTIER[GORN[id].t].col}">${WTIER[GORN[id].t].n}</small><small>${pl} of ${n} placed${pl<n?' · tap to place':''}</small></button>`})
  :wTab==='c'?GCULT.filter(c=>g.wl.c[c.id]).map(c=>`<button data-cv="${c.id}"><img alt="" src="${wCultPic(c.id)}"><b>${c.n}</b><small class="gsci">${c.c}</small><small style="color:${WTIER[c.t].col}">${WTIER[c.t].n}</small></button>`)
  :Object.keys(g.wl.m).sort().map(key=>{const [vid,mt]=key.split('~'),v=VIS[vid];if(!v)return'';const lv=g.wl.m[key];return `<button data-mv="${vid}"><img alt="" src="${g.ms[key]?gVPic(gMorphV(v,mt),1):gVPic(gMorphV(v,mt),0)}"><b>${gMorphName(v,mt)}</b><small style="color:${WTIER[WMT[v.t]].col}">${WTIER[WMT[v.t]].n} · level ${lv}</small><small>${g.ms[key]?'Seen in your Grove':'Not seen yet'} · ${Math.round(WMCH[lv]*100)}% of visits</small></button>`});
 const tot={o:Object.keys(GORN).length,c:GCULT.length};
 gSheet(`<h2>Wishing Well</h2><p>Drop in Dewdrops for decorations, plant cultivars and rare colour forms of your visitors. Everything here is for looks only.</p>
 <p class="sm"><b>${gfmt(g.dew)} Dewdrops.</b> Visitors bring them when they arrive.</p>
 <div class="row"><button class="btn" id="wP1">Pull 1<small>${WPRICE} Dewdrops</small></button><button class="btn alt" id="wP10">Pull 10<small>${WPRICE10} Dewdrops, at least one Rare</small></button></div>
 <p class="sm" id="wFocP">When a pull gives a decoration, pick it from: <select id="wFoc" style="font:inherit;padding:4px 6px;border-radius:8px"><option value="">Any habitat</option>${GROUPS.map(q=>`<option value="${q.id}" ${g.wf===q.id?'selected':''}>${q.n}</option>`).join('')}</select> Odds and prices stay the same, and a tier with no decoration there gives any.</p>
 <p class="sm">Common ${WTIER.C.p}%, Rare ${WTIER.R.p}%, Epic ${WTIER.E.p}%, Mythic ${WTIER.M.p}%. A Mythic is certain within ${left} pull${left===1?'':'s'}. Morphs come only for visitors you've seen.</p>
 <div class="chips gtabs" style="margin-top:10px"><button data-wt="c" aria-pressed="${wTab==='c'}">Cultivars</button><button data-wt="m" aria-pressed="${wTab==='m'}">Morphs</button></div>
 <p class="sm">${wTab==='o'?`${Object.keys(g.wl.o).length} of ${tot.o} found. Up to ${WMAXO} copies of each. Place them anywhere; they don't change visitors or groups.`:wTab==='c'?`${Object.keys(g.wl.c).length} of ${tot.c} found. Pick a cultivar for any copy of its plant from that plant's page.`:`${Object.keys(g.wl.m).length} found. A morph can arrive in place of its visitor. Repeat pulls make it show up more often.`}</p>
 <div class="bgrid">${coll.join('')||'<p class="sm">Nothing yet.</p>'}</div>`,b=>{b.querySelector('#wP1').onclick=()=>wPull(1);b.querySelector('#wP10').onclick=()=>wPull(10);
  {const f=b.querySelector('#wFoc');if(f)f.onchange=()=>{g.wf=f.value||null;save()}}
  b.querySelectorAll('[data-wt]').forEach(e=>e.onclick=()=>gWell(e.dataset.wt));
  b.querySelectorAll('[data-po]').forEach(e=>e.onclick=()=>{const id=e.dataset.po;if(wOrnPlaced(id)>=(g.wl.o[id]||0)){gToast(`All your ${GORN[id].n.toLowerCase()} copies are placed. Tap one in the Grove to move it.`);return}gPMStart({o:id,lane:1})});
  b.querySelectorAll('[data-cv]').forEach(e=>e.onclick=()=>{const cu=GCV[e.dataset.cv];gToast(gOwned(cu.k)?`Open a ${P[cu.k].n} in your Grove and pick ${cu.n} under Look.`:`Get ${P[cu.k].n} to grow this cultivar.`)});
  b.querySelectorAll('[data-mv]').forEach(e=>e.onclick=()=>gBookOpen(VIS[e.dataset.mv].g,e.dataset.mv))})}

/* decorations: ornaments won from the Wishing Well, placed from their own menu */
function gMusicSheet(){const g=gst(),md=gMMode(g),pl=g.mpl||[],MODES=[['wx','Weather'],['one','One song'],['seq','In order'],['rnd','Shuffle'],['off','Off']];
 const note={wx:'Morning Dew in clear weather, Rain on Leaves when it rains.',one:'Tap a song to play it on repeat.',seq:'Tick the songs for your playlist. They play in order, two rounds each.',rnd:'Tick the songs for your playlist. They play in a random order, two rounds each.',off:'No music in the Grove.'}[md];
 const list=md==='wx'||md==='off'?'':`<div class="gshop">${GMUS.filter(m=>m[0]!=='auto'&&m[0]!=='off').map(([id,n,w])=>{const open=gWorldOpen(w),on=md==='one'?g.mus===id:pl.includes(id);return `<button class="btn ghost" data-mu="${id}" ${open?'':'disabled'} aria-pressed="${on}">${n}<small>${open?(md==='one'?(on?'Playing':'Play'):(on?'In playlist':'Not in playlist')):'Opens with World '+w}</small></button>`}).join('')}</div>${md==='one'?'':'<div class="row"><button class="btn ghost small" id="gPlAll">Tick all</button><button class="btn ghost small" id="gPlNone">Clear</button></div>'}`;
 gSheet(`<h2>Grove music</h2><div class="chips gtabs">${MODES.map(([id,n])=>`<button data-mm="${id}" aria-pressed="${md===id}">${n}</button>`).join('')}</div><p class="sm">${note}</p>${list}`,b=>{
  b.querySelectorAll('[data-mm]').forEach(e=>e.onclick=()=>{const m=e.dataset.mm;g.mm=m;if(m==='one'&&(!g.mus||g.mus==='auto'||g.mus==='off'))g.mus='g_dew';if((m==='seq'||m==='rnd')&&!gPlList(g).length)g.mpl=GMUS.filter(x=>x[0].startsWith('g_')||x[0].startsWith('s_')).map(x=>x[0]);save();gMusic();gMusicSheet()});
  b.querySelectorAll('[data-mu]').forEach(e=>e.onclick=()=>{const id=e.dataset.mu;if(md==='one'){g.mus=id}else{g.mpl=g.mpl||[];const i=g.mpl.indexOf(id);if(i<0)g.mpl.push(id);else g.mpl.splice(i,1)}save();gMusic();gMusicSheet()});
  const a=b.querySelector('#gPlAll'),c=b.querySelector('#gPlNone');if(a)a.onclick=()=>{g.mpl=GMUS.filter(m=>m[0]!=='auto'&&m[0]!=='off'&&gWorldOpen(m[2])).map(m=>m[0]);save();gMusic();gMusicSheet()};if(c)c.onclick=()=>{g.mpl=[];save();gMusicSheet()}})}
function gDecor(){const g=wst(),ids=Object.keys(GORN).filter(id=>g.wl.o[id]);
 gSheet(`<h2>Plant</h2>${gPlaceTabs('d')}<p class="sm">Ornaments from the Wishing Well. ${ids.length} of ${Object.keys(GORN).length} found. Up to ${WMAXO} copies of each. Place them anywhere; they are for looks only and don't change visitors or groups.</p>${ids.length?`<div class="bgrid">${ids.map(id=>{const n=g.wl.o[id],pl=wOrnPlaced(id);return `<button data-po="${id}" ${pl>=n?'aria-disabled="true"':''}><img alt="" src="${wOrnPic(id)}"><b>${GORN[id].n}</b><small style="color:${WTIER[GORN[id].t].col}">${WTIER[GORN[id].t].n}</small><small>${pl} of ${n} placed${pl<n?' · tap to place':''}</small></button>`}).join('')}</div>`:'<p>Nothing yet. Pull from the Wishing Well to win decorations.</p>'}`,b=>{gTabsBind(b,gPlaceFns);
  b.querySelectorAll('[data-po]').forEach(e=>e.onclick=()=>{const id=e.dataset.po;if(wOrnPlaced(id)>=(g.wl.o[id]||0)){gToast(`All your ${GORN[id].n.toLowerCase()} copies are placed. Tap one in the Grove to move it.`);return}gPMStart({o:id,lane:1})})})}
/* the Look row on a plant's page: the wild form or any unlocked cultivar */
function gCultRow(k,cur){const cs=wCultsOf(k);if(!cs.length)return'';return `<p class="sm" style="margin:8px 0 2px"><b>Look</b></p><div class="chips gtabs">${[['','Wild form'],...cs.map(c=>[c.id,c.n])].map(([id,n])=>`<button data-cvl="${id}" aria-pressed="${(cur||'')===id}">${n}</button>`).join('')}</div>`}
function gCultBind(b,set){b.querySelectorAll('[data-cvl]').forEach(e=>e.onclick=()=>{set(e.dataset.cvl||null);save();G.ld=1})}

/* placed ornaments */
function gDrawOrn(c,id,x,lane,al){const O=GORN[id];if(!O)return;const L=GLANE[lane],u=G.s*L.s,X=gX(x),Y=gY(L.y);if(X<-(O.bw+40)*u||X>G.cw+(O.bw+40)*u)return;c.save();c.globalAlpha=al||1;c.translate(X,Y);c.scale(u,u);paper(c,u*G.dpr);if(!gxDeco(c,id))try{O.d(c)}catch(e){}flat(c);c.restore();flat(c)}
function gOrnSheet(i){const g=wst(),o=g.or[i],O=GORN[o[0]];gSheet(`<div class="dhead"><img alt="" src="${wOrnPic(o[0])}"><div><h2>${O.n}</h2><span class="tierTag" style="background:${WTIER[O.t].col}">${WTIER[O.t].n}</span></div></div><p>${O.x||''}</p>${O.hb?`<p class="sm">Suits the ${(GROUPS.find(q=>q.id===O.hb)||{}).n||''} habitat.</p>`:''}<p class="sm">An ornament from the Wishing Well. It's for looks only and doesn't change visitors or groups.</p>
 <div class="row"><button class="btn ghost" id="woM">Move</button><button class="btn ghost" id="woS">Put away</button></div>`,b=>{b.querySelector('#woM').onclick=()=>gPMStart({o:o[0],oi:i,lane:o[2]});b.querySelector('#woS').onclick=()=>{g.or.splice(i,1);save();gSheetClose();G.ld=1}})}
/* a soft, low knock when an ornament is tapped */
function gOrnSound(){if(!S.snd||gst().psnd===0)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume();const t=AC.currentTime+.01,o=AC.createOscillator(),gn=AC.createGain(),vol=(S.vSfx==null?.7:S.vSfx)*.1;o.type='triangle';o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(90,t+.3);gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(vol,t+.015);gn.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(gn);gn.connect(AC.destination);o.start(t);o.stop(t+.4)}catch(e){}}

/* the Compendium's morph list on a visitor's page */
function gMorphBook(v){const g=wst();return `<h3 class="gh3">Colour morphs</h3><div class="bgrid">${gMorphsOf(v).map(mt=>{const key=v.id+'~'+mt,lv=g.wl.m[key]||0,seen=g.ms[key];return `<button disabled style="opacity:1"><img alt="" src="${gVPic(gMorphV(v,mt),!!seen)}"><b>${seen||lv?gMorphName(v,mt):'???'}</b><small>${seen?'Seen in your Grove':lv?`Unlocked · ${Math.round(WMCH[lv]*100)}% of visits`:'From the Wishing Well'}</small></button>`}).join('')}</div><p class="sm">${gMorphsOf(v).map(mt=>`<b>${GMORPH[mt].n}:</b> ${GMORPH[mt].d}.`).join(' ')}</p>`}
$('#gWell').onclick=()=>{gMenu(false);gWell()};

