import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Download } from 'lucide-react';
import type { ProjectData } from '../data/projectData';
import { downloadFile } from '../utils/exports';

export type ManifestTabId = 'correzione' | 'delta' | 'pwa' | 'manifest' | 'method';

interface ManifestViewProps {
  project: ProjectData;
  initialTab?: ManifestTabId;
}

export function ManifestView({ project, initialTab }: ManifestViewProps) {
  const [tab, setTab] = useState<ManifestTabId>(initialTab ?? 'correzione');

  useEffect(() => {
    if (initialTab) setTab(initialTab);
  }, [initialTab]);

  const currentContent =
    tab === 'correzione'
      ? project.correzioneKitMd
      : tab === 'delta'
        ? project.lessonsDeltaMapMd
        : tab === 'pwa'
          ? project.pwaGuideMd
          : tab === 'manifest'
            ? project.manifestMd
            : project.censusMethodMd;

  const currentFile =
    tab === 'correzione'
      ? 'CORREZIONE KIT ORIGINALE.md'
      : tab === 'delta'
        ? 'LESSONS_DELTA_MAP.md'
        : tab === 'pwa'
          ? 'PWA_ARCHITECTURE_GUIDE.md'
          : tab === 'manifest'
            ? 'PROJECT_MANIFEST.md'
            : 'CENSUS_METHOD.md';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Protocolli, Mappa Delta, Manifest e metodo
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Protocolli editoriali (§10–§14), registro unico progressivo delle lezioni
            (<code className="text-xs font-mono">LESSONS_DELTA_MAP.md</code>), fonti e criteri del Kit Master.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href="/CORREZIONE_V0_TO_ALPHA.zip"
            download="CORREZIONE_V0_TO_ALPHA.zip"
            className="hextech-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap"
          >
            <Download className="w-4 h-4 text-[#C8AA6E]" />
            Pacchetto v0 → Alpha (.zip)
          </a>
          <button
            type="button"
            onClick={() => downloadFile(currentFile, currentContent, 'text/markdown;charset=utf-8')}
            className="hextech-btn-primary px-3.5 py-2 text-xs whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            Scarica {currentFile}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg w-fit">
        <button
          type="button"
          onClick={() => setTab('correzione')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
            tab === 'correzione'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          CORREZIONE KIT ORIGINALE.md
        </button>
        <button
          type="button"
          onClick={() => setTab('delta')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
            tab === 'delta'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          LESSONS_DELTA_MAP.md
        </button>
        <button
          type="button"
          onClick={() => setTab('pwa')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
            tab === 'pwa'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          PWA_ARCHITECTURE_GUIDE.md
        </button>
        <button
          type="button"
          onClick={() => setTab('manifest')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
            tab === 'manifest'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          PROJECT_MANIFEST.md
        </button>
        <button
          type="button"
          onClick={() => setTab('method')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
            tab === 'method'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          CENSUS_METHOD.md
        </button>
      </div>

      <article className="border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 p-6 sm:p-8 kit-prose text-sm sm:text-[15px] text-slate-800 dark:text-slate-200">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{currentContent}</ReactMarkdown>
      </article>
    </div>
  );
}
