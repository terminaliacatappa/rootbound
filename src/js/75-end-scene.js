/*§§ =========================================================================
   75. End scene (after World 20)    (src/js/75-end-scene.js)
   Decides when the scene plays (first clear of 20-8, or Settings) and
   what follows; the scene itself is drawn by endscene/endscene.js,
   loaded on demand.
   ========================================================================= §§*/
/* ===== End scene (Build 36.7) =====
   endscene/endscene.js (loaded on demand) draws the scene; this part decides when it plays and what follows.
   Plays once after the first normal clear of stage 20-8 (S.clr[159]) and from Settings > Help > End scene after that.
   The X appears after 10 s and leads to the endgame tutorial. #endscene / #endtut in the address open them directly (private review). */
const ES={on:false,h:null};
function esLink(u){try{if(window.TG&&TG.openTelegramLink)return TG.openTelegramLink(u)}catch(e){}window.open(u,'_blank')}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[data-tg]');if(a){e.preventDefault();esLink(a.href)}});
function esFail(){ES.on=false;ES.h=null;try{show('home')}catch(e){}}
function esOpen(first,force){
 if(ES.on||!(S.clr[159]||force))return;ES.on=true;
 let sec=document.getElementById('endscene');if(!sec){sec=document.createElement('section');sec.id='endscene';sec.className='screen';document.getElementById('grove').after(sec)}
 const go=()=>{if(!ES.on)return;try{ascFree()}catch(e){}show('endscene');MUS.want(null);
  ES.h=RBEndScene.open({root:sec,base:'endscene/',q:Math.min(3,GQ()),vol:S.vMus,muted:!S.snd||S.mus===0,music:'ketapang-overture.mp3',openLink:esLink,onFail:esFail,onExit:sn=>{ES.on=false;ES.h=null;ES.snap=sn||null;ES.img=null;S.endSeen=1;save();show('home');ES.from='scene';setTimeout(()=>esTut(0),450)}})};
 if(window.RBEndScene)return go();
 const s=document.createElement('script');s.src='endscene/endscene.js';s.onload=go;s.onerror=esFail;document.head.appendChild(s)}
/* the clear card: a picture with the player's Telegram ID and clear status, shared through the phone's Share sheet (a t.me link cannot carry a picture) */
function esTxt(){const u=window.TG&&TG.initDataUnsafe&&TG.initDataUnsafe.user;return 'I cleared World 20 in Rootbound!'+(u&&u.id?' My Telegram ID: '+u.id:' (browser player)')}
/* counters for the clear card, kept from Build 36.39 on: S.st={since:time it started counting, t:real seconds with a battle running (not paused, not in the background), use:{plant:times planted}} */
function stTick(d){try{const st=S.st||(S.st={since:Date.now(),t:0,use:{}});st.t+=d}catch(e){}}
function stUse(k){try{const st=S.st||(S.st={since:Date.now(),t:0,use:{}});st.use[k]=(st.use[k]||0)+1}catch(e){}}
function esStats(){
 const st=S.st,since=st&&st.since?new Date(st.since).toISOString().slice(0,10):'',fmt=t=>{const m=Math.round(t/60);return m<1?'under 1 min':m<60?m+' min':Math.floor(m/60)+' h '+(m%60)+' m'},nm=k=>(P[k]&&(P[k].sn||P[k].n))||k;
 const all=CARDS.filter(k=>hasArt(k)),unl=all.filter(k=>S.inv[k]).length;
 let rs=0;const rc={};for(const k in S.recs||{}){const r=S.recs[k];rs+=r.secs||0;for(const p of r.team||[])rc[p]=(rc[p]||0)+1}
 const o={unl:unl,tot:all.length,wins:S.wins||0,losses:S.losses||0,time:'',fav:'',climb:S.cc&&S.cc.best>0?'Canopy Climb: highest floor '+S.cc.best:''};
 const ct=st?st.t||0:0;
 if(ct>=60)o.time='Time in battle '+fmt(ct)+' (real time, counted since '+since+')';else if(rs>=60)o.time='Not counted before '+(since||'this update')+'. Saved Auto runs: '+fmt(rs)+' of game time';
 let uk=null,un=0,ut=0;if(st&&st.use)for(const k in st.use){ut+=st.use[k];if(st.use[k]>un){un=st.use[k];uk=k}}
 if(ut>=30&&uk&&P[uk])o.fav='Most used plant: '+nm(uk)+' ('+un+' planted since '+since+')';
 else{let ek=null,en=0;for(const k in rc)if(rc[k]>en&&P[k]){en=rc[k];ek=k}if(ek)o.fav='Most used plant: '+nm(ek)+' (estimate, saved Auto runs)'}
 return o}
function esCard(){
 if(!ES.img){const im=new Image();im.onload=()=>{ES.img=im;esCard()};im.onerror=()=>{ES.img=null;ES.snap=null;ES.bgFail=1;esCard()};if(!ES.bgFail){im.src=ES.snap||'endscene/card-bg.jpg';return}}
 const u=window.TG&&TG.initDataUnsafe&&TG.initDataUnsafe.user,id=u?u.id:null,nm=u?[u.first_name,u.last_name].filter(Boolean).join(' '):'',now=new Date(),ST=esStats();
 const worlds=WORLDEND.filter(i=>S.clr[i]).length,stages=Object.keys(S.clr).filter(k=>S.clr[k]).length,hard=Object.keys(S.hclr||{}).length;
 const W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
 if(ES.img)x.drawImage(ES.img,0,0,W,H);else{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#10221a');g.addColorStop(1,'#2d5a2a');x.fillStyle=g;x.fillRect(0,0,W,H)}
 let g=x.createLinearGradient(0,0,0,300);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,300);
 g=x.createLinearGradient(0,H-780,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.62)');g.addColorStop(1,'rgba(0,0,0,.78)');x.fillStyle=g;x.fillRect(0,H-780,W,780);
 x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=14;
 const line=(t,y,px,wt,col)=>{if(!t)return;x.fillStyle=col;let f=px;x.font=wt+' '+f+'px Fredoka,system-ui,sans-serif';while(x.measureText(t).width>W-110&&f>20){f-=2;x.font=wt+' '+f+'px Fredoka,system-ui,sans-serif'}x.fillText(t,W/2,y)};
 line('Rootbound',110,64,700,'#fff8ea');
 line('World 20 cleared!',H-640,104,700,'#fff8ea');
 line((nm?nm+'  ·  ':'')+(id?'Telegram ID '+id:'Browser player'),H-540,54,600,'#fff8ea');
 line(worlds+' of 20 worlds  ·  '+stages+' of 160 stages  ·  '+hard+' Hard',H-470,40,500,'#e8dcc0');
 line('Plants unlocked '+ST.unl+' of '+ST.tot+'  ·  Wins '+ST.wins+'  ·  Losses '+ST.losses,H-410,40,500,'#e8dcc0');
 line(ST.climb,H-350,38,500,'#e8dcc0');
 line(ST.time,H-290,38,500,'#e8dcc0');
 line(ST.fav,H-230,38,500,'#e8dcc0');
 line(now.toISOString().slice(0,10),H-165,36,500,'#cdbf9f');
 line('Thanks for playing! -tcatappa',H-90,46,600,'#fff8ea');
 const url=cv.toDataURL('image/jpeg',.9),txt=esTxt(),chat='https://t.me/tcatappa?text='+encodeURIComponent(txt);
 const say=t=>{const e=document.querySelector('.etLn');if(e)e.textContent=t};
 const pngP=()=>new Promise((ok,no)=>cv.toBlob(b=>b?ok(b):no(new Error('png')),'image/png'));
 const copyOpen=()=>{try{if(!(navigator.clipboard&&window.ClipboardItem))throw 0;navigator.clipboard.write([new ClipboardItem({'image/png':pngP()})]).then(()=>{say('Card copied. In the chat, press and hold the message box and choose Paste, then send.');setTimeout(()=>esLink(chat),900)},()=>say('Copying a picture is not allowed here. Use Share the card instead, or press and hold the picture to save it.'))}catch(e){say('Copying a picture is not available here. Use Share the card instead, or press and hold the picture to save it.')}};
 modal(`<div class="etW"><img class="etPic" src="${url}" alt="Clear card" style="max-height:230px;object-fit:contain"><p class="etLn">A Telegram link cannot carry a picture. Tap Copy card, then paste it in the chat (press and hold the message box).</p></div>`,[
  ['Copy card, then open chat','alt',copyOpen],
  ['Share the card instead','ghost',()=>{cv.toBlob(async b=>{const f=new File([b],'rootbound-clear.jpg',{type:'image/jpeg'});try{if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],text:txt});else say('Sharing a picture is not available here. Use Copy card, or press and hold the picture to save it.')}catch(e){}},'image/jpeg',.9)}],
  ['Open chat (text only)','ghost',()=>esLink(chat)],
  ['Back','ghost',()=>{$('#modal').classList.remove('on');if(ES.ct)esTut(3)}]])}
/* the endgame tutorial: four short pages, each with a picture from the game, a badge for when it opens and reward chips; the detail is in a fold-out */
function esTut(i){
 if(!document.getElementById('esTutCss')){const st=document.createElement('style');st.id='esTutCss';st.textContent='.etW{display:flex;flex-direction:column;gap:7px;text-align:center}.etW h2{margin:0;font-size:26px}.etBd{align-self:center;font-size:12px;font-weight:700;border-radius:12px;padding:2px 12px}.etOk{background:#cfe9c0;color:#26561a}.etWarn{background:#f6e2a8;color:#6a4a00}.etPic{width:100%;border-radius:10px;display:block}.etLn{margin:0;font-size:14px;line-height:1.25}.etBest{background:#f6c445;color:#3a2a00;border-radius:10px;padding:6px 10px;font-weight:700;font-size:15px;line-height:1.25}.etCh{display:flex;flex-wrap:wrap;gap:5px;justify-content:center}.etCh span{background:#efe3c8;border-radius:12px;padding:3px 9px;font-size:13px;font-weight:600}.etW details{text-align:left;font-size:13px}.etW summary{cursor:pointer;font-weight:700;text-align:center}.etW details p{margin:6px 0 0;line-height:1.3}.etDots{font-size:11px;letter-spacing:3px;opacity:.55}.etDm{display:inline-block;background:#2f6fd0;color:#fff;border-radius:10px;padding:8px 16px;font-weight:700;text-decoration:none}';document.head.appendChild(st)}
 const rings=RINGS.map((r,n)=>`${n+1}. <b>${r[0]}</b>`).join(', ');
 const pages=[
 {h:'Canopy Climb',bd:['ok','Open now'],pic:1,ln:'Climb floor after floor with 3 Branches. Win to go up. Lose one and a Branch falls.',best:'🏅 Floor 100: 300 🪵 Heartwood and the title Emergent, plus 100,000 Seeds (1,000 pulls) once a week. After 100 the humans grow much faster, with a reward every 25 floors',ch:['🌱 up to 300 a floor','💧 2 a floor','🪵 1 a floor','📅 Daily: double 🪵','🏁 Floor 10: 5,000 🌱'],
  more:'The button is on the main menu. Every 5 floors you pick 1 of 3 blessings that last the whole run. Every 10th floor is a Guardian floor with a final boss: it saves a checkpoint, pays 20 Dewdrops and, the first time, 10 Heartwood. Seeds per floor are 60 plus 2 per floor. Floor 25 pays 30 Heartwood and floor 50 pays 100. The Daily Climb is the same climb for everyone, and a new day starts at 00:00 Singapore time.'},
 {h:'Tree Rings',bd:['warn','Opens after your first Hard world clear'],pic:2,ln:'Replay a world\'s Hard last stage with new enemy rules, five rings deep.',best:'🪵 Ring 5 first clear: 50 Heartwood',ch:['🪵 Ring N: 10 x N','📆 Ring Trial: 30 🪵 + 5 💧','💧 First Hard clear: 8+'],
  more:'Turn on Hard mode at the top of the stage list and clear stage 8 of any world. That world\'s Tree Rings open, and a Tree Rings button shows on the Canopy Climb screen. Each ring stacks new rules on the one before: '+rings+'. A star challenge pays 50% more Heartwood. The Ring Trial picks one world and ring a week from worlds where you cleared Ring 1, and resets Monday 00:00 Singapore time.'},
 {h:'Ancient forms',bd:['warn','Opens after your first Hard world clear'],pic:3,ln:'Spend Heartwood on an aged look for a Mythic or a secret plant you have taken to potential 7.',best:'🪵 '+ANCP+' Heartwood for a Mythic, 250 for a secret, 300 for The Ketapang',ch:['💚 Healers clear poison','🛡️ Tanks block a hit','🌿 Other Mythics: new look','🌲 Secrets: new shape and a boost','🌳 Ketapang: stacks secrets'],
  more:'The Heartwood shop is on the Tree Rings screen. Wear an Ancient form or take it off whenever you like. The Ketapang\'s passives add to the real secrets already in your team or on the field.'},
 {end:1}];
 const p=pages[i],btns=[],dots=pages.map((_,n)=>n===i?'●':'○').join(' ');let body;
 if(p.end){body=`<div class="etW"><h2>Thank you for playing!</h2><p class="etLn">The plants made it home, and so did you.</p><p class="etLn">You cleared World 20! Send @tcatappa a DM on Telegram to share your clear status!</p><p style="margin:4px 0"><a class="etDm" href="javascript:void(0)" id="etCard">Make my clear card</a> <a class="etDm" style="background:#6a8ab8" href="https://t.me/tcatappa?text=${encodeURIComponent(esTxt())}" data-tg="1">Open chat</a></p><div class="etDots">${dots}</div></div>`}
 else body=`<div class="etW"><span class="etBd ${p.bd[0]==='ok'?'etOk':'etWarn'}">${p.bd[1]}</span><h2>${p.h}</h2><img class="etPic" src="endscene/tut-${p.pic}.webp" alt=""><p class="etLn">${p.ln}</p><div class="etBest">${p.best}</div><div class="etCh">${p.ch.map(x=>'<span>'+x+'</span>').join('')}</div><details><summary>How it works</summary><p>${p.more}</p></details><div class="etDots">${dots}</div></div>`;
 if(i<pages.length-1)btns.push(['Next','alt',()=>esTut(i+1)]);else btns.push([ccOpen()?'Open Canopy Climb':'Done','alt',()=>{if(ccOpen())ccScreen()}]);
 if(i>0)btns.push(['Back','ghost',()=>esTut(i-1)]);else btns.push(['Skip','ghost',()=>{}]);if(p.end)btns.push([ES.from==='settings'?'Done':'Main menu','ghost',()=>{}]);
 modal(body,btns);{const ec=document.getElementById('etCard');if(ec)ec.onclick=e=>{e.preventDefault();$('#modal').classList.remove('on');ES.ct=1;esCard()}}}
if(/#endscene\b/.test(location.hash))setTimeout(()=>esOpen(0,true),1500);
if(/#endtut\b/.test(location.hash))setTimeout(()=>esTut(0),1500);
