/*§§ =========================================================================
   07. Ketapang themes: Overture Easter egg and Colossus theme    (src/js/07-overture.js)
   EGG = the Ketapang Overture (ketapang-overture.mp3, fetched when
   needed; plays instead of the home music 15% of launches or after about
   49 s idle on the home screen, with the scrolling Ketapang scene
   eggScene). KT = the Ketapang Colossus gamelan theme (ketapang-gamelan-
   colossus-v4.mp3). Both wrap MUS.want.
   ========================================================================= §§*/
/* ---------- Easter egg: Ketapang Overture (orchestral start theme, scrolling Ketapang background) ---------- */
const EGG={on:false,pend:false,ctx:null,buf:null,src:null,gain:null,idleT:Date.now(),IDLE:49200,
 need(){if(!EGG.ctx)EGG.ctx=new(window.AudioContext||window.webkitAudioContext)();if(EGG.ctx.state!=='running')EGG.ctx.resume();return EGG.ctx},
 load(){if(EGG.buf)return Promise.resolve(EGG.buf);if(EGG.lp)return EGG.lp;return EGG.lp=fetch('ketapang-overture.mp3').then(r=>r.arrayBuffer()).then(ab=>new Promise((ok,no)=>EGG.need().decodeAudioData(ab,b=>ok(EGG.buf=b),no))).catch(e=>{EGG.lp=null;throw e})},
 play(){if(!S.snd||S.mus===0){return}EGG.pend=false;EGG.load().then(b=>{if(!EGG.on||EGG.src)return;const c=EGG.need(),s=c.createBufferSource(),g=c.createGain();g.gain.value=.85*(S.vMus==null?.7:S.vMus)/.7;s.buffer=b;s.connect(g);g.connect(c.destination);s.onended=()=>{if(EGG.src===s)EGG.stop()};EGG.src=s;EGG.gain=g;EGG.t=c.currentTime;s.start()}).catch(e=>console.log('egg audio',e))},
 start(wait){if(EGG.on)return;EGG.on=true;EGG.w0(null);if(wait){EGG.pend=true}else EGG.play();EGG.t0=performance.now()},
 stop(){const s=EGG.src;EGG.src=null;EGG.pend=false;if(s){try{s.onended=null;s.stop()}catch(e){}}const was=EGG.on;EGG.on=false;EGG.idleT=Date.now();if(was&&document.getElementById('home').classList.contains('on'))MUS.want('start')}};
window.EGG=EGG;{EGG.w0=MUS.want;MUS.want=function(id){if(EGG.on){if(id==='start'&&document.getElementById('home').classList.contains('on'))return;EGG.stop()}EGG.w0.call(MUS,id)}}
addEventListener('pointerdown',()=>{EGG.idleT=Date.now();try{EGG.need();if(EGG.on&&EGG.pend)EGG.play()}catch(e){}},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&EGG.on)EGG.stop()});
const KT={on:false,ctx:null,buf:null,src:null,last:null,lp:null,
 need(){if(!KT.ctx)KT.ctx=EGG.need();if(KT.ctx.state!=='running')KT.ctx.resume();return KT.ctx},
 load(){if(KT.buf)return Promise.resolve(KT.buf);if(KT.lp)return KT.lp;const dec=ab=>new Promise((ok,no)=>KT.need().decodeAudioData(ab,b=>ok(KT.buf=b),no));
  return KT.lp=fetch('ketapang-gamelan-colossus-v4.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(()=>{if(!window.KTDATA)throw 1;const s=atob(window.KTDATA),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer}).then(dec).catch(e=>{KT.lp=null;throw e})},
 start(){if(KT.on||!S.snd||S.mus===0)return;KT.on=true;EGG.w0.call(MUS,null);KT.load().then(b=>{if(!KT.on||KT.src)return;const c=KT.need(),s=c.createBufferSource(),g=c.createGain();g.gain.value=.9*(S.vMus==null?.7:S.vMus)/.7;s.buffer=b;s.connect(g);g.connect(c.destination);s.onended=()=>{if(KT.src===s)KT.end(1)};KT.src=s;s.start()}).catch(e=>{KT.on=false;if(KT.last)EGG.w0.call(MUS,KT.last)})},
 end(back){const s=KT.src;KT.src=null;if(s){try{s.onended=null;s.stop()}catch(e){}}const was=KT.on;KT.on=false;if(was&&back&&KT.last&&typeof B!=='undefined'&&B&&!B.over)EGG.w0.call(MUS,KT.last)}};
window.KT=KT;{const w1=MUS.want;MUS.want=function(id){if(id===null||id==='start'){KT.last=null;if(KT.on)KT.end(0);return w1.call(MUS,id)}KT.last=id;if(KT.on)return;return w1.call(MUS,id)}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&KT.on)KT.end(1)});

/* the home theme (basic, Overture or gamelan) is rolled once per app open (ascRoll) and kept for the session */
/* launch roll: 40% */
if(!/noegg/.test(location.hash))setTimeout(()=>{if(window.ascRoll)ascRoll(true);else if(Math.random()<.4||/egg/.test(location.hash)){EGG.start(true);EGG.load().catch(()=>{})}},0);
const eh=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const EGG_FORMS=['ketapang','ketapangB','ketapangF'];
function eggScene(cw,ch,sc,oy,t,dpr){const x=hx,gy=ch-12-(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tgB'))||0),u=sc*1.45;x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,cw,ch);
 /* sky */
 const g=x.createLinearGradient(0,0,0,gy);g.addColorStop(0,'#f6d9a8');g.addColorStop(.55,'#fbeccb');g.addColorStop(1,'#fdf6df');x.fillStyle=g;x.fillRect(0,0,cw,ch);
 flat(x);x.fillStyle='rgba(255,236,170,.55)';x.beginPath();x.arc(cw*.78,gy*.34,38*u+6*Math.sin(t*.6)*u,0,7);x.fill();x.fillStyle='#ffe38a';x.beginPath();x.arc(cw*.78,gy*.34,26*u,0,7);x.fill();
 /* paper clouds */
 for(let i=0;i<5;i++){const sp=7+i*3,px=((eh(i+9)*900-t*sp*u*.6)%(cw+300)+cw+300)%(cw+300)-150,py=gy*(.12+.12*eh(i+3)+.04*i%3);paper(x,u);x.fillStyle='rgba(255,255,255,.92)';const w=(36+22*eh(i))*u;x.beginPath();x.ellipse(px,py,w,w*.34,0,0,7);x.ellipse(px-w*.45,py+w*.1,w*.55,w*.26,0,0,7);x.ellipse(px+w*.5,py+w*.12,w*.6,w*.25,0,0,7);x.fill()}
 /* hills */
 const hill=(col,base,amp,sp,per,ph)=>{flat(x);x.fillStyle=col;x.beginPath();x.moveTo(0,ch);for(let px=0;px<=cw+8;px+=8){const wx=px/u+t*sp;x.lineTo(px,base-amp*u*(.55+.45*Math.sin(wx/per+ph))-amp*.4*u*Math.sin(wx/(per*.43)+ph*2))}x.lineTo(cw,ch);x.fill()};
 hill('#cfe0b4',gy-34*u,26,5,60,1);hill('#b7d29a',gy-18*u,22,10,45,3);
 /* tree layers, far to near. each tree is one of three stages at a random size */
 const LAY=[{k:.3,sp:9,gap:60,dy:-20,fade:.55,n:14,seed:11},{k:.5,sp:22,gap:95,dy:-9,fade:.25,n:10,seed:41},{k:.85,sp:48,gap:160,dy:4,fade:0,n:7,seed:77}];
 for(const L of LAY){const P=L.n*L.gap,cam=t*L.sp;for(let i=0;i<L.n;i++){const r=eh(L.seed+i),r2=eh(L.seed+i*3.7),form=EGG_FORMS[r<.34?0:r<.67?1:2],size=L.k*(r2<.2?.4+r2*1.5:.8+r2*.55);
   let wx=((i*L.gap+r*L.gap*.5-cam)%P+P)%P-120;const px=wx*u;if(px<-260*u||px>cw+260*u)continue;
   x.save();x.translate(px,gy+L.dy*u);x.scale(u*size,u*size);paper(x,u*dpr*size);DRAW[form](x,t*.8+i,1,Math.max(0,Math.sin(t*1.2+i*2))*.35);x.restore();}
  if(L.fade){flat(x);x.fillStyle='rgba(253,246,223,'+L.fade*.45+')';x.fillRect(0,gy-200*u,cw,200*u+(L.dy)*u)}
  flat(x);x.fillStyle=L.k<.5?'#a9c98d':L.k<.9?'#8fba73':'#6fa55a';x.fillRect(0,gy+L.dy*u,cw,ch)}
 /* falling leaves and sea almonds */
 for(let i=0;i<14;i++){const sp=16+eh(i)*18,px=((eh(i+5)*cw+Math.sin(t*.7+i)*30*u-t*sp*u*.5)%cw+cw)%cw,py=((eh(i+2)*gy+t*sp*u*.55)%(gy+20*u)),red=i%3!==0;flat(x);x.save();x.translate(px,py);x.rotate(t*1.1+i);x.fillStyle=red?'#d9542b':'#e8b23a';x.beginPath();x.ellipse(0,0,5*u,2.6*u,0,0,7);x.fill();x.restore()}
 flat(x);x.fillStyle=PAT;x.fillRect(0,0,cw,ch)}
