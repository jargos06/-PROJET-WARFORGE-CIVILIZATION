import { Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Button, Field, PageHeader, Panel, SelectInput } from '../components/ui';
import { eras } from '../data/eras';
import { useStudioStore } from '../store/useStudioStore';
import type { AssetCategory } from '../types';
import { categoryLabels, createAsset, modelCategories } from '../utils/assetFactory';
import { generateAssets } from '../utils/generator';
import { createMap, generateMap } from '../utils/map';
import { createTerrain } from '../utils/terrain';

export function GeneratorPage() {
  const civilizations = useStudioStore((state) => state.civilizations);
  const addAsset = useStudioStore((state) => state.addAsset);
  const [civilizationId, setCivilizationId] = useState(civilizations[0]?.id ?? '');
  const [category, setCategory] = useState<AssetCategory>('unite');
  const [era, setEra] = useState(eras[0]);
  const [count, setCount] = useState(5);
  const [generated, setGenerated] = useState<string[]>([]);

  const generate = () => {
    const civilization = civilizations.find((item) => item.id === civilizationId) ?? civilizations[0];
    if (!civilization) return;
    const assets = generateAssets(civilization, category, count, era);
    assets.forEach(addAsset);
    setGenerated(assets.map((asset) => asset.name));
  };

  const generateTexture = () => {
    const civilization = civilizations.find((item) => item.id === civilizationId) ?? civilizations[0];
    const asset = createAsset('texture', civilization);
    asset.name = `Texture ${civilization?.name ?? 'neutre'}`;
    asset.texture = {
      baseColor: civilization?.primaryColor ?? '#8a7a5a',
      roughness: 0.8,
      metallic: 0,
      scale: 4,
      density: 0.7,
      repeat: 2,
      relief: 1,
      humidity: 0.1,
      dirt: 0.2,
      seed: Math.floor(Math.random() * 10000),
    };
    addAsset(asset);
    setGenerated([asset.name]);
  };

  const generateWorld = () => {
    const mapAsset = createAsset('carte');
    mapAsset.name = 'Carte procédurale';
    mapAsset.map = generateMap(createMap(12));
    const terrainAsset = createAsset('terrain');
    terrainAsset.name = 'Terrain procédural';
    terrainAsset.terrain = createTerrain(32);
    addAsset(mapAsset);
    addAsset(terrainAsset);
    setGenerated([mapAsset.name, terrainAsset.name]);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <PageHeader eyebrow="PHASE 7" title="Génération procédurale" description="Produisez des ensembles cohérents à partir de la palette, de l’époque et de la culture d’une civilisation." />
      <Panel className="grid gap-4 sm:grid-cols-2">
        <Field label="Civilisation">
          <SelectInput value={civilizationId || civilizations[0]?.id || ''} onChange={(event) => setCivilizationId(event.target.value)}>
            {civilizations.map((civilization) => <option key={civilization.id} value={civilization.id}>{civilization.flag} {civilization.name}</option>)}
          </SelectInput>
        </Field>
        <Field label="Catégorie">
          <SelectInput value={category} onChange={(event) => setCategory(event.target.value as AssetCategory)}>{modelCategories.map((item) => <option key={item} value={item}>{categoryLabels[item]}</option>)}</SelectInput>
        </Field>
        <Field label="Époque"><SelectInput value={era} onChange={(event) => setEra(event.target.value)}>{eras.map((item) => <option key={item}>{item}</option>)}</SelectInput></Field>
        <Field label={`Nombre : ${count}`}><input type="range" min="1" max="20" value={count} onChange={(event) => setCount(Number(event.target.value))} className="w-full accent-ice-500" /></Field>
      </Panel>
      <div className="flex flex-wrap gap-3">
        <Button onClick={generate} disabled={!civilizations.length}><Sparkles size={16} /> Générer les assets</Button>
        <Button variant="secondary" onClick={generateTexture} disabled={!civilizations.length}>Générer une texture</Button>
        <Button variant="secondary" onClick={generateWorld}>Générer une carte et un terrain</Button>
      </div>
      {!civilizations.length && <Panel className="text-sm text-slate-500">Créez d’abord une civilisation pour générer des assets cohérents.</Panel>}
      {generated.length > 0 && <Panel><h2 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-300">Créations ajoutées</h2><ul className="mt-3 space-y-2 text-sm text-ice-300">{generated.map((name) => <li key={name}>{name}</li>)}</ul></Panel>}
    </div>
  );
}
