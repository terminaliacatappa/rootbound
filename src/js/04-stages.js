/*§§ =========================================================================
   04. Stages, worlds and stage modifiers    (src/js/04-stages.js)
   STAGES = every battle: name, difficulty multiplier m, reward seeds and
   the wave list `w` ({e: human key, at: first second, ev: every N
   seconds, max: cap}). Index = (world-1)*8 + stage-1; stLabel() turns an
   index into "world-stage". Later lines push worlds 2 to 21, fix names,
   apply the world-by-world difficulty multipliers and set each world's
   final boss (STAGES[7].final = ...). MODS = the twists a stage can
   carry (fire sweep, tide, blizzard...); modInfo() reads 'name:value'.
   ========================================================================= §§*/
/*§ STAGES: index = (world - 1) * 8 + (stage - 1). Wave rows: e = human key, at = first second, ev = repeat every N seconds, max = cap on screen. */
const STAGES=[{n:"Kampong Clearing",base:3200,m:1.0,seeds:150,w:[
 {e:'office',at:3,ev:6,max:6},{e:'jogger',at:16,ev:11,max:3},{e:'office',at:25,ev:5,max:6},
 {e:'builder',at:32,ev:28,max:2},{e:'blower',at:45,ev:24,max:2},
 {e:'jogger',hp:85,at:0,ev:2,n:4},{e:'builder',hp:60,at:4,ev:8,n:2},{e:'dozer',hp:50,at:2,n:1},
 {e:'blower',hp:25,at:0,ev:6,n:2,max:3}]},
{n:"Hawker Centre Car Park",base:4000,m:1.25,seeds:180,w:[
 {e:'office',at:3,ev:5,max:6},{e:'rider',at:14,ev:14,max:3},{e:'jogger',at:20,ev:10,max:3},
 {e:'builder',at:30,ev:24,max:2},{e:'blower',at:40,ev:22,max:3},
 {e:'rider',hp:75,at:0,ev:2,n:4},{e:'dozer',hp:50,at:2,n:1},{e:'builder',hp:50,at:6,ev:8,n:3},{e:'blower',hp:25,at:0,ev:6,n:3,max:3}]},
{n:"Condo Showflat",base:5500,m:1.35,seeds:210,w:[
 {e:'office',at:3,ev:5,max:6},{e:'aunty',at:12,ev:18,max:3},{e:'rider',at:18,ev:13,max:3},
 {e:'builder',at:28,ev:22,max:3},{e:'blower',at:36,ev:20,max:3},
 {e:'aunty',hp:75,at:0,ev:3,n:3},{e:'dozer',hp:50,at:2,n:1},{e:'builder',hp:50,at:5,ev:7,n:3},{e:'rider',hp:25,at:0,ev:2,n:5}]},
{n:"Park Connector",base:7000,m:1.6,seeds:240,w:[
 {e:'jogger',at:3,ev:5,max:5},{e:'strimmer',at:30,ev:24,max:2},{e:'aunty',at:22,ev:18,max:2},
 {e:'builder',at:30,ev:20,max:3},{e:'blower',at:35,ev:18,max:3},
 {e:'jogger',hp:75,at:0,ev:2,n:4},{e:'strimmer',hp:50,at:0,ev:5,n:2},{e:'dozer',hp:50,at:4,n:1},{e:'blower',hp:25,at:0,ev:5,n:3,max:3}]},
{n:"Pest Control Day",base:8500,m:2.1,seeds:270,w:[
 {e:'office',at:3,ev:5,max:6},{e:'fogger',at:14,ev:22,max:2},{e:'rider',at:18,ev:12,max:3},
 {e:'builder',at:26,ev:18,max:3},{e:'strimmer',at:34,ev:24,max:2},
 {e:'fogger',hp:75,at:0,ev:4,n:2},{e:'dozer',hp:50,at:2,n:1},{e:'aunty',hp:50,at:4,ev:4,n:3},{e:'blower',hp:25,at:0,ev:5,n:3,max:3}]},
{n:"Tree Felling Permit",base:10000,m:2.5,seeds:300,w:[
 {e:'office',at:3,ev:5,max:6},{e:'arborist',at:20,ev:35,max:1},{e:'builder',at:24,ev:16,max:3},
 {e:'fogger',at:30,ev:24,max:2},{e:'blower',at:38,ev:20,max:3},
 {e:'dozer',hp:75,at:2,n:1},{e:'arborist',hp:50,at:0,n:1},{e:'dozer',hp:50,at:6,n:1},{e:'strimmer',hp:25,at:0,ev:4,n:3}]},
{n:"Expressway Extension",base:13000,m:3.0,seeds:330,w:[
 {e:'rider',at:3,ev:6,max:4},{e:'office',at:5,ev:4,max:6},{e:'builder',at:18,ev:14,max:4},
 {e:'aunty',at:24,ev:16,max:3},{e:'fogger',at:30,ev:20,max:2},{e:'arborist',at:45,ev:40,max:1},{e:'blower',at:36,ev:18,max:3},
 {e:'dozer',hp:75,at:2,n:1},{e:'strimmer',hp:50,at:0,ev:4,n:3},{e:'dozer',hp:50,at:8,n:1},{e:'arborist',hp:25,at:0,n:1}]},
{n:"Land Reclamation",base:16000,m:3.5,seeds:400,w:[
 {e:'office',at:3,ev:4,max:6},{e:'builder',at:10,ev:12,max:4},{e:'dozer',at:40,ev:90,max:1},
 {e:'fogger',at:25,ev:20,max:2},{e:'aunty',at:20,ev:15,max:3},{e:'blower',at:30,ev:18,max:3},
 {e:'dozer',hp:75,at:2,n:1},{e:'arborist',hp:50,at:0,n:1},{e:'dozer',hp:50,at:6,n:1},
 {e:'dozer',hp:25,at:0,n:1},{e:'arborist',hp:25,at:3,n:1},{e:'rider',hp:25,at:0,ev:1.5,n:6}]}];
STAGES.push(...[
{n:"Golden Hill Drive",world:2,boss:'chair',mods:['litter'],base:9000,m:2.3,seeds:420,w:[
 {e:'taitai',at:3,ev:6,max:5},{e:'heir',at:14,ev:14,max:3},{e:'valet',at:24,ev:14,max:2},{e:'uncle',at:34,ev:26,max:2},
 {e:'taitai',hp:75,at:0,ev:2,n:4},{e:'uncle',hp:50,at:4,ev:8,n:2},{e:'heir',hp:25,at:0,ev:4,n:4,max:3}]},
{n:"Valet Night",world:2,boss:'chair',mods:['rush'],base:10500,m:2.5,seeds:440,w:[
 {e:'valet',at:3,ev:6,max:4},{e:'taitai',at:8,ev:7,max:4},{e:'heir',at:18,ev:13,max:3},{e:'uncle',at:30,ev:22,max:2},
 {e:'valet',hp:75,at:0,ev:1.5,n:6},{e:'uncle',hp:50,at:4,ev:7,n:3},{e:'host',hp:25,at:0,ev:6,n:2}]},
{n:"Garden Party",world:2,boss:'chair',mods:['litter','fireworks'],base:12000,m:2.7,seeds:460,w:[
 {e:'taitai',at:3,ev:5,max:5},{e:'host',at:16,ev:20,max:2},{e:'heir',at:20,ev:12,max:3},{e:'uncle',at:30,ev:20,max:3},
 {e:'host',hp:75,at:0,ev:5,n:2},{e:'valet',hp:50,at:0,ev:2,n:5},{e:'uncle',hp:25,at:0,ev:6,n:3}]},
{n:"Renovation Season",world:2,boss:'chair',mods:['mist'],base:13500,m:2.9,seeds:480,w:[
 {e:'taitai',at:3,ev:5,max:5},{e:'uncle',at:20,ev:18,max:3},{e:'heir',at:24,ev:12,max:3},{e:'tycoon',at:50,ev:80,max:1},
 {e:'tycoon',hp:75,at:2,n:1},{e:'host',hp:50,at:0,ev:5,n:3},{e:'tycoon',hp:25,at:4,n:1}]},
{n:"Charity Gala",world:2,boss:'chair',mods:['fireworks','sprinkler'],base:15000,m:3.2,seeds:500,w:[
 {e:'taitai',at:3,ev:4,max:6},{e:'host',at:12,ev:16,max:3},{e:'uncle',at:22,ev:16,max:3},{e:'valet',at:26,ev:12,max:3},
 {e:'host',hp:75,at:0,ev:4,n:3},{e:'tycoon',hp:50,at:2,n:1},{e:'uncle',hp:25,at:0,ev:5,n:3}]},
{n:"Members Only",world:2,boss:'chair',mods:['sprinkler','rush'],base:17000,m:3.5,seeds:520,w:[
 {e:'valet',at:3,ev:5,max:4},{e:'uncle',at:10,ev:14,max:3},{e:'heir',at:16,ev:10,max:3},{e:'host',at:28,ev:18,max:2},
 {e:'uncle',hp:75,at:0,ev:4,n:4},{e:'tycoon',hp:50,at:2,n:1},{e:'valet',hp:25,at:0,ev:1.5,n:6}]},
{n:"Countdown Party",world:2,boss:'chair',mods:['fireworks','litter','mist'],base:19000,m:3.9,seeds:550,w:[
 {e:'taitai',at:5,ev:5,max:6},{e:'host',at:13,ev:14,max:3},{e:'heir',at:17,ev:10,max:3},{e:'uncle',at:25,ev:16,max:3},{e:'tycoon',at:60,ev:70,max:1},
 {e:'tycoon',hp:75,at:2,n:1},{e:'host',hp:50,at:0,ev:4,n:3},{e:'tycoon',hp:25,at:3,n:1},{e:'valet',hp:25,at:0,ev:1.5,n:6}]},
{n:"Billionaire's Row",world:2,boss:'chair',mods:['rush','litter','fireworks','mist'],base:22000,m:4.4,seeds:600,w:[
 {e:'taitai',at:3,ev:4,max:6},{e:'valet',at:6,ev:8,max:3},{e:'heir',at:12,ev:9,max:3},{e:'uncle',at:18,ev:14,max:3},{e:'host',at:24,ev:14,max:3},{e:'tycoon',at:45,ev:60,max:1},
 {e:'tycoon',hp:75,at:2,n:1},{e:'tycoon',hp:50,at:2,n:1},{e:'uncle',hp:50,at:0,ev:4,n:4},{e:'tycoon',hp:25,at:0,n:1},{e:'host',hp:25,at:0,ev:3,n:4}]}]);
STAGES.push(...[
{n:"Station Square",world:3,boss:'dev',mods:['rush'],base:18000,m:3.6,seeds:620,w:[
 {e:'rusher',at:3,ev:4,max:6},{e:'tourist',at:12,ev:10,max:3},{e:'rider',at:22,ev:12,max:2},{e:'trimmer',at:34,ev:24,max:2},
 {e:'rusher',hp:75,at:0,ev:1.5,n:6},{e:'trimmer',hp:50,at:4,ev:8,n:2},{e:'rider',hp:25,at:0,ev:2,n:4}]},
{n:"Temple Steps",world:3,boss:'dev',mods:['litter'],base:19500,m:3.8,seeds:640,w:[
 {e:'tourist',at:3,ev:4,max:6},{e:'rusher',at:8,ev:6,max:4},{e:'caddy',at:20,ev:16,max:2},{e:'trimmer',at:30,ev:20,max:2},
 {e:'tourist',hp:75,at:0,ev:2,n:5},{e:'caddy',hp:50,at:2,ev:6,n:2},{e:'trimmer',hp:25,at:0,ev:6,n:3}]},
{n:"Shopping Arcade",world:3,boss:'dev',mods:['rush','litter'],base:21000,m:4,seeds:660,w:[
 {e:'rusher',at:3,ev:3.5,max:7},{e:'tourist',at:6,ev:6,max:4},{e:'rider',at:14,ev:10,max:3},{e:'caddy',at:26,ev:16,max:2},
 {e:'rider',hp:75,at:0,ev:1.5,n:6},{e:'trimmer',hp:50,at:2,ev:6,n:3},{e:'caddy',hp:25,at:0,ev:4,n:3}]},
{n:"Bamboo Path",world:3,boss:'dev',mods:['gust'],base:22500,m:4.2,seeds:680,w:[
 {e:'rusher',at:3,ev:4,max:6},{e:'trimmer',at:14,ev:16,max:3},{e:'tourist',at:20,ev:10,max:3},{e:'logger',at:50,ev:80,max:1},
 {e:'logger',hp:75,at:2,n:1},{e:'caddy',hp:50,at:0,ev:5,n:3},{e:'logger',hp:25,at:4,n:1}]},
{n:"Hot Spring Inn",world:3,boss:'dev',mods:['mist','gust'],base:24000,m:4.5,seeds:700,w:[
 {e:'tourist',at:3,ev:4,max:6},{e:'rider',at:10,ev:9,max:3},{e:'caddy',at:18,ev:14,max:3},{e:'trimmer',at:26,ev:18,max:3},
 {e:'tourist',hp:75,at:0,ev:1.5,n:6},{e:'logger',hp:50,at:2,n:1},{e:'trimmer',hp:25,at:0,ev:5,n:3}]},
{n:"Hanami Crowds",world:3,boss:'dev',mods:['litter','fireworks'],base:26000,m:4.8,seeds:720,w:[
 {e:'tourist',at:2,ev:3,max:8},{e:'rusher',at:6,ev:5,max:5},{e:'caddy',at:14,ev:12,max:3},{e:'trimmer',at:22,ev:16,max:3},{e:'logger',at:60,ev:70,max:1},
 {e:'tourist',hp:75,at:0,ev:1.2,n:8},{e:'logger',hp:50,at:2,n:1},{e:'caddy',hp:25,at:0,ev:3,n:4}]},
{n:"Cedar Ridge",world:3,boss:'dev',mods:['gust','mist'],base:28000,m:5.1,seeds:750,w:[
 {e:'rusher',at:3,ev:4,max:6},{e:'trimmer',at:10,ev:12,max:3},{e:'caddy',at:16,ev:12,max:3},{e:'logger',at:40,ev:55,max:2},
 {e:'logger',hp:75,at:2,n:1},{e:'rider',hp:50,at:0,ev:1.5,n:6},{e:'logger',hp:25,at:2,n:2}]},
{n:"Groundbreaking Day",world:3,boss:'dev',mods:['rush','gust','litter','mist'],base:31000,m:5.6,seeds:800,w:[
 {e:'rusher',at:2,ev:3.5,max:7},{e:'tourist',at:5,ev:6,max:4},{e:'rider',at:10,ev:8,max:3},{e:'trimmer',at:16,ev:12,max:3},{e:'caddy',at:22,ev:12,max:3},{e:'logger',at:40,ev:50,max:2},
 {e:'logger',hp:75,at:2,n:1},{e:'logger',hp:50,at:2,n:2},{e:'trimmer',hp:50,at:0,ev:4,n:4},{e:'logger',hp:25,at:0,n:2},{e:'caddy',hp:25,at:0,ev:3,n:4}]}]);
STAGES.push(...[
{n:"Caravan Road",world:4,boss:'baron',mods:['rush'],base:20000,m:3.8,seeds:820,w:[
 {e:'wanderer',at:3,ev:4,max:6},{e:'hawker',at:12,ev:10,max:3},{e:'camelrider',at:22,ev:12,max:2},{e:'guard',at:34,ev:24,max:2},
 {e:'wanderer',hp:75,at:0,ev:1.5,n:6},{e:'guard',hp:50,at:4,ev:8,n:2},{e:'camelrider',hp:25,at:0,ev:2,n:4}]},
{n:"Market Bazaar",world:4,boss:'baron',mods:['litter','dryspell'],base:21500,m:4,seeds:840,w:[
 {e:'hawker',at:3,ev:4,max:6},{e:'wanderer',at:8,ev:6,max:4},{e:'slinger',at:20,ev:16,max:2},{e:'guard',at:30,ev:20,max:2},
 {e:'hawker',hp:75,at:0,ev:2,n:5},{e:'slinger',hp:50,at:2,ev:6,n:2},{e:'guard',hp:25,at:0,ev:6,n:3}]},
{n:"Dune Crossing",world:4,boss:'baron',mods:['sandstorm'],base:23000,m:4.2,seeds:860,w:[
 {e:'wanderer',at:3,ev:4,max:6},{e:'camelrider',at:10,ev:10,max:3},{e:'slinger',at:18,ev:14,max:3},{e:'guard',at:28,ev:20,max:2},
 {e:'wanderer',hp:75,at:0,ev:1.5,n:6},{e:'master',hp:50,at:2,n:1},{e:'camelrider',hp:25,at:0,ev:3,n:4}]},
{n:"Acacia Plains",world:4,boss:'baron',mods:['rush','fireworks'],base:24500,m:4.5,seeds:880,w:[
 {e:'wanderer',at:3,ev:3.5,max:7},{e:'hawker',at:6,ev:6,max:4},{e:'camelrider',at:14,ev:10,max:3},{e:'slinger',at:26,ev:16,max:2},
 {e:'camelrider',hp:75,at:0,ev:1.5,n:6},{e:'guard',hp:50,at:2,ev:6,n:3},{e:'slinger',hp:25,at:0,ev:4,n:3}]},
{n:"Oasis Wells",world:4,boss:'baron',mods:['sandstorm','mist'],base:26500,m:4.8,seeds:900,w:[
 {e:'wanderer',at:3,ev:4,max:6},{e:'guard',at:14,ev:16,max:3},{e:'hawker',at:20,ev:10,max:3},{e:'master',at:50,ev:80,max:1},
 {e:'master',hp:75,at:2,n:1},{e:'slinger',hp:50,at:0,ev:5,n:3},{e:'master',hp:25,at:4,n:1}]},
{n:"Salt Flats",world:4,boss:'baron',mods:['dryspell','fireworks'],base:28500,m:5.1,seeds:920,w:[
 {e:'hawker',at:2,ev:3,max:8},{e:'wanderer',at:6,ev:5,max:5},{e:'slinger',at:14,ev:12,max:3},{e:'guard',at:22,ev:16,max:3},{e:'master',at:60,ev:70,max:1},
 {e:'hawker',hp:75,at:0,ev:1.2,n:8},{e:'master',hp:50,at:2,n:1},{e:'slinger',hp:25,at:0,ev:3,n:4}]},
{n:"Baobab Hollow",world:4,boss:'baron',mods:['sandstorm','fireworks'],base:31000,m:5.4,seeds:940,w:[
 {e:'wanderer',at:3,ev:4,max:6},{e:'guard',at:10,ev:12,max:3},{e:'slinger',at:16,ev:12,max:3},{e:'master',at:40,ev:55,max:2},
 {e:'master',hp:75,at:2,n:1},{e:'camelrider',hp:50,at:0,ev:1.5,n:6},{e:'master',hp:25,at:2,n:2}]},
{n:"Pumping Day",world:4,boss:'baron',mods:['rush','sandstorm','dryspell','fireworks'],base:34000,m:5.9,seeds:1000,w:[
 {e:'wanderer',at:2,ev:3.5,max:7},{e:'hawker',at:5,ev:6,max:4},{e:'camelrider',at:10,ev:8,max:3},{e:'guard',at:16,ev:12,max:3},{e:'slinger',at:22,ev:12,max:3},{e:'master',at:40,ev:50,max:2},
 {e:'master',hp:75,at:2,n:1},{e:'master',hp:50,at:2,n:2},{e:'guard',hp:50,at:0,ev:4,n:4},{e:'master',hp:25,at:0,n:2},{e:'slinger',hp:25,at:0,ev:3,n:4}]}]);
STAGES.push(...[
{n:"Riverbank Camp",world:5,boss:'jefe',mods:['tribe'],base:28000,m:4.2,seeds:1050,w:[
 {e:'cutter',at:3,ev:3.5,max:7},{e:'smuggler',at:12,ev:10,max:3},{e:'biker',at:22,ev:12,max:2},{e:'enforcer',at:34,ev:24,max:2},
 {e:'cutter',hp:75,at:0,ev:1.5,n:6},{e:'enforcer',hp:50,at:4,ev:8,n:2},{e:'biker',hp:25,at:0,ev:2,n:4}]},
{n:"Rubber Estate",world:5,boss:'jefe',mods:['litter'],base:30000,m:4.4,seeds:1070,w:[
 {e:'poacher',at:3,ev:4,max:6},{e:'cutter',at:8,ev:6,max:5},{e:'smuggler',at:20,ev:16,max:2},{e:'enforcer',at:30,ev:20,max:2},
 {e:'poacher',hp:75,at:0,ev:2,n:5},{e:'smuggler',hp:50,at:2,ev:6,n:2},{e:'enforcer',hp:25,at:0,ev:6,n:3}]},
{n:"Landing Strip",world:5,boss:'jefe',mods:['rush','tribe'],base:32000,m:4.6,seeds:1090,w:[
 {e:'cutter',at:3,ev:4,max:6},{e:'biker',at:10,ev:10,max:3},{e:'smuggler',at:18,ev:14,max:3},{e:'enforcer',at:28,ev:20,max:2},
 {e:'cutter',hp:75,at:0,ev:1.5,n:6},{e:'capo',hp:50,at:2,n:1},{e:'biker',hp:25,at:0,ev:3,n:4}]},
{n:"Mahogany Grove",world:5,boss:'jefe',mods:['litter','fireworks'],base:34500,m:4.9,seeds:1110,w:[
 {e:'cutter',at:3,ev:3.5,max:7},{e:'poacher',at:6,ev:6,max:4},{e:'biker',at:14,ev:10,max:3},{e:'smuggler',at:26,ev:16,max:2},
 {e:'biker',hp:75,at:0,ev:1.5,n:6},{e:'enforcer',hp:50,at:2,ev:6,n:3},{e:'smuggler',hp:25,at:0,ev:4,n:3}]},
{n:"Flooded Forest",world:5,boss:'jefe',mods:['mist','tribe'],base:37000,m:5.2,seeds:1130,w:[
 {e:'cutter',at:3,ev:4,max:6},{e:'enforcer',at:14,ev:16,max:3},{e:'poacher',at:20,ev:10,max:3},{e:'capo',at:50,ev:80,max:1},
 {e:'capo',hp:75,at:2,n:1},{e:'smuggler',hp:50,at:0,ev:5,n:3},{e:'capo',hp:25,at:4,n:1}]},
{n:"Smugglers' Trail",world:5,boss:'jefe',mods:['rush','litter'],base:39500,m:5.5,seeds:1150,w:[
 {e:'poacher',at:2,ev:3,max:8},{e:'cutter',at:6,ev:5,max:5},{e:'smuggler',at:14,ev:12,max:3},{e:'enforcer',at:22,ev:16,max:3},{e:'capo',at:60,ev:70,max:1},
 {e:'poacher',hp:75,at:0,ev:1.2,n:8},{e:'capo',hp:50,at:2,n:1},{e:'smuggler',hp:25,at:0,ev:3,n:4}]},
{n:"Ceiba Heartwood",world:5,boss:'jefe',mods:['fireworks','mist','tribe'],base:42500,m:5.9,seeds:1170,w:[
 {e:'cutter',at:3,ev:4,max:6},{e:'enforcer',at:10,ev:12,max:3},{e:'smuggler',at:16,ev:12,max:3},{e:'capo',at:40,ev:55,max:2},
 {e:'capo',hp:75,at:2,n:1},{e:'biker',hp:50,at:0,ev:1.5,n:6},{e:'capo',hp:25,at:2,n:2}]},
{n:"Kingpin's Sawmill",world:5,boss:'jefe',mods:['rush','litter','fireworks','tribe'],base:46000,m:6.3,seeds:1250,w:[
 {e:'cutter',at:2,ev:3.5,max:7},{e:'poacher',at:5,ev:6,max:4},{e:'biker',at:10,ev:8,max:3},{e:'enforcer',at:16,ev:12,max:3},{e:'smuggler',at:22,ev:12,max:3},{e:'capo',at:40,ev:50,max:2},
 {e:'capo',hp:75,at:2,n:1},{e:'capo',hp:50,at:2,n:2},{e:'enforcer',hp:50,at:0,ev:4,n:4},{e:'capo',hp:25,at:0,n:2},{e:'smuggler',hp:25,at:0,ev:3,n:4}]}]);
STAGES.push(...[
{n:"Tidal Creek",world:6,boss:'harbourmaster',mods:['bog'],base:34000,m:4.8,seeds:1300,w:[
 {e:'netter',at:3,ev:3.5,max:7},{e:'angler',at:12,ev:10,max:3},{e:'sampan',at:22,ev:12,max:2},{e:'gaffer',at:34,ev:24,max:2},
 {e:'netter',hp:75,at:0,ev:1.5,n:6},{e:'gaffer',hp:50,at:4,ev:8,n:2},{e:'sampan',hp:25,at:0,ev:2,n:4}]},
{n:"Stilt Village",world:6,boss:'harbourmaster',mods:['bog','litter'],base:36500,m:5,seeds:1320,w:[
 {e:'angler',at:3,ev:4,max:6},{e:'netter',at:8,ev:6,max:5},{e:'sampan',at:20,ev:14,max:3},{e:'gaffer',at:30,ev:20,max:2},
 {e:'angler',hp:75,at:0,ev:2,n:5},{e:'longtail',hp:50,at:2,ev:6,n:2},{e:'gaffer',hp:25,at:0,ev:6,n:3}]},
{n:"Mangrove Maze",world:6,boss:'harbourmaster',mods:['bog','rush'],base:39000,m:5.2,seeds:1340,w:[
 {e:'netter',at:3,ev:4,max:6},{e:'sampan',at:10,ev:10,max:3},{e:'angler',at:18,ev:14,max:3},{e:'gaffer',at:28,ev:20,max:2},
 {e:'netter',hp:75,at:0,ev:1.5,n:6},{e:'skipper',hp:50,at:2,n:1},{e:'longtail',hp:25,at:0,ev:3,n:4}]},
{n:"Peat Bog",world:6,boss:'harbourmaster',mods:['deepbog'],base:42000,m:5.5,seeds:1360,w:[
 {e:'netter',at:3,ev:3.5,max:7},{e:'angler',at:6,ev:6,max:4},{e:'sampan',at:14,ev:10,max:3},{e:'longtail',at:26,ev:16,max:2},
 {e:'sampan',hp:75,at:0,ev:1.5,n:6},{e:'gaffer',hp:50,at:2,ev:6,n:3},{e:'angler',hp:25,at:0,ev:4,n:3}]},
{n:"Floating Market",world:6,boss:'harbourmaster',mods:['bog','mist','fireworks'],base:45500,m:5.8,seeds:1380,w:[
 {e:'netter',at:3,ev:4,max:6},{e:'gaffer',at:14,ev:16,max:3},{e:'angler',at:20,ev:10,max:3},{e:'skipper',at:50,ev:80,max:1},
 {e:'skipper',hp:75,at:2,n:1},{e:'angler',hp:50,at:0,ev:5,n:3},{e:'skipper',hp:25,at:4,n:1}]},
{n:"Black Water",world:6,boss:'harbourmaster',mods:['deepbog','litter'],base:49000,m:6.1,seeds:1400,w:[
 {e:'angler',at:2,ev:3,max:8},{e:'netter',at:6,ev:5,max:5},{e:'longtail',at:14,ev:12,max:3},{e:'gaffer',at:22,ev:16,max:3},{e:'skipper',at:60,ev:70,max:1},
 {e:'angler',hp:75,at:0,ev:1.2,n:8},{e:'skipper',hp:50,at:2,n:1},{e:'longtail',hp:25,at:0,ev:3,n:4}]},
{n:"Trawler Channel",world:6,boss:'harbourmaster',mods:['deepbog','rush'],base:52500,m:6.5,seeds:1420,w:[
 {e:'netter',at:3,ev:4,max:6},{e:'gaffer',at:10,ev:12,max:3},{e:'longtail',at:16,ev:12,max:3},{e:'skipper',at:40,ev:55,max:2},
 {e:'skipper',hp:75,at:2,n:1},{e:'sampan',hp:50,at:0,ev:1.5,n:6},{e:'skipper',hp:25,at:2,n:2}]},
{n:"Fleet Harbour",world:6,boss:'harbourmaster',mods:['deepbog','rush','litter'],base:56000,m:7,seeds:1500,w:[
 {e:'netter',at:2,ev:3.5,max:7},{e:'angler',at:5,ev:6,max:4},{e:'sampan',at:10,ev:8,max:3},{e:'gaffer',at:16,ev:12,max:3},{e:'longtail',at:22,ev:12,max:3},{e:'skipper',at:40,ev:50,max:2},
 {e:'skipper',hp:75,at:2,n:1},{e:'skipper',hp:50,at:2,n:2},{e:'gaffer',hp:50,at:0,ev:4,n:4},{e:'skipper',hp:25,at:0,n:2},{e:'longtail',hp:25,at:0,ev:3,n:4}]}]);
/* Worlds 7 and 8 generated from the World 6 wave shapes */
(()=>{const n7=['Foothill Trail','Fern Gully','Mossy Stairs','Cloud Line','Summit Queue','Rope Bridge','Granite Face','Roof of Borneo'],n8=['Cave Mouth','Drip Gallery','Stalactite Hall','Glowpool Cavern','Quarry Cut','Blasting Face','Cement Kiln','Karst Heart'];
const mo7=[[],['fog'],['mist'],['fog','litter'],['mist','rush'],['fog','fireworks'],['fog','mist','rush'],['fog','mist','litter']],mo8=[['dark'],['dark','litter'],['dark','mist'],['dark','rush'],['dark','fireworks'],['dark','mist','litter'],['dark','rush','fireworks'],['dark','mist','rush']];
const m7=[5.4,5.6,5.8,6.1,6.4,6.7,7.1,7.6],m8=[6,6.2,6.5,6.8,7.1,7.5,8,8.6],b7=[58000,60500,63000,66000,69000,72000,75000,78000],b8=[80000,83000,86500,90000,94000,98000,101000,104000];
for(const W of[7,8]){for(let i=0;i<8;i++){const src=STAGES[40+i];let alt=0;const mp=e=>W===7?(e==='netter'?'hiker':e==='angler'?(alt++%2?'droner':'selfie'):e==='gaffer'||e==='skipper'?'porter':'runner'):(e==='netter'?'spelunker':e==='angler'?'blaster':e==='gaffer'||e==='skipper'?'quarryman':'scrambler');
 STAGES.push({n:(W===7?n7:n8)[i],world:W,boss:W===7?'guidechief':'cementbaron',mods:(W===7?mo7:mo8)[i].slice(),base:(W===7?b7:b8)[i],m:(W===7?m7:m8)[i],seeds:(W===7?1520:1720)+i*(W===7?25:25),w:src.w.map(w=>Object.assign({},w,{e:mp(w.e)}))})}}})();
/* Worlds 9 and 10 generated from the World 6 wave shapes */
(()=>{const n9=['Trailhead Bus Stop','Frozen Lake Selfie','Reindeer Crossing','Geyser Overlook','Aurora Tour','Permafrost Pit','Glacier Cruise Dock','Polar Resort'],n10=['Ferry Landing','Fern Meadow','Tar Pit','Raptor Ridge','Volcano Trail','Amber Quarry','Safari Gate','Primeval Heart'];
const mo9=[[],['blizzard'],['mist'],['blizzard','litter'],['mist','rush'],['blizzard','fireworks'],['blizzard','mist','rush'],['blizzard','mist','litter']],mo10=[[],['ashfall'],['mist'],['ashfall','litter'],['rush','mist'],['ashfall','fireworks'],['ashfall','rush','mist'],['ashfall','mist','litter']];
const m9=[6.4,6.7,7,7.3,7.7,8.1,8.6,9.2],m10=[7,7.3,7.7,8.1,8.5,9,9.6,10.3],b9=[105000,108500,112000,116000,120000,124000,127000,130000],b10=[130000,134000,138000,142000,147000,152000,156000,160000];
for(const W of[9,10]){for(let i=0;i<8;i++){const src=STAGES[40+i];let alt=0;const mp=e=>W===9?(e==='netter'?'trekker':e==='angler'?(alt++%2?'vlogger':'photog'):e==='gaffer'||e==='skipper'?'luggage':'snowmobile'):(e==='netter'?'hunter':e==='angler'?'gunner':e==='gaffer'||e==='skipper'?'wrangler':'jeep');
 STAGES.push({n:(W===9?n9:n10)[i],world:W,boss:W===9?'tourlead':'chiefhunter',mods:(W===9?mo9:mo10)[i].slice(),base:(W===9?b9:b10)[i],m:(W===9?m9:m10)[i],seeds:(W===9?1920:2120)+i*25,w:src.w.map(w=>Object.assign({},w,{e:mp(w.e)}))})}}})();
(()=>{const nm=['Logging Road','Clear-cut Ridge','Survey Camp','Pile-driver Bay','Hunters\' Lodge','River Bend','Concession Gate','Heartwood Resort'],mo=[['hunter'],['clearcut'],['hunter','mist'],['clearcut','rush'],['hunter','clearcut'],['hunter','mist','rush'],['clearcut','hunter','litter'],['clearcut','hunter','mist']];
const m11=[7.8,8.2,8.6,9.1,9.6,10.2,10.9,11.7],b11=[170000,175000,180000,186000,192000,198000,204000,212000];
for(let i=0;i<8;i++){const src=STAGES[40+i];let alt=0;const mp=e=>e==='netter'?'chainsaw':e==='angler'?(alt++%2?'trophy':'dronepilot'):e==='gaffer'?'hauler':e==='skipper'?'piledriver':'tracker';
 STAGES.push({n:nm[i],world:11,boss:'concbaron',mods:mo[i].slice(),base:b11[i],m:m11[i],seeds:2320+i*25,w:src.w.map(w=>Object.assign({},w,{e:mp(w.e)}))})}})();
(()=>{const NM={"12": ["Red Dirt Road", "Open-cut Edge", "Survey Line", "Blast Zone", "Dry Gully", "Ridge Fire Front", "Mining Camp Gate", "Ironbark Headframe"], "13": ["Mudflat Pier", "Shrimp Ponds", "Dredger Channel", "Boardwalk", "Salt Marsh", "Marina Berths", "Sea Wall", "Grand Beach Resort"], "14": ["Logging Road", "Stump Field", "Campground", "Feller Line", "Creekside RVs", "Old-growth Edge", "Sawmill Gate", "Hyperion Grove"], "15": ["Trailhead", "Scree Slope", "Base Camp", "Chairlift Line", "Glacier Edge", "Prayer-flag Pass", "Resort Summit Gate", "The Roof of the World"], "16": ["Olive Terraces", "Vineyard Rows", "Villa Plots", "Cement Works", "Fynbos Slope", "Harbour Marina", "Wine Baron Gate", "Grand Villa Estate"], "17": ["Black Sand Beach", "Tide Pools", "Lava Tube Tour", "Geothermal Pad", "Crater Rim", "Rainforest Switchback", "Cruise Dock", "Caldera Resort"], "18": ["Fence Line", "Wheat Section", "Silo Yard", "Combine Row", "Cattle Drive", "Dust Road", "Feedlot Gate", "Grain Exchange"], "19": ["Harbour Quay", "Kelp Shallows", "Net Deck", "Sonar Line", "Wreck Reef", "Open Water", "Fleet Gate", "The Flagship"], "20": ["Plaza Cracks", "Tram Depot", "Glass Atrium", "Demolition Row", "Rooftop Gardens", "Freeway Overpass", "Tower Lobby", "The Chairman's Penthouse"]},MO={"12": [["fireworks"], ["surge"], ["fireworks", "rush"], ["surge"], ["fireworks", "surge"], ["rush"], ["fireworks", "surge"], ["fireworks", "surge", "rush"]], "13": [["surge"], ["rush"], ["surge", "rush"], ["surge"], ["rush"], ["surge", "rush"], ["surge"], ["surge", "rush", "surge"]], "14": [["clearcut"], ["hunter"], ["clearcut", "rush"], ["hunter"], ["clearcut", "hunter"], ["clearcut", "rush"], ["hunter", "clearcut"], ["clearcut", "hunter", "rush"]], "15": [["blizzard"], ["rush"], ["blizzard", "rush"], ["blizzard"], ["rush", "blizzard"], ["blizzard", "surge"], ["blizzard", "rush"], ["blizzard", "surge", "rush"]], "16": [["fireworks"], ["surge"], ["fireworks", "surge"], ["rush"], ["fireworks", "rush"], ["surge", "rush"], ["fireworks", "surge"], ["fireworks", "surge", "rush"]], "17": [["ashfall"], ["surge"], ["ashfall", "surge"], ["ashfall", "rush"], ["surge"], ["ashfall", "surge"], ["ashfall", "surge"], ["ashfall", "surge", "rush"]], "18": [["rush"], ["surge"], ["fireworks", "rush"], ["surge"], ["fireworks", "surge"], ["rush", "surge"], ["fireworks", "surge"], ["fireworks", "surge", "rush"]], "19": [["surge"], ["hunter"], ["surge", "rush"], ["hunter", "surge"], ["surge"], ["hunter", "rush"], ["hunter", "surge"], ["hunter", "surge", "rush"]], "20": [["rush"], ["surge"], ["hunter", "surge"], ["fireworks", "rush"], ["hunter", "clearcut"], ["ashfall", "surge"], ["blizzard", "hunter"], ["rush", "surge", "hunter", "fireworks"]]},MK={"12": "minemgr", "13": "marinadev", "14": "timberbaron", "15": "resortforeman", "16": "vinebaron", "17": "cruisedir", "18": "agriboss", "19": "fleetadm", "20": "vicepres"},MP={"12": {"s1": "miner", "s2": "blastcrew", "s3": "surveyor", "s4": "rigdriller", "s5": "agent", "s6": "quadscout"}, "13": {"s1": "dredgehand", "s2": "shrimper", "s3": "guest", "s4": "excavator", "s5": "vendor", "s6": "jetski"}, "14": {"s1": "lumberjack", "s2": "logdriver", "s3": "camper", "s4": "fellerop", "s5": "influencer", "s6": "dirtbiker"}, "15": {"s1": "mountaineer", "s2": "gearporter", "s3": "skiinstr", "s4": "jackhammer", "s5": "flaregun", "s6": "snowboarder"}, "16": {"s1": "vineyardhand", "s2": "villabuilder", "s3": "yachtguest", "s4": "mixercrew", "s5": "winguard", "s6": "scooter"}, "17": {"s1": "cruisetourist", "s2": "tourguide", "s3": "selfiestick", "s4": "geodriller", "s5": "helirep", "s6": "atvrider"}, "18": {"s1": "harvesthand", "s2": "tractorcrew", "s3": "sprayer", "s4": "combinedrv", "s5": "rancher", "s6": "dirtbiker18"}, "19": {"s1": "deckhand", "s2": "trawlmate", "s3": "harpooner", "s4": "trawlcapt", "s5": "diver", "s6": "speedboat"}, "20": {"s1": "secguard", "s2": "demolition", "s3": "intern", "s4": "wreckop", "s5": "exec", "s6": "courier"}};
const m11=[7.8,8.2,8.6,9.1,9.6,10.2,10.9,11.7],b11=[170000,175000,180000,186000,192000,198000,204000,212000];
for(let W=12;W<=20;W++){const f=Math.pow(1.06,W-11),mp=MP[W];for(let i=0;i<8;i++){const src=STAGES[40+i];let alt=0;const mq=e=>e==='netter'?mp.s1:e==='angler'?(alt++%2?mp.s5:mp.s3):e==='gaffer'?mp.s2:e==='skipper'?mp.s4:mp.s6;
 STAGES.push({n:NM[W][i],world:W,boss:MK[W],mods:MO[W][i].slice(),base:Math.round(b11[i]*f/1000)*1000,m:+(m11[i]*f).toFixed(2),seeds:2320+(W-11)*200+i*25,w:src.w.map(w=>Object.assign({},w,{e:mq(w.e)}))})}}})();
for(const st of STAGES){if(st.world>=5)st.m=+(st.m*1.3).toFixed(2);if(st.world===4)st.m=+(st.m*1.25).toFixed(2);if(st.world===2)st.m=+(st.m*1.1).toFixed(2);if(st.world===3)st.m=+(st.m*1.2).toFixed(2)}
STAGES.forEach((st,i)=>{if(i<14)return;st.m=+(st.m*(i<16?.92:.85)).toFixed(2);for(const w of st.w)if(w.hp==null&&w.ev)w.ev=+(w.ev*1.15).toFixed(1)});
STAGES[7].final='foremanX';STAGES[15].final='chairX';STAGES[23].final='devX';STAGES[31].final='baronX';STAGES[39].final='kingX';STAGES[47].final='fleetX';STAGES[55].final='summitX';STAGES[63].final='emperorX';STAGES[71].final='cruiseX';STAGES[79].final='tycoonX';STAGES[87].final='resortX';STAGES[95].final='landbaronX';STAGES[103].final='resortmagX';STAGES[111].final='lumbertycoonX';STAGES[119].final='skiceoX';STAGES[127].final='villamogulX';STAGES[135].final='geotycoonX';STAGES[143].final='grainbaronX';STAGES[151].final='trawlkingX';STAGES[159].final='chairmanX';
const TYPEMAX={blower:3,host:4,heir:4,caddy:4,tourist:6,slinger:4,hawker:4,camelrider:4,smuggler:4,poacher:4,biker:4,angler:4,sampan:4,longtail:4,selfie:4,droner:4,blaster:4,photog:4,vlogger:4,gunner:4,dronepilot:4,trophy:4,surveyor:4,agent:4,guest:4,vendor:4,camper:4,influencer:4,skiinstr:4,flaregun:4,yachtguest:4,winguard:4,selfiestick:4,helirep:4,sprayer:4,rancher:4,harpooner:4,diver:4,intern:4,exec:4};
const MODS={firesweep:['Fire sweep','Every 30 s a wall of fire sweeps in from the human side. Its path glows for 3 s first. Plants and humans in the path lose 10% of their max HP (never kills a plant). Calling Monsoon during the warning puts it out'],tide:['High tide','Every 30 s the tide rises for 8 s. Your shore and water plants hit 30% harder and you gain 40 water'],tailwind:['Tailwind','A steady tailwind carries your shots further: ranged plants reach 25% farther'],currents:['Currents','Every 20 s a current sweeps through and carries 70 water to you'],litter:['Litter','Thrown junk stays on the lawn and slows plants'],rush:['Rush hour','Humans move 20% faster'],fireworks:['Fireworks','Every 18 s fireworks set some plants burning. Healing plants or Monsoon put the fire out'],drought:['Water rationing','Water fills 25% slower'],surge:['Crowd surge','Every 26 s a crowd of extra humans rushes in. Watch for the warning'],budget:['Budget cap','Plants above a water cost can\'t be sent'],gust:['Spring gusts','A gust blows your small plants back every 16 s'],dryspell:['Dry spell','Monsoon takes twice as long to recharge'],scorch:['Sun scorch','All your plants move and attack 80% slower, but take 20% less damage'],tribe:['Forest allies','Friendly! Every 25-35 s a native tribe helps you at random: poison darts, healing herbs or a water offering'],bog:['Peat water','Your plants move 25% slower in the water, but water refills 50% faster'],deepbog:['Deep peat water','Your plants move 40% slower in the deep water, but water refills 120% faster'],clearcut:['Clear-cut','Every 25 s a marked patch of ground is felled after a 3 s warning. Plants and humans standing in it lose 10% of their max HP'],hunter:['Hunter\'s mark','Ranged humans always shoot the plant with the lowest max HP first, and hit harder: +10% early, up to +20% on the last stages'],sandstorm:['Sandstorm','Every 22 s a sandstorm scours all your plants for 6% of their HP. It never kills, but healers help'],sprinkler:['Sprinklers','Every 20 s the sprinklers soak your plants: 30% slower for 3 s, but +60 water'],blizzard:['Blizzard','Every 22 s a howling blizzard hits for 4 s: all plants lose 6% of their HP (it never kills)'],ashfall:['Ash fall','Every 22 s hot ash rains down for 4 s: all plants lose 6% of their HP (it never kills)'],fog:['Mountain fog','Every 25 s thick fog rolls in for 6 s: plants outside the glow of a light plant see 35% less far'],dark:['Darkness','Humans are hidden in the dark. Your plants only hit humans close to a plant or inside the glow of a light plant such as Moonbell or Glowvine'],mist:['Mountain mist','Every 20 s a cold mist rolls in: plants 30% slower for 3 s, but +60 water']};
const modInfo=m=>{const [k,v]=m.split(':');const d=MODS[k];return{k,v:+v||0,n:d[0]+(v&&k!=='drought'&&k!=='surge'?' '+v:''),d:k==='budget'?`Only plants costing ${v} water or less can be sent`:k==='drought'&&v?`Water fills ${v}% slower`:d[1]}};
const stLabel=i=>`${STAGES[i].world||1}-${i%8+1}`;
let STAGE=STAGES[0];
