import { ArrowRight } from 'lucide-react';
import type { ParsedKit, TrackGroup, WorkspaceState, WorkspaceView } from '../types/kit';

interface OverviewViewProps {
  kit: ParsedKit;
  state: WorkspaceState;
  onNavigate: (view: WorkspaceView) => void;
  onSelectTrack: (track: TrackGroup) => void;
}

const CONTENT_TYPES = [
  {
    index: '01',
    title: 'Contenuto esplicito di una fonte',
    description:
      'Argomento direttamente presente in un corso, guida, libro, articolo, video o documento, con riferimento preciso.',
  },
  {
    index: '02',
    title: 'Sintesi fra fonti',
    description:
      'Conclusione didattica ottenuta mettendo in relazione più fonti convergenti, citando tutte le fonti e spiegando il collegamento.',
  },
  {
    index: '03',
    title: 'Contesto o definizione verificata',
    description:
      'Informazione necessaria per comprendere un contenuto, sostenuta da documentazione ufficiale o tecnica affidabile.',
  },
  {
    index: '04',
    title: 'Lacuna o ipotesi non confermata',
    description:
      'Non presentata come conoscenza acquisita né come lezione prescrittiva; rimane nel registro delle questioni aperte.',
  },
];

const SOURCE_HIERARCHY = [
  {
    level: 'Livello A',
    label: 'Fonte primaria ufficiale',
    detail: 'Riot Games, patch notes, documentazione tecnica, dati e asset ufficiali.',
  },
  {
    level: 'Livello B',
    label: "Fonte originale dell'istruttore",
    detail: 'Corsi e guide del coach, Academy, syllabus, libri e materiali pubblicati dall’autore.',
  },
  {
    level: 'Livello C',
    label: 'Contenuto didattico diretto',
    detail: 'Video, VOD review, lezioni pubbliche, podcast e trascrizioni del coach con contesto verificato.',
  },
  {
    level: 'Livello D',
    label: 'Analisi competitiva / statistica',
    detail: 'Piattaforme statistiche, database professionali e analisi con campione, regione, elo e patch esplicitati.',
  },
  {
    level: 'Livello E',
    label: 'Community e discussioni',
    detail: 'Reddit, Discord pubblico, forum e commenti: utili solo come piste da verificare.',
  },
];

const TRACK_ORDER: TrackGroup[] = [
  'Comune',
  'Top',
  'Jungle',
  'Mid',
  'ADC',
  'Support',
  'Champion',
  'Mentalità',
  'Scenari',
];

export function OverviewView({ kit, state, onNavigate, onSelectTrack }: OverviewViewProps) {
  const verifiedNodes = kit.nodes.filter((n) => {
    const st = state.nodeRecords[n.id]?.status;
    return st === 'Verificato' || st === 'Redatto';
  }).length;
  const linkedSourcesCount = kit.nodes.filter(
    (n) => (state.nodeRecords[n.id]?.linkedSourceIds.length ?? 0) > 0
  ).length;
  const checklistDoneCount = kit.checklist.filter((c) => state.checklistDone[c.id]).length;
  const deliverablesDoneCount = kit.deliverables.filter(
    (d) => state.deliverableStatuses[d.number] === 'Completato'
  ).length;
  const totalSources = kit.sources.length + kit.statSources.length + state.customSources.length;

  const trackSummaries = TRACK_ORDER.map((track) => {
    const nodes = kit.nodes.filter((n) => n.track === track);
    const modules = kit.modules.filter((m) => m.track === track);
    const done = nodes.filter((n) => {
      const st = state.nodeRecords[n.id]?.status;
      return st === 'Verificato' || st === 'Redatto';
    }).length;
    const withSources = nodes.filter(
      (n) => (state.nodeRecords[n.id]?.linkedSourceIds.length ?? 0) > 0
    ).length;
    return {
      track,
      moduleCount: modules.length,
      nodeCount: nodes.length,
      done,
      withSources,
    };
  });

  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>Versione {kit.version}</span>
          <span aria-hidden="true">·</span>
          <span>Ricognizione iniziale: {kit.referenceDate}</span>
          <span aria-hidden="true">·</span>
          <span>Sorgente: KIT_MASTER_LEAGUE_OF_LEGENDS_0_TO_CHALLENGER.md</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 max-w-3xl">
          Progetto corso e manuale League of Legends 0 to Challenger
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          Workspace operativo costruito integralmente sul Kit Master del repository. Nessuna regola,
          soglia o lezione viene inventata: la griglia candidata, le fonti iniziali, i modelli di
          registro e la checklist provengono direttamente dal documento originale.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('curriculum')}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Esplora curriculum
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('sources')}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Apri registro fonti
          </button>
          <button
            type="button"
            onClick={() => onNavigate('document')}
            className="px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Leggi documento integrale
          </button>
        </div>
      </section>

      <section className="grid grid-cols-2 lg:grid-cols-4 border-y border-slate-200 dark:border-slate-800 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
        <div className="py-5 pr-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Nodi candidati (Parte II)</div>
          <div className="mt-1 text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {kit.nodes.length}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {verifiedNodes} verificati o redatti · {linkedSourcesCount} con fonte
          </div>
        </div>
        <div className="py-5 lg:px-5 pl-4 lg:pl-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">Fonti catalogate</div>
          <div className="mt-1 text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {totalSources}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {kit.sources.length} iniziali · {kit.statSources.length} statistiche · {state.customSources.length} aggiunte
          </div>
        </div>
        <div className="py-5 pr-4 lg:px-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">Output previsti (§17)</div>
          <div className="mt-1 text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {deliverablesDoneCount} / {kit.deliverables.length}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            File finali pianificati completati
          </div>
        </div>
        <div className="py-5 pl-4 lg:pl-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">Checklist finale (Parte VII)</div>
          <div className="mt-1 text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {checklistDoneCount} / {kit.checklist.length}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Controlli anti-omissioni spuntati
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Copertura per percorso
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Seleziona un percorso per aprire i relativi nodi candidati e collegare le fonti.
            </p>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {kit.modules.length} moduli complessivi
          </span>
        </div>

        <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/60">
              <tr>
                <th className="py-2.5 px-4 font-medium">Percorso</th>
                <th className="py-2.5 px-4 font-medium text-right tabular-nums">Moduli</th>
                <th className="py-2.5 px-4 font-medium text-right tabular-nums">Nodi candidati</th>
                <th className="py-2.5 px-4 font-medium text-right tabular-nums">Con fonte</th>
                <th className="py-2.5 px-4 font-medium text-right tabular-nums">Verificati / Redatti</th>
                <th className="py-2.5 px-4 font-medium text-right">Azione</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {trackSummaries.map((row) => (
                <tr
                  key={row.track}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="py-2.5 px-4 font-medium text-slate-900 dark:text-slate-100">
                    {row.track}
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums text-slate-600 dark:text-slate-300">
                    {row.moduleCount}
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums text-slate-900 dark:text-slate-100">
                    {row.nodeCount}
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums text-slate-600 dark:text-slate-300">
                    {row.withSources}
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums text-slate-600 dark:text-slate-300">
                    {row.done} / {row.nodeCount}
                  </td>
                  <td className="py-2.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => onSelectTrack(row.track)}
                      className="text-xs font-medium text-blue-800 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
                    >
                      Apri nodi
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
        <div className="space-y-4">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Regola fondamentale: non inventare
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Ogni contenuto inserito nel manuale deve essere classificato in una delle quattro
              categorie previste dal §2.1 del Kit.
            </p>
          </div>
          <ol className="divide-y divide-slate-200 dark:divide-slate-800">
            {CONTENT_TYPES.map((item) => (
              <li key={item.index} className="py-3.5">
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {item.index}. {item.title}
                </div>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-4">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Gerarchia indicativa delle fonti (§3.1)
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Le fonti vanno valutate per autore, evidenze, competenza specifica, attualità e
              trasparenza senza applicare la scala in modo meccanico.
            </p>
          </div>
          <ul className="divide-y divide-slate-200 dark:divide-slate-800">
            {SOURCE_HIERARCHY.map((item) => (
              <li key={item.level} className="py-3.5">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-mono text-xs font-medium text-blue-800 dark:text-blue-400">
                    {item.level}
                  </span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.label}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-slate-200 dark:border-slate-800 pt-6 text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
        <p className="font-semibold text-slate-900 dark:text-slate-100">
          Fuori ambito in questa fase (§12 e §13)
        </p>
        <p className="mt-1">
          I casi studio specifici/off-meta (es. Inting Sion Attack Speed Mid), il revisore replay e
          il Coach AI autonomo restano esplicitamente fuori perimetro finché il corso e il manuale
          generale non siano completati e verificati.
        </p>
      </section>
    </div>
  );
}
