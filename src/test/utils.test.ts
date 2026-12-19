import { describe, expect, it } from 'vitest';
import { createEmptyCivilization } from '../utils/assetFactory';
import { generateAssets } from '../utils/generator';
import { applyMapTool, createMap, generateMap } from '../utils/map';
import { applyTerrainBrush, createTerrain } from '../utils/terrain';

describe('moteurs de création', () => {
  it('crée et modifie un terrain', () => {
    const terrain = createTerrain(4);
    expect(terrain.heights).toHaveLength(16);
    const raised = applyTerrainBrush(terrain, 1, 1, 1, 1, 'elever');
    expect(raised.heights[5]).toBeGreaterThan(terrain.heights[5]);
  });

  it('génère et modifie une carte', () => {
    const map = createMap(4);
    expect(map.cells).toHaveLength(16);
    const withCity = applyMapTool(map, 0, 'ville');
    expect(withCity.cells[0].city).toBe(true);
    expect(generateMap(map, 42)).toEqual(generateMap(map, 42));
  });

  it('génère des assets cohérents avec une civilisation', () => {
    const civilization = createEmptyCivilization();
    const assets = generateAssets(civilization, 'unite', 3, civilization.era);
    expect(assets).toHaveLength(3);
    expect(assets.every((asset) => asset.model.color === civilization.primaryColor)).toBe(true);
    expect(assets.every((asset) => asset.category === 'unite')).toBe(true);
  });
});
