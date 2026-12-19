import { Copy, Download, Heart, Pencil, Search, Trash2, Upload } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, PageHeader, Panel, SelectInput, TextInput } from '../components/ui';
import { downloadJson, exportAssetsZip, parseImportJson } from '../services/exporter';
import { useStudioStore } from '../store/useStudioStore';
import type { AssetCategory } from '../types';
import { categoryLabels } from '../utils/assetFactory';

export function LibraryPage() {
  const assets = useStudioStore((state) => state.assets);
  const hydrated = useStudioStore((state) => state.hydrated);
  const deleteAsset = useStudioStore((state) => state.deleteAsset);
  const duplicateAsset = useStudioStore((state) => state.duplicateAsset);
  const toggleFavorite = useStudioStore((state) => state.toggleFavorite);
  const addAsset = useStudioStore((state) => state.addAsset);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'tous' | AssetCategory>('tous');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => assets.filter((asset) => {
    const matchesQuery = `${asset.name} ${asset.description} ${asset.collection} ${asset.subcategory}`.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === 'tous' || asset.category === category;
    return matchesQuery && matchesCategory && (!favoritesOnly || asset.favorite);
  }), [assets, category, favoritesOnly, query]);

  const importFile = async (file?: File) => {
    if (!file) return;
    const imported = parseImportJson(await file.text());
    imported.forEach(addAsset);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader
        eyebrow="RESSOURCES"
        title="Bibliothèque"
        description="Recherchez, filtrez, dupliquez, importez et exportez vos créations."
        actions={<Link to="/editeur/nouveau?categorie=unite"><Button><Pencil size={15} /> Nouvel asset</Button></Link>}
      />
      <Panel className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-3 text-slate-500" />
          <TextInput value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher un nom, une collection…" className="pl-9" />
        </div>
        <SelectInput value={category} onChange={(event) => setCategory(event.target.value as 'tous' | AssetCategory)} className="lg:w-56">
          <option value="tous">Toutes les catégories</option>
          {Object.entries(categoryLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </SelectInput>
        <Button variant={favoritesOnly ? 'primary' : 'secondary'} onClick={() => setFavoritesOnly((value) => !value)}><Heart size={15} /> Favoris</Button>
        <Button variant="secondary" onClick={() => fileRef.current?.click()}><Upload size={15} /> Importer</Button>
        <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(event) => void importFile(event.target.files?.[0])} />
        <Button variant="secondary" onClick={() => downloadJson({ assets: filtered }, 'warforge-selection.json')}><Download size={15} /> JSON</Button>
        <Button variant="secondary" onClick={() => void exportAssetsZip(filtered)}>ZIP</Button>
      </Panel>

      {!hydrated ? <Panel>Chargement de la bibliothèque locale…</Panel> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((asset) => (
            <Panel key={asset.id} className="flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ice-400">{categoryLabels[asset.category]}</p>
                  <h2 className="mt-2 text-lg font-bold text-slate-100">{asset.name}</h2>
                </div>
                <button type="button" aria-label={asset.favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'} onClick={() => toggleFavorite(asset.id)} className={asset.favorite ? 'text-ice-300' : 'text-slate-600 hover:text-ice-300'}>
                  <Heart size={18} fill={asset.favorite ? 'currentColor' : 'none'} />
                </button>
              </div>
              <p className="mt-2 text-xs text-slate-500">{asset.era} · {asset.collection}</p>
              <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">{asset.description || 'Aucune description.'}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link to={`/editeur/${asset.id}`}><Button variant="secondary"><Pencil size={14} /> Modifier</Button></Link>
                <Button variant="secondary" onClick={() => duplicateAsset(asset.id)}><Copy size={14} /> Dupliquer</Button>
                <Button variant="danger" onClick={() => window.confirm(`Supprimer ${asset.name} ?`) && deleteAsset(asset.id)}><Trash2 size={14} /></Button>
              </div>
            </Panel>
          ))}
        </div>
      )}
      {hydrated && filtered.length === 0 && <Panel className="text-center text-sm text-slate-500">Aucun asset ne correspond à ces filtres.</Panel>}
    </div>
  );
}
