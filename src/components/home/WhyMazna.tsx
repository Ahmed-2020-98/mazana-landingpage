"use client";

import { Shield, Award, Clock, Lightbulb } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { whyMazna } from "@/lib/data";

const icons = [Shield, Award, Clock, Lightbulb];

export default function WhyMazna() {
  return (
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          title="لماذا مازنة؟"
          subtitle="نتميز بالعديد من المزايا التي تجعلنا الخيار الأمثل لشريكك العقاري"
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {whyMazna.map((item, i) => {
            const Icon = icons[i];
            return (
              <AnimatedSection key={item.id} delay={i * 0.1}>
                <div className="group rounded-2xl bg-white p-8 text-center shadow-sm transition-all hover:-translate-y-2 hover:shadow-lg hover:shadow-secondary/10">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary/10 to-accent/10 text-secondary transition-all group-hover:from-secondary group-hover:to-accent group-hover:text-white group-hover:shadow-lg group-hover:shadow-secondary/25">
                    <Icon size={32} />
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-primary">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-primary/55">
                    {item.description}
                  </p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
