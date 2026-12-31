"use client";

import { useEffect, useRef, useState } from "react";
import { useApi } from "@/lib/useApi";

export default function BreakingBar() {
  const { data } = useApi("/breaking-news", null);
  const text = data?.text || "Ujjain Samachar - Latest News & Updates";
  const groupRef = useRef(null);
  const [duration, setDuration] = useState(60);

  // Speed hamesha same rahe (~55px/second), text chhota ho ya bada
  useEffect(() => {
    const el = groupRef.current;
    if (!el) return;
    const calc = () => setDuration(Math.max(20, el.offsetWidth / 55));
    calc();
    const ro = new ResizeObserver(calc);
    ro.observe(el);
    return () => ro.disconnect();
  }, [text]);

  return (
    <div className="fixed inset-x-0 top-0 z-50 flex h-[38px] items-center bg-brand text-white shadow-[0_2px_20px_rgba(214,0,0,0.4)]">
      <div className="flex h-full shrink-0 items-center gap-2 border-r border-white/20 bg-[#8b0000] px-4 font-accent text-lg tracking-[0.15em]">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
        </span>
        BREAKING
      </div>

      <div className="relative h-full flex-1 overflow-hidden">
        <div style={{ animationDuration: `${duration}s` }} className="flex h-full w-max animate-marquee items-center text-sm font-semibold whitespace-nowrap hover:[animation-play-state:paused]">
          {[0, 1].map((group) => (
            <div
              key={group}
              ref={group === 0 ? groupRef : undefined}
              className="flex shrink-0 items-center"
              aria-hidden={group === 1}
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="flex items-center">
                  <span className="px-6">{text}</span>
                  <span className="text-xs opacity-60">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
