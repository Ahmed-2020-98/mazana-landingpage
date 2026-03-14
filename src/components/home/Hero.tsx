"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <Image
        src="/images/background1.webp"
        alt="مازنة للتطوير العقاري"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/90" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-secondary)_0%,_transparent_70%)] opacity-20" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6 inline-block rounded-full border border-white/20 bg-white/10 px-6 py-2 text-sm font-medium text-white/90 backdrop-blur-sm"
        >
          مازنة للتطوير العقاري
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          نصنع المستقبل العقاري
          <br />
          <span className="bg-gradient-to-l from-white via-white/90 to-white/70 bg-clip-text text-transparent">
            بثقة وجودة
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl"
        >
          شريكك الموثوق في التطوير العقاري بالمملكة العربية السعودية. نبني
          مشاريع استثنائية تتجاوز التوقعات.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button href="/services" variant="primary" size="lg">
            استكشف خدماتنا
          </Button>
          <Button href="/contact" variant="outline" size="lg">
            تواصل معنا
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="h-12 w-7 rounded-full border-2 border-white/30 p-1"
        >
          <div className="h-2 w-full rounded-full bg-white/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
