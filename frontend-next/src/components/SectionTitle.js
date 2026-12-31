"use client";

import { motion } from "framer-motion";

// TV channel style section heading: laal patti + bold uppercase title + neeche laal line
export default function SectionTitle({ label, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mx-auto mb-8 w-[92%] max-w-7xl"
    >
      <div className="flex items-end justify-between gap-4 border-b-2 border-brand pb-3">
        <h2 className="flex items-center gap-3 font-display text-2xl font-bold tracking-wide uppercase sm:text-4xl">
          <span className="h-7 w-2 shrink-0 bg-brand sm:h-9" aria-hidden />
          {title}
        </h2>
        {label && <span className="chip mb-1 hidden sm:inline-flex">{label}</span>}
      </div>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">{subtitle}</p>
      )}
    </motion.div>
  );
}
