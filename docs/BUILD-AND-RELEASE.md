# Build and release

## Layout

```
src/html/head.html   everything before <style>   (meta tags, the Telegram SDK loader)
src/css/game.css     the style sheet
src/html/body.html   the HTML skeleton (all screens and dialogs)
src/js/NN-name.js    the game, in the order the files must run
src/html/tail.html   what follows the script
index.html           BUILT from the above. Committed, because GitHub Pages and Telegram serve this file.
tools/               build, split and check scripts (developer tools, never shipped inside the game)
```

`index.html` is still **one self-contained file** (code + styles + markup). Images, workers and music are
separate files next to it, as before. Anything that needs a single file (a preview copy, a store wrapper) can
use `index.html` directly.

## Everyday work

```
python3 tools/build.py            # src/  ->  index.html
node tools/verify.js --syntax index.html     # parse check (needs: cd tools && npm i)
```

1. Edit the right file in `src/js/` (find it in [SECTIONS.md](SECTIONS.md) or [CODE-MAP.md](CODE-MAP.md)).
2. `python3 tools/build.py`.
3. Open `index.html` in a browser (a local server is better than `file://`, because the mp3 files, the
   worker and the Grove X sheets are fetched). For example `python3 -m http.server`.
4. Commit **both** the changed `src/` file and the rebuilt `index.html`.

## Releasing a new build

1. Bump `BUILD` in `src/js/*-ui-pods.js` (for example `'36.25'`). The page checks this string against the live
   file on github.io and reloads once when it differs, so every release needs a new value.
2. Add the entry at the top of `NOTES` in the same file: `["36.25", "what changed, in plain words"]`.
   Plant pages must describe current behaviour only, never earlier builds.
3. `python3 tools/build.py`, syntax check, play through a battle, a Seed Pod pull, the Grove.
4. Push `src/` and `index.html` to `main`. GitHub Pages publishes it; Telegram opens the same address.
5. If you changed a file that is fetched with `?v=BUILD` (Grove X, deco), the new BUILD busts the cache.

## Checking a change did not alter behaviour

Two scripts exist for refactors and for a "did this break anything" check:

| Script | What it proves |
|---|---|
| `node tools/verify.js old.html new.html` | Everything outside the script is byte-identical and the script parses to the same syntax tree. Only comments and blank lines may differ. Use it for pure tidy-ups. |
| `node tools/compare.js old.html new.html` | Runs both in headless Chromium with the same random seed: an old-style save after reload, 400 pulls, nine battles, a Grove auto-plant plan, console errors, load time. Needs Playwright and Chromium. Use it after any larger edit. |

## Rebuilding the split on a newer `main`

If somebody edited `index.html` directly (a patch script, a hot fix), do not merge by hand. Re-split:

```
git checkout <branch-with-tools>        # has src/ and tools/
git checkout main -- index.html         # take the newer built file
python3 tools/split.py                  # regenerates src/ and docs/SECTIONS.md (adds the comments again)
python3 tools/build.py /tmp/check.html
node tools/verify.js index.html /tmp/check.html     # must say OK
```

`split.py` finds each section by the text of its first line (`tools/sections.py`), so it keeps working when
line numbers move. If a new feature was pasted in as one big block it lands in whichever section it sits in;
add a row to `tools/sections.py` (a first-line anchor, a slug, a title and a description) to give it its own file.
`python3 tools/split.py --plain` splits without adding any comment, and `build.py` then reproduces the input
byte for byte.

## Generated comments

Comments that begin with `/*§` and `/*§§` are written by `split.py` from `tools/sections.py` and
`tools/notes.py`. Change the text **there**, not in the source files (a re-split removes and rewrites them).
Ordinary comments are never touched.
