"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, X, ChevronLeft } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { projects, type Project } from "@/lib/data";

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-auto rounded-2xl bg-white shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-4 left-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-primary shadow-lg transition-colors hover:bg-white"
          aria-label="إغلاق"
        >
          <X size={20} />
        </button>

        <div className="relative h-64 sm:h-80">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 640px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
        </div>

        <div className="p-8">
          <span className="mb-3 inline-block rounded-full bg-secondary/10 px-3 py-1 text-sm font-bold text-secondary">
            {project.category}
          </span>
          <h2 className="mb-2 text-2xl font-extrabold text-primary">
            {project.title}
          </h2>
          <div className="mb-4 flex items-center gap-1.5 text-sm text-primary/50">
            <MapPin size={14} />
            {project.location}
          </div>
          <p className="leading-loose text-primary/60">
            {project.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectsGrid() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <AnimatedSection key={project.id} delay={i * 0.1}>
              <motion.button
                whileHover={{ y: -6 }}
                onClick={() => setSelected(project)}
                className="group w-full cursor-pointer overflow-hidden rounded-2xl bg-white text-right shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/20 to-transparent opacity-60 transition-opacity group-hover:opacity-80" />

                  <div className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                    <MapPin size={12} />
                    {project.location}
                  </div>

                  <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                    عرض التفاصيل
                    <ChevronLeft size={14} />
                  </div>
                </div>

                <div className="p-6">
                  <span className="mb-2 inline-block rounded-full bg-secondary/10 px-3 py-1 text-xs font-bold text-secondary">
                    {project.category}
                  </span>
                  <h3 className="mb-2 text-lg font-bold text-primary">
                    {project.title}
                  </h3>
                  <p className="line-clamp-2 text-sm leading-relaxed text-primary/55">
                    {project.description}
                  </p>
                </div>
              </motion.button>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal
            project={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
