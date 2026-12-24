/* Rootbound end scene: every plant walks the edge of a flat paper circle to the Overture.
   Loaded on demand by the game (esOpen in index.html); window.RBEndScene.open({...}) builds the whole scene and
   the returned handle's close() frees every picture, canvas, listener and the audio element.
   All plant art is pre-drawn from the game into atlas pictures (endscene/atlas*.webp), so the phone only copies pictures. */
(function(){
const TAU=Math.PI*2;
const GNAME=['The Ketapang','The City','Golden Hill Estate','Sakura Valley','Dustwind Oasis','Emerald Canopy','Blackwater Swamp','Cloud Forest','Limestone Karst','Tundra','Prehistoric','Heart of Borneo','Fire Country','Sunken Coast','Redwood Giants','High Alpine','Mediterranean and Fynbos','Volcanic Island','Prairie and Steppe','Kelp Forest and Open Ocean','Overgrown Megacity'];
/* banner colours follow the game's own garden badges */
const GCOL=['#f4f1ea','#4f9a3f','#d9542b','#d96a9a','#c8902a','#2f9a4a','#2a8a9a','#6a8ab8','#7a5ab0','#4a9ad0','#b0702a','#2e7a4a','#c8663a','#2f8f9a','#1f4a36','#3a6aa8','#c8683a','#f0642a','#d8b04a','#1a4a7a','#5ab04a'];
const rnd=(i,k=0)=>{const v=Math.sin((i+k*7.13)*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
const ease=x=>x*x*(3-2*x);
/* graphics levels 0 (Lowest) to 3: pixel density, husk count, scenery picture size, slice width */
const LV=[{dpr:1.25,husks:45,lo:1,sl:2.2,tw:10},{dpr:1.6,husks:90,lo:1,sl:1.5,tw:16},{dpr:2,husks:170,lo:0,sl:1,tw:24},{dpr:2,husks:170,lo:0,sl:1,tw:24}];
let live=null;
function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=()=>{s.remove();ok()};s.onerror=()=>{s.remove();no(new Error('load '+src))};document.head.appendChild(s)})}

function open(o){
 if(live)return live;
 const base=o.base||'endscene/',root=o.root,lv0=Math.max(0,Math.min(3,o.q==null?2:o.q));
 let q=lv0,dead=false,started=false,raf=0,T=0,last=performance.now(),UN=[],M3={},loaded=0,nAtl=0,EL={};
 const ims=[];const IMG=src=>{const im=new Image();im.decoding='async';im.src=src;ims.push(im);return im};
 const timers=[],later=(f,ms)=>{const t=setTimeout(f,ms);timers.push(t);return t};
 const ls=[]; /* listeners to remove */
 const on=(t,ev,f,op)=>{t.addEventListener(ev,f,op);ls.push([t,ev,f,op])};

 /* ---------- DOM ---------- */
 const st=document.createElement('style');st.id='esCss';
 st.textContent=`#esRoot{position:fixed;inset:0;z-index:7;background:#000;color:#fff;overflow:hidden;overscroll-behavior:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;font:16px/1.4 Fredoka,ui-rounded,system-ui,sans-serif}
#esCv{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
#esThanks{position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom) + 18px);text-align:center;pointer-events:none;font-weight:500;font-size:15px;letter-spacing:.04em;color:#fff;opacity:0;transition:opacity 4s;text-shadow:0 0 12px rgba(255,255,255,.55)}
#esThanks.on{opacity:.3;animation:esBreathe 7s ease-in-out infinite}
#esThanks span{opacity:.75;margin-left:.6em;font-size:13px}
@keyframes esBreathe{0%,100%{opacity:.22}50%{opacity:.36}}
#esDm{position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom) + 48px);text-align:center;font-size:13px;font-weight:600;color:#fff8ea;opacity:0;transition:opacity 3s;pointer-events:none;padding:0 70px}
#esDm.on{opacity:.8;pointer-events:auto}
#esDm a{color:#f6c445;text-decoration:underline;padding:6px 2px}
#esHint{position:absolute;left:50%;top:calc(env(safe-area-inset-top) + 14px);transform:translateX(-50%);background:rgba(255,248,234,.12);color:#fff8ea;border-radius:16px;padding:5px 14px;font-size:13px;font-weight:600;white-space:nowrap;pointer-events:none;opacity:0;transition:opacity 1s}
#esHint.on{opacity:.85}
#esCtl{position:absolute;right:calc(env(safe-area-inset-right) + 10px);bottom:calc(env(safe-area-inset-bottom) + 50px);display:flex;flex-direction:column;gap:8px;opacity:0;transition:opacity 1.5s;pointer-events:none}
#esCtl.on{opacity:.55;pointer-events:auto}
#esCtl button,#esX{width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,248,234,.14);color:#fff8ea;font:600 20px/1 Fredoka,system-ui,sans-serif;padding:0;cursor:pointer}
#esCtl button[aria-pressed=false]{opacity:.5;text-decoration:line-through}
#esX{position:absolute;right:calc(env(safe-area-inset-right) + 12px);top:calc(env(safe-area-inset-top) + 12px);width:44px;height:44px;font-size:22px;opacity:0;pointer-events:none;transition:opacity 1.2s;background:rgba(255,248,234,.2)}
#esX.on{opacity:.8;pointer-events:auto}
#esLoad{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:radial-gradient(ellipse at 50% 0%,rgba(255,250,235,.10),rgba(0,0,0,0) 60%),#000;transition:opacity 1.6s;text-align:center;padding:24px}
#esLoad.out{opacity:0;pointer-events:none}
#esLoad h1{margin:0;font-size:clamp(40px,11vw,64px);line-height:1;color:#fff8ea;background:#4f9a3f;padding:6px 22px 12px;border-radius:8px;box-shadow:2px 3px 5px rgba(70,45,15,.3);transform:rotate(-2deg)}
#esLoad p{margin:0;font-size:17px;font-weight:600;color:#2d2a22;background:#fff8ea;border-radius:4px;padding:4px 14px;box-shadow:2px 3px 5px rgba(70,45,15,.3);transform:rotate(1deg)}
#esLoad small{font-size:13px;opacity:.65;color:#fff8ea;min-height:1.4em}`;
 document.head.appendChild(st);
 const el=document.createElement('div');el.id='esRoot';
 el.innerHTML='<canvas id="esCv"></canvas><div id="esThanks">Thanks for playing!<span>-tcatappa</span></div><div id="esDm">You cleared World 20! Send <a href="https://t.me/tcatappa" id="esDmA">@tcatappa</a> a DM on Telegram to share your clear status!</div><div id="esHint">Drag to roll the circle. Pinch to zoom.</div><div id="esCtl"><button id="esZi" aria-label="Zoom in">+</button><button id="esZo" aria-label="Zoom out">&minus;</button><button id="esMus" aria-label="Music" aria-pressed="true">&#9835;</button></div><button id="esX" aria-label="Close">&#10005;</button><div id="esLoad"><h1>Rootbound</h1><p>The plants march home.</p><small id="esProg">Gathering the plants&hellip;</small></div>';
 root.appendChild(el);
 const $=s=>el.querySelector(s);
 const cv=$('#esCv'),c=cv.getContext('2d',{alpha:false});
 const LY=document.createElement('canvas');
 let DPR=1,W=0,H=0,BG=null,DISC=null;
 const BIMG={};

 /* ---------- audio ---------- */
 const au=new Audio(o.music||'ketapang-overture.mp3');au.loop=true;au.preload='auto';au.volume=Math.min(1,.85*(o.vol==null?.7:o.vol)/.7);
 let musOn=!o.muted;if(!musOn)$('#esMus').setAttribute('aria-pressed','false');
 const play=()=>{if(musOn)au.play().catch(()=>{})};

 /* ---------- data ---------- */
 let C=0,RC=1,BAN=[],SEG=[],HUSK=[],HK=[],STRIP={},CORE=null,ATL=[];
 const SPEED=24,FR=4,STEP=TAU/8/FR,RING_IN=.6;
 const ok=im=>im&&im.complete&&im.naturalWidth>0;
 const cam={rot:0,z:0,tz:0,v:0,auto:1};

 function layout(){
  let s=0;BAN=[];SEG=[];let lastG=-1;
  for(const u of UN){
   if(u.g!==lastG){
    if(u.g===0){SEG.push({g:1,s0:0})} /* the Ketapang walks in the City's scenery, it has no banner of its own */
    else if(u.g===1&&SEG.length){BAN.push({g:1,s:s+30});s+=78}
    else{if(SEG.length)SEG[SEG.length-1].e=s;BAN.push({g:u.g,s:s+30});SEG.push({g:u.g,s0:s});s+=78}
    lastG=u.g}
   const sp=u.g===0?190:Math.max(u.w*.7,14)+5;u.s=s+sp/2;s+=sp;u.ph=(u.s*.37)%6.283}
  SEG[SEG.length-1].e=s+10;s+=40;C=s;RC=C/TAU;
  HUSK=[];for(let i=0;i<170;i++){const d=rnd(i,51),far=d<.55;const r=1.09+Math.pow(rnd(i,52),1.7)*2.6;HUSK.push({a:rnd(i,53)*TAU,r,v:(rnd(i,54)-.5)*.004,h:(far?60+rnd(i,55)*140:140+rnd(i,55)*360),sp:(rnd(i,56)-.5)*.05,rt:(rnd(i,57)-.5)*1.2,k:i%9,lit:rnd(i,58)<.45,al:far?.22+d*.4:.45+rnd(i,59)*.4,par:far?.55:.8})}
  HUSK.sort((a,b)=>a.al-b.al);
 }
 const TW=[];for(let i=0;i<24;i++)TW.push([rnd(i,41),rnd(i,42),1+rnd(i,43)*1.4,rnd(i,44)*TAU]);
 const MOTES=[];for(let i=0;i<26;i++)MOTES.push([rnd(i,21),rnd(i,22),.6+rnd(i,23)*1.4,rnd(i,24)]);

 function prog(){const p=$('#esProg');if(p)p.textContent=loaded<nAtl+1?`Gathering the plants\u2026 ${Math.round(loaded/(nAtl+1)*100)}%`:'Ready'}

 /* ---------- canvas ---------- */
 function makeBG(){const b=document.createElement('canvas');b.width=cv.width;b.height=cv.height;const x=b.getContext('2d');x.scale(DPR,DPR);
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c0b13');g.addColorStop(.6,'#030308');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,W,H);
  const l=x.createRadialGradient(W*.5,-H*.1,10,W*.5,-H*.1,H*.95);l.addColorStop(0,'rgba(255,250,232,.30)');l.addColorStop(.35,'rgba(255,240,215,.08)');l.addColorStop(1,'rgba(255,240,215,0)');x.fillStyle=l;x.fillRect(0,0,W,H);
  const n=Math.round(W*H/900);for(let i=0;i<n;i++){const r=.4+rnd(i,3)*1.1;x.globalAlpha=.25+rnd(i,4)*.6;x.fillStyle=rnd(i,5)>.85?'#ffe9c8':'#e8eeff';x.fillRect(rnd(i,1)*W,rnd(i,2)*H,r,r)}
  x.globalAlpha=1;return b}
 function resize(){W=innerWidth;H=innerHeight;DPR=Math.min(window.devicePixelRatio||1,LV[q].dpr);cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);LY.width=cv.width;LY.height=cv.height;BG=makeBG()}
 /* the planet: a ring of paper soil and roots round an open, glowing core, drawn once */
 function makeDisc(){const N=1024,d=document.createElement('canvas');d.width=d.height=N;const x=d.getContext('2d'),h=N/2;
  const L=[['#3b2f24',1],['#4a3a2a',.95],['#5a4630',.87],['#3b2f24',.77],['#2c2520',.69]];
  x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=10;x.shadowOffsetY=4;
  for(const [col,r] of L){x.fillStyle=col;x.beginPath();for(let i=0;i<=120;i++){const a=i/120*TAU,rr=h*r*(1-.01*Math.sin(a*7+r*9)-.008*Math.sin(a*13+r*4));i?x.lineTo(h+Math.cos(a)*rr,h+Math.sin(a)*rr):x.moveTo(h+Math.cos(a)*rr,h+Math.sin(a)*rr)}x.closePath();x.fill()}
  x.shadowColor='transparent';
  x.strokeStyle='rgba(130,100,66,.6)';x.lineCap='round';
  for(let i=0;i<80;i++){const a=i/80*TAU+rnd(i,5)*.05;let r=h*.9,px=h+Math.cos(a)*r,py=h+Math.sin(a)*r;x.lineWidth=1.5+rnd(i,6)*3;x.beginPath();x.moveTo(px,py);const len=h*(.2+rnd(i,7)*.28);let aa=a;for(let k=0;k<6;k++){aa+=(rnd(i*9+k,8)-.5)*.35;r-=len/6;px=h+Math.cos(aa)*r;py=h+Math.sin(aa)*r;x.lineTo(px,py)}x.stroke()}
  for(let i=0;i<140;i++){const a=rnd(i,11)*TAU,r=h*(.66+rnd(i,12)*.28);x.fillStyle=['#6a5440','#7a6248','#3f3329','#8a7a5a'][i%4];x.beginPath();x.ellipse(h+Math.cos(a)*r,h+Math.sin(a)*r,3+rnd(i,13)*5,2+rnd(i,14)*3,a,0,TAU);x.fill()}
  x.globalCompositeOperation='destination-out';x.beginPath();for(let i=0;i<=160;i++){const a=i/160*TAU,rr=h*RING_IN*(1+.03*Math.sin(a*9)+.02*Math.sin(a*23));i?x.lineTo(h+Math.cos(a)*rr,h+Math.sin(a)*rr):x.moveTo(h+Math.cos(a)*rr,h+Math.sin(a)*rr)}x.closePath();x.fill();
  x.globalCompositeOperation='source-over';
  const e=x.createRadialGradient(h,h,h*RING_IN*.98,h,h,h*(RING_IN+.08));e.addColorStop(0,'rgba(255,250,235,.55)');e.addColorStop(1,'rgba(255,250,235,0)');x.globalCompositeOperation='source-atop';x.fillStyle=e;x.fillRect(0,0,N,N);x.globalCompositeOperation='source-over';
  return d}
 /* ---------- banners, one per garden ---------- */
 const BPX=3;
 function makeBanners(){for(const b of BAN){if(BIMG[b.g])continue;const w=96,hh=96,cvb=document.createElement('canvas');cvb.width=w*BPX;cvb.height=hh*BPX;const x=cvb.getContext('2d');x.scale(BPX,BPX);
   const col=GCOL[b.g];x.fillStyle='#7a5a3a';x.fillRect(46,8,4,88);x.beginPath();x.arc(48,8,4,0,TAU);x.fillStyle='#d9b45a';x.fill();
   x.shadowColor='rgba(40,25,10,.45)';x.shadowOffsetX=1.5;x.shadowOffsetY=2.5;
   x.fillStyle=col;x.beginPath();x.moveTo(6,14);x.lineTo(90,14);x.lineTo(90,58);x.lineTo(48,68);x.lineTo(6,58);x.closePath();x.fill();x.shadowColor='transparent';
   x.fillStyle='rgba(255,255,255,.16)';x.fillRect(6,14,84,5);
   const dark=b.g===18||b.g===0;x.fillStyle=dark?'#2d2a22':'#fff8ea';x.textAlign='center';x.textBaseline='middle';
   x.font='700 15px Fredoka,system-ui,sans-serif';x.fillText('Garden '+b.g,48,30);
   let nm=GNAME[b.g];x.font='600 9px Fredoka,system-ui,sans-serif';if(x.measureText(nm).width>80)x.font='600 7.5px Fredoka,system-ui,sans-serif';x.fillText(nm,48,46);
   BIMG[b.g]=cvb}}

 /* ---------- camera ---------- */
 function view(){const e=ease(Math.min(1,cam.z*1.9)),sFar=Math.min(W,H)*.45/(RC+110),sNear=1.3;
  const sc=Math.exp(Math.log(sFar)*(1-cam.z)+Math.log(sNear)*cam.z);
  return{sc,fy:-RC*e,ax:W/2,ay:H*(.5+.2*e),e}}

 /* slow frames step the picture quality down one level (fewer husks, fewer pixels) */
 let ema=16,slow=0;
 function adapt(dt){if(!started)return;ema+=(dt*1000-ema)*.05;if(ema>34&&q>0){if(++slow>90){slow=0;q--;ema=16;resize();EL.sl=LV[q].sl;if(q<=1&&!EL.lo)reloadStrips()}}else slow=0}
 function reloadStrips(){/* the smaller scenery pictures for the lower levels (the big ones are released) */
  EL.lo=1;for(let w=1;w<=20;w++){STRIP[w].src='';STRIP[w]=IMG(`${base}wl${w}.webp`)}}

 /* ---------- frame ---------- */
 function frame(now){if(dead)return;raf=requestAnimationFrame(frame);
  const dt=Math.min(.05,(now-last)/1000);last=now;adapt(dt);T+=started?dt:dt*.4;
  if(started&&cam.auto)cam.tz=Math.min(.8,cam.tz+dt*.08);
  cam.z+=(cam.tz-cam.z)*Math.min(1,dt*2.4);
  cam.rot+=cam.v*dt;cam.v*=Math.pow(.05,dt);
  const V=view(),sc=V.sc,cx=V.ax,cy=V.ay-V.fy*sc;
  c.setTransform(1,0,0,1,0,0);c.drawImage(BG,0,0);
  c.setTransform(DPR,0,0,DPR,0,0);
  for(const t of TW){c.globalAlpha=.25+.5*Math.abs(Math.sin(T*.7+t[3]));c.fillStyle='#fff';c.fillRect(t[0]*W,t[1]*H,t[2],t[2])}c.globalAlpha=1;
  const rr=RC*sc;
  /* dead Ketapang husks drifting round the planet, as in the ascension menu */
  const nh=Math.min(HUSK.length,LV[q].husks),h0=HUSK.length-nh;
  for(let i=h0;i<HUSK.length;i++){const h=HUSK[i],H2=HK[h.k];if(!H2)continue;const im=h.lit?H2.lit:H2.dark;if(!ok(im))continue;const a=h.a+T*h.v+cam.rot*h.par,dist=RC*h.r*sc;
   const x=cx+Math.sin(a)*dist,y=cy-Math.cos(a)*dist,hh=h.h*sc;if(x<-hh||x>W+hh||y<-hh*1.2||y>H+hh)continue;if(hh<1.5)continue;
   const m=H2.m,k2=hh/m.h,ro=h.rt+T*h.sp;c.globalAlpha=h.al;c.setTransform(DPR*k2*Math.cos(ro),DPR*k2*Math.sin(ro),-DPR*k2*Math.sin(ro),DPR*k2*Math.cos(ro),x*DPR,y*DPR);c.drawImage(im,-m.ox,-m.oy)}
  c.globalAlpha=1;c.setTransform(DPR,0,0,DPR,0,0);
  /* glow round the planet */
  const gw=Math.max(24,170*sc);const gl=c.createRadialGradient(cx,cy,rr*.98,cx,cy,rr+gw);gl.addColorStop(0,'rgba(240,248,255,.22)');gl.addColorStop(1,'rgba(240,248,255,0)');c.fillStyle=gl;c.beginPath();c.arc(cx,cy,rr+gw,0,TAU);c.fill();
  /* the open core: deep space lit by the giant Apotheotic Ketapang */
  const ri=rr*RING_IN;if(cx+ri>0&&cx-ri<W&&cy+ri>0&&cy-ri<H){
   const cg=c.createRadialGradient(cx,cy,0,cx,cy,ri*1.02);cg.addColorStop(0,'#2a2a30');cg.addColorStop(.6,'#121218');cg.addColorStop(1,'#07070b');c.fillStyle=cg;c.beginPath();c.arc(cx,cy,ri*1.02,0,TAU);c.fill();
   const M=M3.core;if(M&&ok(CORE)){const th=ri*1.75,k3=th/M.h,bob=Math.sin(T*.9)*ri*.02,ty=cy+th*.5-th*.06+bob-(M.h-M.oy)*k3;
    {const gr=c.createRadialGradient(cx,cy-th*.05,0,cx,cy-th*.05,ri);gr.addColorStop(0,`rgba(255,253,245,${.5+.08*Math.sin(T*1.3)})`);gr.addColorStop(.45,'rgba(255,250,235,.16)');gr.addColorStop(1,'rgba(255,250,235,0)');c.fillStyle=gr;c.beginPath();c.arc(cx,cy,ri,0,TAU);c.fill()}
    c.drawImage(CORE,cx-M.ox*k3,ty-M.oy*k3,M.w*k3,M.h*k3)}}
  /* the soil ring */
  c.save();c.translate(cx,cy);c.rotate(cam.rot);c.drawImage(DISC,-rr,-rr,rr*2,rr*2);c.restore();
  c.lineWidth=Math.max(1.5,8*sc);c.strokeStyle='#5c9a45';c.beginPath();c.arc(cx,cy,rr-4*sc,0,TAU);c.stroke();
  /* each garden's own world bent round its stretch of the rim: scenery, ground and a little sky (drawn on a layer, then faded at the top and bottom) */
  {const off0=T*SPEED;const sl=Math.max(30,12/sc)*(EL.sl||1),KV=.7,FADE=60;let any=0;const L=LY.getContext('2d');L.setTransform(1,0,0,1,0,0);L.clearRect(0,0,LY.width,LY.height);
   const CG=typeof L.createConicGradient==='function',FS=Math.max(3,2.5/sc);
   const ov0=Math.max(3.5,5/(sc*DPR)); /* neighbouring slices overlap by several pixels, so the edges never leave a faint line */
   for(const g of SEG){const im=STRIP[g.g];if(!ok(im))continue;const Q=im.naturalWidth/1500;
    for(let a0=g.s0;a0<g.e;){const edge=!CG&&Math.min(a0-g.s0,g.e-a0)<FADE,step=edge?Math.min(sl,FS):sl,slw=Math.min(step,g.e-a0),mid=a0+slw/2,th=((mid+off0)%C+C)%C/RC+cam.rot,sn=Math.sin(th),cs=Math.cos(th),x=cx+sn*rr,y=cy-cs*rr,mg2=300*sc+40;
     const a1=a0,ov=edge?Math.min(ov0,slw*.4):ov0;a0+=slw;
     if(x<-mg2||x>W+mg2||y<-mg2||y>H+mg2)continue;
     const fe=CG?1:Math.min(1,(mid-g.s0)/FADE,(g.e-mid)/FADE);if(fe<=0)continue;
     const su=(((a1-g.s0)/KV)%1150+1150)%1150+320;const sx=(su-ov/KV)*Q,sw=(slw+2*ov)/KV*Q;
     L.globalAlpha=Math.max(.05,fe);L.setTransform(DPR*sc*cs,DPR*sc*sn,-DPR*sc*sn,DPR*sc*cs,x*DPR,y*DPR);
     L.drawImage(im,sx,0,sw,300*Q,-slw/2-ov,-232*KV,slw+2*ov,300*KV);any=1}}
   if(any){L.globalAlpha=1;L.setTransform(DPR,0,0,DPR,0,0);
    if(CG){/* one smooth fade round the rim: each garden fades in and out over 60 units, painted by a single angled gradient (no slices, no stripes) */
     const th0=((off0%C)+C)%C/RC+cam.rot,gr=L.createConicGradient(th0-Math.PI/2,cx,cy);let last=0;
     const stop=(p,a)=>{const t=Math.min(1,Math.max(last,p/C));last=t;gr.addColorStop(t,'rgba(0,0,0,'+a+')')};
     for(const g of SEG){stop(g.s0,0);stop(g.s0+FADE,1);stop(g.e-FADE,1);stop(g.e,0)}
     L.globalCompositeOperation='destination-in';L.fillStyle=gr;L.fillRect(0,0,W,H);L.globalCompositeOperation='source-over'}
    const r0=Math.max(0,rr-50*sc),r1=rr+170*sc;
    const m=L.createRadialGradient(cx,cy,r0,cx,cy,r1),f=v=>Math.min(1,Math.max(0,(v-r0)/(r1-r0)));
    m.addColorStop(0,'rgba(0,0,0,0)');m.addColorStop(f(rr-36*sc),'rgba(0,0,0,1)');m.addColorStop(f(rr+45*sc),'rgba(0,0,0,1)');m.addColorStop(f(rr+110*sc),'rgba(0,0,0,.45)');m.addColorStop(1,'rgba(0,0,0,0)');
    L.globalCompositeOperation='destination-in';L.fillStyle=m;L.fillRect(0,0,W,H);L.globalCompositeOperation='source-over';
    c.setTransform(1,0,0,1,0,0);c.drawImage(LY,0,0);c.setTransform(DPR,0,0,DPR,0,0)}}
  /* plants and banners */
  const off=T*SPEED,k=DPR*sc,mg=140*sc+20;
  if(loaded>=nAtl+1){for(const u of UN){const th=((u.s+off)%C)/RC+cam.rot;const sn=Math.sin(th),cs=Math.cos(th);const x=cx+sn*rr,y=cy-cs*rr;
    if(x<-mg||x>W+mg||y<-mg||y>H+mg)continue;
    const f=u.fr[(Math.floor((T*.8+u.ph)/STEP)%FR+FR)%FR],im=ATL[f[0]];
    c.setTransform(k*cs,k*sn,-k*sn,k*cs,x*DPR,y*DPR);
    c.drawImage(im,f[1],f[2],u.cw,u.ch,u.ox,u.oy,u.ws,u.hs)}}
  for(const b of BAN){const img=BIMG[b.g];if(!img)continue;const th=((b.s+off)%C)/RC+cam.rot;const sn=Math.sin(th),cs=Math.cos(th);const x=cx+sn*rr,y=cy-cs*rr;
   if(x<-mg||x>W+mg||y<-mg||y>H+mg)continue;const a=th+Math.sin(T*2.2+b.g)*.05;const ka=k*.62;
   c.setTransform(ka*Math.cos(a),ka*Math.sin(a),-ka*Math.sin(a),ka*Math.cos(a),x*DPR,y*DPR);c.drawImage(img,-48,-96,96,96)}
  /* motes drifting up through the light */
  c.setTransform(DPR,0,0,DPR,0,0);c.fillStyle='#fff6e0';
  const nm=q<=0?10:MOTES.length;for(let i=0;i<nm;i++){const m=MOTES[i];const yy=((m[1]-T*.012*(1+m[3]))%1+1)%1;c.globalAlpha=.08+.12*Math.abs(Math.sin(T*.7+m[3]*20));c.fillRect(m[0]*W,yy*H,m[2],m[2])}
  c.globalAlpha=1}

 /* ---------- touch: drag along the circle, pinch to zoom ---------- */
 const ptr=new Map();let p0=0,z0=0,lx=0,lt=0,lastTap=0;
 const zc=v=>Math.max(0,Math.min(1,v));
 const touched=()=>{cam.auto=0};
 on(cv,'pointerdown',e=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});touched();cam.v=0;lx=e.clientX;lt=performance.now();
  if(ptr.size===2){const [a,b]=[...ptr.values()];p0=Math.hypot(a.x-b.x,a.y-b.y);z0=cam.tz}
  else if(ptr.size===1){if(performance.now()-lastTap<300){cam.tz=cam.tz>.4?0:.7;lastTap=0}else lastTap=performance.now()}});
 on(cv,'pointermove',e=>{if(!ptr.has(e.pointerId))return;ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(ptr.size>=2){const [a,b]=[...ptr.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);if(p0>0){cam.tz=zc(z0+Math.log(d/p0)*.42);cam.z=cam.tz}return}
  const V=view(),dx=e.clientX-lx,now=performance.now(),dtt=Math.max(8,now-lt);lx=e.clientX;lt=now;
  const da=dx/(RC*V.sc)*(V.e>.5?1:.9);cam.rot+=da;cam.v=da/(dtt/1000)*.8});
 const up=e=>{ptr.delete(e.pointerId);if(ptr.size<2)p0=0;if(ptr.size===1)lx=[...ptr.values()][0].x};
 on(cv,'pointerup',up);on(cv,'pointercancel',up);
 on(cv,'wheel',e=>{e.preventDefault();touched();cam.tz=zc(cam.tz-e.deltaY*.0012)},{passive:false});
 on(document,'gesturestart',e=>e.preventDefault());
 on(document,'touchmove',e=>{if(e.target===cv)e.preventDefault()},{passive:false});
 on(window,'resize',()=>{resize();DISC=DISC||makeDisc()});
 $('#esZi').onclick=()=>{touched();cam.tz=zc(cam.tz+.15)};
 $('#esZo').onclick=()=>{touched();cam.tz=zc(cam.tz-.15)};
 $('#esMus').onclick=()=>{musOn=!musOn;$('#esMus').setAttribute('aria-pressed',String(musOn));if(musOn)play();else au.pause()};
 on(document,'visibilitychange',()=>{if(document.hidden)au.pause();else if(started)play()});
 on(document,'keydown',e=>{if(e.key==='Escape'&&$('#esX').classList.contains('on'))exit()});

 /* ---------- start and stop ---------- */
 function begin(){if(started||dead)return;started=true;play();$('#esLoad').classList.add('out');
  later(()=>{const l=$('#esLoad');if(l)l.style.display='none'},1700);
  later(()=>{const h=$('#esHint');if(h)h.classList.add('on')},2500);later(()=>{const h=$('#esHint');if(h)h.classList.remove('on')},10000);
  later(()=>{const t=$('#esThanks');if(t)t.classList.add('on')},6000);later(()=>{const t=$('#esDm');if(t)t.classList.add('on')},9000);later(()=>{const t=$('#esCtl');if(t)t.classList.add('on')},3000);
  later(()=>{const x=$('#esX');if(x)x.classList.add('on')},o.xAfter==null?10000:o.xAfter)}
 let exiting=false;
 /* one portrait picture of the whole planet (1080x1920) drawn offscreen-sized in the live canvas just before it is freed, for the clear card */
 function snap(){try{cancelAnimationFrame(raf);W=540;H=960;DPR=2;cv.width=1080;cv.height=1920;LY.width=1080;LY.height=1920;BG=makeBG();cam.z=0;cam.tz=0;cam.v=0;cam.auto=0;last=performance.now();frame(last+16);cancelAnimationFrame(raf);return cv.toDataURL('image/jpeg',.9)}catch(e){return null}}
 function exit(){if(exiting)return;exiting=true;let sn=null;if(started)sn=snap();close();if(o.onExit)o.onExit(sn)}
 $('#esX').onclick=exit;$('#esDmA').onclick=e=>{e.preventDefault();if(o.openLink)o.openLink('https://t.me/tcatappa');else window.open('https://t.me/tcatappa','_blank')};
 function close(){if(dead)return;dead=true;cancelAnimationFrame(raf);timers.forEach(clearTimeout);
  for(const [t,ev,f,op] of ls)t.removeEventListener(ev,f,op);ls.length=0;
  try{au.pause();au.removeAttribute('src');au.load()}catch(_){}
  for(const im of ims){try{im.onload=null;im.src=''}catch(_){}}ims.length=0;ATL=[];HK=[];STRIP={};CORE=null;UN=[];
  for(const k in BIMG)delete BIMG[k];
  for(const cc of [cv,LY]){cc.width=cc.height=0}BG=null;DISC=null;HUSK=[];
  el.remove();st.remove();try{delete window.RB_UNITS;delete window.RB_ATLASES;delete window.RB_META3}catch(_){}
  live=null}
 const seek=g=>{const b=BAN.find(x=>x.g===g);if(b){started&&(cam.auto=0);cam.rot=-(((b.s+T*SPEED+120)%C)/RC)}};
 const handle={seek,close,get started(){return started},cam,exit,get loaded(){return loaded},get level(){return q},get count(){return UN.length}};
 live=handle;

 (async()=>{
  try{
   await loadScript(base+'units.js');await loadScript(base+'meta3.js');if(dead)return;
   UN=window.RB_UNITS||[];M3=window.RB_META3||{};nAtl=window.RB_ATLASES||0;
   EL.sl=LV[q].sl;EL.lo=LV[q].lo;layout();resize();DISC=makeDisc();
   for(let i=0;i<nAtl;i++){const im=new Image();im.decoding='async';ims.push(im);im.onload=()=>{loaded++;prog();if(loaded>=nAtl+1)begin()};im.onerror=()=>{if(!dead&&o.onFail)o.onFail()};im.src=`${base}atlas${i}.webp`;ATL.push(im)}
   CORE=new Image();CORE.decoding='async';ims.push(CORE);CORE.onload=()=>{loaded++;prog();if(loaded>=nAtl+1)begin()};CORE.src=base+'core.webp';
   HK=(M3.husks||[]).map((m,i)=>({m,lit:IMG(`${base}husk${i}.webp`),dark:IMG(`${base}huskd${i}.webp`)}));
   for(let w=1;w<=20;w++)STRIP[w]=IMG(`${base}${EL.lo?'wl':'w'}${w}.webp`);
   (document.fonts&&document.fonts.load?Promise.all([document.fonts.load('700 15px Fredoka'),document.fonts.load('600 9px Fredoka')]).catch(()=>{}):Promise.resolve()).then(()=>{if(!dead){for(const k in BIMG)delete BIMG[k];makeBanners()}});
   makeBanners();prog();last=performance.now();raf=requestAnimationFrame(frame);
  }catch(err){console.log('end scene failed',err);if(!dead){close();if(o.onFail)o.onFail()}}
 })();
 return handle}
window.RBEndScene={open,get live(){return live}};
})();
