import PageHeader from "@/components/PageHeader";
import { getAllBlogs } from "@/utils/readBlogs";
import SectionList from "@/components/SectionList";

export default async function BlogsPage() {
  const blogs = await getAllBlogs();

  // Newest first
  const sortedBlogs = [...blogs].reverse();

  const items = sortedBlogs.map((blog, idx) => ({
    title: blog.title,
    href: `/posts/${blog.year}/${blog.slug}`,
    date: blog.date,
    year: blog.year,
    isNew: idx === 0,
  }));

  return (
    <main className="max-w-xl mx-auto py-10 px-4 text-sm">
      <PageHeader title="All Blogs" />
      <SectionList heading="Writing" items={items} />
    </main>
  );
}
