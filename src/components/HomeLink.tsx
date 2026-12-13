"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// Your name, in the left margin beside the page title. On wide screens it stays
// pinned there: once the page scrolls it becomes a back arrow, and hovering (or
// focusing) the arrow shows the name again. On narrow screens there is no margin,
// so it sits above the title and scrolls away with the page.
export default function HomeLink() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    // Mirrors the page column so the name lines up with the header
    <div className="absolute min-[860px]:fixed inset-x-0 top-10 z-20 px-4 pointer-events-none text-sm leading-5">
      <div className="max-w-xl mx-auto px-4">
        <Link
          href="/"
          aria-label="Niku Singh, back to home"
          className="group pointer-events-auto inline-grid outline-offset-4 min-[860px]:-ml-36"
        >
          {/* Name and back arrow share one spot. Hovering the name slides it out to
              the left and the arrow in from the right. Once a wide screen scrolls,
              the arrow shows by default and hovering brings the name back. */}
          <span
            className={`[grid-area:1/1] whitespace-nowrap text-gray-700 transition duration-200 ease-out ${
              scrolled
                ? "group-hover:opacity-0 group-hover:-translate-x-2 min-[860px]:opacity-0 min-[860px]:-translate-x-2 min-[860px]:group-hover:opacity-100 min-[860px]:group-hover:translate-x-0"
                : "group-hover:opacity-0 group-hover:-translate-x-2"
            }`}
          >
            Niku Singh
          </span>
          <svg
            className={`[grid-area:1/1] self-center w-4 h-4 text-gray-700 pointer-events-none transition duration-200 ease-out opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 ${
              scrolled
                ? "min-[860px]:opacity-100 min-[860px]:translate-x-0 min-[860px]:group-hover:opacity-0 min-[860px]:group-hover:translate-x-2"
                : ""
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
