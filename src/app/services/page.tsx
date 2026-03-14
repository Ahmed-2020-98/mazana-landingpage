import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ServicesList from "@/components/services/ServicesList";

export const metadata: Metadata = {
  title: "خدماتنا | مازنة للتطوير العقاري",
  description:
    "اكتشف خدمات مازنة المتكاملة: التطوير العقاري، الوساطة، البناء والترميم، إدارة المشاريع، والاستشارات العقارية.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="خدماتنا"
        subtitle="حلول عقارية متكاملة تلبي جميع احتياجاتكم بأعلى معايير الجودة"
      />
      <ServicesList />
    </>
  );
}
