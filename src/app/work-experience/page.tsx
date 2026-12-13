import PageHeader from "@/components/PageHeader";
import SectionList from "@/components/SectionList";
import { getWorkItems } from "@/utils/readWork";

export default async function WorkExperience() {
  return (
    <main className="max-w-xl mx-auto py-10 px-4 text-sm">
      <PageHeader title="Work Experience" />
      <SectionList heading="Work" items={await getWorkItems()} />
    </main>
  );
}
