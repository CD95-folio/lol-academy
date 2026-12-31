import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  BookOpen,
  Download,
  FileText,
  GraduationCap,
  Grid3x3,
  Layers,
  Library,
  ListChecks,
  Menu,
  X,
} from 'lucide-react';
import { getParsedKit } from './data/kitParser';
import { getProjectData } from './data/projectData';
import { useWorkspaceState } from './hooks/useWorkspaceState';
import { ProjectStateView } from './components/ProjectStateView';
import { ManifestView, type ManifestTabId } from './components/ManifestView';
import { LiveSourceRegisterView } from './components/LiveSourceRegisterView';
import { CatalogView } from './components/CatalogView';
import { MatrixCoverageView } from './components/MatrixCoverageView';
import { PrimaryDossierView } from './components/PrimaryDossierView';
import { OpenQuestionsView } from './components/OpenQuestionsView';
import { LessonReaderView } from './components/LessonReaderView';
import { MasterSectionView } from './components/MasterSectionView';
import { BrandCrest } from './components/PrintableLesson';
import { getLessonProgressSummary } from './data/lessons';
import { downloadFile } from './utils/exports';

type AppSection =
  | 'state'
  | 'lessons'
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
  { id: 'lessons', label: 'Lezioni scritte', icon: GraduationCap },
  { id: 'state', label: 'Stato progetto', icon: Activity },
  { id: 'manifest', label: 'Protocolli e Delta', icon: FileText },
  { id: 'live-sources', label: 'Registro fonti', icon: Library },
  { id: 'catalog', label: 'Catalogo lezioni', icon: ListChecks },
  { id: 'dossier', label: 'Dossier e pilota', icon: BookOpen },
  { id: 'matrix', label: 'Matrice e copertura', icon: Grid3x3 },
  { id: 'questions', label: 'Questioni aperte', icon: AlertCircle },
];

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

  const lessonSummary = useMemo(() => getLessonProgressSummary(), []);
  const [section, setSection] = useState<AppSection>('lessons');
  const [manifestTab, setManifestTab] = useState<ManifestTabId>('correzione');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const currentLabel =
    section === 'master'
      ? 'Master'
      : OPERATIONAL_NAV.find((n) => n.id === section)?.label ?? 'Lezioni scritte';

  const handleNavigate = (next: AppSection, preferredManifestTab?: ManifestTabId) => {
    if (next === 'manifest' && preferredManifestTab) {
      setManifestTab(preferredManifestTab);
    }
    setSection(next);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="print-root hextech-workshop min-h-screen flex text-[#F0E6D2]">
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#010A13]/75 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`app-sidebar fixed inset-y-0 left-0 z-40 w-64 flex flex-col border-r transition-transform duration-200 lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen lg:shrink-0 ${
          mobileNavOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-14 px-4 flex items-center justify-between border-b border-[#785A28]/45">
          <button
            type="button"
            onClick={() => handleNavigate('lessons')}
            className="flex items-center gap-2.5 text-sm font-bold tracking-[0.08em] uppercase text-[#F0E6D2] whitespace-nowrap shrink-0 cursor-pointer hextech-display"
          >
            <BrandCrest size={24} />
            <span>LoL Academy</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Chiudi menu"
            className="lg:hidden p-1.5 text-[#A09B8C] hover:text-[#F0E6D2] rounded-xs cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav aria-label="Navigazione principale" className="flex-1 p-3 space-y-5 overflow-y-auto">
          <div className="space-y-1">
            <div className="px-3 pb-1 text-[10px] hextech-mono uppercase tracking-[0.14em] text-[#C8AA6E]/80">
              Manuale &amp; Workshop
            </div>
            {OPERATIONAL_NAV.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-active={active ? 'true' : 'false'}
                  onClick={() => handleNavigate(item.id)}
                  className="hextech-nav-item w-full flex items-center gap-2.5 px-3 py-2 text-sm font-medium rounded-xs text-[#C8C0AD] whitespace-nowrap cursor-pointer"
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${active ? 'text-[#C8AA6E]' : 'text-[#8F9CB0]'}`}
                  />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="space-y-1 pt-4">
            <div className="hextech-divider mb-3 px-1" aria-hidden="true">
              <span className="hextech-diamond" />
            </div>
            <div className="px-3 pb-1 text-[10px] hextech-mono uppercase tracking-[0.14em] text-[#C8AA6E]/80">
              Riferimento Kit
            </div>
            <button
              type="button"
              data-active={section === 'master' ? 'true' : 'false'}
              onClick={() => handleNavigate('master')}
              className="hextech-nav-item w-full flex items-center gap-2.5 px-3 py-2 text-sm font-medium rounded-xs text-[#C8C0AD] whitespace-nowrap cursor-pointer"
            >
              <Layers
                className={`w-4 h-4 shrink-0 ${section === 'master' ? 'text-[#C8AA6E]' : 'text-[#8F9CB0]'}`}
              />
              <span className="truncate">Master</span>
            </button>
          </div>
        </nav>

        <div className="p-3.5 border-t border-[#785A28]/45 space-y-2.5 bg-[#020B14]/70">
          <button
            type="button"
            onClick={() =>
              downloadFile('LESSONS_DELTA_MAP.md', project.lessonsDeltaMapMd, 'text/markdown;charset=utf-8')
            }
            className="hextech-btn-primary w-full px-3 py-2 text-xs whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Esporta Mappa Delta (.md)
          </button>
          <a
            href="/CORREZIONE_V0_TO_ALPHA.zip"
            download="CORREZIONE_V0_TO_ALPHA.zip"
            className="hextech-btn-secondary w-full px-3 py-1.5 text-[11.5px] whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 text-[#C8AA6E]" />
            Pacchetto Alpha (.zip)
          </a>
          <div className="pt-1.5 border-t border-[#785A28]/25 text-[11px] text-[#A09B8C] space-y-0.5 tabular-nums">
            <div className="text-[#D8D0BE] font-medium">Fonti primarie attive</div>
            <div>
              {project.sources.length} fonti · {project.catalog.length} unità
            </div>
            <div>
              {lessonSummary.completedModules} moduli · {lessonSummary.totalWritten}/
              {lessonSummary.totalCanonicalPlanned} Kit (+{lessonSummary.totalExtensionsPlanned} EXT)
            </div>
          </div>
        </div>
      </aside>

      <div className="print-main-col flex-1 flex flex-col min-w-0">
        <header className="app-header sticky top-0 z-20 h-14 backdrop-blur-xs border-b px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Apri menu di navigazione"
              className="lg:hidden p-1.5 text-[#C8AA6E] hover:bg-[#0C2038] rounded-xs cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0 truncate">
              <span className="text-[#A09B8C] hidden sm:inline hextech-mono text-xs uppercase tracking-[0.09em]">
                0 to Challenger
              </span>
              <span className="text-[#785A28] hidden sm:inline" aria-hidden="true">
                /
              </span>
              <span className="font-semibold text-[#F0E6D2] truncate hextech-display tracking-[0.05em]">
                {currentLabel}
              </span>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-[11px] hextech-mono uppercase tracking-[0.09em] text-[#C8AA6E]/85 whitespace-nowrap shrink-0">
            <span>Season 2026</span>
            <span className="text-[#785A28]" aria-hidden="true">·</span>
            <span className="text-[#A09B8C]">Patch 26.1 (nota 26.24)</span>
          </div>
        </header>

        <main
          className={
            section === 'lessons'
              ? 'flex-1 w-full max-w-[1060px] mx-auto px-3 sm:px-6 py-5'
              : 'flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-7'
          }
        >
          {section === 'state' && (
            <ProjectStateView project={project} onGoTo={(target) => handleNavigate(target)} />
          )}
          {section === 'lessons' && (
            <LessonReaderView
              onOpenPilot={() => handleNavigate('dossier')}
              onOpenDeltaMap={() => handleNavigate('manifest', 'delta')}
              onOpenMatrix={() => handleNavigate('matrix')}
            />
          )}
          {section === 'manifest' && <ManifestView project={project} initialTab={manifestTab} />}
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

        <footer className="no-print border-t border-[#785A28]/35 px-4 sm:px-6 lg:px-8 py-4 text-xs text-[#A09B8C] flex flex-wrap items-center justify-between gap-2 bg-[#020A12]/65">
          <span>LoL Academy · Fonti primarie WTL / BBC / Coach / Riot 26.1</span>
          <span className="tabular-nums">
            {lessonSummary.completedModules} moduli completi · {lessonSummary.totalWritten}/
            {lessonSummary.totalCanonicalPlanned} Kit ({lessonSummary.totalWritten}/
            {lessonSummary.totalPlanned} incl. EXT)
          </span>
        </footer>
      </div>
    </div>
  );
}

export default App;
