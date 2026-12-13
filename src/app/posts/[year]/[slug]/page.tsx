import PageHeader from "@/components/PageHeader";
import { notFound } from "next/navigation";
import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";
import React from "react";
import MarkdownWithIds from "@/components/MarkdownWithIds";
import TableOfContents from "@/components/TableOfContents";
import { getReaderCount } from "@/utils/readerCount";
import { extractHeadings } from "@/utils/extractHeadings";

// Rebuild hourly so the reader count stays fresh while pages stay static.
export const revalidate = 3600;

interface BlogPageProps {
  params: Promise<{ year: string; slug: string }>;
}

export async function generateStaticParams() {
  const postsRoot = path.join(process.cwd(), "src/app/posts");
  const params: { year: string; slug: string }[] = [];

  const entries = await fs.readdir(postsRoot, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const year = entry.name;
    const files = await fs.readdir(path.join(postsRoot, year));
    for (const file of files) {
      if (file.endsWith(".md")) {
        params.push({ year, slug: file.replace(/\.md$/, "") });
      }
    }
  }

  return params;
}

export default async function BlogPage({
  params,
}: BlogPageProps): Promise<React.JSX.Element> {
  const { year, slug } = await params;
  const filePath = path.join(
    process.cwd(),
    "src/app/posts",
    year,
    `${slug}.md`
  );
  let content = "";
  let data: Record<string, unknown> = {};
  try {
    const file = await fs.readFile(filePath, "utf8");
    const parsed = matter(file);
    content = parsed.content;
    data = parsed.data;
  } catch {
    return notFound();
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const headings = extractHeadings(content);
  const readers = await getReaderCount(`/posts/${year}/${slug}`);

  return (
    <main className="min-h-screen">
      <div className="pt-10">
        <div className="max-w-xl mx-auto px-4">
          <PageHeader
            title={data.title as string}
            meta={
              <span className="flex flex-col items-end">
                <span>{formatDate(data.date as string)}</span>
                {readers !== null && readers > 0 && (
                  <span className="text-xs text-gray-400/80">
                    {readers.toLocaleString("en-US")}{" "}
                    {readers === 1 ? "reader" : "readers"}
                  </span>
                )}
              </span>
            }
          />
        </div>
      </div>

      <div className="relative">
        <div className="max-w-xl mx-auto px-4 pb-24">
          <article className="prose prose-lg text-sm">
            <MarkdownWithIds>{content as string}</MarkdownWithIds>
          </article>
        </div>
        <TableOfContents headings={headings} />
      </div>
    </main>
  );
}
