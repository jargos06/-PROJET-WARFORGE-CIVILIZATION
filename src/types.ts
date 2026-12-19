export type AssetCategory =
  | 'unite'
  | 'vehicule'
  | 'aeronef'
  | 'navire'
  | 'machine'
  | 'batiment'
  | 'texture'
  | 'terrain'
  | 'carte';

export type ModelKind = 'soldat' | 'vehicule' | 'aeronef' | 'navire' | 'machine' | 'batiment';

export type AssetStats = {
  attaque: number;
  defense: number;
  vitesse: number;
  sante: number;
};

export type TextureSettings = {
  baseColor: string;
  roughness: number;
  metallic: number;
  scale: number;
  density: number;
  repeat: number;
  relief: number;
  humidity: number;
  dirt: number;
  seed: number;
};

export type TerrainData = {
  size: number;
  heights: number[];
};

export type MapTerrain = 'herbe' | 'sable' | 'roche' | 'neige' | 'eau';

export type MapCell = {
  terrain: MapTerrain;
  city: boolean;
  resource: boolean;
  unit: boolean;
};

export type MapData = {
  size: number;
  grid: 'carree' | 'hexagonale';
  cells: MapCell[];
};

export type GameAsset = {
  id: string;
  name: string;
  category: AssetCategory;
  subcategory: string;
  era: string;
  civilizationId?: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  favorite: boolean;
  collection: string;
  techLevel: number;
  stats: AssetStats;
  model: {
    kind: ModelKind;
    color: string;
    accentColor: string;
    scale: number;
    wireframe: boolean;
  };
  texture?: TextureSettings;
  terrain?: TerrainData;
  map?: MapData;
};

export type Civilization = {
  id: string;
  name: string;
  flag: string;
  primaryColor: string;
  secondaryColor: string;
  era: string;
  architecture: string;
  technology: string;
  culture: string;
  advantages: string[];
};

export type StudioSnapshot = {
  assets: GameAsset[];
  civilizations: Civilization[];
};
