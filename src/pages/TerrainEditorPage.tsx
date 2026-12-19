import { Download, Save } from 'lucide-react';
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { TerrainViewer } from '../components/TerrainViewer';
import { Button, Field, PageHeader, Panel, RangeInput, SelectInput } from '../components/ui';
import { downloadDataUrl, downloadJson } from '../services/exporter';
import { useStudioStore } from '../store/useStudioStore';
import type { TerrainData } from '../types';
import { createAsset } from '../utils/assetFactory';
import { applyTerrainBrush, createTerrain, type TerrainTool } from '../utils/terrain';

function terrainColor(height: number) {
  if (height < 0.25) return '#27658a';
  if (height < 0.45) return '#3f7d4e';
  if (height < 0.65) return '#6f7780';
  if (height < 0.85) return '#aab4bc';
  return '#dce8ef';
}

function drawTerrain(canvas: HTMLCanvasElement, terrain: TerrainData) {
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  if (!context) return;
  const cellSize = canvas.width / terrain.size;
  terrain.heights.forEach((height, index) => {
    const x = index % terrain.size;
    const y = Math.floor(index / terrain.size);
    context.fillStyle = terrainColor(height);
    context.fillRect(x * cellSize, y * cellSize, cellSize + 1, cellSize + 1);
  });
}

export function TerrainEditorPage() {
  const [terrain, setTerrain] = useState<TerrainData>(() => createTerrain(32));
  const [tool, setTool] = useState<TerrainTool>('elever');
  const [brushSize, setBrushSize] = useState(5);
  const [intensity, setIntensity] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const addAsset = useStudioStore((state) => state.addAsset);
  const navigate = useNavigate();

  useEffect(() => {
    if (canvasRef.current) drawTerrain(canvasRef.current, terrain);
  }, [terrain]);

  const paint = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.floor(((event.clientX - rect.left) / rect.width) * terrain.size);
    const y = Math.floor(((event.clientY - rect.top) / rect.height) * terrain.size);
    setTerrain((current) => applyTerrainBrush(current, x, y, brushSize, intensity, tool));
  };

  const save = () => {
    const asset = createAsset('terrain');
    asset.name = 'Terrain personnalisé';
    asset.terrain = terrain;
    addAsset(asset);
    navigate('/bibliotheque');
  };

  const exportPng = () => {
    const canvas = document.createElement('canvas');
    drawTerrain(canvas, terrain);
    downloadDataUrl(canvas.toDataURL('image/png'), 'terrain-heightmap.png');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader
        eyebrow="PHASE 5"
        title="Éditeur de terrain 3D"
        description="Sculptez le relief avec des pinceaux d’élévation, d’abaissement et de lissage, puis exportez la height map."
        actions={<><Button variant="secondary" onClick={exportPng}><Download size={15} /> Height map PNG</Button><Button onClick={save}><Save size={15} /> Sauvegarder</Button></>}
      />
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <Panel className="space-y-4">
          <Field label="Taille de la grille">
            <SelectInput value={terrain.size} onChange={(event) => setTerrain(createTerrain(Number(event.target.value)))}>
              {[16, 32, 64].map((size) => <option key={size} value={size}>{size} × {size}</option>)}
            </SelectInput>
          </Field>
          <Field label="Outil">
            <SelectInput value={tool} onChange={(event) => setTool(event.target.value as TerrainTool)}>
              <option value="elever">Élévation</option>
              <option value="abaisser">Abaissement</option>
              <option value="lisser">Lissage</option>
            </SelectInput>
          </Field>
          <Field label={`Taille du pinceau : ${brushSize}`}><RangeInput min="1" max="15" value={brushSize} onChange={(event) => setBrushSize(Number(event.target.value))} /></Field>
          <Field label={`Intensité : ${intensity}`}><RangeInput min="0.1" max="3" step="0.1" value={intensity} onChange={(event) => setIntensity(Number(event.target.value))} /></Field>
          <Button variant="secondary" className="w-full" onClick={() => downloadJson(terrain, 'terrain.json')}>Exporter en JSON</Button>
          <Button variant="secondary" className="w-full" onClick={() => setTerrain(createTerrain(terrain.size))}>Réinitialiser</Button>
        </Panel>
        <div className="grid gap-4 xl:grid-cols-2">
          <Panel className="p-3">
            <canvas
              ref={canvasRef}
              className="aspect-square w-full cursor-crosshair rounded-lg border border-graphite-700"
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                paint(event);
              }}
              onPointerMove={(event) => {
                if (event.buttons === 1) paint(event);
              }}
              aria-label="Carte de hauteur modifiable"
            />
            <p className="mt-3 text-xs text-slate-500">Peignez directement la height map avec la souris.</p>
          </Panel>
          <Panel className="p-3">
            <TerrainViewer terrain={terrain} className="aspect-square w-full overflow-hidden rounded-lg" />
            <p className="mt-3 text-xs text-slate-500">Aperçu 3D interactif : rotation et zoom.</p>
          </Panel>
        </div>
      </div>
    </div>
  );
}
