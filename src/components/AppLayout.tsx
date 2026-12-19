import { Menu } from 'lucide-react';
import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { modules } from '../data/modules';
import { useSettingsStore } from '../store/useSettingsStore';
import { Sidebar } from './Sidebar';

const pageLabels: Record<string, string> = {
  '/': 'Tableau de bord',
  '/parametres': 'Paramètres',
  '/generation': 'Générateur procédural',
};

modules.forEach((module) => {
  pageLabels[module.path] = module.label;
});

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const sidebarCollapsed = useSettingsStore((state) => state.sidebarCollapsed);
  const toggleSidebar = useSettingsStore((state) => state.toggleSidebar);
  const location = useLocation();
  const pageLabel = location.pathname.startsWith('/editeur/')
    ? 'Éditeur d’asset'
    : pageLabels[location.pathname] ?? 'Page introuvable';

  return (
    <div className="min-h-screen text-slate-200">
      <Sidebar
        collapsed={sidebarCollapsed}
        mobileOpen={mobileOpen}
        onNavigate={() => setMobileOpen(false)}
        onToggleCollapse={toggleSidebar}
      />
      <div className={`min-h-screen transition-all duration-200 ${sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-72'}`}>
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-white/10 bg-graphite-950/70 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="rounded-xl border border-white/10 p-2 text-slate-300 hover:bg-white/10 lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Ouvrir la navigation"
            >
              <Menu size={19} />
            </button>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-500">Warforge Engine</p>
              <p className="font-display text-sm font-semibold uppercase tracking-wider text-slate-200">{pageLabel}</p>
            </div>
          </div>
          <span className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_#6ee7b7]" />
            ENGINE LOCAL
          </span>
        </header>
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
