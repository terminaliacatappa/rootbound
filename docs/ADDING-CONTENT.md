# Adding content

Everything below was learned from how Worlds 4 to 21 were added. For each new thing, search the code for the
newest equivalent (for example `g21` / `G21` for a garden, `W21`/`E21` for a world) and copy every place it
appears. Search with the key you are adding afterwards, to make sure nothing was missed.

Rules that every addition follows:

- **Do not change balance, art or text of existing things** while adding something new.
- **Old saves must keep loading** (see SAVE-FORMAT.md).
- Add a new world's last stage to `WORLDEND`: each world cleared gives every plant a blanket stat bonus.
- Every secret plant has its own drop rate and its own pity counter; secrets never share one slot.
- Plant descriptions describe what the plant does now, never earlier builds.

## A new plant

1. **Card**: add an entry to `UNITS` (file `units`), in the push for its garden. Fields: `k` key, `n` name, `sci`,
   `tier` (rare, epic, mythic, secret), `role`, `cost`, `hp`, `atk`, `rng`, `spd`, `rate`, `cd`, `fx` (special
   effects), `d` text, a garden flag such as `g21:1`, and for Mythics `maxPotential`. Mythics also have `B`
   and `F` versions (flowering, fruiting) that share the base key's potential.
2. **Art metadata**: `AMETA[key] = {hb: hit-box height, ps: portrait scale, lc: leaf colour, proj: projectile colour}`.
3. **Drawing**: a piece builder `(t, w, a, opts) => [pieces]` in that garden's `G<n>ART.PL`, then make sure
   the registration line for that garden (`for(const k in G<n>ART.PL) DRAW[k] = ...`) covers it. Only plants
   that have a `DRAW` entry enter the Seed Pod pool (`hasArt`).
4. **Garden strength**: the garden multiplier loop (search `const pm=`) scales stats of new gardens. The push
   for the new plants must come before that loop.
5. **Seed Pods**: the banner entry `BN`, its pity object `S.gacha<N>`, `g<N>open` (what unlocks it) and the
   milestone gift (`dailyGift`).
6. **Texts**: `POT_TXT`/`POT_SEC` (potentials), `SECINFO` (secret pages), `ICB` (icon crop box), `DOES`/tags
   come from `fx` automatically.
7. **Grove**: a group in `GROUPS` (`ks` list), real-world notes in `PINFO`, visitors in `VISRAW`, weather
   visitors in `WXRAW`, visitor marks in `VFX`, species line in `GSCIX`.
8. **Patch notes**: a new entry at the top of `NOTES`; bump `BUILD`.

## A new enemy (human)

1. `H[key] = {n, hp, atk, rng, spd, rate, bounty, drawAs?, scale?, fx, boss/final/big flags}` in `humans`
   (or pushed later for a world's block, like the World 21 `Object.assign(H, {...})`).
2. Its drawing: a function in that world's art file (`W<n>ART.HUM` or the enemy kit `E<n>`), registered in
   `DRAW`, with head position/hat data for injuries (`ART.HMAP`).
3. Per-type caps in `TYPEMAX`, special behaviour in the world's signature tick (`s2Tick` for Worlds 16 to 21,
   `e15Tick` for World 15), area attacks in `AREA`.
4. Use it in a stage's wave list.

## A new stage or world

1. `STAGES.push(...)`: eight stages, `world: n`, a mini boss (`boss:'key'`) and a final boss
   (`STAGES[last].final = 'keyX'`). Wave rows are `{e, at, ev, max}`. Twist modifiers are the `mods` list
   (see `MODS`, `modSetup`).
2. World name in `NWN`, stage names, difficulty multiplier `m` (apply the world multipliers near the end of `stages`).
3. Background and base: add `BG<n>` to `NBG` (Worlds 12+) or the per-world `bg`/`base` for earlier worlds.
4. Music: a track for `'w'+world` in `MUS`.
5. `WORLDEND`: add the world's last stage index.
6. Unlocks: stage picker (`stagePick`), world clear reward (`end`, `dailyGift` retroactive flag), Grove world
   opening (`gWorldOpen`), Grove sizes/prices (`GRUN`).
7. Test: first clear, a save that already cleared everything, and a fresh save.

## A new secret or Mythic power

Secrets are plants with `tier:'secret'` and their own behaviour code: a numbers object (`SEC13`, `SEC15`...),
a tick function called from `upd` (through `fireTick`), a draw function called from the battle draw, an
Ancient form overlay (`tree-rings`, `ANC`) and a Grove entry. The Mythics of Gardens 15 to 21 are in
`mythic-powers` (`m2Tick`/`m2Draw`). Copy the closest existing one.

## A new screen or setting

Add the markup to `src/html/body.html`, style to `src/css/game.css`, wire the button where the other buttons
are wired (see `ui-core`), switch to it with `show(id)`, and make `show()` stop anything the old screen runs.
