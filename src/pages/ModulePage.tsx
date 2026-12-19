import { ArrowLeft, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ModuleDefinition } from '../data/modules';

type ModulePageProps = {
  module: ModuleDefinition;
};

export function ModulePage({ module }: ModulePageProps) {
  const Icon = module.icon;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link to="/" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-ice-300">
        <ArrowLeft size={15} /> Tableau de bord
      </Link>
      <section className="rounded-2xl border border-graphite-700 bg-graphite-850 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-ice-500/30 bg-ice-500/10 text-ice-300">
              <Icon size={23} />
            </span>
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-ice-400">MODULE {module.id.toUpperCase()}</p>
              <h1 className="mt-2 text-2xl font-bold text-slate-100 sm:text-3xl">{module.label}</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">{module.description}</p>
            </div>
          </div>
          <span className="flex w-fit items-center gap-2 rounded-full border border-graphite-700 bg-graphite-900 px-3 py-2 text-xs text-slate-400">
            <Clock3 size={14} /> Phase {module.phase} planifiée
          </span>
        </div>
      </section>

      <section className="rounded-xl border border-graphite-700 bg-graphite-850 p-6">
        <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-300">Fonctionnalités prévues</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">
          {module.capabilities.map((capability) => (
            <li key={capability} className="rounded-lg border border-graphite-700 bg-graphite-900 p-4 text-sm leading-6 text-slate-400">
              {capability}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-ice-500/20 bg-ice-500/5 p-5 text-sm leading-6 text-slate-400">
        Cette page valide le routage et l’architecture du module. Les outils de création seront implémentés et testés lors de la phase {module.phase}.
      </section>
    </div>
  );
}
