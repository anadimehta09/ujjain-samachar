"use client";

import { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import { MoonIcon, SunIcon } from "./icons";

export default function ThemeToggle({ className = "" }) {
  const { theme, mounted, toggle } = useTheme();
  const dark = theme === "dark";
  const btnRef = useRef(null);

  // Click wali jagah se gol circle ki tarah naya theme failta hai
  function onClick() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) {
      toggle();
      return;
    }
    const r = btnRef.current.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    const t = document.startViewTransition(() => toggle());
    t.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
        );
      })
      .catch(() => {});
  }

  return (
    <motion.button
      ref={btnRef}
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.88 }}
      whileHover={{ scale: 1.06 }}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className={`relative grid h-10 w-10 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full border border-line bg-surface text-fg transition-colors hover:border-brand hover:text-brand ${className}`}
    >
      {mounted && (
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={dark ? "moon" : "sun"}
            initial={{ y: -18, opacity: 0, rotate: -70 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: 18, opacity: 0, rotate: 70 }}
            transition={{ duration: 0.22 }}
            className="grid place-items-center"
          >
            {dark ? <MoonIcon size={18} /> : <SunIcon size={18} />}
          </motion.span>
        </AnimatePresence>
      )}
    </motion.button>
  );
}
