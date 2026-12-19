import { Download, FileJson, FolderArchive } from 'lucide-react';
import { Button, PageHeader, Panel } from '../components/ui';
import { downloadAssetZip, downloadJson, downloadModelGlb, downloadModelObj, downloadTextureMaps, exportAssetsZip } from '../services/exporter';
import { useStudioStore } from '../store/useStudioStore';
import { categoryLabels, modelCategories } from '../utils/assetFactory';

export function ExportPage() {
  const assets = useStudioStore((state) => state.assets);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader
        eyebrow="PIPELINE DE JEU"
        title="Exportation"
        description="Exportez vos assets en JSON, ZIP, GLB, OBJ ou en cartes PNG PBR."
        actions={<><Button variant="secondary" onClick={() => downloadJson({ assets }, 'warforge-bibliotheque.json')}><FileJson size={15} /> JSON global</Button><Button onClick={() => void exportAssetsZip(assets)}><FolderArchive size={15} /> ZIP global</Button></>}
      />
      <Panel><p className="text-sm text-slate-400">{assets.length} asset(s) disponible(s). Les formats disponibles dépendent du type de création.</p></Panel>
      <div className="grid gap-4 lg:grid-cols-2">
        {assets.map((asset) => (
          <Panel key={asset.id}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ice-400">{categoryLabels[asset.category]}</p>
                <h2 className="mt-2 text-lg font-bold text-slate-100">{asset.name}</h2>
              </div>
              <Download size={18} className="text-slate-500" />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => downloadJson(asset, `${asset.name}.json`)}>JSON</Button>
              <Button variant="secondary" onClick={() => void downloadAssetZip(asset)}>ZIP</Button>
              {modelCategories.includes(asset.category) && <Button variant="secondary" onClick={() => void downloadModelGlb(asset)}>GLB</Button>}
              {modelCategories.includes(asset.category) && <Button variant="secondary" onClick={() => downloadModelObj(asset)}>OBJ</Button>}
              {asset.texture && <Button variant="secondary" onClick={() => downloadTextureMaps(asset)}>PNG PBR</Button>}
            </div>
          </Panel>
        ))}
      </div>
      {assets.length === 0 && <Panel className="text-center text-sm text-slate-500">La bibliothèque est vide.</Panel>}
    </div>
  );
}
