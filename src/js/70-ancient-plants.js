/*§§ =========================================================================
   70. Art: Mythic power art (Gardens 15 to 21) and plant effects    (src/js/70-ancient-plants.js)
   MYF = power art for the Mythics of Gardens 15 to 20; Olive, Opuntia,
   Kelp, Bristlecone, Bur Oak and Kudzu effect drawings (stump, pads,
   sway tiles, rings, acorns, vines).
   ========================================================================= §§*/
/* Mythic power art for Gardens 15-20 (Artist, 2026-12-24). No faces, no text, no shadowBlur. Needs the game's rr and ell globals.
   Origin of every call = ground point under the thing (x=0,y=0), +x forward, y up is negative, like the plant draws.
   Every radius is clamped (>=0) so age 0 never throws. Kelp uses baked sway tiles (MYF.kelp.bake() is called lazily). */
const MYF=(()=>{const PI=Math.PI,TAU=PI*2;
const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const H=x=>{const v=Math.sin(x*12.9898+3.3)*43758.5453;return v-Math.floor(v)};
const E=(c,x,y,rx,ry,col)=>ell(c,x,y,Math.max(0,rx),Math.max(0,ry),col);
const poly=(c,p,col)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=col;c.fill()};
const leaf=(c,x,y,L,W,an,col)=>{c.save();c.translate(x,y);c.rotate(an);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(L*.5,-W,L,0);c.quadraticCurveTo(L*.5,W,0,0);c.fillStyle=col;c.fill();c.restore()};
const line=(c,x0,y0,x1,y1,w,col)=>{c.strokeStyle=col;c.lineWidth=Math.max(.1,w);c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()};
const crossP=(c,x,y,r,col)=>{rr(c,x-r,y-r*.32,r*2,r*.64,r*.2,col);rr(c,x-r*.32,y-r,r*.64,r*2,r*.2,col)};
const dust=(c,x,y,k,n,sp,col)=>{const a=cl(k);for(let i=0;i<n;i++){const dx=(H(i)-.5)*sp*a*2,dy=-(3+H(i+3)*12)*Math.sin(a*PI*.9),r=3+H(i+5)*4*(1-a*.5);c.globalAlpha=Math.max(0,(1-a)*.8);E(c,x+dx,y+dy,r,r*.8,col)}c.globalAlpha=1};

/* ---------------- Ancient Olive ---------------- */
const OL={};
const LEAF='#8fa88a',LEAF2='#a9bfa2',BARK='#6a5a48',BARK2='#85705a';
/* the stump left behind. k 0..1 rises out of the ground (the plant sinks as it rises); shoots 0..1 how many green shoots show */
OL.stump=(c,t,k=1,shoots=1)=>{const g=sm(k),h=26*g;E(c,0,2,22*g+2,5,'rgba(30,20,10,.28)');
 for(const d of[-1,1])line(c,d*8,-4,d*(18+g*4),1,6*g+.5,BARK);
 poly(c,[[-15,0],[-12,-h*.5],[-9,-h],[-3,-h-2*g],[3,-h-1*g],[9,-h],[13,-h*.5],[16,0]],BARK2);
 poly(c,[[-15,0],[-12,-h*.5],[-9,-h],[-4,-h*.8],[-7,-h*.4],[-6,0]],BARK);
 E(c,0,-h-1,9*g+.1,3*g+.1,'#3a2e22');E(c,0,-h-.5,6.5*g+.1,2*g+.1,'#5a4a38');
 for(let i=0;i<4;i++)line(c,-9+i*6,-3,-8+i*6+(i%2?1.5:-1.5),-h*.7,1,'#4a3c2c');
 const n=Math.round(4*shoots);for(let i=0;i<n;i++){const x=-9+i*6,s=Math.sin(t*1.4+i)*1.6,L=8+3*sm(shoots),y=-h-1;line(c,x*.7,y,x*.7+s,y-L,1.6,'#6a8a52');leaf(c,x*.7+s,y-L,7,3,-PI/2-.5,LEAF2);leaf(c,x*.7+s,y-L,7,3,-PI/2+.5,LEAF)}};
const _st=OL.stump;OL.stump=(c,t,k=1,sh=1)=>{c.save();c.scale(1.4,1.4);_st(c,t,k,sh);c.restore()};
/* regrow timer: ready 0..1 gold dots fill a ring round the stump */
OL.timer=(c,t,ready)=>{const n=16;c.save();c.translate(0,2);for(let i=0;i<n;i++){const an=i/n*TAU-PI/2,on=i/n<cl(ready);E(c,Math.cos(an)*38,Math.sin(an)*8,on?2.6:1.6,on?1.6:1,on?'#e8c860':'rgba(120,110,90,.5)')}c.restore()};
/* olive sapling (summon). grow 0..1, mend 0..1 pulse for its 2%/s mending */
OL.sapling=(c,t,grow=1,mend=0)=>{c.save();c.scale(1.25,1.25);OL._sap(c,t,grow,mend);c.restore()};
OL._sap=(c,t,grow=1,mend=0)=>{const g=sm(grow),h=30*g,s=Math.sin(t*1.5)*2*g;E(c,0,2,9*g+1,3,'rgba(30,20,10,.25)');
 c.strokeStyle=BARK2;c.lineWidth=3.4*g+.4;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-3*g+s*.3,-h*.5,s,-h);c.stroke();
 E(c,s-4,-h+2,8*g,6*g,LEAF);E(c,s+4,-h+3,8*g,6*g,LEAF2);E(c,s,-h-3,9*g,6.5*g,LEAF);for(let i=0;i<9;i++){const an=-PI/2+(i-4)*.5,L=8*g;leaf(c,s,-h+1,L,2.6*g,an+Math.sin(t*2+i)*.06,i%2?'#7f9c7a':LEAF2)}
 if(g>.8)for(const [x,y] of[[-5,-h+4],[6,-h+6]])E(c,x+s,y,1.9,2.4,'#4a4a2a');
 if(mend>0){for(let i=0;i<3;i++){const ph=(t*.9+i/3)%1;c.globalAlpha=(1-ph)*mend;crossP(c,Math.sin(i*2.1+t)*10,-h-8-ph*22,2.8,'#bfe8a8')}c.globalAlpha=1}};
/* the olive tree rising out of its stump: r 0..1. drawFull() draws the finished plant at the origin */
OL.regrow=(c,t,r,drawFull)=>{const g=sm(r);OL.stump(c,t,1-g*.6,0);c.save();c.beginPath();c.rect(-120,-300*g-6,240,300*g+6);c.clip();const sc=.25+.75*g;c.scale(sc,Math.max(.05,sc));drawFull();c.restore();
 for(let i=0;i<10;i++){const ph=(t*.8+i/10)%1,an=H(i)*TAU;c.globalAlpha=Math.max(0,(1-ph)*.9);leaf(c,Math.cos(an)*(14+ph*24),-ph*70*g-4,6,2.4,an+ph*4,i%2?LEAF2:'#c8d8a8')}c.globalAlpha=1};
/* leap to the front: p 0..1 along the arc, trail of silver leaves behind (-x), call at the plant's current position */
OL.leapTrail=(c,t,p)=>{const a=cl(p);for(let i=0;i<12;i++){const f=i/12,x=-f*(70+40*a),y=-Math.sin(Math.max(0,a-f*.25)*PI)*40;c.globalAlpha=Math.max(0,(1-f)*.85*Math.sin(a*PI));leaf(c,x+(H(i)-.5)*8,y+(H(i+3)-.5)*8,8,3,f*6+t*4,i%2?LEAF:LEAF2)}c.globalAlpha=1};
OL.land=(c,age)=>{const a=cl(age);dust(c,0,0,a,10,50,'#c8bfa8');for(let i=0;i<8;i++){const an=-PI*(.1+.8*H(i)),d=40*a;c.globalAlpha=Math.max(0,1-a);leaf(c,Math.cos(an)*d,Math.sin(an)*d*.8+a*a*18,7,2.6,an+a*5,i%2?LEAF:LEAF2)}c.globalAlpha=1};
/* P7 ring of olive leaves that gives the 10% damage cut: age 0..1 expands, hold 0..1 steady ring afterwards */
OL.leafRing=(c,t,age,R=140,hold=0)=>{const e=1-(1-cl(age))*(1-cl(age)),r=R*e,fade=hold?.7:Math.max(0,1-cl(age));c.save();c.globalAlpha=fade;c.translate(0,-2);for(let i=0;i<28;i++){const an=i/28*TAU+t*.3;leaf(c,Math.cos(an)*r,Math.sin(an)*r*.2,9,3,an+PI/2,i%2?LEAF:LEAF2)}c.beginPath();c.ellipse(0,0,r,r*.2,0,0,TAU);c.strokeStyle='rgba(180,210,160,.5)';c.lineWidth=2;c.stroke();c.restore()};

/* ---------------- Giant Opuntia ---------------- */
const OP={};
const PAD='#4f9a5a',PAD2='#6ab46c',SPN='#f2ecd0';
const padShape=(c,x,y,rx,ry,rot,col,t0,spines)=>{c.save();c.translate(x,y);c.rotate(rot);E(c,0,0,rx,ry,col);E(c,-rx*.2,-ry*.25,rx*.55,ry*.45,PAD2);if(spines)for(let i=0;i<11;i++){const px=(H(i+t0)-.5)*rx*1.5,py=(H(i+t0+5)-.5)*ry*1.5;line(c,px,py,px+(H(i)-.5)*5,py-5,.9,SPN);line(c,px,py,px+3,py-4,.9,SPN)}c.restore()};
/* thorn pad (summon): o={age 0..1 (fall 0..0.35 then roots and stands), form 0 thorn|1 bloom|2 red fruit, fade 0..1 near the end of its 20 s} */
OP.pad=(c,t,o={})=>{const age=cl(o.age==null?1:o.age),form=o.form|0,fade=o.fade==null?1:o.fade;c.save();c.globalAlpha=Math.max(0,fade);
 if(age<.35){const f=age/.35,x=-10*(1-f),y=-110*(1-f*f);E(c,0,1,6+8*f,2+2*f,'rgba(30,20,10,'+(.1+.2*f)+')');padShape(c,x,y-12,12,15,f*9+.5,PAD,1,true);c.restore();return}
 const g=sm((age-.35)/.3);E(c,0,2,16*g+2,4,'rgba(30,20,10,.25)');
 for(let i=0;i<6;i++){const d=(i-2.5)*.4;line(c,0,0,Math.cos(PI/2+d)*14*g,Math.sin(PI/2+d)*6*g,1.6,'#6a5a3a')}
 const s=Math.sin(t*1.3)*.03;padShape(c,0,-13*g,11*g+.5,15*g+.5,s,PAD,3,true);padShape(c,7*g,-30*g,8*g+.4,11*g+.4,.3+s,PAD,8,true);padShape(c,-6*g,-27*g,7*g+.4,9.5*g+.4,-.4+s,'#46904f',11,true);
 if(form===1){E(c,0,2,34,6,'rgba(240,200,60,.10)');for(const [x,y] of[[7,-40],[-8,-35],[11,-28]]){for(let k=0;k<6;k++)leaf(c,x*g,y*g,6,2.4,k*1.05+t*.4,k%2?'#f2c830':'#f8de58');E(c,x*g,y*g,1.8,1.8,'#d85a20')}}
 if(form===2)for(const [x,y] of[[7,-42],[-9,-36],[14,-30],[-13,-24]])E(c,x*g,y*g,3.6*g+.1,5*g+.1,'#c82a4a'),E(c,x*g-1,y*g-1.6,1.2,1.8,'#e8607a');
 c.restore()};
/* red-fruit burst when a fruiting pad is killed: age 0..1 (splash radius R) */
OP.burst=(c,age,R=70)=>{const a=cl(age),e=1-(1-a)*(1-a);c.save();c.globalAlpha=Math.max(0,1-a*.8);c.beginPath();c.ellipse(0,-2,R*e,R*e*.2,0,0,TAU);c.fillStyle='rgba(200,40,70,.22)';c.fill();c.lineWidth=3;c.strokeStyle='rgba(230,70,100,.8)';c.stroke();c.restore();
 for(let i=0;i<16;i++){const an=-PI*(.05+.9*H(i)),d=R*.9*e*(.4+H(i+2)*.6);c.globalAlpha=Math.max(0,1-a);E(c,Math.cos(an)*d,Math.sin(an)*d*.85+a*a*26-2,4.6*(1-a*.5),3.4*(1-a*.5),i%3?'#c82a4a':'#e8607a')}
 for(let i=0;i<10;i++){const an=-PI*(.1+.8*H(i+9)),d=R*e*(.6+H(i)*.5);c.globalAlpha=Math.max(0,1-a);line(c,Math.cos(an)*d*.7,Math.sin(an)*d*.7-4,Math.cos(an)*d,Math.sin(an)*d-4,1.2,SPN)}c.globalAlpha=1};
/* sting spark where a human touches a pad (age 0..1) */
OP.sting=(c,age)=>{const a=cl(age);c.globalAlpha=Math.max(0,1-a);for(let i=0;i<6;i++){const an=i/6*TAU;line(c,Math.cos(an)*4,Math.sin(an)*4-10,Math.cos(an)*(8+10*a),Math.sin(an)*(8+10*a)-10,1.6,'#f2e8a0')}c.globalAlpha=1};
/* P7 prickly carpet: faint dashed 60 px sting ring round a pad */
OP.ring=(c,t,R=60)=>{c.save();c.globalAlpha=.6;c.setLineDash([6,6]);c.lineDashOffset=-t*10;c.beginPath();c.ellipse(0,-2,R,R*.2,0,0,TAU);c.strokeStyle='rgba(120,190,110,.9)';c.lineWidth=2;c.stroke();c.restore()};

/* ---------------- Giant Kelp: baked sway tiles ---------------- */
const KP={};let KB=null;
const stalk=(c,x,h,ph,w,col,col2,bl)=>{const N=8,pts=[];for(let i=0;i<=N;i++){const f=i/N;pts.push([x+Math.sin(f*3+ph)*10*f*(h/120),-h*f])}
 c.beginPath();for(let i=0;i<=N;i++){const wd=w*(1-i/N*.75);i?c.lineTo(pts[i][0]-wd,pts[i][1]):c.moveTo(pts[0][0]-wd,0)}for(let i=N;i>=0;i--){const wd=w*(1-i/N*.75);c.lineTo(pts[i][0]+wd,pts[i][1])}c.closePath();c.fillStyle=col;c.fill();
 for(let i=2;i<=N;i+=1){const [px,py]=pts[i],d=i%2?1:-1,L=(14+H(i+x)*8)*(h/120+.4);leaf(c,px,py,L,5.4,(d>0?-.5:-PI+.5)+Math.sin(ph*1.3+i)*.2,i%3?col2:col);if(bl&&i%3==1)E(c,px+d*2,py-3,2.8,3.8,'#c8b050')}};
const bakeSet=(h,n,cols,hi)=>{const out=[];for(let f=0;f<8;f++){const cv=document.createElement('canvas');cv.width=128;cv.height=h+24;const g=cv.getContext('2d');g.translate(0,h+20);for(let i=0;i<n;i++)stalk(g,16+i*(96/(n-1||1))+(H(i+f*0)-.5)*8,h*(.55+.45*H(i*3.1)),f/8*TAU+i,3.4,cols[0],cols[1],hi);out.push(cv)}return out};
KP.bake=()=>{if(KB)return KB;KB={back:bakeSet(150,5,['#5f6a2a','#74803a'],1),front:bakeSet(38,6,['#7a8a30','#98a846'],0)};return KB};
const tiles=(c,t,x0,x1,grow,set,hs,alpha,dx)=>{const B=KP.bake()[set],n=Math.ceil((x1-x0)/dx),lead=x0+(x1-x0)*cl(grow);c.save();c.globalAlpha=alpha;for(let i=0;i<n;i++){const x=x0+i*dx;if(x>lead)break;const gr=sm((lead-x)/60),fr=Math.floor(((t*2.2+i*1.7)%8+8)%8),cv=B[fr];if(gr<=0)continue;c.drawImage(cv,x-64+(H(i)-.5)*14,-(cv.height-20)*hs*gr,128,cv.height*hs*gr)}c.restore()};
/* x0..x1: lane span in local x; grow 0..1 how far it has grown forward; both layers add to ~0.3 ms */
KP.back=(c,t,x0,x1,grow=1)=>{c.save();c.globalAlpha=.07;c.fillStyle='#2a8a8a';c.fillRect(x0,-190,Math.max(0,(x1-x0)*cl(grow)),190);c.restore();tiles(c,t,x0,x1,grow,'back',1,.55,46)};
KP.front=(c,t,x0,x1,grow=1)=>tiles(c,t,x0,x1,grow,'front',1,.8,38);
/* bubbles: heal=true draws soft green plus motes (flowering form) */
KP.bubbles=(c,t,x0,x1,grow=1,heal=false)=>{const L=(x1-x0)*cl(grow);if(L<=0)return;c.save();for(let i=0;i<20;i++){const ph=(t*.35+H(i)*3)%1,x=x0+H(i+7)*L,y=-ph*150;c.globalAlpha=Math.max(0,Math.sin(ph*PI)*.8);if(heal&&i%3==0)crossP(c,x,y,2.6,'#bfe8a8');else{c.beginPath();c.arc(x+Math.sin(t*2+i)*3,y,2+H(i)*2.4,0,TAU);c.strokeStyle='rgba(235,250,255,.9)';c.lineWidth=1.1;c.stroke()}}c.restore()};
/* canopy cover (fruiting form): broad blades floating at the surface over the zone plus faint light shafts */
KP.canopy=(c,t,x0,x1,grow=1)=>{const L=(x1-x0)*cl(grow);if(L<=0)return;c.save();c.globalAlpha=.2;for(let i=0;i<5;i++){const x=x0+L*i/5;poly(c,[[x,-175],[x+22,-175],[x+44,0],[x+8,0]],'#d8f0c8')}c.globalAlpha=.6;for(let x=x0;x<x0+L;x+=26){const s=Math.sin(t*1.2+x*.05)*4;leaf(c,x,-172+s*.3,46,10,.1+s*.02,'#6a7a2a');leaf(c,x+12,-168,40,9,PI-.15,'#7a8a32')}c.restore()};
/* sting glints for humans inside the forest (1.5% per second): tiny green slashes at feet, age 0..1 loops */
KP.nip=(c,t)=>{for(let i=0;i<3;i++){const ph=(t*1.1+i/3)%1;c.globalAlpha=Math.max(0,1-ph);line(c,-8+i*8,-6-ph*20,-3+i*8,-10-ph*20,1.6,'#b8d860')}c.globalAlpha=1};
/* kelp cathedral (P7): lane grown to the human base. Just call back/front with a wide x1 */

/* ---------------- Bristlecone: trunk rings and gold pulse ---------------- */
const BP={};
BP.rings=(c,t,n=0,glow=0)=>{n=Math.max(0,Math.min(10,n|0));for(let i=0;i<n;i++){const y=-14-i*10.6,x=-4-Math.sin(i*.55)*3-(i*.9)*0,hw=12-i*.55;const last=i===n-1,gl=last?.5+.5*Math.sin(t*3):0;c.save();c.beginPath();c.ellipse(x,y,hw,3,0,0,PI);c.strokeStyle='#3a2e22';c.lineWidth=2.4;c.stroke();c.beginPath();c.ellipse(x,y-1,hw*.96,2.6,0,0,PI);c.strokeStyle=last?'rgba(255,225,120,'+(.7+.3*gl)+')':'#d8b860';c.lineWidth=1.5;c.stroke();if(last&&glow>0)E(c,x,y,hw+6,5,'rgba(255,225,120,'+(.18*glow)+')');c.restore()}};
/* gold pulse at 10 rings: age 0..1, R px (heals all plants 4%) */
BP.pulse=(c,age,R=420)=>{const a=cl(age),e=1-(1-a)*(1-a);c.save();c.globalAlpha=Math.max(0,1-a);c.beginPath();c.ellipse(0,-2,R*e,R*e*.12,0,0,TAU);c.lineWidth=6*(1-a)+1;c.strokeStyle='#ffe078';c.stroke();c.beginPath();c.ellipse(0,-2,R*e*.9,R*e*.9*.12,0,0,TAU);c.lineWidth=2;c.strokeStyle='#fff2b8';c.stroke();for(let i=0;i<18;i++){const an=H(i)*TAU,d=R*e*(.3+H(i+3)*.7);E(c,Math.cos(an)*d,Math.sin(an)*d*.12-6-a*30*H(i+1),2.4,2.4,'#ffe890')}c.restore()};
/* small gold dust that rises from a healed plant (age 0..1) */
BP.heal=(c,t,age)=>{const a=cl(age);c.globalAlpha=Math.max(0,1-a);for(let i=0;i<7;i++){const x=(H(i)-.5)*30;crossP(c,x,-20-a*50-H(i+2)*20,2.4,'#ffe890')}c.globalAlpha=1};

/* ---------------- Bur Oak: acorn throw, burst, cooling ---------------- */
const BO={};
BO.acornShape=(c,r,spin)=>{c.save();c.rotate(spin);E(c,0,r*.25,r*.8,r,'#b07a3a');c.beginPath();c.ellipse(0,-r*.35,r*.95,r*.62,0,PI,TAU);c.fillStyle='#6a4a22';c.fill();rr(c,-r*.95,-r*.4,r*1.9,r*.3,r*.1,'#8a6430');line(c,0,-r*.95,0,-r*1.3,1.4,'#4a3418');c.restore()};
/* thrown acorn from (x0,y0) to (x1,y1) in local pixels, f 0..1 flight; arc 40 px; scale s (2 for the big P7 shot) */
BO.acorn=(c,x0,y0,x1,y1,f,s=1)=>{f=cl(f);const x=x0+(x1-x0)*f,y=y0+(y1-y0)*f-Math.sin(f*PI)*40;for(let i=1;i<5;i++){const g=Math.max(0,f-i*.04),px=x0+(x1-x0)*g,py=y0+(y1-y0)*g-Math.sin(g*PI)*40;c.globalAlpha=.4/i;E(c,px,py,3.4*s,3.4*s,'#d8b070')}c.globalAlpha=1;c.save();c.translate(x,y);c.scale(s,s);BO.acornShape(c,7,f*14);c.restore()};
/* impact burst on the attacker (age 0..1), splash radius R (50 for the flowering form) */
BO.burst=(c,age,R=34)=>{const a=cl(age),e=1-(1-a)*(1-a);c.globalAlpha=Math.max(0,1-a);for(let i=0;i<10;i++){const an=-PI*(.05+.9*H(i)),d=R*e*(.5+H(i+4)*.6);c.save();c.translate(Math.cos(an)*d,Math.sin(an)*d*.9-8+a*a*14);c.rotate(a*8+i);BO.acornShape(c,3.6+H(i)*1.6,0);c.restore()}c.beginPath();c.ellipse(0,-2,R*e,R*e*.2,0,0,TAU);c.lineWidth=3;c.strokeStyle='rgba(176,122,58,.8)';c.stroke();c.globalAlpha=1};
/* cooling puff on the plant that stopped burning: age 0..1, h = plant height */
BO.cool=(c,t,age,h=100)=>{const a=cl(age);c.save();for(let i=0;i<14;i++){const ph=cl(a*1.1-H(i)*.2),x=(H(i+1)-.5)*60,y=-10-H(i+2)*h*.8*(.5+ph*.5)-ph*14;c.globalAlpha=Math.max(0,Math.sin(ph*PI)*.7);E(c,x,y,7*(1-ph*.4),5*(1-ph*.4),i%2?'#d8f0ff':'#b8e0f8')}for(let i=0;i<8;i++){const ph=cl(a*1.2-H(i+9)*.2),x=(H(i+5)-.5)*54,y=-20-H(i+8)*h*.7;c.globalAlpha=Math.max(0,Math.sin(ph*PI)*.9);const r=2.4;line(c,x-r*1.6,y,x+r*1.6,y,1.1,'#f0fbff');line(c,x,y-r*1.6,x,y+r*1.6,1.1,'#f0fbff')}c.restore()};
/* P7 five-acorn volley marker is just five BO.acorn calls */

/* ---------------- Kudzu: vines on plants and humans ---------------- */
const KZ={};
const V1='#4a9a3e',V2='#58aa48',V3='#2f7a2a';
/* n vines (0..8) wound round a plant of half-width hw and height hh; grow 0..1 for the newest vine */
KZ.vines=(c,t,n,hw=22,hh=110,grow=1)=>{n=Math.max(0,Math.min(8,n));for(let v=0;v<n;v++){const g=v===n-1?sm(grow):1,top=hh*(.3+.09*v)*g,ph=v*1.7,N=Math.max(2,Math.round(top/7));c.strokeStyle=v%2?V1:V3;c.lineWidth=2.2;c.lineCap='round';c.beginPath();for(let i=0;i<=N;i++){const f=i/N,y=-f*top,x=Math.sin(f*7+ph+Math.sin(t*1.1+v)*.15)*hw*(.55+.4*f*0+.25*Math.cos(v));i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();for(let i=1;i<=N;i+=2){const f=i/N,y=-f*top,x=Math.sin(f*7+ph)*hw*(.55+.25*Math.cos(v));leaf(c,x,y,8,3.6,(i%4?-.5:-PI+.5)+Math.sin(t*2+i+v)*.15,i%3?V2:V1)}}};
/* vines on a human next to a vined plant (P7 smother): grow 0..1, hh human height; leaks green sap */
KZ.human=(c,t,grow=1,hh=60)=>{const g=sm(grow);for(let v=0;v<2;v++){const top=hh*(.5+.3*v)*g;c.strokeStyle=v?V1:V3;c.lineWidth=2;c.lineCap='round';c.beginPath();for(let i=0;i<=10;i++){const f=i/10;const x=Math.sin(f*9+v*2+t*.5)*9*(1-f*.3),y=-f*top;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();for(let i=2;i<=10;i+=3){const f=i/10;leaf(c,Math.sin(f*9+v*2)*9,-f*top,6,2.6,i%2?-.5:-PI+.5,V2)}}
 if(g>.5)for(let i=0;i<3;i++){const ph=(t*1.3+i/3)%1;c.globalAlpha=Math.max(0,1-ph);E(c,(i-1)*6,-hh*.5+ph*hh*.5,1.4,2.2,'#7ad060')}c.globalAlpha=1};
/* link vine from Kudzu to a plant it feeds on (local coords of the end point), grow 0..1 */
KZ.link=(c,t,x1,y1,grow=1)=>{const g=sm(grow);c.strokeStyle=V1;c.lineWidth=2.2;c.lineCap='round';c.beginPath();for(let i=0;i<=16;i++){const f=i/16*g;c.lineTo(x1*f,y1*f-Math.sin(f*PI)*10+Math.sin(f*12+t*2)*1.6)}c.stroke()};
/* pod burst when a vined plant dies (fruiting): age 0..1, splash R */
KZ.pod=(c,age,R=60)=>{const a=cl(age),e=1-(1-a)*(1-a);c.save();if(a<.2){E(c,0,-14,7*(1+a*4),9*(1+a*4),'#6a4a28');E(c,-2,-17,2,3,'#c8a870')}c.globalAlpha=Math.max(0,1-a);c.beginPath();c.ellipse(0,-2,R*e,R*e*.2,0,0,TAU);c.lineWidth=3;c.strokeStyle='rgba(110,170,70,.9)';c.stroke();for(let i=0;i<14;i++){const an=-PI*(.05+.9*H(i)),d=R*e*(.4+H(i+2)*.6);E(c,Math.cos(an)*d,Math.sin(an)*d*.9-6+a*a*16,3,2,i%2?'#8ac060':'#c8e890')}c.restore()};
/* purple flower spikes shown on flowering Kudzu vines */
KZ.bloom=(c,t,x,y)=>{line(c,x,y,x,y-16,2,'#6a3a88');for(let k=0;k<6;k++)E(c,x+(k%2?-2:2),y-k*2.8,2.2,1.8,k%2?'#a060c0':'#8a40a8')};
return{OL,OP,KP,BP,BO,KZ,dust}})();

