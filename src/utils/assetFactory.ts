import type { AssetCategory, Civilization, GameAsset, ModelKind } from '../types';

export const categoryLabels: Record<AssetCategory, string> = {
  unite: 'Unité',
  vehicule: 'Véhicule',
  aeronef: 'Aéronef',
  navire: 'Navire',
  machine: 'Machine de guerre',
  batiment: 'Bâtiment',
  texture: 'Texture PBR',
  terrain: 'Terrain',
  carte: 'Carte stratégique',
};

export const modelCategories: AssetCategory[] = ['unite', 'vehicule', 'aeronef', 'navire', 'machine', 'batiment'];

export const categoryByModule: Record<string, AssetCategory | undefined> = {
  unites: 'unite',
  vehicules: 'vehicule',
  aviation: 'aeronef',
  flotte: 'navire',
  machines: 'machine',
  batiments: 'batiment',
};

export const moduleByCategory: Record<AssetCategory, string> = {
  unite: '/unites',
  vehicule: '/vehicules',
  aeronef: '/aviation',
  navire: '/flotte',
  machine: '/machines',
  batiment: '/batiments',
  texture: '/textures',
  terrain: '/terrains',
  carte: '/cartes',
};

const modelKindByCategory: Record<AssetCategory, ModelKind> = {
  unite: 'soldat',
  vehicule: 'vehicule',
  aeronef: 'aeronef',
  navire: 'navire',
  machine: 'machine',
  batiment: 'batiment',
  texture: 'batiment',
  terrain: 'batiment',
  carte: 'batiment',
};

export function createId(): string {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function createEmptyCivilization(): Civilization {
  return {
    id: createId(),
    name: 'Nouvelle civilisation',
    flag: '🏳️',
    primaryColor: '#4b91f5',
    secondaryColor: '#9cc8ff',
    era: 'Antiquité',
    architecture: 'Monumentale',
    technology: 'Classique',
    culture: 'Guerrière',
    advantages: [],
  };
}

export function createAsset(category: AssetCategory, civilization?: Civilization): GameAsset {
  const now = new Date().toISOString();
  return {
    id: createId(),
    name: `Nouvel ${categoryLabels[category].toLowerCase()}`,
    category,
    subcategory: 'Standard',
    era: civilization?.era ?? 'Antiquité',
    civilizationId: civilization?.id,
    description: '',
    createdAt: now,
    updatedAt: now,
    favorite: false,
    collection: 'Principale',
    techLevel: 1,
    stats: { attaque: 10, defense: 10, vitesse: 10, sante: 10 },
    model: {
      kind: modelKindByCategory[category],
      color: civilization?.primaryColor ?? '#4a5560',
      accentColor: civilization?.secondaryColor ?? '#8a97a5',
      scale: 1,
      wireframe: false,
    },
  };
}
