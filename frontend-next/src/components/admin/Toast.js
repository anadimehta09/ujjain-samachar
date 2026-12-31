"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const ToastContext = createContext(() => {});

// toast("Saved!")  ya  toast("Error aaya", "error")
export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const counter = useRef(0);

  const push = useCallback((text, type = "success") => {
    const id = ++counter.current;
    setItems((list) => [...list, { id, text, type }]);
    setTimeout(() => {
      setItems((list) => list.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed right-4 bottom-4 left-4 z-[10000] flex flex-col items-end gap-2 sm:left-auto">
        <AnimatePresence>
          {items.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              className={`pointer-events-auto max-w-sm rounded-2xl border px-4 py-3 text-sm font-semibold shadow-2xl backdrop-blur-xl ${
                t.type === "error"
                  ? "border-red-500/40 bg-red-600 text-white"
                  : "border-line bg-surface text-fg"
              }`}
            >
              <span
                className={`mr-2 inline-block h-2 w-2 rounded-full ${
                  t.type === "error" ? "bg-white" : "bg-emerald-500"
                }`}
              />
              {t.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
