import { create } from 'zustand';
import { loadSnapshot, saveSnapshot } from '../services/storage';
import type { Civilization, GameAsset, StudioSnapshot } from '../types';
import { createId } from '../utils/assetFactory';

type StudioState = StudioSnapshot & {
  hydrated: boolean;
  hydrate: () => Promise<void>;
  addAsset: (asset: GameAsset) => void;
  updateAsset: (asset: GameAsset) => void;
  deleteAsset: (id: string) => void;
  duplicateAsset: (id: string) => GameAsset | undefined;
  toggleFavorite: (id: string) => void;
  addCivilization: (civilization: Civilization) => void;
  updateCivilization: (civilization: Civilization) => void;
  deleteCivilization: (id: string) => void;
};

function persist(snapshot: StudioSnapshot) {
  void saveSnapshot(snapshot);
}

export const useStudioStore = create<StudioState>()((set, get) => ({
  assets: [],
  civilizations: [],
  hydrated: false,
  hydrate: async () => {
    const snapshot = await loadSnapshot();
    set({
      assets: snapshot?.assets ?? [],
      civilizations: snapshot?.civilizations ?? [],
      hydrated: true,
    });
  },
  addAsset: (asset) => {
    const assets = [asset, ...get().assets];
    set({ assets });
    persist({ assets, civilizations: get().civilizations });
  },
  updateAsset: (asset) => {
    const assets = get().assets.map((item) => (item.id === asset.id ? asset : item));
    set({ assets });
    persist({ assets, civilizations: get().civilizations });
  },
  deleteAsset: (id) => {
    const assets = get().assets.filter((item) => item.id !== id);
    set({ assets });
    persist({ assets, civilizations: get().civilizations });
  },
  duplicateAsset: (id) => {
    const original = get().assets.find((item) => item.id === id);
    if (!original) return undefined;
    const now = new Date().toISOString();
    const copy: GameAsset = {
      ...original,
      id: createId(),
      name: `${original.name} (copie)`,
      createdAt: now,
      updatedAt: now,
      favorite: false,
    };
    const assets = [copy, ...get().assets];
    set({ assets });
    persist({ assets, civilizations: get().civilizations });
    return copy;
  },
  toggleFavorite: (id) => {
    const assets = get().assets.map((item) => (item.id === id ? { ...item, favorite: !item.favorite } : item));
    set({ assets });
    persist({ assets, civilizations: get().civilizations });
  },
  addCivilization: (civilization) => {
    const civilizations = [...get().civilizations, civilization];
    set({ civilizations });
    persist({ assets: get().assets, civilizations });
  },
  updateCivilization: (civilization) => {
    const civilizations = get().civilizations.map((item) => (item.id === civilization.id ? civilization : item));
    set({ civilizations });
    persist({ assets: get().assets, civilizations });
  },
  deleteCivilization: (id) => {
    const civilizations = get().civilizations.filter((item) => item.id !== id);
    set({ civilizations });
    persist({ assets: get().assets, civilizations });
  },
}));
