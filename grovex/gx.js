/* Grove X: realistic drawing layer for the Grove. Loaded only when Grove X is opened.
   Talks to the game through ONE object, `host`, given to GROVEX(host):
     host.base            URL prefix of the sheets folder (ending in /)
     host.dirty()         asks the Grove to repaint its cached layer
     host.cult(canvas,id) / host.morph(canvas,id)  recolour a canvas for a cultivar / colour morph (optional)
   and returns the API the game calls:
     api.plant(key,u,bb,drawKey,cultivar) -> function(c,X,Y) that draws the plant, or null to use the current art
     api.crit(a,v,s)      -> function(c) that draws the visitor at the origin facing right, or null
     api.close()          frees every sheet
   See LIFT-OUT.md. */
(function(root){
'use strict';
root.GROVEX=function(host){
 const MAXLOAD=3,sheets=new Map(),tint=new Map(); // tint: recoloured copies for cultivars and morphs (small, capped) // gid -> {st:'load'|'ok'|'bad', d, imgs, use}
 let idx=null,idxP=null,tick=0,dead=false;const bgs=new Map();let bgm=null,bgmP=null;
 const SV='5'; // bump when sheets change, so cached sheets are not reused
 const url=f=>host.base+f+'?v='+(host.v||'')+'.'+SV;
 const ready=()=>{if(idx)return true;if(!idxP)idxP=fetch(url('index.json'),{cache:'no-cache'}).then(r=>r.json()).then(j=>{idx=j;host.dirty();setTimeout(preload,0)}).catch(()=>{idx={plants:{},groups:[]}});return false};
 /* Full sheets (11-22 MB decoded each) are kept few and never dropped while on screen. Every sheet also leaves a
    half-size copy behind (about a quarter of the memory), so a habitat that is not on screen, or that loses its full sheet,
    still draws painted instead of falling back to the paper art. */
 const halves=new Map(),LIVE=600;let now=0;
 const stamp=()=>now=performance.now();
 function evict(){stamp();for(;;){const ok=[...sheets].filter(([k,s])=>s.st==='ok');if(ok.length<=MAXLOAD)return;const old=ok.filter(([k,s])=>now-s.t>LIVE);if(!old.length)return;old.sort((a,b)=>a[1].t-b[1].t);const [k,s]=old[0];s.imgs.forEach(i=>i.close&&i.close());sheets.delete(k)}}
 function load(gid,want){let s=sheets.get(gid);if(s)return s.p;
  s={st:'load',t:stamp(),want};sheets.set(gid,s);
  s.p=(async()=>{try{const d=await (await fetch(url(gid+'.json'))).json();const imgs=[];
    for(let i=0;i<d.pages.length;i++){const bl=await (await fetch(url(gid+i+'.webp'))).blob();imgs.push(await createImageBitmap(bl))}
    if(dead){imgs.forEach(i=>i.close&&i.close());return}
    s.d=d;s.imgs=imgs;
    s.st='ok';s.t=stamp();evict();host.dirty()}catch(e){s.st='bad';s.err=1}})();
  return s.p}
 /* the half-size file ships next to the full one (about a quarter of the memory, small download) */
 /* half-size files download two at a time, the habitat nearest the camera first */
 const hl=new Map(),waitH=new Map();let runH=0;
 const pendH=()=>runH+waitH.size;
 function nearest(){const cx=host.cam?host.cam():0,best={};if(host.keys)for(const [k,x] of host.keys()){const g=idx&&idx.plants[k];if(g&&waitH.has(g)){const d=Math.abs(x-cx);if(!(g in best)||d<best[g])best[g]=d}}
  let pick=null,pd=1e18;for(const g of waitH.keys()){const d=g in best?best[g]:1e17;if(d<pd){pd=d;pick=g}}return pick}
 function pump(){while(runH<2&&waitH.size&&!dead){const g=nearest(),res=waitH.get(g);waitH.delete(g);runH++;
   (async()=>{try{const d=await (await fetch(url(g+'.json'))).json();const hs=[];
     for(let i=0;i<d.pages.length;i++){const bl=await (await fetch(url(g+'h'+i+'.webp'))).blob();hs.push(await createImageBitmap(bl))}
     if(dead){hs.forEach(i=>i.close&&i.close());return}
     halves.set(g,{d,imgs:hs});host.dirty()}catch(e){halves.set(g,{bad:1})}
    runH--;res();pump()})()}}
 function loadHalf(gid,hold){let p=hl.get(gid);if(p)return p;p=new Promise(r=>{waitH.set(gid,r)});hl.set(gid,p);if(!hold)pump();return p}
 /* the sheet to draw from: the full one when it is loaded, else the half-size copy; null only before the first load */
 function get(gid){stamp();if(sheets.size>MAXLOAD)evict();const s=sheets.get(gid);
  if(s&&s.st==='ok'){s.t=now;return{d:s.d,imgs:s.imgs,k:1}}
  let h=halves.get(gid);if(h&&h.bad){h=null;if(!s)load(gid,true);return null}
  if(!h){loadHalf(gid);return null}
  if(!s){const live=[...sheets.values()].filter(x=>x.st!=='bad');if(live.length<MAXLOAD||live.some(x=>now-x.t>LIVE))load(gid,true)}
  return{d:h.d,imgs:h.imgs,k:h.imgs[0].width/2048}}
 /* background: make the half-size copy of every habitat the Grove uses, one at a time, so scrolling never meets paper */
 let pre=false;
 function preload(){if(pre||!idx||!host.keys)return;pre=true;for(const [k] of host.keys()){const g=idx.plants[k];if(g)loadHalf(g,true)}pump();host.dirty()}
 /* habitat features (pond, log, ...): one small WebP each, drawn at the paper art's size */
 const fe=new Map();let fidx=null,fidxP=null,fbad=false;
 const fready=()=>{if(fidx)return true;if(fbad)return false;if(!fidxP)fidxP=fetch(url('feat/feat.json')).then(r=>r.json()).then(j=>{fidx=j;host.dirty()}).catch(()=>{fbad=true});return false};
 function fload(k){let e=fe.get(k);if(e){if(e.st==='ok')e.t=now;return e.st==='ok'?e:null}e={st:'load'};fe.set(k,e);
  (async()=>{try{const bl=await (await fetch(url('feat/'+k+'.webp'))).blob();const im=await createImageBitmap(bl);if(dead){im.close&&im.close();return}e.im=im;e.m=fidx[k];e.st='ok';e.t=performance.now();host.dirty()}catch(x){e.st='bad'}})();return null}
 let mistC=null;
 /* ground decals (puddles, leaf piles, mist, ...): one small atlas */
 let dd=null,dim=null,dP=null,dbad=false;
 const dready=()=>{if(dim)return true;if(dbad)return false;if(!dP)dP=Promise.all([fetch(url('deco.json')).then(r=>r.json()),fetch(url('deco.webp')).then(r=>r.blob()).then(createImageBitmap)]).then(([j,im])=>{if(dead){im.close&&im.close();return}dd=j;dim=im;host.dirty()}).catch(()=>{dbad=true});return false};
 /* secret sprites: one small atlas per secret (frames in a row), loaded only when that secret is drawn */
 const ROAM={gaia:1,driftbloom:1,trex:1,tidewalker:1};
 const sec=new Map();let sidx=null,sidxP=null,sbad=false;
 const sready=()=>{if(sidx)return true;if(sbad)return false;if(!sidxP)sidxP=fetch(url('sec/sec.json')).then(r=>r.json()).then(j=>{sidx=j;if(host.keys)for(const [k] of host.keys())sget(k);host.dirty()}).catch(()=>{sbad=true});return false};
 function sload(k){let e=sec.get(k);if(e){if(e.st==='ok')e.t=now;return e.st==='ok'?e:null}if(!pre||pendH()>0)return null;e={st:'load'};sec.set(k,e);
  (async()=>{try{const bl=await (await fetch(url('sec/'+k+'.webp'))).blob();let im=await createImageBitmap(bl);if(dead){im.close&&im.close();return}
   if(!ROAM[k]&&!(sidx[k]&&sidx[k].oy!=null)){const cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;const q=cv.getContext('2d');q.drawImage(im,0,0);im.close&&im.close();const fh=Math.max(4,Math.round(cv.height*.05)),gr=q.createLinearGradient(0,cv.height-fh,0,cv.height);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.9)');q.globalCompositeOperation='destination-out';q.fillStyle=gr;q.fillRect(0,cv.height-fh,cv.width,fh);im=cv} // soft bottom edge: no clean oval outline under planted secrets
   e.im=im;e.m=sidx[k];e.st='ok';e.t=performance.now();host.dirty()}catch(x){e.st='bad'}})();return null}
 /* returns the secret's sprite entry when it exists and is loaded; null means use the paper art */
 /* painted sprites and features that have not been drawn for 5 s are released once they pass a small budget; they reload when drawn again */
 let lastTrim=0;
 function trim(map,bud,ttl){let tot=0;const L=[];map.forEach((e,k)=>{if(e.st==='ok'&&e.im){const b=e.im.width*e.im.height*4;tot+=b;L.push([k,e,b])}});if(tot<=bud)return;L.sort((a,b)=>(a[1].t||0)-(b[1].t||0));for(const [k,e,b] of L){if(tot<=bud)break;if(now-(e.t||0)<ttl)continue;e.im.close&&e.im.close();map.delete(k);tot-=b}}
 function sget(k){stamp();if(now-lastTrim>1000){lastTrim=now;trim(sec,3.5e6,5000);trim(fe,1.2e6,5000)}if(!sready()||!sidx[k])return null;return sload(k)}
 const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
 const mixc=(h,a)=>{const v=hx(h).map(x=>Math.max(0,Math.min(255,Math.round(a>0?x+(255-x)*a:x*(1+a)))));return 'rgb('+v.join(',')+')'};
 function blades(c,X,Y,w,f,col,k){const sand=!!col&&col!=='#4f4434',base=col||'#6aaa48',n=Math.min(70,Math.max(8,Math.round(w/7)));c.save();c.lineCap='round';
  for(let i=0;i<n;i++){let r=Math.sin((i+1)*12.9898+k.length*3.7)*43758.5453;r-=Math.floor(r);let r2=Math.sin((i+1)*78.233+k.length)*12345.6789;r2-=Math.floor(r2);let r3=Math.sin((i+1)*39.346)*9871.3;r3-=Math.floor(r3);
   const x=X+(r-.5)*w*.96,y=Y+(r2-.35)*5*f+1,L=(3.5+r3*7)*Math.max(1,f*1.1),lean=(r2-.5)*L*.9,sh=(r3-.5)*.5;
   c.strokeStyle=sand?mixc(base,sh):mixc(base,sh-.1);c.lineWidth=Math.max(1,(sand?1.4:1.1)*Math.max(1,f));c.beginPath();c.moveTo(x,y);
   if(sand){c.lineTo(x+lean*.4,y-L*.35)}else c.quadraticCurveTo(x+lean*.3,y-L*.6,x+lean,y-L);c.stroke()}
  c.restore()}
 function sdraw(e,fi,c,X,Y,f,lift,dir,sh,pl){const m=e.m,w=m.w*f,h=m.h*f;
  c.save();c.globalAlpha=(c.globalAlpha||1)*(pl?.42:.30)*(1-Math.min(.6,lift/(h*1.2)));const g=c.createRadialGradient(X,Y,0,X,Y,w*.46);g.addColorStop(0,'rgba(20,14,6,.9)');g.addColorStop(1,'rgba(20,14,6,0)');c.translate(0,0);c.fillStyle=g;c.save();c.translate(X,Y);c.scale(1,.2);c.translate(-X,-Y);c.beginPath();c.arc(X,Y,w*.46,0,6.3);c.fill();c.restore();c.restore();
  c.save();c.translate(X,Y-lift);if(dir<0)c.scale(-1,1);c.drawImage(e.im,fi*m.w,0,m.w,m.h,-w/2,-h,w,h);c.restore()}
 return{
  /* short blades of grass or sand grains over the front of a planted sprite's base, in the colour of the ground it stands on */
  /* (declared as a function expression below, used by secret()) */
  /* planted secret (and Neko-sugi): size matched to the paper drawing's box */
  secret(k,dk,u,bb,t){const e=sget(sidx&&sidx[dk]?dk:k);if(!e)return null;const m=e.m,H=-bb.y0*u,Wp=(bb.x1-bb.x0)*u;if(!(H>0))return null;
   let f=H/m.h;if(k==='catsugi')f=Math.max(f,.85*Wp/m.w);else if(m.w*f>Wp*1.2)f=Wp*1.2/m.w;
   if(m.oy!=null){f=H/(m.s||m.oy);return(c,X,Y)=>c.drawImage(e.im,0,0,m.w,m.h,X-m.ox*f,Y-m.oy*f,m.w*f,m.h*f)}
   if(m.k)f*=m.k;
   const fi=m.loop?Math.floor(t*8)%m.n:0;const sink=(m.mb?m.mb-1:0)*f; // the sprite's empty bottom edge sinks into the ground so it stands on it
   return(c,X,Y)=>{sdraw(e,fi,c,X,Y,f,Math.max(m.fl*m.h*f,0)-sink,1,0,1);blades(c,X,Y,m.w*f,f,host.gcol?host.gcol(X):null,k)}},
  /* roaming secret: frames follow the walk */
  res(k,a,ps,sc,bb){const e=sget(k);if(!e)return null;const m=e.m,H=-bb.y0*sc,Wp=(bb.x1-bb.x0)*sc;if(!(H>0))return null;
   let f=H/m.h;if(m.w*f>Wp*1.25)f=Wp*1.25/m.w;
   const moving=ps.w>0,fi=m.n>1?(m.loop?Math.floor(a.t*8)%m.n:(moving?Math.floor(a.t*8)%m.n:0)):0;
   const br=m.n>1&&!m.loop&&!moving?1+.012*Math.sin(a.t*1.6):1;
   return(c,X,Y)=>{const lift=m.fl*m.h*f*(1+.18*Math.sin(a.t*1.3));c.save();if(br!==1){c.translate(X,Y);c.scale(1,br);c.translate(-X,-Y)}sdraw(e,fi,c,X,Y,f,lift,a.dir<0?-1:1);c.restore()}},
  /* a feature drawn at the origin of the current transform (ground point), in game units; null = paper art */
  amb(kind,c,X,Y,s,ph,h2){
   if(kind==='ripple'){const r=(4+ph*16)*s,al=(1-ph);c.lineWidth=Math.max(1.4,s*1.5);c.strokeStyle='rgba(40,70,80,'+al*.22+')';c.beginPath();c.ellipse(X,Y+s*.6,r,r*.25,0,0,Math.PI*2);c.stroke();
    c.lineWidth=Math.max(1,s*1.1);c.strokeStyle='rgba(170,215,230,'+al*.5+')';c.beginPath();c.ellipse(X,Y,r,r*.25,0,0,Math.PI*2);c.stroke();
    c.lineWidth=Math.max(.8,s*.6);c.strokeStyle='rgba(255,255,255,'+al*.7+')';c.beginPath();c.ellipse(X,Y-s*.3,r*.97,r*.23,0,Math.PI*1.1,Math.PI*1.9);c.stroke();
    if(ph>.25){const r2=r*.55;c.lineWidth=Math.max(.8,s*.7);c.strokeStyle='rgba(200,235,245,'+al*.35+')';c.beginPath();c.ellipse(X,Y,r2,r2*.25,0,0,Math.PI*2);c.stroke()}return true}
   if(kind==='mist'){if(!mistC){mistC=document.createElement('canvas');mistC.width=160;mistC.height=40;const m=mistC.getContext('2d');for(const [x,y,rx,a] of [[50,22,46,.5],[95,18,52,.45],[75,24,60,.35],[125,22,32,.4],[30,20,28,.4]]){m.save();m.translate(x,y);m.scale(rx/14,1);const g=m.createRadialGradient(0,0,0,0,0,14);g.addColorStop(0,'rgba(238,244,250,'+a*.55+')');g.addColorStop(.6,'rgba(238,244,250,'+a*.22+')');g.addColorStop(1,'rgba(238,244,250,0)');m.fillStyle=g;m.beginPath();m.arc(0,0,14,0,Math.PI*2);m.fill();m.restore()}}
    c.drawImage(mistC,X-60*s,Y-14*s,120*s,30*s);return true}
   return false},
  deco(k,v,c,X,Y,z){if(!dready())return false;const L=dd.d[k];if(!L)return false;const q=L[v&1]||L[0],f=z/(dd.px*dd.k);c.drawImage(dim,q[0],q[1],q[2],q[3],X-q[4]*f,Y-q[5]*f,q[2]*f,q[3]*f);return true},
  feat(ty){if(!fready()||!fidx[ty])return null;const e=fload(ty);if(!e)return null;const m=e.m,pw=m.x1-m.x0,ph=m.bot-m.top;
   let f=pw/m.w;if(m.h*f>ph*1.25)f=ph*1.25/m.h;const cx=(m.x0+m.x1)/2,by=m.bot-2;
   return c=>{c.drawImage(e.im,cx-m.w*f/2,by-m.h*f,m.w*f,m.h*f)}},
  plant(k,u,bb,dk,cv){if(!ready())return null;const key=idx.plants[dk]?dk:k,gid=idx.plants[key];if(!gid)return null;const s=get(gid);if(!s)return null;if(host.stat)host.stat(s.k);const r=s.d.plants[key];if(!r)return null;
   const K=s.k,im=s.imgs[r.pg],H=-bb.y0*u;if(!(H>0))return null;const f=H/r.oy;let src=im,sx=r.x*K,sy=r.y*K,sw=r.w*K,sh=r.h*K;
   if(cv){const ck=key+'#'+cv+'#'+K;let t=tint.get(ck);if(!t){if(!host.cult)return null;const c2=document.createElement('canvas');c2.width=sw;c2.height=sh;c2.getContext('2d').drawImage(im,sx,sy,sw,sh,0,0,sw,sh);host.cult(c2,cv);t=c2;tint.set(ck,t);if(tint.size>40)tint.delete(tint.keys().next().value)}src=t;sx=0;sy=0}
   return(c,X,Y)=>{c.drawImage(src,sx,sy,sw,sh,X-r.ox*f,Y-r.oy*f,r.w*f,r.h*f)}},
  crit(a,v,s){if(!ready())return null;if(!idx.groups.includes(v.g))return null;const s0=get(v.g);if(!s0)return null;const K=s0.k;const e=s0.d.crits[v.id];if(!e)return null;
   const P=e.poses,has=p=>P[p]&&P[p].length;let pose,loop=true;
   if(a.mv==='w'&&has('swim'))pose='swim';
   else if((a.mv==='f'||a.mv==='a')&&a.mov&&has('fly'))pose='fly';
   else if((a.mv==='f'||a.mv==='a')&&!a.mov)pose=has('perch')?'perch':has('hang')?'hang':has('still')?'still':has('fly')?'fly':'walk';
   else if(a.mov)pose=has('walk')?'walk':has('fly')?'fly':Object.keys(P)[0];
   else{pose=has('still')?'still':has('walk')?'walk':Object.keys(P)[0];loop=false}
   if(!has(pose))pose=Object.keys(P)[0];const fr=P[pose],n=fr.length;
   const i=(n>1&&(loop||pose==='fly'||pose==='swim'))?Math.floor(a.t*(pose==='fly'?10:pose==='swim'?5:6))%n:0,r=fr[i],im=s0.imgs[r.pg],k=1.82*v.sz*s/e.Wt;
   if(v.morph){const mk=v.id+'|'+pose+'|'+i+'|'+v.morph+'|'+K;let t=tint.get(mk);if(!t){if(!host.morph)return null;const c2=document.createElement('canvas');c2.width=r.w*K;c2.height=r.h*K;c2.getContext('2d').drawImage(im,r.x*K,r.y*K,r.w*K,r.h*K,0,0,r.w*K,r.h*K);host.morph(c2,v.morph);t=c2;tint.set(mk,t);if(tint.size>40)tint.delete(tint.keys().next().value)}
    return c=>{c.drawImage(t,0,0,r.w*K,r.h*K,-r.ox*k,-r.oy*k,r.w*k,r.h*k)}}
   return c=>{c.drawImage(im,r.x*K,r.y*K,r.w*K,r.h*K,-r.ox*k,-r.oy*k,r.w*k,r.h*k)}},
  /* painted background (sky + far + near layers, 3 small WebPs per world, only the world in use is kept). Returns false until loaded, so the caller draws the paper background. */
  bg(w,c,cam,sc,cw,ch,oy){if(!bgm){if(!bgmP)bgmP=fetch(url('bg/bg.json')).then(r=>r.json()).then(j=>{bgm=j;host.dirty()}).catch(()=>{bgm={}});return false}
   const m=bgm[w];if(!m)return false;let e=bgs.get(w);
   if(!e){bgs.forEach((o,k)=>{if(o.ims)o.ims.forEach(i=>i.close&&i.close());bgs.delete(k)});e={st:'load'};bgs.set(w,e);
    (async()=>{try{const ims=[];for(const n of['sky','far','near','ground']){const bl=await (await fetch(url('bg/'+w+'-'+n+'.webp'))).blob();ims.push(await createImageBitmap(bl))}if(dead||bgs.get(w)!==e){ims.forEach(i=>i.close&&i.close());return}e.ims=ims;e.m=m;e.st='ok';host.dirty()}catch(x){e.st='bad'}})()}
   if(e.st!=='ok')return false;
   /* layers are drawn 40 units higher than they were painted, so the near ground (painted separately) meets the skyline */
   const vw=cw/sc,[sk,fa,ne]=e.ims,U=1.6,top=oy-(40+(host.drop||0))*sc,kx=sk.width/1500,y0=top-270*sc,y1=top+250*sc;
   /* smooth sky gradient drawn in code (no banding blocks); the image only carries clouds, stars, aurora and sun */
   const gr=c.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,m.top);gr.addColorStop(270/520,m.sky[0][1]);m.sky.forEach(([p,col])=>gr.addColorStop((270+p*250)/520,col));
   c.fillStyle=gr;c.fillRect(0,0,cw,Math.max(0,Math.min(ch,y1+2)));
   if(m.stars&&y0>0){c.fillStyle='rgba(255,255,240,.7)';for(let i=0;i<m.stars/3;i++){const hx=Math.sin(i*12.9898)*43758.5453,hy=Math.sin(i*78.233)*12345.6789,px=(hx-Math.floor(hx))*cw,py=(hy-Math.floor(hy))*y0,r=.5+(hx*7-Math.floor(hx*7))*1.1;c.globalAlpha=.25+(hy*3-Math.floor(hy*3))*.7;c.beginPath();c.arc(px,py,r,0,6.3);c.fill()}c.globalAlpha=1}
   c.drawImage(sk,cam*.05*kx,0,vw*kx,sk.height,0,y0,cw,520*sc);
   c.drawImage(fa,cam*.25*U,0,vw*U,fa.height,0,top,cw,fa.height/U*sc);
   c.drawImage(ne,cam*.45*U,0,vw*U,ne.height,0,top,cw,ne.height/U*sc);
   const bt=top+250*sc;if(bt<ch){c.fillStyle=m.bot;c.fillRect(0,bt-1,cw,ch-bt+1)}
   /* the lifted background leaves a gap above the meadow: carry the painted grass up into it, smaller and paler with distance, fading out at the top */
   const gi=e.ims[3],Y0=oy+206*sc,yb=bt-34*sc,hb=Math.ceil(Y0-yb+10*sc);
   if(gi&&hb>3&&yb<ch){if(!e.bc||e.bc.width!==cw||e.bc.height!==hb){e.bc=document.createElement('canvas');e.bc.width=cw;e.bc.height=hb}
    const q=e.bc.getContext('2d'),s2=sc*.5,Tw=640*s2;q.clearRect(0,0,cw,hb);let x0=-((cam*.6*sc)%Tw+Tw)%Tw-Tw;for(let x=x0;x<cw;x+=Tw)q.drawImage(gi,0,60,gi.width,150,x,0,Tw+1,hb);
    q.globalCompositeOperation='source-atop';q.globalAlpha=.1;q.fillStyle=m.sky[m.sky.length-1][1];q.fillRect(0,0,cw,hb);q.globalAlpha=1;
    q.globalCompositeOperation='destination-in';const mk=q.createLinearGradient(0,0,0,hb);mk.addColorStop(0,'rgba(0,0,0,0)');mk.addColorStop(.45,"rgba(0,0,0,.8)");mk.addColorStop(.7,"#000");q.fillStyle=mk;q.fillRect(0,0,cw,hb);q.globalCompositeOperation='source-over';
    c.drawImage(e.bc,0,yb)}
   return true},
  /* painted near ground (tileable strip: meadow, lip, soil with stones and roots). X0/Y0 = screen position of world x 0 and of unit 206 */
  gnd(w,c,sc,cw,ch,X0,Y0){const e=bgs.get(w);if(!e||e.st!=='ok')return false;const gi=e.ims[3],Tw=640*sc,Hh=170*sc;
   for(let x=X0+Math.floor((0-X0)/Tw)*Tw;x<cw;x+=Tw)c.drawImage(gi,x-.5,Y0,Tw+1,Hh);
   if(Y0+Hh<ch){c.fillStyle=e.m.bot2||'#241810';c.fillRect(0,Y0+Hh-1,cw,ch-Y0-Hh+2)}return true},
  close(){if(dim&&dim.close)dim.close();dim=null;dead=true;bgs.forEach(o=>o.ims&&o.ims.forEach(i=>i.close&&i.close()));bgs.clear();tint.clear();sheets.forEach(s=>s.imgs&&s.imgs.forEach(i=>i.close&&i.close()));sheets.clear();fe.forEach(e=>e.im&&e.im.close&&e.im.close());fe.clear();sec.forEach(e=>e.im&&e.im.close&&e.im.close());sec.clear();halves.forEach(h=>h.imgs.forEach(i=>i.close&&i.close()));halves.clear()}};
};
})(window);
