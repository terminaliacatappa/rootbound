/*§§ =========================================================================
   32. Art: Garden 11 plants and World 11    (src/js/32-art-garden11.js)
   G11ART plants and W11ART (World 11) humans and background.
   ========================================================================= §§*/
const G11ART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+11.3)*43758.5453;return v-Math.floor(v)};
const L=(P,x,y,len,wid,ang,col,br)=>P.push({k:'leaf',x,y,len,wid,ang,col,on:br});
const S=(P,pts,w,col,ex)=>P.push(Object.assign({k:'stem',pts,w,col},ex||{}));
const Bb=(P,x,y,rx,ry,col,br)=>P.push({k:'blob',x,y,rx,ry,col,on:br});
const roots=(P,t,w,sp,col,len=6)=>{const k=Math.sin(t*8)*(w?3:0);for(const [x0,x1] of[[-1,-sp+k],[0,k*.3],[1,sp-k]])S(P,[[x0,-len],[x1,0]],2.4,col,{keep:1})};
const sw=(t,f=1.5,a=.05)=>Math.sin(t*f)*a;
const PL={
/* Ant Plant: a spiny swollen tuber with ant-holes, a few thin stems and small leaves, white flowers, ants walking on it */
antplant(t,w,a){const P=[],s=sw(t,1.1,.03);roots(P,t,w,12,'#6a5a3a',5);
 Bb(P,0,-14,22,17,'#8a6a42',null);Bb(P,-3,-18,16,11,'#a07c50',null);
 for(let i=0;i<12;i++){const an=-PI+i/11*PI,x=Math.cos(an)*19,y=-14+Math.sin(an)*14;S(P,[[x*.8,y*.8-1],[x*1.12,y*1.1-2]],2.2,'#5a4228',{keep:1})}
 for(let i=0;i<5;i++)ell0(P,-14+i*7,-12-H(i)*8,2.2,1.6,'#2a1a10');
 for(const [x,h,b] of[[-9,30,0],[0,40,1],[9,32,2]]){S(P,[[x*.4,-24],[x+s*8,-24-h]],3,'#6a7a3a',{br:b});const y=-24-h;for(const d of[-1,1])L(P,x+s*8,y,15,4.4,-PI/2+d*.95,'#4a9a44',b);L(P,x+s*8,y,16,4.6,-PI/2+s*.5,'#58aa4a',b);Bb(P,x+s*8+3,y+6,2.6,2.6,'#f4f0e0',b)}
 for(let i=0;i<3;i++){const ph=(t*.35+i/3)%1,x=-18+ph*36;Bb(P,x,-14-Math.sin(ph*PI)*15,1.5,1.2,'#2a1a10',null)}return P},
/* Bat Flower: black-purple blossom with two big wing bracts and long whiskers, over a clump of glossy leaves */
batflower(t,w,a){const P=[],s=sw(t,1.2,.04);roots(P,t,w,10,'#4a4a3a',5);
 for(const [x,an,len] of[[-8,-2.55,34],[8,-.6,34],[0,-1.9,38],[0,-1.25,36]])L(P,x*.4,-6,len,9,an,'#2f7a40',x>0?1:0);
 S(P,[[0,-4],[s*8,-44],[s*14,-60]],3.4,'#4a3a4a',{br:3});
 const fx=s*14,fy=-62;
 for(const d of[-1,1]){const an=-PI/2+d*.95+s*.4;L(P,fx,fy,40,17,an,'#e6dcc4',3);L(P,fx,fy,32,11,an,'#f6f0e0',3);for(const k of[-.22,0,.22])S(P,[[fx,fy],[fx+Math.cos(an+k)*27,fy+Math.sin(an+k)*27]],.8,'#7a4a8a',{on:3})}
 for(const d of[-1,1])L(P,fx,fy,18,6,-PI/2+d*.35,'#4a2060',3);
 Bb(P,fx,fy,7,6,'#1e0a22',3);Bb(P,fx,fy-1,4,3.4,'#4a2a50',3);
 for(let i=0;i<7;i++){const d=(i-3)*3.2,sg=Math.sin(t*2.2+i)*2.2;S(P,[[fx+d*.4,fy+3],[fx+d+sg,fy+22],[fx+d*1.7+sg*1.4,fy+40]],.9,'#3a2a3e',{br:3})}return P},
/* Diamond Palm: one huge pleated diamond-shaped leaf on a stalk, plus two smaller ones */
diamondpalm(t,w,a){const P=[],s=sw(t,1,.03);roots(P,t,w,10,'#5a4a2a',5);Bb(P,0,-5,10,6,'#5a4a2a',null);
 const dl=(x0,len,wd,an,col,col2,b)=>{const ex=x0+Math.cos(an)*len*.45,ey=-6+Math.sin(an)*len*.45;S(P,[[x0,-6],[ex+s*6,ey]],3,'#6a5a2a',{br:b});const tx=ex+s*6,ty=ey;
  L(P,tx,ty,len*.64,wd,an,col,b);L(P,tx,ty,len*.64,wd*.55,an,col2,b);S(P,[[tx,ty],[tx+Math.cos(an)*len*.64,ty+Math.sin(an)*len*.64]],1.3,'#2a5a2a',{on:b})};
 dl(-3,64,30,-PI/2-.05,'#2f7a3a','#4a9a48',0);dl(-6,50,22,-PI/2-.8,'#2a6a34','#3f8a42',1);dl(6,50,22,-PI/2+.8,'#2a6a34','#3f8a42',2);return P},
/* Tongkat Ali: slender pole stem with a crown of long compound leaves and red fruit clusters */
tongkat(t,w,a){const P=[],s=sw(t,1.2,.045);roots(P,t,w,9,'#5a4a3a',5);
 S(P,[[0,-4],[s*10,-52],[s*18,-84]],5.4,'#8a6a4a',{keep:1});const cx=s*18,cy=-84;
 for(let i=0;i<7;i++){const an=-PI/2+(i-3)*.46+s*.3,len=34+H(i)*10;S(P,[[cx,cy],[cx+Math.cos(an)*len,cy+Math.sin(an)*len+8]],2.2,'#5a8a38',{br:1+i%3});
  for(let j=1;j<=5;j++){const f=j/6,px=cx+Math.cos(an)*len*f,py=cy+Math.sin(an)*len*f+8*f;for(const d of[-1,1])L(P,px,py,9,3,an+d*1.3,j%2?'#3f8a3c':'#4a9a44',1+i%3)}}
 for(let i=0;i<4;i++)Bb(P,cx-8+i*5,cy+7+H(i)*3,2.8,3.4,'#d83a2a',1);Bb(P,cx,cy,5,4,'#5a8a38',null);return P},
/* Fishtail Palm: grey-green trunk, crown of arching fronds made of wedge-shaped fishtail leaflets */
fishtail(t,w,a){const P=[],s=sw(t,1.1,.04);roots(P,t,w,10,'#6a5a4a',5);
 S(P,[[0,-4],[s*4,-50],[s*8,-92]],7.4,'#8a8a6a',{keep:1});for(let i=0;i<5;i++)S(P,[[-3+s*i,-14-i*17],[3+s*i,-14-i*17]],1.2,'#5a5a42',{keep:1});
 const cx=s*8,cy=-92;
 for(let i=0;i<6;i++){const an=-PI/2+(i-2.5)*.62+s*.3,len=44+H(i)*8;const ex=cx+Math.cos(an)*len,ey=cy+Math.sin(an)*len+14;S(P,[[cx,cy],[(cx+ex)/2,cy+(ey-cy)*.4-6],[ex,ey]],2,'#4a7a38',{br:1+i%3});
  for(let j=1;j<=7;j++){const f=j/8,px=cx+(ex-cx)*f,py=cy+(ey-cy)*f-Math.sin(f*PI)*6;for(const d of[-1,1])L(P,px,py,10,5,PI/2+d*1.0+(ex-cx)*.002,j%2?'#3a8a42':'#4a9a4a',1+i%3)}}
 Bb(P,cx,cy,6,5,'#4a7a38',null);for(let i=0;i<4;i++)Bb(P,cx-5+i*3.4,cy+9,2,2.6,'#d03a30',1);return P},
/* Staghorn Fern: a round brown shield frond on a bark board, antler fronds forking upward */
staghorn(t,w,a){const P=[],s=sw(t,1.3,.05);roots(P,t,w,10,'#5a4a32',4);S(P,[[0,-3],[0,-26]],18,'#6a4a30',{keep:1});
 Bb(P,0,-22,24,20,'#8a6a42',null);Bb(P,-2,-26,17,13,'#a88a5a',null);for(let i=0;i<6;i++)S(P,[[(i-2.5)*6,-12],[(i-2.5)*4,-34]],1.1,'#6a4a30',{keep:1});
 for(const [x,lean,sz] of[[-12,-.55,1],[0,0,1.25],[12,.55,1]]){const base=[x*.7,-30],mid=[x+lean*28+s*10,-58*sz],top=[x+lean*42+s*18,-80*sz];S(P,[base,mid,top],3,'#4a8a3a',{br:1});
  for(const [bx,by,k,ph] of[[mid[0],mid[1],-1,0],[mid[0],mid[1],1,1]]){const ex=bx+k*18+s*8,ey=by-16;S(P,[[bx,by],[ex,ey]],2.4,'#4a8a3a',{br:2});for(let j=0;j<3;j++){const ang=-PI/2+k*(.5-j*.45);L(P,ex,ey,17-j*2,5,ang,j%2?'#5aa84a':'#6ab852',2)}}
  for(let j=0;j<3;j++){const ang=-PI/2+(j-1)*.55;L(P,top[0],top[1],19-Math.abs(j-1)*3,5.4,ang,j===1?'#6ab852':'#5aa84a',1)}}return P},
/* Belian (Bornean ironwood): massive dark trunk with buttress roots and a low, dense, dark-green crown */
belian(t,w,a){const P=[],s=sw(t,.8,.02);
 for(const [d,k] of[[-1,1],[-1,2],[1,1],[1,2]])S(P,[[d*5,-30],[d*(14+k*5),-8],[d*(22+k*9),0]],8-k*1.5,k%2?'#4a3426':'#3e2a1e',{keep:1});
 S(P,[[0,-4],[s*3,-60],[s*8,-120]],24,'#5a4030',{keep:1});S(P,[[-6,-6],[-5+s*3,-110]],6,'#7a5a40',{keep:1});for(let i=0;i<8;i++)S(P,[[-9,-18-i*14],[-3,-24-i*14]],1.4,'#3a281c',{keep:1});
 S(P,[[s*5,-100],[-34+s*8,-134]],7,'#5a4030',{br:5});S(P,[[s*6,-104],[36+s*8,-136]],7,'#5a4030',{br:5});
 const C=[[-44,-142,32],[40,-146,34],[0,-168,42],[-22,-124,28],[24,-126,30],[0,-142,34],[-60,-130,22],[60,-134,22]];
 C.forEach(([x,y,r],i)=>Bb(P,x+s*10*(1+y/-200),y,r,r*.7,i%2?'#1f5a34':'#26683c',1+i%3));
 for(let i=0;i<5;i++)Bb(P,-30+i*15+s*10,-188+Math.abs(i-2)*6,12,6,'#3a8048',1);return P},
/* Keruing: tall straight trunk, big round leaves and winged fruits like little propellers */
keruing(t,w,a){const P=[],s=sw(t,.9,.025);
 for(const d of[-1,1])S(P,[[d*3,-30],[d*14,-8],[d*20,0]],7,'#7a6a52',{keep:1});
 S(P,[[0,-4],[s*5,-100],[s*10,-190]],17,'#8a7a62',{keep:1});S(P,[[-4,-6],[-3+s*4,-186]],5,'#a89a80',{keep:1});for(let i=0;i<7;i++)S(P,[[-7,-20-i*24],[-2,-28-i*24]],1.2,'#5a4a38',{keep:1});
 const cx=s*10,cy=-190;
 for(let i=0;i<5;i++){const an=-PI/2+(i-2)*.7;S(P,[[cx,cy+6],[cx+Math.cos(an)*38,cy+Math.sin(an)*30+6]],3.4,'#7a6a52',{br:4})}
 [[-40,-206,25],[38,-208,26],[0,-226,30],[-20,-194,22],[22,-192,22],[0,-208,26]].forEach(([x,y,r],i)=>Bb(P,x+s*10,y,r,r*.7,i%2?'#3a8a44':'#46984c',1+i%3));
 for(let i=0;i<5;i++){const bx=cx-30+i*15,by=cy+3+(i%2)*4,sp=Math.sin(t*3+i)*.15;S(P,[[bx,by-4],[bx,by+4]],1,'#6a5a3a',{br:5});Bb(P,bx,by+7,2.4,2.8,'#8a6a3a',5);L(P,bx,by+5,13,3.2,PI/2-.7+sp,'#c8a860',5);L(P,bx,by+5,13,3.2,PI/2+.7-sp,'#d4b46c',5)}return P},
/* Gaharu (agarwood): glossy dark-leaved tree whose trunk carries a dark resin scar; pale flower clusters, a thin wisp of smoke */
gaharu(t,w,a){const P=[],s=sw(t,1,.03);
 for(const d of[-1,1])S(P,[[d*3,-24],[d*12,-6],[d*18,0]],6,'#6a5a46',{keep:1});
 S(P,[[0,-4],[s*3,-70],[s*8,-128]],15,'#7a6a52',{keep:1});S(P,[[-3,-8],[-2,-124]],5,'#9a8a6c',{keep:1});
 Bb(P,2,-62,6.6,15,'#2e1a12',null);Bb(P,2,-62,3.6,10,'#1a0e0a',null);
 S(P,[[s*5,-96],[-30+s*8,-124]],5,'#7a6a52',{br:5});S(P,[[s*6,-100],[32+s*8,-126]],5,'#7a6a52',{br:5});
 [[-36,-134,26],[34,-136,27],[0,-154,34],[-18,-118,22],[20,-118,22],[0,-130,28]].forEach(([x,y,r],i)=>Bb(P,x+s*10,y,r,r*.74,i%2?'#245a3a':'#2c6a44',1+i%3));
 for(const [x,y] of[[-26,-150],[8,-176],[30,-152],[-6,-146]])for(let k=0;k<5;k++){const an=k/5*TAU;Bb(P,x+s*10+Math.cos(an)*3.2,y+Math.sin(an)*3.2,1.8,1.8,'#f0ecc0',1+k%3)}
 const sm=t*.8%1;S(P,[[2,-62],[2+Math.sin(t*3)*5,-62-sm*6]],1,'#c8b8a0',{keep:1});return P}
};
function ell0(P,x,y,rx,ry,c){P.push({k:'blob',x,y,rx,ry,col:c})}
return{PL}})();

/* Rootbound art: World 11 (Heart of Borneo): humans, mini boss, background, base. Uses the game's own helpers rr, ell, legs, eyes. */
const W11ART=(()=>{const PI=Math.PI,TAU=PI*2,H=x=>{const v=Math.sin(x*12.9898+13.3)*43758.5453;return v-Math.floor(v)};
const HUM={
/* Chainsaw Logger (fast, small): plaid shirt, orange hard hat with ear muffs, a screaming chainsaw */
chainsaw(c,t,w,a){legs(c,t*1.2,w,'#3a4a6a',-4,4,11,'#3a2a1a');rr(c,-8,-34,16,22,5,'#c8402a');for(let i=0;i<3;i++){rr(c,-8,-30+i*7,16,1.6,0,'#2a2a2a')}for(let i=0;i<3;i++)rr(c,-5+i*5,-34,1.6,22,0,'#2a2a2a');
 ell(c,0,-43,9,9,'#e0b090');c.beginPath();c.ellipse(0,-47,10.4,7.2,0,PI,TAU);c.fillStyle='#f08a2a';c.fill();rr(c,-11,-48,22,3,1.4,'#d8701a');rr(c,-11,-44,3,7,1.4,'#3a3a3a');eyes(c,3,-42,2,5.4,'mad');
 c.save();c.translate(5,-29);c.rotate(-.6+a*2.2);c.strokeStyle='#e0b090';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,8);c.stroke();rr(c,-3,6,8,12,2,'#f08a2a');rr(c,-1,17,4,18,1.4,'#a0a4aa');c.strokeStyle='#2a2a2a';c.lineWidth=1.2;c.setLineDash([2,2]);c.beginPath();c.moveTo(-1,17);c.lineTo(-1,35);c.moveTo(3,17);c.lineTo(3,35);c.stroke();c.setLineDash([]);c.restore()},
/* Log Hauler (tank): hi-vis vest, yellow hard hat, a whole log across the shoulders */
hauler(c,t,w,a){const b=w?Math.sin(t*10)*1:0;legs(c,t*.8,w,'#4a4a3a',-5,5,12,'#2a1a0a');rr(c,-11,-41+b,23,29,6,'#e8a820');rr(c,-11,-32+b,23,3,0,'#f0f0e0');rr(c,-11,-24+b,23,3,0,'#f0f0e0');
 c.save();c.translate(2,-36+b);c.rotate(-a*.5);rr(c,-26,-12,56,13,6,'#7a5a3a');for(let i=0;i<5;i++)rr(c,-20+i*10,-10,1.6,9,0,'#5a3a22');ell(c,30,-5.5,6.4,6.6,'#d8b078');ell(c,30,-5.5,3.6,3.8,'#b8905a');ell(c,30,-5.5,1,1,'#7a5a3a');ell(c,-26,-5.5,5,6.4,'#c8a068');c.restore();
 ell(c,1,-50+b,9.4,9.4,'#d0a078');c.beginPath();c.ellipse(1,-54+b,10.6,7.2,0,PI,TAU);c.fillStyle='#f0d020';c.fill();rr(c,-10,-55+b,22,3,1.4,'#d8b810');eyes(c,4,-49+b,2.1,5,'mad');

 c.strokeStyle='#d0a078';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(6,-34+b);c.lineTo(12,-46+b);c.stroke()},
/* Survey Drone Pilot (ranged): teal gilet, visor cap, controller in hand and a drone tethered above */
dronepilot(c,t,w,a){legs(c,t*.9,w,'#4a5a6a',-4,4,11,'#2a2a2a');rr(c,-8,-34,16,22,5,'#2a8a9a');rr(c,-8,-34,16,4,2,'#f0f0e0');
 ell(c,0,-43,9,9,'#e8c098');c.beginPath();c.ellipse(0,-47,10,6.4,0,PI,TAU);c.fillStyle='#f4f4ec';c.fill();rr(c,0,-45,13,3,1.4,'#2a8a9a');eyes(c,3,-42,1.8,5.4,'mad');
 const dx=10+Math.sin(t*2)*3,dy=-74+Math.sin(t*3.2)*3-a*6;c.strokeStyle='#3a3a3a';c.lineWidth=.9;c.beginPath();c.moveTo(6,-28);c.quadraticCurveTo(14,-50,dx,dy+2);c.stroke();
 c.save();c.translate(6,-29);c.rotate(-.5-a*.4);c.strokeStyle='#e8c098';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(8,4);c.stroke();rr(c,5,0,10,7,2,'#2a2a2a');c.restore();
 rr(c,dx-7,dy-2,14,5,2,'#e8e8e0');ell(c,dx,dy+3.5,2.4,2.4,'#e83a3a');for(const s of[-1,1]){const sp=Math.sin(t*40)*4;ell(c,dx+s*9,dy-3,5+Math.abs(sp)*.3,1.2,'rgba(40,40,40,.55)');rr(c,dx+s*7-.6,dy-3,1.2,3,0,'#5a5a5a')}},
/* Pile Driver Crew (big, splash): orange vest, hard hat with ear defenders, a huge sledge */
piledriver(c,t,w,a){legs(c,t*.8,w,'#4a4a52',-5,5,12,'#1a1a1a');rr(c,-11,-38,23,27,6,'#f08a2a');rr(c,-11,-28,23,3,0,'#f0f0e0');
 ell(c,0,-47,9.4,9.4,'#c89870');c.beginPath();c.ellipse(0,-51,10.8,7.4,0,PI,TAU);c.fillStyle='#f0d020';c.fill();rr(c,-11,-52,22,3,1.4,'#d8b810');rr(c,-12,-47,4,8,1.6,'#3a3a3a');rr(c,9,-47,4,8,1.6,'#3a3a3a');eyes(c,3,-46,2.1,5,'mad');
 c.save();c.translate(5,-34);c.rotate(-1.1+a*2.8);c.strokeStyle='#c89870';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,10);c.stroke();rr(c,-2,6,4,38,1.6,'#7a5a3a');rr(c,-9,40,18,15,3,'#6a6a72');rr(c,-9,40,18,4,2,'#9a9aa2');c.restore()},
/* Trophy Hunter (ranged): cream safari shirt, bush hat with a band, a gold-trimmed rifle */
trophy(c,t,w,a){legs(c,t*.9,w,'#8a7a4a',-4,4,11,'#3a2a1a');rr(c,-9,-35,18,24,6,'#efe4c4');rr(c,-9,-26,18,3,1,'#8a7a4a');ell(c,-3,-28,2,2,'#c8a040');ell(c,-3,-21,2,2,'#c8a040');
 ell(c,0,-43,9,9,'#e8b890');c.beginPath();c.ellipse(0,-47,13,3.6,0,0,TAU);c.fillStyle='#b8a46a';c.fill();rr(c,-7,-56,14,10,4,'#b8a46a');rr(c,-7,-49,14,2.6,1,'#6a4a22');eyes(c,3,-42,1.8,5.4,'mad');
 c.save();c.translate(6,-30);c.rotate(-.1-a*.45);rr(c,-4,-2,40,5,2,'#5a3a22');rr(c,30,-1.4,12,2.8,1,'#2a2a2a');rr(c,6,-5,10,3,1,'#c8a040');rr(c,-6,-3,8,7,2,'#c8a040');ell(c,12,-6,3,2,'#2a2a2a');c.restore()},
/* Tracker with Hounds (fast, small): scarf, flat cap, a hound running at his heels */
tracker(c,t,w,a){legs(c,t*1.2,w,'#5a4a3a',-4,4,11,'#2a1a0a');rr(c,-8,-34,16,22,5,'#6a7a4a');rr(c,-9,-36,18,5,2,'#c8402a');ell(c,0,-43,9,9,'#d8a878');c.beginPath();c.ellipse(0,-47,10,6,0,PI,TAU);c.fillStyle='#5a4a3a';c.fill();rr(c,0,-45,12,3,1.4,'#4a3a2a');eyes(c,3,-42,1.8,5.4,'mad');
 c.save();c.translate(5,-29);c.rotate(-.3+a*1.8);c.strokeStyle='#d8a878';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(2,9);c.stroke();rr(c,-1,7,4,14,1.4,'#8a8a8a');c.restore();
 const k=w?Math.sin(t*16):0,hx=-26;c.strokeStyle='#4a3a2a';c.lineWidth=2.6;c.lineCap='round';for(const [lx,ph] of[[-8,0],[-3,PI],[7,PI*.5],[12,PI*1.5]]){c.beginPath();c.moveTo(hx+lx,-9);c.lineTo(hx+lx+Math.sin(t*16+ph)*(w?4:0),0);c.stroke()}
 rr(c,hx-12,-17,28,11,5,'#8a6a42');ell(c,hx+19,-17,6,5,'#8a6a42');ell(c,hx+25,-14,3,2.4,'#2a1a10');c.beginPath();c.moveTo(hx+17,-21);c.lineTo(hx+14,-27);c.lineTo(hx+21,-22);c.closePath();c.fillStyle='#5a3a22';c.fill();ell(c,hx+21,-18,1.2,1.2,'#1a1a1a');c.strokeStyle='#8a6a42';c.lineWidth=2.4;c.beginPath();c.moveTo(hx-12,-14);c.quadraticCurveTo(hx-18,-20-k*2,hx-16,-24);c.stroke()},
/* Rainforest Resort Tycoon (final boss base): white linen suit, teal shirt, panama hat, a rolled resort blueprint in one hand */
tycoon11(c,t,w,a){legs(c,t*.8,w,'#e8e4d8',-5,5,12,'#7a5a3a');rr(c,-10,-38,21,27,6,'#f4f0e4');rr(c,-3,-38,7,22,2,'#2a9a8a');ell(c,0,-31,1.6,1.6,'#e8c040');ell(c,0,-25,1.6,1.6,'#e8c040');
 ell(c,0,-47,9.6,9.6,'#e0b090');c.beginPath();c.ellipse(0,-50,14,3.4,0,0,PI*2);c.fillStyle='#efe4c0';c.fill();rr(c,-7.6,-59,15.2,10,3,'#efe4c0');rr(c,-7.6,-53,15.2,2.6,1,'#0e6a5a');eyes(c,3,-46,2,5.4,'mad');rr(c,2,-42,6,1.8,.9,'#3a2a22');
 c.save();c.translate(6,-33);c.rotate(-.5+a*1.9);c.strokeStyle='#e0b090';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(2,10);c.stroke();rr(c,-6,8,18,6,3,'#f4f0e4');rr(c,-6,8,4,6,2,'#2a9a8a');c.restore()},
/* Concession Baron (mini boss, final boss base): a logging magnate in the cab of a yellow feller-buncher with a spinning saw head */
concbaron(c,t,w,a){const b=w?Math.sin(t*14)*.8:0;c.translate(0,b);
 rr(c,-34,-14,68,14,6,'#2a2a2e');for(let i=0;i<6;i++)ell(c,-27+i*10.8,-7,4.6,4.6,'#4a4a52');
 rr(c,-30,-34,60,22,4,'#e8b020');rr(c,-30,-24,60,4,0,'#c89418');rr(c,-6,-60,24,28,4,'#e8b020');rr(c,-2,-56,16,16,3,'#bfe8f0');
 ell(c,3,-52,7.6,7.6,'#d8b088');c.beginPath();c.ellipse(3,-56,9.2,6.2,0,PI,TAU);c.fillStyle='#f0d020';c.fill();rr(c,-6,-57,18,2.6,1.2,'#d8b810');eyes(c,6,-52,2,4.6,'mad');rr(c,8,-49,7,2,1,'#3a2a22');ell(c,16,-48.4,1.8,1.8,'#e86a2a');
 const sw=-.5+a*1.6;c.save();c.translate(24,-30);c.rotate(sw);rr(c,-4,-5,40,10,4,'#d8a018');rr(c,34,-8,4,16,1.6,'#a0a4aa');c.translate(40,0);c.rotate(t*18);ell(c,0,0,13,13,'#b8bcc2');ell(c,0,0,10,10,'#8a8e94');ell(c,0,0,3,3,'#3a3a3a');c.fillStyle='#d8dce2';for(let i=0;i<10;i++){const an=i/10*TAU;c.beginPath();c.moveTo(Math.cos(an)*12,Math.sin(an)*12);c.lineTo(Math.cos(an+.18)*16,Math.sin(an+.18)*16);c.lineTo(Math.cos(an+.36)*12,Math.sin(an+.36)*12);c.closePath();c.fill()}c.restore()}};
function bg(c,cam,sc,cw,ch,oy,t,k,GY,W){const g=c.createLinearGradient(0,oy,0,oy+GY*sc);g.addColorStop(0,'#9ccfc6');g.addColorStop(.5,'#d4e8d2');g.addColorStop(1,'#eef0d2');c.fillStyle=g;c.fillRect(0,0,cw,ch);
 const my=v=>oy+v*sc,mx=(v,o)=>(v-cam*o)*sc;
 ell(c,mx(940,.03),my(64),70*sc,70*sc,'rgba(255,248,200,.5)');ell(c,mx(940,.03),my(64),28*sc,28*sc,'#fff6c8');
 for(const [o,y0,amp,col] of[[.06,GY-96,34,'#8ab8ae'],[.12,GY-70,28,'#6a9e8c']]){c.beginPath();c.moveTo(0,my(GY));for(let x=-40;x<=cw/sc+80;x+=24){const wx=x+cam*o;c.lineTo(mx(wx,o),my(y0-Math.sin(wx*.011)*amp*.7-Math.sin(wx*.027+1)*amp*.35))}c.lineTo(cw,my(GY));c.closePath();c.fillStyle=col;c.fill()}
 for(let i=0;i<16;i++){const x=mx(i*100+H(i)*50,.22),h=100+H(i+2)*60;c.strokeStyle='#4a6a4a';c.lineWidth=5*sc;c.lineCap='round';c.beginPath();c.moveTo(x,my(GY-4));c.lineTo(x+3*sc,my(GY-h));c.stroke();for(let j=0;j<4;j++){c.globalAlpha=.9;ell(c,x+3*sc+(j-1.5)*16*sc,my(GY-h-4+Math.abs(j-1.5)*3),19*sc,7*sc,j%2?'#4f8a66':'#5a9870');c.globalAlpha=1}}
 for(let i=0;i<11;i++){const x=mx(i*140+H(i+9)*80,.4),h=130+H(i+5)*70;c.strokeStyle='#2f5a3e';c.lineWidth=9*sc;c.lineCap='round';c.beginPath();c.moveTo(x,my(GY));c.lineTo(x+4*sc,my(GY-h));c.stroke();c.strokeStyle='#5a7a3a';c.lineWidth=2.2*sc;c.beginPath();c.moveTo(x-3*sc,my(GY-h*.2));c.quadraticCurveTo(x+9*sc,my(GY-h*.5),x+3*sc,my(GY-h*.9));c.stroke();for(let j=0;j<5;j++)ell(c,x+4*sc+(j-2)*17*sc,my(GY-h-2+Math.abs(j-2)*4),22*sc,8*sc,j%2?'#2f7a48':'#3a8a52')}
 for(let i=0;i<5;i++){const p=((t*.03+i/5)%1),x=((p*(W+400)-200-cam*.15))*sc;c.globalAlpha=.28;ell(c,x,my(GY-60-H(i)*50),120*sc,16*sc,'#f4f8f0');c.globalAlpha=1}
 const rg=c.createLinearGradient(0,my(GY-22),0,my(GY));rg.addColorStop(0,'#9a7a52');rg.addColorStop(1,'#7a5a3a');c.fillStyle=rg;c.fillRect(0,my(GY-22),cw,22*sc);for(let i=0;i<14;i++){const x=((i*131+H(i)*60-cam*.9+t*12)%(W+300)+W+300)%(W+300)-100;ell(c,mx(x+cam*.9,.9),my(GY-12-H(i+4)*6),(18+H(i)*12)*sc,1.6*sc,'rgba(255,240,200,.5)')}}
function after(c,cam,sc,cw,ch,oy,t,GY,W){const gy=oy+GY*sc;const g=c.createLinearGradient(0,gy-2*sc,0,gy+40*sc);g.addColorStop(0,'rgba(80,120,52,.92)');g.addColorStop(1,'rgba(98,80,48,.9)');c.fillStyle=g;c.fillRect(0,gy-3*sc,cw,ch-gy+3*sc);
 for(let i=0;i<16;i++){const x=((i*140+H(i)*70-cam*1)%(W+200)+W+200)%(W+200)-100;for(let j=0;j<5;j++){c.strokeStyle='#3a6a2a';c.lineWidth=2*sc;c.beginPath();c.moveTo((x-cam+j*5)*sc,gy+8*sc);c.lineTo((x-cam+j*5+(j-2)*6)*sc,gy-10*sc);c.stroke()}}
 for(let i=0;i<7;i++){const wx=60+i*52+H(i)*20-(i%2)*10,x=(wx-cam)*sc,y=gy+(6+H(i+3)*14)*sc;ell(c,x,y,10*sc,4*sc,'#8a6a3a');ell(c,x,y-2*sc,8*sc,3*sc,'#d8b078');ell(c,x,y-2*sc,4.6*sc,1.6*sc,'#b8905a')}
 for(let i=0;i<4;i++){const wx=200+i*190+H(i+8)*60,x=(wx-cam)*sc,y=gy+(14+H(i)*10)*sc;c.save();c.translate(x,y);c.rotate(-.04+H(i)*.08);rr(c,-26*sc,-5*sc,52*sc,9*sc,4*sc,'#7a5a3a');ell(c,26*sc,-.5*sc,4.6*sc,4.5*sc,'#d8b078');ell(c,26*sc,-.5*sc,2.4*sc,2.4*sc,'#b8905a');c.restore()}}
function base(c,hpf,t){c.save();
 /* Heartwood Resort Co.: a half-built resort tower in scaffolding, a tower crane and a billboard */
 rr(c,-100,-30,110,26,3,'#e8e4d8');rr(c,-100,-34,110,5,2,'#2a8a9a');
 rr(c,-92,-120,46,92,3,'#f4f0e4');for(let r=0;r<4;r++)for(let q=0;q<3;q++)rr(c,-86+q*13,-108+r*20,9,13,1.6,hpf<.4&&(r+q)%2?'#2a3a4a':'#8ad8e0');
 c.strokeStyle='#8a6a3a';c.lineWidth=2;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-96,-30-i*19);c.lineTo(-42,-30-i*19);c.stroke()}for(let i=0;i<4;i++){c.beginPath();c.moveTo(-96+i*18,-30);c.lineTo(-96+i*18,-122);c.stroke()}
 rr(c,-30,-150,6,122,1,'#e8b020');c.strokeStyle='#e8b020';c.lineWidth=2;c.beginPath();c.moveTo(-27,-148);c.lineTo(36,-148);c.moveTo(-27,-148);c.lineTo(-62,-148);c.stroke();const hk=Math.sin(t*.8)*4;c.strokeStyle='#3a3a3a';c.lineWidth=1;c.beginPath();c.moveTo(24,-148);c.lineTo(24,-110+hk);c.stroke();rr(c,19,-110+hk,10,8,2,'#c8402a');
 rr(c,-26,-70,50,26,3,'#1a6a5a');rr(c,-24,-68,46,22,2,'#f4f0e4');c.fillStyle='#0e6a5a';c.font='bold 7px Fredoka,sans-serif';c.textAlign='center';c.save();c.scale(-1,1);c.fillText('HEARTWOOD',-1,-60);c.fillText('RESORT CO.',-1,-51);c.restore();rr(c,-4,-44,5,14,1,'#7a5a3a');rr(c,2,-44,5,14,1,'#7a5a3a');
 ell(c,-30,0,120,5,'rgba(40,30,10,.5)');c.restore()}
return{HUM,bg,base,after}})();

addEventListener('load',()=>{const cv=document.getElementById('podArt');if(cv){const g=cv.getContext('2d');g.scale(2,2);ART.pod(g,55,84,.85,.35,'mythic',0)}});for(const k in ART.HUM){DRAW[k]=ART.HUM[k];if(H[k]&&ART.HPS&&ART.HPS[k])H[k].ps=ART.HPS[k]}pieces=ART.pieces;Object.assign(PL,ART.PL);for(const k in W2ART.HUM)DRAW[k]=W2ART.HUM[k];for(const k in W3ART.HUM)DRAW[k]=W3ART.HUM[k];for(const k in W4ART.HUM)DRAW[k]=W4ART.HUM[k];DRAW.saba=(c,t,w,a,d,o)=>{c.rotate(a*.08);c.save();c.scale(1.25,1.3);DRAW.banana(c,t,w,a,d,o);c.restore();for(let i=0;i<9;i++){const r=Math.floor(i/3),q=i%3;c.save();c.translate(14+q*4.6-r*2,-48+r*7);c.rotate(.5+q*.25);c.beginPath();c.ellipse(0,0,7.5,2.8,0,0,Math.PI*2);c.fillStyle=i%2?'#f6d23a':'#ffe066';c.fill();c.restore()}c.fillStyle='#5a7a2a';c.fillRect(17,-58,2,9)};for(const k in W5ART.HUM)DRAW[k]=W5ART.HUM[k];for(const k in W6ART.HUM)DRAW[k]=W6ART.HUM[k];for(const k in W7ART.HUM)DRAW[k]=W7ART.HUM[k];for(const k in W8ART.HUM)DRAW[k]=W8ART.HUM[k];for(const k in W9ART.HUM)DRAW[k]=W9ART.HUM[k];for(const k in W10ART.HUM)DRAW[k]=W10ART.HUM[k];for(const k in W11ART.HUM)DRAW[k]=W11ART.HUM[k];
for(const k in G5ART.PL)DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);pieces(c,G5ART.PL[k](t,w,a,o||{}),d)};
for(const k in G6ART.PL)DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);pieces(c,G6ART.PL[k](t,w,a,o||{}),d)};
for(const [k,v] of[['socratea',0],['socrateaB',1],['socrateaF',2]])DRAW[k]=(c,t,w,a,d)=>{c.rotate(a*.03);c.scale(1.05,1.05);pieces(c,G5ART.socratea(t,w,a,v),d)};
DRAW.gaia=(c,t,w,a,d)=>{ell(c,0,-1,36,5,'rgba(30,50,20,.22)');c.translate(0,-(15+Math.sin(t*2)*3));c.scale(.92,.92);pieces(c,G5ART.gaia(t,w,a),d)};
for(const [k,v] of[['jelutong',0],['jelutongB',1],['jelutongF',2]])DRAW[k]=(c,t,w,a,d)=>{c.rotate(a*.02);c.scale(1.0,1.0);pieces(c,G6ART.jelutong(t,w,a,v),d)};
for(const k in G7ART.PL)DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);pieces(c,G7ART.PL[k](t,w,a,o||{}),d)};for(const k in G8ART.PL)DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);pieces(c,G8ART.PL[k](t,w,a,o||{}),d)};
for(const [k,v] of[['betungB',1],['betungF',2]])DRAW[k]=(c,t,w,a,d)=>{c.rotate(a*.08);pieces(c,G7ART.PL.betung(t,w,a,{v}),d)};for(const [k,v] of[['slipperB',1],['slipperF',2]])DRAW[k]=(c,t,w,a,d)=>{c.rotate(a*.08);pieces(c,G8ART.PL.slipper(t,w,a,{v}),d)};
DRAW.bambooShoot=(c,t,w,a,d)=>{c.rotate(a*.1);pieces(c,G7ART.PL.betung(t,w,a,{v:2}),d)};
DRAW.catling=(c,t,w,a,d,o)=>{c.save();c.translate(0,w?-Math.abs(Math.sin(t*14))*3:0);c.scale(.9,.9);c.drawImage(CATART.spr((o&&o.ci)||0),-18,-26);c.restore()};
DRAW.cloudweaver=(c,t,w,a,d)=>{c.scale(1.05,1.05);pieces(c,SEC78.PL.cloudweaver(t,w,a),d)};
DRAW.livingmtn=(c,t,w,a,d)=>{pieces(c,SEC78.PL.livingmtn(t,w,a),d)};
Object.assign(AMETA,{cloudberry:{hb:55,ps:1.6,lc:'#f0a030'},dwarfbirch:{hb:80,ps:1.5,lc:'#a8c040'},reindeer:{hb:45,ps:1.8,lc:'#cfe0c0'},cottongrass:{hb:60,ps:2,lc:'#fdfdfd'},arcticpoppy:{hb:55,ps:2,lc:'#ffe040'},larch:{hb:200,ps:.9,lc:'#a8b44a'},arcwillow:{hb:110,ps:1.3,lc:'#8aa8a0'},rowan:{hb:130,ps:1.1,lc:'#d8302a'},stonepine:{hb:210,ps:.8,lc:'#2f6a3a'},stonepineB:{hb:210,ps:.8,lc:'#2f6a3a'},stonepineF:{hb:210,ps:.8,lc:'#2f6a3a'},campion:{hb:110,ps:.5,lc:'#f06aa8'},horsetail:{hb:60,ps:1.8,lc:'#7a9a4a'},clubmoss:{hb:45,ps:1.8,lc:'#4a8a4a'},zamia:{hb:80,ps:1.6,lc:'#2f7a3a'},liverwort:{hb:40,ps:2,lc:'#3a7a3a'},seedfern:{hb:60,ps:2,lc:'#4a9a4a'},wollemi:{hb:190,ps:.9,lc:'#3a6a3a'},monkeypuzzle:{hb:180,ps:.9,lc:'#2f5a3a'},dawnredwood:{hb:200,ps:.9,lc:'#7aaa4a'},lepido:{hb:250,ps:.75,lc:'#3a8a4a'},lepidoB:{hb:250,ps:.75,lc:'#3a8a4a'},lepidoF:{hb:250,ps:.75,lc:'#3a8a4a'},trex:{hb:340,ps:.6,lc:'#4a7a3a'}});
for(const k in G9ART.PL)DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);pieces(c,G9ART.PL[k](t,w,a,o||{}),d)};for(const k in G10ART.PL)DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);pieces(c,G10ART.PL[k](t,w,a,o||{}),d)};
for(const [k,v] of[['stonepineB',1],['stonepineF',2]])DRAW[k]=(c,t,w,a,d)=>{c.rotate(a*.08);pieces(c,G9ART.PL.stonepine(t,w,a,{v}),d)};for(const [k,v] of[['lepidoB',1],['lepidoF',2]])DRAW[k]=(c,t,w,a,d)=>{c.rotate(a*.08);pieces(c,G10ART.PL.lepido(t,w,a,{v}),d)};
DRAW.lepido=(c,t,w,a,d)=>{c.scale(.92,.92);pieces(c,G10ART.PL.lepido(t,w,a,{v:0}),d)};DRAW.lepidoB=(c,t,w,a,d)=>{c.scale(.92,.92);pieces(c,G10ART.PL.lepido(t,w,a,{v:1}),d)};DRAW.lepidoF=(c,t,w,a,d)=>{c.scale(.92,.92);pieces(c,G10ART.PL.lepido(t,w,a,{v:2}),d)};

const MBK=new Map(),MX0=-290,MX1=290,MY0=-345,MY1=14,MNS=18,mso=(t,y)=>(Math.sin(t*.8)*5+Math.sin(t*1.9)*1.2)*Math.pow(Math.min(1,-y/322),2);
function merDraw(c,t,form,n,d){const st=d<.34?0:Math.min(6,Math.ceil((d-.34)/.66*6)),dq=st?Math.min(1,.34+st/6*.66):0,M=c.getTransform(),k=Math.max(.5,Math.round(Math.hypot(M.a,M.b)*4)/4),key=form+'|'+n+'|'+k+'|'+(c.shadowBlur>0?1:0)+'|'+st;let B=MBK.get(key);
 if(!B){if(MBK.size>=14)MBK.delete(MBK.keys().next().value);const cv=document.createElement('canvas');cv.width=Math.ceil((MX1-MX0)*k);cv.height=Math.ceil((MY1-MY0)*k);const g=cv.getContext('2d');g.setTransform(k,0,0,k,-MX0*k,-MY0*k);g.shadowColor=c.shadowColor;g.shadowBlur=c.shadowBlur;g.shadowOffsetX=c.shadowOffsetX;g.shadowOffsetY=c.shadowOffsetY;pieces(g,MF.tree(form,n,0,'stat'),dq);B={cv};MBK.set(key,B)}
 const sh=c.shadowColor,sb=c.shadowBlur,sx=c.shadowOffsetX,sy=c.shadowOffsetY;c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetX=c.shadowOffsetY=0;
 const hh=(MY1-MY0)/MNS;for(let i=0;i<MNS;i++){const y=MY0+i*hh,off=Math.round(mso(t,y+hh/2)*k)/k;c.drawImage(B.cv,0,i*hh*k,B.cv.width,Math.min(hh*k+1,B.cv.height-i*hh*k),MX0+off,y,MX1-MX0,hh+1/k)}
 c.shadowColor=sh;c.shadowBlur=sb;c.shadowOffsetX=sx;c.shadowOffsetY=sy;const D=MF.flies(form,n,t);for(const e of D)e.x+=mso(t,e.y);pieces(c,D,dq)}
DRAW.meranti=(c,t,w,a,d,o)=>{c.scale(.95,.95);merDraw(c,t,'base',Math.min(9,(o&&o.blm)|0),d)};DRAW.merantiB=(c,t,w,a,d,o)=>{c.scale(.95,.95);merDraw(c,t,'corpse',Math.min(9,(o&&o.blm)|0),d)};DRAW.merantiF=(c,t,w,a,d,o)=>{c.scale(.95,.95);merDraw(c,t,'fruit',0,d)};
