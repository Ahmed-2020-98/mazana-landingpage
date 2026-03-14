"use client";

import { Eye, Target, Heart, CheckCircle2 } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { aboutContent } from "@/lib/data";

export default function AboutSections() {
  return (
    <>
      {/* Company Intro */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-4xl px-6">
          <AnimatedSection>
            <SectionHeading title="من نحن" />
            <p className="text-center text-lg leading-loose text-primary/60">
              {aboutContent.intro}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Vision */}
      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <AnimatedSection direction="right">
              <div className="flex h-64 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary lg:h-80">
                <Eye size={80} className="text-white/30" />
              </div>
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.15}>
              <span className="mb-4 inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-bold text-secondary">
                رؤيتنا
              </span>
              <h2 className="mb-6 text-3xl font-extrabold text-primary">
                نحو مستقبل عمراني متميز
              </h2>
              <p className="text-base leading-loose text-primary/60">
                {aboutContent.vision}
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Goals */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeading
            title="أهدافنا"
            subtitle="نعمل بشكل مستمر لتحقيق أهداف طموحة تعكس رؤيتنا"
          />

          <div className="space-y-4">
            {aboutContent.goals.map((goal, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="flex items-start gap-4 rounded-xl bg-surface p-6 transition-all hover:-translate-y-1 hover:shadow-md">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/10">
                    <Target size={20} className="text-secondary" />
                  </div>
                  <p className="pt-1.5 text-base leading-relaxed text-primary/70">
                    {goal}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            title="قيمنا"
            subtitle="قيم راسخة تقود مسيرتنا نحو التميز والنجاح"
          />

          <div className="grid gap-6 sm:grid-cols-2">
            {aboutContent.values.map((value, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="group rounded-2xl bg-white/80 p-8 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-secondary/10">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary transition-all group-hover:bg-secondary group-hover:text-white">
                      {i === 0 && <CheckCircle2 size={24} />}
                      {i === 1 && <Target size={24} />}
                      {i === 2 && <Eye size={24} />}
                      {i === 3 && <Heart size={24} />}
                    </div>
                    <h3 className="text-xl font-bold text-primary">
                      {value.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-primary/55">
                    {value.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
