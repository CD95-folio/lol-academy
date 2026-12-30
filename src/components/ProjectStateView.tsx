import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Download } from 'lucide-react';
import { classifySourceBucket, type ProjectData } from '../data/projectData';
import { downloadFile } from '../utils/exports';
import { ProjectTimeline } from './ProjectTimeline';

interface ProjectStateViewProps {
  project: ProjectData;
  onGoTo: (
    section:
      | 'manifest'
      | 'live-sources'
      | 'catalog'
      | 'dossier'
      | 'matrix'
      | 'questions'
      | 'master'
  ) => void;
}

export function ProjectStateView({ project, onGoTo }: ProjectStateViewProps) {
  const buckets = {
    Verificata: 0,
    'Indice verificato': 0,
    Parziale: 0,
    'Login / Paywall': 0,
    Inaccessibile: 0,
  };

  let activeFreeSources = 0;
  let excludedPaywallSources = 0;
  let botBlockedOrSpaSources = 0;
  for (const s of project.sources) {
    const acc = s.Access_Status.toLowerCase();
    const bucket = classifySourceBucket(s.Verification_Status);
    if (acc.includes('pagamento') || acc.includes('login')) excludedPaywallSources += 1;
    else if (bucket === 'Inaccessibile' || bucket === 'Parziale') botBlockedOrSpaSources += 1;
    else activeFreeSources += 1;
    buckets[bucket] += 1;
  }

  const openQuestionsRemaining = project.openQuestions.filter((q) =>
    q.Resolution_Status.toLowerCase().startsWith('aperta')
  ).length;
  const openQuestionsClosed = project.openQuestions.length - openQuestionsRemaining;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Stato operativo del progetto
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            <strong>Fase attuale: Fase 2 completata (Alpha v1.0) — pronta per la Fase 3.</strong>{' '}
            Non usiamo fonti esterne a pagamento o con login. La redazione completa del manuale
            (Fase 3: <code>1 / 394</code> pilota scritta) e la creazione della PWA (Fase 4) seguono
            l&apos;ordine concordato; il blueprint PWA v0.6 è solo documentale in{' '}
            <code className="font-mono text-xs">PWA_ARCHITECTURE_GUIDE.md</code>.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href="/CORREZIONE_V0_TO_ALPHA.zip"
            download="CORREZIONE_V0_TO_ALPHA.zip"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-[#F0E6D2] bg-[#0A323C] hover:bg-[#0E4350] border border-[#C89B3C]/70 rounded-md whitespace-nowrap"
          >
            <Download className="w-4 h-4 text-[#C89B3C]" />
            Pacchetto v0 → Alpha (.zip)
          </a>
          <button
            type="button"
            onClick={() =>
              downloadFile(
                'CORREZIONE KIT ORIGINALE.md',
                project.correzioneKitMd,
                'text/markdown;charset=utf-8'
              )
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-md whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" />
            CORREZIONE KIT (.md)
          </button>
          <button
            type="button"
            onClick={() => downloadFile('PROJECT_STATE.md', project.stateMd, 'text/markdown;charset=utf-8')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" />
            PROJECT_STATE.md
          </button>
          <button
            type="button"
            onClick={() =>
              downloadFile('PWA_ARCHITECTURE_GUIDE.md', project.pwaGuideMd, 'text/markdown;charset=utf-8')
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Guida PWA (.md)
          </button>
          <button
            type="button"
            onClick={() => downloadFile('CHANGELOG.md', project.changelogMd, 'text/markdown;charset=utf-8')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" />
            CHANGELOG.md
          </button>
        </div>
      </div>

      {/* Visual factual timeline — immediate check of completed vs next steps */}
      <ProjectTimeline onGoTo={onGoTo} />

      {/* Honest separation of active free sources vs excluded paywall/login vs open questions */}
      <section className="grid grid-cols-2 lg:grid-cols-4 border-y border-slate-200 dark:border-slate-800 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
        <button
          type="button"
          onClick={() => onGoTo('live-sources')}
          className="text-left py-4 pr-4 hover:bg-slate-100/60 dark:hover:bg-slate-900/60 transition-colors cursor-pointer"
        >
          <div className="text-xs text-slate-500 dark:text-slate-400">Fonti gratuite attive</div>
          <div className="mt-1 text-2xl font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
            {activeFreeSources}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            HTTP 200 (usate nei dossier)
          </div>
        </button>
        <button
          type="button"
          onClick={() => onGoTo('live-sources')}
          className="text-left py-4 pl-4 lg:px-4 hover:bg-slate-100/60 dark:hover:bg-slate-900/60 transition-colors cursor-pointer"
        >
          <div className="text-xs text-slate-500 dark:text-slate-400">Escluse per policy</div>
          <div className="mt-1 text-2xl font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            {excludedPaywallSources}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Login / Paywall esterni (non usati)
          </div>
        </button>
        <button
          type="button"
          onClick={() => onGoTo('live-sources')}
          className="text-left py-4 pr-4 lg:px-4 hover:bg-slate-100/60 dark:hover:bg-slate-900/60 transition-colors cursor-pointer"
        >
          <div className="text-xs text-slate-500 dark:text-slate-400">Blocco bot / SPA / parziali</div>
          <div className="mt-1 text-2xl font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            {botBlockedOrSpaSources}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            403/500/SPA + canali da mappare
          </div>
        </button>
        <button
          type="button"
          onClick={() => onGoTo('questions')}
          className="text-left py-4 pl-4 lg:pl-4 hover:bg-slate-100/60 dark:hover:bg-slate-900/60 transition-colors cursor-pointer"
        >
          <div className="text-xs text-slate-500 dark:text-slate-400">Questioni ancora aperte</div>
          <div className="mt-1 text-2xl font-semibold tabular-nums text-amber-700 dark:text-amber-400">
            {openQuestionsRemaining}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {openQuestionsClosed} già risolte / chiuse su {project.openQuestions.length}
          </div>
        </button>
      </section>

      {/* Honest 4-tier curriculum coverage strip */}
      <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 px-5 py-4">
        <div className="space-y-1">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Copertura argomenti in perimetro (405 totali del Kit − 11 metodo live = 394 in perimetro)
          </div>
          <div className="text-sm text-slate-800 dark:text-slate-200 tabular-nums">
            <span className="font-semibold text-emerald-700 dark:text-emerald-400">
              {
                project.masterCurriculum.filter(
                  (r) =>
                    !r.Lesson_ID.startsWith('EXT-') &&
                    r.Coverage_Status === 'Sintesi multi-fonte (Dossier)'
                ).length
              }{' '}
              primarie (Dossier)
            </span>{' '}
            ·{' '}
            <span className="font-semibold text-slate-600 dark:text-slate-300">
              {
                project.masterCurriculum.filter(
                  (r) =>
                    !r.Lesson_ID.startsWith('EXT-') &&
                    r.Coverage_Status === 'Fuori perimetro (solo metodo live)'
                ).length
              }{' '}
              metodo live (§8)
            </span>{' '}
            ·{' '}
            <span className="font-semibold text-sky-700 dark:text-sky-400">
              {
                project.masterCurriculum.filter(
                  (r) =>
                    !r.Lesson_ID.startsWith('EXT-') &&
                    r.Coverage_Status === 'Solo fonte secondaria (TDJ)'
                ).length
              }{' '}
              solo sec. TDJ
            </span>{' '}
            ·{' '}
            <span className="font-semibold text-amber-700 dark:text-amber-400">
              {
                project.masterCurriculum.filter(
                  (r) =>
                    !r.Lesson_ID.startsWith('EXT-') && r.Coverage_Status === 'Solo indice pubblico'
                ).length
              }{' '}
              solo indice
            </span>{' '}
            ·{' '}
            <span className="font-semibold text-rose-700 dark:text-rose-400">
              {
                project.masterCurriculum.filter(
                  (r) => !r.Lesson_ID.startsWith('EXT-') && r.Coverage_Status === 'Lacuna aperta'
                ).length
              }{' '}
              lacune vere
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onGoTo('dossier')}
            className="px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md whitespace-nowrap cursor-pointer"
          >
            Leggi lezione pilota (22 sez.)
          </button>
          <button
            type="button"
            onClick={() => onGoTo('matrix')}
            className="px-3.5 py-2 text-xs font-medium text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            Apri matrice e copertura
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        <article className="xl:col-span-8 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 p-6 kit-prose text-sm text-slate-800 dark:text-slate-200 min-w-0">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{project.stateMd}</ReactMarkdown>
        </article>
        <article className="xl:col-span-4 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 p-6 kit-prose text-sm text-slate-800 dark:text-slate-200 min-w-0">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{project.changelogMd}</ReactMarkdown>
        </article>
      </div>
    </div>
  );
}
