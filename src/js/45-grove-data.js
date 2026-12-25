/*§§ =========================================================================
   45. The Grove: groups and visitor data    (src/js/45-grove-data.js)
   GROUPS (the 12 plant groups and their real-world habitats), VISRAW/VIS
   (visitor animals per group and tier), PINFO (real-world notes per
   plant) and the list of secrets that live in the Grove.
   ========================================================================= §§*/
/* ---------- the Grove: data ---------- */
/*§ GROUPS: the Grove's plant groups (habitats). Each lists its plant keys (ks) and its visitors; a group is 'full' when enough unique plants are planted. */
const GROUPS=[
 {id:'mg',n:'Mangrove and coast',col:'#2f8f9a',amb:'ripple',ks:['mangrove','bakau','nipa','seapoison','ketapang','coconut','noni','screwpine','eelgrass','glasswort','sealavender','beachglory','mangfern','seaoats','avicennia','sonneratia','sheoak','neptune']},
 {id:'sr',n:'SEA rainforest',col:'#2e7a32',amb:'leaf',ks:['tualang','shorea','camphor','durian','rafflesia','rattan','nestfern','torch','banana','bamboo']},
 {id:'kg',n:'Kampung garden',col:'#d9a21f',amb:'pollen',ks:['pandan','kaduk','kesum','lemon','turmeric','bluepea','makrut','pegaga','rambutan','mangosteen','cempedak','kangkong','basil','saba','mimosa']},
 {id:'gc',n:'Garden City',col:'#c8559a',amb:'petal',ks:['angsana','bungor','banyanfig','fig','lovi','ixora','melastoma','tembusu','bougain']},
 {id:'ps',n:'Peat swamp and pitchers',col:'#7a3a8a',amb:'bubble',ks:['ramin','sago','simpoh','pitcher','rafflesiana','rajah','ampullaria','gracilis','mirabilis','bicalcarata','sundew','pulai','jelutong','mire','rimba']},
 {id:'ea',n:'East Asian temperate',col:'#e0708a',amb:'firefly',ks:['sakura','wisteria','ajisai','ginkgo','tea','peony','mum','shiso','wasabi','ginseng','moss','azalea','momiji','pine','tsubaki','catsugi']},
 {id:'in',n:'Indian subcontinent',col:'#e8742a',amb:'dust',ks:['deodar','neem','tulsi','moringa','lotus']},
 {id:'nt',n:'Neotropics',col:'#1fa07a',amb:'pollen',ks:['heliconia','bromeliad','cecropia','passionflower','orchid','kapok','rubber','victoria','brazilnut','socratea']},
 {id:'ds',n:'Desert',col:'#d0a050',amb:'shimmer',ks:['lithops','aloe','tumbleweed','agave','pricklypear','welwitschia','acacia','datepalm','boswellia','baobab','oasis']},
 {id:'cf',n:'Cloud forest and caves',col:'#5a7ac0',amb:'mist',ks:['moonbell','begonia','hoya','glowvine','treefern','rhodo','usnea','gingerm','balsam','mossoak','cloudpitcher','betung','maidenhair','elephant','caveviolet','karstfig','cycad','slipper','cloudweaver','livingmtn']},
 {id:'tn',n:'Tundra',col:'#7aaad0',amb:'snow',ks:['cloudberry','dwarfbirch','reindeer','cottongrass','arcticpoppy','larch','arcwillow','rowan','stonepine','campion']},
 {id:'bo',n:'Borneo rainforest',col:'#1f6a3a',amb:'mist',ks:['antplant','batflower','diamondpalm','tongkat','fishtail','staghorn','belian','keruing','gaharu','meranti']},
 {id:'an',n:'Ancient',col:'#8a6a3a',amb:'spore',ks:['zamia','clubmoss','liverwort','seedfern','horsetail','treefern','ginkgo','cycad','wollemi','monkeypuzzle','dawnredwood','lepido']},
 {id:'au',n:'Australian bush',col:'#c8663a',amb:'leaf',ks:['kangaroopaw','flannel','desertpea','spinifex','bottlebrush','emubush','wattle','mallee','flametree','banksia','windmill']},
 {id:'tr',n:'Temperate rainforest',col:'#2f6a4a',amb:'mist',ks:['swordfern','redsorrel','trillium','salal','huckleberry','skunkcabbage','douglasfir','hemlock','bigleafmaple','sequoia','hollowredwood']},
 {id:'al',n:'High alpine',col:'#8aa8c8',amb:'snow',ks:['edelweiss','gentian','saxifrage','snowlotus','vegsheep','primula','himjuniper','himbirch','polylepis','bristlecone']},
 {id:'me',n:'Mediterranean and fynbos',col:'#9a7ab8',amb:'pollen',ks:['lavender','rosemary','cistus','restio','pelargonium','erica','corkoak','carob','aleppo','olive']},
 {id:'vo',n:'Volcanic islands',col:'#c8503a',amb:'shimmer',ks:['naupaka','hibiscus','lavacactus','hapuu','silversword','lichencrust','scalesia','koa','sandalwood','opuntia']},
 {id:'pr',n:'Prairie',col:'#c8a830',amb:'dust',ks:['coneflower','blackeyed','compass','prairiesmoke','milkweed','switchgrass','cottonwood','bluestem','osage','buroak']},
 {id:'kr',n:'Kelp forest and reef',col:'#2a8aa8',amb:'bubble',ks:['sealettuce','sargassum','coralline','dulse','seagrapes','seapalm','bullkelp','rockweed','elkhorn','giantkelp']},
 {id:'cy',n:'Rewilded city',col:'#7a8a7a',amb:'petal',ks:['dandelion','plantain','buddleia','creeper','pavemoss','bostonivy','treeheaven','londonplane','ivylamp','kudzu']}];
if(G21ON)GROUPS.push({id:'kt',n:'Ketapang forest',col:'#b03a2a',amb:'leaf',ks:['ketapang','kakadu','mantaly','haritaki','bahera','sericea','idigbo','crocodile','bullet','limba','arjuna']});
/* visitors: tier|name|scientific name|art|colours|size in Grove units|move (g ground, c climber, f flier, a drifter, w water)|b bird, f fruit eater|real size|note */
const VISRAW={
au:`C|bull ant|Myrmecia spp.|bug|#3a1a10,#c8402a|5|g||up to 4 cm|Has good eyesight and a painful sting, and follows its prey for a long way across open ground.
C|spinifex hopping mouse|Notomys alexis|quad:jerboa|#c89868,#f0e0c0|6|g||body about 10 cm|Hops on its hind legs and survives without drinking, getting all its water from seeds.
C|bearded dragon|Pogona vitticeps|lizard:crest|#b89868,#e8c870|8|g||up to 50 cm|Puffs out its spiny throat and waves an arm to signal to others.
C|jewel beetle|Buprestidae|beetle:jewel|#2a9a6a,#e8c030|5|f||1-3 cm|Some jewel beetles sense forest fires from far away and fly toward burnt trees to lay eggs.
U|laughing kookaburra|Dacelo novaeguineae|bird:k|#8a6a4a,#f0e8d0,#2a6aa8|10|f|b|40-45 cm|The largest kingfisher in the world. Its loud call carries across the bush at dawn and dusk.
U|rainbow lorikeet|Trichoglossus moluccanus|bird:p|#2a9a4a,#d83a2a,#2a5ac8|9|f|bf|25-30 cm|Licks nectar from flowers like bottlebrush and banksia with a brush-tipped tongue.
U|short-beaked echidna|Tachyglossus aculeatus|quad:pango|#5a4030,#c8b898|12|g||35-45 cm|A spiny egg-laying mammal that digs out ants and termites with a long sticky tongue.
U|sugar glider|Petaurus breviceps|primate:colugo|#9a9aa0,#f0f0e8|8|c||body about 17 cm|Glides over 40 m on a fold of skin between its wrists and ankles and feeds on wattle sap.
R|red kangaroo|Osphranter rufus|quad:jerboa|#c8683a,#f0d8b8|30|g||up to 1.6 m tall|The largest marsupial. It can bound 8 m in one jump and hops at 60 km per hour.
R|koala|Phascolarctos cinereus|primate:sloth|#8a8a90,#e8e4dc|16|c|f|60-85 cm|Sleeps up to 20 hours a day in eucalypts, chewing leaves that are poisonous to most animals.
R|wedge-tailed eagle|Aquila audax|bird:h|#3a2a20,#7a5a3a|28|f|b|wingspan up to 2.3 m|Australia's largest bird of prey. It builds a huge stick nest high in an old tree and reuses it for years.
R|thorny devil|Moloch horridus|lizard:spike|#c89a58,#7a4a2a|7|g||up to 20 cm|Drinks by letting dew and rain travel along grooves in its skin to its mouth.
L|emu|Dromaius novaehollandiae|gbird:fowl|#6a5a4a,#4a3a2a|44|g|b|up to 1.9 m tall|The second tallest bird in the world. The male sits on the eggs and raises the chicks alone.
L|dingo|Canis familiaris|quad:wolf|#c8883a,#f0e0c0|34|g||up to 1.3 m with tail|Australia's wild dog. It has lived on the continent for thousands of years and howls instead of barking.`,
tr:`C|banana slug|Ariolimax columbianus|snail|#e8d040,#6a5a2a|6|g||up to 25 cm|One of the biggest slugs in the world. It spreads redwood seeds and eats fallen leaves and mushrooms.
C|Pacific tree frog|Pseudacris regilla|frog:tree|#4a8a3a,#2a2a1a|5|c||2-5 cm|Its call is the classic 'ribbit' heard in films. It lives from sea level up to the snow line.
C|rough-skinned newt|Taricha granulosa|lizard:sal|#7a5a2a,#e8902a|6|g||up to 20 cm|Its skin carries a strong poison, and it turns bright orange underneath as a warning.
C|ground beetle|Scaphinotus angusticollis|beetle:horn|#2a2a3a,#6a4a8a|5|g||about 2 cm|Hunts snails and slugs on the forest floor at night.
U|Steller's jay|Cyanocitta stelleri|bird:s|#2a4a8a,#1a1a2a|10|f|b|about 30 cm|A crested blue jay that can copy the calls of hawks, and buries seeds that grow into new trees.
U|black-tailed deer|Odocoileus hemionus columbianus|quad:deer|#8a6a4a,#e8d8c0|24|g|f|up to 1.7 m long|Browses ferns, salal and huckleberry along the forest edge.
U|northern spotted owl|Strix occidentalis caurina|bird:owl|#6a4a30,#e8d8c0|16|f|b|about 45 cm|Needs old-growth forest. Its loss of habitat started a famous fight over logging.
U|marbled murrelet|Brachyramphus marmoratus|bird:tern|#3a3a3a,#d8d0c0|10|f|b|about 25 cm|A seabird that nests high on the mossy limbs of old redwoods, up to 80 km inland.
R|Roosevelt elk|Cervus canadensis roosevelti|quad:deer|#6a4a30,#d8c0a0|40|g|f|up to 2.9 m long|The largest elk. Bulls bugle through the fog in autumn.
R|American black bear|Ursus americanus|quad:bear|#1a1a1a,#8a6a4a|34|g|f|up to 1.9 m|Strips bark to eat the sweet inner layer, and fishes for salmon in the creeks.
R|bald eagle|Haliaeetus leucocephalus|bird:h|#3a2a1a,#f8f8f0|26|f|b|wingspan up to 2.3 m|Nests in giant trees near water and fishes for salmon.
R|Pacific salmon|Oncorhynchus tshawytscha|fish|#8a8a8a,#c83a3a|12|w||up to 1.5 m|Swims up the home stream to spawn and dies. Its body feeds the forest, and its nutrients end up inside tree rings.
L|cougar|Puma concolor|quad:cat|#c8a070,#e8d8c0|42|g||up to 2.4 m with tail|A silent ambush hunter that follows deer through the dark understory.
L|gray wolf|Canis lupus|quad:wolf|#7a7a7a,#d8d0c0|36|g||up to 1.6 m with tail|Wolves returning to a valley can change where deer feed and where trees regrow.`,
al:`C|Himalayan jumping spider|Euophrys omnisuperstes|spider|#2a2a2a,#8a8a8a|4|g||about 5 mm|Lives above 6,700 m on Everest, higher than any other animal that stays year-round. It eats insects blown up by the wind.
C|snow flea|Hypogastrura nivicola|bug:hop|#2a2a3a,#6a6a8a|3|g||about 2 mm|A springtail that flings itself with a tail-like spring, and hops over snow on warm winter days.
C|alpine bumblebee|Bombus alpinus|bug|#2a2a2a,#e8c030|5|f||about 2 cm|Shivers its flight muscles to warm up and can fly at freezing temperatures.
C|apollo butterfly|Parnassius apollo|bfly:clear|#f4f0e8,#d83a2a|10|a||wingspan up to 8 cm|A pale mountain butterfly with red eye spots, whose caterpillars eat stonecrop.
U|alpine marmot|Marmota marmota|quad:squir|#8a7a5a,#c8b890|14|g|f|up to 60 cm|Whistles a warning to the colony, then sleeps through winter in a burrow for up to six months.
U|alpine chough|Pyrrhocorax graculus|bird:n|#1a1a1a,#e8c030|10|f|b|about 38 cm|Flies higher than most birds. It was seen near the top of Everest at 8,200 m.
U|Himalayan monal|Lophophorus impejanus|gbird:pheas|#2a8a6a,#e8802a,#2a4aa8|16|g|b|about 70 cm|The male glitters in metallic blue, green and copper. It digs for roots with its curved beak.
U|alpine ibex|Capra ibex|quad:serow|#8a7a6a,#c8b898|26|g||up to 1.7 m|Climbs sheer dam walls and cliffs to lick minerals from the rock.
R|vicuña|Vicugna vicugna|quad:camel|#c89a5a,#f0e0c0|28|g||up to 1.9 m|The smallest camel relative, with the finest wool. It lives above 3,500 m in the Andes.
R|snow leopard|Panthera uncia|quad:cat:spot|#c8c8c8,#3a3a3a|40|g||up to 2.3 m with tail|Its long thick tail wraps round its face like a scarf to keep it warm in the snow.
R|Himalayan tahr|Hemitragus jemlahicus|quad:musk|#8a5a3a,#c8a070|28|g||up to 1.4 m|A shaggy wild goat that climbs steep slopes and grazes on rhododendron and juniper.
R|mountain viscacha|Lagidium viscacia|quad:hare|#8a8a8a,#c8c0b0|14|g||up to 45 cm|A rabbit-like rodent that sunbathes on boulders and calls out when an eagle appears.
L|Andean condor|Vultur gryphus|bird:vult|#1a1a1a,#f8f8f0|44|f|b|wingspan up to 3.3 m|One of the heaviest flying birds. It can soar for hours without flapping, using mountain air.
L|bar-headed goose|Anser indicus|gbird:duck|#b8b8b8,#2a2a2a,#e8a030|20|f|b|up to 80 cm|Migrates over the Himalayas, flying above 7,000 m.`,
me:`C|Mediterranean cicada|Lyristes plebejus|bug:cicada|#3a4a2a,#c8d0a0|6|c||about 5 cm|The males sing in the heat of summer, a loud rattle that makes the afternoon feel hotter.
C|praying mantis|Mantis religiosa|stick|#6a9a3a,#c8d880|9|c||up to 7.5 cm|Waits motionless, then snatches insects with spiny forelegs. Its head can turn almost all the way round.
C|western green lizard|Lacerta bilineata|lizard|#4a9a3a,#c8e060|8|g||up to 40 cm|Basks on stone walls, and the male's throat turns bright blue in spring.
C|Cape honey bee|Apis mellifera capensis|bug|#2a2a2a,#e8b830|5|f||about 1.2 cm|Workers can lay eggs that grow into new workers, which no other honey bee subspecies does.
U|hoopoe|Upupa epops|bird:s|#e8a070,#2a2a2a,#f0f0f0|10|g|b|25-32 cm|A crowned bird that probes soft soil for grubs. It folds its crest down when it lands.
U|Cape sugarbird|Promerops cafer|bird:hum|#8a7a5a,#e8a030|11|f|b|up to 44 cm with tail|Lives only in fynbos, and feeds on protea nectar and pollinates the flowers.
U|Egyptian mongoose|Herpestes ichneumon|quad:civet|#8a7a6a,#c8b8a0|16|g||up to 1 m with tail|Hunts rabbits, snakes and eggs in scrub, and sometimes stands on its hind legs to look around.
U|common chameleon|Chamaeleo chamaeleon|lizard|#7aa83a,#e8d040|9|c||about 30 cm|Rolls each eye on its own and shoots out its tongue faster than an eye blink.
R|Barbary macaque|Macaca sylvanus|primate|#8a6a4a,#c8a880|18|c|f|up to 75 cm|The only monkey in Europe, found on the Rock of Gibraltar. Males carry and care for the babies.
R|Iberian lynx|Lynx pardinus|quad:cat|#c8a060,#3a2a1a|28|g||up to 1.1 m|Once the most endangered cat. It lives on rabbits, and its numbers are slowly rising.
R|Cape leopard tortoise|Stigmochelys pardalis|turtle|#d8c068,#4a3a1a|14|g||up to 70 cm|A big tortoise with a patterned shell that grazes on succulents and thistles.
R|Cape grysbok|Raphicerus melanotis|quad:deer|#a8683a,#e8d8c0|14|g|f|about 60 cm|A small shy antelope that lives only in the fynbos of the Cape.
L|Spanish imperial eagle|Aquila adalberti|bird:h|#3a2a1a,#f8f4f0|30|f|b|wingspan up to 2.1 m|One of the rarest eagles, with white shoulder patches. It nests in old cork oaks and pines.
L|northern bald ibis|Geronticus eremita|wader:stork|#1a2a2a,#c83a3a|20|f|b|about 75 cm|A rare bird with a bald red head. It breeds on sea cliffs and was nearly lost.`,
vo:`C|Hawaiian happy-face spider|Theridion grallator|spider|#e8d040,#d83a2a|3|c||about 5 mm|Its yellow back has a pattern that looks like a smiling face. It guards its young in a leaf.
C|Sally Lightfoot crab|Grapsus grapsus|crab:big|#d8402a,#e8a030|7|g||about 8 cm|Scrambles on black lava rocks so fast that it is hard to catch.
C|lava lizard|Microlophus albemarlensis|lizard|#8a6a4a,#c8a870|6|g||about 25 cm|The Galapagos lizard that does push-ups on dark rocks to claim its patch.
C|Hawaiian picture-wing fly|Drosophila spp.|bug:fly|#2a2a2a,#e8d8a0|4|f||about 1 cm|Hundreds of species, each living on different Hawaiian islands and plants. Males strut and wave patterned wings.
U|small ground finch|Geospiza fuliginosa|bird:s|#2a2a2a,#6a5a3a|7|g|b|about 11 cm|One of Darwin's finches. Each species' beak fits what it eats.
U|marine iguana|Amblyrhynchus cristatus|lizard:big|#2a2a2a,#8a8a8a|18|g||up to 1.3 m|The only lizard that feeds in the sea. It sneezes out the extra salt.
U|nene|Branta sandvicensis|gbird:duck|#6a5a4a,#f0e8d0,#2a2a2a|14|g|b|about 65 cm|The Hawaiian goose lives on lava and has feet with little webbing. It was brought back from a few dozen birds.
U|Galapagos mockingbird|Mimus parvulus|bird:mot|#8a7a6a,#f0e8d8|9|g|b|about 25 cm|Darwin noticed that mockingbirds differed between islands, and it helped him think about evolution.
R|Galapagos penguin|Spheniscus mendiculus|bird:tern|#1a1a1a,#f8f8f8|14|g|b|about 50 cm|The only penguin that lives on the Equator. It cools off in the shade of lava rocks.
R|Hawaiian monk seal|Neomonachus schauinslandi|quad:otter|#8a8a8a,#c8c8c0|28|g||up to 2.4 m|One of the rarest seals. It rests on black sand beaches.
R|brown noddy|Anous stolidus|bird:tern|#4a3a2a,#f8f4e8|10|f|b|about 40 cm|A seabird that nests on lava ledges and rests on floating objects far out at sea.
R|Hawaiian hawk|Buteo solitarius|bird:h|#5a4a3a,#e8d8c0|18|f|b|about 45 cm|The only hawk in Hawaii. It is known as the io and hunts rats and insects.
L|Galapagos giant tortoise|Chelonoidis niger|turtle:star|#6a5a3a,#a89870|40|g|f|up to 1.8 m|Lives for well over 100 years, and its shell shape differs between islands.
L|magnificent frigatebird|Fregata magnificens|bird:h|#1a1a1a,#d83a2a|26|f|b|wingspan up to 2.4 m|The male puffs up a huge red throat pouch like a balloon to attract a mate.`,
pr:`C|differential grasshopper|Melanoplus differentialis|bug:hop|#6a5a2a,#c8b04a|5|g||about 4 cm|Eats grasses and sunflowers, and in dry years its numbers can explode.
C|monarch|Danaus plexippus|bfly|#e8802a,#1a1a1a|11|a||wingspan about 10 cm|Flies up to 4,000 km to Mexico. Its caterpillars eat only milkweed.
C|American burying beetle|Nicrophorus americanus|beetle:horn|#1a1a1a,#e8802a|5|g||about 4 cm|Buries a dead mouse and raises its young inside the grave.
C|ornate box turtle|Terrapene ornata|turtle|#6a4a2a,#e8c860|9|g||about 14 cm|A prairie turtle with a high-domed shell that closes completely, and a yellow-lined pattern.
U|black-tailed prairie dog|Cynomys ludovicianus|quad:squir|#b8905a,#e8d0a0|12|g|f|up to 40 cm|Its towns can hold thousands, and it barks different warnings for a hawk, a coyote or a person.
U|western meadowlark|Sturnella neglecta|bird:s|#8a7a4a,#e8d030|9|g|b|about 24 cm|Sings from a fence post with a flute-like song that carries across the grass.
U|coyote|Canis latrans|quad:fox|#a88a6a,#e8d8c0|24|g||up to 1.3 m with tail|Hunts alone or in pairs and has spread across North America, even into cities.
U|black-tailed jackrabbit|Lepus californicus|quad:hare|#a8885a,#f0e8d0|14|g|f|up to 60 cm|A hare with huge ears that lose heat. It can run at 55 km per hour.
R|pronghorn|Antilocapra americana|quad:oryx|#c8803a,#f8f0e0|28|g||up to 1.5 m long|The fastest land animal in the Americas. It can run for a long way at over 70 km per hour.
R|black-footed ferret|Mustela nigripes|quad:otter|#e8d0a0,#2a2a2a|14|g||up to 60 cm|Hunts prairie dogs in their burrows. It was thought extinct until a ranch dog brought one home in 1981.
R|burrowing owl|Athene cunicularia|bird:owl|#8a6a4a,#f0e8d0|10|g|b|about 24 cm|Lives in abandoned burrows and bobs up and down when it is nervous.
R|swift fox|Vulpes velox|quad:fox|#c8a070,#f0e8d0|14|g||up to 80 cm|A small prairie fox that can run at 60 km per hour and sleeps in dens.
L|American bison|Bison bison|quad:musk|#4a3224,#8a6a4a|56|g||up to 3.8 m long|Once numbering tens of millions. Its wallowing, grazing and dung shape the prairie.
L|whooping crane|Grus americana|wader:crane|#f8f8f4,#1a1a1a,#d83a2a|32|g|b|up to 1.5 m tall|The tallest bird in North America, brought back from about 20 birds.`,
kr:`C|garibaldi|Hypsypops rubicundus|fish|#f07a1a,#f0a030|7|w||up to 35 cm|A bright orange damselfish that farms a patch of algae and chases away intruders.
C|kelp crab|Pugettia producta|crab:big|#7a6a2a,#c8a850|6|g||about 9 cm|Hides among kelp holdfasts and uses bits of weed to disguise itself.
C|nudibranch|Hermissenda crassicornis|snail|#e8e8f0,#e8802a|4|g||about 5 cm|A sea slug with soft orange tips. It keeps stinging cells from the anemones that it eats.
C|purple sea urchin|Strongylocentrotus purpuratus|worm|#6a3a8a,#8a5aaa|5|g||about 10 cm|Chews through kelp holdfasts, and if too many survive, a whole forest can turn into a barren.
U|sea otter|Enhydra lutris|quad:otter|#6a4a2a,#c8b898|24|w||up to 1.5 m|Eats urchins that would graze the kelp. It uses a stone as a tool and holds paws when it sleeps.
U|leafy sea dragon|Phycodurus eques|fish|#c8a830,#7a8a2a|10|w||up to 35 cm|A seahorse relative with leaf-like fronds that make it look like drifting weed.
U|green sea turtle|Chelonia mydas|turtle|#5a7a3a,#c8c080|20|w||up to 1.5 m|Eats seagrass and algae, and swims thousands of kilometres to nest on the beach it hatched on.
U|harbour seal|Phoca vitulina|quad:otter|#8a8a8a,#d8d0c0|22|w||up to 1.9 m|Dives for fish and squid among the kelp and rests on rocks at low tide.
R|giant Pacific octopus|Enteroctopus dofleini|worm|#c8503a,#e8a090|20|w||up to 5 m across|Has three hearts, blue blood and can squeeze through a gap the size of its beak.
R|great white shark|Carcharodon carcharias|fish|#8a8a8a,#f0f0f0|40|w||up to 6 m|Patrols the edge of kelp forests, hunting seals and sea lions.
R|California sea lion|Zalophus californianus|quad:otter|#6a4a2a,#a88a6a|30|w||up to 2.4 m|A noisy, playful sea lion that rides the waves and chases fish in kelp.
R|bat ray|Myliobatis californica|fish|#4a4a52,#c8c0b0|22|w||up to 1.8 m across|Flaps like a bird through the forest and digs clams out of the sand.
L|orca|Orcinus orca|fish:dugong|#1a1a1a,#f8f8f8|60|w||up to 8 m|A hunter that works in family pods, and some groups hunt sea otters near kelp.
L|ocean sunfish|Mola mola|fish|#8a8a92,#c8c8d0|44|w||up to 3 m|The heaviest bony fish. It looks like a swimming head and eats jellyfish.`,
cy:`C|feral pigeon|Columba livia|bird:p|#7a8aa0,#2a2a3a|9|g|b|about 33 cm|Descended from wild rock doves that nested on cliffs, so it feels at home on ledges.
C|house sparrow|Passer domesticus|bird:s|#8a6a4a,#3a3a3a|7|g|b|about 15 cm|Follows people everywhere and nests in the gaps of buildings.
C|German cockroach|Blattella germanica|bug:roach|#8a5a2a,#d8b878|5|g||about 1.5 cm|Thrives in kitchens, hides in cracks and can survive weeks without food.
C|pavement ant|Tetramorium immigrans|bug|#2a1a10,#5a3a22|4|g||about 3 mm|Nests under paving stones and fights its neighbours' colonies in huge battles on the pavement.
U|red fox|Vulpes vulpes|quad:fox|#d8702a,#f8f0e0|24|g||up to 1.4 m with tail|Raids bins at night and has settled in cities all over the world.
U|raccoon|Procyon lotor|quad:civet|#7a7a7a,#2a2a2a|20|g|f|up to 95 cm with tail|Opens latches and washes food with its clever front paws.
U|peregrine falcon|Falco peregrinus|bird:h|#5a6a7a,#f0e8d8|18|f|b|about 45 cm|Nests on skyscrapers like cliffs and dives on pigeons at over 300 km per hour.
U|brown rat|Rattus norvegicus|quad:shrew|#6a5a4a,#c8b8a0|10|g||up to 25 cm|Swims, climbs and squeezes through any gap the size of a coin.
R|coyote|Canis latrans|quad:wolf|#a8886a,#e8d8c0|26|g||up to 1.3 m with tail|Has moved into cities such as Chicago and crosses roads at night.
R|wild boar|Sus scrofa|quad:pig|#4a3a2a,#8a7a6a|28|g|f|up to 1.8 m|Boars wander through some European cities at night, and root up lawns for worms.
R|common kestrel|Falco tinnunculus|bird:h|#c8803a,#8a9aa8|14|f|b|about 35 cm|Hovers over road verges and sees the trails of vole urine in ultraviolet light.
R|Eurasian otter|Lutra lutra|quad:otter|#6a4a2a,#d8c8a8|22|g||up to 1.3 m with tail|Has returned to rivers in some cities as the water became clean.
L|leopard|Panthera pardus|quad:cat:spot|#e8b858,#2a2a2a|40|g||up to 2.3 m with tail|Lives beside Mumbai's national park and hunts stray dogs at night in the slums.
L|red deer|Cervus elaphus|quad:deer|#8a5a3a,#e8d8b8|40|g|f|up to 2.5 m long|Herds graze in city parks, and stags roar in autumn.`,
mg:`C|fiddler crab|Uca spp.|crab:big|#c9553a,#f0e0c0|6|g||carapace 2-3 cm|Males wave one oversized claw to court females and warn off rivals on the mudflat.
C|mudskipper|Periophthalmus spp.|fish:mud|#7a7458,#a7c4d8|7|w||10-15 cm|A fish that walks across the mud on its fins and can breathe through its skin out of water.
C|mangrove horn snail|Cerithidea obtusa|snail|#6a4a3a,#b08a60|5|g||4-5 cm|Grazes algae on the mud at low tide and climbs mangrove roots as the water rises.
C|archerfish|Toxotes jaculatrix|fish|#e0e0c8,#2a2a2a|7|w||up to 30 cm|Knocks insects off leaves above the water with a precise jet of water spat from its mouth.
C|sea slater|Ligia exotica|seg:iso|#7a6a5a,#a89880|5|g||up to 4 cm|A fast-running isopod of rocks and seawalls that scavenges whatever the tide leaves.
U|collared kingfisher|Todiramphus chloris|bird:k|#2a8ac8,#2a6aa8,#ffffff|10|f|b|24 cm|Common on Singapore's coasts, where it hunts crabs and lizards from a low perch.
U|mangrove pitta|Pitta megarhyncha|gbird:pitta|#3a7a3a,#f0c080,#c83a3a|10|g|b|20 cm|A near-threatened ground bird that hops through mangrove mud picking up crabs and snails.
U|Malayan water monitor|Varanus salvator|lizard:big|#4a4a3a,#c8b860|34|g||up to 2.5 m|One of the world's largest lizards and a strong swimmer, common in Singapore's mangroves.
U|striated heron|Butorides striata|wader|#5a6a6a,#8a9a9a,#f0c040|14|g|b|44 cm|Waits hunched at the water's edge, and has been seen dropping bait to lure fish.
R|smooth-coated otter|Lutrogale perspicillata|quad:otter|#6a4a30,#c8a880|22|g||up to 1.3 m with tail|Family groups have returned to Singapore's waterways and hunt fish together.
R|mangrove horseshoe crab|Carcinoscorpius rotundicauda|crab:hshoe|#6a5a3a,#8a7a5a|12|g||up to 35 cm with tail|Its lineage is older than the dinosaurs, and horseshoe crab blood is used to test medicines.
R|dog-faced water snake|Cerberus schneiderii|snake|#5a5a4a,#8a8a70|16|g||up to 1 m|A mildly venomous snake that hunts gobies in mangrove channels at night.
R|white-bellied sea eagle|Haliaeetus leucogaster|bird:h|#ffffff,#7a7a8a,#ffffff|26|f|b|wingspan up to 2.2 m|Snatches fish and sea snakes from the surface; pairs reuse huge stick nests for years.
L|saltwater crocodile|Crocodylus porosus|croc|#4a5a3a,#c8c090|70|w||up to 6 m|The largest living reptile. It can cross open sea between islands and is still seen at Sungei Buloh.
L|dugong|Dugong dugon|fish:dugong|#9a9aa0,#c0c0c8|50|w||up to 3 m|A sea cow that grazes seagrass meadows. Its closest living relatives are elephants.
U|silvery lutung|Trachypithecus cristatus|primate:lang|#6e6e76,#b8b8c0|16|c|f|body about 50 cm|It lives in mangroves and tidal forest, eating leaves and fruit. Its babies are born bright orange and slowly turn silver-grey.
C|longsnout seahorse|Hippocampus reidi|fish|#e8c030,#8a6a2a|5|w||up to 17 cm|Grips seagrass with its tail. The male carries the eggs in a pouch.
C|blue swimmer crab|Portunus pelagicus|crab:big|#3a6ac8,#e8e0c8|7|w||carapace up to 20 cm|Swims with paddle-shaped back legs and shelters in seagrass meadows.
U|bar-tailed godwit|Limosa lapponica|wader|#a8704a,#e8d8c0|14|g|b|about 40 cm|Flies from Alaska to New Zealand without stopping, nearly 12,000 km.
U|green sea turtle|Chelonia mydas|turtle|#5a7a3a,#c8c080|20|w||up to 1.5 m|Grazes on seagrass meadows, keeping them short and healthy.
R|firefly|Pteroptyx tener|bug:fly|#3a2a1a,#d8f070|5|f||about 8 mm|Thousands flash together in sync in Sonneratia trees along some Southeast Asian rivers.
R|spotted eagle ray|Aetobatus narinari|fish|#2a3a5a,#f0f0f0|26|w||wingspan up to 3 m|Glides over sandy flats and crushes shellfish with its tooth plates.`,
sr:`C|giant forest ant|Dinomyrmex gigas|bug|#2a1a10,#5a3010|5|g||up to 2.8 cm|One of the largest ants in the world, foraging on the forest floor at night.
C|lantern bug|Pyrops candelaria|bug:lantern|#c83a2a,#3a6a3a,#f0e060|7|c||about 8 cm with snout|Sucks tree sap through a long red snout that, despite its name, does not glow.
C|giant stick insect|Phobaeticus spp.|stick|#7a6a3a,#5a4a2a|10|c||up to 57 cm with legs|Borneo's giant stick insects are among the longest insects in the world.
C|flying dragon lizard|Draco sumatranus|lizard:wing|#8a8a6a,#e8a030|8|c||about 20 cm|Glides between trees on wings of skin stretched over long, movable ribs.
C|ember bee isopod|Merulanella sp.|seg:iso|#e8803a,#2a2a2a|4|g||about 1.5 cm|A small, colourful Southeast Asian isopod that breaks down leaf litter.
U|lesser mouse-deer|Tragulus kanchil|quad:mdeer|#a8703a,#e8d8b8|14|g|f|about 45 cm long|The world's smallest hoofed mammal, no bigger than a rabbit. Males have tusk-like canines.
U|Malayan colugo|Galeopterus variegatus|primate:colugo|#8a8a7a,#5a5a4a|14|c||about 40 cm|Glides over 100 m on a furry membrane that runs from its neck to its tail. It is not a lemur.
U|slow loris|Nycticebus coucang|primate:loris|#c8a070,#6a4a2a|12|c|f|about 30 cm|One of the few venomous mammals. It creeps slowly along branches at night.
U|banded broadbill|Eurylaimus javanicus|bird:s|#8a3a5a,#2a2a2a,#f0e040|10|f|b|23 cm|Builds a hanging, pear-shaped nest decorated with lichen and leaves.
R|Sunda pangolin|Manis javanica|quad:pango|#a07a50,#7a5a3a|20|g||up to 1 m with tail|Critically endangered. It rolls into an armoured ball and eats ants and termites.
R|rhinoceros hornbill|Buceros rhinoceros|bird:c|#1a1a1a,#ffffff,#e8602a|28|f|bf|up to 1.2 m|The female is sealed inside a tree hole while nesting, and the male feeds her through a slit.
R|sun bear|Helarctos malayanus|quad:bear|#2a201a,#f0b040|30|g|f|up to 1.5 m|The smallest bear, with a very long tongue for honey. Every chest patch is different.
R|great argus|Argusianus argus|gbird:argus|#8a6a4a,#c8a070,#3a5aa0|30|g|b|male up to 2 m with tail|Males clear a dancing ground and fan huge wing feathers covered in eye-spots.
L|Malayan tapir|Tapirus indicus|quad:tapir|#1a1a1a,#f0f0f0|48|g|f|up to 2.5 m|Its black-and-white coat breaks up its outline in moonlit forest. Young tapirs are striped.
L|Malayan tiger|Panthera tigris tigris|quad:cat|#e8862a,#1a1a1a,#f8f0e0|50|g||up to 2.6 m with tail|Critically endangered, with fewer than 150 left in the wild in Peninsular Malaysia.
U|dusky leaf monkey|Trachypithecus obscurus|primate:lang|#4a4a50,#4a4a50|16|c|f|body about 50 cm|Dark grey with pale rings around its eyes, like spectacles. It eats mostly leaves, which a chambered stomach helps it digest.`,
kg:`C|house gecko|Hemidactylus frenatus|lizard|#d8c8a8,#b8a888|6|c||up to 13 cm|Its "chik-chak" call gives it its Malay name, cicak.
C|common birdwing|Troides helena|bfly|#1a1a1a,#f0d020|12|a||wingspan up to 15 cm|A large swallowtail whose caterpillars feed on Aristolochia vines.
C|Asian common toad|Duttaphrynus melanostictus|frog:toad|#7a5a3a,#3a2a1a|7|g||up to 15 cm|Gathers under street lights to eat insects. Glands in its skin release a toxin.
C|oriental magpie-robin|Copsychus saularis|bird:s|#1a1a1a,#ffffff,#ffffff|9|f|b|20 cm|Nearly lost from Singapore to the songbird trade, it is common again thanks to protection.
C|yellow-vented bulbul|Pycnonotus goiavier|bird:s|#8a7a5a,#f0f0e0,#f0d040|9|f|bf|20 cm|A cheerful fruit eater that nests in garden shrubs and even potted plants.
C|powder blue isopod|Porcellionides pruinosus|seg:iso|#8aa0c0,#6a7a90|3|g||about 1.2 cm|A fast isopod with a dusty blue coat, found under pots and leaf litter around the world.
U|plantain squirrel|Callosciurus notatus|quad:squir|#7a5a3a,#c8603a|12|c|f|about 40 cm with tail|Eats fruit and sips nectar in gardens. A black-and-cream stripe runs along each side.
U|olive-backed sunbird|Cinnyris jugularis|bird:n|#8a9a3a,#f0e040,#3a3aa0|7|f|b|11 cm|Hovers briefly to sip nectar, and hangs its nest from eaves and branches.
U|changeable lizard|Calotes versicolor|lizard:crest|#a89050,#c83a2a|9|c||up to 37 cm with tail|Breeding males flush a bright red head and throat to warn rivals.
U|white-throated kingfisher|Halcyon smyrnensis|bird:k|#2a7ad0,#7a3a1a,#ffffff|11|f|b|28 cm|Often hunts far from water, taking lizards, insects and even small snakes.
R|clouded monitor|Varanus nebulosus|lizard:big|#6a6a5a,#c8b890|26|g||up to 1.5 m|A tree-climbing monitor that searches gardens and parks for eggs and insects.
R|common palm civet|Paradoxurus hermaphroditus|quad:civet|#5a5048,#2a2420|20|c|f|up to 1.1 m with tail|Lives in roofs and fruit trees in Singapore and spreads the seeds of the fruit it eats.
R|Malayan box turtle|Cuora amboinensis|turtle|#4a3a2a,#e8d060|10|g||up to 20 cm|A hinge in its lower shell lets it close up completely.
L|oriental pied hornbill|Anthracoceros albirostris|bird:c|#1a1a1a,#ffffff,#f0e0a0|24|f|bf|up to 75 cm|Came back to Singapore with the help of nest boxes and now breeds in parks.
L|wild boar|Sus scrofa|quad:pig|#4a3a2a,#2a2018|36|g|f|up to 1.8 m|Roots up soil for tubers and grubs. Adults can weigh over 100 kg.
U|southern pig-tailed macaque|Macaca nemestrina|primate|#9a7a52,#d8b890|15|c|f|body about 55 cm|Its tail is short and curled. In some kampungs these monkeys are trained to climb coconut palms and twist off the ripe coconuts.`,
gc:`C|plain tiger|Danaus chrysippus|bfly|#e8862a,#1a1a1a,#ffffff|10|a||wingspan 7-8 cm|Its caterpillars store toxins from milkweeds, so birds find the adults bad to eat.
C|Javan myna|Acridotheres javanicus|bird:s|#2a2a2a,#ffffff,#f0d040|10|f|b|25 cm|An introduced bird that is now one of the most common in Singapore.
C|spotted dove|Spilopelia chinensis|bird:s|#b89a8a,#6a5a5a,#1a1a1a|11|f|b|30 cm|Coos softly from rooftops and feeds on seeds on the ground.
C|crimson sunbird|Aethopyga siparaja|bird:n|#d82a2a,#5a6a3a,#3a3a8a|6|f|b|11 cm|The male's crimson chest flashes as it feeds on flowers. It is often called Singapore's national bird.
C|Asian glossy starling|Aplonis panayensis|bird:s|#1a2a3a,#2a4a5a,#d82a2a|9|f|bf|20 cm|Flocks of these red-eyed birds roost together in city trees at dusk.
U|Asian koel|Eudynamys scolopaceus|bird:s|#1a1a2a,#1a1a2a,#d82a2a|13|f|bf|43 cm|Its loud rising call is heard at dawn. It lays its eggs in crows' nests.
U|black-naped oriole|Oriolus chinensis|bird:s|#f0d020,#1a1a1a,#f0a0a0|10|f|bf|26 cm|A golden bird with a black mask, whose fluting call carries across parks.
U|long-tailed parakeet|Psittacula longicauda|bird:p|#5ab03a,#3a7a2a,#e85a8a|11|f|bf|up to 42 cm with tail|A native parakeet that roosts in big flocks in tall park trees.
U|red junglefowl|Gallus gallus|gbird:fowl|#c8502a,#2a4a3a,#d82a2a|14|g|b|up to 70 cm|The wild ancestor of the chicken, now living wild in Singapore's parks.
R|long-tailed macaque|Macaca fascicularis|primate|#8a7a5a,#c8b090|18|c|f|up to 1.2 m with tail|Lives in troops and is famous for raiding picnic bags, so never feed them.
R|buffy fish owl|Ketupa ketupu|bird:owl|#c8963a,#8a5a2a,#f0e040|18|f|b|up to 48 cm|An owl that hunts fish and frogs. Pairs have nested in Singapore's city parks.
R|Raffles' banded langur|Presbytis femoralis|primate:lang|#2a2a2a,#f0f0f0|18|c|f|up to 1.5 m with tail|Fewer than 80 remain in Singapore's central forests.
L|reticulated python|Malayopython reticulatus|snake:big|#8a7a4a,#3a2a1a,#e8d090|55|g||up to 7 m|The world's longest snake, living quietly in Singapore's drains and forests.
L|grey-headed fish eagle|Icthyophaga ichthyaetus|bird:h|#8a8a8a,#5a4a3a,#ffffff|26|f|b|up to 75 cm|Nests in tall trees by reservoirs and snatches fish from the water.
U|common marmoset|Callithrix jacchus|primate|#8a7a6a,#c8b8a0|6|c|f|body about 20 cm|A tiny monkey from Brazil with white tufts beside its ears and a ringed tail. Wild groups have settled in city parks.`,
ps:`C|pitcher frog|Microhyla nepenthicola|frog|#a08a5a,#6a5a3a|3|g||about 1.5 cm|One of Asia's smallest frogs. Its tadpoles grow up inside pitcher plants.
C|pitcher crab spider|Misumenops nepenthicola|spider|#e8d8a0,#c89a5a|4|c||under 1 cm|Lives inside pitchers, and hides by dropping into the fluid on a silk line.
C|pitcher mosquito|Tripteroides spp.|bug:fly|#3a3a3a,#c8c8d8|3|a||under 1 cm|Its larvae live in the fluid of pitcher plants and filter out tiny bits of food.
C|jewel beetle|Chrysochroa buqueti|beetle:jewel|#2aa05a,#d82a5a|5|c||about 4 cm|Its shining wing cases are coloured by layers that reflect light, not by pigment.
U|mountain treeshrew|Tupaia montana|quad:shrew|#6a4a30,#a07a50|10|c|f|about 35 cm with tail|Licks nectar from a giant pitcher plant and leaves droppings in it, which feed the plant.
U|Wallace's flying frog|Rhacophorus nigropalmatus|frog:tree|#3ab03a,#f0e040,#1a1a1a|6|c||up to 10 cm|Glides between trees on huge webbed feet. Alfred Russel Wallace described it.
U|Rajah Brooke's birdwing|Trogonoptera brookiana|bfly|#1a1a1a,#3ad06a|11|a||wingspan up to 19 cm|Malaysia's national butterfly, with emerald bands on black wings.
U|black-and-red broadbill|Cymbirhynchus macrorhynchos|bird:s|#1a1a1a,#c82a2a,#4ab0e0|10|f|b|24 cm|Often hangs its nest from branches over swamp streams.
R|proboscis monkey|Nasalis larvatus|primate:nose|#c8803a,#e8e0d0|26|c|f|up to 1.4 m with tail|Found only in Borneo. Males' huge noses amplify their honking calls.
R|false gharial|Tomistoma schlegelii|croc:slim|#6a5a3a,#c8b080|60|w||up to 5 m|A narrow-snouted crocodile of peat swamps that eats mostly fish.
R|Bornean bearded pig|Sus barbatus|quad:pig|#c8b8a0,#8a7a6a|34|g|f|up to 1.6 m|Herds travel long distances to follow fruiting seasons in the forest.
R|Storm's stork|Ciconia stormi|wader:stork|#1a1a1a,#ffffff,#d82a2a|26|g|b|about 80 cm|One of the rarest storks in the world, living in lowland swamp forest.
L|Sunda clouded leopard|Neofelis diardi|quad:cat:spot|#a0886a,#4a3a2a|40|c||up to 1.9 m with tail|Its canine teeth are among the longest for its size of any living cat.
L|Bornean elephant|Elephas maximus borneensis|quad:eleph|#7a7a78,#5a5a58|80|g|f|up to 2.5 m tall|The smallest Asian elephants, with long tails and large ears.
C|hook-billed bulbul|Setornis criniger|bird:s|#8a7a5a,#f0e8d0,#5a4a3a|9|f|bf|about 20 cm|A bulbul found only in the peat swamp and heath forests of Borneo and Sumatra.
R|Sarawak surili|Presbytis chrysomelas|primate:lang|#2a2a2a,#2a2a2a|16|c|f|body about 50 cm|A rare langur of Borneo's peat swamp forests. It is black above with a pale belly and cap, and very few are left.`,
ea:`C|Genji firefly|Luciola cruciata|bug:glow|#2a2a2a,#e85a3a,#e0ff80|4|a||about 1.5 cm|Found only in Japan. Its flashing over summer streams is a famous sight.
C|Japanese rhinoceros beetle|Trypoxylus dichotomus|beetle:horn|#4a2a1a,#2a1a10|7|c||up to 8 cm with horn|Males fight with their forked horns over sap flows on oak trees.
C|Japanese tree frog|Dryophytes japonicus|frog:tree|#6ac04a,#f0f0e0|4|c||up to 4.5 cm|Can change from bright green to grey to match its surroundings.
C|large brown cicada|Graptopsaltria nigrofuscata|bug:cicada|#5a3a2a,#8a6a4a|6|c||about 6 cm with wings|Its summer song sounds like oil frying, which gives it its Japanese name, aburazemi.
C|Japanese white-eye|Zosterops japonicus|bird:n|#8ab03a,#f0f0a0,#ffffff|7|f|bf|12 cm|Small flocks visit plum and cherry blossoms to sip nectar.
C|common pill bug|Armadillidium vulgare|seg:iso|#4a4a50,#6a6a70|3|g||up to 1.8 cm|Rolls into a ball when disturbed. It is a crustacean, not an insect.
U|tanuki|Nyctereutes viverrinus|quad:tanuki|#8a7050,#2a2018|20|g|f|up to 65 cm|The Japanese raccoon dog, a wild dog that appears in folklore as a shape-shifter.
U|Japanese squirrel|Sciurus lis|quad:squir|#8a5a3a,#f0e0d0|12|c|f|about 40 cm with tail|Opens walnuts by splitting them neatly along the seam.
U|mandarin duck|Aix galericulata|gbird:duck|#e8862a,#3a6a5a,#ffffff|12|g|b|45 cm|Nests in tree holes. The ducklings jump to the ground soon after hatching.
R|Japanese macaque|Macaca fuscata|primate|#a08a7a,#e8a0a0|22|c|f|up to 60 cm|The world's most northerly monkey. Some troops bathe in hot springs.
R|sika deer|Cervus nippon|quad:deer:spot|#a0703a,#f0f0e0|36|g|f|up to 1.5 m|Hundreds roam freely in Nara, where they are seen as sacred messengers.
R|Japanese giant salamander|Andrias japonicus|lizard:sal|#5a4a3a,#3a2a1a|26|w||up to 1.5 m|One of the largest living amphibians, able to live for over 50 years.
R|green pheasant|Phasianus versicolor|gbird:pheas|#3a6a3a,#d82a2a,#8a6a3a|20|g|b|up to 80 cm with tail|Japan's national bird, said in folklore to sense earthquakes before people do.
L|red-crowned crane|Grus japonensis|wader:crane|#ffffff,#1a1a1a,#d82a2a|34|g|b|up to 1.5 m|A symbol of luck and long life. Pairs dance together in winter.
L|Asiatic black bear|Ursus thibetanus|quad:bear|#1a1a1a,#f0f0e0|40|g|f|up to 1.9 m|Wears a white crescent on its chest and climbs trees for acorns.
R|golden snub-nosed monkey|Rhinopithecus roxellana|primate|#c88a30,#d8a850|18|c|f|body about 65 cm|It has a bright blue face and an upturned nose. It lives high in the cold mountain forests of China, and its thick fur keeps out the snow.`,
in:`C|Indian palm squirrel|Funambulus palmarum|quad:squir|#8a7a6a,#f0e0c0|9|c|f|about 30 cm with tail|Legend says its three back stripes are the fingerprints of Lord Rama.
C|rose-ringed parakeet|Psittacula krameri|bird:p|#6ad03a,#3a9a2a,#d82a2a|10|f|bf|up to 42 cm|A noisy green parrot that now lives in cities around the world.
C|Indian bullfrog|Hoplobatrachus tigerinus|frog|#a0a03a,#3a3a1a,#f0e040|9|g||up to 17 cm|Males turn bright yellow, with blue vocal sacs, in the monsoon breeding season.
C|South Indian rock agama|Psammophilus dorsalis|lizard:crest|#8a6a4a,#d84a2a|8|g||about 25 cm|Breeding males turn red and black and bob their heads on sunny rocks.
U|Indian peafowl|Pavo cristatus|gbird:fan|#2a5ad0,#3a8a5a,#e0c040|26|g|b|male up to 2.25 m with train|India's national bird. A male's train can hold about 200 eye-spot feathers.
U|grey langur|Semnopithecus entellus|primate:lang|#b8b0a0,#2a2a2a|20|c|f|up to 1.7 m with tail|Sacred in Hinduism and linked to Hanuman, the monkey god.
U|Indian star tortoise|Geochelone elegans|turtle:star|#3a2a1a,#f0d060|10|g||up to 38 cm|The star pattern on its domed shell helps it hide in dry grass.
U|Indian roller|Coracias benghalensis|bird:s|#3a8ad0,#2a3a8a,#a87a5a|12|f|b|33 cm|Flashes dazzling blue wings in tumbling display flights.
R|red panda|Ailurus fulgens|quad:rpanda|#c8502a,#2a1a1a,#ffffff|18|c|f|up to 1.1 m with tail|Spends most of its day eating bamboo leaves high in Himalayan forests.
R|nilgai|Boselaphus tragocamelus|quad:deer|#7a7a8a,#f0f0f0|46|g||up to 1.5 m at the shoulder|Asia's largest antelope. Its name means "blue cow".
R|mugger crocodile|Crocodylus palustris|croc|#6a6a4a,#c8c090|56|w||up to 4.5 m|Has been seen balancing sticks on its snout, possibly to lure nesting birds.
R|sarus crane|Antigone antigone|wader:crane|#a0a8b0,#5a6068,#d84a4a|36|g|b|up to 1.8 m tall|The tallest flying bird in the world. Pairs stay together for life.
L|Bengal tiger|Panthera tigris tigris|quad:cat|#e8862a,#1a1a1a,#f8f0e0|54|g||up to 3 m with tail|India is home to most of the world's wild tigers.
L|Indian rhinoceros|Rhinoceros unicornis|quad:rhino|#7a7570,#5a5550|66|g||up to 3.8 m long|Its skin falls in armour-like folds. Numbers have recovered from under 200 to over 4,000.
R|lion-tailed macaque|Macaca silenus|primate|#1a1a1a,#d8d8d8|15|c|f|body about 55 cm|It has a silver-white mane around a black face and a tufted tail that looks like a lion's. It lives only in the rainforests of the Western Ghats.`,
nt:`C|leafcutter ants|Atta spp.|bug|#a0502a,#6a3018|4|g||up to 1.5 cm|Carry cut leaves underground to grow the fungus they eat.
C|blue morpho|Morpho peleides|bfly|#2a8ae8,#1a1a2a|12|a||wingspan up to 20 cm|Its blue comes from tiny scales that bend light, not from pigment.
C|glasswing butterfly|Greta oto|bfly:clear|#c8e0e8,#3a2a1a|9|a||wingspan about 6 cm|Its clear wings lack coloured scales, so it nearly vanishes against leaves.
C|dyeing poison dart frog|Dendrobates tinctorius|frog:dart|#2a7ae0,#1a1a1a|4|g||about 5 cm|Its bright colours warn that it is toxic, from the ants and mites it eats.
U|hummingbird|family Trochilidae|bird:hum|#3ab07a,#2a6a5a,#d82a5a|5|f|b|7-13 cm|Beats its wings up to 80 times a second and can fly backwards.
U|green iguana|Iguana iguana|lizard:crest|#5aa03a,#3a7a2a|26|c||up to 1.7 m with tail|Basks in treetops over rivers and drops into the water to escape danger.
U|squirrel monkey|Saimiri sciureus|primate:smon|#e0b030,#ffffff,#2a2a2a|14|c|f|up to 75 cm with tail|Lives in troops of dozens and eats fruit and insects.
U|blue-crowned motmot|Momotus momota|bird:mot|#3a9a5a,#2a6ad0,#1a1a1a|14|f|bf|up to 46 cm with tail|Swings its racket-tipped tail like a pendulum.
R|keel-billed toucan|Ramphastos sulfuratus|bird:tou|#1a1a1a,#f0e040,#5ac04a|18|f|bf|up to 55 cm|Its rainbow bill is light: keratin over a honeycomb of bone.
R|three-toed sloth|Bradypus variegatus|primate:sloth|#a0907a,#5a4a3a|20|c|f|about 60 cm|Climbs down from its tree about once a week. Algae grow in its fur.
R|capybara|Hydrochoerus hydrochaeris|quad:capy|#a07a50,#7a5a3a|30|w||up to 1.3 m|The world's largest rodent, a calm grazer of riverbanks.
R|scarlet macaw|Ara macao|bird:mac|#d82a2a,#f0d020,#2a6ad0|24|f|bf|up to 90 cm with tail|Eats clay from riverbanks, possibly to soak up toxins from the seeds it eats.
L|jaguar|Panthera onca|quad:cat:spot|#e0a040,#2a1a10|48|g||up to 2.7 m with tail|Has a bite strong enough to pierce turtle shells.
L|harpy eagle|Harpia harpyja|bird:harpy|#5a5a5a,#1a1a1a,#ffffff|30|f|b|up to 1 m|Hunts sloths and monkeys in the canopy with talons as long as a bear's claws.
U|mantled howler monkey|Alouatta palliata|primate|#2a2420,#c8a060|18|c|f|body about 55 cm|Its roar is one of the loudest calls of any land animal and carries for kilometres through the forest. It eats mostly leaves.`,
ds:`C|fog-basking beetle|Onymacris unguicularis|beetle|#1a1a1a,#3a3a3a|5|g||about 2 cm|A Namib darkling beetle that drinks the fog that condenses on its back.
C|desert locust|Schistocerca gregaria|bug:hop|#c8a040,#8a6a2a|7|g||up to 7.5 cm|Crowding changes it from a solitary grasshopper into a swarming locust.
C|fat-tailed scorpion|Androctonus spp.|scorp|#c8a050,#5a4020|7|g||up to 10 cm|Among the most venomous scorpions in the world. Like all scorpions, it glows under ultraviolet light.
C|lesser Egyptian jerboa|Jaculus jaculus|quad:jerboa|#d8b880,#f0e8d8|9|g||about 25 cm with tail|Hops on long back legs and gets nearly all its water from food.
C|desert lark|Ammomanes deserti|bird:s|#c8a878,#a08860,#e0d0b0|9|f|b|16 cm|Its sandy colour matches the rocks where it lives.
C|desert isopod|Hemilepistus reaumuri|seg:iso|#8a7a6a,#c8b8a0|3|g||about 2 cm|Pairs share a burrow and take turns guarding its entrance.
U|thorny devil|Moloch horridus|lizard:spike|#c87a3a,#e8c080|8|g||up to 20 cm|Drinks through grooves in its skin that carry water to its mouth.
U|desert horned viper|Cerastes cerastes|snake:horn|#d8b880,#a08050|14|g||up to 85 cm|Sidewinds across loose sand and buries itself to ambush prey.
U|greater roadrunner|Geococcyx californianus|gbird:road|#8a7a5a,#e0d0b0,#3a5aa0|16|g|b|up to 60 cm|Runs at about 30 km an hour and eats rattlesnakes.
R|fennec fox|Vulpes zerda|quad:fennec|#f0d0a0,#c8a070|14|g||about 65 cm with tail|The smallest fox. Its huge ears shed heat and hear prey underground.
R|Gila monster|Heloderma suspectum|lizard:gila|#e8803a,#1a1a1a|16|g||up to 56 cm|One of few venomous lizards. A diabetes medicine was developed from its saliva.
R|desert tortoise|Gopherus agassizii|turtle|#7a6a4a,#a08a6a|16|g||up to 36 cm|Spends most of its life in burrows to escape the heat.
R|lappet-faced vulture|Torgos tracheliotos|bird:vult|#3a2a1a,#d84a4a,#f0f0e0|32|f|b|wingspan up to 2.9 m|Africa's largest vulture, able to tear tough hides that other vultures cannot.
L|dromedary camel|Camelus dromedarius|quad:camel|#c8a070,#a07a50|60|g||up to 2 m at the hump|Its hump stores fat, not water, and it can drink 100 litres in minutes.
L|Arabian oryx|Oryx leucoryx|quad:oryx|#f0eee8,#2a2a2a|40|g||about 1 m at the shoulder|Extinct in the wild in 1972, it was returned from captive herds.
U|hamadryas baboon|Papio hamadryas|primate|#a89a8a,#d8c8b8|18|g|f|body about 70 cm|The male has a silvery mane and a red face. It lives on dry rocky slopes in Ethiopia, Eritrea and Arabia, and sleeps in big groups on cliffs.`,
cf:`C|cave cricket|family Rhaphidophoridae|bug:hop|#a08a6a,#6a5a3a|5|g||2-4 cm body|Feels its way in the dark with antennae several times longer than its body.
C|glow-worm|family Lampyridae (larva)|worm:glow|#c8b880,#e0ff80|4|g||1-3 cm|The larva of a firefly beetle. Its glow warns that it tastes bad.
C|bent-toed gecko|Cyrtodactylus spp.|lizard|#8a7a6a,#4a3a2a|7|c||10-30 cm|Many species are found on a single limestone hill and nowhere else.
C|cave swiftlet|Aerodramus spp.|bird:swift|#3a3a3a,#5a5a5a,#7a7a7a|8|f|b|10-12 cm|Finds its way through dark caves with clicking calls that people can hear.
C|mountain blackeye|Zosterops emiliae|bird:n|#3a5a2a,#2a3a1a,#f0a030|8|f|bf|13 cm|Lives only near the summits of Borneo's highest mountains.
C|rubber ducky isopod|Cubaris sp.|seg:iso|#f0d040,#e8a020|3|g||about 1.5 cm|A rare isopod from caves in Thailand, named for its duck-like face.
U|horseshoe bat|Rhinolophus spp.|bat|#7a5a3a,#4a3a2a|8|f||5-11 cm|Sends its calls out through a horseshoe-shaped nose to find insects.
U|large frogmouth|Batrachostomus auritus|bird:frog|#a0703a,#6a4a2a,#e0c090|14|f|b|about 40 cm|Sits still on branches by day, looking like a broken stump.
U|cave racer|Orthriophis taeniurus ridleyi|snake|#c8c0a0,#3a3a3a|20|g||up to 2.5 m|Lives deep inside caves and hunts bats and swiftlets in total darkness.
U|Whitehead's trogon|Harpactes whiteheadi|bird:tro|#d82a2a,#3a3a3a,#e0e0e0|12|f|b|about 30 cm|A rare trogon found only in the mountains of Borneo.
R|binturong|Arctictis binturong|quad:civet|#2a2a2a,#5a5a5a|26|c|f|up to 1.8 m with tail|Grips branches with its tail and smells like buttered popcorn.
R|mountain peacock-pheasant|Polyplectron inopinatum|gbird:pheas|#6a3a2a,#2a2a2a,#3a6ad0|18|g|b|up to 65 cm|A shy pheasant of Malaysia's mountains, with blue-green eye-spots.
R|Kinabalu giant red leech|Mimobdella buettikoferi|worm|#c82a2a,#8a1a1a|10|g||up to 30 cm|A bright red leech of Mount Kinabalu that swallows giant earthworms whole.
L|Sumatran serow|Capricornis sumatraensis|quad:serow|#2a2a2a,#c8c0b0|36|g||up to 1 m at the shoulder|A goat-antelope that climbs steep limestone cliffs with ease.
L|Bornean orangutan|Pongo pygmaeus|primate:ape|#c8602a,#8a3a1a|34|c|f|up to 1.4 m tall|Builds a fresh sleeping nest of branches high in the trees every night.
U|blue monkey|Cercopithecus mitis|primate|#4a5058,#d8d8d0|14|c|f|body about 55 cm|Not really blue: its dark grey fur has a bluish shine, and it has pale brows and a white throat. It lives in the mountain forests of Africa.`,
tn:`C|arctic bumblebee|Bombus polaris|bug:bee|#e0c040,#1a1a1a|4|a||about 2 cm|Shivers its flight muscles to warm up, so it can fly near freezing.
C|snow bunting|Plectrophenax nivalis|bird:s|#f0f0f0,#2a2a2a,#c8a070|9|f|b|17 cm|Breeds farther north than almost any other songbird.
C|Norway lemming|Lemmus lemmus|quad:lem|#c8903a,#2a2018|7|g||about 15 cm|Its numbers boom every few years. The mass-suicide story is a myth.
C|arctic hare|Lepus arcticus|quad:hare|#f0f0f8,#2a2a2a|14|g||up to 70 cm|Stands on its hind legs to look around and can run at 60 km an hour.
U|rock ptarmigan|Lagopus muta|gbird:ptar|#f0f0f0,#c8c0b0,#d82a2a|11|g|b|35 cm|Turns white in winter and grows feathered feet like snowshoes.
U|arctic fox|Vulpes lagopus|quad:fox|#f0f0f4,#c0c0c8|18|g||up to 70 cm plus tail|Its thick fur lets it survive -50 °C. The coat turns brown in summer.
U|snowy owl|Bubo scandiacus|bird:owl|#ffffff,#3a3a3a,#f0d020|20|f|b|up to 70 cm|Hunts in daylight under the 24-hour summer sun.
U|Arctic tern|Sterna paradisaea|bird:tern|#f0f0f0,#c0c8d0,#d82a2a|11|f|b|about 35 cm|Makes the longest migration of any animal, from pole to pole every year.
R|wolverine|Gulo gulo|quad:wolv|#4a3020,#c8903a|22|g||up to 1 m|A fierce relative of weasels that can bring down a reindeer in deep snow.
R|musk ox|Ovibos moschatus|quad:musk|#4a3a2a,#c8b890|40|g||up to 1.5 m at the shoulder|Herds form a ring, horns facing out, to protect calves from wolves.
R|reindeer|Rangifer tarandus|quad:rein|#8a7a6a,#f0f0e0|40|g||up to 1.4 m at the shoulder|The only deer in which females grow antlers too.
R|gyrfalcon|Falco rusticolus|bird:h|#e0e0e8,#5a5a6a,#f0d020|20|f|b|up to 60 cm|The largest falcon, prized in falconry for centuries.
L|polar bear|Ursus maritimus|quad:bear|#f4f2ea,#2a2a2a|56|g||up to 3 m|Its fur is clear and hollow, over black skin that soaks up heat.
L|grey wolf|Canis lupus|quad:wolf|#8a8a8a,#e0e0e0|36|g||up to 1.6 m plus tail|Packs work together to hunt musk oxen and reindeer across the tundra.`,
an:`C|velvet worm|Peripatus spp.|seg:velvet|#6a3a3a,#9a5a5a|5|g||up to 15 cm|Its relatives go back over 500 million years. It traps prey in sticky slime.
C|roachoid|Archimylacris spp.|bug:roach|#6a4a2a,#3a2a1a|7|g||about 3 cm|Roach-like insects of the coal swamps, 300 million years ago.
C|Hylonomus|Hylonomus lyelli|lizard|#7a6a4a,#4a3a2a|8|g||about 20 cm|One of the first known reptiles, found fossilised inside hollow tree stumps in Nova Scotia.
C|Mazothairos|Mazothairos enormis|dfly:may|#5a4a3a,#c8b8a0|12|a||wingspan about 55 cm|A giant Carboniferous insect with beak-like mouthparts. It was not a true mayfly.
U|Meganeura|Meganeura monyi|dfly|#3a6a5a,#c8e0e8|20|a||wingspan about 70 cm|A griffinfly of the coal swamps, with a wingspan like a hawk's.
U|Arthropleura|Arthropleura armata|seg:mill|#5a3a2a,#8a6a4a|40|g||up to 2.6 m|The largest known land invertebrate, a giant millipede relative.
U|Pulmonoscorpius|Pulmonoscorpius kirktonensis|scorp|#4a3a2a,#7a6a4a|18|g||up to 70 cm|A giant scorpion from 335 million years ago that breathed with book lungs.
U|Anchiornis|Anchiornis huxleyi|dino:feath|#2a2a2a,#ffffff,#c83a2a|10|f|b|about 34 cm|Its fossil feathers kept their pigment cells, so we know it was black, white and red-crested.
U|Aurornis|Aurornis xui|dino:feath|#6a5a4a,#c8b8a0,#8a6a4a|10|f|b|about 50 cm|A feathered Jurassic dinosaur close to the origin of birds.
R|Lystrosaurus|Lystrosaurus spp.|quad:lyst|#8a7a5a,#e0d0a0|24|g||up to 2.5 m|A tusked plant eater that survived the end-Permian extinction and spread worldwide.
R|Dimetrodon|Dimetrodon spp.|lizard:sail|#8a5a3a,#d86a3a|40|g||up to 4.6 m|Not a dinosaur but a sail-backed relative of mammals, millions of years older than the first dinosaurs.
R|Archaeopteryx|Archaeopteryx lithographica|dino:arch|#3a3a3a,#8a8a8a,#c8a070|12|f|b|about 50 cm|The famous early bird, with teeth, clawed wings and a bony tail.
L|Stegosaurus|Stegosaurus stenops|stego|#6a7a4a,#c87a3a|100|g||up to 9 m|Its tail spikes are nicknamed the "thagomizer", a word from a cartoon.
L|Allosaurus|Allosaurus fragilis|dino:big|#8a5a3a,#d8b890,#c83a2a|100|g||up to 9.5 m|The top predator of the Late Jurassic in North America.
L|Brachiosaurus|Brachiosaurus altithorax|sauro|#7a8a7a,#b0c0b0|150|g||up to 22 m long|Held its neck high, like a giraffe, to browse the tallest conifers.
R|ring-tailed lemur|Lemur catta|primate|#8a8a90,#f0f0f0|13|g|f|body about 40 cm|Lemurs live only on Madagascar and come from one of the oldest branches of the primate family tree. It waves its black-and-white ringed tail like a flag.`,
bo:`C|Atlas moth|Attacus atlas|bfly|#a8502a,#e8c890,#3a2418|12|a||wingspan up to 25 cm|One of the biggest moths in the world. The adult cannot eat, so it lives only a week or two on the fat it stored as a caterpillar.
C|Asian forest scorpion|Heterometrus spinifer|scorp|#2a2420,#5a4a3a|7|g||up to 12 cm|A big black scorpion that shelters in burrows by day. Mothers carry their young on their backs.
C|common sun skink|Eutropis multifasciata|lizard|#8a6a3a,#d8c070|7|g||about 25 cm with tail|A sleek, shiny skink that basks in patches of sun on forest tracks and darts away at the slightest sound.
C|Bornean angle-headed lizard|Gonocephalus bornensis|lizard:crest|#5a7a3a,#c8c060|9|c||up to 30 cm|Found only on Borneo. It sleeps on thin twigs at night and freezes against a trunk by day.
C|three-horned rhinoceros beetle|Chalcosoma spp.|beetle:horn|#1a1a1a,#3a3a3a|8|g||males up to about 12 cm|The male's three long horns are used to wrestle rivals off branches. Its grubs grow up in rotting wood.
U|tufted ground squirrel|Rheithrosciurus macrotis|quad:squir|#6a5a4a,#c8c0a8|14|g|f|body about 35 cm|Found only on Borneo. For its size it has the bushiest tail of any mammal.
U|Hardwicke's woolly bat|Kerivoula hardwickii|bat|#b8743a,#8a5a38|8|f||body about 4-5 cm|Some roost inside Bornean pitcher plants, and the plants feed on their droppings.
U|maroon langur|Presbytis rubicunda|primate:lang|#8a3a22,#8a3a22|18|c|f|body about 50 cm|Its fur ranges from maroon to orange-brown. It eats mostly seeds and young leaves.
U|Bornean bristlehead|Pityriasis gymnocephala|bird:s|#1a1a1a,#2a2a2a|11|f|b|about 25 cm|A black-and-red bird of Borneo's lowland forest, and the only member of its own bird family.
R|helmeted hornbill|Rhinoplax vigil|bird:c|#5a2a1a,#e8e0d0,#c83a3a|26|f|bf|up to 1.2 m, plus tail feathers|Its casque is solid, not hollow like other hornbills, and its hooting call ends in a laugh. It is critically endangered.
R|sambar|Rusa unicolor|quad:deer|#6a4a30,#c8a880|36|g|f|up to 1.5 m at the shoulder|One of the biggest deer of Borneo's forests. It visits mineral licks and wallows in the mud.
R|Bulwer's pheasant|Lophura bulweri|gbird:pheas|#2a2e5a,#ffffff,#e8602a|18|g|b|male about 80 cm with tail|Found only on Borneo. The male has a fluffy white tail and bright blue wattles on his face.
R|banded linsang|Prionodon linsang|quad:civet|#d8c890,#2a2018|12|c||body about 40 cm, tail as long|It hunts small animals along branches at night, and its claws can be drawn back like a cat's.
L|bay cat|Catopuma badia|quad:cat|#a8481e,#a8481e,#5a2a10|14|g||body about 50 cm|A small chestnut wild cat found only on Borneo. It is so shy that most of what we know came from a few camera-trap photos.
L|king cobra|Ophiophagus hannah|snake:big|#4a4a2a,#d8d098|55|g||up to 5.5 m|The longest venomous snake in the world. The female is the only snake that builds a nest, and she guards her eggs.
U|Hose's langur|Presbytis hosei|primate:lang|#8a7a6a,#8a7a6a|16|c|f|body about 50 cm|Found only on Borneo. It is grey-brown with a pale chest and belly, and it eats leaves, seeds and fruit high in the trees.`};
/* base chance per slot: Legendary 4% cut by a fifth to 3.2%, the freed 0.8 shared by the other tiers in proportion */
const TIERG={C:{n:'Common',p:55*96.8/96,col:'#7a8a6a'},U:{n:'Uncommon',p:28*96.8/96,col:'#3d8fd0'},R:{n:'Rare',p:13*96.8/96,col:'#8a4fc4'},L:{n:'Legendary',p:3.2,col:'#d9a21f'}};
if(G21ON)VISRAW.kt=`C|stingless bee|Tetragonula spp.|bug:bee|#16120e,#2e261c|3|f||about 4 mm|Gathers nectar and pollen from Kakadu plum flowers and keeps its honey in tiny wax pots.
C|blow fly|Calliphoridae|bug:fly|#2a6a8a,#4a9a6a|5|f||about 1 cm|Flies are thought to carry the pollen of the silver cluster-leaf, whose flowers smell strongly.
C|variegated squirrel|Sciurus variegatoides|quad:squir|#8a7a68,#f0ece0|12|c|f|about 55 cm with tail|Cracks open beach almond seeds in Costa Rica, and gnaws through the hard shell with its front teeth.
C|northern brown bandicoot|Isoodon macrourus|quad:bandi|#8a6a4a,#e8d8c0|14|g|f|about 50 cm|Digs small cone-shaped holes for insects at night and eats fallen fruit such as Kakadu plum.
U|greater short-nosed fruit bat|Cynopterus sphinx|bat:scal|#8a6a3a,#d8b878|10|f|f|wingspan about 40 cm|Feeds on unripe beach almond fruit, and carries it away to eat it in the tree it roosts in.
U|common brushtail possum|Trichosurus vulpecula|quad:poss|#8a8a8a,#2a2a2a|20|c|f|about 80 cm with tail|Possums are among the animals that eat Kakadu plum fruit, and this one comes out after dark.
U|chattering lory|Lorius garrulus|bird:lory|#c82a2a,#2a8a3a,#e8c020|12|c|b|about 30 cm|Eats beach almond fruit in the island forests of the North Moluccas, calling loudly as it climbs.
U|Malabar giant squirrel|Ratufa indica|quad:squir|#5a2a1a,#f0d8a8|28|c|f|up to 1 m with tail|Builds big round leaf nests high in tall trees such as arjuna and seldom comes to the ground.
R|black-footed tree-rat|Mesembriomys gouldii|quad:trat|#7a6a58,#2a2420|18|c|f|up to 60 cm with tail|Climbs the woodland of northern Australia at night and eats Kakadu plum fruit.
R|red-tailed black cockatoo|Calyptorhynchus banksii|bird:cock|#2a2626,#2a2626,#d8302a|20|f|b|about 60 cm|Eats Kakadu plum fruit, and the red panels in its tail flash as it flies.
R|tasar silk moth|Antheraea paphia|bfly|#c8884a,#e8c890,#8a4a2a|12|a||wingspan about 12 cm|Its caterpillars eat the leaves of arjuna and spin the cocoons that make wild tasar silk.
R|great green macaw|Ara ambiguus|bird:gmac|#3a9a3a,#d83a2a,#2a4a9a|22|f|b|about 85 cm|In Costa Rica it eats beach almond fruit, and has been seen using leaves as tools.
L|sloth bear|Melursus ursinus|quad:bear|#2a2220,#e8d8b8|40|g||up to 1.8 m|Tears into the termite nests that live in dead trunks, such as old arjuna, and sucks the insects out.
L|white-rumped vulture|Gyps bengalensis|bird:vult|#4a3c30,#2a2420,#e8e0d0|32|f|b|about 90 cm|Nests in tall trees such as arjuna, and is now critically endangered.`;
const VIS={},VBYG={};
for(const g of GROUPS){VBYG[g.id]=[];VISRAW[g.id].trim().split('\n').forEach((ln,i)=>{const [t,n,sci,art,cols,sz,mv,fl,real,note]=ln.split('|');const [a,...op]=art.split(':');
 const v={id:g.id+i,g:g.id,t,n,sci,a,op,c:cols.split(','),sz:+sz,mv,bird:fl.includes('b'),fruit:fl.includes('f'),real,note};VIS[v.id]=v;VBYG[g.id].push(v)})}
/* plant pages: native range | a real trait (fictional plants say so) */
const PINFO=`antplant|Southeast Asia to northern Australia|Its swollen base is hollow and full of tunnels. Ants live inside and feed the plant with their droppings.
batflower|Southeast Asia, including Borneo|The flower has two big pale wing-like bracts veined with purple, darker purple bracts inside and long whisker-like threads, which give it its name.
diamondpalm|Thailand, Malaysia, Sumatra and Borneo|A single undivided leaf up to 3 m long grows straight from the ground, pleated and shaped like a diamond.
tongkat|Southeast Asia|Called tongkat ali in Malay. Its bitter roots have long been used in traditional medicine.
fishtail|Tropical Asia to Australia|Its leaflets are shaped like fish tails. Each trunk dies after it has flowered, but new shoots keep growing from the base.
staghorn|Southeast Asia and northern Australia|It grows on tree trunks rather than in soil. Its round shield fronds clasp the bark and catch falling leaves.
belian|Borneo, Sumatra and the Malay Peninsula|Its wood is so hard and rot-resistant that it is called ironwood. Posts and roof shingles made from it can last a century.
keruing|Southeast Asia|Its fruit has two long wings that make it spin like a propeller as it falls.
gaharu|Southeast Asia|Agarwood forms when the tree makes dark, fragrant resin around a wound or infection.
meranti|Southeast Asia|Meranti are the giants of Borneo's lowland forest, and flower together in mass-flowering years. Rafflesia grows only on Tetrastigma vines. This giant form is Rootbound's own.
basil|Tropical Africa and Asia, now grown worldwide|Its leaves hold the scented oils that flavour pesto and Thai stir-fries.
lemon|Tropical Asia|Grows in dense clumps. Its lemony scent comes from citral, also used in insect repellents.
pandan|Southeast Asia, mostly known from gardens|Its leaves give kueh and nasi lemak a sweet, grassy scent and a green colour.
bougain|Brazil and South America|The bright colour is in papery bracts. The true flowers are the small white tubes inside.
ketapang|Coasts of tropical Asia, Australia and the Pacific|Its leaves turn red before they fall, and its corky fruit floats between islands.
pegaga|Wetlands across tropical and subtropical Asia|Spreads by creeping runners and is eaten raw as ulam in Malaysia.
kaduk|Southeast Asia|Its leaves wrap the snack miang kham and are cooked in Malay dishes.
kesum|Southeast Asia|Its peppery leaves are essential in laksa. It grows best in wet soil.
mimosa|Tropical Americas, now a weed across the tropics|Its leaflets fold up within seconds when touched.
kangkong|Tropical Asia|A water spinach whose hollow stems let it float.
turmeric|South Asia, known only from cultivation|Its orange rhizome gives curries their colour and holds curcumin.
bluepea|Tropical Asia|Its flowers dye nasi kerabu blue, and a squeeze of lime turns them purple.
nestfern|Tropical Asia, Africa and Australia|Its leaf rosette catches falling leaves and turns them into its own compost.
melastoma|Southeast Asia to Australia|Its berries stain the mouth dark purple, giving it the Malay name senduduk.
torch|Southeast Asia|Its flower stalks rise straight from the ground, and the buds flavour laksa and rojak.
simpoh|Southeast Asia|A shrub of wet, open ground whose broad leaves were used to wrap food.
pitcher|Borneo, Sumatra, Peninsular Malaysia and Singapore|Nectar lures insects to a slippery rim, and they fall into the digestive fluid.
makrut|Southeast Asia|Its double leaves and bumpy fruit flavour tom yam and rendang.
rattan|Tropical Asia and Africa|A climbing palm that hooks itself up into the canopy. Its stems are made into furniture.
banana|Southeast Asia|A wild ancestor of most edible bananas. Its fruit is full of hard seeds.
rafflesia|Sumatra and Borneo|The world's largest single flower, up to a metre wide. It smells of rotting meat to draw flies.
bamboo|Southeast Asia|Some bamboos grow close to a metre a day, among the fastest-growing plants.
nipa|Coasts of the Indian and Pacific Oceans|A mangrove palm with no upright trunk. Its sap is boiled into sugar.
mangrove|Mangroves from India to the Pacific|Stilt roots brace it in soft mud, and its seeds sprout while still on the tree.
coconut|Tropical coasts worldwide|Its fruit can float for months and sprout on a distant beach.
rambutan|Southeast Asia|Its name comes from rambut, the Malay word for hair.
mangosteen|Southeast Asia|Called the queen of fruits. The number of flesh segments matches the star on its base.
bungor|Tropical Asia|Its mauve flowers turn whole crowns purple.
cempedak|Southeast Asia|A jackfruit relative whose strong-smelling fruit grows straight from the trunk.
seapoison|Coasts of the Indian and Pacific Oceans|Its box-shaped fruit floats, and its seeds were used to stun fish.
durian|Borneo and Sumatra|Bats pollinate its flowers at night. The fruit's smell carries far through the forest.
tembusu|Southeast Asia|Its fragrant flowers open at dusk. A famous tembusu appears on Singapore's $5 note.
banyanfig|Tropical Asia to Australia|Roots drop from its branches and grow into new trunks.
camphor|Sumatra, Borneo and Peninsular Malaysia|Its trunk holds crystals of camphor, traded for over a thousand years.
tualang|Peninsular Malaysia, Borneo and Sumatra|Can grow over 80 m tall. Giant honey bees hang dozens of nests from its branches.
lovi|Southeast Asia|Its cherry-like fruit is tart when red and sweeter when dark.
angsana|Southeast Asia to the Pacific|Its yellow flowers all open on the same day, then carpet the ground.
pulai|Southeast Asia|Its branches grow in tiers like a pagoda. Its light wood was used for school slates.
rajah|Mount Kinabalu and Mount Tambuyukon in Borneo|Its huge pitchers can hold over 3 litres. Treeshrews feed on its nectar.
sundew|Tropical Asia and Australia|Sticky drops on its leaf hairs trap small insects, which the leaf digests.
moringa|Northern India|Called the drumstick tree for its long pods. Its leaves are rich in nutrients.
ixora|Southern India and Sri Lanka|Butterflies love its flower clusters, and children sip the nectar.
noni|Southeast Asia to the Pacific|Its knobbly fruit smells strongly when ripe and is used in traditional remedies.
shorea|Peninsular Malaysia, Sumatra and Borneo|Flowers in mass events every few years, together with much of the forest.
tulsi|Indian subcontinent|Grown in courtyards across India and sacred to Hindus.
tea|Southern China and the eastern Himalayas|Green, black and oolong tea all come from the leaves of this one shrub.
mum|China|A symbol of autumn, it appears on the seal of Japan's emperor.
ginseng|Korea and northeast China|Its forked root grows for several years before harvest.
lotus|Southern Asia to northern Australia|Its leaves shed water and dirt, an effect named after it.
peony|China|Grown in China for over 1,500 years and called the king of flowers there.
neem|Indian subcontinent|Its twigs have long been used as toothbrushes, and its seed oil repels insects.
deodar|Western Himalayas|A cedar whose name means "timber of the gods".
ginkgo|China|The last species of a group over 200 million years old. Some trees survived the Hiroshima bombing.
fig|Southeast Asia to Australia|Each kind of fig is pollinated by its own tiny fig wasp.
shiso|Eastern Asia|Its leaves turn umeboshi plums red.
wasabi|Japan|Grows in cool mountain streams. Most "wasabi" outside Japan is horseradish.
moss|Northern Hemisphere and beyond|One of the tallest mosses. Its stems were once woven into baskets.
ajisai|Japan|Its flowers turn blue in acid soil and pink in alkaline soil.
azalea|Southern Japan|A favourite for bonsai that flowers late, in the fifth month.
momiji|Japan, Korea and China|Its leaves turn red in autumn, when people travel to see them.
pine|Coasts of Japan and Korea|Tolerates salt spray, so it was planted as a windbreak along coasts.
wisteria|Japan|Its flower chains can hang over a metre long.
tsubaki|Japan, Korea and China|Its flowers fall whole, and its seed oil was used to care for hair.
sakura|Japan, Korea and China|Cherry blossom viewing, hanami, has been a Japanese tradition for over a thousand years.
saba|The Philippines and Southeast Asia|A cooking banana, best fried or in desserts.
lithops|Southern Africa|Pairs of fat leaves look like pebbles. Light enters through clear windows on top.
aloe|Arabian Peninsula, now grown worldwide|Its thick leaves are full of water-storing gel.
tumbleweed|Eurasia, spread to the Americas|When dry, it snaps off and rolls in the wind, scattering seeds.
pricklypear|Mexico|Its pads and red fruit are eaten. Insects on it gave the red dye cochineal.
agave|Mexico|Flowers once after decades, sending up a stalk up to 8 m tall, then dies.
welwitschia|Namib Desert|Grows only two leaves in its whole life, which can last over a thousand years.
acacia|Africa and the Middle East|Its flat crown and paired thorns are typical of the African savanna.
datepalm|Middle East and North Africa|Grown for its fruit for over 6,000 years.
boswellia|Arabian Peninsula and the Horn of Africa|Its resin is frankincense, traded along ancient incense routes.
baobab|Africa|Its swollen trunk stores water, and some trees live over 1,000 years.
heliconia|Central and South America|Hummingbirds pollinate its claw-like bracts.
bromeliad|Central and South America|Its leaves form a cup of water that tiny frogs and insects live in.
cecropia|Tropical Americas|Ants live in its hollow stems and defend it from vines and leaf eaters.
passionflower|South America|Missionaries saw symbols of the Passion in its flowers, hence its name.
victoria|Amazon basin|Its floating leaves can reach 3 m across and hold up a small child.
orchid|Central and South America|Once so prized that collectors stripped whole wild populations.
kapok|Tropical Americas and West Africa|Its pods hold silky fibre once used to stuff life jackets.
brazilnut|Amazon rainforest|Agoutis bury its seeds, and only large bees can open its flowers.
rubber|Amazon basin|Its milky latex is natural rubber. Seeds taken to Asia started Malaya's rubber estates.
socratea|Central and South America|Stands on stilt roots. The idea that it walks towards light is a myth.
ampullaria|Borneo, Sumatra, Peninsular Malaysia and Singapore|Its pitchers sit on the forest floor and catch falling leaves as food.
gracilis|Southeast Asia|A slender pitcher plant common on open, wet ground.
mirabilis|Southeast Asia to Australia|The most widespread pitcher plant species.
screwpine|Coasts from Southeast Asia to the Pacific|Its leaves are woven into mats and its fruit is eaten.
bakau|Mangroves from East Africa to the Pacific|Its long seedlings drop like darts and can plant themselves in mud.
sago|New Guinea and Southeast Asia|Its trunk is packed with starch, which becomes sago flour.
bicalcarata|Borneo|Two fang-like spurs hang over its mouth, and ants live in its hollow tendrils.
rafflesiana|Borneo, Sumatra and Peninsular Malaysia|Its upper pitchers draw flying insects with nectar and scent.
ramin|Peat swamps of Borneo, Sumatra and Peninsular Malaysia|Protected after heavy logging for its pale timber.
jelutong|Southeast Asia|Its latex was once used to make chewing gum.
rhodo|Mount Kinabalu in Borneo|One of many rhododendrons on Kinabalu's slopes.
treefern|Southeast Asia|A tree fern up to 15 m tall, from a group that grew alongside dinosaurs.
usnea|Worldwide|Not a plant but a lichen, a fungus and an alga living together. It needs clean air.
gingerm|Southeast Asia|A wild ginger whose flowers rise from the forest floor.
balsam|Mount Kinabalu in Borneo|Its seed pods burst when touched, flinging seeds.
mossoak|East and Southeast Asia|A stone oak whose acorns feed many forest animals.
moonbell|Invented for Rootbound|Its glow is made up, inspired by real highland bellflowers.
cloudpitcher|Mount Kinabalu in Borneo|Hybrids form where the rajah and villosa pitcher plants grow together.
betung|Southeast Asia|A giant bamboo up to 30 m tall, whose shoots are eaten.
maidenhair|Worldwide|Water runs straight off its leaves. Adiantum means "unwetted".
begonia|Limestone hills of Southeast Asia|Many species grow on a single limestone hill and nowhere else.
elephant|Tropical Asia to Australia|Its huge leaves channel rain down to the plant's base.
hoya|Southeast Asia to Australia|Its star-shaped flowers look made of wax and drip nectar.
caveviolet|Africa and Asia|Some species grow just one leaf for their whole life.
karstfig|The tropics|Its roots grip bare limestone and follow cracks deep into the rock.
glowvine|Invented for Rootbound|Its glow is made up. Real glowing fungi light up rotting wood in Asian forests.
cycad|Tropical Asia and Australia|Cycads have changed little since the age of dinosaurs.
slipper|Southeast Asia|Its pouch traps visiting insects, which squeeze past the pollen to get out.
cloudberry|Arctic and northern bogs|Its amber berries are prized in Scandinavia.
dwarfbirch|Arctic and subarctic|Stays under a metre tall, so snow protects it in winter.
reindeer|Arctic and northern forests|A lichen that is the main winter food of reindeer.
cottongrass|Northern bogs|Its white tufts carry its seeds on the wind.
arcticpoppy|The Arctic|Its flowers follow the sun, warming their centres for insects.
larch|Siberia|The world's most northerly tree, a conifer that drops its needles in autumn.
arcwillow|The Arctic|A willow that hugs the ground, rarely taller than 15 cm.
rowan|Siberia|Its red berries feed birds through the winter.
stonepine|Siberia|Its seeds are Siberian pine nuts. Nutcrackers bury them and plant new forests.
horsetail|Europe and North America|Its stems are full of silica and were used to scour pots.
clubmoss|Worldwide|Its relatives grew into giant scale trees in the coal swamps.
zamia|The Caribbean and Florida|A small cycad whose roots host bacteria that fix nitrogen.
liverwort|Worldwide|Among the earliest land plants. It spreads with tiny cups of buds.
seedfern|Fossil, Permian southern continents|Its fossils across southern continents helped prove continental drift.
wollemi|Wollemi National Park, Australia|Known only from fossils until 1994, when fewer than 100 wild trees were found.
monkeypuzzle|Chile and Argentina|Sharp leaves cover its branches like scales, and trees may live over 1,000 years.
dawnredwood|Central China|Known only as a fossil until living trees were found in the 1940s.
lepido|Fossil, Carboniferous coal swamps|Grew up to 40 m tall. Its remains formed much of the world's coal.
catsugi|Japan|Japanese cedar is Japan's national tree, and some on Yakushima may be over 2,000 years old. The cats are Rootbound's own.
campion|Arctic and high mountains|The real moss campion forms tight cushions that trap warmth. Its giant form is Rootbound's own.
kangaroopaw|Western Australia|Its fuzzy tubular flowers look like a kangaroo's paw, and honeyeaters push their heads inside for nectar.
flannel|Eastern Australia|The leaves and flowers are covered in soft white hairs that feel like flannel cloth.
desertpea|Arid Australia|Sturt's desert pea has blood-red flowers with a black eye-like boss, and seeds that wait years for rain.
spinifex|Arid Australia|Spiky spinifex grass grows in rings, and its resin was used by Aboriginal people as a strong glue.
bottlebrush|Australia|The red flower spikes look like bottle brushes and are made of long stamens that birds feed from.
emubush|Australia|Emu bushes have tube flowers rich in nectar, and emus eat the fruit and spread the seeds.
wattle|Australia|Golden wattle is Australia's national flower, and it fixes nitrogen to enrich poor soil.
mallee|Southern Australia|Mallee eucalypts grow several stems from a woody lignotuber that survives fire underground.
flametree|Northern Australia|The flame tree drops its leaves and bursts into scarlet flowers just before the rains come.
banksia|Australia|Banksia cones need fire to open and release their seeds. This giant form is Rootbound's own.
eelgrass|Coasts of the northern hemisphere|Eelgrass is a true flowering plant that lives underwater and shelters young fish and crabs.
glasswort|Salt marshes worldwide|Glasswort stores salt in its fleshy stems and turns red in autumn. Its tips are eaten as sea asparagus.
sealavender|Coasts and salt marshes|Sea lavender covers salt marshes in a purple haze each summer and feeds bees and butterflies.
beachglory|Tropical beaches|Its long runners hold shifting sand together, and its morning-glory flowers open pink and wither by afternoon.
mangfern|Tropical coasts|The mangrove fern is one of the few ferns that can grow in salty, tide-washed mud.
seaoats|Atlantic coast of North America|Sea oats trap blowing sand and build the dunes that protect the shore from storms.
avicennia|Tropical coasts|Grey mangroves send up pencil-like roots called pneumatophores to breathe in waterlogged mud, and leaves excrete salt.
sonneratia|Indo-Pacific coasts|Mangrove apple trees bloom at night, and bats and moths pollinate their pom-pom flowers.
sheoak|Australia and Southeast Asia|Casuarinas look like pines but have jointed twigs. They fix nitrogen and grow well on salty coastal sand.
neptune|Mediterranean Sea|Neptune grass is a seagrass that forms meadows thousands of years old. This giant form is Rootbound's own.
swordfern|Western North America|A single western sword fern can hold dozens of fronds, which stay green all winter in the rainforest.
redsorrel|Pacific Northwest|Redwood sorrel leaves fold down in direct sun like tiny umbrellas, and it carpets redwood forest floors.
trillium|North America and Asia|Everything on a trillium comes in threes. Ants carry its seeds away, which spreads it across the forest.
salal|Pacific coast of North America|Salal berries and glossy leaves feed deer, bears and birds, and it was an important food for coastal peoples.
huckleberry|Western North America|Huckleberries grow wild in the mountains and have resisted every attempt to farm them.
skunkcabbage|Pacific Northwest|It makes its own heat in early spring, melting snow around itself, and smells strongly to attract flies.
douglasfir|Western North America|Douglas firs can live over 1,000 years and grow more than 90 m tall, and their cones have little mouse-tail bracts.
hemlock|Pacific Northwest|Western hemlock seedlings grow happily in deep shade, often on rotting logs called nurse logs.
bigleafmaple|Pacific coast of North America|Its leaves can be as wide as a dinner table, and mosses and ferns cover the branches.
sequoia|California coast|Coast redwoods are the tallest trees in the world, growing over 115 m. This giant form is Rootbound's own.
edelweiss|European Alps|Its flower is covered in woolly hairs that protect it from cold, dry air and strong sun.
gentian|Mountains worldwide|Alpine gentian flowers are a deep blue that appears almost unreal against the rocks and snow.
saxifrage|Mountains of the northern hemisphere|The name means rock-breaker. It grows in cracks and cushions among stones above the tree line.
snowlotus|Himalaya and Tibet|Snow lotus is wrapped in a ball of pale hairs and blooms near the snow line, and is used in traditional medicine.
vegsheep|New Zealand mountains|Vegetable sheep form woolly cushions that look like sheep from a distance, and are actually clusters of tiny daisies.
primula|Himalaya and Alps|Primulas flower as the snow melts and their blooms can survive a frost on the same night.
himjuniper|Himalaya|Himalayan juniper grows at some of the highest altitudes of any tree, and its smoke is burnt as incense.
himbirch|Himalaya|Himalayan birch bark peels in papery sheets and was used as paper to write sacred texts.
polylepis|Andes|Polylepis forests grow higher than any other trees in the world, with papery red bark that traps warmth.
bristlecone|Western North America|Great Basin bristlecone pines live for thousands of years. This giant form is Rootbound's own.
lavender|Mediterranean|The scented oils in lavender flowers attract bees and are used for perfume and calming teas.
rosemary|Mediterranean|Rosemary's needle-like leaves hold oils that keep the plant from drying out and give it a piney scent.
cistus|Mediterranean|Rock roses sticky with resin burst into flower after fires and their seeds wait for the heat.
restio|South Africa|Restios look like reeds and are the signature plants of the Cape's fynbos, the smallest and richest floral kingdom.
pelargonium|South Africa|Most garden geraniums come from Cape Pelargonium species brought to Europe in the 1600s.
erica|South Africa|The Cape has more than 600 species of heath, more than anywhere else, and many are pollinated by sugarbirds.
corkoak|Western Mediterranean|The bark of cork oak can be stripped every nine years without harming the tree, and it grows back thicker.
carob|Mediterranean|Carob pods are sweet and were once used to weigh gold, which is the origin of the word carat.
aleppo|Mediterranean|Aleppo pine cones stay closed for years, then open in the heat of a fire to release seeds.
olive|Mediterranean|Olive trees can live for more than a thousand years and sprout again from their roots after fire. This giant form is Rootbound's own.
naupaka|Pacific islands|Naupaka flowers look like half of a flower, with a story that says two lovers were split apart.
hibiscus|Pacific islands|The Hawaiian yellow hibiscus, ma'o hau hele, is the state flower of Hawaii.
lavacactus|Galapagos Islands|Lava cacti are the first plants to grow on bare black lava, living in tiny cracks.
hapuu|Hawaii|Hawaiian tree ferns uncurl fronds from fuzzy golden crosiers, and grow in the wet volcano forests.
silversword|Hawaii|The silversword blooms once after decades, then dies, and its silver hairs reflect harsh volcanic sun.
lichencrust|Volcanic rock worldwide|Lichens are a partnership of fungus and algae, and they are the first to turn bare lava into soil.
scalesia|Galapagos Islands|Scalesia is a daisy that grew into a tree on the Galapagos, an example of an island plant that has changed shape.
koa|Hawaii|Koa trees were used to build canoes, and the leaves are flat leaf stalks, not true leaves.
sandalwood|Pacific and Indian Ocean|Sandalwood is a root parasite that borrows from nearby trees, and its heartwood is prized for scent.
opuntia|Americas|Prickly pear pads are eaten as nopales, and its red fruit is called tuna. This giant form is Rootbound's own.
coneflower|Central and eastern North America|Purple coneflowers have spiky centres that goldfinches eat from in autumn, and it is used in herbal tea.
blackeyed|North America|Black-eyed Susans bloom in the summer sun, and their seeds feed finches over winter.
compass|North American prairies|Compass plant leaves face north and south, edge-on to the midday sun, and its roots go as deep as 4 m.
prairiesmoke|North America|Prairie smoke flowers turn into feathery pink plumes, and look like a haze of smoke on the grass.
milkweed|North America|Milkweed is the only food of monarch caterpillars, and its milky sap is poisonous to most animals.
switchgrass|North America|Switchgrass roots reach over 3 m and hold prairie soil through drought and fire.
cottonwood|North America|Its seeds ride long white fluff, and the leaves shiver in the slightest breeze on flat stalks.
bluestem|North American prairies|Big bluestem, called turkeyfoot, can grow over 2 m tall, and its roots help build the deep dark prairie soil.
osage|Central North America|Osage orange hedges were planted across the plains as natural fences before barbed wire was invented.
buroak|North America|Bur oaks have thick bark and survive prairie fires that kill other trees. This giant form is Rootbound's own.
sealettuce|Coasts worldwide|Sea lettuce is a green seaweed so thin it is almost transparent, and it is eaten in salads and soups.
sargassum|Atlantic Ocean|Sargassum drifts across the Atlantic, floating on little gas bladders, and shelters its own community of animals.
coralline|Seas worldwide|Coralline algae build hard pink crusts of lime that are like reefs and help cement coral together.
dulse|North Atlantic and Pacific|Dulse is a red seaweed that is eaten raw, dried or fried, and it tastes savoury and slightly smoky.
seagrapes|Tropical Atlantic coasts|Sea grape trees grow right on sandy beaches, and their round leaves and grape-like fruit tolerate salt spray.
seapalm|Pacific coast of North America|The sea palm looks like a tiny palm tree and clings to wave-crashed rocks, bending in the surf.
bullkelp|Pacific coast of North America|Bull kelp can grow 25 cm a day and has a hollow stalk with a gas-filled float on top.
rockweed|North Atlantic|Rockweed covers rocks on the shore, and its floating bladders lift it in the water when the tide comes in.
elkhorn|Caribbean Sea|Elkhorn coral grows in antler-shaped branches in the waves, and is a vital part of Caribbean reefs.
giantkelp|Pacific coast of the Americas|Giant kelp can grow more than half a metre a day and form forests over 45 m tall. This giant form is Rootbound's own.
dandelion|Eurasia, now worldwide|A dandelion grows in cracks in the pavement, and each seed has its own parachute.
plantain|Eurasia, now worldwide|Plantain thrives on trampled paths and its leaves are used as a first-aid wrap for stings.
buddleia|China, now in cities worldwide|Butterfly bush grows on old walls and rail tracks, and its flowers attract butterflies and bees.
creeper|Eurasia and North America|Virginia creeper climbs walls with sticky pads and turns brilliant red in autumn.
pavemoss|Worldwide|Silvery bryum moss grows in pavement cracks and can dry out completely and revive in the rain.
bostonivy|East Asia, now in cities|Boston ivy covers brick walls, cooling the building in summer and turning scarlet in autumn.
treeheaven|China, now worldwide|The tree of heaven grows quickly in poor soil, even in concrete cracks, and each tree makes thousands of seeds.
londonplane|Cities worldwide|London plane trees shed bark in patches to rid themselves of soot, which is why they were planted in smoky cities.
ivylamp|Europe and Asia|English ivy climbs trees and walls and flowers late, when few other plants do, feeding bees and wasps.
kudzu|East Asia and southeastern United States|Kudzu can grow 30 cm in a day and covers trees, poles and buildings. This giant form is Rootbound's own.`.split('\n').reduce((o,l)=>{const[k,r,t]=l.split('|');o[k]={r,t};return o},{});
if(G21ON)Object.assign(PINFO,{"kakadu": {"r": "Northern Australia", "t": "The Kakadu plum has more vitamin C than almost any other fruit, and Aboriginal Australians have eaten it for thousands of years."}, "mantaly": {"r": "Madagascar", "t": "Its branches grow in flat, regular layers, so the whole tree looks like a stack of open umbrellas."}, "haritaki": {"r": "India and Southeast Asia", "t": "Haritaki fruit is one of the three fruits of the Ayurvedic triphala medicine, used for over two thousand years."}, "bahera": {"r": "India and Southeast Asia", "t": "Bahera is the second fruit of triphala. Folk tales say demons live in its branches."}, "sericea": {"r": "Southern Africa", "t": "Its leaves are covered in fine silver hairs that shimmer in the wind. The winged pods turn pink and red."}, "idigbo": {"r": "West Africa", "t": "Idigbo grows very fast and straight. Its pale timber is used for doors, furniture and boats."}, "crocodile": {"r": "India and Southeast Asia", "t": "Its bark breaks into deep square plates like crocodile skin, and survives forest fires. It stores water in the trunk."}, "bullet": {"r": "Caribbean and Central America", "t": "Bullet tree wood is so hard that it was used for railway sleepers. The small fruit has two horns."}, "limba": {"r": "West and Central Africa", "t": "Limba has pale, straight trunks and winged seeds that spin to the ground like tiny helicopters."}, "arjuna": {"r": "India and Sri Lanka", "t": "Arjuna grows beside rivers, and its bark is a traditional medicine for the heart. This giant form is Rootbound's own."}});
const SECRES=['rimba','gaia','mire','cloudweaver','livingmtn','campion','trex','oasis','driftbloom','windmill','tidewalker','hollowredwood','mandrake','dragonblood','tallgrass','skyroot','tatzelwurm','umibozu'];
/* species names: italic Genus species; ranks, spp. and sp. stay upright; the game's invented plants say so */
const GSCIX={cloudpitcher:'<i>Nepenthes rajah</i> × <i>N. villosa</i>',moonbell:'Fictional species, based on bellflowers (<i>Campanula</i>)',glowvine:'Fictional species',rimba:'Fictional species, based on pitcher plants (<i>Nepenthes</i>)',gaia:'Fictional species',mire:'Fictional species',cloudweaver:'Fictional species',livingmtn:'Fictional species',trex:'Fictional species',catsugi:'<i>Cryptomeria japonica</i>, with fictional cats',oasis:'<i>Phoenix dactylifera</i>, in a fictional form',driftbloom:'Fictional species, based on <i>Rafflesia</i>',meranti:'<i>Shorea</i> spp. with <i>Tetrastigma</i> vines and <i>Rafflesia arnoldii</i>',merantiB:'<i>Shorea</i> spp. with <i>Tetrastigma</i> vines and <i>Rafflesia arnoldii</i>',merantiF:'<i>Shorea</i> spp. with <i>Tetrastigma</i> vines and <i>Rafflesia arnoldii</i>'};
function gSci(s){if(!s)return'';return s.split(' ').map(w=>w==='x'?'×':w).map(w=>/^(spp\.|sp\.|family|×)$/.test(w)||/idae/.test(w)||/^\(/.test(w)?w:`<i>${w}</i>`).join(' ').replace(/<\/i> <i>/g,' ')}
const gPSci=k=>GSCIX[k]||gSci(P[k]&&P[k].sci);
const gPSciT=k=>gPSci(k).replace(/<[^>]+>/g,'');

