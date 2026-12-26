/*§§ =========================================================================
   80. World 21 end screen "Humanity's End"    (src/js/80-end-scene21.js)
   Plays after the first clear of 21-8, before the results card (hook in end()),
   and from Settings > Help. The scene is endscene21/end21.js, which reuses the
   ascension menu's painters (menu-ascension/). Any failure goes straight on.
   ========================================================================= §§*/
const ES21={on:false,h:null};
function e21Load(srcs,ok,bad){let i=0;const next=()=>{if(i>=srcs.length)return ok();const f=srcs[i++],n=f.split('/').pop();if(document.querySelector('script[data-e21="'+n+'"]'))return next();const s=document.createElement('script');s.src=f+'?v='+BUILD;s.dataset.e21=n;s.onload=next;s.onerror=bad;document.head.appendChild(s)};next()}
/* done() runs once, when the scene is closed (x), fails, or cannot load. back = screen to return to. */
function e21Open(done,back){
 if(ES21.on)return;ES21.on=true;
 let sec=document.getElementById('endscene21');if(!sec){sec=document.createElement('section');sec.id='endscene21';sec.className='screen';sec.style.background='#000';document.getElementById('grove').after(sec)}
 sec.innerHTML='';let fin=false;
 const finish=()=>{if(fin)return;fin=true;ES21.on=false;try{ES21.h&&ES21.h.close()}catch(e){}ES21.h=null;sec.innerHTML='';try{show(back||'home')}catch(e){}try{MUS.want(null)}catch(e){}if(back==='home')try{MUS.want('start')}catch(e){}try{done&&done()}catch(e){console.log('e21 done',e)}};
 try{ascFree()}catch(e){}
 show('endscene21');MUS.want(null);
 /* an x from the first moment, in case loading is slow */
 const x0=document.createElement('button');x0.textContent='\u00d7';x0.setAttribute('aria-label','Close');x0.style.cssText='position:absolute;right:6px;top:calc(env(safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px) + 8px);width:48px;height:48px;border:0;background:none;color:rgba(235,240,255,.7);font:300 34px/48px system-ui,sans-serif;padding:0;z-index:3';x0.onclick=finish;sec.appendChild(x0);
 const go=()=>{if(fin)return;try{x0.remove();ES21.h=RBEnd21.open({root:sec,music:'ketapang-gamelan-colossus-v4.mp3',vol:S.vMus,muted:!S.snd||S.mus===0,onFail:finish,onExit:()=>{ES21.h=null;finish()}})}catch(e){console.log('e21 open',e);finish()}};
 e21Load(['menu-ascension/ketapang_real.js','menu-ascension/xform.js','menu-ascension/sprites.js','menu-ascension/scene.js','endscene21/end21.js'],go,finish)}
window.e21Open=e21Open;
if(/#end21\b/.test(location.hash))setTimeout(()=>e21Open(null,'home'),1500);
