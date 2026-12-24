/*§§ =========================================================================
   08. Sound effects (SFX)    (src/js/08-sfx.js)
   SFX = every sound effect, generated live with Web Audio (named recipes
   grouped by Interface, Planting, Combat, Healing and weather, Humans,
   Battle events, Seed pods...). play(name, minGapMs) is the call used
   everywhere. The audio context resumes on the first pointerdown.
   ========================================================================= §§*/
/*§ SFX: sound effects, all synthesised with Web Audio; play(name, minGapMs) is the public call. */
const SFX=(()=>{const hz=m=>440*Math.pow(2,(m-69)/12);let sbus=null,nbW=null,nbM=null,waves={},lib=null;const GAIN={"Cloud Weaver awakens":0.25,"Downpour (heal)":0.3,"Mist veil":0.3,"Living Mountain awakens":0.3,"Rockfall":0.3,"Slipper lullaby":0.5,"Necrollante awakens":0.2,"Necrollante swallow":0.27,"Neko-sugi meows":0.22,"Neko-sugi launch":0.25,"Oasis spring":0.18,"Mother awakens":0.16,"Mother floats":0.26,"Mire Titan rises":0.32,"Mire thunder":0.35,"Button tap": 0.9, "Confirm chime": 1.63, "Cancel blip": 1.61, "Locked buzz": 0.46, "Window open": 0.95, "Window close": 0.94, "Seed pop": 0.76, "Cannot afford": 0.57, "Water tick": 1.73, "Light hit": 0.44, "Heavy hit": 0.43, "Plant swing": 0.67, "Thorn prick": 2.65, "Knockback": 0.44, "Plant dies": 0.73, "Heal sparkle": 1, "Fire crackle": 0.41, "Sandstorm wind": 0.43, "Monsoon thunder": 0.29, "Sun scorch": 0.42, "Footsteps": 0.6, "Boss horn": 0.57, "Mini boss warning": 1.25, "Lockdown alarm": 0.45, "Shockwave boom": 0.39, "Victory jingle": 0.48, "Defeat jingle": 0.38, "Base cracks": 0.53, "Pod shake": 0.51, "Rare reveal": 0.6, "Epic reveal": 0.7, "Mythic reveal": 0.51, "New plant fanfare": 0.52, "Level-up ding": 1.54, "Secret sting": 0.31},AL={"tap": "Button tap", "confirm": "Confirm chime", "cancel": "Cancel blip", "locked": "Locked buzz", "open": "Window open", "close": "Window close", "seed": "Seed pop", "poor": "Cannot afford", "water": "Water tick", "hit": "Light hit", "hit2": "Heavy hit", "swing": "Plant swing", "thorn": "Thorn prick", "kb": "Knockback", "die": "Plant dies", "heal": "Heal sparkle", "fire": "Fire crackle", "sand": "Sandstorm wind", "rain": "Monsoon thunder", "scorch": "Sun scorch", "steps": "Footsteps", "boss": "Boss horn", "mini": "Mini boss warning", "alarm": "Lockdown alarm", "boom": "Shockwave boom", "win": "Victory jingle", "lose": "Defeat jingle", "crack": "Base cracks", "shake": "Pod shake", "rare": "Rare reveal", "epic": "Epic reveal", "myth": "Mythic reveal", "fresh": "New plant fanfare", "ding": "Level-up ding", "secret": "Secret sting","nxA":"Necrollante awakens","nxS":"Necrollante swallow","catA":"Neko-sugi meows","catL":"Neko-sugi launch","oasA":"Oasis spring","gaiaA":"Mother awakens","gaiaF":"Mother floats","mireA":"Mire Titan rises","mireT":"Mire thunder","cwA":"Cloud Weaver awakens","downA":"Downpour (heal)","mistA":"Mist veil","lmA":"Living Mountain awakens","rockA":"Rockfall","lullA":"Slipper lullaby"},last={};
function ensure(){AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume();if(!nbW){const mk=(len,hold,metal)=>{const b=AC.createBuffer(1,len,AC.sampleRate),d=b.getChannelData(0);let seq=null;if(metal){seq=[];for(let k=0;k<93;k++)seq.push(Math.random()<.5?1:-1)}let v=1;for(let n=0;n<len;n++){if(n%hold===0)v=metal?seq[Math.floor(n/hold)%93]:(Math.random()<.5?1:-1);d[n]=v}return b};const h=Math.max(1,Math.round(AC.sampleRate/12000));nbW=mk(AC.sampleRate*2,h,false);nbM=mk(AC.sampleRate*2,h,true)}}
function pw(d){if(waves[d])return waves[d];const N=48,re=new Float32Array(N),im=new Float32Array(N);for(let n=1;n<N;n++){const k=2/(n*Math.PI);re[n]=k*Math.sin(n*Math.PI*d)*Math.cos(n*Math.PI*d);im[n]=k*Math.sin(n*Math.PI*d)**2}return waves[d]=AC.createPeriodicWave(re,im)}
const q16=x=>Math.round(x*15)/15;
/* chip voice: duty (.125/.25/.5 or 'tri'), start freq, time, duration, volume, end freq. Pitch and volume change in 1/60 s steps like old consoles. dec=false holds volume. */
function P(d,f,t,dur,v=.12,f2=null,dec=true){const o=AC.createOscillator(),g=AC.createGain();if(d==='tri')o.type='triangle';else o.setPeriodicWave(pw(d));const n=Math.max(1,Math.round(dur*60));
 for(let i=0;i<n;i++){const k=i/n,tt=t+i/60;if(f2)o.frequency.setValueAtTime(f*Math.pow(f2/f,k),tt);else if(i===0)o.frequency.setValueAtTime(f,tt);g.gain.setValueAtTime(d==='tri'?v:Math.max(.0001,q16(v*(dec?Math.pow(1-k,1.4):1))),tt)}
 g.gain.setValueAtTime(0,t+dur);o.connect(g);g.connect(sbus);o.start(t);o.stop(t+dur+.02)}
/* chip noise: rate = playback speed (higher is hissier), r2 slides it, metal = short repeating pattern */
function N(t,dur,v=.1,r=1,r2=null,metal=false,lp=0){const s=AC.createBufferSource(),g=AC.createGain();s.buffer=metal?nbM:nbW;s.loop=true;const n=Math.max(1,Math.round(dur*60));
 for(let i=0;i<n;i++){const k=i/n,tt=t+i/60;s.playbackRate.setValueAtTime(r2?r*Math.pow(r2/r,k):r,tt);g.gain.setValueAtTime(Math.max(.0001,q16(v*Math.pow(1-k,1.6))),tt)}g.gain.setValueAtTime(0,t+dur);if(lp){const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;s.connect(f);f.connect(g)}else s.connect(g);g.connect(sbus);s.start(t,Math.random()*.5);s.stop(t+dur+.02)}
const arp=(notes,t,step,d,len,v)=>notes.forEach((m,i)=>P(d,hz(m),t+i*step,len,v));
const SFXS=[
['Interface',[
 ['Button tap','Soft click',t=>{P(.5,1200,t,.04,.09,800)}],
 ['Confirm chime','Two notes up',t=>{P(.25,hz(84),t,.07,.09);P(.25,hz(91),t+.07,.15,.09)}],
 ['Cancel blip','Two notes down',t=>{P(.25,hz(79),t,.07,.09);P(.25,hz(72),t+.07,.15,.09)}],
 ['Locked buzz','Stage is locked',t=>{P(.5,110,t,.11,.11,null,false);P(.5,98,t+.13,.17,.11,null,false)}],
 ['Window open','Rising whoosh',t=>{P(.125,400,t,.14,.08,1600);N(t,.12,.05,2,5)}],
 ['Window close','Falling whoosh',t=>{P(.125,1600,t,.12,.08,400);N(t,.1,.05,5,2)}]]],
['Planting',[
 ['Seed pop','Plant placed',t=>{P(.5,300,t,.09,.12,900);N(t,.04,.06,4,6);P(.25,hz(88),t+.07,.08,.07)}],
 ['Cannot afford','Not enough water',t=>{P(.5,150,t,.09,.1,null,false);P(.5,140,t+.12,.14,.1)}],
 ['Water tick','Water refill',t=>{P(.25,1300,t,.04,.09);P(.25,1750,t+.05,.05,.09)}]]],
['Combat',[
 ['Light hit','Small hit',t=>{N(t,.07,.13,3,1.5);P(.5,220,t,.06,.1,90)}],
 ['Heavy hit','Big thump',t=>{P(.5,130,t,.2,.16,36);N(t,.15,.15,.8,.3)}],
 ['Plant swing','Attack whoosh',t=>{N(t,.17,.1,.8,5)}],
 ['Thorn prick','Thorns hurt back',t=>{P(.125,2000,t,.04,.09,1000);P(.125,1700,t+.05,.05,.09,800)}],
 ['Knockback','Humans thrown back',t=>{P(.5,170,t,.3,.14,45);N(t,.22,.12,.7,.2);N(t+.05,.16,.06,1,4)}],
 ['Plant dies','Quiet crumple',t=>{P(.5,300,t,.2,.08,100);N(t,.12,.05,1.5,.8);N(t+.1,.05,.03,5,5)}]]],
['Healing and weather',[
 ['Heal sparkle','Healing plant',t=>{arp([96,100,103,108,112],t,.075,.125,.09,.03)}],
 ['Fire crackle','Burning plant',t=>{N(t,.9,.05,3,3,true);for(let i=0;i<9;i++)N(t+Math.random()*.85,.03,.12,2+Math.random()*4,null,true)}],
 ['Sandstorm wind','Soft sand sweeps by',t=>{N(t,1.7,.14,.28,.42,false,650);N(t+.35,1.4,.1,.22,.32,false,420);N(t+.7,1,.05,.4,.3,false,900)}],
 ['Monsoon thunder','Rain and rumble',t=>{N(t,1.2,.16,.4,.12);P(.5,60,t,1.1,.14,30);N(t+.15,1.5,.05,5,4,true)}],
 ['Sun scorch','Heat sizzle',t=>{N(t,1,.06,6,7,true);P(.5,180,t,.9,.05,120,false);P(.5,184,t,.9,.05,124,false)}]]],
['Humans',[
 ['Footsteps','Humans arrive',t=>{for(let i=0;i<4;i++){P(.5,95,t+i*.2,.07,.13,55);N(t+i*.2,.04,.04,.7)}}],
 ['Boss horn','Boss appears',t=>{for(const [o,d] of[[0,.5],[.62,.9]]){P(.25,98,t+o,d,.1,null,false);P(.5,147,t+o,d,.06,null,false)}}],
 ['Mini boss warning','Dangerous sting',t=>{arp([64,63,62,57],t,.14,.25,.28,.1)}]]],
['Battle events',[
 ['Lockdown alarm','Base is locked',t=>{for(let i=0;i<4;i++)P(.5,i%2?660:880,t+i*.16,.14,.1,null,false)}],
 ['Shockwave boom','Final boss shockwave',t=>{P(.5,95,t,.95,.17,28);N(t,.9,.16,.8,.15);N(t+.05,.5,.05,2,5,true)}],
 ['Victory jingle','You won',t=>{arp([72,76,79,84],t,.11,.25,.13,.1);P(.25,hz(84),t+.46,.7,.09,null,false);for(const m of[72,76,79])P('tri',hz(m),t+.46,.7,.12,null,false)}],
 ['Defeat jingle','You lost',t=>{arp([67,64,60,55],t,.2,'tri',.38,.2);P('tri',hz(43),t+.8,.9,.18)}],
 ['Base cracks','Tree is hit',t=>{N(t,.2,.14,1.5,.5,true);P(.125,700,t,.08,.09,200);P(.125,500,t+.09,.1,.09,150)}]]],
['Seed pods',[
 ['Pod shake','Before the reveal',t=>{for(let i=0;i<6;i++){N(t+i*.07,.05,.1,2+(i%2)*2,null,true);P(.5,180+(i%2)*40,t+i*.07,.05,.07)}}],
 ['Rare reveal','Green, simple',t=>{arp([76,83],t,.1,.5,.22,.09);P('tri',hz(76),t,.4,.1)}],
 ['Epic reveal','Purple, shinier',t=>{arp([72,76,79,84],t,.09,.25,.28,.09);N(t+.3,.3,.04,6,6);P('tri',hz(60),t+.3,.5,.14)}],
 ['Mythic reveal','Gold, grand',t=>{arp([60,64,67,72,76,79,84,88],t,.075,.25,.28,.09);for(const m of[72,76,79,84])P('tri',hz(m),t+.62,1.1,.1,null,false);P(.125,hz(96),t+.62,1,.06);N(t+.6,.8,.04,6,6,true)}],
 ['New plant fanfare','First time owned',t=>{for(const [o,m,d] of[[0,72,.1],[.12,72,.1],[.24,72,.1],[.36,76,.16],[.54,79,.7]]){P(.25,hz(m),t+o,d,.1,null,false);P('tri',hz(m-12),t+o,d,.12,null,false)}}],
 ['Level-up ding','Potential up',t=>{P(.125,1318,t,.5,.12);P(.125,1976,t+.07,.5,.1)}],
 ['Secret sting','Rarest plant, long and grand',t=>{P(.5,55,t,3.4,.1,null,false);P(.5,58,t,3.4,.07,null,false);arp([88,86,83,79,76],t+.4,.12,.125,.5,.1);arp([64,67,71,76,79,83,88,91,95,100],t+1.1,.07,.125,.3,.09);N(t+1.4,.5,.04,6,6,true);
  for(const m of[72,76,79,84])P(.25,hz(m),t+1.95,1.3,.09,null,false);for(const m of[48,60])P('tri',hz(m),t+1.95,1.4,.16,null,false);arp([100,103,107,112,115],t+1.98,.06,.125,.4,.08);N(t+1.95,1.1,.05,6,6,true);P(.125,hz(108),t+2.3,1.1,.08);P(.125,hz(115),t+2.45,1)}]]],
['Secret plants (new)',[
 ['Cloud Weaver awakens','Airy swell, stacked open fifths and wind',t=>{for(const [m,o] of[[43,0],[50,.15],[55,.3],[62,.5],[67,.7],[74,.9]]){P('tri',hz(m),t+o,2.2,.2,null,false);P(.125,hz(m+12),t+o,1.6,.04,null,false)}N(t,2.4,.05,.5,.25,false,2500)}],
 ['Downpour (heal)','Rain rushing in, then a rising healing arpeggio',t=>{N(t,1.2,.1,3,2.2);[67,71,74,79,83,86].forEach((m,i)=>P(.25,hz(m),t+.25+i*.1,.5,.07))}],
 ['Mist veil','Soft low breath as the mist settles',t=>{N(t,1.6,.06,.4,.3,false,1200);P('tri',hz(48),t,1.6,.2,null,false);P('tri',hz(55),t,1.6,.12,null,false)}],
 ['Living Mountain awakens','Huge low rumble, stone grinding, deep boom',t=>{P('tri',hz(24),t,2,.3,hz(20),false);P(.5,hz(31),t,1.8,.1,null,false);N(t,1.8,.1,.25,.15,true);P('tri',hz(22),t+1.8,.8,.3,hz(18));N(t+1.8,.5,.15,.4,.2)}],
 ['Rockfall','Rocks crashing down: thuds, cracks and rubble',t=>{for(let i=0;i<7;i++){const o=i*.1;P('tri',110-i*8,t+o,.22,.22,35);N(t+o,.18,.16,.5,.2,true)}for(let i=0;i<10;i++)N(t+.3+i*.05,.05,.07,1.2,.6,true)}],
 ['Slipper lullaby','Slow descending music-box notes',t=>{[88,84,81,76,72,69].forEach((m,i)=>P(.5,hz(m),t+i*.22,.7,.07))}],
 ['Necrollante awakens','Deep growl, heavy jaws',t=>{P(.5,32,t,1.6,.14,24,false);P('tri',hz(24),t,1.8,.25,null,false);P(.125,46,t+.1,1.4,.08,30);N(t,1.4,.1,.3,.15);for(const o of[1.1,1.25]){N(t+o,.14,.14,1.5,.4,true);P(.5,90,t+o,.12,.12,40);P('tri',hz(28),t+o,.3,.25)}}],
 ['Necrollante swallow','Slow gulp, heavy chomp',t=>{P(.25,170,t,.45,.1,50);N(t+.05,.4,.08,.4,.2);P(.5,60,t+.5,.14,.14,34);N(t+.5,.2,.14,1.2,.4,true);P('tri',hz(22),t+.5,.7,.3)}],
 ['Neko-sugi meows','Deep shrine bell, low mews',t=>{for(const [o,f] of[[0,420],[.3,520],[.6,380]]){P(.25,f,t+o,.28,.09,f*1.4);P(.25,f*1.4,t+o+.18,.22,.07,f*.7)}for(const m of[48,55,60])P('tri',hz(m),t+.9,1.6,.2,null,false);P(.125,hz(60),t+.9,1.6,.07);P(.125,hz(67),t+.9,1.2,.05)}],
 ['Neko-sugi launch','Thump and low mew',t=>{P('tri',hz(36),t,.2,.3,hz(30));P(.125,300,t+.02,.12,.08,900);P(.25,700,t+.14,.2,.07,320)}],
 ['Oasis spring','Deep water, warm slow chord',t=>{for(let i=0;i<5;i++)P('tri',hz(48+[0,4,7,12,7][i]),t+i*.18,.6,.2);for(const m of[36,43,48])P('tri',hz(m),t+.4,2,.22,null,false);for(const m of[55,60,64])P(.25,hz(m),t+.7,1.6,.05,null,false);N(t,1.4,.04,.7,.5)}],
 ['Mother awakens','Slow choral rise, deep pad',t=>{for(const m of[36,43,48])P('tri',hz(m),t,2.6,.25,null,false);arp([48,55,60,64,67,72,76,79],t+.1,.2,.25,.7,.07);for(const m of[55,60,64])P(.125,hz(m),t+1.2,1.8,.05,null,false);P('tri',hz(24),t+1.4,1.4,.3,null,false);N(t+1.2,1.2,.025,.9,.9,true)}],
 ['Mother floats','Low warm hum',t=>{P('tri',hz(43),t,1.2,.25,hz(48),false);P('tri',hz(55),t+.1,1.1,.15,hz(60),false);for(let i=0;i<4;i++)P(.125,hz(67+[0,4,7,4][i]),t+i*.25,.5,.04)}],
 ['Mire Titan rises','Mud bubbles, vine creak, roar',t=>{for(let i=0;i<7;i++)P(.5,100+i*23%90+60,t+i*.11,.08,.1,40);N(t,.8,.08,.6,.2);for(let i=0;i<4;i++)P(.125,300+i*40,t+.4+i*.07,.1,.05,200+i*30);P(.5,70,t+.9,1.1,.13,38,false);N(t+.9,1,.09,.7,.25);P('tri',hz(31),t+.9,1.2,.2)}],
 ['Mandrake cry','Soft violet wail',t=>{P('tri',hz(79),t,.32,.05,hz(67),false);P(.125,hz(86),t+.03,.26,.03,hz(72));N(t,.22,.02,.9,.3)}],
 ['Mandrake shriek','Root tears free: soil, heavy wail',t=>{N(t,.4,.09,.9,.2);P('tri',hz(30),t,.8,.2,hz(22),false);P('tri',hz(66),t+.05,.9,.06,hz(86),false);P(.25,hz(67.2),t+.05,.85,.04,hz(87));for(let i=0;i<3;i++)P(.5,hz(40-i*3),t+.25+i*.12,.5,.06,hz(30))}],
 ['Mandrake second scream','Higher answering scream',t=>{P('tri',hz(74),t,.7,.06,hz(98),false);P(.25,hz(75.1),t,.65,.04,hz(99));P('tri',hz(36),t,.6,.15,hz(28),false);N(t,.3,.05,1,.3)}],
 ['Mandrake frenzy scream','Root tears free and screams',t=>{N(t,.5,.1,.9,.2);P('tri',hz(28),t,1,.2,hz(20),false);P('tri',hz(62),t,1.1,.065,hz(92),false);P(.25,hz(63.3),t,1.05,.045,hz(93));P(.125,hz(74),t+.1,.95,.035,hz(99));P('tri',hz(70),t+.55,.7,.05,hz(97),false);N(t+.5,.4,.05,1.2,.3)}],
 ['Mandrake whip','Root lash',t=>{N(t,.14,.07,1.4,.4);P(.125,hz(82),t,.1,.035,hz(60))}],
 ['Mandrake stomp','Root slam on the ground',t=>{P('tri',hz(30),t,.4,.2,hz(21),false);N(t,.22,.08,.6,.2)}],
 ['Mire thunder','Monsoon crack and rumble',t=>{N(t,.08,.14,8,8,true);N(t+.02,.9,.1,1.2,.2);P('tri',hz(33),t+.05,1.2,.2,hz(26),false);N(t+.5,.7,.06,.6,.2)}],
]]
];


function build(){lib={};for(const [c,it] of SFXS)for(const [n,d,fn] of it)lib[n]=fn}
const vs=()=>(S.vSfx==null?.7:S.vSfx)/.7;
const LEG={tap:[520,.1],confirm:[660,.1],poor:[150,.08],seed:[440,.09,'triangle',.06,880],rain:[200,.6,'sawtooth',.05,60],die:[220,.12,'triangle',.05,90],kb:[330,.3,'sine',.05,180],swing:[340,.05,'square',.025],boss:[90,.8,'sawtooth',.08,40],mini:[160,.4,'sawtooth',.06,80],win:[523,.15,'triangle',.07],lose:[200,.4,'sawtooth',.05,80],shake:[520,.3,'triangle',.07],rare:[520,.3,'triangle',.07],epic:[660,.3,'triangle',.07],myth:[880,.3,'triangle',.07,1760],secret:[880,.3,'triangle',.07,1760]};
function legacy(k){const a=LEG[k];if(!a||!S.snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const [f,d,type='square',v=.05,slide=0]=a,o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime,vv=v*vs();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(Math.max(.0002,vv),t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d);if(k==='win')setTimeout(()=>legacy('win2'),150)}catch(e){}}
LEG.win2=[784,.3,'triangle',.07];
function play(k,gap=0){if(!S.snd)return;if(S.legacy){const now=performance.now();if(gap&&last['L'+k]&&now-last['L'+k]<gap)return;last['L'+k]=now;return legacy(k)}try{const n=AL[k]||k,now=performance.now();if(gap&&last[n]&&now-last[n]<gap)return;last[n]=now;ensure();if(!lib)build();const fn=lib[n];if(!fn)return;sbus=AC.createGain();sbus.gain.value=(GAIN[n]||1)*.56*vs();sbus.connect(AC.destination);fn(AC.currentTime+.01)}catch(e){}}
return{play}})();
const play=(k,gap)=>SFX.play(k,gap);

function sfx(){}
addEventListener('pointerdown',()=>{if(AC&&AC.state==='suspended')AC.resume()},true);
