/*§§ =========================================================================
   06. Music engine (MUS)    (src/js/06-sound.js)
   AC = the shared Web Audio context. MUS = the music sequencer: note
   tables, one track per menu/world/Grove mood (ids like start, w1...,
   g_dew, g_rain) and the want(id) / stop() API the rest of the game
   calls. Music is synthesised, not loaded, except the two mp3 themes in
   the next file.
   ========================================================================= §§*/
/* ---------- sound ---------- */
let AC=null;

/*§ MUS: music. MUS.want(id) asks for a track (ids: start, w1.., grove moods...), MUS.want(null) stops it. Later files wrap MUS.want to add the two mp3 themes. */
const MUS=(()=>{
const NOTE={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const midi=s=>{const m=/^([A-G])([#b]?)(\d)$/.exec(s);return 12*(+m[3]+1)+NOTE[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)};
const hz=m=>440*Math.pow(2,(m-69)/12);
const ch=(r,...t)=>({r:midi(r),t:t.map(midi)});
const TR=[
{id:'g_dew',name:'Grove: Morning Dew',desc:'Soft and round, for clear days',bpm:66,sw:0,
 lead:{type:'triangle',vol:.075,vib:1,oct:-12,att:.04},arp:{type:'sine',pluck:1,vol:.05,pat:'0...1...2...1...',oct:0},bass:'r..r....5.......',bassv:.17,pad:{type:'sine',vol:.04,att:.6},
 thump:'x.......x.......',thv:.12,kick:'................',snare:'................',hat:'................',
 chords:[ch('G2','G3','B3','D4','F#4'),ch('C3','E3','G3','B3','D4'),ch('E2','G3','B3','D4','F#4'),ch('D2','D3','G3','A3','C4'),ch('G2','G3','B3','D4','F#4'),ch('A2','G3','C4','E4','A4'),ch('C3','E3','G3','B3','D4'),ch('D2','F#3','A3','C4','E4')],
 melody:'B4:4 D5:4 G5:6 F#5:2  E5:8 D5:4 B4:4  B4:4 G4:4 B4:4 D5:4  A4:12 -:4  B4:4 D5:4 G5:4 A5:4  B5:6 A5:2 G5:4 E5:4  G5:4 E5:4 D5:4 B4:4  A4:8 D5:4 -:4'},
{id:'g_rain',name:'Grove: Rain on Leaves',desc:'Soft rain under round, low chords',bpm:72,sw:.18,
 lead:{type:'triangle',vol:.072,vib:1,oct:-12,att:.04},arp:{type:'sine',pluck:1,vol:.05,pat:'0.....1...2.....',oct:0},bass:'r.....r.r...5...',bassv:.17,pad:{type:'sine',vol:.04,att:.6},
 thump:'x.......x.x.....',thv:.13,kick:'................',snare:'................',hat:'................',rain:{vol:.06,lp:2200},
 chords:[ch('Eb2','G3','Bb3','D4','F4'),ch('D2','F3','A3','C4','E4'),ch('C2','Eb3','G3','Bb3','D4'),ch('F2','A3','C4','Eb4','G4'),ch('Eb2','G3','Bb3','D4','F4'),ch('D2','F3','A3','C4','E4'),ch('G2','Bb3','D4','F4','A4'),ch('F2','A3','C4','F4','G4')],
 melody:'G5:4 F5:2 D5:2 Bb4:8  A4:4 C5:4 F5:6 -:2  Eb5:4 D5:2 C5:2 G4:8  A4:2 C5:2 Eb5:4 D5:8  G5:4 F5:2 D5:2 Bb4:4 D5:4  F5:4 E5:2 D5:2 A4:8  Bb4:4 D5:4 F5:4 A5:4  G5:8 F5:4 -:4'},
{id:'s_pond',name:'Grove: Moonlit Pond',desc:'Low sine plucks drifting over warm pads',bpm:52,sw:0,lpf:2400,verb:{mix:.35,fb:.87},
 lead:{type:'sine',pluck:1,vol:.11,vib:0,oct:-12},arp:{type:'sine',pluck:1,vol:.04,pat:'........2.......',oct:0},bass:'r...............',bassv:.13,pad:{type:'sine',vol:.045,att:1.2},
 thump:'x...............',thv:.09,kick:'................',snare:'................',hat:'................',
 chords:[ch('Db2','Db3','F3','Ab3','C4','Eb4'),ch('Bb1','Bb2','Db3','F3','Ab3','C4'),ch('Gb1','Gb2','Bb2','Db3','F3','Ab3'),ch('Ab1','Ab2','Db3','Eb3','Gb3','Bb3'),ch('Db2','Db3','F3','Ab3','C4','Eb4'),ch('F1','F2','Ab2','C3','Eb3','Ab3'),ch('Gb1','Gb2','Bb2','Db3','F3','Ab3'),ch('Ab1','Ab2','C3','Eb3','Gb3','Bb3')],
 melody:'F5:8 Eb5:4 Db5:4 Ab4:16  Db5:8 F5:8 Eb5:16  Bb4:8 Db5:8 F5:8 Eb5:8  Db5:24 -:8'},
{id:'s_hammock',name:'Grove: Hammock Sway',desc:'A gentle rocking tune with one soft fwump a bar',bpm:54,sw:.22,lpf:2400,verb:{mix:.3,fb:.86},
 lead:{type:'triangle',vol:.06,vib:1,oct:-12,att:.15},arp:{type:'sine',pluck:1,vol:.045,pat:'0.......2.......',oct:0},bass:'r...............',bassv:.14,pad:{type:'sine',vol:.04,att:1},
 thump:'x...............',thv:.1,kick:'................',snare:'................',hat:'................',
 chords:[ch('F2','F3','A3','C4','E4','G4'),ch('E2','E3','G3','B3','D4','G4'),ch('D2','D3','F3','A3','C4','E4'),ch('C2','C3','E3','G3','B3','D4'),ch('A1','A2','C3','E3','G3','B3'),ch('F2','F3','A3','C4','E4','G4'),ch('D2','D3','F3','A3','C4','F4'),ch('G1','G2','C3','D3','F3','A3')],
 melody:'A5:8 G5:4 E5:4 C5:16  B4:8 D5:8 G5:16  F5:8 E5:4 D5:4 A4:16  E5:12 -:4 G5:16'},
{id:'s_banyan',name:'Grove: Banyan Lullaby',desc:'A slow cradle song with a soft echo',bpm:50,sw:0,lpf:2200,verb:{mix:.35,fb:.88},
 lead:{type:'sine',vol:.09,vib:1,oct:-12,att:.12,echo:1},arp:{type:'sine',pluck:1,vol:.03,pat:'................',oct:0},bass:'r.......5.......',bassv:.12,pad:{type:'sine',vol:.045,att:1.2},
 thump:'x...............',thv:.08,kick:'................',snare:'................',hat:'................',
 chords:[ch('G2','G3','B3','D4','F#4','A4'),ch('E2','E3','G3','B3','D4','F#4'),ch('C2','C3','E3','G3','B3','D4'),ch('D2','D3','G3','A3','C4','E4'),ch('G2','G3','B3','D4','F#4','A4'),ch('B1','B2','D3','F#3','A3','D4'),ch('C2','C3','E3','G3','B3','D4'),ch('D2','D3','F#3','A3','C4','E4')],
 melody:'D5:8 B4:8 D5:8 B4:8  C5:8 A4:8 B4:16  G4:8 A4:8 B4:8 D5:8  A4:24 -:8'},
{id:'s_seeds',name:'Grove: Sleeping Seeds',desc:'Deep pads and a slow heartbeat of two soft fwumps',bpm:48,sw:0,lpf:2000,verb:{mix:.4,fb:.88},
 lead:{type:'sine',vol:.08,vib:1,oct:-12,att:.35},arp:{type:'sine',pluck:1,vol:.035,pat:'..........0.....',oct:12},bass:'r...............',bassv:.13,pad:{type:'sine',vol:.05,att:1.6},
 thump:'x..x............',thv:.1,kick:'................',snare:'................',hat:'................',
 chords:[ch('A1','A2','C3','E3','G3','B3'),ch('F1','F2','A2','C3','E3','G3'),ch('C2','C3','E3','G3','B3','D4'),ch('G1','G2','B2','D3','E3','A3'),ch('A1','A2','C3','E3','G3','B3'),ch('D2','D3','F3','A3','C4','E4'),ch('F1','F2','A2','C3','E3','G3'),ch('E1','E2','A2','B2','D3','G3')],
 melody:'E5:16 -:16  C5:16 -:16  D5:12 B4:4 -:16  A4:32'},
{id:'s_roofrain',name:'Grove: Night Rain on the Roof',desc:'Warm, muffled rain that rises and falls, with slow plucks',bpm:52,sw:0,lpf:2200,verb:{mix:.3,fb:.86},
 lead:{type:'sine',pluck:1,vol:.1,vib:0,oct:-12},arp:{type:'sine',pluck:1,vol:.04,pat:'....0.......2...',oct:0},bass:'r...............',bassv:.13,pad:{type:'sine',vol:.042,att:1.2},
 thump:'x...............',thv:.09,kick:'................',snare:'................',hat:'................',rain:{vol:.055,lp:800,swell:8,drip:0},
 chords:[ch('Eb2','Eb3','G3','Bb3','D4','F4'),ch('C2','C3','Eb3','G3','Bb3','D4'),ch('Ab1','Ab2','C3','Eb3','G3','Bb3'),ch('Bb1','Bb2','Eb3','F3','Ab3','C4'),ch('Eb2','Eb3','G3','Bb3','D4','F4'),ch('G1','G2','Bb2','D3','F3','Bb3'),ch('Ab1','Ab2','C3','Eb3','G3','Bb3'),ch('Bb1','Bb2','Eb3','F3','Ab3','C4')],
 melody:'G5:8 F5:8 Eb5:16  Bb4:8 C5:8 D5:16  Eb5:8 G5:8 F5:8 D5:8  Eb5:24 -:8'},
{id:'start',name:'1. Start theme',desc:'Calm and soothing',bpm:78,sw:0,
 lead:{duty:.5,vol:.07,vib:1,oct:0},arp:{duty:.125,vol:.04,pat:'0.1.2.3.2.1.2.1.',oct:12},bass:'r.......5.......',pad:{vol:.03},
 kick:'................',snare:'................',hat:'................',
 chords:[ch('C3','E4','G4','B4','C5'),ch('A2','A3','C4','E4','G4'),ch('F2','F3','A3','C4','E4'),ch('G2','G3','B3','D4','E4'),ch('C3','E4','G4','B4','C5'),ch('E2','E3','G3','B3','D4'),ch('F2','F3','A3','C4','E4'),ch('G2','G3','B3','D4','F4')],
 melody:'E5:6 G5:2 E5:4 D5:4  C5:6 E5:2 D5:4 C5:4  A4:6 C5:2 A4:4 C5:4  B4:4 D5:4 G5:4 D5:4  E5:4 G5:4 B5:4 G5:4  G5:6 E5:2 D5:4 B4:4  A5:4 G5:4 F5:4 E5:4  D5:8 B4:4 -:4'},
{id:'w1',name:'2. World 1: The City',desc:'Bright and sunny',bpm:132,sw:0,
 lead:{duty:.25,vol:.08,vib:0,oct:0},arp:{duty:.125,vol:.03,pat:'..0.1.2.3.2.1.0.',oct:12},bass:'r.o.r.o.r.o.5.o.',pad:null,
 kick:'x...x...x...x...',snare:'....x.......x...',hat:'x.x.x.x.x.x.x.xo',
 chords:[ch('G2','G3','B3','D4','G4'),ch('C3','C4','E4','G4','C5'),ch('D3','D4','F#4','A4','D5'),ch('G2','G3','B3','D4','G4'),ch('E3','E4','G4','B4','E5'),ch('C3','C4','E4','G4','C5'),ch('D3','D4','F#4','A4','D5'),ch('G2','G3','B3','D4','G4')],
 melody:'G5:2 B5:2 D6:2 B5:2 G5:2 B5:2 A5:2 G5:2  E5:2 G5:2 C6:2 G5:2 E5:2 G5:2 D5:2 E5:2  F#5:2 A5:2 D6:2 A5:2 F#5:2 A5:2 E5:2 F#5:2  G5:4 B5:2 D6:2 B5:4 G5:2 -:2  E5:2 G5:2 B5:2 G5:2 E5:2 G5:2 F#5:2 E5:2  E5:2 G5:2 C6:2 E6:2 D6:4 C6:4  D6:2 C6:2 B5:2 A5:2 F#5:2 A5:2 D6:4  G5:6 D5:2 G5:4 -:4'},
{id:'w2',name:'3. World 2: Golden Hill Estate',desc:'Dark, cool city pop',bpm:100,sw:.18,
 lead:{duty:.5,vol:.07,vib:1,oct:0},arp:{duty:.125,vol:.04,pat:'0.1.2.1.3.2.1.2.',oct:0},bass:'r..r.o.5.r..r.o.',pad:{vol:.025},
 kick:'x.....x...x.....',snare:'....x.......x...',hat:'x.x.x.x.x.x.x.x.',
 chords:[ch('A2','C4','E4','G4','B4'),ch('D3','F4','A4','C5','E5'),ch('G2','B3','E4','F4','A4'),ch('C3','E4','G4','B4','D5'),ch('F2','A3','C4','E4','G4'),ch('B2','D4','F4','A4','C5'),ch('E2','G#3','D4','E4','B4'),ch('A2','C4','E4','G4','B4')],
 melody:'E5:6 -:2 C5:2 D5:2 E5:4  F5:6 -:2 A5:4 G5:4  B4:4 D5:4 F5:6 -:2  E5:12 -:4  C5:4 E5:4 A5:6 G5:2  F5:4 D5:4 B4:4 A4:4  G#4:4 B4:4 D5:4 E5:4  A4:12 -:4'},
{id:'w3',name:'4. World 3: Sakura Valley',desc:'Cheery city pop',bpm:118,sw:.12,
 lead:{duty:.25,vol:.075,vib:1,oct:0},arp:{duty:.125,vol:.03,pat:'0.1.2.3.0.1.2.3.',oct:12},bass:'r.ro.r.5r.ro.r5.',pad:null,
 kick:'x..x..x.x..x..x.',snare:'....x.......x..x',hat:'x.xox.xox.xox.xo',
 chords:[ch('F2','F3','A3','C4','E4'),ch('G2','G3','Bb3','D4','F4'),ch('A2','A3','C4','E4','G4'),ch('Bb2','Bb3','D4','F4','A4'),ch('G2','G3','Bb3','D4','F4'),ch('C3','C4','E4','G4','Bb4'),ch('F2','F3','A3','C4','E4'),ch('C3','C4','F4','G4','Bb4')],
 melody:'A5:2 C6:2 A5:2 G5:2 F5:4 A5:4  G5:2 Bb5:2 D6:2 Bb5:2 G5:4 F5:4  A5:2 C6:2 E6:4 C6:2 A5:2 G5:4  D6:4 C6:2 Bb5:2 A5:4 F5:4  Bb5:2 D6:2 G6:4 F6:2 D6:2 Bb5:4  G5:2 Bb5:2 E6:4 D6:2 C6:2 Bb5:4  A5:4 C6:4 F6:4 C6:4  A5:8 G5:4 -:4'},
{id:'w4',name:'5. World 4: Dustwind Oasis',desc:'Desert mystique',bpm:92,sw:0,
 lead:{duty:.125,vol:.08,vib:1,oct:0},arp:{duty:.5,vol:.03,pat:'0..1..2.3..2..1.',oct:12},bass:'r.......r.o.....',pad:{vol:.035},
 kick:'x.....x...x.....',snare:'..x...x.x.....x.',hat:'x.xxx.xxx.xxx.xx',tek:true,
 chords:[ch('D2','D4','F#4','A4','D5'),ch('Eb2','Eb4','G4','Bb4','Eb5'),ch('D2','D4','F#4','A4','D5'),ch('G2','G3','Bb3','D4','G4'),ch('D2','D4','F#4','A4','D5'),ch('Eb2','Eb4','G4','Bb4','Eb5'),ch('C3','C4','E4','G4','C5'),ch('D2','D4','F#4','A4','D5')],
 melody:'D5:4 Eb5:2 F#5:2 G5:4 F#5:2 Eb5:2  Eb5:4 G5:4 Bb5:4 G5:4  A5:4 G5:2 F#5:2 Eb5:2 D5:2 Eb5:2 F#5:2  G5:6 Bb5:2 A5:4 G5:4  D5:2 Eb5:2 F#5:4 A5:4 G5:2 F#5:2  G5:4 Bb5:4 C6:4 Bb5:2 G5:2  E5:2 G5:2 C6:4 Bb5:4 A5:4  D5:8 F#5:4 D5:4'},
{id:'w5',name:'6. World 5: Emerald Canopy',desc:'Amazon rainforest: drums, pentatonic jungle adventure',bpm:108,sw:.08,
 lead:{duty:.25,vol:.075,vib:1,oct:0},arp:{duty:.125,vol:.03,pat:'0.2.1.3.0.2.1.3.',oct:12},bass:'r.r.5.r.r.o.5.r.',pad:null,
 kick:'x..x..x...x.x...',snare:'....x.......x.x.',hat:'x.x.x.x.x.x.x.xx',
 chords:[ch('A2','A3','C4','E4','A4'),ch('G2','G3','B3','D4','G4'),ch('F2','F3','A3','C4','F4'),ch('G2','G3','B3','D4','G4'),ch('A2','A3','C4','E4','A4'),ch('G2','G3','B3','D4','G4'),ch('F2','F3','A3','C4','F4'),ch('E2','E3','G#3','B3','E4')],
 melody:'A5:2 C6:2 E6:4 D6:2 C6:2 A5:4  G5:2 A5:2 D6:4 C6:2 A5:2 G5:4  F5:2 A5:2 C6:4 A5:2 G5:2 F5:4  G5:2 B5:2 D6:4 E6:2 D6:2 B5:4  A5:2 C6:2 E6:2 G6:2 E6:2 D6:2 C6:2 A5:2  G5:2 A5:2 C6:2 D6:2 C6:2 A5:2 G5:2 E5:2  F5:2 G5:2 A5:2 C6:2 D6:2 E6:2 G6:2 E6:2  D6:4 E6:4 A5:8'},
{id:'w6',name:'7. World 6: Blackwater Swamp',desc:'South-East Asian swamp: slow, murky and mysterious',bpm:84,sw:.1,
 lead:{duty:.125,vol:.07,vib:1,oct:0},arp:{duty:.5,vol:.035,pat:'0..1..2.3..2..1.',oct:12},bass:'r.......r.o.....',pad:{vol:.035},
 kick:'x.......x.......',snare:'........x.......',hat:'..x...x...x...x.',tek:true,
 chords:[ch('D2','D4','F4','A4','C5'),ch('Bb1','Bb3','D4','F4','A4'),ch('G2','G3','Bb3','D4','F4'),ch('A2','A3','C#4','E4','G4'),ch('D2','D4','F4','A4','C5'),ch('Bb1','Bb3','D4','F4','A4'),ch('G2','G3','Bb3','D4','F4'),ch('A2','A3','C#4','E4','G4')],
 melody:'A5:6 D6:2 F6:4 E6:4  D6:6 F6:2 D6:4 Bb5:4  Bb5:4 D6:4 G6:4 F6:2 D6:2  C#6:6 E6:2 A6:4 G6:2 E6:2  F6:4 A6:4 G6:4 F6:2 E6:2  D6:4 F6:2 D6:2 Bb5:8  D6:4 G6:4 Bb6:4 A6:2 G6:2  A6:6 G6:2 F6:2 E6:2 D6:4'},
{id:'w7',name:'9. World 7: Cloud Forest',desc:'Calm and awed, F Lydian, a flute-like melody over a soft pad, almost no drums',bpm:76,sw:0.03,
 lead:{duty:.5,vol:.065,vib:1,oct:0},arp:{duty:.25,vol:.022,pat:'0...1...2...1...',oct:12},bass:'r.......r.......',pad:{vol:.05},
 kick:'x...............',snare:'................',hat:'..x...x...x...x.',tek:true,
 chords:[ch('F2','F3','A3','C4','E4'),ch('C2','C3','E3','G3','B3'),ch('D2','D3','F3','A3','C4'),ch('Bb1','Bb2','D3','F3','A3'),ch('F2','F3','A3','C4','E4'),ch('C2','C3','E3','G3','B3'),ch('D2','D3','F3','A3','C4'),ch('C2','C3','E3','G3','B3')],
 melody:'C6:8 F6:4 A6:4  G6:8 E6:4 C6:4  D6:8 F6:4 A6:4  D6:6 F6:2 Bb5:8  A5:4 C6:4 F6:8  E6:8 G6:4 B6:4  A6:8 F6:4 D6:4  G6:8 E6:4 C6:4'},
{id:'w8',name:'10. World 8: Limestone Karst',desc:'Slow A minor, single water-drip notes echoing in a big dark cave, low drone, very quiet drums',bpm:70,sw:0.02,
 lead:{duty:.125,vol:.06,vib:0,oct:0},arp:{duty:.5,vol:.02,pat:'0...2...1...2...',oct:0},bass:'r.......r.......',pad:{vol:.06},
 kick:'x.......x.......',snare:'................',hat:'................',tek:true,
 chords:[ch('A2','A3','C4','E4'),ch('F2','F3','A3','C4'),ch('D2','D3','F3','A3'),ch('E2','E3','G#3','B3'),ch('A2','A3','C4','E4'),ch('F2','F3','A3','C4'),ch('D2','D3','F3','A3'),ch('E2','E3','G#3','B3')],
 melody:'E6:1 -:3 A6:1 -:3 C7:1 -:3 B6:1 -:3  A6:1 -:3 F6:1 -:3 C6:1 -:7  D6:1 -:3 F6:1 -:3 A6:1 -:3 F6:1 -:3  G#6:1 -:3 B6:1 -:3 E7:4 -:4  E6:1 -:3 A6:1 -:3 E7:1 -:3 D7:1 -:3  C7:1 -:3 A6:1 -:3 F6:1 -:7  D6:1 -:3 A6:1 -:3 D7:4 C7:2 A6:2  B6:2 G#6:2 E6:4 -:8'},
{id:'w6i',introOf:'w6',next:'w6',loops:2,name:'World 6 intro: Drowned bell',desc:'Slow D minor, a lone low lantern-bell melody with long silences, deep drone, almost no drums',bpm:66,sw:.04,
 lead:{duty:.125,vol:.06,vib:1,oct:-12},arp:{duty:.5,vol:.022,pat:'0...1...2...1...',oct:0},bass:'r.......r.......',pad:{vol:.055},
 kick:'x...............',snare:'................',hat:'................',tek:true,
 chords:[ch('D2','D3','F3','A3','C4'),ch('Bb1','Bb2','D3','F3','A3'),ch('G2','G2','Bb2','D3','F3'),ch('A2','A2','C#3','E3','G3'),ch('D2','D3','F3','A3','C4'),ch('Bb1','Bb2','D3','F3','A3'),ch('G2','G2','Bb2','D3','F3'),ch('A2','A2','C#3','E3','G3')],
 melody:'D6:6 -:2 F6:4 E6:4  D6:8 -:4 Bb5:4  Bb5:6 -:2 D6:4 C6:4  C#6:12 -:4  D6:6 -:2 F6:4 G6:4  F6:8 D6:4 Bb5:4  G6:6 -:2 Bb6:4 A6:4  E6:8 C#6:4 -:4'}
,{id:'w11',bo:1,name:'World 11: Heart of Borneo',desc:'E Dorian, bamboo flute, plucked lute, chimes and a deep bass drum',bpm:88,sw:0,
 lead:{vol:.085},arp:{vol:.07,oct:0,pat:'0.1.2.1.3.2.1.2.'},bass:'r.......o.......',kick:'................',snare:'................',hat:'................',
 chords:[ch('E2','E4','G4','B4','E5'),ch('A2','A3','E4','A4','C#5'),ch('E2','E4','G4','B4','E5'),ch('D2','D4','F#4','A4','D5'),ch('G2','D4','G4','B4','D5'),ch('A2','A3','E4','A4','C#5'),ch('B2','B3','F#4','B4','D5'),ch('A2','A3','E4','A4','C#5')],
 melody:'B5:4 E6:2 D6:2 B5:4 G5:4  A5:4 C#6:2 E6:2 C#6:4 A5:4  B5:2 D6:2 E6:4 F#6:4 E6:2 D6:2  D6:4 F#6:2 A6:2 F#6:4 D6:4  G5:4 B5:2 D6:2 G6:4 F#6:2 E6:2  E6:4 C#6:2 A5:2 C#6:4 E6:4  D6:4 F#6:4 B5:4 D6:2 C#6:2  C#6:4 E6:4 A5:2 B5:2 E6:4'},
{id:'w12',name:'World 12: Fire Country',desc:'D Mixolydian, wooden flute lead, slow marimba arpeggio, clapstick feel and a deep drum',bpm:96,sw:0,
 lead:{type:'triangle',vol:.08,vib:1,oct:0,att:.04},arp:{type:'sine',pluck:1,vol:.055,pat:'0.1.2.1.3.2.1.2.',oct:0},bass:'r.......o.......',bassv:.17,pad:{type:'sine',vol:.04,att:.6},
 thump:'x.......x.......',thv:.14,kick:'................',snare:'................',hat:'................',
 chords:[ch('D2','D3','F#4','A4','C5'),ch('C3','C4','E5','G5','B5'),ch('G2','G3','B4','D5','F#5'),ch('D2','D3','F#4','A4','C5'),ch('D2','D3','F#4','A4','C5'),ch('C3','C4','E5','G5','B5'),ch('A2','A3','C5','E5','G5'),ch('D2','D3','F#4','A4','C5')],
 melody:'A5:4 A5:2 A5:2 B5:4 A5:4  G5:8 A5:4 A5:4  G5:8 G5:4 G5:4  F#5:8 F#5:4 F#5:4  F#5:4 F#5:4 F#5:4 F#5:2 F#5:2  G5:2 G5:2 G5:4 F#5:4 F#5:4  E5:4 E5:2 E5:2 D5:4 E5:4  F#5:2 F#5:2 F#5:4 F#5:4 D5:4'},
{id:'w13',name:'World 13: Sunken Coast',desc:'A Dorian, water-drop marimba and a harp arpeggio over a tide-slow bass drum',bpm:80,sw:0,
 lead:{type:'sine',vol:.08,vib:1,oct:0,att:.04},arp:{type:'sine',pluck:1,vol:.055,pat:'0..1..2..3..2..1',oct:0},bass:'r.......o.......',bassv:.17,pad:{type:'sine',vol:.04,att:.6},
 thump:'x.......x...x...',thv:.14,kick:'................',snare:'................',hat:'................',
 chords:[ch('A2','A3','C5','E5','G5'),ch('D3','D4','F#5','A5','C6'),ch('F#3','F#4','A5','C6','E6'),ch('A2','A3','C5','E5','G5'),ch('A2','A3','C5','E5','G5'),ch('D3','D4','F#5','A5','C6'),ch('G3','G4','B5','D6','F#6'),ch('E3','E4','G5','B5','D6')],
 melody:'E6:4 E6:2 E6:2 E6:2 E6:2 E6:4  F#6:2 F#6:2 F#6:2 F#6:2 F#6:4 E6:4  F#6:8 F#6:4 F#6:4  E6:4 E6:2 F#6:2 F#6:4 F#6:4  E6:4 E6:4 E6:4 F#6:2 F#6:2  F#6:6 F#6:2 F#6:4 F#6:4  D6:2 E6:2 G6:2 G6:2 F#6:4 G6:4  G6:4 G6:2 G6:2 G6:4 A5:4'},
{id:'w14',name:'World 14: Redwood Giants',desc:'F major, soft cello-like pad, wooden flute and a quiet piano arpeggio',bpm:70,sw:0,
 lead:{type:'triangle',vol:.08,vib:1,oct:0,att:.04},arp:{type:'sine',pluck:1,vol:.055,pat:'0...1...2...1...',oct:0},bass:'r.......o.......',bassv:.17,pad:{type:'sine',vol:.04,att:.6},
 thump:'x.......x.......',thv:.14,kick:'................',snare:'................',hat:'................',
 chords:[ch('F2','F3','A4','C5','E5'),ch('C3','C4','E5','G5','Bb5'),ch('D3','D4','F5','A5','C6'),ch('Bb2','Bb3','D5','F5','A5'),ch('F2','F3','A4','C5','E5'),ch('C3','C4','E5','G5','Bb5'),ch('G2','G3','Bb4','D5','F5'),ch('D3','D4','F5','A5','C6')],
 melody:'C6:4 C6:2 C6:2 Bb5:4 Bb5:4  C6:8 C6:4 C6:4  D6:2 D6:2 D6:4 D6:4 D6:4  D6:4 D6:2 D6:2 D6:2 C6:2 D6:4  C6:4 C6:2 C6:2 Bb5:2 A5:2 A5:4  G5:6 G5:2 G5:4 G5:4  G5:6 G5:2 G5:4 G5:4  F5:4 F5:4 F5:4 F5:2 F5:2'},
{id:'w15',name:'World 15: High Alpine',desc:'E Aeolian, sparse: long low drum, soft bells and a plucked zither',bpm:64,sw:0,
 lead:{type:'sine',vol:.08,vib:1,oct:0,att:.04},arp:{type:'sine',pluck:1,vol:.055,pat:'0.......1.......',oct:0},bass:'r.......o.......',bassv:.17,pad:{type:'sine',vol:.04,att:.6},
 thump:'x.......x.......',thv:.14,kick:'................',snare:'................',hat:'................',
 chords:[ch('E2','E3','G4','B4','D5'),ch('C3','C4','E5','G5','B5'),ch('G2','G3','B4','D5','F#5'),ch('D3','D4','F#5','A5','C6'),ch('E2','E3','G4','B4','D5'),ch('C3','C4','E5','G5','B5'),ch('A2','A3','C5','E5','G5'),ch('B2','B3','D5','F#5','A5')],
 melody:'B5:4 B5:2 B5:2 B5:4 B5:4  C6:2 C6:2 C6:4 C6:4 D6:4  D6:4 C6:4 B5:4 B5:2 B5:2  A5:2 A5:2 G5:4 A5:4 A5:4  B5:2 B5:2 B5:4 B5:4 B5:4  C6:6 C6:2 C6:4 C6:4  C6:2 C6:2 C6:2 C6:2 C6:4 C6:4  D6:4 E6:2 E6:2 E6:4 E5:4'},
{id:'w16',name:'World 16: Mediterranean and Fynbos',desc:'G Dorian, nylon-guitar arpeggio, hand drum and chimes',bpm:100,sw:0,
 lead:{type:'triangle',vol:.08,vib:1,oct:0,att:.04},arp:{type:'sine',pluck:1,vol:.055,pat:'0.1.2.1.0.1.2.3.',oct:0},bass:'r.......o.......',bassv:.17,pad:{type:'sine',vol:.04,att:.6},
 thump:'x...x...x...x...',thv:.14,kick:'................',snare:'................',hat:'................',
 chords:[ch('G2','G3','A#4','D5','F5'),ch('C3','C4','E5','G5','A#5'),ch('F3','F4','A5','C6','E6'),ch('G2','G3','A#4','D5','F5'),ch('G2','G3','A#4','D5','F5'),ch('C3','C4','E5','G5','A#5'),ch('D3','D4','F5','A5','C6'),ch('G2','G3','A#4','D5','F5')],
 melody:'D6:8 D6:4 D6:4  C6:8 C6:4 C6:4  C6:2 C6:2 C6:4 A#5:4 C6:4  D6:2 D6:2 D6:2 D6:2 C6:4 A#5:4  A#5:4 A#5:4 A#5:4 A#5:2 A#5:2  G5:2 G5:2 G5:2 G5:2 G5:4 G5:4  F5:4 F5:4 F5:4 E5:2 E5:2  G5:4 G5:2 G5:2 G5:4 G5:4'},
{id:'w17',name:'World 17: Volcanic Island',desc:'B Lydian, slack-key style arpeggio, deep taiko-like drum and glassy marimba',bpm:88,sw:0,
 lead:{type:'sine',vol:.08,vib:1,oct:0,att:.04},arp:{type:'sine',pluck:1,vol:.055,pat:'0.1.2.3.2.1.0.1.',oct:0},bass:'r.......o.......',bassv:.17,pad:{type:'sine',vol:.04,att:.6},
 thump:'x...x.......x...',thv:.14,kick:'................',snare:'................',hat:'................',
 chords:[ch('B2','B3','D#5','F#5','A#5'),ch('C#3','C#4','F5','G#5','B5'),ch('F#3','F#4','A#5','C#6','F6'),ch('B2','B3','D#5','F#5','A#5'),ch('B2','B3','D#5','F#5','A#5'),ch('C#3','C#4','F5','G#5','B5'),ch('G#3','G#4','B5','D#6','F#6'),ch('F#3','F#4','A#5','C#6','F6')],
 melody:'F#6:8 F#6:4 F#6:4  G#6:4 G#6:2 G#6:2 G#6:2 G#6:2 G#6:4  F#6:6 F#6:2 F#6:4 F#6:4  F#6:8 F#6:4 F#6:4  F#6:6 F#6:2 F#6:4 F#6:4  F6:2 F6:2 F6:4 F6:4 F6:4  D#6:4 D#6:4 D#6:4 D#6:2 D#6:2  C#6:6 C#6:2 C#6:4 B5:4'},
{id:'w18',name:'World 18: Prairie and Steppe',desc:'C Mixolydian, banjo-like pluck, big bass drum and shaker',bpm:110,sw:0,
 lead:{type:'triangle',vol:.08,vib:1,oct:0,att:.04},arp:{type:'sine',pluck:1,vol:.055,pat:'0.1.2.1.0.1.2.1.',oct:0},bass:'r.......o.......',bassv:.17,pad:{type:'sine',vol:.04,att:.6},
 thump:'x...x...x...x...',thv:.14,kick:'................',snare:'................',hat:'................',
 chords:[ch('C2','C3','E4','G4','A#4'),ch('A#2','A#3','D5','F5','A5'),ch('F2','F3','A4','C5','E5'),ch('C2','C3','E4','G4','A#4'),ch('C2','C3','E4','G4','A#4'),ch('A#2','A#3','D5','F5','A5'),ch('F2','F3','A4','C5','E5'),ch('G2','G3','A#4','D5','F5')],
 melody:'G5:4 G5:2 G5:2 G5:2 G5:2 G5:4  F5:2 F5:2 F5:4 F5:4 F5:4  F5:2 F5:2 F5:2 F5:2 F5:4 G5:4  G5:6 G5:2 G5:4 F5:4  E5:4 E5:2 E5:2 F5:4 F5:4  F5:2 F5:2 F5:2 F5:2 F5:4 F5:4  F5:2 G5:2 A5:2 A5:2 A5:4 A5:4  A#5:6 A#5:2 A#5:4 C5:4'},
{id:'w19',name:'World 19: Kelp Forest and Open Ocean',desc:'E-flat major, glass-bell harp, slow arpeggio and a deep whale-song bass drum',bpm:72,sw:0,
 lead:{type:'sine',vol:.08,vib:1,oct:0,att:.04},arp:{type:'sine',pluck:1,vol:.055,pat:'0...1...2...3...',oct:0},bass:'r.......o.......',bassv:.17,pad:{type:'sine',vol:.04,att:.6},
 thump:'x...............',thv:.14,kick:'................',snare:'................',hat:'................',
 chords:[ch('Eb2','Eb3','G4','Bb4','D5'),ch('G2','G3','Bb4','D5','F5'),ch('C3','C4','Eb5','G5','Bb5'),ch('Ab2','Ab3','C5','Eb5','G5'),ch('Eb2','Eb3','G4','Bb4','D5'),ch('G2','G3','Bb4','D5','F5'),ch('C3','C4','Eb5','G5','Bb5'),ch('Bb2','Bb3','D5','F5','Ab5')],
 melody:'Bb5:8 Bb5:4 Bb5:4  Bb5:4 Bb5:4 Bb5:4 Bb5:2 C6:2  C6:2 C6:2 C6:2 D6:2 D6:4 D6:4  C6:4 C6:2 D6:2 D6:2 Eb6:2 Eb6:4  Eb6:4 Eb6:2 Eb6:2 Eb6:2 F6:2 F6:4  G6:4 G6:2 G6:2 G6:2 G6:2 G6:4  G6:6 G6:2 G6:4 G6:4  F6:6 F6:2 F6:4 Eb5:4'},
{id:'w20',name:'World 20: Overgrown Megacity',desc:'D minor to D major, orchestral piano and strings pad, bass drum and chimes',bpm:92,sw:0,
 lead:{type:'triangle',vol:.08,vib:1,oct:0,att:.04},arp:{type:'sine',pluck:1,vol:.055,pat:'0.1.2.3.2.1.2.1.',oct:0},bass:'r.......o.......',bassv:.17,pad:{type:'sine',vol:.04,att:.6},
 thump:'x.......x.......',thv:.14,kick:'................',snare:'................',hat:'................',
 chords:[ch('D2','D3','F4','A4','C5'),ch('A#2','A#3','D5','F5','A5'),ch('G2','G3','A#4','D5','F5'),ch('C3','C4','E5','G5','A#5'),ch('D2','D3','F4','A4','C5'),ch('A#2','A#3','D5','F5','A5'),ch('G2','G3','A#4','D5','F5'),ch('A2','A3','C5','E5','G5')],
 melody:'A5:4 A5:2 A#5:2 A5:4 A5:4  F5:4 F5:2 F5:2 F5:2 F5:2 F5:4  G5:4 A5:2 A5:2 A5:4 A5:4  C6:6 C6:2 C6:4 C6:4  D6:6 D6:2 D6:4 D6:4  D6:4 D6:2 D6:2 D6:2 D6:2 D6:4  D6:4 D6:2 D6:2 D6:4 D6:4  E6:4 E6:2 E6:2 E6:2 E6:2 D5:4'}
];
for(const t of TR){t.ev={};let p=0;for(const tok of t.melody.trim().split(/\s+/)){const [n,l]=tok.split(':');const len=+l;if(n!=='-')t.ev[p]={m:midi(n),len};p+=len}t.steps=p;if(p!==128)0}

let rainN=null,master=null,noiseBuf=null,cur=null,timer=null,nextT=0,step=0,want=null;const waves={};
const ctx=()=>{AC=AC||new(window.AudioContext||window.webkitAudioContext)();return AC};
function wave(d){if(waves[d])return waves[d];const N=64,re=new Float32Array(N),im=new Float32Array(N);for(let n=1;n<N;n++){const k=2/(n*Math.PI);re[n]=k*Math.sin(n*Math.PI*d)*Math.cos(n*Math.PI*d);im[n]=k*Math.sin(n*Math.PI*d)**2}return waves[d]=AC.createPeriodicWave(re,im)}
function tone(type,f,t,dur,v,duty,vib,att,pl){const o=AC.createOscillator(),g=AC.createGain();if(type==='pulse')o.setPeriodicWave(wave(duty));else o.type=type;o.frequency.setValueAtTime(f,t);
 if(pl){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.setTargetAtTime(0,t+.008,Math.max(.05,dur)/5)}else if(att>.05){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.6,t+att);g.gain.setValueAtTime(v*.6,t+Math.max(att,dur-.15));g.gain.linearRampToValueAtTime(0,t+dur)}else{
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(Math.max(.0001,v*.6),t+Math.min(dur,.25));g.gain.setValueAtTime(Math.max(.0001,v*.6),t+Math.max(.01,dur-.03));g.gain.linearRampToValueAtTime(0,t+dur)}
 if(vib&&dur>.3){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=5.5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(10,t+.3);l.connect(lg);lg.connect(o.detune);l.start(t);l.stop(t+dur+.05)}
 o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.05)}
function kick(t,v,f0=150,f1=45,d=.14,at=0){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);if(at){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+at)}else g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d+.04);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.08)}
function noise(t,d,v,hp,q=1){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf;f.type='highpass';f.frequency.value=hp;f.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random()*.5);s.stop(t+d+.02)}

const BOK='x.....x.x.....x',BOT='..........x.....',BOC='.c...c...c..c.c.';
function boEnv(g,t,a,d,v){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function boFlute(f,t,dur,v){const o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain(),lp=AC.createBiquadFilter(),g2=AC.createGain();o.type='sine';o2.type='triangle';o.frequency.value=f;o2.frequency.value=f*2;g2.gain.value=.12;lp.type='lowpass';lp.frequency.value=2800;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.07);g.gain.setValueAtTime(v*.85,t+Math.max(.08,dur-.08));g.gain.linearRampToValueAtTime(0,t+dur);
 const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(7,t+Math.min(.4,dur*.7));l.connect(lg);lg.connect(o.detune);lg.connect(o2.detune);l.start(t);l.stop(t+dur+.05);
 o.connect(lp);o2.connect(g2);g2.connect(lp);lp.connect(g);g.connect(master);o.start(t);o2.start(t);o.stop(t+dur+.05);o2.stop(t+dur+.05);
 const s=AC.createBufferSource(),bp=AC.createBiquadFilter(),ng=AC.createGain();s.buffer=noiseBuf;bp.type='bandpass';bp.frequency.value=f*2;bp.Q.value=2;ng.gain.setValueAtTime(0,t);ng.gain.linearRampToValueAtTime(v*.22,t+.04);ng.gain.linearRampToValueAtTime(0,t+Math.min(dur,.5));s.connect(bp);bp.connect(ng);ng.connect(master);s.start(t,Math.random()*.4);s.stop(t+dur+.05)}
function boPluck(f,t,v){const o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain(),lp=AC.createBiquadFilter(),g2=AC.createGain();o.type='sawtooth';o2.type='triangle';o.frequency.value=f;o2.frequency.value=f*2.003;lp.type='lowpass';lp.frequency.setValueAtTime(3200,t);lp.frequency.exponentialRampToValueAtTime(600,t+.3);g2.gain.value=.35;o2.connect(g2);g2.connect(lp);o.connect(lp);lp.connect(g);boEnv(g,t,.004,.55,v);g.connect(master);o.start(t);o2.start(t);o.stop(t+.7);o2.stop(t+.7)}
function boChime(f,t,v){const g=AC.createGain();g.connect(master);boEnv(g,t,.004,1.1,v);for(const [m,a] of [[1,1],[2,.28],[3,.1]]){const o=AC.createOscillator(),k=AC.createGain();o.type='sine';o.frequency.value=f*m;k.gain.value=a;o.connect(k);k.connect(g);o.start(t);o.stop(t+1.2)}}
function boBass(f,t,dur,v){const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(v*.5,t+dur*.6);g.gain.linearRampToValueAtTime(0,t+dur);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.05)}
function boDrum(t,v,f0,f1,d){const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d*.7);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.05);
 const s=AC.createBufferSource(),lp=AC.createBiquadFilter(),ng=AC.createGain();s.buffer=noiseBuf;lp.type='lowpass';lp.frequency.value=900;ng.gain.setValueAtTime(v*.25,t);ng.gain.exponentialRampToValueAtTime(.001,t+.04);s.connect(lp);lp.connect(ng);ng.connect(master);s.start(t,Math.random()*.4);s.stop(t+.06)}
function boStep(T,n){const sd=60/T.bpm/4,b=Math.floor(n/16)%8,s=n%16,C=T.chords[b],t=nextT+(s%2?.03*sd:0),tt=C.t;
 const a=T.arp.pat[s];if(a!=='.')boPluck(hz(tt[+a]),t,.07);
 if(BOC[s]==='c'){const k=[1,3,2,3,4,2][(s+b)%6],m=tt[k%tt.length]+(k===4?12:24);boChime(hz(m),t,.035)}
 if(s===0)boBass(hz(C.r),t,sd*7.5,.2);if(s===8)boBass(hz(C.r+(b%2?7:12)),t,sd*7.5,.14);
 const e=T.ev[n%128];if(e)boFlute(hz(e.m),t,e.len*sd*.95,.085);
 if(BOK[s]==='x')boDrum(t,s===0?.55:.38,105,34,.42);if(BOT[s]==='x')boDrum(t,.22,80,48,.25);if(s%2===0){const sh=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();sh.buffer=noiseBuf;f.type='highpass';f.frequency.value=6500;g.gain.setValueAtTime(.012,t);g.gain.exponentialRampToValueAtTime(.001,t+.06);sh.connect(f);f.connect(g);g.connect(master);sh.start(t,Math.random()*.4);sh.stop(t+.08)}}
function playStep(T,n){if(T.bo)return boStep(T,n);const sd=60/T.bpm/4,b=Math.floor(n/16)%8,s=n%16,C=T.chords[b];let t=nextT+(s%2?T.sw*sd:0);
 const e=T.ev[n%128];if(e){const LT=T.lead.type||'pulse',LP=T.lead.pluck?1:0;tone(LT,hz(e.m+T.lead.oct),t,e.len*sd*.92,T.lead.vol,T.lead.duty,T.lead.vib,T.lead.att,LP);if(T.lead.echo)tone(LT,hz(e.m+T.lead.oct),t+3*sd,e.len*sd*.92,T.lead.vol*.35,T.lead.duty,T.lead.vib,T.lead.att,LP)}
 const a=T.arp.pat[s];if(a!=='.')tone(T.arp.type||'pulse',hz(C.t[+a%C.t.length]+T.arp.oct),t,sd*(T.arp.pluck?6:1.6),T.arp.vol,T.arp.duty,0,0,T.arp.pluck);
 const bp=T.bass[s];if(bp!=='.'){const m=C.r+(bp==='5'?7:bp==='o'?12:0);tone('triangle',hz(m),t,sd*1.8,T.bassv||.16,0,0)}
 if(T.pad&&s===0)for(const m of C.t.slice(1,4))tone(T.pad.type||'pulse',hz(m),t,sd*15.5,T.pad.vol,.5,0,T.pad.att);
 if(T.thump&&T.thump[s]==='x')kick(t,T.thv||.12,110,52,.2,T.verb?.012:0);if(T.rain&&T.rain.drip!==0&&Math.random()<.12)noise(t+Math.random()*sd,.03,.012+Math.random()*.02,3000+Math.random()*3000,4);
 if(T.kick[s]==='x')kick(t,T.tek?.2:.26,T.tek?95:150,T.tek?55:45,T.tek?.2:.14);
 if(T.snare[s]==='x'){if(T.tek){noise(t,.05,.1,3500,2);tone('triangle',hz(88),t,.06,.05,0,0)}else{noise(t,.13,.11,1500);tone('triangle',hz(52),t,.08,.07,0,0)}}
 const h=T.hat[s];if(h==='x')noise(t,.035,T.tek?.03:.045,7000);else if(h==='o')noise(t,.14,.05,6000)}
function sched(){let T=cur;if(!T||!AC)return;if(AC.state!=='running'){nextT=AC.currentTime+.1;return}if(nextT<AC.currentTime)nextT=AC.currentTime+.05;while(nextT<AC.currentTime+.2){const sd=60/T.bpm/4;playStep(T,step);nextT+=sd;step++;if(T.next&&step>=128*T.loops){T=cur=TR.find(x=>x.id===T.next);step=0}else if(!T.next&&step%128===0&&api.loopCb){api.loopCb(T.id,step/128);if(cur!==T)break}}}
let verbIR=null,fxN=[];function fxOut(T){if(!T.lpf&&!T.verb)return AC.destination;let n=AC.destination;if(T.verb){if(!verbIR){const L=Math.round(AC.sampleRate*3.2);verbIR=AC.createBuffer(2,L,AC.sampleRate);for(let c=0;c<2;c++){const d=verbIR.getChannelData(c);let y=0;for(let i=0;i<L;i++){y+=.35*((Math.random()*2-1)-y);d[i]=y*Math.exp(-i/AC.sampleRate/.75)*(i<AC.sampleRate*.02?i/(AC.sampleRate*.02):1)}}}
 const sum=AC.createGain(),dry=AC.createGain(),wet=AC.createGain(),cv=AC.createConvolver();cv.buffer=verbIR;dry.gain.value=1-T.verb.mix*.5;wet.gain.value=T.verb.mix*1.4;sum.connect(dry);sum.connect(cv);cv.connect(wet);dry.connect(AC.destination);wet.connect(AC.destination);fxN.push(sum,dry,wet,cv);n=sum}
 if(T.lpf){const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=T.lpf;f.Q.value=.5;f.connect(n);fxN.push(f);n=f}return n}
function stopNow(fade=.4){if(fxN.length){const old=fxN;fxN=[];setTimeout(()=>old.forEach(x=>{try{x.disconnect()}catch(e){}}),fade*1000+4000)}clearInterval(timer);timer=null;cur=null;if(rainN){try{rainN.stop(AC.currentTime+fade+.1)}catch(e){}rainN=null}if(master&&AC){const g=master;master=null;try{g.gain.cancelScheduledValues(AC.currentTime);g.gain.setValueAtTime(g.gain.value,AC.currentTime);g.gain.linearRampToValueAtTime(0,AC.currentTime+fade);setTimeout(()=>{try{g.disconnect()}catch(e){}},fade*1000+200)}catch(e){}}}
function start(T){stopNow(.3);try{ctx();if(!noiseBuf){noiseBuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 master=AC.createGain();master.gain.setValueAtTime(0,AC.currentTime);master.gain.linearRampToValueAtTime(.42*(S.vMus==null?.7:S.vMus)/.7,AC.currentTime+.5);master.connect(fxOut(T));cur=T;step=0;nextT=AC.currentTime+.08;if(T.rain){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf;s.loop=true;f.type='lowpass';f.frequency.value=T.rain.lp;g.gain.value=T.rain.vol*1.3;if(T.rain.swell){const l=AC.createOscillator(),lg=AC.createGain();g.gain.value=T.rain.vol*1.3*.675;l.frequency.value=1/(T.rain.swell*16*60/T.bpm/4);lg.gain.value=T.rain.vol*1.3*.325;l.connect(lg);lg.connect(g.gain);l.start();s.onended=()=>{try{l.stop()}catch(e){}}}s.connect(f);f.connect(g);g.connect(master);s.start();rainN=s}if(AC.state!=='running')AC.resume();sched();timer=setInterval(sched,25)}catch(e){cur=null}}
function apply(){if(!S.snd||S.mus===0||document.hidden||!want){stopNow(want?.2:.8);return}if(cur&&(cur.id===want||cur.introOf===want))return;const T=TR.find(x=>x.introOf===want)||TR.find(x=>x.id===want);if(T)start(T)}
const api={loopCb:null,cur:()=>cur&&cur.id,want(id){want=id;apply()},apply,vol(){if(master&&AC)master.gain.value=.42*(S.vMus==null?.7:S.vMus)/.7}};
addEventListener('pointerdown',()=>{if(AC&&AC.state!=='running')AC.resume();if(want&&!cur)apply()},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopNow(.1);else apply()});
return api})();

