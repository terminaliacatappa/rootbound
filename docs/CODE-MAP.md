# Code map

Rootbound is a canvas game written in plain JavaScript with no framework and no build step beyond
joining files. This page explains how the code is arranged. The list of every source file is in
[SECTIONS.md](SECTIONS.md).

## The one rule to remember: one script, one scope

The whole game runs as a single `<script>` whose body is wrapped in one block `{ ... }`. The files in
`src/js/` are **not modules**. `tools/build.py` writes them one after another into that block, so:

- A `const` or `let` in any file can be used by every later line, but **not** before the line that
  declares it has run. Top-level `function` declarations are hoisted inside the block, `const` is not.
  Moving a file or a block earlier can break the game at start-up.
- Names are block-scoped, not `window` properties. In a browser console you cannot type `S` or `UNITS`.
  Only the few things assigned to `window` (for example `window.TG`, `window.EGG`, `window.rgBack`) are
  global. The test tools add a temporary `window.__G` hook for the same reason.
- Several later files **wrap or replace** something defined earlier on purpose. Typical examples:
  `MUS.want` is wrapped by the Ketapang themes and by the ascension menu; `pull` and `groveStart` are
  re-assigned at the end of `field-notes`; `DRAW[key]` entries for Gardens 15 to 20 are overwritten by the
  second-version art. When you change a function, search for the name to see whether a later file
  wraps it.
- Two tables are **copied**: `P` is built once from `UNITS` + `AMETA` (`units`). Edit `UNITS` or `AMETA`
  above that line, never `P` later, and never expect a later change to `UNITS` to reach `P`.

## Layers, from the bottom up

(File names are `src/js/NN-<name>.js`; the numbers change when a file is added, so this page uses the names.)

1. **Data**: `core`, `units` (plants), `humans`, `stages`, `save` (the save object `S`).
2. **Audio**: `sound` (music `MUS`), `overture` (two recorded Ketapang themes), `sfx` (sound effects).
3. **Drawing and art**: `draw-helpers`, then one `art-*` file per world or garden (`art-garden2`,
   `art-world3`, ...). Art files only *add* entries (`DRAW`, `ART`, `AMETA`, `H`, backgrounds); they
   do not decide rules.
4. **Cards and screens**: `unit-build` (potentials and built stats), `ui-core` (screens, dialogs, gift codes,
   settings, tutorials), `ui-team-green`, `ui-pods` (build number, patch notes, Seed Pods).
5. **Battle**: `battle-visuals`, `ascension-menu`, `battle-engine`.
6. **The Grove**: `grove-data`, `grove-weather`, `grove-visitor-art`, `grove-visitor-marks`, `grove-rules`,
   `grove-view`, `grove-ui`, `wishing-well`.
7. **Later features**, appended build by build: `modes-and-twists` (flags, stage twists, Hard mode), the secrets
   and enemies of Worlds 12 to 21 (`art-reclaim`, `art-windmill`, `fire-banksia`, `ketapang-*`, `secrets*`,
   `enemies*`, `mythic-powers`), `tree-rings`, `canopy-*`, `end-scene`, `field-notes`, `regent`.
8. **Start**: the last line of the last file is `show('home')`.

## What happens at start-up

1. The browser loads `index.html`. A tiny first script starts loading the Telegram SDK **only** if the
   address says it was opened by Telegram (`window.tgReady` resolves to the Telegram object or `null`).
2. The main script runs top to bottom: builds the tables, reads the save, builds every sprite function,
   wires the buttons, then `show('home')`.
3. Heavy images (Grove X sheets, the end scene, the ascension-menu sprites) are **not** part of that run.
   They are fetched when the player opens that feature (see APK-NOTES.md).
4. After Telegram answers, the cloud save is compared with the local one (`syncCheck`) and then the daily
   gift runs.

## Main loop

- **Battle**: `frame(ts)` (`battle-engine`) runs on `requestAnimationFrame` while the battle screen is open.
  It calls `upd(dt)` (simulation, 1x/2x/3x/4x times per frame) then `render()`.
  `B` holds the whole battle: `B.us` plants, `B.them` humans, `B.fx` effects, `B.t` seconds, `B.water`.
  `hit()` is the central damage function. Plant powers come from each card's `fx` table and run in
  `abilities()`, `strike()` and the secret-specific tick functions called from `upd`.
- **Home** and **Grove** have their own animation loops (`homeStart`, `groveStart`) that stop when the
  screen changes (`show()` calls the stop functions).

## Naming habits (they are not enforced)

- Plant keys are lower case words (`ketapang`); `B`/`F` suffix = a second form (flowering/fruiting).
- `G<n>ART` = art for Garden n plants, `W<n>ART` = art for World n humans/background, `SEC...` = secrets.
- Grove functions start with `g` (`gDrawPlant`), Wishing Well with `w`, Canopy Climb with `cc`, Field
  Notes with `fn`, the ascension menu with `asc`.
- Tuning numbers for a feature are usually in one object near its code (`SEC15`, `SEC13`, `FN_TUNE`, `AREA`).

## Things in other folders

| Folder / file | What it is |
|---|---|
| `menu-ascension/` | Web Worker (`worker.js`) and painters for the home screen shown after World 10. |
| `endscene/` | End scene script, sprite atlases and tutorial pictures. Loaded on demand. |
| `grovex/` | Painted sprite sheets and loader for the realistic Grove look. Loaded on demand. See `grovex/LIFT-OUT.md`. |
| `ketapang-overture.mp3`, `ketapang-gamelan-colossus-v4.mp3` | The two recorded music themes. |
| `codes.json` | Hashed short gift codes (read at runtime on github.io). |
| `manifest.webmanifest`, icons | Web app manifest and icons. |
