/*§§ =========================================================================
   36. Art: Gardens 15 to 20 plants, second version    (src/js/36-art-gardens15-20-v2.js)
   RK = shared builders; R15..R20 = redrawn plants of Gardens 15 to 20
   (with kick/bump animation hooks and projectiles); RART/RPROJ list
   them, and the registration lines after them override the earlier DRAW
   entries for the same keys. Also registers other late DRAW/AMETA
   entries.
   ========================================================================= §§*/
const RK=(()=>{
const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+11.3)*43758.5453;return v-Math.floor(v)};
const L=(P,x,y,len,wid,ang,col,br)=>P.push({k:'leaf',x,y,len,wid,ang,col,on:br});
/* the game's stem piece takes 2 or 3 points only, so longer polylines are split into smooth quadratic segments */
const S=(P,pts,w,col,ex)=>{const n=pts.length,mk=q=>P.push(Object.assign({k:'stem',pts:q,w,col},ex||{}));if(n<=3)return mk(pts);const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
 mk([pts[0],pts[1],m(pts[1],pts[2])]);for(let i=1;i<n-2;i++)mk([m(pts[i],pts[i+1]),pts[i+1],i===n-3?pts[n-1]:m(pts[i+1],pts[i+2])])};
const Bb=(P,x,y,rx,ry,col,br)=>P.push({k:'blob',x,y,rx,ry,col,on:br});
const Fl=(P,x,y,r,col,c2,br)=>P.push({k:'flower',x,y,r,col,c2,on:br});
const sw=(t,f=1.5,a=.05)=>Math.sin(t*f)*a;
const roots=(P,t,w,sp,col,len=6)=>{const k=Math.sin(t*8)*(w?3:0);for(const [x0,x1] of[[-1,-sp+k],[0,k*.3],[1,sp-k]])S(P,[[x0,-len],[x1,0]],2.4,col,{keep:1})};
/* strike curve: 0 at rest, snaps to 1 on strike and eases back (a goes 1->0 in about .33 s) */
const kick=a=>a>0?Math.min(1,a)*Math.min(1,a):0;
/* soft pulse that swells then fades: 0..1..0 */
const bump=a=>a>0?Math.sin(Math.min(1,a)*PI):0;
/* scatter n small leaves inside an ellipse (foliage pads made of many small pieces) */
const scatter=(P,cx,cy,rx,ry,n,len,wid,cols,seed,br,ang0,angs)=>{for(let i=0;i<n;i++){const u=H(seed+i*1.7),v=H(seed+i*3.1+.5),r=Math.sqrt(u),th=v*TAU;L(P,cx+Math.cos(th)*rx*r,cy+Math.sin(th)*ry*r,len*(.8+H(seed+i)*.5),wid,(ang0==null?th:ang0)+(H(seed+i*2.3)-.5)*(angs||2.4),cols[i%cols.length],br==null?null:br+(i%3))}};
/* fan of leaves from a point */
const fan=(P,x,y,n,len,wid,a0,a1,cols,br)=>{for(let i=0;i<n;i++){const f=n>1?i/(n-1):.5;L(P,x,y,len*(.85+H(i*2.1+x)*.3),wid,a0+(a1-a0)*f,cols[i%cols.length],br)}};
/* domed foliage pad: dark back, lighter dome, many small leaves on the sunlit half */
const pad=(P,x,y,rx,ry,dark,mid,cols,seed,br,n=26,len=7,wid=2.4)=>{Bb(P,x,y+ry*.1,rx,ry*1.15,dark,br);Bb(P,x-rx*.12,y-ry*.25,rx*.82,ry*.95,mid,br);Bb(P,x+rx*.25,y-ry*.35,rx*.55,ry*.65,cols[0],br);
 for(let i=0;i<n;i++){const u=H(seed+i*1.7),v=H(seed+i*3.1+.5),th=-PI*(.05+.9*v),r=Math.sqrt(u);L(P,x+Math.cos(th)*rx*r*.95,y+Math.sin(th)*ry*r*1.05,len*(.8+H(seed+i)*.5),wid,th+(H(seed+i*2.3)-.5)*2.2,cols[i%cols.length],br==null?null:br)}};
/* a 5-petal flower ball made of n small flowers on a sphere */
const ball=(P,x,y,R,n,r,cols,c2,br,seed=1)=>{for(let i=0;i<n;i++){const u=H(seed+i*1.3),v=H(seed+i*2.9+.2),rr=Math.sqrt(u)*R,th=v*TAU;Fl(P,x+Math.cos(th)*rr,y+Math.sin(th)*rr*.92,r,cols[i%cols.length],c2,br)}};
/* curly peeling bark flakes along a trunk segment */
const peel=(P,x0,y0,x1,y1,n,len,cols,seed,wid=2.4)=>{for(let i=0;i<n;i++){const f=(i+H(seed+i))/n,x=x0+(x1-x0)*f,y=y0+(y1-y0)*f,sd=i%2?1:-1;L(P,x,y,len*(.7+H(seed+i*1.9)*.6),wid,(sd>0?-.25:PI+.25)+(H(seed+i)-.5)*.6,cols[i%cols.length],null)}};
const bark=(P,x0,y0,y1,step,col,w=1.2,dx=4)=>{for(let y=y0;y>y1;y-=step)S(P,[[x0,y],[x0+dx,y-step*.6]],w,col,{keep:1})};
/* post-process: hit shiver, death wilt, and heal/aura pulse sparkle. hb = sprite height */
const fin=(P,o,t,hb)=>{if(!o)return P;const h=o.hit||0,k=o.die||0;if(!h&&!k)return P;
 const f=(x,y)=>{const u=Math.max(0,Math.min(1.3,-y/hb));let X=x,Y=y;if(h){X+=Math.sin(t*70+y*.2)*4.2*h*u+(-4.5*h*u)}
  if(k){X+=k*k*26*u*u+k*5*u;Y=y*(1-.5*k*u*u)+k*k*4*u}return[X,Y]};
 for(const p of P){if(p.pts){p.pts=p.pts.map(q=>f(q[0],q[1]))}else if(p.x!=null){const q=f(p.x,p.y);p.x=q[0];p.y=q[1];if(k&&p.ang!=null)p.ang+=k*.9*(Math.cos(p.ang)>=0?1:-1)}}
 return P};
return {PI,TAU,H,L,S,Bb,Fl,sw,roots,kick,bump,scatter,pad,fan,ball,peel,bark,fin}})();

/* Garden 15 High Alpine: Rare + Epic plants (game-ready). Needs kit.js (RK). */
const R15=(()=>{const {PI,TAU,H,L,S,Bb,Fl,sw,roots,kick,bump,scatter,pad,fan,ball,peel,bark,fin}=RK;
const PL={
/* Edelweiss: flat woolly-white star of long bracts round a cluster of yellow florets, felted grey leaves up the stems */
edelweiss(t,w,a,o){const P=[],s=sw(t,1.3,.05),k=kick(a),f=bump(a);roots(P,t,w,10,'#6a6a5a',3);
 for(let i=0;i<8;i++)L(P,0,-3,13+H(i)*5,3.4,-PI/2+(i-3.5)*.4,i%2?'#aab6a2':'#bcc6b2',null);
 [[-12,34,0],[1,48,1],[12,38,2],[-4,26,3]].forEach(([x,h,b],j)=>{const tx=x+s*(5+j),ty=-h;S(P,[[x*.5,-4],[x*.8+s*2,-h*.5],[tx,ty]],1.7,'#9fae98',{br:b});
  for(let q=1;q<4;q++){const y=-h*q/4.2;L(P,x*.5+(tx-x*.5)*q/4,y,7,2.2,-PI/2-1.1,'#b8c3ae',b);L(P,x*.5+(tx-x*.5)*q/4,y,7,2.2,-PI/2+1.1,'#aab6a2',b)}
  const R=11+k*4;for(let n=0;n<10;n++){const an=n/10*TAU+j*.3+s*.4;L(P,tx,ty,R+H(n+j)*3,3.2,an,n%2?'#f7f7ef':'#eceee4',b)}
  for(let n=0;n<6;n++){const an=n/6*TAU+.4;L(P,tx,ty,7.5+k*2,2.8,an,'#dfe6d4',b)}
  for(let n=0;n<4;n++)Bb(P,tx+Math.cos(n*1.7)*2,ty+Math.sin(n*1.7)*1.8,2,2,n%2?'#d8c85a':'#ece6a8',b);
  });
 if(f>0)for(let n=0;n<7;n++){const an=n/7*TAU+t,r=14+(1-a)*24;Bb(P,1+Math.cos(an)*r,-48+Math.sin(an)*r*.8,2.2*f+.6,2.2*f+.6,'#fbfbf4',null)}
 return fin(P,o,t,59)},
/* Gentian (Gentiana clusii): rosette of broad leaves, one huge upright deep-blue trumpet with pale striped throat and five flared lobes */
gentian(t,w,a,o){const P=[],s=sw(t,1.2,.04),k=kick(a),f=bump(a);roots(P,t,w,10,'#5a5040',3);
 for(let i=0;i<8;i++){const an=-PI/2+(i-3.5)*.44;L(P,0,-3,19,6,an,i%2?'#3f8a48':'#2f7a3a',null)}
 const lean=s*5+k*7,tx=lean,ty=-26;S(P,[[0,-6],[tx*.5,-15],[tx,ty]],3,'#3f8a48',{br:1});
 S(P,[[tx,ty+4],[tx,ty-6]],5,'#1c3a9c',{br:1});
 for(const d of[-1,1])L(P,tx,ty-1,34,8.4,-PI/2+d*.3,d>0?'#2447b8':'#1c3a9c',1);
 L(P,tx,ty-1,32,8,-PI/2,'#3358d0',1);
 for(const d of[-1,1])L(P,tx+d*1.2,ty-3,24,2,-PI/2+d*.12,'#e6eef8',1);
 Bb(P,tx,ty-33,10.5,3.6,'#0e1a60',1);
 for(let j=0;j<5;j++){const d=(j-2)*.7;L(P,tx+Math.sin(d)*8,ty-33,15,6.6,-PI/2+d*1.5,j%2?'#2f55cc':'#2447b8',1)}
 for(let j=0;j<7;j++)Bb(P,tx+(H(j)-.5)*13,ty-12-H(j*2)*15,.9,.9,'#e4ecf8',1);
 if(f>0)for(let n=0;n<6;n++){const r=(1-a)*22+n*2;Bb(P,tx+8+r*.9,ty-36-n*1.5+Math.sin(n*2)*3,2.6*f+.4,2.2*f+.4,n%2?'#8a5ad0':'#4a9a70',null)}
 return fin(P,o,t,65)},
/* Purple saxifrage: a tight cushion of tiny silver-lime rosettes sitting on a rock, covered in sessile magenta flowers */
saxifrage(t,w,a,o){const P=[],s=sw(t,1.2,.03),k=kick(a),f=bump(a);roots(P,t,w,12,'#5a5848',3);
 Bb(P,-2,-4,38,9,'#8b887f',null);Bb(P,6,-6,28,7,'#a29f94',null);Bb(P,-18,-8,12,6,'#77746b',null);
 Bb(P,0,-10,31,10,'#4f7352',null);Bb(P,-2,-14,25,9,'#5f8660',null);Bb(P,3,-17,16,6,'#6f9770',null);
 for(let i=0;i<44;i++){const u=H(i*1.3),v=H(i*2.1+.3),x=(u-.5)*60*(1-v*.35),y=-8-v*13*(1-Math.abs(u-.5)*1.1);const spk=k*(5+H(i)*4);
  L(P,x,y,5+H(i*3)*2+spk,1.6,-PI/2+(H(i*5)-.5)*1.9,i%3?'#8bb08a':'#b4cfa8',null)}
 for(let i=0;i<20;i++){const u=H(i*4.1+.2),v=H(i*1.7+.9),x=(u-.5)*50*(1-v*.3),y=-12-v*12*(1-Math.abs(u-.5)),tr=Math.sin(t*3+i)*.4*k;Fl(P,x+tr,y,3+H(i)*.8,i%3?'#b8349e':i%2?'#cf4cb6':'#9a2a8a','#f4d870',null)}
 return fin(P,o,t,55)},
/* Snow lotus (Saussurea): a woolly pagoda of translucent white bracts hiding a violet head, grey-green leaves round the foot */
snowlotus(t,w,a,o){const P=[],s=sw(t,1,.03),k=kick(a),f=bump(a);roots(P,t,w,10,'#5a5648',3);
 for(let i=0;i<9;i++)L(P,0,-3,22,5.6,-PI+.25+i*.4,i%2?'#9ab096':'#86a082',null);
 S(P,[[0,-4],[s*3,-34]],3.4,'#8aa08a',{br:1});
 for(let r=0;r<4;r++)for(let n=0;n<8;n++){const sp=.5+.06*r,an=-PI/2+(n-3.5)*sp,len=34-r*7+k*3;L(P,s*3,-24+r*5,len,9.5-r*1.6,an,['#e4ecee','#f1f6f6','#fbfdfd','#ffffff'][r],1);
   if(r===0)Bb(P,s*3+Math.cos(an)*len*.94,-24+r*5+Math.sin(an)*len*.94,1.1,1.1,'#f4f8f8',1)}
 Bb(P,s*3,-44,6.4,7.4,'#8a5ab8',1);Bb(P,s*3,-46,3.6,4,'#b890dc',1);
 for(let n=0;n<5;n++)Bb(P,s*3+Math.cos(n*1.3+t)*18,-30+Math.sin(n*1.3+t*.8)*10-f*14*n/5,1.4+f,1.4+f,'#ffffff',null);
 if(f>0)for(let n=0;n<8;n++){const ph=(n/8+(1-a)*.6)%1,an=n/8*TAU;Bb(P,Math.cos(an)*(10+ph*26),-30+Math.sin(an)*(6+ph*14)-ph*16,1.8*f+.4,1.8*f+.4,'#d8f4de',null)}
 return fin(P,o,t,56)},
/* Vegetable sheep (Raoulia eximia): a rock-hard mound of silver-grey woolly rosettes, bumpy like a sleeping sheep */
vegsheep(t,w,a,o){const P=[],s=sw(t,.8,.015),k=kick(a),f=bump(a);roots(P,t,w,14,'#5a5a4a',3);
 const sq=1+.07*k,sy=1-.08*k;Bb(P,0,-9,42*sq,13,'#7d8a74',null);
 const lumps=[[-30,-12,13],[-14,-20,15],[3,-26,17],[20,-22,15],[33,-13,12],[-22,-26,11],[12,-35,11],[-6,-34,12],[26,-30,9],[-34,-22,8],[0,-16,15],[16,-14,13],[-16,-12,13]];
 lumps.forEach(([x,y,r],i)=>{Bb(P,x*sq,y*sy,r,r*.86*sy,['#aeb9a4','#c2cab6','#9aa68f','#cdd4c2'][i%4],null);Bb(P,(x-r*.2)*sq,(y-r*.3)*sy,r*.55,r*.4*sy,'#dce2d2',null)});
 for(let i=0;i<54;i++){const u=H(i*1.9),v=H(i*3.3+.4),x=(u-.5)*70,y=-8-v*(24-Math.abs(x)*.28);L(P,x*sq,y*sy,3.2+H(i)*1.6,1.2,-PI/2+(H(i*2)-.5)*2.6,i%2?'#f0f2e8':'#8f9c86',null)}
 for(const [x,y] of[[-24,-16],[10,-33],[27,-20]])Fl(P,x,y,2.2,'#fbf8e0','#d8c85a',null);
 if(f>0)for(let n=0;n<6;n++){const r=(1-a)*20+8;Bb(P,Math.cos(n*1.1)*(34+r*.4),-22+Math.sin(n*1.1)*r*.5-n*2,2.6*f+.4,2.2*f+.4,'#f4f6ee',null)}
 return fin(P,o,t,42)},
/* Drumstick primula (P. denticulata): a ball of lilac flowers on a stout stem over a rosette of crinkled, mealy leaves */
primula(t,w,a,o){const P=[],s=sw(t,1.3,.05),k=kick(a),f=bump(a);roots(P,t,w,10,'#5a5648',3);
 for(let i=0;i<9;i++){const an=-PI/2+(i-4)*.37;L(P,0,-3,23,7.4,an,i%3?'#4a9640':'#3a8434',null);L(P,0,-3,18,1.2,an,'#cfe0b0',null)}
 const bx=s*5-k*3,by=-56;S(P,[[0,-6],[s*2,-30],[bx,by+9]],3.4,'#7aa860',{br:1});
 Bb(P,bx,by,14,13,'#9650b4',1);ball(P,bx,by,12.5,44,3.7,['#a65cc8','#bf7ad8','#b068d0','#cf94e0'],'#f3dc5a',1,3);
 if(f>0)for(let n=0;n<5;n++){const r=(1-a)*30+n*3;Fl(P,bx+10+r,by-4+Math.sin(n*2.2)*5,2.6*f+.5,'#bf7ad8','#f3dc5a',null)}
 return fin(P,o,t,66)},
/* Himalayan juniper: gnarled dwarf conifer, layered pads of dark scale-leaves, blue-black berries, strings of prayer flags */
himjuniper(t,w,a,o){const P=[],s=sw(t,.9,.025),k=kick(a),f=bump(a);
 for(const [x0,x1] of[[-1,-12],[0,0],[1,14]])S(P,[[x0*3,-4],[x1,0]],5,'#5e4430',{keep:1});
 S(P,[[-3,-2],[-12,-20],[2,-40],[-4,-58],[-10,-72]],11,'#7a5a42',{br:0});S(P,[[6,-4],[18,-16],[32,-30],[46,-40]],7,'#6e5038',{br:1});S(P,[[-4,-44],[-22,-52],[-36,-60]],5,'#6e5038',{br:2});
 S(P,[[-6,-6],[-5,-50]],2,'#94725a',{keep:1});bark(P,-9,-4,-62,6,'#4a3624',1.2,5);
 const pads=[[-6,-80,34,13,0],[38,-52,26,10,1],[-34,-62,24,10,2],[14,-96,22,9,0],[50,-38,17,7,1],[-12,-64,20,8,2]];
 pads.forEach(([x,y,rx,ry,b],i)=>{const dx=s*(y/-4);pad(P,x+dx,y,rx,ry*1.5,'#1c4434','#2a5c44',['#3f7d58','#4a8c64','#2f6a4a','#38706a'],i*7.3,b,30,7.5,2.2);
  for(let n=0;n<4;n++)Bb(P,x+dx+(H(i*5+n)-.5)*rx*1.4,y+(H(i*3+n)-.5)*ry,1.9,1.9,'#2a3a5a',b)});
 const a0=[-40+s*10,-68],a1=[52+s*10,-46];for(let n=0;n<5;n++){const f2=(n+.5)/5,x=a0[0]+(a1[0]-a0[0])*f2,y=a0[1]+(a1[1]-a0[1])*f2+Math.sin(f2*PI)*10,fl=Math.sin(t*5+n*1.4)*2+k*Math.sin(t*30+n)*3;
  S(P,[[x,y],[x+fl,y+9]],6,['#2f5fc0','#f4f0e6','#c9382c','#3a9a50','#f0c030'][n],{keep:1})}
 S(P,[[a0[0],a0[1]],[s*10,a0[1]+10],[a1[0],a1[1]]],1.5,'#4a3a2c',{keep:1});
 if(f>0)for(let n=0;n<6;n++){const ph=(n/6+(1-a))%1;Bb(P,-30+n*18,-66-ph*30,1.8*f+.4,1.8*f+.4,'#f4e090',null)}
 return fin(P,o,t,101)},
/* Himalayan birch: tall white peeling-paper trunk with dark lenticels, airy crown of toothed leaves, hanging catkins */
himbirch(t,w,a,o){const P=[],s=sw(t,.9,.03),k=kick(a),f=bump(a);
 S(P,[[-7,0],[-3,-6]],4,'#6a5a48',{keep:1});S(P,[[7,0],[3,-6]],4,'#6a5a48',{keep:1});
 const tx=s*22+k*4;S(P,[[0,-2],[-3,-40],[2,-82],[tx*.4,-118],[tx,-142]],9,'#efe8d8',{br:0});S(P,[[-2,-2],[-5,-40],[0,-80]],2.2,'#fffdf4',{keep:1});
 for(let i=0;i<16;i++){const y=-8-i*8,x=-3+(y<-40?Math.sin(y*.05)*3:0)+(H(i)-.5)*2;S(P,[[x-3.5,y],[x+3.5,y-.8]],1.5,'#5a4c3a',{keep:1})}
 peel(P,-2,-12,tx*.3,-110,16,10,['#faf2e0','#e8d6b8','#f4ead4','#c8a880'],4.1,2.4);
 S(P,[[tx*.4,-100],[-18+tx*.4,-124],[-30+tx*.6,-146]],4,'#cdb89a',{br:1});S(P,[[tx*.4,-104],[22+tx*.5,-126],[36+tx*.7,-150]],4,'#cdb89a',{br:2});S(P,[[tx*.6,-124],[tx+4,-160]],3,'#cdb89a',{br:3});
 const cx=tx*.9,cy=-142;scatter(P,cx,cy,52,40,92,10,5.4,['#a8c850','#8fb83f','#c7d85a','#7aa636','#d6d860'],3.3,4,null,5);
 for(let n=0;n<5;n++){const x=cx-34+n*17+s*3,y=cy+14+H(n)*14;S(P,[[x,y],[x+Math.sin(t*2+n)*2,y+13]],2.6,'#c8b070',{br:5})}
 if(f>0)for(let n=0;n<9;n++){const ph=(n/9+(1-a)*.8)%1;L(P,cx+(n-4)*10+ph*30,cy+8+ph*24,7,3.2,ph*5+n,n%2?'#c7d85a':'#fff7d8',null)}
 return fin(P,o,t,177)},
/* Polylepis tarapacana: twisted trunk of peeling red paper bark, wind-pruned dense dark-green crown */
polylepis(t,w,a,o){const P=[],s=sw(t,.9,.02),k=kick(a),f=bump(a);
 for(const [x0,x1] of[[-1,-16],[0,-4],[1,16]])S(P,[[x0*4,-4],[x1,0]],6,'#7a4a34',{keep:1});
 const q=s*14;S(P,[[-12,0],[-14,-12],[2,-34],[-14,-62],[-14,-86],[-6,-110]],12,'#a25a3a',{br:0});S(P,[[12,0],[14,-12],[-2,-36],[16,-64],[16,-88],[8,-108]],10,'#b8704a',{br:0});
 for(let i=0;i<9;i++){const y=-10-i*11,x=Math.sin(y*.06+i)*14;S(P,[[x-8,y],[x+9,y-5]],1.3,'#7a4028',{keep:1})}
 peel(P,0,-10,0,-110,20,12,['#d7926a','#e8b88a','#8a4a30','#f0cfa2'],2.2,2.8);
 S(P,[[-8,-104],[-34,-122],[-56,-124]],7,'#8a4a30',{br:1});S(P,[[10,-102],[38,-124],[62,-118]],7,'#8a4a30',{br:2});S(P,[[-2,-112],[-6,-136],[10,-148]],6,'#8a4a30',{br:3});
 [[-50,-128,26,15,1],[58,-122,26,14,2],[4,-150,34,17,3],[-22,-120,24,13,3],[34,-134,24,13,3]].forEach(([x,y,rx,ry,b],i)=>{const dx=q*(-y/150);pad(P,x+dx,y,rx,ry*1.35,'#34503f','#46664f',['#5f7a58','#6f8a66','#7d9a74','#587450'],i*5.1,b,26,6.5,2.4);
  for(let n=0;n<3;n++)Bb(P,x+dx+(H(i+n)-.5)*rx,y-ry*.4,1.5,1.5,'#d85a38',b)});
 if(f>0)for(let n=0;n<7;n++){const ph=(n/7+(1-a))%1;L(P,-10+n*5,-60+ph*40,8,3,ph*4+n,n%2?'#d7926a':'#f0cfa2',null)}
 return fin(P,o,t,161)}
};
/* projectile art for the ranged ones: draw at (x,y) pixel, scale sc, f = flight 0..1 */
const PROJ={
 gentian(c,x,y,sc,f){c.save();c.translate(x,y);c.scale(sc,sc);c.rotate(f*8);c.beginPath();c.arc(0,0,6,0,TAU);c.fillStyle='rgba(138,90,208,.35)';c.fill();c.beginPath();c.ellipse(0,0,3.4,4.4,0,0,TAU);c.fillStyle='#2447b8';c.fill();c.beginPath();c.arc(1,-1,1.4,0,TAU);c.fillStyle='#a8e8b8';c.fill();c.restore()},
 primula(c,x,y,sc,f){c.save();c.translate(x,y);c.scale(sc,sc);for(let i=0;i<3;i++){const an=f*14+i*2.1;c.save();c.translate(Math.cos(an)*3.6,Math.sin(an)*2.6);c.rotate(an);c.beginPath();c.ellipse(0,0,3.2,2,0,0,TAU);c.fillStyle=i%2?'#bf7ad8':'#a65cc8';c.fill();c.restore()}c.beginPath();c.arc(0,0,1.3,0,TAU);c.fillStyle='#f3dc5a';c.fill();c.restore()},
 himbirch(c,x,y,sc,f){c.save();c.translate(x,y);c.scale(sc,sc);c.rotate(f*18);c.beginPath();c.moveTo(-6,-3);c.bezierCurveTo(-2,-6,5,-5,6,-1);c.bezierCurveTo(4,3,-2,4,-6,2);c.closePath();c.fillStyle='#faf2e0';c.fill();c.strokeStyle='#c8a880';c.lineWidth=1.2;c.stroke();c.beginPath();c.moveTo(-5,0);c.bezierCurveTo(-1,-3,2,-2,3,0);c.strokeStyle='#8a6a48';c.lineWidth=.9;c.stroke();c.restore()}
};
return {PL,PROJ}})();

/* Garden 16 Mediterranean and Fynbos: Rare + Epic plants (game-ready). Needs kit.js (RK). */
const R16=(()=>{const {PI,TAU,H,L,S,Bb,Fl,sw,roots,kick,bump,scatter,pad,fan,ball,peel,bark,fin}=RK;
const PL={
/* Lavender: silver-grey mound of narrow leaves, slender stems each ending in a whorled spike of violet buds */
lavender(t,w,a,o){const P=[],s=sw(t,1.3,.05),k=kick(a),f=bump(a);roots(P,t,w,12,'#5a5848',3);
 for(let i=0;i<16;i++)L(P,(i-7.5)*1.6,-3,22+H(i)*8,2.2,-PI/2+(i-7.5)*.11,i%2?'#9fb59a':'#8aa585',null);
 for(let j=0;j<9;j++){const x=(j-4)*5.4,h=34+H(j+2)*14,sx=x+s*(8+j%3)+k*(j-4)*.8,br=j%5;S(P,[[x*.5,-6],[x+s*4,-h*.55],[sx,-h]],1.4,'#8aa070',{br});
  for(let n=0;n<7;n++){const y=-h-n*3.6+4,xx=sx+(sx-x)*n*.02;Bb(P,xx-1.6,y,2.6,2.2,n%2?'#8a5ac8':'#7a48b8',br);Bb(P,xx+1.8,y-1.2,2.6,2.2,n%2?'#a078dc':'#9068cc',br)}
  Bb(P,sx,-h-27,2,2.6,'#8a5ac8',br)}
 if(f>0){for(let n=0;n<8;n++){const ph=(n/8+(1-a)*.7)%1,an=n/8*TAU+t;Bb(P,Math.cos(an)*(12+ph*22),-34+Math.sin(an)*10-ph*20,1.7*f+.4,1.7*f+.4,'#b898e8',null)}
  const bx=Math.cos(t*9)*24,by=-52+Math.sin(t*12)*5;Bb(P,bx,by,2.2,1.8,'#2a2a2a',null);Bb(P,bx+.8,by,1.1,1.8,'#f0c020',null);Bb(P,bx-1.8,by-2.2,2,1,'#e8f0f8',null)}
 return fin(P,o,t,67)},
/* Rosemary: upright woody bush, narrow dark needle-leaves pale beneath, small pale-blue flowers at the leaf joints */
rosemary(t,w,a,o){const P=[],s=sw(t,1.1,.04),k=kick(a),f=bump(a);roots(P,t,w,12,'#5a4a38',3);
 for(let j=0;j<7;j++){const x=(j-3)*5.2,h=40+H(j+1)*22,tx=x+s*10*(h/60)+(j-3)*1.4;S(P,[[x*.4,-4],[x+s*5,-h*.55],[tx,-h]],2,'#6e5a42',{br:j%4});
  for(let n=1;n<9;n++){const f2=n/9,bx=x*.4+(tx-x*.4)*f2+s*2*f2,by=-4-(h-4)*f2,len=11-n*.5;L(P,bx,by,len,1.9,-PI/2-1.05,'#2f6a3a',j%4);L(P,bx,by,len,1.9,-PI/2+1.05,'#3a7a44',j%4);L(P,bx,by+1,len*.6,1.2,-PI/2-1.1,'#b8c8b0',j%4);
   if(n>3&&H(j*9+n)<.5)Fl(P,bx+(n%2?-3:3),by-1,2.6+k*1.1,n%2?'#8cb4e8':'#a4c4f0','#f4f4ff',j%4)}}
 if(f>0)for(let n=0;n<6;n++){const ph=(n/6+(1-a)*.8)%1;Bb(P,(n-2.5)*10,-60-ph*16,1.8*f+.4,1.8*f+.4,'#b0d0f8',null)}
 return fin(P,o,t,68)},
/* Rock rose (Cistus creticus): rounded shrub of wrinkled grey-green leaves, big crinkled pink flowers with gold stamens, sticky amber resin */
cistus(t,w,a,o){const P=[],s=sw(t,1.2,.04),k=kick(a),f=bump(a);roots(P,t,w,12,'#5a4a38',3);
 [[-14,38],[0,50],[14,40],[-6,28],[8,30]].forEach(([x,h],j)=>S(P,[[x*.4,-3],[x+s*4,-h*.6],[x+s*8,-h]],2.4,'#6e5a44',{br:j}));
 for(let i=0;i<34;i++){const u=H(i*1.7),v=H(i*2.9+.3),x=(u-.5)*52,y=-8-v*36*(1-Math.abs(u-.5)*.9);L(P,x+s*y*-.1,y,10,5.6,-PI/2+(H(i*5)-.5)*2.6,i%3?'#7e9a72':'#9ab088',null)}
 [[-15,-36,5],[3,-52,5.6],[16,-40,5],[-5,-30,4.4]].forEach(([x,y,r],j)=>{const fx=x+s*6+k*2;Fl(P,fx,y,r+k*1.4,j%2?'#f0a0c8':'#f4b4d4','#f0c020',j);Bb(P,fx,y,r*.3,r*.3,'#f6d440',j);for(let n=0;n<5;n++)Bb(P,fx+Math.cos(n*1.3+j)*r*.8,y+Math.sin(n*1.3+j)*r*.8,.8,.8,'#c01868',j)});
 for(let n=0;n<8;n++)Bb(P,(H(n)-.5)*46,-12-H(n*3)*30,1.6,2.2,'#e0a030',null);
 if(f>0)for(let n=0;n<5;n++){const ph=(n/5+(1-a)*.6)%1;Bb(P,8+ph*28,-40+Math.sin(n*2)*6,2.6*f+.5,2*f+.4,'#e8a830',null)}
 return fin(P,o,t,69)},
/* Restio (Elegia capensis): tall jointed rush with whorls of hair-fine branchlets at each node, tufted feathery head */
restio(t,w,a,o){const P=[],s=sw(t,1.1,.045),k=kick(a),f=bump(a);roots(P,t,w,14,'#5a5238',3);
 for(let j=0;j<9;j++){const x=(j-4)*6,h=64+H(j+4)*34,tx=x*1.4+s*h*.22+k*(j-4)*.7;S(P,[[x*.5,-3],[x+s*h*.1,-h*.5],[tx,-h]],2.2,j%2?'#a8a060':'#98904e',{br:j%5});
  for(let n=1;n<6;n++){const f2=n/6.4,bx=x*.5+(tx-x*.5)*f2,by=-3-(h-3)*f2,len=17-n*1.6;for(let q=0;q<5;q++)L(P,bx,by,len,.9,-PI/2+(q-2)*.62+s*.4,'#8a9648',j%5);Bb(P,bx,by,2.4,1.1,'#7a6a40',j%5)}
  for(let q=0;q<9;q++)L(P,tx,-h,13+H(q+j)*4,1,-PI/2+(q-4)*.34+s*.5,'#8c9a4c',j%5);
  if(j%3===0){Bb(P,tx,-h-1,2.6,5,'#7a4a2a',j%5);Bb(P,tx+1,-h-4,1.8,3,'#9a6a40',j%5)}}
 if(f>0)for(let n=0;n<8;n++){const ph=(n/8+(1-a)*.6)%1;Bb(P,(n-3.5)*8,-70-ph*12,1.4*f+.4,1.4*f+.4,'#c8d070',null)}
 return fin(P,o,t,96)},
/* Cape pelargonium: soft hooded rounded leaves, umbels of magenta flowers with dark-veined upper petals */
pelargonium(t,w,a,o){const P=[],s=sw(t,1.3,.05),k=kick(a),f=bump(a);roots(P,t,w,11,'#5a4a38',3);
 for(let i=0;i<8;i++)L(P,(i-3.5)*5,-4,15,10,-PI/2+(i-3.5)*.4,i%2?'#5a8a4a':'#6a9a58',null);
 [[-15,44,0],[2,54,1],[16,42,2]].forEach(([x,h,b])=>{const tx=x+s*8,ty=-h;S(P,[[x*.5,-6],[x+s*3,-h*.55],[tx,ty]],2,'#7a9a5a',{br:b});L(P,x*.6,-h*.35,12,8,-PI/2-1,'#5a8a4a',b);L(P,x*.6,-h*.35,12,8,-PI/2+1,'#6a9a58',b);
  for(let n=0;n<6;n++){const an=-PI/2+(n-2.5)*.42,fx=tx+Math.cos(an)*9,fy=ty+Math.sin(an)*7;Fl(P,fx,fy+3,3.6+k*1.2,n%2?'#d8307a':'#e84a92','#f8e0ec',b);L(P,fx,fy+3,4.5,1.6,an+PI,'#8a1048',b)}
  Fl(P,tx,ty-2,3.8+k*1.2,'#d8307a','#fce8f2',b)});
 if(f>0)for(let n=0;n<6;n++){const ph=(n/6+(1-a)*.7)%1,an=n/6*TAU;Bb(P,Math.cos(an)*(10+ph*24),-44+Math.sin(an)*8-ph*14,2*f+.4,2*f+.4,'#e8a0c8',null)}
 return fin(P,o,t,68)},
/* Erica cerinthoides (fire heath): slender needled stems topped by a dense head of long tubular red-orange hairy flowers */
erica(t,w,a,o){const P=[],s=sw(t,1.3,.05),k=kick(a),f=bump(a);roots(P,t,w,10,'#5a4a38',3);
 for(let j=0;j<6;j++){const x=(j-2.5)*5.6,h=34+H(j)*18,tx=x*1.2+s*10+k*(j-2.5)*1.2;S(P,[[x*.4,-3],[x+s*4,-h*.55],[tx,-h]],1.8,'#5a6a3a',{br:j%4});
  for(let n=1;n<9;n++){const f2=n/9,bx=x*.4+(tx-x*.4)*f2,by=-3-(h-3)*f2;L(P,bx,by,7,1,-PI/2-.9,'#4a7a38',j%4);L(P,bx,by,7,1,-PI/2+.9,'#4a7a38',j%4)}
  for(let n=0;n<10;n++){const an=-PI/2+(n-4.5)*.3,len=11+H(n+j)*4+k*3;L(P,tx,-h+2,len,3,an+(j-2.5)*.04,n%3?'#d8301e':n%2?'#f0602a':'#b81c18',j%4);Bb(P,tx+Math.cos(an)*len*.94,-h+2+Math.sin(an)*len*.94,1.2,1.2,'#f8c890',j%4)}}
 if(f>0)for(let n=0;n<5;n++){const ph=(n/5+(1-a)*.5)%1;Bb(P,(n-2)*8+ph*10,-58-ph*14,1.6*f+.4,1.6*f+.4,n%2?'#ffb040':'#ff6a2a',null)}
 return fin(P,o,t,64)},
/* Cork oak: gnarled trunk in thick fissured cork, a stripped red-orange belt low down, wide dark evergreen crown with acorns */
corkoak(t,w,a,o){const P=[],s=sw(t,.9,.025),k=kick(a),f=bump(a);
 for(const [x0,x1] of[[-1,-18],[0,-4],[1,20]])S(P,[[x0*5,-5],[x1,0]],8,'#7a5a42',{keep:1});
 S(P,[[-2,-2],[-10,-30],[2,-62],[-4,-92]],32,'#a98866',{br:0});S(P,[[-4,-36],[-3,-4]],27,'#b85a30',{keep:1});S(P,[[3,-36],[4,-6]],13,'#c8683a',{keep:1});S(P,[[-12,-36],[-12,-6]],5,'#8a3e22',{keep:1});
 for(let i=0;i<12;i++){const y=-38-i*5.5,x=Math.sin(y*.07)*5-5;S(P,[[x-12,y],[x+10,y-3]],2,'#5e4630',{keep:1});S(P,[[x-10,y-2],[x-4,y-4.5]],1.4,'#d8bea0',{keep:1})}
 for(let i=0;i<8;i++)S(P,[[-14+i*3,-34-H(i)*10],[-14+i*3+1,-62-H(i)*8]],1.5,'#6e5238',{keep:1});
 S(P,[[-6,-84],[-34,-102],[-60,-108]],12,'#8a6a4a',{br:1});S(P,[[0,-88],[34,-104],[62,-106]],12,'#8a6a4a',{br:2});S(P,[[-2,-92],[-4,-116],[8,-126]],10,'#8a6a4a',{br:3});
 [[-62,-118,34,18,1],[64,-116,34,17,2],[0,-142,44,22,3],[-30,-124,34,18,3],[34,-126,34,18,3]].forEach(([x,y,rx,ry,b],i)=>{const dx=s*(-y/6);pad(P,x+dx,y,rx,ry,'#1f4430','#2c5a3a',['#3a6e48','#477e52','#2f6642','#52885a'],i*6.1,b,30,8,3.2);
  for(let n=0;n<3;n++)Bb(P,x+dx+(H(i*7+n)-.5)*rx,y+ry*.5+H(n)*4,2.2,2.8,'#9a7a3a',b)});
 if(f>0)for(let n=0;n<5;n++){const ph=(n/5+(1-a)*.7)%1;Bb(P,-22+n*12,-110+ph*70,2.2*f+.5,2.8*f+.5,'#9a7a3a',null)}
 return fin(P,o,t,175)},
/* Carob: broad dark glossy crown of round-leaflet compound leaves, long flat leathery brown pods hanging in bunches */
carob(t,w,a,o){const P=[],s=sw(t,.9,.025),k=kick(a),f=bump(a);
 for(const [x0,x1] of[[-1,-16],[0,0],[1,16]])S(P,[[x0*4,-5],[x1,0]],7,'#6a5240',{keep:1});
 S(P,[[-2,-2],[-8,-34],[2,-70],[-2,-96]],26,'#6a5a4c',{br:0});bark(P,-9,-6,-88,7,'#443428',1.4,6);
 S(P,[[-4,-82],[-30,-102],[-52,-110]],10,'#5a4a3c',{br:1});S(P,[[2,-86],[32,-104],[56,-108]],10,'#5a4a3c',{br:2});S(P,[[0,-92],[-2,-120],[10,-132]],9,'#5a4a3c',{br:3});
 [[-52,-120,32,18,1],[56,-118,32,17,2],[2,-142,42,21,3],[-26,-126,32,17,3],[30,-128,32,17,3]].forEach(([x,y,rx,ry,b],i)=>{const dx=s*(-y/6);pad(P,x+dx,y,rx,ry,'#1c3e2a','#2a5636',['#356a42','#417a4c','#2e6040','#4a8856'],i*5.7,b,30,7,4.4);
  for(let n=0;n<3;n++){const px=x+dx-rx*.5+n*rx*.5,py=y+ry*.4,sw2=Math.sin(t*1.5+i+n)*1.6+k*(n-1)*2;const L1=26+H(n+i)*10;S(P,[[px,py],[px+sw2+5,py+L1*.5],[px+sw2*1.4-2,py+L1]],4.4,'#4a2a1c',{br:b});S(P,[[px+2,py],[px+sw2+7,py+L1*.5],[px+sw2*1.4,py+L1-2]],1.8,'#6a4030',{br:b})}});
 for(let n=0;n<4;n++)Bb(P,-30+n*20,-112,1.6,1.6,'#b8302a',null);
 if(f>0)for(let n=0;n<4;n++){const ph=(n/4+(1-a)*.6)%1;S(P,[[-24+n*16+ph*18,-110+ph*40],[-22+n*16+ph*18,-100+ph*40]],3.2*f+.8,'#4a2a1c',{keep:1})}
 return fin(P,o,t,164)},
/* Aleppo pine: pale twisting trunk, long irregular branches carrying rounded tufts of light-green needles, single hanging cones */
aleppo(t,w,a,o){const P=[],s=sw(t,1,.03),k=kick(a),f=bump(a);
 for(const [x0,x1] of[[-1,-14],[0,0],[1,14]])S(P,[[x0*3,-4],[x1,0]],5,'#7a6a58',{keep:1});
 S(P,[[-2,-2],[-10,-36],[4,-72],[-4,-104],[-2,-138]],19,'#9a8a76',{br:0});S(P,[[-4,-4],[-12,-36],[2,-70]],3,'#b8aa94',{keep:1});bark(P,-10,-8,-130,8,'#6a5a48',1.2,5);
 const br=[[-10,-78,-56,-92,-76,-86,1],[4,-92,40,-110,70,-112,2],[-2,-112,-34,-132,-50,-150,3],[2,-122,26,-142,34,-160,3],[-4,-136,-6,-160,6,-174,3]];
 br.forEach(([x0,y0,x1,y1,x2,y2,b],i)=>{S(P,[[x0,y0],[x1,y1],[x2,y2]],i<2?7:5,'#8a7a64',{br:b});const dx=s*(-y2/8);
  for(let n=0;n<5;n++){const tx=x2+dx-n*(x2-x1)*.2,ty=y2+n*(y1-y2)*.2-3;fan(P,tx,ty,14,24+k*3,1.4,-PI/2-1.3,-PI/2+1.3,['#7aa648','#8cb858','#6a9a3e'],b);Bb(P,tx,ty+2,3,2.4,'#5a7a3a',b)}
  if(i%2===0){Bb(P,x1*.6+x2*.4,y1*.6+y2*.4+8,3.2,5.4,'#8a5a38',b);Bb(P,x1*.6+x2*.4+.6,y1*.6+y2*.4+5,2.2,2.4,'#b07a50',b)}});
 if(f>0)for(let n=0;n<8;n++){const ph=(n/8+(1-a)*.7)%1,an=n/8*TAU;Bb(P,Math.cos(an)*(18+ph*36),-110+Math.sin(an)*(14+ph*10)-ph*14,1.8*f+.4,1.8*f+.4,'#f2d860',null)}
 return fin(P,o,t,158)}
};
const PROJ={
 cistus(c,x,y,sc,f){c.save();c.translate(x,y);c.scale(sc,sc);c.beginPath();c.ellipse(0,0,3.6,3,0,0,TAU);c.fillStyle='#e0a030';c.fill();c.beginPath();c.ellipse(-3.8,0,3,1.1,0,0,TAU);c.fillStyle='rgba(224,160,48,.55)';c.fill();c.beginPath();c.arc(1,-1,1,0,TAU);c.fillStyle='#fff0b0';c.fill();c.restore()},
 erica(c,x,y,sc,f){c.save();c.translate(x,y);c.scale(sc,sc);c.rotate(f*7);c.beginPath();c.moveTo(-6,-1.2);c.lineTo(4,-2.4);c.quadraticCurveTo(7,0,4,2.4);c.lineTo(-6,1.2);c.closePath();c.fillStyle='#d8301e';c.fill();c.beginPath();c.arc(5,0,1.8,0,TAU);c.fillStyle='#ffd060';c.fill();c.restore()},
 carob(c,x,y,sc,f){c.save();c.translate(x,y);c.scale(sc,sc);c.rotate(f*10);c.beginPath();c.moveTo(-9,2);c.quadraticCurveTo(0,-5,9,1);c.lineTo(8,4);c.quadraticCurveTo(0,-1,-8,5);c.closePath();c.fillStyle='#4a2a1c';c.fill();c.strokeStyle='#7a5038';c.lineWidth=.8;c.stroke();c.restore()}
};
return {PL,PROJ}})();

/* Garden 17 Hawaii and Galapagos: Rare + Epic plants (game-ready). Needs kit.js (RK). */
const R17=(()=>{const {PI,TAU,H,L,S,Bb,Fl,sw,roots,kick,bump,scatter,pad,fan,ball,peel,bark,fin}=RK;
const PL={
/* Naupaka: glossy pale-green spoon leaves in rosettes, white flowers with petals on one side only (a half flower), white berries */
naupaka(t,w,a,o){const P=[],s=sw(t,1.1,.04),k=kick(a),f=bump(a);roots(P,t,w,12,'#6a5a42',3);
 [[-14,36,0],[0,44,1],[14,34,2],[-6,24,3]].forEach(([x,h,b],j)=>{const tx=x+s*8,ty=-h;S(P,[[x*.5,-4],[x+s*3,-h*.55],[tx,ty]],2.6,'#8aa070',{br:b});
  for(let n=0;n<6;n++)L(P,tx,ty,15+H(n+j)*4,7,-PI/2+(n-2.5)*.62,n%2?'#8cc878':'#a0d68a',b);
  L(P,x*.5+(tx-x*.5)*.5,-h*.5,12,6.4,-PI/2-1.2,'#7ab668',b);L(P,x*.5+(tx-x*.5)*.5,-h*.5,12,6.4,-PI/2+1.2,'#8cc878',b)});
 [[-12,-40],[8,-48],[18,-34],[-2,-30]].forEach(([x,y],j)=>{const fx=x+s*6,op=k*.5;for(let n=0;n<5;n++)L(P,fx,y,8+k*2,2.8,-PI/2-1.1+n*.5+op*(n-2)*.1,'#fbfbf4',j);Bb(P,fx,y+1,1.6,2.2,'#e8e4b0',j)});
 for(let n=0;n<5;n++)Bb(P,-18+n*9+s*3,-18-H(n)*14,1.8,1.8,'#f4f4ec',null);
 if(f>0)for(let n=0;n<7;n++){const ph=(n/7+(1-a)*.7)%1,an=n/7*TAU;Bb(P,Math.cos(an)*(10+ph*24),-34+Math.sin(an)*8-ph*16,1.8*f+.4,1.8*f+.4,'#f4fff0',null)}
 return fin(P,o,t,57)},
/* Hawaiian yellow hibiscus: open branching shrub, rounded leaves, big sulphur-yellow flowers with maroon eye and a long stamen column */
hibiscus(t,w,a,o){const P=[],s=sw(t,1.1,.04),k=kick(a),f=bump(a);roots(P,t,w,12,'#5a4a38',3);
 S(P,[[0,-2],[-3,-26],[0,-44]],4.2,'#7a6448',{br:0});S(P,[[-2,-30],[-22,-50],[-30,-62]],3,'#7a6448',{br:1});S(P,[[0,-36],[22,-54],[32,-66]],3,'#7a6448',{br:2});S(P,[[0,-44],[4,-60],[0,-74]],3,'#7a6448',{br:3});
 for(let i=0;i<22;i++){const u=H(i*1.7),v=H(i*2.9+.3),x=(u-.5)*70+s*8,y=-28-v*46;L(P,x,y,11,8,-PI/2+(H(i*5)-.5)*3,i%3?'#4a8a3a':'#5a9a46',null)}
 [[-30,-62,0],[32,-66,1],[0,-76,2],[-14,-46,3]].forEach(([x,y,b],j)=>{const fx=x+s*6,r=11+k*2;for(let n=0;n<5;n++)L(P,fx,y,r,7.4,n/5*TAU+j,n%2?'#f8d82a':'#f2cc18',null);Bb(P,fx,y,3.6,3.6,'#8a1030',null);S(P,[[fx,y],[fx+5,y-9]],1.6,'#d88a18',{keep:1});Bb(P,fx+5,y-9,2.2,2.2,'#e8a020',null)});
 if(f>0)for(let n=0;n<6;n++){const ph=(n/6+(1-a)*.6)%1,an=n/6*TAU;Bb(P,Math.cos(an)*(14+ph*26),-56+Math.sin(an)*10-ph*14,2*f+.4,2*f+.4,'#ffe860',null)}
 return fin(P,o,t,74)},
/* Galapagos lava cactus: pale spiny finger-columns packed in clumps on black lava, yellow-white fading to charcoal at the base */
lavacactus(t,w,a,o){const P=[],s=sw(t,.8,.015),k=kick(a),f=bump(a);roots(P,t,w,12,'#2a2624',3);
 Bb(P,0,-4,40,8,'#2a2624',null);Bb(P,-12,-8,18,6,'#3a3634',null);Bb(P,16,-7,14,5,'#1e1a18',null);
 [[-26,30],[-14,44],[-3,58],[8,50],[20,38],[30,26],[-20,22],[14,24]].forEach(([x,h,],j)=>{const b=j%5,tx=x+s*(h*.12);
  S(P,[[x,-4],[x+s*2,-h*.5],[tx,-h]],8.5,'#e8e4b8',{br:b});S(P,[[x-2,-4],[x-2,-h*.35]],5,'#8a8670',{br:b});S(P,[[x,-h*.2],[tx,-h+3]],3,'#f6f2cc',{br:b});Bb(P,tx,-h-1,4.2,4,'#f4efc0',b);
  for(let n=0;n<9;n++){const y=-h+6+n*(h/10),sp=3.6+k*5;S(P,[[x-4,y],[x-4-sp,y-2.4]],.9,'#6a6a50',{keep:1});S(P,[[x+4,y+1],[x+4+sp,y-1.4]],.9,'#6a6a50',{keep:1})}});
 Fl(P,8,-60,4,'#f8d830','#e89820',null);
 if(f>0)for(let n=0;n<6;n++){const ph=(n/6+(1-a)*.4)%1;Bb(P,(n-2.5)*10,-60-ph*8,1.4*f+.3,1.4*f+.3,'#fff2a0',null)}
 return fin(P,o,t,62)},
/* Hapu'u (Hawaiian tree fern): shaggy golden-brown hairy crown on a short fibre trunk, huge arching pinnate fronds, curled fiddleheads */
hapuu(t,w,a,o){const P=[],s=sw(t,1,.04),k=kick(a),f=bump(a);roots(P,t,w,14,'#4a3a2a',4);
 Bb(P,0,-8,14,14,'#6a4a2c',null);Bb(P,0,-6,16,8,'#8a6a40',null);for(let i=0;i<14;i++)L(P,(H(i)-.5)*20,-4-H(i*2)*12,9,1.6,-PI/2+(H(i*3)-.5)*1.6,'#b88a50',null);
 for(let j=0;j<9;j++){const an=-PI/2+(j-4)*.52+s*.2+k*.1*(j-4),len=27+H(j)*8,ex=Math.cos(an)*len,ey=Math.sin(an)*len*.6-4;
  S(P,[[0,-14],[ex*.5,ey-10-(j%2)*4],[ex,ey+14]],2.6,'#6a8a3a',{br:j%5});
  for(let n=1;n<9;n++){const f2=n/9,bx=ex*.5*Math.min(1,f2*2)+(ex-ex*.5)*Math.max(0,f2*2-1)*1.0,by=(1-f2)*(1-f2)*-14+2*(1-f2)*f2*(ey-10-(j%2)*4)+f2*f2*(ey+14),px=(1-f2)*(1-f2)*0+2*(1-f2)*f2*ex*.5+f2*f2*ex;const ll=9-f2*4;L(P,px,by,ll,3.6,Math.atan2(ey,ex)-1.2,'#3f8a3a',j%5);L(P,px,by,ll,3.6,Math.atan2(ey,ex)+1.2,'#4f9a46',j%5)}}
 for(const [x,y,r] of[[-4,-22,5],[6,-24,4.4]]){S(P,[[x,-14],[x+r*.4,y]],2.6,'#a07a40',{br:6});Bb(P,x+r*.4,y-1,r,r,'#b88a48',6);Bb(P,x+r*.4+r*.2,y,r*.55,r*.55,'#5a3a1c',6)}
 if(f>0)for(let n=0;n<6;n++){const ph=(n/6+(1-a)*.7)%1,an=n/6*TAU;Bb(P,Math.cos(an)*(12+ph*26),-30+Math.sin(an)*6-ph*16,1.8*f+.4,1.8*f+.4,'#d8f4c0',null)}
 return fin(P,o,t,42)},
/* Silversword: a ball of silver-haired sword leaves, one tall stalk of maroon-purple daisy flowers */
silversword(t,w,a,o){const P=[],s=sw(t,1,.03),k=kick(a),f=bump(a);roots(P,t,w,12,'#3a3430',3);
 for(let i=0;i<30;i++){const an=-PI+(i+.5)/30*PI,len=34+H(i)*10-(Math.abs(an+PI/2)<.5?6:0);L(P,0,-6,len,2.6,an,i%3?'#cdd6d6':i%2?'#b6c2c4':'#e2e8e6',null)}
 for(let i=0;i<14;i++)L(P,0,-8,22,2.4,-PI+.4+i*.2,'#a8b6b8',null);
 const tx=s*5+k*2;S(P,[[0,-12],[tx*.4,-48],[tx,-90]],3.2,'#9aa890',{br:1});
 for(let n=0;n<9;n++){const y=-34-n*8,x=tx*(n/9);L(P,x,y,9,2,-PI/2-1.1,'#c6d0cc',1);L(P,x,y,9,2,-PI/2+1.1,'#c6d0cc',1)}
 for(let n=0;n<12;n++){const y=-50-n*3.8,x=tx*(.5+n/24)+(n%2?-4.5:4.5);Fl(P,x,y,3.8+k,n%3?'#8a2a5a':'#a43a72','#f0c050',1)}
 Fl(P,tx,-94,4.2,'#8a2a5a','#f0c050',1);
 if(f>0)for(let n=0;n<7;n++){const ph=(n/7+(1-a)*.6)%1;Bb(P,tx+8+ph*30,-70+Math.sin(n*2)*12,1.9*f+.4,1.9*f+.4,'#d8c8e8',null)}
 return fin(P,o,t,106)},
/* Lichen crust: colour-patched crusts on black basalt: orange, grey-green, white, yellow, with tiny red cups and white coral-like tufts */
lichencrust(t,w,a,o){const P=[],s=sw(t,.8,.01),k=kick(a),f=bump(a);roots(P,t,w,12,'#2a2624',2);
 Bb(P,0,-6,40,9,'#2a2624',null);Bb(P,-10,-10,24,7,'#3a3634',null);Bb(P,18,-9,14,6,'#1e1a18',null);
 [[-26,-9,10,4,'#e48a2c'],[-8,-13,12,4.4,'#b0c890'],[10,-12,11,4,'#f2efe0'],[24,-9,8,3.4,'#e8d040'],[-16,-6,9,3,'#f2efe0'],[2,-7,10,3.4,'#e48a2c'],[18,-6,9,3,'#a8c488']].forEach(([x,y,rx,ry,c],i)=>{Bb(P,x,y,rx,ry,c,null);Bb(P,x+1,y-1,rx*.6,ry*.55,'#ffffff',null)});
 for(let i=0;i<12;i++){const x=-30+i*5.4,h=8+H(i)*8+k*5,tx=x+Math.sin(t*1.4+i)*.8;S(P,[[x,-8],[tx,-8-h]],1.5,'#e6e8dc',{keep:1});Bb(P,tx,-9-h,1.9,1.6,i%3?'#d8dccc':'#c43a2a',null)}
 if(f>0)for(let n=0;n<6;n++){const ph=(n/6+(1-a)*.5)%1;Bb(P,(n-2.5)*9,-14-ph*14,1.4*f+.3,1.4*f+.3,'#f0f0e4',null)}
 return fin(P,o,t,27)},
/* Scalesia: a tree that is a daisy: straight ringed trunk, few sparse branches, each tipped with a burst of long leaves and white daisies */
scalesia(t,w,a,o){const P=[],s=sw(t,.9,.03),k=kick(a),f=bump(a);
 for(const [x0,x1] of[[-1,-12],[1,12]])S(P,[[x0*3,-4],[x1,0]],5,'#7a6a58',{keep:1});
 S(P,[[0,-2],[-4,-50],[0,-96],[-2,-126]],12,'#8a7a64',{br:0});for(let i=0;i<14;i++){const y=-8-i*8.6;S(P,[[-6,y],[6,y-1]],1.2,'#5a4a38',{keep:1})}
 const br=[[-2,-110,-34,-146,-44,-166,1],[2,-120,38,-150,50,-170,2],[0,-98,0,-134,-6,-176,3],[-2,-90,-24,-110,-36,-122,1]];
 br.forEach(([x0,y0,x1,y1,x2,y2,b],i)=>{S(P,[[x0,y0],[x1,y1],[x2,y2]],i<3?5:4,'#8a7a64',{br:b});const dx=s*(-y2/6)+(i%2?k*3:-k*3);
  fan(P,x2+dx,y2,15,27+k*5,3.6,-PI/2-1.35,-PI/2+1.35,['#6aa648','#7ab456','#58963e'],b);fan(P,x2+dx,y2,9,18,3,-PI/2-1.1,-PI/2+1.1,['#8ac460','#6aa648'],b);
  for(let d=0;d<2;d++){const fx=x2+dx+(d?10:-9),fy=y2-4-d*4,r=6.4+k*1.4;for(let n=0;n<10;n++)L(P,fx,fy,r,1.7,n/10*TAU+d,'#fdfdf6',b);Bb(P,fx,fy,2.4,2.4,'#f0c830',b)}});
 if(f>0)for(let n=0;n<9;n++){const ph=(n/9+(1-a)*.7)%1,an=n/9*TAU;Bb(P,Math.cos(an)*(16+ph*32),-150+Math.sin(an)*(10+ph*8)-ph*16,1.9*f+.4,1.9*f+.4,n%2?'#fffdd8':'#d8f4b8',null)}
 return fin(P,o,t,188)},
/* Koa: stout fissured trunk, spreading crown of sickle-shaped phyllodes and golden pompom flowers */
koa(t,w,a,o){const P=[],s=sw(t,.9,.025),k=kick(a),f=bump(a);
 for(const [x0,x1] of[[-1,-20],[0,-4],[1,22]])S(P,[[x0*5,-5],[x1,0]],9,'#6a5240',{keep:1});
 S(P,[[-2,-2],[-10,-36],[2,-72],[-4,-100]],28,'#7a6450',{br:0});S(P,[[-10,-6],[-12,-60]],4,'#5a4636',{keep:1});S(P,[[6,-6],[8,-60]],4,'#5a4636',{keep:1});bark(P,-10,-8,-96,8,'#4a3828',1.5,7);
 S(P,[[-6,-88],[-36,-108],[-66,-114]],13,'#6a5240',{br:1});S(P,[[0,-92],[34,-110],[66,-112]],13,'#6a5240',{br:2});S(P,[[-2,-98],[-4,-124],[8,-136]],11,'#6a5240',{br:3});
 [[-66,-124,34,17,1],[68,-122,34,16,2],[0,-148,44,21,3],[-32,-128,34,17,3],[34,-130,34,17,3]].forEach(([x,y,rx,ry,b],i)=>{const dx=s*(-y/5);pad(P,x+dx,y,rx,ry,'#2a4a2c','#3a6038',['#5a8a48','#6a9a54','#4a7a3e','#7aa862'],i*4.3,b,34,17,3);
  for(let n=0;n<4;n++){const px=x+dx+(H(i*3+n)-.5)*rx*1.3,py=y-ry*.2+(H(n+i)-.5)*ry;Bb(P,px,py,3.4,3.4,'#e8c830',b);Bb(P,px-.8,py-.8,1.4,1.4,'#fff2a0',b)}});
 if(f>0)for(let n=0;n<7;n++){const ph=(n/7+(1-a)*.7)%1;Bb(P,-50+n*16+s*8,-120+ph*20,1.9*f+.4,1.9*f+.4,'#f6e070',null)}
 return fin(P,o,t,187)},
/* Sandalwood: small crooked tree, opposite grey-green oval leaves, tiny maroon flowers and round dark fruits */
sandalwood(t,w,a,o){const P=[],s=sw(t,1,.03),k=kick(a),f=bump(a);
 for(const [x0,x1] of[[-1,-12],[0,0],[1,14]])S(P,[[x0*3,-4],[x1,0]],5,'#5a4a3a',{keep:1});
 S(P,[[-2,-2],[-8,-30],[4,-60],[-2,-88]],17,'#5e4c3c',{br:0});S(P,[[-5,-60],[-30,-86],[-48,-92]],8,'#5e4c3c',{br:1});S(P,[[3,-66],[32,-88],[52,-90]],8,'#5e4c3c',{br:2});bark(P,-8,-6,-84,6,'#3a2c20',1.2,5);
 [[-50,-100,26,16,1],[54,-98,26,15,2],[0,-116,34,19,3],[-22,-96,26,15,3],[26,-98,26,15,3]].forEach(([x,y,rx,ry,b],i)=>{const dx=s*(-y/6);pad(P,x+dx,y,rx,ry,'#5a7a62','#6f9072',['#8aaa88','#7a9a7a','#9ab894','#6a8a6c'],i*5.3,b,28,9,5);
  for(let n=0;n<4;n++){const px=x+dx+(H(i*5+n)-.5)*rx*1.4,py=y+ry*.2+(H(n+i*2)-.5)*ry;Bb(P,px,py,2.2,2.2,n%2?'#6a1c34':'#2a1a2c',b)}});
 if(f>0)for(let n=0;n<8;n++){const ph=(n/8+(1-a)*.7)%1,an=n/8*TAU;Bb(P,Math.cos(an)*(18+ph*30),-104+Math.sin(an)*(12+ph*8)-ph*14,1.9*f+.4,1.9*f+.4,'#f2d890',null)}
 return fin(P,o,t,153)}
};
const PROJ={
 silversword(c,x,y,sc,f){c.save();c.translate(x,y);c.scale(sc,sc);c.rotate(Math.PI/2);c.beginPath();c.moveTo(0,-10);c.lineTo(3,6);c.lineTo(0,3);c.lineTo(-3,6);c.closePath();c.fillStyle='#d6dede';c.fill();c.strokeStyle='#9aa8a8';c.lineWidth=.8;c.stroke();c.restore()},
 scalesiaDaisy(c,x,y,sc,f){c.save();c.translate(x,y);c.scale(sc,sc);c.rotate(f*9);for(let n=0;n<8;n++){c.save();c.rotate(n/8*TAU);c.beginPath();c.ellipse(4,0,3,1.2,0,0,TAU);c.fillStyle='#fdfdf6';c.fill();c.restore()}c.beginPath();c.arc(0,0,2,0,TAU);c.fillStyle='#f0c830';c.fill();c.restore()}
};
return {PL,PROJ}})();

/* Garden 18 Tallgrass Prairie: Rare + Epic plants (game-ready). Needs kit.js (RK). */
const R18=(()=>{const {PI,TAU,H,L,S,Bb,Fl,sw,roots,kick,bump,scatter,pad,fan,ball,peel,bark,fin}=RK;
const PL={
/* Purple coneflower: drooping rose-pink rays round a tall spiny orange-brown cone, rough lance leaves */
coneflower(t,w,a,o){const P=[],s=sw(t,1.3,.05),k=kick(a),f=bump(a);roots(P,t,w,10,'#5a4a38',3);
 for(let i=0;i<7;i++)L(P,0,-3,22,5,-PI/2+(i-3)*.46,i%2?'#4a8a40':'#5a9a4a',null);
 [[-14,40,0],[1,54,1],[15,42,2]].forEach(([x,h,b],j)=>{const tx=x+s*(6+j*2),ty=-h;S(P,[[x*.5,-6],[x+s*3,-h*.55],[tx,ty+2]],2.4,'#6a8a48',{br:b});L(P,x*.6,-h*.4,12,4,-PI/2-1.1,'#4a8a40',b);
  for(let n=0;n<13;n++){const side=n<6?-1:1,idx=n<6?n:n-6.5,ang=PI/2-side*(.28+(idx%6)*.17)+(n%2)*.05;L(P,tx,ty+3,15+H(n+j)*3-k*2,3.4,ang+(n===12?.6:0)+k*.15*side,n%2?'#e868a8':'#d85898',b)}
  Bb(P,tx,ty-1,5.4,6.2,'#b8581e',b);Bb(P,tx,ty-3,3.6,4,'#8a3a14',b);for(let n=0;n<8;n++)Bb(P,tx+(H(n+j)-.5)*8,ty-5+(H(n*3)-.5)*5,.9,.9,'#e8902a',b)});
 if(f>0)for(let n=0;n<6;n++){const ph=(n/6+(1-a)*.7)%1;Bb(P,(n-2.5)*10,-56-ph*14,1.8*f+.4,1.8*f+.4,'#f4b0d0',null)}
 return fin(P,o,t,72)},
/* Black-eyed Susan: golden rays round a dark chocolate dome, hairy lance leaves */
blackeyed(t,w,a,o){const P=[],s=sw(t,1.3,.05),k=kick(a),f=bump(a);roots(P,t,w,10,'#5a4a38',3);
 for(let i=0;i<7;i++)L(P,0,-3,21,4.6,-PI/2+(i-3)*.46,i%2?'#5a8a3e':'#4a7a34',null);
 [[-15,38,0],[2,56,1],[16,42,2]].forEach(([x,h,b],j)=>{const tx=x+s*(6+j*2),ty=-h;S(P,[[x*.5,-6],[x+s*3,-h*.55],[tx,ty]],2.2,'#6a8a48',{br:b});L(P,x*.6,-h*.4,11,3.4,-PI/2-1.1,'#5a8a3e',b);L(P,x*.7,-h*.7,10,3,-PI/2+1.1,'#5a8a3e',b);
  const R=14+k*3;for(let n=0;n<14;n++)L(P,tx,ty,R,3.5,n/14*TAU+j*.4,n%2?'#f8c818':'#f0b808',b);for(let n=0;n<8;n++)L(P,tx,ty,R*.55,2.8,n/8*TAU+.2,'#e8a808',b);
  Bb(P,tx,ty,5.8,5.8,'#2e1a10',b);Bb(P,tx-1,ty-1.2,3,3,'#4a2c1a',b)});
 if(f>0)for(let n=0;n<6;n++){const r=(1-a)*30+n*3;Bb(P,10+r,-54+Math.sin(n*2)*10,2*f+.5,1.6*f+.4,'#3a2418',null)}
 return fin(P,o,t,76)},
/* Compass plant: very tall stem, deeply cut leaves held edge-on pointing N-S, sunflower-like yellow heads high up */
compass(t,w,a,o){const P=[],s=sw(t,.9,.025),k=kick(a),f=bump(a);roots(P,t,w,12,'#5a4a38',3);
 for(let i=0;i<5;i++)L(P,0,-3,38,9,-PI/2+(i-2)*.55,'#4e7e3a',null);
 const tx=s*14;S(P,[[0,-4],[tx*.3,-70],[tx,-134]],4.4,'#7a9a52',{br:0});
 for(let n=0;n<8;n++){const y=-14-n*14,x=tx*(n/8)*.8;for(const d of[-1,1]){const lm=24-n*1.6;for(let q=0;q<4;q++)L(P,x,y-q*1.2,lm*(.6+.12*(3-q)),3.6,d>0?-.15+q*.14:PI+.15-q*.14,q%2?'#4a7e38':'#5a8e44',0)}}
 [[tx,-140,7],[tx-12,-126,5.4],[tx+12,-122,5]].forEach(([x,y,r],j)=>{for(let n=0;n<12;n++)L(P,x,y,r+3+k*2,2.6,n/12*TAU,n%2?'#f8d020':'#f0c010',0);Bb(P,x,y,r*.5,r*.5,'#c88a18',0)});
 if(f>0)for(let n=0;n<6;n++){const ph=(n/6+(1-a)*.6)%1;Bb(P,tx+(n-2.5)*8,-140-ph*10,1.6*f+.4,1.6*f+.4,'#ffe870',null)}
 return fin(P,o,t,140)},
/* Prairie smoke: ferny basal leaves, nodding red-pink buds that turn to long silky pink plumes */
prairiesmoke(t,w,a,o){const P=[],s=sw(t,1.3,.05),k=kick(a),f=bump(a);roots(P,t,w,10,'#5a4a38',3);
 for(let i=0;i<7;i++){const an=-PI/2+(i-3)*.5,len=22;S(P,[[0,-3],[Math.cos(an)*len*.5,-3+Math.sin(an)*len*.5],[Math.cos(an)*len,-3+Math.sin(an)*len*.85]],1,'#5a8a48',{keep:1});for(let n=1;n<7;n++){const f2=n/7,bx=Math.cos(an)*len*f2,by=-3+Math.sin(an)*len*f2*.85;L(P,bx,by,6,2,an-1.1,'#4a7e3e',null);L(P,bx,by,6,2,an+1.1,'#5a8e48',null)}}
 [[-14,40,0],[2,54,1],[16,44,2]].forEach(([x,h,b],j)=>{const tx=x+s*8,ty=-h;S(P,[[x*.5,-6],[x+s*3,-h*.5],[tx,ty]],1.2,'#8a5a4a',{br:b});
  if(j===1){Bb(P,tx,ty+3,3.2,4.6,'#c0386a',b);Bb(P,tx+2,ty+2,2.4,3.6,'#d85080',b)}else for(let n=0;n<22;n++){const an=-PI/2+(n-10.5)*.22+(H(n+j)-.5)*.2,len=15+H(n*2+j)*10+k*3;L(P,tx,ty,len,1.2,an,n%3?'#f0a8c0':n%2?'#fbe0e8':'#e47ea0',b)}
  Bb(P,tx,ty,2.4,2.4,'#c0386a',b)});
 if(f>0)for(let n=0;n<8;n++){const ph=(n/8+(1-a)*.7)%1;Bb(P,(n-3.5)*8+s*8,-48-ph*20,1.5*f+.3,1.5*f+.3,'#fbe0e8',null)}
 return fin(P,o,t,68)},
/* Common milkweed: stout stem with big opposite oval leaves, round umbels of dusty-pink starry flowers, pale sap */
milkweed(t,w,a,o){const P=[],s=sw(t,1.1,.035),k=kick(a),f=bump(a);roots(P,t,w,10,'#5a4a38',3);
 const tx=s*8;S(P,[[0,-4],[tx*.4,-40],[tx,-66]],3.8,'#8aa86a',{br:0});
 for(let n=0;n<5;n++){const y=-12-n*11,x=tx*(n/5)*.6,lm=22-n*1.5;for(const d of[-1,1]){L(P,x,y,lm,9.6-n*.5,d>0?-.2-n*.08:PI+.2+n*.08,d>0?'#5a8e48':'#4e8040',0);L(P,x,y,lm*.8,1.2,d>0?-.2-n*.08:PI+.2+n*.08,'#cfe0b8',0)}}
 [[tx-9,-56,0],[tx+10,-48,1],[tx,-72,2]].forEach(([x,y,b],j)=>{ball(P,x,y,8.4+k,12,2.7,['#d8849c','#c47088','#e4a0b4'],'#f8e8ec',null,j*3+1);S(P,[[tx*.6,-40-j*8],[x,y+7]],1.2,'#8aa86a',{keep:1})});
 Bb(P,-18,-26,3.4,5.4,'#8aa868',null);
 if(f>0)for(let n=0;n<5;n++){const ph=(n/5+(1-a)*.5)%1;Bb(P,8+n*3+ph*20,-44+ph*26,2.2*f+.5,2.8*f+.5,'#fbfaf0',null)}
 return fin(P,o,t,79)},
/* Switchgrass: tall arching blade clump, airy open panicles of fine branches with tiny seeds */
switchgrass(t,w,a,o){const P=[],s=sw(t,1.3,.06),k=kick(a),f=bump(a);roots(P,t,w,14,'#6a5a38',3);
 for(let i=0;i<16;i++){const x=(i-7.5)*2.8,h=62+H(i)*34,wv=Math.sin(t*1.4+i*.5)*5;S(P,[[x,-4],[x+wv*.4+s*h*.2,-h*.55],[x*2+wv+s*h*.42+(i-7.5)*1.2,-h*.9]],2.2,i%3?'#7e9a48':i%2?'#98ae58':'#6a8a3e',{br:i%6})}
 [[-12,110],[3,126],[14,104]].forEach(([x,h],j)=>{const tx=x+s*24+k*(j-1)*2,ty=-h;S(P,[[x*.4,-20],[x+s*10,-h*.55],[tx,ty]],1.4,'#a89a5a',{br:j});
  for(let n=0;n<7;n++){const an=-PI/2+(n-3)*.34,len=22+H(n+j)*6;S(P,[[tx,ty+4],[tx+Math.cos(an)*len*.5,ty+4+Math.sin(an)*len*.5],[tx+Math.cos(an)*len+(n-3)*2,ty+4+Math.sin(an)*len*.9+6]],.9,'#b0a060',{br:j});for(let q=0;q<3;q++)Bb(P,tx+Math.cos(an)*len*(.55+q*.2)+(n-3)*q,ty+4+Math.sin(an)*len*(.5+q*.18)+q*2,1.2,1.7,'#a08a40',j)}});
 if(f>0)for(let n=0;n<7;n++){const r=(1-a)*34+n*3;Bb(P,12+r,-110+Math.sin(n*2)*12,1.2*f+.4,1.8*f+.4,'#a08a40',null)}
 return fin(P,o,t,116)},
/* Plains cottonwood: massive deeply furrowed trunk, big limbs, wide crown of triangular fluttering leaves, white cotton drifting */
cottonwood(t,w,a,o){const P=[],s=sw(t,1,.03),k=kick(a),f=bump(a);
 for(const [x0,x1] of[[-1,-24],[0,-6],[1,26]])S(P,[[x0*6,-6],[x1,0]],12,'#6e6254',{keep:1});
 S(P,[[-2,-2],[-10,-40],[4,-84],[-2,-118]],38,'#7e7264',{br:0});for(let i=0;i<9;i++){const x=-22+i*5.4;S(P,[[x,-8],[x+(i%2?3:-3),-60],[x*.8,-110]],1.9,'#4e443a',{keep:1})}S(P,[[-12,-10],[-14,-90]],6,'#9a8e7e',{keep:1});
 S(P,[[-8,-100],[-38,-128],[-64,-138]],16,'#6e6254',{br:1});S(P,[[2,-104],[36,-130],[68,-136]],16,'#6e6254',{br:2});S(P,[[-2,-114],[-6,-146],[8,-160]],13,'#6e6254',{br:3});
 [[-56,-150,34,20,1],[60,-148,34,19,2],[2,-174,44,23,3],[-30,-152,34,19,3],[34,-154,34,19,3]].forEach(([x,y,rx,ry,b],i)=>{const dx=s*(-y/5);pad(P,x+dx,y,rx,ry,'#5a8a3a','#78a84a',['#98c45a','#a8d062','#88b84c','#b8d86a'],i*4.9,b,34,10,8);
  for(let n=0;n<6;n++){const fl=Math.sin(t*6+n+i)*.5;L(P,x+dx+(H(i*3+n)-.5)*rx*1.4,y+(H(n+i)-.5)*ry*1.1,9,7,-PI/2+fl,'#a8d062',b)}});
 for(let n=0;n<9;n++){const ph=(t*.25+n/9)%1;Bb(P,-70+n*17+Math.sin(ph*9+n)*8+s*30,-150+ph*140,1.9,1.9,'#ffffff',null)}
 if(f>0)for(let n=0;n<10;n++){const ph=(n/10+(1-a)*.7)%1,an=n/10*TAU;Bb(P,Math.cos(an)*(24+ph*44),-150+Math.sin(an)*(18+ph*14)-ph*10,2.4*f+.5,2.4*f+.5,'#ffffff',null)}
 return fin(P,o,t,204)},
/* Big bluestem: very tall bunch grass of blue-green blades going bronze-red, tall stems each with a three-pronged seed head */
bluestem(t,w,a,o){const P=[],s=sw(t,1.2,.06),k=kick(a),f=bump(a);roots(P,t,w,14,'#6a5a38',3);
 for(let i=0;i<20;i++){const x=(i-9.5)*2.6,h=70+H(i)*58,wv=Math.sin(t*1.3+i*.5)*5;S(P,[[x,-4],[x+wv*.4+s*h*.2,-h*.55],[x*2.2+wv+s*h*.44+(i-9.5)*1.3,-h*.92]],2.2,i%3?'#6a8e86':i%2?'#7e9e8e':'#9a6a50',{br:i%6})}
 [[-16,150],[0,170],[16,140],[-4,120]].forEach(([x,h],j)=>{const tx=x+s*26+k*(j-1.5)*2,ty=-h;S(P,[[x*.4,-24],[x+s*10,-h*.55],[tx,ty]],1.6,'#8a6a50',{br:j});
  for(let n=0;n<3;n++){const an=-PI/2+(n-1)*.34;S(P,[[tx,ty+2],[tx+Math.cos(an)*9,ty+2+Math.sin(an)*9],[tx+Math.cos(an)*17+(n-1)*2,ty+2+Math.sin(an)*17+3]],1.5,'#a8603a',{br:j});for(let q=0;q<4;q++)Bb(P,tx+Math.cos(an)*(5+q*3.2)+(n-1)*q*.5,ty+2+Math.sin(an)*(5+q*3.2),1.2,1.7,q%2?'#c88050':'#a8603a',j)}});
 if(f>0)for(let n=0;n<7;n++){const r=(1-a)*34+n*3;Bb(P,14+r,-140+Math.sin(n*2)*14,1.2*f+.4,2*f+.4,'#a8603a',null)}
 return fin(P,o,t,174)},
/* Osage orange: gnarled orange-brown furrowed trunk, thorny twigs, glossy dark leaves, big wrinkled lime-green fruits */
osage(t,w,a,o){const P=[],s=sw(t,.9,.025),k=kick(a),f=bump(a);
 for(const [x0,x1] of[[-1,-16],[0,-2],[1,18]])S(P,[[x0*4,-5],[x1,0]],8,'#a8643a',{keep:1});
 S(P,[[-2,-2],[-10,-32],[4,-66],[-2,-92]],26,'#b87642',{br:0});for(let i=0;i<8;i++){const x=-14+i*4;S(P,[[x,-6],[x+(i%2?2:-2),-50],[x*.8,-86]],1.7,'#7a4a28',{keep:1})}S(P,[[-8,-8],[-10,-80]],5,'#d09060',{keep:1});
 S(P,[[-6,-82],[-32,-102],[-52,-106]],11,'#a8643a',{br:1});S(P,[[2,-86],[32,-104],[54,-104]],11,'#a8643a',{br:2});S(P,[[-2,-92],[-4,-118],[8,-128]],9,'#a8643a',{br:3});
 for(const [x,y,d] of[[-40,-104,-1],[36,-104,1],[-18,-96,-1],[20,-98,1],[2,-122,1]]){const sp=3+k*7;S(P,[[x,y],[x+d*sp,y-sp*1.3]],1.4,'#6a4a28',{keep:1});S(P,[[x+6,y+3],[x+6+d*sp,y+3-sp*1.3]],1.4,'#6a4a28',{keep:1})}
 [[-52,-114,30,16,1],[56,-112,30,15,2],[2,-134,38,19,3],[-26,-118,30,16,3],[30,-120,30,16,3]].forEach(([x,y,rx,ry,b],i)=>{const dx=s*(-y/6);pad(P,x+dx,y,rx,ry,'#2e5a30','#3f7040',['#5a9a48','#4a8a3e','#68a852','#3a7a38'],i*5.9,b,28,9,4.4)});
 [[-48,-98],[44,-96],[-8,-110],[18,-92]].forEach(([x,y],j)=>{const sy=Math.sin(t*1.6+j)*1.2;S(P,[[x,y-8],[x,y+sy]],1.4,'#5a7a38',{br:j%4});Bb(P,x,y+8+sy,10,9.6,'#a8c83a',j%4);Bb(P,x-2,y+5+sy,6,5,'#bcd850',j%4);for(let n=0;n<7;n++)Bb(P,x+Math.cos(n*1.1+j)*6,y+8+sy+Math.sin(n*1.1+j)*6,1.8,1.4,'#7a9a2a',j%4)});
 if(f>0)for(let n=0;n<5;n++){const ph=(n/5+(1-a)*.6)%1;Bb(P,-30+n*16+ph*12,-104+ph*30,1.6*f+.4,1.6*f+.4,'#d8d8a0',null)}
 return fin(P,o,t,159)}
};
const PROJ={
 blackeyed(c,x,y,sc,f){c.save();c.translate(x,y);c.scale(sc,sc);c.rotate(f*12);c.beginPath();c.ellipse(0,0,3.2,2.2,0,0,TAU);c.fillStyle='#2e1a10';c.fill();c.beginPath();c.ellipse(-1,-.6,1.2,.8,0,0,TAU);c.fillStyle='#8a5a38';c.fill();c.restore()},
 prairiesmoke(c,x,y,sc,f){c.save();c.translate(x,y);c.scale(sc,sc);for(let i=0;i<7;i++){const an=-PI/2+(i-3)*.3;c.beginPath();c.moveTo(0,2);c.lineTo(Math.cos(an)*8,2+Math.sin(an)*8);c.strokeStyle=i%2?'#f0a8c0':'#fbe0e8';c.lineWidth=1;c.lineCap='round';c.stroke()}c.beginPath();c.arc(0,2,1.6,0,TAU);c.fillStyle='#c0386a';c.fill();c.restore()},
 switchgrass(c,x,y,sc,f){c.save();c.translate(x,y);c.scale(sc,sc);c.rotate(f*4);c.beginPath();c.ellipse(0,0,3.6,1.4,0,0,TAU);c.fillStyle='#a08a40';c.fill();c.beginPath();c.moveTo(-3,0);c.lineTo(-8,0);c.strokeStyle='rgba(168,154,90,.7)';c.lineWidth=.8;c.stroke();c.restore()},
 bluestem(c,x,y,sc,f){c.save();c.translate(x,y);c.scale(sc,sc);c.rotate(PI/2);for(let n=0;n<3;n++){const an=-PI/2+(n-1)*.45;c.beginPath();c.moveTo(0,5);c.lineTo(Math.cos(an)*9,5+Math.sin(an)*9);c.strokeStyle='#a8603a';c.lineWidth=1.8;c.lineCap='round';c.stroke();c.beginPath();c.arc(Math.cos(an)*8,5+Math.sin(an)*8,1.5,0,TAU);c.fillStyle='#c88050';c.fill()}c.restore()}
};
return {PL,PROJ}})();

/* Garden 19 Kelp Forest and Tide Pools: Rare + Epic plants (game-ready). Needs kit.js (RK). */
const R19=(()=>{const {PI,TAU,H,L,S,Bb,Fl,sw,roots,kick,bump,scatter,pad,fan,ball,peel,bark,fin}=RK;
const PL={
/* Sea lettuce: thin bright-green ruffled translucent sheets, lighter at the edges */
sealettuce(t,w,a,o){const P=[],s=sw(t,1.4,.07),k=kick(a),f=bump(a);roots(P,t,w,12,'#4a5a3a',3);
 Bb(P,0,-3,22,4,'#7a7a68',null);
 for(let i=0;i<9;i++){const an=-PI/2+(i-4)*.36+s*.5+k*.08*(i-4),len=26+H(i)*10;L(P,(i-4)*3,-3,len,12,an,['#3ea85a','#58c874','#7ad88c','#4cba66','#9ae6a0'][i%5],null);L(P,(i-4)*3,-3,len*.9,5,an+.1,'#c4f0c4',null)}
 for(let i=0;i<10;i++){const an=-PI/2+(i-4.5)*.3,len=18+H(i+9)*8;L(P,(i-4.5)*2.4,-3,len,8,an+Math.sin(t*2+i)*.1,'#6ccf80',null)}
 if(f>0)for(let n=0;n<7;n++){const ph=(n/7+(1-a)*.7)%1,an=n/7*TAU;Bb(P,Math.cos(an)*(10+ph*22),-26+Math.sin(an)*6-ph*16,1.7*f+.4,1.7*f+.4,'#d8fcd8',null)}
 return fin(P,o,t,37)},
/* Sargassum: golden-brown branched weed, serrated blades and round berry-like air bladders, drifts and sways */
sargassum(t,w,a,o){const P=[],s=sw(t,1.3,.08),k=kick(a),f=bump(a);roots(P,t,w,12,'#4a4030',3);
 for(let j=0;j<7;j++){const x=(j-3)*5,h=44+H(j)*22,tx=x+s*h*.3+(j-3)*2,wv=Math.sin(t*1.8+j)*4;S(P,[[x*.5,-4],[x+wv+s*h*.15,-h*.55],[tx+wv,-h]],2,'#8a6a2a',{br:j%5});
  for(let n=1;n<10;n++){const f2=n/10,bx=x*.5+(tx+wv-x*.5)*f2+Math.sin(f2*PI)*wv*.3,by=-4-(h-4)*f2,sd=n%2?-1:1;L(P,bx,by,12-f2*3,3.4,sd>0?-.5:PI+.5,n%3?'#b08a2a':'#c8a040',j%5);if(n%2===0)Bb(P,bx+sd*5,by-3,2.6+k*.8,2.6+k*.8,'#e0c050',j%5);Bb(P,bx+sd*5.8,by-3.8,.9,.9,'#fff0a0',j%5)}}
 if(f>0)for(let n=0;n<7;n++){const ph=(n/7+(1-a)*.7)%1;Bb(P,(n-3)*9,-30-ph*28,2*f+.5,2*f+.5,'#e8d070',null)}
 return fin(P,o,t,59)},
/* Coralline algae: pink stony jointed fronds branching like tiny feathers on a pale rock crust */
coralline(t,w,a,o){const P=[],s=sw(t,.9,.025),k=kick(a),f=bump(a);roots(P,t,w,12,'#6a5a58',3);
 Bb(P,0,-4,34,7,'#d8a8b8',null);Bb(P,-8,-7,20,5,'#e8bcca',null);Bb(P,14,-7,14,4,'#c890a4',null);
 for(let j=0;j<9;j++){const x=(j-4)*7,h=18+H(j)*14,tx=x+s*h*.3;S(P,[[x,-6],[x+s*2,-h*.55-6],[tx,-h-6]],2.8,j%2?'#e078a0':'#d46a94',{br:j%4});
  for(let n=1;n<6;n++){const f2=n/6,bx=x+(tx-x)*f2,by=-6-h*f2,len=7-f2*2+k*2;L(P,bx,by,len,2.2,-PI/2-.9,n%2?'#f090b4':'#e47ea4',j%4);L(P,bx,by,len,2.2,-PI/2+.9,n%2?'#e47ea4':'#f090b4',j%4)}
  Bb(P,tx,-h-7,2.2,2.2,'#fcc4d8',j%4)}
 if(f>0)for(let n=0;n<6;n++){const ph=(n/6+(1-a)*.5)%1;Bb(P,(n-2.5)*8,-22-ph*14,1.5*f+.3,1.5*f+.3,'#fce0ea',null)}
 return fin(P,o,t,39)},
/* Dulse: dark red-purple leathery fan fronds, forked and lobed, ragged edges */
dulse(t,w,a,o){const P=[],s=sw(t,1.3,.06),k=kick(a),f=bump(a);roots(P,t,w,12,'#3a2a30',3);
 Bb(P,0,-3,20,4,'#6a5a58',null);
 for(let i=0;i<8;i++){const an=-PI/2+(i-3.5)*.42+s*.4+k*.1*(i-3.5),len=24+H(i)*10;L(P,(i-3.5)*3,-3,len,13,an,['#8a2c4a','#a23a5c','#7a2440','#b04a6c'][i%4],null);
  L(P,(i-3.5)*3,-3,len*.7,6,an+.5,'#c25a78',null);L(P,(i-3.5)*3,-3,len*.7,6,an-.5,'#a23a5c',null);L(P,(i-3.5)*3,-3,len*.55,2,an,'#d8809a',null)}
 if(f>0)for(let n=0;n<6;n++){const ph=(n/6+(1-a)*.7)%1,an=n/6*TAU;Bb(P,Math.cos(an)*(10+ph*20),-24+Math.sin(an)*6-ph*14,1.7*f+.4,1.7*f+.4,'#e8a0b8',null)}
 return fin(P,o,t,41)},
/* Sea grapes (Caulerpa lentillifera): a creeping runner with upright stalks bearing strings of translucent green beads */
seagrapes(t,w,a,o){const P=[],s=sw(t,1.4,.06),k=kick(a),f=bump(a);roots(P,t,w,12,'#4a5a3a',3);
 S(P,[[-30,-4],[0,-6],[30,-4]],2.4,'#6a9a48',{keep:1});
 for(let j=0;j<7;j++){const x=-28+j*9.3,h=22+H(j)*28,tx=x+s*h*.3+Math.sin(t*1.6+j)*2;S(P,[[x,-5],[x+s*3,-h*.55],[tx,-h]],1.6,'#7aaa52',{br:j%5});
  for(let n=0;n<Math.floor(h/5);n++){const f2=n/(h/5),bx=x+(tx-x)*f2+(n%2?-3.6:3.6),by=-8-(h-8)*f2;Bb(P,bx,by,2.8+k*.6,2.8+k*.6,n%3?'#8ee060':'#a4ee74',j%5);Bb(P,bx-.8,by-.9,.9,.9,'#e8ffd0',j%5)}
  Bb(P,tx,-h-3,3.2,3.2,'#9ae86a',j%5)}
 if(f>0)for(let n=0;n<6;n++){const r=(1-a)*30+n*3;Bb(P,12+r,-34+Math.sin(n*2)*10,2.6*f+.5,2.6*f+.5,'#9ae86a',null)}
 return fin(P,o,t,51)},
/* Sea palm (Postelsia): tough hollow stipe topped by a drooping tuft of long grooved blades, like a tiny palm that shrugs off surf */
seapalm(t,w,a,o){const P=[],s=sw(t,1.2,.05),k=kick(a),f=bump(a);roots(P,t,w,14,'#3a2e24',3);
 Bb(P,0,-4,22,6,'#5a5048',null);Bb(P,6,-6,12,5,'#7a7068',null);
 const tx=s*8;S(P,[[0,-4],[tx*.3,-24],[tx,-40]],7,'#8a5a2a',{br:0});S(P,[[-2,-8],[tx*.3-2,-24]],2,'#c08a4a',{keep:1});
 for(let i=0;i<16;i++){const an=-PI/2+(i-7.5)*.38+Math.sin(t*1.8+i*.5)*.05+k*.08*(i-7.5),len=26+H(i)*10;const ex=tx+Math.cos(an)*len,ey=-40+Math.sin(an)*len*.7;
  S(P,[[tx,-42],[tx+Math.cos(an)*len*.5,-42+Math.sin(an)*len*.5-4],[ex,ey+Math.abs(Math.cos(an))*20]],3.2,i%2?'#a06a30':'#b87a38',{br:1+i%4});S(P,[[tx,-42],[tx+Math.cos(an)*len*.5,-42+Math.sin(an)*len*.5-4],[ex,ey+Math.abs(Math.cos(an))*20]],1,'#d8a860',{br:1+i%4})}
 if(f>0)for(let n=0;n<7;n++){const ph=(n/7+(1-a)*.7)%1;Bb(P,(n-3)*9,-58-ph*14,1.8*f+.4,1.8*f+.4,'#e8f4f8',null)}
 return fin(P,o,t,56)},
/* Bull kelp: one very long thin stipe, a big hollow gas bulb at the top, a crown of long ribbon blades trailing in the current */
bullkelp(t,w,a,o){const P=[],s=sw(t,.9,.07),k=kick(a),f=bump(a);
 for(const [x0,x1] of[[-1,-10],[0,0],[1,10]])S(P,[[x0*3,-4],[x1,0]],4,'#4a3a22',{keep:1});Bb(P,0,-4,16,6,'#5a5048',null);
 for(let j=0;j<2;j++){const ox=j*14-7,tx=ox+s*70+k*(j?2:-2),wv=Math.sin(t*1.2+j)*8;const hh=150-j*22;
  S(P,[[ox,-6],[ox+wv*.5+s*30,-hh*.5],[tx+wv,-hh]],3.6,'#6a5a22',{br:j});S(P,[[ox+1,-6],[ox+1+wv*.5+s*30,-hh*.5],[tx+wv+1,-hh]],1.2,'#b8a050',{br:j});
  const bx=tx+wv,by=-hh;
  for(let i=0;i<11;i++){const an=-PI/2+(i-5)*.5+Math.sin(t*1.6+i)*.08,len=46+H(i+j)*18,ex=bx+Math.cos(an)*len*.7,ey=by+Math.sin(an)*len*.5;S(P,[[bx,by+4],[bx+Math.cos(an)*len*.4,by+Math.sin(an)*len*.4-6],[ex+Math.sin(t*2+i)*4,ey+len*.5]],5.6,i%2?'#8a7a24':'#a89432',{br:j});S(P,[[bx,by+4],[bx+Math.cos(an)*len*.4,by+Math.sin(an)*len*.4-6],[ex+Math.sin(t*2+i)*4,ey+len*.5]],1.4,'#d8c870',{br:j})}Bb(P,bx,by,10.4+k*1.6,13,'#8a7a24',j);Bb(P,bx-2.8,by-3.4,4,5.8,'#c4b658',j);Bb(P,bx,by+13,3.2,4,'#6a5a22',j)}
 if(f>0)for(let n=0;n<8;n++){const ph=(n/8+(1-a)*.7)%1,an=n/8*TAU;Bb(P,s*70+Math.cos(an)*(14+ph*30),-146+Math.sin(an)*(10+ph*8)-ph*12,2.2*f+.5,2.2*f+.5,'#e8d878',null)}
 return fin(P,o,t,177)},
/* Rockweed: dense olive forks of flat ribbed fronds with paired air bladders and swollen yellow tips */
rockweed(t,w,a,o){const P=[],s=sw(t,1.2,.06),k=kick(a),f=bump(a);roots(P,t,w,14,'#3a3028',3);
 Bb(P,0,-5,40,8,'#5a5248',null);Bb(P,-14,-9,20,6,'#76706a',null);Bb(P,20,-8,14,6,'#46403a',null);
 const frond=(x0,y0,ang,len,dep,br,sd)=>{const ex=x0+Math.cos(ang)*len+s*len*.35,ey=y0+Math.sin(ang)*len;S(P,[[x0,y0],[(x0+ex)/2+Math.sin(t*1.6+sd)*2,(y0+ey)/2],[ex,ey]],dep>1?3.4:2.2,'#6a6a1e',{br});L(P,(x0+ex)/2,(y0+ey)/2,len*.5,3.6,ang,'#8a8a2a',br);
  if(dep>0){const bl=(x0+ex)/2,bt=(y0+ey)/2;Bb(P,bl-3,bt+1,2.2+k*.6,2.2+k*.6,'#a0a030',br);Bb(P,bl+3,bt-1,2.2+k*.6,2.2+k*.6,'#a0a030',br);frond(ex,ey,ang-.5-.05*k,len*.74,dep-1,br,sd+1);frond(ex,ey,ang+.5+.05*k,len*.74,dep-1,br,sd+2)}else{Bb(P,ex,ey,3,3.6,'#d8c030',br);Bb(P,ex-.6,ey-.8,1.2,1.4,'#fff0a0',br)}};
 for(let j=0;j<6;j++)frond(-22+j*9,-8,-PI/2+(j-2.5)*.14,22+H(j)*8,2,j%5,j*3);
 if(f>0)for(let n=0;n<6;n++){const ph=(n/6+(1-a)*.6)%1;Bb(P,(n-2.5)*10,-50-ph*14,1.8*f+.4,1.8*f+.4,'#e0d060',null)}
 return fin(P,o,t,75)},
/* Elkhorn kelp: a single stout stipe, a gas bulb, then two great curving arms that fork like antlers and carry rows of blades */
elkhorn(t,w,a,o){const P=[],s=sw(t,.9,.05),k=kick(a),f=bump(a);
 for(const [x0,x1] of[[-1,-10],[0,0],[1,10]])S(P,[[x0*3,-4],[x1,0]],4,'#4a3a22',{keep:1});Bb(P,0,-4,16,6,'#5a5048',null);
 const tx=s*30;S(P,[[0,-6],[tx*.4,-80],[tx,-152]],5,'#6a5a22',{br:0});S(P,[[1,-6],[tx*.4+1,-80],[tx+1,-152]],1.4,'#b8a050',{br:0});
 Bb(P,tx,-158,9,10.6,'#8a7a24',0);Bb(P,tx-2,-161,3.6,4.6,'#bcae52',0);
 for(const d of[-1,1]){const arm=[[tx,-150],[tx+d*34,-176-k*4],[tx+d*58+Math.sin(t*1.4+d)*3,-166]];S(P,arm,4.2,'#7a6a26',{br:d>0?1:2});
  for(let q=0;q<4;q++){const f2=(q+1)/5,bx=arm[0][0]+(arm[2][0]-arm[0][0])*f2,by=arm[0][1]+(arm[2][1]-arm[0][1])*f2-Math.sin(f2*PI)*10;
   S(P,[[bx,by],[bx+d*8,by-14-q],[bx+d*10+Math.sin(t*1.8+q+d)*2,by-24-q*2]],3.4,'#8a7a24',{br:d>0?1:2});
   for(let n=0;n<4;n++)L(P,bx+d*4,by-6-n*4,12,3.4,d>0?-.4-n*.05+Math.sin(t*1.6+n)*.08:PI+.4+n*.05-Math.sin(t*1.6+n)*.08,n%2?'#b4a238':'#a08e2e',d>0?1:2)}
  for(let n=0;n<7;n++)L(P,arm[2][0],arm[2][1],26,5.6,d>0?-.2+n*.35:PI+.2-n*.35,n%2?'#a89432':'#8a7a24',d>0?1:2)}
 if(f>0)for(let n=0;n<9;n++){const ph=(n/9+(1-a)*.7)%1,an=n/9*TAU;Bb(P,tx+Math.cos(an)*(22+ph*40),-166+Math.sin(an)*(12+ph*10)-ph*12,2.2*f+.5,2.2*f+.5,n%2?'#f0e888':'#d8f0c0',null)}
 return fin(P,o,t,181)}
};
const PROJ={
 seagrapes(c,x,y,sc,f){c.save();c.translate(x,y);c.scale(sc,sc);for(let i=0;i<4;i++){c.beginPath();c.arc(-i*3.4,Math.sin(f*12+i)*1.2,2.8,0,TAU);c.fillStyle=i%2?'#8ee060':'#a4ee74';c.fill()}c.restore()},
 bullkelp(c,x,y,sc,f){c.save();c.translate(x,y);c.scale(sc,sc);c.rotate(f*6);c.beginPath();c.ellipse(0,0,6.4,7.6,0,0,TAU);c.fillStyle='#8a7a24';c.fill();c.beginPath();c.ellipse(-1.8,-2.2,2.4,3.2,0,0,TAU);c.fillStyle='#d8c870';c.fill();c.beginPath();c.moveTo(0,7);c.quadraticCurveTo(-2,12,2,16);c.strokeStyle='#6a5a22';c.lineWidth=2.4;c.stroke();c.restore()},
 elkhornPulse(c,x,y,sc,f){c.save();c.translate(x,y);c.scale(sc,sc);c.beginPath();c.arc(0,0,5+f*3,0,TAU);c.strokeStyle='rgba(216,240,192,.8)';c.lineWidth=1.6;c.stroke();c.restore()}
};
return {PL,PROJ}})();

/* Garden 20 Reclaimed City: Rare + Epic plants (game-ready). Needs kit.js (RK). */
const R20=(()=>{const {PI,TAU,H,L,S,Bb,Fl,sw,roots,kick,bump,scatter,pad,fan,ball,peel,bark,fin}=RK;
/* small brick pillar the wall-climbers grow on */
const brick=(P,x,hw,hh,col,col2,mortar)=>{S(P,[[x,-hw-1],[x,-hh+hw]],hw*2,col,{keep:1});for(let r=0;r<Math.floor(hh/7);r++){const y=-4-r*7;S(P,[[x-hw+2,y],[x+hw-2,y]],1,mortar,{keep:1});for(let q=0;q<3;q++){const bx=x-hw+4+q*(hw*2-6)/3+(r%2?hw/3:0);S(P,[[bx,y],[bx,y-7]],1,mortar,{keep:1})}}S(P,[[x-hw*.45,-hw-3],[x-hw*.45,-hh+hw+2]],hw*.5,col2,{keep:1})};
const PL={
/* Dandelion: jagged rosette, golden ray-flower, and a white globe of seeds that drift off in the wind */
dandelion(t,w,a,o){const P=[],s=sw(t,1.4,.05),k=kick(a),f=bump(a);roots(P,t,w,10,'#6a5a3a',3);
 for(let i=0;i<9;i++){const an=-PI/2+(i-4)*.4,len=24;L(P,0,-3,len,6.2,an,i%2?'#4e9a3e':'#5eaa4a',null);for(let n=1;n<4;n++){L(P,Math.cos(an)*len*n*.2,-3+Math.sin(an)*len*n*.2,6,3,an-1.2,'#4a8e3a',null);L(P,Math.cos(an)*len*n*.2,-3+Math.sin(an)*len*n*.2,6,3,an+1.2,'#4a8e3a',null)}}
 const fx=-12+s*5,fy=-46,gx=10+s*6,gy=-58;S(P,[[-4,-5],[fx*.6,-26],[fx,fy+4]],2.2,'#8aa870',{br:0});S(P,[[4,-5],[gx*.6,-34],[gx,gy+4]],2.2,'#8aa870',{br:1});
 for(let n=0;n<22;n++)L(P,fx,fy,9,1.9,n/22*TAU,n%2?'#f8d020':'#f0c010',0);Bb(P,fx,fy,3,3,'#e8a808',0);
 Bb(P,gx,gy,2.4,2.4,'#8a7a50',1);for(let n=0;n<26;n++){const an=n/26*TAU;S(P,[[gx,gy],[gx+Math.cos(an)*11,gy+Math.sin(an)*11]],.8,'#fbfaf2',{br:1});Bb(P,gx+Math.cos(an)*12,gy+Math.sin(an)*12,1.5,1.5,'#ffffff',1)}
 if(f>0)for(let n=0;n<9;n++){const ph=(n/9+(1-a)*.8)%1,an=n/9*TAU,r=12+ph*34,x=gx+Math.cos(an)*r,y=gy+Math.sin(an)*r*.6-ph*14;S(P,[[x,y+3],[x,y]],.8,'#ffffff',{keep:1});Bb(P,x,y-1,2.2*f+.5,2.2*f+.5,'#fbfaf2',null)}
 return fin(P,o,t,77)},
/* Ribwort/greater plantain: tough oval ribbed leaves in a flat rosette, slender rat-tail spikes of tiny flowers */
plantain(t,w,a,o){const P=[],s=sw(t,1.2,.04),k=kick(a),f=bump(a);roots(P,t,w,10,'#5a4a38',3);
 for(let i=0;i<8;i++){const an=-PI/2+(i-3.5)*.42,len=26-Math.abs(i-3.5)*1.4;L(P,0,-3,len,14,an,i%2?'#4e9040':'#5aa048',null);for(const d of[-.12,0,.12])L(P,0,-3,len*.9,1.2,an+d,'#a8cf90',null)}
 [[-14,56,0],[1,68,1],[16,60,2]].forEach(([x,h,b],j)=>{const tx=x+s*(8+j*2)+k*(j-1)*2,ty=-h;S(P,[[x*.5,-6],[x+s*3,-h*.5],[tx,ty+22]],2,'#7a9a58',{br:b});S(P,[[tx,ty+22],[tx,ty]],3.4,'#7a5a2e',{br:b});for(let n=0;n<10;n++){Bb(P,tx-1.4,ty+2+n*2,1.6,1.2,'#b8a468',b);Bb(P,tx+1.4,ty+3+n*2,1.6,1.2,'#9a8648',b)}});
 if(f>0)for(let n=0;n<6;n++){const ph=(n/6+(1-a)*.7)%1;Bb(P,(n-2.5)*9,-56-ph*14,1.5*f+.3,1.5*f+.3,'#c8b878',null)}
 return fin(P,o,t,73)},
/* Butterfly bush growing out of a brick wall crack: arching shoots, silvery lance leaves, purple flower cones, butterflies */
buddleia(t,w,a,o){const P=[],s=sw(t,1.2,.05),k=kick(a),f=bump(a);roots(P,t,w,12,'#5a4a38',3);
 Bb(P,0,-6,36,10,'#9a5a46',null);Bb(P,-8,-8,22,6,'#b56e58',null);for(let i=0;i<4;i++)S(P,[[-34+i*18,-3],[-34+i*18+9,-3]],1.2,'#c8b8a8',{keep:1});for(let i=0;i<3;i++)S(P,[[-26+i*18,-10],[-26+i*18+9,-10]],1.2,'#c8b8a8',{keep:1});
 [[-22,-60,0],[0,-72,1],[22,-56,2],[-8,-50,3]].forEach(([ex,ey,b],j)=>{const tx=ex+s*10,wv=Math.sin(t*1.4+j)*2;S(P,[[ex*.2,-10],[ex*.7+s*4,ey*.6-8],[tx,ey]],2.6,'#6a5a46',{br:b});
  for(let n=1;n<7;n++){const f2=n/7,bx=ex*.2+(tx-ex*.2)*f2,by=-10+(ey+10)*f2;L(P,bx,by,14,4.2,-PI/2-1,'#8aa690',b);L(P,bx,by,14,4.2,-PI/2+1,'#9ab6a0',b)}
  for(let n=0;n<9;n++){const y=ey-n*3.4,wd=Math.max(1.4,4.4-n*.42);Bb(P,tx-wd+wv,y,2.6,2.2,n%2?'#8a52c8':'#a468dc',b);Bb(P,tx+wd+wv,y-1.2,2.6,2.2,n%2?'#a468dc':'#8a52c8',b)}});
 for(let j=0;j<2;j++){const bx=(j?20:-18)+Math.cos(t*1.3+j*3)*8+(f>0?f*(j?10:-10):0),by=-62+Math.sin(t*2+j)*5-f*8,fl=Math.sin(t*14+j)*.7;L(P,bx,by,6+fl*2,4,-PI/2-1.1,'#f08a20',null);L(P,bx,by,6+fl*2,4,-PI/2+1.1,'#f6a838',null);Bb(P,bx,by,.8,2.4,'#2a1a10',null)}
 if(f>0)for(let n=0;n<7;n++){const ph=(n/7+(1-a)*.7)%1,an=n/7*TAU;Bb(P,Math.cos(an)*(16+ph*30),-60+Math.sin(an)*(10+ph*8)-ph*12,1.9*f+.4,1.9*f+.4,'#c8a0f0',null)}
 return fin(P,o,t,81)},
/* Virginia creeper: climbs a brick pillar on forked tendrils, five-fingered leaves turning from green to red; tendrils lash out when it grabs */
creeper(t,w,a,o){const P=[],s=sw(t,1.1,.04),k=kick(a),f=bump(a);roots(P,t,w,10,'#5a4a38',3);
 brick(P,-4,15,62,'#8e5440','#a8685a','#c8b8a8');
 for(let j=0;j<3;j++){const x0=-12+j*10;S(P,[[x0,-2],[x0+Math.sin(j*2)*8,-22],[x0-4+j*3,-44],[x0+Math.cos(j)*6,-64]],2.4,'#6a4a30',{br:j})}
 for(let i=0;i<20;i++){const u=H(i*1.7),v=H(i*2.9+.3),x=(u-.5)*36+s*v*4,y=-6-v*58,c=['#c8402a','#d85a2a','#a83a2a','#5a9a3e','#e07a30'][i%5];for(let q=0;q<5;q++)L(P,x,y,8.4,2.8,-PI/2+(q-2)*.58+(H(i)-.5)*.3,c,i%3)}
 for(let j=0;j<3;j++){const y=-20-j*12,r=8+k*34+Math.sin(t*3+j)*1.5;S(P,[[10,y],[10+r*.55,y-5-k*8],[10+r,y+2-k*5]],1.6,'#6a4a30',{keep:1});if(k>.05)S(P,[[10+r,y+2-k*5],[10+r+4,y-2-k*5],[10+r+2,y-5-k*5]],1.3,'#6a4a30',{keep:1})}
 if(f>0)for(let n=0;n<5;n++){const ph=(n/5+(1-a)*.6)%1;L(P,18+ph*34,-30-n*6+ph*10,7,3,ph*5+n,n%2?'#d85a2a':'#c8402a',null)}
 return fin(P,o,t,67)},
/* Pavement moss (Bryum argenteum): silvery-green tight cushions filling the crack between slabs, tiny nodding brown capsules */
pavemoss(t,w,a,o){const P=[],s=sw(t,1,.03),k=kick(a),f=bump(a);roots(P,t,w,14,'#4a4a48',2);
 Bb(P,-22,-5,26,6,'#8a8a88',null);Bb(P,26,-5,22,6,'#7a7a78',null);Bb(P,-22,-9,20,3.4,'#a8a8a4',null);Bb(P,26,-9,16,3,'#989894',null);Bb(P,2,-3,6,5,'#2a2a28',null);
 for(let i=0;i<22;i++){const x=-18+i*1.9+(H(i)-.5)*3,y=-6-H(i*2)*5;Bb(P,x,y,3.4+H(i)*2,2.6+H(i*3)*1.6,['#8cb078','#a8c892','#c8dcb8','#7aa068'][i%4],null)}
 for(let i=0;i<9;i++){const x=-14+i*3.6,h=7+H(i)*7+k*5,tx=x+s*2+Math.sin(t*1.5+i)*.8;S(P,[[x,-8],[tx,-8-h]],1,'#c8a848',{keep:1});Bb(P,tx+1,-9-h,1.5,2.2,'#7a5028',null)}
 if(f>0)for(let n=0;n<6;n++){const ph=(n/6+(1-a)*.5)%1;Bb(P,(n-2.5)*6,-12-ph*14,1.2*f+.3,1.2*f+.3,'#e8f4d8',null)}
 return fin(P,o,t,29)},
/* Boston ivy: glossy three-lobed leaves plastered over a wall, red edges coming in, thin stems with sticky tendril pads */
bostonivy(t,w,a,o){const P=[],s=sw(t,1.1,.04),k=kick(a),f=bump(a);roots(P,t,w,10,'#5a4a38',3);
 brick(P,-2,16,64,'#9a5a46','#b4705a','#cdbfae');
 for(let j=0;j<3;j++){const x0=-12+j*11;S(P,[[x0,-2],[x0+Math.sin(j*2)*6,-24],[x0-3+j*3,-46],[x0+Math.cos(j)*5,-66]],2,'#5a3a28',{br:j})}
 for(let i=0;i<22;i++){const u=H(i*1.9),v=H(i*3.1+.3),x=(u-.5)*38+s*v*4,y=-6-v*62,c=['#3f8a3a','#4e9a44','#c8402a','#5aa84a','#e0702a'][i%5],a0=-PI/2+(H(i*5)-.5)*1.2;L(P,x,y,9,5.4,a0,c,i%3);L(P,x,y,7,3.4,a0-.9,c,i%3);L(P,x,y,7,3.4,a0+.9,c,i%3)}
 if(f>0)for(let n=0;n<5;n++){const r=(1-a)*30+n*3;L(P,16+r,-34+Math.sin(n*2)*12,6,3,r*.2+n,n%2?'#c8402a':'#4e9a44',null)}
 return fin(P,o,t,73)},
/* Tree of heaven: smooth grey trunk breaking out of a concrete slab, huge pinnate leaves, bunches of red-orange winged seeds */
treeheaven(t,w,a,o){const P=[],s=sw(t,1,.03),k=kick(a),f=bump(a);
 Bb(P,0,-4,36,8,'#8a8a88',null);Bb(P,-10,-7,22,5,'#a6a6a2',null);S(P,[[-24,-2],[-14,-9]],1.4,'#4a4a48',{keep:1});S(P,[[16,-3],[24,-10]],1.4,'#4a4a48',{keep:1});
 for(const [x0,x1] of[[-1,-12],[1,12]])S(P,[[x0*3,-4],[x1,0]],5,'#7a7468',{keep:1});
 S(P,[[0,-2],[-3,-50],[3,-100],[0,-136]],15,'#8e867a',{br:0});for(let i=0;i<10;i++)S(P,[[-4,-14-i*12],[4,-14-i*12-1]],1,'#6a6258',{keep:1});S(P,[[-3,-8],[-4,-120]],3,'#aaa296',{keep:1});
 S(P,[[0,-118],[-14,-140],[-26,-156]],7,'#8e867a',{br:1});S(P,[[2,-122],[16,-142],[30,-156]],7,'#8e867a',{br:2});S(P,[[1,-134],[0,-156],[6,-170]],6,'#8e867a',{br:3});
 [[-26,-156,-1,1],[30,-156,1,2],[6,-170,0,3],[-10,-164,-1,3]].forEach(([x,y,d,b],j)=>{const dx=s*14+d*k*4,len=36;S(P,[[x,y],[x+dx+d*len*.5,y-10+Math.sin(t*1.5+j)*2],[x+dx+d*len,y+22]],2.4,'#7a9a4a',{br:b});
  for(let n=1;n<9;n++){const f2=n/9,bx=x+(dx+d*len)*f2,by=y-Math.sin(f2*PI)*10+f2*22*f2;L(P,bx,by,13-f2*4,3.8,d>=0?.9:PI-.9,'#4e8a3a',b);L(P,bx,by,13-f2*4,3.8,d>=0?-.9:PI+.9,'#5e9a46',b)}
  for(let n=0;n<7;n++){const sx=x+d*8+(n-3)*3.2,sy=y+6+H(n+j)*8+Math.sin(t*2+n)*.8;S(P,[[sx,sy],[sx,sy-4]],.8,'#8a6a3a',{keep:1});L(P,sx,sy+3,7,2.6,PI/2+.3*(n%2?1:-1),n%2?'#e86a2a':'#f08a38',b)}});
 if(f>0)for(let n=0;n<7;n++){const ph=(n/7+(1-a)*.7)%1;L(P,-30+n*10+ph*40,-150+ph*40,8,3,ph*6+n,n%2?'#e86a2a':'#f08a38',null)}
 return fin(P,o,t,169)},
/* London plane: mottled flaking camouflage bark in grey, cream and olive, huge maple-like leaves, spiky seed balls on strings */
londonplane(t,w,a,o){const P=[],s=sw(t,.9,.025),k=kick(a),f=bump(a);
 for(const [x0,x1] of[[-1,-22],[0,-4],[1,24]])S(P,[[x0*5,-6],[x1,0]],10,'#8a8470',{keep:1});
 S(P,[[-2,-2],[-10,-40],[4,-84],[-2,-120]],34,'#9a9480',{br:0});
 for(let i=0;i<16;i++){const u=H(i*1.7),v=H(i*3.3+.2),x=-20+u*36-v*6,y=-8-v*104,c=['#d8d0a8','#7a8a58','#b8b098','#e8e2c4','#6a7a4a'][i%5];Bb(P,x,y,5+H(i)*5,3.4+H(i*2)*3.6,c,null)}
 peel(P,-4,-16,-4,-108,10,9,['#e8e2c4','#c8c0a0'],3.7,2.4);
 S(P,[[-8,-104],[-38,-130],[-64,-140]],15,'#8a8470',{br:1});S(P,[[2,-108],[36,-132],[66,-138]],15,'#8a8470',{br:2});S(P,[[-2,-116],[-6,-150],[8,-164]],12,'#8a8470',{br:3});
 [[-56,-152,34,20,1],[60,-150,34,19,2],[2,-178,44,23,3],[-30,-154,34,19,3],[34,-156,34,19,3]].forEach(([x,y,rx,ry,b],i)=>{const dx=s*(-y/5);pad(P,x+dx,y,rx,ry,'#4e7a32','#68943e',['#84b04c','#78a444','#92bc58','#6a9a3c'],i*5.1,b,22,12,6.4);
  for(let n=0;n<3;n++){const px=x+dx-rx*.5+n*rx*.5,py=y+ry*.4,sw2=Math.sin(t*1.5+i+n)*1.5+k*(n-1)*2;S(P,[[px,py],[px+sw2,py+14]],1,'#6a5a3a',{br:b});Bb(P,px+sw2,py+17,4.4,4.4,'#8a6a3a',b);for(let q=0;q<8;q++)Bb(P,px+sw2+Math.cos(q*.78)*4.6,py+17+Math.sin(q*.78)*4.6,.9,.9,'#6a4a2a',b)}});
 if(f>0)for(let n=0;n<7;n++){const ph=(n/7+(1-a)*.7)%1;Bb(P,-40+n*14+ph*10,-150+ph*70,1.8*f+.4,1.8*f+.4,'#e8e2c4',null)}
 return fin(P,o,t,189)},
/* Ivy-clad lamppost: cast-iron post and curved arm, ivy spiralling up it, a warm lamp that still glows and flares when it mends */
ivylamp(t,w,a,o){const P=[],s=sw(t,1,.02),k=kick(a),f=bump(a);
 Bb(P,0,-4,16,5,'#2a2a2e',null);Bb(P,0,-10,10,6,'#3a3a40',null);Bb(P,0,-16,6,5,'#2a2a2e',null);
 S(P,[[0,-12],[0,-100],[0,-150]],7,'#34343a',{br:0});S(P,[[-1.4,-14],[-1.4,-146]],1.6,'#5a5a64',{keep:1});for(const y of[-60,-110])Bb(P,0,y,6,2.4,'#2a2a2e',null);
 S(P,[[0,-150],[8,-172],[26,-170]],5,'#34343a',{br:1});Bb(P,26,-164,7.6,5,'#2a2a2e',1);
 const gl=.5+.5*Math.sin(t*2.2)+f*1.1;Bb(P,26,-160,16+gl*3,14+gl*3,'#fff2b0',null);Bb(P,26,-160,11,10,'#ffe070',1);Bb(P,26,-160,6,6,'#fffbe0',1);S(P,[[18,-154],[34,-154]],1.4,'#4a4a50',{keep:1});
 for(let r=0;r<2;r++){const ph=r*PI;S(P,[[Math.sin(ph)*5,-10],[Math.sin(ph+1.4)*7,-50],[Math.sin(ph+2.6)*7,-90],[Math.sin(ph+4)*7,-130]],3,'#3a6a34',{br:r?4:5})}
 for(let i=0;i<34;i++){const y=-14-i*4,x=Math.sin(i*.62+(i%2?PI:0))*8+s*y*-.08,an=(i%2?0:PI)+(H(i)-.5)*.6;L(P,x,y,7.4+(H(i*2)*3),4.4,an+(i%2?-.5:.5),i%3?'#2f6a30':i%2?'#3f7e3c':'#245a2a',i%5<2?4:5);L(P,x,y,5,1,an,'#a8d098',i%5<2?4:5)}
 for(let n=0;n<4;n++){const x=Math.cos(t*.6+n*1.6)*(4+n),y=-150+Math.sin(t*.7+n)*3;L(P,26+(n-1.5)*3,-176+x*.2,8,4,-PI/2+(n-1.5)*.7,'#2f6a30',1)}
 for(let n=0;n<7;n++){const ph=(t*.35+n/7)%1;Bb(P,26+Math.cos(n*2.1)*(10+ph*22),-160+Math.sin(n*2.1)*(8+ph*12)-ph*10,1.4*(1-ph)+.3,1.4*(1-ph)+.3,'#fff2b0',null)}
 if(f>0)for(let n=0;n<8;n++){const ph=(n/8+(1-a)*.8)%1,an=n/8*TAU;Bb(P,26+Math.cos(an)*(14+ph*34),-160+Math.sin(an)*(12+ph*22),2.4*f+.5,2.4*f+.5,'#fff7c0',null)}
 return fin(P,o,t,173)}
};
const PROJ={
 bostonivy(c,x,y,sc,f){c.save();c.translate(x,y);c.scale(sc,sc);c.rotate(f*10);for(let i=0;i<3;i++){c.save();c.rotate((i-1)*.9);c.beginPath();c.ellipse(4,0,4.6,2.4,0,0,TAU);c.fillStyle=i===1?'#c8402a':'#4e9a44';c.fill();c.restore()}c.restore()},
 treeheaven(c,x,y,sc,f){c.save();c.translate(x,y);c.scale(sc,sc);c.rotate(f*20);c.beginPath();c.ellipse(-4,0,6,2.6,0,0,TAU);c.fillStyle='#e86a2a';c.fill();c.beginPath();c.ellipse(1.6,0,2,2.2,0,0,TAU);c.fillStyle='#8a4a22';c.fill();c.restore()}
};
return {PL,PROJ}})();

const RART={},RPROJ={};
for(const k in R15.PL){RART[k]=1;DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);const q=GSC[k]||1;if(q!==1)c.scale(q,q);pieces(c,R15.PL[k](t,w,a,o||{}),d)}}
for(const k in R15.PROJ)RPROJ[k]=R15.PROJ[k];
for(const k in R16.PL){RART[k]=1;DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);const q=GSC[k]||1;if(q!==1)c.scale(q,q);pieces(c,R16.PL[k](t,w,a,o||{}),d)}}
for(const k in R16.PROJ)RPROJ[k]=R16.PROJ[k];
for(const k in R17.PL){RART[k]=1;DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);const q=GSC[k]||1;if(q!==1)c.scale(q,q);pieces(c,R17.PL[k](t,w,a,o||{}),d)}}
for(const k in R17.PROJ)RPROJ[k]=R17.PROJ[k];
for(const k in R18.PL){RART[k]=1;DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);const q=GSC[k]||1;if(q!==1)c.scale(q,q);pieces(c,R18.PL[k](t,w,a,o||{}),d)}}
for(const k in R18.PROJ)RPROJ[k]=R18.PROJ[k];
for(const k in R19.PL){RART[k]=1;DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);const q=GSC[k]||1;if(q!==1)c.scale(q,q);pieces(c,R19.PL[k](t,w,a,o||{}),d)}}
for(const k in R19.PROJ)RPROJ[k]=R19.PROJ[k];
for(const k in R20.PL){RART[k]=1;DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);const q=GSC[k]||1;if(q!==1)c.scale(q,q);pieces(c,R20.PL[k](t,w,a,o||{}),d)}}
for(const k in R20.PROJ)RPROJ[k]=R20.PROJ[k];

Object.assign(AMETA,{meranti:{hb:300,ps:.4,lc:'#7a4e38'},merantiB:{hb:300,ps:.4,lc:'#7a1a18'},merantiF:{hb:300,ps:.4,lc:'#7a4e38'},antplant:{ps:1.7,hb:56,lc:'#8a6a42'},batflower:{ps:1.7,hb:100,lc:'#5a2a5e'},diamondpalm:{ps:1.7,hb:90,lc:'#2f7a3a'},tongkat:{ps:1.7,hb:130,lc:'#d83a2a'},fishtail:{ps:1.7,hb:140,lc:'#3a8a42'},staghorn:{ps:1.7,hb:100,lc:'#5aa84a'},belian:{hb:200,ps:.9,lc:'#26683c'},keruing:{hb:240,ps:.9,lc:'#c8a860'},gaharu:{hb:190,ps:.9,lc:'#2c6a44'}});
Object.assign(AMETA,{"kangaroopaw":{"ps":1.7,"hb":87,"lc":"#c8663a"},"flannel":{"ps":1.7,"hb":66,"lc":"#c8663a"},"desertpea":{"ps":1.7,"hb":58,"lc":"#c8663a"},"spinifex":{"ps":1.7,"hb":77,"lc":"#c8663a"},"bottlebrush":{"ps":1.7,"hb":93,"lc":"#c8663a"},"emubush":{"ps":1.7,"hb":61,"lc":"#c8663a"},"wattle":{"ps":0.9,"hb":161,"lc":"#c8663a"},"mallee":{"ps":0.9,"hb":197,"lc":"#c8663a"},"flametree":{"ps":0.9,"hb":195,"lc":"#c8663a"},"banksia":{"ps":0.4,"hb":194,"lc":"#c8663a"},"banksiaB":{"ps":0.4,"hb":194,"lc":"#c8663a"},"banksiaF":{"ps":0.4,"hb":194,"lc":"#c8663a"},"eelgrass":{"ps":1.7,"hb":75,"lc":"#2f8f9a"},"glasswort":{"ps":1.7,"hb":59,"lc":"#2f8f9a"},"sealavender":{"ps":1.7,"hb":66,"lc":"#2f8f9a"},"beachglory":{"ps":1.7,"hb":44,"lc":"#2f8f9a"},"mangfern":{"ps":1.7,"hb":53,"lc":"#2f8f9a"},"seaoats":{"ps":1.7,"hb":89,"lc":"#2f8f9a"},"avicennia":{"ps":0.9,"hb":156,"lc":"#2f8f9a"},"sonneratia":{"ps":0.9,"hb":151,"lc":"#2f8f9a"},"sheoak":{"ps":0.9,"hb":184,"lc":"#2f8f9a"},"neptune":{"ps":0.4,"hb":144,"lc":"#2f8f9a"},"neptuneB":{"ps":0.4,"hb":144,"lc":"#2f8f9a"},"neptuneF":{"ps":0.4,"hb":144,"lc":"#2f8f9a"},"swordfern":{"ps":1.7,"hb":39,"lc":"#1f4a36"},"redsorrel":{"ps":1.7,"hb":59,"lc":"#1f4a36"},"trillium":{"ps":1.7,"hb":76,"lc":"#1f4a36"},"salal":{"ps":1.7,"hb":64,"lc":"#1f4a36"},"huckleberry":{"ps":1.7,"hb":66,"lc":"#1f4a36"},"skunkcabbage":{"ps":1.7,"hb":71,"lc":"#1f4a36"},"douglasfir":{"ps":0.9,"hb":241,"lc":"#1f4a36"},"hemlock":{"ps":0.9,"hb":193,"lc":"#1f4a36"},"bigleafmaple":{"ps":0.9,"hb":185,"lc":"#1f4a36"},"sequoia":{"ps":0.4,"hb":260,"lc":"#1f4a36"},"sequoiaB":{"ps":0.4,"hb":260,"lc":"#1f4a36"},"sequoiaF":{"ps":0.4,"hb":260,"lc":"#1f4a36"},"edelweiss":{"ps":2.12,"hb":59,"lc":"#3a6aa8"},"gentian":{"ps":1.69,"hb":65,"lc":"#3a6aa8"},"saxifrage":{"ps":2.0,"hb":55,"lc":"#3a6aa8"},"snowlotus":{"ps":2.19,"hb":56,"lc":"#3a6aa8"},"vegsheep":{"ps":1.72,"hb":42,"lc":"#3a6aa8"},"primula":{"ps":1.76,"hb":66,"lc":"#3a6aa8"},"himjuniper":{"ps":1.08,"hb":101,"lc":"#3a6aa8"},"himbirch":{"ps":0.66,"hb":177,"lc":"#3a6aa8"},"polylepis":{"ps":0.7,"hb":161,"lc":"#3a6aa8"},"bristlecone":{"ps":0.4,"hb":206,"lc":"#3a6aa8"},"bristleconeB":{"ps":0.4,"hb":206,"lc":"#3a6aa8"},"bristleconeF":{"ps":0.4,"hb":206,"lc":"#3a6aa8"},"lavender":{"ps":1.6,"hb":67,"lc":"#c8683a"},"rosemary":{"ps":1.98,"hb":68,"lc":"#c8683a"},"cistus":{"ps":2.16,"hb":69,"lc":"#c8683a"},"restio":{"ps":1.1,"hb":96,"lc":"#c8683a"},"pelargonium":{"ps":2.02,"hb":68,"lc":"#c8683a"},"erica":{"ps":2.05,"hb":64,"lc":"#c8683a"},"corkoak":{"ps":0.73,"hb":175,"lc":"#c8683a"},"carob":{"ps":0.73,"hb":164,"lc":"#c8683a"},"aleppo":{"ps":0.62,"hb":158,"lc":"#c8683a"},"olive":{"ps":0.4,"hb":163,"lc":"#c8683a"},"oliveB":{"ps":0.4,"hb":163,"lc":"#c8683a"},"oliveF":{"ps":0.4,"hb":163,"lc":"#c8683a"},"naupaka":{"ps":2.08,"hb":57,"lc":"#f0642a"},"hibiscus":{"ps":1.42,"hb":74,"lc":"#f0642a"},"lavacactus":{"ps":1.9,"hb":62,"lc":"#f0642a"},"hapuu":{"ps":2.38,"hb":42,"lc":"#f0642a"},"silversword":{"ps":1.23,"hb":106,"lc":"#f0642a"},"lichencrust":{"ps":1.9,"hb":27,"lc":"#f0642a"},"scalesia":{"ps":0.61,"hb":188,"lc":"#f0642a"},"koa":{"ps":0.66,"hb":187,"lc":"#f0642a"},"sandalwood":{"ps":0.86,"hb":153,"lc":"#f0642a"},"opuntia":{"ps":0.4,"hb":226,"lc":"#f0642a"},"opuntiaB":{"ps":0.4,"hb":231,"lc":"#f0642a"},"opuntiaF":{"ps":0.4,"hb":226,"lc":"#f0642a"},"coneflower":{"ps":1.98,"hb":72,"lc":"#d8b04a"},"blackeyed":{"ps":1.79,"hb":76,"lc":"#d8b04a"},"compass":{"ps":0.83,"hb":140,"lc":"#d8b04a"},"prairiesmoke":{"ps":1.89,"hb":68,"lc":"#d8b04a"},"milkweed":{"ps":1.58,"hb":79,"lc":"#d8b04a"},"switchgrass":{"ps":0.89,"hb":116,"lc":"#d8b04a"},"cottonwood":{"ps":0.61,"hb":204,"lc":"#d8b04a"},"bluestem":{"ps":0.68,"hb":174,"lc":"#d8b04a"},"osage":{"ps":0.78,"hb":159,"lc":"#d8b04a"},"buroak":{"ps":0.4,"hb":195,"lc":"#d8b04a"},"buroakB":{"ps":0.4,"hb":195,"lc":"#d8b04a"},"buroakF":{"ps":0.4,"hb":195,"lc":"#d8b04a"},"sealettuce":{"ps":1.85,"hb":37,"lc":"#1a4a7a"},"sargassum":{"ps":1.87,"hb":59,"lc":"#1a4a7a"},"coralline":{"ps":2.24,"hb":39,"lc":"#1a4a7a"},"dulse":{"ps":1.97,"hb":41,"lc":"#1a4a7a"},"seagrapes":{"ps":2.14,"hb":51,"lc":"#1a4a7a"},"seapalm":{"ps":2.16,"hb":56,"lc":"#1a4a7a"},"bullkelp":{"ps":0.75,"hb":177,"lc":"#1a4a7a"},"rockweed":{"ps":1.21,"hb":75,"lc":"#1a4a7a"},"elkhorn":{"ps":0.62,"hb":181,"lc":"#1a4a7a"},"giantkelp":{"ps":0.4,"hb":260,"lc":"#1a4a7a"},"giantkelpB":{"ps":0.4,"hb":260,"lc":"#1a4a7a"},"giantkelpF":{"ps":0.4,"hb":260,"lc":"#1a4a7a"},"dandelion":{"ps":1.74,"hb":77,"lc":"#5ab04a"},"plantain":{"ps":1.79,"hb":73,"lc":"#5ab04a"},"buddleia":{"ps":1.21,"hb":81,"lc":"#5ab04a"},"creeper":{"ps":1.74,"hb":67,"lc":"#5ab04a"},"pavemoss":{"ps":1.58,"hb":29,"lc":"#5ab04a"},"bostonivy":{"ps":1.62,"hb":73,"lc":"#5ab04a"},"treeheaven":{"ps":0.68,"hb":169,"lc":"#5ab04a"},"londonplane":{"ps":0.59,"hb":189,"lc":"#5ab04a"},"ivylamp":{"ps":0.68,"hb":173,"lc":"#5ab04a"},"kudzu":{"ps":0.4,"hb":181,"lc":"#5ab04a"},"kudzuB":{"ps":0.4,"hb":181,"lc":"#5ab04a"},"kudzuF":{"ps":0.4,"hb":181,"lc":"#5ab04a"}});
DRAW.driftbloom=(c,t,w,a,d)=>{DBART.J.draw(c,t,w,a,d,pieces)};Object.assign(AMETA,{driftbloom:{hb:330,ps:.38,lc:'#b8c44a'}});
DRAW.campion=(c,t,w,a,d)=>{c.scale(1.3,1.3);pieces(c,SEC910.PL.campion(t,w,a),d)};
DRAW.trex=(c,t,w,a,d,o)=>{c.scale(2,2);pieces(c,SEC910.PL.trex(t,w,a,o||{}),d)};
DRAW.serayaSapling=(c,t,w,a,d,o)=>{c.scale(.3,.3);DRAW.shorea(c,t,w,a,d,o)};
DRAW.mire=(c,t,w,a,d,st)=>{c.scale(2,2);pieces(c,G6ART.mire(t,w,a,(st&&st.monsoon)||0),d)};
for(const k in G4ART.PL)DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);pieces(c,G4ART.PL[k](t,w,a,o||{}),d)};DRAW.oasis=(c,t,w,a,d)=>{c.rotate(a*.02);c.scale(1.5,1.5);pieces(c,G4ART.oasis(t,w,a),d)};for(const [k,v] of[['baobab',0],['baobabB',1],['baobabF',2]])DRAW[k]=(c,t,w,a,d)=>{c.rotate(a*.03);c.scale(1.45,1.45);pieces(c,G4ART.baobab(t,w,a,v),d)};for(const k in G3ART.PL)DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);pieces(c,G3ART.PL[k](t,w,a,o||{}),d)};for(const [k,v] of[['sakura',0],['sakuraB',1],['sakuraF',2]])DRAW[k]=(c,t,w,a,d)=>{c.rotate(a*.04);pieces(c,G3ART.sakura(t,w,a,v),d)};DRAW.catsugi=(c,t)=>{c.scale(1.15,1.15);CATART.draw(c,t)};for(const k in G2ART.PL)DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);pieces(c,G2ART.PL[k](t,w,a,o||{}),d)};for(const [k,v] of[['fig',0],['figB',1],['figF',2]])DRAW[k]=(c,t,w,a,d)=>{c.rotate(a*.04);c.scale(1.95,1.95);pieces(c,G2ART.fig(t,w,a,v),d)};for(const k of['rajah','sundew','moringa','ixora','noni'])DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.1);pieces(c,XART.PL[k](t,w,a,o||{}),d)};for(const [k,v] of[['shorea',0],['shoreaB',2],['shoreaF',1]])DRAW[k]=(c,t,w,a,d)=>{c.rotate(a*.05);pieces(c,XART.PL.shoreaV(t,w,a,v),d)};DRAW.rimba=(c,t,w,a,d)=>{c.scale(1.3,1.3);XART.necro(c,t,w,a,d)};for(const k in ART.DRAW30)DRAW[k]=ART.DRAW30[k];for(const k in ART.AMETA30)if(P[k]&&!AMETA[k])Object.assign(P[k],ART.AMETA30[k]);PL.pulaiSeed=ART.PL.seedling;PL.ketapangB=(t,w,a)=>ART.PL.ketapangV(t,w,a,2);PL.ketapangF=(t,w,a)=>ART.PL.ketapangV(t,w,a,1);for(const [k,z] of[['ketapang',2.25],['ketapangB',2.25],['ketapangF',2.25]])if(DRAW[k]){const o=DRAW[k];DRAW[k]=(c,t,w,a,d,x)=>{c.scale(z,z);o(c,t,w,a,d,x)}}
/* Garden 21 art: the ketapang family (Terminalia), paper cut-out */
