import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  tokenizeWithGlossary,
  type BilingualGlossaryEntry,
} from '../data/bilingualGlossary';

interface ActivePopover {
  entry: BilingualGlossaryEntry;
  anchorRect: DOMRect;
  matchedText: string;
}

interface GlossaryContextValue {
  openPopover: (entry: BilingualGlossaryEntry, el: HTMLElement, matchedText: string, mode: 'hover' | 'click') => void;
  closePopover: (delay?: number) => void;
  cancelClose: () => void;
  activeId: string | null;
}

const GlossaryContext = createContext<GlossaryContextValue | null>(null);

export function GlossaryPopoverProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<ActivePopover | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closePopover = useCallback(
    (delay = 0) => {
      clearCloseTimer();
      if (delay > 0) {
        closeTimerRef.current = window.setTimeout(() => {
          setActive(null);
          closeTimerRef.current = null;
        }, delay);
      } else {
        setActive(null);
      }
    },
    [clearCloseTimer]
  );

  const openPopover = useCallback(
    (entry: BilingualGlossaryEntry, el: HTMLElement, matchedText: string, mode: 'hover' | 'click') => {
      clearCloseTimer();
      const rect = el.getBoundingClientRect();
      setActive((prev) => {
        if (
          mode === 'click' &&
          prev &&
          prev.entry.id === entry.id &&
          Math.abs(prev.anchorRect.top - rect.top) < 4 &&
          Math.abs(prev.anchorRect.left - rect.left) < 4
        ) {
          return null;
        }
        return { entry, anchorRect: rect, matchedText };
      });
    },
    [clearCloseTimer]
  );

  useEffect(() => {
    if (!active) return;

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (popoverRef.current?.contains(target)) return;
      if (target.closest('[data-glossary-term="true"]')) return;
      setActive(null);
    };

    const handleScroll = () => setActive(null);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('scroll', handleScroll, { capture: true, passive: true });
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('scroll', handleScroll, { capture: true });
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [active]);

  useEffect(() => () => clearCloseTimer(), [clearCloseTimer]);

  const ctxValue = useMemo<GlossaryContextValue>(
    () => ({
      openPopover,
      closePopover,
      cancelClose: clearCloseTimer,
      activeId: active?.entry.id ?? null,
    }),
    [openPopover, closePopover, clearCloseTimer, active?.entry.id]
  );

  const positionStyle = useMemo(() => {
    if (!active || typeof window === 'undefined') return undefined;
    const width = Math.min(280, window.innerWidth - 24);
    const estimatedHeight = 96;
    const centerLeft = active.anchorRect.left + active.anchorRect.width / 2 - width / 2;
    const left = Math.max(12, Math.min(centerLeft, window.innerWidth - width - 12));
    const spaceBelow = window.innerHeight - active.anchorRect.bottom;
    const placeAbove = spaceBelow < estimatedHeight + 16 && active.anchorRect.top > estimatedHeight + 16;
    const top = placeAbove
      ? Math.max(12, active.anchorRect.top - estimatedHeight - 8)
      : Math.min(window.innerHeight - estimatedHeight - 12, active.anchorRect.bottom + 8);
    return { left, top, width };
  }, [active]);

  return (
    <GlossaryContext.Provider value={ctxValue}>
      {children}
      {active && positionStyle && (
        <div
          ref={popoverRef}
          role="tooltip"
          data-testid="glossary-popover"
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') clearCloseTimer();
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') closePopover(120);
          }}
          style={{
            position: 'fixed',
            left: `${positionStyle.left}px`,
            top: `${positionStyle.top}px`,
            width: `${positionStyle.width}px`,
            zIndex: 70,
          }}
          className="no-print pointer-events-auto rounded-xs border border-[#C89B3C]/70 bg-[#051120]/98 shadow-xl shadow-black/60 px-3 py-2 text-left"
        >
          <div className="flex items-baseline justify-between gap-2 border-b border-[#C89B3C]/20 pb-1 mb-1">
            <span className="hextech-mono text-[10px] uppercase tracking-[0.08em] text-[#5CC0FF]">
              EN: {active.entry.en}
            </span>
            <span className="hextech-mono text-[9.5px] uppercase tracking-[0.08em] text-[#9BB0C9]">
              IT
            </span>
          </div>
          <div className="text-[13px] font-semibold text-[#F0E6D2] leading-snug">
            {active.entry.it}
          </div>
          <p className="mt-0.5 text-[11.5px] leading-snug text-[#B8C4D4]">
            {active.entry.note}
          </p>
        </div>
      )}
    </GlossaryContext.Provider>
  );
}

export function GlossaryText({ text }: { text: string }) {
  const ctx = useContext(GlossaryContext);
  const segments = useMemo(() => tokenizeWithGlossary(text), [text]);

  if (!ctx || segments.length === 0) {
    return <>{text}</>;
  }

  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.kind === 'text') return <span key={idx}>{seg.value}</span>;
        return (
          <span
            key={idx}
            role="button"
            tabIndex={0}
            data-glossary-term="true"
            title={`${seg.entry.it} — ${seg.entry.note}`}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') {
                ctx.openPopover(seg.entry, e.currentTarget, seg.value, 'hover');
              }
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') {
                ctx.closePopover(140);
              }
            }}
            onClick={(e) => {
              e.stopPropagation();
              ctx.openPopover(seg.entry, e.currentTarget, seg.value, 'click');
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                ctx.openPopover(seg.entry, e.currentTarget, seg.value, 'click');
              }
            }}
            className="print-glossary-term border-b border-dotted border-[#C89B3C]/65 cursor-help hover:text-[#F0E6D2] hover:border-[#0AC8B9] focus-visible:outline-none focus-visible:border-[#0AC8B9] transition-colors"
          >
            {seg.value}
          </span>
        );
      })}
    </>
  );
}
