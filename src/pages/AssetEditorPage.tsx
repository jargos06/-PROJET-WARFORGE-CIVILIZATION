import { ArrowLeft, Save } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ModelViewer } from '../components/ModelViewer';
import { Button, Field, PageHeader, Panel, SelectInput, TextArea, TextInput } from '../components/ui';
import { eras } from '../data/eras';
import { useStudioStore } from '../store/useStudioStore';
import type { AssetCategory, Civilization, GameAsset, ModelKind } from '../types';
import { categoryLabels, createAsset, modelCategories, moduleByCategory } from '../utils/assetFactory';

const modelKinds: ModelKind[] = ['soldat', 'vehicule', 'aeronef', 'navire', 'machine', 'batiment'];

function AssetEditorForm({
  initialAsset,
  isNew,
  civilizations,
  onSave,
}: {
  initialAsset: GameAsset;
  isNew: boolean;
  civilizations: Civilization[];
  onSave: (asset: GameAsset) => void;
}) {
  const [draft, setDraft] = useState(initialAsset);
  const navigate = useNavigate();

  const patch = (value: Partial<GameAsset>) => setDraft((current) => ({ ...current, ...value }));
  const patchModel = (value: Partial<GameAsset['model']>) =>
    setDraft((current) => ({ ...current, model: { ...current.model, ...value } }));
  const patchStats = (key: keyof GameAsset['stats'], value: number) =>
    setDraft((current) => ({ ...current, stats: { ...current.stats, [key]: value } }));
  const selectCivilization = (id: string) => {
    const civilization = civilizations.find((item) => item.id === id);
    setDraft((current) => ({
      ...current,
      civilizationId: id || undefined,
      era: civilization?.era ?? current.era,
      model: {
        ...current.model,
        color: civilization?.primaryColor ?? current.model.color,
        accentColor: civilization?.secondaryColor ?? current.model.accentColor,
      },
    }));
  };
  const save = () => {
    onSave({ ...draft, updatedAt: new Date().toISOString() });
    navigate('/bibliotheque');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader
        eyebrow="ÉDITEUR D’ASSET"
        title={isNew ? 'Créer un asset' : `Modifier ${draft.name}`}
        description="Configurez le modèle, les couleurs, les statistiques et les métadonnées de votre création."
        actions={<Link to="/bibliotheque" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-ice-300"><ArrowLeft size={16} /> Bibliothèque</Link>}
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <div className="space-y-6">
          <Panel className="grid gap-4 sm:grid-cols-2">
            <Field label="Catégorie">
              <SelectInput
                value={draft.category}
                disabled={!isNew}
                onChange={(event) => setDraft(createAsset(event.target.value as AssetCategory, civilizations[0]))}
              >
                {(isNew ? modelCategories : (Object.keys(categoryLabels) as AssetCategory[])).map((category) => <option key={category} value={category}>{categoryLabels[category]}</option>)}
              </SelectInput>
            </Field>
            <Field label="Nom">
              <TextInput required value={draft.name} onChange={(event) => patch({ name: event.target.value })} />
            </Field>
            <Field label="Sous-catégorie">
              <TextInput value={draft.subcategory} onChange={(event) => patch({ subcategory: event.target.value })} />
            </Field>
            <Field label="Civilisation">
              <SelectInput value={draft.civilizationId ?? ''} onChange={(event) => selectCivilization(event.target.value)}>
                <option value="">Aucune</option>
                {civilizations.map((civilization) => <option key={civilization.id} value={civilization.id}>{civilization.flag} {civilization.name}</option>)}
              </SelectInput>
            </Field>
            <Field label="Époque">
              <SelectInput value={draft.era} onChange={(event) => patch({ era: event.target.value })}>
                {eras.map((era) => <option key={era} value={era}>{era}</option>)}
              </SelectInput>
            </Field>
            <Field label="Collection">
              <TextInput value={draft.collection} onChange={(event) => patch({ collection: event.target.value })} />
            </Field>
            <Field label="Description">
              <TextArea value={draft.description} onChange={(event) => patch({ description: event.target.value })} />
            </Field>
            <Field label={`Niveau technologique : ${draft.techLevel}`}>
              <input type="range" min="1" max="10" value={draft.techLevel} onChange={(event) => patch({ techLevel: Number(event.target.value) })} className="w-full accent-ice-500" />
            </Field>
          </Panel>

          <Panel>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-slate-300">Statistiques de jeu</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {(['attaque', 'defense', 'vitesse', 'sante'] as const).map((stat) => (
                <Field key={stat} label={stat.charAt(0).toUpperCase() + stat.slice(1)}>
                  <TextInput type="number" min="0" max="100" value={draft.stats[stat]} onChange={(event) => patchStats(stat, Number(event.target.value))} />
                </Field>
              ))}
            </div>
          </Panel>

          <Panel className="grid gap-4 sm:grid-cols-2">
            <Field label="Type de modèle">
              <SelectInput value={draft.model.kind} onChange={(event) => patchModel({ kind: event.target.value as ModelKind })}>
                {modelKinds.map((kind) => <option key={kind} value={kind}>{kind}</option>)}
              </SelectInput>
            </Field>
            <Field label={`Échelle : ${draft.model.scale}`}>
              <input type="range" min="0.5" max="2" step="0.1" value={draft.model.scale} onChange={(event) => patchModel({ scale: Number(event.target.value) })} className="w-full accent-ice-500" />
            </Field>
            <Field label="Couleur principale">
              <input type="color" value={draft.model.color} onChange={(event) => patchModel({ color: event.target.value })} className="h-10 w-full rounded-lg border border-graphite-700 bg-graphite-900" />
            </Field>
            <Field label="Couleur d’accent">
              <input type="color" value={draft.model.accentColor} onChange={(event) => patchModel({ accentColor: event.target.value })} className="h-10 w-full rounded-lg border border-graphite-700 bg-graphite-900" />
            </Field>
            <label className="flex items-center gap-3 text-sm text-slate-300 sm:col-span-2">
              <input type="checkbox" checked={draft.model.wireframe} onChange={(event) => patchModel({ wireframe: event.target.checked })} className="h-4 w-4 accent-ice-500" />
              Affichage filaire
            </label>
          </Panel>
        </div>

        <div className="space-y-4">
          <Panel>
            <h2 className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-slate-300">Aperçu 3D</h2>
            {modelCategories.includes(draft.category) ? (
              <ModelViewer model={draft.model} label={`Aperçu 3D de ${draft.name}`} className="h-[420px] w-full overflow-hidden rounded-lg" />
            ) : (
              <Link to={moduleByCategory[draft.category]} className="flex h-40 items-center justify-center rounded-lg border border-dashed border-graphite-700 text-sm text-ice-300">
                Ouvrir l’éditeur {categoryLabels[draft.category]}
              </Link>
            )}
            <p className="mt-3 text-xs leading-5 text-slate-500">Rotation, zoom et déplacement de caméra avec la souris.</p>
          </Panel>
          <Button onClick={save} className="w-full"><Save size={16} /> Enregistrer dans la bibliothèque</Button>
        </div>
      </div>
    </div>
  );
}

export function AssetEditorPage() {
  const { id = 'nouveau' } = useParams();
  const [searchParams] = useSearchParams();
  const assets = useStudioStore((state) => state.assets);
  const civilizations = useStudioStore((state) => state.civilizations);
  const addAsset = useStudioStore((state) => state.addAsset);
  const updateAsset = useStudioStore((state) => state.updateAsset);
  const existing = assets.find((asset) => asset.id === id);
  const requestedCategory = searchParams.get('categorie') as AssetCategory | null;
  const category = requestedCategory && modelCategories.includes(requestedCategory) ? requestedCategory : 'unite';
  const initialAsset = existing ?? createAsset(category, civilizations[0]);

  return (
    <AssetEditorForm
      key={id}
      initialAsset={initialAsset}
      isNew={!existing}
      civilizations={civilizations}
      onSave={(asset) => (existing ? updateAsset(asset) : addAsset(asset))}
    />
  );
}
