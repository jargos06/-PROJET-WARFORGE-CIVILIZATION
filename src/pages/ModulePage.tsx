import { Pencil, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, PageHeader, Panel } from '../components/ui';
import type { ModuleDefinition } from '../data/modules';
import { useStudioStore } from '../store/useStudioStore';
import { categoryByModule, categoryLabels } from '../utils/assetFactory';

export function ModulePage({ module }: { module: ModuleDefinition }) {
  const category = categoryByModule[module.id];
  const assets = useStudioStore((state) => state.assets).filter((asset) => asset.category === category);
  const Icon = module.icon;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader
        eyebrow="ATELIER"
        title={module.label}
        description={module.description}
        actions={category && <Link to={`/editeur/nouveau?categorie=${category}`}><Button><Plus size={15} /> Créer</Button></Link>}
      />
      <Panel className="flex items-center gap-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-ice-500/10 text-ice-300"><Icon size={21} /></span>
        <p className="text-sm text-slate-400">{assets.length} création(s) de type {category ? categoryLabels[category] : 'asset'} dans la bibliothèque locale.</p>
      </Panel>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {assets.map((asset) => (
          <Panel key={asset.id}>
            <h2 className="text-lg font-bold text-slate-100">{asset.name}</h2>
            <p className="mt-2 text-xs text-slate-500">{asset.subcategory} · {asset.era}</p>
            <p className="mt-3 text-sm leading-6 text-slate-400">{asset.description || 'Aucune description.'}</p>
            <Link to={`/editeur/${asset.id}`} className="mt-4 inline-flex"><Button variant="secondary"><Pencil size={14} /> Modifier</Button></Link>
          </Panel>
        ))}
      </div>
      {assets.length === 0 && <Panel className="text-center text-sm text-slate-500">Cet atelier est vide. Créez votre première création.</Panel>}
    </div>
  );
}
