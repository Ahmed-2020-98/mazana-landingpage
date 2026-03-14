"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { contactInfo } from "@/lib/data";

export default function WhatsAppButton() {
  return (
    <motion.a
      href={contactInfo.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-shadow hover:shadow-xl hover:shadow-[#25D366]/40"
    >
      <MessageCircle size={28} fill="white" />
      <span className="absolute -top-1 -right-1 h-3 w-3 animate-ping rounded-full bg-[#25D366]" />
      <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-[#25D366]" />
    </motion.a>
  );
}
