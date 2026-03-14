"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { services } from "@/lib/data";

export default function ServicesList() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <AnimatedSection key={service.id} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="group relative overflow-hidden rounded-2xl border border-primary/5 bg-white p-10 shadow-sm transition-all hover:border-secondary/20 hover:shadow-xl hover:shadow-secondary/10"
                >
                  <div className="absolute -top-12 -left-12 h-40 w-40 rounded-full bg-gradient-to-br from-secondary/5 to-transparent transition-all duration-500 group-hover:scale-[2] group-hover:from-secondary/10" />

                  <div className="relative">
                    <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary/10 to-accent/10 text-secondary transition-all duration-500 group-hover:from-secondary group-hover:to-accent group-hover:text-white group-hover:shadow-lg group-hover:shadow-secondary/25">
                      <Icon size={32} />
                    </div>

                    <h3 className="mb-4 text-2xl font-bold text-primary">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-loose text-primary/55">
                      {service.description}
                    </p>

                    <div className="mt-6 h-1 w-0 rounded-full bg-gradient-to-l from-secondary to-accent transition-all duration-500 group-hover:w-16" />
                  </div>
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
