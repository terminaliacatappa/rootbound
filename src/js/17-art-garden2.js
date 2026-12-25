/*§§ =========================================================================
   17. Art: Garden 2 plants    (src/js/17-art-garden2.js)
   Ten plants from wider Asia.
   ========================================================================= §§*/
/* =====================================================================
   Rootbound art: art/garden2.js (Programmer, 2026-12-18)
   Garden 2 banner: 10 plants from wider Asia. Faceless, paper cut-out,
   built from the game's leaf/stem/blob/flower pieces.
   Holy Basil, Tea Bush, Chrysanthemum, Korean Ginseng, Sacred Lotus,
   Tree Peony, Neem, Deodar Cedar, Ginkgo, and the Mythic Weeping Fig
   (Ficus benjamina) in 3 versions: v0 normal, v1 aerial roots, v2 figs.
   ===================================================================== */
const G2ART=(()=>{const PI=Math.PI,H=x=>{const v=Math.sin(x*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
const L=(P,x,y,len,wid,ang,col,br)=>P.push({k:'leaf',x,y,len,wid,ang,col,br});
const S=(P,pts,w,col,ex)=>P.push(Object.assign({k:'stem',pts,w,col},ex||{}));
const Bb=(P,x,y,rx,ry,col,br)=>P.push({k:'blob',x,y,rx,ry,col,br});
const F=(P,x,y,r,col,c2,br)=>P.push({k:'flower',x,y,r,col,c2,br});
const roots=(P,t,w,sp,col,len=6)=>{const k=Math.sin(t*8)*(w?3:0);for(const [x0,x1] of[[-1,-sp+k],[0,k*.3],[1,sp-k]])S(P,[[x0,-len],[x1,0]],2.4,col,{keep:1})};
const sw=(t,f=1.5,a=.05)=>Math.sin(t*f)*a;
const G=['#2e8a3a','#3a9c44','#27783a'];
const PL={
/* Holy Basil (tulsi): purple stems, small leaves, purple flower spikes */
tulsi(t,w,a){const P=[],s=sw(t,2,.06);roots(P,t,w,5,'#6a3a5a',4);
 for(const [x,h,br] of[[-5,26,1],[1,32,2],[6,24,3]]){S(P,[[0,-4],[x,-h*.5],[x+s*20,-h]],1.6,'#6a3a6a',{br});
  for(let i=0;i<4;i++){const y=-h*(.35+i*.15);L(P,x+s*12*i/3,y,7,3.4,-.4+s,i%2?'#4f8a3a':'#3f7a34',br);L(P,x+s*12*i/3,y,7,3.4,PI+.4+s,i%2?'#3f7a34':'#4f8a3a',br)}
  for(let j=0;j<4;j++)Bb(P,x+s*20,-h-2-j*3,1.6,1.6,'#a85ab8',br)}
 return P},
/* Tea Bush: a dense rounded bush of glossy dark leaves, a few white flowers */
tea(t,w,a){const P=[],s=sw(t,1.3,.04);roots(P,t,w,8,'#6a4a2a',4);
 S(P,[[0,-4],[-4,-14]],3,'#6a4a2a',{keep:1});S(P,[[0,-4],[5,-16]],3,'#6a4a2a',{keep:1});
 Bb(P,0,-20,18,14,'#185c2a',null);Bb(P,-8,-24,11,9,'#1f6a32',null);Bb(P,9,-22,11,9,'#2a7a3a',null);Bb(P,0,-28,10,7,'#2a7a3a',null);for(let i=0;i<46;i++){const an=H(i)*PI*2,r=4+H(i*3)*15,x=Math.cos(an)*r*1.3,y=-22+Math.sin(an)*r*.85;L(P,x,y,9,3.8,an+s+(H(i*5)-.5),['#1f6a32','#2a7a3a','#185c2a'][i%3],i%4)}
 for(const [x,y,br] of[[-10,-30,0],[8,-34,1],[2,-14,2],[14,-22,3]])F(P,x,y,3,'#fffdf2','#f2d24a',br);return P},
/* Chrysanthemum: upright stems with big golden pompom flowers */
mum(t,w,a){const P=[],s=sw(t,1.7,.05);roots(P,t,w,5,'#5a6a3a',4);
 for(const [x,h,col,br] of[[-7,34,'#f2b81f',1],[2,44,'#f6c83a',2],[9,30,'#e89a1a',3]]){S(P,[[0,-4],[x,-h+4]],1.6,'#4f7a34',{br});
  L(P,x*.5,-h*.45,9,4,PI*.9+s,'#3f7a34',br);L(P,x*.5,-h*.6,9,4,.1+s,'#4f8a3a',br);
  const cx=x+s*14,cy=-h;for(let j=0;j<14;j++){const an=j/14*PI*2;L(P,cx,cy,7,2,an,col,br)}for(let j=0;j<8;j++){const an=j/8*PI*2+.2;L(P,cx,cy,4.5,1.8,an,'#ffd86a',br)}Bb(P,cx,cy,2.4,2.4,'#c87a10',br)}
 return P},
/* Korean Ginseng: whorl of five-leaflet leaves on a short stem, cluster of red berries */
ginseng(t,w,a){const P=[],s=sw(t,1.6,.05);roots(P,t,w,5,'#c8a070',4);Bb(P,0,-3,5,3,'#e0c090',null);
 S(P,[[0,-4],[s*20,-26]],1.6,'#5a7a3a',{keep:1});
 for(let i=0;i<3;i++){const an=-PI/2+(i-1)*1.1+s,ex=s*20+Math.cos(an)*12,ey=-24+Math.sin(an)*8;S(P,[[s*20,-24],[ex,ey]],1.1,'#5a7a3a',{br:i});
  for(let j=0;j<5;j++)L(P,ex,ey,9-Math.abs(j-2)*1.5,3,an+(j-2)*.45,G[j%3],i)}
 for(let j=0;j<8;j++)Bb(P,s*20+(H(j)-.5)*6,-36+H(j*3)*-5,1.8,1.8,j%2?'#d02a2a':'#e8402a',3);return P},
/* Sacred Lotus: big round pads and a pink flower on a tall stalk */
lotus(t,w,a){const P=[],s=sw(t,1.2,.04);roots(P,t,w,10,'#6a7a4a',3);
 for(const [x,y,r,br] of[[-12,-10,13,1],[11,-16,11,2],[-2,-26,10,3]]){S(P,[[0,-3],[x,y]],1.6,'#5a8a3a',{br});Bb(P,x,y,r,r*.42,'#3f9a4a',br);Bb(P,x,y-1,r*.85,r*.3,'#5ab05a',br);Bb(P,x,y-1,1.4,1,'#2f7a3a',br)}
 S(P,[[0,-3],[2,-24],[4+s*16,-46]],1.6,'#5a8a3a',{br:4});const fx=4+s*16,fy=-48;
 for(let j=0;j<7;j++){const an=-PI/2+(j-3)*.4;L(P,fx,fy+5,12,4.2,an,j%2?'#f08ab0':'#f6a8c8',4)}Bb(P,fx,fy-3,3.2,2,'#f2d24a',4);return P},
/* Tree Peony: woody shrub with huge layered pink flowers */
peony(t,w,a){const P=[],s=sw(t,1.4,.05);roots(P,t,w,7,'#6a4a2a',4);
 S(P,[[0,-4],[-8,-24]],2.4,'#6a4a2a',{keep:1});S(P,[[0,-4],[8,-28]],2.4,'#6a4a2a',{keep:1});S(P,[[0,-4],[0,-34]],2.2,'#6a4a2a',{keep:1});
 for(let i=0;i<16;i++){const an=H(i)*PI*2,r=6+H(i*7)*12;L(P,Math.cos(an)*r,-24+Math.sin(an)*r*.7,10,3.6,an+s,G[i%3],i%3)}
 for(const [x,y,R,br] of[[-10,-32,7,0],[9,-36,8,1],[0,-44,6.5,2]]){for(let j=0;j<9;j++){const an=j/9*PI*2;Bb(P,x+Math.cos(an)*R*.55,y+Math.sin(an)*R*.4,R*.55,R*.45,j%2?'#f27aa8':'#e85a92',br)}Bb(P,x,y,R*.6,R*.45,'#ff9ac0',br);Bb(P,x,y,R*.25,R*.2,'#ffd2e2',br)}
 return P},
/* Neem: a sturdy tree with feathery pinnate leaves and small yellow fruits */
neem(t,w,a){const P=[],s=sw(t,1.1,.04);roots(P,t,w,12,'#5a4430',7);
 S(P,[[0,-4],[-2,-50],[0,-78]],7,'#6a5038',{keep:1});S(P,[[-1,-56],[-26,-86]],3.4,'#6a5038',{br:1});S(P,[[0,-62],[24,-92]],3.4,'#6a5038',{br:2});S(P,[[0,-76],[-2,-104]],3,'#6a5038',{br:3});
 for(const [bx,by,br] of[[-26,-86,1],[24,-92,2],[-2,-104,3],[-14,-74,1],[14,-78,2],[8,-100,3],[-20,-98,1]]){for(let k=0;k<3;k++){const an=-PI/2+(k-1)*.9+s,ex=bx+Math.cos(an)*16,ey=by+Math.sin(an)*12;S(P,[[bx,by],[ex,ey]],.9,'#4a6a2a',{br});
   for(let j=0;j<5;j++){const f=(j+1)/6;L(P,bx+(ex-bx)*f,by+(ey-by)*f,6,2,an+1.2,G[j%3],br);L(P,bx+(ex-bx)*f,by+(ey-by)*f,6,2,an-1.2,G[(j+1)%3],br)}}}
 for(let j=0;j<6;j++)Bb(P,-18+H(j)*36,-82-H(j*3)*20,1.8,2.4,'#e8c83a',j%4);return P},
/* Deodar Cedar: tall cone of drooping blue-green tiers, upright barrel cones */
deodar(t,w,a){const P=[],s=sw(t,1,.03);roots(P,t,w,12,'#5a4030',7);
 S(P,[[0,-4],[0,-140]],6,'#6a4a32',{keep:1});
 for(let i=0;i<8;i++){const y=-22-i*15,wd=46-i*5,br=i%4;for(const d of[-1,1]){S(P,[[0,y],[d*wd*.55,y+3],[d*wd,y+9]],1.6,'#5a4a32',{br});
   for(let j=0;j<6;j++){const f=(j+1)/6;L(P,d*wd*f,y+2+f*7,9,2.6,PI/2+d*(.6+s),j%2?'#3a6a5a':'#2f5a4e',br)}}}
 L(P,0,-140,12,3,-PI/2+s*2,'#3a6a5a',3);
 for(const [x,y,br] of[[-16,-62,1],[18,-82,2],[-10,-98,3]])Bb(P,x,y,2.6,4.2,'#8a6a3a',br);return P},
/* Ginkgo: an ancient tree with fan-shaped leaves, a few turning gold */
ginkgo(t,w,a){const P=[],s=sw(t,1.1,.035);roots(P,t,w,14,'#5a4a3a',8);
 S(P,[[0,-4],[-3,-60],[0,-118]],9,'#7a6650',{keep:1});
 for(const [x0,y0,x1,y1,br] of[[-2,-50,-34,-78,1],[0,-62,32,-86,2],[-1,-80,-28,-104,3],[0,-92,24,-114,1],[0,-104,-6,-130,2]])S(P,[[x0,y0],[x1,y1]],3.4,'#7a6650',{br});
 const fan=(x,y,an,col,br)=>{for(let j=0;j<3;j++)L(P,x,y,7,4.6,an+(j-1)*.35,col,br)};
 const BR=[[-2,-50,-34,-78],[0,-62,32,-86],[-1,-80,-28,-104],[0,-92,24,-114],[0,-104,-6,-130]];
 for(let i=0;i<46;i++){const b=BR[i%5],f=.35+H(i*5)*.65,x=b[0]+(b[2]-b[0])*f+(H(i*7)-.5)*7,y=b[1]+(b[3]-b[1])*f+(H(i*11)-.5)*7,br=i%4;fan(x,y,-PI/2+(H(i*3)-.5)*2+s,i%7===0?'#e8c03a':i%3?'#5aa040':'#4a9038',br)}
 for(let j=0;j<5;j++){const b=BR[j],f=.7;Bb(P,b[0]+(b[2]-b[0])*f,b[1]+(b[3]-b[1])*f+3,2,2.2,'#d8b860',j%4)}return P}
};
/* Weeping Fig (Ficus benjamina): an enormously thick, buttressed trunk,
   drooping curtains of small glossy leaves. v1 adds hanging aerial roots that
   reach the ground, v2 adds orange-red figs and visiting birds. */
function fig(t,w,a,v=0){const P=[],s=Math.sin(t*.9)*.03,sw2=d=>Math.sin(t*1.1+d)*.05,gr=['#2e8a3a','#3aa048','#246c30','#2a7a3a','#378f42'];
 const th=62,tw=34,twist=1,cy=-94,hh=32,cw=112,tc='#a89880',tl='#c4b49a',td='#8a7a64',br0=26;
 for(const [x0,x1,wd] of[[-46,-76,13],[-26,-50,11],[28,52,11],[48,78,13],[0,-22,9]])S(P,[[x0*.55,-th*.22],[x0*.9,-th*.05],[x1,0]],wd,td,{keep:1});
 const N=9;for(let j=0;j<N;j++){const y=-j*th/(N-1)-6,rx=tw*(1-.3*j/N)*(1+.06*Math.sin(j*1.9)),ry=th/N*1.1+3,x=Math.sin(j*.9)*twist;Bb(P,x,y,rx,ry,tc,null);Bb(P,x-rx*.38,y,rx*.34,ry*.9,tl,null);Bb(P,x+rx*.5,y,rx*.3,ry*.9,td,null)}
 for(let k=0;k<4;k++)S(P,[[-tw*.5+k*tw*.33,-6],[-tw*.45+k*tw*.3+(H(k)-.5)*5,-th*.8]],1.5,td,{keep:1});
 const rows=5;for(let r=0;r<rows;r++){const f=r/(rows-1),y=cy+hh*(1-2*f)*.9,wd=cw*Math.sqrt(Math.max(.15,1-Math.pow((y-cy)/hh,2)));const n=Math.max(2,Math.round(wd/18));for(let q=0;q<n;q++){const x=(q/(n-1)-.5)*2*wd+(H(r*9+q)-.5)*8;Bb(P,x,y+(H(q*3+r)-.5)*8,br0+H(q+r*5)*10,br0*.62,gr[(q+r)%5],(r+q)%4)}}
 Bb(P,0,-th+8,br0*1.1,br0*.7,gr[2],1);
 for(let i=0;i<30;i++){const an=H(i*2.3)*PI*2,rr=.35+H(i*5)*.65,x=Math.cos(an)*cw*rr,y=cy+Math.sin(an)*hh*rr*.9;for(let d=0;d<3;d++)L(P,x,y,6,2.7,an+d*2.1+s,gr[(i+d)%5],i%4)}
 const cur=26;for(let i=0;i<cur;i++){const f=i/(cur-1),x=(f-.5)*2*cw*.98+(H(i*7)-.5)*6,edge=Math.abs(f-.5)*2,y0=cy+hh*(.35+.5*(1-edge*edge))*.9-6,len=18+H(i*3)*34+(1-edge)*10;
  S(P,[[x,y0],[x+sw2(i)*len*.5,y0+len*.5],[x+sw2(i)*len,y0+len]],1.5,'#3a8a3a',{br:i%4});
  for(let d=1;d<=5;d++){const ff=d/5.5;L(P,x+sw2(i)*len*ff,y0+len*ff,5.6,2.4,PI/2+(d%2?.6:-.6),gr[(i+d)%5],i%4)}}
 if(v===1)for(const x of[-80,-46,46,80])S(P,[[x*.8,cy+hh*.5],[x*1.04+s*10,-th*.2],[x*1.1,0]],6,td,{keep:1});
 if(v===2){for(let i=0;i<16;i++)Bb(P,(H(i+3)-.5)*2*cw*.85,cy+(H(i+7)-.4)*hh*1.3,2.5,2.5,i%2?'#e8602a':'#d8402a',i%4);for(const [x,y,br] of[[-cw*.4,cy-hh-4,1],[cw*.45,cy-hh,2]]){Bb(P,x,y,4,2.6,'#3a3a4a',br);L(P,x,y,7,2.4,-2.7+Math.sin(t*14)*.5,'#2a2a3a',br);L(P,x,y,7,2.4,-.4-Math.sin(t*14)*.5,'#2a2a3a',br)}}
 return P}
return{PL,fig}})();

