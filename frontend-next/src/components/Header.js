"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { CloseIcon, MenuIcon } from "./icons";

const LINKS = [
  ["Top Stories", "top-stories"],
  ["Latest", "news"],
  ["Team", "team"],
  ["Approvals", "approvals"],
  ["Contact", "contact"],
];

export default function Header() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [today, setToday] = useState("");

  useEffect(() => {
    const t = setTimeout(
      () =>
        setToday(
          new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        ),
      0
    );
    return () => clearTimeout(t);
  }, []);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  // Scroll karte waqt jo section dikh raha hai wo nav mein highlight hota hai
  useEffect(() => {
    const els = LINKS.map(([, id]) => document.getElementById(id)).filter(
      Boolean
    );
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));

    // Page ke bilkul upar aane par highlight hata do
    const onScroll = () => {
      if (window.scrollY < 300) setActive("");
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="sticky top-[38px] z-40 border-b border-line bg-surface/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.jpeg"
            alt="Ujjain Samachar logo"
            className="h-12 w-12 rounded-lg border-2 border-brand object-cover sm:h-14 sm:w-14"
          />
          <div className="leading-tight">
            <h1 className="font-display text-2xl font-bold tracking-wide text-brand uppercase sm:text-3xl">
              Ujjain Samachar
            </h1>
            <p className="hidden text-xs font-semibold tracking-wide text-muted sm:block">
              उज्जैन की आवाज़ • {today || "Latest News & Updates"}
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {LINKS.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={`relative py-1 font-display text-[15px] font-medium tracking-widest uppercase transition-colors hover:text-brand ${
                active === id ? "text-brand" : "text-fg"
              }`}
            >
              {label}
              {active === id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-0 -bottom-1 h-0.5 rounded bg-brand"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line bg-surface lg:hidden"
          >
            {open ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-line lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {LINKS.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold tracking-wide uppercase ${
                    active === id ? "bg-brand/10 text-brand" : "text-fg"
                  }`}
                >
                  {label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <motion.div
        style={{ scaleX: progress }}
        className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-gradient-to-r from-brand to-orange-500"
      />
    </header>
  );
}
