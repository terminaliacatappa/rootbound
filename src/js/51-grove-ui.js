/*§§ =========================================================================
   51. The Grove: plant pokes, sheets, Auto-plant    (src/js/51-grove-ui.js)
   Plant reactions (gPoke), the bottom sheets (plants, groups, features,
   shop, Compendium book), Auto-plant (gAutoPlan/gAutoRun), Clear all
   with Undo, and the Grove menu.
   ========================================================================= §§*/
/* ---------- plants that react: a secret brushing past, or a tap ---------- */
/* a plant bends away and wobbles back; small plants bend more and faster, big trees only a little and slowly */
function gPoke(key,k,st,dir,str){if(!P[k])return;const now=G.t,cd=G.wcd.get(key)||-9;if(str<1&&now-cd<2.2)return;G.wcd.set(key,now);const h=Math.max(20,gPH(k,st)),amp=gclamp(16/h,.035,.3)*(str||1),f=gclamp(5.5/Math.sqrt(h),.6,1.8),dur=gclamp(.9+h/220,1,2.4);
 G.wob.set(key,{amp,dir:dir||1,f,dur,t:dur});if(str>=1)gRustle(k,h,1);else if(now-(G.bsT||-9)>.7){G.bsT=now;gRustle(k,h,.55)}}
/* secrets brush the plants they pass; checked a few times a second, only for plants near the secret's row */
function gBrush(dt){if((G.bt=(G.bt||0)+dt)<.15)return;G.bt=0;const g=gst();for(const a of G.acts){if(!a.res||!a.mov&&a.wait>0)continue;const hw=Math.max(12,(gbb(a.res).w||60)*(P[a.res].scale||1)*.32);
  const near=(key,k,ln,x,st)=>{const L=GLANE[ln];if(Math.abs(L.y-a.y)>26)return;if(Math.abs(x-a.x)<hw)gPoke(key,k,st,x<a.x?-1:1,.8)};
  for(const k in g.pl){const p=g.pl[k];near('p'+k,k,p[0],p[1],gVis(k))}g.dp.forEach((d,i)=>near('d'+i,d[0],d[1],d[2],dVis(d)))}}
/* tap sounds: soft and low. Herbs and shrubs: a leafy rustle. Big trees: a deep creak under a hush of leaves. Water plants: a soft splash. */
const GWATERP=new Set(['lotus','victoria','kangkong','pegaga','nipa','ampullaria','wasabi','sago']);
function gRustle(k,h,vf){if(!S.snd||gst().psnd===0)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume();const t=AC.currentTime+.01,vol=(S.vSfx==null?.7:S.vSfx)*(vf||1),out=AC.createGain();out.gain.value=vol;out.connect(AC.destination);
 const nb=(len)=>{const b=AC.createBuffer(1,Math.round(AC.sampleRate*len),AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b};
 const leaf=(t0,dur,fc,v)=>{const s=AC.createBufferSource(),f=AC.createBiquadFilter(),l=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nb(dur+.05);f.type='bandpass';f.frequency.value=fc;f.Q.value=.8;l.type='lowpass';l.frequency.value=2400;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+dur*.3);g.gain.linearRampToValueAtTime(0,t0+dur);s.connect(f);f.connect(l);l.connect(g);g.connect(out);s.start(t0);s.stop(t0+dur+.05)};
 const tone=(t0,f0,f1,dur,v,type)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t0);o.frequency.exponentialRampToValueAtTime(f1,t0+dur);g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+.02);g.gain.exponentialRampToValueAtTime(.001,t0+dur);o.connect(g);g.connect(out);o.start(t0);o.stop(t0+dur+.05)};
 if(GWATERP.has(k)){tone(t,420,150,.28,.12);tone(t+.07,300,120,.22,.06);leaf(t,.25,900,.05)}
 else if(h>150){tone(t,95,70,.5,.09,'triangle');tone(t+.05,140,92,.35,.04,'triangle');leaf(t,.9,700,.07);leaf(t+.25,.7,1000,.04)}
 else{const n=h>70?3:2;for(let i=0;i<n;i++)leaf(t+i*.07,.22+Math.random()*.1,900+Math.random()*700,.07);tone(t,180,120,.12,.025,'triangle')}
 setTimeout(()=>{try{out.disconnect()}catch(e){}},2500)}catch(e){}}
/* tapping a secret: it plays one of its other animations, then goes back to roaming */
function gResAnims(k){if(k===GKET)return['pause'];const l=['attack','pause'];if(k==='trex')l.push('eat','rush');if(k==='mire')l.push('monsoon');return l}
function gResAnim(a){if(a.anim)return;const l=gResAnims(a.res),ty=l[Math.floor(Math.random()*l.length)],dur={attack:1.7,pause:2.2,eat:2.4,rush:2.4,monsoon:3}[ty];a.anim={ty,t:0,dur};a.wait=Math.max(a.wait||0,dur);G.ld=1}
function gResPose(a){let w=a.wait>0?0:1,at=0,o=a.res==='theketapang'?{grove:1}:{};const an=a.anim;if(an){w=0;const t=an.t;if(an.ty==='attack'){const q=t%.85;at=q<.6?q/.6:0}else if(an.ty==='eat')o.eat=Math.min(.99,t/an.dur);else if(an.ty==='rush'){o.rush=1;w=1}else if(an.ty==='monsoon')o.monsoon=1}return{w,at,o}}

/* ---------- the Grove: sheets, shop and Compendium ---------- */
function gSheet(html,bind){const b=$('#gsbox');b.innerHTML=`<button class="dX" aria-label="Close">✕</button>`+html+`<button class="btn" data-x style="position:sticky;bottom:0;z-index:2;box-shadow:0 -4px 14px #0003">Close</button>`;
 b.querySelectorAll('.dX,[data-x]').forEach(e=>e.onclick=gSheetClose);$('#gsheet').classList.add('on');bind&&bind(b);b.scrollTop=0}
const gSheetClose=()=>$('#gsheet').classList.remove('on');
$('#gsheet').addEventListener('click',e=>{if(e.target.id==='gsheet')gSheetClose()});
/* first visit: a short note on what the Grove is for (shown once per save, existing players included) */
function gIntro(){if(!G.on)return;gSheet(`<h2>Welcome to the Grove</h2><p>A quiet garden for the plants you have collected. There are no battles here.</p>
<ul class="gintro"><li><b>Plant</b> anything you own, anywhere in the three rows.</li><li><b>Group together</b> plants of the same group to draw visitors. New ones can arrive every 6 hours, and rain or storms bring different ones.</li><li><b>Collect</b> every visitor you see in the Compendium.</li><li><b>Spend Seeds</b> in the Shop to grow plants, make the Grove bigger, and add features and boosts.</li><li><b>Secrets</b> you have found can live here. The ones that fly or walk roam as residents, and the rest are planted in their habitat.</li></ul>`)}
/* Active visitors: everyone in the Grove now; tap one to glide the camera to it and light it up */
function gActiveSheet(){const g=gst(),acts=G.acts.filter(a=>a.v);const by=GROUPS.map(gr=>[gr,acts.filter(a=>a.v.g===gr.id)]).filter(x=>x[1].length);
 gSheet(`<h2>Groups</h2>${gGroupTabs('v')}${gClrBtn()}<p class="sm">${acts.length?`${acts.length} visitor${acts.length===1?' is':'s are'} in your Grove now. Tap one to go to it. New ones can arrive in ${gNextIn()}.`:`No visitors right now. Plant one group close together to draw them. New ones can arrive in ${gNextIn()}.`}</p>`+
 by.map(([gr,l])=>`<h3 class="gh3" style="color:${gr.col}">${gr.n}</h3><div class="bgrid">${l.map(a=>{const v=a.v;return `<button data-av="${G.acts.indexOf(a)}">${g.nw.includes(v.base||v.id)?'<i class="gdot">New</i>':''}<img alt="" src="${gVPic(v,1)}"><b>${v.n}</b><small class="gsci">${gSci(v.sci)}</small><small style="color:${TIERG[v.t].col}">${TIERG[v.t].n}${v.wx?' · rain':''}</small></button>`}).join('')}</div>`).join(''),
 b=>{gTabsBind(b,gGroupFns);b.querySelectorAll('[data-av]').forEach(el=>el.onclick=()=>{const a=G.acts[+el.dataset.av];gSheetClose();if(a)gFocus(a)})})}
function gFocusV(vid){const a=G.acts.find(x=>x.v&&(x.v.base||x.v.id)===vid);if(a)gFocus(a);else gActiveSheet()}
/* the zoom of a jump to a visitor snaps to a few steps, so the plant pictures made for one jump serve the next */
function gSnapStep(z){const lo=Math.max(G.minS,1.2),hi=Math.min(G.maxS,4);let r=lo;while(r*1.25<=z*1.1&&r*1.25<=hi)r*=1.25;return gclamp(r,lo,hi)}
function gFocus(a){const g=gst(),v=a.v,i=g.nw.indexOf(v.base||v.id);if(i>=0){g.nw.splice(i,1);save();gBang()}
 G.fol={a,until:G.t+10,ts:gSnapStep(gclamp(105/Math.max(4,v.sz*(GXH.a?1.82:1)),Math.max(G.minS,1.2),Math.min(G.maxS,4)))};G.glow={a,until:G.t+10};G.ld=1;G.burst=1}
/* the visitor you jumped to: dim the scene around it, paint it last (over plants and mist) and larger when it is small, ring it and name it */
function gFocusMark(c){const f=G.fol,gw=G.glow,fp=G.fp;const a=f&&G.acts.includes(f.a)?f.a:(gw&&gw.a&&G.t<gw.until&&G.acts.includes(gw.a)?gw.a:null);if(!a||!a.v)return;const un=(f&&f.a===a?f.until:gw.until),fa=Math.min(1,(un-G.t)/1.2,(G.t-un+10)*2.5);if(fa<=0)return;
 const ls=.95,X0=gX(a.x),Y0=gY(a.y+(a.yo||0)),L0=a.v.sz*G.s*ls*(a.gxd||1),k=gclamp(78/Math.max(L0,1),1,3);G.fk=k;const L=L0*k,r=Math.max(36,L*.7),cy=Y0-Math.max(L,2)*.45,X=X0;if(X<-r||X>G.cw+r||cy<-r||cy>G.ch+r)return;
 c.save();c.globalAlpha=fa;const sg=c.createRadialGradient(X,cy,r*1.15,X,cy,r*3.4);sg.addColorStop(0,'rgba(18,22,12,0)');sg.addColorStop(1,'rgba(18,22,12,.55)');c.fillStyle=sg;c.fillRect(0,0,G.cw,G.ch);
 const fg=c.createRadialGradient(X,cy,0,X,cy,r*1.05);fg.addColorStop(0,'rgba(255,248,205,.55)');fg.addColorStop(1,'rgba(255,240,170,0)');c.fillStyle=fg;c.beginPath();c.arc(X,cy,r*1.05,0,TAU);c.fill();c.globalAlpha=1;
 if(fp){c.save();c.translate(fp.X,fp.Y);c.scale(k,k);c.translate(-fp.X,-fp.Y);fp.paint(c);c.restore()}
 c.globalAlpha=fa;c.lineWidth=5;c.strokeStyle='rgba(40,30,10,.55)';c.beginPath();c.arc(X,cy,r,0,TAU);c.stroke();c.lineWidth=3;c.strokeStyle='#fff6c8';c.setLineDash([10,8]);c.lineDashOffset=-G.t*30;c.beginPath();c.arc(X,cy,r,0,TAU);c.stroke();c.setLineDash([]);
 const nm=a.v.n,tw=(c.font='700 13px system-ui,sans-serif',c.measureText(nm).width)+18,tx=gclamp(X-tw/2,6,G.cw-tw-6),ty=Math.max(56,cy-r-34);c.fillStyle='rgba(255,248,230,.95)';c.strokeStyle='rgba(40,30,10,.5)';c.lineWidth=1.5;c.beginPath();c.roundRect(tx,ty,tw,24,12);c.fill();c.stroke();
 c.beginPath();c.moveTo(X-6,ty+23);c.lineTo(X+6,ty+23);c.lineTo(X,ty+31);c.closePath();c.fill();c.fillStyle='#2d2a22';c.textBaseline='middle';c.textAlign='center';c.fillText(nm,tx+tw/2,ty+12.5);c.restore()}
function gFollow(dt){const f=G.fol;if(!f)return;if(G.t>f.until||!G.acts.includes(f.a)){G.fol=null;return}
 /* the camera snaps to the visitor in one jump (one redraw), then jumps again only when the visitor drifts well off centre */
 const a=f.a,v=a.v,gm=a.gxd||(GXH.a?1.82:1);if(!f.did){f.did=1;G.s=f.ts;f.set=0}
 const L=v.sz*G.s*.95*gm,k=gclamp(78/Math.max(L,1),1,3),sx=gX(a.x),sy=gY(a.y+(a.yo||0))-L*k*.45;
 if(!f.set||Math.abs(sx-G.cw/2)>G.cw*.2||Math.abs(sy-G.ch*.47)>G.ch*.18){f.set=1;G.camX=a.x-G.cw/(2*G.s);G.camY=(a.y+(a.yo||0))-v.sz*.95*gm*k*.45-G.ch*.47/G.s;gCamClamp();gSyncSlider();G.ld=1}}
function gRefresh(){$('#gSeeds').textContent=`${gfmt(S.seeds)} Seeds`;const dw=$('#gDewN');if(dw)dw.textContent=gfmt(wst().dew);gBang();G.ld=1}
const gChip=gr=>`<span class="gchip" style="background:${gr.col}">${gr.n}</span>`;
const gPic=k=>`<img alt="" src="${gOwned(k)?portrait(k):silhouette(k)}">`;
/* placing a plant or a feature */
function gPMStart(o){gSheetClose();const cx=G.camX+G.cw/(2*G.s);G.pm=Object.assign({x:gclamp(Math.round(cx),20,GWID()-20)},o);if(G.pm.k&&o.mv)G.pm.x=gst().pl[o.k][1];if(o.di!=null)G.pm.x=gst().dp[o.di][2];if(o.fi!=null)G.pm.x=gst().ft[o.fi][1];if(o.oi!=null)G.pm.x=wst().or[o.oi][1];
 const L=GLANE[G.pm.lane];if(G.s<.5)gZoom(.9,G.cw/2,G.ch*.7);$('#gPlace').style.display='';G.camY=L.y+30+($('#gPlace').offsetHeight+28)/G.s-G.ch/G.s;gCamClamp();$('#gMenuW').style.display='none';gMenu(false);$('#gPlace').style.display='';$('#gpOk').textContent=o.mv||o.fi!=null||o.di!=null||o.oi!=null?'Move here':o.f||o.dup||o.o?'Place':'Plant';G.ld=1;gPMInfo()}
function gPMInfo(){const pm=G.pm;if(!pm)return;let t='';if(pm.o){t=`<span class="gdecor">Ornament</span> ${GORN[pm.o].n}, for looks only. It doesn't change visitors or groups.`}else if(pm.dup){t='<span class="gdecor">Decor</span> This copy is for looks only. It doesn\'t count toward groups or habitat draws.'}else if(pm.k){const now=G.cls||gClusters(),nx=gClusters({k:pm.k,x:pm.x});t=gGroupsOf(pm.k).map(gr=>{const a=now[gr.id],b=nx[gr.id],sa=a.mem.includes(pm.k)||!pm.mv?a.slots:a.slots;return `${gr.n}: ${b.n} of ${gr.ks.length} together, ${b.slots} visitor slot${b.slots===1?'':'s'}`}).join('<br>')}
 else{const f=GFEAT[pm.f],bl=gFeatBlock(pm.f,pm.x,pm.lane,pm.fi);t=bl?`<span style="color:#d9302a">Overlaps the ${bl.n.toLowerCase()} in this row.</span>`:`${GLANE[pm.lane].n} row. Helps ${f.g.map(id=>GI[id].n).join(', ')}.`}$('#gpInfo').innerHTML=`<b>Drag${pm.f||pm.o?' along or between rows':''}, or tap where it goes.</b><br>${t}`;$('#gpOk').disabled=!!(pm.f&&gFeatBlock(pm.f,pm.x,pm.lane,pm.fi))}
function gPMEnd(){G.pm=null;G.edge=0;$('#gMenuW').style.display='';$('#gPlace').style.display='none';gCamClamp();G.ld=1}
$('#gpCancel').onclick=gPMEnd;
$('#gpOk').onclick=()=>{const pm=G.pm,g=gst();if(!pm)return;if(pm.f){const bl=gFeatBlock(pm.f,pm.x,pm.lane,pm.fi);if(bl){gToast(`Too close to the ${bl.n.toLowerCase()} in this row. Slide it along, or drag it up or down to another row.`);return}}if(pm.o){const g2=wst();if(pm.oi!=null){g2.or[pm.oi][1]=Math.round(pm.x);g2.or[pm.oi][2]=pm.lane}else g2.or.push([pm.o,Math.round(pm.x),pm.lane])}else if(pm.dup){if(pm.di!=null){const o=g.dp[pm.di];g.dp[pm.di]=[pm.k,pm.lane,Math.round(pm.x),dSt(o),o[4]||null,o[5]!=null?o[5]:null,o[6]||null]}else g.dp.push([pm.k,pm.lane,Math.round(pm.x),0])}else if(pm.k){const st=g.pl[pm.k]?g.pl[pm.k][2]:(g.gs[pm.k]||0);g.pl[pm.k]=[pm.k==='catsugi'?0:pm.lane,Math.round(pm.x),st];}else if(pm.fi!=null){g.ft[pm.fi][1]=Math.round(pm.x);g.ft[pm.fi][2]=pm.lane}else{g.ft.push([pm.f,Math.round(pm.x),pm.lane]);g.fo[pm.f]=Math.max(0,(g.fo[pm.f]||0)-1)}
 play('open',200);gPMEnd();save();G.cls=gClusters();gCheck();gActors();G.ld=1};
/* plant picker */
function gPicker(){const g=gst(),all=[...gPlantable()],can=all.filter(k=>gOwned(k)&&gPlaced(k)<gCopies(k)),own=all.filter(gOwned).length;
 const rows=GROUPS.map(gr=>{const ks=gr.ks.filter(k=>can.includes(k));if(!ks.length)return'';return `<details class="gdet" data-g="${gr.id}"${(G.pkOpen||{})[gr.id]?' open':''}><summary class="gh3" style="color:${gr.col}">${gr.n} <small>(${ks.length})</small></summary><div class="gpick">${ks.map(k=>`<button class="gc" data-k="${k}" style="--tc:${TIERS[P[k].tier].c}">${gPic(k)}<b>${P[k].sn||P[k].n}</b><small class="gsci">${gPSci(k)}</small><small>${g.pl[k]?`Decor copy ${gPlaced(k)+1} of ${gCopies(k)}`:`${GLANE[gLaneOf(k)].n} row${gCopies(k)>1?` · 1 of ${gCopies(k)}`:''}${k==='catsugi'&&g.pl[k]?' · 4 cats roam':''}`}</small></button>`).join('')}</div></details>`}).join('');
 gSheet(`<h2>Plant</h2>${gPlaceTabs('p')}<div class="row"><button class="btn alt" id="gAuto" style="flex:1">Auto-plant<small>Choose a habitat</small></button><button class="btn ghost" id="gClrAll" style="flex:1">Clear all<small>${Object.keys(g.pl).length} planted</small></button></div><p class="sm">Each plant you own can grow here once, plus one decor copy for each potential level from 1 to 3. Decor copies are for looks and don't count toward groups or habitat draws. Trees go in the back row, shrubs in the middle and herbs in front. Plants of the same group within about a third of a screen of each other count together.</p><p class="sm">${Object.keys(g.pl).length} of ${own} owned plants are planted.</p>${rows||'<p>Every plant you own is already in the Grove. Grow new ones from Seed Pods.</p>'}`,b=>{
  gTabsBind(b,gPlaceFns);b.querySelector('#gClrAll').onclick=()=>gClearAsk(null);b.querySelector('#gAuto').onclick=gAutoChoose;G.pkOpen=G.pkOpen||{};b.querySelectorAll('.gdet').forEach(d=>d.addEventListener('toggle',()=>{G.pkOpen[d.dataset.g]=d.open}));b.querySelectorAll('[data-k]').forEach(e=>{if(!e.closest('.gpick'))return;e.onclick=()=>{const k=e.dataset.k;gPMStart({k,lane:gLaneOf(k),dup:g.pl[k]?1:0})}})})}
/* ---------- Auto-plant: lays out what you own, layered like the real habitat ---------- */
const GDENS={bo:.6,sr:.6,mg:.55,ps:.55,nt:.6,cf:.5,an:.5,au:.3,tr:.6,al:.25,me:.35,vo:.2,pr:.3,kr:.5,cy:.4,kt:.55,kg:.42,gc:.38,in:.3,ea:.2,tn:.22,ds:.12};
/*§ gAutoPlan: lays out the plants you own into habitats, layered like the real habitat (see GDENS); gAutoRun applies it. */
function gAutoPlan(seed,only){
 const g=gst(),GW=GWID(),owned=[...gPlantable()].filter(gOwned);
 const rng=s=>{let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}};
 const wOf=(k,st,lane)=>{const bb=gbb(gDK(k,st,'auto'));return(bb.x1-bb.x0)*gSc(k,st)*GLANE[lane].s*.8};
 /* what is already standing, so new plants go to the leftmost free space */
 const pOf=(k,st)=>-gbb(gDK(k,st,'auto')).y0*gSc(k,st)*(st>=3?1.3:st>=2?1.15:1);
 const occ=[],secO=[],gnd=[];const addOcc=(lo,hi)=>occ.push([lo,hi]);
 /* neighbouring habitats overlap a little: the ground patches (70 either side of the outer plants) then cross by more than their 60-step edge fade, so no bare strip is left between them */
 const POV=90,PHARD=170,GOV=100;
 try{for(const h of gHabFull(gClusters()))gnd.push([h.a,h.b])}catch(e){}
 for(const k in g.pl)if(P[k]&&P[k].tier==='secret'){const w=wOf(k,gStage(k),g.pl[k][0]);secO.push([g.pl[k][1]-w/2,g.pl[k][1]+w/2])}
 for(const k in g.pl)if(P[k])addOcc(g.pl[k][1]-wOf(k,gStage(k),g.pl[k][0])/2,g.pl[k][1]+wOf(k,gStage(k),g.pl[k][0])/2);
 for(const d of g.dp)if(P[d[0]]){const w=wOf(d[0],dSt(d),d[1]);addOcc(d[2]-w/2,d[2]+w/2)}
 const overlap=(lo,hi)=>{const m=occ.map(a=>[Math.max(a[0],lo),Math.min(a[1],hi)]).filter(a=>a[1]>a[0]).sort((a,b)=>a[0]-b[0]);let t=0,e=-1e9;for(const a of m){if(a[1]<=e)continue;t+=a[1]-Math.max(a[0],e);e=a[1]}return t};
 /* groups worth planting need a quarter of their plants; a plant in two groups goes to the one it completes more */
 const claimed=new Set(),pick=[],cls=gClusters();
 GROUPS.map(gr=>({gr,n:gr.ks.filter(k=>owned.includes(k)).length})).sort((a,b)=>b.n/GRQ(b.gr)-a.n/GRQ(a.gr)||b.n-a.n).forEach(o=>{
  if(only&&o.gr.id!==only)return;
  const have=o.gr.ks.filter(k=>g.pl[k]&&!claimed.has(k)),ks=o.gr.ks.filter(k=>owned.includes(k)&&!g.pl[k]&&!claimed.has(k));
  if(!only&&have.length+ks.length<Math.max(2,Math.ceil(GRQ(o.gr)/4)))return;if(only&&!have.length&&!ks.length)return;ks.forEach(k=>claimed.add(k));have.forEach(k=>claimed.add(k));
  const need=o.gr.ks.filter(k=>owned.includes(k)&&claimed.has(k)&&(!g.pl[k]||(k!=='catsugi'&&gPlaced(k)<gCopies(k))));if(need.length)pick.push({gr:o.gr,ks:need})});
 const pl={},dp=[],info=[],skipped=[];
 for(const {gr,ks} of pick){
  const R=rng(gr.id+(seed||0)),ov0=GDENS[gr.id]||.4,lanes=[[],[],[]];
  for(const k of ks){const L=gLaneOf(k),st=gStage(k);
   if(!g.pl[k])lanes[L].push({k,L,st,main:1,w:wOf(k,st,L),p:pOf(k,st)});
   const n=k==='catsugi'||(g.pl[k]&&(g.ap||{})[gr.id])?0:gCopies(k)-1-g.dp.filter(d=>d[0]===k).length;
   for(let i=1;i<=n;i++){const L2=L===0?(i%2?1:0):L===1?(i%2?2:1):2;lanes[L2].push({k,L:L2,st:0,main:0,w:wOf(k,0,L2),p:pOf(k,0)*.6})}}
  const order=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
   for(let i=1;i<a.length;i++)if(a[i].k===a[i-1].k){for(let j=i+1;j<a.length;j++)if(a[j].k!==a[i-1].k&&(!a[i+1]||a[j].k!==a[i+1].k)){[a[i],a[j]]=[a[j],a[i]];break}}};
  const span=(a,ov)=>a.reduce((s,t,i)=>i?s+(a[i-1].w+t.w)/2*(1-ov):0,0);
  const MAXO=Math.min(.82,ov0+.28);
  /* the tallest, most grown trees stand centre stage; several are spread evenly, and the rest step down in size away from them */
  const arrange=a=>{const n=a.length;if(n<3){order(a);return}
   const mx=Math.max(...a.map(t=>t.p)),stars=a.filter(t=>t.main&&t.p>=mx*.78).sort((x,y)=>y.p-x.p).slice(0,Math.max(1,Math.ceil(n/4)));
   const sl=stars.map((t,j)=>Math.min(n-1,Math.max(0,Math.round((j+.5)*n/stars.length-.5)))),rest=a.filter(t=>!stars.includes(t));order(rest);rest.sort((x,y)=>y.p-x.p);
   const free=[];for(let i=0;i<n;i++)if(!sl.includes(i))free.push(i);free.sort((i,j)=>Math.min(...sl.map(q=>Math.abs(q-i)))-Math.min(...sl.map(q=>Math.abs(q-j)))||R()-.5);
   const out=new Array(n);stars.forEach((t,j)=>out[sl[j]]=t);free.forEach((i,j)=>out[i]=rest[j]);
   for(let i=1;i<n;i++)if(out[i].k===out[i-1].k&&!stars.includes(out[i])){for(let j=i+1;j<n;j++)if(!stars.includes(out[j])&&out[j].k!==out[i-1].k&&(!out[i+1]||out[j].k!==out[i+1].k)){[out[i],out[j]]=[out[j],out[i]];break}}
   a.splice(0,n,...out)};
  lanes.forEach(arrange);
  /* too crowded for one habitat: drop decor copies first */
  for(let guard=0;guard<80;guard++){let worst=-1,wv=0;lanes.forEach((a,l)=>{const s=span(a,MAXO);if(s>400&&s>wv){wv=s;worst=l}});if(worst<0)break;
   const a=lanes[worst];let ix=-1;for(let i=a.length-1;i>=0;i--)if(!a[i].main){ix=i;break}if(ix<0)break;a.splice(ix,1)}
  const Sg=Math.min(400,Math.max(60,...lanes.map(a=>span(a,ov0))));
  lanes.forEach((a,l)=>{if(!a.length)return;const s0=span(a,ov0);let f=1;if(s0>Sg)f=Sg/s0;else if(s0<Sg&&a.length>1)f=Math.min(1.4,Sg/s0);
   let x=(Sg-s0*f)/2+(l===1?6:l===2?-4:0);
   a.forEach((t,i)=>{if(i)x+=(a[i-1].w+t.w)/2*(1-ov0)*f;t.x=x+(R()-.5)*Math.min(14,t.w*.18)})});
  const all=lanes.flat();if(!all.length)continue;
  let lo=Math.min(...all.map(t=>t.x-t.w/2)),hi=Math.max(...all.map(t=>t.x+t.w/2)),sh=null;
  const c=cls[gr.id];
  if(c&&c.n>0){/* the group already has a cluster: add to it */
   sh=Math.max(30-lo,Math.min(GW-30-hi,c.cx-(lo+hi)/2))}
  else{
   /* leftmost spot where this habitat may overlap what is there by a little, without covering a secret with another secret */
   const cs=all.map(t=>t.x),c0=Math.min(...cs)-70,c1=Math.max(...cs)+70,secs=all.filter(t=>P[t.k].tier==='secret');
   const secOk=s=>secs.every(t=>{const a=t.x+s-lo-t.w/2,b=t.x+s-lo+t.w/2;return secO.every(q=>Math.min(b,q[1])-Math.max(a,q[0])<t.w*.04)});
   let best=null;
   for(let s=30;s+(hi-lo)<=GW-30;s+=5){const d=s-lo;if(overlap(s,s+hi-lo)>POV||!secOk(d))continue;
    best=d;break}
   /* if another habitat's ground ends just to the left, slide left until the two grounds cross by GOV (as far as the plants and secrets allow) */
   if(best!=null){const near=gnd.filter(r=>r[1]<=c1+best&&r[1]>c0+best-260).sort((p,q)=>q[1]-p[1])[0];
    if(near&&near[1]-(c0+best)<GOV){const want=near[1]-GOV-c0;for(let d=best-5;d>=want-4;d-=5){if(d+lo<30||overlap(d+lo,d+hi)>PHARD||!secOk(d))break;best=d}}}
   sh=best}
  if(sh==null){skipped.push(gr.n);continue}
  all.forEach(t=>t.x=Math.round(t.x+sh));addOcc(lo+sh,hi+sh);
  {const cs=all.map(t=>t.x);gnd.push([Math.min(...cs)-70,Math.max(...cs)+70]);all.forEach(t=>{if(P[t.k].tier==='secret')secO.push([t.x-t.w/2,t.x+t.w/2])})}
  let n=0,cp=0;all.forEach(t=>{if(t.main){pl[t.k]=[t.L,t.x,t.st];n++}else{dp.push([t.k,t.L,t.x,0]);cp++}});
  info.push({id:gr.id,name:gr.n,x0:lo+sh,x1:hi+sh,mains:n,copies:cp,of:gr.ks.length})}
 return{pl,dp,info,skipped}}
function gAutoChoose(){const g=gst(),own=[...gPlantable()].filter(gOwned),cls=gClusters();
 const rows=GROUPS.map(gr=>{const ks=gr.ks.filter(k=>own.includes(k)),todo=ks.filter(k=>!g.pl[k]||(k!=='catsugi'&&gPlaced(k)<gCopies(k)&&!(g.ap||{})[gr.id]));if(!ks.length)return'';
  return `<button class="gc" data-ap="${gr.id}" ${todo.length?'':'aria-disabled="true"'} style="--tc:${gr.col}"><b>${gr.n}</b><small>${ks.length} of ${gr.ks.length} owned</small><small>${todo.length?`${todo.length} to plant`:'All planted'}</small></button>`}).join('');
 gSheet(`<h2>Auto-plant which habitat?</h2><p class="sm">Pick a habitat and it plants everything you own for it, layered like the real thing, with your biggest trees in the middle. It uses the left-most free space.</p><div class="gpick"><button class="gc" data-ap="" style="--tc:#2e7a32"><b>All habitats</b><small>Everything you own, left to right</small></button>${rows}</div>`,b=>{
  b.querySelectorAll('[data-ap]').forEach(e=>e.onclick=()=>{if(e.getAttribute('aria-disabled')){gToast('Everything in that habitat is already planted.');return}gAutoRun(e.dataset.ap||undefined)})})}
function gAutoRun(only){const g=gst(),plan=gAutoPlan(0,only);
 const nP=Object.keys(plan.pl).length,nC=plan.dp.length;
 if(!nP&&!nC&&!plan.skipped.length){gSheetClose();modal(`<h2>Nothing to auto-plant</h2><p>Everything you own that can grow in a habitat is already planted. Grow new plants from Seed Pods.</p>`,[['OK','',()=>{}]]);return}
 Object.assign(g.pl,plan.pl);plan.dp.forEach(d=>g.dp.push(d));g.ap=g.ap||{};plan.info.forEach(i=>g.ap[i.id]=1);save();G.cls=gClusters();gActors();G.ld=1;
 if(plan.info.length){const f=plan.info[0];G.camX=(f.x0+f.x1)/2-G.cw/G.s/2;G.camX=gclamp(G.camX,0,Math.max(0,GWID()-G.cw/G.s))}
 gSheetClose();
 const warn=plan.skipped.length?`<p><b>Not enough room</b> for ${plan.skipped.join(', ')}. Grow the Grove in the Shop to make space, then tap Auto-plant again.</p>`:'';
 modal(`<h2>${nP||nC?'Auto-planted':'No room to plant'}</h2>${nP||nC?`<p>Planted ${nP} plant${nP===1?'':'s'} and ${nC} decor cop${nC===1?'y':'ies'} in ${plan.info.map(i=>i.name).join(', ')}, starting from the left-most free space.</p>`:''}${warn}`,[['OK','',()=>{}]])}
/* a planted plant */
function gPlantSheet(k){const g=gst(),pl=g.pl[k],st=pl[2],cls=gClusters(),nx=GGROW[st+1];
 const grs=gGroupsOf(k).map(gr=>`${gChip(gr)} ${cls[gr.id].mem.includes(k)?'counts in its biggest cluster':'stands away from its biggest cluster'}`).join('<br>');
 gSheet(`<div class="dhead">${gPic(k)}<div><h2>${P[k].n}</h2><p class="sm">${gPSci(k)}</p><p class="sm">Growth: <b>${GGROW[st].n}</b>${FORMS[k]&&st>=2?' (its own '+GGROW[st].n.toLowerCase()+' look)':''}</p></div></div><p class="sm">${grs}</p>
  ${nx?`<button class="btn" id="gGrow">Grow to ${nx.n}<small>${gfmt(GP(nx.w,nx.r))} Seeds</small></button>`:'<p class="sm">Fully grown.</p>'}
  ${gSizeRow(st,gVis(k))}
  ${gFormRow(k,gFm(k))}
  ${gCultRow(k,wst().cvs[k])}
  <div class="row"><button class="btn ghost" id="gMove">Move</button><button class="btn ghost" id="gLift">Take out</button></div>`,b=>{gCultBind(b,v=>{const g2=wst();if(v)g2.cvs[k]=v;else delete g2.cvs[k];gPlantSheet(k)});b.querySelectorAll('[data-fm]').forEach(e=>e.onclick=()=>{const g2=gst();g2.fm=g2.fm||{};g2.fm[k]=e.dataset.fm;save();G.ld=1;gPlantSheet(k)});b.querySelectorAll('[data-sz]').forEach(e=>e.onclick=()=>{const g2=gst();g2.sh=g2.sh||{};const v=+e.dataset.sz;if(v>=st)delete g2.sh[k];else g2.sh[k]=v;save();G.ld=1;gPlantSheet(k)});
  if(nx)b.querySelector('#gGrow').onclick=()=>gBuy(GP(nx.w,nx.r),`Grow ${P[k].n} to ${nx.n}`,()=>{g.pl[k][2]=st+1;if(g.sh)delete g.sh[k];gSheetClose();gActors()});
  b.querySelector('#gMove').onclick=()=>gPMStart({k,lane:pl[0],mv:1});b.querySelector('#gLift').onclick=()=>{g.gs[k]=g.pl[k][2];delete g.pl[k];save();gSheetClose();G.cls=gClusters();gActors();G.ld=1;gToast(`${P[k].n} is back in your plant list. Its growth is kept if you plant it again.`)}})}
/* a decor copy */
function gDupSheet(i){const g=gst(),d=g.dp[i],k=d[0],st=dSt(d),nx=GGROW[st+1];gSheet(`<div class="dhead">${gPic(k)}<div><h2>${P[k].n}</h2><p class="sm">${gPSci(k)}</p><p class="sm"><span class="gdecor">Decor</span> copy ${g.dp.filter(x=>x[0]===k).indexOf(d)+2} of ${gCopies(k)} · Growth: <b>${GGROW[st].n}</b></p></div></div><p class="sm">A decor copy is for looks only. It doesn't count toward groups or habitat draws. Each copy grows on its own, and a plant's growth bonus uses only its most-grown copy.</p>
 ${nx?`<button class="btn" id="gdG">Grow this copy to ${nx.n}<small>${gfmt(GP(nx.w,nx.r))} Seeds</small></button>`:'<p class="sm">Fully grown.</p>'}
 ${gSizeRow(st,dVis(d))}
 ${gFormRow(k,dFm(d))}
 ${gCultRow(k,d[6])}
 <div class="row"><button class="btn ghost" id="gdM">Move</button><button class="btn ghost" id="gdL">Take out</button></div>`,b=>{gCultBind(b,v=>{while(d.length<6)d.push(null);d[6]=v;gDupSheet(i)});if(nx)b.querySelector('#gdG').onclick=()=>gBuy(GP(nx.w,nx.r),`Grow this ${P[k].n} copy to ${nx.n}`,()=>{d[3]=st+1;if(d.length>5)d[5]=null;gSheetClose();G.ld=1});b.querySelectorAll('[data-fm]').forEach(e=>e.onclick=()=>{d[4]=e.dataset.fm;save();G.ld=1;gDupSheet(i)});b.querySelectorAll('[data-sz]').forEach(e=>e.onclick=()=>{const v=+e.dataset.sz;if(v>=st){if(d.length>5)d[5]=null}else{while(d.length<5)d.push(null);d[5]=v}save();G.ld=1;gDupSheet(i)});b.querySelector('#gdM').onclick=()=>gPMStart({k,di:i,dup:1,lane:d[1]});b.querySelector('#gdL').onclick=()=>{g.dp.splice(i,1);save();gSheetClose();G.ld=1}})}
/* size shown: any stage up to the one bought, free to change back and forth */
function gSizeRow(own,cur){if(own<1)return'';return `<p class="sm" style="margin:8px 0 2px"><b>Size shown</b> (free to change; bonuses use ${GGROW[own].n})</p><div class="chips gtabs">${GGROW.slice(0,own+1).map((s,i)=>`<button data-sz="${i}" aria-pressed="${cur===i}">${s.n}</button>`).join('')}</div>`}
/* Mythic forms: switch between the forms the player has unlocked */
function gFormRow(k,cur){const fs=gForms(k);if(!fs.length)return'';return `<p class="sm" style="margin:8px 0 2px"><b>Form</b> ${Object.keys(FORMS[k]).filter(x=>x!=='normal'&&DRAW[FORMS[k][x]]).length+2>fs.length?'(more unlock at potential 1 and 3)':''}</p><div class="chips gtabs">${fs.map(f=>`<button data-fm="${f}" aria-pressed="${cur===f}">${GFMN[f]||f}</button>`).join('')}</div>`}
/* clearing plants: all of them, or one group's */
function gClearAsk(gid){if(!gid)return gClearAllAsk();const g=gst(),ks=gid?GI[gid].ks:Object.keys(g.pl),n=ks.filter(k=>g.pl[k]).length+g.dp.filter(d=>ks.includes(d[0])).length;if(!n){gToast(gid?`No ${GI[gid].n} plants are planted.`:'No plants are planted.');return}
 modal(`<h2>${gid?`Clear ${GI[gid].n} plants?`:'Clear all plants?'}</h2><p>This takes out ${n} plant${n===1?'':'s'}${gid?' of this group, including any it shares with another group':''}, decor copies included. They go back to your plant list, and their growth is kept for when you plant them again. Habitat features stay where they are. It costs nothing.</p>`,[['Clear them','',()=>{const m=gClearPlants(gid);gSheetClose();gToast(`${m} plant${m===1?'':'s'} taken out.`)}],['Cancel','ghost',()=>{}]])}
/* Clear all: confirm, optional decorations, then Undo for 30 s. Nothing is spent or lost: growth stays in g.gs and the snapshot restores every placement */
function gClearAllAsk(){const g=gst(),w=wst(),np=Object.keys(g.pl).length,nd=g.dp.length,no=w.or.length;if(!np&&!nd&&!no){gToast('The Grove is already empty.');return}
 modal(`<h2>Clear the whole Grove?</h2><p class="sm">This takes out <b>${np} plant${np===1?'':'s'}</b>${nd?` and <b>${nd} decor cop${nd===1?'y':'ies'}</b>`:''}. They go back to your Plant list. Your growth, cultivars, colour morphs, Seeds and Dewdrops are all kept, and it costs nothing. Habitat features stay where they are, and roaming secrets keep roaming. You can undo it for 30 seconds.</p>${no?`<label class="gtick"><input type="checkbox" id="gcDec"> Also put away my decorations (${no} placed)</label>`:''}`,
  [['Clear the Grove','',()=>{const dec=!!(document.getElementById('gcDec')||{}).checked;gClearAllRun(dec)}],['Cancel','ghost',()=>{}]])}
function gClearAllRun(dec){const g=gst(),w=wst(),J=o=>JSON.parse(JSON.stringify(o)),snap={pl:J(g.pl),dp:J(g.dp),ap:J(g.ap||{}),gs:J(g.gs),or:dec?J(w.or):null,ft:null};
 const n=gClearPlants(null);let m=0;if(dec){m=w.or.length;w.or=[]}save();G.cls=gClusters();gActors();G.ld=1;gSheetClose();
 gUndoBar(`Grove cleared: ${n} plant${n===1?'':'s'}${m?` and ${m} decoration${m===1?'':'s'}`:''} put away.`,()=>{Object.assign(g.pl,snap.pl);g.dp=snap.dp;g.ap=snap.ap;g.gs=snap.gs;if(snap.or)w.or=snap.or;save();G.cls=gClusters();gActors();G.ld=1;gToast('Grove restored.')})}
function gUndoBar(t,fn){let el=document.getElementById('gUndo');if(!el){el=document.createElement('div');el.id='gUndo';$('#gwrap').append(el)}el.innerHTML=`<span></span><button class="btn small">Undo</button>`;el.firstChild.textContent=t;el.hidden=false;clearTimeout(gUndoBar.tm);const off=()=>{el.hidden=true;clearTimeout(gUndoBar.tm)};el.querySelector('button').onclick=()=>{off();fn()};gUndoBar.tm=setTimeout(off,30000);gUndoBar.off=off}
/* a feature */
function gFeatSheet(i){const g=gst(),f=g.ft[i],F=GFEAT[f[0]];gSheet(`<h2>${F.n}</h2><p>Raises Rare and Legendary chances by ${Math.round((F.m-1)*100)}% and draws ${GCATN[F.cat]} (x${F.am}) for these groups when it stands by their biggest cluster: ${F.g.map(id=>gChip(GI[id])).join(' ')}</p><p class="sm">Each group counts its two strongest features for Rare and Legendary chances. Every feature nearby adds its draw.</p>
 <div class="row"><button class="btn ghost" id="gfM">Move</button><button class="btn ghost" id="gfS">Put away</button></div>`,b=>{b.querySelector('#gfM').onclick=()=>gPMStart({f:f[0],fi:i,lane:f[2]});b.querySelector('#gfS').onclick=()=>{g.ft.splice(i,1);g.fo[f[0]]=(g.fo[f[0]]||0)+1;save();gSheetClose();G.ld=1}})}
/* a group */
function gGroupSheet(id){const g=gst(),gr=GI[id],cls=gClusters(),cl=cls[id],b=gbf(id),now=Date.now(),sl=gSlots(id,cl),cur=g.vis[id],tw=gTierW(id,cl);
 const pl=gr.ks.map(k=>{const st=cl.mem.includes(k)?'ok':g.pl[k]?'away':gOwned(k)?'':'no';return `<li class="${st==='ok'?'ok':''}">${P[k].n} <span class="gsci">(${gPSci(k)})</span>${st==='away'?' (planted too far away)':st==='no'?' (not grown yet)':st===''?' (not planted)':''}</li>`}).join('');
 const vis=cur&&cur.l.length?cur.l.map(v=>`<button class="gvn" data-v="${v}" style="border-color:${TIERG[VIS[v].t].col}">${VIS[v].n} <span class="gsci">${gSci(VIS[v].sci)}</span></button>`).join(''):'<span class="sm">No visitors right now.</span>';
 const lu=b.lure?GLURE[b.lure-1]:null,bellN=g.bell[0]===gDay()?g.bell[1]:0,bellP=GP(GBELL.w,GBELL.r)*2**bellN;
 const buffs=[lu&&`${lu.n} waits for the next visitors`,b.op>now&&`Open Field charm for ${Math.ceil((b.op-now)/36e5)} more hours`,b.fb[0]>now&&`Bird feeder (birds ${b.fb[1]}x as likely) for ${Math.ceil((b.fb[0]-now)/36e5)} more hours`,b.ff[0]>now&&`Fruit tray (fruit eaters ${b.ff[1]}x as likely) for ${Math.ceil((b.ff[0]-now)/36e5)} more hours`].filter(Boolean);
 const fm=gFeatM(id,cl),cm=gCatM(id,cl),draws=Object.keys(GCATN).filter(c=>cm[c]>1).map(c=>`${GCATN[c]} x${(+cm[c].toFixed(2))} (${cm.src[c].join(', ')})`);
 gSheet(`<h2 style="color:${gr.col}">${gr.n}</h2><p><b>${sl} visitor slot${sl===1?'':'s'} open.</b> ${cl.n} plants stand together. Every ${Math.ceil(GRQ(gr)/4)} or so opens a slot, and ${GRQ(gr)} different plants open all four and turn the ground into the habitat.</p>
 <p class="sm">Visitors now: ${vis}</p><p class="sm">New visitors arrive in ${gNextIn()}. Chances per slot: Common ${tw.C.toFixed(1)}%, Uncommon ${tw.U.toFixed(1)}%, Rare ${tw.R.toFixed(1)}%, Legendary ${tw.L.toFixed(1)}%.${fm>1?` Habitat features add ${Math.round((fm-1)*100)}% to Rare and Legendary.`:''}</p>
 ${buffs.length?`<p class="sm"><b>Active:</b> ${buffs.join('; ')}.</p>`:''}
 ${draws.length?`<p class="sm"><b>Draws more:</b> ${draws.join('; ')}.</p>`:''}
 <details class="hist"><summary>Plants in this group</summary><ul class="plist">${pl}</ul></details>
 <details class="hist"><summary>Lures for the next visitors</summary><p class="sm">Raises Rare and Legendary chances once. One Lure at a time.</p><div class="gshop">${GLURE.map((l,i)=>`<button class="btn ghost" data-lure="${i}" ${b.lure?'disabled':''}>${l.n}: x${l.m}<small>${gfmt(GP(l.w,l.r))} Seeds</small></button>`).join('')}</div></details>
 <details class="hist"><summary>Feeders for 24 hours</summary><div class="gshop">${GFEED.map((f,i)=>`<button class="btn ghost" data-fb="${i}">${f.n} bird feeder: birds x${f.m}<small>${gfmt(GP(f.w,f.r))} Seeds</small></button><button class="btn ghost" data-ff="${i}">${f.n} fruit tray: fruit eaters x${f.m}<small>${gfmt(GP(f.w,f.r))} Seeds</small></button>`).join('')}</div></details>
 <details class="hist"><summary>Open Field charm</summary><p class="sm">One extra visitor slot, up to 5, from the next visitors on. Needs at least one open slot.</p><div class="gshop">${GOPEN.map((o,i)=>`<button class="btn ghost" data-op="${i}">${o.n}<small>${gfmt(GP(o.w,o.r))} Seeds</small></button>`).join('')}</div></details>
 <details class="hist"><summary>Early bell</summary><p class="sm">New visitors right now. The price doubles with each ring today.</p><div class="gshop"><button class="btn ghost" id="gBell" ${sl?'':'disabled'}>Ring the bell<small>${gfmt(bellP)} Seeds</small></button></div></details>
 <div class="row"><button class="btn alt" id="gGo">Show visitors</button><button class="btn ghost" id="gBookG">Compendium page</button></div>
 <button class="btn ghost" id="gClrG" style="margin-top:8px;width:100%">Clear this group's plants</button>`,el=>{el.querySelector('#gClrG').onclick=()=>gClearAsk(id);
  el.querySelectorAll('[data-v]').forEach(e=>e.onclick=()=>gBookOpen(id,e.dataset.v));
  el.querySelectorAll('[data-lure]').forEach(e=>e.onclick=()=>{const l=GLURE[+e.dataset.lure];gBuy(GP(l.w,l.r),`${l.n} for ${gr.n}`,()=>{gbf(id).lure=+e.dataset.lure+1;gGroupSheet(id)})});
  for(const t of['fb','ff'])el.querySelectorAll(`[data-${t}]`).forEach(e=>e.onclick=()=>{const f=GFEED[+e.dataset[t]];gBuy(GP(f.w,f.r),`${f.n} ${t==='fb'?'bird feeder':'fruit tray'} for ${gr.n}`,()=>{const bb=gbf(id);bb[t]=[Date.now()+864e5,Math.max(f.m,bb[t][0]>Date.now()?bb[t][1]:1)];gGroupSheet(id)})});
  el.querySelectorAll('[data-op]').forEach(e=>e.onclick=()=>{const o=GOPEN[+e.dataset.op];gBuy(GP(o.w,o.r),`Open Field charm (${o.n}) for ${gr.n}`,()=>{const bb=gbf(id);bb.op=Math.max(bb.op,Date.now())+o.h*36e5;gGroupSheet(id)})});
  el.querySelector('#gBell').onclick=()=>gBuy(bellP,`Early bell for ${gr.n}`,()=>{g.bell=[gDay(),bellN+1];const fresh=gRoll(id,gClusters()[id]);gActors();gBang();gGroupSheet(id);if(fresh.length)gToast(`New visitor: ${VIS[fresh[0]].n}.`)});
  el.querySelector('#gGo').onclick=()=>{gSheetClose();if(cl.n){G.camX=cl.cx-G.cw/(2*G.s);gCamClamp();G.ld=1}if(G.acts.some(a=>a.v&&a.v.g===id)){G.fol=null;G.glow={g:id,until:G.t+10}}else gToast(cl.n?`No visitors at ${gr.n} right now. New ones can arrive in ${gNextIn()}.`:`No ${gr.n} plants are in the Grove yet. Plant some together to draw visitors.`)};el.querySelector('#gBookG').onclick=()=>gBookOpen(id)})}
function gGroupsList(){const cls=gClusters(),g=gst();gSheet(`<h2>Groups</h2>${gGroupTabs('g')}${gClrBtn()}<p class="sm">Plants of one group that stand within about a third of a screen of each other draw visitors. New visitors arrive in ${gNextIn()}.${G.wx&&G.wx!=='clear'?` ${G.wx==='storm'?'A thunderstorm':'Rain'} is bringing out rain and storm visitors until then.`:''}</p><div class="glist">${GROUPS.map(gr=>{const cl=cls[gr.id],n=(g.vis[gr.id]&&g.vis[gr.id].l.length)||0;return `<button class="gg" data-g="${gr.id}" style="--gc:${gr.col}"><b>${gr.n}</b><span>${cl.n} of ${GRQ(gr)} together · ${gSlots(gr.id,cl)} slots · ${n} visitor${n===1?'':'s'}</span>${g.nw.some(v=>VIS[v].g===gr.id)?'<i class="gdot">New</i>':''}</button>`}).join('')}</div>`,b=>{gTabsBind(b,gGroupFns);b.querySelectorAll('[data-g]').forEach(e=>e.onclick=()=>gGroupSheet(e.dataset.g))})}
/* shop */
const gTabsRow=(cur,items)=>`<div class="chips gtabs">${items.map(([id,n])=>`<button data-gt="${id}" aria-pressed="${cur===id}">${n}</button>`).join('')}</div>`;
const gTabsBind=(b,fns)=>b.querySelectorAll('[data-gt]').forEach(e=>e.onclick=()=>fns[e.dataset.gt]());
const gPlaceTabs=cur=>gTabsRow(cur,[['p','Plants'],['d','Decorations']]),gPlaceFns={p:()=>gPicker(),d:()=>gDecor()};
const gGroupTabs=cur=>gTabsRow(cur,[['g','Plant groups'],['s','Secrets'],['v','Visitors now']]),gGroupFns={g:()=>gGroupsList(),s:()=>gResSheet(),v:()=>gActiveSheet()};
let gShopTab='hab';
function gShop(tab){if(tab)gShopTab=tab;if(gShopTab==='mus')gShopTab='hab';const g=gst(),lv=g.lv,ex=lv<GLVMAX?GP(lv,10):0,T=gShopTab;let h='';
 if(T==='size')h=`<p class="sm">Your Grove is World ${lv} size, ${GWID()} steps wide, with room for ${gResMax()} secret resident${gResMax()>1?'s':''}.</p>${lv<GLVMAX?`<button class="btn" id="gExp">Grow to World ${lv+1} size<small>${gfmt(ex)} Seeds</small></button>`:'<p class="sm">Your Grove is at its largest.</p>'}`;
 else if(T==='hab')h=`<p class="sm">Placed like plants, in any row. Features in one row can't overlap. Each draws a kind of visitor and raises Rare and Legendary chances for the groups it suits.</p><div class="gshop">${Object.entries(GFEAT).map(([k,f])=>`<button class="btn ghost" data-ft="${k}">${f.n}<small>x${f.m} Rare and Legendary, draws ${GCATN[f.cat]}</small><small>${gfmt(GP(f.w,f.r))} Seeds</small></button>${g.fo[k]?`<button class="btn alt small" data-pf="${k}">Place a ${f.n.toLowerCase()} (${g.fo[k]} waiting)</button>`:''}`).join('')}</div>`;
 else if(T==='bg'){const bgs=[];for(let w=1;w<=20;w++){const own=g.bgs.includes(w),open=gWorldOpen(w),pr=GP(w,10);bgs.push(`<button class="btn ghost" data-bg="${w}" ${!own&&!open?'disabled':''} aria-pressed="${g.bg===w}">${GBGN[w]}<small>${own?(g.bg===w?'In use':'Use'):open?gfmt(pr)+' Seeds':'Opens with World '+w}</small></button>`)}h=`<div class="gshop">${bgs.join('')}</div>`}
 else h=`<p class="sm"><b>Plant sounds</b> play when you tap a plant or a secret brushes past one.</p><div class="gshop"><button class="btn ghost" id="gPsnd" aria-pressed="${g.psnd!==0}">Plant sounds<small>${g.psnd===0?'Off':'On'}</small></button></div><p class="sm">Music has its own button in the Grove menu.</p>`;
 gSheet(`<h2>Grove shop</h2><p class="sm">You have <b>${gfmt(S.seeds)} Seeds</b>. Lures, feeders and charms are on each group's badge, and growth on each plant.</p><div class="chips gtabs">${[['hab','Habitat'],['size','Size'],['bg','Backgrounds']].map(([id,n])=>`<button data-tab="${id}" aria-pressed="${T===id}">${n}</button>`).join('')}</div>${h}`,b=>{
  b.querySelectorAll('[data-tab]').forEach(el=>el.onclick=()=>gShop(el.dataset.tab));
  const e=b.querySelector('#gExp');if(e)e.onclick=()=>gBuy(ex,`Grow the Grove to World ${lv+1} size`,()=>{g.lv++;gFit();gActors();gShop()});
  b.querySelectorAll('[data-bg]').forEach(el=>el.onclick=()=>{const w=+el.dataset.bg;if(g.bgs.includes(w)){g.bg=w;save();G.ld=1;gShop()}else gBuy(GP(w,10),`${GBGN[w]} background`,()=>{g.bgs.push(w);g.bg=w;gShop()})});
  const ps=b.querySelector('#gPsnd');if(ps)ps.onclick=()=>{g.psnd=g.psnd===0?1:0;save();gShop()};
  const lane=k=>GFEAT[k].h>50?0:GFEAT[k].h?1:2;
  b.querySelectorAll('[data-ft]').forEach(el=>el.onclick=()=>{const k=el.dataset.ft,f=GFEAT[k];gBuy(GP(f.w,f.r),f.n,()=>{g.fo[k]=(g.fo[k]||0)+1;gPMStart({f:k,lane:lane(k)})})});
  b.querySelectorAll('[data-pf]').forEach(el=>el.onclick=()=>{const k=el.dataset.pf;gPMStart({f:k,lane:lane(k)})})})}
/* secret residents */
function gResSheet(){const g=gst(),mx=gResMax(),ch=gResChosen();
 gSheet(`<h2>Groups</h2>${gGroupTabs('s')}<p class="sm">Choose who roams your Grove. A World ${g.lv} size Grove has room for <b>${mx}</b>; it grows by one with each expansion from World 3 size, up to all ${GRESALL.length} at World ${GRESALL.length+1} size. Secrets that can't fly or walk are planted from the Plant list instead.</p><p class="sm">${ch.length} of ${mx} chosen.</p>${gNekoRow()}<div class="gshop">${GRESALL.map(k=>{const own=gResOwned(k),on=ch.includes(k),tip=k==='cats'?(S.inv.catsugi?'Plant Neko-sugi first':'Not found yet'):'Not found yet';
  return `<button class="btn ghost" data-r="${k}" ${own?'':'disabled'} aria-pressed="${on}">${own||k==='cats'&&S.inv.catsugi?gResName(k):'???'}<small>${own?(on?'Roaming':ch.length>=mx?'Room is full':'Choose'):tip}</small></button>`}).join('')}</div>`,b=>{gTabsBind(b,gGroupFns);b.querySelectorAll('[data-r]').forEach(el=>el.onclick=()=>{const k=el.dataset.r;if(k==='nk_plant'){gPMStart({k:'catsugi',lane:0});return}let r=gResChosen().slice();if(r.includes(k))r=r.filter(x=>x!==k);else{if(r.length>=gResMax()){gToast('Room is full. Take one out first, or grow the Grove.');return}r.push(k)}g.res=r;save();gActors();G.ld=1;gResSheet()})})}
function gNekoRow(){const g=gst(),own=gOwned('catsugi');if(!own)return'';const pl=!!g.pl.catsugi;return `<h3 class="gh3">Neko-sugi</h3><p class="sm">Plant it as a tree in the back row. While it is planted, 4 cats roam the Grove.</p><div class="row"><button class="btn ghost" data-r="nk_plant" aria-pressed="${pl}">${pl?'Planted':'Plant'}</button></div><h3 class="gh3">Secrets</h3>`}
/* Compendium: a field guide with a ribbon bookmark per tab */
const GVPIC=new Map();function gVPic(v,seen){const key=v.id+(seen?'':'s');if(GVPIC.has(key))return GVPIC.get(key);const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');const sc=v.a==='sauro'?60:v.a==='gbird'&&v.op[0]==='fan'?62:84;g.translate(64,v.a==='sauro'?122:112);g.scale(sc,sc);paper(g,1.5);critter(g,v,v.mv==='f'&&v.a==='bat'?2:0);flat(g);if(v.morph&&seen){g.setTransform(1,0,0,1,0,0);wMorphPx(cv,v.morph)}
 if(!seen){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#5a5040';g.fillRect(0,0,128,128)}const u=cv.toDataURL();GVPIC.set(key,u);return u}
let gBk={tab:'pl',page:null};
const gClrBtn=()=>gst().nw.length?'<button class="btn ghost small gclr" style="margin:4px 0 6px">Mark all as seen</button>':'';
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.gclr');if(!b)return;gst().nw.length=0;save();gBang();document.querySelectorAll('.gdot,#gbRib i,.gclr').forEach(x=>x.remove())});
function gBookOpen(tab,page){if(tab)gBk.tab=tab;gBk.page=page||null;gSheetClose();$('#gbook').classList.add('on');gBookDraw()}
function gBookDraw(){const g=gst(),t=gBk.tab;
 $('#gbRib').innerHTML=[['pl','Plants','#4f9a3f'],...GROUPS.map(gr=>[gr.id,gr.n.split(' ')[0].replace('SEA','Rainforest').replace('Garden','City').replace('Peat','Peat swamp').replace('East','East Asia').replace('Indian','India'),gr.col])].map(([id,n,col])=>`<button class="rib${t===id?' on':''}" data-t="${id}" style="--rc:${col}" aria-label="${id==='pl'?'Plants':GI[id].n}">${n}${id!=='pl'&&g.nw.some(v=>VIS[v].g===id)?'<i>!</i>':''}</button>`).join('');
 $('#gbRib').querySelectorAll('[data-t]').forEach(e=>e.onclick=()=>{gBk={tab:e.dataset.t,page:null};gBookDraw()});
 const pg=$('#gbPage');let h='';
 if(t==='pl'){const all=[...gPlantable()].concat(['catsugi',...SECRES].filter((k,i,a)=>a.indexOf(k)===i&&!gPlantable().has(k)));
  if(gBk.page){const k=gBk.page,u=P[k],own=gOwned(k),inf=PINFO[k]||{},pl=g.pl[k],sec=u.tier==='secret';
   h=`<button class="btn ghost small gback">Back</button><div class="dhead">${gPic(k)}<div><h2>${own||!sec?u.n:'???'}</h2><p class="sm">${own||!sec?gPSci(k):''}</p><span class="tierTag" style="background:${TIERS[u.tier].c}">${TIERS[u.tier].n}</span></div></div>
   ${own||!sec?`<p><b>Native range:</b> ${inf.r||'Found only in Rootbound.'}</p><p>${inf.t||(sec?(gRoams(k)?'A secret plant that roams the Grove once you own it.':'A secret plant that you can plant in your Grove once you own it.'):'')}</p>`:'<p>A secret plant. Find it to learn more.</p>'}
   ${gGroupsOf(k).length?`<p class="sm">Counts toward: ${gGroupsOf(k).map(gChip).join(' ')}</p>`:sec&&gRoams(k)?'<p class="sm">Roams the whole Grove once you own it.</p>':''}
   <p class="sm">${!own?'Not grown yet.':pl?`In your Grove, ${GGROW[pl[2]].n.toLowerCase()}.${k==='catsugi'?' Its 4 cats roam the Grove.':''}`:sec&&gRoams(k)?'Roaming your Grove.':'Not planted yet.'}</p>`}
  else{const got=all.filter(gOwned).length;h=`<h2>Plants</h2><p class="sm">${got} of ${all.length} plants found.</p><div class="bgrid">${all.map(k=>{const own=gOwned(k),sec=P[k].tier==='secret';return `<button data-p="${k}">${gPic(k)}<b>${own||!sec?P[k].sn||P[k].n:'???'}</b>${own||!sec?`<small class="gsci">${gPSci(k)}</small>`:''}</button>`}).join('')}</div>`}}
 else{const gr=GI[t];if(gBk.page){const v=VIS[gBk.page],e=g.log[v.id];const wasNew=g.nw.indexOf(v.id);if(wasNew>=0){g.nw.splice(wasNew,1);save();gBang();setTimeout(gBookDraw,0)}
   h=`<button class="btn ghost small gback">Back</button>${e?`<div class="dhead"><img alt="" src="${gVPic(v,1)}"><div><h2>${v.n}</h2><p class="sm">${gSci(v.sci)}</p><span class="tierTag" style="background:${TIERG[v.t].col}">${TIERG[v.t].n}</span></div></div>
   <p>${v.note}</p><p class="sm"><b>Real size:</b> ${v.real}</p><p class="sm"><b>In the Grove:</b> ${{g:'walks its group\'s rows',c:'climbs its group\'s plants',f:'flies between the treetops',a:'drifts above the plants',w:'stays by the water'}[v.mv]}${v.wx?'. Comes out only in rain and thunderstorms':''}${v.bird?'. Bird feeders draw it':''}${v.fruit?'. Fruit trays draw it':''}.</p>
   <p class="sm"><b>First seen:</b> ${new Date(e[0]*864e5+gTZ()+43200000).toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'})} · <b>Visits:</b> ${e[1]}</p>${gMorphBook(v)}`:`<div class="dhead"><img alt="" src="${gVPic(v,0)}"><div><h2>???</h2><span class="tierTag" style="background:${TIERG[v.t].col}">${TIERG[v.t].n}</span></div></div><p>Not seen yet. ${v.wx?`It comes out in rain or thunderstorms when ${gr.n} plants grow together.`:`Grow ${gr.n} plants together to draw it.`}</p>`}`}
  else{const vs=VBYG[t],ws=VWX[t],seen=vs.filter(v=>g.log[v.id]).length,wseen=ws.filter(v=>g.log[v.id]).length;const tile=v=>{const s=!!g.log[v.id];return `<button data-v="${v.id}">${g.nw.includes(v.id)?'<i class="gdot">New</i>':''}<img alt="" src="${gVPic(v,s)}"><b>${s?v.n:'???'}</b>${s?`<small class="gsci">${gSci(v.sci)}</small><small>${g.log[v.id][1]} visit${g.log[v.id][1]===1?'':'s'}</small>`:''}</button>`};h=`<h2 style="color:${gr.col}">${gr.n}</h2><p class="sm">${seen} of ${vs.length} visitors seen. ${wseen} of ${ws.length} rain and storm visitors seen.</p>`+['L','R','U','C'].map(tr=>{const l=vs.filter(v=>v.t===tr);return `<h3 class="gh3" style="color:${TIERG[tr].col}">${TIERG[tr].n}</h3><div class="bgrid">${l.map(v=>{const s=!!g.log[v.id];return `<button data-v="${v.id}">${g.nw.includes(v.id)?'<i class="gdot">New</i>':''}<img alt="" src="${gVPic(v,s)}"><b>${s?v.n:'???'}</b>${s?`<small class="gsci">${gSci(v.sci)}</small><small>${g.log[v.id][1]} visit${g.log[v.id][1]===1?'':'s'}</small>`:''}</button>`}).join('')}</div>`}).join('')+`<h3 class="gh3" style="color:#3a5a8a">Rain and storm visitors</h3><p class="sm">They come out only while it rains or storms.</p><div class="bgrid">${['L','R','U','C'].map(tr=>ws.filter(v=>v.t===tr).map(tile).join('')).join('')}</div>`}}
 pg.innerHTML=(gBk.page?'':gClrBtn())+h;pg.scrollTop=0;pg.querySelectorAll('[data-p]').forEach(e=>e.onclick=()=>{gBk.page=e.dataset.p;gBookDraw()});pg.querySelectorAll('[data-v]').forEach(e=>e.onclick=()=>{gBk.page=e.dataset.v;gBookDraw()});const bk=pg.querySelector('.gback');if(bk)bk.onclick=()=>{gBk.page=null;gBookDraw()}}
$('#gbX').onclick=()=>{$('#gbook').classList.remove('on');G.ld=1};$('#gbook').addEventListener('click',e=>{if(e.target.id==='gbook')$('#gbX').click()});
const gMenu=(on)=>{const m=$('#gMenu');m.hidden=on==null?!m.hidden:!on;$('#gMenuB').setAttribute('aria-expanded',String(!m.hidden))};
$('#gMenuB').onclick=()=>gMenu();$('#gMenu').addEventListener('click',()=>gMenu(false));
$('#gGround').onclick=gToGround;$('#gZt').onclick=()=>{const z=$('#gZoom');z.hidden=!z.hidden;$('#gZt').setAttribute('aria-pressed',String(!z.hidden));gSyncSlider()};
$('#gBook').onclick=()=>gBookOpen();$('#gActive').onclick=gActiveSheet;$('#gPlant').onclick=gPicker;$('#gShop').onclick=()=>gShop();$('#gGroups').onclick=gGroupsList;$('#gSet').onclick=settings;
$('#groveBack').onclick=()=>{groveStop();show('home')};$('#goGrove').onclick=()=>{show('grove');groveStart()};
$('#gzs').oninput=e=>gZoom(G.minS*Math.pow(G.maxS/G.minS,e.target.value/1000));$('#gzi').onclick=()=>gZoom(G.s*1.35);$('#gzo').onclick=()=>gZoom(G.s/1.35);
gBang();

