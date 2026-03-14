"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { contactInfo } from "@/lib/data";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <>
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <AnimatedSection direction="right">
              <h2 className="mb-8 text-3xl font-extrabold text-primary">
                أرسل لنا رسالة
              </h2>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center rounded-2xl bg-surface p-12 text-center"
                >
                  <CheckCircle2
                    size={48}
                    className="mb-4 text-green-500"
                  />
                  <h3 className="mb-2 text-xl font-bold text-primary">
                    تم إرسال رسالتك بنجاح
                  </h3>
                  <p className="text-primary/60">
                    سنتواصل معك في أقرب وقت ممكن
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-bold text-primary">
                      الاسم
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-xl border border-primary/10 bg-surface px-5 py-3.5 text-primary outline-none transition-all placeholder:text-primary/30 focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                      placeholder="أدخل اسمك الكامل"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-primary">
                      رقم الهاتف
                    </label>
                    <input
                      type="tel"
                      required
                      dir="ltr"
                      className="w-full rounded-xl border border-primary/10 bg-surface px-5 py-3.5 text-right text-primary outline-none transition-all placeholder:text-primary/30 focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                      placeholder="05XXXXXXXX"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-primary">
                      البريد الإلكتروني
                    </label>
                    <input
                      type="email"
                      required
                      dir="ltr"
                      className="w-full rounded-xl border border-primary/10 bg-surface px-5 py-3.5 text-right text-primary outline-none transition-all placeholder:text-primary/30 focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                      placeholder="example@email.com"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-primary">
                      الرسالة
                    </label>
                    <textarea
                      required
                      rows={5}
                      className="w-full resize-none rounded-xl border border-primary/10 bg-surface px-5 py-3.5 text-primary outline-none transition-all placeholder:text-primary/30 focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                      placeholder="اكتب رسالتك هنا..."
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-secondary px-8 py-4 font-bold text-white shadow-lg shadow-secondary/25 transition-all hover:bg-accent hover:shadow-xl sm:w-auto"
                  >
                    <Send size={18} />
                    إرسال الرسالة
                  </motion.button>
                </form>
              )}
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.15}>
              <h2 className="mb-8 text-3xl font-extrabold text-primary">
                معلومات التواصل
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4 rounded-xl bg-surface p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                    <Phone size={22} />
                  </div>
                  <div>
                    <h3 className="mb-1 font-bold text-primary">الهاتف</h3>
                    <a
                      href={`tel:${contactInfo.phone}`}
                      dir="ltr"
                      className="text-primary/60 transition-colors hover:text-secondary"
                    >
                      {contactInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl bg-surface p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                    <Mail size={22} />
                  </div>
                  <div>
                    <h3 className="mb-1 font-bold text-primary">
                      البريد الإلكتروني
                    </h3>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      dir="ltr"
                      className="text-primary/60 transition-colors hover:text-secondary"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>

                {contactInfo.offices.map((office) => (
                  <div
                    key={office.label}
                    className="flex items-start gap-4 rounded-xl bg-surface p-6"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                      <MapPin size={22} />
                    </div>
                    <div>
                      <h3 className="mb-1 font-bold text-primary">
                        {office.label}
                      </h3>
                      <p className="text-primary/60">{office.address}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3575.876!2d49.977!3d26.4253!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDI1JzMxLjEiTiA0OcKwNTgnMzcuMiJF!5e0!3m2!1sar!2ssa!4v1"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="موقع مازنة للتطوير العقاري"
              className="grayscale transition-all hover:grayscale-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
