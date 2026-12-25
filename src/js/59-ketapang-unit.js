/*§§ =========================================================================
   59. The Ketapang unit (Apotheotic)    (src/js/59-ketapang-unit.js)
   Game side of the floating Ketapang: kc() state, Radiant slam, Dawn,
   Elders, potentials, drawing.
   ========================================================================= §§*/
/* ---------- The Ketapang (Apotheotic) ---------- */
TIERS.apo={n:'Apotheotic',c:'#f4f1e6',sap:500,glow:'#ffffff',l:'#fffdf2'};
{const st=document.createElement('style');st.textContent='.gc[style*="#f4f1e6"]{box-shadow:0 0 12px #fff,0 0 3px #ffe9a0;animation:apoG 2.2s ease-in-out infinite}@keyframes apoG{50%{box-shadow:0 0 22px #fff,0 0 8px #ffd98a}}';document.head.appendChild(st)}
let APOK=0;function APOB(){if(!APOK){APOK=1;APO.bake({gs:2.28,dpr:Math.min(2,window.devicePixelRatio||1),seed:11})}}
DRAW.theketapang=(c,t,w,a,d,o)=>{APOB();if(o&&o.grove){c.scale(.8,.8);APO.draw(c,t,{hover:70,aura:2.4})}else APO.draw(c,t,{})}; /* o.grove: the Grove resident floats lower and a little smaller */
/* The Ketapang (Apotheotic): RADIANT SLAM attack art (Artist, 2026-12-24). Private, for the update after 36.0. Does NOT edit apotheotic.js.
   Needs apotheotic.js (APO, baked first) and, optionally, fire.js (FIRE) for burning ground tufts.
   Same transform as APO.draw: origin = ground under the unit, y up is negative, units are game units.
   Timeline (seconds from start; matches worlds12-20/the-ketapang-spec.md section 9):
     0 to .8 glow builds to bright white, tree rises 14 px | .8 to 1.15 dive (ease in) | 1.15 impact: shock ring, white flash, burning ground, ground cracks,
     screen shake .2 s | 1.15 to 2.0 slow rise back (eased) | 1.4 + .25 (i-1): pillar pair i erupts at x = +-90 i (rise .15, hold .2, fade .2) | ends 3.75.
   Seeds (fruits) are SEPARATE: each follows the tree with its own damped spring (time constant about .45 s, slightly different per fruit):
     they hang above during the dive, sink, overshoot below the tree, then trail back up behind it. Ring radius widens up to +25% while they lag.
   API:  const S = SLAM.create({R:260, pairs:7, step:.25});  S.start(t);  each frame: S.update(dt, t); if (S.active) S.draw(c, t, {fruits, shield...}) else APO.draw(...)
         S.tt = time since start, S.active, S.shake() 0..1, S.T = beats, S.pillarAt(i) = start time of pillar pair i (1-based), S.impactAt.
   All radii and ages are clamped, so age 0 is safe. */
const SLAM=(()=>{const PI=Math.PI,TAU=PI*2;
const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const hs=x=>{const v=Math.sin(x*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
const T={glow:.8,dive:.8,impact:1.15,rebound:.2,rise1:2.0,pil0:1.4,step:.25,pilRise:.15,pilHold:.2,pilFade:.2,end:3.75,shakeDur:.2};
const R_UP=96,LIFT=14,NORMAL=170;
let P=null,WH=null;
function bakeAll(){const B=APO.B;if(!B)throw new Error('APO.bake first');if(P&&WH&&WH.src===B.tree)return;
 const mk=(w,h)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv};
 /* pillar of light: 64 x 440, soft edges, white core, warm sides, fades at the top */
 const pc=mk(64,440),g=pc.getContext('2d');let lg=g.createLinearGradient(0,440,0,0);lg.addColorStop(0,'rgba(255,252,235,1)');lg.addColorStop(.4,'rgba(255,246,208,.85)');lg.addColorStop(.8,'rgba(255,232,170,.35)');lg.addColorStop(1,'rgba(255,225,150,0)');g.fillStyle=lg;g.fillRect(0,0,64,440);
 g.globalCompositeOperation='destination-in';const hg=g.createLinearGradient(0,0,64,0);hg.addColorStop(0,'rgba(0,0,0,0)');hg.addColorStop(.28,'rgba(0,0,0,.85)');hg.addColorStop(.5,'rgba(0,0,0,1)');hg.addColorStop(.72,'rgba(0,0,0,.85)');hg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=hg;g.fillRect(0,0,64,440);
 const core=mk(24,440),k=core.getContext('2d');lg=k.createLinearGradient(0,440,0,0);lg.addColorStop(0,'rgba(255,255,255,1)');lg.addColorStop(.6,'rgba(255,255,255,.9)');lg.addColorStop(1,'rgba(255,255,255,0)');k.fillStyle=lg;k.fillRect(0,0,24,440);k.globalCompositeOperation='destination-in';const cg=k.createLinearGradient(0,0,24,0);cg.addColorStop(0,'rgba(0,0,0,0)');cg.addColorStop(.5,'rgba(0,0,0,1)');cg.addColorStop(1,'rgba(0,0,0,0)');k.fillStyle=cg;k.fillRect(0,0,24,440);
 const tint=(src,r,g2,b)=>{const t2=mk(src.width,src.height),q=t2.getContext('2d');q.drawImage(src,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='rgba('+r+','+g2+','+b+',.62)';q.fillRect(0,0,t2.width,t2.height);return t2};
 P={col:pc,core,colC:tint(pc,175,215,255),coreC:tint(core,225,240,255)};
 /* white silhouette of the tree for the bright-white glow */
 const t=B.tree,w=mk(t.width,t.height),wc=w.getContext('2d');wc.drawImage(t,0,0);wc.globalCompositeOperation='source-in';wc.fillStyle='#fffdf4';wc.fillRect(0,0,w.width,w.height);WH={cv:w,src:t}}
/* tree height above ground (trunk base clearance, without roots) at slam time tt; tn = the normal hover height at game time t */
function heightAt(tt,tn){
 if(tt<T.glow){const u=sm(tt/T.glow);return tn*(1-u)+(NORMAL+7+LIFT)*u}
 if(tt<T.impact){const d=cl((tt-T.dive)/(T.impact-T.dive));return(NORMAL+7+LIFT)*(1-d*d)+(-12)*d*d}
 if(tt<T.impact+T.rebound)return-12+12*sm((tt-T.impact)/T.rebound);
 if(tt<T.rise1){const u=sm((tt-T.impact-T.rebound)/(T.rise1-T.impact-T.rebound));return tn*u}
 return tn}
const normalH=t=>NORMAL+(Math.sin(t*TAU/3.5)*.5+.5)*14;
function create(o){o=o||{};const S={tt:-1,active:false,R:o.R||260,pairs:o.pairs||7,back:!!o.back,blastR:o.blastR||120,burn:o.burn||0,step:o.step||T.step,T,fr:[],gt:0,by:0,life:T.end};
 S.impactAt=T.impact;S.pillarAt=i=>T.pil0+S.step*(i-1);S.end=()=>{let m=S.pillarsEnd();for(const k of S.strikes)m=Math.max(m,k.at+SK.L+S.burn);return m+.05};
 /* sky beams: [{x (px from tree, +right), at (s since start; must be >= S.pillarsEnd()), ang (deg from vertical, 20..30, + = from upper left); hit time = at+SK.hit(.4)}]. Game picks targets and passes them to start(t,list); default is random. Beams start only after the last ground pillar has faded. */
 S.pillarsEnd=()=>S.pillarAt(S.pairs)+(S.back?S.step*S.pairs:0)+.5;
 S.randomStrikes=(n,xs)=>{n=n==null?(S.pairs>=11?18:S.pairs>=9?14:10):n;const a=[];let at=S.pillarsEnd();for(let i=0;i<n;i++){a.push({x:xs&&xs.length?xs[i%xs.length]:Math.round((Math.random()*2-1)*700),at:+at.toFixed(3),ang:+(20+Math.random()*10).toFixed(1)});at+=.15+Math.random()*.65}return a};
 S.strikes=[];
 const baseAbs=(tt,t)=>-(heightAt(tt,normalH(t))+R_UP*APO.B.gs/2.28);
 S.start=(t,strikes)=>{S.strikes=strikes||S.randomStrikes();S.bt=S.blasts();S.tt=0;S.active=true;S.gt=t||0;const by=baseAbs(0,S.gt);S.fr=[];for(let i=0;i<9;i++){const h=hs(i*3.7+1);S.fr.push({a:by,v:0,om:2.2*(.86+.28*h),ze:.52+.2*hs(i*5.1),ph:hs(i*9.3)*TAU})}};
 S.update=(dt,t)=>{if(!S.active)return;dt=Math.min(dt,.05);S.tt+=dt;S.gt=t;const n=Math.ceil(dt/.008),h=dt/n;for(let s=0;s<n;s++){const tt=S.tt-dt+h*(s+1),by=baseAbs(tt,t);for(const f of S.fr){const acc=f.om*f.om*(by-f.a)-2*f.ze*f.om*f.v;f.v+=acc*h;f.a+=f.v*h}}
  if(S.tt>S.end()){S.active=false}};
 S.blasts=()=>{const o=[];let last=-9;for(const k of S.strikes){const b=k.at+SK.hit+SK.delay;if(b-last>=SK.shakeGap){o.push(b);last=b}}return o};
 S.shake=()=>{if(!S.active)return 0;const a=S.tt-T.impact;let m=a<0||a>T.shakeDur?0:1-a/T.shakeDur;if(S.bt)for(const b of S.bt){const d=S.tt-b;if(d>=0&&d<SK.shakeDur)m=Math.max(m,.3*(1-d/SK.shakeDur))}return m};
 S.glowAt=()=>{const tt=S.tt;return tt<T.glow?sm(tt/T.glow):tt<T.impact?1:1-sm((tt-T.impact)/.9)};
 S.draw=(c,t,o2)=>{if(!S.active)return null;o2=o2||{};bakeAll();const B=APO.B,gs=B.gs,tt=S.tt,H=heightAt(tt,normalH(t)),by=-(H+R_UP*gs/2.28),g=S.glowAt(),cr=-75*gs;
  /* 1. ground: cracks, blast ring and fire, scorch */
  const ia=tt-T.impact;if(ia>=0){cracks(c,ia,S.R);APO.blast(c,1,0,-26,0,S.R*(o2.R2||1),ia);groundFire(c,t,ia,S.R)}
  /* wind-up ground ring (marks the radius) */
  if(tt<T.impact){const u=sm(tt/T.glow);c.save();c.globalAlpha=.25+.55*u;c.beginPath();c.ellipse(0,-2,S.R*(.35+.65*u),S.R*(.35+.65*u)*.18,0,0,TAU);c.strokeStyle='rgba(255,252,225,1)';c.lineWidth=3+3*u;c.setLineDash([14,10]);c.lineDashOffset=-t*30;c.stroke();c.setLineDash([]);c.beginPath();c.ellipse(0,-2,S.R*u*.97,S.R*u*.97*.18,0,0,TAU);c.fillStyle='rgba(255,240,190,'+(.1+.12*u)+')';c.fill();c.restore()}
  /* 2. pillars (both sides) */
  for(const k of S.strikes){const a=tt-k.at;if(a>=SK.hit&&a<SK.L+S.burn)mark(c,k.x,a-SK.hit,k.at,S.blastR,S.burn)}
  for(const k of S.strikes){const a=tt-k.at;if(a>=0&&a<SK.bL)strike(c,k.x,a,k.at,k.ang)}
  for(let i=1;i<=S.pairs;i++){const age=tt-S.pillarAt(i);if(age>=0&&age<T.pilRise+T.pilHold+T.pilFade){pillar(c,-90*i,age,i,t);pillar(c,90*i,age,i+.5,t)}
   if(S.back){const ab=tt-(S.pillarAt(S.pairs)+S.step*(S.pairs-i+1));if(ab>=0&&ab<T.pilRise+T.pilHold+T.pilFade){pillar(c,-90*i,ab,i+.2,t,true);pillar(c,90*i,ab,i+.7,t,true)}}}
  /* 3. fruits behind, the tree, white glow, fruits in front */
  const fl=o2.fruits||dflt(),pos=fl.map((f,k)=>{const idx=f.slot==null?k:f.slot,st=S.fr[idx%9],sl=APO.slot('ring',idx,t),lag=st.a-by,L=cl(Math.abs(lag)/110),x=sl.x*(1+.25*L)+Math.sin(t*1.7+st.ph)*6*L,y=st.a+sl.y+Math.sin(t*2.3+st.ph)*4*L;return{f,sl,st,x,y,L}});
  for(const q of pos)if(!q.sl.front)fruitDraw(c,q,t);
  const r=(o2.drawFn||APO.draw)(c,t,Object.assign({},o2,{hover:H,bob:0,fruits:[],noRing:true}));
  const cx=0,cyy=by+cr;
  c.save();c.translate(0,by);c.globalAlpha=cl(g*.72);c.drawImage(WH.cv,-B.ox/B.dpr,-B.oy/B.dpr,WH.cv.width/B.dpr,WH.cv.height/B.dpr);c.restore();
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=cl(g*.55);c.drawImage(B.halo,cx-300,cyy+30-300,600,600);c.globalAlpha=cl(g*.45);c.drawImage(B.halo,cx-170,cyy+30-170,340,340);c.restore();
  motes(c,t,tt,by,g);
  for(const q of pos)if(q.sl.front)fruitDraw(c,q,t);
  /* 4. impact flash */
  if(ia>=0&&ia<.35){const k=ia/.35;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=(1-k)*(1-k)*.8;c.drawImage(B.halo,-420,-210,840,420);c.globalAlpha=(1-k)*.7;c.drawImage(B.halo,-260,-130,520,260);c.restore()}
  return r};
 function dflt(){const a=[];for(let i=0;i<9;i++)a.push({kind:i%3,slot:i,age:9});return a}
 function fruitDraw(c,q,t){const f=q.f,sp=Math.abs(q.st.v),sz=74*q.sl.s*(q.sl.front?1:.82);
  if(sp>60){c.save();c.globalCompositeOperation='lighter';c.lineCap='round';const len=Math.min(70,sp*.1),sg=q.st.v>0?-1:1;c.strokeStyle='rgba(255,246,210,'+cl(sp/700,0,.55)+')';c.lineWidth=7;c.beginPath();c.moveTo(q.x,q.y);c.lineTo(q.x,q.y+sg*len);c.stroke();c.strokeStyle='rgba(255,255,255,'+cl(sp/500,0,.7)+')';c.lineWidth=2.4;c.stroke();c.restore()}
  APO.fruit(c,f.kind,q.x,q.y,sz,t*1.4+(f.slot||0)+q.st.v*.002,t,f.age==null?9:f.age)}
 return S}
/* ground cracks: jagged glowing lines from the impact point, laid on the lane ellipse; age since impact */
function cracks(c,age,R){const a=cl(age/2.4);if(a>=1)return;const grow=sm(age/.25),fade=a<.35?1:1-(a-.35)/.65;c.save();c.globalCompositeOperation='lighter';c.lineCap='round';c.lineJoin='round';
 for(let pass=0;pass<2;pass++){c.lineWidth=pass?1.6:6;c.strokeStyle=pass?'rgba(255,255,235,'+fade+')':'rgba(255,150,50,'+.5*fade+')';
  for(let i=0;i<10;i++){const an=i/10*TAU+hs(i)*.3,L=R*(.5+.45*hs(i+4))*grow;c.beginPath();c.moveTo(0,-2);let x=0,y=0,d=an;for(let s=1;s<=7;s++){d+=(hs(i*7+s)-.5)*.9;x+=Math.cos(d)*L/7;y+=Math.sin(d)*L/7*.22;c.lineTo(x,y-2)}c.stroke()}}
 c.restore()}
/* burning ground: flame tufts all round the blast, flicker for about 3 s (game's FIRE.flames when loaded) */
function groundFire(c,t,age,R){if(typeof FIRE==='undefined'||age<.25)return;const a=cl((age-.25)/.4),fade=age<2.4?1:cl(1-(age-2.4)/.9);if(fade<=0)return;c.save();c.globalAlpha=a*fade;for(let i=0;i<9;i++){const an=i/9*TAU+hs(i)*.5,d=R*(.35+.55*hs(i+3));c.save();c.translate(Math.cos(an)*d,Math.sin(an)*d*.2);FIRE.flames(c,t+i,26,38+14*hs(i),2);c.restore()}c.restore()}
/* one pillar: age 0..0.55 (rise .15, hold .2, fade .2); x = ground position, i for variation */
/* sky beam (Designer 9.6): faint ground glow column 0.25 s as warning, then full beam as wide as a pillar: fall .15, hold .2, fade .2, slanted 20-30 deg from the upper left. Hit at age .4. */
let BM=null;function beamSprite(){if(BM)return BM;const W=96,Hh=256,cv=document.createElement('canvas');cv.width=W;cv.height=Hh;const g=cv.getContext('2d');
 let h=g.createLinearGradient(0,0,W,0);h.addColorStop(0,'rgba(255,236,170,0)');h.addColorStop(.22,'rgba(255,240,185,.55)');h.addColorStop(.5,'rgba(255,252,235,1)');h.addColorStop(.78,'rgba(255,240,185,.55)');h.addColorStop(1,'rgba(255,236,170,0)');g.fillStyle=h;g.fillRect(0,0,W,Hh);
 g.globalCompositeOperation='destination-in';let v=g.createLinearGradient(0,0,0,Hh);v.addColorStop(0,'rgba(0,0,0,1)');v.addColorStop(.75,'rgba(0,0,0,.8)');v.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=v;g.fillRect(0,0,W,Hh);return BM=cv}
const SK={warn:.25,fall:.15,hold:.2,fade:.2,L:2.0,bL:.8,H:1000,hit:.4,delay:.8,burst:.8,R:120,hitR:70,shakeDur:.1,shakeGap:.25};
function strike(c,x,age,seed,ang){if(!(age>=0&&age<SK.bL))return;const sl=Math.tan((ang==null?20+hs(seed*7)*10:ang)*PI/180),H=SK.H;
 c.save();c.translate(x,0);c.globalCompositeOperation='lighter';
 if(age<SK.warn){const u=age/SK.warn,al=.25+.3*u;c.globalAlpha=al;c.drawImage(P.col,-70,-200,140,200);c.globalAlpha=al*1.4;c.drawImage(APO.B.halo,-70,-14,140,28)}
 else{const a=age-SK.warn,f=a<SK.fall?1-Math.pow(1-a/SK.fall,2):1,al=a<SK.fall+SK.hold?1:Math.max(0,1-(a-SK.fall-SK.hold)/SK.fade),w=(44+8*Math.sin(a*40+seed*5))*(1+.15*(1-al)),h=H*f,fl=.9+.1*Math.sin(a*60+seed*3);
  c.transform(1,0,sl,1,0,0);
  if(f>=1){const u=Math.min(1,(a-SK.fall)/.25),r=16+54*u;c.globalAlpha=al*.8;c.drawImage(APO.B.halo,-70,-16,140,34);c.globalAlpha=al;c.beginPath();c.ellipse(0,-2,r,4+12*u,0,0,TAU);c.strokeStyle='rgba(255,250,225,'+(.9*al)+')';c.lineWidth=3;c.stroke()}
  {const B=beamSprite();c.save();c.beginPath();c.rect(-w,-H,w*2,h);c.clip();c.globalAlpha=al*fl;c.drawImage(B,-w*.75,-H,w*1.5,H);c.globalAlpha=al*fl*.8;c.drawImage(B,-w*.22,-H,w*.44,H);c.restore()}
  if(f<1){c.globalAlpha=.95;c.drawImage(APO.B.halo,-w*1.1,-H+h-22,w*2.2,44)}
  else{c.globalAlpha=al;for(let k=0;k<4;k++){const ph=(a*2.6+hs(seed*5+k))%1;APO.star(c,(hs(k+seed)-.5)*w*.7,-H*.9+ph*H*.85,4+3*hs(k),(1-ph)*.9*al,a*6+k)}}}
 c.restore()}
let BL=null;function blobs(){if(BL)return BL;const mk=(st)=>{const cv=document.createElement('canvas');cv.width=cv.height=96;const g=cv.getContext('2d'),r=g.createRadialGradient(48,48,0,48,48,48);for(const [p,col] of st)r.addColorStop(p,col);g.fillStyle=r;g.fillRect(0,0,96,96);return cv};
 return BL={w:mk([[0,'rgba(255,255,248,1)'],[.35,'rgba(255,238,170,.85)'],[.7,'rgba(255,205,110,.35)'],[1,'rgba(255,190,90,0)']]),o:mk([[0,'rgba(255,196,96,.95)'],[.4,'rgba(255,140,50,.6)'],[.75,'rgba(230,90,30,.22)'],[1,'rgba(200,70,20,0)']])}}
/* where a sky beam landed: white-hot spot charges for SK.delay, then bursts (age = s since the beam hit). Explosion time = at+hit+delay (S.bt = times that shake, one per .25 s, amplitude .3). */
function mark(c,x,age,seed,Rb,burn){const D=SK.delay,R=Rb||SK.R;c.save();c.translate(x,0);c.globalCompositeOperation='lighter';
 if(age<D){const u=age/D,pu=.5+.5*Math.sin(age*(14+30*u*u)),r=12+26*u*u+4*pu,al=Math.min(1,age*8)*(.6+.4*pu);
  c.globalAlpha=al*.55;c.drawImage(APO.B.halo,-r*2.2,-r*.55-3,r*4.4,r*1.1);
  c.globalAlpha=al;c.beginPath();c.ellipse(0,-2,r*.7,r*.7*.22,0,0,TAU);c.fillStyle='rgba(255,252,240,1)';c.fill();
  c.strokeStyle='rgba(255,246,200,'+(.9*al*u+.2)+')';c.lineWidth=2;c.beginPath();for(let k=0;k<7;k++){const an=hs(seed*3+k)*TAU,l=r*(.9+1.4*u*hs(k+seed));c.moveTo(Math.cos(an)*r*.3,-2+Math.sin(an)*r*.07);c.lineTo(Math.cos(an)*l,-2+Math.sin(an)*l*.22)}c.stroke();
  c.beginPath();c.ellipse(0,-2,R*(1-u)+4,(R*(1-u)+4)*.2,0,0,TAU);c.globalAlpha=.25+.4*u;c.strokeStyle='rgba(255,240,190,1)';c.lineWidth=2;c.setLineDash([6,6]);c.stroke();c.setLineDash([])}
 else{const a=age-D,B=SK.burst;if(burn>0&&a>.12&&typeof FIRE!=='undefined'){const bt=burn,ba=cl((a-.12)/.3)*(a<bt?1:cl(1-(a-bt)/.6));if(ba>0){c.globalCompositeOperation='source-over';c.globalAlpha=ba;for(let i=0;i<5;i++){const an=i/5*TAU+hs(seed+i)*.7,d=R*(.2+.65*hs(i*2+seed));c.save();c.translate(Math.cos(an)*d,Math.sin(an)*d*.2);FIRE.flames(c,a*1.1+i,26,30+12*hs(i+seed),2);c.restore()}c.globalCompositeOperation='lighter';c.globalAlpha=ba*.35;c.drawImage(APO.B.halo,-R*1.05,-R*.28,R*2.1,R*.5);c.globalCompositeOperation='source-over'}}
  if(a<B){const u=a/B,fa=Math.max(0,1-a/.5),e=1-Math.pow(1-Math.min(1,a/.1),3),sw=e*(1+.18*Math.min(1,a/.5)),cool=Math.min(1,a/.45),al=1-u;const Bs=blobs();
  /* fireball: dome of billows, white-gold core cooling to orange */
  const Rx=R*.78,Hp=105*sw;
  for(let k=0;k<10;k++){const th=(.08+.84*hs(seed+k*1.3))*PI,rho=.3+.7*hs(k*2.9+seed),wob=1+.12*Math.sin(a*14+k*2),sz=(30+16*hs(k+5+seed))*(.5+.5*e)*wob*(1+.25*cool),bx=Math.cos(th)*rho*Rx*e,by=-Math.sin(th)*rho*Hp-sz*.15;
   c.globalAlpha=fa*.9*(1-cool*.55);c.drawImage(Bs.w,bx-sz,by-sz,sz*2,sz*2);c.globalAlpha=fa*(.15+.85*cool)*.9;c.drawImage(Bs.o,bx-sz,by-sz,sz*2,sz*2)}
  {const sz=48*(.4+.6*e);c.globalAlpha=Math.max(0,1-a/.25);c.drawImage(Bs.w,-sz*1.4,-sz*1.1-Hp*.25,sz*2.8,sz*2.2)}
  c.globalAlpha=Math.max(0,1-a/.14);c.drawImage(APO.B.halo,-R*1.5,-R*.6,R*3,R*.95);
  /* ring */
  const re=1-Math.pow(1-Math.min(1,a/.3),3);c.globalAlpha=al*.9;c.beginPath();c.ellipse(0,-2,R*re+8,(R*re+8)*.2,0,0,TAU);c.strokeStyle='rgba(255,248,215,1)';c.lineWidth=5*(1-u)+1;c.stroke();
  /* flung light */
  c.globalAlpha=al;for(let k=0;k<6;k++){const an=(hs(seed+k*2.3)-.5)*2.2,v=260+200*hs(k*3+seed),px=Math.sin(an)*v*a*.9,py=-Math.cos(an)*v*a+300*a*a;APO.star(c,px,py-4,9+7*hs(k+9),al,a*8+k)}
  /* soil chunks and embers in arcs */
  for(let k=0;k<12;k++){const an=(hs(seed*2+k*1.7)-.5)*2.4,v=240+280*hs(k*5+seed),px=Math.sin(an)*v*a*.85,py=-Math.cos(an)*v*a+640*a*a,soil=k<6,z=soil?7+5*hs(k+seed):4;c.globalAlpha=soil?Math.min(1,al*1.6):al;c.globalCompositeOperation=soil?'source-over':'lighter';c.fillStyle=soil?'rgb('+(70+hs(k)*30|0)+',48,30)':'rgb(255,'+(150+hs(k)*80|0)+',60)';c.fillRect(px-z/2,py-z/2,z,z*.8)}
  /* glowing dust puffs left behind */
  c.globalCompositeOperation='lighter';const dp=Math.max(0,Math.min(1,(a-.12)/.2))*(1-Math.max(0,(a-.3)/(B-.3)));for(let k=0;k<3;k++){const dx=(k-1)*R*.5+(hs(seed+k)-.5)*30,r=22+10*hs(k+seed);c.globalAlpha=dp*.5;c.drawImage(Bs.o,dx-r,-r*1.2-8-a*18,r*2,r*1.6)}
 }}
 c.restore()}
function pillar(c,x,age,i,t,cool){const L=T.pilRise+T.pilHold+T.pilFade;if(age<0||age>=L)return;const up=age<T.pilRise?1-Math.pow(1-age/T.pilRise,3):1,al=age<T.pilRise+T.pilHold?1:1-(age-T.pilRise-T.pilHold)/T.pilFade,w=(44+8*Math.sin(age*40+i))*(age<T.pilRise?.6+.4*up:1)*(1+.15*(1-al)),h=380*up,fl=.9+.1*Math.sin(age*60+i*3);
 c.save();c.translate(x,0);c.globalCompositeOperation='lighter';
 /* base flare and ring */
 c.globalAlpha=al*.8;c.drawImage(APO.B.halo,-70,-16,140,34);
 c.globalAlpha=al;c.beginPath();c.ellipse(0,-2,16+54*Math.min(1,age/.25),4+12*Math.min(1,age/.25),0,0,TAU);c.strokeStyle='rgba(255,250,225,'+(.9*al)+')';c.lineWidth=3;c.stroke();
 const pc=cool?P.colC:P.col,pk=cool?P.coreC:P.core,ca=cool?.85:1;c.globalAlpha=al*fl*ca;c.drawImage(pc,-w*.75,-h,w*1.5,h);c.globalAlpha=al*fl*.95*ca;c.drawImage(pk,-w*.18,-h,w*.36,h);
 /* sparks climbing the beam */
 c.globalAlpha=al;for(let k=0;k<5;k++){const ph=(age*2.2+hs(i*5+k))%1;APO.star(c,(hs(k+i)-.5)*w*.7,-ph*h*.9,4+3*hs(k),(1-ph)*.9*al,age*6+k)}
 c.restore()}
/* sparkles lifting off the glowing tree while it charges */
function motes(c,t,tt,by,g){if(g<=.02)return;const cr=by-75*APO.B.gs;for(let i=0;i<14;i++){const ph=(tt*.9+hs(i*3.1))%1,an=hs(i*7.7)*TAU,r=60+hs(i*5.3)*110;APO.star(c,Math.cos(an)*r,cr+30+Math.sin(an)*r*.7-ph*70,6+7*hs(i),Math.sin(ph*PI)*g,t*2+i)}}
return{create,T,cracks,pillar,strike,mark,SK,heightAt,normalH,prewarm:bakeAll}})();

/* The Ketapang (Apotheotic) POTENTIAL art (Artist, 2026-12-24). Private, not wired, not pushed. Does NOT edit apotheotic.js.
   Needs apotheotic.js (APO baked), slam.js (SLAM) for the slam moments, fire.js (FIRE) for burning ground.
   Spec: worlds12-20/the-ketapang-spec.md section 10. Same transform as APO.draw: origin = ground under the unit, up is negative.

   POT.draw(c, t, o)   the figure with its potential look. o = everything APO.draw takes (hover, bob, fruits, orbit, ...) plus
       p        0 | 3 | 7        look: P0 base, P3 brighter crown + second ring of fruits, P7 gold halo + sparkles on every fruit (includes the P3 look)
       shield   0..shieldMax     shield hits left (dome + our own pip ring)
       shieldMax 30 | 40         P1+ has 40: the pip ring grows to 40
       regrow   0..1             progress of the next pip growing back (8 s in the game); the pip swells and glows
       grewAge  s since a pip finished (0..0.5) draws a small pop of light
   P1/P5 shield: pip ring only, drawn here (APO's own ring is fixed at 30).
   P4 burning ground and P7 second ripple are options of SLAM.create: {blastR:160, burn:4} and {back:true, pairs:9}.
   (superseded by elders.js) POT.dawn.draw(c, age, w, h, cx, cy)   P7 "Dawn": full-screen veil, call LAST in screen space (not world space). 1.2 s: 0.6 build, flash peak at 0.6 (damage and heal land), 0.6 fade.
                                          Veil alpha rises and falls smoothly, peak .5: no strobe.
   POT.dawn.heal(c, age, w, h, seed)     per plant, origin at the plant's feet: healing motes and a soft ring for 1.0 s after the flash (age from the flash)
   POT.crown.create(n) -> C: three rings of 12 fruits (36), grow 3 per .4 s (a ring per 1.6 s). C.start(t); C.update(dt); C.draw(c,t,o) (draws all rings, back and front halves around APO.draw: C.drawBack/C.drawFront);
       C.release(t0, targets) fires the rings as waves .2 s apart; C.shots drawn with APO.shot. C.state: 'idle'|'grow'|'hold'|'release'.
   All values clamped; age 0 is safe. */
const POT=(()=>{const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)};
const hs=x=>{const v=Math.sin(x*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
const R_UP=96;
const crownY=()=>-75*APO.B.gs;
/* second ring of fruits (P3+): wider, lower, counter-rotating; i 0..8 */
function ring2(i,t,n){const a=i/n*TAU-t*.38+.4;return{x:Math.cos(a)*262,y:crownY()+118+Math.sin(a)*58-Math.sin(t*1.1+i)*3,front:Math.sin(a)>0,s:.78+.12*Math.sin(a),a}}
function fruitRing(c,t,front,gold,sp){for(let i=0;i<9;i++){const s=ring2(i,t,9);if(s.front!==front)continue;const sz=74*s.s;APO.fruit(c,i%3,s.x,s.y,sz,t*1.1+i,t,9);if(sp)APO.star(c,s.x+sz*.25,s.y-sz*.3,sz*.42,.45+.55*Math.abs(Math.sin(t*4+i*1.7)),t*1.2+i)}}
/* P7: soft rotating rays + big gold halo behind the crown */
function rays(c,t,cy,a){c.save();c.globalCompositeOperation='lighter';c.translate(0,cy);c.rotate(t*.06);c.globalAlpha=a;const g=c.createRadialGradient(0,0,20,0,0,520);g.addColorStop(0,'rgba(255,230,140,.5)');g.addColorStop(1,'rgba(255,220,120,0)');c.fillStyle=g;
 for(let k=0;k<12;k++){c.save();c.rotate(k/12*TAU);c.beginPath();c.moveTo(0,0);c.lineTo(520,-34);c.lineTo(520,34);c.closePath();c.fill();c.restore()}c.restore()}
function halo7(c,t,cy,sp){const p=.5+.5*Math.sin(t*1.5);APO.glow(c,0,cy+10,430+30*p,.55,1);APO.glow(c,0,cy+10,300,.5,0);
 c.save();c.globalCompositeOperation='lighter';c.lineWidth=9;c.strokeStyle='rgba(255,222,120,'+(.5+.15*p)+')';c.beginPath();c.arc(0,cy-8,205,0,TAU);c.stroke();c.lineWidth=3;c.strokeStyle='rgba(255,250,225,.85)';c.beginPath();c.arc(0,cy-8,205,0,TAU);c.stroke();c.lineWidth=2;c.strokeStyle='rgba(255,236,170,.6)';c.beginPath();c.arc(0,cy-8,226+4*p,0,TAU);c.stroke();
 for(let k=0;k<6;k++){const a=t*.35+k/6*TAU;APO.star(c,Math.cos(a)*205,cy-8+Math.sin(a)*205,12+5*Math.sin(t*3+k),.75,t+k)}c.restore()}
function pips(c,t,o,by){const N=o.shieldMax||30,n=Math.max(0,Math.min(N,o.shield==null?N:o.shield)),R=N>30?6:7,rx=N>30?136:128,ry=26,reg=o.regrow;if(o.shield==null)return;
 c.save();c.translate(0,by);for(let i=0;i<N;i++){const a=i/N*TAU+PI/2,x=Math.cos(a)*rx,y=R_UP*1.1+22+Math.sin(a)*ry,on=i<Math.floor(n),front=Math.sin(a)>0;
  if(on){c.globalAlpha=.55+.45*(front?1:.6);c.drawImage(APO.B.pearl,x-R,y-R,R*2,R*2)}
  else if(i===Math.floor(n)&&reg!=null&&reg>=0){const g=cl(reg),e=sm(g),r=R*(.25+.75*e),pu=.6+.4*Math.sin(t*(6+10*g));c.globalAlpha=.35+.65*e;c.drawImage(APO.B.pearl,x-r,y-r,r*2,r*2);APO.glow(c,x,y,14+10*g,(.25+.5*g)*pu,0)}
  else if(i<N&&i>=Math.floor(n)){c.globalAlpha=.16;c.beginPath();c.arc(x,y,R*.55,0,TAU);c.strokeStyle='rgba(230,240,255,1)';c.lineWidth=1;c.stroke()}}
 if(o.grewAge!=null&&o.grewAge>=0&&o.grewAge<.5){const k=o.grewAge/.5,i=Math.max(0,Math.floor(n)-1),a=i/N*TAU+PI/2,x=Math.cos(a)*rx,y=R_UP*1.1+22+Math.sin(a)*ry;APO.glow(c,x,y,16+34*k,1-k,0);APO.star(c,x,y,10+20*k,1-k,k*3)}
 c.globalAlpha=1;c.restore()}
function draw(c,t,o){o=o||{};const p=o.p||0,B=APO.B,by=APO.baseY(t,o),cr=crownY(),N=o.shieldMax||30,oo=Object.assign({},o);
 if(o.shield!=null){oo.shield=o.shield*30/N;oo.shieldStyle='dome'}
 c.save();c.translate(0,by);
 if(p>=7){rays(c,t,cr+10,.16+.04*Math.sin(t*1.3));halo7(c,t,cr,1)}
 else if(p>=3)APO.glow(c,0,cr+10,360,.55+.1*Math.sin(t*1.6),1);
 
 c.restore();
 const r=APO.draw(c,t,oo);
 c.save();c.translate(0,by);
 if(p>=3){ /* brighter crown: warm additive copy of the foliage */
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=(p>=7?.34:.27)*(.85+.15*Math.sin(t*2));c.drawImage(B.tree,-B.ox/B.dpr,-B.oy/B.dpr,B.tree.width/B.dpr,B.tree.height/B.dpr);c.restore()}
 if(p>=7){ /* sparkles on every inner fruit too */
  const fl=o.fruits||[],st=o.orbit||'ring';for(const f of fl){const s=APO.slot(st,f.slot,t);const sz=74*s.s*(s.front?1:.82);APO.star(c,s.x+sz*.22,s.y-sz*.3,sz*.4,.4+.6*Math.abs(Math.sin(t*4.3+f.slot*1.9)),t*1.3+f.slot)}
  for(let i=0;i<10;i++){const ph=(t*.3+hs(i*3.1))%1,an=hs(i*7.7)*TAU;APO.star(c,Math.cos(an)*(120+hs(i)*160),cr+60+Math.sin(an)*(100+hs(i+4)*70)-ph*60,9+8*hs(i+2),Math.sin(ph*PI)*.9,t*2+i)}}
 c.restore();
 pips(c,t,o,by);
 return r}
/* ---- Dawn ---- */
const dawn={draw(c,age,w,h,cx,cy){if(!(age>=0&&age<1.2))return;const u=age<.6?sm(age/.6):1-sm((age-.6)/.6),al=.42*u;if(al<=.004)return;
  c.save();const g=c.createRadialGradient(cx,cy,10,cx,cy,Math.max(w,h)*.95);g.addColorStop(0,'rgba(255,252,236,'+al+')');g.addColorStop(.5,'rgba(255,244,205,'+al*.8+')');g.addColorStop(1,'rgba(255,238,190,'+al*.55+')');c.fillStyle=g;c.fillRect(0,0,w,h);
  const k=age<.6?age/.6:1,rr=k*Math.max(w,h)*.9;c.globalAlpha=Math.min(1,.55*u*(1-k*.4));c.lineWidth=10+20*u;c.strokeStyle='rgba(255,250,225,.55)';c.beginPath();c.ellipse(cx,cy,rr,rr*.55,0,0,TAU);c.stroke();c.restore()},
 heal(c,age,w,h,seed){if(!(age>=0&&age<1.0))return;const u=age/1.0,al=1-u;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=al*.7;APO.glow(c,0,-h*.5,Math.max(w,h)*(.8+.5*u),.8*al,0);
  c.globalAlpha=al*.8;c.beginPath();c.ellipse(0,-2,w*(.5+.7*u),w*(.5+.7*u)*.2,0,0,TAU);c.strokeStyle='rgba(190,255,170,'+al+')';c.lineWidth=3;c.stroke();
  for(let k=0;k<7;k++){const x=(hs(k*3.7+(seed||0))-.5)*w*1.2,ph=(u*1.2+hs(k+(seed||0)))%1,y=-ph*h*1.2;const sz=5+4*hs(k+1);c.globalAlpha=al*Math.sin(ph*PI);c.fillStyle='rgb(200,255,170)';c.fillRect(x-sz*.5,y-sz*.5,sz,sz);if(sz>7)APO.star(c,x,y,sz,al*Math.sin(ph*PI),u*5+k)}c.restore()}};
/* ---- Crown of seeds: three rings of 12 ---- */
const CR=[{rx:178,ry:40,dy:62,sp:.55},{rx:232,ry:52,dy:82,sp:-.44},{rx:286,ry:64,dy:102,sp:.36}];
function crownCreate(){const C={state:'idle',t0:0,tt:0,shots:[],fired:[[],[],[]]};
 const slot=(r,k,t)=>{const q=CR[r],a=k/12*TAU+t*q.sp+r*.5;return{x:Math.cos(a)*q.rx,y:crownY()+q.dy+Math.sin(a)*q.ry,front:Math.sin(a)>0,s:.8+.14*Math.sin(a)+(r?0:.06),a}};
 C.slot=slot;
 C.start=()=>{C.state='grow';C.tt=0;C.shots=[];C.fired=[[],[],[]];C.tgt=null};
 /* fruit k of ring r is grown at age>=0: 3 per .4 s, ring r starts at 1.6 r */
 C.ageOf=(r,k,tt)=>tt-(1.6*r+Math.floor(k/3)*.4);
 C.release=(targets)=>{if(C.state==='idle')return;C.state='release';C.rt=0;C.tgt=targets||[{x:260,y:0}]};
 C.update=dt=>{if(C.state==='idle')return;C.tt+=dt;if(C.state==='grow'&&C.tt>=4.8+.2)C.state='hold';
  if(C.state==='release'){C.rt+=dt;for(let r=0;r<3;r++)for(let k=0;k<12;k++){if(C.fired[r][k]!=null)continue;const at=r*.2+k*.012;if(C.rt>=at){C.fired[r][k]=C.tt;const q=slot(r,k,C.tt),tg=C.tgt[(r*12+k)%C.tgt.length];C.shots.push({kind:(r+k)%3,x0:q.x,y0:q.y,x1:tg.x,y1:tg.y,t0:C.tt,dur:.55+.12*hs(k+r*5),tr:[]})}}
   for(const s of C.shots){const u=(C.tt-s.t0)/s.dur;s.u=u;if(u>=0&&u<=1.05){const e=Math.min(1,u),x=s.x0+(s.x1-s.x0)*e,y=s.y0+(s.y1-s.y0)*e-Math.sin(e*PI)*(160+40*hs(s.x1));s.x=x;s.y=y;s.tr.unshift({x,y});if(s.tr.length>9)s.tr.pop()}}
   C.shots=C.shots.filter(s=>s.u<1.05);if(C.rt>2.2&&!C.shots.length)C.state='idle'}};
 /* draw halves around APO.draw: back before (translate by baseY already applied by caller via C.drawBack(c,t,by)) */
 const half=(c,t,by,front,sp)=>{if(C.state==='idle')return;c.save();c.translate(0,by);for(let r=0;r<3;r++)for(let k=0;k<12;k++){if(C.fired[r][k]!=null&&C.tt>C.fired[r][k])continue;const age=C.ageOf(r,k,C.tt);if(age<0)continue;const q=slot(r,k,t);if(q.front!==front)continue;const sz=56*q.s;APO.fruit(c,(r+k)%3,q.x,q.y,sz,t*1.2+k,t,Math.min(age,9));if(sp)APO.star(c,q.x+sz*.25,q.y-sz*.3,sz*.4,.4+.6*Math.abs(Math.sin(t*4+k*1.9+r)),t+k)}c.restore()};
 C.drawBack=(c,t,by,sp)=>half(c,t,by,false,sp);C.drawFront=(c,t,by,sp)=>half(c,t,by,true,sp);
 C.drawShots=(c,t,by)=>{if(!C.shots.length)return;c.save();c.translate(0,by);for(const s of C.shots)if(s.u>=0&&s.u<=1.05&&s.x!=null){const nx=s.tr[1]?s.tr[1]:{x:s.x-1,y:s.y};APO.shot(c,s.kind,s.x,s.y,Math.atan2(s.y-nx.y,s.x-nx.x),t,s.tr)}c.restore()};
 return C}
return{draw,dawn,crown:{create:crownCreate}}})();
if(typeof window!=='undefined')window.POT=POT;

/* ELDERS' FALL: the Ketapang's P7 moment (Artist, 2026-12-24). Replaces the first "Dawn" look. Private, not wired, not pushed.
   The Ketapang summons its dead: 12 pale husks of dead ketapang (the same husks as the ascension menu, rootbound/menu-ascension/sprites.js makeHusk)
   rise out of cracks in the ground in two staggered rows, hang tilted and swaying, then fall in pairs, root first, rolling from the tree to the far side.
   Timeline (Designer 10.8, seconds from the start of the moment; 'Ancient' = 16 husks, 8 pairs):
     0-1.8 field dims, a pair rises every .3 s (Ancient .22) | 1.8-2.5 hang, shadow rings brighten from 2.0 in order |
     2.5-4.5 the fall rolls: a pair every .4 s (Ancient .286), the pair's two husks .1 s apart, fall time .26 s, first about 300 px in front of the tree, last at the right edge |
     each landing: radius 150, soil burst, white pulse, cracks, dust, shake .2 s; the husk then crumbles for .7 s into bark and ash | 4.5-5.6 veil clears, green-white healing light over healed plants.
   Needs APO (baked, for glow/star), and husk sprites made with SPR.makeHusk (menu-ascension/sprites.js + ketapang_real.js + xform.js, load THOSE first: they capture window.KETA).
   World coords like APO.draw: origin = ground under The Ketapang, up is negative, +x toward the humans.
   API:  ELD.bake(huskSprites[])                     once (4 husks of different seeds are enough; they are reused with flips and sizes)
         const P = ELD.plan({ancient:false, far:880})   far = x of the right edge of the lane. P.landings = [{x,at,R:150,i}] for the game (damage at 'at', heal at 'at')
         ELD.dim(c, age, w, h)       screen space, right after the background, before the units: darkens the backdrop (alpha .55) and clears 4.5-5.6
         ELD.back(c, age, P, t)      world space, before units: far silhouettes, rising and hanging husks, ground cracks and shadow rings
         ELD.front(c, age, P, t)     world space, after units: falling and crumbling husks, impacts, ash
         ELD.shake(age, P)           0..1 (.2 s after each landing)
         ELD.heal(c, age, w, h, seed) per healed plant at its feet; age counted from the landing that heals it (0..1.1)
         ELD.wash(c, age, w, h, cx, cy)  optional screen-space soft light as the veil clears (peak .22, smooth)
   Cost: ~14 drawImage while rising, up to 12 sprites + 12 impacts while falling; all clamped, age 0 safe. */
const ELD=(()=>{const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)};
const hs=x=>{const v=Math.sin(x*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
let SP=[],LOD=1;const T={dimEnd:1.8,hangEnd:2.5,fall:.26,crumble:.7,end:5.6,pairStep:.4,hover:2.5};
function bake(sprites){SP=sprites.filter(Boolean)}
function plan(o){o=o||{};const pairs=Math.max(1,o.pairs||4),far=o.far||880,farL=o.farL==null?far:o.farL,rise=Math.min(.3,1.8/pairs),fs=Math.min(T.pairStep,pairs>1?2.0/(pairs-1):T.pairStep),H=[];
 /* both directions: each side gets `pairs` pairs of husks (Designer 10.9: P0..P7 = 4,5,6,7,8,9,10,12 pairs per side; Ancient +1..2); a pair is two husks .1 s apart; the first pair lands about 150 px from the tree, the last at each field edge, rolling outwards on both sides at once */
 for(let p=0;p<pairs;p++){for(let sd=0;sd<2;sd++){const side=sd?-1:1,ext=sd?farL:far;for(let r=0;r<2;r++){const i=(p*2+sd)*2+r,x=side*(150+(pairs>1?p*(ext-150)/(pairs-1):0)+r*55+(hs(i*3.1)-.5)*24),sc=(r?.82:1)*(.9+.4*hs(i+4)),
   fallAt=T.hover+fs*p+r*.1+hs(i)*.04,landAt=fallAt+T.fall;
  H.push({i,x,row:r,side,sc,hg:350*sc,spr:i%Math.max(1,SP.length),flip:hs(i*2.3)<.5?-1:1,riseAt:rise*p+sd*.06+r*.08,riseDur:.7,hov:(r?250:190)+hs(i)*50,tilt:(hs(i*5)-.5)*.7,fallAt,landAt,seed:i*7+3})}}}
 const n=H.length,lod=n>24?(n>40?.4:.6):1;
 const far2=[],XL=o.xl==null?-720:o.xl,XR=o.xr==null?far+500:o.xr;
 for(let k=0;k<4;k++)for(let j=0;j<14;j++){const q=hs(k*50+j*1.7);far2.push({x:XL+(j+hs(k*9+j*3))*(XR-XL)/14,row:k,sc:[.7,.55,.42,.3][k],al:[.5,.4,.3,.22][k],big:k<1||(k<2&&!(o.lite)),spr:(j+k*2)%Math.max(1,SP.length),flip:q<.5?-1:1,rot:(hs(j+k*5)-.5)*.5,hov:[120,260,380,500][k]+hs(j*2+k)*70,ph:hs(j*3+k)*6,seed:k*30+j})}
 return{H,far:far2,landings:H.map(h=>({x:h.x,at:h.landAt,R:150,i:h.i})),n,lod,rise,tail:T.end}}
function dim(c,age,w,h){if(!(age>=0&&age<T.end))return;const a=age<T.dimEnd?sm(age/T.dimEnd):age<4.5?1:1-sm((age-4.5)/1.1);if(a<=.003)return;c.save();c.fillStyle='rgba(6,10,18,'+(.84*a)+')';c.fillRect(0,0,w,h);c.restore()}
function wash(c,age,w,h,cx,cy){if(!(age>=4.4&&age<5.9))return;const u=age<5.0?sm((age-4.4)/.6):1-sm((age-5.0)/.9),al=.22*u;if(al<=.003)return;c.save();const g=c.createRadialGradient(cx,cy,10,cx,cy,Math.max(w,h));g.addColorStop(0,'rgba(236,255,230,'+al+')');g.addColorStop(1,'rgba(220,245,225,'+al*.4+')');c.fillStyle=g;c.fillRect(0,0,w,h);c.restore()}
/* a husk sprite at (x,y) (base of the trunk): dark smoky grey-violet, wide flat crown (x stretched 1.25), rim light from The Ketapang's side, dim ghost light in the cracks (no stars) */
function huskImg(c,sp,x,y,hgt,flip,rot,sy,glow,keep,t,lite,buryClip){const s=hgt/sp.h;c.save();c.translate(x,y);if(buryClip){c.beginPath();c.rect(-3000,-3000,6000,3000+buryClip);c.clip()}c.rotate(rot);c.scale(flip*s*1.22,s*sy);
 if(keep<1){c.beginPath();c.rect(-sp.w,-sp.oy-4+sp.h*(1-keep),sp.w*2,sp.h*keep+sp.h);c.clip()}
 c.drawImage(sp.dark,-sp.ox,-sp.oy);const li=Math.max(0,Math.min(1,lite==null?.25:lite));if(li>(LOD<1?.2:.01)){c.globalAlpha=li;c.drawImage(sp.lit,-sp.ox,-sp.oy)}
 if(glow>0&&sp.glints&&LOD>=1){c.globalCompositeOperation='lighter';for(const g of sp.glints){const a=(.25+.35*Math.max(0,Math.sin(t*g.sp*1.5+g.ph)))*glow,r=34;c.globalAlpha=a;c.drawImage(glintSp(),g.x-sp.ox-r,g.y-sp.oy-r,r*2,r*2)}}
 c.restore()}
let GL=null;const glintSp=()=>{if(GL)return GL;const cv=document.createElement('canvas');cv.width=cv.height=32;const g=cv.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'rgba(190,180,255,.9)');r.addColorStop(1,'rgba(190,180,255,0)');g.fillStyle=r;g.fillRect(0,0,32,32);return GL=cv};
const lightOf=(x,y)=>Math.exp(-(x*x+(y+150)*(y+150))/(2*420*420));
function ringShadow(c,x,a,R){if(a<=.01)return;c.save();c.globalAlpha=a*.6;c.beginPath();c.ellipse(x,0,R,R*.2,0,0,TAU);c.fillStyle='rgba(0,0,0,.6)';c.fill();c.globalCompositeOperation='lighter';c.globalAlpha=a*.7;c.lineWidth=2;c.strokeStyle='rgba(190,180,255,.8)';c.beginPath();c.ellipse(x,0,R,R*.2,0,0,TAU);c.stroke();c.restore()}
function back(c,age,P,t){if(!SP.length||!(age>=0&&age<T.end+.5))return;LOD=P.lod;
 /* innumerable: the whole sky filled with husks fading into the dark, both sides */
 const fa=sm(age/T.dimEnd)*(age<4.5?1:1-sm((age-4.5)/.8));
 if(fa>.01)for(const f of P.far){if(P.lod<1&&f.row>1&&(f.seed&1))continue;const sp=SP[f.spr],hg=420*f.sc,y=-f.hov+8*Math.sin(t*.5+f.ph)+(1-sm(age/(T.dimEnd*(.5+.5*hs(f.seed)))))*220;c.save();c.globalAlpha=fa*f.al;c.translate(f.x,y);c.scale(f.flip*hg/sp.h*1.22,hg/sp.h);c.rotate(f.rot+.03*Math.sin(t*.5+f.ph));c.drawImage(f.big?sp.dark:sp.low,-sp.ox,-sp.oy,sp.w,sp.h);if(f.big&&lightOf(f.x,y)>.15){c.globalAlpha=fa*f.al*.45*lightOf(f.x,y);c.drawImage(sp.lit,-sp.ox,-sp.oy)}c.restore()}
 for(const h of P.H){const sp=SP[h.spr],ru=sm((age-h.riseAt)/h.riseDur);
  if(age>=h.riseAt){const ca=cl((age-h.riseAt)/.3)*(age<h.landAt?1:1-cl((age-h.landAt)/.4));if(ca>.01){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=ca*.5;c.strokeStyle='rgba(190,180,255,.8)';c.lineWidth=2;c.beginPath();for(let k=0;k<5;k++){const a=(k/5+.1*hs(h.seed+k))*TAU,l=40+50*hs(k+h.seed);c.moveTo(h.x+Math.cos(a)*8,Math.sin(a)*2);c.lineTo(h.x+Math.cos(a)*l,Math.sin(a)*l*.2)}c.stroke();c.restore()}}
  const ringA=age<2.0?0:cl((age-2.0-h.i*.04)/.4)*(age<h.landAt?.9:0);ringShadow(c,h.x,ringA,150*h.sc);
  if(age>=h.fallAt||age<h.riseAt)continue;
  const sway=.07*Math.sin(t*1.3+h.i*1.7),lift=sm((age-(h.fallAt-.55))/.55)*130,hov=h.hov*ru+lift,y=-hov+8*Math.sin(t*1.1+h.i),hang=age>T.dimEnd?1:0;
  c.save();c.beginPath();c.rect(-3000,-3000,6000,ru<1?3000:6000);if(ru<1)c.clip();
  const wob=h.tilt*sm((age-1.2)/.8)+sway;
  huskImg(c,sp,h.x,y,h.hg,h.flip,wob,1,(.5*ru+.4*hang),1,t,.08+.36*lightOf(h.x,y));c.restore()}}
let DU=null;const dustSp=()=>{if(DU)return DU;const cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(170,170,182,.55)');r.addColorStop(.6,'rgba(150,150,165,.28)');r.addColorStop(1,'rgba(140,140,155,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return DU=cv};
let FL=null;const flashSp=()=>{if(FL)return FL;const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(225,215,255,.8)');r.addColorStop(.6,'rgba(170,150,255,.3)');r.addColorStop(1,'rgba(150,130,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return FL=cv};
function landFx(c,h,a,t,lod){lod=lod||1;const R=150*h.sc,k0=Math.min(1,a/.12);c.save();c.translate(h.x,0);
 /* 1. hard flash at the roots, very short, plus a burst of rays going up */
 if(a<.16){const f=1-a/.16;c.globalCompositeOperation='lighter';c.globalAlpha=f;const fr=170*h.sc*(.6+.5*(1-f));c.drawImage(flashSp(),-fr,-fr*.55,fr*2,fr*1.1);c.globalAlpha=f*.8;c.fillStyle='rgba(240,235,255,1)';for(let k=0;k<9;k++){const an=-PI/2+(k-4)*.2+(hs(k+h.seed)-.5)*.1,l=(150+120*hs(k*3+h.seed))*h.sc;c.beginPath();c.moveTo(Math.cos(an)*6-3,0);c.lineTo(Math.cos(an)*l,Math.sin(an)*l);c.lineTo(Math.cos(an)*6+3,0);c.fill()}}
 /* 2. thick cracks with violet light running outward */
 c.globalCompositeOperation='source-over';c.lineCap='round';c.lineJoin='round';const fa=Math.max(0,1-a/2.0);
 const cr=(fn)=>{c.beginPath();for(let k=0,NC=Math.round(11*lod);k<NC;k++){const an=(k/NC+.05*hs(h.seed+k))*TAU,l=(120+190*hs(k+h.seed))*k0*(.5+.5*Math.min(1,a/.3));let x=0,y=0;c.moveTo(0,0);for(let s2=1;s2<=6;s2++){const aa=an+(hs(k*5+s2)-.5)*.8;x+=Math.cos(aa)*l/6;y+=Math.sin(aa)*l/6*.22;c.lineTo(x,y)}}fn()};
 c.globalAlpha=fa;c.strokeStyle='rgba(8,6,12,.95)';c.lineWidth=9;cr(()=>c.stroke());
 c.globalCompositeOperation='lighter';c.globalAlpha=fa*.25;c.strokeStyle='rgba(150,120,255,1)';c.lineWidth=16;cr(()=>c.stroke());c.globalAlpha=fa*.9;c.strokeStyle='rgba(205,190,255,1)';c.lineWidth=3.2;cr(()=>c.stroke());
 /* 3. shockwave: thick bright ring, then a second faint one, and a low air-push band */
 const e=1-Math.pow(1-Math.min(1,a/.3),3),e2=1-Math.pow(1-Math.min(1,Math.max(0,a-.06)/.4),3);
 c.globalAlpha=Math.max(0,1-a/.45);c.lineWidth=14*(1-a/.45)+2;c.strokeStyle='rgb(235,228,255)';c.beginPath();c.ellipse(0,-2,R*1.5*e+6,(R*1.5*e+6)*.2,0,0,TAU);c.stroke();
 c.globalAlpha=Math.max(0,.6*(1-a/.6));c.lineWidth=5;c.strokeStyle='rgb(170,150,255)';c.beginPath();c.ellipse(0,-2,R*1.8*e2+6,(R*1.8*e2+6)*.2,0,0,TAU);c.stroke();
 /* 4. dust wall */
 c.globalCompositeOperation='source-over';
 for(let k=0,ND=Math.round(8*lod);k<ND;k++){const side=k%2?1:-1,d=(.25+.75*hs(k+h.seed)),x=side*R*1.3*e*d,rr=(38+24*hs(k*2+h.seed))*(.6+a*.9),y=-rr*.5-a*80*(.4+hs(k));c.globalAlpha=Math.max(0,1-a/1.3);c.drawImage(dustSp(),x-rr*2,y-rr*1.4,rr*4,rr*2.8)}
 /* 5. soil and rock erupting both sides, up to 2-3 humans high */
 for(let k=0,NK=Math.round(20*lod);k<NK;k++){const side=k%2?1:-1,an=side*(.12+.7*hs(h.seed+k*2.1)),v=430+360*hs(k*3+h.seed),px=Math.sin(an)*v*a*1.15,py=-Math.cos(an)*v*a+1500*a*a*.5;if(py>8)continue;const z=9+12*hs(k+h.seed),rock=k%3===0;c.save();c.translate(px,py);c.rotate(a*8*(hs(k)-.5)*3);c.globalAlpha=Math.max(0,1-a/1.2);c.fillStyle=rock?'rgb(112,108,124)':'rgb('+(70+hs(k)*28|0)+',50,38)';c.beginPath();if(rock){c.moveTo(-z*.5,z*.3);c.lineTo(-z*.2,-z*.5);c.lineTo(z*.45,-z*.35);c.lineTo(z*.5,z*.3);c.closePath()}else c.rect(-z/2,-z*.35,z,z*.7);c.fill();c.restore()}
 c.strokeStyle='rgb(96,80,66)';c.lineWidth=3;for(let k=0,NS=Math.round(10*lod);k<NS;k++){const an=(hs(h.seed+k*4.4)-.5)*2.4,v=400+360*hs(k*7+h.seed),px=Math.sin(an)*v*a,py=-Math.cos(an)*v*a+750*a*a;if(py>8)continue;const r=a*9*(hs(k+2)-.5)*4;c.globalAlpha=Math.max(0,1-a/1.0);c.beginPath();c.moveTo(px-Math.cos(r)*18,py-Math.sin(r)*18);c.lineTo(px+Math.cos(r)*18,py+Math.sin(r)*18);c.stroke()}
 c.restore()}
function front(c,age,P,t){if(!SP.length||!(age>=T.hover-.6&&age<T.end+.6))return;LOD=P.lod;
 for(const h of P.H){if(age<h.fallAt)continue;const sp=SP[h.spr],hg=h.hg;
  if(age<h.landAt){const u=(age-h.fallAt)/T.fall,e=u*u,top=h.hov+130,y=-top*(1-e)+18*e,rot=h.tilt*(1-sm(u*1.5));
   c.save();huskImg(c,sp,h.x,y,hg,h.flip,rot,1,.6,1,t,.08+.34*lightOf(h.x,y));c.restore()}
  else{const a=age-h.landAt;
   if(a<T.crumble+.05){const k=cl(a/T.crumble),sy=a<.1?1-.07*Math.sin(a/.1*PI):1,keep=1-sm(k);
    c.save();huskImg(c,sp,h.x,18,hg,h.flip,0,sy,Math.max(0,1-k)*1.0,keep,t,.08+.34*lightOf(h.x,0),12);
    /* bark and ash falling off the top as it erodes */
    const edge=-hg*keep;c.globalCompositeOperation='source-over';for(let q=0;q<10;q++){const ph=(a*1.3+hs(q+h.seed))%1,px=h.x+(hs(q*3+h.seed)-.5)*hg*.7+ph*30*(hs(q)-.5),py=edge+ph*(-edge)*.95;c.globalAlpha=(1-k)*.9*(1-ph*.5);c.fillStyle=q%3?'rgb(120,116,134)':'rgb(98,82,70)';c.fillRect(px-3,py-3,6,5)}c.restore()}
   else if(a<T.crumble+1.0){const q=(a-T.crumble)/1.0;c.save();for(let k=0;k<12;k++){const px=h.x+(hs(k*3+h.seed)-.5)*hg*.9+q*40*(hs(k)-.5),py=-q*(30+90*hs(k+2))-4;c.globalAlpha=(1-q)*.55;c.fillStyle='rgb(140,138,152)';c.fillRect(px-2,py-2,5,4)}c.restore()}
   if(a<1.7)landFx(c,h,a,t,P.lod)}}}
/* streams of green-gold light from crumbling husks into the friendly plants (plants=[{x,y}] world coords, y = plant centre height, negative) */
function flow(c,age,P,plants,t){if(!plants||!plants.length||!(age>=2.8&&age<T.end+.6))return;c.save();c.globalCompositeOperation='lighter';c.lineCap='round';c.lineJoin='round';
 for(const h of P.H){const a=age-h.landAt;if(a<.1||a>1.7)continue;const pl=plants[h.i%plants.length];
  for(let k=0;k<4;k++){const u0=(a*.95-k*.12-.1)/.85;if(u0<0||u0>1.25)continue;const x0=h.x+(hs(k+h.seed)-.5)*70,y0=-h.hg*(.25+.3*hs(k*2+h.seed)),x1=pl.x+(hs(k*3+h.seed)-.5)*20,y1=pl.y,cx=(x0+x1)/2,cy=Math.min(y0,y1)-90-50*hs(k+3);
   const P2=u=>{u=Math.max(0,Math.min(1,u));const m=1-u;return[m*m*x0+2*m*u*cx+u*u*x1,m*m*y0+2*m*u*cy+u*u*y1]};
   const head=sm(Math.min(1,u0)),len=.3,N=11,al=Math.sin(Math.min(1,u0)*PI)*.95;let prev=P2(head);
   for(let s2=1;s2<=N;s2++){const uu=head-len*s2/N;if(uu<0)break;const q=P2(uu),f=1-s2/N;c.lineWidth=1+4.2*f*f;c.strokeStyle='rgba('+(150+90*(1-f)|0)+',255,'+(150-30*f|0)+','+(al*(.2+.8*f))+')';c.beginPath();c.moveTo(prev[0],prev[1]);c.lineTo(q[0],q[1]);c.stroke();prev=q}
   const hp=P2(head);c.globalAlpha=al;c.fillStyle='rgb(245,255,215)';c.beginPath();c.arc(hp[0],hp[1],2.4,0,TAU);c.fill();
   for(let m=0;m<3;m++){const uu=head-len*hs(k*5+m+h.seed)*.9;if(uu<0)continue;const q=P2(uu);c.globalAlpha=al*.7;c.fillRect(q[0]+(hs(m+k)-.5)*10,q[1]+(hs(m*3+k)-.5)*10,2,2)}}}
 c.restore()}
/* knockback for a unit standing at world x: {dx,dy,rot} to add to its position (px, up is negative) while a husk lands within 150 px; the game applies its own damage */
function knock(age,P,x){let r={dx:0,dy:0,rot:0};for(const h of P.H){const d=x-h.x,a=age-h.landAt;if(Math.abs(d)<160&&a>=0&&a<.7){const dir=d<0?-1:1,u=Math.min(1,a/.55),f=1-Math.abs(d)/200;r.dx+=dir*70*f*sm(u);r.dy-=95*f*Math.sin(u*PI);r.rot+=dir*.9*f*sm(u)*(a<.55?1:0)}}return r}
function shake(age,P){let m=0;for(const h of P.H){const a=age-h.landAt;if(a>=0&&a<.2)m=Math.max(m,.8*(1-a/.2))}return m}
function heal(c,age,w,h,seed){if(!(age>=0&&age<2.4))return;const u=age/2.4,al=Math.sin(Math.min(1,age/.3)*PI*.5)*(1-sm((u-.55)/.45)),grow=sm(age/.8);c.save();c.globalCompositeOperation='lighter';
 /* glow column and ring */
  APO.glow(c,0,-h*.55,Math.max(w,h)*1.1,al*.55,1);APO.glow(c,0,-h*.55,Math.max(w,h)*.7,al*.4,0);
 c.globalAlpha=al*.8;c.strokeStyle='rgba(210,255,170,1)';c.lineWidth=3;c.beginPath();c.ellipse(0,-2,w*(.4+.8*Math.min(1,age/.7)),w*(.4+.8*Math.min(1,age/.7))*.2,0,0,TAU);c.stroke();
 for(let k=0;k<10;k++){const ph=(u*1.4+hs(k+(seed||0)))%1,x=(hs(k*3.7+(seed||0))-.5)*w*1.2,y=-ph*h*1.7;c.globalAlpha=al*Math.sin(ph*PI);c.fillStyle='rgb(220,255,180)';c.fillRect(x-2,y-2,4,4)}
 c.restore();
 /* new leaves sprouting around the plant, staying until the end */
 const la=Math.min(1,age/.6)*(1-sm((u-.8)/.2));c.save();c.globalAlpha=la;for(let k=0;k<7;k++){const side=k%2?1:-1,x=side*(10+hs(k+(seed||0))*w*.45),ph=sm((age-.15*k)/.5),sz=(7+7*hs(k+3))*ph,y=-8-hs(k+6)*h*.5*ph;c.save();c.translate(x,y);c.rotate(side*(.6+.4*hs(k)));c.fillStyle=k%3?'rgb(110,200,90)':'rgb(170,220,100)';c.beginPath();c.ellipse(0,0,sz,sz*.45,0,0,TAU);c.fill();c.restore()}c.restore()}
return{T,bake,plan,dim,back,front,flow,shake,knock,heal,wash}})();
if(typeof window!=='undefined')window.ELD=ELD;

const KET_R=150,KET_RNG=900;
function kc(){return B.ketapang||(B.ketapang={pot:{gp:0,potential:0,elders:{falls:0,husks:0,humansHit:0,dmg:0,healed:0,cooled:0},secondRipples:0,crownWaves:0},shieldsLeft:30,hitsTaken:0,fruitsLanded:0,bursts:0,fruitDmg:0,burned:0,burnDmg:0,ghostOn:[],fieldOn:[]})}
function builtKet(){const b=built('ketapang'),K=P.theketapang;const kq=ketPot(),ks=ketSt(kq);return Object.assign({},b,{hp:Math.round(b.hp*ks),atk:Math.round(b.atk*ks),k:'theketapang',n:K.n,sn:K.sn,sci:K.sci,tier:'apo',role:K.role,cost:750,rng:520,spd:20,big:1,area:0,base:'theketapang',fx:{...K.fx},hb:K.hb,d:K.d,pot:kq})}
function ketInit(u){if(!u.kv){APOB();APO.setOff(0,0);u.kv=APO.volley({R:KET_R});u.shl=ketShMax();u.shMax=u.shl;u.mon=0;u.shT=-99;u.rsl={S:null,next:B.t+ketFirst()};u.dw={on:0,el:0,pend:0,sT:0,sEnd:null,force:0};ketVolMk(u);eldLoad();try{const kk=kc();kk.pot.gp=ketGrowth().gp;kk.pot.potential=ketP()}catch(e){}}}
function ketBurn(h){if(h.dead||h.husk||h.fh)return;h.fh=1;h.fhK=DM.k||'theketapang';h.fhD=Math.max(8,h.max*.012);kc().burned++}
function ketLand(u,info){const x=u.x-info.x,kk=kc();kk.fruitsLanded++;for(const h of B.them.slice())if(!h.dead&&Math.abs(h.x-x)<=info.R){const b=h.hp;hit(h,u.atk*(info.crown?1.5:1),u,{noKb:1,noShield:1,fruit:1});kk.fruitDmg+=Math.max(0,b-Math.max(0,h.hp));ketBurn(h)}
 if(Math.abs(x-(EB+50))<=info.R)hitBase(B.eb,u.atk*(info.crown?1.5:1),0);B.shake=Math.max(B.shake||0,.12);play('ketF',90)}
function ketTick(u,dt){ketInit(u);const kk=kc();try{slamTick(u,dt)}catch(e){u.rsl.S=null;u.rsl.next=B.t+ketEvery();console.log('slam',e)}if(u.dw&&u.rsl&&!u.rsl.S&&u.dw.sEnd==null&&u.dw.pend)u.dw.sEnd=B.t;try{dawnTick(u,dt)}catch(e){u.dw.on=0;console.log('dawn',e)}if(ketP()>=5&&u.shl<u.shMax){u.shRg=(u.shRg||0)+dt;if(u.shRg>=8){u.shRg=0;u.shl++;u.grewT=B.t}}else u.shRg=0;if(u.shMax<ketShMax()){u.shl+=ketShMax()-u.shMax;u.shMax=ketShMax()}kk.shieldsLeft=u.shl;u.mon+=((B.rainT>0?1:0)-u.mon)*Math.min(1,dt*3);
 const tg=B.them.filter(h=>!h.dead&&!h.husk&&u.x-h.x>-60&&u.x-h.x<KET_RNG).sort((a,b)=>(u.x-a.x)-(u.x-b.x));
 {const V=u.kv;if(V.lx==null||Math.abs(u.x-V.lwx)>400){V.lwx=u.x;V.ly=u.y;V.vx=0;V.vy=0}
  /* springy follow: the fruits trail the tree with a soft delay */
  const kx=14,dm=5.5;V.vx+=((u.x-V.lwx)*kx-V.vx*dm)*dt;V.lwx+=V.vx*dt;V.vy+=(((u.y-V.ly)*kx)-V.vy*dm)*dt;V.ly+=V.vy*dt;V.lx=1;
  APO.setOff(Math.max(-140,Math.min(140,u.x-V.lwx)),Math.max(-60,Math.min(60,u.y-V.ly)))}
 u.kv.update(dt,k=>{if(!tg.length||u.rsl.pause)return null;const h=tg[k%tg.length];const gy=(h.y-u.y)*.6;return{x:u.x-h.x,y:gy-(h.def.hb||54)*.5*(h.def.scale||1),gy}},info=>ketLand(u,info))}

/* ---- Radiant slam (spec section 9) ---- */
const SLM={first:10,every:30,R:260,pct:40,floor:8,pil:12,ray:18,blast:14,burn:8,monR:1.25,monD:1.25};
let SLK=0;
function slamCt(){const k=kc();return k.slam||(k.slam={slams:0,crowd:0,humansHit:0,slamDmg:0,pillarHits:0,pillarDmg:0,burns:0,rays:0,rayHits:0,rayDmg:0,blasts:0,blastHits:0,blastDmg:0})}
function slamBurn(h,ct){if(h.dead||h.husk)return;h.fhD=Math.max(h.fhD||0,6+pd15(h,3));if(!h.fh||h.fhT){h.fh=1;h.fhK=DM.k||'theketapang';h.fhT=B.t+SLM.burn}ct.burns++}
function slamHit(u,h,pct,flat,mm,ct,key,fl){const b=h.hp;let d=pd15(h,pct,mm)+flat;if(fl&&!h.def.boss&&!h.def.final)d=Math.max(d,fl);hit(h,d,u,{noKb:1,noShield:1,quiet:1});const dealt=Math.max(0,b-Math.max(0,h.hp));ct[key+'Dmg']+=dealt;slamBurn(h,ct);return dealt}
function slamArea(u,gx,R,pct,flat,mm,ct,hk,key,fl){let n=0;for(const h of B.them.slice()){if(h.dead||h.husk)continue;if(Math.abs(h.x-gx)<=R){slamHit(u,h,pct,flat,mm,ct,key,fl);n++}}ct[hk]+=n;return n}
function slamStart(u,sl,ct){
 const tg=B.them.filter(h=>!h.dead&&!h.husk&&h.x>EB&&h.x<PB&&u.x-h.x>-60&&u.x-h.x<1200);
 if(!tg.length){sl.next=B.t+1.5;return}
 let best=tg[0],bn=-1;for(const h of tg){let n=0;for(const q of tg)if(Math.abs(q.x-h.x)<=SLM.R)n+=(q.def.boss||q.def.final)?2:1;if(n>bn){bn=n;best=h}}
 const mon=B.rainT>0,anc=(typeof ancWorn==='function')&&!!ancWorn(u),mm=mon?SLM.monD:1;
 const ix=Math.max(EB+300,Math.min(u.x,best.x));
 const kp=ketP(),S=SLAM.create({R:SLM.R*(mon?SLM.monR:1),pairs:(anc?ELT.ap:ELT.np)[kp],step:mon?.2:.25,back:kp>=7,blastR:kp>=4?160:120,burn:kp>=4?4:0});
 S.start(B.t,S.randomStrikes((anc?ELT.ar:ELT.nr)[kp]+(mon?2:0),[0]));
 for(const k of S.strikes){k.set=0;k.gx=ix;k.x=0}
 Object.assign(sl,{S,t0:B.t,x0:u.x,ix,mm,mon,anc,pt:0,pause:1,done:{},fz:[]});if(u.dw){u.dw.sT=B.t;u.dw.pend=1}if(kp>=7)slamCt(),kc().pot.secondRipples++;
 u.rsl=sl;ct.slams++;ct.crowd+=bn;play('ketA',60)}
function slamPick(u,sl,k,i){const hs=B.them.filter(h=>!h.dead&&!h.husk&&h.x>EB&&h.x<PB);let gx;
 if(i%2==0&&hs.length){gx=hs[Math.floor(Math.random()*hs.length)].x}else{gx=sl.ix+(Math.random()*2-1)*700;if(i%2==0&&B.them.length==0)gx=sl.ix}
 gx=Math.max(EB+30,Math.min(PB-30,gx));k.gx=gx;k.x=sl.ix-gx;k.set=1}
function slamTick(u,dt){const sl=u.rsl;if(!sl)return;const ct=slamCt();
 if(!sl.S){if(B.t>=sl.next&&!u.dead&&!(u.dw&&u.dw.on))slamStart(u,sl,ct);if(!sl.S){sl.pause=0;return}}
 const S=sl.S;
 if(!S.active){sl.S=null;sl.pause=0;sl.next=sl.t0+ketEvery();return}
 if(sl.t0==null)sl.t0=B.t;
 let rem=dt;while(rem>1e-6&&S.active){const d=Math.min(.05,rem);rem-=d;slamStep(u,sl,S,d,ct)}}
function slamStep(u,sl,S,dt,ct){const pt=S.tt;S.update(dt,B.t);const tt=S.tt,mm=sl.mm,atk=u.atk;
 u.held=Math.max(u.held||0,.3);
 // glide to the target during the wind-up, then stay put
 if(tt<SLAM.T.glow){const e=tt/SLAM.T.glow,s=e*e*(3-2*e);u.x=sl.x0+(sl.ix-sl.x0)*s}else u.x=sl.ix;
 sl.pause=tt<SLAM.T.impact+.45;
 B.shake=Math.max(B.shake||0,S.shake()*.25);
 const ev=(a)=>pt<a&&tt>=a;
 const R=S.R;
 if(ev(SLAM.T.impact)){slamArea(u,sl.ix,R,SLM.pct,0,mm,ct,'humansHit','slam',SLM.floor*atk*mm);
   for(const h of B.them){if(h.dead||h.husk)continue;if(Math.abs(h.x-sl.ix)<=120)stun15(h,1)}
   play('ketS',200)}
 for(let i=1;i<=S.pairs;i++){const a=S.pillarAt(i)+.15;if(ev(a))play('ketP'+((i-1)%5),60);if(ev(a))for(const sd of[-1,1]){const gx=sl.ix-sd*90*i;slamArea(u,gx,70,SLM.pil,2*atk,mm,ct,'pillarHits','pillar')}}
 if(S.back)for(let i=1;i<=S.pairs;i++){const a=S.pillarAt(S.pairs)+S.step*(S.pairs-i+1)+.15;if(ev(a))for(const sd of[-1,1]){const gx=sl.ix-sd*90*i;slamArea(u,gx,70,SLM.pil*.6,1.2*atk,mm,ct,'pillarHits','pillar')}}
 if(S.burn>0&&sl.fz.length&&Math.floor(tt*4)!=Math.floor(pt*4))for(const z of sl.fz){if(tt>z.t1)continue;for(const h of B.them){if(h.dead||h.husk)continue;if(Math.abs(h.x-z.x)<=z.R){h.fh=1;h.fhK=DM.k||'theketapang';h.fhT=B.t+SLM.burn;h.fhD=Math.max(h.fhD||0,6+pd15(h,3))}}}
 // strikes
 S.strikes.forEach((k,i)=>{
  if(!k.set&&tt>=k.at-.02)slamPick(u,sl,k,i);
  if(k.set){k.x=sl.ix-k.gx;
   if(!k.cnt){if(ev(k.at)){ct.rays++;k.cnt=1}}
   if(ev(k.at+SLAM.SK.hit)){slamArea(u,k.gx,SLAM.SK.hitR,SLM.ray,2*atk,mm,ct,'rayHits','ray')}
   if(ev(k.at+SLAM.SK.hit+SLAM.SK.delay)){if(S.burn>0)sl.fz.push({x:k.gx,t1:tt+S.burn,R:S.blastR});ct.blasts++;slamArea(u,k.gx,S.blastR,SLM.blast,2*atk,mm,ct,'blastHits','blast');play('ketB',110)}}});
}
function slamDraw(c,u,o){const sl=u.rsl,S=sl.S,V=u.kv;if(u.dead){S.active=false;sl.S=null;sl.pause=0;u.kv.draw(c,B.t,o);return}
 try{const m=c.getTransform(),f=Math.abs(m.d)||1;SLAM.SK.H=Math.max(1000,Math.min(3200,m.f/f+200))}catch(e){}
 const fl=V.fr.filter(f=>!f.gone).map(f=>({kind:f.kind,slot:f.slot,age:V.t-f.born}));
 S.draw(c,B.t,Object.assign({fruits:fl,orbit:V.orbit},ketP()>=1?{drawFn:POT.draw}:{},o));
 for(const m of V.mus)APO.muzzle(c,m.kind,m.x,m.y,m.age);
 for(const s of V.shots)APO.shot(c,s.kind,s.x,s.y,s.ang,B.t,s.trail,'comet');
 for(const i of V.imps)APO.blast(c,i.kind,i.x,i.y,i.gy,i.R,i.age)}

/* ---- potentials: volley (burst 9 / 12 / crown), Dawn ---- */
let KCWv=null;const KCW={slot:(r,k,t)=>(KCWv||(KCWv=POT.crown.create())).slot(r,k,t)};
function ketPotOpts(u,o){const q=ketP();if(q>=1){o.p=q>=7?7:q>=3?3:0;o.shieldMax=u.shMax;o.shield=u.shl;if(q>=5&&u.shl<u.shMax)o.regrow=Math.min(1,(u.shRg||0)/8);if(u.grewT!=null&&B.t-u.grewT<.5)o.grewAge=B.t-u.grewT;if(u.shl>0)delete o.breakAge}return o}
function ketVolMk(u){const V=u.kv;V.wvs=[];V.nw=0;V.gw=0;V.cl=0;
 V.draw=(c,t,extra)=>{const q=ketP(),fl=V.fr.filter(f=>!f.gone).map(f=>({kind:f.kind,slot:f.slot,age:V.t-f.born}));(q>=1?POT.draw:APO.draw)(c,t,Object.assign({fruits:fl,orbit:V.orbit},extra||{}));for(const m of V.mus)APO.muzzle(c,m.kind,m.x,m.y,m.age);for(const s of V.shots)APO.shot(c,s.kind,s.x,s.y,s.ang,t,s.trail,'comet');for(const i of V.imps)APO.blast(c,i.kind,i.x,i.y,i.gy,i.R,i.age)};
 V.update=(dt,getTarget,onLand)=>{const q=ketP();V.t+=dt;APO.setX(q>=7?KCW.slot:null);const t=V.t;V.fr=V.fr.filter(f=>!f.gone||f.keep);
  const launch=(f,T,crown)=>{const by=APO.baseY(t),sp=APO.slot(V.orbit,f.slot,t),x0=sp.x,y0=by+sp.y,tx=T.x,ty=T.y,cx=x0+(tx-x0)*.3,cy=Math.min(y0,ty)-240;f.gone=1;V.mus.push({kind:f.kind,x:x0,y:y0,age:0});V.shots.push({kind:f.kind,age:0,dur:.95,trail:[],tl:26,T,x:x0,y:y0,ang:0,x0,y0,cx,cy,tx,ty,crown})};
  if(q>=7){APO.setN(12);V.gw+=dt;while(V.gw>=.4){V.gw-=.4;for(let j=0;j<3;j++){const live=V.fr.filter(f=>!f.gone);if(live.length>=36)break;const used=new Set(live.map(f=>f.slot));let s=0;while(used.has(s))s++;V.fr.push({kind:s%3,slot:s,born:t})}}
   const live=V.fr.filter(f=>!f.gone&&!f.rs);
   if(live.length>=12&&t>=V.nw&&getTarget(0)){const list=live.slice(0,12);for(const f of list)f.rs=1;V.wvs.push({list,t0:t,k:0});kc().pot.crownWaves++;V.nw=t+(live.length-12>=12?.2:0)}
   for(const W of V.wvs){while(W.k<12&&t-W.t0>=W.k*.06){const f=W.list[W.k],T=getTarget(W.k);if(f&&T)launch(f,T,1);else if(f){f.rs=0}W.k++}}V.wvs=V.wvs.filter(W=>W.k<12)}
  else{const N=q>=2?12:9,gi=q>=2?.4:.5;APO.setN(N);V.wvs=[];
   if(!V.firing){if(getTarget(0)){if(V.n<N){V.wait+=dt;if(V.wait>=gi*(V.n+1)){V.fr.push({kind:V.n%3,slot:V.n,born:t});V.n++}}else{V.wait+=dt;if(V.wait>=gi*N+.9)V.firing={t0:t,k:0}}}}
   else{const F=V.firing;while(F.k<N&&t-F.t0>=F.k*.06){const f=V.fr[F.k],T=getTarget(F.k);if(f&&T)launch(f,T,0);F.k++}if(F.k>=N&&t-F.t0>1.2+N*.06)V.reset()}}
  for(const s of V.shots){s.age+=dt;const f=Math.min(1,s.age/s.dur),u2=1-f;s.x=u2*u2*s.x0+2*u2*f*s.cx+f*f*s.tx;s.y=u2*u2*s.y0+2*u2*f*s.cy+f*f*s.ty;s.ang=Math.atan2(2*u2*(s.cy-s.y0)+2*f*(s.ty-s.cy),2*u2*(s.cx-s.x0)+2*f*(s.tx-s.cx));s.trail.unshift({x:s.x,y:s.y});if(s.trail.length>s.tl)s.trail.pop();
   if(f>=1&&!s.done){s.done=1;const inf={kind:s.kind,x:s.tx,y:s.ty,gy:s.T.gy||0,R:V.R,age:0,crown:s.crown};V.imps.push(inf);if(onLand)onLand(inf)}}
  V.shots=V.shots.filter(s=>!s.done);for(const i of V.imps)i.age+=dt;V.imps=V.imps.filter(i=>i.age<.9);for(const m of V.mus)m.age+=dt;V.mus=V.mus.filter(m=>m.age<.3)}}
const ELT={np:[7,7,7,8,8,8,9,10],ap:[9,9,9,10,10,10,11,12],nr:[10,10,10,11,12,13,14,16],ar:[14,14,14,15,16,17,18,20],pn:[4,5,6,7,8,9,10,12],pa:[5,6,7,9,10,11,12,14],cap:[.4,.4,.4,.5,.5,.5,.6,.6],hl:[.08,.08,.08,.1,.1,.1,.12,.12]};
function dawnTick(u,dt){const d=u.dw;if(!d||u.dead){if(d)d.on=0;return}
 if(d.on){d.el+=dt;elStep(u,d);if(d.el>=5.6){d.on=0;d.pend=0;d.sEnd=null;d.force=0;B.elV=null}return}
 const sl=u.rsl;if(sl&&sl.S)return;
 if(d.force||(d.pend&&B.t>=d.sT+ketEvery()/2&&d.sEnd!=null&&B.t>=d.sEnd+.5)){elStart(u,d)}}
let ELS={st:0,spr:[],w:null,n:0};
const ELD_HUSKS=[{seed:21,keep:.15,yaw:.5},{seed:33,keep:.08,yaw:-.4,split:1,variant:1},{seed:47,keep:.25,yaw:1.2,variant:2},{seed:58,keep:.05,yaw:2,split:-1}];
function eldLoad(){if(ELS.st)return;ELS.st=1;try{const w=new Worker('menu-ascension/worker.js');ELS.w=w;const next=()=>{if(ELS.n>=4)return;w.postMessage({id:ELS.n,job:{kind:'husk',i:ELS.n,p:ELD_HUSKS[ELS.n]},S:1.6})};
 w.onmessage=e=>{if(e.data.error){ELS.st=3;try{w.terminate()}catch(_){}return}ELS.spr[ELS.n++]=e.data.out;if(ELS.n>=4){ELS.st=2;try{w.terminate()}catch(_){}}else next()};w.onerror=()=>{ELS.st=3};next()}catch(e){ELS.st=3}}
function eldBake(){if(ELS.st!==2)return false;const lo=GQ()<2;ELD.bake(ELS.spr.map(sp=>lo?Object.assign({},sp,{dark:sp.low||sp.dark,lit:sp.lowLit||sp.lit}):sp));return true}
function elStart(u,d){const q=ketP(),anc=(typeof ancWorn==='function')&&!!ancWorn(u);d.on=1;d.el=0;d.cap=new Map();d.hc=new Map();d.hAt=new Map();d.st=new Map();d.fx=0;d.q=q;if(!ELS.st)eldLoad();const have=eldBake();
 const ax=u.x,far=Math.max(220,ax-(EB+115)),farL=Math.max(220,PB-115-ax),pr=(anc?ELT.pa:ELT.pn)[q];
 const P=ELD.plan({ancient:anc,pairs:pr,far,farL,xl:-(farL+260),xr:far+300});if(GQ()<2)P.far=GQ()<1?[]:P.far.slice(0,28);
 d.P=P;d.ax=ax;d.have=have;d.hk=P.landings.map(L=>({gx:ax-L.x,land:L.at,i:L.i,done:0}));
 B.elV={t0:B.t,P,ax,d,have};kc().pot.elders.falls++;play('ketD',60)}
function elStep(u,d){const atk=u.atk,ct=kc().pot.elders,sl=slamCt(),q=d.q,cp=ELT.cap[q]*100,hm=ELT.hl[q];
 for(const k of d.hk){
  if(!k.done&&d.el>=k.land){k.done=1;ct.husks++;
   let n=0;for(const h of B.them.slice()){if(h.dead||h.husk||Math.abs(h.x-k.gx)>150)continue;const cap=pd15(h,cp,1),got=d.cap.get(h)||0;if(got>=cap)continue;const b=h.hp;let dm=Math.min(pd15(h,20,1)+3*atk,cap-got);hit(h,dm,u,{noKb:1,noShield:1,quiet:1});const dealt=Math.max(0,b-Math.max(0,h.hp));d.cap.set(h,got+dm);ct.dmg+=dealt;slamBurn(h,sl);const bs=h.def&&(h.def.boss||h.def.final),sm=bs?.8:1.5,su=d.st.get(h)||0,sx=Math.min(.6,sm-su);if(sx>0){stun15(h,sx);d.st.set(h,su+sx)}n++}
   ct.humansHit+=n;
   for(const q2 of B.us){if(q2.dead||q2.husk||q2.def.comp||Math.abs(q2.x-k.gx)>200)continue;const mx=q2.max*hm,got=d.hc.get(q2)||0;if(got>=mx)continue;const am=Math.min(q2.max*.04,mx-got);d.hc.set(q2,got+am);d.hAt.set(q2,d.el);if(q2.burn>0)ct.cooled++;const b=q2.hp;healFx(q2,am);ct.healed+=Math.max(0,q2.hp-b)}
   if(!d.fx){d.fx=1;try{fireEvent('elders')}catch(e){}}
   B.shake=Math.max(B.shake||0,.3);play('ketE',120)}}}
function elTf(c,v,X,Y,sc){c.translate(X(v.ax),Y(GY));c.scale(-sc,sc)}
function ketElBack(c,X,Y,sc,cw,ch){const v=B.elV;if(!v)return;const el=B.t-v.t0;if(el<0||el>5.7){if(el>5.7)B.elV=null;return}
 try{ELD.dim(c,el,cw,ch);if(v.have){c.save();elTf(c,v,X,Y,sc);ELD.back(c,el,v.P,B.t);c.restore()}}catch(e){if(!ELS.er){ELS.er=1;console.log('eld back',e)}}}
function ketDawnVeil(c,cw,ch,X,Y,sc){const v=B.elV;if(!v)return;const el=B.t-v.t0;if(el<0||el>5.7)return;
 try{if(v.have){c.save();elTf(c,v,X,Y,sc);ELD.front(c,el,v.P,B.t);c.restore();
  const d=v.d,pl=[];for(const [q,at] of d.hAt){if(q.dead||q.husk)continue;pl.push({x:v.ax-q.x,y:-(q.def.hb||54)*(q.scl||1)*.5});c.save();c.translate(X(q.x),Y(GY+(q.y||0)*.6));c.scale(sc,sc);ELD.heal(c,el-at,60*(q.scl||1),(q.def.hb||54)*(q.scl||1),q.x);c.restore()}
  if(pl.length){c.save();elTf(c,v,X,Y,sc);ELD.flow(c,el,v.P,pl,B.t);c.restore()}}
  ELD.wash(c,el,cw,ch,cw*.5,ch*.5)}catch(e){if(!ELS.er2){ELS.er2=1;console.log('eld front',e)}}}
function elKnock(c,u,sc){const v=B.elV;if(!v||u.dead||u.def.boss||u.def.final)return;const el=B.t-v.t0;if(el<2.4||el>5.2)return;try{const k=ELD.knock(el,v.P,v.ax-u.x);if(k){c.translate(-k.dx*sc,k.dy*sc);c.rotate(-k.rot)}}catch(e){}}
function ketDrawUnit(c,u){ketInit(u);const o={monsoon:u.mon,hitAge:B.t-u.shT,hitAng:u.hitAng||0};if(u.shl>0)o.shield=u.shl;else o.breakAge=B.t-u.shT;ketPotOpts(u,o);c.save();c.shadowColor='rgba(0,0,0,0)';c.shadowBlur=0;c.shadowOffsetX=0;c.shadowOffsetY=0;if(u.rsl&&u.rsl.S&&u.rsl.S.active)slamDraw(c,u,o);else u.kv.draw(c,B.t,o);c.restore()}
function fOn(k){return B.us.some(q=>!q.dead&&(q.k===k||q.k==='theketapang'&&B.defs[k]))}
function ketNx(){const r=B.us.find(x=>!x.dead&&x.k==='rimba');if(r)return r;const d=B.defs.rimba;if(d&&d.fx&&d.fx.reviveAll&&B.us.some(x=>!x.dead&&x.k==='theketapang'))return{fx:d.fx};return null}
function ketGhosts(){if(!B.defs.theketapang)return;const kk=kc();for(const k in S.inv){if(P[k]&&P[k].tier==='secret'&&!B.defs[k]){try{const d=built(k);Object.defineProperty(B.defs,k,{value:d,enumerable:false,configurable:true,writable:true});kk.ghostOn.push(k)}catch(e){}}}}
POT_SEC.theketapang=["+25% HP and Attack. 40 shields instead of 30. Elders' Fall brings 5 husk pairs a side (Ancient 6).","A new look for the fruits. A burst is 12 fruits instead of 9, one ripening every 0.4 s.","A new look. The slam comes every 25 s, first at 8 s. Every secret passive it copies is 1.5 times stronger. Elders' Fall brings 7 husk pairs a side (Ancient 9) and 8 pillars and 11 beams in the slam; a human takes up to 50%.","+12% HP and Attack. Slam blasts reach 160 px and leave burning ground for 4 s.","+12% HP and Attack. A shield grows back every 8 s, up to 40. 9 husk pairs a side.","+12% HP and Attack. The slam raises 9 pillars on each side and 14 sky beams (Ancient form 11 and 18). 10 husk pairs a side, up to 60% of a human's HP.","+10% HP and Attack. Final look. Copied secret passives are twice as strong. The slam has 10 pillars a side and 16 beams, and sends a second ripple back inwards for 60% damage. Elders' Fall brings 12 husk pairs a side (Ancient 14). The crown grows 36 fruits and fires waves of 12 for 1.5 times the damage."];
SECINFO.theketapang={"pas":"In your team, every secret you own switches on its team passive, as if it were in the team. Real secrets in your team keep their own.","awk":"On the field, every owned secret's field passive is awake instead. Passives never stack with the real secret.","own":"Floats high above the lane and drifts forward. Only ranged humans can hit it, and shields absorb the first hits (thirty to start). A sea almond ripens every half second (green, yellow, red), and a burst of them streaks out as a comet volley (nine at first, twelve from the second step). Ten seconds into a fight, and then every 30 s, it glides over the thickest crowd and slams: the impact, pillars of light and then sky beams with delayed explosions all burn what they hit. Halfway between slams comes Elders' Fall: dead ketapang husks rise on both sides of it, then crash down in two waves rolling outwards. Each landing hits every human within 150 px for 20% of its max HP plus 3 times Attack, burns and stuns it briefly, and heals and cools the plants beside it. It starts at 4 husk pairs a side (16 husks) and reaches 12 pairs (48) at maximum potential; a human takes at most 40% to 60% of its max HP per fall. Each fruit deals the Ketapang's attack to every human in a wide blast and sets them on fire until they die. Only one can be on the field.","ex":"Everything. Burning whole crowds and bosses from above while the front line holds.","wk":"Costs 750 water. Once its shields are gone, ranged humans can hurt it."};
/* Rootbound art: Mythic effects for Worlds 13 and 14 (Artist, 2026-12-23). Private build, nothing pushed.
   MY.ball(c,size,rot,t,o)   Neptune fibre ball. size 1..4.5 (1 = about 30 units across), rot = rolled angle in radians (distance / radius),
                              o.great=1 sea-green glowing Great ball (halo, bigger droplets), o.wash=0..1 droplets trailing behind (default 1).
                              Origin = ball centre; draw it at y = -radius so it sits on the ground. radius = MY.ballR(size).
   MY.stage(size)            1..6 size stage used for the look (more fibre layers, pick-ups, tufts)
   MY.pad(c,t,hw,h,k,part,n) fibre pad shield: 3 (herb), 4 (grass) or 5 (tree) small fibre balls, 14 to 26 px across on every plant, touching, tucked against the stem. part 1 = balls behind (draw BEFORE the plant), 2 = balls in front (AFTER), 0 = all in front. k 1..0 fade
   MY.padBurst(c,age,hw)     the shield is used up: the balls burst into loose fibre, age 0..0.7 s
   MY.fall(c,drawFn,f,o)     Sequoia toppling: f 0..1 over 0.8 s (shake 0..0.22, then falls and bounces). Origin = tree base. drawFn(c) draws the tree upright.
                              o.grow = final scale (log len / tree height), o.thick = trunk half width at the base (for resting on the ground)
   MY.log(c,t,len,form,fade) lying log, base end at 0,0, crown end at +len. form 0 plain, 1 thorn bed, 2 healing. fade 0..1 (1 = gone)
   MY.sapling(c,t,grow,form) small sequoia ~64 tall, feet at 0,0. grow 0..1 sprout (pops up with a bounce). form 0 plain, 1 thorny, 2 healing
   MY.dust(c,age,len)        crush impact, age 0..1.1 s along a log of len
   Paper cut-out: flat fills, no faces, no text, no shadowBlur. */
