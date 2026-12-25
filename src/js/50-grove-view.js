/*§§ =========================================================================
   50. The Grove: camera, plant drawing, actors, taps    (src/js/50-grove-view.js)
   The Grove canvas G, camera and zoom, sprite cache (gSprite), plant
   sizes and drawing, fossils, roaming actors (gActors/gStep) and tap
   handling (gTap).
   ========================================================================= §§*/
/* ---------- the Grove: view ---------- */
const gcv=$('#gcv'),gx=gcv.getContext('2d');
const G={swS:{},ld2:0,dyn:0,wob:new Map(),wcd:new Map(),on:0,raf:0,cw:1,ch:1,dpr:1,s:1.2,camX:0,camY:0,lay:null,ld:1,acts:[],t:0,last:0,acc:0,pm:null,badges:[],chk:0,mk:6,cls:null};
const gclamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function gFit(){G.dpr=Math.min(GQ()===0?1:2,devicePixelRatio||1);G.cw=Math.max(1,gcv.clientWidth);G.ch=Math.max(1,gcv.clientHeight);gcv.width=G.cw*G.dpr|0;gcv.height=G.ch*G.dpr|0;
 if(!G.lay)G.lay=document.createElement('canvas');G.lay.width=gcv.width;G.lay.height=gcv.height;G.minS=Math.min(G.cw/GWID(),G.ch/(GBOT+300));G.maxS=12;gZoom(G.s);G.ld=1}
/* camera: while planting the view stays on the ground; otherwise it roams from the sky above the tallest trees down to the subsoil */
const GSKY=-560,GFREEX=160;
function gCamClamp(){const vw=G.cw/G.s,vh=G.ch/G.s,Wd=GWID();
 if(G.pm){G.camX=vw>=Wd?(Wd-vw)/2:gclamp(G.camX,0,Wd-vw);G.camY=GLANE[2].y+16+(((document.getElementById('gPlace')||{}).offsetHeight||70)+24)/G.s-vh}
 else{const mx=Math.max(0,(vw-Wd)/2)+GFREEX;G.camX=gclamp(G.camX,-mx,Wd-vw+mx);const lo=GSKY,hi=GBOT+24-vh;G.camY=hi<lo?(lo+hi)/2:gclamp(G.camY,lo,hi)}
 gGroundBtn()}
function gGroundBtn(){const b=document.getElementById('gGround');if(!b)return;const vh=G.ch/G.s,off=!G.pm&&(G.camY+vh<GY+30||G.camY>GY-60);b.style.display=off?'':'none'}
function gToGround(){const vh=G.ch/G.s,Wd=GWID(),vw=G.cw/G.s;G.camY=GBOT-vh;if(vw<Wd)G.camX=gclamp(G.camX,0,Wd-vw);else G.camX=(Wd-vw)/2;gCamClamp();G.ld=1;gSaveCam()}
function gZoom(s,ax=G.cw/2,ay=G.ch*.7){const wx=G.camX+ax/G.s,wy=gclamp(G.camY+ay/G.s,G.pm?GY-200:GSKY,GBOT);G.s=gclamp(s,G.minS,G.maxS);G.camX=wx-ax/G.s;G.camY=wy-ay/G.s;gCamClamp();G.ld=1;gSyncSlider()}
function gSyncSlider(){const el=$('#gzs');if(el&&G.maxS>G.minS)el.value=Math.round(1000*Math.log(G.s/G.minS)/Math.log(G.maxS/G.minS))}
/* world bottom: a band of subsoil below the front row */
const GBOT=VH+48;
const gX=x=>(x-G.camX)*G.s,gY=y=>(y-G.camY)*G.s;
/* plant pictures: drawn once per size step and reused */
const GBB={};function gbb(dk){if(GBB[dk])return GBB[dk];const W0=500,H0=430,OX=250,OY=400,Q=2;let r={x0:-40,y0:-120,x1:40,y1:4,pts:[]};
 try{const cv=document.createElement('canvas');cv.width=W0;cv.height=H0;const g=cv.getContext('2d',{willReadFrequently:true});g.translate(OX,OY);g.scale(1/Q,1/Q);DRAW[dk](g,1,0,0,0,dk==='theketapang'?{grove:1}:{});const d=g.getImageData(0,0,W0,H0).data;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for(let y=0;y<H0;y++)for(let x=0;x<W0;x++)if(d[(y*W0+x)*4+3]>16){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1>x0){r={x0:(x0-OX)*Q-8,y0:(y0-OY)*Q-8,x1:(x1-OX)*Q+8,y1:(y1-OY)*Q+8,h:(OY-y0)*Q,pts:[]};const hh=y1-y0,cand=[];for(let y=y0;y<y0+hh*.72;y+=3)for(let x=x0;x<=x1;x+=3)if(d[(y*W0+x)*4+3]>200&&d[((y+2)*W0+x)*4+3]>200)cand.push([(x-OX)*Q,(y-OY)*Q]);
   for(let i=0;i<18&&cand.length;i++){const j=Math.floor(hsh(i*7.3+dk.length)*cand.length);r.pts.push(cand.splice(j,1)[0])}}}catch(e){}
 return GBB[dk]=r}
const GSP=new Map(),GSB={};let GSPpx=0;G.mkPx=0;
const GFL=['#ff8ac0','#fff4f0','#ffd84a','#e84a5a','#b07ae0','#ff9a4a'],GFR=['#e8402a','#f0a020','#7a3a8a','#e8d040','#c86a2a'];
function gSprite(dk,mat,ov,ppu,k,cv){const dk2=cv?dk+'#'+cv:dk,key=dk2+'|'+mat+'|'+ov+'|'+ppu;let sp=GSP.get(key);if(sp){GSP.delete(key);GSP.set(key,sp);return sp}if(G.mkn>0&&performance.now()>G.mkEnd){G.gap=1;return null}G.mkn++; /* builds are limited by time, not count: a fixed few per redraw left hundreds of plants painted by hand every redraw after a zoom */
 const bb=gbb(dk),ms=1,pad=3,w=Math.ceil((bb.x1-bb.x0)*ms*ppu)+pad*2,h=Math.ceil((bb.y1-bb.y0)*ms*ppu)+pad*2;if(G.mkn>1&&G.mkPx+w*h>G.mkMax){G.mkn--;G.gap=1;return null} /* also limited by picture size: a few big ones in one redraw made it crawl */G.mkPx+=w*h;const cv0=document.createElement('canvas');cv0.width=Math.max(1,w);cv0.height=Math.max(1,h);const g=cv0.getContext('2d');
 const ox=pad-bb.x0*ms*ppu,oy=pad-bb.y0*ms*ppu;g.translate(ox,oy);g.scale(ppu*ms,ppu*ms);gPaint(g,dk,ov,k,ppu*ms);if(cv&&GCV[cv]){g.setTransform(1,0,0,1,0,0);wCultPx(cv0,GCV[cv])}
 sp={cv:cv0,ox,oy,ppu};GSP.set(key,sp);GSB[dk2+'|'+mat+'|'+ov]=sp;GSPpx+=cv0.width*cv0.height;
 while(GSPpx>24e6&&GSP.size>1){const [k0,s0]=GSP.entries().next().value;GSP.delete(k0);GSPpx-=s0.cv.width*s0.cv.height;if(GSB[k0.split('|').slice(0,3).join('|')]===s0)delete GSB[k0.split('|').slice(0,3).join('|')]}return sp}
function gPaint(g,dk,ov,k,px){paper(g,px);try{DRAW[dk](g,1,0,0,0,{})}catch(e){}flat(g);const bb=gbb(dk);
 if(ov){const hs=hsh(k.length*3.1+k.charCodeAt(0));for(let i=0;i<bb.pts.length;i++){const [x,y]=bb.pts[i];if(ov===2){const col=GFL[Math.floor(hs*GFL.length)];for(let p=0;p<5;p++)ell(g,x+Math.cos(p*1.256)*2.6,y+Math.sin(p*1.256)*2.6,2.2,2.2,col);ell(g,x,y,1.6,1.6,'#ffd447')}else{const col=GFR[Math.floor(hs*GFR.length)];ell(g,x,y,3.6,3.6,col);ell(g,x-1.1,y-1.2,1.1,1.1,'rgba(255,255,255,.55)')}}}}
const GPPU=[.06,.12,.25,.5,1,1.5,2,3,4,6,8,12,16,24];
function gPPU(want,dk){const bb=gbb(dk),a=(bb.x1-bb.x0)*(bb.y1-bb.y0)*1.33;let p=GPPU.find(q=>q>=want*.95)||24;while(p>.06&&a*p*p>(p>3?7e5:3e6))p=GPPU[GPPU.indexOf(p)-1]||.06;return p} /* pictures finer than 3 px per unit are only kept when small: a big one costs more to paint once than the hand painting it replaces */
/* ---------- plant sizes in the Grove ----------
   Tall trees stand taller, by their real height (in metres, compressed so herbs stay visible); Ketapang, Neko-sugi and secrets keep their size.
   Every plant has 3 growth sizes: Young, Mature, then full size from Flowering on. */
const GREALH={meranti:75,belian:45,keruing:60,gaharu:25,tongkat:8,fishtail:12,diamondpalm:4,staghorn:2,batflower:1,antplant:1,fig:30,baobab:25,lepido:40,larch:30,stonepine:38,dawnredwood:50,jelutong:60,wollemi:40,monkeypuzzle:40,socratea:20,shorea:60,deodar:50,sakura:12,pulai:40,mossoak:30,pine:40,brazilnut:50,ramin:40,ginkgo:35,kapok:70,durian:45,rowan:15,tembusu:30,betung:25,camphor:65,cempedak:20,coconut:30,tualang:85,angsana:40,datepalm:23,seapoison:28,neem:20,rubber:40,banyanfig:25,acacia:20,momiji:10,treefern:10,mangosteen:25,lovi:15,mangrove:30,bakau:25,bungor:20,rambutan:20,tsubaki:10,moringa:10,cecropia:20,bamboo:20,sago:10};
const GSTM=[.55,.78,1,1],GHMC={};
function gHM(k){if(GHMC[k]!=null)return GHMC[k];let f=1;const m=GREALH[k];if(m&&k!=='ketapang'){const bb=gbb(gDK(k,0)),h0=-bb.y0*(P[k].scale||1)*1.15,t=264*Math.pow(m/25,.6);f=gclamp(t/h0,1,3.2)}return GHMC[k]=f}
/* the drawing scale of a plant at a growth stage (Ketapang and secrets as before: x1, then x1.15 once grown) */
function gSc(k,st){const b=P[k].scale||1;if(k==='ketapang'||k==='catsugi'||P[k].tier==='secret')return b*(st?1.15:1);return b*1.15*gHM(k)*GSTM[st||0]}
function gPH(k,st,fm){const dk=gDK(k,st,fm),bb=gbb(dk);return -bb.y0*gSc(k,st)*GLANE[gst().pl[k]?gst().pl[k][0]:gLaneOf(k)].s}
function gDrawPlant(c,k,x,lane,st,al,wk,fm,cv){const L=GLANE[lane],dk=gDK(k,st,fm),ov=gOV(k,st,fm),sc=gSc(k,st)*L.s,mat=st?1:0,ms=1,bb=gbb(dk),X=gX(x),Y=gY(L.y),u=G.s*sc;
 if(X+bb.x1*ms*u<-30||X+bb.x0*ms*u>G.cw+30||Y+bb.y0*ms*u>G.ch+30||Y<-30)return;
 const gxp=GXH.a?(GXH.a.secret?GXH.a.secret(k,dk,u,bb,G.t):null)||GXH.a.plant(k,u,bb,dk,cv):null,want=u*G.dpr,ppu=gxp?0:gPPU(want,dk),big=!cv&&want>3.3&&ppu<want*.95,sp=big||gxp?null:gSprite(dk,mat,ov,ppu,k,cv)||GSB[(cv?dk+'#'+cv:dk)+'|'+mat+'|'+ov];c.globalAlpha=al||1;const wb=wk&&G.wob.get(wk);let sk=0;if(wb){const t=wb.dur-wb.t;sk=wb.amp*wb.dir*Math.exp(-3.2*t/wb.dur)*Math.cos(2*Math.PI*wb.f*t)}else if(P[k].tier==='secret'&&k!=='catsugi'&&!big){/* zoomed in so far that it is painted by hand: it holds still, so it does not force a costly redraw several times a second */sk=Math.sin(G.t*.8+k.length*1.7)*.014;G.swS[k]=[sk,-bb.y0*u]}if(sk){c.save();c.translate(X,Y);c.transform(1,0,-sk,1,0,0);c.translate(-X,-Y)}
 if(gxp)gxp(c,X,Y);else if(sp){const f=u/sp.ppu;c.drawImage(sp.cv,X-sp.ox*f,Y-sp.oy*f,sp.cv.width*f,sp.cv.height*f)}else if(!big&&!gxp&&G.gap&&want<=3.3){/* picture not ready yet: it appears on the next redraw */}else{c.save();if(k==='oasis'&&lane===2){c.beginPath();c.rect(-1e4,-1e4,2e4,1e4+gY(GLANE[2].y+22));c.clip()} /* its sand disc must not hang over the soil edge */c.translate(X,Y);c.scale(u*ms,u*ms);gPaint(c,dk,ov,k,u*G.dpr);c.restore();flat(c)}if(sk)c.restore();c.globalAlpha=1}
const GFDRAW={
 pond(c){ell(c,0,2,46,9,'#5a8ab0');ell(c,0,1,40,6.5,'#7ab0d0');ell(c,-12,0,8,2,'#b8e0f0');ell(c,18,0,7,3,'#4a9a3a');ell(c,22,-1,2,2,'#ff8ac0')},
 stream(c){c.beginPath();c.moveTo(-72,2);c.bezierCurveTo(-40,-6,-20,10,0,2);c.bezierCurveTo(20,-6,45,10,72,1);c.lineTo(72,7);c.bezierCurveTo(45,14,20,2,0,8);c.bezierCurveTo(-20,14,-40,2,-72,8);c.closePath();c.fillStyle='#6aa0c8';c.fill();ell(c,-30,3,10,1.5,'#c8e8f8');ell(c,30,4,8,1.5,'#c8e8f8');for(const x of[-60,-8,52])ell(c,x,-1,5,3.5,'#9a9a90')},
 log(c){rr(c,-34,-14,68,14,7,'#8a5c36');ell(c,34,-7,6,7,'#c89a6a');ell(c,34,-7,3,3.5,'#8a5c36');ell(c,-10,-14,6,3,'#5a9a3a');ell(c,4,-14,4,2,'#6aaa48');ell(c,-22,-13,3,4,'#e8d8b0');ell(c,-22,-17,4,2,'#d86a4a')},
 rock(c){ell(c,-12,-9,16,11,'#8a8a82');ell(c,10,-7,12,8,'#9a9a90');ell(c,0,-16,9,7,'#a8a89e');ell(c,-16,-14,4,2,'#6a9a4a')},
 litter(c){for(let i=0;i<14;i++){const x=-20+i*3.1,y=-3-Math.sin(i*1.7)*3-(i%3);leaf(c,x,y,8,3,i*1.3,['#a8743a','#c8903a','#8a5c2a','#6a8a3a'][i%4])}},
 sand(c){ell(c,0,1,32,6,'#e8d29a');ell(c,-8,0,12,2,'#f4e2b0');ell(c,14,1,6,1.5,'#d8c088');ell(c,20,-1,2.5,2,'#c8b078')},
 bath(c){rr(c,-3,-22,6,22,2,'#b8b0a0');rr(c,-8,-4,16,4,2,'#a8a090');ell(c,0,-23,14,4,'#c8c0b0');ell(c,0,-24,11,2.5,'#8ac0e0')},
 hotel(c){rr(c,-12,-40,24,40,2,'#a07040');c.fillStyle='#a07040';c.beginPath();c.moveTo(-15,-40);c.lineTo(0,-50);c.lineTo(15,-40);c.closePath();c.fill();for(let r=0;r<3;r++)for(let k=0;k<3;k++)ell(c,-7+k*7,-33+r*11,2.6,2.6,['#5a3a1a','#c8a060','#7a8a4a'][(r+k)%3])},
 mound(c){c.beginPath();c.moveTo(-16,0);c.quadraticCurveTo(-12,-30,-4,-44);c.quadraticCurveTo(2,-48,6,-38);c.quadraticCurveTo(14,-20,16,0);c.closePath();c.fillStyle='#b8784a';c.fill();for(let i=0;i<5;i++)ell(c,-6+i*3,-8-i*7,1.6,1.2,'#7a4a2a')},
 nest(c){rr(c,-2,-60,4,60,1.5,'#7a5a3a');rr(c,-9,-74,18,18,2,'#b88a5a');c.fillStyle='#8a5a3a';c.beginPath();c.moveTo(-11,-74);c.lineTo(0,-82);c.lineTo(11,-74);c.closePath();c.fill();ell(c,0,-66,3.2,3.2,'#3a2a1a')},
 fountain(c){rr(c,-16,-10,32,10,4,'#8a8a82');ell(c,0,-10,14,3,'#8ac0e0');c.save();c.translate(-4,-14);c.rotate(-.4);rr(c,-2,-22,5,26,2,'#8ab04a');c.restore();rr(c,8,-30,4,30,1.5,'#6a9a3a');ell(c,-9,-30,2,2,'#c8e8f8')},
 mud(c){ell(c,0,2,40,7,'#6a4a2a');ell(c,-8,1,22,3.5,'#8a6a3a');ell(c,18,0,4,1.5,'#9a7a4a');ell(c,-22,1,3,1.2,'#9a7a4a')},
 lantern(c){rr(c,-3,-52,6,52,2,'#6a6a62');rr(c,-11,-68,22,18,3,'#8a8a80');ell(c,0,-59,6,6,'#ffd86a');rr(c,-14,-72,28,6,2,'#6a6a62');flat(c);const gg=c.createRadialGradient(0,-59,2,0,-59,40);gg.addColorStop(0,'rgba(255,220,120,.45)');gg.addColorStop(1,'rgba(255,220,120,0)');c.fillStyle=gg;c.fillRect(-40,-99,80,80)},
 salt(c){rr(c,-14,-20,28,20,4,'#f0ece0');rr(c,-14,-20,28,6,3,'#fffaf0');ell(c,6,-10,3,2,'#d8d0c0')},
 snag(c){c.fillStyle='#7a6a5a';c.beginPath();c.moveTo(-9,0);c.lineTo(-6,-100);c.lineTo(-2,-112);c.lineTo(5,-98);c.lineTo(9,0);c.closePath();c.fill();for(const [x,y,l,a] of[[-5,-70,28,-2.6],[4,-84,24,-.5],[-4,-50,18,-2.4]])CL(c,[x,y,x+Math.cos(a)*l,y+Math.sin(a)*l],4,'#7a6a5a');ell(c,1,-60,3,4,'#3a2a1a')},
 spring(c){ell(c,0,2,44,8,'#8a8a82');ell(c,0,1,38,6,'#9ad0d8');for(let i=0;i<3;i++)ell(c,-16+i*16,-8-i*4,10,6,'rgba(255,255,255,.45)');ell(c,30,-3,6,5,'#9a9a90');ell(c,-32,-2,5,4,'#a8a89e')},
 fossil(c){ell(c,0,1,34,6,'#d8c8a0');c.strokeStyle='#f4ecd8';c.lineWidth=2.4;c.lineCap='round';c.beginPath();c.moveTo(-24,0);c.quadraticCurveTo(0,-4,22,-1);c.stroke();for(let i=0;i<6;i++){c.beginPath();c.moveTo(-16+i*7,-1);c.lineTo(-14+i*7,-6);c.stroke()}ell(c,24,-1,4,3,'#f4ecd8')}};
function gDrawFeat(c,ty,x,lane,al,bad){const L=GLANE[lane],u=G.s*L.s,X=gX(x),Y=gY(L.y);if(X<-90*u||X>G.cw+90*u)return;c.save();c.globalAlpha=al||1;c.translate(X,Y);c.scale(u,u);const gxf=GXH.a&&GXH.a.feat?GXH.a.feat(ty):null;if(gxf)gxf(c);else{paper(c,u*G.dpr);try{(GFDRAW[ty]||GFDRAW.rock)(c)}catch(e){}flat(c)}
 if(bad){const F=GFEAT[ty],hh=Math.max(10,F.h||10);c.globalAlpha=.45;rr(c,-F.bw,-hh,F.bw*2,hh+6,4,'#d9302a')}c.restore();flat(c)}
const FOSYB=780,FOSZ=1.4;
/* Fossilized Ketapang v2: the game's own ketapang sprite (DRAW.ketapang), turned to stone, standing upright in a rock face.
   gFossil2(c,cx,yBase,s,z): cx/yBase = world position of the trunk base, s = screen px per world unit, z = size multiplier. */
let GFOS=null;
function gFossilSprite(){if(GFOS)return GFOS;
 const W0=900,H0=820,OX=450,OY=780,cv=document.createElement('canvas');cv.width=W0;cv.height=H0;const g=cv.getContext('2d',{willReadFrequently:true});
 g.translate(OX,OY);try{DRAW.ketapang(g,1,0,0,0,{})}catch(e){}
 const im=g.getImageData(0,0,W0,H0),d=im.data;let x0=1e9,y0=1e9,x1=-1,y1=-1;
 const T=[[56,'#6f634f'],[110,'#9a8d73'],[165,'#c3b696'],[256,'#e4d8b8']];
 for(let i=0;i<d.length;i+=4){if(d[i+3]<40){d[i+3]=0;continue}d[i+3]=255;const l=d[i]*.3+d[i+1]*.59+d[i+2]*.11;const hex=(d[i]<150&&d[i]>d[i+1]*1.15)?'#7a6a50':l<125?'#bfb08c':l<150?'#d6c8a4':'#eee3c6';const n=parseInt(hex.slice(1),16);d[i]=n>>16;d[i+1]=(n>>8)&255;d[i+2]=n&255;
  const p=i/4,x=p%W0,y=(p/W0)|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 g.putImageData(im,0,0);
 // dark outline: stamp the stone shape in dark around itself
 const o=document.createElement('canvas');o.width=W0;o.height=H0;const q=o.getContext('2d');
 const dk=document.createElement('canvas');dk.width=W0;dk.height=H0;const k=dk.getContext('2d');k.drawImage(cv,0,0);k.globalCompositeOperation='source-in';k.fillStyle='#4a3e2c';k.fillRect(0,0,W0,H0);
 for(let a=0;a<12;a++)q.drawImage(dk,Math.cos(a*.5236)*2.2,Math.sin(a*.5236)*2.2);q.drawImage(cv,0,0);
 return GFOS={cv:o,OX,OY,x0,y0,x1,y1}}
function gFossil2(c,cx,yb,s,z=1){if(gY(yb-640*z)>G.ch)return;const F=gFossilSprite(),X=gX(cx),Y=gY(yb),u=s*z;
 const w=(F.x1-F.x0),h=(F.y1-F.y0);c.save();c.translate(X,Y);c.scale(u,u);
 const rnd=i=>((Math.sin(i*127.1+311.7)*43758.5453)%1+1)%1;
 // rock face: a big arched panel the tree is set into
 const pw=w*.7,ph=h*1.1;paper(c,u);c.beginPath();c.moveTo(-pw,70);c.lineTo(-pw,-ph*.55);
 c.quadraticCurveTo(-pw,-ph*1.02,0,-ph*1.04);c.quadraticCurveTo(pw,-ph*1.02,pw,-ph*.55);c.lineTo(pw,70);c.closePath();c.fillStyle='#a59781';c.fill();flat(c);
 c.save();c.clip();c.fillStyle='#8d806c';c.fillRect(-pw,-ph*.25,pw*2,ph);
 c.strokeStyle='rgba(80,66,48,.4)';c.lineWidth=2;for(let i=0;i<9;i++){const yy=-ph*1.0+i*ph*.13;c.beginPath();c.moveTo(-pw,yy);for(let x=-pw;x<=pw;x+=30)c.lineTo(x,yy+Math.sin(x*.02+i)*5+rnd(x+i)*3);c.stroke()}
 c.restore();
 // the stone tree (sits upright, base on yBase); everything below the panel's rim is under the screen (the camera stops at the subsoil), so it is skipped
 const lowY=wy=>gY(yb+wy*z)>G.ch+8,treeLow=lowY(-(F.OY-F.y0));
 if(!treeLow){paper(c,u);c.drawImage(F.cv,-F.OX,-F.OY);flat(c)}
 // inscription, carved into the rock below the roots
 if(!lowY(20)){c.textAlign='center';c.textBaseline='middle';c.font='700 34px Georgia,serif';const tx=0,ty=44;try{c.letterSpacing='5px'}catch(e){}c.fillStyle='rgba(255,246,220,.55)';c.fillText('tcatappa',tx+1.5,ty+2);c.fillStyle='#4a3e2c';c.fillText('tcatappa',tx,ty);try{c.letterSpacing='0px'}catch(e){}}
 // cracks, pebbles, quartz glints
 c.strokeStyle='rgba(45,36,24,.6)';c.lineWidth=2.4;c.lineCap='round';
 for(const [x,y,l] of[[-.45,-.62,70],[.38,-.35,60],[-.3,-.1,50],[.5,-.8,55]]){let px=x*pw*2,py=y*ph;if(lowY(py-10))continue;c.beginPath();c.moveTo(px,py);for(let i=0;i<4;i++){px+=(rnd(i+x*9)-.5)*26;py+=l*.28;c.lineTo(px,py)}c.stroke()}
 c.fillStyle='#fffbea';for(const [x,y] of[[-.7,-.5],[.62,-.2],[-.5,-.9],[.2,-.2],[.7,-.65],[-.25,.0]]){const px=x*pw,py=y*ph,r=7;if(lowY(py-r))continue;c.beginPath();c.moveTo(px,py-r);c.lineTo(px+r*.3,py-r*.3);c.lineTo(px+r,py);c.lineTo(px+r*.3,py+r*.3);c.lineTo(px,py+r);c.lineTo(px-r*.3,py+r*.3);c.lineTo(px-r,py);c.lineTo(px-r*.3,py-r*.3);c.closePath();c.fill()}
 c.restore()}

/* habitat ground is painted once for a stretch three screens wide and copied while the camera stays inside it (dragging used to repaint it on every move) */
function gHabCached(c,cls){if(GXH.a||G.pm){gHabGround(c,cls);return}const L=gHabFull(cls);if(!L.length)return;
 const s=G.s,dpr=G.dpr,vw=G.cw/s,top=GLANE[0].y-140,bot=GLANE[2].y+80,tw=vw*3*s,th=(bot-top)*s;
 if(tw*th*dpr*dpr>8e6){gHabGround(c,cls);return}
 const sig=[s,dpr,G.cw,G.ch,gst().bg,L.map(h=>h.gr.id+':'+h.a+':'+h.b).join(',')].join('|');let T=G.habT;
 if(!T||T.sig!==sig||G.camX<T.x0||G.camX+vw>T.x1){if(!T)T=G.habT={cv:document.createElement('canvas')};const x0=G.camX-vw,sv=[G.camX,G.camY,G.cw,G.ch];
  T.cv.width=Math.ceil(tw*dpr);T.cv.height=Math.ceil(th*dpr);const tc=T.cv.getContext('2d');tc.setTransform(dpr,0,0,dpr,0,0);
  G.camX=x0;G.camY=top;G.cw=tw;G.ch=th;G.habR=null;try{gHabGround(tc,cls)}finally{G.camX=sv[0];G.camY=sv[1];G.cw=sv[2];G.ch=sv[3];G.habR=null}
  T.sig=sig;T.x0=x0;T.x1=x0+vw*3;T.ox=x0;T.top=top}
 c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(T.cv,Math.round((T.ox-G.camX)*s*dpr),Math.round((T.top-G.camY)*s*dpr));c.restore()}
function gLayer(){G.hfM=null;G.hfOn=1;try{gLayer0()}finally{G.hfOn=0;G.hfM=null}}
function gLayer0(){G.mkn=0;G.mkPx=0;G.mkMax=2e6;G.mkEnd=performance.now()+9;G.gap=0;const c=G.lay.getContext('2d'),g=gst(),{cw,ch,s,dpr}=G,Wd=GWID();c.setTransform(dpr,0,0,dpr,0,0);const oy=-G.camY*s,vw=cw/s,bgc=Wd>vw?G.camX/(Wd-vw)*Math.max(0,W-vw):0;
 G.swS={};
 /* sky, ground, soil, rock and habitat ground never change between two redraws that only move a swaying secret or a roamer: that part is kept in G.back and copied */
 const bkKey=[G.camX,G.camY,s,cw,ch,dpr,g.bg].join(),canBk=!G.pm&&!GXH.a,reuse=G.dyn&&canBk&&G.back&&G.bkKey===bkKey;
 if(reuse){c.setTransform(1,0,0,1,0,0);c.drawImage(G.back,0,0);c.setTransform(dpr,0,0,dpr,0,0)}else{
 let pg=false;c.save();try{if(GXH.a&&GXH.a.bg&&GXH.a.bg(g.bg,c,bgc,s,cw,ch,oy))pg=!!(GXH.a.gnd&&GXH.a.gnd(g.bg,c,s,cw,ch,gX(0),gY(206)));else drawBg(c,bgc,s,cw,ch,oy-GBGDROP*.5*s,0,s*dpr,g.bg>1?g.bg:undefined)}catch(e){c.fillStyle='#cde8f0';c.fillRect(0,0,cw,ch)}c.restore();flat(c);
 const pal=GGROUND[g.bg]||GGROUND[1],x0=gX(0),x1=gX(Wd);
 if(!pg)for(let i=0;i<3;i++){const y=GLANE[i].y-14+(i?4:0);c.beginPath();c.moveTo(gX(-300),ch+10);for(let x=-300;x<=Wd+300;x+=30)c.lineTo(gX(x),gY(y+Math.sin(x*.04+i)*2.2));c.lineTo(gX(Wd+300),ch+10);c.closePath();c.fillStyle=shade(i===0?pal[1]:pal[0],i===0?0:-.04*i);c.fill();
  c.fillStyle=shade(pal[1],-.05*i);c.fillRect(gX(-300),gY(y+2),(Wd+600)*s,Math.max(1,3*s))}
 c.fillStyle='rgba(30,20,10,.28)';if(x0>0)c.fillRect(0,0,x0,ch);if(x1<cw)c.fillRect(x1,0,cw-x1,ch);
 // subsoil: darker soil below the front row, with stones, roots and burrows
 if(!pg){const y0=GLANE[2].y+22,col=shade(pal[0],-.2);c.beginPath();c.moveTo(gX(-300),ch+10);for(let x=-300;x<=Wd+300;x+=40)c.lineTo(gX(x),gY(y0+Math.sin(x*.03)*3+Math.sin(x*.11)*1.5));c.lineTo(gX(Wd+300),ch+10);c.closePath();c.fillStyle=col;c.fill();
  c.fillStyle=shade(pal[0],-.3);c.fillRect(gX(-300),gY(y0+34),(Wd+600)*s,Math.max(1,ch-gY(y0+34)+10));
  const xa=Math.max(0,G.camX-40),xb=Math.min(Wd,G.camX+cw/s+40);c.lineCap='round';
  for(let x=Math.floor(xa/23)*23;x<xb;x+=23){const r=((x*9301+49297)%233280)/233280,r2=((x*4271+1013)%9973)/9973,yy=y0+8+r*36;
   if(r<.45){ell(c,gX(x+r2*20),gY(yy),(3+r2*5)*s,(2+r*3)*s,r2<.5?'#9a8f80':'#b3a690')}
   else if(r<.7){c.strokeStyle=shade(pal[0],-.42);c.lineWidth=Math.max(1,1.4*s);c.beginPath();c.moveTo(gX(x),gY(y0+2));c.quadraticCurveTo(gX(x+10+r2*14),gY(yy-6),gX(x+4+r2*26),gY(yy+8));c.stroke()}
   else if(r<.82){ell(c,gX(x),gY(yy),6*s,3.4*s,shade(pal[0],-.45));ell(c,gX(x),gY(yy),4*s,2*s,shade(pal[0],-.55))}}
  c.lineCap='butt'}
 for(const xe of[0,Wd])for(let i=-3;i<=3;i++){const px=gX(xe+i*9*(xe?1:-1));rr(c,px-1.5*s,gY(GY+40)-34*s,3*s,34*s,1.5*s,'#8a6a42')}
 gFossil2(c,Wd/2,FOSYB,s,FOSZ); // deep underground, only seen zoomed out
 // habitat ground for finished groups, then the group ground glow
 const cls=G.cls||gClusters();gHabCached(c,cls);for(const gr of GROUPS){const cl=cls[gr.id];if(!cl.slots)continue;const cx=gX(cl.cx),rx=((cl.x1-cl.x0)/2+90)*s,cy=gY(GY+16);const gg=c.createRadialGradient(cx,cy,0,cx,cy,rx);const a=(.12+.07*cl.slots).toFixed(2);
  gg.addColorStop(0,gr.col+Math.round(a*255).toString(16).padStart(2,'0'));gg.addColorStop(1,gr.col+'00');c.save();c.translate(cx,cy);c.scale(1,.22);c.translate(-cx,-cy);c.fillStyle=gg;c.fillRect(cx-rx,cy-rx,rx*2,rx*2);c.restore()}
 }
 const pm=G.pm,flatF=[],items=[];g.ft.forEach((f,i)=>{if(pm&&pm.fi===i)return;const F=GFEAT[f[0]];if(!F)return;if(!F.h)flatF.push(f);else items.push({h:F.h*GLANE[f[2]].s,f})});
 flatF.sort((a,b)=>a[2]-b[2]||a[1]-b[1]);if(!reuse)for(const f of flatF)gDrawFeat(c,f[0],f[1],f[2]);
 {const flatO=[];wst().or.forEach((o,i)=>{if(pm&&pm.oi===i)return;const O=GORN[o[0]];if(!O)return;if(!O.h)flatO.push(o);else items.push({h:O.h*GLANE[o[2]].s,o})});flatO.sort((a,b)=>a[2]-b[2]||a[1]-b[1]);if(!reuse)for(const o of flatO)gDrawOrn(c,o[0],o[1],o[2])}
 if(canBk&&!reuse){if(!G.back)G.back=document.createElement('canvas');if(G.back.width!==G.lay.width||G.back.height!==G.lay.height){G.back.width=G.lay.width;G.back.height=G.lay.height}const bc=G.back.getContext('2d');bc.setTransform(1,0,0,1,0,0);bc.globalCompositeOperation='copy';bc.drawImage(G.lay,0,0);bc.globalCompositeOperation='source-over';G.bkKey=bkKey}
 for(const k in g.pl){if(pm&&pm.k===k&&!pm.dup)continue;if(!P[k])continue;items.push({h:gPH(k,gVis(k),gFm(k)),k})}
 g.dp.forEach((d,i)=>{if(pm&&pm.di===i)return;if(!P[d[0]])return;items.push({h:gPH(d[0],dVis(d),dFm(d)),d,di:i})});
 const by=GLANE[0].y,fy=GLANE[2].y;for(const a of G.acts)if(a.res)items.push({h:400*(1-gclamp((a.y-by)/(fy-by),0,1))-.5,a});
 /* taller things are always drawn first, so they stand behind shorter ones; secrets slot in by how far forward they walk */
 items.sort((p,q)=>q.h-p.h||(p.k&&q.k?g.pl[p.k][0]-g.pl[q.k][0]||g.pl[p.k][1]-g.pl[q.k][1]:0));
 G.mkn=0;G.mkPx=0;G.mkMax=2e6;G.mkEnd=performance.now()+12;if(G.burst){G.burst=0;G.mkEnd+=500;G.mkMax=16e6} /* after a jump to a visitor: make all the new pictures in one go instead of dragging it over many redraws */G.resOn=0;G.itm=[];G.itk={};
 /* things that stand still are painted once into "slabs" (one per stretch between two moving things) and copied on the redraws that only move a roamer or a swaying secret */
 const geos=items.map(it=>{try{return gItemGeo(it)}catch(e){return null}}),inView=ge=>!ge||(ge.b[2]>-40&&ge.b[0]<cw+40&&ge.b[3]>-40&&ge.b[1]<ch+40),dynOf=items.map((it,i)=>inView(geos[i])&&gItemDyn(it)),nDyn=dynOf.reduce((n,x)=>n+(x?1:0),0),sig=dynOf.map(x=>x?1:0).join(''),SL=canBk&&nDyn<=7&&items.length>nDyn,comp=SL&&reuse&&G.slabOK&&G.slabSig===sig&&G.slabKey===bkKey;
 G.slabs=G.slabs||[];let ru=-1,inRun=0,sc=null;const blit=cv=>{c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(cv,0,0);c.restore()},closeRun=()=>{if(sc){blit(sc.cv);sc=null}};
 items.forEach((it,i)=>{if(SL&&!dynOf[i]){if(comp){if(!inRun){inRun=1;blit(G.slabs[++ru])}}else{if(!sc){ru++;let cv=G.slabs[ru];if(!cv)cv=G.slabs[ru]=document.createElement('canvas');if(cv.width!==G.lay.width||cv.height!==G.lay.height){cv.width=G.lay.width;cv.height=G.lay.height}const sx=cv.getContext('2d');sx.setTransform(1,0,0,1,0,0);sx.clearRect(0,0,cv.width,cv.height);sx.setTransform(dpr,0,0,dpr,0,0);sc={cv,c:sx}}gItemDraw(sc.c,it)}}else{if(SL){if(comp)inRun=0;else closeRun()}gItemDraw(c,it)}
  const ge=geos[i];if(ge){ge.it=it;if(it.k)G.itk[it.k]=G.itm.length;G.itm.push(ge)}});
 closeRun();if(!comp){G.slabOK=SL&&!G.gap;G.slabSig=sig;G.slabKey=bkKey}}
function gDrawRes(c,a){const by=GLANE[0].y,fy=GLANE[2].y,ls=.9+.1*gclamp((a.y-by)/(fy-by),0,1),k=a.res,sc=ls*(P[k].scale||1)*G.s,X=gX(a.x),Y=gY(a.y);if(X<-260*sc||X>G.cw+260*sc||Y<-20||Y-360*sc>G.ch)return;G.resOn=1;
 const ps=gResPose(a);const gxr=GXH.a&&GXH.a.res?GXH.a.res(k,a,ps,sc,gbb(k)):null;if(gxr){gxr(c,X,Y);return}c.save();c.translate(X,Y);c.scale(sc*(a.dir<0?-1:1),sc);paper(c,sc*G.dpr);try{DRAW[k](c,a.t,ps.w,ps.at,0,ps.o)}catch(e){}c.restore();flat(c)}
/* visitor pictures */
const GCS=new Map();
function gCrit(v,fr,want){const L=v.sz,b=[.5,1,2,4,8,12].find(q=>q>=want)||12,ppu=Math.min(b,420/(L*1.9)),key=v.id+'|'+fr+'|'+ppu;let sp=GCS.get(key);if(sp)return sp;if(GCS.size>700)GCS.clear();
 const W1=Math.ceil(L*2*ppu)+4,H1=Math.ceil(L*1.75*ppu)+4,cv=document.createElement('canvas');cv.width=Math.max(2,W1);cv.height=Math.max(2,H1);const g=cv.getContext('2d');const ox=W1/2,oy=H1-L*.18*ppu-2;g.translate(ox,oy);g.scale(L*ppu,L*ppu);paper(g,Math.max(.4,L*ppu*.012));critter(g,v,fr);flat(g);if(v.morph){g.setTransform(1,0,0,1,0,0);wMorphPx(cv,v.morph)}
 sp={cv,ox,oy,ppu};GCS.set(key,sp);return sp}
function gPerches(trees){const p=[];for(const t of trees)if(t.h>40){for(let i=0;i<2;i++)p.push([t.x+(Math.random()-.5)*Math.min(70,t.h*.3),GLANE[t.lane].y-t.h*(.62+Math.random()*.3),t])}return p}
/* how far each kind of visitor wanders past its own habitat, in Grove units (worms barely move, mammals roam) */
function gMob(v){const a=v.a;return a==='worm'||a==='snail'||a==='seg'?25:a==='fish'?60:a==='bug'||a==='beetle'?100:a==='frog'||a==='turtle'||a==='crab'||a==='scorp'||a==='spider'||a==='stick'?120:a==='lizard'||a==='snake'||a==='croc'?220:a==='gbird'||a==='wader'?300:a==='primate'?350:a==='bfly'||a==='dfly'?350:a==='quad'?400:450}
const gHome=(v,t)=>{const g=GI[v.g];return !!(g&&g.ks.includes(t.k))};
function gPick(L,wf){let tot=0;const w=L.map(o=>{const q=Math.max(0,wf(o));tot+=q;return q});if(!tot)return null;let r=Math.random()*tot;for(let i=0;i<L.length;i++){r-=w[i];if(r<=0)return L[i]}return L[L.length-1]}
function gRoamX(a){return Math.random()<.8?a.hx0+Math.random()*(a.hx1-a.hx0):a.rx0+Math.random()*(a.rx1-a.rx0)}
function gMkAct(v,x0,x1,trees,i,all){all=all||trees;const Wd=GWID(),M=gMob(v),a={v,x0,x1,hx0:x0,hx1:x1,rx0:Math.max(15,x0-M),rx1:Math.min(Wd-15,x1+M),x:x0+Math.random()*(x1-x0),dir:Math.random()<.5?1:-1,t:Math.random()*10,wait:Math.random()*2,mv:v.mv,ph:Math.random()*6};
 const lane=i%3,tall=trees.filter(t=>t.h>45);a.trs=all.filter(t=>t.h>45&&t.x>=a.rx0&&t.x<=a.rx1);
 if(a.mv==='c'&&!tall.length)a.mv='g';if(a.mv==='f'){a.per=gPerches(all).map(p=>[p[0],p[1],gHome(v,p[2])?14:1,p[2].lane,p[2].k]);if(!a.per.length)a.per=[[a.x,GLANE[1].y-60,1,1,null]];a.x0=0;a.x1=Wd}
 if(a.mv==='g'||a.mv==='a'){a.x0=a.rx0;a.x1=a.rx1}
 if(a.mv==='g'){a.lane=lane;a.y=GLANE[lane].y}else if(a.mv==='w'){a.lane=2;a.y=GLANE[2].y+3;a.bx=a.x}
 else if(a.mv==='c'){const tr=tall[Math.floor(Math.random()*tall.length)];a.tr=tr;a.x=tr.x+(Math.random()-.5)*10;a.yb=GLANE[tr.lane].y;a.y=a.yb-tr.h*(.15+Math.random()*.45);a.ty=a.y}
 else if(a.mv==='f'){const own=a.per.filter(p=>p[2]>1),p=(own.length?own:a.per)[Math.floor(Math.random()*(own.length||a.per.length))];a.x=p[0];a.y=p[1];a.fl=0;a.dz=p[3];a.pk=p[4]}
 else{a.cx=a.x;a.cy=GLANE[1].y-30-Math.random()*80;a.y=a.cy;a.dz=lane}return a}
function gActors(){const g=gst(),cls=G.cls=gClusters(),A=[],Wd=GWID(),ALLT=Object.keys(g.pl).filter(k=>P[k]).map(k=>({k,x:g.pl[k][1],lane:g.pl[k][0],h:gPH(k,gVis(k))}));
 for(const gr of GROUPS){const cur=g.vis[gr.id],cl=cls[gr.id];if(!cur||!cur.l.length||!cl.n)continue;const x0=Math.max(15,cl.x0-90),x1=Math.min(Wd-15,cl.x1+90);
  const trees=cl.mem.map(k=>({k,x:g.pl[k][1],lane:g.pl[k][0],h:gPH(k,gVis(k))}));cur.l.forEach((id,i)=>{const v0=VIS[id],mt=cur.mo&&cur.mo[id],v=v0&&mt?gMorphV(v0,mt):v0;if(v)A.push(gMkAct(v,x0,x1,trees,i,ALLT))})}
 const ch=gResChosen();ch.filter(k=>k!=='cats').forEach((k,i,arr)=>A.push({res:k,x:(i+.5)/arr.length*Wd,y:GLANE[i%3].y,ty:GLANE[i%3].y,tx:(i+.5)/arr.length*Wd,dir:i%2?1:-1,sp:k===GKET?5:k==='trex'?6:k==='livingmtn'||k==='gaia'?8:10,t:i,wait:1+i,mv:'s'}));
 if(gst().pl.catsugi&&DRAW.catling)for(let i=0;i<4;i++)A.push({cat:1,ci:Math.random()*7|0,x:Math.random()*Wd,lane:i%3,y:GLANE[i%3].y,dir:i%2?1:-1,sp:14,t:i,wait:0,mv:'r',x0:20,x1:Wd-20});
 G.swX=Object.keys(g.pl).filter(k=>P[k]&&P[k].tier==='secret'&&k!=='catsugi').map(k=>g.pl[k][1]);
 G.acts=A;gBang()}
/* depth: visitors walk and fly between the three rows like the secrets do. Each has a ground line; whatever stands nearer than that line is drawn over it, and a climber or perched bird shares the row of its tree */
function gLaneY(z){return GLANE[0].y+z*(GLANE[2].y-GLANE[0].y)/2}
function gRoamZ(){return GLANE[0].y-2+Math.random()*(GLANE[2].y-GLANE[0].y+8)}
function gStepZ(a,sp,dt){if(a.tz==null)a.tz=a.y;const d=a.tz-a.y;a.y+=Math.sign(d)*Math.min(Math.abs(d),sp*dt)}
function gActGeo(a){if(a.mv==='c'&&a.tr&&!a.go)return{gy:GLANE[a.tr.lane].y,tk:a.tr.k};if(a.mv==='f'&&!a.fl&&a.pk)return{gy:gLaneY(a.dz),tk:a.pk};if(a.mv==='f'||a.mv==='a')return{gy:gLaneY(a.dz!=null?a.dz:1)};return{gy:a.y}}
function gStep(dt){for(const a of G.acts){a.t+=dt;if(a.anim){a.anim.t+=dt;if(a.anim.t>=a.anim.dur){a.anim=null;a.wait=Math.min(a.wait,.3)}else{a.mov=0;continue}}if(a.mv==='g'&&a.v){if(a.wait>0){a.wait-=dt;a.mov=0;continue}if(a.tx==null)a.tx=gRoamX(a);const sp=gclamp(a.v.sz*.45,3,22),dx=a.tx-a.x;if(Math.abs(dx)<1.5){a.mov=0;a.wait=1+Math.random()*4;a.tx=gRoamX(a);a.tz=gRoamZ();continue}a.mov=1;a.dir=dx>0?1:-1;a.x+=a.dir*Math.min(Math.abs(dx),sp*dt);gStepZ(a,sp*.4,dt);if(Math.random()<dt*.12)a.wait=.8+Math.random()*2.5}
 else if(a.mv==='g'||a.mv==='r'){if(a.wait>0){a.wait-=dt;a.mov=0;continue}a.mov=1;const sp=a.sp||gclamp(a.v.sz*.45,3,22);a.x+=a.dir*sp*dt;gStepZ(a,sp*.35,dt);if(a.x<a.x0){a.x=a.x0;a.dir=1}if(a.x>a.x1){a.x=a.x1;a.dir=-1}if(Math.random()<dt*.18){a.wait=1+Math.random()*3;a.tz=gRoamZ();if(Math.random()<.4)a.dir*=-1}}
 else if(a.mv==='s'){if(a.wait>0){a.wait-=dt;continue}const dx=a.tx-a.x,dy=a.ty-a.y,d=Math.hypot(dx,dy);if(d<1){a.wait=2+Math.random()*5;const Wd=GWID();a.tx=gclamp(a.x+(Math.random()-.5)*500,40,Wd-40);a.ty=GLANE[0].y+Math.random()*(GLANE[2].y-GLANE[0].y)}else{const st=Math.min(d,a.sp*dt);a.x+=dx/d*st;a.y+=dy/d*st;if(Math.abs(dx)>.5)a.dir=dx>0?1:-1}}
 else if(a.mv==='w'){a.mov=0;a.x=a.bx+Math.sin(a.t*.3+a.ph)*12;a.dir=Math.cos(a.t*.3+a.ph)>0?1:-1;a.yo=Math.sin(a.t*2)*.8}
 else if(a.mv==='c'){if(a.wait>0){a.wait-=dt;a.mov=0;continue}a.mov=1;const sp=gclamp(a.v.sz*.3,2,10);
  if(a.go&&Math.abs(a.y-a.yb)<.6){const dx=a.go.x-a.x,ws=gclamp(a.v.sz*.4,3,16);a.yo=0;if(Math.abs(dx)<1.5){a.tr=a.go;a.yb=GLANE[a.go.lane].y;a.y=a.yb;a.go=null;a.ty=a.yb-a.tr.h*(.15+Math.random()*.45)}else{a.dir=dx>0?1:-1;a.x+=a.dir*Math.min(Math.abs(dx),ws*dt);a.y=a.yb}continue}
  const d=a.ty-a.y;if(Math.abs(d)<.5){a.wait=1+Math.random()*4;if(!a.go&&a.trs&&a.trs.length>1&&Math.random()<.22){const nt=gPick(a.trs.filter(t=>t!==a.tr),t=>(gHome(a.v,t)?5:1)/(1+Math.abs(t.x-a.x)/300));if(nt){a.go=nt;a.ty=a.yb;a.wait=.4}}if(!a.go)a.ty=a.yb-a.tr.h*(.08+Math.random()*.55)}else a.y+=Math.sign(d)*Math.min(Math.abs(d),sp*dt);a.dir=d<0?1:-1}
 else if(a.mv==='f'){if(!a.fl){a.mov=0;a.wait-=dt;if(a.wait<=0){const p=gPick(a.per,q=>q[2]/(1+Math.abs(q[0]-a.x)/350))||a.per[0];a.fl={sx:a.x,sy:a.y,ex:p[0],ey:p[1],p:0,sl:a.dz,el:p[3],pk:p[4],d:Math.max(.8,Math.hypot(p[0]-a.x,p[1]-a.y)/45)};a.pk=null;a.dir=p[0]>=a.x?1:-1}}
  else{const f=a.fl;f.p+=dt/f.d;const q=Math.min(1,f.p);a.x=f.sx+(f.ex-f.sx)*q;a.y=f.sy+(f.ey-f.sy)*q-Math.sin(q*Math.PI)*30;a.dz=f.sl+(f.el-f.sl)*q;a.mov=2;if(q>=1){a.fl=0;a.pk=f.pk;a.wait=3+Math.random()*7}}}
 else{a.mov=3;a.dz=1+Math.sin(a.t*.12+a.ph);const nx=a.cx+Math.sin(a.t*.5+a.ph)*40;a.dir=nx>=a.x?1:-1;a.x=nx;a.y=a.cy+Math.sin(a.t*1.3+a.ph)*10;if(a.hx0!=null){if(a.tcx==null||Math.abs(a.tcx-a.cx)<4)a.tcx=gRoamX(a);a.cx+=Math.sign(a.tcx-a.cx)*Math.min(Math.abs(a.tcx-a.cx),dt*14)}else a.cx+=Math.sin(a.t*.07+a.ph)*dt*6;a.cx=gclamp(a.cx,a.x0,a.x1)}}}
function gDrawActs(c){const {s,cw,ch,dpr}=G,by=GLANE[0].y,fy=GLANE[2].y,list=[];G.fp=null;
 for(const a of G.acts){if(a.res)continue;const o=gActGeo(a);a.gy=o.gy;a.tk=o.tk;list.push(a)}
 list.sort((p,q)=>p.gy-q.gy+((p.mv==='f'||p.mv==='a')-(q.mv==='f'||q.mv==='a'))*.01);
 for(const a of list){const ls=.9+.1*gclamp((a.gy-by)/(fy-by),0,1),s2=s*ls,X=gX(a.x),Y=gY(a.y+(a.yo||0));let L,box,paint,isF=0;
  if(a.cat){const sc=s2;if(X<-200*sc||X>cw+200*sc||Y<-20||Y-330*sc>ch)continue;L=0;box=[X-40*sc,Y-70*sc,X+40*sc,Y+8*sc];paint=c=>{c.save();c.translate(X,Y);c.scale(sc*(a.dir<0?-1:1),sc);paper(c,sc*dpr);try{DRAW.catling(c,a.t,a.wait>0?0:1,0,0,{ci:a.ci||0})}catch(e){}c.restore();flat(c)}}
  else{const v=a.v;L=v.sz*s2;isF=G.fol&&G.fol.a===a&&G.t<G.fol.until?1:0;if(!isF&&(X<-L*2||X>cw+L*2||Y<-L*2||Y>ch+L))continue;
   const gw=G.glow;if(gw&&G.t<gw.until&&(gw.a===a||gw.g===v.g)){const fa=Math.min(1,(gw.until-G.t)/1.5,(G.t-gw.until+10)*2),r=Math.max(30,L*1.1),cy=Y-Math.max(L,2)*.45,al=fa*(.7+.2*Math.sin(G.t*3));const gr=c.createRadialGradient(X,cy,0,X,cy,r);gr.addColorStop(0,`rgba(255,248,200,${al})`);gr.addColorStop(.5,`rgba(255,232,150,${al*.55})`);gr.addColorStop(1,'rgba(255,230,150,0)');c.fillStyle=gr;c.beginPath();c.arc(X,cy,r,0,TAU);c.fill()}
   let fr=0;if(a.mov===2)fr=2+(Math.floor(a.t*9)%2);else if(a.mov===3)fr=v.a==='bird'||v.a==='bat'||v.a==='dino'?2+(Math.floor(a.t*9)%2):Math.floor(a.t*7)%2;else if(a.mov)fr=Math.floor(a.t*6)%2;
   if(L<1.2&&!isF){ell(c,X,Y-L*.3,Math.max(.6,L*.4),Math.max(.6,L*.3),v.c[0]);continue}
   box=[X-L*1.2,Y-L*1.9,X+L*1.2,Y+L*.4];
   paint=c=>{if(a.mv==='w'){ell(c,X,Y+1,L*.55,L*.08,'rgba(90,150,190,.55)')}
    const gxc=GXH.a?GXH.a.crit(a,v,s2):null;a.gxd=gxc?1.82:1;if(gxc){c.save();c.translate(X,Y);if(a.dir<0)c.scale(-1,1);gxc(c);c.restore();return}
    const sp=gCrit(v,fr,s2*dpr);const f=s2/sp.ppu;c.save();c.translate(X,Y);if(a.dir<0)c.scale(-1,1);c.drawImage(sp.cv,-sp.ox*f,-sp.oy*f,sp.cv.width*f,sp.cv.height*f);c.restore()}}
  if(isF){G.fp={paint,X,Y,L};continue}/* the visitor you jumped to is painted last, over plants and mist (gFocusMark) */
  const occ=gOccl(a,box);if(!occ){paint(c);continue}
  box=[Math.max(0,box[0]),Math.max(0,box[1]),Math.min(cw,box[2]),Math.min(ch,box[3])];if(box[2]<=box[0]||box[3]<=box[1])continue;
  /* something stands in front of it: paint the visitor on a spare canvas, rub out the shape of whatever is nearer, then lay it down */
  const bw=Math.max(2,Math.ceil((box[2]-box[0])*dpr)),bh=Math.max(2,Math.ceil((box[3]-box[1])*dpr));let oc=G.occ;if(!oc){oc=G.occ=document.createElement('canvas')}if(oc.width<bw||oc.height<bh){oc.width=Math.max(oc.width,bw);oc.height=Math.max(oc.height,bh)}
  const t=oc.getContext('2d');t.setTransform(1,0,0,1,0,0);t.clearRect(0,0,bw,bh);t.setTransform(dpr,0,0,dpr,-box[0]*dpr,-box[1]*dpr);paint(t);t.globalCompositeOperation='destination-out';for(const it of occ)gItemDraw(t,it);t.globalCompositeOperation='source-over';flat(t);
  c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(oc,0,0,bw,bh,Math.round(box[0]*dpr),Math.round(box[1]*dpr),bw,bh);c.restore()}}
/* what stands nearer than a visitor, and so hides part of it */
function gOccl(a,box){const I=G.itm;if(!I||!I.length)return null;const ti=a.tk!=null&&G.itk[a.tk]!=null?G.itk[a.tk]:-1,ty=ti>=0?I[ti].y:0;let pick=null;
 for(let j=0;j<I.length;j++){if(j===ti)continue;const it=I[j],near=ti>=0?(j>ti||it.y>ty+.5):it.y>a.gy+.5;if(!near)continue;const b=it.b;if(b[2]<box[0]||b[0]>box[2]||b[3]<box[1]||b[1]>box[3])continue;(pick=pick||[]).push(it.it)}
 return pick}
function gItemDraw(c,it){const g=gst();if(it.d){gDrawPlant(c,it.d[0],it.d[2],it.d[1],dVis(it.d),0,'d'+it.di,dFm(it.d),it.d[6])}else if(it.k){const [ln,x]=g.pl[it.k];gDrawPlant(c,it.k,x,ln,gVis(it.k),0,'p'+it.k,gFm(it.k),wst().cvs[it.k])}else if(it.f)gDrawFeat(c,it.f[0],it.f[1],it.f[2]);else if(it.o)gDrawOrn(c,it.o[0],it.o[1],it.o[2]);else gDrawRes(c,it.a)}
/* does this item change between redraws? roaming secrets, tapped (wobbling) plants, and secrets that sway (not the ones zoomed in so far that they are painted by hand and hold still) */
function gItemDyn(it){if(it.a)return 1;if(it.d)return G.wob.has('d'+it.di)?1:0;const k=it.k;if(G.wob.has('p'+k))return 1;if(P[k].tier==='secret'&&k!=='catsugi'){const g=gst();if(wst().cvs[k])return 1;const st=gVis(k),dk=gDK(k,st,gFm(k)),want=G.s*gSc(k,st)*GLANE[g.pl[k][0]].s*G.dpr;return want>3.3&&gPPU(want,dk)<want*.95?0:1}return 0}
function gItemGeo(it){const g=gst(),P0=12;
 if(it.d||it.k){const d=it.d,k=d?d[0]:it.k,ln=d?d[1]:g.pl[k][0],x=d?d[2]:g.pl[k][1],st=d?dVis(d):gVis(k),fm=d?dFm(d):gFm(k),L=GLANE[ln],bb=gbb(gDK(k,st,fm)),u=G.s*gSc(k,st)*L.s,X=gX(x),Y=gY(L.y);return{y:L.y,b:[X+bb.x0*u-P0,Y+bb.y0*u-P0,X+bb.x1*u+P0,Y+(bb.y1||4)*u+P0]}}
 if(it.f||it.o){const F=it.f?GFEAT[it.f[0]]:GORN[it.o[0]],q=it.f||it.o,L=GLANE[q[2]],u=G.s*L.s,X=gX(q[1]),Y=gY(L.y),w=Math.max(F.bw||0,90)*u;return{y:L.y,b:[X-w,Y-((F.h||0)+20)*u,X+w,Y+P0]}}
 const a=it.a,by=GLANE[0].y,fy=GLANE[2].y,sc=(.9+.1*gclamp((a.y-by)/(fy-by),0,1))*(P[a.res].scale||1)*G.s,X=gX(a.x),Y=gY(a.y);return{y:a.y,b:[X-260*sc,Y-360*sc,X+260*sc,Y+20]}}
/* light effects over active groups */
function gAmb(c){const {s,cw,t}=G,cls=G.cls;for(const gr of GROUPS){const cl=cls[gr.id];if(!cl.slots)continue;const xa=cl.x0-70,xb=cl.x1+70;if(gX(xb)<0||gX(xa)>cw)continue;const n=3+cl.slots*2,T=G.t;
 for(let i=0;i<n;i++){const h1=hsh(i*3.7+gr.i),h2=hsh(i*9.1+gr.i*2),x=xa+(xb-xa)*h1,ph=(T*.12+h2)%1;let X,Y,r;
  switch(gr.amb){case'ripple':{X=gX(x);Y=gY(GLANE[2].y+4);if(GXH.a&&GXH.a.amb&&GXH.a.amb('ripple',c,X,Y,s,ph,h2))break;r=(4+ph*16)*s;c.strokeStyle=`rgba(200,240,255,${(1-ph)*.6})`;c.lineWidth=Math.max(1,s*.8);c.beginPath();c.ellipse(X,Y,r,r*.25,0,0,TAU);c.stroke();break}
   case'leaf':case'petal':{X=gX(x+Math.sin(T+i)*14);Y=gY(GY-150+ph*170);c.save();c.translate(X,Y);c.rotate(T*2+i);c.globalAlpha=Math.min(1,(1-ph)*3);leaf(c,0,0,5*s,2*s,0,gr.amb==='leaf'?'#8ab04a':'#ffb0d0');c.restore();break}
   case'pollen':case'dust':case'spore':{X=gX(x+Math.sin(T*.7+i*2)*16);Y=gY(GY-20-h2*90+Math.sin(T+i)*8);ell(c,X,Y,1.3*s,1.3*s,gr.amb==='pollen'?'rgba(255,230,120,.8)':gr.amb==='dust'?'rgba(230,190,140,.7)':'rgba(170,200,120,.75)');break}
   case'firefly':{X=gX(x+Math.sin(T*.8+i)*12);Y=gY(GY-15-h2*80+Math.cos(T*.9+i)*8);const a=.4+.6*Math.max(0,Math.sin(T*3+i*2));c.globalAlpha=a;ell(c,X,Y,3.5*s,3.5*s,'rgba(220,255,120,.25)');ell(c,X,Y,1.2*s,1.2*s,'#f0ffa0');c.globalAlpha=1;break}
   case'bubble':{X=gX(x);Y=gY(GLANE[2].y-ph*30);c.strokeStyle=`rgba(220,200,255,${(1-ph)*.7})`;c.lineWidth=Math.max(.7,s*.5);c.beginPath();c.arc(X,Y,(1.5+h2*2)*s,0,TAU);c.stroke();break}
   case'shimmer':{X=gX(x);Y=gY(GY-4-h2*20);c.strokeStyle='rgba(255,240,210,.35)';c.lineWidth=Math.max(1,s*.7);c.beginPath();for(let k=0;k<6;k++)c.lineTo(X+k*4*s,Y+Math.sin(T*4+k+i)*1.5*s);c.stroke();break}
   case'mist':{if(i>3)break;X=gX(x+Math.sin(T*.1+i)*30);Y=gY(GY-10-h2*30);if(GXH.a&&GXH.a.amb&&GXH.a.amb('mist',c,X,Y,s))break;ell(c,X,Y,60*s,14*s,'rgba(235,240,250,.16)');break}
   case'snow':{X=gX(x+Math.sin(T+i)*10);Y=gY(GY-160+ph*200);ell(c,X,Y,1.4*s,1.4*s,'rgba(255,255,255,.85)');break}}}}}
function gBadges(c){const {s,cw,ch}=G,cls=G.cls,g=gst(),out=[];for(const gr of GROUPS){const cl=cls[gr.id];if(!cl.n)continue;let top=GY;for(const k of cl.mem)top=Math.min(top,GLANE[g.pl[k][0]].y-gPH(k,g.pl[k][2]));
 const X=gX(cl.cx),R=s<.3?8:11;let Y=gY(top)-22;Y=gclamp(Y,22,ch-26);if(X<-20||X>cw+20)continue;const tot=gSlots(gr.id,cl)>4?5:4,on=gSlots(gr.id,cl);
 for(const o of out)if(Math.abs(o.x-X)<R*2.2&&Math.abs(o.y-Y)<R*2.2)Y=o.y-R*2.3;c.save();c.shadowColor='rgba(0,0,0,.3)';c.shadowBlur=4;ell(c,X,Y,R,R,gr.col);c.restore();c.lineWidth=2;c.strokeStyle='#fff8ea';c.beginPath();c.arc(X,Y,R,0,TAU);c.stroke();
 for(let i=0;i<tot;i++){const an=-Math.PI/2+(i-(tot-1)/2)*.62;leaf(c,X,Y+R*.2,R*.72,R*.24,an,i<on?'#fff8ea':'rgba(255,255,255,.28)')}
 if(g.nw.some(id=>VIS[id].g===gr.id)){rr(c,X+R*.2,Y-R-7,26,13,6.5,'#d9302a');c.fillStyle='#fff';c.font='bold 9px Fredoka,sans-serif';c.textAlign='center';c.fillText('New',X+R*.2+13,Y-R+3)}
 if(s>.9){c.font='600 10px Fredoka,sans-serif';c.textAlign='center';const w=c.measureText(gr.n).width+10;c.fillStyle='rgba(255,248,234,.88)';rr(c,X-w/2,Y+R+3,w,13,4,'rgba(255,248,234,.88)');c.fillStyle='#2d2a22';c.fillText(gr.n,X,Y+R+13)}
 out.push({x:X,y:Y,id:gr.id})}G.badges=out}
function gGhost(c){const pm=G.pm;if(!pm)return;const lane=pm.lane;if(pm.o)gDrawOrn(c,pm.o,pm.x,lane,.75);else if(pm.f)gDrawFeat(c,pm.f,pm.x,lane,.75,!!gFeatBlock(pm.f,pm.x,lane,pm.fi));else{const dd=pm.di!=null?gst().dp[pm.di]:null;gDrawPlant(c,pm.k,pm.x,lane,dd?dVis(dd):pm.dup?0:gVis(pm.k),.75,null,dd?dFm(dd):pm.dup?'auto':gFm(pm.k),dd?dd[6]:pm.dup?null:wst().cvs[pm.k])}
 const X=gX(pm.x),Y=gY(GLANE[lane].y);c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=2;c.setLineDash([5,4]);c.beginPath();c.moveTo(X,Y+6);c.lineTo(X,Y-12);c.stroke();c.setLineDash([]);
 ell(c,X-16,Y+8,6,6,'rgba(255,255,255,.85)');ell(c,X+16,Y+8,6,6,'rgba(255,255,255,.85)');c.fillStyle='#2d2a22';c.font='bold 10px sans-serif';c.textAlign='center';c.fillText('‹',X-16,Y+11.5);c.fillText('›',X+16,Y+11.5);
 if(!pm.f&&!pm.dup){const cl2=gClusters({k:pm.k,x:pm.x});for(const gr of gGroupsOf(pm.k)){const cl=cl2[gr.id];if(!cl.mem.includes(pm.k))continue;const xa=gX(cl.x0-50),xb=gX(cl.x1+50);c.fillStyle=gr.col+'2e';c.fillRect(xa,gY(GY-30),xb-xa,gY(GY+50)-gY(GY-30));c.strokeStyle=gr.col;c.lineWidth=2;c.strokeRect(xa,gY(GY-30),xb-xa,gY(GY+50)-gY(GY-30))}}}
function gFrame(ts){if(!G.on)return;G.raf=requestAnimationFrame(gFrame);if(gcv.clientWidth&&(Math.abs(gcv.clientWidth-G.cw)>.5||Math.abs(gcv.clientHeight-G.ch)>.5||Math.min(GQ()===0?1:2,devicePixelRatio||1)!==G.dpr)){gFit();G.ld=1}const raw=G.last?(ts-G.last)/1000:0;G.last=ts;G.acc+=Math.min(.1,raw);if(G.acc<1/30&&!G.ld&&!G.ld2&&!G.pmd)return;const dt=G.acc;G.acc=0;G.fdt=(G.fdt||.017)*.8+dt*.2;G.t+=dt;G.mk=6;if(G.swX&&G.swX.length&&G.t-(G.swT||0)>Math.max(.1,Math.min(.8,G.fdt*4))){for(const k in G.swS){const e=G.swS[k];if(Math.abs(Math.sin(G.t*.8+k.length*1.7)*.014-e[0])*e[1]>1.2){G.swT=G.t;G.ld2=1;break}}}
 if(G.gapOn&&G.t-(G.rbT||0)>=Math.max(.04,Math.min(.4,G.fdt*2)))G.ld2=1; /* pictures still being made: another pass, but not back to back, so the screen keeps moving */
 if((G.chk+=dt)>15){G.chk=0;gCheck()}gStep(dt);gFollow(dt);if(G.glow&&G.t>G.glow.until)G.glow=null;if(!G.pm)gBrush(dt);if(G.edge&&G.pm){G.camX+=G.edge*dt*220/G.s;gCamClamp();G.pm.x=gclamp(G.pm.x+G.edge*dt*220/G.s,20,GWID()-20);G.ld=1;gPMInfo()}
 G.wobOn=0;if(G.wob.size){for(const [key,w] of G.wob){w.t-=dt;if(w.t<=0)G.wob.delete(key)}G.wobOn=1}if(G.ld||G.ld2||((G.resOn||G.wobOn)&&G.t-(G.rbT||0)>=Math.max(.1,Math.min(.8,G.fdt*4-.07)))){G.dyn=!G.ld;G.ld=0;G.ld2=0;G.rbT=G.t;if(!G.dyn||!G.cls)G.cls=gClusters();gLayer();G.dyn=0;G.gapOn=G.gap?1:0;G.lbx=G.camX;G.lby=G.camY;G.lbs=G.s}G.pmd=0;const c=gx;c.setTransform(1,0,0,1,0,0);c.drawImage(G.lay,0,0);c.setTransform(G.dpr,0,0,G.dpr,0,0);gDrawActs(c);gAmb(c);gWxDraw(c);gGhost(c);gFocusMark(c);gBadges(c)}
/* touch: drag to look around, pinch or slider to zoom, tap a plant, group badge or visitor */
const gpts=new Map();let gdrag=null,gpinch=null;
gcv.addEventListener('pointerdown',e=>{try{gcv.setPointerCapture(e.pointerId)}catch(_){}const r=gcv.getBoundingClientRect();gpts.set(e.pointerId,[e.clientX-r.left,e.clientY-r.top]);
 G.fol=null;if(gpts.size===1){const [x,y]=gpts.get(e.pointerId);const onG=G.pm&&Math.abs(x-gX(G.pm.x))<Math.max(50,40*G.s)&&y>gY(GY-260)&&y<gY(GY+60);gdrag={x,y,cx:G.camX,cy:G.camY,mv:0,g:onG,px:G.pm?G.pm.x:0}}
 else if(gpts.size===2){const [a,b]=[...gpts.values()];gpinch={d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,s:G.s};gdrag=null}});
gcv.addEventListener('pointermove',e=>{if(!gpts.has(e.pointerId))return;const r=gcv.getBoundingClientRect();gpts.set(e.pointerId,[e.clientX-r.left,e.clientY-r.top]);
 if(gpinch&&gpts.size===2){const [a,b]=[...gpts.values()];gZoom(gpinch.s*(Math.hypot(a[0]-b[0],a[1]-b[1])||1)/gpinch.d,(a[0]+b[0])/2,(a[1]+b[1])/2)}
 else if(gdrag){const [x,y]=gpts.get(e.pointerId),dx=x-gdrag.x,dy=y-gdrag.y;if(Math.abs(dx)+Math.abs(dy)>6)gdrag.mv=1;
  if(gdrag.g){G.pm.x=gclamp(gdrag.px+dx/G.s,20,GWID()-20);if(G.pm.f||G.pm.o){const wy=G.camY+y/G.s;let bl=0,bd=1e9;GLANE.forEach((L,i)=>{const d=Math.abs(L.y-wy);if(d<bd){bd=d;bl=i}});if(bl!==G.pm.lane){G.pm.lane=bl;G.ld=1}}G.edge=x<40?-1:x>G.cw-40?1:0;G.pmd=1;gPMInfo()}else{G.camX=gdrag.cx-dx/G.s;G.camY=gdrag.cy-dy/G.s;gCamClamp();G.ld=1}}});
const gup=e=>{const p=gpts.get(e.pointerId);gpts.delete(e.pointerId);G.edge=0;if(gpinch){gpinch=null;gdrag=null;gSaveCam();return}if(gdrag&&!gdrag.mv&&p)gTap(p[0],p[1]);if(gdrag&&gdrag.g&&G.pm)G.ld=1;gdrag=null;gSaveCam()};
gcv.addEventListener('pointerup',gup);gcv.addEventListener('pointercancel',gup);
gcv.addEventListener('wheel',e=>{e.preventDefault();const r=gcv.getBoundingClientRect();gZoom(G.s*Math.exp(-e.deltaY*.0015),e.clientX-r.left,e.clientY-r.top)},{passive:false});
function gSaveCam(){const g=gst();g.cam=[Math.round(G.camX),Math.round(G.camY),+G.s.toFixed(3)]}
function gTap(x,y){for(const b of G.badges)if(Math.hypot(b.x-x,b.y-y)<22){gGroupSheet(b.id);return}
 if(G.pm){G.pm.x=gclamp(G.camX+x/G.s,20,GWID()-20);G.ld=1;gPMInfo();return}
 for(const a of G.acts){if(!a.v)continue;const X=gX(a.x),Y=gY(a.y),L=Math.max(14,a.v.sz*G.s);if(Math.abs(x-X)<L*.6&&y<Y+6&&y>Y-L*1.1){gToast(`${a.v.n} (${a.v.sci}), a ${TIERG[a.v.t].n.toLowerCase()} visitor of ${GI[a.v.g].n}.`,()=>gBookOpen(a.v.g,a.v.base||a.v.id));return}}
 for(const a of G.acts){if(a.v)continue;const X=gX(a.x),Y=gY(a.y),k=a.res||'catling',L=(a.res?Math.max(60,gbb(k).h||100):40)*G.s;if(Math.abs(x-X)<Math.max(20,L*.35)&&y<Y+6&&y>Y-L){if(a.res)gResAnim(a);gToast(a.cat?'A Neko-sugi cat, from the fictional cat tree.':`${P[k].n} (${gPSciT(k)}), a ${k===GKET?'floating plant':'secret plant'} roaming your Grove.`,a.res&&k!==GKET?()=>gBookOpen('pl',k):null);return}}
 const g=gst(),wx=G.camX+x/G.s,wy=G.camY+y/G.s;let best=null;
 {const OR=wst().or;for(let i=OR.length-1;i>=0;i--){const o=OR[i],O=GORN[o[0]],L=GLANE[o[2]];if(O&&Math.abs(wx-o[1])<(O.bw+4)*L.s&&wy<L.y+10&&wy>L.y-(O.h||14)*L.s-6){gOrnSound();gOrnSheet(i);return}}}
 g.ft.forEach((f,i)=>{const L=GLANE[f[2]],F=GFEAT[f[0]];if(F&&Math.abs(wx-f[1])<(F.bw+4)*L.s&&wy<L.y+10&&wy>L.y-(F.h||14)*L.s-6)best={f:i,lane:f[2],d:Math.abs(wx-f[1])}});
 if(best){gFeatSheet(best.f);return}
 const hits=[];
 for(const k in g.pl){const [ln,px]=g.pl[k],st=gVis(k),L=GLANE[ln],bb=gbb(gDK(k,st,gFm(k))),sc=gSc(k,st)*L.s;if(wx>px+bb.x0*sc&&wx<px+bb.x1*sc&&wy<L.y+8&&wy>L.y+bb.y0*sc)hits.push({k,d:ln*1000-Math.abs(wx-px),id:'p'+k})}
 g.dp.forEach((dd,i)=>{const [k,ln,px]=dd,st=dVis(dd),L=GLANE[ln],bb=gbb(gDK(k,st,dFm(dd))),sc=gSc(k,st)*L.s;if(wx>px+bb.x0*sc&&wx<px+bb.x1*sc&&wy<L.y+8&&wy>L.y+bb.y0*sc)hits.push({di:i,d:ln*1000-Math.abs(wx-px),id:'d'+i})});
 if(!hits.length)return;
 hits.sort((a,b)=>b.d-a.d);
 /* plants overlap: tapping the same spot again picks the next one behind */
 const sig=hits.map(h=>h.id).join(),now=performance.now(),c=G.cyc;let ix=0;
 if(c&&c.sig===sig&&now-c.t<8000&&Math.hypot(c.x-x,c.y-y)<30)ix=(c.i+1)%hits.length;
 G.cyc={sig,i:ix,x,y,t:now};
 const h=hits[ix];
 if(h.di!=null){const d=g.dp[h.di];gPoke('d'+h.di,d[0],dVis(d),wx<d[2]?1:-1,1);gDupSheet(h.di)}else{gPoke('p'+h.k,h.k,gVis(h.k),wx<g.pl[h.k][1]?1:-1,1);gPlantSheet(h.k)}
 if(hits.length>1)gToast(`${ix+1} of ${hits.length} plants here. Tap the same spot again for the next one behind.`)}
function gToast(t,fn){const el=$('#gToast'),tx=$('#gToastT');tx.textContent=t;el.classList.add('on');tx.onclick=fn?()=>{el.classList.remove('on');fn()}:null;tx.style.cursor=fn?'pointer':'';clearTimeout(gToast.tm);gToast.tm=setTimeout(()=>el.classList.remove('on'),fn?3500:2500)}
$('#gToastX').onclick=e=>{e.stopPropagation();clearTimeout(gToast.tm);$('#gToast').classList.remove('on')};
/* Grove X (hidden): same Grove and save, realistic art from grovex/gx.js. Interface: GROVEX(host) -> {plant,crit,close}, see grovex/LIFT-OUT.md */
const GXH={a:null,t:0,n:0,ld:0};/* the painted background sits this many units higher behind the ground, so more of it shows above the meadow */
const GBGDROP=32;
function gxTap(){const t=Date.now();if(t-GXH.t>2500)GXH.n=0;GXH.t=t;if(++GXH.n>=10){GXH.n=0;gxMenu()}}
function gxMenu(){modal('<h2>Grove X</h2><p class="sm">Your Grove drawn with realistic art. Same plants, same visitors, same save: whatever you do here shows in the normal Grove too. Art downloads as it is needed, and anything that is not ready yet shows in the usual style.</p>',[['Open Grove X','',gxStart],['Close','ghost',()=>{}]])}
function gxStart(){const go=()=>{if(GXH.a)GXH.a.close();GXH.a=window.GROVEX({base:'grovex/',v:BUILD,drop:GBGDROP,dirty:()=>{G.ld=1},keys:()=>{const g=gst();return Object.keys(g.pl).map(k=>[k,g.pl[k][1]]).concat((g.res||[]).map(k=>[k,G.camX]))},cam:()=>G.camX+G.cw/G.s/2,cult:(c,id)=>wCultPx(c,GCV[id]),morph:(c,m)=>wMorphPx(c,m),gcol:sx=>{try{const wx=sx/G.s+G.camX;for(const h of gHabFull(G.cls||gClusters()))if(wx>=h.a+40&&wx<=h.b-40)return GHAB[h.gr.id].b}catch(e){}return null}});show('grove');groveStart()};
 if(window.GROVEX){go();return}const sc=document.createElement('script');sc.src='grovex/gx.js?v='+BUILD;sc.onload=go;sc.onerror=()=>modal('<h2>Grove X</h2><p class="sm">Could not load the art. Check your connection and try again.</p>',[['OK','',()=>{}]]);document.head.appendChild(sc)}
function gxClose(){gxDecoFree();if(GXH.a){GXH.a.close();GXH.a=null}}
/* secrets that can't fly or walk are planted now. A secret that was roaming a Grove before is planted for the player, in its habitat, once. Nothing is removed. */
function gSeatMigrate(){const g=gst();if(g.sp)return;
 const ks=SECRES.filter(k=>!gRoams(k)&&k!=='catsugi'&&gOwned(k)&&DRAW[k]&&!g.pl[k]&&(!g.res||g.res.includes(k)));
 const moved=[],nofit=[],far=[],cls=gClusters(),GW=GWID();
 const wOf=(k,st,lane)=>{const bb=gbb(gDK(k,st,'auto'));return(bb.x1-bb.x0)*gSc(k,st)*GLANE[lane].s*.8};
 /* everything standing, with its row. A secret keeps clear of other secrets and of anything in its own row; things standing in front of it may cover part of its base, as in any layered habitat. */
 const occ=[];for(const q in g.pl)if(P[q]){const w2=wOf(q,g.pl[q][2],g.pl[q][0]);occ.push({lo:g.pl[q][1]-w2/2,hi:g.pl[q][1]+w2/2,ln:g.pl[q][0],sec:P[q].tier==='secret'})}
 for(const d of g.dp)if(P[d[0]]){const w2=wOf(d[0],dSt(d),d[1]);occ.push({lo:d[2]-w2/2,hi:d[2]+w2/2,ln:d[1],sec:false})}
 const free=(cx,w,ln)=>{if(cx-w/2<10||cx+w/2>GW-10)return false;let same=0,sec=0,front=0,back=0;for(const q of occ){const o=Math.max(0,Math.min(q.hi,cx+w/2)-Math.max(q.lo,cx-w/2));if(!o)continue;if(q.sec)sec+=o;else if(q.ln===ln)same+=o;else if(q.ln>ln)front+=o;else back+=o}return sec<w*.04&&same<w*.8&&front<w*.85&&back<w*.2};
 /* biggest first, so the giants get the best room */
 ks.sort((a,b)=>wOf(b,0,0)-wOf(a,0,0));
 for(const k of ks){const gr=gGroupsOf(k)[0];if(!gr)continue;const lane=gLaneOf(k),st=g.gs[k]||0,w=wOf(k,st,lane),cl=cls[gr.id],a0=cl&&cl.n?cl.cx:GW/2;let x=null;
  for(const lim of[GCOLW*.85,GW])for(let o=0;o<=lim&&x==null;o+=12)for(const sg of(o?[1,-1]:[1])){const cx=a0+sg*o;if(free(cx,w,lane)){x=Math.round(cx);break}}
  if(x==null){nofit.push(k);continue}
  g.pl[k]=[lane,x,st];occ.push({lo:x-w/2,hi:x+w/2,ln:lane,sec:true});moved.push(k);if(Math.abs(x-a0)>GCOLW*.85)far.push(k)}
 g.sp=1;if(moved.length||nofit.length)g.sn=[moved,nofit,far];save();G.cls=gClusters()}
function groveStart(){const g=gst();try{gSeatMigrate()}catch(e){console.log('seat migrate',e)}G.on=1;G.last=0;G.t=0;G.chk=0;if(g.cam){G.camX=g.cam[0];G.camY=g.cam[1];G.s=g.cam[2]}else{G.s=Math.max(.6,Math.min(1.6,(gcv.clientWidth||390)/320));G.camX=0;G.camY=VH}
 gFit();gMusic();if(!g.cam){G.camY=GBOT;gCamClamp()}G.cls=gClusters();gCheck();gActors();gWxApply();gRefresh();if(!g.intro){g.intro=1;save();setTimeout(gIntro,400)}else if(g.sn&&(g.sn[0].length||g.sn[1].length)){const nf=g.sn[1].length,fr=(g.sn[2]||[]).length;delete g.sn;save();setTimeout(()=>gToast(nf?'Your rooted secrets are now planted in their habitats. Some had no free room beside their habitat, so they wait in the Plant list. Make space or grow the Grove in the Shop, then plant them or tap Auto-plant.':(fr?'Your rooted secrets are now planted. Some stand on free ground away from their habitat because there was no room beside it: tap one to move it next to its plants.':'Your rooted secrets are now planted in their habitats. Tap one to move it.')),600)}else if(!Object.keys(g.pl).length)setTimeout(()=>gToast('Tap Plant to grow your first plants here. Plants of one group placed close together draw visitors.'),500);cancelAnimationFrame(G.raf);G.raf=requestAnimationFrame(gFrame)}
function groveStop(){if(!G.on)return;gxClose();G.on=0;MUS.loopCb=null;gWxSnd(false);cancelAnimationFrame(G.raf);gPMEnd();gSaveCam();save()}


