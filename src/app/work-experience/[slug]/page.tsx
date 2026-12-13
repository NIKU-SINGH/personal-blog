import PageHeader from "@/components/PageHeader";
import { notFound } from "next/navigation";
import MarkdownWithIds from "@/components/MarkdownWithIds";
import { getAllWork } from "@/utils/readWork";

interface WorkPageProps {
  params: Promise<{ slug: string }>;
}

async function getJob(params: WorkPageProps["params"]) {
  const { slug } = await params;
  return (await getAllWork()).find((job) => job.slug === slug);
}

export async function generateStaticParams() {
  return (await getAllWork()).map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({ params }: WorkPageProps) {
  const job = await getJob(params);
  return { title: job ? `${job.company} - Niku Singh` : "Not Found" };
}

export default async function WorkDetail({ params }: WorkPageProps) {
  const job = await getJob(params);
  if (!job) return notFound();

  return (
    <div className="relative min-h-screen">
      <div className="flex flex-col py-10 px-4 bg-white text-gray-500 text-sm max-w-xl mx-auto">
        <div className="max-w-xl w-full">
          <PageHeader
            title={
              <>
                {job.company}
                <span className="font-normal text-gray-400">
                  , <span className="inline-block">{job.role}</span>
                </span>
              </>
            }
            meta={job.period}
          />
          <article className="prose prose-sm text-gray-600">
            <MarkdownWithIds>{job.content}</MarkdownWithIds>
          </article>
        </div>
      </div>
    </div>
  );
}
