"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useWindowVirtualizer } from "@tanstack/react-virtual";

// [minWidth, columns]  (bade se chhota)
const DEFAULT_BREAKPOINTS = [
  [1024, 3],
  [640, 2],
];

function useColumns(breakpoints) {
  const [cols, setCols] = useState(1);
  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      const hit = breakpoints.find(([min]) => w >= min);
      setCols(hit ? hit[1] : 1);
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, [breakpoints]);
  return cols;
}

// Virtualized grid: screen ke aas paas ki rows hi DOM mein rehti hain.
// 500 news ho tab bhi sirf 10-15 cards render hote hain.
export default function VirtualGrid({
  items,
  getKey,
  renderItem,
  estimateRowHeight = 640,
  gap = 32,
  overscan = 2,
  breakpoints = DEFAULT_BREAKPOINTS,
}) {
  const cols = useColumns(breakpoints);
  const rowCount = Math.ceil(items.length / cols);

  const listRef = useRef(null);
  const [scrollMargin, setScrollMargin] = useState(0);

  // List page mein kitni neeche shuru hoti hai (hero, search ke baad)
  useLayoutEffect(() => {
    let raf = 0;
    const update = () => {
      const el = listRef.current;
      if (!el) return;
      setScrollMargin(Math.round(el.getBoundingClientRect().top + window.scrollY));
    };
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const virtualizer = useWindowVirtualizer({
    count: rowCount,
    estimateSize: () => estimateRowHeight,
    overscan,
    scrollMargin,
    gap,
  });

  return (
    <div
      ref={listRef}
      style={{
        height: virtualizer.getTotalSize(),
        position: "relative",
        width: "100%",
      }}
    >
      {virtualizer.getVirtualItems().map((row) => {
        const start = row.index * cols;
        const slice = items.slice(start, start + cols);
        return (
          <div
            key={row.key}
            data-index={row.index}
            ref={virtualizer.measureElement}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              transform: `translateY(${row.start - virtualizer.options.scrollMargin}px)`,
            }}
          >
            <div
              className="grid"
              style={{
                gap,
                gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
              }}
            >
              {slice.map((item, i) => (
                <div key={getKey(item, start + i)} className="grid min-w-0">
                  {renderItem(item, start + i)}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
