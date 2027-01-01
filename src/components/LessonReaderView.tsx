import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Download,
  ExternalLink,
  FileText,
  Grid3x3,
  Layers,
  List,
  Printer,
  Search,
  X,
} from 'lucide-react';
import { PRINT_CONFIG, resolveLessonUrl } from '../config/printConfig';
import {
  ALL_WRITTEN_LESSONS,
  getLessonProgressSummary,
} from '../data/lessons';
import type {
  LessonCrossLink,
  LessonLeadItem,
  LessonTableBlock,
  StructuredLesson,
} from '../data/lessons/types';
import { getProjectData } from '../data/projectData';
import { downloadFile } from '../utils/exports';
import {
  buildCurriculumModules,
  getAdjacentCurriculumLessons,
  getTrackGroupMeta,
  searchAllCurriculumLessons,
  TRACK_GROUPS,
} from '../utils/lessonNavigator';
import {
  BrandCrest,
  PrintableLesson,
  type LessonPrintMeta,
  type PrintableBlock,
} from './PrintableLesson';
import { GlossaryPopoverProvider, GlossaryText } from './GlossaryText';

function DataTableView({ table }: { table: LessonTableBlock }) {
  return (
    <div className="overflow-x-auto">
      <table className="print-tight-table w-full text-left border-collapse text-[12.5px] print-table">
        <thead>
          <tr className="border-b border-[#C89B3C]/40 bg-[#0A1E33]/80 print-thead-light">
            {table.headers.map((h) => (
              <th
                key={h}
                className="py-1.5 px-2.5 hextech-mono text-[10.5px] uppercase tracking-[0.06em] text-[#C89B3C] print-gold font-semibold"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#C89B3C]/15">
          {table.rows.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`py-1.5 px-2.5 align-top leading-snug ${
                    cIdx === 0
                      ? 'font-semibold text-[#F0E6D2] print-ink'
                      : 'text-[#D0C8B6] print-ink'
                  }`}
                >
                  {cIdx === 0 ? cell : <GlossaryText text={cell} />}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LeadListView({ items, ordered = false }: { items: LessonLeadItem[]; ordered?: boolean }) {
  const ListTag = ordered ? 'ol' : 'ul';
  return (
    <ListTag
      className={`space-y-1.5 print-stack-xs text-[13.5px] print-p-small text-[#D9D2C0] print-ink ${
        ordered ? 'list-decimal' : 'list-disc'
      } pl-5`}
    >
      {items.map((item, idx) => (
        <li key={idx} className="leading-[1.52]">
          {item.lead ? (
            <>
              <strong className="text-[#F0E6D2] print-ink">
                <GlossaryText text={item.lead} />:
              </strong>{' '}
              <GlossaryText text={item.text} />
            </>
          ) : (
            <GlossaryText text={item.text} />
          )}
        </li>
      ))}
    </ListTag>
  );
}

function ClickableCrossLinkChips({
  links,
  writtenIds,
  onNavigateLink,
}: {
  links: LessonCrossLink[];
  writtenIds: Set<string>;
  onNavigateLink: (id: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {links.map((link) => {
        const isWritten = writtenIds.has(link.id);
        return (
          <a
            key={`${link.relation ?? 'rel'}-${link.id}`}
            href={`#lezione-${link.id}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigateLink(link.id);
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs border text-[11.5px] print-p-small transition-colors ${
              isWritten
                ? 'border-[#C89B3C]/65 bg-[#0A323C]/85 text-[#F0E6D2] hover:border-[#0AC8B9] hover:bg-[#0D4350] print-badge-light print-ink'
                : 'border-[#C89B3C]/30 bg-[#050C18]/80 text-[#B8C4D4] hover:border-[#C89B3C]/70 hover:text-[#F0E6D2] print-badge-light print-ink'
            }`}
          >
            <strong className="hextech-mono text-[#C89B3C] print-gold">{link.id}</strong>
            {link.level && <span className="italic opacity-80">({link.level})</span>}
            {link.label && <span>{link.label}</span>}
          </a>
        );
      })}
    </div>
  );
}

function buildLessonBlocks(
  lesson: StructuredLesson,
  expandedFaqs: Record<number, boolean>,
  toggleFaq: (idx: number) => void,
  activeGlossary: string | null,
  setActiveGlossary: (term: string | null) => void,
  writtenIds: Set<string>,
  onNavigateLink: (id: string) => void,
  linksMapOpen: boolean,
  toggleLinksMap: () => void
): PrintableBlock[] {
  const lessonUrl = resolveLessonUrl(lesson.canonicalPath, PRINT_CONFIG);
  const examplesList =
    lesson.examples && lesson.examples.length > 0
      ? lesson.examples
      : [
          { kind: 'good' as const, title: lesson.example.good.title, text: lesson.example.good.text },
          { kind: 'bad' as const, title: lesson.example.bad.title, text: lesson.example.bad.text },
        ];

  const blocks: PrintableBlock[] = [
    {
      id: 'hero',
      node: (
        <header className="hextech-card hextech-corners hextech-surface rounded-xs overflow-hidden">
          <div className="h-0.5 bg-gradient-to-r from-transparent via-[#C8AA6E] to-transparent" />
          <div className="p-4 sm:p-5 print-hero-pad space-y-2.5 print-stack-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BrandCrest size={22} />
                <span className="hextech-mono text-[10.5px] uppercase tracking-[0.14em] text-[#C89B3C] print-gold">
                  {lesson.id} · {lesson.moduleId} — {lesson.moduleTitle}
                </span>
              </div>
              <span className="hextech-mono text-[10px] uppercase tracking-[0.1em] px-2 py-0.5 rounded-xs border border-[#C89B3C]/50 text-[#F0E6D2] bg-[#0A323C]/80 print-ink print-badge-light">
                Livello: {lesson.levelBadge}
              </span>
            </div>

            <h1 className="hextech-display text-xl sm:text-2xl print-h1 font-bold tracking-[0.02em] text-[#F0E6D2] print-ink leading-tight">
              {lesson.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] print-p-small text-[#B8C4D4] print-muted">
              <span>
                <strong className="text-[#F0E6D2] print-ink">Ruoli:</strong> {lesson.roles}
              </span>
              <span aria-hidden="true">·</span>
              <span>{lesson.patchStamp}</span>
            </div>

            {lesson.eloNote && (
              <p className="text-[12px] print-p-small text-[#A8B4C6] print-muted italic leading-snug">
                {lesson.eloNote}
              </p>
            )}
          </div>
        </header>
      ),
    },
  ];

  if (lesson.prerequisites.length > 0 || lesson.relatedLessons.length > 0) {
    const countsSummary = [
      lesson.prerequisites.length > 0
        ? `${lesson.prerequisites.length} ${
            lesson.prerequisites.length === 1 ? 'prerequisito' : 'prerequisiti'
          }`
        : null,
      lesson.relatedLessons.length > 0
        ? `${lesson.relatedLessons.length} ${
            lesson.relatedLessons.length === 1 ? 'collegata' : 'collegate'
          }`
        : null,
    ]
      .filter(Boolean)
      .join(' · ');

    blocks.push({
      id: 'links-map',
      screenOnly: true,
      node: (
        <section className="hextech-card hextech-surface rounded-xs overflow-hidden">
          <button
            type="button"
            data-testid="toggle-links-map"
            aria-expanded={linksMapOpen}
            onClick={toggleLinksMap}
            className="w-full px-4 sm:px-5 py-3 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#0A2533]/55 transition-colors"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 min-w-0">
              <h2 className="hextech-display text-sm font-semibold text-[#C89B3C] tracking-[0.04em]">
                Prerequisiti e lezioni collegate
              </h2>
              <span className="hextech-mono text-[10.5px] text-[#9BB0C9] tabular-nums">
                {countsSummary}
              </span>
            </div>
            <ChevronDown
              className={`w-4 h-4 shrink-0 text-[#C89B3C] transition-transform ${
                linksMapOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {linksMapOpen && (
            <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-[#C89B3C]/20 space-y-2.5">
              {lesson.prerequisites.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10.5px] hextech-mono uppercase tracking-[0.08em] text-[#5CC0FF] font-semibold">
                    Prerequisiti consigliati
                  </div>
                  <ClickableCrossLinkChips
                    links={lesson.prerequisites}
                    writtenIds={writtenIds}
                    onNavigateLink={onNavigateLink}
                  />
                </div>
              )}
              {lesson.relatedLessons.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10.5px] hextech-mono uppercase tracking-[0.08em] text-[#C89B3C] font-semibold">
                    Lezioni collegate e sviluppi successivi
                  </div>
                  <ClickableCrossLinkChips
                    links={lesson.relatedLessons}
                    writtenIds={writtenIds}
                    onNavigateLink={onNavigateLink}
                  />
                </div>
              )}
            </div>
          )}
        </section>
      ),
    });
  }

  blocks.push({
    id: 'idea',
    node: (
      <section className="hextech-card hextech-surface rounded-xs p-4 sm:p-5 print-card-pad space-y-3 print-stack-sm">
        <h2 className="hextech-display text-base sm:text-lg print-h2 font-semibold text-[#C89B3C] print-gold tracking-[0.04em] border-b border-[#C89B3C]/25 pb-1.5">
          1 · L&apos;idea in parole semplici
        </h2>

        <p className="text-[14px] print-p leading-[1.6] text-[#D9D2C0] print-ink">
          <GlossaryText text={lesson.summary} />
        </p>

        <div className="space-y-2.5 print-stack-xs text-[13.5px] leading-[1.5] print-p-small text-[#D9D2C0] print-ink">
          <div className="hextech-band-primary rounded-xs p-3 print-card-pad-sm space-y-1.5 print-stack-xs">
            <div className="flex items-center justify-between gap-2 border-b border-[#2B9BFF]/25 pb-1">
              <span className="text-[10.5px] hextech-mono uppercase tracking-[0.11em] font-semibold text-[#5CC0FF] print-blue">
                + Via principale · Quando applicare questa strategia
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 print-grid-2 gap-3 print-gap-md">
              <div>
                <div className="text-[10.5px] hextech-mono uppercase tracking-[0.08em] font-semibold text-[#F0E6D2] print-ink mb-0.5">
                  A cosa serve
                </div>
                <GlossaryText text={lesson.primaryPath.purpose} />
              </div>
              <div className="md:border-l md:border-[#2B9BFF]/25 md:pl-3 print-band-col-sep">
                <div className="text-[10.5px] hextech-mono uppercase tracking-[0.08em] font-semibold text-[#F0E6D2] print-ink mb-0.5">
                  Quando puoi usarla
                </div>
                <GlossaryText text={lesson.primaryPath.whenToApply} />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 py-1" aria-hidden="true">
            <span className="h-px flex-1 bg-[#E6A23C]/45" />
            <span className="hextech-display text-sm sm:text-base font-semibold uppercase tracking-[0.22em] hextech-alt-label whitespace-nowrap">
              OPPURE
            </span>
            <span className="h-px flex-1 bg-[#E6A23C]/45" />
          </div>

          <div className="hextech-band-alt rounded-xs p-3 print-card-pad-sm space-y-1.5 print-stack-xs">
            <div className="flex items-center justify-between gap-2 border-b border-[#E6A23C]/30 pb-1">
              <span className="text-[10.5px] hextech-mono uppercase tracking-[0.11em] font-semibold hextech-alt-label">
                ⇄ Piano alternativo · Quando cambiare approccio
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 print-grid-2 gap-3 print-gap-md">
              <div>
                <div className="text-[10.5px] hextech-mono uppercase tracking-[0.08em] font-semibold text-[#F0E6D2] print-ink mb-0.5">
                  Quando NON si applica
                </div>
                <GlossaryText text={lesson.alternativePath.whenNotToApply} />
              </div>
              <div className="md:border-l md:border-[#E6A23C]/30 md:pl-3 print-band-col-sep-alt">
                <div className="text-[10.5px] hextech-mono uppercase tracking-[0.08em] font-semibold text-[#F0E6D2] print-ink mb-0.5">
                  Cosa fai invece
                </div>
                <GlossaryText text={lesson.alternativePath.whatInstead} />
              </div>
            </div>
          </div>
        </div>
      </section>
    ),
  });

  // Dynamic core sections (supports multi-paragraph, multiple subsections, visual asset slots)
  for (const sec of lesson.sections) {
    blocks.push({
      id: `section-${sec.number}`,
      node: (
        <section className="hextech-card hextech-surface rounded-xs p-4 sm:p-5 print-card-pad space-y-3 print-stack-sm">
          <h2 className="hextech-display text-base sm:text-lg print-h2 font-semibold text-[#C89B3C] print-gold tracking-[0.04em] border-b border-[#C89B3C]/25 pb-1.5">
            {sec.number} · {sec.title}
          </h2>

          {sec.intro && (
            <p className="text-[13.5px] print-p leading-[1.58] text-[#D9D2C0] print-ink">
              <GlossaryText text={sec.intro} />
            </p>
          )}

          {sec.paragraphs?.map((p, idx) => (
            <p key={idx} className="text-[13.5px] print-p leading-[1.58] text-[#D9D2C0] print-ink">
              <GlossaryText text={p} />
            </p>
          ))}

          {sec.visualSlots?.map((slot) => (
            <div
              key={slot.assetId}
              className="border border-[#C89B3C]/35 bg-[#050C18]/75 print-callout-light rounded-xs p-3 space-y-1"
            >
              <div className="flex items-center justify-between gap-2 text-[10.5px] hextech-mono uppercase tracking-[0.08em] text-[#C89B3C] print-gold font-semibold">
                <span>Schema tattico · {slot.assetId}</span>
                <span>Layer asset §10.7</span>
              </div>
              <div className="text-[13px] font-semibold text-[#F0E6D2] print-ink">{slot.title}</div>
              {slot.caption && (
                <p className="text-[12px] print-p-small text-[#B8C4D4] print-muted">{slot.caption}</p>
              )}
            </div>
          ))}

          {sec.table && <DataTableView table={sec.table} />}

          {sec.subHeading && (
            <h3 className="text-[13px] hextech-mono uppercase tracking-[0.08em] text-[#5CC0FF] print-blue font-semibold pt-1">
              {sec.subHeading}
            </h3>
          )}

          {sec.numbered && <LeadListView items={sec.numbered} ordered />}
          {sec.bullets && <LeadListView items={sec.bullets} />}

          {sec.callout && (
            <div className="border-l-2 border-[#C89B3C] bg-[#0A2533]/75 print-callout-light px-3 py-2 rounded-xs text-[12.5px] print-p-small text-[#D9D2C0] print-ink">
              <strong className="text-[#F0E6D2] print-ink">
                <GlossaryText text={sec.callout.title} />:
              </strong>{' '}
              <GlossaryText text={sec.callout.text} />
            </div>
          )}

          {sec.subsections?.map((sub, sIdx) => (
            <div key={sIdx} className="pt-2 border-t border-[#C89B3C]/15 space-y-2 print-stack-xs">
              <h3 className="text-[13px] hextech-mono uppercase tracking-[0.08em] text-[#5CC0FF] print-blue font-semibold">
                {sub.heading}
              </h3>
              {sub.paragraphs?.map((p, pIdx) => (
                <p key={pIdx} className="text-[13.5px] print-p leading-[1.58] text-[#D9D2C0] print-ink">
                  <GlossaryText text={p} />
                </p>
              ))}
              {sub.table && <DataTableView table={sub.table} />}
              {sub.numbered && <LeadListView items={sub.numbered} ordered />}
              {sub.bullets && <LeadListView items={sub.bullets} />}
              {sub.callout && (
                <div className="border-l-2 border-[#C89B3C] bg-[#0A2533]/75 print-callout-light px-3 py-2 rounded-xs text-[12.5px] print-p-small text-[#D9D2C0] print-ink">
                  <strong className="text-[#F0E6D2] print-ink">
                    <GlossaryText text={sub.callout.title} />:
                  </strong>{' '}
                  <GlossaryText text={sub.callout.text} />
                </div>
              )}
            </div>
          ))}
        </section>
      ),
    });
  }

  // Examples block (supports multiple good/bad pairs)
  blocks.push({
    id: 'example',
    node: (
      <section className="hextech-card hextech-surface rounded-xs p-4 sm:p-5 print-card-pad space-y-2.5 print-stack-xs">
        <h2 className="hextech-display text-base sm:text-lg print-h2 font-semibold text-[#C89B3C] print-gold tracking-[0.04em] border-b border-[#C89B3C]/25 pb-1.5">
          Esempi pratici e controesempi
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 print-grid-2 gap-3 print-gap-md text-[13px] print-p-small">
          {examplesList.map((ex, idx) =>
            ex.kind === 'good' ? (
              <div key={idx} className="hextech-band-primary rounded-xs p-3 print-card-pad-sm">
                <div className="text-[10.5px] hextech-mono uppercase tracking-[0.08em] text-[#5CC0FF] print-blue font-semibold mb-1">
                  {ex.title.toLowerCase().includes('fatto bene')
                    ? `✓ ${ex.title}`
                    : `✓ Fatto bene · ${ex.title}`}
                </div>
                <p className="text-[#D9D2C0] print-ink leading-[1.5]">
                  <GlossaryText text={ex.text} />
                </p>
              </div>
            ) : (
              <div
                key={idx}
                className="border border-[#C84A4A]/45 bg-[#2A1015]/55 print-err-light rounded-xs p-3 print-card-pad-sm"
              >
                <div className="text-[10.5px] hextech-mono uppercase tracking-[0.08em] text-[#F28B82] print-red font-semibold mb-1">
                  {ex.title.toLowerCase().includes('errore') ||
                  ex.title.toLowerCase().includes('controesempio')
                    ? `✕ ${ex.title}`
                    : `✕ Errore classico · ${ex.title}`}
                </div>
                <p className="text-[#D9D2C0] print-ink leading-[1.5]">
                  <GlossaryText text={ex.text} />
                </p>
              </div>
            )
          )}
        </div>
      </section>
    ),
  });

  // What if wrong & next steps
  blocks.push({
    id: 'recovery',
    node: (
      <section className="hextech-card hextech-surface rounded-xs p-4 sm:p-5 print-card-pad space-y-2.5 print-stack-xs">
        <h2 className="hextech-display text-base sm:text-lg print-h2 font-semibold text-[#C89B3C] print-gold tracking-[0.04em] border-b border-[#C89B3C]/25 pb-1.5">
          Cosa fare se va male e prossimi passi
        </h2>
        <ul className="space-y-1 print-stack-xs text-[13px] print-p-small text-[#D9D2C0] print-ink list-disc pl-5">
          {lesson.whatIfWrong.items.map((item, idx) => (
            <li key={idx} className="leading-[1.45]">
              {item.lead ? (
                <>
                  <strong className="text-[#F0E6D2] print-ink">
                    <GlossaryText text={item.lead} />:
                  </strong>{' '}
                  <GlossaryText text={item.text} />
                </>
              ) : (
                <GlossaryText text={item.text} />
              )}
            </li>
          ))}
        </ul>
        {lesson.whatIfWrong.nextSteps.length > 0 && (
          <div className="pt-2 border-t border-[#C89B3C]/20 space-y-1.5">
            <div className="hextech-mono uppercase text-[10px] tracking-[0.08em] text-[#C89B3C] print-gold font-semibold">
              Lezioni collegate e prossimi passi (clicca per aprire)
            </div>
            <ClickableCrossLinkChips
              links={lesson.whatIfWrong.nextSteps}
              writtenIds={writtenIds}
              onNavigateLink={onNavigateLink}
            />
          </div>
        )}
      </section>
    ),
  });

  // Free verified resource
  blocks.push({
    id: 'resource',
    node: (
      <section className="hextech-card hextech-surface rounded-xs p-4 print-card-pad-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="min-w-0 space-y-0.5">
          <div className="text-[10px] hextech-mono uppercase tracking-[0.1em] text-[#5CC0FF] print-blue font-semibold">
            {lesson.resource.kind} · {lesson.resource.author}
          </div>
          <div className="text-[13.5px] print-p font-semibold text-[#F0E6D2] print-ink">
            {lesson.resource.title}
          </div>
          <p className="text-[12px] print-p-small text-[#B8C4D4] print-muted">
            {lesson.resource.note}
          </p>
          <div className="hextech-mono text-[10px] text-[#5CC0FF] print-blue break-all">
            {lesson.resource.url}
          </div>
        </div>
        <a
          href={lesson.resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xs border border-[#C89B3C]/60 text-[#F0E6D2] bg-[#0A323C] hover:bg-[#0E4350] print-link-inline whitespace-nowrap shrink-0"
        >
          Apri fonte <ExternalLink className="w-3.5 h-3.5 no-print" />
        </a>
      </section>
    ),
  });

  // FAQ
  blocks.push({
    id: 'faqs',
    node: (
      <section className="hextech-card hextech-surface rounded-xs p-4 sm:p-5 print-card-pad space-y-2.5 print-stack-xs">
        <h2 className="hextech-display text-base sm:text-lg print-h2 font-semibold text-[#C89B3C] print-gold tracking-[0.04em] border-b border-[#C89B3C]/25 pb-1.5">
          Domande frequenti e verifica (FAQ)
        </h2>
        <div className="divide-y divide-[#C89B3C]/15">
          {lesson.faqs.map((faq, idx) => {
            const isOpen = !!expandedFaqs[idx];
            return (
              <div key={idx} className="py-2">
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between gap-2 text-left text-[13.5px] font-semibold text-[#F0E6D2] hover:text-[#C89B3C] cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[#C89B3C] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-[#D0C8B6]">
                    <GlossaryText text={faq.answer} />
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    ),
    printNode: (
      <section className="hextech-card hextech-surface rounded-xs p-4 sm:p-5 print-card-pad-sm space-y-1.5 print-stack-xs">
        <h2 className="hextech-display text-sm print-h2 font-semibold text-[#C89B3C] print-gold tracking-[0.04em] border-b border-[#C89B3C]/25 pb-1">
          Domande frequenti e verifica (FAQ)
        </h2>
        <div className="space-y-1">
          {lesson.faqs.map((faq, idx) => (
            <div key={idx} className="text-[10px] leading-snug">
              <div className="font-semibold text-[#091428]">{faq.question}</div>
              <div className="text-[#2d3544]">{faq.answer}</div>
            </div>
          ))}
        </div>
      </section>
    ),
  });

  // Exercise + Objectives
  blocks.push({
    id: 'exercise-objectives',
    node: (
      <section className="grid grid-cols-1 md:grid-cols-2 print-grid-2 gap-3 print-gap-md">
        <div className="hextech-card hextech-surface rounded-xs p-4 print-card-pad-sm space-y-1.5">
          <h3 className="hextech-display text-sm print-h3 font-semibold text-[#C89B3C] print-gold tracking-[0.04em]">
            Esercizio pratico ({lesson.exercise.durationLabel})
          </h3>
          <p className="text-[13px] print-p-small text-[#D9D2C0] print-ink leading-[1.5]">
            <GlossaryText text={lesson.exercise.text} />
          </p>
        </div>
        <div className="hextech-card hextech-surface rounded-xs p-4 print-card-pad-sm space-y-1.5">
          <h3 className="hextech-display text-sm print-h3 font-semibold text-[#C89B3C] print-gold tracking-[0.04em]">
            Obiettivi (riepilogo)
          </h3>
          <ul className="space-y-1 text-[13px] print-p-small text-[#D9D2C0] print-ink list-disc pl-4">
            {lesson.objectives.map((obj, idx) => (
              <li key={idx} className="leading-snug">
                <GlossaryText text={obj} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    ),
  });

  // Glossary
  blocks.push({
    id: 'glossary',
    node: (
      <section className="hextech-card hextech-surface rounded-xs p-4 sm:p-5 print-card-pad space-y-2.5">
        <h2 className="hextech-display text-base sm:text-lg print-h2 font-semibold text-[#C89B3C] print-gold tracking-[0.04em] border-b border-[#C89B3C]/25 pb-1.5">
          Glossario rapido
        </h2>
        <div className="flex flex-wrap gap-2">
          {lesson.glossary.map((g) => {
            const active = activeGlossary === g.term;
            return (
              <button
                key={g.term}
                type="button"
                onClick={() => setActiveGlossary(active ? null : g.term)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-xs border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#C89B3C] bg-[#0A323C] text-[#F0E6D2]'
                    : 'border-[#C89B3C]/35 bg-[#091428] text-[#D0C8B6] hover:border-[#C89B3C]'
                }`}
              >
                {g.term}
              </button>
            );
          })}
        </div>
        <div className="text-[13px] text-[#D9D2C0] min-h-[2.2rem] bg-[#091428]/70 border border-[#C89B3C]/20 rounded-xs px-3 py-2">
          {activeGlossary ? (
            <>
              <strong className="text-[#C89B3C]">{activeGlossary}:</strong>{' '}
              {lesson.glossary.find((g) => g.term === activeGlossary)?.definition}
            </>
          ) : (
            <span className="text-[#94A3B8]">
              Seleziona una voce sopra per leggere la definizione rapida.
            </span>
          )}
        </div>
      </section>
    ),
    printNode: (
      <section className="hextech-card hextech-surface rounded-xs p-4 print-card-pad-sm space-y-1.5 print-stack-xs">
        <h2 className="hextech-display text-sm print-h2 font-semibold text-[#C89B3C] print-gold tracking-[0.04em] border-b border-[#C89B3C]/25 pb-1">
          Glossario rapido
        </h2>
        <div className="grid grid-cols-2 print-grid-2 gap-1.5 text-[10px] leading-snug">
          {lesson.glossary.map((g) => (
            <div key={g.term} className="text-[#2d3544]">
              <strong className="text-[#091428]">{g.term}:</strong> {g.definition}
            </div>
          ))}
        </div>
      </section>
    ),
  });

  if (lesson.openQuestions && lesson.openQuestions.length > 0) {
    blocks.push({
      id: 'open-questions',
      node: (
        <section className="hextech-card hextech-surface rounded-xs p-4 print-card-pad-sm space-y-1.5 print-stack-xs">
          <h2 className="hextech-display text-sm print-h3 font-semibold text-[#C89B3C] print-gold tracking-[0.04em] border-b border-[#C89B3C]/20 pb-0.5">
            Divergenze tra fonti, limiti e contesto patch
          </h2>
          <ul className="space-y-1 text-[12.5px] print-p-small text-[#D0C8B6] print-ink list-disc pl-5">
            {lesson.openQuestions.map((q, idx) => (
              <li key={idx} className="leading-snug">
                <GlossaryText text={q} />
              </li>
            ))}
          </ul>
        </section>
      ),
    });
  }

  // Sources
  blocks.push({
    id: 'sources',
    node: (
      <section className="hextech-card hextech-surface rounded-xs p-4 print-card-pad-sm space-y-1.5 print-stack-xs text-[12px] print-p-small">
        <h2 className="hextech-display text-sm print-h3 font-semibold text-[#C89B3C] print-gold tracking-[0.04em] border-b border-[#C89B3C]/20 pb-0.5">
          Fonti verificabili e nota di verifica
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 print-grid-2 gap-x-4 gap-y-0.5">
          {lesson.sources.map((src) => (
            <li key={src.url} className="truncate">
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#5CC0FF] print-blue underline underline-offset-2 hover:text-[#8CD4FF]"
              >
                {src.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="pt-1 border-t border-[#C89B3C]/15 text-[10.5px] leading-snug text-[#A8B4C6] print-muted flex flex-wrap items-center justify-between gap-2">
          <span>{lesson.verificationNote}</span>
          <a href={lessonUrl} className="text-[#5CC0FF] print-blue underline underline-offset-2">
            {PRINT_CONFIG.brand.onlineLinkLabel}
          </a>
        </div>
      </section>
    ),
  });

  return blocks;
}

interface LessonReaderViewProps {
  onOpenPilot?: () => void;
  onOpenDeltaMap?: () => void;
  onOpenMatrix?: () => void;
}

export function LessonReaderView({
  onOpenPilot,
  onOpenDeltaMap,
  onOpenMatrix,
}: LessonReaderViewProps) {
  const project = useMemo(() => getProjectData(), []);
  const summary = useMemo(() => getLessonProgressSummary(), []);
  const curriculumModules = useMemo(
    () =>
      buildCurriculumModules(
        project.masterCurriculum,
        project.lessonMatrix,
        ALL_WRITTEN_LESSONS
      ),
    [project.masterCurriculum, project.lessonMatrix]
  );

  const writtenIds = useMemo(
    () => new Set(ALL_WRITTEN_LESSONS.map((l) => l.id)),
    []
  );

  const floatingRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [selectedId, setSelectedId] = useState<string>(ALL_WRITTEN_LESSONS[0]?.id ?? 'A0.01');
  const [plannedId, setPlannedId] = useState<string | null>(
    ALL_WRITTEN_LESSONS.length === 0 ? 'A0.01' : null
  );
  const [activeModuleId, setActiveModuleId] = useState<string>(
    ALL_WRITTEN_LESSONS[0]?.moduleId ?? curriculumModules[0]?.moduleId ?? 'A0'
  );
  const [sectionsOpen, setSectionsOpen] = useState<boolean>(false);
  const [indiceOpen, setIndiceOpen] = useState<boolean>(false);
  const [indiceModuleId, setIndiceModuleId] = useState<string>(
    ALL_WRITTEN_LESSONS[0]?.moduleId ?? curriculumModules[0]?.moduleId ?? 'A0'
  );
  const [expandedTracks, setExpandedTracks] = useState<Record<string, boolean>>({});
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});
  const [writtenOnly, setWrittenOnly] = useState<boolean>(false);
  const [devModalOpen, setDevModalOpen] = useState<boolean>(false);
  const [query, setQuery] = useState('');
  const [expandedFaqs, setExpandedFaqs] = useState<Record<number, boolean>>({ 0: true });
  const [activeGlossary, setActiveGlossary] = useState<string | null>(null);
  const [linksMapOpen, setLinksMapOpen] = useState<boolean>(false);

  useEffect(() => {
    const syncFromHash = () => {
      const m = window.location.hash.match(/^#lezione-([A-E]\d+\.\d+|EXT-\d+)$/i);
      if (!m) return;
      const targetId = m[1].toUpperCase();
      const targetWritten = ALL_WRITTEN_LESSONS.find((l) => l.id.toUpperCase() === targetId);
      if (targetWritten) {
        setSelectedId(targetWritten.id);
        setActiveModuleId(targetWritten.moduleId);
        setPlannedId(null);
        return;
      }
      const targetPlanned = curriculumModules
        .flatMap((mod) => mod.lessons)
        .find((entry) => entry.id.toUpperCase() === targetId);
      if (targetPlanned) {
        setActiveModuleId(targetPlanned.moduleId);
        setPlannedId(targetPlanned.id);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [curriculumModules]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (floatingRef.current && !floatingRef.current.contains(event.target as Node)) {
        setSectionsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSectionsOpen(false);
        setIndiceOpen(false);
        setDevModalOpen(false);
      } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSectionsOpen(false);
        const mod = curriculumModules.find((m) => m.moduleId === activeModuleId);
        setIndiceModuleId(activeModuleId);
        setExpandedTracks(mod ? { [mod.trackGroup]: true } : { common: true });
        setExpandedModules({ [activeModuleId]: true });
        setIndiceOpen((prev) => !prev);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeModuleId, curriculumModules]);

  useEffect(() => {
    if (!indiceOpen) return;
    // Never auto-focus search on mobile/touch screens (keeps virtual keyboard closed).
    const isDesktopFinePointer =
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 768px) and (pointer: fine)').matches;
    if (!isDesktopFinePointer) return;
    const timer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(timer);
  }, [indiceOpen]);

  const handleSelectLesson = (id: string) => {
    setSectionsOpen(false);
    setIndiceOpen(false);
    const foundWritten = ALL_WRITTEN_LESSONS.find(
      (l) => l.id.toUpperCase() === id.toUpperCase()
    );
    if (foundWritten) {
      setSelectedId(foundWritten.id);
      setActiveModuleId(foundWritten.moduleId);
      setPlannedId(null);
      setExpandedFaqs({ 0: true });
      setActiveGlossary(null);
      setLinksMapOpen(false);
      window.history.replaceState(null, '', `#lezione-${foundWritten.id}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const foundPlanned = curriculumModules
      .flatMap((m) => m.lessons)
      .find((entry) => entry.id.toUpperCase() === id.toUpperCase());
    if (foundPlanned) {
      setActiveModuleId(foundPlanned.moduleId);
      setPlannedId(foundPlanned.id);
      window.history.replaceState(null, '', `#lezione-${foundPlanned.id}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const lesson: StructuredLesson | undefined = plannedId
    ? undefined
    : ALL_WRITTEN_LESSONS.find((l) => l.id === selectedId) ?? ALL_WRITTEN_LESSONS[0];

  const toggleFaq = (idx: number) =>
    setExpandedFaqs((prev) => ({ ...prev, [idx]: !prev[idx] }));

  const meta: LessonPrintMeta = useMemo(
    () =>
      lesson
        ? {
            id: lesson.id,
            shortTitle: lesson.shortTitle,
            level: lesson.levelBadge,
            shortPatch: lesson.shortPatch,
            updatedAt: lesson.updatedAt,
            canonicalPath: lesson.canonicalPath,
          }
        : {
            id: 'A0.00',
            shortTitle: 'Manuale',
            level: 'Base',
            shortPatch: 'Patch 26.1 · S2026',
            updatedAt: '31 dic 2026',
            canonicalPath: '#lezione-A0.01',
          },
    [lesson]
  );

  const toggleLinksMap = () => setLinksMapOpen((prev) => !prev);

  const blocks = useMemo(
    () =>
      lesson
        ? buildLessonBlocks(
            lesson,
            expandedFaqs,
            toggleFaq,
            activeGlossary,
            setActiveGlossary,
            writtenIds,
            handleSelectLesson,
            linksMapOpen,
            toggleLinksMap
          )
        : [],
    [lesson, expandedFaqs, activeGlossary, writtenIds, linksMapOpen]
  );

  const activeModule = useMemo(
    () =>
      curriculumModules.find((m) => m.moduleId === activeModuleId) ??
      curriculumModules[0],
    [curriculumModules, activeModuleId]
  );

  const plannedEntry = useMemo(() => {
    const targetId = plannedId ?? (lesson ? null : 'A0.01');
    if (!targetId) return null;
    return (
      curriculumModules
        .flatMap((m) => m.lessons)
        .find((entry) => entry.id.toUpperCase() === targetId.toUpperCase()) ?? null
    );
  }, [plannedId, lesson, curriculumModules]);

  const currentLessonId = lesson?.id ?? plannedEntry?.id ?? activeModule?.lessons[0]?.id ?? 'A0.01';

  const activeTrackMeta = useMemo(
    () => getTrackGroupMeta(activeModule?.trackGroup ?? 'common'),
    [activeModule]
  );

  const sequentialAdj = useMemo(
    () => getAdjacentCurriculumLessons(curriculumModules, currentLessonId, false),
    [curriculumModules, currentLessonId]
  );

  const sectionAnchors = useMemo(() => {
    if (!lesson) return [];
    const anchors: Array<{ blockId: string; label: string }> = [
      { blockId: 'hero', label: 'Intestazione e panoramica' },
    ];
    if (lesson.prerequisites.length > 0 || lesson.relatedLessons.length > 0) {
      anchors.push({ blockId: 'links-map', label: 'Prerequisiti e collegate' });
    }
    anchors.push({ blockId: 'idea', label: "1 · L'idea in parole semplici" });
    for (const sec of lesson.sections) {
      anchors.push({
        blockId: `section-${sec.number}`,
        label: `${sec.number} · ${sec.title}`,
      });
    }
    anchors.push({ blockId: 'example', label: 'Esempi pratici e controesempi' });
    anchors.push({ blockId: 'recovery', label: 'Cosa fare se va male' });
    anchors.push({ blockId: 'resource', label: 'Risorsa gratuita verificata' });
    anchors.push({ blockId: 'faqs', label: 'Domande frequenti (FAQ)' });
    anchors.push({ blockId: 'exercise-objectives', label: 'Esercizio e obiettivi' });
    anchors.push({ blockId: 'glossary', label: 'Glossario rapido' });
    if (lesson.openQuestions && lesson.openQuestions.length > 0) {
      anchors.push({ blockId: 'open-questions', label: 'Divergenze tra fonti' });
    }
    anchors.push({ blockId: 'sources', label: 'Fonti verificabili' });
    return anchors;
  }, [lesson]);

  const explorerModules = useMemo(
    () =>
      writtenOnly
        ? curriculumModules.filter((m) => m.writtenCount > 0)
        : curriculumModules,
    [curriculumModules, writtenOnly]
  );

  const explorerActiveModule = useMemo(
    () =>
      explorerModules.find((m) => m.moduleId === indiceModuleId) ??
      explorerModules[0] ??
      activeModule,
    [explorerModules, indiceModuleId, activeModule]
  );

  const searchResults = useMemo(() => {
    const q = query.trim();
    if (!q) return [];
    return searchAllCurriculumLessons(curriculumModules, q, writtenOnly);
  }, [query, curriculumModules, writtenOnly]);

  const nextToWriteRow = useMemo(
    () =>
      project.lessonMatrix.find(
        (r) =>
          !writtenIds.has(r.Lesson_ID) &&
          r.Coverage_Status !== 'Fuori perimetro (solo metodo live)'
      ) ?? project.lessonMatrix[0],
    [project.lessonMatrix, writtenIds]
  );

  const handleJumpToSection = (blockId: string) => {
    setSectionsOpen(false);
    if (blockId === 'links-map') {
      setLinksMapOpen(true);
    }
    const el = document.querySelector(`[data-screen-block="${blockId}"]`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openIndiceExplorer = (targetModuleId?: string) => {
    const resolvedModId = targetModuleId ?? activeModule?.moduleId ?? 'A0';
    const resolvedMod = curriculumModules.find((m) => m.moduleId === resolvedModId);
    setSectionsOpen(false);
    setQuery('');
    setIndiceModuleId(resolvedModId);
    setExpandedTracks(resolvedMod ? { [resolvedMod.trackGroup]: true } : { common: true });
    setExpandedModules({ [resolvedModId]: true });
    setIndiceOpen(true);
  };

  return (
    <GlossaryPopoverProvider>
      <div className="space-y-4">
      <nav
        aria-label="Navigatore moduli e lezioni"
        className="no-print hextech-frame rounded-xs px-3 py-2"
      >
        <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
          {/* Left: 2-level clickable position indicator that opens the Indice modal directly */}
          <div className="w-full sm:w-auto sm:flex-1 flex flex-wrap items-center gap-1.5 sm:gap-1 min-w-0">
            <button
              type="button"
              data-testid="nav-breadcrumb-track"
              onClick={() => openIndiceExplorer(activeModule?.moduleId)}
              title="Apri l'Indice Completo del Corso"
              className="inline-flex items-center gap-1.5 px-2 py-1 text-[11px] hextech-mono rounded-xs border border-[#C89B3C]/25 bg-[#050C18]/75 text-[#B8C4D4] hover:border-[#C89B3C]/70 hover:text-[#F0E6D2] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="text-[#C89B3C] font-semibold">{activeTrackMeta.code}</span>
              <span className="hidden md:inline">{activeTrackMeta.label}</span>
            </button>

            <span aria-hidden="true" className="hidden sm:inline text-[#785A28] text-xs select-none px-0.5">
              /
            </span>

            {activeModule && (
              <button
                type="button"
                data-testid="nav-breadcrumb-module"
                onClick={() => openIndiceExplorer(activeModule.moduleId)}
                title={`Apri le lezioni di ${activeModule.moduleId} — ${activeModule.title}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] rounded-xs border border-[#C89B3C]/45 bg-[#0A323C]/85 text-[#F0E6D2] hover:border-[#0AC8B9] transition-colors cursor-pointer max-w-full sm:max-w-[340px] min-w-0"
              >
                <span className="hextech-mono text-[#C89B3C] font-semibold shrink-0">
                  {activeModule.moduleId}
                </span>
                <span className="truncate">{activeModule.title}</span>
                <span className="hextech-mono text-[10px] text-[#0AC8B9] tabular-nums shrink-0">
                  {activeModule.writtenCount}/{activeModule.inScopeCount}
                </span>
                <ChevronDown className="w-3 h-3 text-[#C8AA6E] shrink-0" />
              </button>
            )}
          </div>

          {/* Right: Action controls (Prev/Next, Indice explorer, Dev) */}
          <div className="w-full sm:w-auto flex flex-wrap items-center justify-between sm:justify-end gap-1.5 sm:shrink-0">
            {/* Sequential Prev / Next buttons */}
            <div className="inline-flex items-center rounded-xs border border-[#C89B3C]/30 bg-[#050C18]/80 overflow-hidden">
              <button
                type="button"
                data-testid="nav-prev-lesson"
                disabled={!sequentialAdj.prev}
                onClick={() => sequentialAdj.prev && handleSelectLesson(sequentialAdj.prev.id)}
                title={
                  sequentialAdj.prev
                    ? `Precedente: ${sequentialAdj.prev.id} · ${sequentialAdj.prev.shortTitle}`
                    : 'Prima lezione del corso'
                }
                aria-label={
                  sequentialAdj.prev
                    ? `Lezione precedente ${sequentialAdj.prev.id}`
                    : 'Nessuna lezione precedente'
                }
                className="p-1.5 text-[#D0C8B6] hover:bg-[#0A323C] hover:text-[#F0E6D2] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <span aria-hidden="true" className="w-px h-4 bg-[#C89B3C]/25" />
              <button
                type="button"
                data-testid="nav-next-lesson"
                disabled={!sequentialAdj.next}
                onClick={() => sequentialAdj.next && handleSelectLesson(sequentialAdj.next.id)}
                title={
                  sequentialAdj.next
                    ? `Successiva: ${sequentialAdj.next.id} · ${sequentialAdj.next.shortTitle}`
                    : 'Ultima lezione del corso'
                }
                aria-label={
                  sequentialAdj.next
                    ? `Lezione successiva ${sequentialAdj.next.id}`
                    : 'Nessuna lezione successiva'
                }
                className="p-1.5 text-[#D0C8B6] hover:bg-[#0A323C] hover:text-[#F0E6D2] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Master-Detail full curriculum explorer trigger */}
              <button
                type="button"
                data-testid="nav-open-indice"
                onClick={() => openIndiceExplorer()}
                title="Apri Indice Completo 26 Moduli e Ricerca (Ctrl+K)"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] hextech-mono border border-[#C89B3C]/45 bg-[#0A2533]/85 text-[#F0E6D2] hover:border-[#C89B3C] hover:bg-[#0D3346] rounded-xs cursor-pointer whitespace-nowrap transition-colors"
              >
                <Layers className="w-3.5 h-3.5 text-[#C89B3C]" />
                <span>Indice</span>
                <kbd className="hidden lg:inline-block text-[9.5px] text-[#9BB0C9] border border-[#C89B3C]/25 px-1 rounded-xs">
                  Ctrl+K
                </kbd>
              </button>

              {/* Develop status modal trigger */}
              <button
                type="button"
                data-testid="nav-open-dev"
                onClick={() => {
                  setSectionsOpen(false);
                  setDevModalOpen(true);
                }}
                aria-label="Apri pannello stato sviluppo workspace"
                title="Develop · Stato Workspace Fase 3"
                className="inline-flex items-center gap-1.5 px-2 py-1 text-[11px] hextech-mono border border-[#0AC8B9]/50 bg-[#0A2533]/85 text-[#0AC8B9] hover:bg-[#0D384B] hover:border-[#0AC8B9] rounded-xs cursor-pointer whitespace-nowrap transition-colors"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Dev</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area: Either active written lesson OR Matrix preview for planned lesson */}
      {lesson ? (
        <div className="min-w-0 space-y-4">
          <PrintableLesson
            meta={meta}
            blocks={blocks}
            config={PRINT_CONFIG}
            layoutKey={lesson.id}
            frameless
            renderToolbar={({ pageCount, triggerPrint }) => (
              <div className="no-print space-y-1.5 mb-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C89B3C]/25 pb-2">
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="hextech-mono text-[11px] uppercase tracking-[0.1em] text-[#C89B3C] font-semibold">
                      {lesson.id}
                    </span>
                    <span className="text-xs text-[#B8C4D4] truncate tabular-nums">
                      Impaginazione A4 naturale:{' '}
                      <strong className="text-[#F0E6D2]">{pageCount}/{pageCount} pagine</strong>
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        downloadFile(
                          lesson.markdownFilename,
                          lesson.markdownRaw,
                          'text/markdown;charset=utf-8'
                        )
                      }
                      className="hextech-btn-secondary px-2.5 py-1 text-xs"
                    >
                      <Download className="w-3.5 h-3.5 text-[#C8AA6E]" />
                      Markdown
                    </button>
                    <button
                      type="button"
                      onClick={triggerPrint}
                      className="hextech-btn-primary px-3 py-1 text-xs"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Stampa / PDF A4
                    </button>
                  </div>
                </div>
                <p className="text-[11px] text-[#9BB0C9]">{PRINT_CONFIG.browserTipText}</p>
              </div>
            )}
          />

          <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#C89B3C]/25">
            {sequentialAdj.prev ? (
              <button
                type="button"
                onClick={() => handleSelectLesson(sequentialAdj.prev!.id)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#F0E6D2] border border-[#C89B3C]/35 hover:bg-[#0A323C] rounded-xs cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 text-[#C89B3C]" />
                {sequentialAdj.prev.id} · {sequentialAdj.prev.shortTitle}
              </button>
            ) : (
              <span />
            )}
            <div className="flex items-center gap-2">
              {sequentialAdj.next && (
                <button
                  type="button"
                  onClick={() => handleSelectLesson(sequentialAdj.next!.id)}
                  className={
                    sequentialAdj.next.isWritten
                      ? 'hextech-btn-primary px-3.5 py-2 text-xs'
                      : 'inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#F0E6D2] border border-[#C89B3C]/45 bg-[#0A2533]/80 hover:bg-[#0A323C] rounded-xs cursor-pointer'
                  }
                >
                  {sequentialAdj.next.id} · {sequentialAdj.next.shortTitle}
                  <ChevronRight className="w-4 h-4 text-[#C89B3C]" />
                </button>
              )}
            </div>
          </div>
        </div>
      ) : plannedEntry ? (
        <section className="hextech-card hextech-surface rounded-xs p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#C89B3C]/25 pb-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-[11px] hextech-mono uppercase tracking-[0.1em]">
                <span className="text-[#C89B3C] font-semibold">{plannedEntry.id}</span>
                <span className="text-[#785A28]">·</span>
                <span className="text-[#5CC0FF]">
                  {plannedEntry.isLiveMethod ? 'Fuori perimetro §8 (Metodo live)' : 'In scaletta Fase 3'}
                </span>
                <span className="text-[#785A28]">·</span>
                <span className="text-[#A09B8C]">Livello: {plannedEntry.level}</span>
              </div>
              <h1 className="hextech-display text-xl sm:text-2xl font-bold text-[#F0E6D2]">
                {plannedEntry.title}
              </h1>
              <div className="text-xs text-[#B8C4D4]">
                Modulo <strong className="text-[#F0E6D2]">{plannedEntry.moduleId}</strong> · Ruolo:{' '}
                {plannedEntry.role}
              </div>
            </div>
            {ALL_WRITTEN_LESSONS.length > 0 && (
              <button
                type="button"
                onClick={() => handleSelectLesson(ALL_WRITTEN_LESSONS[0].id)}
                className="hextech-btn-primary px-3 py-1.5 text-xs shrink-0"
              >
                Torna a {ALL_WRITTEN_LESSONS[0].id}
              </button>
            )}
          </div>

          {plannedEntry.matrixRow && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
              <div className="hextech-band-primary rounded-xs p-3.5 space-y-1">
                <div className="hextech-mono text-[10px] uppercase tracking-[0.08em] text-[#5CC0FF] font-semibold">
                  Contenuti e dossier di riferimento
                </div>
                <p className="text-[#D9D2C0]">
                  <strong className="text-[#F0E6D2]">Fonti:</strong>{' '}
                  {plannedEntry.matrixRow.Primary_Source_ID}
                  {plannedEntry.matrixRow.Supporting_Source_IDs
                    ? ` (+ ${plannedEntry.matrixRow.Supporting_Source_IDs})`
                    : ''}
                </p>
                <p className="text-[#D9D2C0]">
                  <strong className="text-[#F0E6D2]">Dossier:</strong>{' '}
                  {plannedEntry.matrixRow.Evidence_Location}
                </p>
                <p className="text-[#D9D2C0]">
                  <strong className="text-[#F0E6D2]">Concetti verificati:</strong>{' '}
                  {plannedEntry.matrixRow.Verified_Claims}
                </p>
              </div>
              <div className="hextech-band-alt rounded-xs p-3.5 space-y-1">
                <div className="hextech-mono text-[10px] uppercase tracking-[0.08em] hextech-alt-label font-semibold">
                  Eccezioni, counterplay e crisi (baseline matrice)
                </div>
                <p className="text-[#D9D2C0]">
                  <strong className="text-[#F0E6D2]">Eccezioni:</strong>{' '}
                  {plannedEntry.matrixRow.Exceptions}
                </p>
                <p className="text-[#D9D2C0]">
                  <strong className="text-[#F0E6D2]">Counterplay:</strong>{' '}
                  {plannedEntry.matrixRow.Counterplay}
                </p>
                <p className="text-[#D9D2C0]">
                  <strong className="text-[#F0E6D2]">Crisi / Piano B:</strong>{' '}
                  {plannedEntry.matrixRow.Crisis_Handling}
                </p>
              </div>
            </div>
          )}

          {plannedEntry.matrixRow?.Cross_Links && (
            <div className="pt-2 border-t border-[#C89B3C]/20 space-y-1.5">
              <div className="hextech-mono text-[10px] uppercase tracking-[0.08em] text-[#C89B3C] font-semibold">
                Collegamenti in matrice (clicca per navigare)
              </div>
              <ClickableCrossLinkChips
                links={plannedEntry.matrixRow.Cross_Links.split(';')
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .map((id) => ({ id, level: '', label: '' }))}
                writtenIds={writtenIds}
                onNavigateLink={handleSelectLesson}
              />
            </div>
          )}
        </section>
      ) : null}

      {/* 2-Column Master-Detail Indice Corso Modal */}
      {indiceOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="indice-explorer-title"
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-[#010A13]/80 backdrop-blur-xs"
          onClick={() => setIndiceOpen(false)}
        >
          <div
            className="hextech-card hextech-corners hextech-surface w-full max-w-5xl max-h-[90vh] sm:max-h-[86vh] flex flex-col rounded-xs overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-0.5 bg-gradient-to-r from-transparent via-[#C89B3C] to-transparent shrink-0" />

            {/* Explorer Header: Title, Search, Filter, Close */}
            <div className="px-4 py-3 border-b border-[#C89B3C]/25 flex flex-wrap items-center justify-between gap-2.5 bg-[#050C18]/75 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <Layers className="w-4 h-4 text-[#C89B3C] shrink-0" />
                <h2
                  id="indice-explorer-title"
                  className="hextech-display text-sm sm:text-base font-bold text-[#F0E6D2] truncate"
                >
                  Indice Completo del Corso · 26 Moduli
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2 flex-1 sm:flex-initial justify-end">
                <div className="relative flex-1 sm:w-64 min-w-[180px]">
                  <Search className="w-3.5 h-3.5 text-[#C89B3C]/75 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Cerca ID o titolo (es. A2.03, jungler)..."
                    aria-label="Cerca tra tutte le lezioni del corso"
                    className="w-full pl-8 pr-7 py-1.5 text-xs bg-[#071528] border border-[#C89B3C]/35 rounded-xs text-[#F0E6D2] placeholder:text-[#7E93AD] focus:outline-none focus:border-[#0AC8B9]"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Pulisci ricerca"
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-[#8F9CB0] hover:text-[#F0E6D2] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Segmented filter: Tutte vs Solo scritte */}
                <div className="inline-flex rounded-xs border border-[#C89B3C]/35 bg-[#050C18] overflow-hidden text-[11px] hextech-mono">
                  <button
                    type="button"
                    onClick={() => setWrittenOnly(false)}
                    className={`px-2.5 py-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                      !writtenOnly
                        ? 'bg-[#0A323C] text-[#F0E6D2] font-semibold'
                        : 'text-[#8F9CB0] hover:text-[#F0E6D2]'
                    }`}
                  >
                    Tutte
                  </button>
                  <button
                    type="button"
                    onClick={() => setWrittenOnly(true)}
                    className={`px-2.5 py-1.5 border-l border-[#C89B3C]/25 transition-colors cursor-pointer whitespace-nowrap ${
                      writtenOnly
                        ? 'bg-[#C89B3C] text-[#071224] font-semibold'
                        : 'text-[#C8AA6E] hover:text-[#F0E6D2]'
                    }`}
                  >
                    Scritte ({summary.totalWritten})
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setIndiceOpen(false)}
                  aria-label="Chiudi indice del corso"
                  className="p-1.5 text-[#A09B8C] hover:text-[#F0E6D2] rounded-xs cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Explorer Body: Search Hits OR 2-Column Master-Detail */}
            {query.trim() ? (
              <div className="flex-1 overflow-y-auto p-4 space-y-2">
                <div className="hextech-mono text-[11px] text-[#C89B3C] pb-1 border-b border-[#C89B3C]/20">
                  Risultati ricerca ({searchResults.length} corrispondenze su 26 moduli)
                </div>
                {searchResults.length === 0 ? (
                  <p className="text-xs text-[#9BB0C9] py-6 text-center">
                    Nessuna lezione trovata per «{query.trim()}».
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                    {searchResults.map((item) => {
                      const isCurrent = item.id === currentLessonId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectLesson(item.id)}
                          className={`text-left px-3 py-2 rounded-xs border transition-colors cursor-pointer flex items-center justify-between gap-2 text-xs ${
                            isCurrent
                              ? 'bg-[#0A323C] border-[#C89B3C] text-[#F0E6D2]'
                              : 'bg-[#050C18]/75 border-[#C89B3C]/20 text-[#D0C8B6] hover:border-[#C89B3C]/60 hover:bg-[#091A2E]'
                          }`}
                        >
                          <div className="min-w-0 flex items-center gap-2">
                            {item.isWritten && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#0AC8B9] shrink-0" />
                            )}
                            <span className="hextech-mono text-[#C89B3C] font-semibold shrink-0">
                              {item.id}
                            </span>
                            <span className="truncate">{item.title}</span>
                          </div>
                          <span className="hextech-mono text-[10px] text-[#8F9CB0] shrink-0">
                            {item.moduleId}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* Mobile Single-Box Collapsible Accordion (< md) */}
                <div
                  data-testid="indice-mobile-accordion"
                  className="md:hidden flex-1 min-h-0 overflow-y-auto p-3 space-y-2 bg-[#050C18]/45"
                >
                  {TRACK_GROUPS.map((tg) => {
                    const trackMods = explorerModules.filter((m) => m.trackGroup === tg.id);
                    if (trackMods.length === 0) return null;
                    const isTrackOpen = !!expandedTracks[tg.id];
                    const trackWritten = trackMods.reduce((sum, m) => sum + m.writtenCount, 0);
                    const trackTotal = trackMods.reduce((sum, m) => sum + m.inScopeCount, 0);
                    return (
                      <div
                        key={tg.id}
                        className="rounded-xs border border-[#C89B3C]/30 bg-[#050C18]/80 overflow-hidden"
                      >
                        <button
                          type="button"
                          aria-expanded={isTrackOpen}
                          data-testid={`indice-track-toggle-${tg.id}`}
                          onClick={() =>
                            setExpandedTracks((prev) => ({ ...prev, [tg.id]: !prev[tg.id] }))
                          }
                          className="w-full px-3 py-2.5 flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-[#091A2E]/80 transition-colors"
                        >
                          <div className="min-w-0 flex items-center gap-2">
                            <span className="hextech-mono text-[10.5px] uppercase tracking-[0.08em] text-[#C89B3C] font-semibold shrink-0">
                              {tg.code}
                            </span>
                            <span className="text-xs font-semibold text-[#F0E6D2] truncate">
                              {tg.label}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span
                              className={`hextech-mono text-[10.5px] tabular-nums ${
                                trackWritten > 0 ? 'text-[#0AC8B9]' : 'text-[#7E93AD]'
                              }`}
                            >
                              {trackWritten}/{trackTotal}
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-[#C89B3C] transition-transform ${
                                isTrackOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </div>
                        </button>

                        {isTrackOpen && (
                          <div className="border-t border-[#C89B3C]/20 divide-y divide-[#C89B3C]/12">
                            {trackMods.map((mod) => {
                              const isModOpen = !!expandedModules[mod.moduleId];
                              const visibleLessons = mod.lessons.filter(
                                (item) => !writtenOnly || item.isWritten
                              );
                              return (
                                <div key={mod.moduleId}>
                                  <button
                                    type="button"
                                    aria-expanded={isModOpen}
                                    data-testid={`indice-mobile-module-${mod.moduleId}`}
                                    onClick={() =>
                                      setExpandedModules((prev) => ({
                                        ...prev,
                                        [mod.moduleId]: !prev[mod.moduleId],
                                      }))
                                    }
                                    className={`w-full px-3 py-2 flex items-center justify-between gap-2 text-left text-xs cursor-pointer transition-colors ${
                                      isModOpen
                                        ? 'bg-[#0A323C]/55 text-[#F0E6D2]'
                                        : 'text-[#D0C8B6] hover:bg-[#091A2E]/60'
                                    }`}
                                  >
                                    <span className="min-w-0 truncate">
                                      <strong className="hextech-mono text-[#C89B3C] mr-1.5">
                                        {mod.moduleId}
                                      </strong>
                                      {mod.title}
                                    </span>
                                    <div className="flex items-center gap-1.5 shrink-0">
                                      <span
                                        className={`hextech-mono text-[10px] tabular-nums ${
                                          mod.writtenCount > 0
                                            ? 'text-[#0AC8B9]'
                                            : 'text-[#7E93AD]'
                                        }`}
                                      >
                                        {mod.writtenCount}/{mod.inScopeCount}
                                      </span>
                                      <ChevronDown
                                        className={`w-3.5 h-3.5 text-[#C8AA6E] transition-transform ${
                                          isModOpen ? 'rotate-180' : ''
                                        }`}
                                      />
                                    </div>
                                  </button>

                                  {isModOpen && (
                                    <div className="px-2.5 pb-2 pt-1.5 space-y-1 bg-[#030A14]/80">
                                      {visibleLessons.map((item) => {
                                        const isCurrent = item.id === currentLessonId;
                                        return (
                                          <button
                                            key={item.id}
                                            type="button"
                                            data-testid={`indice-mobile-lesson-${item.id}`}
                                            onClick={() => handleSelectLesson(item.id)}
                                            className={`w-full text-left px-2.5 py-2 rounded-xs border transition-colors cursor-pointer flex items-center justify-between gap-2 text-xs ${
                                              isCurrent
                                                ? 'bg-[#0A323C] border-[#C89B3C] text-[#F0E6D2] font-semibold'
                                                : item.isWritten
                                                  ? 'bg-[#072430]/75 border-[#0AC8B9]/40 text-[#E6F7F5]'
                                                  : 'bg-[#050C18]/70 border-[#C89B3C]/15 text-[#B8C4D4]'
                                            }`}
                                          >
                                            <div className="min-w-0 flex items-center gap-1.5">
                                              {item.isWritten ? (
                                                <CheckCircle2 className="w-3.5 h-3.5 text-[#0AC8B9] shrink-0" />
                                              ) : (
                                                <span className="w-3.5 text-center hextech-mono text-[10px] text-[#64748B] shrink-0">
                                                  ·
                                                </span>
                                              )}
                                              <span className="hextech-mono text-[#C89B3C] shrink-0">
                                                {item.id}
                                              </span>
                                              <span className="truncate">{item.title}</span>
                                            </div>
                                            {item.isLiveMethod && (
                                              <span className="hextech-mono text-[10px] text-[#C8AA6E] shrink-0">
                                                §8
                                              </span>
                                            )}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {explorerModules.length === 0 && (
                    <p className="text-xs text-[#9BB0C9] py-6 px-2 text-center">
                      Nessun modulo contiene ancora lezioni scritte.
                    </p>
                  )}
                </div>

                {/* Desktop 2-Column Master-Detail (>= md) */}
                <div className="hidden md:grid flex-1 min-h-0 md:grid-cols-12">
                  {/* Master Left Pane: 3 Tracks & 26 Modules */}
                  <div className="md:col-span-5 border-r border-[#C89B3C]/25 overflow-y-auto p-3 space-y-4 bg-[#050C18]/50">
                    {TRACK_GROUPS.map((tg) => {
                      const trackMods = explorerModules.filter((m) => m.trackGroup === tg.id);
                      if (trackMods.length === 0) return null;
                      return (
                        <div key={tg.id} className="space-y-1">
                          <div className="px-2 py-1 hextech-mono text-[10px] uppercase tracking-[0.12em] text-[#C89B3C] border-b border-[#C89B3C]/15 flex items-center justify-between">
                            <span>
                              {tg.code} · {tg.label}
                            </span>
                            <span className="text-[#8F9CB0]">{trackMods.length}</span>
                          </div>
                          <div className="space-y-0.5">
                            {trackMods.map((mod) => {
                              const isPreviewed = mod.moduleId === explorerActiveModule?.moduleId;
                              return (
                                <button
                                  key={mod.moduleId}
                                  type="button"
                                  data-testid={`indice-module-${mod.moduleId}`}
                                  onClick={() => setIndiceModuleId(mod.moduleId)}
                                  className={`w-full text-left px-2.5 py-1.5 rounded-xs border transition-colors cursor-pointer flex items-center justify-between gap-2 text-xs ${
                                    isPreviewed
                                      ? 'bg-[#0A323C] border-[#0AC8B9]/75 text-[#F0E6D2] font-semibold'
                                      : 'border-transparent text-[#D0C8B6] hover:bg-[#091A2E] hover:border-[#C89B3C]/25'
                                  }`}
                                >
                                  <span className="truncate">
                                    <strong className="hextech-mono text-[#C89B3C] mr-1.5">
                                      {mod.moduleId}
                                    </strong>
                                    {mod.title}
                                  </span>
                                  <span
                                    className={`hextech-mono text-[10.5px] tabular-nums shrink-0 ${
                                      mod.writtenCount > 0 ? 'text-[#0AC8B9]' : 'text-[#7E93AD]'
                                    }`}
                                  >
                                    {mod.writtenCount}/{mod.inScopeCount}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                    {explorerModules.length === 0 && (
                      <p className="text-xs text-[#9BB0C9] py-4 px-2">
                        Nessun modulo contiene ancora lezioni scritte.
                      </p>
                    )}
                  </div>

                  {/* Detail Right Pane: Selected Module's Lessons */}
                  <div className="md:col-span-7 overflow-y-auto p-3.5 space-y-2.5">
                    {explorerActiveModule && (
                      <>
                        <div className="pb-2 border-b border-[#C89B3C]/20 flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="hextech-mono text-[10px] uppercase tracking-[0.1em] text-[#0AC8B9]">
                              {getTrackGroupMeta(explorerActiveModule.trackGroup).label} ·{' '}
                              {explorerActiveModule.moduleId}
                            </div>
                            <h3 className="hextech-display text-sm sm:text-base font-semibold text-[#F0E6D2]">
                              {explorerActiveModule.title}
                            </h3>
                          </div>
                          <span className="hextech-mono text-[11px] text-[#B8C4D4] tabular-nums">
                            {explorerActiveModule.writtenCount}/{explorerActiveModule.inScopeCount}{' '}
                            scritte
                            {explorerActiveModule.liveMethodCount > 0
                              ? ` · +${explorerActiveModule.liveMethodCount} §8 live`
                              : ''}
                          </span>
                        </div>

                        <div className="space-y-1">
                          {explorerActiveModule.lessons
                            .filter((item) => !writtenOnly || item.isWritten)
                            .map((item) => {
                              const isCurrent = item.id === currentLessonId;
                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  data-testid={`indice-lesson-${item.id}`}
                                  onClick={() => handleSelectLesson(item.id)}
                                  className={`w-full text-left px-3 py-2 rounded-xs border transition-colors cursor-pointer flex items-center justify-between gap-3 text-xs ${
                                    isCurrent
                                      ? 'bg-[#0A323C] border-[#C89B3C] text-[#F0E6D2] font-semibold'
                                      : item.isWritten
                                        ? 'bg-[#072430]/75 border-[#0AC8B9]/40 text-[#E6F7F5] hover:border-[#0AC8B9]'
                                        : 'bg-[#050C18]/60 border-[#C89B3C]/15 text-[#B8C4D4] hover:border-[#C89B3C]/50 hover:text-[#F0E6D2]'
                                  }`}
                                >
                                  <div className="min-w-0 flex items-center gap-2">
                                    {item.isWritten ? (
                                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0AC8B9] shrink-0" />
                                    ) : (
                                      <span className="w-3.5 text-center hextech-mono text-[10px] text-[#64748B] shrink-0">
                                        ·
                                      </span>
                                    )}
                                    <span className="hextech-mono text-[#C89B3C] shrink-0">
                                      {item.id}
                                    </span>
                                    <span className="truncate">{item.title}</span>
                                  </div>
                                  <div className="flex items-center gap-2 shrink-0 hextech-mono text-[10px] text-[#8F9CB0]">
                                    <span>{item.level}</span>
                                    {item.isLiveMethod && (
                                      <span className="text-[#C8AA6E]">§8</span>
                                    )}
                                  </div>
                                </button>
                              );
                            })}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Floating Quick-Jump Sections Button for Long Lessons */}
      {lesson && sectionAnchors.length > 0 && (
        <div ref={floatingRef} className="no-print fixed bottom-5 right-5 z-40">
          {sectionsOpen && (
            <div
              role="menu"
              aria-label="Indice interno della lezione"
              className="absolute bottom-full right-0 mb-2 w-[min(21rem,calc(100vw-2.5rem))] hextech-card hextech-surface border border-[#C89B3C]/65 rounded-xs shadow-2xl overflow-hidden"
            >
              <div className="h-0.5 bg-gradient-to-r from-[#C89B3C] via-[#0AC8B9] to-transparent" />
              <div className="px-3 py-2 border-b border-[#C89B3C]/20 flex items-center justify-between bg-[#050C18]/85">
                <span className="hextech-mono text-[10px] uppercase tracking-[0.1em] text-[#C89B3C] font-semibold">
                  Sezioni · {lesson.id}
                </span>
                <button
                  type="button"
                  onClick={() => setSectionsOpen(false)}
                  aria-label="Chiudi menu sezioni"
                  className="p-0.5 text-[#8F9CB0] hover:text-[#F0E6D2] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="max-h-[52vh] overflow-y-auto p-1.5 space-y-0.5">
                {sectionAnchors.map((sec) => (
                  <button
                    key={sec.blockId}
                    type="button"
                    role="menuitem"
                    onClick={() => handleJumpToSection(sec.blockId)}
                    className="w-full text-left px-2.5 py-2 rounded-xs border border-transparent text-xs text-[#D0C8B6] hover:bg-[#091A2E] hover:border-[#C89B3C]/35 hover:text-[#F0E6D2] transition-colors cursor-pointer truncate"
                  >
                    {sec.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            type="button"
            data-testid="floating-sections-btn"
            aria-expanded={sectionsOpen}
            aria-haspopup="menu"
            onClick={() => setSectionsOpen((prev) => !prev)}
            title="Salta alle sezioni di questa lezione"
            className={`inline-flex items-center gap-2 px-3.5 py-2.5 text-xs hextech-mono rounded-xs border shadow-2xl transition-colors cursor-pointer ${
              sectionsOpen
                ? 'bg-[#0A323C] text-[#F0E6D2] border-[#0AC8B9]'
                : 'bg-[#07182B]/95 text-[#F0E6D2] border-[#C89B3C]/70 hover:border-[#0AC8B9] hover:bg-[#0A2533]'
            }`}
          >
            {sectionsOpen ? (
              <X className="w-4 h-4 text-[#0AC8B9]" />
            ) : (
              <List className="w-4 h-4 text-[#C89B3C]" />
            )}
            <span className="font-semibold">Sezioni</span>
            <span className="text-[10.5px] text-[#9BB0C9] tabular-nums">
              {sectionAnchors.length}
            </span>
          </button>
        </div>
      )}

      {/* Develop Status Modal (opened cleanly via the Dev icon button) */}
      {devModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dev-modal-title"
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010A13]/80 backdrop-blur-xs"
          onClick={() => setDevModalOpen(false)}
        >
          <div
            className="hextech-card hextech-corners hextech-surface w-full max-w-2xl rounded-xs overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-0.5 bg-gradient-to-r from-transparent via-[#0AC8B9] to-transparent" />
            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <BrandCrest size={24} />
                  <div>
                    <div className="hextech-mono text-[10.5px] uppercase tracking-[0.14em] text-[#0AC8B9] font-semibold">
                      Pannello Sviluppo Workspace · Fase 3
                    </div>
                    <h2 id="dev-modal-title" className="hextech-display text-lg font-bold text-[#F0E6D2]">
                      Stato Avanzamento &amp; Controlli Editoriali
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDevModalOpen(false)}
                  aria-label="Chiudi pannello sviluppo"
                  className="p-1.5 text-[#A09B8C] hover:text-[#F0E6D2] rounded-xs cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="border border-[#C89B3C]/30 bg-[#050C18]/75 rounded-xs p-3 space-y-1">
                  <div className="hextech-mono text-[10px] uppercase tracking-[0.08em] text-[#C89B3C]">
                    Avanzamento reale Fase 3
                  </div>
                  <div className="text-base font-bold text-[#F0E6D2] tabular-nums">
                    {summary.totalWritten} / {summary.totalCanonicalPlanned} Kit ({summary.totalWritten} /{' '}
                    {summary.totalPlanned} incl. EXT)
                  </div>
                  <div className="text-[#A09B8C]">
                    Titolo provvisorio manuale: <strong className="text-[#F0E6D2]">«0 to Challenger»</strong> (da definire in Fase 4).
                  </div>
                </div>
                {nextToWriteRow && (
                  <div className="border border-[#0AC8B9]/35 bg-[#050C18]/75 rounded-xs p-3 space-y-1">
                    <div className="hextech-mono text-[10px] uppercase tracking-[0.08em] text-[#0AC8B9]">
                      Prossima lezione in scaletta · {nextToWriteRow.Lesson_ID}
                    </div>
                    <div className="font-semibold text-[#F0E6D2] leading-snug">
                      {nextToWriteRow.Lesson_Title}
                    </div>
                    <div className="text-[#A09B8C]">
                      {nextToWriteRow.Module} · {nextToWriteRow.Level}
                    </div>
                  </div>
                )}
              </div>

              <p className="text-xs leading-relaxed text-[#D0C8B6]">
                Protocollo attivo (<code className="hextech-mono text-[#C89B3C]">CORREZIONE KIT ORIGINALE.md</code> §10–§14):
                massimo <strong className="text-[#F0E6D2]">1 lezione intensa</strong> (o 3 leggere) per turno,
                profondità completa a 22 sezioni Parte V, zero tetti di pagine, link cliccabili{' '}
                <code className="hextech-mono text-[#C89B3C]">#lezione-&lt;ID&gt;</code> e aggiornamento di{' '}
                <code className="hextech-mono text-[#C89B3C]">LESSONS_DELTA_MAP.md</code>.{' '}
                <code className="hextech-mono text-[#C89B3C]">PILOT-A6</code> resta isolata come singolo prototipo tecnico fuori conteggio.
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {onOpenDeltaMap && (
                  <button
                    type="button"
                    onClick={() => {
                      setDevModalOpen(false);
                      onOpenDeltaMap();
                    }}
                    className="hextech-btn-primary px-3.5 py-2 text-xs"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Apri LESSONS_DELTA_MAP.md
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
                {onOpenMatrix && (
                  <button
                    type="button"
                    onClick={() => {
                      setDevModalOpen(false);
                      onOpenMatrix();
                    }}
                    className="hextech-btn-secondary px-3 py-2 text-xs"
                  >
                    <Grid3x3 className="w-3.5 h-3.5 text-[#C8AA6E]" />
                    Matrice 26 moduli
                  </button>
                )}
                {onOpenPilot && (
                  <button
                    type="button"
                    onClick={() => {
                      setDevModalOpen(false);
                      onOpenPilot();
                    }}
                    className="hextech-btn-teal px-3 py-2 text-xs"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Prototipo PILOT-A6
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    </GlossaryPopoverProvider>
  );
}
