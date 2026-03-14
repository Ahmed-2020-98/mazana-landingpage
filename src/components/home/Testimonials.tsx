"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronRight, ChevronLeft, Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[current];

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          title="آراء عملائنا"
          subtitle="نفخر بثقة عملائنا وشهاداتهم عن تجربتهم معنا"
        />

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl bg-surface p-8 text-center sm:p-12"
            >
              <Quote
                size={40}
                className="mx-auto mb-6 text-secondary/20"
                fill="currentColor"
              />

              <p className="mb-8 text-lg leading-loose text-primary/70 sm:text-xl">
                {t.content}
              </p>

              <div className="mb-4 flex items-center justify-center gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="text-amber-400"
                    fill="currentColor"
                  />
                ))}
              </div>

              <h4 className="text-lg font-bold text-primary">{t.name}</h4>
              <p className="text-sm text-primary/50">{t.role}</p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/10 text-primary/40 transition-all hover:border-secondary hover:text-secondary"
              aria-label="السابق"
            >
              <ChevronRight size={20} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === current
                      ? "w-8 bg-secondary"
                      : "w-2 bg-primary/15 hover:bg-primary/30"
                  }`}
                  aria-label={`شهادة ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/10 text-primary/40 transition-all hover:border-secondary hover:text-secondary"
              aria-label="التالي"
            >
              <ChevronLeft size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
