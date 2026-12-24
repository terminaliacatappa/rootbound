/*§§ =========================================================================
   14. Art: humans of World 1 and 2    (src/js/14-art-humans.js)
   The five humans for stages 2 to 8, in the same cartoon style; ART.hurt
   / limp / held / tint work on them.
   ========================================================================= §§*/
/* =====================================================================
   Rootbound art pack — art/humans.js  (Artist, v1, 2026-12-18)
   The 5 humans for stages 2-8 (design/units.json, humans). Same cartoon style
   as the current humans; ART.hurt / ART.limp / ART.held / ART.tint all work on them.
   Paste after sprites.js (and the other art files). Then:
     for(const k in ART.HUM)DRAW[k]=ART.HUM[k]
   Signature (c,t,w,a,o): o optional state:
     aunty o.block 0..1  umbrella swung forward as a shield (ramp ~0.2 s when she blocks)
     fogger o.fog 0..1   extra fog cloud (attack); a light mist always drifts
   Uses the game's legs, rr, ell, eyes, mouth.
   ===================================================================== */
Object.assign(ART,(()=>{
const PI=Math.PI;
const {SKIN,HEAD,EYE,BODY,HATC,UNDER}=ART.HMAP,HB=ART.HB;
const reg=(k,skin,head,eye,body,hb,hat,under)=>{SKIN[k]=skin;HEAD[k]=head;EYE[k]=eye;BODY[k]=body;HB[k]=hb;if(hat)HATC[k]=hat;if(under)UNDER[k]=under};
reg('rider','#e0a67c',[1,-40,8.5],[7.1,-40],[-7,-32,14,16,'#ff7a1a'],[-20,-50,40,50],[[[-2,-48],[1,-45],[-1,-43]],[[5,-47],[7,-44]]],'#f4f6fb');
reg('aunty','#e8b890',[0,-43,9.5],[6.1,-43],[-10,-34,20,22,'#f07aa8'],[-12,-74,32,74]);
reg('strimmer','#c98a5c',[0,-42,9],[6.1,-42],[-9,-33,18,22,'#5a6a8a'],[-10,-54,40,54],[[[-4,-52],[-1,-49],[-3,-47]],[[3,-52],[5,-49]]],'#d8d8d8');
reg('fogger','#d9a27a',[0,-42,9],[6.1,-42],[-9,-33,18,22,'#e8e0a0'],[-10,-52,44,52],null,'#c8c090');
reg('arborist','#e0a77c',[0,-50,11],[7.7,-50],[-12,-40,24,27,'#c8e04a'],[-15,-64,46,64],[[[-4,-63],[-1,-60],[-3,-58]],[[5,-62],[8,-59],[6,-57]]],'#3a4a2a');
const HUM={
/* Delivery Rider: on a scooter, leaning forward, insulated delivery box (no logo) */
rider(c,t,w,a){const sp=t*(w?24:2),bob=w?Math.sin(t*18)*.6:0;c.translate(0,bob);
 for(const x of[-13,14]){ell(c,x,-4.5,4.6,4.6,'#2a2a2a');ell(c,x,-4.5,2,2,'#9aa0a8');c.strokeStyle='#5a5f66';c.lineWidth=.8;c.beginPath();c.moveTo(x+Math.cos(sp)*2,-4.5+Math.sin(sp)*2);c.lineTo(x-Math.cos(sp)*2,-4.5-Math.sin(sp)*2);c.stroke()}
 rr(c,-17,-12,34,6,3,'#3ab0d8');rr(c,-17,-14,14,5,2,'#2a2a2a');                       // body panel + seat
 c.strokeStyle='#5a5f66';c.lineWidth=2.4;c.lineCap='round';c.beginPath();c.moveTo(13,-8);c.lineTo(10,-30);c.stroke();
 rr(c,7,-32,8,3,1.5,'#2a2a2a');ell(c,15,-22,2.2,1.6,'#fff6b0');                         // handlebar + headlight
 rr(c,-24,-38,13,15,2,'#2ea08a');c.fillStyle='#e8f6f0';c.fillRect(-22.5,-34,10,2);        // delivery box
 c.save();c.rotate(a*.15);
 c.strokeStyle='#2b2f3a';c.lineWidth=4;c.beginPath();c.moveTo(-3,-17);c.lineTo(3,-15);c.lineTo(4,-12);c.stroke();ell(c,6,-12,3.6,2,'#111');
 rr(c,-7,-32,14,16,5,'#ff7a1a');
 ell(c,1,-40,8.5,9,'#e0a67c');c.fillStyle='#ffffff';c.beginPath();c.ellipse(1,-43,9.5,7.5,0,PI,TAU);c.fill();c.fillStyle='#3ab0d8';c.fillRect(-8.5,-44,19,2.4);
 eyes(c,4,-40,2,5,'mad');mouth(c,5,-35,3,a>.3);
 c.strokeStyle='#e0a67c';c.lineWidth=3.2;c.beginPath();c.moveTo(4,-28);c.lineTo(10+a*4,-30);c.stroke();c.restore()},
/* Umbrella Aunty: permed hair, floral blouse, sling bag, big umbrella */
aunty(c,t,w,a,o={}){const bl=o.block||0;
 legs(c,t,w,'#e8b890',-4,4,9,'#c8326a');
 rr(c,-10,-16,20,9,3,'#3a3a5a');
 rr(c,-10,-34,20,20,6,'#f07aa8');for(const [x,y] of[[-5,-28],[3,-25],[-2,-19],[6,-31],[5,-19]])ell(c,x,y,1.6,1.6,'#fff0f6');
 c.strokeStyle='#7a4a2a';c.lineWidth=1.2;c.beginPath();c.moveTo(-6,-33);c.lineTo(7,-18);c.stroke();rr(c,4,-20,8,7,2,'#8a5a3a');
 ell(c,0,-43,9.5,9.5,'#e8b890');
 for(const [x,y,r] of[[-7,-47,4],[-3,-51,4.2],[2,-52,4],[6,-49,3.4],[-8,-42,3.4]])ell(c,x,y,r,r,'#2a2020');
 eyes(c,3,-43,2,5,'mad');mouth(c,4,-37,3,a>.3);
 c.save();c.translate(6,-26);c.rotate(-.35+a*1.1+bl*1.25);
 c.strokeStyle='#6a4a2a';c.lineWidth=1.6;c.beginPath();c.moveTo(0,4);c.lineTo(0,-34);c.stroke();c.beginPath();c.arc(-2,4,2,0,PI);c.stroke();
 c.beginPath();c.moveTo(-16,-30);c.quadraticCurveTo(0,-50,16,-30);c.closePath();c.fillStyle='#7a3ac8';c.fill();
 c.beginPath();c.moveTo(-8,-32);c.quadraticCurveTo(-3,-46,0,-46);c.quadraticCurveTo(3,-46,8,-32);c.closePath();c.fillStyle='#ffd21f';c.fill();
 ell(c,0,-46,1.4,1.4,'#6a4a2a');c.restore();
 c.strokeStyle='#e8b890';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(5,-29);c.lineTo(8,-24);c.stroke()},
/* Grass Cutter: mesh-visor helmet, ear defenders, harness, long strimmer */
strimmer(c,t,w,a){legs(c,t,w,'#3a4a6a',-5,5,12,'#3a2a1a');
 rr(c,-9,-33,18,22,5,'#5a6a8a');c.strokeStyle='#ffd21f';c.lineWidth=1.6;c.beginPath();c.moveTo(-7,-32);c.lineTo(5,-16);c.moveTo(7,-32);c.lineTo(-5,-16);c.stroke();
 ell(c,0,-42,9,9.5,'#c98a5c');eyes(c,3,-42,2,5,'mad');mouth(c,4,-37,3,a>.3);
 c.fillStyle='#ff8a1f';c.beginPath();c.ellipse(0,-47,10,7,0,PI,TAU);c.fill();rr(c,-11,-45,4,7,2,'#e8402a');
 c.strokeStyle='rgba(60,60,60,.55)';c.lineWidth=.6;for(let i=0;i<4;i++){c.beginPath();c.moveTo(2+i*2.2,-46);c.lineTo(2+i*2.2,-35);c.stroke()}
 c.strokeStyle='#ff8a1f';c.lineWidth=1.4;c.beginPath();c.moveTo(1,-46);c.lineTo(10,-46);c.lineTo(10,-35);c.stroke();
 c.save();c.translate(4,-22);c.rotate(.75-a*.35);
 c.fillStyle='#7a7f86';c.fillRect(-2,-1,36,2.2);rr(c,-7,-5,8,8,2,'#ff8a1f');rr(c,30,-3,6,6,2,'#3a3a3a');
 const sp=t*30;c.strokeStyle='rgba(40,140,60,.7)';c.lineWidth=.9;c.beginPath();c.ellipse(33,4,8,1.8,0,0,TAU);c.stroke();
 c.strokeStyle='#e8e8a0';c.beginPath();c.moveTo(33,4);c.lineTo(33+Math.cos(sp)*8,4+Math.sin(sp)*1.8);c.stroke();
 if(a>.2)for(let i=0;i<4;i++){const an=sp+i*1.7;ART_leafBit(c,33+Math.cos(an)*10,1+Math.sin(an)*4,an)}
 c.restore();c.strokeStyle='#c98a5c';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(4,-27);c.lineTo(9,-20);c.stroke()},
/* Pest Fogger: hooded coverall, respirator, fogging machine + mist */
fogger(c,t,w,a,o={}){const fog=Math.max(o.fog||0,a);legs(c,t,w,'#d8d098',-5,5,12,'#2a2a2a');
 rr(c,-9,-33,18,22,5,'#e8e0a0');rr(c,-15,-34,7,16,3,'#9aa0a8');                                    // suit + tank
 ell(c,0,-42,9,9.5,'#d9a27a');c.fillStyle='#e8e0a0';c.beginPath();c.ellipse(-1,-44,10.5,9,0,PI*.95,TAU+.05);c.fill();
 eyes(c,3,-43,2,5,'mad');rr(c,2,-39,9,6,3,'#5a5f66');ell(c,10,-35.5,2.4,2.4,'#3a3f46');            // respirator
 c.save();c.translate(4,-24);c.rotate(-.05-a*.06);rr(c,-4,-4,12,8,3,'#c83a2a');c.fillStyle='#7a7f86';c.fillRect(8,-1.5,20,3);rr(c,27,-3,4,6,1.5,'#3a3a3a');
 const n=4+Math.round(fog*6);for(let i=0;i<n;i++){const ph=(t*.8+i/n)%1,r=(3+ph*9)*(1+fog*.6);ell(c,32+ph*(26+fog*40),-2-ph*6+Math.sin(t*3+i)*2,r,r*.75,`rgba(245,248,240,${(.55-.5*ph)*(.5+fog*.5)})`)}
 c.restore();c.strokeStyle='#e8e0a0';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(4,-28);c.lineTo(7,-22);c.stroke()},
/* Tree Surgeon: bigger build, forestry helmet + mesh visor + ear muffs, chainsaw */
arborist(c,t,w,a){legs(c,t,w,'#3a4a2a',-6,6,14,'#3a2a1a');
 rr(c,-12,-40,24,27,7,'#c8e04a');c.fillStyle='#ffffff';c.fillRect(-12,-28,24,2.6);c.fillRect(-12,-20,24,2.6);
 c.fillStyle='#3a4a2a';c.fillRect(-12,-15,24,4);
 ell(c,0,-50,11,11,'#e0a77c');eyes(c,4,-50,2.4,6,'mad');mouth(c,5,-43,4,a>.3);
 c.fillStyle='#ff5a1a';c.beginPath();c.ellipse(0,-55,12.5,9,0,PI,TAU);c.fill();c.fillRect(-13,-56,26,2.6);rr(c,-14,-53,5,9,2.5,'#ffd21f');
 c.strokeStyle='rgba(60,60,60,.55)';c.lineWidth=.7;for(let i=0;i<5;i++){c.beginPath();c.moveTo(1+i*2.4,-54);c.lineTo(1+i*2.4,-40);c.stroke()}
 c.save();c.translate(10,-30);c.rotate(-.25+a*.6);
 rr(c,-4,-6,13,11,3,'#ff8a1f');rr(c,-2,-9,8,4,2,'#2a2a2a');rr(c,8,-3,26,6,3,'#b8bec6');
 const m=(t*40)%4;c.fillStyle='#4a4f56';for(let x=9+m;x<34;x+=4){c.fillRect(x,-4,1.6,1.2);c.fillRect(x,3,1.6,1.2)}
 c.restore();c.strokeStyle='#e0a77c';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(6,-34);c.lineTo(10,-28);c.stroke()}
};
function ART_leafBit(c,x,y,an){c.save();c.translate(x,y);c.rotate(an);c.beginPath();c.ellipse(0,0,2,.9,0,0,TAU);c.fillStyle='#5cbf3e';c.fill();c.restore()}
/* suggested portrait scale */
const PS={rider:2.1,aunty:1.5,strimmer:1.9,fogger:1.9,arborist:1.7};
return{HUM,HPS:PS};
})());

