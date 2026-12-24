# Save format

The whole save is one JSON object, `S` (declared at the top of `src/js/*-save.js`). It is written by `save()`.
**Old saves must keep loading**: the game starts from defaults and then does `Object.assign(S, savedJSON)`,
so a field that an old save lacks simply keeps its default or is created on first use. Never rename or
re-purpose a field; add a new one instead. Never delete an old save key.

## Where it is stored

| Place | Key | Notes |
|---|---|---|
| `localStorage` | `rootbound` (plain browser, slot 1) | The main copy. |
| `localStorage` | `rootbound_tg_<telegram user id>` (inside Telegram, slot 1) | Same JSON, one per Telegram user. |
| `localStorage` | `<key>_s2`, `<key>_s3` | Save slots 2 and 3 (slot 1 is the key itself, so no migration was ever needed). |
| `localStorage` | `<key>_slot` | Which slot is active (`'1'`, `'2'`, `'3'`). |
| `localStorage` | `<slot key>_bak` | One automatic backup of the save that was just displaced by a cloud copy ("Restore previous save" in Settings). |
| Telegram CloudStorage | `rootbound_0 .. rootbound_N`, `rootbound_n` | Telegram only. The JSON cut in 4000-character pieces; `rootbound_n` holds the piece count. Slots 2 and 3 use `rootbound_s2_`, `rootbound_s3_`. Backups use `rootbound_bak_`. |
| `sessionStorage` | `rbReload` | Stops the "new build, reload" check from looping. Not part of the save. |

Sync rules (`syncCheck`, in the save file): `S.syncTs` is the timestamp both sides last agreed on. A device
that never synced takes the cloud copy if it has no progress of its own. If both sides changed, the player
chooses; the side that loses is always backed up first.

## Main fields of `S` (not exhaustive)

| Field | Meaning |
|---|---|
| `seeds`, `sap` | The two currencies: Seeds (spent on Seed Pod pulls) and Saplings (spare-copy currency). |
| `inv` | The collection: `inv[cardKey] = {copies, pot, got}`. `copies` 1 to 8; potential `pot` = copies - 1 (0 to 7). Extra copies past 8 become Saplings. Mythic versions are stored under the base tree's key. |
| `team` | Chosen team (up to 10): `[{k: key, form?: 'flowering'|'fruiting'}]`. Old saves held plain strings; the loader converts them. |
| `clr` | Cleared stages: `clr[stageIndex] = 1`. Stage index = (world - 1) * 8 + (stage - 1). Almost every unlock is `S.clr[...]`. |
| `hclr`, `hstar`, `hchal` | Hard mode clears and stars. |
| `best`, `wins`, `losses`, `cleared` | Statistics and the last/best result. |
| `recs` | Recorded winning runs per stage for Auto play: `recs[stageIndex] = {team, ev, secs}`. |
| `gacha`, `gacha2` .. `gacha11` | Pity counters and history per Seed Pod banner (`gacha` = Standard, `gachaN` = Garden N). |
| `banner` | Banner shown on the pods screen. |
| `g2gift` .. `w11gift`, `g500`, `lastGift` | One-time milestone gifts already paid, and the date of the last daily gift. |
| `g2seen` .. `g21seen` | "New garden" notices already shown. |
| `grove` | The whole Grove: level `lv`, planted plants `pl`, features `ft`, visitors `vis`, Wishing Well data `wl`, `wp`, decorations `dp`, Auto-plant flags `ap`, sizes `gs`, backgrounds `bg`/`bgs`. Created lazily by `gst()`. |
| `cc` | Canopy Climb progress (best floor, daily data, clock offset). |
| `snd`, `mus`, `vSfx`, `vMus`, `gfx`, `shake`, `hstop`, `zoom` | Settings. `gfx` 0 to 3 = graphics quality (absent = automatic). |
| `tut11`, `tutHome`, `secretPick`, `redeemed` | Tutorials seen, the one-time free secret pick, redeemed gift codes. |
| `ts`, `syncTs` | Time stamps for cloud sync. |

For any field not listed, search the code for `S.<name>`; most are read with a fallback.

## Adding a field safely

1. Read it as `S.field||default` (or create it in a small helper like `gst()` does).
2. Write it back to `S` and call `save()`.
3. Test with an old save: load a save from an earlier build and check the new feature starts clean.
