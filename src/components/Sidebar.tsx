import {
  HardDrive,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { modules } from '../data/modules';

type SidebarProps = {
  collapsed: boolean;
  mobileOpen: boolean;
  onNavigate: () => void;
  onToggleCollapse: () => void;
};

const primaryLinks = [
  { label: 'Tableau de bord', path: '/', icon: LayoutDashboard },
  { label: 'Générateur', path: '/generation', icon: Sparkles },
  ...modules.map((module) => ({ label: module.label, path: module.path, icon: module.icon })),
  { label: 'Paramètres', path: '/parametres', icon: Settings },
];

export function Sidebar({ collapsed, mobileOpen, onNavigate, onToggleCollapse }: SidebarProps) {
  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Fermer le menu"
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={onNavigate}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-white/10 bg-graphite-950/90 backdrop-blur-xl transition-all duration-200 lg:translate-x-0 ${
          collapsed ? 'lg:w-20' : 'lg:w-72'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className={`flex h-16 items-center border-b border-white/10 ${collapsed ? 'lg:justify-center lg:px-0' : 'justify-between'} px-4`}>
          <NavLink to="/" onClick={onNavigate} className="flex items-center gap-3" aria-label="WARFORGE CIVILIZATION — accueil">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-ice-400/40 bg-ice-500/10 text-ice-300 shadow-glow">
              <Shield size={20} />
            </span>
            <span className={collapsed ? 'lg:hidden' : ''}>
              <span className="block font-display text-sm font-bold uppercase tracking-[0.16em] text-slate-100">WARFORGE</span>
              <span className="block text-[10px] font-medium tracking-[0.28em] text-ice-400">CIVILIZATION</span>
            </span>
          </NavLink>
          <button type="button" className="rounded-md p-2 text-slate-400 hover:bg-graphite-800 hover:text-slate-100 lg:hidden" onClick={onNavigate} aria-label="Fermer la navigation">
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Navigation principale">
          {primaryLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={onNavigate}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg border px-3 py-2.5 text-sm transition-colors ${
                    collapsed ? 'lg:justify-center lg:px-0' : ''
                  } ${
                    isActive
                      ? 'border-ice-400/40 bg-ice-500/10 text-ice-300 shadow-glow'
                      : 'border-transparent text-slate-400 hover:bg-graphite-800 hover:text-slate-100'
                  }`
                }
              >
                <Icon size={18} className="shrink-0" />
                <span className={collapsed ? 'lg:hidden' : ''}>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className={`border-t border-white/10 p-3 ${collapsed ? 'lg:flex lg:justify-center' : ''}`}>
          <div className={`flex items-center gap-3 rounded-lg bg-graphite-850 px-3 py-2 text-xs text-slate-400 ${collapsed ? 'lg:bg-transparent lg:p-0' : ''}`}>
            <HardDrive size={16} className="shrink-0 text-ice-400" />
            <span className={collapsed ? 'lg:hidden' : ''}>Stockage local actif</span>
          </div>
          <button
            type="button"
            onClick={onToggleCollapse}
            className="mt-2 hidden w-full items-center gap-3 rounded-lg px-3 py-2 text-xs text-slate-500 hover:bg-graphite-800 hover:text-slate-300 lg:flex"
            aria-label={collapsed ? 'Déployer la barre latérale' : 'Réduire la barre latérale'}
          >
            {collapsed ? <PanelLeftOpen size={16} className="mx-auto" /> : <PanelLeftClose size={16} />}
            <span className={collapsed ? 'lg:hidden' : ''}>Réduire le menu</span>
          </button>
        </div>
      </aside>
    </>
  );
}
