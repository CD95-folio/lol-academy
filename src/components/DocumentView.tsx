import React, { useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Download, Search } from 'lucide-react';
import { slugifyHeading } from '../data/kitParser';
import type { ParsedKit } from '../types/kit';
import { downloadFile } from '../utils/exports';

interface DocumentViewProps {
  kit: ParsedKit;
}

function extractText(children: React.ReactNode): string {
  if (typeof children === 'string') return children;
  if (typeof children === 'number') return String(children);
  if (Array.isArray(children)) return children.map(extractText).join('');
  if (React.isValidElement<{ children?: React.ReactNode }>(children)) {
    return extractText(children.props.children);
  }
  return '';
}

export function DocumentView({ kit }: DocumentViewProps) {
  const [tocQuery, setTocQuery] = useState('');

  const filteredToc = useMemo(() => {
    const q = tocQuery.trim().toLowerCase();
    const base = kit.toc.filter((h) => h.level <= 2);
    if (!q) return base;
    return kit.toc.filter((h) => h.text.toLowerCase().includes(q));
  }, [kit.toc, tocQuery]);

  const scrollToHeading = (slug: string) => {
    const el = document.getElementById(slug);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Documento originale integrale
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Rendering diretto di{' '}
            <code className="font-mono text-xs">KIT_MASTER_LEAGUE_OF_LEGENDS_0_TO_CHALLENGER.md</code>.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            downloadFile(
              'KIT_MASTER_LEAGUE_OF_LEGENDS_0_TO_CHALLENGER.md',
              kit.rawMarkdown,
              'text/markdown;charset=utf-8'
            )
          }
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Scarica .md
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <nav
          aria-label="Indice del documento"
          className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 p-4 space-y-3"
        >
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={tocQuery}
              onChange={(e) => setTocQuery(e.target.value)}
              placeholder="Filtra sezioni..."
              aria-label="Filtra sezioni del documento"
              className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-md text-slate-900 dark:text-slate-100"
            />
          </div>
          <ul className="max-h-[65vh] overflow-y-auto space-y-1 text-xs">
            {filteredToc.map((heading, idx) => (
              <li key={`${heading.slug}-${idx}`}>
                <button
                  type="button"
                  onClick={() => scrollToHeading(heading.slug)}
                  className={`w-full text-left py-1 px-2 rounded-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer ${
                    heading.level === 1
                      ? 'font-semibold text-slate-900 dark:text-slate-100'
                      : heading.level === 2
                        ? 'pl-4 text-slate-700 dark:text-slate-300'
                        : 'pl-6 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {heading.text}
                </button>
              </li>
            ))}
            {filteredToc.length === 0 && (
              <li className="px-2 py-2 text-slate-400">Nessuna sezione trovata.</li>
            )}
          </ul>
        </nav>

        <article className="lg:col-span-8 xl:col-span-9 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 p-6 sm:p-8 kit-prose text-slate-800 dark:text-slate-200 text-sm sm:text-[15px] min-w-0">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => {
                const id = slugifyHeading(extractText(children));
                return (
                  <h1 id={id} className="scroll-mt-20">
                    {children}
                  </h1>
                );
              },
              h2: ({ children }) => {
                const id = slugifyHeading(extractText(children));
                return (
                  <h2 id={id} className="scroll-mt-20">
                    {children}
                  </h2>
                );
              },
              h3: ({ children }) => {
                const id = slugifyHeading(extractText(children));
                return (
                  <h3 id={id} className="scroll-mt-20">
                    {children}
                  </h3>
                );
              },
              a: ({ href, children }) => (
                <a href={href} target="_blank" rel="noreferrer">
                  {children}
                </a>
              ),
            }}
          >
            {kit.rawMarkdown}
          </ReactMarkdown>
        </article>
      </div>
    </div>
  );
}
