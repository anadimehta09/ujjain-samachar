"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Spinner } from "./ui";

export default function ConfirmDialog({
  open,
  title = "Pakka delete karna hai?",
  text = "Ye kaam wapas nahi ho sakta.",
  confirmLabel = "Delete",
  busy = false,
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCancel}
          className="fixed inset-0 z-[9998] grid place-items-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="card w-full max-w-sm p-6"
          >
            <h3 className="font-display text-xl font-black">{title}</h3>
            <p className="mt-2 text-sm text-muted">{text}</p>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={onCancel} className="btn btn-ghost" disabled={busy}>
                Cancel
              </button>
              <button onClick={onConfirm} className="btn btn-primary" disabled={busy}>
                {busy && <Spinner />}
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
