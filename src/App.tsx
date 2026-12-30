import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  BookOpen,
  Download,
  FileText,
  Grid3x3,
  Layers,
  Library,
  ListChecks,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { getParsedKit } from './data/kitParser';
import { getProjectData } from './data/projectData';
import { useWorkspaceState } from './hooks/useWorkspaceState';
import { ProjectStateView } from './components/ProjectStateView';
import { ManifestView } from './components/ManifestView';
import { LiveSourceRegisterView } from './components/LiveSourceRegisterView';
import { CatalogView } from './components/CatalogView';
import { MatrixCoverageView } from './components/MatrixCoverageView';
import { PrimaryDossierView } from './components/PrimaryDossierView';
import { OpenQuestionsView } from './components/OpenQuestionsView';
import { MasterSectionView } from './components/MasterSectionView';
import { downloadFile } from './utils/exports';

type AppSection =
  | 'state'
  | 'manifest'
  | 'live-sources'
  | 'catalog'
  | 'dossier'
  | 'matrix'
  | 'questions'
  | 'master';

const OPERATIONAL_NAV: Array<{
  id: AppSection;
  label: string;
  icon: typeof Activity;
}> = [
  { id: 'state', label: 'Stato progetto', icon: Activity },
  { id: 'manifest', label: 'Manifest e metodo', icon: FileText },
  { id: 'live-sources', label: 'Registro fonti', icon: Library },
  { id: 'catalog', label: 'Catalogo lezioni', icon: ListChecks },
  { id: 'dossier', label: 'Dossier e pilota', icon: BookOpen },
  { id: 'matrix', label: 'Matrice e copertura', icon: Grid3x3 },
  { id: 'questions', label: 'Questioni aperte', icon: AlertCircle },
];

const THEME_KEY = 'lol-academy-theme';

export function App() {
  const kit = useMemo(() => getParsedKit(), []);
  const project = useMemo(() => getProjectData(), []);
  const {
    state,
    updateNodeRecord,
    updateSourceRecord,
    addCustomSource,
    deleteCustomSource,
    toggleChecklist,
    setDeliverableStatus,
    resetAll,
  } = useWorkspaceState();

  const [section, setSection] = useState<AppSection>('state');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  const currentLabel =
    section === 'master'
      ? 'Master'
      : OPERATIONAL_NAV.find((n) => n.id === section)?.label ?? 'Stato progetto';

  const handleNavigate = (next: AppSection) => {
    setSection(next);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`app-sidebar fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col transition-transform duration-200 lg:translate-x-0 lg:static lg:shrink-0 ${
          mobileNavOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-14 px-5 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => handleNavigate('state')}
            className="text-base font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            LoL Academy
          </button>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Chiudi menu"
            className="lg:hidden p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav aria-label="Navigazione principale" className="flex-1 p-3 space-y-5 overflow-y-auto">
          <div className="space-y-1">
            <div className="px-3 pb-1 text-xs font-medium text-slate-400 dark:text-slate-500">
              Sviluppo operativo
            </div>
            {OPERATIONAL_NAV.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-slate-100 dark:bg-slate-800 text-blue-800 dark:text-blue-400'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="space-y-1 border-t border-slate-200 dark:border-slate-800 pt-4">
            <div className="px-3 pb-1 text-xs font-medium text-slate-400 dark:text-slate-500">
              Riferimento Kit
            </div>
            <button
              type="button"
              onClick={() => handleNavigate('master')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                section === 'master'
                  ? 'bg-slate-100 dark:bg-slate-800 text-blue-800 dark:text-blue-400'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4 shrink-0" />
              <span className="truncate">Master</span>
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 space-y-1">
          <div className="font-medium text-slate-700 dark:text-slate-300">
            Fonti primarie attive
          </div>
          <div className="tabular-nums">
            {project.sources.length} fonti · {project.catalog.length} unità
          </div>
          <div className="tabular-nums">
            {
              project.masterCurriculum.filter(
                (r) =>
                  !r.Lesson_ID.startsWith('EXT-') &&
                  r.Coverage_Status === 'Sintesi multi-fonte (Dossier)'
              ).length
            }{' '}
            nodi primari · {project.openQuestions.length} questioni
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="app-header sticky top-0 z-20 h-14 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Apri menu di navigazione"
              className="lg:hidden p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0 truncate">
              <span className="text-slate-500 dark:text-slate-400 hidden sm:inline">
                LoL Academy
              </span>
              <span className="text-slate-400 hidden sm:inline" aria-hidden="true">
                /
              </span>
              <span className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                {currentLabel}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setDarkMode((v) => !v)}
              aria-label={darkMode ? 'Attiva tema chiaro' : 'Attiva tema scuro'}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() =>
                downloadFile('PROJECT_STATE.md', project.stateMd, 'text/markdown;charset=utf-8')
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Esporta stato
            </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {section === 'state' && (
            <ProjectStateView project={project} onGoTo={handleNavigate} />
          )}
          {section === 'manifest' && <ManifestView project={project} />}
          {section === 'live-sources' && <LiveSourceRegisterView project={project} />}
          {section === 'catalog' && <CatalogView project={project} />}
          {section === 'dossier' && <PrimaryDossierView project={project} />}
          {section === 'matrix' && <MatrixCoverageView project={project} />}
          {section === 'questions' && <OpenQuestionsView project={project} />}
          {section === 'master' && (
            <MasterSectionView
              kit={kit}
              state={state}
              onUpdateNode={updateNodeRecord}
              onUpdateSource={updateSourceRecord}
              onAddCustomSource={addCustomSource}
              onDeleteCustomSource={deleteCustomSource}
              onToggleChecklist={toggleChecklist}
              onSetDeliverableStatus={setDeliverableStatus}
              onResetAll={resetAll}
            />
          )}
        </main>

        <footer className="no-print border-t border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-8 py-4 text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2">
          <span>LoL Academy · Fonti primarie WTL / BBC / Coach / Riot 26.1</span>
          <span>TDJ isolata come fonte secondaria · 1 lezione pilota Parte V attiva</span>
        </footer>
      </div>
    </div>
  );
}

export default App;
