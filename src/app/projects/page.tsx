import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ProjectsGrid from "@/components/projects/ProjectsGrid";

export const metadata: Metadata = {
  title: "مشاريعنا | مازنة للتطوير العقاري",
  description:
    "استعرض مشاريع مازنة العقارية المتميزة في الدمام والجبيل ومنطقة الشرقية.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        title="مشاريعنا"
        subtitle="مشاريع عقارية استثنائية تعكس التزامنا بالتميز والجودة"
      />
      <ProjectsGrid />
    </>
  );
}
