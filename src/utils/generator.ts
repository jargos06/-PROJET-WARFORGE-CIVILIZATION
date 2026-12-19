import { eras } from '../data/eras';
import type { AssetCategory, Civilization, GameAsset } from '../types';
import { createAsset } from './assetFactory';
import { randomBetween, randomItem } from './random';

const names: Partial<Record<AssetCategory, string[]>> = {
  unite: ['Légionnaire', 'Éclaireur', 'Gardien', 'Assaut', 'Ingénieur'],
  vehicule: ['Char', 'Blindé', 'Reconnaissance', 'Artillerie', 'Commandement'],
  aeronef: ['Chasseur', 'Bombardier', 'Zeppelin', 'Drone', 'Transport'],
  navire: ['Frégate', 'Cuirassé', 'Porte-aéronefs', 'Exploration', 'Transport'],
  machine: ['Trébuchet', 'Bélier', 'Marcheur', 'Robot', 'Siège'],
  batiment: ['Forteresse', 'Temple', 'Arsenal', 'Tour', 'Cité'],
};

const suffixes = ['Alpha', 'Beta', 'Prime', 'Nexus', 'Apex'];

export function generateAssets(civilization: Civilization, category: AssetCategory, count: number, era: string): GameAsset[] {
  const pool = names[category] ?? ['Prototype'];
  return Array.from({ length: count }, () => {
    const asset = createAsset(category, civilization);
    asset.name = `${randomItem(pool)} ${randomItem(suffixes)}`;
    asset.era = era;
    asset.techLevel = Math.max(1, eras.indexOf(era) + 1);
    asset.stats = {
      attaque: randomBetween(5, 30),
      defense: randomBetween(5, 30),
      vitesse: randomBetween(5, 30),
      sante: randomBetween(10, 40),
    };
    asset.description = `${civilization.name} — ${era}, culture ${civilization.culture.toLowerCase()}.`;
    return asset;
  });
}
