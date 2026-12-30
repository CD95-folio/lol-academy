import { Check, Circle, ArrowRight, Clock } from 'lucide-react';

interface TimelineMilestone {
  phase: string;
  title: string;
  dateOrProgress: string;
  status: 'done' | 'current' | 'upcoming';
  statusLabel: string;
  facts: string[];
  nextTarget?: { label: string; section: 'live-sources' | 'dossier' | 'matrix' | 'questions' | 'manifest' };
}

const MILESTONES: TimelineMilestone[] = [
  {
    phase: 'Fase 0',
    title: 'Mandato e regole del progetto',
    dateOrProgress: 'Completata · 29 dic 2026',
    status: 'done',
    statusLabel: 'Completata',
    facts: [
      'Analisi integrale del Kit Master v1.0 (405 argomenti totali)',
      'Policy chiara: solo fonti gratuite aperte, esclusi corsi a pagamento/login',
      '11 voci variabili per patch/campione classificate come metodo live',
    ],
  },
  {
    phase: 'Fase 1',
    title: 'Ricerca fonti aperte e 44 dossier',
    dateOrProgress: 'Completata · 30 dic 2026',
    status: 'done',
    statusLabel: 'Completata',
    facts: [
      '58 fonti verificate: 29 gratuite attive, 14 escluse per policy, 15 bloccate/SPA/parziali',
      '394 / 394 argomenti stabili coperti nei dossier (Dossier 1–36 base + Dossier 37–44 recovery/errori)',
      'Copertura a livello modulo su Crisis_Handling, Counterplay, Exceptions e Cross_Links (0 placeholder)',
    ],
    nextTarget: { label: 'Apri registro fonti', section: 'live-sources' },
  },
  {
    phase: 'Fase 2',
    title: 'Alpha v1.0, prototipo grafico e PDF',
    dateOrProgress: 'Completata · 30 dic 2026',
    status: 'done',
    statusLabel: 'Completata',
    facts: [
      '21 / 21 questioni risolte o chiuse (inclusi OQ-019 recovery, OQ-020 wave 0:30 e OQ-021 audit Patch 26.1)',
      'Tabella risorse avviata (video pilota AloisNL verificato + 17 ancore moduli) · timbro patch reale ovunque',
      'Bug specchio mappa risolto: Freeze Difensivo su vera torre Top Blu · Gate conformità §13 protocollato',
    ],
    nextTarget: { label: 'Vedi lezione pilota', section: 'dossier' },
  },
  {
    phase: 'Fase 3',
    title: 'Scrittura manuale in Italiano (A0 → E0)',
    dateOrProgress: 'Prossimo passo · 1 / 394 scritta',
    status: 'current',
    statusLabel: 'Da avviare ora',
    facts: [
      '393 lezioni residue da scrivere in ordine A0 → E0 (per moduli completi al Via)',
      'Gate §13 e §10.5/§11.8–11.10: timer 26.1, PDF live, azioni reali, applicabilità a 2 fasce e livello',
      '1 video YouTube gratuito per lezione (o fonte scritta primaria se manca il video) + fonti cliccabili',
    ],
    nextTarget: { label: 'Apri matrice moduli', section: 'matrix' },
  },
  {
    phase: 'Fase 4',
    title: 'Brand, traduzione EN e sviluppo PWA',
    dateOrProgress: 'Non iniziata · Solo dopo Fase 3',
    status: 'upcoming',
    statusLabel: 'In attesa',
    facts: [
      'Brainstorming nome, logo e diciture finali + traduzione inglese dei moduli approvati',
      'PWA modulare predisposta in PWA_ARCHITECTURE_GUIDE.md (v0.7), zero codice ancora',
      'Deploy gratuito su Cloudflare Pages Free + repository privata (banda illimitata, 0 €)',
    ],
    nextTarget: { label: 'Leggi guida PWA', section: 'manifest' },
  },
  {
    phase: 'Futuro',
    title: 'Aggiornamenti Season e account opzionali',
    dateOrProgress: 'Opzionale · Post-lancio',
    status: 'upcoming',
    statusLabel: 'Opzionale',
    facts: [
      'Aggiornamento moduli stagionali e Archivio Storico per meccaniche non più in uso',
      'Eventuale login Google, sync cloud e contenuti a tier solo su backend autenticato',
    ],
  },
];

interface ProjectTimelineProps {
  onGoTo: (section: 'live-sources' | 'dossier' | 'matrix' | 'questions' | 'manifest') => void;
}

export function ProjectTimeline({ onGoTo }: ProjectTimelineProps) {
  const doneCount = MILESTONES.filter((m) => m.status === 'done').length;

  return (
    <section
      aria-label="Timeline reale del progetto"
      className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Timeline reale del progetto
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Solo fatti verificati: cosa è stato chiuso, dove siamo davvero e quali passi vengono dopo.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0 text-xs tabular-nums">
          <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
            {doneCount} fasi chiuse
          </span>
          <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
            |
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-amber-700 dark:text-amber-400">
            <span className="w-2 h-2 rounded-full bg-amber-500" aria-hidden="true" />
            1 / 394 lezioni scritte
          </span>
        </div>
      </div>

      {/* Compact horizontal phase progress bar (overview at a glance) */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2" aria-hidden="true">
        {MILESTONES.map((m) => (
          <div key={`bar-${m.phase}`} className="space-y-1">
            <div
              className={`h-2 rounded-full ${
                m.status === 'done'
                  ? 'bg-emerald-500'
                  : m.status === 'current'
                    ? 'bg-amber-500'
                    : 'bg-slate-200 dark:bg-slate-800'
              }`}
            />
            <div className="text-[11px] font-medium text-slate-600 dark:text-slate-400 truncate">
              {m.phase}
            </div>
          </div>
        ))}
      </div>

      {/* Detailed connected milestone list (clean 1-col mobile, 2-col desktop) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {MILESTONES.map((m) => {
          const isDone = m.status === 'done';
          const isCurrent = m.status === 'current';
          return (
            <div
              key={m.phase}
              className={`relative rounded-lg border p-4 flex flex-col gap-2.5 transition-colors ${
                isCurrent
                  ? 'border-amber-400 dark:border-amber-600/80 bg-amber-50/45 dark:bg-amber-950/15'
                  : isDone
                    ? 'border-emerald-200 dark:border-emerald-900/60 bg-slate-50/60 dark:bg-slate-900/50'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5 min-w-0">
                  <span
                    className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                      isDone
                        ? 'bg-emerald-600 text-white'
                        : isCurrent
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}
                    aria-hidden="true"
                  >
                    {isDone ? (
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    ) : isCurrent ? (
                      <Clock className="w-3.5 h-3.5 stroke-[2.2]" />
                    ) : (
                      <Circle className="w-2.5 h-2.5" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {m.phase}
                      </span>
                      <span className="text-[11px] text-slate-400 dark:text-slate-500">·</span>
                      <span className="text-[11px] text-slate-600 dark:text-slate-400 tabular-nums">
                        {m.dateOrProgress}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug mt-0.5">
                      {m.title}
                    </h3>
                  </div>
                </div>
                <span
                  className={`shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${
                    isDone
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : isCurrent
                        ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {m.statusLabel}
                </span>
              </div>

              <ul className="space-y-1 pl-8 text-xs leading-relaxed text-slate-700 dark:text-slate-300 list-disc">
                {m.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>

              {m.nextTarget && (
                <div className="pl-8 pt-0.5 mt-auto">
                  <button
                    type="button"
                    onClick={() => onGoTo(m.nextTarget!.section)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-blue-800 dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    {m.nextTarget.label}
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
