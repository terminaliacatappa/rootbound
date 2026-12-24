# What an Android app (APK) would need

Nobody is building the APK yet. This lists what the code assumes today, so a wrapper (for example a
WebView app or Capacitor) can be planned. Everything here comes from reading the code; none of it has been
tried inside a wrapper.

## Files and loading

- The game is `index.html` plus sibling files fetched at run time **by relative address**: `menu-ascension/worker.js`
  and its scripts, `endscene/*`, `grovex/*`, `grovex/deco/*`, `ketapang-overture.mp3`,
  `ketapang-gamelan-colossus-v4.mp3`, icons and `manifest.webmanifest`. Ship all of them in the app and serve
  them from one origin.
- Use an `http(s)://` origin that the wrapper provides (Capacitor uses `https://localhost`). **Do not load from
  `file://`**: `fetch()` of the mp3s and sheets, `new Worker('menu-ascension/worker.js')` and
  `OffscreenCanvas` workers are blocked or unreliable there. The code falls back gracefully when the
  worker fails (the normal home screen), but the music and the painted Grove need `fetch`.
- Fetched with `?v=BUILD` for cache busting: `grovex/gx.js`, `grovex/deco/*`. In an app, BUILD is fixed per install, which is fine.
- Size: about 2.3 MB for `index.html`, 31 MB `grovex/`, 6.7 MB `endscene/`, 4 MB of music.
- Memory: the painted Grove decodes large WebP sheets (about 150 MB peak on a phone). Test on a low-end device.

## Network use (everything must work offline except where noted)

| What | Where | Offline behaviour |
|---|---|---|
| Google Fonts (Fredoka) | `<link>` in `head.html` | Falls back to a system font. **Bundle the font file** for a stable look. |
| Telegram SDK | `head.html`, only if opened inside Telegram | Not loaded in an app. |
| Self-check for a newer BUILD | `ui-pods`, only when the host name ends in `github.io` | Never runs in an app. Updates come from the store instead. |
| Gift-code list `codes.json` | `ui-core` (`codeList`): `./codes.json`, then the github.io copy | Short codes need either the bundled file (stale) or network. Long signed codes check offline. |
| Canopy Climb daily clock | `canopy-ui` (`ccSync`): `HEAD` request to read the server date | Offline it uses the device clock with the last known offset. |
| Share links | End scene and Canopy Climb build `https://t.me/...?text=` links | Hard-wired to Telegram. Replace with the Android share sheet in an app. |

## Storage

- Saves live in `localStorage` (key `rootbound`, plus `_s2`/`_s3` slots). Android WebView keeps `localStorage`
  across restarts but it can be cleared by the system under extreme storage pressure and is removed on
  uninstall. For an app, consider mirroring the save to app-private storage (Capacitor Preferences or a file)
  and reading it back on start. The one function to wrap is `save()` plus the read at the top of `save`.
- Telegram CloudStorage code only runs when `window.TG` exists, so it is inert in an app. Cloud sync across
  devices would need a new back end (Google Play Games saved games, or your own).
- Slots and the backup key work unchanged.

## Sound

- All sound is Web Audio: `MUS` and `SFX` synthesise; the two Ketapang themes are fetched mp3s decoded with
  `decodeAudioData`. The `AudioContext` is created on the first `pointerdown`; Android WebView honours that
  when the first tap is a real touch. Make sure the WebView allows media playback without extra gesture
  settings.
- Music pauses when the page is hidden (`visibilitychange`). Keep that when the app goes to the background.

## Telegram-only parts

`window.TG` (see `save` and the top of `head.html`) gates: expanding the view, theme colours, safe-area insets
(`--tgT/--tgR/--tgB/--tgL` CSS variables), CloudStorage sync, `openTelegramLink`, and the cloud half of save
slots. Outside Telegram all of them are skipped. In an app, set the safe-area variables from the real insets
(Android 15 edge-to-edge) the same way `ins()` does.

## Back button

There is **no** `history`/`popstate` handling and no Telegram BackButton use. Screens are switched with
`show(id)`; each screen has its own on-screen Back button. On Android the system back button would close
the app. Add a handler that: closes an open dialog (`#modal`, `#detail`, `#gsheet`, `#gbook`), else asks the
battle to pause, else calls the screen's Back button (`#teamBack`, `#podsBack`, `#greenBack`, `#groveBack`),
and only on the home screen exits.

## Screen sizes and orientation

- Built for a **portrait phone**: viewport `width=device-width, user-scalable=no, viewport-fit=cover`.
  The battle field is a fixed 1500 x 300 unit world scaled to the canvas (`fit()`, zoom 0.3 to 1.6);
  the canvas pixel ratio is capped at 2 (1 on the lowest graphics setting).
- Tablets and landscape work through the same scaling, with letter-boxing; a rotation handler
  (`screen-rotation`) refits the canvases. Test foldables and very tall (21:9) screens.
- Lock orientation to portrait in the manifest if landscape is not wanted.

## Behaviours that would change in an app

1. **Starting gift**: `dailyGift()` pays a one-time 50,000 Seeds when `SKEY === 'rootbound'` and the host
   name does not end in `github.io`. That condition exists for private preview copies. In an app on
   `https://localhost` it would be true for every new player. Disable it (or key it to a build flag) before
   shipping.
2. **No real-money items exist** in the game; a store build needs no billing code.
3. Hard-coded owner links: the developer line in Settings and the Telegram share links (see above).
4. Performance: the game measures frame time and lowers graphics quality by itself (`GQ()`); it has a
   "Lowest" level for weak phones.

## Suggested path

1. Keep `index.html` as the single entry file (it is built from `src/`, see BUILD-AND-RELEASE.md).
2. Wrap it with Capacitor, copy `index.html` and the asset folders into `www/`.
3. Bundle the font, fix the starting gift condition, add the back-button handler and a save mirror.
4. Test on a real low-end Android phone (memory, sound start, rotation, back button).
