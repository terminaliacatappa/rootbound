/*§§ =========================================================================
   35. Art: animated backgrounds, Worlds 12 to 20    (src/js/35-art-backgrounds12-20.js)
   BG12..BG20 and NBG (lookup by world): sky, ridges, weather, drawn live
   each frame.
   ========================================================================= §§*/
const BG12=(()=>{const {PI,TAU,H,sky,ridge,glow,tri,stalk,span}=BK;
function bg(c,cam,sc,cw,ch,oy,t,k,GY,W){const my=v=>oy+v*sc,mx=(v,o)=>(v-cam*o)*sc,gust=Math.sin(t*.7)*.5+Math.sin(t*1.9+1)*.25;
 sky(c,oy,GY,sc,cw,ch,[[0,'#5a2e26'],[.35,'#a8502e'],[.7,'#e88a40'],[1,'#f4c070']]);
 /* smoky sun */
 const sx=mx(470,.03),sy=my(78);glow(c,sx,sy,170*sc,'rgba(255,120,50,',.9);ell(c,sx,sy,26*sc,26*sc,'#e8481e');ell(c,sx,sy,18*sc,18*sc,'#f08a2a');
 /* far red monolith + hazy blue ranges */
 const ux=mx(360,.05);c.beginPath();c.moveTo(ux-120*sc,my(GY-26));c.quadraticCurveTo(ux-100*sc,my(GY-62),ux-50*sc,my(GY-66));c.lineTo(ux+60*sc,my(GY-66));c.quadraticCurveTo(ux+112*sc,my(GY-60),ux+130*sc,my(GY-26));c.closePath();c.fillStyle='#c25a32';c.fill();
 for(let i=0;i<5;i++){c.beginPath();c.moveTo(ux-90*sc+i*40*sc,my(GY-64));c.lineTo(ux-84*sc+i*40*sc,my(GY-28));c.strokeStyle='rgba(120,40,20,.35)';c.lineWidth=2*sc;c.stroke()}
 ridge(c,cam,sc,cw,oy,GY,.08,GY-52,16,.006,9,.017,'rgba(110,110,120,.62)',1);
 ridge(c,cam,sc,cw,oy,GY,.14,GY-38,12,.009,6,.026,'#9a5a46',2);
 /* the fire line on the far ridge: a glow band and flickering flames */
 {const o=.14,gl=c.createLinearGradient(0,my(GY-90),0,my(GY-30));gl.addColorStop(0,'rgba(255,120,30,0)');gl.addColorStop(1,'rgba(255,110,30,.5)');c.fillStyle=gl;c.fillRect(0,my(GY-90),cw,60*sc);
  const n=span(W,o,34);for(let i=0;i<n;i++){const x=mx(i*34+H(i)*14,o);if(x<-40||x>cw+40)continue;const y=my(GY-34-Math.sin((i*34)*.009+2)*12-Math.sin(i*34*.026+4)*6),f=.7+.5*Math.sin(t*9+i*2.1)+.3*Math.sin(t*14+i),h=(16+H(i+3)*16)*f*sc,lean=(5+gust*8)*sc;
   c.beginPath();c.moveTo(x-9*sc,y);c.quadraticCurveTo(x-6*sc,y-h*.6,x+lean,y-h);c.quadraticCurveTo(x+6*sc,y-h*.5,x+9*sc,y);c.closePath();c.fillStyle='#e8501e';c.fill();
   c.beginPath();c.moveTo(x-5*sc,y);c.quadraticCurveTo(x-3*sc,y-h*.45,x+lean*.6,y-h*.68);c.quadraticCurveTo(x+4*sc,y-h*.4,x+5*sc,y);c.closePath();c.fillStyle='#f8b030';c.fill()}}
 /* smoke plumes drifting */
 for(let i=0;i<9;i++){const p=((t*.018+i/9)%1),x=((p*(W+500)-250)-cam*.12)*sc,y=my(GY-70-H(i)*50-p*24),r=(46+H(i+4)*30+p*30)*sc;c.globalAlpha=.2*(1-Math.abs(p-.5)*1.3);ell(c,x,y,r,r*.3,i%3?'#5a4a48':'#7a625a');c.globalAlpha=1}
 /* ghost gums leaning away from the fire and gusting */
 {const o=.42,n=span(W,o,150);for(let i=0;i<n;i++){const wx=i*150+H(i+9)*70,x=mx(wx,o),h=(86+H(i+2)*34),lean=(14+gust*14+Math.sin(t*1.3+i)*3)*sc;if(x<-80||x>cw+80)continue;
   c.beginPath();c.moveTo(x-4*sc,my(GY-10));c.quadraticCurveTo(x+lean*.2,my(GY-10-h*.5),x+lean,my(GY-10-h));c.lineTo(x+lean+3*sc,my(GY-10-h));c.quadraticCurveTo(x+lean*.2+6*sc,my(GY-10-h*.5),x+5*sc,my(GY-10));c.closePath();c.fillStyle='#d8d0c0';c.fill();
   for(let j=0;j<3;j++){const bx=x+lean*(.5+j*.25),by=my(GY-10-h*(.55+j*.2));stalk(c,bx,by,22*sc,(10+gust*8)*sc,2.2*sc,'#cfc6b4')}
   for(let j=0;j<5;j++){const lx=x+lean+(j-2)*13*sc+gust*6*sc,ly=my(GY-10-h-4+Math.abs(j-2)*7);ell(c,lx,ly,15*sc,5*sc,j%2?'#6a8f7a':'#5a8068');c.beginPath();c.moveTo(lx,ly);c.quadraticCurveTo(lx+(4+gust*6)*sc,ly+10*sc,lx+(2+gust*8)*sc,ly+18*sc);c.strokeStyle='#6a8f7a';c.lineWidth=1.6*sc;c.stroke()}}}
 /* kangaroo crossing */
 {const per=22,p=((t/per)%1),x=((p*(W+300)-150)-cam*.6)*sc,hop=Math.abs(Math.sin(p*TAU*9)),y=my(GY-16-hop*14),s=sc*.9;c.fillStyle='#8a5a3a';
  ell(c,x,y-8*s,9*s,6*s,'#8a5a3a');ell(c,x+8*s,y-16*s,3.6*s,3.2*s,'#8a5a3a');c.beginPath();c.moveTo(x+7*s,y-18*s);c.lineTo(x+6*s,y-24*s);c.lineTo(x+9*s,y-19*s);c.fillStyle='#8a5a3a';c.fill();
  c.beginPath();c.moveTo(x-8*s,y-8*s);c.quadraticCurveTo(x-20*s,y-4*s,x-24*s,y+(hop*6-3)*s);c.strokeStyle='#8a5a3a';c.lineWidth=3*s;c.lineCap='round';c.stroke();
  c.beginPath();c.moveTo(x-2*s,y-4*s);c.lineTo(x+4*s,y+(2-hop*5)*s);c.lineTo(x+9*s,y+(2-hop*5)*s);c.strokeStyle='#7a4a2e';c.lineWidth=2.6*s;c.stroke()}
 /* embers streaming up and away */
 for(let i=0;i<30;i++){const p=((t*(.1+H(i)*.08)+H(i+5))%1),x=((H(i+8)*W*1.1)+p*60*(1+gust)-cam*(.3+H(i)*.5))*sc,y=my(GY-14-p*(150+H(i+1)*50)),f=.5+.5*Math.sin(t*11+i*3);c.globalAlpha=(1-p)*(.5+f*.5);ell(c,x,y,(1+H(i+2)*1.6)*sc,(1+H(i+2)*1.6)*sc,f>.5?'#ffd060':'#ff7a2a');c.globalAlpha=1}
 {const o=.8,n=span(W,o,60);for(let i=0;i<n;i++){const x=mx(i*60+H(i+1)*30,o);if(x<-40||x>cw+40)continue;const r=(14+H(i+2)*12)*sc;ell(c,x,my(GY-18),r,r*.55,i%2?'#6a7a4a':'#5a6a42');ell(c,x+r*.2,my(GY-20),r*.6,r*.3,'#7f8f58')}}
 const rg=c.createLinearGradient(0,my(GY-22),0,my(GY));rg.addColorStop(0,'#a8522e');rg.addColorStop(1,'#8a4020');c.fillStyle=rg;c.fillRect(0,my(GY-22),cw,22*sc)}
function after(c,cam,sc,cw,ch,oy,t,GY,W){const gy=oy+GY*sc,g=c.createLinearGradient(0,gy-2*sc,0,gy+40*sc);g.addColorStop(0,'rgba(196,98,52,.94)');g.addColorStop(1,'rgba(122,58,34,.92)');c.fillStyle=g;c.fillRect(0,gy-3*sc,cw,ch-gy+3*sc);
 for(let i=0;i<40;i++){const x=(((i*53+H(i)*40)-cam)%(W+200)+W+200)%(W+200)-100;if((x)*sc>cw+20||x<-20)continue;ell(c,x*sc,gy+(4+H(i+2)*28)*sc,(2+H(i+4)*3)*sc,(1+H(i+4))*sc*.7,i%3?'rgba(60,56,54,.45)':'rgba(230,220,210,.35)')}
 for(let i=0;i<22;i++){const x=(((i*77+H(i+6)*50)-cam)%(W+200)+W+200)%(W+200)-100;if(x*sc>cw+20||x<-30)continue;const bx=x*sc;for(let j=0;j<4;j++)stalk(c,bx+j*3*sc,gy+(8+H(i)*8)*sc,(9+H(i+j)*7)*sc,(3+j+Math.sin(t*1.6+i+j)*3)*sc,1.4*sc,'#d8b04a')}
 for(let i=0;i<5;i++){const x=(((i*310+140)-cam)%(W+300)+W+300)%(W+300)-100;if(x*sc>cw+30||x<-30)continue;rr(c,x*sc-5*sc,gy+(10+H(i)*8)*sc-12*sc,10*sc,14*sc,2*sc,'#2a2624');ell(c,x*sc,gy+(10+H(i)*8)*sc-12*sc,5*sc,2*sc,'#4a4440')}
 for(let i=0;i<14;i++){const x=(((i*113+H(i+3)*60)-cam)%(W+200)+W+200)%(W+200)-100;if(x*sc>cw+10||x<-10)continue;c.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+i*1.7));ell(c,x*sc,gy+(14+H(i)*22)*sc,1.8*sc,1.2*sc,'#ff8a2a');c.globalAlpha=1}}
return{bg,after}})();

/* World 13 Sunken Coast (mangroves, seagrass, tides). Moving parts: a tide that rises and falls over the mudflat, waves rolling toward the shore,
   gulls and egrets gliding by, a boat drifting, fireflies pulsing in the mangroves, pneumatophores poking up as the water drops, foam at the shoreline. */
const BG13=(()=>{const {PI,TAU,H,sky,ridge,glow,cloud,bird,span,stalk}=BK;
const tide=t=>Math.sin(t*.35)*.5+.5;
function bg(c,cam,sc,cw,ch,oy,t,k,GY,W){const my=v=>oy+v*sc,mx=(v,o)=>(v-cam*o)*sc,td=tide(t);
 sky(c,oy,GY,sc,cw,ch,[[0,'#3a4a7a'],[.35,'#c8707a'],[.62,'#f2a080'],[.78,'#f8d0a0'],[1,'#fbe6c4']]);
 /* low sun and its glitter path */
 const sx=mx(470,.03),sy=my(GY-92);glow(c,sx,sy,150*sc,'rgba(255,190,120,',.85);ell(c,sx,sy,22*sc,22*sc,'#fff0c8');
 for(let i=0;i<4;i++)cloud(c,mx(200+i*330+((t*5)%400),.05),my(34+i%2*22),1.4*sc,i%2?'rgba(250,200,190,.8)':'rgba(240,160,160,.7)');
 /* distant dunes and a far headland */
 ridge(c,cam,sc,cw,oy,GY,.05,GY-60,5,.008,3,.02,'#7a8aa8',2);
 /* the open sea: horizon band with rolling wave lines */
 const hy=my(GY-84);const sg=c.createLinearGradient(0,hy,0,my(GY-34));sg.addColorStop(0,'#58a0b4');sg.addColorStop(1,'#2f8f9a');c.fillStyle=sg;c.fillRect(0,hy,cw,my(GY-34)-hy);
 for(let r=0;r<9;r++){const y0=my(GY-82+r*6.2),a=.18+r*.04;c.strokeStyle='rgba(255,255,255,'+a+')';c.lineWidth=(1+r*.25)*sc;c.beginPath();for(let x=-20;x<=cw+20;x+=18){const yy=y0+Math.sin(x*.03/sc*sc*.7+t*(1.1+r*.12)-r)*1.1*sc*(1+r*.2);x<=-20?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke()}
 /* sun glitter */
 for(let i=0;i<14;i++){const gy2=my(GY-80+i*2.8),w2=(10+i*5)*sc,jx=Math.sin(t*2+i*1.7)*6*sc;ell(c,sx+jx,gy2,w2*(.5+.5*Math.sin(t*3+i)),.8*sc,'rgba(255,240,200,.55)')}
 /* a little fishing boat drifting */
 {const bx=((t*4+260)%(W+300)-120-cam*.1)*sc,by=my(GY-62)+Math.sin(t*1.3)*sc;c.beginPath();c.moveTo(bx-16*sc,by-3*sc);c.lineTo(bx+16*sc,by-3*sc);c.lineTo(bx+10*sc,by+3*sc);c.lineTo(bx-12*sc,by+3*sc);c.closePath();c.fillStyle='#5a3a2a';c.fill();c.beginPath();c.moveTo(bx,by-3*sc);c.lineTo(bx,by-20*sc);c.lineTo(bx+13*sc,by-5*sc);c.closePath();c.fillStyle='#fff6e4';c.fill();c.fillRect(bx-.7*sc,by-20*sc,1.4*sc,17*sc)}
 /* far mangrove line: domed crowns on stilt roots */
 {const o=.22,n=span(W,o,64);for(let i=0;i<n;i++){const x=mx(i*64+H(i)*24,o),h=26+H(i+3)*20;if(x<-60||x>cw+60)continue;const b=my(GY-30);
   for(let j=0;j<4;j++){c.beginPath();c.moveTo(x+(j-1.5)*3*sc,b-h*.35*sc);c.quadraticCurveTo(x+(j-1.5)*9*sc,b-4*sc,x+(j-1.5)*12*sc,b+3*sc);c.strokeStyle='#3a4a3e';c.lineWidth=1.3*sc;c.stroke()}
   ell(c,x,b-h*sc*.75,20*sc,h*sc*.42,'#3f6a52');ell(c,x-8*sc,b-h*sc*.9,12*sc,h*sc*.3,'#4a7a5c');ell(c,x+10*sc,b-h*sc*.7,11*sc,h*sc*.3,'#386048')}}
 /* gulls and egrets */
 for(let i=0;i<6;i++){const p=((t*(.02+H(i)*.012)+H(i+4))%1),x=((p*(W+300)-120)-cam*.18)*sc,y=my(34+H(i+2)*44+Math.sin(p*14+i)*5),big=i%3===0;bird(c,x,y,(big?1.6:1.1)*sc,t*(big?4:7)+i,big?'#f4f0e8':'#fff')}
 /* tidal channel in front of the mid mangroves: the tide level moves its edge */
 {const wl=GY-24+(1-td)*7;const wg=c.createLinearGradient(0,my(wl),0,my(GY));wg.addColorStop(0,'rgba(70,160,170,.95)');wg.addColorStop(1,'rgba(40,110,124,.95)');c.fillStyle=wg;c.fillRect(0,my(wl),cw,my(GY)-my(wl));
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.4*sc;c.beginPath();for(let x=-10;x<=cw+10;x+=14){const yy=my(wl)+Math.sin(x*.05/sc*sc*.6+t*1.6)*1.1*sc;x<=-10?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke()}
 /* near mangroves: trunk, arching stilt roots, dense crown, hanging propagules, fireflies at dusk */
 {const o=.5,n=span(W,o,170);for(let i=0;i<n;i++){const x=mx(i*170+H(i+6)*60,o),h=58+H(i+1)*24;if(x<-90||x>cw+90)continue;const b=my(GY-6),sw=Math.sin(t*.9+i)*1.4*sc;
   for(let j=0;j<7;j++){const d=j-3;c.beginPath();c.moveTo(x+d*2.5*sc,b-h*.4*sc);c.quadraticCurveTo(x+d*12*sc,b-h*.34*sc,x+d*13*sc,b+2*sc);c.strokeStyle='#4a3a2c';c.lineWidth=(2.4-Math.abs(d)*.2)*sc;c.lineCap='round';c.stroke()}
   c.beginPath();c.moveTo(x-3*sc,b-h*.4*sc);c.lineTo(x-2*sc+sw*.3,b-h*.92*sc);c.lineTo(x+3*sc+sw*.3,b-h*.92*sc);c.lineTo(x+3*sc,b-h*.4*sc);c.fillStyle='#5a4a3a';c.fill();
   for(let j=0;j<5;j++){const lx=x+(j-2)*14*sc+sw,ly=b-(h*.95+Math.abs(j-2)*-3-(j%2)*5)*sc;ell(c,lx,ly,19*sc,11*sc,['#2f7a4e','#3a8a5a','#2a6e48','#44965f','#337a50'][j])}
   for(let j=0;j<6;j++){const lx=x+(j-2.5)*11*sc+sw,ly=b-h*.86*sc;c.beginPath();c.moveTo(lx,ly);c.lineTo(lx+sw*.1,ly+(11+H(i+j)*5)*sc);c.strokeStyle='#6a8a3a';c.lineWidth=1.3*sc;c.stroke()}
   for(let j=0;j<4;j++){const ph=Math.sin(t*2.2+i*3+j*2);if(ph>0){c.globalAlpha=ph;glow(c,x+(j-1.5)*18*sc+Math.sin(t*.8+j)*7*sc,b-(h*.7+H(i+j)*14)*sc,9*sc,'rgba(250,240,120,',.9);c.globalAlpha=1}}}}
 const rg=c.createLinearGradient(0,my(GY-14),0,my(GY));rg.addColorStop(0,'#7a6a52');rg.addColorStop(1,'#5a4a38');c.fillStyle=rg;c.fillRect(0,my(GY-14),cw,14*sc)}
function after(c,cam,sc,cw,ch,oy,t,GY,W){const gy=oy+GY*sc,td=tide(t),g=c.createLinearGradient(0,gy-2*sc,0,gy+40*sc);g.addColorStop(0,'rgba(120,102,78,.95)');g.addColorStop(1,'rgba(80,66,50,.94)');c.fillStyle=g;c.fillRect(0,gy-3*sc,cw,ch-gy+3*sc);
 /* tide water sheet across the mud: depth follows the tide, soft shimmering lines, foam edge */
 const wy=gy+(30-td*22)*sc;const wg=c.createLinearGradient(0,wy,0,ch);wg.addColorStop(0,'rgba(80,170,178,.55)');wg.addColorStop(1,'rgba(46,120,134,.75)');c.fillStyle=wg;c.fillRect(0,wy,cw,ch-wy);
 c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=1.6*sc;c.beginPath();for(let x=-10;x<=cw+10;x+=12){const yy=wy+Math.sin(x*.045/sc*sc*.8+t*1.4)*1.4*sc;x<=-10?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke();
 for(let i=0;i<10;i++){const x=(((i*120+(t*9))%(W+200))-100-cam)*sc;if(x<-20||x>cw+20)continue;ell(c,x,wy+(4+H(i)*10)*sc,(8+H(i+2)*8)*sc,.9*sc,'rgba(255,255,255,.45)')}
 /* pneumatophores: pencil roots, taller when the tide is out */
 for(let i=0;i<44;i++){const wx=i*47+H(i)*30,x=(wx-cam)*sc;if(x<-10||x>cw+10)continue;const y=gy+(3+H(i+3)*14)*sc,h=(5+H(i+1)*9)*(.5+(1-td)*.7)*sc;c.beginPath();c.moveTo(x,y);c.lineTo(x+(H(i+7)-.5)*2*sc,y-h);c.strokeStyle='#5a4632';c.lineWidth=1.6*sc;c.lineCap='round';c.stroke()}
 /* seagrass blades waving in the shallows */
 for(let i=0;i<26;i++){const wx=i*79+H(i+8)*40,x=(wx-cam)*sc;if(x<-10||x>cw+10)continue;for(let j=0;j<4;j++)stalk(c,x+j*3*sc,gy+(16+H(i)*10)*sc,(10+H(i+j)*7)*sc,(Math.sin(t*1.8+i+j)*4)*sc,1.5*sc,j%2?'#4aa86a':'#3a9a5a')}
 /* fiddler crabs scuttling: small bodies with one big claw */
 for(let i=0;i<3;i++){const p=((t*.04+i*.31)%1),dir=i%2?1:-1,x=(((i*360+(dir>0?p:1-p)*500))-cam)*sc,y=gy+(18+i*5)*sc;if(x<-20||x>cw+20)continue;ell(c,x,y,3.2*sc,2.2*sc,'#e0603a');ell(c,x+dir*4.4*sc,y-1.6*sc,2.4*sc,1.8*sc,'#e0603a');c.strokeStyle='#e0603a';c.lineWidth=.9*sc;for(let j=-1;j<=1;j++){c.beginPath();c.moveTo(x+j*1.6*sc,y+1*sc);c.lineTo(x+j*2.6*sc,y+3.2*sc+Math.sin(t*14+j)*.6*sc);c.stroke()}}}
return{bg,after}})();

/* World 14 Redwood Giants (Pacific Northwest). Moving parts: banks of fog sliding through the trunks, shafts of light that slowly breathe and drift,
   drips falling from the canopy with tiny splash rings, needles and leaves drifting down, ferns swaying near the ground, a banana slug inching along. */
const BG14=(()=>{const {PI,TAU,H,sky,ridge,glow,span,stalk,shaft}=BK;
function trunk(c,x,sc,oy,GY,w,col,hl,top){const b=oy+(GY-6)*sc,t0=top;c.beginPath();c.moveTo(x-w*1.5,b);c.quadraticCurveTo(x-w*1.0,b-26*sc,x-w*.85,b-60*sc);c.lineTo(x-w*.8,t0);c.lineTo(x+w*.8,t0);c.lineTo(x+w*.9,b-60*sc);c.quadraticCurveTo(x+w*1.05,b-24*sc,x+w*1.6,b);c.closePath();c.fillStyle=col;c.fill();
 c.fillStyle=hl;c.fillRect(x-w*.55,t0,w*.28,b-t0-8*sc);
 for(let j=0;j<5;j++){c.beginPath();c.moveTo(x-w*.4+j*w*.22,b-2*sc);c.lineTo(x-w*.35+j*w*.2,t0);c.strokeStyle='rgba(50,18,8,.35)';c.lineWidth=1.2*sc;c.stroke()}}
function bg(c,cam,sc,cw,ch,oy,t,k,GY,W){const my=v=>oy+v*sc,mx=(v,o)=>(v-cam*o)*sc;
 sky(c,oy,GY,sc,cw,ch,[[0,'#2a4a3a'],[.5,'#6a8a78'],[1,'#c8d8cc']]);
 /* far trunks in blue-green mist */
 for(const [o,sp,w,col,hl,al] of[[.12,95,8,'#4a6a5a','#5a7a68'],[.24,128,11,'#5a5a4a','#6a6a58'],[.42,172,17,'#6a3a2a','#8a5238']]){const n=span(W,o,sp);for(let i=0;i<n;i++){const x=mx(i*sp+H(i,o*9)*sp*.5,o);if(x<-60||x>cw+60)continue;trunk(c,x,sc,oy,GY,w*sc,col,hl,oy-10)}
  /* mist layer after each depth */
  const fg=c.createLinearGradient(0,my(GY-70),0,my(GY));fg.addColorStop(0,'rgba(210,225,216,0)');fg.addColorStop(1,'rgba(210,225,216,'+(.26-o*.3)+')');c.fillStyle=fg;c.fillRect(0,my(GY-70),cw,70*sc)}
 /* canopy lid: dark green foliage hanging along the top edge */
 for(let i=0;i<14;i++){const x=mx(i*110+H(i)*30,.5),y=oy+(6+H(i+2)*18)*sc;ell(c,x,y,60*sc,24*sc,i%2?'#1f4a36':'#17402e')}
 /* shafts of light, breathing and drifting */
 for(let i=0;i<6;i++){const x=mx(i*210+60+Math.sin(t*.12+i)*30,.3),b=.5+.5*Math.sin(t*.45+i*1.9);shaft(c,x,oy,my(GY-4),14*sc,38*sc,-60*sc,'rgba(250,238,170,'+(.07+b*.11)+')');shaft(c,x+8*sc,oy,my(GY-4),5*sc,14*sc,-60*sc,'rgba(255,246,190,'+(.05+b*.08)+')')}
 /* sunlit dust motes inside the shafts */
 for(let i=0;i<26;i++){const p=((t*.03+H(i)*3)%1),x=mx(i*58+H(i+4)*40+Math.sin(t*.7+i)*14,.3)-p*60*sc,y=oy+p*(GY-4)*sc;c.globalAlpha=.5*Math.sin(p*PI);ell(c,x,y,1.3*sc,1.3*sc,'#fff4c0');c.globalAlpha=1}
 /* fog banks sliding through */
 for(let i=0;i<8;i++){const p=((t*(.012+H(i)*.008)+i/8)%1),x=(p*(W+600)-300-cam*(.2+H(i+1)*.4))*sc,y=my(GY-24-H(i+3)*40),r=(120+H(i+2)*90)*sc;c.globalAlpha=.24*Math.sin(p*PI);ell(c,x,y,r,r*.14,'#eef4ee');ell(c,x+r*.3,y+6*sc,r*.7,r*.1,'#eef4ee');c.globalAlpha=1}
 /* drips from the canopy with splash rings */
 for(let i=0;i<9;i++){const per=2.4+H(i)*1.6,p=((t+i*1.37)%per)/per,x=mx(60+i*150+H(i+9)*60,.8),fall=Math.min(1,p/.55);
  if(p<.55){const y=oy+(10+fall*fall*(GY-22))*sc;ell(c,x,y,1.2*sc,2.6*sc,'rgba(220,240,250,.75)')}else{const q=(p-.55)/.45;c.strokeStyle='rgba(220,240,250,'+(.6*(1-q))+')';c.lineWidth=1*sc;c.beginPath();c.ellipse(x,my(GY-12),(2+q*9)*sc,(1+q*2.6)*sc,0,0,TAU);c.stroke()}}
 /* needles drifting down */
 for(let i=0;i<24;i++){const p=((t*(.05+H(i)*.04)+H(i+3))%1),x=mx(H(i+7)*W*1.1,.6)+Math.sin(t*1.1+i*2)*10*sc,y=oy+p*(GY-6)*sc;c.save();c.translate(x,y);c.rotate(t*1.4+i);c.fillStyle=i%3?'#8a5a2a':'#4a7a3a';c.fillRect(-3*sc,-.5*sc,6*sc,1*sc);c.restore()}
 const rg=c.createLinearGradient(0,my(GY-14),0,my(GY));rg.addColorStop(0,'#4a3a26');rg.addColorStop(1,'#33281a');c.fillStyle=rg;c.fillRect(0,my(GY-14),cw,14*sc)}
function after(c,cam,sc,cw,ch,oy,t,GY,W){const gy=oy+GY*sc,g=c.createLinearGradient(0,gy-2*sc,0,gy+40*sc);g.addColorStop(0,'rgba(74,58,36,.96)');g.addColorStop(1,'rgba(44,34,22,.95)');c.fillStyle=g;c.fillRect(0,gy-3*sc,cw,ch-gy+3*sc);
 /* needle litter and moss */
 for(let i=0;i<60;i++){const x=(((i*41+H(i)*30)-cam)%(W+200)+W+200)%(W+200)-100;if(x*sc>cw+10||x<-10)continue;c.save();c.translate(x*sc,gy+(3+H(i+2)*34)*sc);c.rotate(H(i+5)*3);c.fillStyle=i%4?'#7a4a22':'#5a7a38';c.fillRect(-3*sc,0,6*sc,1.1*sc);c.restore()}
 for(let i=0;i<10;i++){const x=(((i*149+30)-cam)%(W+200)+W+200)%(W+200)-100;if(x*sc>cw+40||x<-40)continue;ell(c,x*sc,gy+(14+H(i)*14)*sc,(16+H(i+1)*10)*sc,3.6*sc,'#5f8a3c');ell(c,x*sc+3*sc,gy+(13+H(i)*14)*sc,(10)*sc,2*sc,'#78a64a')}
 /* sword ferns swaying: arching fronds with leaflets */
 for(let i=0;i<13;i++){const x=(((i*118+H(i+3)*40)-cam)%(W+240)+W+240)%(W+240)-120;if(x*sc>cw+60||x<-60)continue;const bx=x*sc,by=gy+(10+H(i)*12)*sc;
  for(let j=0;j<7;j++){const d=j-3,sw=Math.sin(t*1.3+i+j*.4)*2.5*sc,ex=bx+d*11*sc+sw,ey=by-(18-Math.abs(d)*2.6+H(i+j)*5)*sc;c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(bx+d*5*sc,ey-6*sc,ex,ey);c.strokeStyle=j%2?'#2f7a3a':'#3a8a44';c.lineWidth=1.4*sc;c.lineCap='round';c.stroke();
   for(let q=1;q<=4;q++){const f=q/4.6,lx=bx+(ex-bx)*f,ly=by+(ey-by)*f-Math.sin(f*PI)*5*sc;c.beginPath();c.moveTo(lx,ly);c.lineTo(lx-3*sc,ly+3*sc);c.moveTo(lx,ly);c.lineTo(lx+3*sc,ly+3*sc);c.stroke()}}}
 /* a banana slug inching along */
 {const p=((t*.012)%1),x=(p*(W+100)-50-cam)*sc,y=gy+22*sc;if(x>-20&&x<cw+20){const s=sc*(1+Math.sin(t*3)*.08);ell(c,x,y,9*s,2.6*sc,'#e6c438');ell(c,x+7*s,y-1.6*sc,2.4*sc,1.8*sc,'#e6c438');c.strokeStyle='#e6c438';c.lineWidth=.8*sc;c.beginPath();c.moveTo(x+8*s,y-3*sc);c.lineTo(x+9*s,y-6*sc);c.moveTo(x+9*s,y-3*sc);c.lineTo(x+11*s,y-5.4*sc);c.stroke();ell(c,x-2*s,y-.4*sc,1.1*sc,.9*sc,'rgba(90,60,10,.6)')}}}
return{bg,after}})();

/* World 15 High Alpine (Himalaya and Andes). Moving parts: prayer flags snapping in the wind, snow plumes streaming off the summits, fast thin clouds,
   a condor riding a thermal, a string of yaks/llamas-by-silhouette on the far ridge, spindrift blowing across the scree, cushion plants and flowers nodding. */
const BG15=(()=>{const {PI,TAU,H,sky,ridge,glow,cloud,bird,tri,span,stalk}=BK;
const peak=(c,x,b,w,h,sc,col,snow,t,i,plume)=>{c.beginPath();c.moveTo(x-w,b);c.lineTo(x-w*.42,b-h*.58);c.lineTo(x-w*.18,b-h*.5);c.lineTo(x,b-h);c.lineTo(x+w*.2,b-h*.7);c.lineTo(x+w*.5,b-h*.62);c.lineTo(x+w,b);c.closePath();c.fillStyle=col;c.fill();
 c.beginPath();c.moveTo(x-w*.42,b-h*.58);c.lineTo(x-w*.18,b-h*.5);c.lineTo(x,b-h);c.lineTo(x+w*.2,b-h*.7);c.lineTo(x+w*.5,b-h*.62);c.lineTo(x+w*.32,b-h*.5);c.lineTo(x+w*.12,b-h*.6);c.lineTo(x-w*.04,b-h*.52);c.lineTo(x-w*.26,b-h*.38);c.closePath();c.fillStyle=snow;c.fill();
 c.beginPath();c.moveTo(x-w*.05,b-h*.9);c.lineTo(x-w*.18,b-h*.5);c.lineTo(x-w*.1,b-h*.45);c.closePath();c.fillStyle='rgba(120,150,190,.45)';c.fill();
 if(plume)for(let j=0;j<6;j++){const p=((t*.28+j/6+H(i)*2)%1);c.globalAlpha=.55*(1-p);ell(c,x+w*.05+p*w*1.1,b-h+p*h*.06+j*1.2*sc,(6+p*26)*sc,(2+p*5)*sc,'#fff');c.globalAlpha=1}};
function bg(c,cam,sc,cw,ch,oy,t,k,GY,W){const my=v=>oy+v*sc,mx=(v,o)=>(v-cam*o)*sc;
 sky(c,oy,GY,sc,cw,ch,[[0,'#2a5a98'],[.45,'#4a82bc'],[.8,'#a8cce4'],[1,'#d8ecf4']]);
 glow(c,mx(500,.02),my(60),150*sc,'rgba(255,255,240,',.55);ell(c,mx(500,.02),my(60),18*sc,18*sc,'#fffef0');
 /* thin fast clouds streaming across */
 for(let i=0;i<7;i++){const x=(((i*230+t*(14+i*3))%(W+500))-200-cam*.05)*sc;ell(c,x,my(30+H(i)*60),(56+H(i+2)*40)*sc,5*sc,'rgba(255,255,255,.62)');ell(c,x+40*sc,my(32+H(i)*60),(34+H(i+3)*20)*sc,3.4*sc,'rgba(255,255,255,.5)')}
 /* far giant peaks with spindrift plumes, then nearer granite */
 {const o=.06,n=span(W,o,340);for(let i=0;i<n;i++){const x=mx(i*340+H(i)*80,o);if(x<-260*sc||x>cw+260*sc)continue;peak(c,x,my(GY-18),150*sc,(150+H(i+1)*60)*sc,sc,'#6a7e9a','#f4f8fc',t,i,true)}}
 {const o=.16,n=span(W,o,230);for(let i=0;i<n;i++){const x=mx(i*230+H(i+7)*60,o);if(x<-160*sc||x>cw+160*sc)continue;peak(c,x,my(GY-10),110*sc,(92+H(i+4)*40)*sc,sc,'#8a929a','#fafcff',t,i+9,i%2===0)}}
 /* condor soaring on a thermal circle */
 {const cx=mx(380,.2),cy=my(70),a=t*.5,x=cx+Math.cos(a)*180*sc,y=cy+Math.sin(a)*14*sc;const sp=Math.cos(a)>0?1:-1;c.beginPath();c.moveTo(x-17*sc*sp,y+2*sc);c.quadraticCurveTo(x-6*sc*sp,y-5*sc,x,y);c.quadraticCurveTo(x+6*sc*sp,y-5*sc,x+17*sc*sp,y+2*sc);c.strokeStyle='#1a1a22';c.lineWidth=2.6*sc;c.lineCap='round';c.stroke();ell(c,x,y+.6*sc,3*sc,1.6*sc,'#1a1a22');ell(c,x,y-.4*sc,2.2*sc,1.2*sc,'#f4f4f0')}
 /* prayer-flag line on the near ridge: two poles with five-colour pennants, rippling */
 ridge(c,cam,sc,cw,oy,GY,.3,GY-44,10,.012,5,.03,'#6a7480',3);
 {const o=.3;for(const px of[190,520]){const x0=mx(px,o),x1=mx(px+230,o),yb=my(GY-48);c.strokeStyle='#4a3a2a';c.lineWidth=2.4*sc;c.beginPath();c.moveTo(x0,yb+6*sc);c.lineTo(x0,yb-32*sc);c.moveTo(x1,yb+6*sc);c.lineTo(x1,yb-32*sc);c.stroke();
   const cols=['#2a6ac8','#f4f4f4','#d83a2a','#3aa84a','#f0c828'];c.strokeStyle='#3a3a3a';c.lineWidth=.9*sc;c.beginPath();for(let j=0;j<=24;j++){const f=j/24,x=x0+(x1-x0)*f,y=yb-32*sc+Math.sin(f*PI)*11*sc;j?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
   for(let j=0;j<22;j++){const f=(j+.5)/23,x=x0+(x1-x0)*f,y=yb-32*sc+Math.sin(f*PI)*11*sc,fl=Math.sin(t*9+j*.9)*3*sc+Math.sin(t*5.3+j)*2*sc;c.beginPath();c.moveTo(x-3.4*sc,y);c.lineTo(x+3.4*sc,y);c.lineTo(x+3.4*sc+fl,y+9*sc);c.lineTo(x-3.4*sc+fl,y+9*sc+Math.sin(t*7+j)*1.2*sc);c.closePath();c.fillStyle=cols[j%5];c.fill()}}}
 /* a string of pack animals on the near ridge */
 {const o=.3,p=((t*.012)%1);for(let i=0;i<5;i++){const wx=(p*(W+200))-100+i*26,x=mx(wx,o)-0,y=my(GY-44-Math.sin(wx*.012+3)*10-Math.sin(wx*.03+3)*5)+Math.sin(t*5+i)*.6*sc;ell(c,x,y-6*sc,7*sc,4*sc,'#3a2a22');ell(c,x+6*sc,y-10*sc,2.6*sc,2.2*sc,'#3a2a22');c.strokeStyle='#3a2a22';c.lineWidth=1.6*sc;c.beginPath();c.moveTo(x-3*sc,y-3*sc);c.lineTo(x-3*sc+Math.sin(t*5+i)*1.2*sc,y+1*sc);c.moveTo(x+3*sc,y-3*sc);c.lineTo(x+3*sc-Math.sin(t*5+i)*1.2*sc,y+1*sc);c.stroke();rr(c,x-4*sc,y-9.6*sc,7*sc,3*sc,1*sc,i%2?'#d83a2a':'#2a6ac8')}}
 ridge(c,cam,sc,cw,oy,GY,.55,GY-26,8,.016,4,.04,'#7e8890',5);
 /* spindrift: snow lines blown across */
 for(let i=0;i<30;i++){const p=((t*(.18+H(i)*.14)+H(i+2))%1),x=(p*(W+400)-200-cam*.7)*sc,y=my(GY-90+H(i+5)*84)+Math.sin(t*2+i)*2*sc;c.globalAlpha=.55*Math.sin(p*PI);c.strokeStyle='#fff';c.lineWidth=1.1*sc;c.beginPath();c.moveTo(x,y);c.lineTo(x-(10+H(i)*14)*sc,y+1.5*sc);c.stroke();c.globalAlpha=1}
 const rg=c.createLinearGradient(0,my(GY-16),0,my(GY));rg.addColorStop(0,'#9aa0a4');rg.addColorStop(1,'#80868a');c.fillStyle=rg;c.fillRect(0,my(GY-16),cw,16*sc)}
function after(c,cam,sc,cw,ch,oy,t,GY,W){const gy=oy+GY*sc,g=c.createLinearGradient(0,gy-2*sc,0,gy+40*sc);g.addColorStop(0,'rgba(150,154,158,.96)');g.addColorStop(1,'rgba(106,110,116,.95)');c.fillStyle=g;c.fillRect(0,gy-3*sc,cw,ch-gy+3*sc);
 /* scree and snow patches */
 for(let i=0;i<46;i++){const x=(((i*47+H(i)*36)-cam)%(W+200)+W+200)%(W+200)-100;if(x*sc>cw+10||x<-10)continue;ell(c,x*sc,gy+(3+H(i+2)*34)*sc,(2+H(i+4)*4)*sc,(1+H(i+4)*2)*sc,i%3?'#8a9096':'#b4b8bc')}
 for(let i=0;i<9;i++){const x=(((i*170+40)-cam)%(W+300)+W+300)%(W+300)-120;if(x*sc>cw+60||x<-60)continue;ell(c,x*sc,gy+(10+H(i)*16)*sc,(26+H(i+1)*20)*sc,3.4*sc,'#f2f6fa');ell(c,x*sc+6*sc,gy+(9+H(i)*16)*sc,14*sc,1.6*sc,'#fff')}
 /* cushion plants and little alpine flowers nodding in the wind */
 for(let i=0;i<22;i++){const x=(((i*91+H(i+5)*40)-cam)%(W+200)+W+200)%(W+200)-100;if(x*sc>cw+20||x<-20)continue;const bx=x*sc,by=gy+(8+H(i)*18)*sc;ell(c,bx,by,(7+H(i+1)*4)*sc,3.6*sc,i%2?'#5a8a4a':'#7a9a52');
  if(i%3===0){const nod=Math.sin(t*2.4+i)*2.5*sc;stalk(c,bx-2*sc,by,10*sc,nod,1.2*sc,'#4a7a3a');ell(c,bx-2*sc+nod,by-10*sc,2.3*sc,2.3*sc,i%2?'#4a5ae0':'#fafafa')}}}
return{bg,after}})();

/* World 16 Mediterranean and Cape Fynbos. Moving parts: a "tablecloth" of cloud pouring over a flat-topped mountain, heat shimmer on the terraces, sailboats on the sea,
   swallows, cypress and olive trees swaying, a windmill, lavender rows pulsing in the breeze, cicada-bright dust motes and drifting seed fluff. */
const BG16=(()=>{const {PI,TAU,H,sky,ridge,glow,cloud,bird,span,stalk}=BK;
function bg(c,cam,sc,cw,ch,oy,t,k,GY,W){const my=v=>oy+v*sc,mx=(v,o)=>(v-cam*o)*sc;
 sky(c,oy,GY,sc,cw,ch,[[0,'#2a7ac0'],[.5,'#6ab0e0'],[.85,'#cfe8f4'],[1,'#f8f2e0']]);
 glow(c,mx(130,.02),my(60),150*sc,'rgba(255,248,210,',.6);ell(c,mx(130,.02),my(60),20*sc,20*sc,'#fff8d8');
 /* flat-topped mountain with a cloud tablecloth that rolls over the edge */
 {const o=.05,x=mx(380,o),b=my(GY-20),tw=250*sc,th=118*sc;c.beginPath();c.moveTo(x-tw*1.6,b);c.lineTo(x-tw*1.0,b-th*.55);c.lineTo(x-tw*.82,b-th);c.lineTo(x+tw*.82,b-th);c.lineTo(x+tw*1.05,b-th*.5);c.lineTo(x+tw*1.8,b);c.closePath();c.fillStyle='#8a8aa4';c.fill();
  c.beginPath();c.moveTo(x-tw*.2,b-th);c.lineTo(x+tw*.82,b-th);c.lineTo(x+tw*1.05,b-th*.5);c.lineTo(x+tw*.3,b-th*.2);c.closePath();c.fillStyle='rgba(60,50,80,.18)';c.fill();
  for(let i=0;i<9;i++){const ph=((t*.07+i/9)%1),px=x-tw*.8+ph*tw*1.7,py=b-th-3*sc+Math.max(0,ph-.7)*th*1.6,r=(30+H(i)*22)*sc;ell(c,px,py,r,r*.38,'rgba(255,255,255,.92)');ell(c,px+r*.4,py-5*sc,r*.6,r*.3,'#fff')}
  for(let i=0;i<7;i++){const ph=((t*.09+i/7)%1),px=x+tw*.72+ph*28*sc,py=b-th+ph*th*.75,r=(24-ph*16)*sc;c.globalAlpha=1-ph;ell(c,px,py,r*.8,r*.5,'#fff');c.globalAlpha=1}}
 /* sea and sailboats */
 {const hy=my(GY-52);const sg=c.createLinearGradient(0,hy,0,my(GY-30));sg.addColorStop(0,'#3a8ed0');sg.addColorStop(1,'#2a6eb0');c.fillStyle=sg;c.fillRect(0,hy,cw,my(GY-30)-hy);
  for(let r=0;r<6;r++){c.strokeStyle='rgba(255,255,255,'+(.15+r*.06)+')';c.lineWidth=1.2*sc;c.beginPath();for(let x=-10;x<=cw+10;x+=16){const yy=hy+(r*3.6+2)*sc+Math.sin(x*.04+t*(1+r*.2)+r)*1*sc;x<=-10?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke()}
  for(let i=0;i<3;i++){const bx=(((t*(3+i)+i*360)%(W+300))-100-cam*.08)*sc,by=hy+(6+i*5)*sc+Math.sin(t*1.2+i)*sc,s=sc*(1-i*.12);c.beginPath();c.moveTo(bx-9*s,by);c.lineTo(bx+9*s,by);c.lineTo(bx+6*s,by+3*s);c.lineTo(bx-6*s,by+3*s);c.closePath();c.fillStyle='#f4f0e6';c.fill();c.beginPath();c.moveTo(bx,by);c.lineTo(bx,by-16*s);c.lineTo(bx+9*s,by-1*s);c.closePath();c.fillStyle='#fff';c.fill();c.beginPath();c.moveTo(bx-1*s,by);c.lineTo(bx-1*s,by-12*s);c.lineTo(bx-8*s,by-1*s);c.closePath();c.fillStyle=i%2?'#e8785a':'#8ac8e8';c.fill()}}
 /* terraced hill with whitewashed houses and a windmill */
 ridge(c,cam,sc,cw,oy,GY,.2,GY-36,12,.01,5,.03,'#b89a64',4);
 {const o=.22,n=span(W,o,52);for(let i=0;i<n;i++){const x=mx(i*52+H(i)*20,o);if(x<-30||x>cw+30)continue;const wx=i*52+H(i)*20,y=my(GY-30-Math.sin(wx*.01+4)*12-Math.sin(wx*.03+4)*5)+0;if(H(i+3)<.55){const w=(11+H(i+1)*8)*sc,h=(9+H(i+2)*6)*sc;rr(c,x-w/2,y-h,w,h,1*sc,'#f6efe2');c.beginPath();c.moveTo(x-w/2-1.5*sc,y-h);c.lineTo(x,y-h-5*sc);c.lineTo(x+w/2+1.5*sc,y-h);c.closePath();c.fillStyle='#c8683a';c.fill();rr(c,x-1.4*sc,y-5*sc,2.8*sc,5*sc,.5*sc,'#3a6aa8')}else{stalk(c,x,y,(30+H(i)*14)*sc,Math.sin(t*1.2+i)*1.6*sc,6*sc,'#2f5a3a')}}}
 {const wx=mx(260,.22),wy=my(GY-52-Math.sin(560*.01+4)*12);c.fillStyle='#f0e6d0';c.beginPath();c.moveTo(wx-7*sc,wy);c.lineTo(wx-4*sc,wy-26*sc);c.lineTo(wx+4*sc,wy-26*sc);c.lineTo(wx+7*sc,wy);c.closePath();c.fill();c.save();c.translate(wx,wy-26*sc);c.rotate(t*.9);for(let j=0;j<4;j++){c.rotate(PI/2);rr(c,0,-1.4*sc,22*sc,2.8*sc,1*sc,'#fffaf0');rr(c,5*sc,-5*sc,16*sc,5*sc,.8*sc,'rgba(255,250,240,.9)')}c.restore()}
 /* olive trees and cypress swaying */
 {const o=.5,n=span(W,o,96);for(let i=0;i<n;i++){const x=mx(i*96+H(i+8)*40,o);if(x<-40||x>cw+40)continue;const b=my(GY-14),sw=Math.sin(t*1.1+i)*2*sc;
   if(i%3===0){const h=(52+H(i)*18)*sc;c.beginPath();c.moveTo(x-6*sc,b);c.quadraticCurveTo(x-8*sc+sw*.4,b-h*.55,x+sw,b-h);c.quadraticCurveTo(x+8*sc+sw*.4,b-h*.55,x+6*sc,b);c.closePath();c.fillStyle='#244a34';c.fill();c.beginPath();c.moveTo(x-2*sc,b);c.quadraticCurveTo(x-3*sc+sw*.4,b-h*.5,x+sw*.9,b-h*.9);c.strokeStyle='#336a46';c.lineWidth=2.4*sc;c.stroke()}
   else{c.beginPath();c.moveTo(x-2*sc,b);c.quadraticCurveTo(x-6*sc,b-14*sc,x-4*sc,b-24*sc);c.lineTo(x+4*sc,b-24*sc);c.quadraticCurveTo(x+6*sc,b-14*sc,x+3*sc,b);c.fillStyle='#6a5a4a';c.fill();for(let j=0;j<4;j++)ell(c,x+(j-1.5)*10*sc+sw,b-(28+(j%2)*5)*sc,13*sc,7*sc,['#8a9a6a','#7a8a5a','#98a874','#869664'][j])}}}
 /* swallows */
 for(let i=0;i<5;i++){const p=((t*(.05+H(i)*.02)+H(i+3))%1),x=((p*(W+300)-100)-cam*.3)*sc,y=my(30+H(i+1)*50+Math.sin(p*22+i)*8);bird(c,x,y,1*sc,t*9+i,'#2a2a38')}
 /* heat shimmer lines over the terraces */
 for(let i=0;i<7;i++){const p=((t*.2+i*.13)%1),y=my(GY-34-i*4)+Math.sin(t*3+i)*.6*sc;c.globalAlpha=.16;c.strokeStyle='#fff';c.lineWidth=1.2*sc;c.beginPath();for(let x=0;x<=cw;x+=14){const yy=y+Math.sin(x*.06+t*5+i)*1.3*sc;x?c.lineTo(x,yy):c.moveTo(x,yy)}c.stroke();c.globalAlpha=1}
 const rg=c.createLinearGradient(0,my(GY-14),0,my(GY));rg.addColorStop(0,'#b88a58');rg.addColorStop(1,'#9a6c40');c.fillStyle=rg;c.fillRect(0,my(GY-14),cw,14*sc)}
function after(c,cam,sc,cw,ch,oy,t,GY,W){const gy=oy+GY*sc,g=c.createLinearGradient(0,gy-2*sc,0,gy+40*sc);g.addColorStop(0,'rgba(206,138,88,.96)');g.addColorStop(1,'rgba(150,96,60,.95)');c.fillStyle=g;c.fillRect(0,gy-3*sc,cw,ch-gy+3*sc);
 /* dry-stone wall segments */
 for(let i=0;i<4;i++){const x=(((i*380+60)-cam)%(W+300)+W+300)%(W+300)-100;if(x*sc>cw+90||x<-90)continue;const bx=x*sc,by=gy+(24+H(i)*6)*sc;for(let r=0;r<3;r++)for(let q=0;q<7;q++){rr(c,bx+(q*12+(r%2)*6)*sc,by-(r*5+5)*sc,11*sc,4.6*sc,1.2*sc,(q+r)%2?'#b8a488':'#a89678')}}
 /* lavender rows pulsing and bending in the breeze */
 for(let r=0;r<2;r++)for(let i=0;i<30;i++){const x=(((i*52+r*21+H(i+r)*12)-cam)%(W+200)+W+200)%(W+200)-100;if(x*sc>cw+10||x<-10)continue;const bx=x*sc,by=gy+(9+r*17)*sc;for(let j=0;j<3;j++){const sw=Math.sin(t*1.8+i*.7+j)*2.4*sc;stalk(c,bx+j*2.6*sc,by,(11+H(i+j)*4)*sc,sw,1*sc,'#6a8a4a');ell(c,bx+j*2.6*sc+sw,by-(11+H(i+j)*4)*sc,1.3*sc,3.2*sc,(Math.sin(t*2+i)>0?'#9a6ad0':'#8a5ac0'))}}
 /* restios, protea and cistus bits for the fynbos half */
 for(let i=0;i<12;i++){const x=(((i*124+H(i+9)*40)-cam)%(W+240)+W+240)%(W+240)-100;if(x*sc>cw+20||x<-20)continue;const bx=x*sc,by=gy+(14+H(i)*14)*sc;if(i%2){for(let j=0;j<5;j++)stalk(c,bx+(j-2)*1.8*sc,by,(14+H(i+j)*6)*sc,(Math.sin(t*1.5+i+j*.5)*2.6+(j-2)*1.6)*sc,.9*sc,'#9a8a4a')}else{ell(c,bx,by,6*sc,3.4*sc,'#4a6a42');for(let j=0;j<7;j++){const an=j/7*TAU;ell(c,bx+Math.cos(an)*3.4*sc,by-5*sc+Math.sin(an)*3*sc,2*sc,2.6*sc,'#e8588a')}ell(c,bx,by-5*sc,2.2*sc,2.2*sc,'#f8e0a0')}}
 /* seed fluff drifting */
 for(let i=0;i<10;i++){const p=((t*.05+H(i))%1),x=(p*(W+100)-50-cam*.9)*sc,y=gy-(8+H(i+2)*46)*sc+Math.sin(t*2+i)*4*sc;ell(c,x,y,1.4*sc,1.4*sc,'rgba(255,255,255,.7)')}}
return{bg,after}})();

/* World 17 Volcanic Island (Hawaii, Galapagos). Moving parts: a volcano with pulsing lava rivers, an ash column that boils up and spreads, lava bombs arcing out,
   a flash of volcanic lightning now and then, heat shimmer, a glowing sea with swells, sea stacks, palms swaying, glowing cracks in the ground, tiny sprouts. */
const BG17=(()=>{const {PI,TAU,H,sky,ridge,glow,bird,span,stalk}=BK;
function bg(c,cam,sc,cw,ch,oy,t,k,GY,W){const my=v=>oy+v*sc,mx=(v,o)=>(v-cam*o)*sc,pulse=.5+.5*Math.sin(t*1.7),flash=Math.max(0,Math.sin(t*.9+Math.sin(t*.37)*3)-.965)*28;
 sky(c,oy,GY,sc,cw,ch,[[0,'#1a1624'],[.4,'#3a2430'],[.75,'#8a3a2a'],[1,'#e0703a']]);
 /* stars through the ash */
 for(let i=0;i<22;i++){c.globalAlpha=.3+.5*Math.sin(t*1.2+i*2);ell(c,((H(i)*W*1.2-cam*.02)%(W*1.2))*sc,my(H(i+3)*80),1*sc,1*sc,'#fff');c.globalAlpha=1}
 const vx=mx(400,.06),vb=my(GY-28),vh=108*sc,vw=240*sc;
 /* ash column: boiling puffs that rise and spread into an umbrella */
 for(let i=0;i<16;i++){const p=((t*.07+i/16)%1),y=vb-vh-p*62*sc,sp=(10+p*70)*sc,dx=Math.sin(i*2.3+t*.4)*sp*.4+(p>.7?(i%2?1:-1)*(p-.7)*160*sc:0),r=(14+p*36)*sc;c.globalAlpha=.5*(1-p*.65);ell(c,vx+dx,y,r*(p>.7?1.5:1),r*(p>.7?.55:.85),i%3?'#3a2e34':'#5a4040');c.globalAlpha=1}
 for(let i=0;i<5;i++){const p=((t*.07+i/5)%1);c.globalAlpha=.34*(1-p);glow(c,vx+Math.sin(i)*20*sc,vb-vh-p*30*sc,60*sc,'rgba(255,110,40,',.5);c.globalAlpha=1}
 /* volcano cone with crater glow and pulsing lava rivers */
 glow(c,vx,vb-vh,120*sc,'rgba(255,100,40,',.5+.4*pulse);
 c.beginPath();c.moveTo(vx-vw,vb);c.lineTo(vx-vw*.1,vb-vh);c.lineTo(vx-vw*.04,vb-vh+6*sc);c.lineTo(vx+vw*.04,vb-vh+4*sc);c.lineTo(vx+vw*.1,vb-vh);c.lineTo(vx+vw,vb);c.closePath();c.fillStyle='#2e2a30';c.fill();
 c.beginPath();c.moveTo(vx-vw*.1,vb-vh);c.lineTo(vx+vw*.1,vb-vh);c.lineTo(vx+vw*.5,vb-vh*.45);c.lineTo(vx-vw*.4,vb-vh*.55);c.closePath();c.fillStyle='rgba(70,60,66,.55)';c.fill();
 for(const [dx,dx2,w] of[[-.03,-.34,3.4],[.02,.18,3],[.05,.52,2.4],[-.01,-.12,2]]){c.beginPath();c.moveTo(vx+dx*vw,vb-vh+3*sc);c.quadraticCurveTo(vx+(dx+dx2*.35)*vw,vb-vh*.45,vx+dx2*vw,vb);c.strokeStyle='rgba(255,'+(110+pulse*80|0)+',40,'+(.7+pulse*.3)+')';c.lineWidth=w*sc;c.lineCap='round';c.stroke();c.strokeStyle='rgba(255,230,140,.55)';c.lineWidth=w*sc*.35;c.stroke()}
 ell(c,vx,vb-vh+3*sc,vw*.07,4*sc,'#ffb040');
 /* lava bombs arcing out of the crater */
 for(let i=0;i<5;i++){const per=3.4+i*.5,p=((t+i*1.1)%per)/per,dir=i%2?1:-1,x=vx+dir*(10+p*150*(.6+H(i)*.7))*sc,y=vb-vh-Math.sin(p*PI)*(60+H(i+1)*40)*sc+p*p*vh*.7;c.globalAlpha=1-p*p;glow(c,x,y,9*sc,'rgba(255,160,50,',1);ell(c,x,y,2.2*sc,2.2*sc,'#ffd070');c.globalAlpha=1}
 /* volcanic lightning in the plume */
 if(flash>0){c.globalAlpha=Math.min(1,flash);c.strokeStyle='#e8f0ff';c.lineWidth=1.8*sc;c.beginPath();let lx=vx+14*sc,ly=vb-vh-70*sc;c.moveTo(lx,ly);for(let j=0;j<6;j++){lx+=(H(j+Math.floor(t))-.5)*22*sc;ly+=14*sc;c.lineTo(lx,ly)}c.stroke();ell(c,vx,vb-vh-70*sc,50*sc,20*sc,'rgba(200,220,255,.18)');c.globalAlpha=1}
 /* sea with lava glow and swells */
 {const hy=my(GY-44);const sg=c.createLinearGradient(0,hy,0,my(GY-18));sg.addColorStop(0,'#2a5a78');sg.addColorStop(1,'#1c3c58');c.fillStyle=sg;c.fillRect(0,hy,cw,my(GY-18)-hy);
  for(let i=0;i<10;i++){const gy2=hy+(2+i*2.5)*sc;ell(c,vx+Math.sin(t*1.8+i*1.3)*10*sc,gy2,(14+i*9)*sc*(.6+.4*pulse),.9*sc,'rgba(255,150,70,.5)')}
  for(let r=0;r<5;r++){c.strokeStyle='rgba(180,220,240,'+(.1+r*.05)+')';c.lineWidth=1.2*sc;c.beginPath();for(let x=-10;x<=cw+10;x+=16){const yy=hy+(r*5+3)*sc+Math.sin(x*.04+t*(1+r*.2)+r)*1.2*sc;x<=-10?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke()}}
 /* black sea stacks with white surf */
 {const o=.3,n=span(W,o,260);for(let i=0;i<n;i++){const x=mx(i*260+H(i+2)*100,o);if(x<-50||x>cw+50)continue;const h=(34+H(i)*30)*sc,b=my(GY-22);c.beginPath();c.moveTo(x-16*sc,b);c.lineTo(x-9*sc,b-h*.7);c.lineTo(x-3*sc,b-h);c.lineTo(x+5*sc,b-h*.8);c.lineTo(x+14*sc,b);c.closePath();c.fillStyle='#1c1a20';c.fill();ell(c,x,b,22*sc,2.6*sc,'rgba(255,255,255,'+(.5+.3*Math.sin(t*2+i))+')')}}
 /* palms swaying on the island shore */
 {const o=.55,n=span(W,o,120);for(let i=0;i<n;i++){const x=mx(i*120+H(i+7)*50,o);if(x<-40||x>cw+40)continue;const h=(44+H(i)*20)*sc,b=my(GY-14),sw=Math.sin(t*1.2+i)*3*sc;c.beginPath();c.moveTo(x,b);c.quadraticCurveTo(x+8*sc,b-h*.5,x+10*sc+sw,b-h);c.strokeStyle='#2a2224';c.lineWidth=3*sc;c.lineCap='round';c.stroke();
   for(let j=0;j<6;j++){const an=-PI/2+(j-2.5)*.55,L=17*sc;c.beginPath();c.moveTo(x+10*sc+sw,b-h);c.quadraticCurveTo(x+10*sc+sw+Math.cos(an)*L*.6,b-h+Math.sin(an)*L*.6-4*sc,x+10*sc+sw+Math.cos(an)*L,b-h+Math.sin(an)*L+8*sc);c.strokeStyle=j%2?'#2f6a3a':'#255a30';c.lineWidth=2.4*sc;c.stroke()}}}
 /* heat shimmer */
 for(let i=0;i<5;i++){const y=my(GY-30-i*5);c.globalAlpha=.12;c.strokeStyle='#ffd8a0';c.lineWidth=1.2*sc;c.beginPath();for(let x=0;x<=cw;x+=14){const yy=y+Math.sin(x*.07+t*4+i)*1.3*sc;x?c.lineTo(x,yy):c.moveTo(x,yy)}c.stroke();c.globalAlpha=1}
 const rg=c.createLinearGradient(0,my(GY-16),0,my(GY));rg.addColorStop(0,'#2e282c');rg.addColorStop(1,'#1e1a1e');c.fillStyle=rg;c.fillRect(0,my(GY-16),cw,16*sc)}
function after(c,cam,sc,cw,ch,oy,t,GY,W){const gy=oy+GY*sc,g=c.createLinearGradient(0,gy-2*sc,0,gy+40*sc);g.addColorStop(0,'rgba(52,46,52,.97)');g.addColorStop(1,'rgba(30,26,30,.97)');c.fillStyle=g;c.fillRect(0,gy-3*sc,cw,ch-gy+3*sc);
 /* basalt chunks */
 for(let i=0;i<30;i++){const x=(((i*66+H(i)*30)-cam)%(W+200)+W+200)%(W+200)-100;if(x*sc>cw+10||x<-10)continue;const bx=x*sc,by=gy+(3+H(i+2)*34)*sc,r=(3+H(i+4)*5)*sc;c.beginPath();c.moveTo(bx-r,by);c.lineTo(bx-r*.5,by-r*.9);c.lineTo(bx+r*.4,by-r);c.lineTo(bx+r,by);c.closePath();c.fillStyle=i%3?'#403a42':'#4e4852';c.fill()}
 /* glowing cooling cracks, pulsing */
 const pu=.5+.5*Math.sin(t*1.7);c.lineCap='round';for(let i=0;i<14;i++){const x=(((i*112+H(i+3)*50)-cam)%(W+240)+W+240)%(W+240)-100;if(x*sc>cw+40||x<-40)continue;const bx=x*sc,by=gy+(8+H(i)*24)*sc;c.beginPath();c.moveTo(bx,by);for(let j=1;j<=4;j++)c.lineTo(bx+j*7*sc,by+(H(i*5+j)-.5)*8*sc);c.strokeStyle='rgba(255,'+(90+pu*80|0)+',30,'+(.55+pu*.4)+')';c.lineWidth=1.8*sc;c.stroke();c.strokeStyle='rgba(255,220,120,.5)';c.lineWidth=.7*sc;c.stroke()}
 /* pioneer plants: green sprouts and lichen crust pushing through */
 for(let i=0;i<20;i++){const x=(((i*83+H(i+8)*40)-cam)%(W+200)+W+200)%(W+200)-100;if(x*sc>cw+10||x<-10)continue;const bx=x*sc,by=gy+(6+H(i)*30)*sc;if(i%3===0){ell(c,bx,by,5*sc,2.4*sc,'#9aa84a')}else{for(let j=0;j<3;j++){const sw=Math.sin(t*2+i+j)*1.4*sc;stalk(c,bx+j*2.2*sc,by,(6+H(i+j)*5)*sc,sw+(j-1)*2*sc,1.2*sc,'#4ab04a')}}}
 /* drifting ash */
 for(let i=0;i<24;i++){const p=((t*(.06+H(i)*.04)+H(i+1))%1),x=((H(i+5)*W*1.1)+p*40-cam*.9)*sc,y=oy+p*(GY+30)*sc;c.globalAlpha=.4;ell(c,x%(cw+60),y,1.2*sc,1.2*sc,'#cfc8c4');c.globalAlpha=1}}
return{bg,after}})();

/* World 18 Prairie and Steppe. Moving parts: wind waves rolling through the golden grass, a thunderhead glowing on the horizon with rain curtains,
   a bison herd walking, a farm wind-pump turning, a hawk gliding, meadowlarks, seeds drifting, and coneflowers nodding in the foreground. */
const BG18=(()=>{const {PI,TAU,H,sky,ridge,glow,cloud,bird,span,stalk}=BK;
function bg(c,cam,sc,cw,ch,oy,t,k,GY,W){const my=v=>oy+v*sc,mx=(v,o)=>(v-cam*o)*sc;
 sky(c,oy,GY,sc,cw,ch,[[0,'#3a86d0'],[.5,'#7ec0ea'],[.82,'#f4d8a0'],[1,'#f2b872']]);
 glow(c,mx(210,.02),my(GY-60),170*sc,'rgba(255,200,120,',.7);ell(c,mx(210,.02),my(GY-60),20*sc,20*sc,'#fff0c0');
 /* fair-weather clouds drifting */
 for(let i=0;i<6;i++){const x=(((i*260+t*(4+i))%(W+500))-200-cam*.05)*sc;cloud(c,x,my(24+H(i)*50),(1.2+H(i+2)*.9)*sc,'rgba(255,255,255,.92)')}
 /* a thunderhead with its anvil, lit pink from below, rain curtains and the odd flicker */
 {const o=.04,x=mx(470,o),b=my(GY-30),w=70*sc;
  ell(c,x,b-6*sc,w*1.5,12*sc,'#5a6488');
  for(let i=0;i<14;i++){const f=i/13,py=b-10*sc-f*96*sc,pw=(w*(.55+.5*Math.sin(f*PI*.9))+Math.sin(t*.5+i)*2*sc)*(1-f*.1),ox=Math.sin(i*2.1)*9*sc;ell(c,x+ox,py,pw,(15+H(i)*6)*sc,i%2?'#8a94b8':'#9aa4c4');ell(c,x+ox-pw*.2,py-5*sc,pw*.7,9*sc,'#b4bcd8')}
  ell(c,x+w*.9,b-104*sc,w*1.9,7*sc,'#aab2cc');ell(c,x+w*.5,b-108*sc,w*1.2,4*sc,'#dce2f0');ell(c,x-w*.5,b-104*sc,w*.6,5*sc,'#9aa4c4');
  for(let i=0;i<9;i++){const rx=x-w*.7+i*w*.17+Math.sin(t*.4+i)*3*sc;c.globalAlpha=.3;c.strokeStyle='#6a7a9a';c.lineWidth=2.4*sc;c.beginPath();c.moveTo(rx,b-4*sc);c.lineTo(rx-7*sc,b+8*sc);c.stroke();c.globalAlpha=1}
  const fl=Math.max(0,Math.sin(t*1.3+Math.sin(t*.4)*2)-.95)*20;if(fl>0){c.globalAlpha=Math.min(1,fl);ell(c,x,b-54*sc,w*.9,30*sc,'rgba(255,240,220,.5)');c.strokeStyle='#fff6d8';c.lineWidth=1.4*sc;c.beginPath();c.moveTo(x,b-40*sc);c.lineTo(x-4*sc,b-24*sc);c.lineTo(x+3*sc,b-14*sc);c.lineTo(x-2*sc,b);c.stroke();c.globalAlpha=1}}
 /* far golden swells with wind waves running across them */
 ridge(c,cam,sc,cw,oy,GY,.08,GY-34,6,.01,3,.03,'#c8a04a',2);
 /* wind-pump windmill */
 {const wx=mx(330,.25),wy=my(GY-26);c.strokeStyle='#5a4a3a';c.lineWidth=2*sc;c.beginPath();c.moveTo(wx-8*sc,wy);c.lineTo(wx-1.5*sc,wy-42*sc);c.moveTo(wx+8*sc,wy);c.lineTo(wx+1.5*sc,wy-42*sc);c.moveTo(wx-5*sc,wy-14*sc);c.lineTo(wx+5*sc,wy-14*sc);c.moveTo(wx-3*sc,wy-28*sc);c.lineTo(wx+3*sc,wy-28*sc);c.stroke();
  c.save();c.translate(wx,wy-44*sc);for(let j=0;j<12;j++){c.save();c.rotate(t*1.6+j*TAU/12);c.beginPath();c.moveTo(0,0);c.lineTo(13*sc,-1.6*sc);c.lineTo(13*sc,1.6*sc);c.closePath();c.fillStyle='#cfd2d6';c.fill();c.restore()}c.beginPath();c.arc(0,0,2.4*sc,0,TAU);c.fillStyle='#6a6a70';c.fill();c.restore();c.beginPath();c.moveTo(wx,wy-44*sc);c.lineTo(wx-16*sc,wy-44*sc);c.lineTo(wx-16*sc,wy-50*sc);c.closePath();c.fillStyle='#b8402a';c.fill()}
 /* bison herd on the swell */
 {const o=.28,p=((t*.01)%1);for(let i=0;i<7;i++){const wx=p*(W+300)-100+i*28+H(i)*18,x=mx(wx,o),y=my(GY-30-Math.sin(wx*.01+2)*4)+Math.sin(t*3+i)*.5*sc,s=sc*(.8+H(i+2)*.3);ell(c,x,y-8*s,9*s,6*s,'#3a2a22');ell(c,x+8*s,y-8*s,5.6*s,5.6*s,'#2a1c16');ell(c,x+11*s,y-5*s,2.6*s,3*s,'#4a342a');c.strokeStyle='#3a2a22';c.lineWidth=1.8*s;c.lineCap='round';for(const [lx,ph] of[[-5,0],[-2,2],[3,1],[6,3]]){c.beginPath();c.moveTo(x+lx*s,y-4*s);c.lineTo(x+lx*s+Math.sin(t*4+i+ph)*1.6*s,y+1*s);c.stroke()}}}
 /* hawk gliding and meadowlarks */
 {const cx=mx(420,.2),a=t*.35,x=cx+Math.cos(a)*150*sc,y=my(52)+Math.sin(a*1.7)*10*sc;bird(c,x,y,1.7*sc,Math.sin(t*.8)*.4+.6,'#4a3626')}
 for(let i=0;i<4;i++){const p=((t*(.03+H(i)*.02)+H(i+3))%1),x=((p*(W+200)-50)-cam*.4)*sc,y=my(GY-46-H(i+1)*30+Math.sin(p*30+i)*3);bird(c,x,y,.9*sc,t*10+i,'#4a3a2a')}
 /* the grass sea: bands of wind waves travelling across, three depths */
 for(let L=0;L<3;L++){const o=.5+L*.2,yb=GY-26+L*8,col=['#c8a444','#d0ac4c','#c29a3c'][L];c.beginPath();c.moveTo(-20,my(GY));for(let x=-20;x<=cw+20;x+=14){const wx=x/sc+cam*o;c.lineTo(x,my(yb-Math.sin(wx*.02+t*(1.4+L*.3))*2.6-Math.sin(wx*.07+t*2.2)*1)*1)}c.lineTo(cw+20,my(GY));c.closePath();c.fillStyle=col;c.fill();
  c.strokeStyle='rgba(255,236,160,.35)';c.lineWidth=1.4*sc;c.beginPath();for(let x=-20;x<=cw+20;x+=14){const wx=x/sc+cam*o,yy=my(yb-Math.sin(wx*.02+t*(1.4+L*.3))*2.6-Math.sin(wx*.07+t*2.2)*1);x<=-20?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke()}
 /* seed fluff */
 for(let i=0;i<14;i++){const p=((t*.06+H(i))%1),x=(p*(W+200)-100-cam*.8)*sc,y=my(GY-12-H(i+2)*70)+Math.sin(t*2+i)*5*sc;ell(c,x,y,1.3*sc,1.3*sc,'rgba(255,255,255,.7)')}
 const rg=c.createLinearGradient(0,my(GY-14),0,my(GY));rg.addColorStop(0,'#b8903c');rg.addColorStop(1,'#8a6a2c');c.fillStyle=rg;c.fillRect(0,my(GY-14),cw,14*sc)}
function after(c,cam,sc,cw,ch,oy,t,GY,W){const gy=oy+GY*sc,g=c.createLinearGradient(0,gy-2*sc,0,gy+40*sc);g.addColorStop(0,'rgba(100,74,46,.96)');g.addColorStop(1,'rgba(64,46,30,.96)');c.fillStyle=g;c.fillRect(0,gy-3*sc,cw,ch-gy+3*sc);
 for(let i=0;i<30;i++){const x=(((i*53+H(i)*30)-cam)%(W+200)+W+200)%(W+200)-100;if(x*sc>cw+10||x<-10)continue;ell(c,x*sc,gy+(4+H(i+2)*34)*sc,(2+H(i+4)*3)*sc,1.2*sc,'rgba(40,28,18,.55)')}
 /* bluestem and switchgrass tussocks bowing in the gusts; each blade bends with a travelling wave */
 for(let i=0;i<38;i++){const x=(((i*41+H(i+2)*30)-cam)%(W+200)+W+200)%(W+200)-100;if(x*sc>cw+10||x<-10)continue;const bx=x*sc,by=gy+(4+H(i)*30)*sc,wv=Math.sin(t*2.2-x*.015)*3.4+1.6;for(let j=0;j<5;j++)stalk(c,bx+(j-2)*1.8*sc,by,(11+H(i+j)*9)*sc,(wv+(j-2)*.9)*sc,1.3*sc,j%2?'#d8b44c':'#c8a23e')}
 /* coneflowers and black-eyed Susans nodding */
 for(let i=0;i<14;i++){const x=(((i*107+H(i+6)*40)-cam)%(W+220)+W+220)%(W+220)-100;if(x*sc>cw+20||x<-20)continue;const bx=x*sc,by=gy+(10+H(i)*24)*sc,nod=Math.sin(t*2.2-x*.015+i)*3*sc+2*sc,h=(16+H(i+3)*8)*sc;stalk(c,bx,by,h,nod,1.4*sc,'#4a7a32');const px=bx+nod,py=by-h;
  if(i%2){for(let j=0;j<8;j++){const an=j/8*TAU+.3;ell(c,px+Math.cos(an)*3.6*sc,py+Math.sin(an)*2.6*sc,2.6*sc,1.1*sc,'#d85a9a')}ell(c,px,py,2*sc,2*sc,'#8a4a1a')}else{for(let j=0;j<8;j++){const an=j/8*TAU;ell(c,px+Math.cos(an)*3.4*sc,py+Math.sin(an)*3*sc,1.7*sc,1.7*sc,'#f4c020')}ell(c,px,py,2*sc,2*sc,'#3a2a1a')}}}
return{bg,after}})();

/* World 19 Kelp Forest and Open Ocean (underwater). Moving parts: rippling light rays from a wavy surface, swaying kelp at three depths, bubbles rising,
   a school of fish turning together, a whale gliding far off, a jellyfish pulsing, a sea turtle paddling, sand ripples with starfish and urchins. */
const BG19=(()=>{const {PI,TAU,H,sky,glow,span,stalk,shaft}=BK;
const kelp=(c,x,b,h,sc,t,i,col,col2,lean)=>{const seg=9,pts=[];for(let j=0;j<=seg;j++){const f=j/seg;pts.push([x+Math.sin(t*.9+i*1.7+f*3.2)*10*sc*f+lean*f*sc,b-h*f])}
 c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let j=1;j<=seg;j++)c.lineTo(pts[j][0],pts[j][1]);c.strokeStyle=col;c.lineWidth=2.6*sc;c.lineCap='round';c.lineJoin='round';c.stroke();
 for(let j=2;j<=seg;j+=1){const [px,py]=pts[j],sd=j%2?1:-1,sw=Math.sin(t*1.4+i+j)*3*sc;c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px+sd*10*sc+sw,py-3*sc,px+sd*15*sc+sw,py-12*sc);c.quadraticCurveTo(px+sd*3*sc,py-6*sc,px,py);c.fillStyle=j%3?col2:col;c.fill();ell(c,px,py-1*sc,1.8*sc,2.4*sc,'#c8a63a')}};
function bg(c,cam,sc,cw,ch,oy,t,k,GY,W){const my=v=>oy+v*sc,mx=(v,o)=>(v-cam*o)*sc;
 sky(c,oy,GY,sc,cw,ch,[[0,'#5ab8d8'],[.3,'#2f88b8'],[.7,'#1d5a8c'],[1,'#143e68']]);
 /* surface line and rippling light rays */
 c.fillStyle='rgba(220,248,255,.55)';c.beginPath();c.moveTo(0,oy);for(let x=0;x<=cw;x+=14)c.lineTo(x,oy+(5+Math.sin(x*.03+t*1.6)*2.4+Math.sin(x*.08-t*2.2))*sc);c.lineTo(cw,oy);c.closePath();c.fill();
 for(let i=0;i<8;i++){const x=mx(i*120+40+Math.sin(t*.25+i)*26,.15),b=.5+.5*Math.sin(t*.8+i*1.3);shaft(c,x,oy+4*sc,my(GY),10*sc,(26+b*10)*sc,-70*sc,'rgba(190,240,255,'+(.06+b*.1)+')')}
 /* far kelp wall, in blue haze, and a whale passing in the gloom */
 {const p=((t*.011)%1),wx=(1-p)*(W+700)-350-cam*.1,x=wx*sc,y=my(110),s=sc;c.globalAlpha=.55;c.beginPath();c.moveTo(x-90*s,y);c.quadraticCurveTo(x-30*s,y-24*s,x+50*s,y-8*s);c.quadraticCurveTo(x+90*s,y-2*s,x+112*s,y+8*s);c.quadraticCurveTo(x+130*s,y+22*s,x+112*s,y+22*s);c.quadraticCurveTo(x+40*s,y+30*s,x-30*s,y+14*s);c.closePath();c.fillStyle='#1d4a74';c.fill();
  c.beginPath();c.moveTo(x-88*s,y);c.quadraticCurveTo(x-118*s,y-14*s,x-126*s,y-30*s+Math.sin(t*1.2)*5*s);c.quadraticCurveTo(x-104*s,y-14*s,x-94*s,y+4*s);c.fillStyle='#1d4a74';c.fill();ell(c,x+60*s,y+8*s,28*s,3*s,'rgba(120,170,200,.4)');c.globalAlpha=1}
 {const o=.18,n=span(W,o,34);for(let i=0;i<n;i++){const x=mx(i*34+H(i)*16,o);if(x<-30||x>cw+30)continue;kelp(c,x,my(GY-6),(110+H(i+2)*60)*sc,sc*.7,t,i,'#2a6a7a','#2f7e86',(H(i)-.5)*20)}}
 c.fillStyle='rgba(30,100,140,.28)';c.fillRect(0,0,cw,ch);
 /* fish school: one body of small fish turning together */
 for(let g=0;g<2;g++){const cxp=((t*(12+g*5)+g*420)%(W+500))-150,cyp=my(70+g*42+Math.sin(t*.7+g)*10),tail=Math.sin(t*14);for(let i=0;i<14;i++){const ox=Math.sin(i*2.7)*22+Math.sin(t*1.3+i)*3,oy2=Math.cos(i*3.1)*13+Math.cos(t*1.6+i)*2,x=(cxp+ox-cam*.45)*sc,y=cyp+oy2*sc,s=sc*(.8+H(i)*.3);ell(c,x,y,5*s,2.2*s,g?'#e8c050':'#c0e4f0');c.beginPath();c.moveTo(x-4.4*s,y);c.lineTo(x-8*s,y-2.6*s+tail*1.2*s);c.lineTo(x-8*s,y+2.6*s+tail*1.2*s);c.closePath();c.fillStyle=g?'#e8c050':'#c0e4f0';c.fill();ell(c,x+2.6*s,y-.4*s,.7*s,.7*s,'#1a2a3a')}}
 /* near kelp forest: tall stalks reaching the light, with gas-bladder floats */
 {const o=.45,n=span(W,o,52);for(let i=0;i<n;i++){const x=mx(i*52+H(i+5)*26,o);if(x<-40||x>cw+40)continue;kelp(c,x,my(GY-6),(150+H(i+3)*70)*sc,sc,t,i+9,'#6a7a2a','#8a9a32',(H(i+1)-.5)*30)}}
 /* turtle paddling by */
 {const p=((t*.02+.3)%1),x=(p*(W+400)-200-cam*.5)*sc,y=my(80+Math.sin(t*.8)*8),s=sc,fl=Math.sin(t*3);ell(c,x,y,13*s,8*s,'#5a7a3a');ell(c,x,y-1*s,10*s,5.6*s,'#7a9a4a');for(let j=0;j<3;j++)ell(c,x-5*s+j*5*s,y-1*s,2.4*s,2*s,'#4a6a2e');ell(c,x+13*s,y+1*s,4*s,3*s,'#a8b46a');
  c.save();c.translate(x+3*s,y+4*s);c.rotate(.5+fl*.5);ell(c,6*s,0,8*s,2.4*s,'#8aa05a');c.restore();c.save();c.translate(x-6*s,y+3*s);c.rotate(.4-fl*.4);ell(c,-4*s,0,5*s,1.8*s,'#8aa05a');c.restore()}
 /* jellyfish pulsing */
 for(let i=0;i<3;i++){const x=mx(110+i*260,.55)+Math.sin(t*.4+i*2)*14*sc,y=my(50+i*26+Math.sin(t*.55+i)*14),pu=1+Math.sin(t*2.2+i*1.5)*.14,s=sc;c.globalAlpha=.82;c.beginPath();c.ellipse(x,y,10*s*pu,8*s/pu,0,PI,TAU);c.fillStyle=i%2?'#f0a8d0':'#c8a8f0';c.fill();for(let j=-2;j<=2;j++){c.beginPath();c.moveTo(x+j*3.6*s,y);c.quadraticCurveTo(x+j*3.6*s+Math.sin(t*2+j+i)*3*s,y+9*s,x+j*3.2*s+Math.sin(t*2.4+j)*4*s,y+(16+H(j+i)*5)*s);c.strokeStyle=i%2?'#f0a8d0':'#c8a8f0';c.lineWidth=1*s;c.stroke()}c.globalAlpha=1}
 /* bubbles */
 for(let i=0;i<30;i++){const p=((t*(.07+H(i)*.05)+H(i+1))%1),x=mx(H(i+7)*W*1.2,.8)+Math.sin(t*2+i)*4*sc,y=my(GY-p*(GY+6));c.globalAlpha=.7*Math.sin(p*PI);c.strokeStyle='rgba(240,252,255,.9)';c.lineWidth=1*sc;c.beginPath();c.arc(x,y,(1.4+H(i)*2.4)*sc,0,TAU);c.stroke();c.globalAlpha=1}
 const rg=c.createLinearGradient(0,my(GY-14),0,my(GY));rg.addColorStop(0,'#c8b888');rg.addColorStop(1,'#a89868');c.fillStyle=rg;c.fillRect(0,my(GY-14),cw,14*sc)}
function after(c,cam,sc,cw,ch,oy,t,GY,W){const gy=oy+GY*sc,g=c.createLinearGradient(0,gy-2*sc,0,gy+40*sc);g.addColorStop(0,'rgba(216,200,154,.97)');g.addColorStop(1,'rgba(166,150,108,.97)');c.fillStyle=g;c.fillRect(0,gy-3*sc,cw,ch-gy+3*sc);
 /* sand ripples with caustic light flickering across */
 c.lineWidth=1.3*sc;for(let r=0;r<4;r++){c.strokeStyle='rgba(120,100,60,.22)';c.beginPath();for(let x=-10;x<=cw+10;x+=14){const yy=gy+(8+r*11)*sc+Math.sin((x/sc+cam)*.06+r*2)*1.6*sc;x<=-10?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke()}
 for(let i=0;i<22;i++){const x=(((i*70+H(i)*30)-cam)%(W+200)+W+200)%(W+200)-100;if(x*sc>cw+20||x<-20)continue;const f=.5+.5*Math.sin(t*2.6+i*1.9);c.globalAlpha=.16+f*.2;ell(c,x*sc,gy+(4+H(i+2)*34)*sc,(9+H(i+4)*8)*sc,1.6*sc,'#fffbe0');c.globalAlpha=1}
 /* sea lettuce, starfish and urchins */
 for(let i=0;i<13;i++){const x=(((i*118+H(i+6)*50)-cam)%(W+220)+W+220)%(W+220)-100;if(x*sc>cw+20||x<-20)continue;const bx=x*sc,by=gy+(10+H(i)*24)*sc;
  if(i%3===0){for(let j=0;j<5;j++){const an=-PI/2+(j-2)*.5;ell(c,bx+Math.cos(an)*4*sc,by+Math.sin(an)*6*sc,3.4*sc,5*sc,j%2?'#6ac85a':'#8adc6a')}}
  else if(i%3===1){c.fillStyle='#e8603a';c.beginPath();for(let j=0;j<10;j++){const rad=j%2?2*sc:6*sc,an=j/10*TAU-PI/2;c.lineTo(bx+Math.cos(an)*rad,by+Math.sin(an)*rad*.7)}c.closePath();c.fill();ell(c,bx,by,1.2*sc,1*sc,'#f8a070')}
  else{ell(c,bx,by-2*sc,4.6*sc,4*sc,'#4a2a6a');for(let j=0;j<9;j++){const an=j/9*PI+PI;c.beginPath();c.moveTo(bx+Math.cos(an)*4*sc,by-2*sc+Math.sin(an)*3.4*sc);c.lineTo(bx+Math.cos(an)*8*sc,by-2*sc+Math.sin(an)*7*sc);c.strokeStyle='#6a4a8a';c.lineWidth=1*sc;c.stroke()}}}
 /* tiny sand-kicking crab */
 {const p=((t*.03)%1),x=(p*(W+100)-50-cam)*sc,y=gy+30*sc;if(x>-20&&x<cw+20){ell(c,x,y,4*sc,2.6*sc,'#e8806a');c.strokeStyle='#e8806a';c.lineWidth=.9*sc;for(let j=-1;j<=1;j+=2){c.beginPath();c.moveTo(x+j*3*sc,y-1*sc);c.lineTo(x+j*6*sc,y-4*sc-Math.sin(t*6)*sc);c.stroke()}}}}
return{bg,after}})();

/* World 20 Overgrown Megacity (finale). Moving parts: neon signs flickering, vines creeping up the towers and breathing, a flock of pigeons that wheels and scatters,
   rooftop trees swaying, drifting pollen and cotton seeds, a ruined crane with swinging cable, searchlight sweep, cracks and weeds on the road, puddles with neon reflections. */
const BG20=(()=>{const {PI,TAU,H,sky,ridge,glow,cloud,bird,span,stalk,shaft}=BK;
const NEON=['#e85aa0','#4ae0d8','#f0c840','#a86af0'];
function tower(c,x,b,w,h,sc,col,win,t,i,vine){rr(c,x-w/2,b-h,w,h,1*sc,col);rr(c,x-w/2,b-h,w,3*sc,1*sc,'rgba(255,255,255,.12)');
 const cols=Math.floor(w/(9*sc)),rows=Math.floor(h/(11*sc));for(let r=1;r<rows;r++)for(let q=0;q<cols;q++){const on=H(i*7+r*3+q)>.62;if(!on&&H(i+r*5+q*2)>.3)continue;rr(c,x-w/2+(q+.25)*(w/cols),b-h+r*11*sc,w/cols*.5,5*sc,.8*sc,on?win:'rgba(20,24,40,.5)')}
 if(vine){const g=.55+.45*Math.sin(t*.25+i);for(let j=0;j<3;j++){const vx=x-w/2+(j+.5)*w/3+Math.sin(i+j)*3*sc,vh=h*(.35+.5*g*H(i+j));c.beginPath();c.moveTo(vx,b);for(let q=1;q<=10;q++){const f=q/10;c.lineTo(vx+Math.sin(f*9+j+t*.7)*3*sc,b-vh*f)}c.strokeStyle='#4a9a3e';c.lineWidth=2*sc;c.lineCap='round';c.stroke();
   for(let q=1;q<=9;q++){const f=q/10,lx=vx+Math.sin(f*9+j+t*.7)*3*sc,ly=b-vh*f;leafAt(c,lx,ly,3.4*sc,q%2?1:-1,Math.sin(t*1.4+q+j)*.3)}}}}
function leafAt(c,x,y,s,sd,sw){c.save();c.translate(x,y);c.rotate(sd*(.8+sw));c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(s*1.2,-s*.8,s*2.4,0);c.quadraticCurveTo(s*1.2,s*.8,0,0);c.fillStyle='#5ab04a';c.fill();c.restore()}
function bg(c,cam,sc,cw,ch,oy,t,k,GY,W){const my=v=>oy+v*sc,mx=(v,o)=>(v-cam*o)*sc;
 sky(c,oy,GY,sc,cw,ch,[[0,'#2a2250'],[.4,'#6a3a78'],[.75,'#d85a98'],[1,'#f4a070']]);
 for(let i=0;i<26;i++){c.globalAlpha=.25+.5*Math.sin(t*1.4+i*2.1);ell(c,((H(i)*W*1.2-cam*.02)%(W*1.2))*sc,my(H(i+3)*70),1*sc,1*sc,'#fff');c.globalAlpha=1}
 ell(c,mx(500,.03),my(GY-84),22*sc,22*sc,'#ffd8b0');glow(c,mx(500,.03),my(GY-84),120*sc,'rgba(255,170,150,',.6);
 /* far skyline: hazy towers with the odd blinking aircraft light */
 {const o=.1,n=span(W,o,46);for(let i=0;i<n;i++){const x=mx(i*46+H(i)*18,o),h=(60+H(i+2)*80)*sc,w=(24+H(i+3)*18)*sc;if(x<-40||x>cw+40)continue;tower(c,x,my(GY-18),w,h,sc,'#5a4a78','rgba(255,200,150,.7)',t,i,false);if(H(i)>.6&&Math.sin(t*3+i*2)>0)ell(c,x,my(GY-18)-h-3*sc,1.8*sc,1.8*sc,'#ff5050')}}
 /* searchlight sweeping the sky */
 {const a=Math.sin(t*.35)*.7,x=mx(300,.12),y=my(GY-20);c.beginPath();c.moveTo(x-3*sc,y);c.lineTo(x+Math.sin(a)*150*sc-16*sc,y-150*sc);c.lineTo(x+Math.sin(a)*150*sc+16*sc,y-150*sc);c.lineTo(x+3*sc,y);c.closePath();c.fillStyle='rgba(255,240,210,.11)';c.fill()}
 /* mid towers overgrown with vines, rooftop trees, neon signs */
 {const o=.3,n=span(W,o,78);for(let i=0;i<n;i++){const x=mx(i*78+H(i+4)*28,o),h=(70+H(i+1)*70)*sc,w=(34+H(i+5)*24)*sc,b=my(GY-12);if(x<-50||x>cw+50)continue;tower(c,x,b,w,h,sc,i%2?'#4a3e62':'#3e3654','#ffd890',t,i,true);
   if(H(i+9)>.35){const ty=b-h,sw=Math.sin(t*1.1+i)*2*sc;stalk(c,x+(H(i)-.5)*w*.4,ty,14*sc,sw,2*sc,'#4a3a2a');for(let j=0;j<4;j++)ell(c,x+(H(i)-.5)*w*.4+sw+(j-1.5)*6*sc,ty-(14+(j%2)*4)*sc,7*sc,5*sc,['#4aa04a','#5ab04a','#3a904a','#68b858'][j])}
   if(i%3===0){const f=.7+.3*Math.sin(t*(7+i)+H(i)*20)*(H(i+2)>.5?1:.2),col=NEON[i%4];c.globalAlpha=Math.max(.35,f);rr(c,x-w*.32,b-h*.55,w*.64,9*sc,2*sc,col);c.globalAlpha=Math.max(.2,f*.25);rr(c,x-w*.4,b-h*.55-5*sc,w*.8,19*sc,4*sc,col);c.globalAlpha=1}}}
 /* ruined crane with a swinging cable */
 {const x=mx(120,.3),b=my(GY-12),sw=Math.sin(t*.9)*5*sc;c.strokeStyle='#8a5a3a';c.lineWidth=2.4*sc;c.beginPath();c.moveTo(x,b);c.lineTo(x,b-124*sc);c.moveTo(x,b-124*sc);c.lineTo(x+54*sc,b-118*sc);c.moveTo(x,b-124*sc);c.lineTo(x-24*sc,b-120*sc);c.moveTo(x-6*sc,b);c.lineTo(x-6*sc,b-120*sc);c.stroke();c.strokeStyle='#3a3a3a';c.lineWidth=1*sc;c.beginPath();c.moveTo(x+48*sc,b-118*sc);c.lineTo(x+48*sc+sw,b-82*sc);c.stroke();rr(c,x+44*sc+sw,b-82*sc,8*sc,6*sc,1*sc,'#d8a020');
  for(let j=0;j<6;j++)leafAt(c,x+(Math.sin(j)*2)*sc,b-(20+j*18)*sc,3.4*sc,j%2?1:-1,Math.sin(t+j)*.3)}
 /* pigeons: a flock that wheels around and bursts apart now and then */
 {const per=11,ph=(t%per)/per,burst=ph>.7?(ph-.7)/.3:0,cx2=mx(300,.2)+Math.sin(t*.4)*120*sc,cy2=my(GY-90+Math.sin(t*.7)*10);for(let i=0;i<14;i++){const an=i*.9+t*(.9+H(i)*.3),rad=(24+H(i+2)*30)*sc*(1+burst*3),x=cx2+Math.cos(an)*rad*1.6+burst*(H(i)-.5)*220*sc,y=cy2+Math.sin(an)*rad*.5-burst*burst*80*sc;bird(c,x,y,.8*sc,t*(11+H(i)*3)+i,'#2a2a38')}}
 /* pollen and cotton seeds drifting up */
 for(let i=0;i<28;i++){const p=((t*(.05+H(i)*.03)+H(i+1))%1),x=mx(H(i+6)*W*1.1,.7)+Math.sin(t*1.4+i)*8*sc,y=my(GY-p*(GY-10));c.globalAlpha=.7*Math.sin(p*PI);ell(c,x,y,1.4*sc,1.4*sc,i%3?'#fff6c8':'#f8b8d8');c.globalAlpha=1}
 const rg=c.createLinearGradient(0,my(GY-14),0,my(GY));rg.addColorStop(0,'#5a5a64');rg.addColorStop(1,'#46464e');c.fillStyle=rg;c.fillRect(0,my(GY-14),cw,14*sc)}
function after(c,cam,sc,cw,ch,oy,t,GY,W){const gy=oy+GY*sc,g=c.createLinearGradient(0,gy-2*sc,0,gy+40*sc);g.addColorStop(0,'rgba(92,92,100,.97)');g.addColorStop(1,'rgba(62,62,72,.97)');c.fillStyle=g;c.fillRect(0,gy-3*sc,cw,ch-gy+3*sc);
 /* cracked asphalt, lane markings and curb */
 for(let i=0;i<8;i++){const x=(((i*200+30)-cam)%(W+300)+W+300)%(W+300)-100;if(x*sc>cw+40||x<-40)continue;rr(c,x*sc,gy+34*sc,34*sc,3*sc,1*sc,'rgba(240,230,200,.7)')}
 c.strokeStyle='rgba(20,20,26,.7)';c.lineWidth=1.3*sc;c.lineCap='round';c.lineJoin='round';for(let i=0;i<14;i++){const x=(((i*107+H(i+3)*40)-cam)%(W+240)+W+240)%(W+240)-100;if(x*sc>cw+60||x<-60)continue;const grow=.8+.2*Math.sin(t*.3+i);c.beginPath();let bx=x*sc,by=gy+(4+H(i)*26)*sc;c.moveTo(bx,by);for(let j=1;j<=5;j++){bx+=(6+H(i+j)*7)*sc*grow;by+=(H(i*3+j)-.5)*9*sc;c.lineTo(bx,by)}c.stroke();
  const wx=x*sc+6*sc,wy=gy+(6+H(i)*24)*sc;for(let j=0;j<4;j++)stalk(c,wx+j*2*sc,wy,(8+H(i+j)*8)*sc,(Math.sin(t*1.8+i+j)*2.4+(j-1.5))*sc,1.4*sc,j%2?'#4aa04a':'#5ab84a');if(i%3===0){ell(c,wx+2*sc,wy-10*sc,2.4*sc,2.4*sc,'#f8d838')}}
 /* puddles mirroring the neon */
 for(let i=0;i<5;i++){const x=(((i*260+70)-cam)%(W+300)+W+300)%(W+300)-100;if(x*sc>cw+60||x<-60)continue;const px=x*sc,py=gy+(18+H(i)*14)*sc;ell(c,px,py,20*sc,3.4*sc,'rgba(40,40,70,.7)');const f=.5+.5*Math.sin(t*6+i*3);c.globalAlpha=.4+.4*f;ell(c,px-4*sc,py,9*sc,1.6*sc,NEON[i%4]);c.globalAlpha=1;ell(c,px+8*sc,py+1*sc,6*sc,1.1*sc,'rgba(255,255,255,.2)');const rp=((t*.6+i*.4)%1);c.strokeStyle='rgba(220,230,255,'+(.5*(1-rp))+')';c.lineWidth=.8*sc;c.beginPath();c.ellipse(px+Math.sin(i)*6*sc,py,Math.abs((2+rp*9)*sc),Math.abs((.6+rp*1.6)*sc),0,0,TAU);c.stroke()}
 /* litter blowing along and a traffic cone gone to seed */
 for(let i=0;i<4;i++){const p=((t*.04+i*.27)%1),x=(p*(W+100)-50-cam)*sc,y=gy+(10+i*8)*sc-Math.abs(Math.sin(t*5+i))*5*sc;c.save();c.translate(x,y);c.rotate(t*4+i);rr(c,-3*sc,-2*sc,6*sc,4*sc,.6*sc,'#e8e0d0');c.restore()}}
return{bg,after}})();

const NBG={12:BG12,13:BG13,14:BG14,15:BG15,16:BG16,17:BG17,18:BG18,19:BG19,20:BG20};
if(G21ON)NBG[21]={bg:(...a)=>NBG[20].bg(...a),after:(c,cam,sc,cw,ch,oy,t,GY,W)=>{NBG[20].after(c,cam,sc,cw,ch,oy,t,GY,W);
 c.save();c.fillStyle='rgba(150,26,18,.17)';c.fillRect(0,0,cw,ch);
 const mx=cw*.8,my=oy+ch*.13+Math.sin(t*.2)*3,mr=34*sc;c.fillStyle='rgba(150,230,140,.85)';c.beginPath();c.arc(mx,my,mr,0,Math.PI*2);c.fill();c.fillStyle='rgba(60,140,70,.35)';c.beginPath();c.arc(mx-mr*.3,my+mr*.1,mr*.28,0,Math.PI*2);c.fill();
 for(let i=0;i<26;i++){const x=((i*97.3+t*(6+i%5))%(cw+60))-30,y=oy+((i*53.7+t*(14+i%7))%(ch*.9)),r=4*sc+(i%3);c.save();c.translate(x,y);c.rotate(t*.8+i);c.fillStyle=i%2?'#b03a2a':'#c84a2a';c.beginPath();c.ellipse(0,0,r*1.6,r*.7,0,0,Math.PI*2);c.fill();c.restore()}
 c.restore()}};
for(const k in W12ART_HUM)DRAW[k]=W12ART_HUM[k];
(()=>{const M=ART.HMAP,rg=(k,sp)=>{const b=sp.bulk>1,hy=b?-47:-43;M.SKIN[k]=sp.skin;M.HEAD[k]=[0,hy,b?9.4:9];M.EYE[k]=[6,hy+1];M.BODY[k]=sp.fast?[-6,-36,14,22,sp.shirt]:[-(b?11:8),b?-38:-34,b?23:16,b?27:22,sp.shirt];ART.HB[k]=sp.fast?[-26,-60,52,60]:[-16,-72,50,72]};for(const k in HUMSPEC)rg(k,HUMSPEC[k])})();
for(const k in G11ART.PL)DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);pieces(c,G11ART.PL[k](t,w,a,o||{}),d)};
const GSC={"sequoia": 0.791, "giantkelp": 0.877, "sequoiaB": 0.791, "sequoiaF": 0.769, "giantkelpB": 0.877, "giantkelpF": 0.82};
for(const k in G12ART.PL)DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);const q=GSC[k]||1;if(q!==1)c.scale(q,q);pieces(c,G12ART.PL[k](t,w,a,o||{}),d)};
for(const k in G13ART.PL)DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);const q=GSC[k]||1;if(q!==1)c.scale(q,q);pieces(c,G13ART.PL[k](t,w,a,o||{}),d)};
for(const k in G14ART.PL)DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);const q=GSC[k]||1;if(q!==1)c.scale(q,q);pieces(c,G14ART.PL[k](t,w,a,o||{}),d)};
for(const k in G15ART.PL)DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);const q=GSC[k]||1;if(q!==1)c.scale(q,q);pieces(c,G15ART.PL[k](t,w,a,o||{}),d)};
for(const k in G16ART.PL)DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);const q=GSC[k]||1;if(q!==1)c.scale(q,q);pieces(c,G16ART.PL[k](t,w,a,o||{}),d)};
for(const k in G17ART.PL)DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);const q=GSC[k]||1;if(q!==1)c.scale(q,q);pieces(c,G17ART.PL[k](t,w,a,o||{}),d)};
for(const k in G18ART.PL)DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);const q=GSC[k]||1;if(q!==1)c.scale(q,q);pieces(c,G18ART.PL[k](t,w,a,o||{}),d)};
for(const k in G19ART.PL)DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);const q=GSC[k]||1;if(q!==1)c.scale(q,q);pieces(c,G19ART.PL[k](t,w,a,o||{}),d)};
for(const k in G20ART.PL)DRAW[k]=(c,t,w,a,d,o)=>{c.rotate(a*.08);const q=GSC[k]||1;if(q!==1)c.scale(q,q);pieces(c,G20ART.PL[k](t,w,a,o||{}),d)};
/* Rare/Epic kit for Gardens 15-20. Piece lists for the game's pieces(c,P,d) renderer (leaf, stem, blob, flower, almond, disc, tuft).
   Plant fn signature: (t,w,a,o) -> P.   a = strike impulse 1->0 (game sets u.a=1 on every strike/heal pulse),
   o = state {hit:0..1, die:0..1, pulse:0..1} (all optional).  End every plant with  return RK.fin(P,o,t,hb)  */
