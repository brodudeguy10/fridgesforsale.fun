# art-src

Sources for the december 2026 graphics pass on COLD START and the backrooms. The site never loads anything in this folder.

## what's here

| folder | what it is |
|---|---|
| `blender/` | python that models every car, wheel and roadside prop in Blender. `cars.py` holds the seven cars, `wheels.py` the tyres and rims, `props.py` everything beside the road. `kit.py`, `body.py` and `bits.py` are the parts bin they share |
| `blend/` | the finished `.blend` files. open these to edit by hand |
| `tex/` | the script that cuts the road and wall textures, plus the leaf and needle pictures rendered in Blender |
| `racing/game.js` | COLD START, readable, with the hd renderer inside. **this is the source of `racing/assets/index-CdltuG-S-fd2.js`** |
| `racing/hd.js` | the hd renderer alone, for reading |
| `level0/*.src.js` | the three backrooms files, readable. `air.js` is the new contact shadow, light scattering and dust code alone |

## rebuilding

```
npx esbuild art-src/racing/game.js --minify --format=esm --target=es2022 --outfile=racing/assets/index-CdltuG-S-fd2.js --allow-overwrite
npx esbuild art-src/level0/chunk-DzztkRuy.src.js --minify --format=esm --target=es2022 --outfile=level0/chunk-DzztkRuy.js --allow-overwrite
npx esbuild art-src/level0/chunk-DlHoQweO.src.js --minify --format=esm --target=es2022 --outfile=level0/chunk-DlHoQweO.js --allow-overwrite
npx esbuild art-src/level0/bake-BhlzaEsy.src.js --minify --format=esm --target=es2022 --outfile=level0/bake-BhlzaEsy.js --allow-overwrite
```

A car edited in Blender: export the scene as `.glb` with vertex colours on, keep the object names, then run `pack.mjs` to compress it into `racing/hd/models`. The object names matter. The crash damage and the lights look parts up by name.

The python and patch scripts hold the paths of the machine they ran on. Change those first. `patch.py`, `patch2.py` and `patch_l0.py` record what changed against the original bundles, and `game.js` already has all of it applied.

## knobs

- COLD START: SETTINGS > GRAPHICS has three looks. ps2 (the default) draws the new models and lights through the old console signal, hd shows them clean, classic is the original game. DETAIL picks the level. `?gfx=ps2`, `?gfx=hd` or `?gfx=classic` in the address forces one, `&hdq=0..3` forces the detail.
- the torture room: `?janitor=0` turns off putting still bodies to rest, `?ernesto=0` gives the janitor the night off, `?ernesto=1` calls him in for a single body. `janitor.js` is the resting, `wardrobe.js` the cops' clothes, `ernesto.js` is Ernesto.
- the backrooms: `?q=0` starts on the small picture, `?q=1` on the big one. a machine stuck under 40 fps for a couple of seconds switches to the small one by itself (`ease()` in `chunk-DzztkRuy.src.js`). `patch_l0b.py` is what the speed work changed.
- the casino needs no building. settings > quality picks the look. on auto it renders fewer pixels when it drags, and goes straight to low if it's crawling (`adapt()` in `casino/core/engine.js`).
- the floor in level 0: `const ys` in `chunk-DzztkRuy.src.js`. `odds: 5` is one in five, `gap: [15, 30]` is the metres between weak spots.

## tools

Blender 5.3.1 (as the `bpy` python module, Cycles for the baked shading and the leaf pictures), three.js r187 (already in the game), glTF Transform and meshoptimizer for compression, esbuild, prettier, Pillow, OpenCV.

## licences

- Cars, wheels, props and leaf pictures: made for this site, no outside models.
- Road, wall, ground and roof textures: [ambientCG](https://ambientcg.com), CC0. Asphalt019, Asphalt023S, Road009C, Concrete030, 031 and 049, Grass002, 004 and 005, Gravel024 and 028, Ground110, PavingStones070, 130, 143 and 151, Bricks058, 059, 097 and 104, Metal053C and 054B, Facade001, 011 and 018A, PaintedMetal013, 016 and 017, GraffitiSet001.
- Lettering modelled onto the cars and tyres: Inter, SIL Open Font License.
- three.js, glTF Transform, meshoptimizer, esbuild: MIT.
