import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Download } from 'lucide-react';
import type { ProjectData } from '../data/projectData';
import { downloadFile } from '../utils/exports';

interface ManifestViewProps {
  project: ProjectData;
}

export function ManifestView({ project }: ManifestViewProps) {
  const [tab, setTab] = useState<'correzione' | 'pwa' | 'manifest' | 'method'>('correzione');
  const currentContent =
    tab === 'correzione'
      ? project.correzioneKitMd
      : tab === 'pwa'
        ? project.pwaGuideMd
        : tab === 'manifest'
          ? project.manifestMd
          : project.censusMethodMd;
  const currentFile =
    tab === 'correzione'
      ? 'CORREZIONE KIT ORIGINALE.md'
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
            Correzione Kit, Manifest e metodo
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Note verificate sulle fonti, accessibilità HTTP reale, asset ufficiali Riot (§14),
            errori da evitare e criteri di censimento del Kit Master originale.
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
            onClick={() => downloadFile(currentFile, currentContent, 'text/markdown;charset=utf-8')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-md whitespace-nowrap cursor-pointer"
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
