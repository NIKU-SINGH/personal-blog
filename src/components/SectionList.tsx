import Link from "next/link";
import HandDrawnCircle from "./HandDrawnCircle";

export interface SectionListItem {
  title: string;
  description?: string;
  href: string;
  date?: string;
  meta?: string; // right-hand text, used instead of the date
  external?: boolean;
  isNew?: boolean;
}

interface SectionListProps {
  heading: string;
  items: SectionListItem[]; // expected pre-sorted newest first
  archiveHref?: string;
  archiveLabel?: string;
}

function formatMonthYear(dateStr?: string) {
  const date = new Date(dateStr ?? "");
  if (isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export default function SectionList({
  heading,
  items,
  archiveHref,
  archiveLabel,
}: SectionListProps) {
  return (
    // Label on the left, rows on the right; the label sits on top on phones.
    // On wide screens the label hangs in the margin so rows get the full column.
    <section className="flex flex-col sm:flex-row gap-1 sm:gap-4 lg:-ml-24">
      <h2 className="w-20 shrink-0 py-[3px] text-gray-400 text-sm">{heading}</h2>
      <div className="flex-1 min-w-0">
        {items.map((item) => {
          // The name is black; a description, or anything after a colon, is grey
          const colon = item.title.indexOf(":");
          const split = !item.description && colon !== -1;
          const name = split ? item.title.slice(0, colon) : item.title;
          const rest = split ? item.title.slice(colon + 1).trim() : item.description;
          const title = (
            <>
              {name}
              {rest && (
                <span className="text-gray-400 group-hover:text-gray-900 transition-colors">
                  {split ? ":" : ","}{" "}
                  {/* inline-block: if it does not fit, all of it moves to the next line */}
                  <span className="inline-block">{rest}</span>
                </span>
              )}
            </>
          );
          const linkClass = "group text-gray-900 hover:text-black transition-colors";

          return (
            <div key={item.href} className="flex items-baseline gap-4 py-[3px]">
              <span className="flex-1 min-w-0">
                {item.external ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {title}
                  </a>
                ) : (
                  <Link href={item.href} className={linkClass}>
                    {title}
                  </Link>
                )}
                {item.isNew && (
                  <span className="ml-2 text-pink-500 text-xs">
                    <HandDrawnCircle color="#ec4899">New</HandDrawnCircle>
                  </span>
                )}
              </span>
              {(item.meta || item.date) && (
                <span className="shrink-0 text-gray-400 text-sm tabular-nums">
                  {item.meta ?? formatMonthYear(item.date)}
                </span>
              )}
            </div>
          );
        })}
        {archiveHref && archiveLabel && (
          <Link
            href={archiveHref}
            className="mt-1 ml-auto block w-fit text-sm text-gray-400 underline underline-offset-4 decoration-gray-300 hover:text-black hover:decoration-black transition-colors"
          >
            {archiveLabel}
          </Link>
        )}
      </div>
    </section>
  );
}
