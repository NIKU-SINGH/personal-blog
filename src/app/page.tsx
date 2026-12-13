import Link from "next/link";
import SectionList from "../components/SectionList";
import { getAllBlogs } from "../utils/readBlogs";
import Image from "next/image";
import Clock from "../components/Clock";
import { getWorkItems } from "../utils/readWork";

const homeData = {
  name: "Niku Singh",
  updated: "July 22, 2025",
  intro: [
    "I'm a software engineer based in India with a strong focus on data-intensive systems, scalable web apps, and real-time interfaces with a strong product sense as well.",
    "Outside of work, I enjoy contributing to open source and building my own developer tools, mostly where AI meets dev tools. I also love movies, travel, and books.",
  ],
  socials: [
    { title: "X", description: "@Niku_Singh_", href: "https://x.com/Niku_Singh_" },
    { title: "GitHub", description: "NIKU-SINGH", href: "https://github.com/NIKU-SINGH" },
    { title: "GitLab", description: "NIKU-SINGH", href: "https://gitlab.com/NIKU-SINGH" },
    { title: "LinkedIn", description: "niku-singh", href: "https://www.linkedin.com/in/niku-singh/" },
    { title: "Letterboxd", description: "nikusingh", href: "https://letterboxd.com/nikusingh/" },
    { title: "Email", description: "nikusingh319@gmail.com", href: "mailto:nikusingh319@gmail.com" },
  ].map((social) => ({ ...social, external: true })),
  recentBlog: {
    title: "Writing",
    items: [
      {
        title: "Making Sense of React Server Components",
        href: "#",
        description: "July 2025",
      },
      {
        title: "Designing Configurable Tables in React + Antd",
        href: "#",
        description: "June 2025",
      },
      {
        title: "The Architecture of IngestFlow",
        href: "#",
        description: "May 2025",
      },
      {
        title: "My Journey with GitLab OSS Contributions",
        href: "#",
        description: "April 2025",
      },
      {
        title: "Server Side Generation with TanStack Query",
        href: "#",
        description: "March 2025",
      },
    ],
    archiveHref: "#",
    archiveLabel: "Read more →",
  },
  recentProjects: {
    title: "Projects",
    items: [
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
        date: "March 24, 2026",
        year: "2026",
        external: true,
        isNew: true,
      },
      {
        title: "Recollect AI",
        description: "capture and rediscover information",
        href: "https://recollect-ai.vercel.app",
        date: "July 2025",
        year: "2025",
        external: true,
      },
      {
        title: "IngestFlow",
        description: "scalable log ingestion and querying",
        href: "https://github.com/NIKU-SINGH/IngestFlow",
        date: "June 2025",
        year: "2025",
        external: true,
      },
    ],
    archiveHref: "/projects",
    archiveLabel: "View more →",
  },
};

import HandDrawnCircle from "../components/HandDrawnCircle";

export default async function Home() {
  // Fetch all blogs and sort by date descending
  const blogs = await getAllBlogs();
  const work = await getWorkItems();
  // Pick the 5 most recent blogs
  const recentBlogs = blogs.slice(-5).reverse();

  return (
    <div className="flex flex-col py-10 px-4 bg-white text-sm max-w-xl mx-auto">
      <div className="max-w-xl w-full">
        {/* Profile Section Added/Modified */}
        <div
          className="stagger-in flex flex-col items-center gap-6 mb-12"
          style={{ animationDelay: "0ms" }}
        >
          {/* Rectangular Image with Fade and Larger Size */}
          <div className="relative w-64 h-64 overflow-hidden">
            <Image
              src="/images/Portfolio.png"
              alt="Niku Singh"
              fill
              sizes="320px"
              quality={95}
              className="object-cover scale-125 object-top"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent z-10" />
          </div>

          <div className="text-center space-y-2">
            <h1 className="text-5xl font-bold tracking-tight text-gray-900">
              {homeData.name}
            </h1>
            <div className="flex items-center justify-center gap-3 text-xs font-mono text-gray-400">
              <span>/ni:ku: sɪŋ/ • noun</span>
              <span>•</span>
              <Clock />
              <span>•</span>
              <span>South Goa, Goa</span>
              {/* <span>LOFI <span className="text-[10px]">🎵</span></span> */}
            </div>
          </div>
        </div>
        <div className="stagger-in text-gray-500" style={{ animationDelay: "200ms" }}>
          {homeData.intro.map((paragraph) => (
            <p className="mb-4" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
        <div className="stagger-in text-gray-500" style={{ animationDelay: "400ms" }}>
          <p className="mt-6">
            Read more about me:{" "}
            <Link
              href="/about"
              className="text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-black hover:text-black"
            >
              About
            </Link>
            ,{" "}
            <Link
              href="/projects"
              className="text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-black hover:text-black"
            >
              Projects
            </Link>
            ,{" "}
            <Link
              href="/work-experience"
              className="text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-black hover:text-black"
            >
              Work Experience
            </Link>
            ,{" "}
            <Link
              href="/bookshelf"
              className="text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-black hover:text-black"
            >
              Book Shelf
            </Link>
            ,{" "}
            <Link
              href="/papershelf"
              className="text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-black hover:text-black"
            >
              Paper Shelf
            </Link>
          </p>
          <p className="mt-8 text-gray-500">
            For updates on what I&apos;m doing{" "}
            <HandDrawnCircle color="#ec4899">
              <Link
                href="/now"
                className="text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-black hover:text-black transition-colors"
              >
                now
              </Link>
            </HandDrawnCircle>{" "}
            and I post{" "}
            <HandDrawnCircle color="#ec4899">
              <Link
                href="/week-notes"
                className="text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-black hover:text-black transition-colors"
              >
                weekly notes
              </Link>
            </HandDrawnCircle>{" "}
            about my journey.
          </p>
        </div>
      </div>

      {/* Work Section */}
      <div className="stagger-in mt-10" style={{ animationDelay: "600ms" }}>
        <SectionList heading="Work" items={work} />
      </div>

      {/* Blog Section */}
      <div className="stagger-in mt-8" style={{ animationDelay: "800ms" }}>
        <SectionList
          heading={homeData.recentBlog.title}
          items={recentBlogs.map((blog, idx) => ({
            title: blog.title,
            href: `/posts/${blog.year}/${blog.slug}`,
            date: blog.date,
            year: blog.year,
            isNew: idx === 0,
          }))}
          archiveHref="/blogs"
          archiveLabel={homeData.recentBlog.archiveLabel}
        />
      </div>

      {/* Projects Section */}
      <div className="stagger-in mt-8" style={{ animationDelay: "1000ms" }}>
        <SectionList
          heading={homeData.recentProjects.title}
          items={homeData.recentProjects.items}
          archiveHref={homeData.recentProjects.archiveHref}
          archiveLabel={homeData.recentProjects.archiveLabel}
        />
      </div>

      {/* Socials Section */}
      <div className="stagger-in mt-8" style={{ animationDelay: "1200ms" }}>
        <SectionList heading="Elsewhere" items={homeData.socials} />
      </div>
    </div>
  );
}
