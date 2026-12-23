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
 let idx=null,idxP=null,tick=0,dead=false;
 const SV='4'; // bump when sheets change, so cached sheets are not reused
 const url=f=>host.base+f+'?v='+(host.v||'')+'.'+SV;
 const ready=()=>{if(idx)return true;if(!idxP)idxP=fetch(url('index.json'),{cache:'no-cache'}).then(r=>r.json()).then(j=>{idx=j;host.dirty()}).catch(()=>{idx={plants:{},groups:[]}});return false};
 function evict(){let ok=[...sheets].filter(([k,s])=>s.st==='ok');while(ok.length>MAXLOAD){ok.sort((a,b)=>a[1].use-b[1].use);const [k,s]=ok.shift();s.imgs.forEach(i=>i.close&&i.close());sheets.delete(k)}}
 function load(gid){let s=sheets.get(gid);if(s){s.use=++tick;return s.st==='ok'?s:null}
  s={st:'load',use:++tick};sheets.set(gid,s);
  (async()=>{try{const d=await (await fetch(url(gid+'.json'))).json();const imgs=[];
    for(let i=0;i<d.pages.length;i++){const bl=await (await fetch(url(gid+i+'.webp'))).blob();imgs.push(await createImageBitmap(bl))}
    if(dead){imgs.forEach(i=>i.close&&i.close());return}
    s.d=d;s.imgs=imgs;s.st='ok';evict();host.dirty()}catch(e){s.st='bad'}})();
  return null}
 return{
  plant(k,u,bb,dk,cv){if(!ready())return null;const key=idx.plants[dk]?dk:k,gid=idx.plants[key];if(!gid)return null;const s=load(gid);if(!s)return null;const r=s.d.plants[key];if(!r)return null;
   const im=s.imgs[r.pg],H=-bb.y0*u;if(!(H>0))return null;const f=H/r.oy;let src=im,sx=r.x,sy=r.y;
   if(cv){const ck=key+'#'+cv;let t=tint.get(ck);if(!t){if(!host.cult)return null;const c2=document.createElement('canvas');c2.width=r.w;c2.height=r.h;c2.getContext('2d').drawImage(im,r.x,r.y,r.w,r.h,0,0,r.w,r.h);host.cult(c2,cv);t=c2;tint.set(ck,t);if(tint.size>40)tint.delete(tint.keys().next().value)}src=t;sx=0;sy=0}
   return(c,X,Y)=>{c.drawImage(src,sx,sy,r.w,r.h,X-r.ox*f,Y-r.oy*f,r.w*f,r.h*f)}},
  crit(a,v,s){if(!ready())return null;if(!idx.groups.includes(v.g))return null;const s0=load(v.g);if(!s0)return null;const e=s0.d.crits[v.id];if(!e)return null;
   const P=e.poses,has=p=>P[p]&&P[p].length;let pose,loop=true;
   if(a.mv==='w'&&has('swim'))pose='swim';
   else if((a.mv==='f'||a.mv==='a')&&a.mov&&has('fly'))pose='fly';
   else if((a.mv==='f'||a.mv==='a')&&!a.mov)pose=has('perch')?'perch':has('hang')?'hang':has('still')?'still':has('fly')?'fly':'walk';
   else if(a.mov)pose=has('walk')?'walk':has('fly')?'fly':Object.keys(P)[0];
   else{pose=has('still')?'still':has('walk')?'walk':Object.keys(P)[0];loop=false}
   if(!has(pose))pose=Object.keys(P)[0];const fr=P[pose],n=fr.length;
   const i=(n>1&&(loop||pose==='fly'||pose==='swim'))?Math.floor(a.t*(pose==='fly'?10:pose==='swim'?5:6))%n:0,r=fr[i],im=s0.imgs[r.pg],k=1.82*v.sz*s/e.Wt;
   if(v.morph){const mk=v.id+'|'+pose+'|'+i+'|'+v.morph;let t=tint.get(mk);if(!t){if(!host.morph)return null;const c2=document.createElement('canvas');c2.width=r.w;c2.height=r.h;c2.getContext('2d').drawImage(im,r.x,r.y,r.w,r.h,0,0,r.w,r.h);host.morph(c2,v.morph);t=c2;tint.set(mk,t);if(tint.size>40)tint.delete(tint.keys().next().value)}
    return c=>{c.drawImage(t,0,0,r.w,r.h,-r.ox*k,-r.oy*k,r.w*k,r.h*k)}}
   return c=>{c.drawImage(im,r.x,r.y,r.w,r.h,-r.ox*k,-r.oy*k,r.w*k,r.h*k)}},
  close(){dead=true;tint.clear();sheets.forEach(s=>s.imgs&&s.imgs.forEach(i=>i.close&&i.close()));sheets.clear()}};
};
})(window);
