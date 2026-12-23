# Open-source tile sources

Vetted open-source tile sets that fit TKCom's isometric diamond footprint
(64x32 at 1x, per [`../WORK_SPLIT.md`](../WORK_SPLIT.md)) and whose licences
permit distribution in this repo, including commercial use. This is Lane D
provenance tracking: every set we actually ship must be listed here with its
licence so the clean-room boundary
([`../decisions/ADR-001-clean-room-and-license.md`](../decisions/ADR-001-clean-room-and-license.md))
stays auditable. No real X-COM assets ever go in, regardless of licence.

Licence preference order: **CC0** (public domain, no attribution bookkeeping,
cleanest fit for our Apache-2.0 repo), then **CC-BY** (usable, but each set needs
an attribution entry), then anything more restrictive (avoid).

## Primary pick: Isometric Stone Soup

- Source: https://opengameart.org/content/isometric-stone-soup (also on
  [itch.io](https://screamingbrainstudios.itch.io/isometric-stone-soup))
- Author: Screaming Brain Studios
- Licence: **CC0 1.0** ("commercial or non-commercial, with no restrictions,
  released with or without credit")
- Derived from the CC0 Dungeon Crawl Stone Soup tileset collection.

Why it is the primary pick:

- **Exact footprint.** Floor tiles are 64x32, our iso diamond, so no resampling.
- **Floors and walls both.** ~593 floor tiles across 49 sheets, plus ~1,302 wall
  tiles across 44 sheets. A full dungeon/building kit, not just ground cover.
- **Drops into our packer.** Tiles are flat-background opaque PNGs keyed on
  magenta `#ff00ff`, which is exactly the default key that
  [`../../tools/atlas-pack`](../../tools/atlas-pack) chroma-keys to transparency.

### Pipeline

The pack ships as **tile sheets** (many tiles per PNG), so there is one slicing
step before the packer:

1. Download and unzip `sbs_-_isometric_stone_soup.zip` (~2.6 MB).
2. Slice each sheet into individual tiles: **floor** sheets use 64x32 cells,
   **wall `Block`** sheets use 64x64 cells (full iso blocks are taller than the
   floor diamond). Skip any cell that is entirely magenta (an empty slot).
3. Pack the sliced folder:

   ```
   cd tools/atlas-pack && npm install
   node pack.mjs --in <sliced-tiles> --out <atlas> --key ff00ff --width 1024
   ```

   This keys the magenta to transparency, shelf-packs every tile into one WebP,
   and writes the PixiJS JSON frame map the renderer consumes.

A verified 168-tile sample (5 floor sheets + 3 wall sheets) packed cleanly into a
single 994x666 WebP atlas plus frame map, with the magenta fully keyed out.

Note: the pack also includes `.tsx` files for the Tiled Map Editor. We do not use
those; our pipeline is the slicer plus `atlas-pack`.

## Supplementary (CC0, for props and variety)

Consistent style within a set, but a different visual language from Stone Soup, so
keep them in separate scenes rather than mixing them into the same tile grid.

- **Kenney isometric packs**: [Tiles City](https://kenney.nl/assets/isometric-tiles-city),
  [Buildings](https://kenney.nl/assets/isometric-tiles-buildings),
  [Landscape](https://kenney.nl/assets/isometric-tiles-landscape),
  [Vehicles](https://kenney.nl/assets/isometric-tiles-vehicles). All CC0. Chunky
  "miniature block" style: better as objects, buildings and vehicles than as the
  base terrain grid.
- **Kenney Isometric Miniature Dungeon / Prototype** on OpenGameArt
  ([dungeon](https://opengameart.org/content/isometric-miniature-dungeon),
  [prototype](https://opengameart.org/content/isometric-miniature-prototype)):
  CC0, good for greyboxing and placeholder props.

## Other sets to verify before use

- [1000+ Isometric Floor Tiles](https://opengameart.org/content/1000-isometric-floor-tiles)
  and [1800+ Isometric Wall Tiles](https://opengameart.org/content/1800-isometric-wall-tiles):
  large CC0 sets, but confirm exact pixel dimensions on the download page first.
- [Flagstone Floor Tiles](https://opengameart.org/content/flagstone-floor-tiles)
  (Clint Bellanger): 32 tiles at 64x32, but **CC-BY 3.0, not CC0**, so it needs an
  attribution entry if shipped.

## Attribution ledger

CC0 sets need no attribution. If a CC-BY (or stricter) set is ever added to the
game build, record it here with the required credit line, and surface that credit
in-game and in [`../../NOTICE`](../../NOTICE).

- (none yet: all sets currently in use are CC0)
