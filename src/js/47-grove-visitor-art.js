/*§§ =========================================================================
   47. The Grove: visitor art    (src/js/47-grove-visitor-art.js)
   Paper cut-out animals facing right, feet at y=0, about 1 unit long.
   ========================================================================= §§*/
/* ---------- the Grove: visitor art (paper cut-outs, facing right, feet at y=0, about 1 unit long) ---------- */
const CE=(c,x,y,rx,ry,f,r)=>{c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),r||0,0,TAU);c.fillStyle=f;c.fill()};
const CL=(c,p,w,col)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.lineJoin='round';c.stroke()};
const CQ=(c,p,w,col)=>{c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo(p[2],p[3],p[4],p[5]);c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.stroke()};
const CP=(c,p,f)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fillStyle=f;c.fill()};
const CEYE=(c,x,y,r,col)=>{CE(c,x,y,r,r,col||'#fff');CE(c,x+r*.2,y,r*.55,r*.62,'#1a1410')};
const CA={
bird(c,v,fr){const [a,b,d]=v.c,o=v.op[0]||'s',fly=fr>=2;const dk=shade(a,-.25),bl=shade(a,.35);
 const tl={lory:.34,cock:.3,gmac:.5,p:.42,mot:.5,mac:.6,tro:.42,tern:.34,hum:.12,pheas:.5}[o]||.26,big=o==='owl'||o==='frog';
 const by=fly?-.5:-.42,hx=fly?.3:.2,hy=fly?-.55:-.64,hr=big?.17:o==='hum'?.08:.12;
 // tail
 if(o==='tern'){CP(c,[-.2,by,-.2-tl,by-.06,-.12-tl*.7,by,-.2-tl,by+.08],b)}else if(o==='mot'){CL(c,[-.2,by,-.2-tl,by+.12],.03,b);CE(c,-.2-tl,by+.13,.05,.035,b)}else CP(c,[-.18,by-.05,-.2-tl,by+(fly?0:.12)-.03,-.2-tl,by+(fly?0:.12)+.05,-.14,by+.06],b);
 if(!fly){CL(c,[-.02,by+.15,-.06,0],.025,'#5a4a3a');CL(c,[.06,by+.15,.06,0],.025,'#5a4a3a');}
 if(fly){const up=fr===2;CP(c,[-.1,by,up?-.35:-.3,up?by-.45:by+.32,.12,by-.02],b);}
 CE(c,0,by,fly?.28:.24,fly?.12:.2,a,fly?0:-.35);CE(c,.04,by+.06,fly?.18:.14,fly?.06:.11,bl,fly?0:-.35);
 if(!fly){CE(c,-.04,by-.02,.19,.11,b,-.4);if(o==='argus')for(let i=0;i<3;i++)CE(c,-.12+i*.07,by,.018,.018,d)}
 if(fly&&fr===3)CP(c,[-.1,by,-.32,by+.3,.1,by+.02],shade(b,-.15));
 // head
 CE(c,hx,hy,hr,hr,o==='vult'?b:a);if(o==='owl'){CE(c,hx+.02,hy,hr*.8,hr*.75,bl);CEYE(c,hx-.03,hy-.02,.045,d);CEYE(c,hx+.08,hy-.02,.045,d);CP(c,[hx+.12,hy+.02,hx+.17,hy+.05,hx+.12,hy+.08],'#3a3020');return}
 if(o==='harpy')CP(c,[hx-.08,hy-.08,hx-.2,hy-.22,hx,hy-.12],dk);
 if(o==='cock')CP(c,[hx-.04,hy-.1,hx-.14,hy-.3,hx-.08,hy-.11,hx-.2,hy-.26,hx-.1,hy-.07],a);
 if(o==='tern')CE(c,hx,hy-.05,hr,hr*.55,'#1a1a1a');
 if(o==='c'){CP(c,[hx+.06,hy-.08,hx+.36,hy-.02,hx+.08,hy-.15],d)}
 const bx=hx+hr*.85,byk=hy+.01,bill={s:[.09,.035,'#3a2e22'],k:[.22,.05,v.c[2]==='#ffffff'?'#2a2a2a':'#d84a2a'],h:[.1,.06,'#f0c030'],c:[.34,.07,'#f0e0a0'],n:[.17,.022,'#2a2218'],p:[.08,.06,d],hum:[.24,.016,'#1a1a1a'],mot:[.1,.04,'#2a2a2a'],tou:[.38,.13,d],mac:[.1,.08,'#f0f0e0'],lory:[.08,.07,'#e8602a'],cock:[.1,.08,'#cfcabc'],gmac:[.1,.08,'#f0f0e0'],harpy:[.1,.07,'#2a2a2a'],vult:[.1,.07,'#e8d0a0'],swift:[.04,.03,'#1a1a1a'],frog:[.08,.1,'#8a6a3a'],tro:[.05,.04,'#f0d040'],tern:[.14,.03,d]}[o]||[.09,.035,'#3a2e22'];
 if(o==='tou'){CP(c,[bx-.02,byk-.07,bx+bill[0],byk,bx-.02,byk+.06],bill[2]);CE(c,bx+.06,byk-.03,.06,.025,'#e8802a')}
 else if(bill[1]>.055){c.beginPath();c.moveTo(bx-.02,byk-bill[1]/2);c.quadraticCurveTo(bx+bill[0],byk-bill[1]/2,bx+bill[0]*.9,byk+bill[1]*.6);c.lineTo(bx-.02,byk+bill[1]/2);c.closePath();c.fillStyle=bill[2];c.fill()}
 else CP(c,[bx-.02,byk-bill[1]/2,bx+bill[0],byk+(o==='n'?.04:0),bx-.02,byk+bill[1]/2],bill[2]);
 if(o==='vult')CE(c,hx-.04,hy+.12,.09,.05,d);
 CEYE(c,hx+.03,hy-.025,.032)},
wader(c,v,fr){const [a,b,d]=v.c,o=v.op[0],s=fr%2?1:-1;CL(c,[-.02,-.5,-.02+s*.06,0],.03,'#3a3a3a');CL(c,[.04,-.5,.04-s*.06,0],.03,'#3a3a3a');
 CP(c,[-.2,-.6,-.42,-.55,-.2,-.5],b);CE(c,0,-.6,.25,.13,a,-.15);CE(c,-.06,-.62,.18,.08,b,-.2);CQ(c,[.18,-.64,.28,-.8,.24,-.98],.06,a);CE(c,.25,-1,.07,.06,a);
 if(o==='crane')CE(c,.24,-1.05,.04,.025,d);if(o==='stork')CE(c,.25,-1.0,.07,.05,d);CP(c,[.3,-1.02,.56,-.97,.3,-.97],o==='crane'?'#c8b080':o==='stork'?'#d84a2a':'#3a3a3a');CEYE(c,.27,-1.01,.022)},
gbird(c,v,fr){const [a,b,d]=v.c,o=v.op[0],s=fr%2?1:-1;
 if(o==='fan'){c.save();c.beginPath();c.ellipse(-.3,-.55,.55,.5,-.2,0,TAU);c.fillStyle=b;c.fill();for(let i=0;i<9;i++){const an=-2.7+i*.32,x=-.3+Math.cos(an)*.42,y=-.55+Math.sin(an)*.38;CE(c,x,y,.05,.04,d);CE(c,x,y,.025,.02,a)}c.restore()}
 if(o==='argus'){CP(c,[-.2,-.34,-.95,-.42,-.95,-.36,-.2,-.26],b);for(let i=0;i<4;i++)CE(c,-.35-i*.14,-.35,.03,.02,d)}
 if(o==='pheas'||o==='road')CP(c,[-.2,-.36,-.7,o==='road'?-.62:-.46,-.7,o==='road'?-.58:-.42,-.18,-.28],b);
 if(o==='fowl'){CQ(c,[-.2,-.34,-.48,-.7,-.46,-.22],.07,b);CQ(c,[-.18,-.36,-.42,-.62,-.36,-.2],.05,shade(b,.2))}
 if(o==='pitta'||o==='ptar'||o==='duck')CP(c,[-.2,-.34,-.34,-.38,-.3,-.28],b);
 if(o!=='duck'){CL(c,[-.02,-.15,-.02+s*.05,0],.03,o==='ptar'?'#f0f0f0':'#6a5040');CL(c,[.06,-.15,.06-s*.05,0],.03,o==='ptar'?'#f0f0f0':'#6a5040')}
 const yb=o==='duck'?-.12:-.32;CE(c,0,yb,.28,.18,a);CE(c,-.04,yb-.03,.2,.1,b,-.2);if(o==='pitta')CE(c,.06,yb+.08,.16,.07,d);
 const hx=.24,hy=yb-.2;CE(c,hx,hy,.1,.1,o==='duck'?a:a);if(o==='fowl'){CP(c,[hx-.05,hy-.08,hx,hy-.16,hx+.05,hy-.09],d);CE(c,hx+.06,hy+.08,.025,.04,d)}
 if(o==='fan'||o==='road')for(let i=0;i<3;i++)CL(c,[hx,hy-.08,hx-.04+i*.04,hy-.2],.015,o==='fan'?d:b);
 if(o==='duck'){CP(c,[hx-.04,hy-.08,hx-.2,hy-.04,hx-.06,hy-.02],b);CE(c,hx-.02,hy+.04,.06,.04,'#f0f0e0')}
 if(o==='pheas'||o==='ptar')CE(c,hx+.02,hy-.02,.035,.03,d);
 CP(c,[hx+.08,hy-.02,hx+(o==='duck'?.2:.17),hy+.02,hx+.08,hy+.03],o==='duck'?'#d84a2a':'#c8a040');CEYE(c,hx+.03,hy-.02,.025)},
bat(c,v,fr){const [a,b]=v.c;if(fr<2){CE(c,0,-.35,.1,.2,a);CP(c,[-.1,-.45,-.16,-.15,.12,-.15,.1,-.45],b);CP(c,[-.05,-.53,-.08,-.63,0,-.55],a);CP(c,[.03,-.53,.06,-.63,.07,-.54],a);CEYE(c,.03,-.47,.018);return}
 const up=fr===2,wy=up?-.85:-.2;if(v.op[0]==='scal'){for(const sd of[-1,1]){const tx=sd*.5,ty=wy,bx=sd*.14,by=-.36,pts=[0,-.45,tx,ty];for(let i=1;i<=3;i++){const t=i/3,ex=tx+(bx-tx)*t,ey=ty+(by-ty)*t,px=tx+(bx-tx)*(t-.17),py=ty+(by-ty)*(t-.17);pts.push(px*.8+ex*.2-sd*.0,py+.07,ex,ey)}CP(c,pts,b)}}else{CP(c,[0,-.45,-.45,wy,-.3,-.42,-.15,-.38],b);CP(c,[0,-.45,.45,wy,.3,-.42,.15,-.38],b)}CE(c,0,-.45,.13,.08,a);CE(c,.12,-.47,.06,.05,a);CP(c,[.1,-.5,.09,-.6,.14,-.52],a);CEYE(c,.14,-.48,.015)},
bug(c,v,fr){const [a,b,d]=v.c,o=v.op[0],s=fr%2?.04:-.04;if(o==='bee'){for(const x of[-.12,.02,.14]){CL(c,[x,-.15,x+s,0],.025,'#1a1a1a')}CE(c,-.08,-.24,.22,.17,a);for(let i=0;i<3;i++)CE(c,-.18+i*.1,-.24,.025,.16,b);CE(c,.2,-.24,.1,.1,b);CE(c,-.05,-.42,.14,.07,'rgba(230,240,255,.75)',-.4);return}
 const legs=()=>{for(const x of[-.08,.04,.14]){CL(c,[x,-.14,x-.06+s,0],.02,shade(a,-.3));CL(c,[x+.02,-.14,x+.06-s,0],.02,shade(a,-.3))}};
 if(o==='hop'){legs();CL(c,[-.1,-.16,-.3,-.34,-.4,0],.035,shade(a,-.2));CE(c,-.02,-.17,.34,.08,a);CE(c,-.08,-.2,.28,.05,b);CE(c,.32,-.18,.07,.07,a);CQ(c,[.36,-.22,.6,-.6,.75,-.4],.012,b);CEYE(c,.34,-.2,.02);return}
 legs();if(o==='roach'){CE(c,0,-.14,.36,.1,a);CL(c,[-.3,-.16,.2,-.16],.01,b);CE(c,.3,-.15,.07,.06,b);CQ(c,[.34,-.18,.6,-.3,.7,-.1],.012,b);return}
 if(o==='fly'){CE(c,0,-.2,.22,.08,a);CE(c,-.06,-.3,.2,.07,'rgba(220,230,255,.7)',-.4);CE(c,.22,-.21,.07,.065,b);CE(c,.25,-.23,.035,.035,'#c83a2a');return}
 if(o==='cicada'){CE(c,-.04,-.2,.28,.12,a);CE(c,-.12,-.24,.36,.1,'rgba(200,170,130,.75)',-.08);CE(c,.26,-.2,.09,.09,b);CEYE(c,.3,-.24,.025);return}
 CE(c,-.18,-.17,.24,.12,a);CE(c,.08,-.18,.1,.09,o==='lantern'?b:shade(a,.15));CE(c,.24,-.19,.08,.08,a);
 if(o==='lantern'){CE(c,-.12,-.24,.26,.1,b,-.1);for(let i=0;i<4;i++)CE(c,-.3+i*.08,-.25,.025,.025,d);CQ(c,[.28,-.22,.42,-.34,.6,-.38],.07,a)}
 if(o==='glow'){const gg=c.createRadialGradient(-.36,-.16,0,-.36,-.16,.25);gg.addColorStop(0,d);gg.addColorStop(1,'rgba(224,255,128,0)');c.fillStyle=gg;c.fillRect(-.62,-.42,.52,.52);CE(c,-.36,-.16,.08,.08,d);CE(c,.08,-.22,.04,.03,b)}
 if(o!=='lantern'){CQ(c,[.28,-.24,.4,-.4,.5,-.38],.012,shade(a,-.3));CQ(c,[.27,-.24,.36,-.42,.46,-.44],.012,shade(a,-.3))}CEYE(c,.27,-.21,.022)},
beetle(c,v,fr){const [a,b]=v.c,o=v.op[0],s=fr%2?.04:-.04;for(const x of[-.15,0,.14]){CL(c,[x,-.1,x-.06+s,0],.03,'#1a1410');CL(c,[x+.02,-.1,x+.08-s,0],.03,'#1a1410')}
 CE(c,-.02,-.2,.32,.18,a);if(o==='jewel'){CE(c,-.02,-.24,.26,.04,b);CE(c,-.02,-.16,.26,.035,b)}CE(c,-.08,-.28,.14,.05,'rgba(255,255,255,.25)');CE(c,.3,-.18,.09,.08,b);
 if(o==='horn'){CQ(c,[.34,-.22,.5,-.3,.56,-.5],.05,b);CL(c,[.56,-.5,.62,-.56],.035,b);CL(c,[.56,-.5,.5,-.58],.035,b);CQ(c,[.3,-.27,.4,-.4,.44,-.38],.035,b)}CEYE(c,.34,-.2,.022)},
bfly(c,v,fr){const [a,b,d]=v.c,o=v.op[0],open=fr%2===0,wf=o==='clear'?'rgba(220,240,245,.45)':a;
 if(open){c.save();c.lineWidth=.03;c.strokeStyle=b;for(const [r,x,y,rx,ry] of[[-.5,-.05,-.62,.28,.2],[.4,-.08,-.36,.2,.15]]){CE(c,x,y,rx,ry,wf,r);c.stroke()}c.restore();CE(c,-.08,-.66,.05,.05,d||'#fff');CE(c,.02,-.7,.04,.04,d||'#fff')}
 else{c.save();CE(c,-.04,-.62,.12,.3,wf,.25);c.lineWidth=.025;c.strokeStyle=b;c.stroke();c.restore()}
 CE(c,.02,-.42,.05,.16,b,-.6);CQ(c,[.1,-.52,.2,-.7,.26,-.72],.012,b);CQ(c,[.1,-.52,.16,-.74,.2,-.76],.012,b)},
dfly(c,v,fr){const [a,b]=v.c,o=v.op[0],up=fr%2===0,wc=o==='may'?'rgba(200,180,150,.6)':'rgba(200,230,240,.55)';
 for(const [x,l] of[[.05,.42],[-.05,.38]]){CE(c,x,up?-.62:-.44,o==='may'?.16:.1,l,wc,up?-1.25:1.25)}CL(c,[-.5,-.42,.12,-.42],.05,a);CE(c,.16,-.42,.07,.06,a);CEYE(c,.19,-.44,.03,b);CL(c,[0,-.4,.02,-.3],.015,a);CL(c,[.08,-.4,.1,-.3],.015,a)},
stick(c,v,fr){const [a,b]=v.c,s=fr%2?.03:-.03;CL(c,[-.5,-.12,.4,-.14],.045,a);CL(c,[.4,-.14,.48,-.16],.03,a);for(const x of[-.2,.05,.25]){CL(c,[x,-.13,x-.1+s,0],.018,b);CL(c,[x,-.13,x+.1-s,0],.018,b)}CQ(c,[.48,-.16,.6,-.3,.72,-.26],.01,b)},
spider(c,v,fr){const [a,b]=v.c,s=fr%2?.03:-.03;for(let i=0;i<4;i++){const x=.02+i*.05;CQ(c,[x,-.2,x+.18+s,-.4,x+.3,0],.022,b);CQ(c,[x,-.2,x-.12-s,-.36,x-.22,0],.022,b)}CE(c,-.14,-.22,.18,.15,a);CE(c,.1,-.2,.1,.09,b);CE(c,.16,-.23,.02,.02,'#1a1a1a')},
scorp(c,v,fr){const [a,b]=v.c,s=fr%2?.03:-.03;for(const x of[-.15,-.05,.05,.15]){CL(c,[x,-.08,x-.04+s,0],.02,b)}CE(c,0,-.1,.28,.07,a);
 c.beginPath();c.moveTo(-.26,-.1);c.bezierCurveTo(-.55,-.15,-.5,-.55,-.15,-.5);c.lineWidth=.07;c.strokeStyle=a;c.lineCap='round';c.stroke();for(let i=0;i<4;i++)CE(c,-.45+i*.03-(i===3?.0:0),-.22-i*.08,.045,.04,shade(a,-.1));
 CP(c,[-.16,-.54,-.04,-.48,-.15,-.44],b);CL(c,[.25,-.1,.42,-.18],.04,a);CE(c,.46,-.2,.07,.04,a);CL(c,[.25,-.08,.4,-.04],.04,a);CE(c,.44,-.03,.07,.035,a)},
crab(c,v,fr){const [a,b]=v.c,o=v.op[0],s=fr%2?.03:-.03;if(o==='hshoe'){CL(c,[-.3,-.06,-.75,-.02],.04,a);c.beginPath();c.moveTo(-.35,0);c.quadraticCurveTo(-.35,-.36,.05,-.36);c.quadraticCurveTo(.4,-.36,.4,0);c.closePath();c.fillStyle=a;c.fill();CE(c,.1,-.24,.04,.025,b);CE(c,.22,-.22,.03,.02,b);return}
 for(let i=0;i<3;i++){CL(c,[-.18+i*.07,-.14,-.36+i*.06+s,0],.025,shade(a,-.2));CL(c,[.04+i*.07,-.14,.24+i*.07-s,0],.025,shade(a,-.2))}CE(c,0,-.18,.24,.12,a);CL(c,[.06,-.28,.06,-.38],.02,a);CL(c,[.14,-.28,.14,-.38],.02,a);CE(c,.06,-.4,.025,.025,'#1a1a1a');CE(c,.14,-.4,.025,.025,'#1a1a1a');
 if(o==='big'){CL(c,[.2,-.16,.32,-.3],.04,b);CE(c,.42,-.36,.16,.09,b,-.4)}else{CL(c,[.2,-.16,.3,-.24],.03,a);CE(c,.33,-.26,.06,.04,a)}},
seg(c,v,fr){const [a,b]=v.c,o=v.op[0],s=fr%2?.02:-.02,L=o==='mill'?.5:o==='velvet'?.42:.36,H=o==='mill'?.1:o==='velvet'?.1:.13;
 const n=o==='mill'?14:o==='velvet'?8:6;for(let i=0;i<n;i++){const x=-L+((i+.5)/n)*2*L;CL(c,[x,-.04,x+(i%2?s:-s),0],.018,o==='velvet'?a:b)}
 c.beginPath();c.ellipse(0,-.03,L,H,0,Math.PI,TAU);c.fillStyle=a;c.fill();for(let i=1;i<n;i++){const x=-L+i/n*2*L;CL(c,[x,-.04,x,-.04-Math.sqrt(Math.max(0,1-(x/L)**2))*H],.012,shade(a,-.25))}
 if(o==='iso'){CE(c,L*.95,-.05,.05,.04,b);CQ(c,[L,-.06,L+.12,-.16,L+.18,-.1],.012,b);CL(c,[-L,-.03,-L-.06,-.04],.015,b)}
 if(o==='velvet'){CQ(c,[L,-.06,L+.1,-.14,L+.16,-.12],.015,a)}if(o==='mill'){CE(c,L,-.05,.05,.05,b)}},
worm(c,v,fr){const [a,b]=v.c,o=v.op[0],ph=fr%2?1:0;c.beginPath();for(let i=0;i<=10;i++){const x=-.45+i*.09,y=-.04-Math.abs(Math.sin(i*.7+ph))*.05;i?c.lineTo(x,y):c.moveTo(x,y)}c.lineWidth=.08;c.strokeStyle=a;c.lineCap='round';c.stroke();
 if(o==='glow')for(let i=0;i<5;i++){CE(c,-.35+i*.16,-.07,.025,.025,b)}CE(c,.47,-.05,.04,.035,shade(a,-.2))},
snail(c,v){const [a,b]=v.c;CE(c,.05,-.04,.38,.05,b);CL(c,[.32,-.06,.42,-.2],.03,b);CL(c,[.26,-.06,.32,-.18],.025,b);CE(c,.42,-.21,.02,.02,'#1a1a1a');c.beginPath();c.moveTo(-.28,-.04);c.lineTo(.05,-.48);c.lineTo(.2,-.06);c.closePath();c.fillStyle=a;c.fill();for(let i=1;i<4;i++)CL(c,[-.28+i*.06,-.04-i*.11,.2-i*.04,-.06-i*.1],.015,shade(a,.3))},
frog(c,v,fr){const [a,b,d]=v.c,o=v.op[0];CE(c,-.16,-.1,.16,.1,shade(a,-.1),.3);CE(c,-.1,-.05,.2,.04,shade(a,-.15));CE(c,0,-.2,.28,.18,a,-.2);
 if(o==='dart'){for(const [x,y] of[[-.1,-.24],[.05,-.3],[.12,-.16],[-.05,-.12]])CE(c,x,y,.05,.035,b)}if(o==='toad')for(const [x,y] of[[-.1,-.28],[.0,-.32],[-.15,-.18],[.08,-.22]])CE(c,x,y,.025,.025,shade(a,-.25));
 if(o==='tree'&&d)CE(c,-.02,-.2,.2,.05,d);CL(c,[.14,-.14,.2,0],.05,a);if(o==='tree'){CE(c,.21,0,.03,.03,shade(a,.2))}CE(c,.2,-.32,.13,.1,a);CEYE(c,.2,-.4,.06,o==='tree'?'#f0d040':'#f0e8c8');CE(c,.31,-.29,.03,.015,shade(a,-.3))},
lizard(c,v,fr){const [a,b]=v.c,o=v.op[0],s=fr%2?.04:-.04,big=o==='big'||o==='sail',th=big?.1:.07;
 CP(c,[-.18,-.06-th*.6,-.8,-.03,-.18,-.02],o==='gila'?a:a);for(const [x,ss] of[[-.12,s],[.14,-s]]){CL(c,[x,-.05,x-.04+ss,-.0],.035,shade(a,-.15));CL(c,[x,-.05,x+.04-ss,0],.035,shade(a,-.25))}
 if(o==='wing'){c.save();c.beginPath();c.ellipse(.0,-.08,.24,fr%2?.18:.08,0,Math.PI,TAU);c.fillStyle=b;c.fill();c.restore()}
 if(o==='sail'){c.beginPath();c.moveTo(-.22,-.12);c.quadraticCurveTo(0,-.7,.22,-.12);c.closePath();c.fillStyle=b;c.fill();for(let i=0;i<7;i++){const x=-.18+i*.06;CL(c,[x,-.12,x*.6,-.12-.5*(1-(x/.22)**2)],.012,shade(b,-.3))}}
 CE(c,0,-.08,.26,th,a);if(o==='gila'){for(let i=0;i<4;i++)CE(c,-.18+i*.12,-.1,.035,th*.9,b)}if(o==='crest'||o==='spike'){for(let i=0;i<8;i++){const x=-.2+i*.06;CP(c,[x,-.08-th*.85,x+.025,-.08-th*.85-(o==='spike'?.05:.07),x+.05,-.08-th*.85],o==='spike'?shade(a,-.2):b)}}
 if(o==='spike')for(let i=0;i<6;i++)CP(c,[-.2+i*.08,-.05,-.18+i*.08,-.0-.0,-.16+i*.08,-.05],shade(a,-.2));
 const hw=o==='sal'?.12:.09;CE(c,.3,-.09,hw,th*.85,o==='crest'&&b?b:a);CEYE(c,.33,-.12,.025);if(o==='big'){CL(c,[.39,-.08,.47,-.07],.01,'#d84a6a')}},
snake(c,v,fr){const [a,b,d]=v.c,o=v.op[0],ph=fr%2?.6:0,w=o==='big'?.08:.055;c.beginPath();for(let i=0;i<=24;i++){const x=-.55+i*.04,y=-w*.6-Math.sin(i*.55+ph)*.05*(i/24);i?c.lineTo(x,y):c.moveTo(x,y)}c.lineCap='round';c.lineJoin='round';c.lineWidth=w;c.strokeStyle=a;c.stroke();
 if(b)for(let i=2;i<22;i+=3){const x=-.55+i*.04,y=-w*.6-Math.sin(i*.55+ph)*.05*(i/24);CE(c,x,y,.018,w*.32,b)}CE(c,.42,-w*.6,.07,w*.62,a);CEYE(c,.44,-w*.8,.018,d||'#f0d040');if(o==='horn'){CP(c,[.42,-w*1.1,.44,-w*1.1-.06,.47,-w*1.1],a)}CL(c,[.49,-w*.55,.55,-w*.5],.008,'#d84a6a')},
croc(c,v,fr){const [a,b]=v.c,o=v.op[0],s=fr%2?.03:-.03;CP(c,[-.3,-.17,-.95,-.07,-.3,-.03],a);for(const x of[-.18,.2]){CL(c,[x,-.08,x-.05+s,0],.05,shade(a,-.2))}CE(c,0,-.11,.36,.09,a);CE(c,0,-.06,.32,.04,b);for(let i=0;i<9;i++)CE(c,-.3+i*.07,-.19,.025,.02,shade(a,-.25));
 if(o==='slim'){CL(c,[.34,-.11,.85,-.08],.05,a);CE(c,.86,-.08,.03,.03,a)}else{CP(c,[.32,-.18,.8,-.11,.8,-.06,.32,-.03],a);CL(c,[.4,-.08,.78,-.085],.008,'#f0f0e0')}CEYE(c,.36,-.2,.025,'#d8c040')},
turtle(c,v,fr){const [a,b]=v.c,o=v.op[0],s=fr%2?.03:-.03;for(const x of[-.15,.15])CE(c,x+s,-.04,.06,.05,shade(b||a,-.3));CE(c,.32,-.1,.09,.06,shade(a,.2));CEYE(c,.35,-.12,.02);
 c.beginPath();c.ellipse(0,-.06,.3,.24,0,Math.PI,TAU);c.fillStyle=a;c.fill();if(o==='star'){for(const cx of[-.15,0,.15]){for(let k=0;k<6;k++){const an=Math.PI+k*Math.PI/5;CL(c,[cx,-.16,cx+Math.cos(an)*.08,-.16+Math.sin(an)*.06],.015,b)}}}else CL(c,[-.28,-.08,.28,-.08],.025,b||shade(a,.3));CE(c,-.05,-.2,.12,.05,'rgba(255,255,255,.15)')},
fish(c,v,fr){const [a,b]=v.c,o=v.op[0],t=fr%2?.04:-.04;if(o==='dugong'){CP(c,[-.36,-.12,-.62,-.24+t,-.6,0+t,-.36,-.06],a);CE(c,0,-.12,.4,.13,a);CE(c,.38,-.13,.11,.1,a);CE(c,.47,-.1,.05,.05,shade(a,-.1));CE(c,.38,-.16,.015,.015,'#1a1a1a');CE(c,.05,-.04,.1,.03,shade(a,-.2),.5);return}
 if(o==='mud'){CE(c,0,-.08,.34,.08,a);CP(c,[-.3,-.1,-.5,-.18+t,-.5,0,-.3,-.04],a);CP(c,[-.1,-.15,.05,-.3,.12,-.14],b);CL(c,[.12,-.06,.18,0],.04,a);CE(c,.26,-.18,.05,.05,'#f0f0e0');CE(c,.27,-.18,.025,.03,'#1a1a1a');return}
 CP(c,[-.28,-.2,-.5,-.34+t,-.5,-.04+t,-.28,-.16],a);CE(c,0,-.18,.32,.14,a);for(let i=0;i<4;i++)CE(c,-.12+i*.09,-.26,.03,.05,b);CP(c,[-.05,-.3,.08,-.4,.12,-.3],shade(a,-.2));CEYE(c,.2,-.2,.03)},
quad(c,v,fr){const [a,b,d]=v.c,o=v.op[0],sp=v.op.includes('spot'),s=fr%2?1:-1,Q=QP[o]||QP.def;const {bl,bh,by,lg,hr}=Q,dk=shade(a,-.2),lw=Q.lw||.07;
 const hx=bl*.5+(Q.nk?.12:.02),hy=by-(Q.nk||0)-bh*.3;
 if(o==='jerboa'){CQ(c,[-.12,-.2,-.5,-.25,-.7,-.4],.02,a);CE(c,-.72,-.42,.05,.035,'#fff');CL(c,[-.04,-.2,-.08+s*.04,0],.04,a);CE(c,0,-.26,.15,.12,a);CE(c,.12,-.36,.08,.07,a);CE(c,.1,-.5,.03,.08,a,-.2);CEYE(c,.15,-.38,.022);return}
 // tail
 if(Q.tl){const tx=-bl*.45,ty=by-bh*.2;if(Q.tb){const tcx=o==='squir'?tx-Q.tl*.18:tx-Q.tl*.36,tcy=o==='squir'?ty-Q.tl*.42:ty-Q.tl*.16;CL(c,[tx+.04,ty+.01,(tx+tcx)/2,(ty+tcy)/2+(o==='squir'?.03:.0),tcx,tcy],Q.tb*1.15,o==='rpanda'?a:Q.tc==='b'?b:a)}if(Q.tb&&o==='squir')CE(c,tx-Q.tl*.18,ty-Q.tl*.42,Q.tl*.52,Q.tb,a,-1.15);else if(Q.tb)CE(c,tx-Q.tl*.36,ty-Q.tl*.16,Q.tl*.46,Q.tb,o==='rpanda'?a:Q.tc==='b'?b:a,-.45);else CQ(c,[tx,ty,tx-Q.tl*.6,ty+(Q.tu?-Q.tl*.8:Q.tl*.3),tx-Q.tl,ty+(Q.tu?-Q.tl:Q.tl*.55)],Q.tw||.05,Q.tc==='b'?b:a);if(o==='rpanda')for(let i=1;i<4;i++)CE(c,tx-Q.tl*.36+(i-2)*.09,ty-Q.tl*.16+(i-2)*.04,.03,Q.tb*.9,d,-.45)}
 // far legs then body then near legs
 const leg=(x,ph,col)=>{const k=ph*s*.06;CL(c,[x,by,x+k,0-.0],lw,col);if(o==='eleph'||o==='rhino')CE(c,x+k,-.01,lw*.6,.02,shade(col,-.2))};
 leg(-bl*.32,-1,dk);leg(bl*.3,1,dk);
 if(o==='musk'){CP(c,[-bl*.5,by-bh*.3,bl*.5,by-bh*.3,bl*.45,-.05,-bl*.48,-.05],shade(a,-.1))}
 CE(c,0,by,bl*.5,bh*.5,a);if(Q.bel)CE(c,0,by+bh*.25,bl*.4,bh*.2,b||shade(a,.3));
 if(o==='camel')CE(c,-.05,by-bh*.5,bl*.22,bh*.45,a);if(o==='tapir')CE(c,-bl*.05,by-bh*.05,bl*.25,bh*.48,b);if(o==='bear'&&b)CE(c,bl*.35,by+bh*.05,.05,.04,b);
 if(o==='cat'&&!sp)for(let i=0;i<6;i++){CL(c,[-bl*.35+i*bl*.13,by-bh*.45,-bl*.38+i*bl*.13,by+bh*.1],.03,b)}if(sp||o==='rpanda'&&0)for(let i=0;i<9;i++)CE(c,-bl*.35+(i%5)*bl*.17,by-bh*.2+(i>4?bh*.2:0),.025,.02,o==='deer'?'#fff':b);
 if(o==='pango')for(let i=0;i<10;i++)CE(c,-bl*.4+(i%5)*bl*.2,by-bh*.25+(i>4?bh*.2:0),.05,.035,shade(a,-.15));if(o==='wolv')CE(c,0,by-bh*.05,bl*.35,bh*.12,d||b);if(o==='civet'&&b)CE(c,0,by-bh*.2,bl*.3,bh*.1,b);
 if(o==='rhino')for(let i=0;i<3;i++)CQ(c,[-bl*.2+i*bl*.22,by-bh*.45,-bl*.25+i*bl*.22,by,-bl*.2+i*bl*.22,by+bh*.4],.012,shade(a,-.25));
 leg(-bl*.36,1,a);leg(bl*.34,-1,a);
 // neck + head
 if(Q.nk)CL(c,[bl*.38,by-bh*.2,hx,hy],Q.nw||.1,a);
 if(o==='eleph'){CE(c,hx,hy,hr,hr*.9,a);CQ(c,[hx+hr*.6,hy+hr*.2,hx+hr*1.1,hy+hr*1.2,hx+hr*.9,hy+hr*2.1],.09,a);CE(c,hx-hr*.2,hy+hr*.1,hr*.7,hr*.9,shade(a,-.1));CL(c,[hx+hr*.5,hy+hr*.6,hx+hr*1,hy+hr*.8],.03,'#f0ead8');CEYE(c,hx+hr*.4,hy-hr*.2,.025);return}
 CE(c,hx,hy,hr*1.05,hr*.85,o==='rpanda'||o==='oryx'?a:a);
 const sn=Q.sn||.1;CE(c,hx+hr*.7,hy+hr*.25,sn,hr*.45,Q.mz?b:a);if(o==='pig'||o==='capy')CE(c,hx+hr*.7+sn,hy+hr*.25,.02,hr*.35,shade(a,-.3));if(o==='tapir')CQ(c,[hx+hr*.8,hy+hr*.1,hx+hr*1.4,hy+hr*.3,hx+hr*1.3,hy+hr*.8],.05,a);
 if(o==='tanuki'||o==='civet'||o==='rpanda')CE(c,hx+hr*.25,hy,hr*.5,hr*.3,o==='rpanda'?d:b);if(o==='oryx')CL(c,[hx,hy-hr*.4,hx+hr*.5,hy+hr*.5],.03,b);
 // ears / horns
 const ear=Q.ear||.05;if(o==='hare')for(const dx of[-.02,.03])CE(c,hx-hr*.2+dx,hy-hr-ear*.6,ear*.25,ear,a,-.25);else if(o!=='lem'&&o!=='capy'&&o!=='rhino')CP(c,[hx-hr*.5,hy-hr*.4,hx-hr*.35,hy-hr-ear,hx,hy-hr*.6],Q.ec==='b'?b:dk);
 if(o==='rhino'){CP(c,[hx+hr*1.0,hy-hr*.1,hx+hr*1.25,hy-hr*1.4,hx+hr*1.45,hy],'#d8d0c0');CP(c,[hx+hr*.6,hy-hr*.4,hx+hr*.75,hy-hr*.9,hx+hr*.9,hy-hr*.4],'#d8d0c0')}
 if(o==='deer'&&sp||o==='rein'){const col=o==='rein'?'#c8b090':'#d8c8a0';CL(c,[hx-hr*.2,hy-hr*.7,hx-hr*.6,hy-hr*2.6],.03,col);CL(c,[hx-hr*.4,hy-hr*1.6,hx+hr*.3,hy-hr*2.3],.025,col);CL(c,[hx-hr*.55,hy-hr*2.2,hx-hr*1.2,hy-hr*2.7],.025,col);if(o==='rein')CL(c,[hx-hr*.3,hy-hr*1.1,hx+hr*.6,hy-hr*1.2],.025,col)}
 else if(o==='deer'||o==='serow')CL(c,[hx-hr*.2,hy-hr*.7,hx-hr*.5,hy-hr*1.7],.035,'#3a3028');
 if(o==='oryx')CL(c,[hx-hr*.3,hy-hr*.7,hx-hr*1.9,hy-hr*3.4],.03,'#3a3028');if(o==='musk'){CQ(c,[hx-hr*.3,hy-hr*.7,hx+hr*.5,hy-hr*.3,hx+hr*.3,hy+hr*.5],.06,b)}if(o==='lyst')CL(c,[hx+hr*.6,hy+hr*.5,hx+hr*.7,hy+hr*1.1],.03,'#f0ead8');if(o==='pig'&&v.c[0]==='#4a3a2a')CL(c,[hx+hr*.8,hy+hr*.5,hx+hr*.9,hy+hr*.1],.02,'#f0ead8');
 if(o==='serow')CL(c,[-bl*.1,by-bh*.5,bl*.4,by-bh*.6],.05,b);if(o==='rein')CE(c,bl*.4,by-bh*.2,.08,.1,b);
 CEYE(c,hx+hr*.25,hy-hr*.2,Math.max(.018,hr*.18))},
primate(c,v,fr){const [a,b,d]=v.c,o=v.op[0],s=fr%2?.05:-.05;const tail=o!=='ape'&&o!=='loris'&&o!=='sloth'&&o!=='colugo';
 if(o==='colugo'){c.beginPath();c.moveTo(-.05,-.9);c.lineTo(-.45,-.45+s);c.lineTo(-.15,-.05);c.lineTo(.25,-.45-s);c.closePath();c.fillStyle=b;c.fill()}
 if(tail)CQ(c,[-.1,-.2,-.55,-.4,-.4,-.95],.04,o==='lang'?b:a);
 CL(c,[-.05,-.3,-.12,-.02+s*.0],.07,a);CL(c,[.08,-.3,.1,-.02],.07,a);CE(c,0,-.48,.18,.26,a);if(b&&o!=='lang')CE(c,.05,-.44,.1,.16,b);
 const al=o==='ape'?.55:.38;CL(c,[.1,-.62,.12+al*.5,-.62-al*.7+s],.06,a);CL(c,[-.06,-.62,-.12,-.36-s],.06,shade(a,-.12));
 const hy=-.86;CE(c,.06,hy,.14,.13,a);CE(c,.12,hy+.03,.09,.08,o==='lang'?b:o==='smon'?b:o==='ape'||o==='nose'?shade(a,.3):(b||shade(a,.3)));if(o==='lang'||o==='ape')CE(c,.04,hy-.12,.1,.05,a);if(o==='smon')CE(c,.18,hy+.07,.05,.04,d);
 if(o==='nose')CE(c,.2,hy+.06,.06,.08,'#e89a6a');if(o==='loris'){CEYE(c,.08,hy-.02,.05);CEYE(c,.18,hy-.02,.05);return}if(o==='sloth')CE(c,.12,hy,.09,.03,'#3a2a1a');
 CEYE(c,.15,hy-.02,.028)},
dino(c,v,fr){const [a,b,d]=v.c,o=v.op[0],s=fr%2?1:-1,fly=fr>=2,big=o==='big';
 if(fly&&o!=='big'){const up=fr===2;CP(c,[-.05,-.55,-.35,up?-1.0:-.15,.15,-.56],b);CL(c,[-.2,-.52,-.75,-.5],.05,a);CE(c,0,-.55,.28,.1,a);CE(c,.32,-.66,.08,.07,a);if(d)CP(c,[.3,-.72,.24,-.82,.34,-.74],d);CP(c,[.38,-.67,.5,-.64,.38,-.62],'#3a3028');CEYE(c,.34,-.68,.02);return}
 CP(c,[-.2,-.6,-.95,-.5,-.2,-.48],a);if(o==='feath'||o==='arch'){for(let i=0;i<4;i++)CL(c,[-.4-i*.12,-.54,-.45-i*.12,-.42],.03,b)}
 CL(c,[-.05,-.5,-.12+s*.08,-.22,-.05+s*.12,0],big?.09:.05,shade(a,-.15));CL(c,[.05,-.5,0-s*.08,-.22,.08-s*.12,0],big?.09:.05,a);
 CE(c,0,-.56,.3,.15,a,-.15);CE(c,.02,-.5,.22,.07,b);
 if(o==='feath'||o==='arch'){CP(c,[.1,-.58,-.15,-.4,.2,-.46],b)}else CL(c,[.22,-.56,.3,-.45],.03,a);
 const hx=big?.42:.34,hy=big?-.78:-.74,hr=big?.15:.08;CL(c,[.22,-.62,hx,hy],big?.12:.06,a);CE(c,hx,hy,hr*1.3,hr,a);
 if(big){CP(c,[hx,hy,hx+hr*2.2,hy+hr*.2,hx+hr*2,hy+hr*.9,hx,hy+hr*.7],a);for(let i=0;i<5;i++)CP(c,[hx+hr*(.5+i*.32),hy+hr*.45,hx+hr*(.6+i*.32),hy+hr*.75,hx+hr*(.7+i*.32),hy+hr*.45],'#f8f4e8');if(d)CE(c,hx+hr*.2,hy-hr*.9,hr*.4,hr*.15,d)}
 else{CP(c,[hx+hr,hy-hr*.3,hx+hr*2.2,hy+hr*.2,hx+hr,hy+hr*.5],o==='arch'?shade(a,-.3):'#3a3028');if(d&&o==='feath')CP(c,[hx-hr,hy-hr*.6,hx-hr*.2,hy-hr*2.2,hx+hr*.3,hy-hr*.7],d)}CEYE(c,hx+hr*.3,hy-hr*.3,big?.03:.02)},
stego(c,v,fr){const [a,b]=v.c,s=fr%2?.03:-.03;CP(c,[-.3,-.42,-.9,-.3,-.3,-.28],a);for(const [x,y,an] of[[-.85,-.33,-2.4],[-.8,-.32,-1.9]])CL(c,[x,y,x+Math.cos(an)*.14,y+Math.sin(an)*.14],.025,'#e8dcc0');
 for(const x of[-.2,.2])CL(c,[x,-.35,x+s,0],.1,shade(a,-.2));for(let i=0;i<8;i++){const x=-.4+i*.11,y=-.58-Math.sin((i+.5)/8*Math.PI)*.18;CP(c,[x-.06,y+.08,x,y-.14,x+.06,y+.08],i%2?b:shade(b,-.15))}
 CE(c,0,-.42,.4,.2,a);for(const x of[-.25,.25])CL(c,[x,-.32,x-s,0],.1,a);CL(c,[.35,-.42,.55,-.3],.08,a);CE(c,.6,-.28,.09,.06,a);CEYE(c,.62,-.3,.018)},
sauro(c,v,fr){const [a,b]=v.c,s=fr%2?.03:-.03;CP(c,[-.3,-.52,-1.0,-.38,-.3,-.36],a);for(const x of[-.22,.2])CL(c,[x,-.4,x+s,0],.1,shade(a,-.2));CE(c,0,-.5,.36,.2,a);CE(c,0,-.42,.3,.08,b);for(const x of[-.26,.24])CL(c,[x,-.4,x-s,0],.1,a);
 CQ(c,[.28,-.6,.5,-1.0,.52,-1.38],.09,a);CE(c,.58,-1.4,.1,.06,a);CEYE(c,.6,-1.42,.018)}};
const QP={def:{bl:.7,bh:.32,by:-.45,hr:.12,tl:.25,lw:.07},
 otter:{bl:.8,bh:.17,by:-.16,hr:.09,tl:.38,tw:.07,lw:.05,ear:.02,bel:1},mdeer:{bl:.55,bh:.24,by:-.36,hr:.08,tl:0,lw:.03,sn:.06,bel:1},
 pango:{bl:.58,bh:.26,by:-.2,hr:.07,tl:.42,tw:.1,lw:.05,ear:.01,sn:.08},bear:{bl:.7,bh:.4,by:-.4,hr:.14,tl:.05,lw:.11,ear:.05,sn:.07},
 tapir:{bl:.75,bh:.38,by:-.42,hr:.13,tl:.04,lw:.1,ear:.05,sn:.08},cat:{bl:.72,bh:.26,by:-.36,hr:.11,tl:.5,tw:.05,tu:1,lw:.07,ear:.06,bel:1,mz:1},
 squir:{bl:.45,bh:.22,by:-.2,hr:.09,tl:.4,tb:.12,lw:.05,ear:.06},civet:{bl:.75,bh:.22,by:-.24,hr:.08,tl:.55,tw:.05,lw:.05,ear:.05},
 pig:{bl:.7,bh:.34,by:-.3,hr:.12,tl:.08,tw:.02,lw:.07,ear:.06,sn:.06},shrew:{bl:.45,bh:.18,by:-.14,hr:.07,tl:.4,tw:.03,lw:.03,sn:.1},
 eleph:{bl:.7,bh:.5,by:-.6,hr:.2,tl:.2,tw:.02,lw:.13},tanuki:{bl:.55,bh:.3,by:-.26,hr:.1,tl:.25,tb:.08,lw:.05,ear:.05},
 deer:{bl:.65,bh:.28,by:-.55,hr:.09,tl:.06,lw:.05,nk:.2,nw:.09,ear:.07,bel:1,sn:.07},rpanda:{bl:.55,bh:.26,by:-.24,hr:.1,tl:.45,tb:.09,lw:.06,ear:.06,ec:'b'},
 capy:{bl:.7,bh:.38,by:-.3,hr:.14,tl:0,lw:.08,sn:.1},jerboa:{},fennec:{bl:.5,bh:.22,by:-.22,hr:.09,tl:.35,tb:.08,lw:.04,ear:.18,mz:1,bel:1},
 camel:{bl:.8,bh:.35,by:-.75,hr:.09,tl:.15,tw:.02,lw:.06,nk:.32,nw:.1,ear:.03,sn:.08},oryx:{bl:.7,bh:.3,by:-.55,hr:.09,tl:.12,tw:.03,lw:.05,nk:.15,nw:.09,bel:1},
 serow:{bl:.6,bh:.32,by:-.45,hr:.1,tl:.06,lw:.07,nk:.12,nw:.1},lem:{bl:.4,bh:.25,by:-.14,hr:.09,tl:.02,lw:.04,ear:.01},
 hare:{bl:.5,bh:.28,by:-.24,hr:.09,tl:.05,lw:.06,ear:.16},fox:{bl:.6,bh:.24,by:-.3,hr:.09,tl:.45,tb:.1,lw:.05,ear:.08,mz:1},
 wolv:{bl:.6,bh:.3,by:-.26,hr:.1,tl:.22,tb:.07,lw:.08,ear:.04},musk:{bl:.7,bh:.4,by:-.46,hr:.14,tl:.04,lw:.09,ear:.02},
 rein:{bl:.7,bh:.3,by:-.52,hr:.1,tl:.06,lw:.06,nk:.15,nw:.1,bel:1},wolf:{bl:.72,bh:.26,by:-.4,hr:.1,tl:.42,tb:.08,lw:.06,ear:.08,mz:1,bel:1},
 lyst:{bl:.6,bh:.3,by:-.25,hr:.12,tl:.08,tw:.04,lw:.09,ear:.01,sn:.06},rhino:{bl:.8,bh:.45,by:-.42,hr:.15,tl:.06,tw:.02,lw:.12,sn:.08}};
QP.cat.tc='a';QP.rpanda.tc='a';QP.squir.tc='a';
Object.assign(QP,{poss:{bl:.55,bh:.26,by:-.22,hr:.1,tl:.46,tb:.085,tc:'b',lw:.05,ear:.06,sn:.15},trat:{bl:.45,bh:.2,by:-.26,hr:.08,tl:.48,tw:.026,lw:.035,sn:.1,ear:.07},bandi:{bl:.5,bh:.22,by:-.2,hr:.08,tl:.12,tw:.07,lw:.04,sn:.16,ear:.07}});
/* draws a visitor at unit size into c (feet at 0,0) */
function critter(c,v,fr){const f=CA[v.a]||CA.quad;try{critterFx(c,v,fr,f)}catch(e){CE(c,0,-.3,.3,.3,v.c[0])}}

