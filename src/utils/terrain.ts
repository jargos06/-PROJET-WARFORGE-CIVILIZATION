import type { TerrainData } from '../types';

export type TerrainTool = 'elever' | 'abaisser' | 'lisser';

function noise(x: number, y: number, seed: number) {
  const value = Math.sin(x * 12.9898 + y * 78.233 + seed * 37.719) * 43758.5453;
  return value - Math.floor(value);
}

export function createTerrain(size = 32): TerrainData {
  const heights = Array.from({ length: size * size }, (_, index) => {
    const x = index % size;
    const y = Math.floor(index / size);
    return 0.35 + noise(x / 5, y / 5, 7) * 0.3;
  });
  return { size, heights };
}

export function applyTerrainBrush(
  terrain: TerrainData,
  centerX: number,
  centerY: number,
  brushSize: number,
  intensity: number,
  tool: TerrainTool,
): TerrainData {
  const { size } = terrain;
  const heights = [...terrain.heights];
  const radius = Math.max(1, Math.floor(brushSize / 2));
  for (let y = centerY - radius; y <= centerY + radius; y += 1) {
    for (let x = centerX - radius; x <= centerX + radius; x += 1) {
      if (x < 0 || y < 0 || x >= size || y >= size) continue;
      const distance = Math.hypot(x - centerX, y - centerY);
      if (distance > radius) continue;
      const index = y * size + x;
      const falloff = 1 - distance / (radius + 1);
      if (tool === 'elever') heights[index] = Math.min(1, heights[index] + intensity * falloff * 0.08);
      if (tool === 'abaisser') heights[index] = Math.max(0, heights[index] - intensity * falloff * 0.08);
      if (tool === 'lisser') {
        const left = heights[y * size + Math.max(0, x - 1)];
        const right = heights[y * size + Math.min(size - 1, x + 1)];
        const top = heights[Math.max(0, y - 1) * size + x];
        const bottom = heights[Math.min(size - 1, y + 1) * size + x];
        heights[index] = heights[index] * 0.5 + ((left + right + top + bottom) / 4) * 0.5 * falloff + heights[index] * (1 - falloff) * 0.5;
      }
    }
  }
  return { ...terrain, heights };
}
