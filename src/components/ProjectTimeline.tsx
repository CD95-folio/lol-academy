import { Check, Circle, ArrowRight, Clock } from 'lucide-react';
import { getLessonProgressSummary } from '../data/lessons';

interface TimelineMilestone {
  phase: string;
  title: string;
  dateOrProgress: string;
  status: 'done' | 'current' | 'upcoming';
  statusLabel: string;
  facts: string[];
  nextTarget?: { label: string; section: 'live-sources' | 'dossier' | 'matrix' | 'questions' | 'manifest' };
}

function buildMilestones(): TimelineMilestone[] {
  const summary = getLessonProgressSummary();
  const remaining = Math.max(0, summary.totalPlanned - summary.totalWritten);

  return [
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
    title: 'Scrittura manuale integrale (A0 → E0)',
    dateOrProgress: `${summary.totalWritten > 0 ? 'In corso' : 'Pronta al riavvio'} · ${summary.totalWritten} / ${summary.totalCanonicalPlanned} Kit (${summary.totalPlanned} con EXT)`,
    status: 'current',
    statusLabel: summary.totalWritten > 0 ? 'In corso' : 'Pronta da A0.01',
    facts: [
      `Avanzamento post-reset: ${summary.totalWritten} / ${summary.totalCanonicalPlanned} nodi Kit (${summary.totalWritten} / ${summary.totalPlanned} con 15 EXT · restano ${remaining} unità; PILOT-A6 resta fuori conteggio)`,
      'Ritmo vincolante §14: 1 lezione per volta se intensa (max 3 se leggere), 22 sezioni Parte V complete senza tetti di pagine + LESSONS_DELTA_MAP.md',
      'Prerequisiti e Lezioni collegate con codice [ID] e link cliccabili + risorsa gratuita puntuale e fonti cliccabili',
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
      'PWA modulare predisposta in PWA_ARCHITECTURE_GUIDE.md (v0.8) e motore stampa A4 centralizzato promosso',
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
}

interface ProjectTimelineProps {
  onGoTo: (section: 'live-sources' | 'dossier' | 'matrix' | 'questions' | 'manifest') => void;
}

export function ProjectTimeline({ onGoTo }: ProjectTimelineProps) {
  const milestones = buildMilestones();
  const lessonSummary = getLessonProgressSummary();
  const doneCount = milestones.filter((m) => m.status === 'done').length;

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
          <span className="inline-flex items-center gap-1.5 font-medium text-[#0AC8B9]">
            <span className="w-2 h-2 rotate-45 bg-[#0AC8B9]" aria-hidden="true" />
            {doneCount} fasi chiuse
          </span>
          <span className="text-[#785A28]" aria-hidden="true">
            |
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#C8AA6E]">
            <span className="w-2 h-2 rotate-45 bg-[#C8AA6E]" aria-hidden="true" />
            {lessonSummary.totalWritten} / {lessonSummary.totalPlanned} lezioni scritte
          </span>
        </div>
      </div>

      {/* Compact horizontal phase progress bar (overview at a glance) */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2" aria-hidden="true">
        {milestones.map((m) => (
          <div key={`bar-${m.phase}`} className="space-y-1">
            <div
              className={`h-1.5 rounded-xs ${
                m.status === 'done'
                  ? 'bg-gradient-to-r from-[#0397AB] to-[#0AC8B9]'
                  : m.status === 'current'
                    ? 'bg-gradient-to-r from-[#9B7427] to-[#D1B372]'
                    : 'bg-[#17283D]'
              }`}
            />
            <div className="text-[11px] font-medium text-[#A09B8C] truncate">
              {m.phase}
            </div>
          </div>
        ))}
      </div>

      {/* Detailed connected milestone list (clean 1-col mobile, 2-col desktop) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {milestones.map((m) => {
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
                    className={`mt-0.5 w-6 h-6 rounded-xs rotate-45 flex items-center justify-center shrink-0 border ${
                      isDone
                        ? 'bg-[#0A323C] border-[#0AC8B9] text-[#0AC8B9]'
                        : isCurrent
                          ? 'bg-[#2C200C] border-[#C8AA6E] text-[#F0E6D2]'
                          : 'bg-[#0A1829] border-[#3F4D60] text-[#7D8BA0]'
                    }`}
                    aria-hidden="true"
                  >
                    <span className="-rotate-45">
                      {isDone ? (
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      ) : isCurrent ? (
                        <Clock className="w-3.5 h-3.5 stroke-[2.2]" />
                      ) : (
                        <Circle className="w-2.5 h-2.5" />
                      )}
                    </span>
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#C8AA6E]">
                        {m.phase}
                      </span>
                      <span className="text-[11px] text-[#785A28]">·</span>
                      <span className="text-[11px] text-[#A09B8C] tabular-nums">
                        {m.dateOrProgress}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-[#F0E6D2] leading-snug mt-0.5">
                      {m.title}
                    </h3>
                  </div>
                </div>
                <span
                  className={`shrink-0 text-[10.5px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap ${
                    isDone
                      ? 'text-[#0AC8B9]'
                      : isCurrent
                        ? 'text-[#F0C97A]'
                        : 'text-[#8F9CB0]'
                  }`}
                >
                  {m.statusLabel}
                </span>
              </div>

              <ul className="space-y-1 pl-8 text-xs leading-relaxed text-[#D8D0BE] list-disc">
                {m.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>

              {m.nextTarget && (
                <div className="pl-8 pt-0.5 mt-auto">
                  <button
                    type="button"
                    onClick={() => onGoTo(m.nextTarget!.section)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#C8AA6E] hover:text-[#F0E6D2] hover:underline cursor-pointer"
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
