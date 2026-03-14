"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Button from "@/components/ui/Button";
import { projects } from "@/lib/data";

export default function FeaturedProjects() {
  const featured = projects.slice(0, 3);

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          title="مشاريعنا المميزة"
          subtitle="نفخر بتقديم مشاريع عقارية استثنائية تعكس التزامنا بالجودة والابتكار"
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <AnimatedSection key={project.id} delay={i * 0.15}>
              <motion.div
                whileHover={{ y: -6 }}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                    <MapPin size={12} />
                    {project.location}
                  </div>
                </div>
                <div className="p-6">
                  <span className="mb-2 inline-block rounded-full bg-secondary/10 px-3 py-1 text-xs font-bold text-secondary">
                    {project.category}
                  </span>
                  <h3 className="mb-2 text-lg font-bold text-primary">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-primary/55">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="/projects">عرض جميع المشاريع</Button>
        </div>
      </div>
    </section>
  );
}
