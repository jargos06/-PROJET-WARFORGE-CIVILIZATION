import { ArrowRight, Boxes, Database, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, Panel } from '../components/ui';
import { modules } from '../data/modules';
import { useStudioStore } from '../store/useStudioStore';

export function DashboardPage() {
  const assets = useStudioStore((state) => state.assets);
  const civilizations = useStudioStore((state) => state.civilizations);

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section className="overflow-hidden rounded-2xl border border-graphite-700 bg-gradient-to-br from-graphite-850 via-graphite-900 to-graphite-950 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.24em] text-ice-400">STUDIO DE CRÉATION STRATÉGIQUE</p>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-50 sm:text-4xl">WARFORGE CIVILIZATION</h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
              Créez des civilisations, des armées, des machines, des textures, des terrains et des cartes, avec un stockage local hors ligne.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to="/bibliotheque"><Button>Ouvrir la bibliothèque</Button></Link>
              <Link to="/generation"><Button variant="secondary"><Sparkles size={15} /> Générateur procédural</Button></Link>
            </div>
          </div>
          <span className="w-fit rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300">
            Studio local opérationnel
          </span>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3" aria-label="Indicateurs du projet">
        <Panel><Boxes className="text-ice-400" size={20} /><p className="mt-4 text-2xl font-bold text-slate-100">{assets.length}</p><p className="mt-1 text-xs text-slate-500">assets dans la bibliothèque</p></Panel>
        <Panel><Sparkles className="text-ice-400" size={20} /><p className="mt-4 text-2xl font-bold text-slate-100">{civilizations.length}</p><p className="mt-1 text-xs text-slate-500">civilisations créées</p></Panel>
        <Panel><Database className="text-ice-400" size={20} /><p className="mt-4 text-2xl font-bold text-slate-100">IndexedDB</p><p className="mt-1 text-xs text-slate-500">persistance locale</p></Panel>
      </section>

      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-100">Architecture du studio</h2>
          <p className="mt-1 text-sm text-slate-500">Accédez aux ateliers et à la bibliothèque.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <Link key={module.id} to={module.path} className="group rounded-xl border border-graphite-700 bg-graphite-850 p-5 transition-colors hover:border-ice-500/40 hover:bg-graphite-800">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-graphite-700 bg-graphite-900 text-ice-400"><Icon size={19} /></span>
                  <span className="rounded-full bg-graphite-900 px-2.5 py-1 text-[10px] font-semibold text-slate-500">Phase {module.phase}</span>
                </div>
                <h3 className="mt-4 font-semibold text-slate-200 group-hover:text-ice-300">{module.label}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-500">{module.description}</p>
                <span className="mt-4 flex items-center gap-2 text-xs font-semibold text-ice-400">Ouvrir <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
