"use client";

import { motion } from "framer-motion";

interface Props {
  title: string;
  subtitle?: string;
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  light = false,
  className = "",
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-12 text-center ${className}`}
    >
      <h2
        className={`text-3xl font-extrabold sm:text-4xl ${
          light ? "text-white" : "text-primary"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mx-auto mt-4 max-w-2xl text-base leading-relaxed ${
            light ? "text-white/70" : "text-primary/60"
          }`}
        >
          {subtitle}
        </p>
      )}
      <div
        className={`mx-auto mt-6 h-1 w-16 rounded-full ${
          light ? "bg-white/40" : "bg-secondary"
        }`}
      />
    </motion.div>
  );
}
