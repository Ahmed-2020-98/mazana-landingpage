import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ContactSection from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  title: "تواصل معنا | مازنة للتطوير العقاري",
  description:
    "تواصل مع مازنة للتطوير العقاري. المقر الرئيسي: الدمام – حي النور. الفرع: الجبيل الصناعية – حي الفيحاء.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="تواصل معنا"
        subtitle="يسعدنا تواصلكم معنا والإجابة على جميع استفساراتكم"
      />
      <ContactSection />
    </>
  );
}
