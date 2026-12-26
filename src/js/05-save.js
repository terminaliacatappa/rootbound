/*§§ =========================================================================
   05. Save game, cloud sync and save slots    (src/js/05-save.js)
   S = the whole save (one JSON object). SKEY = storage key: 'rootbound'
   in a normal browser, 'rootbound_tg_<id>' inside Telegram. Slot 1 uses
   SKEY itself, slots 2 and 3 add '_s2'/'_s3' (the chosen slot lives
   under SKEY+'_slot'). save() writes localStorage and, in Telegram,
   mirrors the JSON to Telegram CloudStorage in 4000-character chunks
   (keys rootbound_0..N, count in rootbound_n). Sync rules: see the
   comment further down. Old saves keep working: new fields are added
   with defaults, nothing is ever migrated away.
   ========================================================================= §§*/
/* ---------- save ---------- */
/*§ S: the whole save as ONE object; everything the player owns or has set lives on it and save() writes it as JSON. Add a field with a default or read it as (S.x||default): old saves will not have it. */
let S={snd:1,wins:0,losses:0,best:null,team:[],inv:{},seeds:500,sap:0,cleared:0,clr:{},lastGift:'',gacha:{sinceMythic:0,sinceEpic:0,spotlight:'angsana',guaranteed:false,history:[]}};
/*§ SKEY: the storage key. Plain browser = 'rootbound'. Inside Telegram = 'rootbound_tg_<user id>', so people sharing a phone keep separate saves. */
const SKEY=(()=>{try{const inTg=/tgWebApp/.test(location.hash+location.search)||!!window.TelegramWebviewProxy;if(!inTg)return 'rootbound';
 let d=new URLSearchParams(location.hash.slice(1)).get('tgWebAppData')||new URLSearchParams(location.search).get('tgWebAppData');
 if(!d){try{d=JSON.parse(sessionStorage.getItem('__telegram__initParams')||'{}').tgWebAppData}catch(e){}}
 const u=d&&new URLSearchParams(d).get('user'),id=u&&JSON.parse(u).id;return id?'rootbound_tg_'+id:'rootbound_tg_unknown'}catch(e){return 'rootbound_tg_unknown'}})();
/*§ Save slots: slot 1 uses SKEY unchanged (so older saves need no migration); slots 2 and 3 add '_s2' / '_s3'. CPRE = the matching Telegram CloudStorage key prefix. */
const SLOT=(()=>{try{const v=localStorage.getItem(SKEY+'_slot');return v==='2'||v==='3'?v:'1'}catch(e){return '1'}})();const KEY=SLOT==='1'?SKEY:SKEY+'_s'+SLOT,CPRE=SLOT==='1'?'rootbound_':'rootbound_s'+SLOT+'_',slotKey=n=>n==='1'?SKEY:SKEY+'_s'+n,slotPre=n=>n==='1'?'rootbound_':'rootbound_s'+n+'_';let wiping=false;
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
/* collection (Designer's gacha.md v1): inv keys are card ids; Mythic versions live under the base tree id */
/*§ TIERS: name, colours and the Saplings (S.sap) a spare copy turns into once a card already has 8 copies (see grant()). */
const TIERS={rare:{n:'Rare',c:'#4f9a3f',sap:5,glow:'#7ed957',l:'#e1f1d2'},epic:{n:'Epic',c:'#8a4fc4',sap:25,glow:'#b98cf0',l:'#ece0f8'},mythic:{n:'Mythic',c:'#d9a21f',sap:150,glow:'#ffd447',l:'#fbefc4'},secret:{n:'Secret',c:'#c43a2a',sap:300,glow:'#ff6a4a',l:'#f8d8d0'},reg:{n:'Sovereign',c:'#2f8f6a',sap:600,glow:'#8affc0',l:'#d8f8e4'}};
/*§ CARDS: the keys of every collectable card (summons and non-normal forms are not cards). */
const CARDS=UNITS.filter(u=>!u.summonOnly&&(!u.base||u.form==='normal')).map(u=>u.k);
const FORMS={};for(const u of UNITS)if(u.base)(FORMS[u.base]=FORMS[u.base]||{})[u.form]=u.k;
const FORM_UNLOCK={normal:0,flowering:1,fruiting:3},FORM_NAME={normal:'Normal',flowering:'Flowering',fruiting:'Fruiting'};
for(const u of UNITS)if(u.starter&&!S.inv[u.k])S.inv[u.k]={copies:1,pot:0,got:Date.now()};
const unitId=e=>e.form&&FORMS[e.k]?FORMS[e.k][e.form]:e.k;
S.team=(S.team||[]).map(e=>typeof e==='string'?(P[e]&&P[e].base?{k:P[e].base,form:P[e].form}:{k:e}):e).filter(e=>P[unitId(e)]&&S.inv[e.k]).slice(0,TEAMMAX);
if(!S.team.length)S.team=DEFTEAM.map(k=>({k}));
/*§ save(): the one way to persist S. Writes localStorage, then (Telegram only) a debounced mirror to CloudStorage. Call it after every change the player would be upset to lose. */
let syncOK=false;const save=()=>{if(wiping)return;try{ketSync()}catch(e){}S.ts=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(window.TG&&syncOK&&SKEY!=='rootbound_tg_unknown')cloudSave()};
/* Telegram: mirror the save to CloudStorage in 4000-char chunks (rootbound_0..N, count in rootbound_n) */
/*§ cloudPut(prefix, json): CloudStorage values are small, so the save is cut into 4000-character pieces under <prefix>0..N and the piece count goes under <prefix>n. */
/* cb(ok): ok is true only when every piece AND the count were stored. The count is written last, and only if all pieces succeeded. */
const cloudPut=(pre,j,cb)=>{const cs=TG.CloudStorage,n=Math.ceil(j.length/4000);let left=n,bad=0;const fin=()=>{if(bad){cb&&cb(false);return}cs.setItem(pre+'n',String(n),e=>{cb&&cb(!e)})};for(let i=0;i<n;i++)cs.setItem(pre+i,j.slice(i*4000,(i+1)*4000),e=>{if(e)bad++;if(--left===0)fin()})};
/*§ Cloud upload: S.syncTs (the time both sides agreed) is moved forward ONLY after Telegram confirmed every piece. A failed upload is retried with growing delays and stays marked pending (cloudPending), so the game never believes the cloud is current when it is not. Saves are batched: 1.5 s after the last save, but at most 10 s after the first unsent one, so constant saving cannot postpone the upload for ever. */
let cloudT=0,cloudFirst=0,cloudPending=false,cloudBusy=false,cloudAgain=false,cloudFail=0,cloudRetryT=0;
const cloudNow=cb=>{if(!window.TG||!TG.CloudStorage||wiping){cb&&cb();return}if(cloudBusy){cloudAgain=true;cb&&setTimeout(cb,3000);return}
 clearTimeout(cloudT);cloudT=0;cloudFirst=0;clearTimeout(cloudRetryT);cloudBusy=true;cloudAgain=false;const ts=S.ts,snap=JSON.stringify(S);let called=0;const once=()=>{if(!called){called=1;cb&&cb()}};setTimeout(once,3000);
 cloudPut(CPRE,snap,ok=>{cloudBusy=false;if(ok){cloudFail=0;if(S.ts===ts)cloudPending=false;S.syncTs=ts;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(cloudAgain||S.ts!==ts)cloudSave()}else{cloudFail++;cloudPending=true;cloudRetryT=setTimeout(()=>cloudNow(),Math.min(120000,4000*Math.pow(2,cloudFail)))}once()})};
function cloudSave(now){cloudPending=true;if(now){cloudNow();return}const t=Date.now();if(!cloudFirst)cloudFirst=t;clearTimeout(cloudT);cloudT=setTimeout(()=>cloudNow(),t-cloudFirst>10000?0:1500)}
const cloudFlush=()=>{if(window.TG&&syncOK&&cloudPending&&!wiping)cloudNow()};
addEventListener('pagehide',cloudFlush);document.addEventListener('visibilitychange',()=>{if(document.hidden)cloudFlush()});
/* sync rules: S.syncTs = ts both sides last agreed on. A device that never synced takes the cloud save if it has no progress of its own;
   if both sides changed (or an unsynced device has its own progress), the player picks. The losing side is always backed up. */
const saveSum=x=>{const d=x.ts?new Date(x.ts):null;return `<b>${x.seeds||0}</b> Seeds · <b>${Object.keys(x.inv||{}).length}</b> plants · <b>${x.wins||0}</b> wins · <b>${Object.keys(x.clr||{}).length}</b> stages cleared<br><span class="sm">Last played: ${d?d.toLocaleDateString(undefined,{day:'numeric',month:'short'})+' '+d.toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'}):'never'}</span>`};
function takeCloud(c,raw){try{if(S.wins||Object.keys(S.clr||{}).length||Object.keys(S.inv||{}).length>3||!localStorage.getItem(KEY+'_bak'))localStorage.setItem(KEY+'_bak',JSON.stringify(S))}catch(e){}c.syncTs=c.ts;try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}location.reload()}
function keepLocal(c,raw){if(raw)cloudPut(CPRE+'bak_',raw);syncOK=true;cloudSave(1)}
/*§ syncCheck: runs once when Telegram opens the game. Compares the cloud copy with this device's copy using the rules above and backs up whichever side loses. */
function cget(f,cb,k){f((e,v)=>{if((e||v==null)&&(k||0)<3)setTimeout(()=>cget(f,cb,(k||0)+1),1500*((k||0)+1));else cb(e,v)})}
/* A failed first read is retried (3 times), and again later by lateSync: otherwise one slow start-up would leave the whole session without cloud uploads. */
function lateSync(w,k){if(syncOK||k>6)return;setTimeout(()=>{if(syncOK)return;cget(f=>w.CloudStorage.getItem(CPRE+'n',f),(e,nv)=>{if(e){lateSync(w,k+1);return}const n=+nv||0;if(!n){syncOK=true;cloudSave(1);return}const ks=[...Array(n)].map((_,i)=>CPRE+i);cget(f=>w.CloudStorage.getItems(ks,f),(e2,vals)=>{if(e2||!vals){lateSync(w,k+1);return}let c;try{c=JSON.parse(ks.map(x=>vals[x]||'').join(''))}catch(x){lateSync(w,k+1);return}if((c.ts||0)<=(S.syncTs||0)){syncOK=true;cloudSave(1)}})})},30000*(k+1))}
function syncCheck(w,done){const cs=w.CloudStorage;if(!cs){done();return}
 cget(f=>cs.getItem(CPRE+'n',f),(e,nv)=>{const n=+nv||0;if(e){lateSync(w,0);done();return}if(!n){syncOK=true;if(S.ts)cloudSave(1);done();return}
  const keys=[...Array(n)].map((_,i)=>CPRE+i);
  cget(f=>cs.getItems(keys,f),(e2,vals)=>{if(e2||!vals){lateSync(w,0);done();return}const raw=keys.map(k=>vals[k]||'').join('');let c;try{c=JSON.parse(raw)}catch(x){if(!S.ts&&!S.wins){lateSync(w,0);done();return}keepLocal(null,raw);done();return}
   const L=S,lt=L.ts||0,ct=c.ts||0;
   if(lt===ct){syncOK=true;if(L.syncTs!==lt){L.syncTs=lt;try{localStorage.setItem(KEY,JSON.stringify(L))}catch(x){}}done();return}
   if(!lt){takeCloud(c,raw);return}
   const st=L.syncTs||0,lc=!st||lt>st,cc=!st||ct>st;
   if(lc&&!cc){keepLocal(null,null);done();return}
   if(cc&&!lc){takeCloud(c,raw);return}
   modal(`<h2>Which save do you want to keep?</h2><p class="sm">This device and your Telegram cloud save have different progress. The one you don't pick is kept as a backup.</p><h3>This device</h3><p>${saveSum(L)}</p><h3>Telegram cloud</h3><p>${saveSum(c)}</p>`,
    [['Keep this device','',()=>{keepLocal(c,raw);done()}],['Keep cloud save','ghost',()=>takeCloud(c,raw)]])})})}

/* Telegram: floating back arrow on left edge for modal sheets whose own close button may be under Telegram's header */
(f=>document.readyState==='loading'?document.addEventListener('DOMContentLoaded',f):f())(()=>{document.querySelectorAll('.modal').forEach(m=>{const bt=document.createElement('button');bt.className='mBack';bt.setAttribute('aria-label','Back');bt.textContent='‹';m.appendChild(bt);const cand=()=>m.querySelector('.box button[aria-label=Close],.box .dX,.box [data-x]');bt.onclick=e=>{e.stopPropagation();const c=cand();if(c)c.click()};const upd=()=>m.classList.toggle('hasBack',!!(window.TG&&m.classList.contains('on')&&cand()));new MutationObserver(upd).observe(m,{attributes:true,attributeFilter:['class'],childList:true,subtree:true})})});
/*§ Telegram start-up (does nothing outside Telegram): expand to full height, set theme colours, publish the safe-area insets as CSS variables --tgT/--tgR/--tgB/--tgL, then run syncCheck. */
tgReady.then(w=>{if(!w)return;window.TG=w;try{w.ready();w.expand();w.disableVerticalSwipes&&w.disableVerticalSwipes();w.setHeaderColor&&w.setHeaderColor('#e6d6b5');w.setBackgroundColor&&w.setBackgroundColor('#e6d6b5');w.setBottomBarColor&&w.setBottomBarColor('#e6d6b5')}catch(e){}
 const ins=()=>{const a=w.safeAreaInset||{},b=w.contentSafeAreaInset||{},r=document.documentElement.style;for(const [k,v] of[['T','top'],['R','right'],['B','bottom'],['L','left']]){let n=(a[v]||0)+(b[v]||0);if(k==='T'&&n<40&&w.platform==='ios')n=88;r.setProperty('--tg'+k,n+'px')}try{if(B)fit()}catch(e){}};
 ins();try{w.onEvent('safeAreaChanged',ins);w.onEvent('contentSafeAreaChanged',ins);w.onEvent('viewportChanged',ins)}catch(e){}
 const uid=w.initDataUnsafe&&w.initDataUnsafe.user&&w.initDataUnsafe.user.id;if(!uid||SKEY!=='rootbound_tg_'+uid){window.TG=null;window.__syncDone&&window.__syncDone();return}
 syncCheck(w,()=>window.__syncDone&&window.__syncDone())});

/* ---------- save slots (slot 1 = the original keys, so existing saves need no migration) ---------- */
function slotPeek(n){if(n===SLOT)return S;try{return JSON.parse(localStorage.getItem(slotKey(n))||'null')}catch(e){return null}}
function slotsUI(){const rows=['1','2','3'].map(n=>{const x=slotPeek(n),has=x&&(x.ts||x.wins||Object.keys(x.clr||{}).length);return `<div class="slotRow" style="border:2px solid ${n===SLOT?'#2e7a32':'#b9a77a'};border-radius:10px;padding:8px 10px;margin:8px 0;background:${n===SLOT?'#e8f4dc':'#fffaf0'}"><b>Slot ${n}${n===SLOT?' (playing)':''}</b><p style="margin:4px 0">${has?saveSum(x):'<span class="sm">Empty (starts a new game)</span>'}</p><div class="setL" style="justify-content:flex-start">${n===SLOT?'':`<button class="btn small" data-sw="${n}">${has?'Switch':'Start new game'}</button>`}${has||n!==SLOT?`<button class="btn ghost small" data-del="${n}">Delete</button>`:''}</div></div>`}).join('');
 modal(`<h2>Save slots</h2><p class="sm">Each slot is a separate game. Your original save is Slot 1.</p>${rows}`,[['Close','ghost',()=>{}]]);
 document.querySelectorAll('#mbox [data-sw]').forEach(b=>b.onclick=()=>{const n=b.dataset.sw;$('#modal').classList.remove('on');slotSwitch(n)});
 document.querySelectorAll('#mbox [data-del]').forEach(b=>b.onclick=()=>{slotDelAsk(b.dataset.del)})}
/*§ Slot actions: switch reloads the page on the other slot; delete asks for the typed word DELETE and also clears the slot's cloud keys. */
function slotSwitch(n){try{cloudFlush()}catch(e){}try{S.ts=Date.now();localStorage.setItem(KEY,JSON.stringify(S));localStorage.setItem(SKEY+'_slot',n)}catch(e){modal('<h2>Could not switch</h2><p class="sm">Storage is full or blocked.</p>',[['OK','',()=>{}]]);return}wiping=true;setTimeout(()=>location.reload(),600)}
function slotDelAsk(n,err){const x=slotPeek(n);modal(`<h2>Delete Slot ${n}?</h2><p>${x?saveSum(x):'<span class="sm">Empty</span>'}</p><p class="sm">This permanently deletes the save on this device${window.TG?' and in your Telegram cloud':''}. It cannot be undone. Type <b>DELETE</b> to confirm.</p>${err?'<p style="color:#a83a2a"><b>That did not match, nothing was deleted.</b></p>':''}<input id="delIn" type="text" autocomplete="off" autocapitalize="characters" style="width:100%;font-size:16px;padding:8px;box-sizing:border-box">`,[['Delete forever','',()=>{const v=($('#delIn').value||'').trim();if(v!=='DELETE'){slotDelAsk(n,1);return}slotWipe(n)}],['Cancel','ghost',()=>slotsUI()]])}
function slotWipe(n){const act=n===SLOT;if(act){wiping=true;clearTimeout(cloudT);cloudT=0;clearTimeout(cloudRetryT)}const fin=()=>{try{localStorage.removeItem(slotKey(n));localStorage.removeItem(slotKey(n)+'_bak')}catch(e){}if(act)setTimeout(()=>location.reload(),300);else slotsUI()};
 const cs=window.TG&&window.TG.CloudStorage;if(!cs){fin();return}const pre=slotPre(n);
 cs.getKeys((e,ks)=>{if(e||!ks){modal('<h2>Could not delete</h2><p class="sm">The cloud did not answer. Nothing was deleted. Try again later.</p>',[['OK','',()=>{wiping=false}]]);return}const mine=ks.filter(k=>k.startsWith(pre)&&(n!=='1'||/^rootbound_(\d+|n|bak_\d+|bak_n)$/.test(k)));if(!mine.length){fin();return}cs.removeItems(mine,e2=>{if(e2){modal('<h2>Could not delete</h2><p class="sm">The cloud did not confirm. Nothing was deleted locally.</p>',[['OK','',()=>{wiping=false}]]);return}fin()})})}
