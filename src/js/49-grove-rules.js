/*§§ =========================================================================
   49. The Grove: rules, prices, state, habitat ground    (src/js/49-grove-rules.js)
   GROUPS lookup, sizes and prices (GP, GFEED, GLURE...), gst() = the
   Grove state stored in S.grove, visitor rolling (gRoll, gTierW),
   habitat ground that switches on at a fixed number of unique plants
   (GHAB, gHabFull).
   ========================================================================= §§*/
/* ---------- the Grove: rules, prices and state ---------- */
const GI={};GROUPS.forEach((g,i)=>{g.i=i;GI[g.id]=g});
const GCOLW=420,GLANE=[{y:GY+2,s:.9,n:'Back'},{y:GY+24,s:.95,n:'Middle'},{y:GY+46,s:1,n:'Front'}];
const GRUN=w=>STAGES[(w-1)*8+3].seeds;
/* every price is runs of one world's Stage x-4, plus the 20% the owner added on Dec 21 */
const GP=(w,r)=>Math.round(GRUN(w)*r*1.2);
const GLURE=[{n:'Lure I',m:1.2,w:1,r:2},{n:'Lure II',m:1.4,w:4,r:3},{n:'Lure III',m:1.7,w:7,r:4},{n:'Lure IV',m:2,w:10,r:6}];
const GFEED=[{n:'Small',m:1.5,w:3,r:3},{n:'Large',m:2.5,w:8,r:4}];
const GOPEN=[{n:'6 hours',h:6,w:8,r:5},{n:'24 hours',h:24,w:10,r:10}];
const GBELL={w:6,r:2};
/* habitat features: m = Rare and Legendary multiplier (a group counts its 2 strongest), cat/am = a kind of visitor it draws,
   bw = half the width of its base (features in one row can't overlap by more than 4 steps), h = height for draw order (0 = flat on the ground) */
const GFEAT={
 litter:{n:'Leaf litter heap',m:1.05,w:3,r:4,cat:'bug',am:1.5,bw:24,h:0,g:['sr','kg','ps','ea','nt','bo','au','tr','cy','me','kt']},
 sand:{n:'Sand patch',m:1.05,w:4,r:4,cat:'herp',am:1.5,bw:32,h:0,g:['ds','mg','in']},
 bath:{n:'Bird bath',m:1.05,w:4,r:4,cat:'bird',am:1.5,bw:14,h:24,g:['gc','kg','ea','in']},
 log:{n:'Log',m:1.1,w:5,r:4,cat:'bug',am:1.5,bw:36,h:0,g:['sr','gc','cf','tn','an','bo','au','tr','pr','cy','me','kt']},
 rock:{n:'Rock pile',m:1.1,w:5,r:4,cat:'herp',am:1.5,bw:28,h:0,g:['ds','tn','cf','in','an']},
 hotel:{n:'Insect hotel',m:1.1,w:5,r:5,cat:'fly',am:1.5,bw:12,h:40,g:['kg','gc','ea','nt']},
 mound:{n:'Termite mound',m:1.1,w:6,r:5,cat:'mam',am:1.5,bw:16,h:44,g:['sr','ds','in','nt','bo','au','pr','kt']},
 nest:{n:'Nest box',m:1.1,w:6,r:5,cat:'bird',am:1.5,bw:8,h:60,g:['gc','kg','ea','tn','sr','bo','au','tr','pr','cy','me','al','kt']},
 fountain:{n:'Bamboo water fountain',m:1.15,w:7,r:5,cat:'water',am:1.5,bw:18,h:30,g:['ea','kg']},
 mud:{n:'Mud wallow',m:1.15,w:7,r:5,cat:'mam',am:1.5,bw:40,h:0,g:['sr','ps','in','mg','bo','au','pr','kt']},
 lantern:{n:'Lantern',m:1.15,w:8,r:5,cat:'fly',am:1.5,bw:14,h:72,g:['ea','gc','kg','cf']},
 salt:{n:'Salt lick',m:1.15,w:8,r:5,cat:'mam',am:1.5,bw:15,h:0,g:['sr','ps','ds','tn','in','bo','au','pr','al','kt']},
 stream:{n:'Stream',m:1.2,w:9,r:6,cat:'water',am:1.5,bw:70,h:0,g:['mg','ps','sr','cf','nt','ea','bo','tr','al','cy','pr','kt']},
 snag:{n:'Dead snag',m:1.2,w:9,r:6,cat:'bird',am:1.5,bw:16,h:110,g:['sr','ps','tn','an','cf','ds','bo','au','tr','al','pr','vo','cy','kt']},
 pond:{n:'Pond',m:1.25,w:10,r:6,cat:'water',am:1.5,bw:46,h:0,g:['mg','ps','kg','ea','in','nt']},
 spring:{n:'Hot spring',m:1.3,w:10,r:8,cat:'mam',am:2,bw:44,h:0,g:['ea','tn','cf']},
 fossil:{n:'Fossil bed',m:1.3,w:10,r:8,cat:'herp',am:2,bw:34,h:0,g:['an','ds']}};
const GCATN={bird:'birds',fruit:'fruit eaters',nectar:'nectar feeders',bug:'small crawlers',herp:'reptiles and frogs',fly:'flying insects and bats',mam:'mammals',water:'water animals',climb:'climbers'};
const gCats=v=>{const a=v.a,o=v.op[0],c=[];if(v.bird||a==='bird'||a==='gbird'||a==='wader')c.push('bird');if(v.fruit)c.push('fruit');
 if((a==='bird'&&(o==='n'||o==='hum'))||a==='bfly'||(a==='bug'&&o==='bee'))c.push('nectar');if(['bug','beetle','seg','worm','spider','scorp','snail','stick','crab'].includes(a))c.push('bug');
 if(['lizard','snake','frog','turtle','croc'].includes(a))c.push('herp');if(a==='bfly'||a==='dfly'||a==='bat'||(a==='bug'&&['glow','fly','bee','cicada'].includes(o)))c.push('fly');
 if(a==='quad'||a==='primate')c.push('mam');if(v.mv==='w'||['frog','croc','fish','wader'].includes(a)||o==='otter'||o==='capy')c.push('water');if(v.mv==='c')c.push('climb');return c};
const GGROW=[{n:'Young'},{n:'Mature',w:3,r:3},{n:'Flowering',w:6,r:4},{n:'Fruiting',w:9,r:5}];
const GBGN=['','The City','Golden Hill','Sakura Valley','Dustwind Oasis','Emerald Canopy','Blackwater Swamp','Cloud Forest','Limestone Karst','Frostbite Tundra','Primeval Basin','Heart of Borneo','Fire Country','Sunken Coast','Redwood Giants','High Alpine','Fynbos Coast','Volcanic Island','Prairie and Steppe','Kelp Forest','Overgrown Megacity'];
const GGROUND=[0,['#c8b48e','#8cc063'],['#c8b48e','#7fae5a'],['#c8b48e','#9ac070'],['#e4c88e','#c8b070'],['#9a7a4a','#5e9a48'],['#5e6a48','#4a7a52'],['#7a6a4a','#5a8a4a'],['#6a6a6a','#6a8a6a'],['#dce8f2','#c0d4e4'],['#7a6a3a','#5a7a2a'],['#8a4a2a','#3a7a4a'],['#a8803e','#8c8a48'],['#7a6a4a','#5a8a5a'],['#6a5238','#4a7a40'],['#8a8a88','#7a8a70'],['#c0804e','#a0a460'],['#3a2c2a','#4a5a42'],['#6a4a30','#b8a054'],['#c8b88a','#a8b880'],['#6a6a70','#5a7a52']];
/*§ gst(): the Grove state, stored on S.grove (level, planted plants pl, features ft, visitors vis, Dewdrop/Well data...). Creates missing fields so old saves load. */
const gst=()=>{const g=S.grove||(S.grove={});if(!g.lv)g.lv=1;g.pl=g.pl||{};g.ft=g.ft||[];g.fo=g.fo||{};g.bg=g.bg||1;g.bgs=g.bgs||[1];g.vis=g.vis||{};g.log=g.log||{};g.nw=g.nw||[];g.bf=g.bf||{};g.bell=g.bell||[0,0];g.dp=g.dp||[];g.gs=g.gs||{};delete g.nekoR;return g};
/* decor copies: one more copy of a plant for each potential level from 1 to 3; copies are for looks only */
const gCopies=k=>{if(!gOwned(k)||!P[k]||P[k].tier==='secret')return gOwned(k)?1:0;let p=0;try{p=potOf(k)||0}catch(e){p=(S.inv[k]&&S.inv[k].pot)||0}return 1+Math.min(3,p)};
const gPlaced=k=>{const g=gst();return (g.pl[k]?1:0)+g.dp.filter(d=>d[0]===k).length};
const gStage=k=>{const g=gst();return g.pl[k]?g.pl[k][2]:(g.gs[k]||0)};
/* each decor copy has its own growth (d[3]) and form (d[4]); old copies without one follow the main plant's growth */
const dSt=d=>d[3]!=null?d[3]:gStage(d[0]),dFm=d=>d[4]||'auto',gFm=k=>(gst().fm||{})[k]||'auto';
/* the size shown can be any stage up to the one bought (free to change); bonuses use the stage bought */
const gVis=k=>{const s=gStage(k),h=(gst().sh||{})[k];return h!=null?Math.min(h,s):s},dVis=d=>{const s=dSt(d);return d[5]!=null?Math.min(d[5],s):s};
/* growth bonuses use a plant's single most-grown copy, never several */
const gBest=k=>{const g=gst();let b=g.pl[k]?g.pl[k][2]:0;for(const d of g.dp)if(d[0]===k)b=Math.max(b,dSt(d));return b};
/* Mythic forms the player has unlocked, plus "by growth" (the old behaviour) */
const GFMN={auto:'By growth',normal:'Base',flowering:'Bloom',fruiting:'Fruit',shoots:'Shoots'};
function gForms(k){const f=FORMS[k];if(!f)return[];let p=0;try{p=potOf(k)}catch(e){}return['auto','normal',...Object.keys(f).filter(x=>x!=='normal'&&DRAW[f[x]]&&p>=(FORM_UNLOCK[x]!=null?FORM_UNLOCK[x]:3))]}
function gClearPlants(gid){const g=gst(),ks=gid?GI[gid].ks:Object.keys(g.pl);let n=0;for(const k of ks){if(g.pl[k]){g.gs[k]=g.pl[k][2];delete g.pl[k];n++}}const before=g.dp.length;g.dp=g.dp.filter(d=>!ks.includes(d[0]));n+=before-g.dp.length;if(g.ap){if(gid)delete g.ap[gid];else g.ap={}}save();G.cls=gClusters();gActors();G.ld=1;return n}
const GLVMAX=20,GWID=()=>1000+(gst().lv-1)*400;
const gTZ=()=>new Date().getTimezoneOffset()*6e4,GW6=()=>Math.floor((Date.now()-gTZ())/216e5),gDay=()=>Math.floor((Date.now()-gTZ())/864e5);
const gWorldOpen=w=>w<=1||!!S.clr[(w-1)*8-1];
const gfmt=n=>Math.round(n).toLocaleString('en-US');
const gbf=id=>{const g=gst();return g.bf[id]||(g.bf[id]={lure:0,op:0,fb:[0,1],ff:[0,1]})};
const gLaneOf=k=>{if(k==='catsugi')return 0;const b=gbb(gDK(k,0)),h=b.h||-b.y0;return h<=58?2:h>=120?0:1};
const gDK=(k,st,fm)=>{if(GSEAT[k]&&DRAW[GSEAT[k]])return GSEAT[k];const f=FORMS[k];if(fm&&fm!=='auto'&&f){if(fm==='normal')return P[k].drawAs||k;const d=f[fm];if(d&&DRAW[d])return d}if(st>=2&&f){const d=st===2?f.flowering:(f.fruiting||f.shoots||f.flowering);if(d&&DRAW[d])return d}return P[k].drawAs||k};
const gOV=(k,st,fm)=>st>=2&&gDK(k,st,fm)===(P[k].drawAs||k)?st:0;
const gPlantable=()=>GROUPS.reduce((s,g)=>{g.ks.forEach(k=>s.add(k));return s},new Set());
const gOwned=k=>!!S.inv[k];
const gGroupsOf=k=>GROUPS.filter(g=>g.ks.includes(k));
function gClusters(ex){const g=gst(),pos={};for(const k in g.pl)pos[k]=g.pl[k][1];if(ex){if(ex.k)pos[ex.k]=ex.x}
 const out={};for(const gr of GROUPS){const xs=gr.ks.filter(k=>pos[k]!=null).map(k=>[pos[k],k]).sort((a,b)=>a[0]-b[0]);let best=null;
  for(let i=0,j=0;j<xs.length;j++){while(xs[j][0]-xs[i][0]>GCOLW)i++;const n=j-i+1;if(!best||n>best.n)best={n,i,j}}
  if(!best){out[gr.id]={n:0,slots:0,planted:0,mem:[]};continue}
  const mem=xs.slice(best.i,best.j+1).map(a=>a[1]),x0=xs[best.i][0],x1=xs[best.j][0];
  out[gr.id]={n:best.n,planted:xs.length,mem,x0,x1,cx:(x0+x1)/2,slots:Math.min(4,Math.floor(4*best.n/GRQ(gr)+1e-9))}}
 return out}
const gOpenOn=id=>gbf(id).op>Date.now();
const gSlots=(id,cl)=>cl.slots>0&&gOpenOn(id)?Math.min(5,cl.slots+1):cl.slots;
function gFeatM(id,cl){if(!cl||!cl.n)return 1;const ms=gNear(id,cl).map(f=>GFEAT[f[0]].m).sort((a,b)=>b-a).slice(0,2);return ms.reduce((a,b)=>a*b,1)}
const gNear=(id,cl)=>gst().ft.filter(f=>GFEAT[f[0]]&&GFEAT[f[0]].g.includes(id)&&Math.abs(f[1]-cl.cx)<=GCOLW/2+60);
/* how strongly each kind of visitor is drawn: feeders, habitat features and growth stages in the group's biggest cluster */
function gCatM(id,cl){const b=gbf(id),now=Date.now(),m={},src={};const mul=(c,x,why)=>{m[c]=(m[c]||1)*x;(src[c]=src[c]||[]).push(why)};
 if(b.fb[0]>now)mul('bird',b.fb[1],'bird feeder');if(b.ff[0]>now)mul('fruit',b.ff[1],'fruit tray');
 if(cl&&cl.n){for(const f of gNear(id,cl)){const F=GFEAT[f[0]];mul(F.cat,F.am,F.n.toLowerCase())}
  const g=gst();let fl=0,fr=0,ma=0;for(const k of cl.mem){const st=gBest(k);if(st>=1)ma++;if(st===2)fl++;if(st===3)fr++}
  if(fl)mul('nectar',Math.min(2.5,1.25**fl),fl+' flowering plant'+(fl>1?'s':''));if(fr)mul('fruit',Math.min(2.5,1.25**fr),fr+' fruiting plant'+(fr>1?'s':''));if(ma)mul('climb',Math.min(2,1.1**ma),ma+' grown plant'+(ma>1?'s':''))}
 for(const c in m)m[c]=Math.min(3,m[c]);m.src=src;return m}
function gTierW(id,cl,lureOverride){const b=gbf(id),lm=lureOverride!=null?lureOverride:(b.lure?GLURE[b.lure-1].m:1);let m=lm*gFeatM(id,cl);let R=TIERG.R.p*m,L=TIERG.L.p*m;if(R+L>60){const f=60/(R+L);R*=f;L*=f}const rest=100-R-L,cu=TIERG.C.p+TIERG.U.p;return{C:rest*TIERG.C.p/cu,U:rest*TIERG.U.p/cu,R,L}}
function gRoll(id,cl){const g=gst(),b=gbf(id),sl=gSlots(id,cl),tw=gTierW(id,cl),now=Date.now();const pool0={C:[],U:[],R:[],L:[]};for(const v of VBYG[id])pool0[v.t].push(v);const wx=gWx(GW6()),wpool={C:[],U:[],R:[],L:[]};for(const v of VWX[id])wpool[v.t].push(v);const tws=wx==='storm'?Object.assign({},tw,{R:tw.R*1.5,L:tw.L*1.5}):tw;
 const cm=gCatM(id,cl),got=[];
 for(let s=0;s<sl;s++){const uw=wx!=='clear'&&Math.random()<GWXS[wx]&&Object.values(wpool).some(a=>a.length),pool=uw?wpool:pool0,tw2=uw?tws:tw;const ts=Object.keys(pool).filter(t=>pool[t].length);if(!ts.length)break;let r=Math.random()*ts.reduce((a,t)=>a+tw2[t],0),t=ts[ts.length-1];for(const q of ts){r-=tw2[q];if(r<=0){t=q;break}}
  const arr=pool[t],ws=arr.map(v=>Math.min(4,gCats(v).reduce((m,c)=>m*(cm[c]||1),1)));let r2=Math.random()*ws.reduce((a,c)=>a+c,0),i=0;for(;i<arr.length-1;i++){r2-=ws[i];if(r2<=0)break}got.push(arr[i].id);arr.splice(i,1)}
 if(sl>0&&b.lure)b.lure=0;g.vis[id]={w:GW6(),l:got,s:sl,wx};const d=gDay(),fresh=[];
 for(const vid of got){const e=g.log[vid];if(e)e[1]++;else{g.log[vid]=[d,1];if(!g.nw.includes(vid))g.nw.push(vid);fresh.push(vid)}}g.vis[id].mo=gDewArrive(id,got,fresh,wx);return fresh}
function gCheck(){const g=gst(),w=GW6(),cls=gClusters();let fresh=[],ch=0;for(const gr of GROUPS){const cur=g.vis[gr.id],cl=cls[gr.id],sl=gSlots(gr.id,cl);
  if(!cur||cur.w!==w||(cur.s===0&&sl>0)){fresh=fresh.concat(gRoll(gr.id,cl));ch=1}}
 if(ch){save();gActors();gBang();if(G.on)gWxApply()}const dg=G.on?(G.dewGain||0):0,dt=dg?` +${dg} Dewdrops.`:'',mn=G.on?(G.morphNew||[]):[];if(G.on){G.dewGain=0;G.morphNew=[]}if(ch)gRefresh();
 if(mn.length&&G.on){const [vid,mt]=mn[0].split('~');gToast(`A rare colour form is visiting: ${gMorphName(VIS[vid],mt)}.${dt} Tap here to see it.`,()=>gFocusV(vid))}
 else if(fresh.length&&G.on)gToast((fresh.length===1?`New visitor: ${VIS[fresh[0]].n} (${VIS[fresh[0]].sci}).`:`${fresh.length} new visitors arrived.`)+dt+(fresh.length===1?' Tap here to see it.':' Tap here to see them.'),fresh.length===1?()=>gFocusV(fresh[0]):gActiveSheet);
 else if(ch&&G.on&&G.wx!=='clear')gToast((G.wx==='storm'?'A thunderstorm rolls over the Grove. Storm visitors are out.':'Rain is falling on the Grove. Rain visitors are out.')+dt);
 else if(dg)gToast(`Visitors brought ${dg} Dewdrops.`,gActiveSheet);return ch}
function gNextIn(){const ms=(GW6()+1)*216e5+gTZ()-Date.now();const h=Math.floor(ms/36e5),m=Math.ceil(ms%36e5/6e4);return h?`${h} h ${m} min`:`${m} min`}
function gBang(){const n=gst().nw.length;document.querySelectorAll('.gBang').forEach(e=>e.style.display=n?'':'none');const ac=document.getElementById('gActCnt');if(ac){const m=G.acts?G.acts.filter(a=>a.v).length:0;ac.textContent=m;ac.style.display=m?'':'none'}}
function gBuy(price,what,fn){if(S.seeds<price){modal(`<h2>Not enough Seeds</h2><p>${what} costs ${gfmt(price)} Seeds. You have ${gfmt(S.seeds)}.</p>`,[['OK','',()=>{}]]);return}
 modal(`<h2>${what}</h2><p>Spend <b>${gfmt(price)} Seeds</b>? You have ${gfmt(S.seeds)}.</p>`,[['Buy','',()=>{S.seeds-=price;fn();save();gRefresh();play('open',200)}],['Cancel','ghost',()=>{}]])}
/* Grove music: the start theme or any world track the player has opened, or none */
const GMUS=[['auto','Grove weather: Morning Dew, or Rain on Leaves when it rains',1],['g_dew','Grove: Morning Dew',1],['g_rain','Grove: Rain on Leaves',1],['s_pond','Grove: Moonlit Pond',1],['s_hammock','Grove: Hammock Sway',1],['s_banyan','Grove: Banyan Lullaby',1],['s_seeds','Grove: Sleeping Seeds',1],['s_roofrain','Grove: Night Rain on the Roof',1],['start','Start theme',1],['w1','World 1: The City',1],['w2','World 2: Golden Hill Estate',2],['w3','World 3: Sakura Valley',3],['w4','World 4: Dustwind Oasis',4],['w5','World 5: Emerald Canopy',5],['w6','World 6: Blackwater Swamp',6],['w7','World 7: Cloud Forest',7],['w8','World 8: Limestone Karst',8],['w11','World 11: Heart of Borneo',11],['off','No music',1]];
/* Music modes: wx = weather default, one = a single song, seq / rnd = playlist in order or shuffled, off */
function gMMode(g){return g.mm||(g.mus==='off'?'off':(g.mus&&g.mus!=='auto')?'one':'wx')}
function gPlList(g){return GMUS.filter(m=>m[0]!=='auto'&&m[0]!=='off'&&gWorldOpen(m[2])&&(g.mpl||[]).includes(m[0])).map(m=>m[0])}
function gPlNext(){const g=gst(),L=gPlList(g),c=MUS.cur();if(!L.length)return null;if(L.length===1)return L[0];if(gMMode(g)==='rnd'){let n;do n=L[Math.floor(Math.random()*L.length)];while(n===c);return n}const i=L.indexOf(c);return L[(i+1)%L.length]}
function gMusic(){const g=gst(),md=gMMode(g);MUS.loopCb=null;let m;
 if(md==='off'){MUS.want(null);return}
 if(md==='seq'||md==='rnd'){const L=gPlList(g);if(L.length){MUS.loopCb=(id,n)=>{if(n>=2&&G.on&&document.getElementById('grove').classList.contains('on')){const nx=gPlNext();if(nx&&nx!==id)MUS.want(nx)}};const c=MUS.cur();m=L.includes(c)?c:(md==='rnd'?L[Math.floor(Math.random()*L.length)]:L[0]);MUS.want(m);return}}
 m=md==='one'?g.mus:'auto';if(m==='auto'||!m)m=gWx(GW6())==='clear'?'g_dew':'g_rain';MUS.want(m)}
/* features in one row can't overlap by more than 4 steps at their base */
function gFeatBlock(ty,x,lane,skip){const F=GFEAT[ty],ft=gst().ft;for(let i=0;i<ft.length;i++){if(i===skip)continue;const f=ft[i],G2=GFEAT[f[0]];if(!G2||f[2]!==lane)continue;if(Math.abs(f[1]-x)<F.bw+G2.bw-4)return G2}return null}
/* secret residents: the player picks who roams; how many depends on the Grove's size */
/* only secrets that fly or have legs roam; the rest are planted in their habitat like Neko-sugi */
const GRESALL=['gaia','driftbloom','trex','tidewalker'].filter(k=>SECRES.includes(k));
const gRoams=k=>GRESALL.includes(k)||k===GKET;
/* The Ketapang floats over the Grove as a resident of its own: no habitat, no place to give up, once you own it */
const GKET='theketapang';
const GSEAT={windmill:'windmillseat'};
const gResMax=()=>{const lv=gst().lv;return lv<=2?1:Math.min(GRESALL.length,lv-1)};
const gResOwned=k=>k==='cats'?!!(S.inv.catsugi&&gst().pl.catsugi):!!(S.inv[k]&&DRAW[k]);
const gResName=k=>k==='cats'?"Neko-sugi's cats":P[k].n;
function gResChosen(){const g=gst(),mx=gResMax(),L=(g.res||GRESALL.filter(gResOwned)).filter(k=>GRESALL.includes(k)&&gResOwned(k)).slice(0,mx);if(gResOwned(GKET))L.push(GKET);return L}
/* Neko-sugi: planted as a tree in the back row, or its cats roam free (no resident place). One at a time. */

/* ---------- the Grove: habitat ground. A group with every one of its plants growing together paints its own soil
   from its first plant to its last, with soft ends. Where two finished habitats overlap, the ground blends across. ---------- */
/* habitat ground needs this many unique plants of the group, fixed so adding plants never turns an active habitat off */
const GRQ=gr=>Math.min(gr.ks.length,GHREQ[gr.id]||gr.ks.length);
const GHREQ={mg:8,sr:10,kg:15,gc:9,ps:13,ea:16,in:5,nt:10,ds:10,cf:18,tn:9,an:12,bo:10,au:7,tr:8,al:8,me:8,vo:7,pr:7,kr:8,cy:8,kt:8};
const GHAB={
 mg:{b:'#4f4434',d:'#3a3226',k:['pud','pneu','mudr','pud','hole','pneu','shell','mudr'],den:.95,st:11},
 sr:{b:'#7a5230',d:'#563a22',k:['pile','pile','pile','root','pile','sprout'],den:.97,st:9},
 kg:{b:'#9a5e38',d:'#7a4628',k:['clod','tuft','tuft','peb','clod','tuft','fleaf'],den:.95,st:10},
 gc:{b:'#6aa84a',d:'#4e8a36',k:['tuft','clover','flw','tuft','clover','flw','peb'],den:.95,st:9,mow:1},
 ps:{b:'#2f2822',d:'#211b16',k:['tea','cush','pile','tea','cush','sprout'],den:.95,st:10,pal:['#4a2a18','#3a2414','#5a3a1e','#6a4a26','#4e5a26']},
 ea:{b:'#5c8a4a',d:'#46723a',k:['cush','petal','petal','cush','petal','peb'],den:.95,st:9},
 in:{b:'#b0703c',d:'#8a5428',k:['crack','dry','crack','peb','dry','clod'],den:.95,st:10},
 nt:{b:'#3e3222',d:'#2c2318',k:['pile','fern','cush','pile','fern'],den:.96,st:9,pal:['#5a3a1a','#3e2a14','#6a7a2a','#4a6a24','#7a5226','#2e4a1e']},
 ds:{b:'#e2c890',d:'#c8aa70',k:['rip','rip','peb','rip','dune','peb'],den:.95,st:10},
 cf:{b:'#4c6a3c',d:'#3a5430',k:['cush','fern','dew','cush','mist','fern'],den:.95,st:10},
 tn:{b:'#eef2f6',d:'#c8d4de',k:['drift','rock','lichen','drift','peb'],den:.93,st:11},
 an:{b:'#3e3430',d:'#2c2522',k:['rock','fern','horse','amber','crack','fern'],den:.95,st:10},
 bo:{b:'#5a4430',d:'#3e2e20',k:['pile','fern','root','pile','sprout','fern'],den:.97,st:9},
 au:{b:'#a0502a',d:'#7a3a1e',k:['dry','tuft','peb','crack','tuft','rock'],den:0.9,st:10},
 tr:{b:'#4a3a28',d:'#2e2418',k:['fern','pile','root','fern','sprout','pile'],den:0.97,st:9},
 al:{b:'#7a7a76',d:'#5a5a58',k:['rock','lichen','drift','peb','rock','lichen','dew'],den:0.9,st:10},
 me:{b:'#b09a62',d:'#8a7648',k:['tuft','peb','dry','petal','tuft','rock'],den:0.92,st:10},
 vo:{b:'#2a2828',d:'#1a1818',k:['rock','crack','peb','amber','rock','lichen'],den:0.95,st:10},
 pr:{b:'#9a8a3a',d:'#7a6c2a',k:['tuft','tuft','flw','dry','tuft','clover'],den:0.93,st:10},
 kr:{b:'#c8b888',d:'#a89868',k:['shell','rip','peb','shell','dune','sprout'],den:0.95,st:10},
 cy:{b:'#7a7a7e',d:'#5a5a60',k:['crack','peb','tuft','clover','crack','flw'],den:0.93,st:9},
 kt:{b:'#7a3a2c',d:'#5a2c22',k:['pile','petal','pile','root','petal','sprout','peb'],den:.97,st:9,pal:['#7a2a22','#5a2a20','#8a3a28','#4a3022','#9a4a2a']}};
/* the habitat list is worked out once per redraw: Grove X asks for it for every blade of grass */
function gHabFull(cls){if(G.hfM&&G.hfM.c===cls)return G.hfM.v;const v=gHabFull0(cls);if(G.hfOn)G.hfM={c:cls,v};return v}
function gHabFull0(cls){const out=[];for(const gr of GROUPS){const cl=cls[gr.id];if(cl&&cl.n&&cl.n>=Math.min(gr.ks.length,GHREQ[gr.id]||gr.ks.length)&&GHAB[gr.id])out.push({gr,a:cl.x0-70,b:cl.x1+70})}
 /* decor copies of the group's plants stretch an active habitat: each copy within reach of an edge pushes it out (the unique plants still decide whether it is active) */
 const dp=gst().dp;if(dp.length)for(const h of out){const xs=dp.filter(d=>h.gr.ks.includes(d[0])).map(d=>d[2]).sort((p,q)=>p-q);if(!xs.length)continue;let ch=1;while(ch){ch=0;for(const x of xs){if(x-70<h.a&&x+70>=h.a-120){h.a=x-70;ch=1}if(x+70>h.b&&x-70<=h.b+120){h.b=x+70;ch=1}}}}
 return out}
function gHabW(h,x){const F=60,d=Math.min(x-h.a,h.b-x);return d<=0?0:Math.min(1,d/F)}
function gHabGround(c,cls){const L=gHabFull(cls);if(!L.length)return;const s=G.s,y0=GLANE[0].y-12,yb=GLANE[2].y+48,Wd=GWID();
 const xa=Math.max(0,G.camX-20),xb=Math.min(Wd,G.camX+G.cw/s+20),ST=Math.max(6,Math.ceil(2.5/s));
 const grads=L.map(h=>{const g=c.createLinearGradient(0,gY(y0),0,gY(yb));g.addColorStop(0,GHAB[h.gr.id].b);g.addColorStop(.7,GHAB[h.gr.id].b);g.addColorStop(1,GHAB[h.gr.id].d);return g});
 // strength T is the strongest soft edge; shares follow how deep inside each habitat a point sits
 const wAt=x=>{const f=L.map(h=>gHabW(h,x)),dep=L.map(h=>Math.max(0,Math.min(x-h.a,h.b-x)));const T=Math.max(...f),sd=dep.reduce((p,q)=>p+q,0)||1;return dep.map(d=>T*d/sd)};
 const xs=[],T=[],al=L.map(()=>[]);for(let x=Math.floor(xa/ST)*ST;x<=xb+ST;x+=ST)xs.push(x);
 if(!xs.length)return; // camera past the end of the Grove: nothing to paint (an empty list made the gradient coordinates NaN)
 for(const x of xs){const f=L.map(h=>gHabW(h,x)),dep=L.map(h=>Math.max(0,Math.min(x-h.a,h.b-x))),sd=dep.reduce((p,q)=>p+q,0);T.push(Math.max(...f));let rem=1;
  for(let i=L.length-1;i>=0;i--){const sh=sd?dep[i]/sd:0;al[i].push(rem>1e-4?Math.min(1,sh/rem):0);rem-=sh}}
 // every habitat is painted opaque, mixed by share, then the whole mix gets the soft ends and the fade into the subsoil
 const cv=c.canvas,mk=()=>{const o=document.createElement('canvas');o.width=cv.width;o.height=cv.height;return o};if(!G.habC||G.habC.width!==cv.width||G.habC.height!==cv.height){G.habC=mk();G.habM=mk()}
 const q=G.habC.getContext('2d'),m=G.habM.getContext('2d'),X0=gX(xs[0]),X1=gX(xs[xs.length-1]),Ya=gY(y0),Yb=gY(yb),hmask=(ctx,arr)=>{const hg=ctx.createLinearGradient(X0,0,X1,0);arr.forEach((v,j)=>hg.addColorStop(Math.min(1,j/(xs.length-1)),'rgba(0,0,0,'+v.toFixed(3)+')'));return hg};
 /* only the strip the habitat ground covers is cleared and copied (plus where it was last frame): full-screen passes per habitat made every redraw crawl once many habitats were active */
 const dp0=G.dpr,RX=Math.max(0,Math.floor(X0*dp0)-2),RY=Math.max(0,Math.floor(Ya*dp0)-2),RX2=Math.min(cv.width,Math.ceil(X1*dp0)+2),RY2=Math.min(cv.height,Math.ceil(Yb*dp0)+2),pr=G.habR||[RX,RY,RX2,RY2],UX=Math.min(RX,pr[0]),UY=Math.min(RY,pr[1]),UW=Math.max(RX2,pr[2])-UX,UH=Math.max(RY2,pr[3])-UY;G.habR=[RX,RY,RX2,RY2];
 m.setTransform(1,0,0,1,0,0);m.globalCompositeOperation='source-over';m.clearRect(UX,UY,UW,UH);m.setTransform(c.getTransform());
 for(let i=0;i<L.length;i++){if(!al[i].some(v=>v>.003))continue;q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.clearRect(UX,UY,UW,UH);q.setTransform(c.getTransform());
  q.fillStyle=grads[i];q.fillRect(X0,Ya,X1-X0,Yb-Ya);if(GHAB[L[i].gr.id].mow&&!(GXH.a&&GXH.a.deco)){q.fillStyle='rgba(255,255,255,.10)';for(let x=Math.floor(Math.max(L[i].a,xa)/56)*56;x<Math.min(L[i].b,xb);x+=56)q.fillRect(gX(x),Ya,28*s,Yb-Ya)}q.globalCompositeOperation='destination-in';q.fillStyle=hmask(q,al[i]);q.fillRect(X0,Ya,X1-X0,Yb-Ya);
  m.save();m.setTransform(1,0,0,1,0,0);m.drawImage(G.habC,UX,UY,UW,UH,UX,UY,UW,UH);m.restore()}
 m.globalCompositeOperation='destination-in';m.fillStyle=hmask(m,T);m.fillRect(X0,Ya,X1-X0,Yb-Ya);const vg=m.createLinearGradient(0,Ya,0,Yb);vg.addColorStop(0,'#000');vg.addColorStop(.72,'#000');vg.addColorStop(1,'rgba(0,0,0,0)');m.fillStyle=vg;m.fillRect(X0,Ya,X1-X0,Yb-Ya);m.globalCompositeOperation='source-over';
 c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(G.habM,UX,UY,UW,UH,UX,UY,UW,UH);c.restore();
 // details, scattered the same way every time
 for(let i=0;i<L.length;i++){const h=L[i],H=GHAB[h.gr.id];const SP=H.st||17;for(let x=Math.floor(Math.max(h.a,xa)/SP)*SP;x<Math.min(h.b,xb);x+=SP){const r=((x*9301+49297+i*777)%233280)/233280,r2=((x*4271+1013+i*31)%9973)/9973;if(r>(H.den||.62))continue;
   const w=wAt(x)[i];if(w<.15)continue;const kind=H.k[Math.floor(r2*H.k.length)],yy=GLANE[0].y-4+r*(GLANE[2].y+18-GLANE[0].y),X=gX(x+r2*9),Y=gY(yy),z=s*(.8+r2*.5);c.save();c.globalAlpha=w;if(!(GXH.a&&GXH.a.deco&&GXH.a.deco(kind,r2<.5?0:1,c,X,Y,z)))gHabDeco(c,kind,X,Y,z,H,r,r2);c.restore()}}}
function gHabDeco(c,k,X,Y,z,H,r,r2){switch(k){
 case'pud':ell(c,X,Y,14*z,3.6*z,'#5d6c72');ell(c,X-2*z,Y-.6*z,10*z,2*z,'#7d929a');c.strokeStyle='rgba(220,235,240,.55)';c.lineWidth=Math.max(.8,.8*z);c.beginPath();c.moveTo(X-6*z,Y-1*z);c.lineTo(X+2*z,Y-1.4*z);c.stroke();break;
 case'tea':ell(c,X,Y,13*z,3.4*z,'#5a2e14');ell(c,X-2*z,Y-.6*z,9*z,1.8*z,'#7a4420');c.strokeStyle='rgba(240,210,170,.4)';c.lineWidth=Math.max(.8,.8*z);c.beginPath();c.moveTo(X-5*z,Y-1*z);c.lineTo(X+2*z,Y-1.3*z);c.stroke();break;
 case'pneu':c.strokeStyle=H.d;c.lineCap='round';c.lineWidth=Math.max(1,1.6*z);for(let j=0;j<3;j++){const dx=(j-1)*4*z;c.beginPath();c.moveTo(X+dx,Y);c.lineTo(X+dx+(j-1)*.6*z,Y-(5+j*2+r*4)*z);c.stroke()}break;
 case'shell':ell(c,X,Y,2.4*z,1.6*z,'#e8dcc8');break;
 case'pile':{const LC=H.pal||['#c8702a','#9a5424','#e09a3a','#7a3e18','#b8822e','#6a8a30','#d8b048','#a83e1e'];for(let j=0;j<9;j++){const fr=v=>v-Math.floor(v),q=fr(j*.618+r*7.31+r2*2.17),q2=fr(j*.381+r2*5.13+r*1.7),lx=X+(q-.5)*18*z,ly=Y+(q2-.5)*7*z,an=q*6.3,len=(8+q2*6)*z,col=LC[Math.floor((q+q2)*3.5)%LC.length];c.save();c.translate(.8*z,.9*z);leaf(c,lx,ly,len,len*.42,an,'rgba(30,18,8,.35)');c.restore();leaf(c,lx,ly,len,len*.42,an,col);c.strokeStyle='rgba(60,30,10,.45)';c.lineWidth=Math.max(.5,.5*z);c.beginPath();c.moveTo(lx,ly);c.lineTo(lx+Math.cos(an)*len*.85,ly+Math.sin(an)*len*.85);c.stroke()}break}
 case'sprout':c.strokeStyle='#4e7a2a';c.lineWidth=Math.max(.8,1*z);c.beginPath();c.moveTo(X,Y);c.lineTo(X,Y-6*z);c.stroke();leaf(c,X,Y-6*z,4*z,2*z,-2.4,'#6a9a34');leaf(c,X,Y-6*z,4*z,2*z,-.7,'#5e8e2e');break;

 case'mudr':c.strokeStyle='rgba(30,24,16,.55)';c.lineWidth=Math.max(.8,1.2*z);c.beginPath();c.moveTo(X-12*z,Y);c.quadraticCurveTo(X,Y-2.6*z,X+12*z,Y);c.stroke();c.strokeStyle='rgba(140,160,160,.35)';c.beginPath();c.moveTo(X-10*z,Y-1*z);c.quadraticCurveTo(X,Y-3.2*z,X+8*z,Y-1*z);c.stroke();break;
 case'hole':ell(c,X,Y,3.4*z,1.6*z,'#1e1a14');ell(c,X+1.5*z,Y+1.2*z,4.5*z,1.2*z,'#5e5240');break;
 case'clod':ell(c,X+.8*z,Y+.8*z,5*z,2.4*z,'rgba(40,20,8,.35)');ell(c,X,Y,5*z,2.4*z,H.d);ell(c,X-1.2*z,Y-.8*z,3*z,1.2*z,shade(H.b,.15));break;
 case'fleaf':ell(c,X,Y,2.4*z,1.2*z,'#f8f0e0');ell(c,X+2.6*z,Y+.4*z,2.4*z,1.2*z,'#f8f0e0');ell(c,X+1.3*z,Y,.9*z,.9*z,'#f0c840');break;
 case'clover':for(const [dx,dy] of[[-1.6,0],[1.6,0],[0,-1.6]])ell(c,X+dx*z,Y+dy*z,1.8*z,1.6*z,r2<.5?'#4e9a34':'#5aa83c');break;
 case'cush':ell(c,X+1*z,Y+1*z,9*z,3*z,'rgba(20,30,10,.35)');ell(c,X,Y,9*z,3*z,r2<.5?'#4e7a32':'#5e8a3a');ell(c,X-1.5*z,Y-1*z,6*z,2*z,'#6e9e44');ell(c,X-2.5*z,Y-1.6*z,3*z,1*z,'#8ab858');break;
 case'dry':c.strokeStyle=r2<.5?'#d8b060':'#c09850';c.lineWidth=Math.max(.7,.9*z);c.lineCap='round';for(let j=-2;j<=2;j++){c.beginPath();c.moveTo(X+j*1*z,Y);c.quadraticCurveTo(X+j*2*z,Y-3*z,X+j*3.4*z,Y-(3+Math.abs(j)*.6)*z);c.stroke()}break;
 case'dune':ell(c,X,Y,16*z,3*z,shade(H.b,.08));ell(c,X+4*z,Y+1*z,12*z,1.6*z,shade(H.b,-.06));break;
 case'dew':ell(c,X,Y,1.3*z,1.3*z,'#d8f0ff');ell(c,X-.4*z,Y-.4*z,.5*z,.5*z,'#ffffff');break;
 case'drift':ell(c,X+1*z,Y+1*z,12*z,3*z,'rgba(120,140,160,.25)');ell(c,X,Y,12*z,3*z,'#ffffff');ell(c,X-3*z,Y-1*z,7*z,1.6*z,'#f4f8fc');break;
 case'rock':ell(c,X+1*z,Y+1*z,5*z,3*z,'rgba(0,0,0,.3)');ell(c,X,Y,5*z,3*z,r2<.5?'#6a6460':'#7a7470');ell(c,X-1.5*z,Y-1.2*z,2.4*z,1.2*z,'#9a948e');break;
 case'lichen':for(let j=0;j<4;j++)ell(c,X+(j-1.5)*2*z,Y+((j%2)-.5)*z,1*z,.8*z,j%2?'#d8c060':'#b8b080');break;
 case'horse':c.strokeStyle='#5a7a3a';c.lineWidth=Math.max(.8,1.1*z);c.beginPath();c.moveTo(X,Y);c.lineTo(X,Y-10*z);c.stroke();for(let j=1;j<5;j++){c.beginPath();c.moveTo(X,Y-j*2*z);c.lineTo(X-2.4*z,Y-j*2*z+1.4*z);c.moveTo(X,Y-j*2*z);c.lineTo(X+2.4*z,Y-j*2*z+1.4*z);c.stroke()}break;
 case'lit':leaf(c,X,Y,6*z,2.4*z,r*6,r2<.5?'#a8642a':'#7a5a2a');break;
 case'root':c.strokeStyle=H.d;c.lineWidth=Math.max(1,1.6*z);c.beginPath();c.moveTo(X-10*z,Y);c.quadraticCurveTo(X,Y-4*z,X+12*z,Y+1*z);c.stroke();break;
 case'tuft':c.strokeStyle=r2<.5?'#5e9a3a':'#7aae4a';c.lineWidth=Math.max(.8,1.1*z);c.lineCap='round';for(let j=-2;j<=2;j++){c.beginPath();c.moveTo(X+j*1.2*z,Y);c.lineTo(X+j*2.4*z,Y-(4+Math.abs(j))*z);c.stroke()}break;
 case'peb':ell(c,X,Y,3*z,1.8*z,r2<.5?'#a89a88':'#8a7e70');break;
 case'flw':ell(c,X,Y-2*z,1.8*z,1.8*z,r2<.5?'#f0e050':'#f4f4f4');break;
 case'moss':ell(c,X,Y,7*z,2.6*z,r2<.5?'#5a8a3a':'#7aa04a');ell(c,X-2*z,Y-1*z,4*z,1.6*z,'#8ab858');break;
 case'petal':leaf(c,X,Y,3.6*z,1.8*z,r*6,'#f4b0c8');break;
 case'crack':c.strokeStyle=H.d;c.lineWidth=Math.max(.8,1*z);c.beginPath();c.moveTo(X-8*z,Y);c.lineTo(X-3*z,Y-1.2*z);c.lineTo(X+1*z,Y+.8*z);c.lineTo(X+7*z,Y-.6*z);c.stroke();break;
 case'rip':c.strokeStyle=H.d;c.lineWidth=Math.max(.8,1*z);c.beginPath();c.moveTo(X-10*z,Y);c.quadraticCurveTo(X,Y-2.4*z,X+10*z,Y);c.stroke();break;
 case'fern':c.strokeStyle=r2<.5?'#4a7a32':'#3a6a2a';c.lineWidth=Math.max(.8,1*z);c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo(X+3*z,Y-6*z,X+8*z,Y-8*z);c.stroke();for(let j=1;j<4;j++){c.beginPath();c.moveTo(X+j*2*z,Y-j*2.2*z);c.lineTo(X+j*2*z-2*z,Y-j*2.2*z-2*z);c.stroke()}break;
 case'mist':ell(c,X,Y-4*z,20*z,4*z,'rgba(235,242,250,.25)');break;
 case'snow':ell(c,X,Y,9*z,2.4*z,'#ffffff');ell(c,X+3*z,Y-.8*z,5*z,1.6*z,'#f8fbff');break;
 case'amber':ell(c,X,Y,2.2*z,1.8*z,'#e8a030');ell(c,X-.6*z,Y-.6*z,.8*z,.6*z,'#ffe0a0');break}}

