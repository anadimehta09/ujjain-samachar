"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "./icons";

// index === null  ->  band
export default function ReelModal({ reels, index, onClose, onChange }) {
  const open = index !== null && reels[index];
  const reel = open ? reels[index] : null;
  const total = reels.length;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % total);
      if (e.key === "ArrowLeft") onChange((index - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, index, total, onClose, onChange]);

  return (
    <AnimatePresence>
      {reel && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-5 right-5 z-10 grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-brand"
          >
            <CloseIcon size={22} />
          </button>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange((index - 1 + total) % total);
                }}
                aria-label="Previous reel"
                className="absolute left-3 z-10 grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-brand sm:left-8"
              >
                <ChevronLeftIcon size={24} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange((index + 1) % total);
                }}
                aria-label="Next reel"
                className="absolute right-3 z-10 grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-brand sm:right-8"
              >
                <ChevronRightIcon size={24} />
              </button>
            </>
          )}

          <motion.div
            key={reel.video}
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-full w-full max-w-md flex-col items-center"
          >
            <video
              src={reel.video}
              controls
              autoPlay
              playsInline
              className="max-h-[80vh] w-full rounded-2xl bg-black object-contain"
            />
            <p className="mt-4 text-center text-lg font-semibold text-white">
              {reel.title || "Ujjain Update"}
            </p>
            <p className="mt-1 text-sm text-white/50">
              {index + 1} / {total}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
