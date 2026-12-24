/*§§ =========================================================================
   53. Screen rotation and viewport fixes    (src/js/53-screen-rotation.js)
   Keeps the picture and the tap positions in step after rotation or a
   Telegram viewport change.
   ========================================================================= §§*/
/* ---------- screen rotation: keep what you see and what you tap in the same place ---------- */
{const pin=()=>{try{if(window.scrollX||window.scrollY)window.scrollTo(0,0);const de=document.documentElement,bd=document.body;if(de.scrollTop)de.scrollTop=0;if(bd&&bd.scrollTop)bd.scrollTop=0;if(bd&&bd.scrollLeft)bd.scrollLeft=0;void (document.getElementById('app')||bd).offsetHeight}catch(e){}};
 const refit=()=>{pin();try{if(document.getElementById('battle').classList.contains('on'))fit()}catch(e){}try{if(G.on){gFit();G.ld=1}}catch(e){}};
 let tm=[];const go=()=>{refit();tm.forEach(clearTimeout);tm=[50,150,300,600,1000,1600].map(d=>setTimeout(refit,d));requestAnimationFrame(()=>requestAnimationFrame(refit))};
 addEventListener('resize',go);addEventListener('orientationchange',go);if(screen.orientation&&screen.orientation.addEventListener)screen.orientation.addEventListener('change',go);
 if(window.visualViewport){visualViewport.addEventListener('resize',go);visualViewport.addEventListener('scroll',pin)}addEventListener('scroll',pin,{passive:true});
 const tg=()=>{try{const w=window.Telegram&&Telegram.WebApp;if(w&&!w.__rbVP){w.__rbVP=1;w.onEvent('viewportChanged',go)}}catch(e){}};tg();setTimeout(tg,2500);setTimeout(tg,7000);}

maybeTour();if(SKEY==='rootbound')dailyGift();else{window.__syncDone=dailyGift;tgReady.then(w=>{if(!w)dailyGift()});setTimeout(()=>{if(!dailyGift.ran){dailyGift()}},4000)}
