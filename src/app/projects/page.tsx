import PageHeader from "@/components/PageHeader";
import SectionList from "@/components/SectionList";

const projects = [
  {
    title: "TabIt",
    description: "inline code completion for VS Code",
    href: "https://github.com/NIKU-SINGH/TabIt",
    date: "November 9, 2026",
    year: "2026",
    external: true,
  },
  {
    title: "Code Compass",
    description: "a code graph for coding agents",
    href: "https://github.com/NIKU-SINGH/code-compass",
    external: true,
    date: "March 24, 2026",
    year: "2026",
  },
  {
    title: "Recollect AI",
    description: "capture and rediscover information",
    href: "https://recollect-ai.vercel.app",
    external: true,
    date: "July 2025",
    year: "2025",
  },
  {
    title: "IngestFlow",
    description: "scalable log ingestion and querying",
    href: "https://github.com/NIKU-SINGH/IngestFlow",
    external: true,
    date: "June 2025",
    year: "2025",
  },
];

export default function Projects() {
  // "New" marks what I'm building right now
  const items = projects.map((project) => ({
    ...project,
    isNew: project.title === "Code Compass",
  }));

  return (
    <main className="max-w-xl mx-auto py-10 px-4 text-sm">
      <PageHeader title="All Projects" />
      <SectionList heading="Projects" items={items} />
    </main>
  );
}
