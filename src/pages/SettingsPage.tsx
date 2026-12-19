import { RotateCcw, SidebarClose, SidebarOpen } from 'lucide-react';
import { useSettingsStore } from '../store/useSettingsStore';

export function SettingsPage() {
  const sidebarCollapsed = useSettingsStore((state) => state.sidebarCollapsed);
  const setSidebarCollapsed = useSettingsStore((state) => state.setSidebarCollapsed);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <p className="text-xs font-bold tracking-[0.18em] text-ice-400">CONFIGURATION</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-100">Paramètres</h1>
        <p className="mt-3 text-sm text-slate-400">Les assets et civilisations sont conservés dans IndexedDB sur cet appareil.</p>
      </div>

      <section className="rounded-xl border border-graphite-700 bg-graphite-850 p-6">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-graphite-900 text-ice-400">
              {sidebarCollapsed ? <SidebarOpen size={19} /> : <SidebarClose size={19} />}
            </span>
            <div>
              <h2 className="font-semibold text-slate-200">Réduire la barre latérale</h2>
              <p className="mt-1 max-w-md text-sm leading-6 text-slate-500">Affiche uniquement les icônes de navigation sur les écrans de bureau.</p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={sidebarCollapsed}
            aria-label="Réduire la barre latérale"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className={`relative h-7 w-12 shrink-0 rounded-full border transition-colors ${sidebarCollapsed ? 'border-ice-500 bg-ice-500' : 'border-graphite-700 bg-graphite-800'}`}
          >
            <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${sidebarCollapsed ? 'left-6' : 'left-1'}`} />
          </button>
        </div>
      </section>

      <section className="rounded-xl border border-graphite-700 bg-graphite-850 p-6">
        <h2 className="font-semibold text-slate-200">Préférences locales</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">Les créations sont stockées dans IndexedDB. Les réglages d’interface utilisent le stockage local du navigateur et restent disponibles hors ligne.</p>
        <button
          type="button"
          onClick={() => setSidebarCollapsed(false)}
          className="mt-5 inline-flex items-center gap-2 rounded-lg border border-graphite-700 bg-graphite-900 px-4 py-2 text-sm font-semibold text-slate-300 hover:border-ice-500/40 hover:text-ice-300"
        >
          <RotateCcw size={15} /> Réinitialiser l’interface
        </button>
      </section>
    </div>
  );
}
