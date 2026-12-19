import { RefreshCw, Save } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Field, PageHeader, Panel, RangeInput, SelectInput } from '../components/ui';
import { downloadDataUrl } from '../services/exporter';
import { useStudioStore } from '../store/useStudioStore';
import type { TextureSettings } from '../types';
import { createAsset } from '../utils/assetFactory';
import { generateTextureMaps, type TextureMapType } from '../utils/textures';

const defaultSettings: TextureSettings = {
  baseColor: '#8a7a5a',
  roughness: 0.8,
  metallic: 0,
  scale: 4,
  density: 0.7,
  repeat: 2,
  relief: 1,
  humidity: 0.1,
  dirt: 0.2,
  seed: 7,
};

const mapLabels: Record<TextureMapType, string> = {
  diffuse: 'Diffuse / Albedo',
  normal: 'Normal Map',
  roughness: 'Roughness',
  ao: 'Ambient Occlusion',
  height: 'Height Map',
  metallic: 'Metallic',
};

export function TextureStudioPage() {
  const [settings, setSettings] = useState(defaultSettings);
  const addAsset = useStudioStore((state) => state.addAsset);
  const navigate = useNavigate();
  const maps = useMemo(() => generateTextureMaps(settings), [settings]);
  const update = <K extends keyof TextureSettings>(key: K, value: TextureSettings[K]) =>
    setSettings((current) => ({ ...current, [key]: value }));

  const save = () => {
    const asset = createAsset('texture');
    asset.name = 'Texture PBR personnalisée';
    asset.texture = { ...settings };
    addAsset(asset);
    navigate('/bibliotheque');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader
        eyebrow="MATERIAUX PBR"
        title="Créateur de textures"
        description="Générez les six cartes PBR et ajustez les motifs, le relief, l’humidité et les salissures."
        actions={<><Button variant="secondary" onClick={() => update('seed', Math.floor(Math.random() * 10000))}><RefreshCw size={15} /> Régénérer</Button><Button onClick={save}><Save size={15} /> Sauvegarder</Button></>}
      />
      <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
        <Panel className="space-y-4">
          <Field label="Preset">
            <SelectInput onChange={(event) => {
              const presets: Record<string, Partial<TextureSettings>> = {
                desert: { baseColor: '#c2a56b', roughness: 0.9, humidity: 0, dirt: 0.35, relief: 0.8 },
                rock: { baseColor: '#6f7780', roughness: 0.75, humidity: 0.05, dirt: 0.15, relief: 1.4 },
                snow: { baseColor: '#dce8ef', roughness: 0.65, humidity: 0.4, dirt: 0.05, relief: 0.7 },
                metal: { baseColor: '#59636e', roughness: 0.35, metallic: 0.85, humidity: 0, dirt: 0.1, relief: 0.5 },
              };
              const preset = presets[event.target.value];
              if (preset) setSettings((current) => ({ ...current, ...preset }));
            }}>
              <option value="">Personnalisé</option>
              <option value="desert">Désert</option>
              <option value="rock">Roche</option>
              <option value="snow">Neige</option>
              <option value="metal">Métal</option>
            </SelectInput>
          </Field>
          <Field label="Couleur de base"><input type="color" value={settings.baseColor} onChange={(event) => update('baseColor', event.target.value)} className="h-10 w-full rounded-lg border border-graphite-700 bg-graphite-900" /></Field>
          {([
            ['roughness', 'Rugosité', 0, 1, 0.05],
            ['metallic', 'Métallicité', 0, 1, 0.05],
            ['scale', 'Taille des motifs', 1, 12, 0.5],
            ['density', 'Densité des détails', 0, 1, 0.05],
            ['repeat', 'Répétition', 1, 8, 1],
            ['relief', 'Relief', 0, 2, 0.1],
            ['humidity', 'Humidité', 0, 1, 0.05],
            ['dirt', 'Salissures', 0, 1, 0.05],
          ] as const).map(([key, label, min, max, step]) => (
            <Field key={key} label={`${label} : ${settings[key]}`}>
              <RangeInput min={min} max={max} step={step} value={settings[key]} onChange={(event) => update(key, Number(event.target.value))} />
            </Field>
          ))}
          <Button variant="secondary" className="w-full" onClick={() => Object.entries(maps).forEach(([name, dataUrl]) => downloadDataUrl(dataUrl, `texture-${name}.png`))}>Exporter les 6 cartes PNG</Button>
        </Panel>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {(Object.keys(maps) as TextureMapType[]).map((type) => (
            <Panel key={type} className="p-3">
              <img src={maps[type]} alt={mapLabels[type]} className="aspect-square w-full rounded-lg border border-graphite-700 object-cover" />
              <p className="mt-3 text-xs font-semibold text-slate-300">{mapLabels[type]}</p>
            </Panel>
          ))}
        </div>
      </div>
    </div>
  );
}
