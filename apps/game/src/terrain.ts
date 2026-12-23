/**
 * Base terrain atlas wiring (Lane B).
 *
 * Loads the committed CC0 Stone Soup terrain atlas (see
 * docs/graphics/tile-sources.md) and exposes it as a renderer SpriteSheet. The
 * atlas frame names are packer-generated (e.g. "floor__dirt__r0_c0"); the alias
 * table below maps the stable content ids that maps use ("core.tile.*") onto
 * chosen frames, so authored maps render real art without embedding it.
 *
 * The atlas is a static asset served from apps/game/public/assets/tiles. It is
 * loaded once at boot into the renderer's base-sprite layer, which survives the
 * per-mission clearSprites(), so terrain persists across missions.
 */
import type { AtlasFrame, SpriteSheet } from "@tkcom/renderer";

const ATLAS_IMAGE = "assets/tiles/terrain.webp";
const ATLAS_FRAMES = "assets/tiles/terrain.json";

/**
 * Content-id to atlas-frame aliases. "core.tile.floor" is the default floor the
 * generated mission arena uses (see apps/game/src/mission.ts); the rest are
 * named terrains available to authored maps and the editor.
 */
export const TERRAIN_ALIASES: Readonly<Record<string, string>> = {
  "core.tile.floor": "floor__dirt__r0_c0",
  "core.tile.dirt": "floor__dirt__r0_c0",
  "core.tile.grass": "floor__grass__r0_c0",
  "core.tile.stone": "floor__cobble_blood__r0_c0",
  "core.tile.sand": "floor__sandstone__r0_c0",
  "core.tile.marble": "floor__marble__r0_c0",
  "core.tile.crypt": "floor__crypt__r0_c0",
  "core.tile.ice": "floor__ice__r0_c0",
  "core.tile.water": "floor__water_shoals_shallow__r0_c0",
  "core.tile.lava": "floor__volcano__r0_c0",
};

interface FrameMapFile {
  readonly frames: Record<string, AtlasFrame>;
}

function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL ?? "./";
  return `${base}${path}`;
}

/**
 * Fetch the atlas frame map and return a renderer SpriteSheet. Returns null if
 * the atlas is unavailable (e.g. first offline load before it is cached), so the
 * caller can fall back to placeholder terrain rather than failing to boot.
 */
export async function loadTerrainSheet(): Promise<SpriteSheet | null> {
  try {
    const res = await fetch(assetUrl(ATLAS_FRAMES));
    if (!res.ok) return null;
    const data = (await res.json()) as FrameMapFile;
    if (!data.frames || typeof data.frames !== "object") return null;
    return {
      image: assetUrl(ATLAS_IMAGE),
      frames: data.frames,
      aliases: TERRAIN_ALIASES,
    };
  } catch (err) {
    console.warn("terrain atlas unavailable:", err);
    return null;
  }
}
