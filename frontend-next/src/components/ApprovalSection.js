"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { CloseIcon } from "./icons";

const ITEMS = [
  {
    img: "/assets/collector.jpeg",
    title: "Collector Office Approval",
    text: "Official district level authorization for media coverage and public reporting.",
    by: "District Collector • Ujjain",
  },
  {
    img: "/assets/sp.jpeg",
    title: "SP Department Permission",
    text: "Authorized police media access for secure reporting and event coverage.",
    by: "Superintendent Of Police",
  },
  {
    img: "/assets/pro.jpeg",
    title: "PRO Media Approval",
    text: "Public relations department approval for official news publication activities.",
    by: "Public Relations Office",
  },
];

export default function ApprovalSection() {
  const [zoom, setZoom] = useState(null);

  useEffect(() => {
    if (zoom === null) return;
    const onKey = (e) => e.key === "Escape" && setZoom(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);

  return (
    <section id="approvals" className="relative z-10 scroll-mt-32 pb-28">
      <SectionTitle
        label="VERIFIED"
        title="Official Media Approvals"
        subtitle="Verified permissions and government authorized media access"
      />

      <div className="mx-auto grid w-[92%] max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map((it, i) => (
          <motion.article
            key={it.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: i * 0.1 }}
            whileHover={{ y: -12 }}
            className="group card relative overflow-hidden transition-shadow duration-300 hover:shadow-hover"
          >
            <span className="absolute top-4 right-4 z-10 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 px-4 py-2 text-xs font-bold tracking-wider text-white shadow-lg shadow-emerald-500/30">
              ✓ VERIFIED
            </span>
            <button
              type="button"
              onClick={() => setZoom(i)}
              className="block h-80 w-full cursor-zoom-in overflow-hidden bg-surface-2"
              aria-label={`Open ${it.title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img decoding="async"
                src={it.img}
                alt={it.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </button>
            <div className="p-7">
              <h3 className="font-display text-2xl font-bold tracking-tight">{it.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{it.text}</p>
              <span className="mt-5 inline-block rounded-full border border-brand/20 bg-brand/10 px-4 py-2 text-xs font-bold text-brand">
                {it.by}
              </span>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {zoom !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoom(null)}
            className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              aria-label="Close"
              className="absolute top-5 right-5 grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-white/15 text-white hover:bg-brand"
              onClick={() => setZoom(null)}
            >
              <CloseIcon size={22} />
            </button>
            <motion.img
              src={ITEMS[zoom].img}
              alt={ITEMS[zoom].title}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="max-h-[90vh] max-w-full rounded-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
