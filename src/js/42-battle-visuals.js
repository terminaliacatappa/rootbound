/*§§ =========================================================================
   42. Battle visuals: background, plant attack animations, bosses, home scene    (src/js/42-battle-visuals.js)
   agr/animPlant = the plant attack animation (trees lunge and bend,
   small plants move by shape), drawBg draws the world background, boss
   back/front layers, healFx/strikeFx, drawPlantBase/drawHumanBase (the
   two base buildings) and homeStart/homeStop (home screen animation).
   ========================================================================= §§*/
/* ---------- background ---------- */
function wave(c,x0,x1,y,amp,f,sc,cam,par,oy,bottom){c.beginPath();c.moveTo((x0-cam*par)*sc,bottom);for(let x=x0;x<=x1;x+=25)c.lineTo((x-cam*par)*sc,oy+(y+Math.sin(x*.05)*amp+Math.sin(x*.013)*amp*2)*sc);c.lineTo((x1-cam*par)*sc,bottom);c.closePath();c.fillStyle=f;c.fill()}
/* ---------- plant attack animations (owner picked F for trees; shape-fitted moves for small plants) ---------- */
const AGR={};for(const [g,ks] of[['herb','basil lemon kesum pegaga turmeric mimosa kaduk pulaiSeed tulsi mum ginseng lotus shiso wasabi moss lithops aloe tumbleweed heliconia bromeliad passionflower orchid'],['vine','kangkong rattan bluepea'],['carn','pitcher rajah sundew ampullaria gracilis mirabilis bicalcarata rafflesiana'],['palm','coconut bamboo banana nipa saba datepalm screwpine sago']])for(const k of ks.split(' '))AGR[k]=g;
const EMERG={tualang:300,shorea:280,camphor:270,pulai:255,deodar:265},SPREAD={sakura:1.3,ketapang:1,cempedak:1,durian:1,banyanfig:1,angsana:1};
const agr=u=>{if(u.host)return '';const b=u.def.base||u.k;if(b==='meranti'||b==='driftbloom'||b==='trex'||b==='rimba'||b==='catsugi'||b==='oasis'||b==='gaia'||b==='mire'||b==='windmill'||b==='tidewalker'||b==='hollowredwood'||b==='mandrake'||b==='dragonblood'||b==='tallgrass'||b==='skyroot'||b==='tatzelwurm'||b==='umibozu'||b==='socratea'||RART[b])return '';return AGR[b]||(u.big?'tree':'shrub')};
const aEase=x=>x<0?0:x>1?1:x*x*(3-2*x),aCurve=(p,f=16)=>p<.22?-.35*aEase(p/.22):p<.34?-.35+1.35*aEase((p-.22)/.12):Math.exp(-(p-.34)*7)*Math.cos((p-.34)*f);
const SNAP={cv:null};
/* draw fn once into a reusable offscreen canvas at the current device scale (shadows included), return the local box it covers */
function snap(c,fn,x0,y0,x1,y1){const M=c.getTransform(),k=Math.hypot(M.a,M.b)||1,fx=M.a<0?-1:1,w=Math.ceil((x1-x0)*k),h=Math.ceil((y1-y0)*k);if(w<2||h<2||w*h>6e6)return null;
 let o=SNAP.cv;if(!o){o=SNAP.cv=document.createElement('canvas');SNAP.g=o.getContext('2d')}if(o.width<w)o.width=w;if(o.height<h)o.height=h;const g=SNAP.g;
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w+2,h+2);g.setTransform(k,0,0,k,-x0*k,-y0*k);g.globalAlpha=1;g.shadowColor=c.shadowColor;g.shadowBlur=c.shadowBlur;g.shadowOffsetX=c.shadowOffsetX*fx;g.shadowOffsetY=c.shadowOffsetY;fn(g);
 return{w,h,x0,y0,x1,y1}}
function bands(c,h,off,fn,pw=2){if(Math.abs(off)<.6){fn(c);return}const N=12,top=-(h*1.7+90),bx=Math.max(200,h*1.2),sn=snap(c,fn,-bx,top,bx,90);
 if(!sn){for(let i=0;i<N;i++){c.save();const y0=-h*(i+1)/N,y1=-h*i/N;c.beginPath();c.rect(-600,i===N-1?-1200:y0-.5,1200,(i===N-1?1200+y1:y1-y0+1)+(i===0?80:0));c.clip();const f=(i+.5)/N;c.translate(off*Math.pow(f,pw),0);fn(c);c.restore()}return}
 c.save();c.shadowColor='rgba(0,0,0,0)';for(let i=0;i<N;i++){c.save();const y0=-h*(i+1)/N,y1=-h*i/N;c.beginPath();c.rect(-600,i===N-1?-1200:y0-.5,1200,(i===N-1?1200+y1:y1-y0+1)+(i===0?80:0));c.clip();const f=(i+.5)/N;c.translate(off*Math.pow(f,pw),0);c.drawImage(SNAP.cv,0,0,sn.w,sn.h,sn.x0,sn.y0,sn.x1-sn.x0,sn.y1-sn.y0);c.restore()}c.restore()}
/* Sprite cache: each unit's code-drawn art is rendered into its own small bitmap and refreshed about 15 times a second; every frame it is only copied to the screen (same look, much cheaper). */
const NOC=/[?&]nc\b/.test(location.search),BBX={};
function bboxOf(dk,u,ag){const bk=dk+(ag?'+'+u.k:'');if(bk in BBX)return BBX[bk];let r=null;try{const cv=document.createElement('canvas');cv.width=800;cv.height=720;const g=cv.getContext('2d',{willReadFrequently:true});let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
 for(const t of(dk==='mire'||dk==='trex'||dk==='windmill'||RART[dk]?[0,1.3,2.1,2.9]:[0,1.3])){g.clearRect(0,0,800,720);g.save();g.translate(400,640);const xa=t>2?.7:0,xs=t>2.5?{monsoon:.5,eat:.5,rush:1}:{};try{if(ag)shapeDraw(g,u,gg=>DRAW[dk](gg,t,t>0?1:0,0,0,{}));else DRAW[dk](g,t,t>0?1:0,xa,0,xs)}catch(e){}g.restore();const d=g.getImageData(0,0,800,720).data;for(let y=0;y<720;y++)for(let x=0;x<800;x++)if(d[(y*800+x)*4+3]>10){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
 if(x1>=x0&&x0>2&&y0>2&&x1<797){const w=x1-x0,h=y1-y0;const m=ag?.22:.08;r={x0:x0-400-14-w*m,x1:x1-400+14+w*m,y0:y0-640-14-h*m,y1:y1-640+16+h*.04}}}catch(e){}return BBX[bk]=r}
const SECVIS={rimba:['#c070f0',300],catsugi:['#ffb0d0',290],oasis:['#60d8ff',150],gaia:['#a8ff80',250],mire:['#80c0ff',330],cloudweaver:['#d0e8ff',300],livingmtn:['#ffd890',300],campion:['#c0f0ff',100],trex:['#ffd060',300],driftbloom:['#b8d84a',320],windmill:['#e8c060',300],tidewalker:['#58c4c0',320],hollowredwood:['#ff8a30',320],mandrake:['#c89ad0',200],dragonblood:['#e04040',300],tallgrass:['#e0c040',300],skyroot:['#7ad0ff',330],tatzelwurm:['#d8e0f0',300],umibozu:['#5aa0aa',300]};
function secGlow(c,u){const v=SECVIS[u.k],pv=u.def.pot>=7?2:1,h=v[1],col=v[0],t=B.t;c.save();
 const g=c.createRadialGradient(0,-h*.5,h*.1,0,-h*.5,h*(pv>1?.85:.7));g.addColorStop(0,col+(pv>1?'66':'44'));g.addColorStop(1,col+'00');c.fillStyle=g;c.fillRect(-h,-h*1.4,h*2,h*1.6);
 const n=pv>1?14:7;for(let i=0;i<n;i++){const a=t*(.8+(i%3)*.2)+i*6.283/n,r=h*(.32+.1*(i%3)),x=Math.cos(a)*r,y=-h*.5+Math.sin(a)*r*.8;c.globalAlpha=.55+.4*Math.sin(t*3+i);c.fillStyle=pv>1&&i%2?'#fff7c0':col;c.beginPath();c.arc(x,y,pv>1?3.2:2.4,0,6.283);c.fill()}
 if(pv>1){c.globalAlpha=.7;c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.ellipse(0,-h*.5,h*.46,h*.52,0,t,t+4.2);c.stroke();c.beginPath();c.ellipse(0,-h*.5,h*.52,h*.46,0,-t,-t+3);c.stroke();const sy=-h-14+Math.sin(t*2)*3;c.fillStyle='#fff7c0';c.globalAlpha=.9;c.beginPath();c.moveTo(0,sy-9);c.lineTo(3,sy-3);c.lineTo(9,sy);c.lineTo(3,sy+3);c.lineTo(0,sy+9);c.lineTo(-3,sy+3);c.lineTo(-9,sy);c.lineTo(-3,sy-3);c.closePath();c.fill()}
 c.restore()}
const CATC=new Map();function cdraw(c,u,dk,ww,dmq,ag,stt,fn){if(u.k==='theketapang')return ketDrawUnit(c,u);if(NOC||ESIG[dk])return fn(c);const M=c.getTransform();if(Math.abs(M.b)>.002||Math.abs(M.c)>.002)return fn(c);const bb=bboxOf(dk,u,ag);if(!bb)return fn(c);
 const sx=M.a,sy=M.d,X0=Math.min(sx*bb.x0,sx*bb.x1),X1=Math.max(sx*bb.x0,sx*bb.x1),Y0=Math.min(sy*bb.y0,sy*bb.y1),Y1=Math.max(sy*bb.y0,sy*bb.y1),w=Math.ceil(X1-X0),h=Math.ceil(Y1-Y0);if(w<2||h<2||w*h>5e6)return fn(c);
 if(dk==='catling'&&!u.side&&!u.dead){const p=ag?aP(u):-1,pq=p<0?-1:p>=.3?.3+Math.round((p-.3)/.7*9)/9*.7:Math.round(p/.22*2)/2*.22,bq=ww?Math.round(Math.abs(Math.sin(u.t*14))*4)/4:0,ci=(stt&&stt.ci)||0,
  key=ci+'|'+(ww?1:0)+(ag?1:0)+'|'+bq+'|'+pq+'|'+sx.toFixed(2)+','+sy.toFixed(2)+'|'+GQ()+SHD.blur;let cv=CATC.get(key);
  if(!cv){if(CATC.size>=220){let n=0;for(const k of CATC.keys()){CATC.delete(k);if(++n>=60)break}}cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');flat(g);g.globalAlpha=1;g.setTransform(sx,0,0,sy,-X0,-Y0);
   const fu={k:u.k,def:u.def,big:u.big,dead:0,t:Math.asin(bq)/14,at:null,walk:1,cool:0};if(pq>=.3){fu.at=(pq-.3)*.9}else if(pq>=0){fu.walk=0;fu.cool=Math.max(1e-4,.2*(1-pq/.22))}
   const st={ci},dr=(cc=g)=>DRAW.catling(cc,fu.t,ww,u.a,0,st);if(ag)animPlant(g,fu,dr);else dr(g);flat(g);CATC.set(key,cv)}
  c.save();flat(c);c.setTransform(1,0,0,1,0,0);c.drawImage(cv,Math.round(M.e+X0),Math.round(M.f+Y0));c.restore();return}
 const key=u.k+'|'+dk+'|'+(ww?1:0)+(ag?1:0)+'|'+dmq+'|'+sx.toFixed(2)+','+sy.toFixed(2)+'|'+JSON.stringify(stt)+'|'+GQ()+SHD.blur+(DZ?1:0),now=performance.now();let q=u._cc;
 if(!q){q=u._cc={cv:document.createElement('canvas'),key:'',ts:0};q.g=q.cv.getContext('2d')}
 if(q.key!==key||now-q.ts>66){if(q.cv.width!==w||q.cv.height!==h){q.cv.width=w;q.cv.height=h}const g=q.g;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.globalAlpha=1;flat(g);g.setTransform(sx,0,0,sy,-X0,-Y0);fn(g);flat(g);q.key=key;q.ts=now}
 c.save();flat(c);c.setTransform(1,0,0,1,0,0);c.drawImage(q.cv,Math.round(M.e+X0),Math.round(M.f+Y0));c.restore()}
const MEAS={};function measH(k){if(MEAS[k])return MEAS[k];const cv=document.createElement('canvas');cv.width=cv.height=700;const g=cv.getContext('2d');g.translate(350,650);DRAW[k](g,1,0,0,0,{});const d=g.getImageData(0,0,700,700).data;let top=650;for(let y=0;y<650&&top===650;y+=2)for(let x=0;x<700;x+=3)if(d[(y*700+x)*4+3]>20){top=y;break}return MEAS[k]=Math.max(40,650-top)}
function shapeDraw(c,u,draw){const b=u.def.base||u.k;if(SPREAD[b]){c.save();c.scale(SPREAD[b]>1?SPREAD[b]:1.45,1.06);draw(c);c.restore();return}
 const tg=EMERG[b];if(!tg){draw(c);return}const h=measH(u.def.drawAs||u.k),cut=h*.45,sc=Math.max(1.2,1+(tg-h)/cut);
 c.save();c.beginPath();c.rect(-600,-cut*sc,1200,cut*sc+60);c.clip();c.scale(1,sc);draw(c);c.restore();
 c.save();c.beginPath();c.rect(-600,-1400,1200,1400-cut*sc+.5);c.clip();c.translate(0,-cut*(sc-1));c.scale(.9,1);draw(c);c.restore()}
const aP=u=>u.at!=null&&u.at<.9?Math.min(1,.3+u.at/.9):(!u.walk&&u.cool>0&&u.cool<.2&&!u.dead)?.22*(1-u.cool/.2):-1;
/*§ animPlant: wraps a plant's draw with its attack animation (trees lunge and bend; small plants move by shape). */
function animPlant(c,u,draw){const g=agr(u),p=g?aP(u):-1,h=u.def.hb||54,D=(cc=c)=>shapeDraw(cc,u,draw);if(p<0){D();return}const cu=aCurve(p);
 if(g==='tree'){c.translate(cu*9,-Math.max(0,cu)*3);c.rotate(cu*.16);if(p>.3&&p<.5){const q=Math.sin((p-.3)/.2*Math.PI);c.scale(1+q*.05,1-q*.07)}bands(c,h,cu*h*.32,D)}
 else if(g==='herb'){const up=cu<0?1+cu*.5:1+cu*.18;c.scale(1+(1-up)*.6,up);bands(c,h,cu*h*.55,D,1.6)}
 else if(g==='shrub'){const pf=cu<0?-cu*.25:0;c.translate(cu*8,0);c.rotate(cu*.14);c.scale(1+pf*.5+Math.max(0,cu)*.06,1-pf*.2);bands(c,h,cu*h*.12,D)}
 else if(g==='vine'){bands(c,h,aCurve(p,26)*h*.75,D,3)}
 else if(g==='carn'){let sx=1,sy=1;if(p<.34){sx=1-Math.max(0,-cu)*.15-Math.max(0,cu)*.1;sy=1+Math.max(0,-cu)*.3+Math.max(0,cu)*.18}else if(p<.62){const q=Math.sin((p-.34)/.28*Math.PI);sx=1+q*.16;sy=1-q*.14}c.translate(cu*7,0);c.scale(sx,sy);bands(c,h,cu*h*.3,D,1.5)}
 else if(g==='palm'){const lag=aCurve(Math.max(0,p-.05));bands(c,h,(cu*.6+lag*.4)*h*.4,D,1.3)}
 else D()}
/* final bosses: same sprites as the mini bosses, plus a cape, a gold aura and gold regalia */
(()=>{const M=ART.HMAP,reg=(k,skin,head,eye,body,hb,under)=>{M.SKIN[k]=skin;M.HEAD[k]=head;M.EYE[k]=eye;M.BODY[k]=body;ART.HB[k]=hb;if(under)M.UNDER[k]=under};
reg('chainsaw','#e0b090',[0,-43,9],[6,-42],[-8,-34,16,22,'#c8402a'],[-14,-58,44,58]);
reg('hauler','#d0a078',[1,-50,9.4],[5,-49],[-11,-41,23,29,'#e8a820'],[-26,-72,62,72]);
reg('dronepilot','#e8c098',[0,-43,9],[6,-42],[-8,-34,16,22,'#2a8a9a'],[-14,-82,36,82]);
reg('piledriver','#c89870',[0,-47,9.4],[6,-46],[-11,-38,23,27,'#f08a2a'],[-14,-72,52,72]);
reg('trophy','#e8b890',[0,-43,9],[6,-42],[-9,-35,18,24,'#efe4c4'],[-14,-60,60,60]);
reg('tracker','#d8a878',[0,-43,9],[6,-42],[-8,-34,16,22,'#6a7a4a'],[-42,-58,56,58]);
reg('concbaron','#d8b088',[3,-52,7.6],[7,-51],[-30,-34,60,22,'#e8b020'],[-34,-72,100,72]);
reg('tycoon11','#e0b090',[0,-47,9.6],[6,-46],[-10,-38,21,27,'#f4f0e4'],[-16,-72,48,72])})();
function bossBack(c,u){if(u.def&&u.def.cape){const pp=.5+.5*Math.sin(u.t*4);c.save();c.globalAlpha=.35+pp*.2;ell(c,0,-2,26,5,u.def.cape[0]);c.globalAlpha=1;c.beginPath();c.moveTo(-9,-36);c.quadraticCurveTo(-20,-18,-17,-3+Math.sin(u.t*3)*1.5);c.lineTo(9,-3);c.quadraticCurveTo(12,-20,8,-36);c.closePath();c.fillStyle=u.def.cape[1];c.fill();c.strokeStyle='#e8c040';c.lineWidth=1.2;c.stroke();c.restore();return}
const p=.5+.5*Math.sin(u.t*4),dev=u.k==='devX',bx=u.k==='baronX',kx=u.k==='kingX',fl=u.k==='fleetX',rx=u.k==='resortX',fm=u.k==='foremanX';c.save();c.globalAlpha=.35+p*.2;ell(c,fm?-6:0,-2,fm?50:26,fm?7:5,fm?'#ff7a1a':dev?'#ffb020':bx?'#2ad0c8':kx?'#40d060':fl?'#4a8ae8':rx?'#2ae8b0':'#c040ff');c.globalAlpha=1;
 if(!fm){c.beginPath();c.moveTo(-9,-36);c.quadraticCurveTo(-20,-18,-17,-3+Math.sin(u.t*3)*1.5);c.lineTo(9,-3);c.quadraticCurveTo(12,-20,8,-36);c.closePath();c.fillStyle=dev?'#7a1010':bx?'#0e5a5a':kx?'#14501e':fl?'#14305a':rx?'#0e5a4a':'#4a147a';c.fill();c.strokeStyle='#e8c040';c.lineWidth=1.2;c.stroke()}c.restore()}
function bossFront(c,u){const g='#e8c040';c.save();if(u.def&&u.def.cape){c.strokeStyle=g;c.lineWidth=1.8;c.beginPath();c.moveTo(-9,-34);c.lineTo(9,-15);c.stroke();ell(c,5,-26,2.6,2.6,g);c.restore();return}
 if(u.k==='chairX'){rr(c,-9,-55,18,4,1.5,g);rr(c,-7,-71,14,17,2,g);c.fillStyle='#4a147a';c.fillRect(-7,-58,14,3);ell(c,0,-65,2.2,2.2,'#d0203a');
  c.strokeStyle=g;c.lineWidth=1;c.beginPath();c.arc(6.2,-44,3,0,Math.PI*2);c.stroke();c.beginPath();c.moveTo(9,-43);c.lineTo(10,-34);c.stroke();
  c.strokeStyle='#c8202a';c.lineWidth=3;c.beginPath();c.moveTo(-9,-34);c.lineTo(9,-15);c.stroke()}
 else if(u.k==='foremanX'){const on=Math.sin(u.t*10)>0;rr(c,-18,-85,8,6,2,on?'#ff3a2a':'#8a1a14');if(on){c.globalAlpha=.35;ell(c,-14,-83,14,8,'#ff5a3a');c.globalAlpha=1}
  c.fillStyle=g;for(let i=0;i<4;i++){c.beginPath();c.moveTo(-36+i*12,-21);c.lineTo(-30+i*12,-21);c.lineTo(-26+i*12,-31);c.lineTo(-32+i*12,-31);c.closePath();c.fill()}rr(c,-48,-24,84,3,1.5,g)}
 else if(u.k==='kingX'){c.beginPath();c.ellipse(0,-50,14,3.4,0,0,Math.PI*2);c.fillStyle=g;c.fill();rr(c,-8,-61,16,12,3,g);c.fillStyle='#2a9a3a';c.fillRect(-8,-53,16,2.6);c.strokeStyle=g;c.lineWidth=1.8;c.beginPath();c.arc(0,-33,6,.1,Math.PI-.1);c.stroke();c.beginPath();c.arc(0,-30,5,.1,Math.PI-.1);c.stroke()}
 else if(u.k==='fleetX'){c.beginPath();c.ellipse(0,-52,13,3.8,0,0,Math.PI*2);c.fillStyle='#14305a';c.fill();rr(c,-11,-62,22,11,3,'#fbf6e8');rr(c,-12,-53,24,2.8,1,g);ell(c,0,-57,3,3,g);for(const d of[-1,1]){rr(c,d*9-3,-38,6,3,1,g);c.fillStyle=g;for(let i=0;i<3;i++)c.fillRect(d*9-3+i*2,-35,1,3)}}
 else if(u.k==='baronX'){c.beginPath();c.ellipse(0,-50,11.6,8.6,0,Math.PI,Math.PI*2);c.fillStyle=g;c.fill();c.fillRect(-13,-50.5,26,2.4);c.fillStyle='#2ad0c8';c.beginPath();c.moveTo(0,-66);c.quadraticCurveTo(4.6,-60,0,-56);c.quadraticCurveTo(-4.6,-60,0,-66);c.fill();c.strokeStyle=g;c.lineWidth=1.8;c.beginPath();c.moveTo(-9,-34);c.lineTo(9,-15);c.stroke();ell(c,5,-48,3.8,3,g);ell(c,5,-48,2.2,1.6,'#bfe8ff')}
 else if(u.k==='resortX'){c.beginPath();c.ellipse(0,-50,14,3.6,0,0,Math.PI*2);c.fillStyle='#f4ecc8';c.fill();rr(c,-8,-61,16,11,3,'#f4ecc8');rr(c,-8,-54,16,2.8,1,'#0e6a5a');ell(c,0,-57,2.4,2.4,g);c.strokeStyle='#2ad0b0';c.lineWidth=3;c.beginPath();c.moveTo(-9,-34);c.lineTo(9,-15);c.stroke();ell(c,6,-25,2.6,2.6,g)}
 else{c.beginPath();c.ellipse(0,-51,11.6,8.6,0,Math.PI,Math.PI*2);c.fillStyle=g;c.fill();c.fillRect(-13,-51.5,26,2.4);ell(c,0,-56,2,2,'#2a8ad0');
  rr(c,0,-48,5,3,1.2,'#1a1a1a');rr(c,6,-48,5,3,1.2,'#1a1a1a');c.fillStyle='#1a1a1a';c.fillRect(4.6,-47.2,1.6,.8);
  c.strokeStyle=g;c.lineWidth=1.4;c.beginPath();c.arc(0,-32,6,.2,Math.PI-.2);c.stroke()}
 c.restore()}
function healFx(q,amt){if(q.husk)return;if(B.ancCool&&q.poisT>0){q.poisT=0;B.anc.cooled++}if(B.mulch)amt*=B.mulch;play('heal',700);if(q.burn>0){q.burn=0;q.damp=3;fireC().cleanses++;(B.fa||(B.fa=[])).push({k:'steam',x:q.x,t:0,dur:.7});float(q.x,GY-(q.def.hb||54)-28,'Cooled!','#5ee07a')}const h=Math.min(q.max-q.hp,amt);if(h<=0)return;if(B.dm)dmHeal(DM.k,h);q.hp+=h;q.healT=.6;B.fx.push({x:q.x,y:q.fx.float?GY+APO.baseY(B.t)-60:GY-(q.def.hb||54)-12,vx:0,vy:-36,life:.9,txt:'+'+Math.round(h),col:'#5ee07a'});for(let i=0;i<4;i++)B.fx.push({x:q.x+(Math.random()-.5)*(q.fx.float?120:24),y:q.fx.float?GY+APO.baseY(B.t)+(Math.random()-.5)*120:GY-10-Math.random()*40,vx:0,vy:-45,life:.8,col:i%2?'#8af08a':'#e8ffb0',r:2.6,up:1})}
function strikeFx(u,dir){if(GQ()<3||u.k==='catling')return;const g=agr(u);if(!g||g==='vine'||g==='carn'||B.fx.length>260)return;const h=u.def.hb||54,bz=B.busy,n=g==='tree'?(bz?3:7):g==='palm'?(bz?2:3):(bz?1:2);
 for(let i=0;i<n;i++)B.fx.push({leaf:1,x:u.x+dir*h*.2,y:GY-h*(.5+Math.random()*.4),vx:dir*(50+Math.random()*90),vy:-30-Math.random()*50,life:1,col:u.def.lc||'#4caf35',rot:Math.random()*6});
 if(g==='tree'||g==='shrub')for(let i=0;i<(g==='tree'?(bz?2:4):(bz?1:2));i++)B.fx.push({x:u.x+dir*(10+Math.random()*25),y:GY-3,vx:dir*(20+Math.random()*50),vy:-8-Math.random()*15,life:.5,col:'#d8c8a0',r:3.5})}
/* World 6 gloomier background options. gloom(c,cam,sc,cw,ch,oy,t,v,GY): draw AFTER the current bg+ground (it tints and adds fog, dead trees, wisps). v=1 overcast, 2 dead trees and fog, 3 night. */
function w6gloom(c,cam,sc,cw,ch,oy,t,v,GY){const H=x=>{const q=Math.sin(x*12.9898+3.7)*43758.5453;return q-Math.floor(q)};
 const gy=oy+GY*sc;
 c.save();c.globalCompositeOperation='multiply';
 const g=c.createLinearGradient(0,oy,0,gy+40*sc);
 if(v===3){g.addColorStop(0,'#27425a');g.addColorStop(.6,'#3a5a66');g.addColorStop(1,'#3a4a3a')}
 else if(v===2){g.addColorStop(0,'#6a7e7a');g.addColorStop(.6,'#84998c');g.addColorStop(1,'#6a7458')}
 else{g.addColorStop(0,'#7d9490');g.addColorStop(.6,'#9aae9f');g.addColorStop(1,'#7a8664')}
 c.fillStyle=g;c.fillRect(0,0,cw,ch);c.restore();
 const X3=x=>(x-cam*.3)*sc,Y=y=>oy+y*sc;
 if(v===3){const mx=cw*.2,my=oy+70*sc;c.fillStyle='rgba(120,160,190,.25)';c.beginPath();c.arc(mx,my,52*sc,0,7);c.fill();c.fillStyle='#d8e8f0';c.beginPath();c.arc(mx,my,22*sc,0,7);c.fill();c.fillStyle='#b8ccd8';c.beginPath();c.arc(mx-6*sc,my-4*sc,5*sc,0,7);c.arc(mx+7*sc,my+6*sc,3.4*sc,0,7);c.fill()}
 else{c.fillStyle='rgba(200,215,205,.45)';c.beginPath();c.arc(cw*.2,oy+70*sc,34*sc,0,7);c.fill()}
 if(v>=2){const col=v===3?'#16222a':'#2b3a2f';c.strokeStyle=col;c.lineCap='round';
  for(const [x,s] of[[40,1],[250,1.25],[520,.9],[790,1.3],[1060,1],[1330,1.2],[1560,.95]]){const bx=X3(x),by=Y(GY-26);c.lineWidth=6*s*sc;c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(bx+8*s*sc,Y(GY-70*s),bx-4*s*sc,Y(GY-120*s));c.stroke();
   for(let b=0;b<5;b++){const d=b%2?1:-1,y0=GY-60*s-b*14*s,ln=(34-b*3)*s;c.lineWidth=(3.4-b*.4)*s*sc;c.beginPath();c.moveTo(bx,Y(y0));c.quadraticCurveTo(bx+d*ln*.5*sc,Y(y0-12*s),bx+d*ln*sc,Y(y0-8*s-b*6*s));c.stroke();
    c.lineWidth=1.3*sc;for(let m=0;m<3;m++){const mxx=bx+d*(ln*(.3+m*.25))*sc,sw=Math.sin(t*.9+b+m+x)*2.2;c.beginPath();c.moveTo(mxx,Y(y0-8*s));c.quadraticCurveTo(mxx+sw*sc,Y(y0+4*s),mxx+sw*1.5*sc,Y(y0+(14+H(b+m+x)*12)*s));c.stroke()}}}}
 const fog=(y,h,a,sp,ph)=>{const x0=((t*sp+ph*300)%(cw+400))-400;for(let i=0;i<3;i++){const x=x0+i*(cw+400)/1.4;const gg=c.createRadialGradient(x+300,y,10,x+300,y,260*sc);gg.addColorStop(0,'rgba('+(v===3?'150,180,200':'205,220,210')+','+a+')');gg.addColorStop(1,'rgba(200,215,205,0)');c.save();c.translate(0,y);c.scale(1,h/260);c.translate(0,-y);c.fillStyle=gg;c.fillRect(x+300-262*sc,y-262*sc,524*sc,524*sc);c.restore()}};
 const fa=v===1?.22:v===2?.34:.26;
 fog(Y(GY-30),70*sc,fa,14,0);fog(Y(GY-70),90*sc,fa*.8,9,1);fog(Y(GY-8),50*sc,fa*1.1,19,2);
 if(v===3){for(let i=0;i<9;i++){const x=((i*173+40)%cw),y=Y(GY-20-(i*37%70))+Math.sin(t*.8+i)*5*sc,r=(2.2+H(i)*1.6)*sc;const gg=c.createRadialGradient(x,y,0,x,y,r*7);gg.addColorStop(0,'rgba(190,255,170,.85)');gg.addColorStop(.3,'rgba(120,230,140,.35)');gg.addColorStop(1,'rgba(120,230,140,0)');c.fillStyle=gg;c.fillRect(x-r*7,y-r*7,r*14,r*14);c.fillStyle='#eaffd8';c.beginPath();c.arc(x,y,r,0,7);c.fill()}}
 /* edge vignette */
 const vg=c.createRadialGradient(cw/2,oy+GY*sc*.55,cw*.25,cw/2,oy+GY*sc*.55,cw*.75);vg.addColorStop(0,'rgba(10,20,15,0)');vg.addColorStop(1,'rgba(10,20,15,'+(v===3?.45:.32)+')');c.fillStyle=vg;c.fillRect(0,0,cw,ch)}

/*§ drawBg: paints the world background for battle (parallax by camera x); worlds 12-20 use NBG[world] from the art files. */
function drawBg(c,cam,sc,cw,ch,oy,t,k,night){
 if(night===7){W7ART.bg(c,cam,sc,cw,ch,oy,t,k,GY,W,wave);const gy=oy+GY*sc;wave(c,-200,W+200,GY,1.2,'#6f9a5a',sc,cam,1,oy,ch);ART.ground(c,cam,sc,ch,oy,gy,W);return}
 if(night>=12&&NBG[night]){const B2=NBG[night];B2.bg(c,cam,sc,cw,ch,oy,t,k,GY,W);const gy=oy+GY*sc;wave(c,-200,W+200,GY,1.2,'#6a8a3a',sc,cam,1,oy,ch);ART.ground(c,cam,sc,ch,oy,gy,W);B2.after(c,cam,sc,cw,ch,oy,t,GY,W);return}
 if(night===11){W11ART.bg(c,cam,sc,cw,ch,oy,t,k,GY,W);const gy=oy+GY*sc;wave(c,-200,W+200,GY,1.2,'#6a8a3a',sc,cam,1,oy,ch);ART.ground(c,cam,sc,ch,oy,gy,W);W11ART.after(c,cam,sc,cw,ch,oy,t,GY,W);return}
 if(night===9){W9ART.bg(c,cam,sc,cw,ch,oy,t,k,GY,W,wave);const gy=oy+GY*sc;wave(c,-200,W+200,GY,1.2,'#dce8f2',sc,cam,1,oy,ch);ART.ground(c,cam,sc,ch,oy,gy,W);W9ART.after(c,cam,sc,cw,ch,oy,t,GY,W);return}
 if(night===10){W10ART.bg(c,cam,sc,cw,ch,oy,t,k,GY,W,wave);const gy=oy+GY*sc;wave(c,-200,W+200,GY,1.2,'#6a8a3a',sc,cam,1,oy,ch);ART.ground(c,cam,sc,ch,oy,gy,W);W10ART.after(c,cam,sc,cw,ch,oy,t,GY,W);return}
 if(night===8){W8ART.bg(c,cam,sc,cw,ch,oy,t,k,GY,W,wave);const gy=oy+GY*sc;wave(c,-200,W+200,GY,1.2,'#5a6a7a',sc,cam,1,oy,ch);ART.ground(c,cam,sc,ch,oy,gy,W);return}
 if(night===6){W6ART.bg(c,cam,sc,cw,ch,oy,t,k,GY,W,wave);const gy=oy+GY*sc;wave(c,-200,W+200,GY,1.2,'#5e8a68',sc,cam,1,oy,ch);ART.ground(c,cam,sc,ch,oy,gy,W);w6gloom(c,cam,sc,cw,ch,oy,t,3,GY);return}
 if(night===5){W5ART.bg(c,cam,sc,cw,ch,oy,t,k,GY,W,wave);const gy=oy+GY*sc;wave(c,-200,W+200,GY,1.2,'#7fae5a',sc,cam,1,oy,ch);ART.ground(c,cam,sc,ch,oy,gy,W);return}
 if(night===4){W4ART.bg(c,cam,sc,cw,ch,oy,t,k,GY,W,wave);const gy=oy+GY*sc;wave(c,-200,W+200,GY,1.2,'#e4c88e',sc,cam,1,oy,ch);ART.ground(c,cam,sc,ch,oy,gy,W);return}
 if(night===3){W3ART.bg(c,cam,sc,cw,ch,oy,t,k,GY,W,wave);const gy=oy+GY*sc;wave(c,-200,W+200,GY,1.2,'#c8b48e',sc,cam,1,oy,ch);ART.ground(c,cam,sc,ch,oy,gy,W);return}
 if(night===2){W2ART.bg(c,cam,sc,cw,ch,oy,t,k,GY,W,wave);const gy=oy+GY*sc;wave(c,-200,W+200,GY,1.2,'#c8b48e',sc,cam,1,oy,ch);ART.ground(c,cam,sc,ch,oy,gy,W);flat(c);c.fillStyle='rgba(16,24,72,.38)';c.fillRect(0,gy-30*sc,cw,ch);return}
 flat(c);c.fillStyle='#cde8f0';c.fillRect(0,0,cw,ch);paper(c,k*.8);
 ell(c,cw*.8-cam*sc*.05,oy+46*sc,24*sc,24*sc,'#ffd76a');
 for(let i=0;i<6;i++){const x=((i*340-cam*.15+t*6)%(W+400))-200;const sx=x*sc,sy=oy+(30+(i%3)*22)*sc;ell(c,sx,sy,26*sc,9*sc,'#fffaf0');ell(c,sx+14*sc,sy-6*sc,15*sc,9*sc,'#fffaf0');ell(c,sx-12*sc,sy-3*sc,11*sc,7*sc,'#fffaf0')}
 for(let i=0;i<12;i++){const x=(i*75-cam*.35),h=50+((i*37)%60);c.fillStyle=i%2?'#bccad6':'#c9d4de';c.fillRect(x*sc,oy+(GY-40-h)*sc,52*sc,(h+40)*sc);
  c.save();flat(c);c.fillStyle='#aab9c7';for(let r=0;r<h/16-1;r++)for(let q=0;q<3;q++)c.fillRect((x+8+q*15)*sc,oy+(GY-34-h+r*16)*sc,7*sc,8*sc);c.restore()}
 for(let i=0;i<10;i++){const x=780+i*80+(i%3)*20-cam*.45,y=GY-62-(i%2)*14;ell(c,x*sc,oy+y*sc,(26+(i%3)*6)*sc,(22+(i%2)*6)*sc,i%2?'#7fbf63':'#6aae55');c.fillStyle='#8a6a48';}
 wave(c,-200,W+600,GY-38,3,'#a8d48a',sc,cam,.6,oy,ch);
 wave(c,-200,W+600,GY-16,2.5,'#93c874',sc,cam,.8,oy,ch);
 const gy=oy+GY*sc;wave(c,-200,W+200,GY,1.2,'#c8b48e',sc,cam,1,oy,ch);
 ART.ground(c,cam,sc,ch,oy,gy,W);
 flat(c);
}
function drawPlantBase(c,hpf,t){ // giant banyan made of paper
 rr(c,-34,-150,68,150,14,'#8a5c36');
 c.strokeStyle='#73492a';c.lineWidth=4;c.lineCap='round';for(const x of[-50,-40,40,50]){c.beginPath();c.moveTo(x*.6,-120);c.quadraticCurveTo(x,-60,x*1.05,0);c.stroke()}
 rr(c,-14,-110,10,70,5,'#7a4f2c');rr(c,8,-140,9,90,5,'#7a4f2c');
 const cr=[[-56,-158,40],[52,-160,40],[0,-182,50],[-28,-206,34],[30,-210,34],[0,-142,30],[-80,-140,22],[80,-142,22]];
 cr.forEach(([x,y,r],i)=>{ell(c,x+Math.sin(t+i)*1.2,y,r,r*.78,['#3f9a3f','#2e8a36','#4fae48'][i%3])});
 for(let i=0;i<16;i++){const x=Math.cos(i*2.4)*70,y=-170+Math.sin(i*1.7)*36;leaf(c,x,y,14,6,i*.9+Math.sin(t+i)*.1,i%2?'#5cbf3e':'#6fd04a')}
}
function drawHumanBase(c,hpf,t){ // construction site office + crane
 c.fillStyle='#6b6b6b';c.fillRect(30,-230,8,230);c.fillRect(-60,-230,150,8);
 c.strokeStyle='#555';c.lineWidth=2;c.beginPath();c.moveTo(70,-222);c.lineTo(70,-140+Math.sin(t)*4);c.stroke();rr(c,62,-140+Math.sin(t)*4,16,12,2,'#f2b81f');
 rr(c,-55,-120,110,120,4,'#eef0ea');rr(c,-55,-128,110,12,3,'#3d6fd0');
 for(let r=0;r<3;r++)for(let k=0;k<3;k++)rr(c,-44+k*34,-108+r*32,22,20,2,hpf<.4&&(r+k)%2?'#4a4a4a':'#a9d6ee');
 for(let x=-70;x<70;x+=20){c.fillStyle=((x/20)|0)%2?'#f2c21f':'#333';c.fillRect(x,-6,20,6)}
 c.fillStyle='#fff';c.font='bold 12px Fredoka,sans-serif';c.textAlign='center';c.save();c.scale(-1,1);c.fillText('SITE OFFICE',0,-115);c.restore();
}
/* ---------- home scene ---------- */
const hc=$('#homeCv'),hx=hc.getContext('2d');let hraf=0;
function homeStart(){cancelAnimationFrame(hraf);rec();const loop=ts=>{const t=ts/1000,dpr=Math.min(2,devicePixelRatio||1),cw=hc.clientWidth,ch=hc.clientHeight;
 if(hc.width!==(cw*dpr|0)||hc.height!==(ch*dpr|0)){hc.width=cw*dpr|0;hc.height=ch*dpr|0}hx.setTransform(dpr,0,0,dpr,0,0);
 const sc=Math.min(ch/VH,cw/440),vw=cw/sc,cam=(W-vw)/2,oy=ch-VH*sc;if(ASC.want&&ascFrame(ts,cw,ch,dpr)){hraf=requestAnimationFrame(loop);return}if(EGG.on){eggScene(cw,ch,sc,oy,t,dpr);hraf=requestAnimationFrame(loop);return}hx.save();hx.translate(cw,0);hx.scale(-1,1);drawBg(hx,cam,sc,cw,ch,oy,t,sc*dpr);hx.restore();
 const put=(k,x,fl,ph)=>{hx.save();hx.translate((x-cam)*sc,oy+GY*sc);hx.scale(sc*(fl?-1:1),sc);paper(hx,sc*dpr);DRAW[k](hx,t+ph,1,Math.max(0,Math.sin(t*3+ph))*.8);hx.restore()};
 const mid=W/2;put('office',mid+150,1,0);put('builder',mid+100,1,1);put('jogger',mid+200,1,2);put('basil',mid-60,0,0);put('pandan',mid-110,0,1);put('ketapang',mid-190,0,2);put('lemon',mid-30,0,3);put('bougain',mid-240,0,4);
 flat(hx);hx.fillStyle=PAT;hx.fillRect(0,0,cw,ch);
 hraf=requestAnimationFrame(loop)};hraf=requestAnimationFrame(loop)}
function homeStop(){cancelAnimationFrame(hraf)}
