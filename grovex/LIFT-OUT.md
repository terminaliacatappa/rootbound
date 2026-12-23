# Grove X: what depends on Rootbound

Grove X is a drawing layer. It has no rules and no save of its own: the Grove's progress is the game's normal `S.grove` save.

## Files
- `gx.js`: the loader/drawing layer. About 4 KB. Loaded only when Grove X is opened.
- `index.json`: which habitat sheet holds each plant, and which habitats have sheets.
- `<habitat>.json` + `<habitat>0.webp`: one sprite sheet per habitat (mg sr kg gc ps ea cf). The json lists every sprite's rectangle and its ground anchor.
- The painter (realistic plant/animal code and `export.js`) is NOT in the repo. It lives in the project files (`rootbound/groveX/painter/`). It paints a habitat offline into the sheets above.

## The one interface (what a separate game must supply)
`GROVEX(host)` takes `host = {base, v, dirty()}` (sheet folder URL, cache-bust version, "repaint the cached layer").
It returns `{plant(key,u,bb), crit(a,v,s), close()}`:
- `plant(key,u,bb)`: key = plant id, u = on-screen scale, bb = the plant's current-art box `{y0}` (negative height above the ground). Returns `draw(c,X,Y)` or null.
- `crit(a,v,s)`: a = the visitor's live state `{t, mv, mov}` (t seconds, mv move type g/c/f/a/w, mov 0 still, 1 walking, 3 flying), v = visitor `{id, g (habitat id), sz (size in Grove units), morph}`, s = zoom. Returns `draw(c)` (origin at the feet, faces right) or null.
Null always means "draw the normal art", so a missing sheet or sprite never breaks anything.

## Where Rootbound calls it (patch p40_grovex.py)
`gDrawPlant`, `gDrawActs`, `groveStop` (close), Settings (the 10-tap line), plus `gxStart/gxClose` glue. Everything else in the Grove (rules, shop, Well, Compendium, saving) is untouched.

## Hard to move
- Sprites are matched by Rootbound plant keys (`mangrove`, `ketapang`...) and visitor ids (`mg0`...), by name or scientific name. A new game needs its own map.
- Plant size comes from the current art's box, so a game needs that height per plant.
- Growth stages, forms (B/F), cultivars and colour morphs reuse one sprite or fall back to the current art.
- Painting is slow (about 1 min per habitat offline), so sheets must be pre-painted; the code cannot paint live on a phone.
- The painter code was written as one preview page; its registry names (`registry.js`) are the source of the habitat lists.

## Secrets (grovex/sec/)
Painted-3D secret sprites: `sec.json` (frame counts and sizes) plus one WebP strip per secret (`<key>.webp`, frames side by side). `gx.js` loads a strip only when that secret is drawn in Grove X and falls back to the paper art if it is missing or fails. Hooks: `GXH.a.secret(...)` in `gDrawPlant`, `GXH.a.res(...)` in `gDrawRes`. Painter source is not in this repo.
