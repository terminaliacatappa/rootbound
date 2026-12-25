/*§§ =========================================================================
   01. Core constants and helpers    (src/js/01-core.js)
   The game is ONE script, wrapped in a single block `{ ... }` (build.py
   writes the braces), so every const/let/function in every src/js file
   shares one scope. Order matters: a `const` is not usable before its
   line runs, and a few later files wrap or replace earlier functions on
   purpose. Here: $ (querySelector) and the world constants (battlefield
   width W, ground line GY, view height VH, player base x PB, enemy base
   x EB).
   ========================================================================= §§*/
/*§§
   CODE MAP (one script, one shared scope; see docs/CODE-MAP.md)
   01  core                       Core constants and helpers
   02  units                      Unit data (plants) and art metadata
   03  humans                     Human (enemy) data
   04  stages                     Stages, worlds and stage modifiers
   05  save                       Save game, cloud sync and save slots
   06  sound                      Music engine (MUS)
   07  overture                   Ketapang themes: Overture Easter egg and Colossus theme
   08  sfx                        Sound effects (SFX)
   09  draw-helpers               Drawing helpers, first plant pieces (PL) and the DRAW table
   10  art-core                   Art: paper cut-out sprites, humans and particles
   11  art-gacha                  Art: pull reveal, projectiles and max-potential effects
   12  art-plants30               Art: the first 30 plants
   13  art-world-marks            Art: ground strip and status marks
   14  art-humans                 Art: humans of World 1 and 2
   15  art-extra                  Art: Rajah pitcher, sundew, moringa, Rimbaroth and more
   16  art-world2                 Art: World 2 Golden Hill Estate
   17  art-garden2                Art: Garden 2 plants
   18  art-world3                 Art: World 3 Sakura Valley
   19  art-garden3                Art: Garden 3 plants
   20  art-world4                 Art: World 4 Dustwind Oasis
   21  art-garden4                Art: Garden 4 plants
   22  art-world5                 Art: World 5 Emerald Canopy
   23  art-garden5                Art: Garden 5 plants
   24  art-world6                 Art: World 6 Blackwater Swamp
   25  art-garden6                Art: Garden 6 plants
   26  art-worlds7-8              Art: Worlds 7 and 8
   27  art-gardens7-8             Art: Gardens 7 and 8 and their secrets
   28  art-worlds9-10             Art: Worlds 9 and 10
   29  art-gardens9-10            Art: Gardens 9 and 10 and their secrets
   30  art-cat-drift              Art: Neko-sugi cats and Drifting Bloom
   31  art-giant-meranti          Art: Giant Meranti (Rafflesia host tree)
   32  art-garden11               Art: Garden 11 plants and World 11
   33  art-gardens12-20           Art: Gardens 12 to 20 plants, first version
   34  art-humans12-20            Art: humans of Worlds 12 to 20
   35  art-backgrounds12-20       Art: animated backgrounds, Worlds 12 to 20
   36  art-gardens15-20-v2        Art: Gardens 15 to 20 plants, second version
   37  art-garden21               Art: Garden 21 plants and the card tables
   38  unit-build                 Potentials, built stats and portraits
   39  ui-core                    Screens, modals, gift codes, stage picker, settings, tutorials
   40  ui-team-green              Team, Greenhouse and plant detail pages
   41  ui-pods                    Build number, patch notes, Seed Pods (gacha)
   42  battle-visuals             Battle visuals: background, plant attack animations, bosses, home scene
   43  ascension-menu             Ketapang ascension menu
   44  battle-engine              Battle engine
   45  grove-data                 The Grove: groups and visitor data
   46  grove-weather              The Grove: weather and regional visitors
   47  grove-visitor-art          The Grove: visitor art
   48  grove-visitor-marks        The Grove: visitor marks and effects
   49  grove-rules                The Grove: rules, prices, state, habitat ground
   50  grove-view                 The Grove: camera, plant drawing, actors, taps
   51  grove-ui                   The Grove: plant pokes, sheets, Auto-plant
   52  wishing-well               The Wishing Well, cultivars and decorations
   53  screen-rotation            Screen rotation and viewport fixes
   54  modes-and-twists           Feature flags, stage twists, bosses, Hard mode
   55  art-reclaim                Art: Reclaim (wrecks become husks)
   56  art-windmill               Art: Windmill Walker (World 12 secret)
   57  fire-banksia               Burning plants and Banksia cones, enemy fire art
   58  ketapang-painter           The Ketapang painter (realistic tree renderer)
   59  ketapang-unit              The Ketapang unit (Apotheotic)
   60  art-neptune-sequoia        Art: Neptune ball, fibre pad, Sequoia falling
   61  secret-visuals             Shared potential visuals and the Tidewalker
   62  hollow-redwood             Hollow Redwood (Garden 14 secret)
   63  secrets13-14               Rules of the Tidewalker and Hollow Redwood
   64  art-secrets15-20           Art: the six secrets of Gardens 15 to 20
   65  secrets15-20-wrapper       Secrets 15 to 20: game wrapper
   66  secrets15-20-rules         Secrets of Gardens 15 to 20: numbers and behaviour
   67  enemy-kit                  Art: enemy kit and World 15 enemies
   68  enemies15-signatures       Worlds 15 to 20 enemies: signatures, area attacks, art
   69  enemies16-21               World 21 enemies and Worlds 16 to 21 signatures
   70  ancient-plants             Art: Mythic power art (Gardens 15 to 21) and plant effects
   71  mythic-powers              Mythic powers of Gardens 15 to 21
   72  necro-leaps                Necrollante leaps
   73  tree-rings                 Tree Rings, Ring Trial, Ancient forms, Heartwood shop
   74  canopy-climb               Canopy Climb: tables
   75  end-scene                  End scene (after World 20)
   76  canopy-ui                  Canopy Climb: screens and rules
   77  field-notes                Field Notes, Grove helpers and Snapshot
   78  regent                     The Regent (World 21 secret)
§§*/
const $=s=>document.querySelector(s);
const W=1500,GY=232,VH=300,PB=1410,EB=90;
