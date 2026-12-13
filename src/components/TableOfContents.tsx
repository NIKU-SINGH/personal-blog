"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Heading } from "@/utils/extractHeadings";

interface TableOfContentsProps {
  headings: Heading[];
}

// A heading becomes "current" once its top passes this fraction of the viewport.
const ACTIVE_LINE = 0.3;
const RING_SIZE = 16;
const RING_STROKE = 2;
const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const glass =
  "bg-white/55 backdrop-blur-xl backdrop-saturate-150 border border-white/70 shadow-[0_8px_32px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.6)] ring-1 ring-black/5";

export default function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  // Reached the end of the page: show a tick, then tuck the pill away.
  const [atEnd, setAtEnd] = useState(false);
  const [hidden, setHidden] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Track reading progress and the current section on scroll.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 1);
      setAtEnd(scrollable > 0 && window.scrollY >= scrollable - 2);

      const line = window.innerHeight * ACTIVE_LINE;
      let current = "";
      for (const heading of headings) {
        const el = document.getElementById(heading.id);
        if (el && el.getBoundingClientRect().top <= line) current = heading.id;
      }
      // At the very bottom, the last section may never reach the line.
      if (scrollable > 0 && window.scrollY >= scrollable - 2 && headings.length) {
        current = headings[headings.length - 1].id;
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [headings]);

  // At the end, let the tick register before hiding; scrolling back up brings it back at once.
  useEffect(() => {
    if (!atEnd) {
      setHidden(false);
      return;
    }
    const t = setTimeout(() => {
      setHidden(true);
      setOpen(false);
    }, 900);
    return () => clearTimeout(t);
  }, [atEnd]);

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Keep the current item visible when the menu opens.
  useEffect(() => {
    if (!open || !listRef.current) return;
    const active = listRef.current.querySelector<HTMLElement>('[aria-current="location"]');
    active?.scrollIntoView({ block: "nearest" });
  }, [open]);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  // Hover opens only on devices that can actually hover (not touch).
  const canHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const onEnter = () => {
    if (!canHover()) return;
    cancelClose();
    setOpen(true);
  };

  const onLeave = () => {
    if (!canHover()) return;
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 200);
  };

  useEffect(() => cancelClose, [cancelClose]);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", `#${id}`);
    }
    setOpen(false);
  };

  if (headings.length === 0) return null;

  // Indent relative to the shallowest heading, so top-level items sit flush.
  const minLevel = Math.min(...headings.map((h) => h.level));
  const activeHeading = headings.find((h) => h.id === activeId);
  const label = activeHeading?.text ?? "Index";
  // While browsing the menu, the pill previews the hovered section.
  const shownLabel =
    (open && hoveredId && headings.find((h) => h.id === hoveredId)?.text) || label;

  return (
    <div
      ref={rootRef}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      aria-hidden={hidden || undefined}
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center transition-[opacity,translate] duration-300 ease-out ${
        hidden ? "opacity-0 translate-y-4 pointer-events-none" : "opacity-100 translate-y-0"
      }`}
    >
      {/* Menu */}
      <div
        className={`absolute bottom-full mb-2 w-72 max-w-[calc(100vw-2rem)] origin-bottom rounded-2xl p-1.5 ${glass} transition-[opacity,transform] duration-200 ease-out ${
          open
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-1 scale-[0.97] pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <ul
          ref={listRef}
          id="toc-menu"
          onMouseLeave={() => setHoveredId(null)}
          className="toc-list max-h-[70vh] overflow-y-auto overscroll-contain space-y-0.5"
        >
          {headings.map((heading) => {
            const isActive = activeId === heading.id;
            return (
              <li key={heading.id}>
                <button
                  type="button"
                  tabIndex={open ? 0 : -1}
                  onClick={() => scrollToHeading(heading.id)}
                  onMouseEnter={() => setHoveredId(heading.id)}
                  onFocus={() => setHoveredId(heading.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`cursor-pointer flex items-start gap-1.5 w-full text-left text-sm leading-snug rounded-lg px-2 py-1.5 transition-colors duration-150 ${
                    isActive
                      ? "bg-black/5 text-gray-900"
                      : "text-gray-600 hover:text-gray-900 hover:bg-black/[0.04]"
                  }`}
                >
                  {/* Fixed-width slot so text doesn't shift when the check moves */}
                  <span className="w-3.5 h-[1.375em] shrink-0 flex items-center">
                    {isActive && (
                      <svg
                        className="w-3.5 h-3.5"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.75}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 8.5l3.25 3.25L13 4.75" />
                      </svg>
                    )}
                  </span>
                  <span style={{ paddingLeft: `${(heading.level - minLevel) * 12}px` }}>
                    {heading.text}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Pill */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="toc-menu"
        aria-label={`Table of contents, ${Math.round(progress * 100)}% read. Current section: ${label}`}
        className={`cursor-pointer flex items-center gap-2 rounded-full pl-3 pr-4 py-2 text-sm text-gray-800 w-72 max-w-[calc(100vw-2rem)] ${glass} transition-transform duration-150 active:scale-[0.97]`}
      >
        <span className="relative shrink-0 flex" style={{ width: RING_SIZE, height: RING_SIZE }}>
        <svg
          width={RING_SIZE}
          height={RING_SIZE}
          viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
          className="shrink-0 -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx={RING_SIZE / 2}
            cy={RING_SIZE / 2}
            r={RING_RADIUS}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.15}
            strokeWidth={RING_STROKE}
          />
          <circle
            cx={RING_SIZE / 2}
            cy={RING_SIZE / 2}
            r={RING_RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth={RING_STROKE}
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={RING_CIRCUMFERENCE * (1 - progress)}
            className="transition-[stroke-dashoffset] duration-150 ease-out"
          />
        </svg>
        {atEnd && (
          <svg
            width={RING_SIZE}
            height={RING_SIZE}
            viewBox="0 0 16 16"
            className="absolute inset-0"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle className="toc-tick-fill" cx="8" cy="8" r="8" fill="#111" />
            <path
              className="toc-tick"
              pathLength={1}
              stroke="#fff"
              strokeWidth={1.75}
              d="M4.75 8.25l2.1 2.1 4.15-4.6"
            />
          </svg>
        )}
        </span>
        {/* Keyed so each label change replays a short cross-fade */}
        <span className="relative flex-1 min-w-0 text-left overflow-hidden">
          <span key={shownLabel} className="toc-label block truncate">
            {shownLabel}
          </span>
        </span>
      </button>
    </div>
  );
}
