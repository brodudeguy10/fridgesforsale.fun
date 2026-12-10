# CLUB FREEZE · the source

The DJ booth at fridgesforsale.fun/club/. This folder is the source; `../club/` is what the site serves (built from here).

## What's where

- `src/analysis/` the record reader: tempo, the beat grid, downbeats, key (Camelot), loudness, phrases, the 3-band waveform. Runs in a Web Worker. Pure functions, so it also runs in Node for tests.
- `src/audio/` the engine. Built only from native Web Audio nodes, because the site is plain http (no AudioWorklet there):
  - `deck.ts` a deck: its own position model (position, rate, rate change), so every jump, loop, roll, sync and scratch is scheduled sample-accurately against it, plus a second of history so judging can look back across tempo changes (`posWas`). Vinyl-style tempo.
  - `mixer.ts` channel strips (trim, 3-band Linkwitz-Riley isolator with kills, filter, fader), the beat FX (they follow the leading deck's tempo), the master (FREEZE filter, limiter, recorder tap).
  - `engine.ts` two decks, two channels, the crossfader, the drop pads (quantized to the leading deck), the recorder, FREEZE.
- `src/library/` the crates: HOUSE (made for the club, exact grids), COLD START RADIO (the racing game's station), MY FILES (IndexedDB, never uploaded), plus the analysis cache.
- `src/ui/` the booth, the bag (crates, table, pads), the waveforms, the platters, the room behind it all.
- `src/floor/` stages 2 and 3. THE FLOOR: `scene.ts` (the 3D club, three.js), `crowd.ts` (the dancers: one instanced draw, the beat picks their frames), `sprites.ts` (their outfits and moves, drawn at load), `vibe.ts` (the judging: room temperature, FREEZE into drops, blends, cuts, bass swaps, trainwrecks, dead air), `floor.ts` (the views, the HUD, the pad strip, the meltdown). MELTDOWN: `drunk.ts` (the slushies: a blood alcohol model, what it does to your eyes, hands and ears, blackouts, passing out, hangovers that remember you between visits), `autopilot.ts` (the bartender: picks records by key, tempo and freshness, blends on the phrase with a bass swap, rides tempos 6 to 16% apart over up to 32 bars (cuts with an echo-out or a spinback when there's no road left), eases every record back to its own tempo), `fight.ts` (Punch-Out on the beat, the damage, the finisher; keeps time on one record and re-anchors when the bartender changes records mid-fight).
- `public/boot.js` the button on the fridge page (becomes `club/boot.js`).
- `tools/` how the media got made: `build_pads.py` (the drop pads from brody's voice kit, Lil Jon, the Trap-A-Holics tags, synthesized FX) and `synth.py` / `tracks.py` / `render.py` / `covers.py` (the four house records and their covers).
- `test/` Node checks for the analyzer (`npx tsx test/run_analyze.ts file.wav ...`).

## Build and deploy

Needs Node 20+. From this folder:

```
npm install
npm run deploy
```

`deploy` copies the served media in (`../club/drops`, `house`, `data`) if it isn't here, type-checks, builds, and copies `dist/` over `../club/`. Then commit and push.

## Stage roadmap

1. THE BOOTH: two decks, mixer, FX, FREEZE, the bag, drop pads, recording.
2. THE FLOOR: the 2.5D club, the crowd, the room temperature, FREEZE judging, mix judging.
3. MELTDOWN (this): the drinks, the autopilot, flipping the booth, the fights.
4. THE NIGHT: regulars, requests, heat, Nicky, Ren, scoring, bookings, the custom night.
5. AFTERHOURS: MIDI controllers, headphone cue, key lock (both need https), CLUB FREEZE FM, secrets.
