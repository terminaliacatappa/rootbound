/*§§ =========================================================================
   43. Ketapang ascension menu    (src/js/43-ascension-menu.js)
   The home screen after World 10 (offscreen workers in menu-ascension/).
   Any failure falls back to the normal menu.
   ========================================================================= §§*/
/* ===== Ketapang ascension menu =====
   Only after World 10 is cleared (S.clr[71]); #asc forces it, #noasc turns it off.
   Own files in menu-ascension/ (scene.js here, the sprite painters in a worker).
   Any failure (no worker, a sprite error, a slow load) drops back to the normal menu. */
const ASC_PREVIEW=false; /* PRIVATE REVIEW BUILD ONLY: true skips the World 10 check. Must be false before this goes live. */
const ASC={want:false,A:null,ready:false,failed:false,script:0,worker:null,inf:null,queue:[],busy:false,done:0,t0:0,rw:0,rh:0,last:0,readyT:0,px:null,
 sup:typeof Worker!=='undefined'&&typeof OffscreenCanvas!=='undefined'&&'transferToImageBitmap' in OffscreenCanvas.prototype};
function ascLayout(on){const h=document.getElementById('home');if(h)h.classList.toggle('asc',!!on)}
function ascFail(why){console.log('ascension menu off:',why);SESS.t='basic';ASC.want=false;ASC.failed=true;ascLayout(false);EGG.noIdle=0;if(AGM.on){AGM.stop(0);if(document.getElementById('home').classList.contains('on'))MUS.want('start')}try{ASC.worker&&ASC.worker.terminate()}catch(e){}ASC.worker=null;ASC.A=null;ASC.ready=false;ASC.queue=[];ASC.inf=null;ASC.busy=false}
function ascFree(){try{ASC.worker&&ASC.worker.terminate()}catch(e){}ASC.worker=null;ASC.A=null;ASC.ready=false;ASC.queue=[];ASC.inf=null;ASC.busy=false;ASC.rw=ASC.rh=0}
function ascLoad(){if(ASC.script)return;ASC.script=1;const sc=document.createElement('script');sc.src='menu-ascension/scene.js';sc.onload=()=>{ASC.script=typeof Ascension==='function'?2:3};sc.onerror=()=>{ASC.script=3};document.head.appendChild(sc)}
/* decide the menu background; true when it handled the choice (World 10 cleared) */
var SESS={t:null};
function ascRoll(launch){const h=location.hash,force=/#asc\b/.test(h);
 const ok=!(/#noasc\b/.test(h)||ASC.failed||!ASC.sup||!(force||ASC_PREVIEW||(S.clr&&S.clr[71])));
 if(launch){if(force&&ok)SESS.t='gamelan';else if(/egg/.test(h))SESS.t='overture';else if(ok)SESS.t=Math.random()<.5?'gamelan':'overture';else SESS.t=Math.random()<.4?'overture':'basic'}
 let t=SESS.t||'basic';if(t==='gamelan'&&!ok)t='basic';
 if(t==='gamelan'){EGG.noIdle=1;ASC.want=true;ASC.t0=performance.now();ASC.last=0;ASC.readyT=0;ascLayout(true);ascLoad();AGM.start();return true}
 EGG.noIdle=0;ASC.want=false;if(ok||ASC.sup)ascLayout(false);
 if(t==='overture'){EGG.start(!(EGG.ctx&&EGG.ctx.state==='running'));EGG.load().catch(()=>{})}
 return true}
function ascShow(id){const home=document.getElementById('home');
 if(id==='home'){if(!home.classList.contains('on'))ascRoll(false);return}
 if(ASC.want){ASC.want=false;ascLayout(false);EGG.noIdle=0;if(!(id==='team'||id==='pods'||id==='green'))AGM.stop(1)}
 if(id==='battle'||id==='grove')ascFree()}
window.ascRoll=ascRoll;window.ascShow=ascShow;
function ascPump(){if(ASC.busy||!ASC.queue.length||!ASC.worker)return;const job=ASC.queue.shift(),Sz=job.kind==='living'?ASC.sz.livingS:ASC.sz.huskS;ASC.busy=true;ASC.inf=job;ASC.worker.postMessage({id:1,job,S:Sz})}
function ascStartWorker(){
 try{const w=new Worker('menu-ascension/worker.js');ASC.worker=w;
  w.onmessage=e=>{if(ASC.worker!==w)return;ASC.busy=false;const job=ASC.inf;ASC.inf=null;if(e.data.error)return ascFail('sprite '+e.data.error);if(ASC.A&&job){ASC.A.accept(job,e.data.out);ASC.done++;if(!ASC.ready&&ASC.A.readyEnough()){ASC.ready=true;ASC.readyT=performance.now()}}ascPump()};
  w.onerror=()=>{if(ASC.worker===w)ascFail('worker error')}}catch(e){ascFail('worker '+e)}}
function ascInit(){const A=Ascension(),St=A.S;
 St.shimmer=document.createElement('canvas');St.make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
 const rm=matchMedia('(prefers-reduced-motion: reduce)');St.reduce=rm.matches;ASC.A=A;ASC.rw=ASC.rh=0;ASC.done=0;ASC.ready=false;ASC.sz=null}
/* one frame; true when it drew the background */
function ascFrame(ts,cw,ch,dpr){
 try{
  if(ASC.script===3){ascFail('scene.js did not load');return false}
  const cv=hc,fill=a=>{hx.setTransform(1,0,0,1,0,0);hx.globalAlpha=a==null?1:a;hx.fillStyle='#000';hx.fillRect(0,0,cv.width,cv.height);hx.globalAlpha=1};
  if(ASC.script!==2){fill();return true}
  if(!ASC.A)ascInit();
  const A=ASC.A;
  if(ASC.rw!==cv.width||ASC.rh!==cv.height){ASC.rw=cv.width;ASC.rh=cv.height;A.resize(cv.width,cv.height,dpr)
   if(!ASC.sz){ASC.sz=A.sizes();ASC.queue=A.jobs(0);ascStartWorker();ascPump()}}
  if(!ASC.ready&&performance.now()-ASC.t0>45000){ascFail('too slow');return false}
  const dt=ASC.last?Math.min(.1,(ts-ASC.last)/1000):0;ASC.last=ts;
  A.step(dt);hx.setTransform(1,0,0,1,0,0);A.draw(hx);
  if(!ASC.ready)fill();else{const f=Math.min(1,(performance.now()-ASC.readyT)/1200);if(f<1)fill(1-f)}
  return true
 }catch(e){ascFail('frame '+e);return false}}
/* drag sideways to circle the tree */
{const up=()=>{ASC.px=null;if(ASC.A)ASC.A.S.dragging=false};
 hc.addEventListener('pointerdown',e=>{if(!ASC.want||!ASC.A)return;ASC.px=e.clientX;ASC.A.S.dragging=true;try{hc.setPointerCapture(e.pointerId)}catch(_){}});
 hc.addEventListener('pointermove',e=>{if(ASC.px==null||!ASC.A)return;const S2=ASC.A.S;S2.dragX=Math.max(-1,Math.min(1,S2.dragX+(e.clientX-ASC.px)/innerWidth*-1.6));ASC.px=e.clientX});
 hc.addEventListener('pointerup',up);hc.addEventListener('pointercancel',up)}
/* gamelan theme (Gamelan Colossus v4) while the ascension menu shows; repeats after a short pause.
   Starts on a tap if the browser has not unlocked audio yet (click/touchend count on iOS). Shared file with battle: ketapang-gamelan-colossus-v4.mp3 */
const AGM={on:false,src:null,gain:null,buf:null,lp:null,tm:0,
 load(){if(AGM.buf)return Promise.resolve(AGM.buf);if(AGM.lp)return AGM.lp;return AGM.lp=fetch('ketapang-gamelan-colossus-v4.mp3').then(r=>r.arrayBuffer()).then(ab=>new Promise((ok,no)=>EGG.need().decodeAudioData(ab,b=>ok(AGM.buf=b),no))).catch(e=>{AGM.lp=null;throw e})},
 play(){clearTimeout(AGM.tm);if(!AGM.on||AGM.src||!S.snd||S.mus===0||document.hidden)return;let c;try{c=EGG.need()}catch(e){return}if(c.state!=='running')return;
  AGM.load().then(b=>{if(!AGM.on||AGM.src||c.state!=='running')return;const s=c.createBufferSource(),g=c.createGain();g.gain.value=.8*(S.vMus==null?.7:S.vMus)/.7;s.buffer=b;s.connect(g);g.connect(c.destination);
   s.onended=()=>{if(AGM.src===s){AGM.src=null;AGM.gain=null;if(AGM.on)AGM.tm=setTimeout(AGM.play,4000)}};AGM.src=s;AGM.gain=g;s.start()}).catch(e=>console.log('gamelan',e))},
 halt(fade){clearTimeout(AGM.tm);const s=AGM.src,g=AGM.gain;AGM.src=null;AGM.gain=null;if(!s)return;try{s.onended=null;if(fade&&g){const t=EGG.ctx.currentTime;g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+.4);s.stop(t+.45)}else s.stop()}catch(e){}},
 start(){if(AGM.on)return;AGM.on=true;try{AGM.w0(null)}catch(e){}AGM.load().catch(()=>{});AGM.play()},
 stop(fade){const was=AGM.on;AGM.on=false;AGM.halt(fade)}};
{AGM.w0=MUS.want;MUS.want=function(id){if(AGM.on){if(id==='start'&&document.getElementById('home').classList.contains('on'))return;AGM.stop(1)}AGM.w0.call(MUS,id)};
 const a0=MUS.apply;MUS.apply=function(){a0.call(MUS);if(AGM.on){if(!S.snd||S.mus===0||document.hidden)AGM.halt(0);else AGM.play()}};
 for(const ev of['click','touchend','pointerdown'])document.addEventListener(ev,()=>{if(AGM.on&&!AGM.src)AGM.play()},true);
 document.addEventListener('visibilitychange',()=>{if(AGM.on){if(document.hidden)AGM.halt(0);else AGM.play()}})}
window.AGM=AGM;window.ASC=ASC;

