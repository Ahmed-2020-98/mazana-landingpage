"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import Button from "@/components/ui/Button";
import { aboutContent } from "@/lib/data";

export default function AboutPreview() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <AnimatedSection direction="right">
            <div className="relative">
              <div className="h-80 w-full rounded-2xl bg-gradient-to-br from-primary to-secondary lg:h-96" />
              <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-2xl border-4 border-white bg-surface shadow-xl lg:h-40 lg:w-40">
                <div className="flex h-full flex-col items-center justify-center">
                  <span className="text-4xl font-extrabold text-secondary">
                    +10
                  </span>
                  <span className="mt-1 text-sm text-primary/60">
                    سنوات خبرة
                  </span>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="left" delay={0.2}>
            <span className="mb-4 inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-bold text-secondary">
              من نحن
            </span>
            <h2 className="mb-6 text-3xl font-extrabold text-primary sm:text-4xl">
              مازنة للتطوير العقاري
            </h2>
            <p className="mb-8 text-base leading-loose text-primary/60">
              {aboutContent.intro}
            </p>
            <Button href="/about">اعرف المزيد عنا</Button>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
