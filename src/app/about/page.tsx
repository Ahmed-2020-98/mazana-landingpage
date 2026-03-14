import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import AboutSections from "@/components/about/AboutSections";

export const metadata: Metadata = {
  title: "من نحن | مازنة للتطوير العقاري",
  description:
    "تعرف على مازنة للتطوير العقاري - رؤيتنا، أهدافنا، وقيمنا في قطاع التطوير العقاري بالمملكة العربية السعودية.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="من نحن"
        subtitle="تعرف على قصة مازنة ورؤيتنا للمستقبل العقاري"
      />
      <AboutSections />
    </>
  );
}
