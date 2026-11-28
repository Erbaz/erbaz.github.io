// Shared, memoizable tile-size calculation for TileHeader.
// Keeps the tile art fitting its container without jank or overflow.

export const MAX_TILE_SIZE = 12; // px — max tile size (lg viewport)
export const MIN_TILE_SIZE = 2; // px — min tile size on narrow screens
export const TILE_GAP = 1; // px gap between tiles
const HORIZONTAL_PADDING = 32; // px (section px-4 on both sides)
const MAX_CONTAINER = 1024; // px (max-w-5xl)

/**
 * Compute the tile size (px) for a given number of columns, based on the
 * current viewport width. Pure & deterministic so it can be memoized.
 */
export function computeTileSize(maxCols: number): number {
  if (typeof window === "undefined") return MAX_TILE_SIZE;
  const cols = Math.max(maxCols, 1);
  const available = Math.min(MAX_CONTAINER, window.innerWidth - HORIZONTAL_PADDING);
  if (available <= 0) return MAX_TILE_SIZE;
  const computed = (available - TILE_GAP * (cols - 1)) / cols;
  const capped = Math.min(MAX_TILE_SIZE, computed);
  return Math.max(MIN_TILE_SIZE, Math.floor(capped));
}
