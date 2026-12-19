import { beforeEach, describe, expect, it } from 'vitest';
import { useStudioStore } from '../store/useStudioStore';
import { createAsset, createEmptyCivilization } from '../utils/assetFactory';

describe('store du studio', () => {
  beforeEach(() => {
    localStorage.clear();
    useStudioStore.setState({ assets: [], civilizations: [], hydrated: true });
  });

  it('ajoute, duplique et supprime un asset', () => {
    const asset = createAsset('unite');
    useStudioStore.getState().addAsset(asset);
    expect(useStudioStore.getState().assets).toHaveLength(1);
    const copy = useStudioStore.getState().duplicateAsset(asset.id);
    expect(copy?.name).toBe(`${asset.name} (copie)`);
    expect(useStudioStore.getState().assets).toHaveLength(2);
    useStudioStore.getState().deleteAsset(asset.id);
    expect(useStudioStore.getState().assets.some((item) => item.id === asset.id)).toBe(false);
  });

  it('gère les favoris et les civilisations', () => {
    const asset = createAsset('vehicule');
    const civilization = createEmptyCivilization();
    useStudioStore.getState().addAsset(asset);
    useStudioStore.getState().toggleFavorite(asset.id);
    useStudioStore.getState().addCivilization(civilization);
    expect(useStudioStore.getState().assets[0].favorite).toBe(true);
    expect(useStudioStore.getState().civilizations).toHaveLength(1);
  });
});
