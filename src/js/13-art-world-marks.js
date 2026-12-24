/*§§ =========================================================================
   13. Art: ground strip and status marks    (src/js/13-art-world-marks.js)
   ART.held (trapped/grabbed mark on a human) and ART.ground (the soft-
   edged front ground strip).
   ========================================================================= §§*/
/* =====================================================================
   Rootbound art pack — art/world.js  (Artist, v1, 2026-12-18)
   Paste after the other art files. Adds:
     ART.held(c,k,t,kind,f)  mark on a human that's trapped / grabbed
     ART.ground(c,cam,sc,ch,oy,gy,W)  front ground strip with soft edges
   ===================================================================== */
Object.assign(ART,(()=>{
const PI=Math.PI,H=x=>{const v=Math.sin(x*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
const HB=ART.HB; // shared human bounds (sprites.js)
/* Call right after DRAW[k] (and ART.hurt) for the human, same transform.
   kind 'pitcher': a pitcher swallows the legs, lid tipping over the head.
   kind 'root':    banyan aerial root coiled round the body, root end trailing up.
   f 0..1 = how far it has closed (ramp in over ~0.25 s). */
function held(c,k,t,kind,f=1){const b=HB[k]||HB.office,[x,y,w,h]=b,cx=x+w/2,big=k==='dozer';f=Math.max(0,Math.min(1,f));
 if(kind==='pitcher'){const s=big?2.2:1,ph=h*.62*f;
  c.beginPath();c.moveTo(cx-w*.62*s/ (big?2:1),0);c.bezierCurveTo(cx-w*.75,-ph*.6,cx-w*.6,-ph,cx-w*.55,-ph);c.lineTo(cx+w*.55,-ph);c.bezierCurveTo(cx+w*.6,-ph,cx+w*.75,-ph*.6,cx+w*.62,0);c.closePath();c.fillStyle='#efe0c0';c.fill();
  for(let i=0;i<7;i++)ell(c,cx+(H(i)-.5)*w*1.1,-ph*(.15+.75*H(i*3+1)),1.6*s,1.3*s,'#8a1e2a');
  rr(c,cx-w*.62,-ph-3*s,w*1.24,4*s,2*s,'#8a1e2a');
  // lid swinging shut over the head, hinged by a stalk to the back of the rim
  const ly=y-3*s-(1-f)*10,lx=cx+(1-f)*w*.5,ang=(1-f)*-.9+Math.sin(t*6)*.04;
  c.beginPath();c.moveTo(cx-w*.6,-ph-2*s);c.quadraticCurveTo(cx-w*.95,(ly-ph)/2,lx-w*.6,ly);c.strokeStyle='#8a1e2a';c.lineWidth=1.6*s;c.stroke();
  c.save();c.translate(lx,ly);c.rotate(ang);c.beginPath();c.ellipse(0,0,w*.72,4.6*s,0,0,TAU);c.fillStyle='#a8323a';c.fill();
  c.beginPath();c.ellipse(0,-1.2*s,w*.5,1.8*s,0,0,TAU);c.fillStyle='#c84a4a';c.fill();for(let i=0;i<3;i++)ell(c,(i-1)*w*.3,.8*s,1.1*s,.9*s,'#efe0c0');c.restore();
  // little struggle marks
  for(const sd of[-1,1]){c.beginPath();c.moveTo(cx+sd*(w*.8),y+h*.25);c.lineTo(cx+sd*(w*.8+4),y+h*.2);c.moveTo(cx+sd*(w*.8),y+h*.35);c.lineTo(cx+sd*(w*.8+5),y+h*.35);c.strokeStyle='#3a2a12';c.lineWidth=1;c.lineCap='round';c.stroke()}
  return}
 if(kind==='root'){const n=big?4:3,col='#9a8a70',dk='#7a6a54';
  for(let i=0;i<n;i++){const yy=y+h*(.3+i*.22),r=w*.62;
   c.beginPath();c.ellipse(cx,yy,r,3.2,-.12,PI*.05,PI*.95*f+PI*.05,false);c.strokeStyle=dk;c.lineWidth=3.4;c.lineCap='round';c.stroke();   // back of the coil
   c.beginPath();c.ellipse(cx,yy,r,3.2,-.12,-PI*.95*f,-PI*.05,false);c.strokeStyle=col;c.lineWidth=3.4;c.stroke();                          // front of the coil
   if(f>.6)for(let j=0;j<2;j++){const lx=cx+(j?r*.6:-r*.4),ly=yy+2;leafPath(c,{x:lx,y:ly,len:5,wid:1.8,ang:-PI/2+(j?.5:-.5)});c.fillStyle='#3a9c44';c.fill()}}
  // root end trailing up and away (toward the banyan, which is on the -x side of the human)
  c.beginPath();c.moveTo(cx-w*.5,y+h*.3);c.quadraticCurveTo(cx-w*1.4,y-6,cx-w*2.2,y-30*f);c.strokeStyle=col;c.lineWidth=2.4;c.stroke();
  return}}
/* Front ground strip. Replaces the three hard-edged ground shapes in drawBg
   (the tan dirt wave stays). Grass fades out in ragged tufts, the gravel patch at
   the human end blends in with stones instead of a vertical edge.
   Call in drawBg where the grass/grey paths were: ART.ground(c,cam,sc,ch,oy,gy,W) */
function ground(c,cam,sc,ch,oy,gy,W){const X=x=>(x-cam)*sc;
 // ragged diagonal edge from (x,top) down to the bottom, drifting by dx
 const edge=(x,top,dx,seed)=>{for(let v=.05;v<=1.001;v+=.05){const yy=top+(ch-top)*v;c.lineTo(X(x+dx*v+Math.sin(v*17+seed)*5+(H(v*9+seed)-.5)*6),yy)}};
 const strip=(x0,x1,off,amp,col,seed)=>{c.beginPath();c.moveTo(X(x1),ch);let top=gy;
  for(let x=x1;x>=x0;x-=10){const e=Math.min(1,(x-x0)/120);top=gy+(off+Math.sin(x*.08)*amp+(1-e)*(4+H(x)*4))*sc;c.lineTo(X(x),top)}
  edge(x0,top,-160,seed);c.closePath();c.fillStyle=col;c.fill()};
 strip(520,W+200,-1,1.5,'#8cc063',1);strip(720,W+200,8,2,'#7cb556',2);
 for(let i=0;i<26;i++){const x=430+i*12+H(i)*10,y=gy+(H(i*3)*10+2)*sc,s=(1-i/26)*.8+.3;if(H(i*7)>1-i/30)continue;
  c.beginPath();c.moveTo(X(x)-3*sc*s,y);c.lineTo(X(x)-1*sc*s,y-6*sc*s);c.lineTo(X(x),y);c.lineTo(X(x)+2*sc*s,y-7*sc*s);c.lineTo(X(x)+3*sc*s,y);c.closePath();c.fillStyle='#8cc063';c.fill()}
 // gravel at the site end, edge running diagonally down-right
 c.beginPath();c.moveTo(X(-200),ch);let top=gy;for(let x=-200;x<=400;x+=10){top=gy+(10+Math.sin(x*.08)*1.5)*sc;c.lineTo(X(x),top)}edge(400,top,150,3);c.closePath();c.fillStyle='#a9a39a';c.fill();
 for(let i=0;i<22;i++){const x=330+i*9+H(i)*14,y=gy+(12+H(i*5)*30)*sc;if(H(i*3)<i/26)continue;ell(c,X(x),y,(1.6+H(i)*2)*sc,(1.1+H(i)*1.2)*sc,i%2?'#a9a39a':'#9a948a')}
}
return{held,ground};
})());

