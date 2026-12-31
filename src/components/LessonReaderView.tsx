import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Grid3x3,
  Printer,
  Search,
  X,
} from 'lucide-react';
import { PRINT_CONFIG, resolveLessonUrl } from '../config/printConfig';
import {
  ALL_WRITTEN_LESSONS,
  WRITTEN_LESSON_MODULES,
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
  BrandCrest,
  PrintableLesson,
  type LessonPrintMeta,
  type PrintableBlock,
} from './PrintableLesson';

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
                  {cell}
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
              <strong className="text-[#F0E6D2] print-ink">{item.lead}:</strong> {item.text}
            </>
          ) : (
            item.text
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
  onNavigateLink: (id: string) => void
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
    blocks.push({
      id: 'links-map',
      node: (
        <section className="hextech-card hextech-surface rounded-xs p-4 sm:p-5 print-card-pad-sm space-y-2.5 print-stack-xs">
          <h2 className="hextech-display text-sm sm:text-base print-h3 font-semibold text-[#C89B3C] print-gold tracking-[0.04em] border-b border-[#C89B3C]/25 pb-1">
            Prerequisiti e lezioni collegate (mappa cliccabile)
          </h2>
          {lesson.prerequisites.length > 0 && (
            <div className="space-y-1">
              <div className="text-[10.5px] hextech-mono uppercase tracking-[0.08em] text-[#5CC0FF] print-blue font-semibold">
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
              <div className="text-[10.5px] hextech-mono uppercase tracking-[0.08em] text-[#C89B3C] print-gold font-semibold">
                Lezioni collegate e sviluppi successivi
              </div>
              <ClickableCrossLinkChips
                links={lesson.relatedLessons}
                writtenIds={writtenIds}
                onNavigateLink={onNavigateLink}
              />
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
          {lesson.summary}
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
                {lesson.primaryPath.purpose}
              </div>
              <div className="md:border-l md:border-[#2B9BFF]/25 md:pl-3 print-band-col-sep">
                <div className="text-[10.5px] hextech-mono uppercase tracking-[0.08em] font-semibold text-[#F0E6D2] print-ink mb-0.5">
                  Quando puoi usarla
                </div>
                {lesson.primaryPath.whenToApply}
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
                {lesson.alternativePath.whenNotToApply}
              </div>
              <div className="md:border-l md:border-[#E6A23C]/30 md:pl-3 print-band-col-sep-alt">
                <div className="text-[10.5px] hextech-mono uppercase tracking-[0.08em] font-semibold text-[#F0E6D2] print-ink mb-0.5">
                  Cosa fai invece
                </div>
                {lesson.alternativePath.whatInstead}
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
              {sec.intro}
            </p>
          )}

          {sec.paragraphs?.map((p, idx) => (
            <p key={idx} className="text-[13.5px] print-p leading-[1.58] text-[#D9D2C0] print-ink">
              {p}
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
              <strong className="text-[#F0E6D2] print-ink">{sec.callout.title}:</strong>{' '}
              {sec.callout.text}
            </div>
          )}

          {sec.subsections?.map((sub, sIdx) => (
            <div key={sIdx} className="pt-2 border-t border-[#C89B3C]/15 space-y-2 print-stack-xs">
              <h3 className="text-[13px] hextech-mono uppercase tracking-[0.08em] text-[#5CC0FF] print-blue font-semibold">
                {sub.heading}
              </h3>
              {sub.paragraphs?.map((p, pIdx) => (
                <p key={pIdx} className="text-[13.5px] print-p leading-[1.58] text-[#D9D2C0] print-ink">
                  {p}
                </p>
              ))}
              {sub.table && <DataTableView table={sub.table} />}
              {sub.numbered && <LeadListView items={sub.numbered} ordered />}
              {sub.bullets && <LeadListView items={sub.bullets} />}
              {sub.callout && (
                <div className="border-l-2 border-[#C89B3C] bg-[#0A2533]/75 print-callout-light px-3 py-2 rounded-xs text-[12.5px] print-p-small text-[#D9D2C0] print-ink">
                  <strong className="text-[#F0E6D2] print-ink">{sub.callout.title}:</strong>{' '}
                  {sub.callout.text}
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
                <p className="text-[#D9D2C0] print-ink leading-[1.5]">{ex.text}</p>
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
                <p className="text-[#D9D2C0] print-ink leading-[1.5]">{ex.text}</p>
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
                  <strong className="text-[#F0E6D2] print-ink">{item.lead}:</strong> {item.text}
                </>
              ) : (
                item.text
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
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-[#D0C8B6]">{faq.answer}</p>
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
            {lesson.exercise.text}
          </p>
        </div>
        <div className="hextech-card hextech-surface rounded-xs p-4 print-card-pad-sm space-y-1.5">
          <h3 className="hextech-display text-sm print-h3 font-semibold text-[#C89B3C] print-gold tracking-[0.04em]">
            Obiettivi (riepilogo)
          </h3>
          <ul className="space-y-1 text-[13px] print-p-small text-[#D9D2C0] print-ink list-disc pl-4">
            {lesson.objectives.map((obj, idx) => (
              <li key={idx} className="leading-snug">
                {obj}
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
                {q}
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
  const writtenIds = useMemo(
    () => new Set(ALL_WRITTEN_LESSONS.map((l) => l.id)),
    []
  );

  const [selectedId, setSelectedId] = useState<string>(ALL_WRITTEN_LESSONS[0]?.id ?? 'A0.01');
  const [pendingTargetId, setPendingTargetId] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [expandedFaqs, setExpandedFaqs] = useState<Record<number, boolean>>({ 0: true });
  const [activeGlossary, setActiveGlossary] = useState<string | null>(null);
  const [activeModuleId, setActiveModuleId] = useState<string>(
    WRITTEN_LESSON_MODULES[0]?.moduleId ?? 'A0'
  );

  useEffect(() => {
    const syncFromHash = () => {
      const m = window.location.hash.match(/^#lezione-([A-E]\d+\.\d+|EXT-\d+)$/i);
      if (!m) return;
      const targetId = m[1].toUpperCase();
      const targetLesson = ALL_WRITTEN_LESSONS.find((l) => l.id.toUpperCase() === targetId);
      if (targetLesson) {
        setSelectedId(targetLesson.id);
        setActiveModuleId(targetLesson.moduleId);
        setPendingTargetId(null);
      } else {
        setPendingTargetId(targetId);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const currentIndex = ALL_WRITTEN_LESSONS.findIndex((l) => l.id === selectedId);
  const lesson: StructuredLesson | undefined =
    ALL_WRITTEN_LESSONS[currentIndex] ?? ALL_WRITTEN_LESSONS[0];
  const prevLesson = currentIndex > 0 ? ALL_WRITTEN_LESSONS[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < ALL_WRITTEN_LESSONS.length - 1
      ? ALL_WRITTEN_LESSONS[currentIndex + 1]
      : null;

  const handleSelectLesson = (id: string) => {
    const found = ALL_WRITTEN_LESSONS.find((l) => l.id === id);
    if (found) {
      setSelectedId(found.id);
      setActiveModuleId(found.moduleId);
      setPendingTargetId(null);
      setExpandedFaqs({ 0: true });
      setActiveGlossary(null);
      window.history.replaceState(null, '', `#lezione-${found.id}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setPendingTargetId(id);
    }
  };

  const pendingMatrixRow = useMemo(
    () =>
      pendingTargetId
        ? project.lessonMatrix.find(
            (r) => r.Lesson_ID.toUpperCase() === pendingTargetId.toUpperCase()
          ) ?? null
        : null,
    [pendingTargetId, project.lessonMatrix]
  );

  // Clean empty state after editorial reset (0 / 394 canonical + 15 EXT = 409)
  if (!lesson) {
    const nextPlanned = project.lessonMatrix.find((r) => r.Lesson_ID === 'A0.01');
    return (
      <div className="space-y-5">
        <section className="hextech-card hextech-corners hextech-surface rounded-xs overflow-hidden">
          <div className="h-0.5 bg-gradient-to-r from-transparent via-[#C8AA6E] to-transparent" />
          <div className="p-5 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BrandCrest size={24} />
                <span className="hextech-mono text-[11px] uppercase tracking-[0.14em] text-[#C89B3C] font-semibold">
                  Fase 3 · Workspace pronto al riavvio editoriale da 0
                </span>
              </div>
              <span className="hextech-mono text-[11px] px-2.5 py-0.5 rounded-xs border border-[#C89B3C]/50 bg-[#0A323C]/80 text-[#F0E6D2] tabular-nums">
                {summary.totalWritten} / {summary.totalCanonicalPlanned} Kit · {summary.totalPlanned} con EXT
              </span>
            </div>

            <h1 className="hextech-display text-2xl sm:text-3xl font-bold text-[#F0E6D2] leading-tight">
              Pronti a scrivere le lezioni integrali da zero (A0.01)
            </h1>

            <p className="text-sm leading-relaxed text-[#D9D2C0] max-w-3xl">
              Le precedenti 35 bozze sintetiche (<code className="hextech-mono text-xs text-[#C89B3C]">A0</code>,{' '}
              <code className="hextech-mono text-xs text-[#C89B3C]">A1</code>,{' '}
              <code className="hextech-mono text-xs text-[#C89B3C]">A2</code>) sono state rimosse su mandato esplicito
              perché compresse in schede brevi. I protocolli operativi (§10–§14 di{' '}
              <code className="hextech-mono text-xs text-[#C89B3C]">CORREZIONE KIT ORIGINALE.md</code>),
              il database verificato e il registro unico{' '}
              <code className="hextech-mono text-xs text-[#C89B3C]">LESSONS_DELTA_MAP.md</code>{' '}
              sono ora riallineati: si procede{' '}
              <strong className="text-[#F0E6D2]">1 lezione per volta</strong> (o massimo 3 se leggere),
              a profondità completa da 22 sezioni Parte V, senza limiti artificiali di pagine e con
              collegamenti cliccabili verso prerequisiti e lezioni correlate.
            </p>

            {nextPlanned && (
              <div className="hextech-band-primary rounded-xs p-4 space-y-1.5">
                <div className="text-[10.5px] hextech-mono uppercase tracking-[0.1em] text-[#5CC0FF] font-semibold">
                  Prossima in scaletta · {nextPlanned.Lesson_ID}
                </div>
                <div className="text-base font-semibold text-[#F0E6D2]">
                  {nextPlanned.Lesson_Title}
                </div>
                <div className="text-xs text-[#B8C4D4]">
                  Modulo: {nextPlanned.Module} · Livello: {nextPlanned.Level} · Copertura fonti:{' '}
                  {nextPlanned.Coverage_Status}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {onOpenDeltaMap && (
                <button
                  type="button"
                  onClick={onOpenDeltaMap}
                  className="hextech-btn-primary px-4 py-2 text-xs"
                >
                  <FileText className="w-4 h-4" />
                  Apri LESSONS_DELTA_MAP.md
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
              {onOpenMatrix && (
                <button
                  type="button"
                  onClick={onOpenMatrix}
                  className="hextech-btn-secondary px-3.5 py-2 text-xs"
                >
                  <Grid3x3 className="w-4 h-4 text-[#C8AA6E]" />
                  Matrice 26 moduli (409 unità)
                </button>
              )}
              {onOpenPilot && (
                <button
                  type="button"
                  onClick={onOpenPilot}
                  className="hextech-btn-teal px-3.5 py-2 text-xs"
                >
                  <BookOpen className="w-4 h-4" />
                  Vedi prototipo tecnico PILOT-A6
                </button>
              )}
            </div>
          </div>
        </section>
      </div>
    );
  }

  const toggleFaq = (idx: number) =>
    setExpandedFaqs((prev) => ({ ...prev, [idx]: !prev[idx] }));

  const meta: LessonPrintMeta = useMemo(
    () => ({
      id: lesson.id,
      shortTitle: lesson.shortTitle,
      level: lesson.levelBadge,
      shortPatch: lesson.shortPatch,
      updatedAt: lesson.updatedAt,
      canonicalPath: lesson.canonicalPath,
    }),
    [lesson]
  );

  const blocks = useMemo(
    () =>
      buildLessonBlocks(
        lesson,
        expandedFaqs,
        toggleFaq,
        activeGlossary,
        setActiveGlossary,
        writtenIds,
        handleSelectLesson
      ),
    [lesson, expandedFaqs, activeGlossary, writtenIds]
  );

  const activeModule =
    WRITTEN_LESSON_MODULES.find((m) => m.moduleId === activeModuleId) ??
    WRITTEN_LESSON_MODULES[0];

  const handleSelectModule = (modId: string) => {
    setActiveModuleId(modId);
    setQuery('');
    const mod = WRITTEN_LESSON_MODULES.find((m) => m.moduleId === modId);
    if (mod && mod.lessons.length > 0 && !mod.lessons.some((l) => l.id === selectedId)) {
      handleSelectLesson(mod.lessons[0].id);
    }
  };

  const visibleLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool = q ? ALL_WRITTEN_LESSONS : activeModule?.lessons ?? ALL_WRITTEN_LESSONS;
    if (!q) return pool;
    return pool.filter(
      (l) =>
        l.id.toLowerCase().includes(q) ||
        l.title.toLowerCase().includes(q) ||
        l.shortTitle.toLowerCase().includes(q)
    );
  }, [query, activeModule]);

  return (
    <div className="space-y-4">
      <nav
        aria-label="Navigatore lezioni"
        className="no-print hextech-frame rounded-xs px-3.5 py-2.5 space-y-2.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="hextech-mono text-[10px] uppercase tracking-[0.12em] text-[#C89B3C] font-semibold">
              Navigatore
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {WRITTEN_LESSON_MODULES.map((mod) => {
                const active = mod.moduleId === activeModuleId && !query.trim();
                return (
                  <button
                    key={mod.moduleId}
                    type="button"
                    onClick={() => handleSelectModule(mod.moduleId)}
                    className={`px-2.5 py-1 text-[11px] hextech-mono rounded-xs border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#C89B3C] text-[#071224] border-[#C89B3C] font-semibold'
                        : 'bg-[#071528] text-[#D0C8B6] border-[#C89B3C]/30 hover:border-[#C89B3C]/70'
                    }`}
                  >
                    {mod.moduleId} · {mod.lessons.length}/{mod.totalPlanned}
                  </button>
                );
              })}
            </div>
            <span className="text-[11px] text-[#9BB0C9] hidden md:inline tabular-nums">
              {summary.totalWritten}/{summary.totalPlanned} scritte ({summary.totalCanonicalPlanned} Kit +{' '}
              {summary.totalExtensionsPlanned} EXT)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#C89B3C]/70 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cerca ID o titolo..."
                className="w-40 sm:w-48 pl-8 pr-2.5 py-1 text-xs bg-[#050C18] border border-[#C89B3C]/30 rounded-xs text-[#F0E6D2] placeholder:text-[#7E93AD] focus:outline-none focus:border-[#C89B3C]"
              />
            </div>
            {onOpenDeltaMap && (
              <button
                type="button"
                onClick={onOpenDeltaMap}
                className="hidden sm:inline-flex items-center px-2.5 py-1 text-[11px] font-medium border border-[#C89B3C]/35 text-[#F0E6D2] hover:bg-[#0A323C] rounded-xs whitespace-nowrap cursor-pointer"
              >
                Mappa Delta
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#C89B3C]/20">
          {visibleLessons.map((item) => {
            const active = item.id === lesson.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectLesson(item.id)}
                title={`${item.id} — ${item.title}`}
                className={`px-2.5 py-1 rounded-xs text-[11px] border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#0A323C] text-[#F0E6D2] border-[#C89B3C] font-semibold'
                    : 'bg-[#050C18]/75 text-[#B8C4D4] border-[#C89B3C]/20 hover:border-[#C89B3C]/55 hover:text-[#F0E6D2]'
                }`}
              >
                <span className="hextech-mono text-[#C89B3C] mr-1">{item.id}</span>
                <span>{item.shortTitle}</span>
              </button>
            );
          })}
          {visibleLessons.length === 0 && (
            <span className="text-xs text-[#9BB0C9] py-1">
              Nessuna lezione corrisponde alla ricerca.
            </span>
          )}
        </div>
      </nav>

      {pendingMatrixRow && (
        <div
          role="status"
          className="no-print hextech-frame rounded-xs px-4 py-3 flex items-start justify-between gap-3"
        >
          <div className="space-y-0.5 text-xs">
            <div className="hextech-mono text-[#C89B3C] font-semibold">
              {pendingMatrixRow.Lesson_ID} · In scaletta Fase 3 (non ancora redatta)
            </div>
            <div className="text-[#F0E6D2] font-medium">{pendingMatrixRow.Lesson_Title}</div>
            <div className="text-[#9BB0C9]">
              {pendingMatrixRow.Module} · Livello: {pendingMatrixRow.Level}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPendingTargetId(null)}
            aria-label="Chiudi avviso lezione in scaletta"
            className="p-1 text-[#9BB0C9] hover:text-[#F0E6D2] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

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
                    Impaginazione A4 naturale: <strong className="text-[#F0E6D2]">{pageCount}/{pageCount} pagine</strong>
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
          {prevLesson ? (
            <button
              type="button"
              onClick={() => handleSelectLesson(prevLesson.id)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#F0E6D2] border border-[#C89B3C]/35 hover:bg-[#0A323C] rounded-xs cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 text-[#C89B3C]" />
              {prevLesson.id} · {prevLesson.shortTitle}
            </button>
          ) : (
            <span />
          )}
          {nextLesson ? (
            <button
              type="button"
              onClick={() => handleSelectLesson(nextLesson.id)}
              className="hextech-btn-primary px-3.5 py-2 text-xs"
            >
              {nextLesson.id} · {nextLesson.shortTitle}
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            activeModule && (
              <span className="text-xs hextech-mono uppercase tracking-[0.08em] text-[#C89B3C]">
                Fine {activeModule.moduleId} ({activeModule.lessons.length}/{activeModule.totalPlanned})
              </span>
            )
          )}
        </div>
      </div>
    </div>
  );
}
