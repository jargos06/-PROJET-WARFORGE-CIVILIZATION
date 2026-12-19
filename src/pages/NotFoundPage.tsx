import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center text-center">
      <p className="text-sm font-bold tracking-[0.2em] text-ice-400">404</p>
      <h1 className="mt-3 text-3xl font-bold text-slate-100">Page introuvable</h1>
      <p className="mt-3 text-sm leading-6 text-slate-500">L’adresse demandée ne correspond à aucun espace du studio.</p>
      <Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-ice-500 px-4 py-2 text-sm font-semibold text-graphite-950 hover:bg-ice-400">
        <ArrowLeft size={16} /> Retour au tableau de bord
      </Link>
    </div>
  );
}
