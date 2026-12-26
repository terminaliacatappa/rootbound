/*§§ =========================================================================
   76. Canopy Climb: screens and rules    (src/js/76-canopy-ui.js)
   ccOpen/ccHome (entry), daily floors (ccDay/ccStage), reward, sharing,
   ccTick and the battle hooks.
   ========================================================================= §§*/
/*§ Canopy Climb (endless daily mode): ccOpen = unlocked? ccBegin starts a run; floors come from ccStage. */
function ccOpen(){return FLAGS.canopy&&(!!S.clr[159]||(S.cc&&S.cc.best>0))}
function ccHome(){const b=$('#goCC');if(b)b.style.display=ccOpen()?'':'none'}
function ccRng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
/* The day changes at 00:00 Singapore time (UTC+8) for everyone. Time comes from the host's Date header when online (offset kept in the save);
   offline it is the phone clock plus that offset, and the day can never go back. A run keeps the date it started on, also past midnight. */
function ccDay(ms){const d=new Date(ms+8*3600000);return d.getUTCFullYear()*10000+(d.getUTCMonth()+1)*100+d.getUTCDate()}
function ccToday(){const c=ccS();let t=Date.now()+(c.off||0);if(t<(c.seen||0))t=c.seen;c.seen=t;return ccDay(t)}
function ccSync(){if(ccSync.busy||!/^https?:/.test(location.protocol))return;ccSync.busy=1;const t0=Date.now();
 try{fetch(location.pathname||'/',{method:'HEAD',cache:'no-store'}).then(r=>{ccSync.busy=0;const sv=Date.parse(r.headers.get('date')||'');if(!sv)return;const c=ccS(),t1=Date.now();c.off=sv+(t1-t0)/2-t1;c.seen=sv+(t1-t0)/2;
  const day=ccDay(c.seen);if(c.run&&c.run.daily&&c.run.seed>day){c.run.daily=false;c.run.early=1;c.daily.d='';c.daily.ran=0}save()}).catch(()=>{ccSync.busy=0})}catch(e){ccSync.busy=0}}
/* seeded randomness for twists inside a Climb floor (surge picks, tribe, clear-cut, fireworks) so a date gives the same floor */
let CCRW=null;const rw=()=>(typeof STAGE!=='undefined'&&STAGE&&STAGE.cc&&CCRW)?CCRW():Math.random();
function ccMods(f,seed){let prev=[],out=[];for(let g=10;g<=f;g++){const n=g<40?1:2,r=ccRng(seed*131+g*977),m=[];const pool=CCMODS.filter(x=>!prev.includes(x));while(m.length<n&&pool.length){m.push(pool.splice(Math.floor(r()*pool.length),1)[0])}prev=m;out=m}return f<10?[]:out}
function ccStage(f,seed){const L=Math.ceil(f/10),i=(f-1)%10+1,w=(L-1)%20+1,gi=i===10?w*8-1:(w-1)*8+((i-1)%8),src=STAGES[gi],st=JSON.parse(JSON.stringify(src)),Mf=STAGES[159].m0||STAGES[159].m,Bf=STAGES[159].base0||STAGES[159].base,ex=Math.min(4,Math.floor(f/25));
 delete st.hpK;st.cc=1;st.hid=1;st.f=f;st.n='Floor '+f;st.seeds=0;st.mods=ccMods(f,seed).map(m=>m==='surge'&&f<50?'surge:3':m);st.m=+(f<=43?Mf*(.35+.015*f):Mf*Math.pow(1.025,Math.min(f,100)-43)*Math.pow(1.08,Math.max(0,f-100))).toFixed(2);st.base=Math.round(Bf*(.10+.004*f)*Math.pow(1.05,Math.max(0,f-100)));
 if(i!==10)delete st.final;for(const x of st.w){if(x.n)x.n+=ex;if(x.max)x.max+=ex}st.layer=L;st.wn=w;return st}
function ccOffer(f,seed,rr){const r=ccRng(seed*57+f*13+(rr||0)*7),have=Object.fromEntries((ccS().run.bless||[]).map(b=>[b.id,b.n])),out=[];
 const rar=()=>{const x=r();if(f<=25)return x<.8?0:1;if(f<=55)return x<.5?0:x<.9?1:2;return x<.3?0:x<.75?1:2};
 for(let t=0;t<3;t++){let ra=rar(),pool=[];for(;ra>=0&&!pool.length;ra--)pool=CCBL.filter(b=>b.r===ra&&(have[b.id]||0)<3&&!out.includes(b));if(!pool.length)pool=CCBL.filter(b=>(have[b.id]||0)<3&&!out.includes(b));if(pool.length)out.push(pool[Math.floor(r()*pool.length)])}return out}
const ccLabel=f=>{const L=Math.ceil(f/10),i=(f-1)%10+1;return `Floor ${f}, Layer ${L}: ${CCWN[(L-1)%20+1]}`};
function ccShare(){const c=ccS(),R=c.run||c.last;return `Rootbound ${R&&R.daily?'Daily '+(''+R.seed).replace(/^(\d{4})(\d\d)(\d\d)$/,'$1-$2-$3'):'Canopy Climb'}: floor ${R?R.f:c.best}`}
function ccCopy(t){try{navigator.clipboard.writeText(t);float((EB+PB)/2,GY-200,'Copied','#fff')}catch(e){}}
/* Build 36.51: finishing floor 100 on a run that started at floor 1 pays 100,000 Seeds (1,000 pulls) once per week (resets Monday 00:00 Singapore time, same clock as the Daily Climb). Every 25 floors after 100 pays 10,000 Seeds + 100 Heartwood once per account (flags s125..). Players already at floor 100+ are paid when they open the Climb screen (ccBackPay(null,1)). */
function ccWeek(){ccToday();const c=ccS(),t=Math.max(Date.now()+(c.off||0),c.seen||0);return Math.floor((Math.floor((t+8*36e5)/864e5)+3)/7)}
function ccWeekLeft(){const c=ccS(),t=Math.max(Date.now()+(c.off||0),c.seen||0),d=Math.floor((t+8*36e5)/864e5),n=7-((d+3)%7),h=Math.max(0,Math.ceil(((d+n)*864e5-8*36e5-t)/36e5));return h>=24?Math.floor(h/24)+' day'+(Math.floor(h/24)===1?'':'s'):h+' hour'+(h===1?'':'s')}
function ccWeekly(got){const c=ccS(),w=ccWeek();if(c.wk===w)return null;c.wk=w;S.seeds+=100000;if(got)got.seeds+=100000;return 'Weekly floor 100 reward: 100,000 Seeds (1,000 pulls)'}
function ccBackPay(got,screen){const c=ccS(),out=[];if(screen&&c.best>=100){const m=ccWeekly(got);if(m)out.push(m)}
 for(let fl=125;fl<=c.best;fl+=25){const k='s'+fl;if(!c.ms[k]){c.ms[k]=1;S.seeds+=10000;c.hw+=100;if(got){got.seeds+=10000;got.hw+=100}out.push('Floor '+fl+': 10,000 Seeds and 100 Heartwood')}}if(out.length)save();return out}
function ccScreen(){ccSync();const c=ccS(),notes=[],bp=ccBackPay(null,1);if(bp.length)notes.push('<p><b>Canopy Climb rewards paid:</b><br>'+bp.join('<br>')+'</p>');if(c.run&&c.run.f>101&&c.v55!==1){c.v55=1;const o=c.run.f;c.run.f=101;c.run.pend=null;c.run.pq=[];c.run.live=0;c.run.ab=0;save();notes.push('<p>Plants can no longer gain strength from the humans growing stats past floor 100, so your saved run moved from floor '+o+' back to floor 101. You keep your Branches and blessings, and your best floor.</p>')}const R=c.run,today=ccToday(),dOk=c.daily.d!==today||!c.daily.ran,ck=[];for(let g=10;g<=Math.min(c.ck,100);g+=10)ck.push(g);
 const btns=[];
 if(R)btns.push(['Continue run (floor '+R.f+')','',()=>ccIntro()]);
 btns.push(['Start run (floor 1)','alt',()=>ccBegin(0,false)]);
 if(dOk)btns.push(['Daily Climb (double Heartwood)','alt',()=>ccBegin(0,true)]);
 if(ck.length)btns.push(['Start at a checkpoint','ghost',()=>ccCk()]);
 if(S.tr||Object.keys(S.hclr||{}).length)btns.push(['Tree Rings and Heartwood shop','alt',()=>ringScreen()]);btns.push(['Back','ghost',()=>{}]);
 modal(`<h2>Canopy Climb</h2>${notes.join('')}<p>Climb floor after floor with three Branches. Win a floor to keep going, lose one and a Branch falls. Every 5 floors you pick a blessing.</p><p><b>Best floor ${c.best}</b> · Checkpoint ${c.ck||'none'} · Heartwood ${c.hw}${c.title?' · Title: Emergent':''}</p>${R?`<p class="sm">A run is saved at floor ${R.f} with ${R.br} Branch${R.br===1?'':'es'}.</p>`:''}<p class="sm">Every floor cleared past floor 100 pays 5,000 Seeds (50 pulls).</p><p class="sm">Weekly floor 100 reward (100,000 Seeds, start from floor 1): ${c.wk===ccWeek()?'claimed, resets in '+ccWeekLeft():'open'}.</p><p class="sm">Daily Climb today: ${c.daily.d===today&&c.daily.ran?'best floor '+c.daily.best+' (done)':'not played yet'}.</p>`,btns)}
function ccCk(){const c=ccS(),btns=[];for(let g=10;g<=Math.min(c.ck,100)&&btns.length<12;g+=10)btns.push(['Floor '+(g+1),'alt',(x=>()=>ccBegin(x,false))(g)]);btns.push(['Back','ghost',()=>ccScreen()]);modal(`<h2>Checkpoints</h2><p>Start a new run just after a Guardian floor. You pick your team, then the blessings you would have had are chosen for that team, then climb with 3 Branches.</p>`,btns)}
function ccBegin(ckF,daily){const c=ccS(),seed=daily?ccToday():Math.floor(Math.random()*1e9);
 const go=(xb)=>{if(xb)c.hw-=10;c.run={f:ckF+1,br:3+(xb?1:0),bless:[],seed,daily:!!daily,ck:ckF,got:{seeds:0,dew:0,hw:0},fl:0};c.runs++;if(daily){if(c.daily.d!==seed)c.daily.best=0;c.daily.d=seed;c.daily.ran=1}const n=ckF/5;if(n>=1){c.run.pq=[];for(let j=1;j<=n;j++)c.run.pq.push(j*5)}save();if(n>=1)preTeam(()=>ccMissed(n,1));else ccMissed(n,1)};
 if(c.hw>=10)modal(`<h2>Extra Branch?</h2><p>Spend 10 Heartwood to start with 4 Branches instead of 3. You have ${c.hw}.</p>`,[['Buy extra Branch','alt',()=>go(1)],['No, start now','',()=>go(0)]]);else go(0)}
function ccMissed(n,k){const R=ccS().run;if(!R||k>n){ccIntro();return}
 for(let j=k;j<=n;j++)ccAutoBless(j*5);R.pend=null;R.pq=[];save();
 const rows=R.bless.slice().sort((a,b)=>ccBl(b.id).r-ccBl(a.id).r||b.n-a.n).map(x=>{const b=ccBl(x.id);return `<div class="sm" style="text-align:left"><b style="color:${CCRC[b.r]}">${b.n}</b>${x.n>1?' ×'+x.n:''} · ${b.t}</div>`}).join('');
 modal(`<h2>Blessings chosen</h2><p class="sm">The ${n-k+1} blessings you would have picked on the way up were chosen for you.</p>${rows}`,[['Start climbing','',()=>ccIntro()]])}
function ccDraft(of,cb,rr){const c=ccS(),R=c.run,offer=ccOffer(of,R.seed,rr||0);if(!offer.length){R.pend=null;cb();return}R.pend={of,rr:rr||0};save();
 const btns=offer.map(b=>['Take '+b.n,'alt',()=>{const e=R.bless.find(x=>x.id===b.id);if(e)e.n++;else R.bless.push({id:b.id,n:1});R.pend=null;save();cb()}]);
 if(!rr&&c.hw>=5)btns.push(['Reroll (5 Heartwood)','ghost',()=>{c.hw-=5;save();ccDraft(of,cb,1)}]);
 modal(`<h2>Pick a blessing</h2><p class="sm">Offer for floor ${of}. Blessings last for the whole run and can be taken up to 3 times.</p>${offer.map(b=>{const n=(R.bless.find(x=>x.id===b.id)||{}).n||0;return `<div style="border:2px solid ${CCRC[b.r]};border-radius:10px;padding:6px 10px;margin:6px 0;text-align:left"><b>${b.n}</b> <small style="color:${CCRC[b.r]}">${CCRN[b.r]}${n?' · you have '+n:''}</small><br><span class="sm">${b.t}</span></div>`}).join('')}`,btns)}
function ccDrafts(cb){const R=ccS().run;if(!R){cb();return}if(!R.pend&&R.pq&&R.pq.length)R.pend={of:R.pq.shift(),rr:0};if(R.pend)ccDraft(R.pend.of,()=>ccDrafts(cb),R.pend.rr);else cb()}
/* Floor skips: the battle's game clock in seconds (B.t, so 7x speed does not matter), fastest rule first. Change the numbers here. */
const CCSKIP=[[120,10],[180,5]];
function ccSkipN(secs){for(const[t,n]of CCSKIP)if(secs<t)return n;return 0}
function ccTm(s){s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function ccIntro(skip){const c=ccS(),R=c.run;if(!R){ccScreen();return}if(R.pend||(R.pq&&R.pq.length)){ccDrafts(()=>ccIntro());return}const f=R.f,i=(f-1)%10+1,st=ccStage(f,R.seed),type=i===10?'Guardian floor: a final boss waits here, and clearing it saves a checkpoint.':i===5?'A mini boss floor.':'A normal floor.';
 modal(`<h2>${ccLabel(f)}</h2><p>${type}</p><p>${st.mods.length?'Twists: '+st.mods.map(m=>modInfo(m).n).join(', '):'No twists on this floor.'}</p><p class="sm">Branches ${R.br} · Blessings ${R.bless.reduce((a,b)=>a+b.n,0)}${R.daily?' · Daily Climb':''}</p>`,[['Go','',()=>skip?ccGo():preTeam(()=>ccGo())],['Save and leave','ghost',()=>{save();show('home')}],['Retire','ghost',()=>ccRetire()]])}
function ccGo(){const R=ccS().run;CCRW=ccRng(R.seed*31+R.f*7+1);if(R.live===R.f){R.ab=(R.ab||0)+1;if(R.ab>=2){R.br--;if(R.br<=0){R.live=0;save();ccFinish('The last Branch fell.');return}if(typeof B!=='undefined'&&B&&B.fx)float((EB+PB)/2,GY-200,'Left mid-floor: a Branch falls','#e04040');save();}}else R.ab=0;R.live=R.f;STAGES[CCI]=ccStage(R.f,R.seed);save();startBattle2(CCI,false);if(R.auto)autoToggle()}
function ccReward(f){const c=ccS(),R=c.run,g=(f%10===0),first=g&&f>c.ck,dm=R.daily?2:1;const sd0=Math.min(300,60+2*f),p100=f>100?5000:0,sd=sd0+p100,dw=2+(g?20:0),hw=(1+(first?10:0))*dm;
 R.got.p100=(R.got.p100||0)+p100;S.seeds+=sd;wst().dew+=dw;c.hw+=hw;R.got.seeds+=sd;R.got.dew+=dw;R.got.hw+=hw;R.fl++;fnEv('win');fnEv('floor');fnEv('floorTo',f);if(g)c.ck=Math.max(c.ck,f);c.best=Math.max(c.best,f);if(R.daily)c.daily.best=Math.max(c.daily.best,f);
 const ms=[];const M=(fl,txt,fn)=>{if(c.best>=fl&&!c.ms[fl]){c.ms[fl]=1;fn();ms.push(txt)}};
 M(10,'Floor 10 reward: 5,000 Seeds',()=>{S.seeds+=5000;R.got.seeds+=5000});M(25,'Floor 25 reward: 30 Heartwood',()=>{c.hw+=30;R.got.hw+=30});M(50,'Floor 50 reward: 100 Heartwood',()=>{c.hw+=100;R.got.hw+=100});M(100,'Floor 100 reward: 300 Heartwood and the title Emergent',()=>{c.hw+=300;R.got.hw+=300;c.title=1});
 if(f===100&&R.ck===0){const m=ccWeekly(R.got);if(m)ms.push(m)}for(const m of ccBackPay(R.got))ms.push(m);
 return{sd,dw,hw,ms}}
function ccEnd(win){const c=ccS(),R=c.run;if(!R)return;R.live=0;R.ab=0;MUS.want(null);const f=R.f;
 if(win){play('win');const secs=B.t||0,n=ccSkipN(secs),r=ccReward(f),ofs=[];for(let k=1;k<=n;k++){const q=ccReward(f+k);r.sd+=q.sd;r.dw+=q.dw;r.hw+=q.hw;r.ms.push(...q.ms)}for(let g=f;g<=f+n;g++)if(g%5===0)ofs.push(g);R.f=f+n+1;const need=ofs.length>0;R.pend=need?{of:ofs[0],rr:0}:null;R.pq=ofs.slice(1);save();const tm=ccTm(secs),sk=n?`Cleared in ${tm}: ${n} floors skipped (${f+1} to ${f+n}).`:'';

  if(R.auto){setTimeout(()=>{if(!R.auto)return;float((EB+PB)/2,GY-200,(n?'Cleared in '+tm+', '+n+' floors skipped: ':'Floor '+f+' cleared: ')+'+'+r.sd+' Seeds, +'+r.hw+' Heartwood','#ffd447')},200);setTimeout(()=>{if(!ccS().run||ccS().run!==R||!R.auto)return;for(const o of ofs)ccAutoBless(o);R.pq=[];ccGo()},1800);return}
  setTimeout(()=>modal(`<h2>Floor ${f} cleared!</h2>${sk?`<p><b>${sk}</b></p>`:`<p class="sm">Cleared in ${tm}. Under 3:00 skips 5 floors, under 2:00 skips 10 (game time, speed does not matter).</p>`}<p>+${r.sd} Seeds${f+n>100?' (5,000 Seeds per floor past 100 included)':''}, +${r.dw} Dewdrops, +${r.hw} Heartwood${Math.floor((f+n)/10)>Math.floor((f-1)/10)?' (Guardian floor, checkpoint saved)':''}</p>${r.ms.map(m=>`<p><b>${m}</b></p>`).join('')}<p class="sm">Branches left: ${R.br} · Run total: ${R.got.seeds} Seeds, ${R.got.dew} Dewdrops, ${R.got.hw} Heartwood</p>`,[['Next floor','',()=>ccDrafts(()=>ccIntro(1))],['Save and leave','ghost',()=>show('home')],['Retire','ghost',()=>ccRetire()]]),700)}
 else{play('lose');R.br--;const wasAuto=R.auto;R.auto=0;save();setTimeout(()=>{if(R.br>0&&wasAuto)modal(`<h2>Floor ${f} lost</h2><p>Auto stopped. A Branch falls. You have ${R.br} left. Retry the same floor on Auto, or take over yourself?</p>`,[['Retry on auto','',()=>{R.auto=1;ccGo()}],['Change team, then auto','alt',()=>preTeam(()=>{R.auto=1;ccGo()})],['Play manually','alt',()=>ccIntro()],['Save and leave','ghost',()=>show('home')],['Retire','ghost',()=>ccRetire()]]);else if(R.br>0)modal(`<h2>Floor ${f} lost</h2><p>A Branch falls. You have ${R.br} left. Try the same floor again with the same blessings.</p>`,[['Retry floor '+f,'',()=>ccIntro()],['Save and leave','ghost',()=>show('home')],['Retire','ghost',()=>ccRetire()]]);else ccFinish('The last Branch fell.')},700)}}
function ccRetire(){ccFinish('You retired from the climb.')}
function ccFinish(why){const c=ccS(),R=c.run;c.run=null;const reached=R?Math.max(0,R.f-1):0;c.last=Object.assign({},R,{f:reached});save();
 modal(`<h2>Run over</h2><p>${why}</p><p><b>Floors cleared this run: ${R.fl}</b> · Reached floor ${reached}</p><p>Earned ${R.got.seeds} Seeds${R.got.p100?' (including '+R.got.p100.toLocaleString()+' from floors past 100)':''}, ${R.got.dew} Dewdrops and ${R.got.hw} Heartwood.</p><p class="sm">Blessings: ${R.bless.length?R.bless.map(b=>ccBl(b.id).n+(b.n>1?' x'+b.n:'')).join(', '):'none'}.</p>`,[['Copy result to share','alt',()=>{ccCopy(ccShare());ccFinish2()}],['Done','',()=>show('home')]])}
function ccFinish2(){modal('<h2>Copied</h2><p class="sm">The short result is on your clipboard.</p>',[['Done','',()=>show('home')]])}
/* ---- battle side ---- */
function ccSetup(){const R=ccS().run,bl={};for(const b of R.bless)bl[b.id]=b.n;B.bl=bl;B.ccm=1;
 for(const k in B.defs){const d=B.defs[k],t=d.tier;let hp=1+.08*(bl.roots||0),at=1+.08*(bl.sap||0);
  if(t==='rare'){hp+=.2*(bl.rarep||0);at+=.2*(bl.rarep||0)}if(t==='epic'){hp+=.15*(bl.epicp||0);at+=.15*(bl.epicp||0);if(bl.epicp&&d.fx){d.fx=Object.assign({},d.fx);for(const x in d.fx){const o=d.fx[x];if(o&&typeof o==='object'&&o.amt)d.fx[x]=Object.assign({},o,{amt:o.amt*(1+.15*bl.epicp)})}}}
  if(t==='mythic'){hp+=.1*(bl.mythp||0);at+=.1*(bl.mythp||0);if(bl.mythp){const m=Math.pow(.9,bl.mythp);d.fx=Object.assign({},d.fx);for(const x in d.fx){const o=d.fx[x];if(o&&typeof o==='object'&&o.every)d.fx[x]=Object.assign({},o,{every:o.every*m})}if(d.maxP&&d.maxP.every)d.maxP=Object.assign({},d.maxP,{every:d.maxP.every*m})}}
  d.hp=Math.round(d.hp*hp);d.atk=Math.round(d.atk*at);if(bl.quick)d.cd=d.cd*Math.pow(.92,bl.quick)}
 B.water=100*(bl.seed||0);B.rmem=1+.1*(bl.rmem||0);B.mulch=bl.mulch?1+.15*bl.mulch:0;B.windf=2*(bl.wind||0);
 if(STAGE.final&&B.hdefs[STAGE.final])B.hdefs[STAGE.final].hp=Math.round(B.hdefs[STAGE.final].hp*1.5)}
function ccPay(u){if(B.bl&&B.bl.mast&&(B.mastU||0)<B.bl.mast){B.mastU=(B.mastU||0)+1;float(PB-80,GY-150,'Mast year: free!','#8a4fc4');return 0}return u.cost}
function ccDeployed(q){if(B.bl.late&&B.t>60){q.atk*=1+.2*B.bl.late;float(q.x,GY-80,'Late bloom!','#8a4fc4')}}
function ccTick(dt){const bl=B.bl;B.cct2=(B.cct2||0)+dt;
 if(bl.pollen){B.pT=(B.pT||0)+dt;if(B.pT>=20){B.pT=0;const al=B.them.filter(h=>!h.dead);for(let i=0;i<3&&al.length;i++){const h=al.splice(Math.floor(Math.random()*al.length),1)[0];hit(h,h.max*.04*bl.pollen,null,{quiet:1,noKb:1,noFx:1});float(h.x,GY-(h.def.hb||54)-12,'Bees!','#e8b830')}}}
 if(bl.ever&&B.pb.hp<B.pb.max&&B.pb.hp>0&&!B.them.some(h=>!h.dead&&h.x>PB-320))B.pb.hp=Math.min(B.pb.max,B.pb.hp+B.pb.max*.01*bl.ever*dt);
 if(bl.overg&&B.cct2-(B.ogT||0)>=.5){B.ogT=B.cct2;for(const u of B.us){if(u.dead||u.def.comp||u.def.summonOnly)continue;const near=B.us.some(q=>q!==u&&!q.dead&&(q.fx.healAura||q.fx.bananaHeal)&&Math.abs(q.x-u.x)<110),m=1+.1*bl.overg;if(near&&!u.og){u.og=1;u.atk*=m}else if(!near&&u.og){u.og=0;u.atk/=m}}}}
function ccDying(o){const bl=B.bl;if(bl.second&&(B.swU||0)<bl.second&&!o.def.comp&&!o.def.summonOnly&&!o.def.final){B.swU=(B.swU||0)+1;o.hp=Math.round(o.max*.5);o.healT=.6;float(o.x,GY-(o.def.hb||54)-14,'Second wind!','#5ee07a');return true}return false}
function ccDied(o){const bl=B.bl;if(o.def.comp||o.def.summonOnly)return;
 if(bl.leaves)for(const q of B.us)if(q!==o&&!q.dead&&Math.abs(q.x-o.x)<200)healFx(q,q.max*.1*bl.leaves);
 if(bl.hseed&&Math.random()<.15*bl.hseed&&P.bambooShoot){const q=mk(P.bambooShoot,'bambooShoot',0,o.x);q.owner=o;B.us.push(q);float(o.x,GY-60,'A sapling grows','#3f9a3f')}}
function ccBase(b,d){const bl=B.bl;if(bl.ring&&!B.ringD&&b===B.pb&&b.hp-d<=b.max*.5){B.ringD=1;for(const h of B.them)if(!h.dead)hit(h,h.max*.1*bl.ring,null,{quiet:1,noKb:1,noFx:1});float((EB+PB)/2,GY-200,'Ring burst!','#8a4fc4');B.shake=.3;for(let i=0;i<3;i++)B.fx.push({ring:1,x:PB-60,y:GY-6,vx:0,vy:0,life:.8,r:100+i*80,col:'138,79,196'})}}

$('#goCC').onclick=()=>ccScreen();

/* ---- Auto: picks blessings and deploys plants by itself (Canopy Climb only) ---- */
const CCBPRI=['mythp','roots','sap','second','mast','ever','bark','rmem','seed','overg','mulch','epicp','rarep','quick','leaves','ring','hseed','late','pollen','wind'];
/* Build 36.67: Auto picks blessings for the team in S.team: a blessing that does nothing for it (Mythic Pride with no Mythics, Mulch with no healer) is worth much less. */
function ccTeamNeed(){const t={n:0,rare:0,epic:0,mythic:0,heal:0,big:0};for(const k of S.team||[]){const d=UNITS.find(u=>u.k===k);if(!d)continue;t.n++;if(d.tier in t)t[d.tier]++;if((d.fx&&(d.fx.healAura||d.fx.bananaHeal))||/heal/i.test(d.role||''))t.heal++;if(d.cost>=500)t.big++}
 const n=Math.max(t.n,1),sh=x=>Math.min(1,2*x/n),hl=Math.min(1,t.heal/2);
 return {mythp:sh(t.mythic),rarep:sh(t.rare),epicp:sh(t.epic),mulch:hl,overg:hl,mast:t.big?1:.6}}
function ccAutoBless(of){const R=ccS().run,offer=ccOffer(of,R.seed,0);if(!offer.length){R.pend=null;return}
 const need=ccTeamNeed(),val=b=>{const n=(R.bless.find(x=>x.id===b.id)||{}).n||0,rel=need[b.id]==null?1:need[b.id];return (CCBPRI.length-CCBPRI.indexOf(b.id))*(.15+.85*rel)-n*3};
 offer.sort((a,b)=>val(b)-val(a));
 const b=offer[0],e=R.bless.find(x=>x.id===b.id);if(e)e.n++;else R.bless.push({id:b.id,n:1});R.pend=null;save()}
const CCHEAL=/heal|medic|medicine|support|booster|soothing/i,CCTANK=/tank|wall|guard|blocker|holder|behemoth|mountain|colossus|giant|unmovable|stump|shelter/i;
function ccAuto(dt){B.aT=(B.aT||0)-dt;if(B.pendM&&B.storm>=1){B.pendM=0;monsoon()}if(B.aT>0)return;B.aT=.4;
 const en=B.them.filter(h=>!h.dead),own=B.us.filter(u=>!u.dead&&!u.def.comp&&!u.def.summonOnly);
 const near=en.filter(h=>h.x>PB-720),boss=en.some(h=>h.def&&h.def.boss),front=own.length?Math.min(...own.map(u=>u.x)):PB;
 const nearFront=en.filter(h=>h.x>front-260).length,danger=near.length>0||nearFront>=3||boss||B.pb.hp<B.pb.max*.6;
 if(B.storm>=1&&(nearFront>=3||near.length||boss)){monsoon();return}
 if(B.can<6&&B.water>=canCost()&&(B.can<2||!danger||B.water>maxW()*.8||B.t<30)){buyRain();return}
 if(B.us.length>=60)return;
 const ok=Object.keys(B.defs).filter(k=>{const d=B.defs[k];if(B.cds[k]>0||d.cost>maxW())return false;if(B.mods.budget&&d.cost>B.mods.budget)return false;if((d.tier==='secret'||d.tier==='apo')&&B.us.some(q=>q.k===k&&!q.dead))return false;if(d.tier==='reg'&&B.rg&&B.rg.awake)return false;return true});
 if(!ok.length)return;
 const aff=ok.filter(k=>B.defs[k].cost<=B.water);
 const isHeal=k=>{const d=B.defs[k];return !!(d.fx&&(d.fx.healAura||d.fx.bananaHeal))||/heal/i.test(d.role||'')},isTank=k=>CCTANK.test(B.defs[k].role||'')&&!isHeal(k);
 const tanks=own.filter(u=>isTank(u.k)).length,heals=own.filter(u=>isHeal(u.k)).length,hurt=own.some(u=>u.hp<u.max*.7);
 const best=l=>l.slice().sort((a,b)=>B.defs[b].cost-B.defs[a].cost)[0];
 const pickFrom=(f)=>{const l=aff.filter(f);return l.length?best(l):null};
 let pick=null;
 if(!aff.length)return;
 const big=best(ok),holding=!danger&&own.length>=3&&B.defs[big].cost>B.water&&B.water<maxW()*.9&&B.defs[big].cost>=B.defs[best(aff)].cost*1.8;
 if(holding)return;
 if(own.length<2)pick=pickFrom(isTank)||best(aff);
 else if(tanks<2&&danger)pick=pickFrom(isTank);
 if(!pick&&own.length>=3&&!heals&&(hurt||tanks>=2))pick=pickFrom(isHeal);
 if(!pick&&tanks<Math.ceil(own.length/3))pick=pickFrom(isTank);
 if(!pick)pick=best(aff);
 if(pick)deploy(pick)}
