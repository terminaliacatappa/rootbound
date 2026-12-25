# Findings from the tidy-up (not fixed on purpose)

The tidy-up changed no behaviour. These are things noticed while reading; each is a candidate for a separate,
deliberate change.

1. **Placeholder texts shown to players**: `POT_SEC.regent` potentials 2 and 3 read "Nothing yet (placeholder)."
2. **Starting gift in a wrapped app**: `dailyGift()` would pay 50,000 Seeds in any non-github.io host
   (see APK-NOTES.md). Harmless today, a problem for an APK.
3. **`index.test.html`** in the repo root is an old copy of the game (about 2 MB) that differs from `index.html`
   and is not referenced anywhere. Probably safe to delete.
4. **Dead code**: `function sfx(){}`, `function mouth(){}` (no-ops), the `S.legacy` sound path, the
   unused stage twists `budget`, `drought`, `surge`, and `KETFORCE` (a test switch read through `typeof`).
5. **Duplicate definitions**: `pieces()` exists twice (inside `ART` and as a global in `draw-helpers`) and helper
   names like `PI`, `H`, `hx2`, `mix`, `ell`, `poly` are redefined inside many art blocks. This is safe because
   each is inside its own function scope, but it makes searching noisy.
6. **Random home screen**: after World 10 the home screen picks the ascension menu or the normal one at random
   (plus the 15% Overture); this made screenshot comparisons noisy, not a bug.
7. **Late-game battle nondeterminism**: in a seeded test, stage 159 (the World 20 final boss) and sometimes stage 71 give slightly
   different results between two runs of the SAME build. Something in that fight uses real time. Not new.
8. The Telegram SDK, Google Fonts and the github.io host name are hard-coded (see APK-NOTES.md).
