/*§§ =========================================================================
   46. The Grove: weather and regional visitors    (src/js/46-grove-weather.js)
   WXRAW (visitors that only appear in some weather) plus gWx/gWxDraw
   (rain, thunder, weather schedule and sound).
   ========================================================================= §§*/
/* ---------- rain and thunderstorms ---------- */
/* weather visitors: same fields as VISRAW. They come out in the dark or the wet, and only while it rains or storms. */
const WXRAW={
au:`C|green tree frog|Ranoidea caerulea|frog:tree|#6aaa4a,#d8e8b0|5|c||about 10 cm|Calls from drains and gutters after rain, and its skin has a substance that fights germs.
U|tawny frogmouth|Podargus strigoides|bird:owl|#8a8a80,#4a4a42|14|c|b|35-50 cm|A night bird that freezes against a branch and looks like a broken stump.
R|greater bilby|Macrotis lagotis|quad:jerboa|#a8a0a0,#f0f0f0|14|g||up to 55 cm|A desert marsupial with long ears and a long snout that digs for insects at night.
L|spotted-tailed quoll|Dasyurus maculatus|quad:civet|#8a5a3a,#f0e8d8|22|g||up to 1.3 m with tail|The biggest meat-eating marsupial on the mainland, hunting at night.`,
tr:`C|pacific giant salamander|Dicamptodon tenebrosus|lizard:sal|#5a4a2a,#c8a870|8|g||up to 35 cm|Comes out in the rain and can even bark when it is scared.
U|western screech-owl|Megascops kennicottii|bird:owl|#7a6a5a,#d8c8a8|11|c|b|about 22 cm|A small owl that hunts at night in mossy branches.
R|Olympic marmot|Marmota olympus|quad:squir|#8a6a3a,#c8a870|14|g|f|up to 70 cm|Lives only in the Olympic Mountains and whistles at hikers.
L|mountain beaver|Aplodontia rufa|quad:capy|#6a4a2a,#a88a5a|16|g||about 40 cm|Not a beaver, and it needs to drink a lot. It lives in damp forest and digs burrows.`,
al:`C|snow bunting|Plectrophenax nivalis|bird:s|#f4f4f0,#2a2a2a|8|f|b|about 17 cm|Breeds farther north than any other songbird and feeds on seeds on the snow.
U|Himalayan griffon|Gyps himalayensis|bird:vult|#a8946a,#f0e8d8|34|f|b|wingspan up to 3 m|Soars on the thermals above the high passes and cleans up carcasses.
R|pika|Ochotona princeps|quad:hare|#8a7a6a,#c8b8a0|8|g||about 20 cm|Dries grass on rocks as hay for winter and squeaks loudly.
L|Tibetan wolf|Canis lupus chanco|quad:wolf|#8a8a80,#e8e0d0|34|g||up to 1.6 m with tail|Hunts on the high plateau of Tibet.`,
me:`C|Mediterranean gecko|Hemidactylus turcicus|lizard|#d8c8a8,#a89878|6|c||about 12 cm|Clings to walls at night and chases moths under the street lights.
U|Eurasian scops owl|Otus scops|bird:owl|#8a7a6a,#d8c8a8|11|c|b|about 20 cm|Calls a short 'peeu' every few seconds at night in the olive groves.
R|crested porcupine|Hystrix cristata|quad:pig|#3a3a3a,#f0f0e8|22|g|f|up to 90 cm|Rattles quills as a warning and rubs against them at night.
L|African wild cat|Felis lybica|quad:cat|#c8a870,#6a4a2a|22|g||up to 90 cm with tail|The ancestor of house cats.`,
vo:`C|Hawaiian cave cricket|Caconemobius spp.|bug:hop|#5a4a3a,#a89878|5|g||about 2 cm|Lives on fresh lava, finds food that insects dropped and blown out to sea.
U|Hawaiian petrel|Pterodroma sandwichensis|bird:tern|#2a2a2a,#f8f8f8|14|f|b|about 40 cm|Flies out to sea, and nests in burrows high up the volcano at night.
R|Galapagos land iguana|Conolophus subcristatus|lizard:big|#d8a830,#8a6a2a|18|g|f|up to 1.2 m|Eats prickly pear pads, spines and all, and likes to rest on the warm rock.
L|Galapagos fur seal|Arctocephalus galapagoensis|quad:otter|#4a3a2a,#8a7a6a|22|g||up to 1.5 m|A seal that hunts at night, and shelters in the shade of lava caves at noon.`,
pr:`C|firefly|Photinus pyralis|bug:fly|#2a2a2a,#d8f070|4|f||about 1.5 cm|Flashes on summer evenings over the grass in patterns that identify the species.
U|great horned owl|Bubo virginianus|bird:owl|#8a6a4a,#e8d8b8|20|f|b|about 55 cm|Hunts across the prairie at night and nests in old cottonwoods.
R|plains pocket gopher|Geomys bursarius|quad:shrew|#8a6a4a,#c8a880|8|g||about 20 cm|Digs tunnels and pushes up mounds that let new seeds take root.
L|American badger|Taxidea taxus|quad:wolv|#6a6a6a,#f0f0e8|22|g||up to 90 cm|Digs after prairie dogs and ground squirrels, sometimes working with a coyote.`,
kr:`C|bioluminescent plankton|Noctiluca scintillans|worm:glow|#5ac8e8,#2a5aa8|3|a||about 1 mm|Glows blue when the water is disturbed, so every wave looks lit from within.
U|moon jelly|Aurelia aurita|worm:glow|#d8c8e8,#a898c8|10|a||up to 40 cm|Drifts through the kelp pulsing its bell, with four pale rings in its middle.
R|California moray|Gymnothorax mordax|snake|#6a5a3a,#c8b868|14|w||up to 1.5 m|A moray that hides in cracks by day and hunts at night with its sense of smell.
L|northern elephant seal|Mirounga angustirostris|quad:otter|#8a7a6a,#c8b8a8|48|w||up to 4.2 m|Dives for up to two hours and can hold its breath even longer.`,
cy:`C|tree bumblebee|Bombus hypnorum|bug|#2a2a2a,#c88a3a|5|f||about 1.5 cm|Nests in bird boxes, roofs and chimneys, and visits buddleia flowers.
U|tawny owl|Strix aluco|bird:owl|#8a6a4a,#d8c8a8|16|c|b|about 40 cm|Hoots from park trees at night and hunts mice in the gardens.
R|Eurasian badger|Meles meles|quad:wolv|#6a6a6a,#f0f0f0|20|g||up to 90 cm|Digs setts under parks and railway banks and comes out at night.
L|serotine bat|Eptesicus serotinus|bat|#3a2a1a,#8a6a4a|14|f|f|wingspan up to 38 cm|Feeds on moths around street lights at dusk.`,
mg:`C|mangrove tree-climbing crab|Episesarma spp.|crab|#5a3a5a,#c86a4a|6|c||carapace 4-5 cm|Climbs mangrove trunks after dark and eats fallen leaves, which helps return their nutrients to the forest.
C|crab-eating frog|Fejervarya cancrivora|frog|#6a6a4a,#a89a70|6|g||up to 10 cm|One of very few frogs that can live in salty water, and it calls loudly from flooded ground after heavy rain.
U|gold-ringed cat snake|Boiga dendrophila|snake|#1a1a1a,#f0d020|20|c||up to 2.5 m|A night-hunting tree snake with yellow bands that hunts birds and lizards in the mangroves. It is mildly venomous.
U|black-crowned night heron|Nycticorax nycticorax|wader|#3a4a5a,#d0d4d8,#c83a3a|14|g|b|58-65 cm|Stands still at the water's edge from dusk through the night, waiting to snatch fish and crabs.
R|large flying fox|Pteropus vampyrus|bat|#3a2a1a,#c87a3a|16|f|f|wingspan up to 1.5 m|One of the world's largest bats. It flies out at dusk to feed on fruit and nectar.
L|little file snake|Acrochordus granulatus|snake|#5a5a5a,#d8d0b0|18|w||up to 1 m|A snake that never leaves the water. Its loose, rough skin grips slippery gobies as it hunts among roots at night.`,
sr:`C|tiger leech|Haemadipsa picta|worm|#3a5a2a,#e0a030|4|g||2-4 cm|Waits on wet leaves after rain and finds passing animals by their warmth and breath.
C|green tree snail|Amphidromus spp.|snail|#d8c030,#6a8a3a|5|c||4-6 cm|Comes out in the rain to graze algae and lichen on wet bark.
U|four-lined tree frog|Polypedates leucomystax|frog:tree|#b8925a,#6a4a2a|6|c||5-7 cm|After rain it whips its eggs into a foam nest that hangs over a puddle.
U|long-nosed horned frog|Megophrys nasuta|frog:toad|#8a6a3a,#5a4a2a|8|g||up to 12 cm|Its pointed "horns" and leaf-shaped body make it almost invisible on the forest floor.
R|Wagler's pit viper|Tropidolaemus wagleri|snake|#3a8a3a,#e8d040|16|c||up to 1 m|Sits on the same branch for days and strikes passing prey at night. It is venomous.
L|Horsfield's tarsier|Cephalopachus bancanus|primate:loris|#a8865a,#d8b888|9|c||body 12-15 cm|Each eye is about as big as its brain. It leaps between saplings at night to catch insects.`,
kg:`C|giant African land snail|Lissachatina fulica|snail|#8a5a3a,#d8c0a0|7|g||shell up to 20 cm|An introduced snail that comes out in great numbers after rain to eat garden plants.
C|pheretimoid earthworm|Amynthas spp.|worm|#a85a5a,#d88a7a|4|g||10-20 cm|Rain floods its burrow, so it comes up to the surface. That is why worms cover paths after a downpour.
U|banded bullfrog|Kaloula pulchra|frog:toad|#5a3a2a,#d8a060|7|g||up to 7.5 cm|Calls with a deep, cow-like moo from flooded drains after heavy rain.
U|spotted wood owl|Strix seloputo|bird:owl|#8a6a4a,#f0e8d8|13|f|b|44-48 cm|Hunts rats and large insects at night in parks and old kampung trees.
R|lesser dog-faced fruit bat|Cynopterus brachyotis|bat|#8a5a3a,#c8945a|9|f|f|wingspan about 35 cm|Roosts under palm fronds by day and spreads the seeds of the fruit it eats at night.
L|leopard cat|Prionailurus bengalensis|quad:cat:spot|#c89a5a,#3a2a1a|14|g||body 45-55 cm|A small wild cat that hunts rats along kampung edges and rice fields at night.`,
gc:`C|flying termite|Macrotermes gilvus|bug:fly|#6a4a2a,#d8c8a8|3|a||about 1 cm with wings|Swarms out of the ground at dusk after rain to start new colonies, and birds, geckos and toads gather to eat them.
C|hammerhead flatworm|Bipalium spp.|worm|#c8a050,#2a2a2a|4|g||up to 30 cm|A flatworm with a hammer-shaped head that hunts earthworms on wet nights.
U|Sunda scops owl|Otus lempiji|bird:owl|#8a6a4a,#c8a880|8|f|b|20-23 cm|A small eared owl that calls a soft "wup" from park trees through the night.
U|savanna nightjar|Caprimulgus affinis|bird:swift|#8a7a6a,#c8b8a0|9|f|b|20-26 cm|Calls a sharp "chweep" over the city at night and even nests on flat rooftops.
R|Malayan giant frog|Limnonectes blythii|frog|#7a5a3a,#c8a070|10|g||up to about 25 cm|One of the largest frogs in Southeast Asia, living along forest streams.
L|eastern barn owl|Tyto javanica|bird:owl|#f0e8d8,#d8a860|13|f|b|33-39 cm|Hunts rats over fields and parks on silent wings, guided by its sharp hearing.`,
ps:`C|freshwater crab|Parathelphusa spp.|crab|#5a4a3a,#a8785a|6|g||carapace 3-5 cm|Leaves its burrow to look for food on wet nights.
C|white-lipped frog|Chalcorana labialis|frog|#5a8a3a,#f0f0e0|6|g||5-7 cm|Calls from wet plants along streams and swamp edges at night.
U|giant water bug|Lethocerus indicus|beetle|#6a5a3a,#9a8a6a|7|w||up to 8 cm|One of the largest true bugs. It flies to lights on wet nights and hunts fish and frogs in pools.
U|Oriental bay owl|Phodilus badius|bird:owl|#c8905a,#f0d8b8|10|f|b|23-29 cm|A secretive owl of swamp forests with a heart-shaped face, hunting from low perches at night.
R|flat-headed cat|Prionailurus planiceps|quad:cat|#7a5a3a,#d8c8b0|14|g||body 41-50 cm|An endangered little cat of peat swamps and riversides that catches fish and frogs at night with its partly webbed paws.
L|otter civet|Cynogale bennettii|quad:otter|#3a2a1a,#c8c0a0|16|w||body 57-68 cm|One of Asia's rarest carnivores. It hunts in swamp water with only its whiskered snout above the surface.`,
ea:`C|Japanese common toad|Bufo japonicus|frog:toad|#8a5a3a,#c89a6a|8|g||up to 17 cm|Gathers at ponds after spring rains to breed.
C|maimai snail|Euhadra spp.|snail|#8a6a3a,#e0c890|5|c||3-4 cm|In June's rainy season these snails crawl over hydrangea leaves, a classic early-summer sight in Japan.
U|Japanese fire-bellied newt|Cynops pyrrhogaster|lizard:sal|#3a2a2a,#e05a2a|6|w||8-14 cm|Its bright red belly warns that its skin is toxic.
U|Japanese pipistrelle|Pipistrellus abramus|bat|#6a5a4a,#9a8a7a|6|f||wingspan about 20 cm|Japan's most common bat, hunting insects over towns and rivers at dusk.
R|Ural owl|Strix uralensis|bird:owl|#c8c0b0,#6a5a4a|14|f|b|50-62 cm|A large, round-headed owl of Japanese forests and shrine groves that hunts at night.
L|Japanese dormouse|Glirulus japonicus|quad:squir|#a8865a,#1a1a1a|5|c||body 6-8 cm|A tiny tree-dweller that comes out at night, with a dark stripe down its back. Japan protects it as a natural monument.`,
in:`C|red velvet mite|Trombidium spp.|spider|#d82a2a,#a81a1a|3|g||up to 1 cm|Called rain bugs in India, they appear on the ground in their thousands after the first monsoon rains.
C|skipper frog|Euphlyctis cyanophlyctis|frog|#6a7a4a,#c8c8a0|5|w||up to 5 cm|Skips across the surface of monsoon pools when startled.
U|Indian flying fox|Pteropus medius|bat|#3a2a1a,#c8904a|15|f|f|wingspan up to 1.5 m|Big colonies leave their roost trees at dusk to feed on fruit and nectar.
U|spotted owlet|Athene brama|bird:owl|#8a6a4a,#f0e8d8|7|f|b|19-21 cm|A small owl common in villages and towns, often seen in pairs at dusk.
R|Indian purple frog|Nasikabatrachus sahyadrensis|frog:toad|#5a3a6a,#8a6a9a|8|g||7-9 cm|Lives underground almost all year and comes up for only a few weeks of monsoon rain to breed.
L|rusty-spotted cat|Prionailurus rubiginosus|quad:cat:spot|#b8906a,#7a4a3a|10|g||body 35-48 cm|One of the smallest wild cats in the world, hunting rodents and frogs at night.`,
nt:`C|cane toad|Rhinella marina|frog:toad|#8a6a3a,#c8a070|9|g||up to 24 cm|Native to Central and South America, it gathers at puddles after rain.
C|glass frog|Hyalinobatrachium spp.|frog:tree|#a8e080,#d0f0c0|4|c||2-3 cm|Its belly skin is see-through, showing its heart. Males guard their eggs on leaves over streams.
U|red-eyed tree frog|Agalychnis callidryas|frog:tree|#4ac83a,#e0402a|6|c||5-7 cm|Sleeps by day with its colours tucked away and flashes its red eyes when disturbed at night.
U|common vampire bat|Desmodus rotundus|bat|#6a4a3a,#a8887a|6|f||wingspan about 35 cm|Feeds only on blood at night, and shares meals with roost-mates that went hungry.
R|kinkajou|Potos flavus|quad:civet|#c8904a,#e0b070|12|c|f|body 40-60 cm|A night-active relative of raccoons that eats fruit and licks nectar with a long tongue.
L|ocelot|Leopardus pardalis|quad:cat:spot|#d8a85a,#2a1a0a|18|g||body 55-100 cm|A spotted cat that hunts on the rainforest floor at night.`,
ds:`C|Couch's spadefoot|Scaphiopus couchii|frog:toad|#c8b050,#4a4a2a|6|g||5.5-9 cm|Waits underground for months, then comes up with the first big summer rain and breeds in pools that last only days.
C|desert millipede|Orthoporus ornatus|seg:mill|#5a3a2a,#c8a070|6|g||up to 15 cm|Comes out in great numbers after summer rains in the Sonoran Desert.
U|Sonoran Desert toad|Incilius alvarius|frog:toad|#5a6a3a,#c8c090|9|g||up to 19 cm|Comes out with the summer monsoon rains to feed and breed.
U|pallid bat|Antrozous pallidus|bat|#d8c090,#a88a6a|7|f||wingspan about 38 cm|Catches scorpions and crickets on the ground at night and seems unharmed by scorpion stings.
R|elf owl|Micrathene whitneyi|bird:owl|#9a8a7a,#d8c8b0|6|f|b|12-14 cm|The world's lightest owl, nesting in old woodpecker holes in saguaro cacti.
L|sand cat|Felis margarita|quad:cat|#d8c08a,#8a6a4a|12|g||body 39-52 cm|A small cat with furry paws for hot sand, hunting rodents and snakes at night.`,
cf:`C|Kinabalu giant earthworm|Pheretima darnleiensis|worm|#4a6a8a,#8aa8c8|8|g||up to 70 cm|A huge blue-tinged earthworm of Mount Kinabalu that comes up after heavy rain.
C|Vietnamese mossy frog|Theloderma corticale|frog|#3a6a3a,#8a5a3a|6|c||7-9 cm|Its bumpy green and brown skin looks just like moss on a wet rock.
U|cave nectar bat|Eonycteris spelaea|bat|#6a5a4a,#a8988a|8|f|f|wingspan about 35 cm|Roosts in caves by day and flies far at night to pollinate durian and petai flowers.
U|mountain scops owl|Otus spilocephalus|bird:owl|#b8885a,#e8d0a8|8|f|b|17-21 cm|A tiny owl of mountain forests, far more often heard than seen.
R|moonrat|Echinosorex gymnura|quad:shrew|#e8e8e0,#3a3a3a|12|g||body 26-46 cm|A large relative of hedgehogs with a strong, oniony smell. It hunts worms and crabs in damp forest at night.
L|Hose's civet|Diplogale hosei|quad:civet|#3a2a1a,#a8907a|14|g||body 47-54 cm|One of the least-known carnivores, a Bornean mountain civet seen only a handful of times, always at night.`,
tn:`C|Arctic woolly bear|Gynaephora groenlandica|worm|#6a4a2a,#c89a5a|4|g||up to 4 cm|A caterpillar that freezes solid each winter and may take 7 years or more to become a moth.
C|wood frog|Lithobates sylvaticus|frog|#a8784a,#3a2a1a|5|g||5-7 cm|Freezes solid in winter, then thaws to breed in meltwater pools in spring.
U|short-eared owl|Asio flammeus|bird:owl|#c8a06a,#f0e0c0|12|f|b|34-42 cm|Hunts lemmings over open tundra at dusk on long, floppy wings.
U|red-necked phalarope|Phalaropus lobatus|wader|#6a6a7a,#c84a2a,#f0f0f0|8|w|b|18-19 cm|Spins in circles on tundra pools to stir up food. Females are the brighter ones, and males raise the chicks.
R|stoat|Mustela erminea|quad:otter|#f0f0f0,#1a1a1a|9|g||body 17-33 cm|Turns white in winter except for its black tail tip, and hunts lemmings in their tunnels.
L|Eurasian lynx|Lynx lynx|quad:cat|#b89a7a,#5a4a3a|18|g||body 80-130 cm|A tufted-eared hunter with huge, snowshoe-like paws that is most active at dusk and night.`,
an:`C|Amphibamus|Amphibamus grandiceps|lizard:sal|#6a6a4a,#a8a070|5|w||about 12 cm|A small Carboniferous amphibian close to the ancestry of modern frogs and salamanders.
C|Euproops|Euproops danae|crab:hshoe|#6a5a3a,#8a7a5a|4|w||up to 3 cm|A tiny horseshoe crab of coal-swamp pools, more than 300 million years old.
U|Diplocaulus|Diplocaulus magnicornis|lizard:sal|#6a6a4a,#a8a070|14|w||up to 1 m|A Permian amphibian with a boomerang-shaped head.
U|Eryops|Eryops megacephalus|croc:slim|#5a5a3a,#8a8a5a|22|w||up to 2 m|A heavy Permian amphibian that hunted fish in swamps and rivers.
R|Jaekelopterus|Jaekelopterus rhenaniae|scorp|#6a4a3a,#a8785a|26|w||up to 2.5 m|A sea scorpion from about 390 million years ago, one of the largest arthropods that ever lived.
L|Dunkleosteus|Dunkleosteus terrelli|fish|#5a5a5a,#a8a8a0|40|w||up to about 4 m|A huge armoured fish of Devonian seas whose jaws were edged with self-sharpening bony blades.`,
bo:`C|green paddy frog|Hylarana erythraea|frog|#4a9a3a,#d8e8a0|5|g||about 5 cm|Comes out after rain and calls from puddles and flooded ditches.
C|tailless whip scorpion|order Amblypygi|spider|#4a3a2a,#8a6a4a|5|g||body about 4 cm|Neither a scorpion nor a spider. Its front legs are long, whip-thin feelers that find prey in the dark.
U|paradise tree snake|Chrysopelea paradisi|snake|#2a6a3a,#e8d040|18|c||up to 1.2 m|It flattens its body and glides from tree to tree.
U|spiny hill turtle|Heosemys spinosa|turtle|#6a4a2a,#c8a060|12|g||shell up to 22 cm|The edge of a young turtle's shell is ringed with spikes that wear down as it grows.
R|Bornean rainbow toad|Ansonia latidisca|frog:toad|#3a2a1e,#e8d040|6|g||about 4-5 cm|Not seen for 87 years until it was found again in Sarawak in 2011.
L|Sumatran rhinoceros|Dicerorhinus sumatrensis|quad:rhino|#6a4030,#8a6a54|52|g||up to 2.5 m long|The smallest and hairiest living rhino. It wallows in mud on hot days, and the Bornean ones are nearly gone.`};
if(G21ON)WXRAW.kt=`C|common rock-rat|Zyzomys argurus|quad:jerboa|#8a6a4a,#e8d8c0|8|g|f|about 15 cm|Shelters among rocks and eats fruit and seeds, among them Kakadu plum, once the rain has passed.
U|Leschenault's rousette|Rousettus leschenaultii|bat:scal|#6a5a4a,#b8a888|14|f|f|wingspan about 55 cm|Flies out in the dark to eat unripe fruit, including beach almond.
R|Indian flying fox|Pteropus giganteus|bat:scal|#2a2020,#c88a3a|30|f|f|wingspan up to 1.5 m|Eats unripe beach almond fruit and roosts in big noisy colonies in tall trees.`;
const VWX={};
for(const g of GROUPS){VWX[g.id]=[];WXRAW[g.id].trim().split('\n').forEach((ln,i)=>{const [t,n,sci,art,cols,sz,mv,fl,real,note]=ln.split('|');const [a,...op]=art.split(':');
 const v={id:g.id+'w'+i,g:g.id,t,n,sci,a,op,c:cols.split(','),sz:+sz,mv,bird:fl.includes('b'),fruit:fl.includes('f'),real,note,wx:1};VIS[v.id]=v;VWX[g.id].push(v)})}
/* weather for each 6-hour window: fixed per window and per save, so reloading never changes it */
const GWXP={rain:.22,storm:.08},GWXN={clear:'Clear',rain:'Rain',storm:'Thunderstorm'};
function gWx(w){const g=gst();if(g.seed==null){g.seed=Math.floor(Math.random()*1e9);save()}let h=(w*2654435761+g.seed)>>>0;h^=h>>>15;h=Math.imul(h,2246822507)>>>0;h^=h>>>13;h=Math.imul(h,3266489909)>>>0;h^=h>>>16;const r=(h>>>0)/4294967296;return r<GWXP.storm?'storm':r<GWXP.storm+GWXP.rain?'rain':'clear'}
const GWXS={rain:.5,storm:.8};/* share of each slot that goes to a weather visitor */
/* weather on screen: a darker sky, falling rain, and lightning in a storm */
function gWxApply(){const wx=gWx(GW6());G.wx=wx;const el=$('#gWx');if(el){el.textContent=wx==='clear'?'':GWXN[wx];el.style.display=wx==='clear'?'none':''}if(G.on)gMusic();gWxSnd(G.on&&wx!=='clear')}
function gWxDraw(c){const wx=G.wx;if(!wx||wx==='clear')return;const {cw,ch,t}=G,st=wx==='storm';
 c.fillStyle=st?'rgba(30,38,58,.32)':'rgba(50,62,82,.2)';c.fillRect(0,0,cw,ch);
 const n=Math.round((st?170:100)*Math.min(1.6,cw*ch/(390*600))),sp=st?900:650,dx=st?-.28:-.14;c.strokeStyle=st?'rgba(220,230,245,.42)':'rgba(220,230,245,.36)';c.lineWidth=1.1;c.beginPath();
 for(let i=0;i<n;i++){const a=(i*0.618034)%1,b=(i*0.7548777)%1,L=10+b*10,y=((b*ch*1.3+t*sp*(.8+a*.4))%(ch+40))-20,x=((a*(cw+80)+y*-dx)%(cw+80))-40;c.moveTo(x,y);c.lineTo(x+dx*L,y+L)}c.stroke();
 if(st){if(G.flT==null)G.flT=4+Math.random()*8;G.flT-=1/30;if(G.flT<=0){G.fl=1;G.flT=7+Math.random()*12;setTimeout(gThunder,400+Math.random()*1200)}
  if(G.fl>0){c.fillStyle=`rgba(240,244,255,${(.55*G.fl).toFixed(3)})`;c.fillRect(0,0,cw,ch);G.fl-=.09}}}
/* rain sound: soft filtered noise on a loop; thunder is a low rumble */
let GWA=null;
function gWxSnd(on){try{if(on&&MUS.cur&&MUS.cur()==='g_rain'&&G.wx!=='storm')on=false;if(on&&S.snd&&!document.hidden){AC=AC||new(window.AudioContext||window.webkitAudioContext)();const v=(S.vSfx==null?.7:S.vSfx)*(G.wx==='storm'?.16:.11);
  if(GWA){GWA.g.gain.setTargetAtTime(v,AC.currentTime,.4);return}const len=AC.sampleRate*2,b=AC.createBuffer(1,len,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
  const s=AC.createBufferSource(),f=AC.createBiquadFilter(),f2=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;s.loop=true;f.type='lowpass';f.frequency.value=2200;f2.type='highpass';f2.frequency.value=180;g.gain.value=0;g.gain.setTargetAtTime(v,AC.currentTime,.6);
  s.connect(f);f.connect(f2);f2.connect(g);g.connect(AC.destination);s.start();GWA={s,g}}
 else if(GWA){const a=GWA;GWA=null;a.g.gain.setTargetAtTime(0,AC.currentTime,.25);setTimeout(()=>{try{a.s.stop();a.g.disconnect()}catch(e){}},1500)}}catch(e){GWA=null}}
function gThunder(){if(!G.on||!S.snd||!AC||G.wx!=='storm')return;try{const v=(S.vSfx==null?.7:S.vSfx)*.5,t=AC.currentTime,len=AC.sampleRate*3,b=AC.createBuffer(1,len,AC.sampleRate),d=b.getChannelData(0);let y=0;for(let i=0;i<len;i++){y+=.02*((Math.random()*2-1)-y);d[i]=y*8}
 const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=260;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.08);g.gain.exponentialRampToValueAtTime(.001,t+2.8);s.connect(f);f.connect(g);g.connect(AC.destination);s.start(t);s.stop(t+3)}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(G.on)gWxSnd(!document.hidden&&G.wx&&G.wx!=='clear')});

