import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-white/10 bg-graphite-850/80 p-5 shadow-panel backdrop-blur-xl ${className}`}>{children}</section>;
}

export function PageHeader({ eyebrow, title, description, actions }: { eyebrow: string; title: string; description: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="text-xs font-bold tracking-[0.24em] text-ice-400">{eyebrow}</p>
        <h1 className="mt-2 bg-gradient-to-r from-slate-50 to-ice-300 bg-clip-text font-display text-4xl font-bold uppercase tracking-wide text-transparent">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">{description}</p>
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block space-y-2 text-xs font-semibold text-slate-400">
      <span>{label}</span>
      {children}
    </label>
  );
}

const inputClass = 'w-full rounded-xl border border-white/10 bg-graphite-950/80 px-3 py-2 text-sm text-slate-200 outline-none transition-all focus:border-ice-400 focus:ring-2 focus:ring-ice-500/20';

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${inputClass} ${props.className ?? ''}`} />;
}

export function SelectInput(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`${inputClass} ${props.className ?? ''}`} />;
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${inputClass} min-h-24 resize-y ${props.className ?? ''}`} />;
}

export function RangeInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input type="range" {...props} className={`w-full cursor-pointer accent-ice-400 ${props.className ?? ''}`} />;
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'danger';
};

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  const variants = {
    primary: 'border-ice-400/60 bg-gradient-to-r from-ice-500 to-ice-400 text-graphite-950 shadow-glow hover:from-ice-400 hover:to-ice-300',
    secondary: 'border-white/10 bg-white/5 text-slate-300 hover:border-ice-400/40 hover:bg-white/10 hover:text-ice-300',
    danger: 'border-red-500/30 bg-red-500/10 text-red-300 hover:bg-red-500/20',
  };
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold tracking-wide transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:transform-none ${variants[variant]} ${className}`}
    />
  );
}
