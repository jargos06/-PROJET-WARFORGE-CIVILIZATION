import type { MapCell, MapData, MapTerrain } from '../types';

export type MapTool = MapTerrain | 'ville' | 'ressource' | 'unite' | 'effacer';

const terrains: MapTerrain[] = ['herbe', 'herbe', 'herbe', 'sable', 'roche', 'neige', 'eau'];

export const mapTerrainColors: Record<MapTerrain, string> = {
  herbe: '#3f7d4e',
  sable: '#c2a56b',
  roche: '#6f7780',
  neige: '#dce8ef',
  eau: '#27658a',
};

export function createMap(size = 12, grid: MapData['grid'] = 'carree'): MapData {
  return {
    size,
    grid,
    cells: Array.from({ length: size * size }, () => ({ terrain: 'herbe', city: false, resource: false, unit: false })),
  };
}

export function generateMap(map: MapData, seed = Date.now()): MapData {
  let currentSeed = seed;
  const random = () => {
    currentSeed = (currentSeed * 16807) % 2147483647;
    return (currentSeed - 1) / 2147483646;
  };
  const cells: MapCell[] = map.cells.map((_, index) => {
    const x = index % map.size;
    const y = Math.floor(index / map.size);
    const edge = x === 0 || y === 0 || x === map.size - 1 || y === map.size - 1;
    const terrain = edge && random() > 0.45 ? 'eau' : terrains[Math.floor(random() * terrains.length)];
    return {
      terrain,
      city: random() > 0.94,
      resource: random() > 0.88,
      unit: random() > 0.97,
    };
  });
  return { ...map, cells };
}

export function applyMapTool(map: MapData, index: number, tool: MapTool): MapData {
  if (index < 0 || index >= map.cells.length) return map;
  const cells = map.cells.map((cell) => ({ ...cell }));
  const cell = cells[index];
  if (['herbe', 'sable', 'roche', 'neige', 'eau'].includes(tool)) cell.terrain = tool as MapTerrain;
  if (tool === 'ville') cell.city = !cell.city;
  if (tool === 'ressource') cell.resource = !cell.resource;
  if (tool === 'unite') cell.unit = !cell.unit;
  if (tool === 'effacer') {
    cell.city = false;
    cell.resource = false;
    cell.unit = false;
  }
  return { ...map, cells };
}
