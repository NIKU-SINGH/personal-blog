"use client";

import { useEffect, useState } from "react";
import { Heading } from "@/utils/extractHeadings";

interface TableOfContentsProps {
  headings: Heading[];
}

export default function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -35% 0px" }
    );

    headings.forEach((heading) => {
      const element = document.getElementById(heading.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [headings]);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (headings.length === 0) return null;

  // Indent relative to the shallowest heading, so top-level items sit flush.
  const minLevel = Math.min(...headings.map((h) => h.level));

  return (
    <nav className="hidden min-[1100px]:block w-56">
      <div className="text-sm font-medium mb-4 px-2">Index</div>
      <ul className="space-y-0.5">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;
          return (
            <li key={heading.id}>
              <button
                onClick={() => scrollToHeading(heading.id)}
                aria-current={isActive ? "location" : undefined}
                className={`cursor-pointer flex items-start gap-1.5 w-full text-left text-sm leading-snug rounded-lg px-2 py-1 transition-colors duration-150 ${
                  isActive
                    ? "bg-gray-100 text-gray-900"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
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
                <span
                  style={{
                    paddingLeft: `${(heading.level - minLevel) * 12}px`,
                  }}
                >
                  {heading.text}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
