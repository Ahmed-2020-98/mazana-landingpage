"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary to-secondary py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,_white_0%,_transparent_50%)] opacity-5" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-extrabold text-white sm:text-4xl"
        >
          مستعد لبدء مشروعك العقاري؟
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-4 max-w-xl text-lg text-white/70"
        >
          تواصل معنا اليوم ودعنا نساعدك في تحويل رؤيتك العقارية إلى واقع
          ملموس.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10"
        >
          <Button href="/contact" variant="white" size="lg">
            تواصل معنا الآن
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
