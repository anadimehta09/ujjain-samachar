"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

// Upar ek patli laal line jo scroll ke saath bharti hai (GSAP ticker se smooth)
export default function ScrollProgress() {
  const ref = useRef(null);

  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;

    const setScale = gsap.quickSetter(bar, "scaleX");
    let target = 0;
    let current = 0;

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      target = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    };
    const tick = () => {
      current += (target - current) * 0.18;
      setScale(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    gsap.ticker.add(tick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[100] h-[3px] w-full origin-left bg-gradient-to-r from-brand via-orange-500 to-brand"
      style={{ transform: "scaleX(0)" }}
    />
  );
}
