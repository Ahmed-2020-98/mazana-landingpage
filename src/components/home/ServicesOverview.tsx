"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { services } from "@/lib/data";

export default function ServicesOverview() {
  return (
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          title="خدماتنا"
          subtitle="نقدم مجموعة متكاملة من الخدمات العقارية لتلبية جميع احتياجاتكم"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <AnimatedSection key={service.id} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-sm transition-shadow hover:shadow-xl hover:shadow-secondary/10"
                >
                  <div className="absolute top-0 right-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-gradient-to-br from-secondary/10 to-transparent transition-transform group-hover:scale-150" />

                  <div className="relative">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-secondary/10 text-secondary transition-colors group-hover:bg-secondary group-hover:text-white">
                      <Icon size={28} />
                    </div>
                    <h3 className="mb-3 text-xl font-bold text-primary">
                      {service.title}
                    </h3>
                    <p className="mb-4 text-sm leading-relaxed text-primary/55">
                      {service.description}
                    </p>
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-2 text-sm font-bold text-secondary transition-colors hover:text-accent"
                    >
                      المزيد
                      <ArrowLeft size={16} />
                    </Link>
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
