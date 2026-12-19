import { Download, Save, Shuffle } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapViewer } from '../components/MapViewer';
import { Button, Field, PageHeader, Panel, SelectInput } from '../components/ui';
import { downloadJson } from '../services/exporter';
import { useStudioStore } from '../store/useStudioStore';
import type { MapData } from '../types';
import { createAsset } from '../utils/assetFactory';
import { applyMapTool, createMap, generateMap, mapTerrainColors, type MapTool } from '../utils/map';

export function MapEditorPage() {
  const [map, setMap] = useState<MapData>(() => createMap(12));
  const [tool, setTool] = useState<MapTool>('herbe');
  const addAsset = useStudioStore((state) => state.addAsset);
  const navigate = useNavigate();

  const save = () => {
    const asset = createAsset('carte');
    asset.name = 'Carte stratégique';
    asset.map = map;
    addAsset(asset);
    navigate('/bibliotheque');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader
        eyebrow="PHASE 6"
        title="Éditeur de cartes stratégiques"
        description="Peignez les terrains, placez villes, ressources et unités, puis basculez vers la vue 3D."
        actions={<><Button variant="secondary" onClick={() => downloadJson(map, 'carte.json')}><Download size={15} /> JSON</Button><Button onClick={save}><Save size={15} /> Sauvegarder</Button></>}
      />
      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <Panel className="space-y-4">
          <Field label="Type de grille">
            <SelectInput value={map.grid} onChange={(event) => setMap({ ...map, grid: event.target.value as MapData['grid'] })}>
              <option value="carree">Carrée</option>
              <option value="hexagonale">Hexagonale</option>
            </SelectInput>
          </Field>
          <Field label="Dimensions">
            <SelectInput value={map.size} onChange={(event) => setMap(createMap(Number(event.target.value), map.grid))}>
              {[8, 12, 16].map((size) => <option key={size} value={size}>{size} × {size}</option>)}
            </SelectInput>
          </Field>
          <Field label="Pinceau">
            <SelectInput value={tool} onChange={(event) => setTool(event.target.value as MapTool)}>
              <option value="herbe">Herbe</option>
              <option value="sable">Sable</option>
              <option value="roche">Roche</option>
              <option value="neige">Neige</option>
              <option value="eau">Océan</option>
              <option value="ville">Ville</option>
              <option value="ressource">Ressource</option>
              <option value="unite">Unité</option>
              <option value="effacer">Effacer les marqueurs</option>
            </SelectInput>
          </Field>
          <Button variant="secondary" className="w-full" onClick={() => setMap(generateMap(map))}><Shuffle size={15} /> Génération procédurale</Button>
        </Panel>
        <div className="space-y-4">
          <Panel className="p-3">
            <div className="grid aspect-square w-full gap-0.5" style={{ gridTemplateColumns: `repeat(${map.size}, minmax(0, 1fr))` }}>
              {map.cells.map((cell, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Cellule ${index + 1} : ${cell.terrain}`}
                  onClick={() => setMap(applyMapTool(map, index, tool))}
                  className="flex aspect-square items-center justify-center text-[10px] transition-transform hover:scale-105 sm:text-xs"
                  style={{
                    backgroundColor: mapTerrainColors[cell.terrain],
                    clipPath: map.grid === 'hexagonale' ? 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' : undefined,
                  }}
                >
                  {cell.city ? '🏙️' : cell.resource ? '💎' : cell.unit ? '⚔️' : ''}
                </button>
              ))}
            </div>
          </Panel>
          <Panel className="p-3">
            <MapViewer map={map} className="h-[420px] w-full overflow-hidden rounded-lg" />
            <p className="mt-3 text-xs text-slate-500">Vue 3D interactive de la carte.</p>
          </Panel>
        </div>
      </div>
    </div>
  );
}
