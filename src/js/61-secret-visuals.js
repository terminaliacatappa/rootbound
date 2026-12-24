/*§§ =========================================================================
   61. Shared potential visuals and the Tidewalker    (src/js/61-secret-visuals.js)
   Potential visuals (aura, halo) and the Tidewalker (Garden 13 secret).
   ========================================================================= §§*/
/* ---------- shared: potential visuals ---------- */
/* P3: a soft pulsing aura with orbiting motes behind the plant. P7: a large halo ring of light, slowly turning, with motes. */
function aura(c,t,p,pal,cy,r){if(p<3)return;c.save();c.globalCompositeOperation='lighter';
 const pulse=.85+.15*Math.sin(t*2);glow(c,0,cy,r*1.25*pulse,pal.glow,.30);
 for(let i=0;i<8;i++){const a=t*.5+i*TAU/8,rr=r*(.72+.08*Math.sin(t*1.7+i));spark(c,Math.cos(a)*rr,cy+Math.sin(a)*rr*.9,2.6+H(i)*2,pal.mote,.8)}
 if(p>=7){c.lineCap='round';for(let k=0;k<2;k++){c.beginPath();c.ellipse(0,cy-14,r*(1.18+k*.14),r*(1.0+k*.12),0,0,TAU);c.lineWidth=3.4-k*1.4;c.strokeStyle=pal.ring+(.55-k*.2)+')';c.setLineDash([22,14]);c.lineDashOffset=-t*(k?-14:18);c.stroke()}c.setLineDash([]);
  for(let i=0;i<10;i++){const a=-t*.35+i*TAU/10,rr=r*1.22;spark(c,Math.cos(a)*rr,cy-14+Math.sin(a)*rr*.85,4+H(i+4)*2.4,pal.mote,.9)}glow(c,0,cy,r*.9,pal.glow,.2)}
 c.restore()}

/* =====================================================================
   TIDEWALKER
   ===================================================================== */
const TWK=(()=>{
const MANG='#5a4331',MANG2='#42301f',MANGH='#7a5e45',LEAFG=['#2c5d3c','#3a7448','#4d8e52'],FISH='#d8fff0';
const PAL={glow:'rgba(130,240,225,',mote:'#dcfff4',ring:'rgba(190,255,240,'};
const RT=[-1,-.66,-.33,.33,.66,1];
const hwT=y=>{const u=Math.max(0,Math.min(1,(-y-150)/70));return 16+28*(1-u)*(1-u)};
const env2=y=>{const q=(-y-118)/134;return 1-sm(q)};
const lobe=(y,k,t)=>13*Math.sin(y*.043+k+t*.5)+8*Math.sin(y*.11+2*k-t*.7)+5*Math.sin(y*.21+k*3);
const hwL=(y,t,s)=>hwT(y)+2+env2(y)*(70*(1+s)+lobe(y,0,t));
const hwR=(y,t,s)=>hwT(y)+2+env2(y)*(74*(1+s)+lobe(y,3.1,t));
const TOPY=-254,BOTY=-6;
let B=null;
function bakeAll(S){S=S||S_DEF;B={S};
 // trunk with flare, bark lines, inner prop roots: static, drawn under the water
 B.trunk=bake(c=>{const L=[],R=[];for(let y=-300;y<=-60;y+=6){const w=hwT(y)+(y>-120?(y+120)*-.25:0);L.push([-w+Math.sin(y*.03)*2,y]);R.push([w+Math.sin(y*.03)*2,y])}poly(c,L.concat(R.reverse()),MANG);
  for(let k=-2;k<=2;k++){c.beginPath();for(let y=-300;y<=-70;y+=8){const w=hwT(y)*.82,x=k*w*.45+Math.sin(y*.03)*2;y==-300?c.moveTo(x,y):c.lineTo(x,y)}c.lineWidth=1.4;c.strokeStyle=MANG2;c.stroke()}
  for(let i=0;i<5;i++){const k=i/4-.5;taper(c,[k*70,-120],[k*80,-70],[k*104,-5],11,5,MANG2)}},120,330,60,310,S);
 // water gradient (with the soft edge shading), clipped to the moving bell each frame
 B.wg=bake(c=>{const g=c.createLinearGradient(0,TOPY,0,BOTY);g.addColorStop(0,'rgba(88,196,192,0)');g.addColorStop(.14,'rgba(88,196,192,.5)');g.addColorStop(.35,'rgba(70,184,186,.78)');g.addColorStop(1,'rgba(42,143,154,.85)');c.fillStyle=g;c.fillRect(-170,TOPY,340,BOTY-TOPY+24);
  const sg=c.createRadialGradient(0,-110,20,0,-110,130);sg.addColorStop(0,'rgba(20,90,110,0)');sg.addColorStop(1,'rgba(10,60,90,.34)');c.fillStyle=sg;c.fillRect(-170,TOPY,340,270)},340,280,170,254+6,S);
 // crown: branches, clusters, aerial roots; turns about (0,-262)
 B.crown=bake(c=>{const br=[[-1,.9],[1,.9],[-.6,1.25],[.6,1.25],[0,1.4],[-1.25,.55],[1.25,.55]];
  for(const [d,hh] of br)taper(c,[0,-262],[d*40,-262-hh*22],[d*(62+Math.abs(d)*14),-262-hh*52],11,4,MANG,MANGH);
  const cl=[[-92,-292],[-52,-322],[0,-338],[52,-322],[92,-292],[-34,-296],[34,-296],[0,-300],[-70,-318],[70,-318]];
  cl.forEach((p,j)=>ell(c,p[0],p[1],27+H(j)*6,20,'#244d33'));
  cl.forEach((p,j)=>{for(let i=0;i<20;i++){const a=H(i+j*9)*TAU,r=Math.sqrt(H(i+j*5+3))*38;leaf(c,p[0]+Math.cos(a)*r,p[1]+Math.sin(a)*r*.6,25,9,a+(i%2?.5:-.5),LEAFG[(i*7+j)%3])}});
  for(let i=0;i<14;i++){const j=i%cl.length,a=H(i+60)*TAU;leaf(c,cl[j][0]+Math.cos(a)*34,cl[j][1]+Math.sin(a)*22,22,7.5,a,LEAFG[i%3])}
  for(let i=0;i<5;i++){const x=-70+i*35,y=-290+Math.abs(i-2)*8;taper(c,[x,y],[x+(i-2)*2,y+16],[x+(i-2)*3,y+34],3.5,1.4,MANG2)}},300,200,150,392,S);
 // fish sprite, facing +x
 B.fish=bake(c=>{glow(c,0,0,14,'rgba(200,255,240,',.55);c.beginPath();c.moveTo(6,0);c.quadraticCurveTo(0,-3.6,-4.4,0);c.quadraticCurveTo(0,3.6,6,0);c.fillStyle=FISH;c.fill();poly(c,[[-4,0],[-8,-3],[-8,3]],lite(FISH,.3))},28,28,14,14,S);
 B.still=null;return B}
/* roots: start inside the trunk, arch out and down. lift/shift animate the feet for the walk. */
function rootGeom(k,lift,shift){const x0=k*10,y0=-172,mx=k*92,my=-196+Math.abs(k)*20,x1=k*158+Math.sin(k*5)*8+shift,y1=-4-lift;return{x0,y0,mx,my,x1,y1}}
function rootPt(g,u){const v=1-u;return[v*v*g.x0+2*v*u*g.mx+u*u*g.x1,v*v*g.y0+2*v*u*g.my+u*u*g.y1,2*v*(g.mx-g.x0)+2*u*(g.x1-g.mx),2*v*(g.my-g.y0)+2*u*(g.y1-g.my)]}
function drawRoot(c,k,col,lift,shift){const g=rootGeom(k,lift,shift);taper(c,[g.x0,g.y0],[g.mx,g.my],[g.x1,g.y1],30-Math.abs(k)*6,7,col,MANGH);for(let j=0;j<3;j++){const q=j-1;line(c,g.x1,g.y1,g.x1+q*12,g.y1+6,3.4,col)}return g}
/* the moving bell of water as a path */
function bellPath(c,t,s,ox){c.beginPath();for(let y=TOPY;y<=BOTY;y+=6)y==TOPY?c.moveTo(-hwL(y,t,s),y):c.lineTo(-hwL(y,t,s),y);
 const l=hwL(BOTY,t,s),r=hwR(BOTY,t,s);for(let i=0;i<=20;i++){const f=i/20,x=-l+f*(l+r),y=BOTY+Math.sin(f*PI*8+t*1.4)*3+Math.sin(f*PI)*9+Math.sin(f*PI*3+1)*4;c.lineTo(x,y)}
 for(let y=BOTY;y>=TOPY;y-=6)c.lineTo(hwR(y,t,s),y);c.closePath()}
/* fish: each on its own looping path, bounded by the water at its height; depth decides behind or in front of the trunk and roots */
const NF=16;
function fishState(i,t,s,sp){const sp1=(.34+.22*H(i+11))*(1+sp),a=t*sp1*(i%2?1:-1)+i*1.9,dep=Math.sin(a*.5+i*2.3),yc=-40-H(i+7)*150,y=yc+Math.sin(a*1.3+i)*28,lo=-hwL(y,t,s)+11,hi=hwR(y,t,s)-11,u=.5+.5*Math.cos(a),x=lo+(hi-lo)*(.06+.88*u);
 const dirS=(i%2?1:-1),facing=Math.max(-1,Math.min(1,-Math.sin(a)*dirS*4)),tilt=Math.cos(a*1.3+i)*.35;return{x,y,dep,facing,tilt,sz:1.5+H(i)*.8}}
function drawFish(c,i,t,s,sp){const f=fishState(i,t,s,sp);c.save();c.translate(f.x,f.y);c.rotate(f.tilt*(f.facing<0?-1:1));c.scale(f.facing*f.sz,f.sz);c.drawImage(B.fish.cv,-14,-14,28,28);c.restore();return f}
function draw(c,t,o){o=o||{};if(!B)bakeAll();const p=o.p|0,wk=o.walk==null?-1:o.walk,at=o.atk==null?-1:o.atk;
 let rot=0,bob=0,surge=o.surge||0,fsp=0;
 if(wk>=0){rot=Math.sin(wk*TAU)*.014;bob=-Math.abs(Math.cos(wk*TAU))*3}
 if(at>=0){const w=Math.min(1,at/.38),r=Math.max(0,Math.min(1,(at-.38)/.22)),d=Math.max(0,(at-.6)/.4);rot=-.035*w*(1-r)+.05*r*(1-d);surge=.14*sm(w)*(1-r*.4)*(1-d);bob=2.5*w*(1-r);fsp=1.4*w*(1-d)}
 c.save();
 if(p>=3)aura(c,t,p,PAL,-170,170);
 c.rotate(rot);c.translate(0,bob);
 ell(c,0,-3,168,13,'rgba(60,150,150,.5)');
 // back roots (even slots) and the fish that swim behind the trunk
 const lf=(i,ph)=>wk>=0?Math.max(0,Math.sin((wk+ph)*TAU))*9:0,sh=(i,ph)=>wk>=0?Math.cos((wk+ph)*TAU)*6:0;
 for(let i=0;i<RT.length;i+=2)drawRoot(c,RT[i],MANG2,lf(i,i/6),sh(i,i/6));
 c.save();bellPath(c,t,surge);c.clip();for(let i=0;i<NF;i++){const f=fishState(i,t,surge,fsp);if(f.dep<-.45)drawFish(c,i,t,surge,fsp)}c.restore();
 put(c,B.trunk);
 // the sea
 c.save();bellPath(c,t,surge);c.clip();c.drawImage(B.wg.cv,-B.wg.ox,-B.wg.oy,B.wg.w,B.wg.h);
 c.globalAlpha=.22;c.lineWidth=2.5;c.strokeStyle='#e8fffa';for(let i=0;i<6;i++){const yy=-215+i*34;c.beginPath();for(let x=-150;x<=150;x+=10){const y=yy+Math.sin(x*.07+t*1.4+i*1.7)*3.5;x==-150?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()}c.globalAlpha=1;
 for(let i=0;i<NF;i++){const f=fishState(i,t,surge,fsp);if(f.dep>=-.45)drawFish(c,i,t,surge,fsp)}
 c.strokeStyle='rgba(235,255,250,.75)';c.lineWidth=1;for(let i=0;i<12;i++){const ph=(t*.12+H(i+3))%1,x=-80+160*H(i*2.3+3)+Math.sin(t+i)*3,y=-10-190*ph,r=1.6+H(i+15)*2.6;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()}
 c.restore();
 c.globalAlpha=.3;c.strokeStyle='rgba(255,255,255,.9)';c.lineCap='round';c.lineWidth=4;c.beginPath();for(let y=-186;y<=-100;y+=6){const x=-hwL(y,t,surge)+9;y==-186?c.moveTo(x,y):c.lineTo(x,y)}c.stroke();c.lineWidth=2;c.beginPath();for(let y=-70;y<=-26;y+=6){const x=hwR(y,t,surge)-8;y==-70?c.moveTo(x,y):c.lineTo(x,y)}c.stroke();c.globalAlpha=1;
 // drips and the pool along the lip
 for(let i=0;i<6;i++){const x=-100+i*40+Math.sin(i*3)*6,ph=(t*.45+i*.31)%1;poly(c,[[x,-2+ph*10],[x-2.6,6+ph*10],[x+2.6,6+ph*10]],'rgba(190,245,240,.9)');ell(c,x,8+ph*10,2.8,3.4,'rgba(190,245,240,.9)')}
 ell(c,0,1,140,7,'rgba(110,200,200,.5)');
 // front roots, with the water spilling over them in places
 const gs=[];for(let i=1;i<RT.length;i+=2)gs[RT[i]]=drawRoot(c,RT[i],MANG,lf(i,i/6),sh(i,i/6));
 for(const [k,u,w] of [[-.66,.42,30],[.66,.5,34],[1,.35,26],[-1,.55,24],[.33,.6,22]]){const g=gs[k];if(!g)continue;const q=rootPt(g,u),a=Math.atan2(q[3],q[2]);c.save();c.translate(q[0],q[1]);c.rotate(a);c.beginPath();c.moveTo(-w/2,0);c.quadraticCurveTo(0,-9,w/2,-1);c.quadraticCurveTo(w*.55,7,0,8);c.quadraticCurveTo(-w*.5,6,-w/2,0);c.fillStyle='rgba(150,236,226,.7)';c.fill();c.restore();const ph=(t*.5+k*2+u)%1;ell(c,q[0]+3,q[1]+8+ph*24,1.8,3,'rgba(190,245,240,'+(1-ph)+')')}
 // crown sways a little about the trunk top
 c.save();c.translate(0,-262);c.rotate(Math.sin(t*.8)*.012+(wk>=0?Math.sin(wk*TAU+1)*.01:0)+(at>=0?-.02*Math.sin(Math.min(1,at)*PI):0));c.translate(0,262);put(c,B.crown);
 for(let i=0;i<4;i++){const ph=(t*.5+i*.27)%1;ell(c,-48+i*32,-266+ph*50,1.8,3,'rgba(190,245,240,.9)')}c.restore();
 c.restore()}
/* a wave rolling toward +x. origin = its back edge on the ground. age 0..1 grows it in. */
let WB={};
function waveBake(big){const h=big?118:62,len=big?340:210,S=S_DEF;return bake(c=>{const x0=-len,x1=0,n=18;c.beginPath();c.moveTo(x0,0);for(let i=0;i<=n;i++){const s=i/n,x=x0+(x1-x0)*s,ch=Math.pow(s,1.7)*h;c.lineTo(x,-ch)}
  c.bezierCurveTo(x1+h*.35,-h*1.18,x1+h*.52,-h*.82,x1+h*.3,-h*.52);c.quadraticCurveTo(x1+h*.05,-h*.5,x1+h*.22,-h*.28);c.lineTo(x1+h*.1,0);c.closePath();
  const g=c.createLinearGradient(0,-h,0,0);g.addColorStop(0,'rgba(150,236,226,.95)');g.addColorStop(1,'rgba(40,140,156,.9)');c.fillStyle=g;c.fill()},len+h*.8,h*1.3,len+8,h*1.25,S)}
function wave(c,t,big,age){big=big?1:0;const W=WB[big]||(WB[big]=waveBake(big)),h=big?118:62,len=big?340:210;const gr=age==null?1:Math.min(1,age*3);
 c.save();c.scale(1,.4+.6*gr);put(c,W);c.beginPath();c.rect(-len-10,-h*1.3,len+h,h*1.4);c.clip();c.globalAlpha=.3;c.lineWidth=3;c.strokeStyle='#f0fffb';for(let i=0;i<4;i++){c.beginPath();for(let x=-len;x<=h*.4;x+=8){const y=-h*(.2+i*.18)*Math.min(1,(x+len)/len)+Math.sin(x*.09+t*3+i)*3;x==-len?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()}c.globalAlpha=1;
 // fish lights carried in the water, foam at the crest
 for(let i=0;i<(big?9:5);i++){const x=-len*.92+((t*70+i*len/(big?9:5))%(len*.9)),y=-h*.28*(.3+H(i)*1.1)*Math.min(1,(x+len)/len*1.4);c.save();c.translate(x,y);c.drawImage(TWKfish(),-14,-14,28,28);c.restore()}
 c.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<(big?18:10);i++){const a=H(i)*1.6+.2,r=h*.55;c.beginPath();c.arc(h*.22+Math.cos(a+PI*1.1)*r*.55*(.5+H(i*3)),-h*.62+Math.sin(a+PI*1.1)*r*.55*(.5+H(i*3))+Math.sin(t*6+i)*1.2,2+H(i+9)*3.2,0,TAU);c.fill()}
 c.restore()}
function TWKfish(){if(!B)bakeAll();return B.fish.cv}
/* water sheet along the ground: the Rising tide band. kind 'hurt' pale-red edge, 'heal' green sparkle. pulse 0..1 travels along its length. */
function band(c,t,len,pulse,kind){c.save();const g=c.createLinearGradient(0,-26,0,0);g.addColorStop(0,'rgba(150,236,226,0)');g.addColorStop(1,'rgba(70,170,180,.7)');c.fillStyle=g;c.beginPath();c.moveTo(0,0);for(let x=0;x<=len;x+=10)c.lineTo(x,-14-Math.sin(x*.06-t*3)*4-Math.sin(x*.021+t)*3);c.lineTo(len,0);c.closePath();c.fill();
 c.strokeStyle='rgba(240,255,252,.85)';c.lineWidth=2;c.beginPath();for(let x=0;x<=len;x+=10){const y=-14-Math.sin(x*.06-t*3)*4-Math.sin(x*.021+t)*3;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
 if(pulse!=null){const px=pulse*len;c.globalCompositeOperation='lighter';glow(c,px,-14,46,kind==='heal'?'rgba(150,255,170,':'rgba(255,160,150,',.5);if(kind==='heal'){for(let i=0;i<6;i++)spark(c,px-30+i*12,-18-((t*40+i*17)%30),2.8,'#d8ffd0',.9)}}
 c.restore()}

function portrait(c,w,h,t,sil){return portraitOf(c,w,h,t,sil,TWK_still,'rgba(140,235,225,')}
let TWK_still=()=>{if(!B)bakeAll();if(!B.still){B.still=bake(c=>draw(c,0.9,{}),380,400,190,386,1.2)}return B.still};
return{bake:bakeAll,draw,wave,band,portrait,still:()=>TWK_still(),PAL,tw:1,get B(){return B}}})();

/* shared portrait: sprite fitted to w x h on a soft backdrop, with its own aura; sil draws the flat dark silhouette instead */
function portraitOf(c,w,h,t,sil,stillFn,rgb,pad){const st=stillFn(),sc=Math.min(w/300,h/385)*.95;c.save();
 if(!sil){const g=c.createRadialGradient(w/2,h*.55,10,w/2,h*.55,Math.max(w,h)*.7);g.addColorStop(0,rgb+'.35)');g.addColorStop(1,rgb+'0)');c.fillStyle=g;c.fillRect(0,0,w,h)}
 c.translate(w/2,h*.92);c.scale(sc,sc);
 if(sil){const tmp=mk(st.w,st.h,1.0),tc=tmp.getContext('2d');tc.scale(1.0,1.0);tc.drawImage(st.cv,0,0,st.w,st.h);tc.globalCompositeOperation='source-in';tc.fillStyle='#23202e';tc.fillRect(0,0,st.w,st.h);c.drawImage(tmp,-st.ox,-st.oy,st.w,st.h)}
 else c.drawImage(st.cv,-st.ox,-st.oy,st.w,st.h);
 c.restore();if(!sil){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const ph=(t*.25+i*.17)%1;spark(c,w*(.2+.6*H(i+3)),h*(.9-.75*ph),2.4+H(i)*2,'#fff',(1-ph)*.8)}c.restore()}}

