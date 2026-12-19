import { ArrowRight, Boxes, Database, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ModelViewer } from '../components/ModelViewer';
import { Button, Panel } from '../components/ui';
import { modules } from '../data/modules';
import { useStudioStore } from '../store/useStudioStore';
import type { GameAsset } from '../types';

const heroModel: GameAsset['model'] = {
  kind: 'vehicule',
  color: '#4b91f5',
  accentColor: '#b9d7ff',
  scale: 1.25,
  wireframe: false,
};

export function DashboardPage() {
  const assets = useStudioStore((state) => state.assets);
  const civilizations = useStudioStore((state) => state.civilizations);

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-graphite-850/90 via-graphite-900/95 to-graphite-950 shadow-panel">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-ice-500/20 blur-3xl" />
        <div className="relative grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-ice-400">STUDIO DE CRÉATION STRATÉGIQUE</p>
            <h1 className="mt-3 bg-gradient-to-r from-white via-slate-100 to-ice-300 bg-clip-text font-display text-5xl font-bold uppercase leading-none tracking-wide text-transparent sm:text-6xl">
              WARFORGE CIVILIZATION
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
              Créez des civilisations, des armées, des machines, des textures, des terrains et des cartes dans un studio 3D local.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/bibliotheque"><Button>Ouvrir la bibliothèque</Button></Link>
              <Link to="/generation"><Button variant="secondary"><Sparkles size={15} /> Générateur procédural</Button></Link>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 text-[10px] font-bold tracking-[0.18em] text-slate-400">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">3D TEMPS RÉEL</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">TEXTURES PBR</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">HORS LIGNE</span>
            </div>
          </div>
          <div className="animate-float-slow relative">
            <div className="absolute inset-10 rounded-full bg-ice-500/20 blur-3xl" />
            <ModelViewer
              model={heroModel}
              label="Aperçu 3D d’un véhicule Warforge"
              className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-white/10 bg-graphite-950/60 shadow-glow sm:h-[380px]"
            />
            <div className="absolute bottom-4 left-4 rounded-lg border border-white/10 bg-graphite-950/80 px-3 py-2 font-display text-xs font-semibold uppercase tracking-[0.18em] text-ice-300 backdrop-blur">
              Blindé // MK I
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3" aria-label="Indicateurs du projet">
        <Panel><Boxes className="text-ice-400" size={20} /><p className="mt-4 font-display text-3xl font-bold text-slate-100">{assets.length}</p><p className="mt-1 text-xs text-slate-500">assets dans la bibliothèque</p></Panel>
        <Panel><Sparkles className="text-ice-400" size={20} /><p className="mt-4 font-display text-3xl font-bold text-slate-100">{civilizations.length}</p><p className="mt-1 text-xs text-slate-500">civilisations créées</p></Panel>
        <Panel><Database className="text-ice-400" size={20} /><p className="mt-4 font-display text-3xl font-bold text-slate-100">IndexedDB</p><p className="mt-1 text-xs text-slate-500">persistance locale</p></Panel>
      </section>

      <section>
        <div className="mb-4">
          <p className="text-[10px] font-bold tracking-[0.24em] text-ice-400">ATELIERS // 12 MODULES</p>
          <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-wide text-slate-100">Architecture du studio</h2>
          <p className="mt-1 text-sm text-slate-500">Accédez aux ateliers et à la bibliothèque.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <Link key={module.id} to={module.path} className="group rounded-2xl border border-white/10 bg-graphite-850/70 p-5 backdrop-blur transition-all hover:-translate-y-1 hover:border-ice-400/50 hover:shadow-glow">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-graphite-950 text-ice-400"><Icon size={19} /></span>
                  <span className="rounded-full bg-graphite-950 px-2.5 py-1 text-[10px] font-semibold text-slate-500">Phase {module.phase}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold uppercase tracking-wide text-slate-200 group-hover:text-ice-300">{module.label}</h3>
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
