/*§§ =========================================================================
   74. Canopy Climb: tables    (src/js/74-canopy-climb.js)
   CCMODS, CCWN, CCBL, CCRN: modifiers, wave tables and blessings of the
   endless mode.
   ========================================================================= §§*/
const CCI=STAGES.length;
const CCMODS=['rush','fireworks','surge','sandstorm','blizzard','ashfall','hunter','clearcut','tribe'];
const CCWN=['','The City','Golden Hill Estate','Sakura Valley','Dustwind Oasis','Emerald Canopy','Blackwater Swamp','Cloud Forest','Limestone Karst','Frostbite Tundra','Primeval Basin','Heart of Borneo','Fire Country','Sunken Coast','Redwood Giants','High Alpine','Mediterranean and Fynbos','Volcanic Island','Prairie and Steppe','Kelp Forest and Open Ocean','Overgrown Megacity'];
const CCBL=[
 {id:'roots',n:'Deep Roots',r:0,t:'All plants get +8% max HP.'},
 {id:'sap',n:'Sap Rising',r:0,t:'All plants get +8% attack.'},
 {id:'rmem',n:'Rain Memory',r:0,t:'Monsoon recharges 10% faster.'},
 {id:'seed',n:'Seedbank',r:0,t:'Start each floor with +100 water.'},
 {id:'quick',n:'Quick Sprout',r:0,t:'Deploy cooldowns are 8% shorter.'},
 {id:'mulch',n:'Mulch',r:0,t:'Healing plants heal 15% more.'},
 {id:'wind',n:'Windfall',r:0,t:'Each human defeated gives +2 water.'},
 {id:'bark',n:'Bark Armour',r:1,t:'Each plant takes 40% less damage from the first hit in any 10 seconds.'},
 {id:'leaves',n:'Fallen Leaves',r:1,t:'When a plant dies, plants within 200 heal 10% of their max HP.'},
 {id:'hseed',n:'Heartwood Seed',r:1,t:'When a plant dies, there is a 15% chance a small sapling grows in its place. It does not count toward the plant limit.'},
 {id:'pollen',n:'Pollinators',r:1,t:'Every 20 seconds, bees sting 3 random humans for 4% of their max HP.'},
 {id:'late',n:'Late Bloomer',r:1,t:'Plants sent after 60 seconds on a floor get +20% attack.'},
 {id:'rarep',n:'Rare Pride',r:1,t:'Rare plants get +20% HP and attack.'},
 {id:'epicp',n:'Epic Pride',r:1,t:'Epic plants get +15% HP and attack, and their healing is 15% stronger.'},
 {id:'mythp',n:'Mythic Pride',r:2,t:'Mythic plants get +10% HP and attack, and their ability timers are 10% shorter.'},
 {id:'mast',n:'Mast Year',r:2,t:'Once per floor, the first plant you send is free.'},
 {id:'ring',n:'Ring Burst',r:2,t:'The first time your base tree drops below 50%, every human takes 10% of its max HP.'},
 {id:'ever',n:'Evergreen',r:2,t:'The base tree regrows 1% of its HP per second while no human is near it.'},
 {id:'second',n:'Second Wind',r:2,t:'Once per floor, the first plant that would die is healed to 50% instead.'},
 {id:'overg',n:'Overgrowth',r:2,t:'Plants next to a healing plant get +10% attack.'}];
const CCRN=['Common','Rare','Epic'],CCRC=['#3f9a3f','#2f6fd0','#8a4fc4'];
const ccBl=id=>CCBL.find(b=>b.id===id);
function ccS(){const c=S.cc||(S.cc={});if(c.best==null){Object.assign(c,{best:0,ck:0,hw:0,runs:0,ms:{},daily:{d:'',best:0,ran:0},run:null,title:0})}return c}
