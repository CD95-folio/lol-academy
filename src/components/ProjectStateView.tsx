import { isValidElement, type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { AlertTriangle, Download } from 'lucide-react';
import { classifySourceBucket, type ProjectData } from '../data/projectData';
import { getLessonProgressSummary } from '../data/lessons';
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

function extractNodeText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractNodeText).join('');
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractNodeText(node.props.children);
  }
  return '';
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

  const lessonSummary = getLessonProgressSummary();

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Stato operativo del progetto
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            <strong>
              Fase attuale:{' '}
              {lessonSummary.totalWritten > 0
                ? `Fase 3 in corso post-reset editoriale (${lessonSummary.completedModules} ${
                    lessonSummary.completedModules === 1 ? 'modulo completo' : 'moduli completi'
                  } · ${lessonSummary.totalWritten} lezioni scritte).`
                : 'Reset editoriale Fase 3 applicato — Pronti a ripartire da A0.01.'}
            </strong>{' '}
            Avanzamento corrente{' '}
            <code>{lessonSummary.totalWritten} / {lessonSummary.totalCanonicalPlanned}</code> nodi Kit
            (<code>{lessonSummary.totalWritten} / {lessonSummary.totalPlanned}</code> incl. 15 <code>EXT</code>;{' '}
            <code>PILOT-A6</code> resta solo un prototipo tecnico fuori conteggio e il titolo{' '}
            <em>«0 to Challenger»</em> è provvisorio). La creazione della PWA (Fase 4) resta ferma al
            blueprint v0.8 in <code className="font-mono text-xs">PWA_ARCHITECTURE_GUIDE.md</code>.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href="/CORREZIONE_V0_TO_ALPHA.zip"
            download="CORREZIONE_V0_TO_ALPHA.zip"
            className="hextech-btn-primary px-3.5 py-2 text-xs whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            Pacchetto v0 → Alpha (.zip)
          </a>
          <button
            type="button"
            onClick={() =>
              downloadFile(
                'LESSONS_DELTA_MAP.md',
                project.lessonsDeltaMapMd,
                'text/markdown;charset=utf-8'
              )
            }
            className="hextech-btn-teal px-3.5 py-2 text-xs whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            LESSONS_DELTA_MAP.md
          </button>
          <button
            type="button"
            onClick={() =>
              downloadFile(
                'CORREZIONE KIT ORIGINALE.md',
                project.correzioneKitMd,
                'text/markdown;charset=utf-8'
              )
            }
            className="hextech-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap"
          >
            <Download className="w-4 h-4 text-[#C8AA6E]" />
            CORREZIONE KIT (.md)
          </button>
          <button
            type="button"
            onClick={() => downloadFile('PROJECT_STATE.md', project.stateMd, 'text/markdown;charset=utf-8')}
            className="hextech-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap"
          >
            <Download className="w-4 h-4 text-[#C8AA6E]" />
            PROJECT_STATE.md
          </button>
          <button
            type="button"
            onClick={() =>
              downloadFile('PWA_ARCHITECTURE_GUIDE.md', project.pwaGuideMd, 'text/markdown;charset=utf-8')
            }
            className="hextech-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap"
          >
            <Download className="w-4 h-4 text-[#C8AA6E]" />
            Guida PWA (.md)
          </button>
          <button
            type="button"
            onClick={() => downloadFile('CHANGELOG.md', project.changelogMd, 'text/markdown;charset=utf-8')}
            className="hextech-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap"
          >
            <Download className="w-4 h-4 text-[#C8AA6E]" />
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
            className="hextech-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap"
          >
            Leggi lezione pilota (22 sez.)
          </button>
          <button
            type="button"
            onClick={() => onGoTo('matrix')}
            className="hextech-btn-primary px-3.5 py-2 text-xs whitespace-nowrap"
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
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              blockquote: ({ children }) => {
                const raw = extractNodeText(children);
                if (raw.includes('RETROMARCIA E BONIFICA WORKSPACE')) {
                  return (
                    <blockquote className="!border-l-4 !border-[#FF4D6D] !bg-[#3B0A16]/90 !text-[#FFE8EE] !not-italic rounded-r-md px-4 py-3 my-4 shadow-[0_0_0_1px_rgba(255,77,109,0.45)] space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-xs bg-[#FF4D6D] text-[#010A13] font-mono text-[10px] font-bold uppercase tracking-[0.08em]">
                        <AlertTriangle className="w-3 h-3" />
                        Segnalazione storica · Prima retromarcia e bonifica
                      </div>
                      <div className="text-xs leading-relaxed text-[#FFE8EE] [&>p]:m-0 [&>p>strong]:text-[#FFD166]">
                        {children}
                      </div>
                    </blockquote>
                  );
                }
                return <blockquote>{children}</blockquote>;
              },
            }}
          >
            {project.changelogMd}
          </ReactMarkdown>
        </article>
      </div>
    </div>
  );
}
