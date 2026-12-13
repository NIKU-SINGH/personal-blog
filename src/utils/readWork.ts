import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";

// One Markdown file per job; the file name is the page URL
const WORK_DIR = path.join(process.cwd(), "src/content/work");

export async function getAllWork() {
  const files = (await fs.readdir(WORK_DIR)).filter((f) => f.endsWith(".md"));
  const jobs = await Promise.all(
    files.map(async (file) => {
      const { data, content } = matter(
        await fs.readFile(path.join(WORK_DIR, file), "utf8")
      );
      return {
        slug: file.replace(/\.md$/, ""),
        company: String(data.company),
        role: String(data.role),
        period: String(data.period),
        order: Number(data.order),
        content,
      };
    })
  );
  return jobs.sort((a, b) => a.order - b.order);
}

export async function getWorkItems() {
  return (await getAllWork()).map((job) => ({
    title: job.company,
    description: job.role,
    href: `/work-experience/${job.slug}`,
    meta: job.period,
  }));
}
