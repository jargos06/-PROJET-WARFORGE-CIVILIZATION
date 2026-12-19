import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Button, Field, PageHeader, Panel, SelectInput, TextArea, TextInput } from '../components/ui';
import { eras } from '../data/eras';
import { useStudioStore } from '../store/useStudioStore';
import type { Civilization } from '../types';
import { createEmptyCivilization } from '../utils/assetFactory';

export function CivilizationsPage() {
  const civilizations = useStudioStore((state) => state.civilizations);
  const addCivilization = useStudioStore((state) => state.addCivilization);
  const updateCivilization = useStudioStore((state) => state.updateCivilization);
  const deleteCivilization = useStudioStore((state) => state.deleteCivilization);
  const [draft, setDraft] = useState<Civilization | null>(null);

  const save = () => {
    if (!draft) return;
    if (civilizations.some((item) => item.id === draft.id)) updateCivilization(draft);
    else addCivilization(draft);
    setDraft(null);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader
        eyebrow="IDENTITÉS"
        title="Civilisations"
        description="Créez des identités visuelles et culturelles cohérentes pour toutes vos créations."
        actions={<Button onClick={() => setDraft(createEmptyCivilization())}><Plus size={16} /> Nouvelle civilisation</Button>}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {civilizations.map((civilization) => (
          <Panel key={civilization.id}>
            <div className="flex items-start justify-between gap-3">
              <span className="text-3xl">{civilization.flag}</span>
              <div className="flex gap-1">
                <span className="h-5 w-5 rounded-full border border-white/20" style={{ backgroundColor: civilization.primaryColor }} />
                <span className="h-5 w-5 rounded-full border border-white/20" style={{ backgroundColor: civilization.secondaryColor }} />
              </div>
            </div>
            <h2 className="mt-4 text-lg font-bold text-slate-100">{civilization.name}</h2>
            <p className="mt-1 text-xs text-slate-500">{civilization.era} · {civilization.architecture}</p>
            <p className="mt-3 text-sm leading-6 text-slate-400">{civilization.culture}</p>
            <div className="mt-4 flex gap-2">
              <Button variant="secondary" onClick={() => setDraft({ ...civilization, advantages: [...civilization.advantages] })}><Pencil size={14} /> Modifier</Button>
              <Button variant="danger" onClick={() => window.confirm(`Supprimer ${civilization.name} ?`) && deleteCivilization(civilization.id)}><Trash2 size={14} /></Button>
            </div>
          </Panel>
        ))}
      </div>
      {civilizations.length === 0 && !draft && <Panel className="text-center text-sm text-slate-500">Aucune civilisation. Créez votre première identité.</Panel>}

      {draft && (
        <Panel className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-100">Éditeur de civilisation</h2>
            <Button variant="secondary" onClick={() => setDraft(null)}>Annuler</Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Nom"><TextInput value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} /></Field>
            <Field label="Drapeau (emoji)"><TextInput value={draft.flag} onChange={(event) => setDraft({ ...draft, flag: event.target.value })} /></Field>
            <Field label="Époque"><SelectInput value={draft.era} onChange={(event) => setDraft({ ...draft, era: event.target.value })}>{eras.map((era) => <option key={era}>{era}</option>)}</SelectInput></Field>
            <Field label="Couleur principale"><input type="color" value={draft.primaryColor} onChange={(event) => setDraft({ ...draft, primaryColor: event.target.value })} className="h-10 w-full rounded-lg border border-graphite-700 bg-graphite-900" /></Field>
            <Field label="Couleur secondaire"><input type="color" value={draft.secondaryColor} onChange={(event) => setDraft({ ...draft, secondaryColor: event.target.value })} className="h-10 w-full rounded-lg border border-graphite-700 bg-graphite-900" /></Field>
            <Field label="Style architectural"><TextInput value={draft.architecture} onChange={(event) => setDraft({ ...draft, architecture: event.target.value })} /></Field>
            <Field label="Technologie"><TextInput value={draft.technology} onChange={(event) => setDraft({ ...draft, technology: event.target.value })} /></Field>
            <Field label="Culture visuelle"><TextInput value={draft.culture} onChange={(event) => setDraft({ ...draft, culture: event.target.value })} /></Field>
            <Field label="Avantages (séparés par des virgules)"><TextArea value={draft.advantages.join(', ')} onChange={(event) => setDraft({ ...draft, advantages: event.target.value.split(',').map((item) => item.trim()).filter(Boolean) })} /></Field>
          </div>
          <Button onClick={save}>Enregistrer la civilisation</Button>
        </Panel>
      )}
    </div>
  );
}
